'use strict';
const Guide = (() => {
  const sources = {
    result: ['NHS · Cholesterol levels', 'https://www.nhs.uk/conditions/high-cholesterol/cholesterol-levels/'],
    habit: ['NHS · Lowering your cholesterol', 'https://www.nhs.uk/conditions/high-cholesterol/how-to-lower-your-cholesterol/'],
    medicine: ['NHS · Atorvastatin', 'https://www.nhs.uk/medicines/atorvastatin/'],
    referral: ['NICE · Specialist review', 'https://www.nice.org.uk/guidance/ng238/chapter/recommendations'],
    urgent: ['NHS · Chest pain', 'https://www.nhs.uk/symptoms/chest-pain/']
  };
  const questions = ['What do my different cholesterol numbers mean for me?', 'What target are we aiming for, and when should I have another blood test?', 'How will we check whether my prescribed medicine is helping?'];
  const referralQuestion = 'Given my results and family history, would advice from a lipid clinic help?';
  function valid(value) {
    return /^\d{1,2}(\.\d{1,2})?$/.test(String(value)) && +value > 0 && +value <= 20;
  }
  function result(value) {
    if (!valid(value)) throw new RangeError('Use a fictional total cholesterol value above 0 and up to 20 mmol/L.');
    const comparison = +value < 5 ? 'within' : 'outside';
    return 'Total cholesterol measures the overall amount of cholesterol in your blood. Your sample of ' + value + ' mmol/L is ' + comparison + ' the NHS guide of below 5 mmol/L for healthy adults. Your GP considers your blood pressure, age and health history to work out what level to aim for.' + (+value > 9 ? ' Ask your GP about specialist assessment for a result this high.' : '');
  }
  const topics = {
    breakfast: 'breakfast toast butter cereal oats porridge croissant pastry bacon sausage fry up morning meal eat food diet swap lunch dinner',
    activity: 'activity exercise walk walking movement active habit fitness daily steps cycling',
    referral: 'referral refer specialist lipid clinic inherited genetic family history runs in family hereditary',
    gp: 'gp doctor appointment questions next visit follow up repeat test check again retest target prepare',
    medicine: 'medicine medication statin atorvastatin lipitor tablet tablets pill pills prescribed prescription liver drug purpose',
    result: 'result number value levels mmol total cholesterol high low blood test mean worried risk'
  };
  const stop = new Set('a an i my it is or of in the to do did me can could should what does how why and for about with have this that you'.split(' '));
  function tokens(text) {
    return [...new Set(text.toLowerCase().match(/[a-z]+/g) || [])].filter(w => !stop.has(w));
  }
  function match(q) {
    const words = tokens(q);
    const entries = Object.entries(topics);
    let best = '', score = 0;
    for (const [key, sample] of entries) {
      const vocab = tokens(sample);
      let hits = 0;
      for (const w of words) if (vocab.includes(w)) hits += 1 / entries.filter(([, s]) => tokens(s).includes(w)).length;
      if (hits > score) { best = key; score = hits; }
    }
    return best;
  }
  function answer(question, patient, previous = '') {
    const q = question.trim().toLowerCase().slice(0, 500);
    const make = (topic, text, source, action) => ({topic, text, source, action});
    if (/chest pain|chest.*tight|can't breathe|cannot breathe|heart attack now/.test(q)) return make('urgent', 'If you have sudden chest pain that does not go away, or severe difficulty breathing, call 999 now. For other new or worrying symptoms, seek medical advice.', 'urgent');
    if (/dose|dosage|missed|side.effect|ache|pregnan|interact|grapefruit|safe to take|how many pill|milligram|allerg|pain|taking too|take more|take less|stop taking|stop it|double up|skip it/.test(q) ||
        /stop|double|skip|switch|instead of|change|cut|halve|increase|reduce/.test(q) && /statin|medicine|medication|tablet|pill|prescription|mg\b/.test(q))
      return make('safety', 'Your pharmacist or prescriber can check what is safe for you, including side effects, missed doses and changes to treatment. Follow the instructions on your prescription. If you have already taken too much, contact NHS 111 for advice now.');
    if (/diagnos|do i have|am i sick/.test(q)) return make('safety', 'Your GP can interpret the full test alongside your medical history and explain whether you have a condition. Ask which parts of the result matter most for you.', 'result');
    let topic = match(q);
    if ((!topic || /^(why|how come|tell me more|why would that help)[?!. ]*$/.test(q)) && /^(why|how come|tell me more)/.test(q) && topics[previous]) topic = previous;
    if (topic === 'result') return make(topic, result(patient.value), 'result');
    if (topic === 'medicine') {
      if (!/^(atorvastatin|lipitor)(\s+\d+(\.\d+)?\s*mg)?$/i.test(patient.medicine.trim())) return make(topic, 'This guide covers atorvastatin (Lipitor). Ask a pharmacist to check the name on your packet and explain what your prescribed medicine does.');
      return make(topic, 'Atorvastatin is a statin. It slows down cholesterol production in the liver, helping lower cholesterol and reduce the chance of a heart attack or stroke. Ask your GP how they will check its effect for you.', 'medicine');
    }
    if (topic === 'breakfast') {
      let action = 'Try wholemeal toast with an unsaturated vegetable-oil spread in place of butter.';
      if (/porridge|cereal|milk|oats/.test(q)) action = 'If you use whole milk on cereal or porridge, try semi-skimmed milk at your next breakfast.';
      if (/bacon|sausage|pastry|croissant|fry.up/.test(q)) action = 'Try plain porridge with fruit one morning in place of the pastry or processed meat.';
      return make(topic, action + ' This swap can reduce saturated fat. Eating less saturated fat can help lower cholesterol.', 'habit', action);
    }
    if (topic === 'activity') return make(topic, 'If walking feels comfortable, try a ten-minute brisk walk after lunch. Regular activity can help lower cholesterol. Start with what feels manageable.', 'habit', 'Try a ten-minute walk after lunch if comfortable.');
    if (topic === 'referral') return make(topic, 'A lipid specialist investigates problems with fats in the blood, including cholesterol that runs high in families. Your GP can consider the full results and family history. You could ask, “' + referralQuestion + '”', 'referral');
    if (topic === 'gp') return make(topic, questions.join('\n\n'), 'result');
    return make('unknown', 'I couldn’t match that question to this cholesterol guide. Try asking about your result, atorvastatin, a breakfast swap, walking or your next GP visit. A GP or pharmacist can help with other questions.');
  }
  return {sources, questions, referralQuestion, valid, result, answer};
})();
if (typeof module !== 'undefined') module.exports = Guide;
