# Software Architecture Description

The current application is After Visit Guide only (#32). Resident features, browser storage, portrait assets and handover checks moved to Wellora. References to them below document the earlier combined prototype.

Aligned with ISO/IEC/IEEE 42010 principles (tailored to a static browser system).

## 1. System Context and Trust Boundaries

Both applications execute **100% client-side** inside the user's browser, served as static files (for example via GitHub Pages or `python -m http.server`).

```mermaid
flowchart LR
  U["User / Demo Visitor (Browser)"] -->|"HTTPS / Local HTTP (Static Assets)"| S["Static Host (GitHub Pages / Local)"]
  subgraph Browser ["Browser Sandbox (Strict CSP: connect-src 'none')"]
    PG["Patient Guide (index.html + app.js + guide.js)"]
    HO["Shift Handover (handover.html + handover.js + residents.js)"]
    MEM["Tab Memory (Ephemeral)"]
    LS["localStorage (v1 / v2) + Web Locks"]
    PG --- MEM
    HO --- LS
  end
  U --> PG
  U --> HO
  PG -. "User-initiated outbound links (no-referrer)" .-> EXT["NHS / NICE / CQC Pages"]
  HO -. "User-initiated outbound links (no-referrer)" .-> EXT
```

### Trust Boundaries

1. **Static Origin Boundary (`self`):** Only same-origin scripts, stylesheets, and portrait JPEGs are allowed by CSP; `connect-src 'none'` forbids XHR/fetch/WebSocket exfiltration.
2. **Untrusted User Input Boundary:** Form inputs (`level`, `medicine`, `question`, resident profiles, notes, staff names) are validated in JS and inserted exclusively via `textContent`.
3. **Browser Profile Storage Boundary (`handover.html`):** `localStorage` is readable/writable by any user or extension with access to that browser profile and is **not** an authenticated audit store.
4. **External Guidance Boundary:** Outbound NHS/NICE/CQC links open in a new tab with `referrer="no-referrer"` and `rel="noopener noreferrer"`.

## 2. Component Architecture

### A. Patient Cholesterol Guide
- **`index.html` / `style.css`:** Semantic landmarks, skip link, sample visit sidebar, guided walkthrough card, chat log, printable appointment notes.
- **`guide.js` (`Guide` module):** Pure domain module (Node + browser compatible). Exports `{ sources, questions, referralQuestion, valid, result, answer }`.
  - Priority order in `Guide.answer(question, patient, previous)`:
    1. Urgent chest-pain/breathing check (`999` + NHS chest-pain link).
    2. Medication-safety/dosing/side-effect/stop guardrails (prescriber / NHS 111).
    3. Diagnosis boundary (`GP` + NHS result link).
    4. Weighted word-overlap ranking across 6 topics (`breakfast`, `activity`, `referral`, `gp`, `medicine`, `result`) with stopword filtering and inverse-topic-frequency weighting; follow-ups (`"why"`, `"tell me more"`) retain `previousTopic`.
- **`app.js`:** DOM wiring, in-memory `patient` object (`{ value: '6.2', medicine: 'Atorvastatin' }`), 4-step `tour`, 41-node log cap, `window.print()`.

### B. Five-Resident Shift Handover
- **`handover.html` / `handover.css`:** Permanent left resident rail, main workspace (`Wall`, `Overview`, `Medications`, `Medical history`, `Calendar`, `Family`, `Handover`, `Symptom support`), modal `<dialog id="editor">`, JPEG sprite positioning (`resident-portraits-white.jpg` and legacy `portraits.jpg`).
- **`residents.js` (`Residence` module):** Pure domain module (Node + browser compatible). Exports `{ example, localDate, active, outstanding, record, timeline, story, lifeStory, round, wallRounds }`.
  - Enforces outcome state transitions (`active`: `Open | Planned | Unconfirmed` -> finalized `Taken | Declined | Not given | Unknown | Done | Cancelled`), non-empty staff, non-future medicine timestamps, and mandatory exception notes.
  - Guards `timeline`, `story`, and `lifeStory` by both roster `index` and `person.name` so renamed profiles never inherit another persona's history.
- **`handover.js`:** Loads/saves `after-visit.fictional-residents.v2` (or read-only/isolated `v1` via `?profiles=previous`), wraps mutations inside `navigator.locks.request(key, ...)` with optimistic snapshot equality (`localStorage.getItem(key) !== original`), listens to `storage` and `hashchange` (`#history-[1-5]`), and switches `printing` render state on `beforeprint`/`afterprint`.

## 3. Failure Modes and Mitigations

| Failure Mode | Current Behaviour | Mitigation / Gap |
|---|---|---|
| Corrupt JSON or blocked `localStorage` | `load()` throws; `catch` sets status notice and disables `#add` and `#reset` | Works in code (`handover.js:461-467`); automated fault test planned in P4 (`TD-001`) |
| Two tabs save concurrently | `navigator.locks` serializes writes; snapshot mismatch throws `"Another tab saved a change..."` | Prevents silent overwrite; requires HTTPS or `localhost` for Web Locks |
| Browser without `navigator.locks` | Throws explicit message asking for Web Locks support | Fails safe (refuses unguarded write) |
| Unknown cholesterol query | Returns explicit `unknown` abstention message instead of hallucinating | Covered by `tests/guide.test.js` |
| Blocked portrait asset under strict CSP | `img-src 'self'` added in `handover.html`; `tests/portraits.test.js` verifies JPEG magic bytes (`0xffd8`) | Regression test active in CI |
