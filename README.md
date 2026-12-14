# Ramkumar Gupta — Engineering Portfolio

Personal engineering portfolio and technical notes for Ramkumar Gupta (`https://www.ramkg.dev`).

## Stack

- Next.js 16 (App Router, static server-rendered routes)
- React 19 + TypeScript (strict mode)
- Self-hosted Latin WOFF2 typography (`Fraunces`, `Inter`, `DM Mono`, SIL OFL 1.1)
- Centralized CSS custom properties (no external font or analytics scripts)

## Routes

- `/` — Homepage (role summary, interactive synthetic event-order figure, selected decisions, independent experiments, career trajectory, field notes, correspondence)
- `/work/storefront` — Storefront performance at 7-Eleven
- `/work/historical-data` — Validating a historical data migration
- `/lab/event-order` — Testing retries across four workers (`ts-agent-eval-bench`)
- `/lab/resolve-ai` — ResolveAI and the limits of retrieval (`resolve-ai`)
- `/robots.txt` and `/sitemap.xml` — Generated directly from published routes

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run typecheck
npm run lint
npm run build
npm run test:unit
npm run test:e2e
```
