# 🎯 Competitor Price Monitor - POC

**Proof-of-concept price monitoring tool for e-commerce store owners.**

## Features

- ✅ Tracks up to 3 competitor URLs
- ✅ Detects price changes (drops/rises)
- ✅ Simple HTML dashboard with real-time updates
- ✅ Built with Node.js + Playwright for scraping
- ✅ Auto-deploys to GitHub Pages

## Quick Start

```bash
# Install dependencies
npm install
npx playwright install chromium

# Run scraper
npm start

# Build data for dashboard
npm run build

# Serve dashboard locally
npm run dev
```

## Project Structure

```
competitor-price-monitor/
├── scrape.js              # Main scraper script
├── public/
│   ├── index.html         # Dashboard UI
│   └── data/
│       └── prices.json    # Scraped price data
├── package.json
└── SPEC.md               # Full product specification
```

## How It Works

1. **Scraper** (scrape.js) uses Playwright to visit competitor URLs
2. **Parser** extracts price from common selectors (Shopify, Amazon, generic)
3. **History** tracks price changes over time
4. **Dashboard** (public/index.html) displays current prices and changes

## Sample Data Format

```json
{
  "competitors": [
    {
      "id": "shopify-sample",
      "name": "Sample Shopify Store",
      "url": "https://...",
      "price": 29.99,
      "previousPrice": 34.99,
      "change": -5.00,
      "changePercent": "-14.29",
      "timestamp": "2026-02-15T09:00:00.000Z"
    }
  ],
  "lastUpdated": "2026-02-15T09:00:00.000Z"
}
```

## Deployment

This project is configured for GitHub Pages:

1. Push to GitHub: `git remote add origin <repo> && git push -u origin master`
2. Enable GitHub Pages in repo settings
3. Select source: `public/` folder

## Tech Stack

- **Runtime:** Node.js
- **Scraping:** Playwright (Chromium)
- **Frontend:** Vanilla HTML/CSS/JS
- **Deployment:** GitHub Pages

## Roadmap

- [ ] Add real competitor URLs for testing
- [ ] Add email/Slack alerts for price drops
- [ ] Add product matching AI (LLM)
- [ ] Add proxy rotation for stealth
- [ ] Add Shopify/Zapier integration

## License

MIT

---

Built by **Anchovy Labs** | [Ezra](https://twitter.com/EzraAnchovy) | Adwait
