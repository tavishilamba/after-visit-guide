# After Visit Guide

Sam comes home from a GP appointment with a cholesterol result and a new prescription. What does the number mean? What could Sam change at breakfast tomorrow? This interactive example turns those questions into a short note to take to the next appointment.

**[Open the live demo](https://tavishilamba.github.io/after-visit-guide/)** and choose **Walk through Sam’s visit**. The example runs in your browser without an account or installation.

## Show someone in two minutes

| In the demo | What the visitor sees |
| --- | --- |
| Read Sam’s result | An explanation of a sample total cholesterol of 6.2 mmol/L and why the GP considers Sam’s wider health. |
| Open the medicine step | What atorvastatin does and what Sam can ask the prescriber. |
| Try the breakfast swap | Sam usually has cereal with whole milk. The guide suggests one change and explains why it may help. |
| Save the change and view the notes | The result, the breakfast change and three questions for the GP, ready to print. |

For a second example, choose **Would a specialist help?** in the chat, then add the referral question to the notes. Use **Edit** to try another fictional visit. Editing resets the conversation and plan.

## How the assistant works

Questions are matched locally to written explanations linked to NHS and NICE guidance. The demo covers adult total cholesterol in mmol/L and the medicine atorvastatin (also called Lipitor). It can misunderstand unfamiliar wording. Diagnosis, personal targets, referrals and medication decisions belong with the clinician.

Use fictional details. The guide keeps the conversation in tab memory and clears it on reload. There is no account, analytics or model API. GitHub Pages serves the public files. This independent demonstration is awaiting clinical and patient usability review.

## Run a local copy

[Download the project](https://github.com/tavishilamba/after-visit-guide/archive/refs/heads/main.zip), extract it, and open index.html in a browser. Alternatively, serve the directory with Python:

```sh
python -m http.server 8742 --bind 127.0.0.1
```

Visit http://127.0.0.1:8742. Developers can run the checks with Node:

```sh
node --check app.js
node --check guide.js
node --test tests/*.test.js
```

[Engineering decisions, risks and verification](ENGINEERING.md) · [Continuous integration](https://github.com/tavishilamba/after-visit-guide/actions)
