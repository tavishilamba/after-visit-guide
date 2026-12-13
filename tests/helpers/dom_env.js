'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function createElement(tag, ownerDoc) {
  const children = [];
  const attrs = new Map();
  const listeners = new Map();
  const classes = new Set();
  const el = {
    tagName: tag.toUpperCase(),
    ownerDocument: ownerDoc,
    children,
    parentElement: null,
    id: '',
    name: '',
    type: 'text',
    _value: '',
    get value() { return el._value; },
    set value(v) { el._value = v == null ? '' : String(v); },
    placeholder: '',
    href: '',
    target: '',
    rel: '',
    dateTime: '',
    maxLength: 524288,
    min: '',
    max: '',
    hidden: false,
    disabled: false,
    required: false,
    open: false,
    scrollTop: 0,
    scrollHeight: 100,
    _text: '',
    options: [],
    classList: {
      add: (...names) => names.forEach(n => classes.add(n)),
      contains: name => classes.has(name),
      remove: (...names) => names.forEach(n => classes.delete(n))
    },
    get className() { return [...classes].join(' '); },
    set className(v) { classes.clear(); String(v).split(/\s+/).filter(Boolean).forEach(n => classes.add(n)); },
    get textContent() { return el._text + children.map(c => c.textContent).join(''); },
    set textContent(v) { el._text = String(v ?? ''); children.length = 0; },
    get firstElementChild() { return children[0] || null; },
    get elements() {
      const list = [];
      const walk = node => {
        for (const child of node.children) {
          if (['INPUT', 'SELECT', 'TEXTAREA', 'BUTTON'].includes(child.tagName)) list.push(child);
          walk(child);
        }
      };
      walk(el);
      return list;
    },
    append(...nodes) {
      for (const n of nodes) {
        const child = typeof n === 'string' ? createTextWrapper(n, ownerDoc) : n;
        child.parentElement = el;
        children.push(child);
      }
    },
    prepend(...nodes) {
      const normalized = nodes.map(n => {
        const child = typeof n === 'string' ? createTextWrapper(n, ownerDoc) : n;
        child.parentElement = el;
        return child;
      });
      children.unshift(...normalized);
    },
    replaceChildren(...nodes) {
      children.length = 0;
      el._text = '';
      el.append(...nodes);
    },
    remove() {
      if (!el.parentElement) return;
      const idx = el.parentElement.children.indexOf(el);
      if (idx >= 0) el.parentElement.children.splice(idx, 1);
      el.parentElement = null;
    },
    setAttribute(k, v) {
      attrs.set(k, String(v));
      if (k === 'id') ownerDoc._byId.set(String(v), el);
    },
    getAttribute(k) { return attrs.has(k) ? attrs.get(k) : null; },
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    },
    dispatch(type, event = {}) {
      event.target = event.target || el;
      event.preventDefault = event.preventDefault || (() => {});
      const results = [];
      const prop = el['on' + type];
      if (typeof prop === 'function') results.push(prop(event));
      for (const fn of listeners.get(type) || []) results.push(fn(event));
      return results.some(r => r && typeof r.then === 'function') ? Promise.all(results) : results[0];
    },
    focus() { ownerDoc.activeElement = el; },
    scrollIntoView() {},
    showModal() { el.open = true; },
    close() { el.open = false; el.dispatch('close'); },
    add(option) {
      el.options.push(option);
      children.push(option);
      if (!el.value) el.value = option.value;
    },
    closest(sel) {
      const targetTag = sel.toUpperCase();
      let cur = el;
      while (cur) {
        if (cur.tagName === targetTag) return cur;
        cur = cur.parentElement;
      }
      return null;
    },
    querySelector(sel) {
      for (const child of children) {
        if (matches(child, sel)) return child;
        const nested = child.querySelector(sel);
        if (nested) return nested;
      }
      return null;
    }
  };
  return el;
}

function createTextWrapper(text, ownerDoc) {
  const node = createElement('span', ownerDoc);
  node._text = String(text);
  return node;
}

function matches(el, sel) {
  if (sel.startsWith('.')) return el.classList.contains(sel.slice(1));
  if (sel === '[aria-pressed=true]' || sel === '[aria-pressed="true"]') return el.getAttribute('aria-pressed') === 'true';
  return el.tagName === sel.toUpperCase();
}

function createDomEnv({ ids = [], url = 'https://example.test/index.html', storageData = {}, withLocks = true } = {}) {
  const byId = new Map();
  const docListeners = new Map();
  const winListeners = new Map();
  const store = new Map(Object.entries(storageData));
  const loc = new URL(url);
  let replacedTo = null;
  let printCount = 0;

  const doc = {
    _byId: byId,
    activeElement: null,
    hidden: false,
    createElement: tag => createElement(tag, doc),
    getElementById: id => byId.get(id) || null,
    querySelector: sel => {
      if (sel === '.demo') return doc._demoEl || null;
      return doc.body.querySelector(sel);
    },
    addEventListener: (type, fn) => {
      if (!docListeners.has(type)) docListeners.set(type, []);
      docListeners.get(type).push(fn);
    },
    dispatch: (type, event = {}) => {
      for (const fn of docListeners.get(type) || []) fn(event);
    }
  };
  doc.body = createElement('body', doc);
  doc._demoEl = createElement('span', doc);
  doc._demoEl.className = 'demo';

  for (const [id, tag = 'div'] of ids) {
    const el = createElement(tag, doc);
    el.id = id;
    byId.set(id, el);
    doc.body.append(el);
  }

  const locationObj = {
    get search() { return loc.search; },
    get hash() { return loc.hash; },
    get pathname() { return loc.pathname; },
    replace: target => { replacedTo = target; }
  };

  const localStorage = {
    getItem: k => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: k => store.delete(k)
  };

  const locks = withLocks ? {
    request: async (_key, fn) => fn()
  } : undefined;

  class Option {
    constructor(text, value = text) {
      this.tagName = 'OPTION';
      this.textContent = text;
      this.value = value;
      this.children = [];
    }
  }

  class FormData {
    constructor(form) {
      const entries = [];
      for (const field of form.elements) {
        if (field.name && !field.disabled) entries.push([field.name, field.value]);
      }
      this[Symbol.iterator] = () => entries[Symbol.iterator]();
    }
  }

  const context = {
    console,
    Date,
    Math,
    Number,
    String,
    Array,
    Object,
    Set,
    Map,
    JSON,
    Error,
    RangeError,
    RegExp,
    URLSearchParams,
    structuredClone,
    Option,
    FormData,
    document: doc,
    location: locationObj,
    history: {
      replaceState: (_s, _t, nextUrl) => {
        const parsed = new URL(nextUrl, loc.origin);
        loc.pathname = parsed.pathname;
        loc.search = parsed.search;
        loc.hash = parsed.hash;
      }
    },
    localStorage,
    navigator: locks ? { locks } : {},
    window: {
      print: () => { printCount += 1; },
      scrollTo: () => {},
      setInterval: () => 1,
      addEventListener: (type, fn) => {
        if (!winListeners.has(type)) winListeners.set(type, []);
        winListeners.get(type).push(fn);
      },
      dispatch: (type, event = {}) => {
        const prop = context.window['on' + type];
        if (typeof prop === 'function') prop(event);
        for (const fn of winListeners.get(type) || []) fn(event);
      }
    }
  };
  context.globalThis = context;
  vm.createContext(context);

  return {
    context,
    doc,
    store,
    get replacedTo() { return replacedTo; },
    get printCount() { return printCount; },
    loadScript(relPath) {
      const code = fs.readFileSync(path.resolve(__dirname, '..', '..', relPath), 'utf8');
      vm.runInContext(code, context, { filename: relPath });
    }
  };
}

module.exports = { createDomEnv };
