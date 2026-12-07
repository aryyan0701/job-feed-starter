# Pehla Kadam

**Pehla Kadam** is a mobile-first fresher job discovery web application built for the Beep (EventBeep) Engineering hiring assessment. It reuses the existing Python feed-cleaning pipeline (`jobfeed/feed.py`) to generate a static fresher-only dataset from `data/jobs.json` and presents it through a clean, responsive React interface.

> **Note:** The supplied assessment dataset (`data/jobs.json`) contains fictional job records and example application URLs (`jobs.example.com`) that have not been independently verified.

## Data Flow

```text
data/jobs.json → jobfeed/feed.py → scripts/generate_jobs.py → frontend/public/jobs.json → React frontend → Search, City Filter, Pagination
```

1. `data/jobs.json` holds the original 325 fictional job records.
2. `jobfeed/feed.py` (`load()` and `fresher_feed()`) deduplicates records, normalizes city names, and filters for fresher eligibility (0–1 year minimum experience).
3. `scripts/generate_jobs.py` runs `fresher_feed()`, sorts results newest first (with `id` as tie-breaker), and writes the 164 fresher jobs to `frontend/public/jobs.json`.
4. The React frontend fetches `/jobs.json` and applies live search, city filtering, and pagination in the browser.

## Features

- **Fresher-Only Job Feed:** Displays 164 cleaned, deduplicated fresher opportunities (0–1 year minimum experience) sorted newest first.
- **Live Search:** Case-insensitive search across job titles and company names.
- **City Filter:** Filter by normalized cities (`Bengaluru`, `Gurugram`, `Hyderabad`, `Mumbai`, `New Delhi`, `Pune`, `Remote`) or `All Cities`, combined seamlessly with search.
- **Pagination:** Configurable page size (`10`, `20`, or `30` jobs per page), numbered desktop pagination, compact mobile controls (`Previous | Page X of Y | Next`), and automatic page reset when filters change.
- **States & External Links:** Loading skeletons, error retry, empty-state filter reset, and safe external `Apply Now` links (`target="_blank" rel="noopener noreferrer"`).

## Technology Stack

- **Data Pipeline & Tests:** Python 3, `pytest`
- **Frontend:** React 19, Vite 8, JavaScript, Tailwind CSS v4 (`@tailwindcss/vite`)

## Project Structure

```text
job-feed-starter/
├── data/
│   └── jobs.json                 # Original 325 fictional job records
├── jobfeed/
│   ├── __init__.py
│   └── feed.py                   # Python normalization, dedupe, and fresher filtering
├── tests/
│   └── test_feed.py              # Original 3 unit tests
├── scripts/
│   └── generate_jobs.py          # Generates frontend/public/jobs.json via jobfeed.feed
├── frontend/
│   ├── public/
│   │   └── jobs.json             # Generated 164 fresher jobs (newest first)
│   ├── src/
│   │   ├── components/
│   │   │   ├── CityFilter.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── JobCard.jsx
│   │   │   ├── JobList.jsx
│   │   │   ├── Pagination.jsx
│   │   │   └── SearchBar.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── AI_PROMPTS.md                 # Record of AI prompts used during development
├── ISSUE.md
├── NOTES.md                      # Concise assessment summary (<= 10 lines)
└── README.md
```

## Prerequisites

- Python 3 (with `pytest` installed)
- Node.js and `npm`

## Local Setup & Commands

### 1. Run Python Tests

From the repository root:

```bash
python3 -m pytest -q
```

### 2. Regenerate the Frontend Dataset

Run this whenever `data/jobs.json` or `jobfeed/feed.py` changes:

```bash
python3 scripts/generate_jobs.py
```

This imports `load()` and `fresher_feed()` from `jobfeed.feed`, sorts results newest first (with `id` as tie-breaker), and writes `frontend/public/jobs.json`.

### 3. Run the Frontend Locally

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173/`).

### 4. Lint & Production Build

From `frontend/`:

```bash
npm run lint
npm run build
```

The production bundle is output to `frontend/dist/`.

## Deployment

Deployed on **Vercel** (with Root Directory set to `frontend`):

- **Live Application:** https://job-feed-starter-sandy.vercel.app
- **GitHub Repository:** https://github.com/aryyan0701/job-feed-starter
