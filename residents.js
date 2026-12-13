'use strict';
const Residence = (() => {
  const histories = [
    ['Sam Patel', [
      ['2012-03-18', 'Loss of family support', 'Sam recalls that his parents asked him to leave home and stopped answering his calls. He stayed with friends until he ran out of places to stay.'],
      ['2012-05-02', 'Sleeping rough', 'Sam told an outreach worker he had been sleeping outside for several weeks. He said broken promises made it hard to trust offers of help.'],
      ['2012-09-14', 'First drug use', 'Sam dates the start of his drug use to this period. He recalls using drugs to cope with fear and sleepless nights.'],
      ['2013-02-07', 'Emergency care', 'An emergency department record describes an admission after Sam became unwell following drug use. He left hospital with no stable address.'],
      ['2014-06-23', 'A regular contact', 'Sam moved into supported housing. He agreed to meet the same recovery worker each week and wanted advance notice of staff changes.'],
      ['2022-11-09', 'Road accident', 'Sam described nightmares and avoiding car journeys after an accident. A later mental health assessment recorded PTSD.'],
      ['2025-04-16', 'Contact with Mira', 'Sam resumed contact with his sister Mira. He chose her as his family contact and asked staff to speak with him before contacting other relatives.'],
      ['2026-12-03', 'Support review', 'Sam asked for written plans and a clear explanation if arrangements change. He wants to decide on the day whether someone accompanies him to the GP.']
    ]],
    ['Ruth Evans', [
      ['2022-08-12', 'First recovery appointment', 'Ruth told her GP that her drug use had become difficult to manage. She accepted a referral to a local recovery service.'],
      ['2023-04-20', 'Pregnancy support', 'Ruth met her midwife and recovery worker to discuss her pregnancy, housing and what support would be available after the birth.'],
      ['2023-10-06', 'Birth of her baby', 'Ruth gave birth in hospital. She asked her brother Ben to be her contact during the admission.'],
      ['2023-10-11', 'Baby placed in foster care', 'Children’s services arranged foster care after an assessment raised concerns about ongoing drug use and Ruth’s ability to provide consistent, safe care at that time. Ruth described the separation as devastating.'],
      ['2023-11-17', 'Past self-harm', 'Ruth disclosed that she had harmed herself after the separation. A mental health practitioner met with her and they wrote a support plan together.'],
      ['2024-02-08', 'Support after family contact', 'Ruth said contact visits could bring up grief. She asked for a private check-in afterwards and the choice to talk or have quiet time.'],
      ['2025-09-15', 'Return to college', 'Ruth started a college course and arranged weekly meetings with her recovery worker around classes.'],
      ['2026-12-02', 'Support review', 'Ruth asked staff to check in privately after class and let her decide when to discuss her child. She wants staff to ask before sharing personal information with visitors.']
    ]],
    ['Amina Khan', [
      ['2018-06-04', 'First contact with mental health services', 'Amina told her GP that hearing voices was making it difficult to concentrate at work. She asked her sister Leila to attend the first appointment.'],
      ['2019-03-26', 'Specialist assessment', 'A community psychiatry assessment recorded schizophrenia. Amina requested a written summary so she could read it at home.'],
      ['2024-08-19', 'Hospital admission', 'Amina agreed to a hospital stay after a period of distress and little sleep. She found busy meetings overwhelming.'],
      ['2024-09-12', 'Return home', 'The discharge meeting included Amina and her community nurse. They agreed who would visit and when.'],
      ['2026-11-27', 'Preparing for the next review', 'Amina would like a quiet meeting with one person speaking at a time. She wants to choose whether Leila joins her for each appointment.']
    ]],
    ['Leo Brooks', [
      ['2019-05-21', 'Asthma review', 'Leo’s GP recorded asthma. Leo asked for appointments that fitted around his work shifts.'],
      ['2023-10-02', 'Change in sleep', 'Leo reported waking repeatedly after moving to rotating shifts. He described feeling exhausted on the journey home.'],
      ['2024-01-18', 'GP assessment', 'The GP recorded insomnia. Leo chose to keep a sleep diary and bring it to his next visit.'],
      ['2025-06-11', 'Impact on daily life', 'Leo said he had missed morning appointments after difficult nights. He requested short text reminders and later appointments.'],
      ['2026-12-01', 'Home visit preparation', 'Leo wants to discuss his diary with the visiting doctor. He asked staff to check with him before printing or sharing it.']
    ]],
    ['June Green', [
      ['2020-11-30', 'First disclosure', 'June described an experience that left her anxious around unexpected visitors. She asked for the details to stay private.'],
      ['2021-03-10', 'Counselling began', 'June began meeting a counsellor. She identified having a choice about where to meet as especially important.'],
      ['2023-07-05', 'Physical health review', 'Her GP recorded an underactive thyroid after investigating persistent tiredness. June wanted her physical health discussed alongside her anxiety.'],
      ['2025-09-22', 'Starting a design course', 'June enrolled in a part-time course and asked for advance notice of appointments so she could plan her classes.'],
      ['2026-12-04', 'Planning family visits', 'June chose her cousin Alex as her family contact. She would like staff to confirm the time and place of visits with her first.']
    ]]
  ];
  function timeline(person, index) {
    const record = histories[index];
    if (!record || record[0] !== person.name) return [];
    return record[1].map(([date, title, text]) => ({date, title, text}));
  }
  const stories = [
    ['Enjoys sketching buildings and planning walking routes.', 'After years of uncertain housing, familiar staff and reliable arrangements matter to Sam. Counselling and reconnecting with Mira have helped him rebuild a routine. Before a GP visit he likes a written agenda and the choice of company on the journey.'],
    ['Studies at college and likes making playlists for the bus.', 'College gives Ruth structure alongside weekly recovery appointments. Family contact can bring both joy and grief. She wants to choose whether to talk afterwards and whether her brother is involved in discussions.'],
    ['Likes gardening with her sister and keeping a paper diary.', 'Amina is settling back into home life after hospital care. Planning visits with her community nurse helps her retain control of her week. A short written summary after appointments lets her revisit decisions in her own time.'],
    ['Enjoys music and playing five-a-side when his shifts allow.', 'Rotating shifts disrupted Leo’s sleep and made early appointments hard to attend. He wants to take his own sleep diary to the doctor and choose what to share. When talking about a difficult night, ask how it affected his day and what he would like recorded.'],
    ['Is building a portfolio for her part-time design course.', 'June balances counselling and physical-health appointments with her course. Unexpected visits can leave her unsettled. Agreeing the time, place and people beforehand helps her decide how to take part.']
  ];
  function story(person,index) {
    return histories[index]?.[0] === person.name ? stories[index] : [];
  }
  function round(when) {
    const hour = Number(when.slice(11,13));
    if (hour >= 5 && hour < 12) return 'Morning';
    if (hour >= 12 && hour < 17) return 'Afternoon';
    if (hour >= 17 && hour < 22) return 'Evening';
    return 'Night';
  }
  function wallRounds(person, day) {
    const result = {Morning:[], Evening:[]};
    const records = person.entries.filter(entry => entry.kind === 'Medicine' && entry.when.slice(0,10) === day);
    for (const entry of records.sort(order)) {
      const period = round(entry.when);
      if (result[period]) result[period].push(entry);
    }
    return result;
  }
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
      const evening = ['Emollient cream','Prescribed acne gel','Lubricating eye drops','Beclometasone inhaler','Emollient ointment'][index];
      const previous = {
        kind:'Medicine', title:medication, when:at(-1, 8), status:index === 2 ? 'Declined' : 'Taken',
        staff:'Jo', recorded:at(-1, 8, 10), note:index === 2 ? 'Shift lead informed. See handover task.' : 'Sample entry from the previous shift.'
      };
      return {
        name, age, conditions, history, allergies, kin, support, medication:[...new Set([medication,evening])].join(' · '),
        phone:'07700 90010' + index,
        entries:[
          previous,
          {kind:'Medicine', title:medication, when:at(0, 8), status:'Unconfirmed'},
          {kind:visit, title:place, when:at(1, 10 + index), status:'Planned'},
          {kind:'Task', title:task, when:at(0, 16), status:'Open'},
          {kind:'Task', title:'Updated the shared calendar', when:at(-1, 15), status:'Done', staff:'Jo', recorded:at(-1, 15, 5), note:'Visit confirmed.'},
          {kind:'Medicine', title:evening, when:at(0,20), status:'Unconfirmed'},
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
  return {example, localDate, active, outstanding, record, timeline, story, round, wallRounds};
})();
if (typeof module !== 'undefined') module.exports = Residence;
