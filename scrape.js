#!/usr/bin/env node

/**
 * Competitor Price Monitor - POC Scraper
 * Monitors 3 sample competitor URLs and detects price changes
 */

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

// Sample competitor URLs for POC
const COMPETITORS = [
  {
    id: 'shopify-sample',
    name: 'Sample Shopify Store',
    url: 'https://shop.example.com/product', // Replace with real URL for testing
    type: 'shopify'
  },
  {
    id: 'amazon-sample',
    name: 'Sample Amazon Product',
    url: 'https://www.amazon.com/dp/B000000000', // Replace with real URL
    type: 'amazon'
  },
  {
    id: 'generic-sample',
    name: 'Sample E-commerce Site',
    url: 'https://example-store.com/product', // Replace with real URL
    type: 'generic'
  }
];

// Data storage
const DATA_DIR = path.join(__dirname, 'public', 'data');
const HISTORY_FILE = path.join(DATA_DIR, 'history.json');
const CURRENT_FILE = path.join(DATA_DIR, 'prices.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

/**
 * Scrape price from a Shopify store
 */
async function scrapeShopify(page) {
  try {
    // Look for common Shopify price selectors
    const price = await page.locator('[data-price], .price, .product-price, .money, [class*="price"]').first().textContent();
    return parsePrice(price);
  } catch (error) {
    console.error(`Shopify scrape error: ${error.message}`);
    return null;
  }
}

/**
 * Scrape price from Amazon
 */
async function scrapeAmazon(page) {
  try {
    const price = await page.locator('.a-price .a-offscreen, #priceblock_ourprice_row .a-offscreen').first().textContent();
    return parsePrice(price);
  } catch (error) {
    console.error(`Amazon scrape error: ${error.message}`);
    return null;
  }
}

/**
 * Scrape price from generic e-commerce site
 */
async function scrapeGeneric(page) {
  try {
    // Try multiple common price selectors
    const selectors = [
      '.product-price',
      '[itemprop="price"]',
      '.price',
      '.current-price',
      '[class*="Price"]'
    ];

    for (const selector of selectors) {
      const price = await page.locator(selector).first().textContent();
      if (price) {
        return parsePrice(price);
      }
    }
    return null;
  } catch (error) {
    console.error(`Generic scrape error: ${error.message}`);
    return null;
  }
}

/**
 * Parse price string to number
 */
function parsePrice(priceText) {
  if (!priceText) return null;
  const match = priceText.match(/[\$£€]?\s*(\d+[\.,]?\d*)/);
  if (!match) return null;
  return parseFloat(match[1].replace(',', '.'));
}

/**
 * Load previous prices from history
 */
function loadHistory() {
  try {
    if (fs.existsSync(HISTORY_FILE)) {
      return JSON.parse(fs.readFileSync(HISTORY_FILE, 'utf8'));
    }
  } catch (error) {
    console.error('Error loading history:', error.message);
  }
  return {};
}

/**
 * Save prices to history
 */
function saveHistory(history) {
  try {
    fs.writeFileSync(HISTORY_FILE, JSON.stringify(history, null, 2));
  } catch (error) {
    console.error('Error saving history:', error.message);
  }
}

/**
 * Save current prices
 */
function saveCurrent(prices) {
  try {
    fs.writeFileSync(CURRENT_FILE, JSON.stringify(prices, null, 2));
    console.log('✅ Saved current prices to prices.json');
  } catch (error) {
    console.error('Error saving current prices:', error.message);
  }
}

/**
 * Main scrape function
 */
async function main() {
  console.log('🔍 Starting Competitor Price Monitor POC...\n');

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    viewport: { width: 1920, height: 1080 }
  });
  const page = await context.newPage();

  const history = loadHistory();
  const results = [];

  for (const competitor of COMPETITORS) {
    console.log(`📊 Scraping: ${competitor.name}`);
    console.log(`   URL: ${competitor.url}`);

    let price = null;
    const timestamp = new Date().toISOString();

    try {
      await page.goto(competitor.url, { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForTimeout(2000); // Wait for dynamic content

      // Route to appropriate scraper based on type
      switch (competitor.type) {
        case 'shopify':
          price = await scrapeShopify(page);
          break;
        case 'amazon':
          price = await scrapeAmazon(page);
          break;
        default:
          price = await scrapeGeneric(page);
      }

      if (price) {
        console.log(`   ✅ Price: $${price.toFixed(2)}`);

        // Check for price change
        const prevPrice = history[competitor.id]?.price;
        const change = prevPrice ? price - prevPrice : null;

        const result = {
          id: competitor.id,
          name: competitor.name,
          url: competitor.url,
          price: price,
          currency: 'USD',
          timestamp: timestamp,
          previousPrice: prevPrice,
          change: change,
          changePercent: prevPrice ? ((price - prevPrice) / prevPrice * 100).toFixed(2) : null
        };

        // Update history
        history[competitor.id] = {
          price: price,
          timestamp: timestamp,
          history: history[competitor.id]?.history || []
        };
        history[competitor.id].history.push({ price, timestamp });
        history[competitor.id].history = history[competitor.id].history.slice(-50); // Keep last 50

        results.push(result);

        if (change !== null) {
          if (change < 0) {
            console.log(`   ⚠️  PRICE DROP: $${change.toFixed(2)} (${result.changePercent}%)`);
          } else if (change > 0) {
            console.log(`   📈 PRICE RISE: +$${change.toFixed(2)} (${result.changePercent}%)`);
          } else {
            console.log(`   ➡️  No change`);
          }
        }
      } else {
        console.log(`   ❌ Could not extract price`);
      }
    } catch (error) {
      console.error(`   ❌ Error: ${error.message}`);
    }

    console.log('');
  }

  await browser.close();

  // Save data
  saveHistory(history);
  saveCurrent({ competitors: results, lastUpdated: new Date().toISOString() });

  console.log(`\n📊 Scan complete. Tracked ${results.length} competitors.`);
  console.log(`   Prices lower than before: ${results.filter(r => r.change < 0).length}`);
  console.log(`   Prices higher than before: ${results.filter(r => r.change > 0).length}`);
}

// Run the scraper
main().catch(error => {
  console.error('❌ Fatal error:', error);
  process.exit(1);
});
