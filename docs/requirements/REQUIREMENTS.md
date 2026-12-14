# Requirements Registry

Every requirement has a stable identifier, rationale, priority, dependencies, measurable acceptance criteria, verification method, and verified status.

Status definitions: `Draft` | `Approved` | `Implemented` | `Verified (Unit)` | `Verified (Unit + Browser)` | `Verified (Independent)` | `Deferred`.

## Foundation & Governance (`FND`)

| ID | Description | Rationale | Priority | Dependencies | Acceptance Criteria | Verification | Status |
|---|---|---|---|---|---|---|---|
| **FND-001** | Maintain SEMP, Requirements Registry, RTM, Architecture, ADRs, Risk Register, and Evidence Ledger in version control | Prevent tribal knowledge loss and enable agent handoff (§4–11) | Must | — | All core docs exist and pass `scripts/validate_governance.mjs` | Automated governance check | Implemented (in `#23`) |
| **FND-002** | Enforce issue-linked branch/PR workflow and `main` protection controls | Prevent unreviewed or destructive history edits (§12) | Must | `FND-001` | `AGENTS.md`, `GOVERNANCE.md`, PR/issue templates present; all changes arrive via PR | Repo inspection + GitHub settings | Partially implemented (`main` protection owner-pending) |
| **FND-003** | Retain explicit owner authority over licensing, releases, and external hosting | Prevent unauthorized legal or production commitments (§10, §24) | Must | `FND-001` | No `LICENSE` added without owner approval; `GOVERNANCE.md` documents authority | Governance check | Implemented |

## Functional Requirements — Patient Guide (`FUNC-001`..`FUNC-004`)

| ID | Description | Rationale | Priority | Dependencies | Acceptance Criteria | Verification | Status |
|---|---|---|---|---|---|---|---|
| **FUNC-001** | Explain an editable fictional adult total cholesterol value (`0 < x <= 20`, up to 2 decimals) relative to the NHS `< 5 mmol/L` guide with personal-target caveat and `> 9` specialist note | Core patient comprehension goal (`#1`) | Must | — | `Guide.valid` rejects invalid/non-numeric/`>20`/`<=0` values; `Guide.result` returns accurate comparison and NHS link | `tests/guide.test.js` + browser edit | Verified (Unit + Browser) |
| **FUNC-002** | Explain atorvastatin (and alias `Lipitor` with optional mg dose), defer unknown drugs to pharmacist/packet, and route dosing/stop/halve/chest-pain queries to safety/999 branches | Prevent unsafe medication or emergency advice (`#1`) | Must | — | Exact medicine matching after normalization; safety/urgent regex branches precede retrieval | `tests/guide.test.js` + browser test | Verified (Unit + Browser) |
| **FUNC-003** | Answer ordinary breakfast and activity questions with one concrete action, rationale, and NHS source link, plus follow-up topic retention | Actionable next-day habit support (`#1`) | Must | — | Meal/walking queries return `action` and valid `Guide.sources` key; `"Why?"` preserves `previousTopic` | `tests/guide.test.js` | Verified (Unit + Browser) |
| **FUNC-004** | Provide a 4-step walkthrough and build printable GP appointment notes containing result summary, saved habit, and 3+1 GP questions; reset conversation on visit edit | Turn answers into a GP visit artifact (`#1`) | Must | `FUNC-001`..`003` | Walkthrough updates notes; editing visit resets log/plan; print view renders cleanly | `tests/app.test.js` + browser walkthrough (`AV-20261209-02`) | Verified (Unit + Browser) |

## Architecture, Security & Privacy (`ARCH`, `SEC`, `PRIV`)

| ID | Description | Rationale | Priority | Dependencies | Acceptance Criteria | Verification | Status |
|---|---|---|---|---|---|---|---|
| **ARCH-001** | Operate as zero-dependency static HTML/CSS/JS with zero backend APIs, accounts, or external model calls | Privacy, offline resilience, low attack surface (`ADR-001`) | Must | — | 0 runtime dependencies; CSP `connect-src 'none'` enforces no network calls from scripts | Static inspection + `validate_governance.mjs` | Verified |
| **ARCH-002** | Maintain explicit separation of domain logic (`guide.js`) from DOM/storage orchestration (`app.js`) | Unit testability in Node without browser DOM | Must | `ARCH-001` | `guide.js` runs cleanly under `node --test` | `node --test tests/*.test.js` | Verified |
| **SEC-001** | Enforce strict CSP (`default-src 'none'`, `script-src 'self'`, `connect-src 'none'`, `base-uri 'none'`, `form-action 'none'`) | Prevent XSS and unauthorized data exfiltration (`#1`, `#11`) | Must | — | CSP meta tags verified; `validate_governance.mjs` verifies CSP presence | `validate_governance.mjs` | Verified |
| **SEC-002** | Construct all dynamic DOM content via `textContent` / `createElement` and enforce input length/numeric bounds | Eliminate DOM-based XSS and unbounded memory growth | Must | `SEC-001` | Zero occurrences of `innerHTML`, `outerHTML`, `document.write`, `eval`, `new Function`; question `maxlength=500`, log capped at 41 | `validate_governance.mjs` + `tests/governance.test.js` | Verified |
| **SEC-003** | Suppress HTTP referrers and opener access on all outbound NHS/NICE/CQC links | Prevent leaking browsing context to external sites | Must | — | `meta[name="referrer" content="no-referrer"]` and `rel="noopener noreferrer"` on external anchors | `validate_governance.mjs` + `tests/quality_and_perf.test.js` | Verified |
| **SEC-004** | Harden CI supply chain with `contents: read`, `persist-credentials: false`, SHA-pinned actions, and full-repo syntax/governance checks | Prevent CI credential leak or unpinned action tampering (SSDF) | Must | `FND-001` | `.github/workflows/verify.yml` satisfies all rules and checks all 4 JS files | `tests/quality_and_perf.test.js` + `validate_governance.mjs` | Verified |
| **PRIV-001** | Restrict all committed data, demos, and issue/PR examples strictly to synthetic/fictional adult data | Avoid processing real PHI/PII without clinical/privacy infrastructure | Must | — | Explicit fictional banners/disclaimers on `index.html`, `README.md`, `AGENTS.md` | Inspection | Implemented |
| **PRIV-002** | Keep patient guide state in tab memory only | Prevent misleading privacy guarantees on shared browsers | Must | `PRIV-001` | `index.html` uses no Web Storage | Inspection | Implemented |

## Usability, Performance, Reliability & Operations (`UX`, `PERF`, `REL`, `OPS`, `EVAL`)

| ID | Description | Rationale | Priority | Dependencies | Acceptance Criteria | Verification | Status |
|---|---|---|---|---|---|---|---|
| **UX-001** | Support keyboard navigation, skip links, semantic headings/ARIA roles, and responsive layouts (`360px`–`1351px`) without horizontal overflow | Accessible interaction across phone and desktop | Must | — | Skip link, focus management, ARIA labels present; simulated BrowserOS checks at 360/375/795/1351px passed | `tests/quality_and_perf.test.js` + BrowserOS checks (`AV-20261213-06`); assistive-tech audit pending | Partially Verified |
| **UX-002** | Render printable GP notes | Support offline GP appointment preparation | Should | `FUNC-004` | `window.print()` opens the GP notes print dialog | `tests/app.test.js`; physical print unverified | Partially Verified |
| **PERF-001** | Keep runtime code assets lightweight (`< 100 KiB` total JS/HTML/CSS) with O(topics) local retrieval | Fast load on constrained networks | Should | `ARCH-001` | Measured runtime code footprint remains strictly `< 102,400` bytes | `scripts/audit_quality.mjs` + `tests/quality_and_perf.test.js` (`AV-20261213-06`) | Verified |
| **OPS-001** | Run locally with zero package installation using Python HTTP server and Node `>= 20` test runner | Low friction reproducibility | Must | `ARCH-001` | `node --test tests/*.test.js` and `python -m http.server` work cleanly | Local execution (`AV-20261213-04`) | Verified |
| **EVAL-001** | Complete independent clinical accuracy review of NHS/NICE cholesterol and symptom-support wording | Mandatory safety gate prior to patient use (`#1`) | Must (for P5) | `FUNC-001`..`003`, `FUNC-008` | Written clinical reviewer sign-off recorded on Issue `#1` | External clinical review | **Open (`#1`)** |
| **EVAL-002** | Complete patient usability and assistive-technology evaluation | Validate real comprehension and accessibility (`#1`, `#21`) | Must (for P5) | `UX-001` | Usability study evidence and screen-reader/keyboard findings recorded | External usability & AT testing | **Open (`#1`)** |
