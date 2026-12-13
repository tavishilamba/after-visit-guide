# STRIDE Threat Model

## Scope and Assets

- **Assets:** Authored clinical guidance links/text (`guide.js`), fictional resident/medication state (`residents.js`, `localStorage`), client DOM integrity (`index.html`, `handover.html`), repository/CI supply chain (`.github/workflows/verify.yml`).
- **Threat Actors:** Malicious local browser input / clipboard paste, compromised browser extension or shared physical browser, external link referrer leakage, supply-chain tampering in CI dependencies.

## STRIDE Analysis

| Category | Attack Surface & Scenario | Mitigation in Place | Residual Risk & Follow-up |
|---|---|---|---|
| **Spoofing** | Staff name field in `handover.html` is self-reported without login | Disclosed explicitly in UI footer & `README.md` (`PRIV-002`); fictional demo only | High if misused for real care; blocked at P5 gate until auth exists |
| **Tampering** | DOM XSS via cholesterol/medicine/resident/note fields; concurrent tab clobbering; corrupt `localStorage` | `textContent`-only DOM APIs (`SEC-002`), strict CSP (`SEC-001`), `navigator.locks` + snapshot check (`ADR-002`), `load()` try/catch | Browser-profile users/extensions can still edit `localStorage` locally |
| **Repudiation** | Unattributed or backdated medication outcomes in demo | `Residence.record()` requires non-empty staff, non-future timestamp, and exception note | No cryptographic audit log; demo-only |
| **Information Disclosure** | Real patient data entered into public demo; referrer header leaking URL to NHS/NICE/CQC | Prominent fictional-only warnings (`PRIV-001`), `connect-src 'none'`, `no-referrer` (`SEC-003`), tab-memory-only `index.html` | User entering real PHI on a shared machine/printer (`R-003`) |
| **Denial of Service** | Unbounded chat log growth; malformed `localStorage` breaking page load | `question` `maxlength=500`, log capped at 41 elements, `try/catch` around `load()` disabling mutators cleanly | `localStorage` quota exhaustion handling lacks automated unit tests (`TD-001`) |
| **Elevation / Supply Chain** | Compromised GitHub Action or unpinned third-party package exfiltrating secrets | Zero runtime dependencies (`ARCH-001`); SHA-pinned `actions/checkout`, `persist-credentials: false`, `contents: read` (`SEC-004`) | `main` branch protection still disabled (`FND-002` owner pending) |
