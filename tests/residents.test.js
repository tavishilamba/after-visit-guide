const test = require('node:test');
const assert = require('node:assert/strict');
const home = require('../residents');
const people = home.example(new Date(2026,11,31,12));
const medicine = people[0].entries[1];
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
