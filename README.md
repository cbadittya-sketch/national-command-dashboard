# National Command & Governance Dashboard

An executive decision-support dashboard concept for a Prime Minister's office, built by **Mindnetik**. It can be set up for Bangladesh, India or Pakistan.

> **Demo build.** Bangladesh's economic, budget and power figures are published official figures (BBS, Bangladesh Bank, NBR, EPB, Finance Division, PGCB) as reported, collected on 3 December 2026. Ministry, project, incident and district data and the national indices are **simulated**. India and Pakistan are fully simulated. Every figure on screen is labelled with its type and source.

## What it does

- **Executive overview:** a summary you can read in 30 seconds (one sentence, five key numbers, three alerts), the decisions waiting for the PM, and a map of all 64 districts
- **Linked decisions:** approving or deferring a decision updates the incident response, budget, food reserves and national indices, and lists what changed
- **16 sections:** security (restricted by role), economy, ministries, law and justice, health, education, infrastructure, agriculture and food, energy and environment, foreign affairs, citizen sentiment, disaster management, budget, AI advisor and daily briefing
- **Governance:** role-based access with a second-factor step, a hash-chained audit log, a data-sources register, and manual reports for departments without digital systems
- **AI advisor:** answers questions from the dashboard's own data, with citations and confidence levels, and never takes actions
- **Guided tour** for presentations, and a layout that works on phones, tablets and desktops

## Run it

The page loads `bdmap.json` with `fetch()`, so open it through a web server rather than as a file:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

It also works on **GitHub Pages**: go to Settings → Pages → deploy from the `main` branch, root folder.

Outside Claude, the AI advisor falls back to built-in rule-based answers. Everything else, including the PDF export, works the same.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app (HTML, CSS and JavaScript in one file) |
| `bdmap.json` | Bangladesh district boundaries (64 districts, simplified) |

## Credits

District boundaries: geoBoundaries (CC BY 4.0) / BBS, via the `bangladesh-geojson` package.

© 2026 Mindnetik. Concept demonstration; not an official government system.
