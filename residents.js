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
      ['Sam Patel', 68, 'High cholesterol', 'Knee replacement in 2022', 'Penicillin', 'Mira Patel · daughter', 'Prefers written reminders. Uses a walking stick outside.', 'Atorvastatin', 'GP', 'Oak surgery · bring appointment notes', 'Confirm transport to the surgery'],
      ['Ruth Evans', 81, 'Osteoarthritis', 'Previous wrist fracture', 'None recorded', 'Ben Evans · son', 'Uses a frame. Please allow extra time to answer the door.', 'Paracetamol', 'Family', 'Ben visiting in the lounge', 'Set aside the family photo album'],
      ['Amina Khan', 73, 'High blood pressure', 'Cataract surgery in 2023', 'Latex', 'Leila Khan · sister', 'Wears hearing aids. Prefers face-to-face conversations.', 'Amlodipine', 'Hospital', 'Eye clinic · outpatient reception', 'Check the appointment letter for the clinic entrance'],
      ['Leo Brooks', 66, 'Asthma', 'Previous hospital stay for asthma', 'None recorded', 'Jay Brooks · brother', 'Independent indoors. Enjoys a quiet breakfast.', 'Beclometasone inhaler', 'Doctor', 'Home visit · community doctor', 'Write down questions for the home visit'],
      ['June Green', 78, 'Underactive thyroid', 'Hip replacement in 2021', 'Adhesive dressings', 'Alex Green · child', 'Uses large print. Likes a reminder before visitors arrive.', 'Levothyroxine', 'Family', 'Alex visiting after lunch', 'Check whether Alex can stay for tea']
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
