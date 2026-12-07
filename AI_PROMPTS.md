# AI Prompts Used

This file records the AI prompts used during this assessment, organized by stage.

> **Note:** The Python bug fixes in `jobfeed/feed.py` were completed manually prior to this session; no pre-session prompts are recorded here.

---

## Stage 1 — Initial Repository Audit

**Prompt summary — not verbatim:**

- Requested a read-only audit of `job-feed-starter` before any code changes: inspect `README.md`, `ISSUE.md`, `jobfeed/feed.py`, `tests/test_feed.py`, and `data/jobs.json`, verify the three Python bug fixes, run `pytest`, recommend the React + Vite + JavaScript + Tailwind CSS architecture for **Pehla Kadam**, and propose the Python-to-JSON data-generation approach.

---

## Stage 2 — Frontend Setup

**Prompt summary — not verbatim:**

- Requested scaffolding the React + Vite + Tailwind CSS v4 frontend inside `frontend/`, creating a root `.gitignore` first, setting up minimal base components (`Header.jsx`, `SearchBar.jsx`, `CityFilter.jsx`, `JobCard.jsx`, `JobList.jsx`, `App.jsx`), configuring the white-based visual foundation, and verifying with `npm install`, `npm run dev`, and `npm run build`.

---

## Stage 3 — Dataset Generation

**Prompt summary — not verbatim:**

- Requested `scripts/generate_jobs.py` to import `load()` and `fresher_feed()` from `jobfeed.feed`, sort the 164 fresher jobs newest first by `posted_on` (with deterministic `id` tie-breaker), write `frontend/public/jobs.json` without modifying `jobfeed/feed.py`, `tests/test_feed.py`, or `data/jobs.json`, validate the JSON output, run `python3 -m pytest -q`, and confirm Vite serves `/jobs.json`.

---

## Stage 4 — UI Implementation

**Prompt summary — not verbatim:**

- Requested implementing the **Pehla Kadam** UI reading `/jobs.json` with native React hooks and `fetch()`: header branding, hero headline and dynamic job count, combined case-insensitive search (title and company) and city filter (`All Cities` + 7 normalized cities), responsive job cards with safe external `Apply Now` links, and loading, error, and empty states.

---

## Stage 5 — Pagination

**Prompt summary — not verbatim:**

- Requested client-side pagination applied after search and city filtering: default page size of 10 with a 10/20/30 selector, desktop numbered pagination, compact mobile layout (`Previous | Page X of Y | Next`), results summary, disabled boundary buttons, and automatic reset to page 1 on filter or page-size changes.

---

## Stage 6 — Documentation & Copy Correction

**Prompt summary — not verbatim:**

- Requested replacing `"verified fresher opportunities"` with `"fresher opportunities"` in the frontend, creating `NOTES.md` (max 10 lines), updating `README.md` (with deployment marked pending and a Data Flow section), and preparing `AI_PROMPTS.md` with clearly labeled summaries and no fabricated prompt text.
