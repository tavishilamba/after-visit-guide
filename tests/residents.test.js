const test = require('node:test');
const assert = require('node:assert/strict');
const home = require('../residents');
const people = home.example(new Date(2026,11,31,12));
const medicine = people[0].entries[1];
test('each fictional narrative is tied to the matching resident and roster position', () => {
  for (const [index,person] of people.entries()) {
    assert.ok(home.lifeStory(person,index).length >= 3);
    assert.deepEqual(home.lifeStory(person,(index+1)%people.length),[]);
    assert.deepEqual(home.lifeStory({...person,name:'Another person'},index),[]);
  }
});
test('wall shows only this resident’s dated morning and evening medicine records in order', () => {
  const made = (when,status,title) => ({kind:'Medicine',when,status,title});
  const late = made('2026-12-31T10:30','Declined','B');
  const early = made('2026-12-31T08:00','Taken','A');
  const evening = made('2026-12-31T20:00','Unconfirmed','C');
  const resident = {entries:[late,evening,early,{...early,kind:'Task'},
    {...early,when:'2026-12-30T08:00'}, {...early,when:'2026-12-31T13:00'}]};
  assert.deepEqual(home.wallRounds(resident,'2026-12-31'),{Morning:[early,late],Evening:[evening]});
  assert.deepEqual(home.wallRounds(resident,'2027-01-01'),{Morning:[],Evening:[]});
  evening.status = 'Unknown';
  assert.equal(home.wallRounds(resident,'2026-12-31').Evening[0].status,'Unknown');
});
test('each resident has a biography and only scheduled medicine checks', () => {
  for (const [index,p] of people.entries()) {
    assert.equal(home.story(p,index).length,2);
    assert.deepEqual(home.story({...p,name:'Other person'},index),[]);
    const checks = home.outstanding(p).filter(e => e.kind === 'Medicine');
    assert.deepEqual(checks.map(e => home.round(e.when)),index === 3 ? ['Morning','Evening'] : ['Morning']);
    assert.ok(checks.every(e => p.medication.includes(e.title) && e.status === 'Unconfirmed'));
  }
  assert.equal(home.round('2026-12-13T13:00'),'Afternoon');
  assert.equal(home.round('2026-12-13T23:00'),'Night');
});
test('all fictional histories have valid ordered dates and stay with their resident', () => {
  people.forEach((person,index) => {
    const items = home.timeline(person,index);
    assert.ok(items.length >= 5);
    items.forEach(({date,title,text},i) => {
      assert.equal(new Date(date).toISOString().slice(0,10),date);
      assert.ok(title && text && (!i || date > items[i-1].date));
    });
    assert.deepEqual(home.timeline({...person,name:'Different resident'},index),[]);
  });
  assert.equal(home.timeline(people[0],0)[0].date,'2012-03-18');
  assert.match(home.timeline(people[1],1).map(item => item.text).join(' '),/foster care/);
});
test('the five younger adults have distinct support preferences and histories', () => {
  assert.deepEqual(people.map(person => person.age), [38,24,34,29,27]);
  for (const field of ['history','support','kin']) {
    assert.equal(new Set(people.map(person => person[field])).size,5);
  }
});
test('five independent profiles and chronological rollover', () => {
  assert.equal(new Set(people.map(p => p.name)).size, 5);
  assert.equal(home.outstanding(people[0]).at(-1).when, '2027-01-01T10:00');
  assert.ok(people.every(p => p.kin && p.phone && p.conditions && p.history && p.medication));
});
test('a scheduled entry carries no assumption of administration', () => {
  assert.equal(medicine.status, 'Unconfirmed');
  assert.throws(() => home.record(medicine,'Taken','Jo','','2026-12-31T07:59'));
  assert.throws(() => home.record(medicine,'Taken','','','2026-12-31T12:00'));
  assert.throws(() => home.record(medicine,'Declined','Jo','','2026-12-31T12:00'));
});
test('staff outcomes are dated, final, and separate from other residents', () => {
  const outcome = home.record(medicine,'Declined','Jo','Informed lead','2026-12-31T12:00');
  assert.equal(outcome.recorded,'2026-12-31T12:00');
  assert.equal(home.active(outcome),false);
  assert.equal(people[1].entries[1].status,'Unconfirmed');
  assert.throws(() => home.record(outcome,'Taken','Jo','','2026-12-31T12:01'));
});
test('completed work leaves the open queue', () => {
  const item = home.record(people[0].entries[3],'Done','Sam','Booked','2026-12-31T14:00');
  assert.deepEqual(home.outstanding({entries:[item]}),[]);
});

test('daily stock examples stay separate from scheduled outcomes and renamed profiles', () => {
  for (const [index,person] of people.entries()) {
    const names = home.stockReview(person,index);
    assert.ok([4,5].includes(names.length));
    assert.equal(new Set(names).size,names.length);
    assert.ok(person.entries.every(entry => !names.includes(entry.title)));
    assert.deepEqual(home.stockReview({...person,name:'Different person'},index),[]);
  }
  assert.ok(people[1].entries.some(e => e.kind === 'Task' && e.title.includes('private check-in')));
});
