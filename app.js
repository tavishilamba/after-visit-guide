'use strict';
const el = id => document.getElementById(id);
const tour = [
  {title: 'What does my result mean?', question: 'my result', next: 'Understand the medicine →'},
  {title: 'What is my tablet for?', question: 'my medicine', next: 'Try a breakfast swap →'},
  {title: 'I have cereal with whole milk. What could I change?', question: 'whole milk on cereal', next: 'Save this change and continue →'},
  {title: 'What should I ask my GP?', question: 'my next appointment', next: 'See my appointment notes →'}
];
let step = 0;
const patient = {value:'6.2', medicine:'Atorvastatin'};
const prompts = ['What does my medicine do?', 'What could I change about breakfast?', 'How can I be more active?', 'What should I ask my GP?', 'Would a specialist help?'];
let previous = '';
let addedReferral = false;
function node(tag, text) { const n = document.createElement(tag); n.textContent = text; return n; }
function refresh() {
  el('walkthrough').hidden = true;
  el('value').textContent = patient.value;
  el('med').textContent = patient.medicine;
  el('summary').textContent = Guide.result(patient.value) + ' My prescribed medicine is ' + patient.medicine + '.';
  el('change').textContent = 'Ask about breakfast or activity, then choose a change to add here.';
  el('questions').replaceChildren(...Guide.questions.map(q => node('li', q)));
  el('log').replaceChildren();
  previous = '';
  addedReferral = false;
  respond('What does my result mean?', false);
}
function respond(q, user = true) {
  if (!q.trim()) return;
  const log = el('log');
  if (user) { const m = node('p', q); m.className = 'mine'; log.append(m); }
  const a = Guide.answer(q, patient, previous);
  previous = a.topic;
  const block = node('div', ''); block.className = 'answer';
  block.append(node('small', user ? 'YOUR GUIDE' : 'YOUR RESULT'), node('p', a.text));
  if (a.source) {
    const [label, url] = Guide.sources[a.source];
    const link = node('a', label + ' ↗'); link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer'; block.append(link);
  }
  if (a.action || a.topic === 'referral') {
    const save = node('button', a.action ? 'Use this change in my notes' : 'Add referral question to my notes');
    save.className = 'save';
    save.onclick = () => {
      if (a.action) el('change').textContent = a.action;
      else if (!addedReferral) { el('questions').append(node('li', Guide.referralQuestion)); addedReferral = true; }
      save.textContent = 'Added to appointment notes';
    };
    block.append(save);
  }
  log.append(block);
  while (log.children.length > 41) log.firstElementChild.remove();
  log.scrollTop = log.scrollHeight;
}
for (const question of prompts) {
  const b = node('button', question); b.onclick = () => respond(question); el('prompts').append(b);
}
el('ask').onsubmit = e => { e.preventDefault(); respond(el('question').value); el('question').value = ''; el('question').focus(); };
el('edit').onclick = () => {
  el('details').hidden = false; el('level').value = patient.value; el('medicine').value = patient.medicine;
  el('error').textContent = ''; el('level').focus();
};
function closeForm() { el('details').hidden = true; el('edit').focus(); }
el('cancel').onclick = closeForm;
el('details').onsubmit = e => {
  e.preventDefault();
  const value = el('level').value.trim(), medicine = el('medicine').value.trim();
  if (!Guide.valid(value) || !medicine) { el('error').textContent = 'Enter a sample total cholesterol above 0 and up to 20 mmol/L (up to two decimals), and a medicine name.'; return; }
  Object.assign(patient, {value, medicine}); closeForm(); refresh();
};
el('print').onclick = () => window.print();
refresh();

function showStep() {
  const item = tour[step];
  const reply = Guide.answer(item.question, patient);
  el('walkthrough').hidden = false;
  el('stepCount').textContent = 'SAM\u2019S VISIT · ' + (step + 1) + ' OF ' + tour.length;
  el('stepTitle').textContent = item.title;
  el('stepText').textContent = reply.text;
  const link = el('stepSource');
  link.hidden = !reply.source;
  if (reply.source) [link.textContent, link.href] = Guide.sources[reply.source];
  el('backStep').hidden = step === 0;
  el('nextStep').textContent = item.next;
  el('stepTitle').focus();
}
el('start').onclick = () => { step = 0; showStep(); };
el('exitTour').onclick = () => { el('walkthrough').hidden = true; el('start').focus(); };
el('backStep').onclick = () => { step--; showStep(); };
el('nextStep').onclick = () => {
  const reply = Guide.answer(tour[step].question, patient);
  if (reply.action) el('change').textContent = reply.action;
  if (step + 1 < tour.length) {
    step++;
    showStep();
  } else {
    el('walkthrough').hidden = true;
    el('notesTitle').focus();
    el('notes').scrollIntoView({block: 'start'});
  }
};
