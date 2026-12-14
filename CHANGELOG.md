# Changelog

All notable changes to this project will be documented in this file.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

> Note: No formal tagged release (`v1.0.0` or `v0.1.0`) has been published yet (`list_releases` = 0).

## [Unreleased]

- Separated the supported accommodation app into Wellora (#32). The entries below describe the earlier combined prototype.

- Editable physical descriptions in individual resident views (#31).

- Editable staff app name, resident creation, archive and restore, and separate daily stock examples (#28, #29).

### Added
- P4 automated quality, payload-budget (`< 100 KiB`), SAST/secret scan, CI SHA-pinning, and HTML accessibility checks (`scripts/audit_quality.mjs`, `tests/quality_and_perf.test.js`) integrated into `.github/workflows/verify.yml`, plus live GitHub Pages BrowserOS verification (`AV-20261213-06`).
- Automated zero-dependency Node `vm` DOM, `localStorage`, Web Lock concurrency, and fault-injection test suites (`tests/helpers/dom_env.js`, `tests/app.test.js`, `tests/handover.test.js`) under Issue `#25`.
- P0 Engineering Foundation under Issue `#23`: `GOVERNANCE.md`, `CONTRIBUTING.md`, `SECURITY.md`, `ROADMAP.md`, `CHANGELOG.md`, structured `docs/` (SEMP, Vision, Requirements Registry, Architecture, ADRs `ADR-001`–`ADR-005`, STRIDE Threat Model, Risk Register, Operations Runbook, Standards Alignment, Evidence Ledger), machine-readable traceability (`specifications/traceability/rtm.json`), `scripts/validate_governance.mjs`, `tests/governance.test.js`, and `.github/` issue/PR templates.
- Hardened `.github/workflows/verify.yml` to syntax-check `guide.js` and `residents.js` in addition to `app.js` and `handover.js`, and execute governance/traceability validation in CI.
- Upgraded `AGENTS.md` with full operating boundaries, security rules, and handoff requirements.

## [0.1.0-prototype] — 2026-12-09 to 2026-12-13 (Unreleased `main` Baseline)

### Added
- Patient cholesterol appointment guide (`index.html`, `app.js`, `guide.js`, `style.css`) with interactive 4-step walkthrough, local weighted word-overlap Q&A, NHS/NICE source links, and printable GP notes (`#1`, PR `#2`).
- Five-resident fictional shift handover dashboard (`handover.html`, `handover.js`, `residents.js`, `handover.css`) with `localStorage` + Web Lock concurrency, dated timelines, personal life stories, morning/evening medication round separation, symptom support links, and resident wall navigation (`#3`–`#22`).
- Automated Node test suites (`tests/guide.test.js`, `tests/residents.test.js`, `tests/portraits.test.js`) and baseline CI workflow (`.github/workflows/verify.yml`).

### Fixed
- Restored blocked resident portrait images by permitting `img-src 'self'` in `handover.html` CSP (`#11`, PR `#12`).
