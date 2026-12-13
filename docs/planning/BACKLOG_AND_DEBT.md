# Backlog Workflow and Technical Debt Register

## Kanban States

`Backlog` → `Ready` → `In Progress` → `Blocked` → `Review` → `Verified` → `Done` (or `Deferred`).
See [CONTRIBUTING.md](../../CONTRIBUTING.md) for **Definition of Ready (DoR)** and **Definition of Done (DoD)**.

## Active Engineering Backlog

| Work Item | Linked Req | Priority | State | Notes |
|---|---|---|---|---|
| Issue `#23`: P0 Engineering Foundation & CI hardening | `FND-001..003`, `OPS-001` | P0 | Review | Governance, SEMP, RTM, ADRs, threat model, CI hardening |
| Issue `#1`: Clinical accuracy & patient usability review | `EVAL-001`, `EVAL-002` | P0 (P3 Gate) | Open / Blocked on external reviewer | Required before clinical or patient-facing deployment |
| Issue `#25`: Automated DOM, storage, and fault-injection tests (`app.js`, `handover.js`) | `REL-001`, `REL-002`, `FUNC-001..008` | P1 | Review | Closes Node DOM/fault gap (`TD-001`); real-browser E2E remains in P4 |
| Clean up 11 merged remote branches & enable `main` branch protection | `FND-002` | P1 | Ready (owner action) | Requires GitHub admin permissions |
| Choose repository `LICENSE` | `FND-003` | P2 | Deferred (owner decision) | Requires explicit owner authorization |

## Technical Debt Register

| ID | Description | Location | Impact | Proposed Remediation | Status |
|---|---|---|---|---|---|
| **TD-001** | No automated DOM, form-validation, `localStorage` quota/corruption, or Web Lock tests for `app.js` and `handover.js` | `app.js`, `handover.js` | High — UI regressions only caught manually | Add headless DOM / Node `vm` / Playwright test suite | Mitigated in Node (`#25`); real-browser E2E open in P4 |
| **TD-002** | Hardcoded cache-busting query string `?v=20` in `handover.html` while `index.html` is unversioned | `handover.html` | Low — manual bump risk on static updates | Standardize asset cache strategy or verify in CI | Open |
| **TD-003** | `verify.yml` omitted `node --check guide.js` and `node --check residents.js` | `.github/workflows/verify.yml` | Medium — syntax check gap | Fixed in Issue `#23` PR | Mitigated in PR |
| **TD-004** | Eleven merged feature branches remain on remote origin | GitHub refs | Low — branch clutter | Delete merged branches after owner review | Open |
| **TD-005** | `ENGINEERING.md` combined checkpoint, ADRs, requirements, risks, and logs in one file; Issue `#21` lacked execution ID/commit metadata | `ENGINEERING.md` | Medium — traceability drift | Migrated into `docs/` + `rtm.json` in `#23` | Mitigated in PR |
| **TD-006** | `handover.html` uses `window.setInterval(updateWallDay, 60000)` and full DOM `render()` on every change without render latency benchmarks | `handover.js` | Low — negligible at 5 residents, unmeasured at scale | Payload budget automated (`scripts/audit_quality.mjs`); add render latency benchmark if roster grows | Partially mitigated (payload automated) |
