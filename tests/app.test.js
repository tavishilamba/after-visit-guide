'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createDomEnv } = require('./helpers/dom_env');

const patientIds = [
  ['walkthrough', 'section'], ['stepCount', 'small'], ['stepTitle', 'h2'],
  ['stepText', 'p'], ['stepSource', 'a'], ['nextStep', 'button'],
  ['backStep', 'button'], ['exitTour', 'button'], ['start', 'button'],
  ['edit', 'button'], ['value', 'span'], ['med', 'strong'],
  ['details', 'form'], ['level', 'input'], ['medicine', 'input'],
  ['error', 'p'], ['cancel', 'button'], ['log', 'div'],
  ['prompts', 'div'], ['ask', 'form'], ['question', 'input'],
  ['notes', 'section'], ['notesTitle', 'h2'], ['summary', 'p'],
  ['change', 'p'], ['questions', 'ul'], ['print', 'button']
];

function bootApp() {
  const env = createDomEnv({ ids: patientIds });
  env.loadScript('guide.js');
  env.loadScript('app.js');
  return env;
}

test('app initializes Sam sample visit, prompts, and GP questions', () => {
  const { doc } = bootApp();
  assert.equal(doc.getElementById('value').textContent, '6.2');
  assert.equal(doc.getElementById('med').textContent, 'Atorvastatin');
  assert.equal(doc.getElementById('questions').children.length, 3);
  assert.equal(doc.getElementById('prompts').children.length, 5);
  assert.match(doc.getElementById('log').textContent, /6\.2 mmol\/L/);
});

test('app rejects invalid cholesterol edits and resets state on valid edit', () => {
  const { doc } = bootApp();
  doc.getElementById('edit').dispatch('click');
  assert.equal(doc.getElementById('details').hidden, false);

  doc.getElementById('level').value = '25';
  doc.getElementById('medicine').value = 'Lipitor';
  doc.getElementById('details').dispatch('submit');
  assert.match(doc.getElementById('error').textContent, /above 0 and up to 20/);
  assert.equal(doc.getElementById('value').textContent, '6.2');

  doc.getElementById('level').value = '6.8';
  doc.getElementById('details').dispatch('submit');
  assert.equal(doc.getElementById('details').hidden, true);
  assert.equal(doc.getElementById('value').textContent, '6.8');
  assert.equal(doc.getElementById('med').textContent, 'Lipitor');
  assert.match(doc.getElementById('summary').textContent, /6\.8 mmol\/L.*Lipitor/);
});

test('app saves habit/referral once, bounds chat log to 41 nodes, and treats HTML as text', () => {
  const { doc } = bootApp();
  const payload = '<img src=x onerror=alert(1)>';
  doc.getElementById('question').value = payload;
  doc.getElementById('ask').dispatch('submit');
  assert.equal(doc.getElementById('log').children[1].tagName, 'P');
  assert.equal(doc.getElementById('log').children[1].textContent, payload);

  doc.getElementById('question').value = 'Would a specialist help?';
  doc.getElementById('ask').dispatch('submit');
  const referralBtn = doc.getElementById('log').children.at(-1).querySelector('BUTTON');
  referralBtn.dispatch('click');
  assert.equal(doc.getElementById('questions').children.length, 4);

  doc.getElementById('question').value = 'Would a specialist help?';
  doc.getElementById('ask').dispatch('submit');
  doc.getElementById('log').children.at(-1).querySelector('BUTTON').dispatch('click');
  assert.equal(doc.getElementById('questions').children.length, 4);

  for (let i = 0; i < 30; i++) {
    doc.getElementById('question').value = 'What does my result mean?';
    doc.getElementById('ask').dispatch('submit');
  }
  assert.ok(doc.getElementById('log').children.length <= 41);
});

test('walkthrough advances, goes back, saves breakfast action, and prints', () => {
  const env = bootApp();
  const { doc } = env;
  doc.getElementById('start').dispatch('click');
  assert.equal(doc.getElementById('walkthrough').hidden, false);
  assert.equal(doc.getElementById('backStep').hidden, true);

  doc.getElementById('nextStep').dispatch('click');
  assert.equal(doc.getElementById('backStep').hidden, false);
  doc.getElementById('backStep').dispatch('click');
  assert.equal(doc.getElementById('backStep').hidden, true);

  for (let i = 0; i < 4; i++) doc.getElementById('nextStep').dispatch('click');
  assert.equal(doc.getElementById('walkthrough').hidden, true);
  assert.match(doc.getElementById('change').textContent, /semi-skimmed milk/i);

  doc.getElementById('print').dispatch('click');
  assert.equal(env.printCount, 1);
});
