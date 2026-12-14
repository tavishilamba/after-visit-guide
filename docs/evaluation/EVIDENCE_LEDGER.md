# Engineering Evidence Ledger

Historical evidence is preserved verbatim from `ENGINEERING.md` and never replaced. New increments append structured records below.

## Historical Prototype Records (2026-12-09 to 2026-12-13)

- **AV-20261209-01** (`#1`, baseline `fe8581e`, Windows, Node `v24.14.0`, Python HTTP + BrowserOS): Initial `node --test tests/guide.test.js` failed 3/17 (missed singular `pill`/`tablet`). Added singular forms; final `node --check app.js` and `node --test tests/guide.test.js` passed `17/17`. Four runtime assets measured 16,829 bytes. Browser walkthrough verified edited details (`6.8`, `Lipitor`), breakfast swap, and 4 GP questions. *Open:* print dialog, mobile, AT, clinical/patient review.
- **AV-20261209-02** (`#1`, PR `#2`, Windows, Node 24, BrowserOS): Passed `17/17` engine tests and syntax check. BrowserOS completed all 4 walkthrough steps (`6.2 mmol/L`, atorvastatin, semi-skimmed milk swap, 3 GP questions). Fixed punctuation encoding damage found on first render.
- **AV-20261209-03** (`#3`, PR `#4`, Windows, Node 24, BrowserOS): `21/21` Node tests passed. Two-tab BrowserOS check confirmed Taylor's task visible and completed by Alex; unknown atorvastatin outcome created review task.
- **AV-20261209-04** (`#5`, PR `#6`, Windows, Node 24, BrowserOS): `21/21` Node tests passed. Viewport checks at `375px` and `1351px` CSS pixels showed zero overflow; Amina family/med tabs and Ruth task save verified.
- **AV-20261209-05** (`#7`, PR `#8`, Windows, Node 24, BrowserOS): `21/21` Node tests passed. Viewport checks at `360px`, `795px`, and `1351px` showed zero horizontal overflow; permanent sidebar and navigation verified.
- **AV-20261209-06** (`#9`, PR `#10`, Windows, Node 24, BrowserOS): `22/22` Node tests passed. Verified 5 younger adult portraits and `v1`/`v2` profile separation.
- **AV-20261209-07** (`#11`, PR `#12`, Windows, Node 24, BrowserOS): Initial CSP blocked portrait sheet (`status 0`, 0 bytes). Added `img-src 'self'` and `tests/portraits.test.js`; `23/23` Node tests passed and BrowserOS decoded the `768x512` sheet.
- **AV-20261209-08** (`#13`, PR `#14`, Windows, Node 24, BrowserOS): `24/24` Node tests passed. Verified 31 dated events across 5 timelines, name/index guard, and `#history-2` deep link.
- **AV-20261213-01** (`#15`, PR `#16`, Windows, Node 24, BrowserOS): `25/25` Node tests passed. BrowserOS verified white navigation rail, 5 decoded wall photos, morning/evening schedule headings, and symptom-support links.
- **AV-20261213-02** (`#17`, PR `#18`, Windows, Node 24, BrowserOS): `26/26` Node tests passed. BrowserOS verified all 5 wall cards, today's pending evening check, and previous day `Taken`/`Declined` records.
- **AV-20261213-03** (`#19`, PR `#20`, Windows, Node 24, BrowserOS): `27/27` Node tests passed. BrowserOS verified all 5 four-paragraph narratives and timeline counts.
- **AV-20261213-03b** (`#21`, PR `#22`, BrowserOS — *Note: PR `#22` lacked an explicit execution ID/commit SHA in `ENGINEERING.md`, logged here for completeness*): Verified 5 wall profile buttons, Sam Patel Medical history, and shared Calendar; `27/27` Node tests noted in PR `#22`.

---

## Structured Verification Runs

### AV-20261213-04 — Baseline Inspection & P0 Governance Verification (`#23`)

- **Date:** 2026-12-13
- **Environment:** Windows, Node `v24.14.0`, Git `2.54.0.windows.1`
- **Requirement / Work IDs:** `FND-001`, `FND-002`, `FND-003`, `SEC-004`, `OPS-001` · Issue `#23`
- **Baseline Commit:** `005352a57cc5012baaa402aa1405d4f7d175a587` (`main`) → candidate branch `chore/engineering-foundation`
- **Commands Executed:**
  - `node --check app.js`
  - `node --check guide.js`
  - `node --check handover.js`
  - `node --check residents.js`
  - `node scripts/validate_governance.mjs`
  - `node --test tests/*.test.js`
- **Expected Results:** Zero syntax errors across all 4 JS files, valid machine-readable RTM and security/CSP checks, and 100% Node test pass rate.
- **Actual Results:** **PASS** — `node --check` exited 0 on all 4 JS files; `node scripts/validate_governance.mjs` printed `Governance, traceability, and static security checks passed.`; `node --test tests/*.test.js` passed `28/28` (`0` failed, `0` skipped, duration `243.2ms`).
- **Known Limitations:** DOM/Web Lock behaviour in `app.js` and `handover.js` remains unverified by automated tests (`TD-001`); independent clinical & usability review (`#1`) remains open.

### AV-20261213-05 — DOM, Storage & Fault-Injection Suite (`#25`)

- **Date:** 2026-12-13
- **Environment:** Windows, Node `v24.14.0`, `node:vm` DOM/storage/Web Lock shim (`tests/helpers/dom_env.js`)
- **Requirement / Work IDs:** `FUNC-001`, `FUNC-003`–`008`, `SEC-002`, `UX-002`, `REL-001`, `REL-002`, `OPS-001` · Issue `#25`
- **Base Commit:** `8489750` (`chore/engineering-foundation`) → branch `test/dom-storage-fault-suite`
- **Commands Executed:**
  - `node --check app.js`
  - `node --check guide.js`
  - `node --check handover.js`
  - `node --check residents.js`
  - `node scripts/validate_governance.mjs`
  - `node --test tests/*.test.js`
- **Expected Results:** All 40 automated tests (domain, portrait CSP, governance/RTM, patient guide DOM, handover DOM + storage/Web Lock fault injection) pass with 0 failures and 0 skipped tests.
- **Actual Results:** **PASS** — `40/40` passed (`0` failed, `0` skipped); `validate_governance.mjs` and all 4 syntax checks passed.
- **Known Limitations:** `tests/app.test.js` and `tests/handover.test.js` execute against a simulated Node `vm` DOM/storage harness rather than a live browser layout engine; real-browser E2E, assistive-technology testing, physical printing, and independent clinical/usability review (`#1`) remain open.

### AV-20261213-06 — P4 Quality, Payload Budget, SAST & Live BrowserOS Verification (`#1`)

- **Date:** 2026-12-13
- **Environment:** Windows, Node `v24.14.0`, BrowserOS neo against deployed GitHub Pages (`https://tavishilamba.github.io/after-visit-guide/` and `handover.html`)
- **Requirement / Work IDs:** `PERF-001`, `UX-001`, `SEC-003`, `SEC-004`, `OPS-001` · Refs `#1`
- **Base Commit:** `62f796e` (`main`) → branch `feat/p4-quality-perf-checks`
- **Commands Executed:**
  - `node --check app.js`
  - `node --check guide.js`
  - `node --check handover.js`
  - `node --check residents.js`
  - `node scripts/validate_governance.mjs`
  - `node scripts/audit_quality.mjs`
  - `node --test tests/*.test.js`
- **Expected Results:** Runtime code payload `< 102,400` bytes, zero SAST/secret/pinning/link/accessibility errors, `41/41` tests passing, and live GitHub Pages patient guide + resident wall interactive with zero horizontal overflow.
- **Actual Results:** **PASS** — `audit_quality.mjs` measured `76,585 / 102,400` bytes (`index.html` `3751`, `style.css` `4453`, `guide.js` `6876`, `app.js` `4908`, `handover.html` `2644`, `handover.css` `9549`, `residents.js` `21336`, `handover.js` `23068`); `node --test tests/*.test.js` passed `41/41` (`0` failed, `0` skipped); BrowserOS neo verified `index.html` (`value: 6.2`, `med: Atorvastatin`, walkthrough step `1 OF 4`, `overflow: false`) and `handover.html` (`heading: Resident wall`, `wallCards: 5`, `overflow: false`).
- **Known Limitations:** Independent clinical accuracy review, real user/staff usability evaluation (`#1`), screen-reader AT testing, and physical print verification remain open.

### AV-20261213-07 — Roster and stock review (#28, #29)

- Windows local browser preview, implementation 8cc4c05, FUNC-005 and FUNC-006.
- Ran node --check for app.js, guide.js, handover.js and residents.js, node scripts/validate_governance.mjs, node scripts/audit_quality.mjs and node --test tests/*.test.js. All checks passed, 43 tests passed and payload measured 82,863 bytes.
- BrowserOS confirmed five stock disclosures, Enter toggling, profile stock details, new resident and staff name persistence after reload, archive from six to five and restore to six. Wall width matched the 360px client width.
- Independent clinical, screen reader and staff testing remain open. Existing saved schedules are preserved.

#### Physical profiles follow-up (#31, FUNC-005)

Local implementation 106262d. BrowserOS displayed Sam’s measurements and distinguishing marks without horizontal overflow and exposed four labelled edit fields. Node DOM checks covered all five profiles, the shared wall, decimal weight edits and clearing marks across reload. Repeated the AV-20261213-07 commands with 44 tests passing. Measurements and marks are fictional. Independent staff review remains open.

### AV-20261214-01 — Separate applications (#32)

Patient branch d4a8b71 and Wellora 4c67b77. On Windows, node --test tests/*.test.js passed 23 patient checks and 22 Wellora checks, including one common quality check in each project. Patient syntax, governance and quality scripts passed. Wellora GitHub Actions passed. In BrowserOS, Wellora opened with five residents, a skip link and resident management. The separate patient page opened Sam’s walkthrough at step one with no horizontal overflow at the tested desktop width. Mobile, print and independent usability checks were not repeated. The old handover.html URL will retire on merge. Wellora requires a separate hosting decision.
