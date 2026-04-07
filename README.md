# TraceDeck
TraceDeck gives operators a single view of agent runs, prompts, evals, spend, and incidents.

AI teams usually end up splitting this work across three or four tools, then pasting links into incident docs when something breaks. TraceDeck keeps the run history, prompt changes, evaluation drift, cost spikes, and writeups connected so you can follow one failure all the way through.

## Features
- Dashboard for run volume, failures, eval drift, and spend posture
- Searchable run list with status, model, and text filters
- Run detail pages with timelines, tool activity, latency, and token usage
- Prompt history with release context and side-by-side diffs
- Eval views that call out regressions and category coverage
- Cost reporting built around model mix, retries, and waste drivers
- Incident reports linked back to the affected runs
- Local import preview for validating JSON payload shape before ingestion
- Bundled sample data so the app works without an API

Tech stack: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Base UI, Recharts, Framer Motion, next-themes.

## Routes
- `/` landing page
- `/dashboard` control plane overview
- `/runs`, `/runs/[id]` run search and trace detail
- `/prompts`, `/evals`, `/costs` prompt, evaluation, and spend views
- `/reports/[id]`, `/import` incident detail and payload preview

## Development
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## Testing
`npm test`

Build with `npm run build`.
