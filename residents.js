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
  const lifeStories = {
    'Sam Patel': [
      'Sam can draw the front of the old library from memory, right down to the chipped stone above its door. In the spring of 2012 he knew exactly when the library opened. After his parents asked him to leave in March, he spent a few weeks on friends’ sofas. By May he was sleeping outside. The library was somewhere he could sit with his sketchbook for an afternoon without having to explain why he was there.',
      'Sam remembers September 2012 as the point when he began using drugs to get through nights spent cold, frightened and awake. In February 2013 he became ill and went to hospital. On discharge, someone asked for the address they should write to. That question stayed with him. The practical problem of receiving a letter outlasted the hospital stay.',
      'Moving into supported housing in June 2014 meant having a front door and a letterbox of his own. Trust took longer. One recovery worker used to meet him on Thursdays. When she was away, she told him in advance who would be coming. After a few weeks he started bringing his drawings along. An accident in 2022 made even short car journeys frightening again. He began seeing a trauma counsellor and sometimes worked out a walking route to an appointment by drawing the buildings along the way.',
      'In April 2025 he and his sister Mira met for tea. They have stayed in touch, on terms they chose together. These days Sam likes to keep the next appointment on a slip of paper by the door. If the time changes, he wants to hear it from someone who knows him. Some mornings he asks for company on the walk to the surgery. On others he has already put his sketchbook in his pocket and wants to go alone.'
    ],
    'Ruth Evans': [
      'On the bus to college Ruth builds playlists exactly long enough for the journey. Her brother Ben sends suggestions, usually songs that make her roll her eyes. He was also the person she wanted beside her in October 2023 when she gave birth. She remembers him trying to fasten the tiny poppers on a sleepsuit with hands that looked far too big for the job.',
      'Ruth had gone to her GP about her drug use in August 2022. During pregnancy she met her midwife and recovery worker to talk about where she would live and how she would look after the baby. On 11 October 2023, five days after the birth, children’s services arranged for the baby to live with foster carers. The assessment described concerns about ongoing drug use and the care she could provide at that time. For Ruth, the immediate reality was going home with the hospital bag she had packed for two.',
      'In November she told a mental health practitioner that she had harmed herself after the separation. Together they wrote down who she could turn to when she felt overwhelmed. Later, after a contact visit, she found herself in a busy lounge with three people asking how it had gone. She wanted to tell Ben one small, happy thing about the visit before answering anybody else. That evening helped her find the words to ask for privacy.',
      'When college started in September 2025, she moved her recovery appointments around her classes. She liked being the person a classmate asked for lecture notes. On a difficult afternoon, a familiar member of staff can offer a cup of tea and a quieter place to sit. Ruth might talk about her child, ask to call Ben, or want help finding the bus timetable. She wants to be the one who chooses where that conversation goes.'
    ],
    'Amina Khan': [
      'Amina and her sister Leila grow herbs on a windowsill. Leila buys the plants and loses the labels. Amina keeps track of which pot needs turning and writes the names on strips of card. She has kept a paper diary for years, with shopping lists tucked between pages of appointments and small things she wants to remember.',
      'In June 2018 Amina found it difficult to follow conversations at work while she was hearing voices. She asked Leila to come to the GP because she worried she would lose her place halfway through describing it. When a specialist recorded a diagnosis of schizophrenia in March 2019, Amina asked for the explanation in writing. She wanted to read it at her own pace and come back with questions in her own words.',
      'By August 2024 she had slept very little for several nights and felt increasingly distressed. She agreed to go into hospital. One meeting from that stay stands out. Several people introduced themselves in quick succession and, by the time a question reached her, she was still trying to remember the first person’s name. At her September discharge meeting, she and her community nurse sat together with her diary and wrote in the first home visit before she left.',
      'Ahead of a review, Amina sometimes marks one question with a star. It is the one she wants answered even if she gets tired. A quiet room and a pause after each question give her time to speak. She and Leila are close, and some weeks she invites her along. On other weeks she would rather tell her sister about the appointment afterwards, over the windowsill plants.'
    ],
    'Leo Brooks': [
      'Leo used to be the one texting everyone to see who was up for five-a-side. He liked the music on the way there almost as much as the game. He was already fitting asthma reviews around work in 2019, but he usually knew which evenings would be his. That changed when his shifts began rotating in autumn 2023.',
      'After a late shift he could be exhausted on the bus and wide awake by the time he got into bed. On other nights he fell asleep easily, then watched the room get lighter after waking in the early hours. He stopped saying yes to football until the last minute. His brother Jay kept sending him the kick-off time anyway, which Leo appreciated.',
      'At his January 2024 GP appointment, insomnia was recorded and Leo decided to keep a sleep diary. Some entries were just a shift time and two words about the next day. One described getting on the right bus, riding past his stop and arriving too late for a morning appointment. In June 2025 he explained why afternoon appointments and a short text were easier for him to manage.',
      'For the home visit planned in December 2026, Leo has marked a few diary pages he wants to show the doctor. Other pages have personal thoughts in the margins. He would like someone to ask which pages he wants printed. What he hopes to get across is how a poor night follows him into the afternoon, including the days when he looks wide awake and still struggles to keep up with a conversation.'
    ],
    'June Green': [
      'June collects scraps of colour for her design portfolio. A bus ticket, a twist of thread and a corner of a magazine page can sit together for weeks before she decides what to make of them. Her cousin Alex is good company for this. They can sit at the same table for an hour, working on different things, without either feeling obliged to fill the silence.',
      'In November 2020 June spoke about an experience that had left her anxious when people arrived unexpectedly. She chose to keep the details private. When counselling began in March 2021, one of the first things she and the counsellor settled was where to sit. Being able to choose a familiar room made it easier for her to come back the following week.',
      'During 2023 June grew tired enough that even laying out her materials felt like a job for another day. She wanted a chance to describe the tiredness in its own right. Her GP investigated it and recorded an underactive thyroid in July. June remembers the relief of having time in that conversation for both the anxiety and the way her body felt.',
      'She began a part-time design course in September 2025. Her timetable now hangs beside the worktable, and advance notice of a visit means she can finish a class or clear a space for Alex. She might welcome a visit in the lounge one afternoon and prefer a short walk another day. A text asking what would suit her gives her a chance to look forward to seeing someone.'
    ]
  };
  function lifeStory(person,index) {
    return histories[index]?.[0] === person.name ? lifeStories[person.name] : [];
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

  // Fictional inventory exercises only. These names never create medicine events.
  const dailyStock = [
    ['Thiamine', 'Vitamin B compound', 'Lamotrigine', 'Promethazine'],
    ['Thiamine', 'Vitamin B compound strong', 'Procyclidine', 'Clarithromycin'],
    ['Procyclidine', 'Thiamine', 'Epilim', 'Promethazine hydrochloride'],
    ['Atomoxetine', 'Lamotrigine', 'Vitamin B compound', 'Thiamine'],
    ['Epilim', 'Procyclidine', 'Vitamin B compound strong', 'Promethazine', 'Thiamine']
  ];
  function stockReview(person,index) {
    if (Array.isArray(person.stock)) return person.stock;
    return histories[index]?.[0] === person.name ? [...dailyStock[index]] : [];
  }

  const appearanceExamples = [
    {
      height:'176', weight:'84',
      features:'Broad shoulders and a stocky build. Sam has a shaved head, thick dark eyebrows and a close-trimmed beard with a few grey hairs at the chin. He wears rectangular black glasses.',
      marks:'A flat, pale scar about 4 cm long runs down the outside of his right knee. A small round birthmark sits just above his left elbow.'
    },
    {
      height:'163', weight:'57',
      features:'Slight build with narrow shoulders. Ruth has short copper hair with a cropped fringe, light freckles across her nose and a small ring in her left nostril. She often wears silver hoop earrings.',
      marks:'A thin, curved scar about 2 cm long sits on the back of her left hand near the base of the thumb. She has a small brown mole on her right shoulder.'
    },
    {
      height:'168', weight:'69',
      features:'Medium build with a long, oval face, dark arched eyebrows and dimples when she smiles. Amina often wears a plum headscarf and a grey knitted cardigan.',
      marks:'A small, round, slightly raised scar on the outside of her left upper arm measures about 1 cm across. A lighter patch of skin is visible on her right wrist.'
    },
    {
      height:'185', weight:'77',
      features:'Tall and lean with long limbs. Leo has short, tightly coiled black hair, a high forehead and a faint moustache. He often wears a mustard sweatshirt.',
      marks:'A narrow, healed scar about 5 cm long runs diagonally across the front of his left shin. A small dark birthmark is visible below his right elbow.'
    },
    {
      height:'159', weight:'61',
      features:'Short stature with a compact build. June has straight dark brown hair extending past her shoulders, a blunt fringe, a tapered chin and a small dimple in her left cheek.',
      marks:'A faint horizontal scar about 3 cm long lies just above the outside of her right ankle. Two small freckles sit close together on her left forearm.'
    }
  ];
  function appearance(person,index) {
    if (person.appearance) return person.appearance;
    if (!person.name || histories[index]?.[0] !== person.name) return {};
    return {...appearanceExamples[index]};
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
      const evening = index === 3 ? medication : null;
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
          ...(evening ? [{kind:'Medicine', title:evening, when:at(0,20), status:'Unconfirmed'}] : []),
          ...(index === 1 ? [{kind:'Task', title:'Offer Ruth a private check-in after class and ask if she wants to talk or have quiet time', when:at(0,18), status:'Open'}] : []),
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
  return {example, appearance, stockReview, localDate, active, outstanding, record, timeline, story, lifeStory, round, wallRounds};
})();
if (typeof module !== 'undefined') module.exports = Residence;
