# Software Engineering Management Plan (SEMP)

## 1. Objectives and Scope

Establish a repeatable, evidence-driven, risk-managed lifecycle for `after-visit-guide` covering both fictional static web demonstrators (`index.html` and `handover.html`), automated verification, documentation, and release readiness.

## 2. Engineering Methodology and Lifecycle

- **Methodology:** Requirements-driven, architecture-first, iterative, stage-gated delivery (`P0`–`P6` in [ROADMAP.md](../../ROADMAP.md)).
- **Increment Model:** Every change starts with a tracked issue and requirement ID, proceeds on a focused branch, passes automated and manual verification, updates traceability and the evidence ledger, and enters `main` only via owner-reviewed PR.

## 3. Applicable Standards (Tailored)

See [docs/compliance/STANDARDS_ALIGNMENT.md](../compliance/STANDARDS_ALIGNMENT.md) for current assessment status against tailored provisions of ISO/IEC/IEEE 12207, 15288, 29148, 42010, 29119, 16085, ISO/IEC 25010, 27001, NIST SP 800-218 (SSDF), OWASP ASVS/SAMM, SLSA, and Semantic Versioning.

## 4. Roles and Decision Authority

Defined in [GOVERNANCE.md](../../GOVERNANCE.md). Routine engineering execution is autonomous on feature branches; architectural shifts, security policy relaxations, `LICENSE` adoption, merges to `main`, releases, and external deployments require owner authorization.

## 5. Configuration and Requirements Management

- **Source of truth:** Git `main` branch, [docs/requirements/REQUIREMENTS.md](../requirements/REQUIREMENTS.md), and [specifications/traceability/rtm.json](../../specifications/traceability/rtm.json).
- **Requirement stability:** Approved requirements carry stable IDs (`FND-*`, `FUNC-*`, `ARCH-*`, `SEC-*`, `PRIV-*`, `UX-*`, `PERF-*`, `REL-*`, `OPS-*`, `EVAL-*`) and cannot be silently altered.

## 6. Verification, Validation, and Quality Assurance

- **Automated checks (every PR/push):** JS syntax checks across all four JS modules, governance/traceability validation (`scripts/validate_governance.mjs`), and `node --test tests/*.test.js`.
- **Browser verification (UI changes):** Local static server check covering keyboard navigation, responsive layout, CSP cleanliness, and storage/DOM behaviour.
- **External validation (P3/P5 gate):** Independent clinical wording review and patient/staff usability assessment (Issue `#1`).

## 7. Risk, Security, and Maintenance Strategy

- **Risk & Threat Management:** Maintained in [docs/risks/RISK_REGISTER.md](../risks/RISK_REGISTER.md) and [docs/security/THREAT_MODEL.md](../security/THREAT_MODEL.md).
- **Maintenance:** Zero runtime dependencies eliminate npm package churn; external NHS/NICE/CQC guidance links are verified manually before releases and via periodic checks ([docs/operations/OPERATIONS.md](../operations/OPERATIONS.md)).

## 8. Engineering Metrics

| Metric | Current Baseline (`005352a` + `#23`) | Target |
|---|---|---|
| JS syntax check coverage | 4/4 JS files in hardened CI (was 2/4) | 4/4 (100%) |
| Requirements traced in `rtm.json` | 100% of registered IDs | 100% |
| Automated logic & DOM test pass rate | 41/41 automated tests (`tests/*.test.js`) | 100% pass, 0 skipped |
| Runtime code payload budget (`PERF-001`) | 76,585 / 102,400 bytes (`74.8%` of budget) | `< 100 KiB` |
| Frontend DOM/storage test coverage | Node `vm` DOM + Web Lock/storage fault suite (`tests/app.test.js`, `tests/handover.test.js`) | Automated DOM & real-browser E2E suite in P4 |
| Runtime third-party dependencies | 0 | 0 |
