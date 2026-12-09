'use strict';
const byId = id => document.getElementById(id);
const key = 'after-visit.fictional-residents.v1';
const profileFields = {
  name:'Name', age:'Age', conditions:'Current conditions', history:'Medical history',
  allergies:'Allergies', medication:'Medicines on file', support:'Support and preferences',
  kin:'Next of kin and relationship', phone:'Contact number'
};
let people;
let selected = -1;
let snapshot;
const now = () => Residence.localDate(new Date());
function format(value) {
  return new Date(value).toLocaleString('en-GB', {dateStyle:'medium',timeStyle:'short'});
}
function element(tag, text, style) {
  const item = document.createElement(tag);
  item.textContent = text;
  if (style) item.className = style;
  return item;
}
function button(text, action) {
  const item = element('button', text, 'text');
  item.onclick = action;
  return item;
}
function load() {
  snapshot = localStorage.getItem(key);
  people = snapshot ? JSON.parse(snapshot) : Residence.example();
  if (!Array.isArray(people) || people.length !== 5) throw Error('Invalid demo data.');
  render();
}
function choose(index) {
  selected = index;
  render();
  byId('heading').focus();
}
function showEntry({entry, index, position}) {
  const card = element('article','');
  const info = element('div','');
  const active = Residence.active(entry);
  const caution = ['Unconfirmed','Declined','Not given','Unknown'].includes(entry.status);
  info.append(element('span', entry.status, caution ? 'tag attention' : 'tag'));
  if (selected === -1) info.append(button(people[index].name, () => choose(index)));
  info.append(element('p', entry.kind + ' · ' + entry.title));
  const dateLabel = entry.kind === 'Note' ? 'Written ' : 'Scheduled ';
  info.append(element('div', dateLabel + format(entry.when), 'meta'));
  if (entry.note) info.append(element('p',entry.note));
  if (entry.createdBy) info.append(element('div', 'Added by ' + entry.createdBy + ' · ' + format(entry.created), 'meta'));
  if (entry.staff) info.append(element('div','Recorded by ' + entry.staff + ' · ' + format(entry.recorded),'meta'));
  card.append(info);
  if (active) {
    const label = entry.kind === 'Medicine' ? 'Record outcome' : 'Update status';
    const update = button(label, () => editOutcome(index,position));
    update.setAttribute('aria-label',label + ' for ' + people[index].name + ' · ' + entry.title);
    card.append(update);
  }
  return card;
}
function render() {
  const roster = byId('roster');
  roster.replaceChildren();
  for (const [i, person] of [null, ...people].entries()) {
    const index = i - 1;
    const entries = (person ? [person] : people).flatMap(Residence.outstanding);
    const open = entries.filter(e => e.kind === 'Task').length;
    const meds = entries.filter(e => e.kind === 'Medicine').length;
    const name = person ? person.name : 'All residents';
    const initials = person ? name.split(/\s+/).slice(0,2).map(word => word[0]).join('') : '5';
    const row = button('', () => choose(index));
    row.className = '';
    row.setAttribute('aria-pressed',String(selected === index));
    const caption = element('span','');
    caption.append(element('b',name),element('span',open + ' open tasks · ' + meds + ' unconfirmed meds'));
    row.append(element('span',initials,'initials'),caption);
    roster.append(row);
  }
  const person = people[selected];
  byId('heading').textContent = person ? person.name + ' · Age ' + person.age : 'All residents';
  byId('edit').hidden = !person;
  byId('profile').replaceChildren();
  if (person) {
    for (const [field,label] of Object.entries(profileFields).slice(2)) {
      const detail = element('div','');
      detail.append(element('b',label),person[field]);
      byId('profile').append(detail);
    }
  }
  const rows = people.flatMap((p,index) => selected < 0 || selected === index ?
    p.entries.map((entry,position) => ({entry,index,position})) : []);
  const open = rows.filter(row => Residence.active(row.entry)).sort((a,b) => a.entry.when.localeCompare(b.entry.when));
  const closed = rows.filter(row => !Residence.active(row.entry)).sort((a,b) => b.entry.recorded.localeCompare(a.entry.recorded));
  const lists = byId('lists');
  lists.replaceChildren();
  function group(label,items) {
    const section = element('section','');
    section.append(element('h3',label + ' (' + items.length + ')'));
    if (items.length) section.append(...items.map(showEntry));
    else section.append(element('p','No entries in this section.'));
    lists.append(section);
  }
  group('Medication checks',open.filter(r => r.entry.kind === 'Medicine'));
  group('Tasks for the next shift',open.filter(r => r.entry.kind === 'Task'));
  group('Appointments and visits',open.filter(r => !['Medicine','Task'].includes(r.entry.kind)));
  group('Handover notes',closed.filter(r => r.entry.kind === 'Note'));
  group('Recorded medicine outcomes',closed.filter(r => r.entry.kind === 'Medicine'));
  group('Completed and cancelled work',closed.filter(r => !['Medicine','Note'].includes(r.entry.kind)));
}
function input(name, label, value = '', options = {}) {
  const wrapper = element('label',label);
  const field = document.createElement(options.values ? 'select' : options.long ? 'textarea' : 'input');
  if (options.values) {
    for (const choice of options.values) field.add(new Option(choice || 'Choose…',choice));
  } else {
    if (!options.long) field.type = options.type || 'text';
    field.maxLength = options.long ? 500 : 100;
  }
  field.name = name;
  field.required = !options.optional;
  field.value = value;
  wrapper.append(field);
  byId('fields').append(wrapper);
  return field;
}
function openEditor(index, title, submit, change) {
  const original = snapshot;
  byId('context').textContent = (people[index]?.name || 'APARTMENT 1') + ' · FICTIONAL ONLY';
  byId('editorHeading').textContent = title;
  byId('fields').replaceChildren();
  byId('error').textContent = '';
  byId('submit').textContent = submit;
  byId('form').onsubmit = async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    for (const field of event.target.elements) {
      if (field.required && !field.disabled && !field.value.trim()) {
        field.focus();
        byId('error').textContent = 'Please fill in the required field.';
        return;
      }
    }
    byId('submit').disabled = true;
    try {
      if (!navigator.locks) throw Error('Use the HTTPS demo in a browser with Web Locks support to save changes.');
      await navigator.locks.request(key, () => {
        if (localStorage.getItem(key) !== original) throw Error('Another tab saved a change. Close this form and reload before continuing.');
        const next = change(structuredClone(people),data);
        const encoded = JSON.stringify(next);
        localStorage.setItem(key,encoded);
        snapshot = encoded;
        people = next;
      });
      byId('editor').close();
      render();
      byId('notice').textContent = 'Saved in this browser · ' + format(now());
    } catch (error) {
      byId('error').textContent = error.message;
    } finally {
      byId('submit').disabled = false;
    }
  };
}
function present() {
  byId('editor').showModal();
}
byId('cancel').onclick = () => byId('editor').close();
byId('editor').onclose = () => {
  if (localStorage.getItem(key) !== snapshot) {
    load();
    byId('notice').textContent = 'Showing changes from another tab.';
  }
};
byId('print').onclick = () => window.print();
byId('edit').onclick = () => {
  const index = selected;
  openEditor(index,'Edit profile','Save profile',(next,data) => {
    for (const field of Object.keys(profileFields)) next[index][field] = data[field].trim();
    return next;
  });
  for (const [field,label] of Object.entries(profileFields)) {
    const control = input(field,label,people[index][field],{long:['conditions','history','support','medication'].includes(field)});
    if (field === 'age') Object.assign(control,{type:'number',min:'18',max:'120'});
  }
  byId('fields').append(element('p','Changing the medicine list keeps existing scheduled checks and past entries.','meta'));
  present();
};
byId('add').onclick = () => {
  openEditor(selected,'Add an entry','Save entry',(next,data) => {
    const person = next[Number(data.resident)];
    const {kind} = data;
    const time = now();
    const entry = {kind,title:data.title.trim(),when:data.when || time,createdBy:data.staff.trim(),created:time};
    if (kind === 'Note') Object.assign(entry,{status:'Logged',staff:entry.createdBy,recorded:time,createdBy:undefined});
    else if (kind === 'Medicine') entry.status = 'Unconfirmed';
    else entry.status = kind === 'Task' ? 'Open' : 'Planned';
    person.entries.unshift(entry);
    return next;
  });
  const resident = input('resident','Resident','',{values:['']});
  people.forEach((person,index) => resident.add(new Option(person.name + ' · Room ' + (index+1),String(index))));
  if (selected >= 0) resident.value = String(selected);
  const kind = input('kind','Type','Task',{values:['Task','Note','Medicine','GP','Doctor','Hospital','Family','Other visit']});
  const title = input('title','Details or medicine name','',{long:true});
  const when = input('when','Date and time on this device',now(),{type:'datetime-local'});
  kind.onchange = () => {
    when.disabled = kind.value === 'Note';
    when.parentElement.hidden = when.disabled;
    title.placeholder = kind.value === 'Medicine' ? 'Fictional medicine check' : '';
  };
  input('staff','Demo staff name');
  present();
};
function editOutcome(index,position) {
  const entry = people[index].entries[position];
  const medication = entry.kind === 'Medicine';
  openEditor(index,medication ? 'Record medicine outcome' : 'Update status','Save outcome',(next,data) => {
    const entries = next[index].entries;
    entries[position] = Residence.record(entry,data.status,data.staff,data.note,now());
    if (medication && data.status !== 'Taken') {
      entries.unshift({kind:'Task',title:'Review ' + entry.title + ' record with the shift lead · ' + data.status + ' · ' + data.note,
        when:now(),status:'Open',createdBy:data.staff.trim(),created:now()});
    }
    return next;
  });
  byId('fields').append(element('p',entry.title + ' · ' + format(entry.when)));
  const values = medication ? ['','Taken','Declined','Not given','Unknown'] : ['','Done','Cancelled'];
  input('status','Outcome','',{values});
  input('staff','Demo staff name');
  input('note','Handover note (required for exceptions or cancellations)','',{long:true,optional:true});
  present();
}
byId('reset').onclick = () => {
  openEditor(-1,'Reset all five fictional profiles?','Reset all records',() => Residence.example());
  byId('fields').append(element('p','This replaces every local profile, entry and staff note with a fresh example for today.'));
  present();
};
window.addEventListener('storage',event => {
  if (event.key === key || event.key === null) {
    if (byId('editor').open) byId('notice').textContent = 'Records changed in another tab. Reload to see the latest handover.';
    else load();
  }
});
try {
  load();
} catch {
  byId('notice').textContent = 'The demo records could not be opened. Check browser storage access before using this page.';
  byId('add').disabled = true;
  byId('reset').disabled = true;
}
