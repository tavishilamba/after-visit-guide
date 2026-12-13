# Repository Governance

## Purpose

This document defines authority, lifecycle gates, and repository controls for **After Visit Guide** (`tavishilamba/after-visit-guide`), an educational, fictional-data web prototype demonstrating a patient cholesterol appointment guide and a five-resident shift handover board.

## Roles and Decision Authority

| Role | Responsibilities | Authority |
|---|---|---|
| **Repository Owner** (`tavishilamba`) | Project vision, final acceptance, branch protection, PR merges to `main`, licensing, releases, external deployment (GitHub Pages), security disclosures | Exclusive authority over merges to `main`, `LICENSE` adoption/changes, semantic releases, and external hosting |
| **Principal Architect / Engineering** | Requirements registry, architecture & ADRs, implementation, automated testing, CI/CD, risk register, traceability, evidence recording | Autonomous within feature branches and draft/review PRs; must escalate architectural, security, legal, licensing, or irreversible decisions |
| **Clinical & Usability Reviewers** *(external / open)* | Clinical accuracy of NHS/NICE guidance links, safety boundaries, patient comprehension, staff workflow suitability, assistive-technology testing | Required gate before any non-fictional or patient-facing deployment (tracked in Issue `#1`) |

## Lifecycle Stage Gates

Work progresses through tailored phases defined in [ROADMAP.md](ROADMAP.md) and [docs/planning/SEMP.md](docs/planning/SEMP.md):

- **P0 — Engineering Foundation:** Governance, requirements, architecture, ADRs, risk register, traceability, and verification baseline.
- **P1 — Core Infrastructure & Foundations:** Static runtime, CSP/DOM safety invariants, storage/Web Lock boundaries, CI checks.
- **P2 — Core Functional Implementation:** Bounded, tested increments (`guide.js`/`app.js` and `residents.js`/`handover.js`).
- **P3 — Demonstrator (MVP):** Integrated fictional demos verified in Node and browser; independent clinical/usability review open (`#1`).
- **P4 — Scalability, Reliability & Optimization:** Performance budgets, browser fault-injection/DOM tests, accessibility audits.
- **P5 — Production & Release Readiness:** Security, privacy, legal/licensing, and clinical sign-off prior to any `v1.0.0` release.
- **P6 — Operations & Continuous Improvement:** Monitoring source guidance links, incident response, rollback rehearsals.

Implementation completion does **not** advance release maturity without verified gate exit evidence.

## Repository Controls

- **Protected target branch:** `main` is updated only via reviewed pull requests linked to a tracked requirement and GitHub issue.
- **No direct commits or history rewrites:** Force-pushes, rewriting shared history, and unreviewed merges to `main` are prohibited.
- **Licensing:** No `LICENSE` file has been adopted yet; introducing or changing a license requires explicit owner authorization.
- **Data policy:** Only fictional adult data may be committed or used in screenshots, issues, and tests. Never store real patient, resident, or staff records in the repository.
