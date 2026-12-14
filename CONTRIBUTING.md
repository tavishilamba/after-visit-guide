# Contributing Guide

The current application is After Visit Guide only (#32). Resident features, browser storage, portrait assets and handover checks moved to Wellora. References to them below document the earlier combined prototype.

All human and AI contributors must follow this workflow and [AGENTS.md](AGENTS.md).

## Engineering Workflow

1. **Identify scope:** Reference an existing GitHub issue and requirement ID in [docs/requirements/REQUIREMENTS.md](docs/requirements/REQUIREMENTS.md) (or open an issue first).
2. **Inspect baseline:** Read `README.md`, `AGENTS.md`, [docs/planning/SEMP.md](docs/planning/SEMP.md), and relevant ADRs in [docs/decisions/](docs/decisions/README.md).
3. **Establish acceptance criteria:** Confirm measurable pass/fail criteria before editing code.
4. **Create a focused branch:** Branch from `main` (for example `feat/<slug>`, `fix/<slug>`, `docs/<slug>`, `chore/<slug>`).
5. **Implement a bounded change:** Keep changes minimal, modular, and free of third-party runtime dependencies unless justified by an accepted ADR.
6. **Add or update tests:** Cover both expected behaviour and failure/boundary conditions under `tests/`.
7. **Run local verification:**
   ```sh
   node --check app.js
   node --check guide.js
   node scripts/validate_governance.mjs
   node --test tests/*.test.js
   ```
   For UI changes, also serve locally (`python -m http.server 8742 --bind 127.0.0.1`) and exercise the changed journey in a browser.
8. **Update documentation & traceability:** Update affected requirements, ADRs, [specifications/traceability/rtm.json](specifications/traceability/rtm.json), [docs/risks/RISK_REGISTER.md](docs/risks/RISK_REGISTER.md), and [docs/evaluation/EVIDENCE_LEDGER.md](docs/evaluation/EVIDENCE_LEDGER.md) in the same PR.
9. **Open a pull request:** Complete `.github/pull_request_template.md` and link `Closes #<issue>` or `Refs #<issue>`.
10. **Review & merge:** Resolve CI failures and review comments; only the owner merges into `main`.
11. **Clean up:** Delete merged feature branches and verify the updated `main` baseline.

## Definition of Ready (DoR)

- Linked GitHub issue with clear problem statement and fictional-only scope.
- Mapped requirement ID(s) and measurable acceptance criteria.
- Clinical/security impact assessed (`guide.js` NHS/NICE links or `handover.html` storage/CSP).

## Definition of Done (DoD)

- Acceptance criteria met on a focused branch.
- All Node syntax checks, governance checks, and `tests/*.test.js` pass on the candidate commit.
- UI/accessibility/keyboard behaviour verified in a browser for UI changes.
- Traceability (`rtm.json`), documentation, and structured evidence ledger updated.
- Pull request opened with complete verification and limitation notes.
