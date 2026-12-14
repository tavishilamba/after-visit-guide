# Operations and Release Runbook

The current application is After Visit Guide only (#32). Resident features, browser storage, portrait assets and handover checks moved to Wellora. References to them below document the earlier combined prototype.

## 1. Local Execution

Serve static files locally (Web Locks require `localhost` / `127.0.0.1` or `https`):

```sh
python -m http.server 8742 --bind 127.0.0.1
```

Open `http://127.0.0.1:8742/` (patient guide) and `http://127.0.0.1:8742/handover.html` (resident handover).

## 2. Verification Commands

```sh
node --check app.js
node --check guide.js
node scripts/validate_governance.mjs
node --test tests/*.test.js
```

## 3. Deployment and Rollback

- **Current hosting:** Static files served from `main` via GitHub Pages (`.nojekyll` disables Jekyll processing).
- **Pre-release checks:** Verify all CI checks pass on exact candidate commit, check outbound NHS/NICE/CQC URLs resolve cleanly, update `CHANGELOG.md` and `EVIDENCE_LEDGER.md`.
- **Rollback procedure:**
  1. **Immediate withdrawal:** Owner disables GitHub Pages in repository Settings → Pages.
  2. **Code rollback:** Open a PR reverting the defective merge commit (`git revert -m 1 <merge-sha>`) and merge after CI passes. Never force-push `main`.

## 4. Incident & Clinical Correction Procedure

1. Reproduce using **fictional data only** and capture commit SHA + browser/Node environment.
2. Open a private security report to the owner (for security issues) or a GitHub issue (for functional/clinical-wording issues).
3. If a guidance link or clinical summary is inaccurate, pause further scope expansion and withdraw/revert until reviewed.
