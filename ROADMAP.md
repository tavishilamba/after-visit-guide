# Roadmap

The current application is After Visit Guide only (#32). Resident features, browser storage, portrait assets and handover checks moved to Wellora. References to them below document the earlier combined prototype.

This roadmap tracks lifecycle progression against [docs/planning/SEMP.md](docs/planning/SEMP.md). Phases do not advance until exit criteria and verification evidence are recorded.

| Phase | Name | Entry Criteria | Key Deliverables & Exit Criteria | Current State |
|---|---|---|---|---|
| **P0** | Engineering Foundation | Repository initialized | Governance (`GOVERNANCE.md`, `CONTRIBUTING.md`, `SECURITY.md`, `AGENTS.md`), SEMP, Requirements Registry, machine-readable RTM, Architecture & Threat Model, ADRs, Risk Register, Evidence Ledger | **In Progress** (Issue `#23`) |
| **P1** | Core Infrastructure & Foundations | P0 baseline defined | Zero-dependency static pages, strict CSP, DOM `textContent` invariants, `localStorage` + Web Lock guard, CI verifying all JS files + governance + unit tests | **Implemented** (hardened in `#23`) |
| **P2** | Core Functional Implementation | P1 controls verified | Patient cholesterol guide (`#1`/`#2`), 5-resident handover (`#3`–`#10`), CSP image fix (`#11`/`#12`), dated timelines (`#13`/`#14`), resident wall & morning/evening checks (`#15`–`#18`), life stories (`#19`/`#20`), first-shift wall UX (`#21`/`#22`), stock review, roster controls and physical profiles (#28, #29, #31) | **Partially Verified** (logic tests pass; DOM/storage automated tests open) |
| **P3** | Demonstrator (MVP) | P2 integrated + verified | Integrated fictional demos live on GitHub Pages; **blocked on open Issue `#1`**: independent clinical wording review and patient/care-staff usability evaluation | **In Review** (External acceptance open) |
| **P4** | Scalability, Reliability & Optimization | P3 external acceptance | Automated browser E2E suite, `app.js`/`handover.js` DOM & fault-injection tests, WCAG/assistive-technology audit, payload/performance benchmarks | **Backlog** |
| **P5** | Production & Release Readiness | P4 benchmarks & audits pass | Formal security/privacy/clinical/regulatory sign-off, owner `LICENSE` decision, SBOM/provenance release workflow, `v1.0.0` release | **Deferred** |
| **P6** | Operations & Continuous Improvement | P5 authorized release | Named incident owner, scheduled NHS/NICE link checks, tested rollback drill, controlled evolution | **Deferred** |
