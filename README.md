# National Command & Governance Dashboard

An executive decision-support dashboard concept for a Prime Minister's office, built by **Mindnetik**. It can be set up for Bangladesh, India or Pakistan, in **English or Bengali (বাংলা)**.

> **Demo build.** Bangladesh's economic, budget and power figures are published official figures (BBS, Bangladesh Bank, NBR, EPB, Finance Division, PGCB) as reported, collected on 3 December 2026. Ministry, project, incident and district data and the national indices are **simulated**. India and Pakistan are fully simulated. Every figure on screen is labelled with its type and source.

## What it does

- **Executive overview:** a summary you can read in 30 seconds (one sentence, five key numbers, three alerts), a car-style **instrument cluster** of six gauges, the decisions waiting for the PM, and a map of all 64 districts
- **Charts:** speedometer gauges, donut charts (budget, generation mix, complaints, project status, crime), column charts (ministry scores, remittances, trade, literacy, incidents) and line charts
- **Bengali / English:** one button switches the whole interface, including Bengali digits, district and ministry names, the daily briefing and the guided tour; the choice is remembered
- **Linked decisions:** approving or deferring a decision updates the incident response, budget, food reserves and national indices, and lists what changed
- **16 sections:** security (restricted by role), economy, ministries, law and justice, health, education, infrastructure, agriculture and food, energy and environment, foreign affairs, citizen sentiment, disaster management, budget, AI advisor and daily briefing
- **Governance:** role-based access with a second-factor step, a hash-chained audit log, a data-sources register, and manual reports for departments without digital systems
- **AI advisor:** answers questions from the dashboard's own data, with citations and confidence levels, and never takes actions
- **Guided tour** for presentations, and a white, light layout that works on phones, tablets and desktops

## Run it

The page loads `bdmap.json` with `fetch()`, so open it through a web server rather than as a file:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

It also works on **GitHub Pages**: go to Settings → Pages → deploy from the `main` branch, root folder.

Outside Claude, the AI advisor falls back to built-in rule-based answers (in English). Everything else, including the PDF export, works the same. The PDF briefing is produced in English.

## Where the data will come from (production)

The demo shows each figure's source; a real deployment would connect to those sources directly. For Bangladesh:

| Area | Authoritative source | How to connect |
|---|---|---|
| Inflation, GDP, wages, labour, population | Bangladesh Bureau of Statistics (BBS) | Monthly CPI and quarterly releases; data-sharing agreement for machine-readable files |
| Reserves, exchange rate, policy rate, remittances, bank loans | Bangladesh Bank | Daily/weekly statistics feeds and the Bangladesh Bank data portal |
| Revenue | National Board of Revenue (NBR) | Daily collection data from NBR's systems (iBAS++ / e-return / ASYCUDA) |
| Budget and spending | Finance Division, iBAS++ (Integrated Budget and Accounting System) | Read-only API for allocation and expenditure by ministry |
| Exports and trade | Export Promotion Bureau (EPB), customs (ASYCUDA World) | Monthly export data; customs transaction feed |
| Electricity | PGCB / Bangladesh Power Development Board | Real-time grid SCADA (generation, demand, load-shedding) |
| Development projects | Planning Commission IMED, ministry project offices | Project monitoring system (progress, spending, delays) |
| Health | DGHS DHIS2 | DHIS2 API (beds, medicines, disease surveillance, vaccination) |
| Education | Directorate of Primary / Secondary Education, BANBEIS | EMIS data exports |
| Disasters and weather | Department of Disaster Management, BMD, FFWC | Incident reports, cyclone and flood warnings |
| Food stocks and prices | Directorate General of Food, DAM, TCB | Daily stock and market-price reports |
| Citizen complaints | GRS (Grievance Redress System), 333 helpline | Aggregated complaint counts by category and district |
| Law and order | Police HQ, Supreme Court statistics | Aggregated case and crime statistics |

Principles for the live system:

- **Each figure keeps its owner, date and verification status.** If a feed stops, the dashboard shows the last value as out of date; it never fills the gap with invented numbers.
- **Official agreements, not scraping.** Each ministry or agency signs a data-sharing agreement and provides a read-only, authenticated API or a scheduled file drop.
- **Manual reports for offline offices** (the form in the Ministries section), marked unverified until the data owner confirms them.
- **Security:** a government-hosted deployment (for example the national data centre), encrypted connections, role-based access and an audit trail; classified material stays in separate systems.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page layout and styles |
| `js/app1.js` … `js/app6.js` | The app's code and data (load in order) |
| `bdmap.json` | Bangladesh district boundaries (64 districts, simplified) |

## Credits

District boundaries: geoBoundaries (CC BY 4.0) / BBS, via the `bangladesh-geojson` package.

© 2026 Mindnetik. Concept demonstration; not an official government system.
