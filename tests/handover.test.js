'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createDomEnv } = require('./helpers/dom_env');

const handoverIds = [
  ['brand','a'], ['appName','b'], ['manage','button'], ['roster', 'nav'], ['all', 'button'], ['date', 'span'],
  ['more', 'details'], ['switchProfiles', 'a'], ['print', 'button'],
  ['reset', 'button'], ['notice', 'p'], ['identity', 'div'],
  ['heading', 'h1'], ['subtitle', 'p'], ['edit', 'button'],
  ['add', 'button'], ['tabs', 'nav'], ['wallControls', 'div'],
  ['wallDate', 'input'], ['today', 'button'], ['wall', 'div'],
  ['lifeStory', 'section'], ['profile', 'div'], ['lists', 'div'],
  ['editor', 'dialog'], ['form', 'form'], ['context', 'small'],
  ['editorHeading', 'h2'], ['fields', 'div'], ['error', 'p'],
  ['submit', 'button'], ['cancel', 'button']
];

function bootHandover(opts = {}) {
  const env = createDomEnv({
    ids: handoverIds,
    url: opts.url || 'https://example.test/handover.html',
    storageData: opts.storageData,
    withLocks: opts.withLocks
  });
  const form = env.doc.getElementById('form');
  form.append(
    env.doc.getElementById('context'),
    env.doc.getElementById('editorHeading'),
    env.doc.getElementById('fields'),
    env.doc.getElementById('error'),
    env.doc.getElementById('submit'),
    env.doc.getElementById('cancel')
  );
  env.doc.getElementById('editor').append(form);
  env.loadScript('residents.js');
  env.loadScript('handover.js');
  return env;
}

function findButton(root, label) {
  for (const child of root.children) {
    if (child.tagName === 'BUTTON' && child.textContent === label) return child;
    const nested = findButton(child, label);
    if (nested) return nested;
  }
  return null;
}

function findFirstByClass(root, cls) {
  for (const child of root.children) {
    if (child.classList.contains(cls)) return child;
    const nested = findFirstByClass(child, cls);
    if (nested) return nested;
  }
  return null;
}

test('handover opens on Resident wall with 5 cards and morning/evening checks', () => {
  const { doc } = bootHandover();
  assert.equal(doc.getElementById('heading').textContent, 'Resident wall');
  assert.equal(doc.getElementById('wall').hidden, false);
  assert.equal(doc.getElementById('wall').children.length, 5);
  assert.equal(doc.getElementById('add').hidden, true);
  assert.match(doc.getElementById('wall').textContent, /Morning/);
  assert.match(doc.getElementById('wall').textContent, /Evening/);
});

test('adding a task and recording a declined medicine creates a follow-up task and persists to v2 storage', async () => {
  const env = bootHandover();
  const { doc, store } = env;

  doc.getElementById('roster').children[0].dispatch('click');
  assert.equal(doc.getElementById('heading').textContent, 'Sam Patel');
  assert.equal(doc.getElementById('add').hidden, false);

  doc.getElementById('add').dispatch('click');
  assert.equal(doc.getElementById('editor').open, true);
  const fields = doc.getElementById('form').elements;
  fields.find(f => f.name === 'title').value = 'Confirm GP transport';
  fields.find(f => f.name === 'staff').value = 'Taylor';
  await doc.getElementById('form').dispatch('submit');

  assert.equal(doc.getElementById('editor').open, false);
  const saved = JSON.parse(store.get('after-visit.fictional-residents.v2'));
  assert.equal(saved[0].entries[0].title, 'Confirm GP transport');
  assert.equal(saved[0].entries[0].createdBy, 'Taylor');

  const medBtn = findButton(doc.getElementById('tabs'), 'Medications');
  medBtn.dispatch('click');
  const outcomeBtn = findButton(doc.getElementById('lists'), 'Record outcome');
  outcomeBtn.dispatch('click');
  const outFields = doc.getElementById('form').elements;
  outFields.find(f => f.name === 'status').value = 'Declined';
  outFields.find(f => f.name === 'staff').value = 'Alex';
  outFields.find(f => f.name === 'note').value = 'Resident asked to wait until after breakfast';
  await doc.getElementById('form').dispatch('submit');

  const updated = JSON.parse(store.get('after-visit.fictional-residents.v2'));
  assert.equal(updated[0].entries[0].kind, 'Task');
  assert.match(updated[0].entries[0].title, /Review .* with the shift lead · Declined/);
});

test('renaming a resident hides mismatched fictional lifeStory and timeline', async () => {
  const { doc } = bootHandover();
  doc.getElementById('roster').children[0].dispatch('click');
  findButton(doc.getElementById('tabs'), 'Medical history').dispatch('click');
  assert.equal(doc.getElementById('lifeStory').hidden, false);

  doc.getElementById('edit').dispatch('click');
  doc.getElementById('form').elements.find(f => f.name === 'name').value = 'Custom Resident';
  await doc.getElementById('form').dispatch('submit');

  assert.equal(doc.getElementById('lifeStory').hidden, true);
  assert.equal(findFirstByClass(doc.getElementById('lists'), 'timeline'), null);
});

test('print handlers toggle printing overview cleanly', () => {
  const { doc, context } = bootHandover();
  doc.getElementById('roster').children[0].dispatch('click');
  context.window.dispatch('beforeprint');
  assert.match(doc.getElementById('lists').textContent, /Completed and cancelled work/);
  context.window.dispatch('afterprint');
});

test('fault injection: corrupt localStorage JSON fails safely and disables mutators', () => {
  const { doc } = bootHandover({ storageData: { 'after-visit.fictional-residents.v2': '{corrupt' } });
  assert.match(doc.getElementById('notice').textContent, /could not be opened/);
  assert.equal(doc.getElementById('add').disabled, true);
  assert.equal(doc.getElementById('reset').disabled, true);
});

test('fault injection: missing Web Locks refuses write and preserves existing storage', async () => {
  const { doc, store } = bootHandover({ withLocks: false });
  doc.getElementById('roster').children[0].dispatch('click');
  doc.getElementById('add').dispatch('click');
  const fields = doc.getElementById('form').elements;
  fields.find(f => f.name === 'title').value = 'Should fail without lock';
  fields.find(f => f.name === 'staff').value = 'Taylor';
  await doc.getElementById('form').dispatch('submit');

  assert.match(doc.getElementById('error').textContent, /Web Locks/);
  assert.equal(store.get('after-visit.fictional-residents.v2'), undefined);
});

test('fault injection: concurrent tab save mismatch rejects stale submission', async () => {
  const { doc, store } = bootHandover();
  doc.getElementById('roster').children[0].dispatch('click');
  doc.getElementById('add').dispatch('click');
  const fields = doc.getElementById('form').elements;
  fields.find(f => f.name === 'title').value = 'Stale tab entry';
  fields.find(f => f.name === 'staff').value = 'Taylor';

  store.set('after-visit.fictional-residents.v2', '[{"name":"OtherTab"}]');
  await doc.getElementById('form').dispatch('submit');

  assert.match(doc.getElementById('error').textContent, /Another tab saved a change/);
  assert.equal(store.get('after-visit.fictional-residents.v2'), '[{"name":"OtherTab"}]');
});

test('legacy v1 profiles stay isolated and missing v1 redirects to handover.html', () => {
  const missing = bootHandover({ url: 'https://example.test/handover.html?profiles=previous' });
  assert.equal(missing.replacedTo, 'handover.html');

  const v1 = JSON.parse(JSON.stringify(require('../residents').example(new Date(2026, 11, 13, 12))));
  v1[0].name = 'Legacy Resident';
  const env = bootHandover({
    url: 'https://example.test/handover.html?profiles=previous',
    storageData: { 'after-visit.fictional-residents.v1': JSON.stringify(v1) }
  });
  assert.equal(env.doc._demoEl.textContent, 'Earlier demo');
  assert.equal(env.doc.getElementById('reset').hidden, true);
  assert.match(env.doc.getElementById('wall').textContent, /Legacy Resident/);
});

test('manage roster, stock and branding across reload, archive and restore', async () => {
  const {doc,store} = bootHandover();
  const get = id => doc.getElementById(id);
  const click = name => findButton(get('lists'),name).dispatch('click');
  const save = async values => {
    const form = get('form');
    for (const [name,value] of Object.entries(values)) {
      form.elements.find(field => field.name === name).value = value;
    }
    await form.dispatch('submit');
    assert.equal(get('error').textContent,'');
  };
  get('manage').dispatch('click');
  click('Add resident');
  await save({name:'Casey Example',age:'32',stock:'Example A\nExample B'});
  assert.equal(get('roster').children.length,6);
  click('Rename app');
  await save({appName:'Demo House'});
  click('Archive');
  await save({});
  assert.equal(get('roster').children.length,5);
  get('all').dispatch('click');
  assert.doesNotMatch(get('wall').textContent,/Sam Patel/);
  assert.match(get('wall').textContent,/Example B/);
  const reloaded = bootHandover({storageData:Object.fromEntries(store)});
  const page = reloaded.doc;
  assert.equal(page.getElementById('appName').textContent,'Demo House');
  page.getElementById('manage').dispatch('click');
  findButton(page.getElementById('lists'),'Restore').dispatch('click');
  await page.getElementById('form').dispatch('submit');
  assert.equal(page.getElementById('roster').children.length,6);
  assert.match(page.getElementById('roster').textContent,/Sam Patel/);
});

test('physical descriptions stay inside profiles and measurement edits survive reload', async () => {
  const {doc,store} = bootHandover();
  const get = id => doc.getElementById(id);
  assert.doesNotMatch(get('wall').textContent,/Physical appearance|right knee/);
  const heights = ['176 cm','163 cm','168 cm','185 cm','159 cm'];
  for (const [index,height] of heights.entries()) {
    get('roster').children[index].dispatch('click');
    const text = get('profile').textContent;
    assert.ok(text.includes(height));
    assert.match(text,/\d+ kg/);
    assert.match(text,/scar /i);
  }
  get('edit').dispatch('click');
  const form = get('form');
  form.elements.find(field => field.name === 'weight').value = '62.5';
  form.elements.find(field => field.name === 'marks').value = '';
  await form.dispatch('submit');
  const saved = bootHandover({storageData:Object.fromEntries(store)}).doc;
  saved.getElementById('roster').children[4].dispatch('click');
  assert.match(saved.getElementById('profile').textContent,/62.5 kg/);
  assert.doesNotMatch(saved.getElementById('profile').textContent,/right ankle/);
});
