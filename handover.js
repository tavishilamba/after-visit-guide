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
const pages = ['Dashboard','Residents','Medications','Calendar','Handover'];
const symbols = [
  'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  'M15 21v-2a6 5 0 0 0-12 0v2 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M17 4q6 3 0 7 M18 15q4 1 3 6',
  'M4 12 12 4a5.65 5.65 0 0 1 8 8l-8 8a5.65 5.65 0 0 1-8-8z M8 8l8 8',
  'M3 5h18v16H3z M7 3v4 M17 3v4 M3 10h18 M8 15h2 M14 15h2',
  'M8 5H4v16h16V5h-4 M8 3h8v4H8z M8 14l3 3 5-6'
];
function icon(index) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns,'svg');
  svg.setAttribute('viewBox','0 0 24 24');
  svg.setAttribute('aria-hidden','true');
  const path = document.createElementNS(ns,'path');
  path.setAttribute('d',symbols[index]);
  svg.append(path);
  return svg;
}
let page = 'Dashboard';
let tab = 'Overview';
let dateFilter = '';
let printing = false;
function navigate(destination,index = -1) {
  page = destination;
  selected = index;
  tab = 'Overview';
  dateFilter = '';
  byId('notice').textContent = '';
  render();
  byId('heading').focus({preventScroll:true});
  window.scrollTo(0,0);
}
pages.forEach((label,index) => {
  const link = button(label,() => navigate(label));
  link.prepend(icon(index));
  byId('navigation').append(link);
});
function portrait(index) {
  const face = element('span','','face face' + index);
  face.setAttribute('aria-hidden','true');
  return face;
}
function residentCard(person,index) {
  const card = button('',() => navigate('Residents',index));
  card.className = 'resident';
  const pending = Residence.outstanding(person);
  const count = pending.filter(item => item.kind === 'Task').length;
  const detail = 'Room ' + (index + 1) + ' · Age ' + person.age;
  const tag = count ? count + (count === 1 ? ' open task' : ' open tasks') : 'Tasks clear';
  card.append(portrait(index),element('b',person.name),element('span',detail,'meta'),
    element('span',tag,count ? 'tag lilac' : 'tag green'));
  return card;
}
function showEntry({entry,index,position}) {
  const card = element('article','');
  const info = element('div','','info');
  const active = Residence.active(entry);
  const status = entry.status;
  const tone = ['Taken','Done'].includes(status) ? 'green' :
    ['Declined','Not given','Unknown'].includes(status) ? 'red' :
    status === 'Unconfirmed' ? 'amber' : status === 'Open' ? 'lilac' : 'blue';
  if (selected === -1) {
    const link = button(people[index].name,() => navigate('Residents',index));
    const photo = button('',link.onclick);
    photo.setAttribute('aria-label','Open ' + people[index].name);
    photo.append(portrait(index));
    card.append(photo);
    info.append(link);
  }
  const prefix = ['Medicine','Task','Note'].includes(entry.kind) ? '' : entry.kind + ' · ';
  info.append(element('p',prefix + entry.title));
  info.append(element('div',format(entry.when),'meta'));
  if (entry.note) info.append(element('p',entry.note));
  if (entry.createdBy) info.append(element('div','Added by ' + entry.createdBy + ' · ' + format(entry.created),'meta'));
  if (entry.staff) info.append(element('div','Recorded by ' + entry.staff + ' · ' + format(entry.recorded),'meta'));
  const actions = element('div','','outcome');
  actions.append(element('span',status,'tag ' + tone));
  if (active) {
    const label = entry.kind === 'Medicine' ? 'Record outcome' : 'Update status';
    const update = button(label,() => editOutcome(index,position));
    update.setAttribute('aria-label',label + ' for ' + people[index].name + ' · ' + entry.title);
    actions.append(update);
  }
  card.append(info,actions);
  return card;
}
function render() {
  const person = people[selected];
  const dashboard = page === 'Dashboard';
  const section = printing ? 'Overview' : person ? tab : page;
  const date = new Date();
  byId('date').textContent = date.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  for (const [i,link] of [...byId('navigation').children].entries()) {
    link.setAttribute('aria-pressed',String(pages[i] === page));
  }
  byId('heading').textContent = person ? person.name : dashboard ? 'Shift overview' : page;
  if (person) byId('heading').prepend(portrait(selected));
  byId('subtitle').textContent = person ? 'Room ' + (selected + 1) + ' · Age ' + person.age : {
    Dashboard:'Care and upcoming visits across the apartment.',
    Residents:'Select a resident to see their care record.',
    Medications:'Scheduled checks and recorded outcomes.',
    Calendar:'GP, doctor, hospital and family visits.',
    Handover:'Open tasks, notes and completed work.'
  }[page];
  byId('edit').hidden = !person;
  byId('residents').hidden = !!person || !['Dashboard','Residents'].includes(page);
  byId('roster').replaceChildren(...people.map(residentCard));
  const tabs = byId('tabs');
  tabs.replaceChildren();
  if (person) {
    for (const label of ['Overview','Medical history','Medications','Family','Calendar','Handover']) {
      const control = button(label,() => { tab = label; dateFilter = ''; render(); });
      control.setAttribute('aria-pressed',String(tab === label));
      tabs.append(control);
    }
  }
  const profile = byId('profile');
  profile.replaceChildren();
  const fields = {
    Overview:['conditions','allergies','support','kin'],
    'Medical history':['history','conditions','allergies','support'],
    Medications:['medication','allergies'],
    Family:['kin','phone']
  };
  if (person) {
    const visibleFields = printing ? Object.keys(profileFields).slice(2) : fields[tab] || [];
    for (const field of visibleFields) {
      const detail = element('div','');
      detail.append(element('b',profileFields[field]),person[field]);
      profile.append(detail);
    }
  }
  const rows = people.flatMap((resident,index) => selected < 0 || selected === index ?
    resident.entries.map((entry,position) => ({entry,index,position})) : []);
  const open = rows.filter(row => Residence.active(row.entry)).sort((a,b) => a.entry.when.localeCompare(b.entry.when));
  const closed = rows.filter(row => !Residence.active(row.entry)).sort((a,b) => b.entry.recorded.localeCompare(a.entry.recorded));
  const visits = open.filter(row => !['Medicine','Task'].includes(row.entry.kind));
  const checks = open.filter(row => row.entry.kind === 'Medicine');
  const tasks = open.filter(row => row.entry.kind === 'Task');
  const metrics = byId('metrics');
  metrics.replaceChildren();
  if (dashboard) {
    const counts = [people.length,checks.length,visits.length,tasks.length];
    ['Residents','Checks to log','Planned visits','Open tasks'].forEach((name,i) => {
      const metric = button('',() => navigate(pages[i+1]));
      metric.className = 'metric';
      const symbol = element('span','',['blue','amber','green','lilac'][i]);
      symbol.append(icon(i+1));
      const value = element('span','');
      value.append(element('b',counts[i]),name);
      metric.append(symbol,value);
      metrics.append(metric);
    });
  }
  const lists = byId('lists');
  lists.className = dashboard ? 'overview' : '';
  lists.replaceChildren();
  function group(label,items,destination) {
    const panel = element('section','');
    const title = element('h2',label);
    if (dashboard) title.append(button('View all →',() => navigate(destination)));
    panel.append(title);
    if (items.length) {
      for (const item of items) panel.append(showEntry(item));
    } else panel.append(element('p','No entries in this section.','empty'));
    lists.append(panel);
  }
  if (section === 'Calendar') {
    const filter = element('label','Show date ');
    const input = element('input','');
    input.type = 'date';
    input.value = dateFilter;
    input.onchange = () => { dateFilter = input.value; render(); };
    filter.append(input);
    lists.append(filter,button('All dates',() => { dateFilter = ''; render(); }));
  }
  if (dashboard || section === 'Overview' || section === 'Handover') group('Open tasks',tasks,'Handover');
  if (dashboard || ['Overview','Calendar','Family'].includes(section)) {
    group('Appointments & visits',visits.filter(({entry}) =>
      (printing || !dateFilter || entry.when.startsWith(dateFilter)) && (section !== 'Family' || entry.kind === 'Family')),'Calendar');
  }
  if (dashboard || ['Medications','Overview'].includes(section)) group('Medication checks',checks,'Medications');
  if (dashboard || section === 'Handover' || section === 'Overview') {
    group('Handover notes',closed.filter(row => row.entry.kind === 'Note'),'Handover');
  }
  if (printing || section === 'Medications') group('Recorded outcomes',closed.filter(row => row.entry.kind === 'Medicine'));
  if (printing || section === 'Handover') group('Completed and cancelled work',closed.filter(row => !['Medicine','Note'].includes(row.entry.kind)));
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
window.onbeforeprint = () => { printing = true; render(); };
window.onafterprint = () => { printing = false; render(); };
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
  const defaults = {Medications:'Medicine',Calendar:'GP',Family:'Family',Handover:'Note'};
  const kind = input('kind','Type',defaults[selected < 0 ? page : tab] || 'Task',{values:['Task','Note','Medicine','GP','Doctor','Hospital','Family','Other visit']});
  const title = input('title','Details or medicine name','',{long:true});
  const when = input('when','Date and time on this device',now(),{type:'datetime-local'});
  kind.onchange = () => {
    when.disabled = kind.value === 'Note';
    when.parentElement.hidden = when.disabled;
    title.placeholder = kind.value === 'Medicine' ? 'Fictional medicine check' : '';
  };
  kind.onchange();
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
