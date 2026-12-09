const {test} = require('node:test');
const assert = require('node:assert/strict');
const g = require('../guide');
const sam = {value:'6.2', medicine:'Atorvastatin'};
for (const [q, topic, content] of [
  ['What does my 6.2 result mean?', 'result', /outside/],
  ['What does my pill do?', 'medicine', /liver/],
  ['I eat bacon most mornings', 'breakfast', /porridge/],
  ['What spread instead of butter on toast?', 'breakfast', /vegetable-oil/],
  ['I have whole milk on cereal', 'breakfast', /semi-skimmed/],
  ['How can I be more active?', 'activity', /walk/],
  ['When should we repeat my test?', 'gp', /another blood test/],
  ['Could this run in my family?', 'referral', /lipid clinic/],
  ['Can I halve my tablet?', 'safety', /prescriber/],
  ['Should I stop taking it?', 'safety', /prescriber/],
  ['I have chest pain after walking', 'urgent', /999/],
  ['Do I have a disease?', 'safety', /GP/],
  ['Translate a poem', 'unknown', /couldn’t match/]
]) test(q, () => {const a=g.answer(q,sam); assert.equal(a.topic,topic); assert.match(a.text,content);});
test('sample bounds and units', () => {
  for(const v of ['', '-1','0','21','200 mg/dL','4e1','Infinity','LDL 6.2','<script>']) assert.equal(g.valid(v),false);
  assert.match(g.result('4.9'),/within/); assert.match(g.result('5'),/outside/);
  assert.match(g.result('10'),/specialist/);
});
test('unknown prescription and exact supported alias', () => {
  assert.match(g.answer('What is my tablet for?',{...sam,medicine:'Unknown'}).text,/packet/);
  assert.match(g.answer('What is my tablet for?',{...sam,medicine:'Lipitor 20 mg'}).text,/liver/);
});
test('plain follow up keeps the topic',()=>assert.equal(g.answer('Why?',sam,'activity').topic,'activity'));
test('sample journey has a source, action and GP questions',()=>{
  for(const q of ['my result','my pill','my breakfast','my next visit','specialist']) assert.ok(g.sources[g.answer(q,sam).source]);
  assert.ok(g.answer('breakfast',sam).action); assert.equal(g.questions.length,3);
});
