# Vision and Concept of Operations

## Project Vision

**After Visit Guide** demonstrates how plain-language, zero-backend web tools can help adults prepare after a clinical visit or support continuity in a supported-living shift handover — without transmitting personal data to third-party servers or generative model APIs.

## Scope

The repository contains two independent, static browser demonstrations using **fictional adult personas**:

1. **Patient Cholesterol Appointment Guide (`index.html`)**
   - Explains an editable fictional adult total cholesterol value (`0 < x <= 20` mmol/L) relative to the NHS `< 5 mmol/L` guide.
   - Explains atorvastatin (Lipitor) and defers unfamiliar prescriptions, dosing changes, or urgent chest pain to prescribers, NHS 111, or 999.
   - Offers a four-step guided walkthrough and local weighted word-overlap Q&A linking to NHS and NICE pages.
   - Builds printable GP appointment notes stored solely in tab memory.

2. **Five-Resident Shift Handover (`handover.html`)**
   - Displays a five-resident portrait wall (`Sam Patel`, `Ruth Evans`, `Amina Khan`, `Leo Brooks`, `June Green`), individual overviews, dated life/care histories, four-paragraph narratives, and separate morning/evening medication checks.
   - Stores fictional shift entries, appointments, tasks, notes, and medication outcomes locally in browser `localStorage` (`v2`, with optional read access to legacy `v1` records) guarded by Web Locks (`navigator.locks`).
   - Provides NHS/CQC symptom-support reference links without recommending or prescribing rescue medication.

## Explicit Non-Goals (Current Scope)

- Not a medical device, diagnostic engine, or prescribing tool.
- Not a multi-user Electronic Health Record (EHR) or Electronic Medication Administration Record (eMAR).
- No server-side storage, user authentication, telemetry, analytics, or remote LLM inference.
