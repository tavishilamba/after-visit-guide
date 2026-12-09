'use strict';
const Residence = (() => {
  function localDate(date) {
    const offset = date.getTimezoneOffset() * 60000;
    return new Date(date.getTime() - offset).toISOString().slice(0, 16);
  }

  function example(now = new Date()) {
    function at(days, hour, minutes = 0) {
      const date = new Date(now);
      date.setDate(date.getDate() + days);
      date.setHours(hour, minutes, 0, 0);
      return localDate(date);
    }
    const people = [
      ['Sam Patel', 38, 'Post-traumatic stress disorder (PTSD) · High cholesterol', 'Sam has been seeing a trauma counsellor since a road accident.', 'Penicillin', 'Mira Patel · sister', 'Knock and wait for an answer. Sam prefers to plan appointments in writing.', 'Atorvastatin', 'GP', 'Oak surgery · review sleep and cholesterol results', 'Ask Sam if he wants company on the journey to the GP'],
      ['Ruth Evans', 24, 'Recovery from substance use · Migraine', 'Ruth meets a local recovery worker weekly and recently returned to college.', 'None recorded', 'Ben Evans · brother', 'Ruth likes a private check-in after class. Ask before discussing her recovery with visitors.', 'Propranolol', 'Family', 'Ben visiting after college', 'Check which time Ruth prefers for her recovery group'],
      ['Amina Khan', 34, 'Schizophrenia', 'Amina returned home after a hospital stay and has regular contact with her community mental health team.', 'Latex', 'Leila Khan · sister', 'Amina prefers one person speaking at a time and a quiet place to talk.', 'Aripiprazole', 'Hospital', 'Mental health outpatient clinic · care review', 'Ask Amina whether she would like Leila at the review'],
      ['Leo Brooks', 29, 'Insomnia · Asthma', 'Leo has had difficulty staying asleep since changing shifts. He keeps a sleep diary.', 'None recorded', 'Jay Brooks · brother', 'Leo prefers afternoon appointments and short reminders by text.', 'Beclometasone inhaler', 'Doctor', 'Home visit · discussion about sleep', 'Check whether Leo wants his sleep diary printed'],
      ['June Green', 27, 'Anxiety following trauma · Underactive thyroid', 'June is working with a counsellor and has started a part-time design course.', 'Adhesive dressings', 'Alex Green · cousin', 'June likes advance notice of visitors and time to decide where to meet.', 'Levothyroxine', 'Family', 'Alex visiting after lunch', 'Confirm June’s preferred meeting place for the visit']
    ];
    return people.map(([name, age, conditions, history, allergies, kin, support, medication, visit, place, task], index) => {
      const previous = {
        kind:'Medicine', title:medication, when:at(-1, 8), status:index === 2 ? 'Declined' : 'Taken',
        staff:'Jo', recorded:at(-1, 8, 10), note:index === 2 ? 'Shift lead informed. See handover task.' : 'Sample entry from the previous shift.'
      };
      return {
        name, age, conditions, history, allergies, kin, support, medication,
        phone:'07700 90010' + index,
        entries:[
          previous,
          {kind:'Medicine', title:medication, when:at(0, 8), status:'Unconfirmed'},
          {kind:visit, title:place, when:at(1, 10 + index), status:'Planned'},
          {kind:'Task', title:task, when:at(0, 16), status:'Open'},
          {kind:'Task', title:'Updated the shared calendar', when:at(-1, 15), status:'Done', staff:'Jo', recorded:at(-1, 15, 5), note:'Visit confirmed.'},
          ...(index === 2 ? [{kind:'Task', title:'Confirm follow-up with shift lead about yesterday’s declined entry', when:at(0, 9), status:'Open'}] : [])
        ]
      };
    });
  }
  const active = entry => ['Open','Planned','Unconfirmed'].includes(entry.status);
  const order = (a, b) => a.when.localeCompare(b.when);
  function outstanding(person) {
    return person.entries.filter(active).sort(order);
  }
  function record(entry, status, staff, note, now) {
    const allowed = entry.kind === 'Medicine' ? ['Taken','Declined','Not given','Unknown'] : ['Done','Cancelled'];
    if (!active(entry) || !allowed.includes(status) || !staff.trim()) throw Error('Check the record and staff name.');
    if (entry.kind === 'Medicine' && entry.when > now) throw Error('This sample medicine event is still in the future.');
    if (['Declined','Not given','Unknown','Cancelled'].includes(status) && !note.trim()) throw Error('Add a reason or handover note.');
    return {...entry, status, staff:staff.trim(), note:note.trim(), recorded:now};
  }
  return {example, localDate, active, outstanding, record};
})();
if (typeof module !== 'undefined') module.exports = Residence;
