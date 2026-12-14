# After Visit Guide

## Staff handover

Choose **Manage residents** in the sidebar to add a fictional adult, edit their profile and stock names, or rename the staff app in this browser. Archive removes a profile from active views and keeps its records for Restore. Reset replaces all profiles, including archived ones. Open **Overview** or **Medical history** to see fictional height, weight, features and scars. Use **Edit profile** to update them. New residents start with initials and an empty schedule. Stock names never create doses or scheduled checks.

The wall shows each resident’s morning and evening medication records for the selected date. **Taken** reflects a recorded outcome. **Due for check** means an evening check still has no recorded outcome. Select an earlier date to review past rounds or **Today** to return to the current day.

**[Open the resident wall](https://tavishilamba.github.io/after-visit-guide/handover.html)** and choose one of the five portraits. Each profile has a personal introduction, an overview of current priorities, a dated history and shift records. The portraits and names are fictional.

Choose **Resident wall** to return to everyone. **Medications** separates checks by scheduled time. A round can have no scheduled checks. Expand **Daily stock review** to see fictional inventory names separately from recorded outcomes. Existing saved records keep their original entries. **Symptom support** links to NHS and CQC guidance about panic, sleep, urgent symptoms and checking a person's authorised as-needed prescription. The demo offers no prescribing function.

1. Select Sam, choose **Add entry**, and add a task to confirm transport. Use a fictional staff name.
2. Reopen the board in the same browser. Select **Update status** to record the outcome. Completed work appears with the staff name and time.
3. Add a GP appointment, hospital or family visit with a date and time. Use **Note** for a handover message.
4. A scheduled medicine starts as **Unconfirmed**. Record a fictional outcome to see it in the history. Exceptions create an open follow-up task.

Use fictional information only. This public demonstration stores changes on one browser profile. Anyone with that browser can read or change them. Clearing site data removes the local copy. There is no staff authentication, shared database, guaranteed audit trail or clinical medication administration system. The two demos have independent data.

## Patient appointment guide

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
node --check handover.js
node --test tests/guide.test.js tests/residents.test.js
```

[Engineering decisions, risks and verification](ENGINEERING.md) · [Continuous integration](https://github.com/tavishilamba/after-visit-guide/actions)

## Fictional timelines

Open [Medical history](https://tavishilamba.github.io/after-visit-guide/handover.html?profiles=13#history-2) and choose another portrait to compare five examples. The events and dates are fictional. Editing the summary preserves the example timeline. Renaming a resident hides it so another name does not inherit that story.

In Medical history, each current fictional resident has a personal story above their dated timeline. Switching portraits keeps this tab open.
