# TraceDeck

TraceDeck is a premium, dark-first portfolio web app for AI agent observability. It is designed like a real operator control plane rather than a toy dashboard: runs are traceable, prompts are versioned and diffable, evals are framed as operational telemetry, costs are tied to system behavior, and incidents are documented with credible report structure.

## Product Pitch

Modern agent systems fail in layered ways: prompts drift, tools flap, retries burn money, evals regress quietly, and incidents need clean evidence when humans step in. TraceDeck brings those surfaces together in one coherent interface so an operator can move from a macro dashboard to a single run, then out to prompt history, spend analytics, or a linked incident report without losing context.

## Screenshots

Drop screenshots into `docs/screenshots/` with these names when you want to showcase the app visually:

- `docs/screenshots/landing.png` - landing page / product pitch
- `docs/screenshots/dashboard.png` - overview dashboard
- `docs/screenshots/runs.png` - searchable runs list
- `docs/screenshots/run-detail.png` - single run timeline
- `docs/screenshots/prompts.png` - prompt diff view
- `docs/screenshots/evals.png` - evaluation scorecards
- `docs/screenshots/costs.png` - spend analytics
- `docs/screenshots/report.png` - incident report
- `docs/screenshots/import.png` - JSON import demo

## Features

- High-end dark-first product design with glassmorphism, atmospheric gradients, restrained motion, and a premium dashboard feel.
- Mocked but credible observability data covering runs, prompts, evals, costs, and incident reports.
- Shared dashboard shell with desktop sidebar, responsive mobile navigation, and theme switching via `next-themes`.
- Searchable runs list with filter chips for status and model selection.
- Detailed run view with timeline, tool-call table, prompt metadata, and linked incident navigation.
- Prompt management page with family-level summaries and side-by-side diff UI for version comparison.
- Evaluation scorecards with radar visualization, regression visibility, and benchmark summaries.
- Spend analytics broken down by model mix, retry burn, incident drivers, and cost composition.
- Incident report pages written like real operator artifacts, including impact, root cause, timeline, and action items.
- Local JSON import demo with parsing, shape inference, preview rendering, and file upload support.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Marketing landing page and product pitch |
| `/dashboard` | Overview metrics, charts, prompt lane, and incident lane |
| `/runs` | Searchable run list |
| `/runs/[id]` | Run detail timeline, tool calls, and linked context |
| `/prompts` | Prompt versions and side-by-side diffing |
| `/evals` | Evaluation scorecards and benchmark summaries |
| `/costs` | Spend analytics and cost driver breakdown |
| `/reports/[id]` | Incident report detail |
| `/import` | Local JSON import demo |

## Tech Stack

- Next.js 16 with App Router
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- Framer Motion
- Recharts
- next-themes
- Lucide icons

## Local Development

Install dependencies:

```bash
npm install
```

Start the local dev server:

```bash
npm run dev
```

Open `http://localhost:3000`.

Quality checks:

```bash
npm run lint
npm run build
```

## Product Thinking

- The landing page sells an actual product stance instead of generic SaaS filler.
- The dashboard focuses on operator leverage: incident load, prompt releases, run health, latency, and spend behavior are intentionally connected.
- The costs page frames spend in terms of what teams can act on, especially retry burn and tool instability.
- The prompt page treats prompts as release artifacts with measurable operational effect, not just text blobs.
- The incident pages are written to feel like internal post-incident documentation rather than decorative content.
- The mock data is structured so the routes cross-link naturally, which makes the app feel believable in portfolio review.

## Future Upgrades

- Replace mock data with a real ingestion pipeline for traces, prompt releases, and evaluation results.
- Add multi-workspace support, saved views, and role-based operator lanes.
- Introduce live streaming traces, replay controls, and alert subscriptions.
- Add CSV / NDJSON import pipelines and schema mapping flows.
- Support annotations, owner assignment, and incident collaboration states.
- Integrate vector search for prompt/runs/report discovery.

## Repo Notes

- The build is configured so Turbopack uses this project directory as the workspace root, avoiding noisy multi-lockfile warnings.
- Recharts are client-mounted intentionally to keep production builds clean during prerender.
- All sample data is bundled in-repo under `lib/mock-data.ts`; no backend is required.
