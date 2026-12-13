# Requirements Traceability Overview

The authoritative bidirectional traceability matrix lives in [specifications/traceability/rtm.json](../../specifications/traceability/rtm.json) and is validated automatically by [scripts/validate_governance.mjs](../../scripts/validate_governance.mjs) and `tests/governance.test.js`.

Every registered requirement in [REQUIREMENTS.md](REQUIREMENTS.md) maps to:
- GitHub issue reference(s)
- Accepted Architecture Decision Record(s) in [docs/decisions/](../decisions/README.md)
- Implementation file(s)
- Automated test file(s) (or explicit open test gap in [BACKLOG_AND_DEBT.md](../planning/BACKLOG_AND_DEBT.md))
- Recorded evidence ID(s) in [EVIDENCE_LEDGER.md](../evaluation/EVIDENCE_LEDGER.md)
