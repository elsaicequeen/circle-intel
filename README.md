# Circle Intel

A USDC and Circle ecosystem intelligence dashboard. Built as interview research; not affiliated with or endorsed by Circle.

Next.js 16 (App Router), React 19, Tailwind v4, Recharts. Deployed on Vercel.

## Views

- **/flows** - CCTP cross-chain flows: 30-day USDC transfer volume, daily trend, volume by source chain, and a corridor leaderboard (source chain to destination chain).
- **/market** - Stablecoin market share: USDC vs USDT, DAI, PYUSD and others. Supply, 90-day history, 30-day change, and USDC supply by chain.
- **/ecosystem** - A curated, hand-maintained list of 40+ Circle partners (exchanges, wallets, payments, DeFi, infrastructure, fintech, gaming) from `data/partners.ts`. This tab is static, not live data.

## Data sources

- **Dune Analytics** for CCTP data, via two saved queries:
  - [7345981](https://dune.com/queries/7345981): corridor volumes (source chain, destination chain, tx count, volume)
  - [7345982](https://dune.com/queries/7345982): daily volume and transaction counts

  The app reads Dune's cached results first and only triggers a fresh execution when none exist, with polling capped at 20 seconds.
- **DefiLlama** stablecoins API (`stablecoins.llama.fi`) for supply, prices, and per-coin 90-day history.

API responses are cached for an hour (`revalidate = 3600`).

## Setup

Requires a Dune API key (free tier works):

```bash
# .env.local
DUNE_API_KEY=your_key_here
```

Then:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

Deploys as a standard Next.js app on Vercel. Set `DUNE_API_KEY` in the Vercel project's environment variables; do not commit it.
