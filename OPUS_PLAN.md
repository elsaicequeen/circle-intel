# Opus Augmentation Plan - circle-intel

USDC / Circle ecosystem intelligence dashboard (Next.js 16 App Router, React 19, Tailwind v4, Recharts). Interview research project, deployed on Vercel. Data: Dune (CCTP queries 7345981/7345982), DefiLlama stablecoins API, hardcoded partner list in `data/partners.ts`.

Caution: Next.js 16 + React 19 are newer than most training data. Check `AGENTS.md` and existing code idioms before writing new routes/pages.

## P0 - Correctness and reliability (do first)

1. **Error handling end to end.** No API route has try/catch and no client fetch has `.catch()`. Any Dune/DefiLlama hiccup leaves pages in skeleton state forever.
   - Wrap all four routes (`app/api/cctp/daily`, `app/api/cctp/corridors`, `app/api/market/stablecoins`, `app/api/ecosystem/partners`) in try/catch returning `{ error: string }` with status 502.
   - In `app/flows/page.tsx`, `app/market/page.tsx`, `app/ecosystem/page.tsx`: add `.catch()` + an `error` state, always `setLoading(false)` in `finally`, render a retry-able error card instead of skeletons. Guard against missing `data` fields.
2. **Fix per-chain bar colors in `app/flows/page.tsx:139-143`.** Raw `<rect>` children inside Recharts `<Bar>` don't work; use `<Cell>` from recharts with `CHAIN_COLORS`.
3. **Cache the DefiLlama history fan-out.** `lib/defillama.ts:74` uses `cache: "no-store"` for 8 per-coin history fetches, defeating the route's `revalidate = 3600`. Change to `next: { revalidate: 3600 }`.
4. **Dune polling can exceed Vercel function limits.** `lib/dune.ts:10-31` polls up to 60s inside the request. Cap at ~20s and return a `{ warming: true }` response the client can retry, or rely solely on Dune's cached results endpoint.

## P1 - Cleanup

5. Remove unused deps: `axios`, `@tanstack/react-query`, `date-fns`. Remove unused `components/ui/{tabs,table,button,select}.tsx` (or adopt `ui/table` for the hand-rolled tables in flows/market).
6. `components/metric-card.tsx`: `icon` and `accent` are in the interface and passed by every caller but never destructured. Wire them up (preferred - callers already pass meaningful values) or delete them.
7. Market share consistency: `lib/defillama.ts:62-70` computes total across all coins but returns top 8; the stacked area chart total won't match the "Total Stablecoin Supply" metric. Add an "Other" series or a footnote.
8. Soften/fix the static "Live Data" and "Mainnet · Live" badges (`app/page.tsx:37`, `components/nav.tsx:39-40`) - the ecosystem tab is fully static.
9. Replace the boilerplate README with a real one: what it is, data sources, env setup, the interview-research disclaimer.
10. Manual step for the operator (not Opus): rotate the `DUNE_API_KEY` currently sitting in `.env.local`; keep the live key only in Vercel env vars.

## P2 - Features (pick by impact)

1. **CCTP corridor Sankey/chord diagram** on /flows - corridor data already has source/dest/volume.
2. **Depeg monitor** - DefiLlama already returns `price` per coin; add a peg-deviation panel with thresholds.
3. **USDC vs USDT dominance tracker** - dedicated trend view from the 90-day history already fetched.
4. **Chain deep-dive pages** - click a chain to see inbound/outbound CCTP flows, USDC supply, top corridors.
5. **Overview KPI panel** on the homepage: total CCTP volume, USDC share, partner count, with sparklines.
6. **Partner search/filter** by chain and category on /ecosystem; category x chain matrix.
7. **CSV/PNG export** of charts (fits the research use case).

## Definition of done
- `npm run build` passes; every page renders an error card (not skeletons) when APIs are down (test by unsetting DUNE_API_KEY).
- No unused deps in package.json.
- Zero test infra exists today; add at least smoke tests for the two lib modules (`lib/dune.ts` shaping, `lib/defillama.ts` share math) if adding a test runner is cheap.

## Portfolio presentation (added 2026-07-07)

This app doubles as a public portfolio artifact for on-chain data work, so presentation quality matters as much as features. When implementing P2 items, prioritize in this order and style:

1. **Depeg monitor first** - it is the strongest demonstration of risk-signal thinking (threshold design, deviation windows, alert semantics), and the data is already fetched.
2. **Corridor Sankey second** - visually distinctive, shows flow-analysis ability.
3. **Add a methodology note to each view**: three short lines rendered under the page title - what it measures, why it matters, one known limitation (e.g. "corridor data covers CCTP transfers only, not bridged USDC"). This turns each page from a chart demo into analyst work.
4. **Footer**: alongside the existing disclaimer, add a configurable author-links slot (Dune profile, GitHub) via env vars so it stays empty until set.
5. **Query provenance**: on /flows, link the two public Dune queries (7345981, 7345982) so a reviewer can inspect the SQL behind the charts.
