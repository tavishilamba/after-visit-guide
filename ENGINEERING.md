# Engineering checkpoint · 0.1.0 prototype candidate

> **Governance Update (`#23`):** Active engineering artifacts now live under the structured repository layout: [GOVERNANCE.md](GOVERNANCE.md), [ROADMAP.md](ROADMAP.md), [SEMP](docs/planning/SEMP.md), [Requirements Registry](docs/requirements/REQUIREMENTS.md), [Traceability Matrix](specifications/traceability/rtm.json), [Architecture](docs/architecture/ARCHITECTURE.md), [ADRs](docs/decisions/README.md), [Risk Register](docs/risks/RISK_REGISTER.md), [Threat Model](docs/security/THREAT_MODEL.md), and [Evidence Ledger](docs/evaluation/EVIDENCE_LEDGER.md). The historical prototype checkpoint below is preserved verbatim.

## Assessment and management plan

The initial clone had zero refs, commits, releases based on tags, or source files. GitHub issue search returned no prior issues or pull requests. No existing implementation, licence, CI or validation evidence was available. Issue #1 tracks the first journey. The owner retains release and licensing authority. Engineering owns requirements, implementation, regression evidence and fixes. A clinical reviewer must independently assess wording and failure modes before patient evaluation.

Each increment starts with an issue, measurable acceptance criteria and a source check. A candidate is ready for review when tests pass, its UI path has been exercised, and limitations are recorded. Merge requires owner acceptance. Review changes to guidance before each release and whenever a source changes. Record changed outputs and rerun boundary tests. Use semantic versions when releases begin.

## Architecture and accepted decision ADR-001

One adult enters a fictional total cholesterol value in mmol/L and a medicine in a browser. The interface calls answer(question, patient, previousTopic). The return value includes plain text, a topic, an optional source key and an optional habit. A small weighted word-overlap retriever ranks authored responses. Explicit safety branches precede retrieval. Known medicine matching is exact after normalisation. A zero match prompts clarification. Notes, recent messages and patient data live in tab memory. Editing details starts a fresh conversation and plan. Printing uses the browser's print dialog.

A remote generative model would handle more paraphrases, but would add data transfer, model variability and a service dependency. Local retrieval bounds the answer set and runs without credentials or network access after loading. The trade-off is limited intent coverage and possible confident topic mismatches. Static files can be served independently of user count. Hosting capacity has not been measured. No runtime packages, build step, telemetry, accounts or database. Outbound links are user-initiated and suppress referrers. Printing creates a copy under user control.

## Requirements and traceability

All rows map to issue #1, ADR-001 and candidate 0.1.0. Must-have requirements are verified at prototype level only where evidence is listed. Independent acceptance is open.

|ID|Purpose and acceptance criterion|Dependency / implementation|Verification|
|---|---|---|---|
|FUNC-01|Explain an editable adult total result relative to below 5 mmol/L with a personal-target caveat|NHS result source / guide.result|Boundary tests and edited visit|
|FUNC-02|Explain atorvastatin and Lipitor, defer unknown prescriptions and treatment decisions|NHS medicine source / guide.answer|Alias, unknown drug and safety tests|
|FUNC-03|Answer ordinary breakfast and activity questions with one concrete action and rationale|NHS habits source / guide.answer|Three meal examples and walking test|
|FUNC-04|Collect the chosen habit, GP questions and optional referral question|FUNC-01–03 / app.js, print CSS|Browser walkthrough and journey test|
|SEC-01|Keep sample input local and inert; bound questions to 500 characters and history to 41 elements|DOM text, CSP, maxlength / UI|Code inspection; no independent security audit|
|UX-01|Support labelled inputs, keyboard buttons, small screens and printable notes|Native HTML, responsive CSS|Accessibility tree inspected; assistive technology and print hardware pending|
|OPS-01|Run without API keys, package installation or data migration|Static files and Node test runner|Local HTTP load and regression suite|
|PERF-01|Keep static payload below 100 KiB and bound client work per question|Static bundle / fixed topic index|File-size measurement; host load testing deferred|

## Risk register and threat model

|Risk / affected requirement|Likelihood / impact|Control and residual risk|Owner / check|
|---|---|---|---|
|R1 misunderstood intent or misleading personal interpretation / FUNC-01–04|Medium / high|Label fictional adult use, source each explanation, abstain for unsupported topics. Word matches can still misroute complex questions.|Clinical reviewer / paraphrase and mixed-intent evaluation pending|
|R2 stale medical wording / FUNC-01–03|Medium / high|Source links, bounded content and release review. Source changes require manual updates.|Content owner / date and recheck links|
|R3 disclosure through storage, network or DOM injection / SEC-01|Low / high|Memory-only, CSP, text nodes, no analytics. Printing, extensions and shared screens remain outside app control.|Engineer / inspect changes and test input handling|
|R4 stale notes after edits / FUNC-04|Medium / medium|Reset conversation and plan when applying new visit details. Reload restores sample.|Engineer / browser edit and recovery|
|R5 hosting or supply-chain failure / OPS-01|Low / medium|No runtime dependencies; pinned checkout action and read-only CI. Keep last accepted tag available for rollback.|Maintainer / verify clean checkout before release|

## Roadmap, gates and backlog

|Phase|Entry → exit and evidence|State|
|---|---|---|
|P0 foundation|Empty baseline → scoped issue, architecture and risk register|Implemented|
|P1 infrastructure|Agreed local architecture → working static page, test runner and read-only CI definition|Implemented|
|P2 functional|Sources selected → traced result, medicine, habit and GP responses|Locally tested|
|P3 demonstrator|Integrated path → fictional browser journey, then independent clinical and usability review|In review; external acceptance open|
|P4 assurance|Accepted scope → mixed-intent benchmark, mobile and screen-reader evaluation, hosting load measurements if hosted|Backlog|
|P5 release|Assurance results → owner, clinical, privacy, accessibility, regulatory and operational decisions recorded|Deferred|
|P6 operations|Authorised release → named incident contact, source monitoring, rollback rehearsal|Deferred|

Standards references tailored for this increment include [ISO/IEC/IEEE 29148:2018](https://www.iso.org/standard/72089.html) for measurable requirements and [NIST SP 800-218 v1.1](https://csrc.nist.gov/pubs/sp/800/218/final) for change review and supply-chain controls. Remaining directive frameworks and formal conformity assessments are unassessed. No licence adopted. No patient deployment. Revert a defective increment via a reviewed Git revert. Report security concerns privately to the owner with fictional reproduction data.

Next bounded task: have a clinician review the response set and a patient representative complete the breakfast-to-GP journey using their own wording. Assess comprehension, mismatches and accessibility before widening scope.

## Execution evidence AV-20261209-01

Windows, Node v24.14.0, local Python static server and BrowserOS. Candidate from issue #1 against baseline fe8581e. Initial run of the Node suite passed 14/17. The retriever missed singular pill and tablet, affecting medicine, alias and journey tests. Added the singular forms. Final commands `node --check app.js` and `node --test tests/guide.test.js` succeeded, 17/17. The four runtime assets total 16,829 bytes on disk.

Browser walkthrough: edited 6.2 to 6.8 and Atorvastatin to Lipitor, opened the medicine explanation, typed a cereal and whole-milk question, saved the semi-skimmed milk swap and added the lipid clinic question. The resulting appointment notes contained the edited visit details, selected action and four GP questions. A browser automation attempt first used an unavailable method, then succeeded using the supported controls. Print dialog output, mobile devices, assistive technology, clinical accuracy review and patient comprehension remain unverified.

## Public fictional demonstration

Issue #1 and PR #2 now include a four-step, keyboard-operable walkthrough. It reuses the same result, medicine, breakfast and GP response functions as chat. An explicit save action adds the breakfast change to the appointment notes. Hosting uses GitHub Pages from main with static assets, no service keys, and no server-side processing of questions. Hosting the fictional example is separate from clinical release. Disable Pages or revert a reviewed change to withdraw the demo.

AV-20261209-02: Windows local verification passed all 17 engine tests and the app syntax check. BrowserOS completed all four walkthrough steps and confirmed the final notes contained the 6.2 mmol/L result, atorvastatin, semi-skimmed milk swap and three GP questions. A first local render exposed punctuation encoding damage introduced during editing; corrected and verified the rendered walkthrough. Independent clinical and usability evaluation remains the next acceptance task.

## Apartment handover · issue #3

ADR-002 (accepted for demonstration). A separate page uses a browser-local snapshot for five synthetic residents. A Web Lock and a snapshot comparison reject stale form submissions. On HTTPS or localhost, test on the same browser profile across reloads. Each scheduled check is a single event independent of the medicine list. Time is local to the device. Staff names are self-reported. The public demo provides no identity verification, cross-device sync, tamper protection, secure record retention or real medication workflow. Anyone with browser access can alter the records. Reset clears the demo by replacing the snapshot with fresh fictional data. The patient guide retains its separate tab-only state.

|Requirement|Acceptance and implementation|Evidence|
|---|---|---|
|RES-01|Select five profiles with history, medicines, allergies, family contact and support needs in handover.js|Seed tests and browser navigation|
|RES-02|Separate unconfirmed medicine checks from outcomes. Require staff and exception notes. Surface follow-up tasks.|residents.js validation tests and browser exception check|
|RES-03|Add tasks, notes and GP, hospital, doctor and family appointments. Retain completed tasks for the next shift.|Browser task round trip and chronology tests. Individual visit types share one form.|

AV-20261209-03. Windows, Node 24, local BrowserOS. Both test files passed (21/21). A second tab saw Taylor’s pickup task for Sam, and Alex completed it with both timestamps visible. An unknown atorvastatin outcome created a separate review task. The first automation attempt called an unsupported select method, then succeeded using selectOption. Print output, clinical use, sustained storage capacity and independent accessibility assessment remain unverified. Next review the workflow with care staff using synthetic data, especially correction of mistaken entries and shift ownership.

## Dashboard update #5

AV-20261209-04. The apartment dashboard reuses the existing storage key and outcome model. Five synthetic portraits use a locally served JPEG contact sheet. Profile tabs and date filtering change the view only. The print handler renders the complete scope for one resident or the shared apartment.

Windows, Node 24 and BrowserOS. All 21 checks passed. At 375 and 1351 CSS pixels all five cards rendered with no document overflow. The family and medication tabs showed Amina's data and the medicine form selected the correct resident and type. A fictional task saved on Ruth's profile and appeared in the list. These were simulated viewport checks. Physical device and printer testing remain open.

## Resident sidebar #7

AV-20261209-05. The handover opens on Sam and preserves the stored profiles. Five resident links remain in the left sidebar at all widths. All residents opens the shared view. The optional actions menu contains print and reset. The earlier tile layout was retired.

BrowserOS rendered five sidebar profiles with no horizontal document overflow at 360, 795 and 1351 CSS pixels. Verified switching to Amina, finding Leila under Family, then opening shared completed work via All residents and Handover. Node syntax checks and 21 automated tests passed locally.

## Younger adult profiles #9

AV-20261209-06. Five synthetic portraits accompany new fictional histories and individual support preferences. Current records use v2 storage. When v1 data exists, the options menu can open it separately with its original portraits. No old medication records are transferred to the new examples. Windows Node tests passed 22/22. BrowserOS verified five distinct portrait positions and independent ages in both views on localhost.

AV-20261209-07 (#11). Earlier verification checked CSS positions and file availability but missed a blocked browser image response (status 0, zero bytes). Explicit same-origin image policy restored local BrowserOS decoding of the 768 by 512 sheet with five distinct sidebar positions and a 102px profile image. All 23 Node tests passed including the policy regression check.

AV-20261209-08 (#13). Five explicitly fictional timelines contain 31 dated events. Read-only examples are matched to the default name and roster position in v2. Renaming a profile hides its example history. Existing editable text is independent. The detailed timeline is excluded from shared views and routine printing. Node tests passed 24/24. Local BrowserOS verified the Ruth deep link and switching to Sam while retaining the history tab. Timeline dates and circumstances are invented for demonstration.

## Resident wall and shift support · issue #15

The default wall shows interests and fictional portraits. The profile contains the detailed context; the saved v2 schema remains compatible. New sample schedules have separate morning and evening events. Existing records are never silently supplemented with new medicine checks. Symptom support links to the NHS panic disorder, insomnia and shortness of breath pages and the CQC guidance on when-required medicines. It never selects a rescue drug. Independent clinical review remains open.
AV-20261213-01: 25 Node tests passed. BrowserOS verified the white rail, five decoded wall photos, the route from Leo to both schedule headings, and the symptom support and emergency text.

## Wall medication summaries · issue #17

AV-20261213-02. The wall groups existing Medicine entries by resident, scheduled local date and round. It shows scheduled times separately from logged outcomes, and leaves missing rounds empty. Today follows the device date; choosing a historical date keeps the wall on that date. Local verification passed 26 tests. BrowserOS verified all five cards, today's outstanding evening check, and the previous day's Taken and Declined records with staff attribution.

AV-20261213-03 (#19). Five fictional, four-paragraph narratives reuse the profile-name and roster-position guard. The individual Medical history view displays the narrative ahead of the existing profile summary and chronology. BrowserOS checked all five headings, paragraphs and timeline counts. Node tests passed 27/27.

## First-shift navigation (issue 21)
Browser check: all five wall cards expose resident-specific profile buttons. Opened Sam Patel's profile and Medical history, returned to Resident wall and opened the shared Calendar. Confirmed the fictional story appears in Sam's history. No first-time staff usability study has been run.
