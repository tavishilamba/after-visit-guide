# Standards Alignment and Gap Assessment

Evaluated honestly per Directive §2 and §25. No formal certification or compliance is claimed.

Status scale: `Not assessed` | `Planned` | `Partially implemented` | `Implemented` | `Verified` | `Independently reviewed` | `Formally accepted`.

| Standard / Framework | Tailored Provisions Applied | Current Status | Evidence & Remaining Gaps |
|---|---|---|---|
| **ISO/IEC/IEEE 12207** (Software lifecycle) | P0–P6 staged lifecycle, issue-to-PR workflow, SEMP | **Partially implemented** | P0 foundation & SEMP created in `#23`; P4/P5 gates and formal release process open |
| **ISO/IEC/IEEE 15288** (Systems lifecycle) | System context, trust boundaries, human-factors/clinical boundary | **Partially implemented** | Context & boundaries documented; external human/clinical evaluation (`#1`) open |
| **ISO/IEC/IEEE 29148** (Requirements) | Stable requirement IDs (`FND`/`FUNC`/`SEC`/`REL`/etc.), measurable criteria, RTM | **Implemented** | All features & NFRs in `REQUIREMENTS.md` and `rtm.json` (`#23`); independent review open |
| **ISO/IEC/IEEE 42010** (Architecture) | Architecture description, viewpoints, ADRs (`ADR-001`–`005`) | **Implemented** | Documented in `ARCHITECTURE.md` and `docs/decisions/` |
| **ISO/IEC/IEEE 29119** (Software testing) | Risk-based unit/boundary tests + evidence ledger | **Partially implemented** | Domain logic verified (`tests/guide.test.js`, `residents.test.js`, `portraits.test.js`, `governance.test.js`); automated DOM/storage fault tests open (`TD-001`) |
| **ISO/IEC 25010** (Product quality) | Security, reliability, functional suitability, maintainability | **Partially implemented** | CSP/XSS/Web Lock implemented; formal usability, accessibility (WCAG), and perf benchmarks open |
| **ISO/IEC/IEEE 16085** (Risk management) | Versioned Risk Register (`R-001`–`R-008`) | **Implemented** | Documented and linked to requirements; ongoing review per increment |
| **ISO/IEC 27001** (InfoSec management) | Data minimization, synthetic-only policy, private reporting | **Partially implemented** | Technical/policy controls in `SECURITY.md` & `THREAT_MODEL.md`; out of scope for formal ISMS |
| **NIST SP 800-218** (SSDF) | PR review, SHA-pinned CI, `persist-credentials: false`, static checks | **Partially implemented** | CI hardened in `#23`; branch protection on `main` & automated secret/SAST scanning open |
| **OWASP ASVS / SAMM** | CSP, output encoding (`textContent`), referrer policy, threat model | **Partially implemented** | Static controls enforced by `validate_governance.mjs`; formal ASVS verification not run |
| **SLSA** (Supply-chain security) | Zero runtime deps, pinned checkout SHA | **Partially implemented** | No build provenance/SBOM release artifacts yet (deferred to P5) |
| **Semantic Versioning** | `CHANGELOG.md` and versioned checkpoint plan | **Planned** | Format established; no tagged release (`v0.1.0` / `v1.0.0`) issued yet |
