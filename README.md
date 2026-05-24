# מעקב מדדים — Fund Tracker

A professional Hebrew RTL fund/index tracker for Israeli TASE securities and US markets.

## Features

- 📊 Compare multiple funds/indices on a single chart
- 🔄 Real-time prices + historical data (1m / 6m / 1y / 2y / 5y)
- 🇮🇱 Israeli TASE securities by ני"ע number or symbol (`.TA` suffix)
- 🇺🇸 US ETFs, indices, and stocks (SPY, QQQ, etc.)
- 📈 Normalized (base-100) and absolute price chart modes
- 🏆 Best/worst performer stats + spread
- 🔍 Searchable catalog of 50+ securities

## Tech Stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** for styling
- **Recharts** for interactive charts
- **yahoo-finance2** for free market data (no API key needed)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API Routes

- `GET /api/quote?symbol=LUMI.TA` — current price + metadata
- `GET /api/history?symbol=^TA35&period=1y` — historical OHLC data

Supported periods: `1mo`, `6mo`, `1y`, `2y`, `5y`

## Israeli Securities

Search by ני"ע number (e.g. `604611` for Leumi) or by symbol (e.g. `LUMI.TA`).

Includes ת"א 35/90/125 indices, major TASE banks, real estate, tech, energy, telecom, insurance, and ETFs from קסם / מיטב / הראל.

## Deploy

```bash
vercel --prod
```

Data is cached for 5 minutes. No environment variables needed.
