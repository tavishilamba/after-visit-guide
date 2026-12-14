'use strict';
const byId = id => document.getElementById(id);
const previousKey = 'after-visit.fictional-residents.v1';
const previous = new URLSearchParams(location.search).get('profiles') === 'previous';
const key = previous ? previousKey : 'after-visit.fictional-residents.v2';
const profileFields = {
  name:'Name', age:'Age', conditions:'Current conditions', history:'Medical history',
  allergies:'Allergies', medication:'Medicines on file', support:'Support and preferences',
  kin:'Next of kin and relationship', phone:'Contact number'
};
const appearanceFields = {
  height:'Height', weight:'Weight', features:'Build and features', marks:'Scars and distinguishing marks'
};
const units = {height:'cm',weight:'kg'};
let people;
const historyLink = /^#history-([1-9]\d*)$/.exec(location.hash);
let selected = historyLink ? Number(historyLink[1]) - 1 : -1;
let snapshot;
let appName = 'After Visit';
function activeResident(index) {
  return people[index] && !people[index].archived;
}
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
  if (previous && !snapshot) {
    location.replace('handover.html');
    return;
  }
  const switcher = byId('switchProfiles');
  switcher.hidden = !localStorage.getItem(previousKey);
  if (previous) {
    document.body.classList.add('previous');
    document.querySelector('.demo').textContent = 'Earlier demo';
    switcher.href = 'handover.html';
    switcher.textContent = 'Current profiles';
    byId('reset').hidden = true;
  }
  const saved = snapshot ? JSON.parse(snapshot) : Residence.example();
  people = Array.isArray(saved) ? saved : saved.people;
  appName = saved.appName || 'After Visit';
  byId('manage').hidden = previous;
  if (!Array.isArray(people) || !people.length || !people.every(person => person && Array.isArray(person.entries))) throw Error('Invalid demo data.');
  render();
}
let tab = historyLink ? 'Medical history' : 'Wall';
let dateFilter = '';
let wallDate = '';
let printing = false;
byId('wallDate').onchange = event => {
  const day = event.target.value;
  wallDate = day === now().slice(0,10) ? '' : day;
  render();
};
byId('today').onclick = () => { wallDate = ''; render(); };
function updateWallDay() {
  if (people && tab === 'Wall' && !wallDate && byId('wallDate').value !== now().slice(0,10)) render();
}
window.setInterval(updateWallDay,60000);
document.addEventListener('visibilitychange',() => { if (!document.hidden) updateWallDay(); });
function choose(index) {
  selected = index;
  if (index < 0) tab = 'Wall';
  else if (tab !== 'Medical history') tab = 'Overview';
  dateFilter = '';
  byId('notice').textContent = '';
  render();
  byId('heading').focus({preventScroll:true});
  window.scrollTo(0,0);
}
byId('all').onclick = () => choose(-1);
window.addEventListener('hashchange', () => {
  const link = /^#history-([1-9]\d*)$/.exec(location.hash);
  if (link) {
    tab = 'Medical history';
    choose(Number(link[1]) - 1);
  }
});
byId('more').addEventListener('click', event => {
  if (event.target.closest('button')) byId('more').open = false;
});
document.addEventListener('click', event => {
  if (!byId('more').contains(event.target)) byId('more').open = false;
});
function portrait(index) {
  const face = element('span','','face face' + index);
  if (index >= 5) {
    face.className = 'face initials';
    face.textContent = people[index].name.split(/\s+/).slice(0,2).map(word => word[0]).join('').toUpperCase();
  }
  face.setAttribute('aria-hidden','true');
  return face;
}
function residentCard(person,index) {
  const card = button('',() => choose(index));
  card.className = 'resident';
  card.setAttribute('aria-pressed',String(selected === index));
  card.setAttribute('aria-label', person.name);
  card.append(portrait(index),element('span',person.name));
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
    const link = button(people[index].name,() => choose(index));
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
function historyPanel(person) {
  const events = Residence.timeline(person,selected);
  if (!events.length) return;
  const panel = element('section','','timeline');
  panel.append(element('h2','Health and life history'),
    element('p','Fictional timeline · Historical events describe the situation at the time.','meta'));
  const list = element('ol','');
  for (const event of events) {
    const row = element('li','');
    const date = new Date(event.date + 'T12:00:00');
    const time = element('time',date.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}));
    time.dateTime = event.date;
    const summary = element('div','');
    summary.append(element('h3',event.title),element('p',event.text));
    row.append(time,summary);
    list.append(row);
  }
  panel.append(list);
  byId('lists').append(panel);
}
function symptomSupport(person) {
  const panel = byId('lists');
  function topic(title, body, label, url) {
    const section = element('section','');
    const source = element('a',label);
    source.href = url;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    section.append(element('h2',title),element('p',body),source);
    panel.append(section);
  }
  topic('When to get urgent help',
    'Call 999 for severe difficulty breathing, a tight or heavy chest, or sudden confusion. New or unusual symptoms may have a physical cause. If urgent advice is needed and it is not an emergency, call NHS 111.',
    'NHS · Shortness of breath','https://www.nhs.uk/symptoms/shortness-of-breath/');
  topic('If ' + person.name + ' feels panicky',
    'Ask what the person is experiencing and whether this feels familiar. Offer to stay nearby and ask whether calm, slow breathing together would help. Follow their agreed support plan.',
    'NHS · Panic disorder','https://www.nhs.uk/mental-health/conditions/panic-disorder/');
  topic('If sleep is difficult',
    'Ask what kept the person awake, what has helped before and how they feel during the day. Offer a quiet, comfortable space. Arrange a GP review if the problem persists or affects daily life. Check with the GP or pharmacist before using a sleep aid.',
    'NHS · Insomnia','https://www.nhs.uk/conditions/insomnia/');
  topic('Is an as-needed medicine authorised?',
    'This demo has no verified as-needed (PRN) prescription for ' + person.name + '. A symptom or routine medication entry alone cannot authorise a dose. In real care, trained staff must check the person’s current prescription, MAR and individual PRN plan for the indication, dose, route, interval, daily limit and last dose. If instructions are missing or unclear, seek advice from the prescriber or pharmacist before giving anything. Record what happened, any authorised medicine given and the response.',
    'CQC · When required medicines in adult social care','https://www.cqc.org.uk/guidance-regulation/adult-social-care/medicines-information-adult-social-care-services/when-required-medicines-adult-social-care');
}
function roundSummary(period,entries) {
  const block = element('div','','roundSummary');
  block.append(element('h3',period));
  if (!entries.length) block.append(element('p','No check scheduled','meta'));
  for (const entry of entries) {
    const row = element('div','','roundRecord');
    row.append(element('span',entry.title));
    const pending = entry.status === 'Unconfirmed';
    const time = entry.when.slice(11,16);
    const label = pending ? (period === 'Evening' ? 'Due for check' : 'Unconfirmed') : entry.status;
    const tone = pending ? 'amber' : entry.status === 'Taken' ? 'green' : 'red';
    row.append(element('small','Scheduled ' + time,'meta'),element('span',label,'tag ' + tone));
    if (!pending && entry.recorded) row.append(element('small','Logged ' + format(entry.recorded) + (entry.staff ? ' · ' + entry.staff : ''),'meta'));
    block.append(row);
  }
  return block;
}
function addStockReview(container, resident, index, compact) {
  if (previous || printing) return;
  const names = Residence.stockReview(resident,index);
  if (!names.length) return;
  const panel = element('details','','stockReview');
  panel.open = !compact;
  panel.append(element('summary','Daily stock review (' + names.length + ')'),
    element('p','Fictional stock only. Verify prescriptions separately.','meta'));
  const list = element('ul','');
  for (const name of names) list.append(element('li',name));
  panel.append(list);
  container.append(panel);
}
function showAppearance(person) {
  const values = previous ? person.appearance || {} : Residence.appearance(person,selected);
  const panel = element('section','','appearance');
  panel.append(element('h2','Physical appearance'));
  for (const [field,label] of Object.entries(appearanceFields)) {
    const item = element('div','');
    const value = values[field];
    const suffix = units[field] ? ' ' + units[field] : '';
    item.append(element('b',label),value ? value + suffix : 'Not recorded');
    panel.append(item);
  }
  byId('profile').append(panel);
}
function render() {
  if (selected >= 0 && !activeResident(selected)) {
    selected = -1;
    tab = 'Wall';
  }
  byId('appName').textContent = appName;
  byId('brand').setAttribute('aria-label',appName + ' · Patient guide');
  byId('manage').setAttribute('aria-pressed',String(tab === 'Settings'));
  document.title = appName + ' · Residents';
  const person = people[selected];
  const section = printing ? 'Overview' : tab;
  if (!printing) {
    const hash = tab === 'Medical history' ? '#history-' + (selected + 1) : '';
    if (location.hash !== hash) history.replaceState(null,'',location.pathname + location.search + hash);
  }
  byId('date').textContent = new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
  byId('all').setAttribute('aria-pressed',String(!person && tab === 'Wall'));
  const identity = byId('identity');
  identity.querySelector('.face')?.remove();
  let heading = tab + ' · All residents';
  let subtitle = 'Shift handover';
  if (person) {
    identity.prepend(portrait(selected));
    heading = person.name;
    subtitle = 'Age ' + person.age;
  } else if (tab === 'Wall') {
    heading = 'Resident wall';
    subtitle = 'Check medicines below. Open a profile for history, appointments or care records.';
  } else if (tab === 'Settings') {
    heading = 'Manage residents';
    subtitle = appName;
  }
  byId('heading').textContent = heading;
  byId('subtitle').textContent = subtitle;
  byId('edit').hidden = !person;
  const hasResidents = people.some(person => !person.archived);
  byId('add').hidden = !hasResidents || section === 'Wall' || section === 'Settings';
  byId('roster').replaceChildren(...people.flatMap((person,index) => person.archived ? [] : [residentCard(person,index)]));
  const tabs = byId('tabs');
  tabs.replaceChildren();
  const wall = byId('wall');
  wall.hidden = section !== 'Wall';
  byId('wallControls').hidden = wall.hidden;
  const day = wallDate || now().slice(0,10);
  byId('wallDate').value = day;
  wall.replaceChildren();
  if (!wall.hidden && !hasResidents) wall.append(button('Add your first resident',() => editProfile(-1),'primary'));
  if (!wall.hidden) people.forEach((resident,index) => {
    if (resident.archived) return;
    const tile = button('',() => choose(index));
    tile.setAttribute('aria-label','Open profile for ' + resident.name);
    tile.append(portrait(index),element('strong',resident.name),element('span','Age ' + resident.age,'meta'));
    tile.append(element('span','Open profile →','profileLink'));
    const card = element('div','','wallCard');
    const rounds = Residence.wallRounds(resident,day);
    card.append(tile,roundSummary('Morning',rounds.Morning),roundSummary('Evening',rounds.Evening));
    addStockReview(card,resident,index,true);
    wall.append(card);
  });
  const labels = person ? ['Overview','Medical history','Medications','Symptom support','Family','Calendar','Handover']
                        : ['Wall','Overview','Medications','Calendar','Handover'];
  for (const label of labels) {
    const control = button(!person && label === 'Overview' ? 'Shift overview' : label,() => {
      tab = label;
      dateFilter = '';
      render();
      tabs.querySelector('[aria-pressed=true]').focus({preventScroll:true});
    });
    control.setAttribute('aria-pressed',String(tab === label));
    tabs.append(control);
  }
  const biography = byId('lifeStory');
  const paragraphs = person && section === 'Medical history' && !previous ? Residence.lifeStory(person,selected) : [];
  biography.hidden = !paragraphs.length;
  biography.replaceChildren();
  if (paragraphs.length) {
    biography.append(element('h2',person.name.split(' ')[0] + '’s story'),
      element('small','Fictional life history','meta'),...paragraphs.map(text => element('p',text)));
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
    if (!previous && ['Medical history','Overview'].includes(section)) {
      const context = Residence.story(person,selected)[1];
      if (context) {
        const detail = element('div','','contextSummary');
        detail.append(element('b','Background and current priorities'),context);
        profile.append(detail);
      }
    }
    if (!printing && ['Overview','Medical history'].includes(section)) showAppearance(person);
    const visibleFields = printing ? Object.keys(profileFields).slice(2) : fields[tab] || [];
    for (const field of visibleFields) {
      const detail = element('div','');
      detail.append(element('b',profileFields[field]),person[field] || 'Not recorded');
      profile.append(detail);
    }
  }
  const rows = people.flatMap((resident,index) => !resident.archived && (selected < 0 || selected === index) ?
    resident.entries.map((entry,position) => ({entry,index,position})) : []);
  const open = rows.filter(row => Residence.active(row.entry)).sort((a,b) => a.entry.when.localeCompare(b.entry.when));
  const closed = rows.filter(row => !Residence.active(row.entry)).sort((a,b) => b.entry.recorded.localeCompare(a.entry.recorded));
  const visits = open.filter(row => !['Medicine','Task'].includes(row.entry.kind));
  const checks = open.filter(row => row.entry.kind === 'Medicine');
  const tasks = open.filter(row => row.entry.kind === 'Task');
  const lists = byId('lists');
  lists.replaceChildren();
  if (section === 'Settings') manageResidents(lists);
  if (section === 'Medical history' && person && !previous) historyPanel(person);
  function group(label,items) {
    const panel = element('section','');
    const title = element('h2',label);
    if (!items.length && section === 'Overview' && !printing) return;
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
  if (section === 'Overview' || section === 'Handover') group('Open tasks',tasks);
  if (['Overview','Calendar','Family'].includes(section)) {
    group('Appointments & visits',visits.filter(({entry}) =>
      (printing || !dateFilter || entry.when.startsWith(dateFilter)) && (section !== 'Family' || entry.kind === 'Family')));
  }
  if (section === 'Medications') {
    if (person) addStockReview(lists,person,selected,false);
    lists.append(element('p','Fictional scheduled checks only. Times shown are sample record times on this device. Use the authorised medicines administration record (MAR) for actual administration.','meta'));
    for (const period of ['Morning','Afternoon','Evening','Night']) {
      const items = checks.filter(row => Residence.round(row.entry.when) === period);
      if (items.length || ['Morning','Evening'].includes(period)) group(period + ' checks',items);
    }
    if (person) lists.append(button('Panic or sleep concerns →',() => { tab = 'Symptom support'; render(); byId('heading').focus(); }));
  }
  if (section === 'Overview') group('Medication checks',checks);
  if (section === 'Symptom support' && person) symptomSupport(person);
  if (section === 'Handover' || section === 'Overview') {
    group('Handover notes',closed.filter(row => row.entry.kind === 'Note'));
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
  byId('context').textContent = (people[index]?.name || 'ALL RESIDENTS') + ' · FICTIONAL ONLY';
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
        const nextName = data.appName?.trim() || appName;
        const encoded = JSON.stringify(nextName === 'After Visit' ? next : {appName:nextName,people:next});
        localStorage.setItem(key,encoded);
        snapshot = encoded;
        people = next;
        appName = nextName;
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
byId('manage').onclick = () => {
  selected = -1;
  tab = 'Settings';
  render();
  byId('heading').focus();
  window.scrollTo(0,0);
};
function manageResidents(panel) {
  const tools = element('div','','management');
  tools.append(button('Add resident',() => editProfile(-1),'primary'),
    button('Rename app',() => {
      openEditor(-1,'Rename staff app','Save name',next => next);
      input('appName','App name',appName).maxLength = 40;
      present();
    }));
  panel.append(tools,element('p','Changes are saved in this browser. Use fictional details only.','meta'));
  for (const archived of [false,true]) {
    const group = element('section','');
    group.append(element('h2',archived ? 'Archived residents' : 'Active residents'));
    people.forEach((person,index) => {
      if (Boolean(person.archived) !== archived) return;
      const row = element('article','');
      row.append(portrait(index),element('strong',person.name,'info'));
      if (!archived) row.append(button('Edit',() => editProfile(index)));
      const action = archived ? 'Restore' : 'Archive';
      row.append(button(action,() => {
        openEditor(index,action + ' ' + person.name + '?',action,(next) => {
          next[index].archived = !archived;
          return next;
        });
        byId('fields').append(element('p',archived ? 'Return this profile and its records to the wall and shared views.' :
          'Remove this resident from the wall and shared views. You can restore their records here later.'));
        present();
      }));
      group.append(row);
    });
    if (group.children.length > 1) panel.append(group);
  }
}
byId('edit').onclick = () => editProfile(selected);
function editProfile(index) {
  const adding = index === -1;
  const person = people[index] || {};
  const appearance = previous ? person.appearance || {} : Residence.appearance(person,index);
  openEditor(index,adding ? 'Add resident' : 'Edit profile','Save profile',(next,data) => {
    const name = data.name.trim().toLowerCase();
    if ((adding || name !== person.name.toLowerCase()) && next.some((other,i) => i !== index && other.name.toLowerCase() === name)) {
      throw Error('Use a distinct name or restore the existing archived profile.');
    }
    const target = adding ? next.push({entries:[]}) - 1 : index;
    const edits = {};
    for (const field of Object.keys(appearanceFields)) {
      const value = data[field].trim();
      if (value && units[field] && !(Number(value) > 0)) throw Error('Enter a positive measurement or leave it blank.');
      edits[field] = value;
    }
    const changed = Object.keys(edits).some(field => edits[field] !== (appearance[field] || ''));
    if (adding || changed) next[target].appearance = edits;
    if (!previous) next[target].stock = [...new Set(data.stock.split(/\r?\n/).map(item => item.trim()).filter(Boolean))];
    for (const field of Object.keys(profileFields)) next[target][field] = data[field].trim();
    return next;
  });
  for (const [field,label] of Object.entries(profileFields)) {
    const control = input(field,label,person[field] || '',{optional:!['name','age'].includes(field),long:['conditions','history','support','medication'].includes(field)});
    if (field === 'age') Object.assign(control,{type:'number',min:'18',max:'120'});
  }
  byId('fields').append(element('h3','Physical appearance'));
  for (const [field,label] of Object.entries(appearanceFields)) {
    const unit = units[field];
    const control = input(field,unit ? label + ' (' + unit + ')' : label,appearance[field] || '',
      {optional:true,long:!unit,type:unit ? 'number' : 'text'});
    if (unit) Object.assign(control,{min:'0.1',step:'0.1'});
  }
  if (!previous) input('stock','Daily stock review · one name per line',adding ? '' : Residence.stockReview(person,index).join('\n'),{long:true,optional:true});
  byId('fields').append(element('p','Changing the medicine list keeps existing scheduled checks and past entries.','meta'));
  present();
}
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
  people.forEach((person,index) => {
    if (!person.archived) resident.add(new Option(person.name,String(index)));
  });
  if (selected >= 0) resident.value = String(selected);
  const defaults = {Medications:'Medicine',Calendar:'GP',Family:'Family',Handover:'Note'};
  const kind = input('kind','Type',defaults[tab] || 'Task',{values:['Task','Note','Medicine','GP','Doctor','Hospital','Family','Other visit']});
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
  openEditor(-1,'Replace all residents with the five demo profiles?','Reset all records',() => Residence.example());
  byId('fields').append(element('p','This replaces every active and archived profile, entry and staff note with a fresh example for today.'));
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
  byId('manage').disabled = true;
}
