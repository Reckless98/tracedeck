# TraceDeck

TraceDeck is a polished front-end concept for AI observability. It presents
traces, prompt releases, evals, spend, and incident response as one product
instead of a set of disconnected dashboard screens.

The app is intentionally backend-free. All sample data ships in-repo and
cross-links across routes so the UI reads like a believable operator workflow.

## What’s Included

- Trace search with status, model, and free-text filtering
- Run detail views with timeline, tool calls, token footprint, and linked reports
- Prompt version history with release summaries and diffing
- Evaluation scorecards with regressions and category coverage
- Spend analytics framed around retry burn, model mix, and incident drivers
- Incident reports written like internal operating documents
- Local JSON import preview for validating payload shape before ingestion

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page and product framing |
| `/dashboard` | Control plane overview |
| `/runs` | Searchable run list |
| `/runs/[id]` | Trace detail and tool activity |
| `/prompts` | Prompt versions and comparisons |
| `/evals` | Evaluation suites and regressions |
| `/costs` | Spend posture and cost drivers |
| `/reports/[id]` | Incident report detail |
| `/import` | Local payload preview |

## Stack

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS v4
- shadcn/ui primitives
- Recharts
- Framer Motion
- next-themes

## Project Structure

- `app/` route segments, metadata, loading, and error states
- `components/trace-deck/` product UI and shared shells
- `lib/mock-data.ts` bundled sample data
- `lib/format.ts` and `lib/import-validation.ts` small data helpers

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm run lint
npm test
npm run build
```

## Notes

- The app does not require a database or API server.
- Route metadata, branded empty states, and CI are included.
- Sample data is static by design, which keeps the project easy to run and review.

## License

MIT
