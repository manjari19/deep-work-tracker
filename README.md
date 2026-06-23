# deep/work — Session Tracker

A personal productivity tool for logging and analyzing deep work sessions. Built as a full-stack portfolio project combining a React frontend with a SQLite analytical layer.


---

## What it does

deep/work helps you track focused work sessions the way an athlete tracks training, with enough data to actually learn from. Log what you worked on, how long, how energized you felt going in, how much flow you reached, and what pulled you out of focus. Over time, the Insights tab surfaces patterns: your peak hours, your best projects, how energy levels predict flow.

---

## Features

### Timer
- Countdown pomodoro-style timer with a visual ring progress indicator
- Free-text project and session goal fields
- Planned duration slider (15 - 180 min)
- Energy rating before the session
- One-tap distraction logging mid-session (phone, notification, person, thought, other)
- Post-session flow rating and notes

### History
- All sessions grouped by project with collapsible toggles
- Edit any session including project name, start/end time, notes, energy, flow rating
- Delete sessions
- Animated row entries

### Insights
- Total focus time, average flow, flow-state count, distraction count
- Interactive line chart: focus duration or flow rating over time, with hover tooltips
- Focus time by project with proportional bar chart
- Energy going in → average flow correlation

---

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 18 (Vite) |
| Styling | Inline styles + injected CSS (no external CSS framework) |
| Charts | Hand-rolled SVG |
| Database layer | SQLite (portfolio/analytical reference) |
| Fonts | DM Serif Display, DM Sans (Google Fonts) |
| Deployment | Netlify |

---

## SQL layer

The `sql/deep_work_tracker.sql` file is a standalone SQLite project that mirrors the app's data model. It includes:

- **Schema** — four tables: `sessions`, `projects`, `distractions`, `session_tags`
- **Seed data** — 10 weeks of realistic sessions across 6 projects
- **12 analytical queries** demonstrating:
  - Window functions (`RANK`, rolling averages)
  - CTEs and subqueries
  - Date arithmetic with `JULIANDAY`
  - Correlation analysis (energy vs. flow)
  - Composite scoring with weighted formulas
  - Planned vs. actual duration comparison

This layer exists to demonstrate SQL depth independently of the UI, making it readable as a portfolio artifact on its own.

To run it locally:
```bash
sqlite3 deep_work.db < sql/deep_work_tracker.sql
```

---

## Getting started

### Prerequisites
- Node.js 18+
- npm

### Install and run

```bash
git clone https://github.com/YOUR_USERNAME/deep-work-tracker.git
cd deep-work-tracker
npm install
npm run dev
```

Open `http://localhost:5173`.

### Build for production

```bash
npm run build
```

Output goes to `/dist`.

---

## Project structure

```
deep-work-tracker/
├── public/
├── sql/
│   └── deep_work_tracker.sql   # Standalone SQLite schema + seed data + queries
├── src/
│   ├── DeepWorkTracker.jsx     # Full app — all components in one file
│   ├── App.jsx                 # Root — renders DeepWorkTracker
│   └── index.css               # Base reset
├── index.html
└── vite.config.js
```

---

## Deployment

This project is deployed on Netlify with continuous deployment from the `main` branch.

**Deploy your own:**
1. Push to GitHub
2. Go to [netlify.com](https://netlify.com) → Add new site → Import from GitHub
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy — any push to `main` auto-deploys

---

## Color palette

| Name | Hex | Usage |
|---|---|---|
| Sage | `#607456` | Primary buttons, high-flow indicators |
| Cream | `#EEE0CC` | Background, pill buttons |
| Terra | `#BA6A4C` | Accent bars, distraction pills, chart line |
| Wine | `#7B2525` | Header, active states, titles, chart dots |

---

## Design decisions

**Why one component file?** Keeping everything in `DeepWorkTracker.jsx` makes it easy to read as a portfolio piece — a reviewer can understand the full application in one scroll without jumping between files.

**Why hand-rolled SVG charts instead of a library?** Recharts and Chart.js add significant bundle weight and abstract away the interesting parts. Building the line chart in raw SVG demonstrates coordinate math, scaling, and DOM fundamentals — more relevant for a portfolio than knowing a charting API.

**Why SQLite instead of a real backend?** The goal was to showcase SQL skills alongside React skills without the overhead of a full backend deployment. The SQL file stands on its own as a demonstration of analytical query writing.

---

## Author

Built by Manjari Prasad