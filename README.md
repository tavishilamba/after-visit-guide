# After Visit Guide

An independent educational assistant for a fictional adult after an NHS cholesterol appointment. The sample starts with Sam, a total cholesterol of 6.2 mmol/L and a prescription for atorvastatin. No credentials or package installation required.

## Try the prototype

Open index.html in a modern browser, or run `python -m http.server 8742 --bind 127.0.0.1` in this directory and visit http://127.0.0.1:8742.

1. Read Sam’s result. Use **Edit** to enter another sample total cholesterol result in mmol/L and a prescription name.
2. Ask “What does my pill do?” The prototype covers atorvastatin and its brand Lipitor. Other medicines prompt a pharmacist check.
3. Ask “I have cereal with whole milk. What could I change?” Choose **Use this change in my notes**.
4. Ask “Would a specialist help?” Add the referral question. Read or print the appointment notes.

Applying visit edits resets the conversation and notes. Refreshing restores the fictional sample. The browser holds the session in memory. The assistant uses local text retrieval over authored NHS- and NICE-linked answers. Its scope is adult total cholesterol, one medicine, habits and visit preparation. Complex or ambiguous wording can be misunderstood.

## Development

Run `node --check app.js` and `node --test tests/guide.test.js` (tested on Node 24). See [engineering checkpoint](ENGINEERING.md) for the assessment, architecture, requirement mapping, risks, roadmap and evidence. Clinical and patient usability review are open. The prototype has no NHS affiliation.
