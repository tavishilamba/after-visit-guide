# Security Policy

## Scope and Clinical-Data Boundary

**After Visit Guide** is an **educational prototype using fictional adult data only**.
- It is **not** a certified medical device, Electronic Health Record (EHR), or clinical medication administration system.
- `index.html` keeps sample visit state in browser tab memory and makes zero backend API calls.
- `handover.html` persists fictional demo snapshots in browser `localStorage` (`after-visit.fictional-residents.v2`, legacy `v1`) with Web Locks (`navigator.locks`) concurrency checks; anyone with access to the browser profile can view or modify local demo data.

## Security Design Controls

- **Strict Content Security Policy (CSP):**
  - `index.html`: `default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'none'; base-uri 'none'; form-action 'none'`
  - `handover.html`: adds `img-src 'self'` solely for locally served JPEG portrait sheets.
- **XSS prevention:** All dynamic DOM text uses `textContent` (never `innerHTML`, `outerHTML`, `document.write`, `eval`, or `new Function`).
- **Referrer & link safety:** `meta[name="referrer"]` is `no-referrer`, and outbound guidance links use `target="_blank" rel="noopener noreferrer"`.
- **Bounded inputs:** Questions are capped at 500 characters (`maxlength="500"`), cholesterol inputs are validated strictly (`0 < x <= 20`, max 2 decimals), and chat DOM log entries are capped at 41 elements.
- **Supply chain:** Zero third-party runtime packages; GitHub Actions workflows pin actions by full commit SHA with `persist-credentials: false` and `contents: read`.

## Reporting a Vulnerability

Please report security concerns **privately to the repository owner** (`tavishilamba`) rather than opening a public issue with exploit details.

Include:
1. Affected file(s), branch/commit SHA, and reproduction steps using **fictional data only**.
2. Observed behaviour vs. expected security control (for example, CSP bypass, DOM injection, or storage corruption).
3. Any suggested remediation.

**Never** attach real patient, resident, or staff records or test against systems you do not own.
