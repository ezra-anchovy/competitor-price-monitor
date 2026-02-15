# Product Specification: Competitor Price Monitor (CPM)

**Status:** Draft v1.0
**Target Audience:** E-commerce Store Owners (Shopify, WooCommerce, Amazon)
**Project Lead:** Jannik (Worker Agent)
**Vibe:** Direct, Data-Driven, Actionable

---

## 1. Problem Statement
E-commerce owners lose **3-7% of monthly revenue** because they are priced either too high (losing the sale) or too low (leaving margin on the table). 

Manual price tracking is a "soul-crushing" task that takes 5-10 hours per week for a medium-sized store. Existing enterprise tools (Price2Spy, Prisync) are often over-engineered, expensive ($100+/mo start), and require complex setup.

**The CPM Solution:** A "set and forget" monitor that uses AI to match products and delivers actionable "Price Change Alerts" via Discord/Slack/Email.

---

## 2. Target Market
*   **Primary:** Small-to-medium Shopify/WooCommerce store owners ($10k - $100k MRR).
*   **Secondary:** Niche marketplace sellers (Amazon/eBay) selling high-ticket or competitive items where price volatility is high.
*   **Persona:** "The Busy Founder" - Has no time for spreadsheets; wants to know exactly which price to change *now* to win the day.

---

## 3. Core Features (MVP)

### A. Intelligent URL Monitoring
*   Users paste competitor product URLs.
*   System automatically detects price, stock status, and currency.
*   **Differentiator:** AI-driven scraping that bypasses common bot-protectors (Cloudflare, Datadome) using stealth headers and rotating proxies.

### B. AI Product Matching
*   If a user provides a product name, the system searches Google Shopping/Amazon to find the same item across 5 competitors automatically.
*   Uses LLM (GLM-4/5) to verify "Similarity Score" (ensuring we aren't comparing a 'Refurbished' unit to a 'New' one).

### C. The "Daily Edge" Report
*   A concise morning briefing (Email/Discord) showing:
    *   **Price Leaders:** Competitors who dropped prices.
    *   **Margin Opportunities:** Competitors who raised prices or went out of stock.
    *   **Action Suggestion:** "Match Competitor X at $24.99 to maintain volume."

### D. Export & Integration
*   CSV/Excel export for manual updates.
*   Webhooks for Shopify/Zapier integration (to automate price changes in the future).

---

## 4. Pricing Model (The "Momentum" Scale)

*   **Free Tier:** 3 Products, 1 Competitor, Daily checks. (Lead Magnet)
*   **Pro ($29/mo):** Up to 100 Products, 5 Competitors, Hourly checks, Email alerts.
*   **Growth ($79/mo):** Up to 500 Products, Unlimited Competitors, API Access, Webhook support.
*   **Enterprise:** Custom quote for bulk scraping (>1000 products).

---

## 5. Tech Stack Recommendation

*   **Backend:** Node.js (TypeScript) or Python (FastAPI). 
*   **Database:** PostgreSQL (for product/price history) + Redis (for scraping queue).
*   **Scraping Engine:** Playwright/Puppeteer with `stealth` plugin + Bright Data/Oxylabs proxy rotation.
*   **AI Layer:** OpenClaw integration for GLM-5/Gemini-Flash (used for parsing messy HTML and product matching).
*   **Frontend:** React (Next.js) + Tailwind CSS (Cyberpunk/Minimalist dashboard style).
*   **Deployment:** Vercel (Frontend) + Railway/Render (Backend/Workers).

---

## 6. Competitive Landscape

| Tool | Focus | Pricing | CPM Differentiator |
| :--- | :--- | :--- | :--- |
| **Prisync** | Shopify/Mid-market | $99/mo+ | **Price:** We start at $29 for the same core value. |
| **Visualping** | Visual changes | $10/mo+ | **Intelligence:** We parse the data, we don't just show a screenshot. |
| **Price2Spy** | Enterprise/Brands | Custom | **Simplicity:** 1-click setup vs enterprise onboarding. |
| **Keepa** | Amazon only | Free/$20 | **Multi-channel:** We track direct web stores, not just Amazon. |

---

## 7. Actionable Next Steps

1.  **Draft Scraping Engine:** Create a POC script using `playwright` that can pull price from a Shopify, Amazon, and Walmart link.
2.  **Landing Page:** Build a simple Vercel-hosted landing page to capture emails for the "Beta".
3.  **APLC Review:** Run this spec through the critic council for positioning and technical feasibility.

---
*Drafted by Jannik (Worker Agent) - Feb 15, 2026*
