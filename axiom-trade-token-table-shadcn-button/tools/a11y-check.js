/**
 * Simple accessibility checker using puppeteer + axe-core.
 * Usage: npm run accessibility:check
 *
 * Note: This script launches a headless browser and scans http://localhost:3000.
 * Start your dev server (npm run dev) before running it.
 */
const puppeteer = require('puppeteer');
const axeSource = require('axe-core').source;

async function run() {
  const url = process.env.A11Y_URL || 'http://localhost:3000';
  const browser = await puppeteer.launch({ args: ['--no-sandbox','--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: 'networkidle0' });
  // inject axe
  await page.evaluate(axeSource);
  const results = await page.evaluate(async () => {
    return await axe.run();
  });
  console.log('Axe results:', JSON.stringify(results, null, 2));
  if (results.violations && results.violations.length > 0) {
    console.error('Accessibility violations found:', results.violations.length);
    process.exit(2);
  } else {
    console.log('No accessibility violations found (based on axe-core).');
  }
  await browser.close();
}

run().catch(err => { console.error(err); process.exit(1); });
