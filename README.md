# Health & Education Ministry Digital Platform (Bangladesh)

A working demonstration of the **Health and Education Ministry Digital Solutions Catalogue**, built by **Mindnetik**. It is meant to be shown to the Ministry of Health and Family Welfare and the Ministry of Education, in **English or Bengali (বাংলা)**.

> **Demo build.** Every operational figure (facilities, medicines, students, files) is **simulated**. Targets and durations are proposals for discussion, labelled as such. No prices are shown: they are prepared after discovery.

## What it contains

**Command dashboards**
- **Programme overview:** five headline numbers, six interactive pie charts of key indicators, the five priority pilots with live status, approvals for the Secretary, and a 64-district map that switches between health pressure and education risk.
- **Health command dashboard (H1, H9, H11):** interactive pie charts, KPIs, a district map, a visits trend, patients by service, and disease surveillance alerts.
- **Education command dashboard (E1, E2, E12):** interactive pie charts, KPIs, an EMIS data-quality baseline with fix actions, a district map with four views, and completeness by division.

**Five priority pilots, each with a working demo screen**
1. **HMIS pilot (H2, H4):** pilot hospitals, a live patient-token queue (register a patient, move them through the steps) and pilot success measures.
2. **Medicine supply chain (H5):** stock by facility, days of cover, expiring batches, and requisitions to approve or reject.
3. **EMIS data quality (E1, E2):** the issues to fix before advanced analytics.
4. **Attendance & dropout early warning (E5, E11):** configurable risk rules, anonymised students, the reasons for each flag, and follow-up actions.
5. **E-office approvals (X3, X4):** files moving through stages with deadlines, forward / return / approve, and AI summaries that an official must review.

**Proposal tools**
- **Solutions catalogue:** all 39 solutions (16 health, 16 education, 7 cross-ministry), with filter, search, links to live demos, and a "Include in proposal" tick.
- **Roadmap & commercials:** discovery, pilot, phased expansion, support; the recommended approach; measurable outcomes.
- **Governance & security:** the seven design rules (data protection, security, clinical safety, responsible AI, interoperability, resilience, accessibility) and how the demo shows each.
- **Stakeholder meeting:** the seven key questions, with fields to capture the ministry's answers.
- **AI assistant:** answers from the platform's data with citations and confidence; it advises only and cannot approve anything.
- **Proposal brief:** built from the selected solutions and meeting notes; copy as text or export as PDF.

**Throughout:** linked approvals (approving a decision updates the pilot screens and lists what changed), three roles (Ministry Secretary, Directorate officer, Facility / institution manager) with a second-factor step, a hash-chained audit log, a data-sources register, a guided tour, and a white layout that works on phones.

## Run it

The page loads `bdmap.json` with `fetch()`, so open it through a web server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

On **GitHub Pages**: Settings → Pages → deploy from the `main` branch, root folder.

Outside Claude, the AI assistant uses built-in rule-based answers (English). The PDF brief is produced in English.

## Where the data will come from (production)

| Area | Authoritative source | How to connect |
|---|---|---|
| Facility activity, beds, emergency load, immunisation, maternal and child health | DGHS DHIS2 | DHIS2 API (read-only) |
| Hospital registration, queues, admissions, referrals | Hospital HMIS (the pilot) | Built in the pilot; reports into DHIS2 |
| Medicine stock, expiry, requisitions | CMSD and district stores | Inventory system feed / scheduled exports |
| Health workforce | DGHS HR registry | Staff and vacancy data |
| Disease alerts | IEDCR / DGHS surveillance | Case and alert feed |
| Institutions, students, teachers | BANBEIS EMIS, DPE, DSHE | EMIS data exports / API |
| Attendance | School attendance system (the pilot) | Daily attendance feed |
| Exam results | Education boards | Result data after publication |
| Files and approvals | e-Nothi / e-office | Integration through an API gateway |

Principles for the live system:

- **Each figure keeps its owner, date and verification status.** If a feed stops, the last value is shown as out of date; gaps are never filled with invented numbers.
- **Integrate, don't duplicate.** Read from existing government systems through official data-sharing agreements; no new parallel registries.
- **Privacy by design.** Patients and students appear by token or anonymised ID outside their own facility or institution.
- **Security:** government data centre or approved cloud, encryption, role-based access, audit trails, backup and disaster recovery.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page layout and styles |
| `js/core.js` | Helpers, line and column charts, map, Bengali engine |
| `js/bn0.js` … `js/bn2.js` | Bengali dictionary |
| `js/catalogue1.js`, `js/catalogue2.js` | The 39 solutions and 5 priority pilots |
| `js/data.js` | Simulated demo data |
| `js/views1.js` … `js/views3.js` | The screens (`views1.js` also holds the interactive pie charts) |
| `js/app.js` | Navigation, approvals, tour, AI assistant, PDF |
| `bdmap.json` | Bangladesh district boundaries (64 districts, simplified) |

## Credits

District boundaries: geoBoundaries (CC BY 4.0) / BBS, via the `bangladesh-geojson` package.

© 2026 Mindnetik. Concept demonstration; not an official government system.
