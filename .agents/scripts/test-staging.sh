#!/usr/bin/env bash
set -euo pipefail

SKILL_DIR="$HOME/.claude/plugins/cache/playwright-skill/playwright-skill/4.1.0/skills/playwright-skill"

# Resolve corp site URL
if [ -n "${1:-}" ]; then
  BASE_URL="$1"
else
  echo "Auto-detecting latest CF Pages preview..."
  BASE_URL=$(wrangler pages deployment list --project-name relayhawk-site 2>/dev/null \
    | grep -oE 'https://[a-f0-9]+\.relayhawk-site\.pages\.dev' \
    | head -1)
  if [ -z "$BASE_URL" ]; then
    echo "Error: could not detect a deployment URL. Pass one explicitly: just test-staging <url>"
    exit 1
  fi
fi

# Resolve docs URL (latest preview hash deployment)
DOCS_URL=$(wrangler pages deployment list --project-name relayhawk-docs 2>/dev/null \
  | grep -oE 'https://[a-f0-9]+\.relayhawk-docs\.pages\.dev' \
  | head -1 || echo "")

echo "Corp site: $BASE_URL"
echo "Docs site: ${DOCS_URL:-not detected}"
echo ""

SCRIPT=$(mktemp /tmp/staging-test-XXXXXX.js)
trap "rm -f $SCRIPT" EXIT

cat > "$SCRIPT" <<PLAYWRIGHT
const { chromium } = require('playwright');
const BASE = '${BASE_URL}';
const DOCS = '${DOCS_URL}';
const results = [];

function pass(label) { console.log('  PASS ' + label); results.push({ label, ok: true }); }
function fail(label, detail) { console.log('  FAIL ' + label + (detail ? ' (' + detail + ')' : '')); results.push({ label, ok: false }); }

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  // --- Homepage light mode ---
  console.log('Homepage - light');
  await page.goto(BASE, { waitUntil: 'networkidle', timeout: 30000 });
  await page.evaluate(() => localStorage.setItem('theme', 'light'));
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const docsHrefLight = await page.locator('a', { hasText: 'Docs' }).first().getAttribute('href').catch(() => '');
  docsHrefLight?.includes('theme=light')
    ? pass('Docs link has ?theme=light')
    : fail('Docs link has ?theme=light', docsHrefLight);

  const logoLight = await page.locator('a[href="/"] svg').count();
  logoLight > 0 ? pass('Logo SVG visible') : fail('Logo SVG visible');

  // --- Homepage dark mode ---
  console.log('Homepage - dark');
  await page.evaluate(() => localStorage.setItem('theme', 'dark'));
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const homeDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
  homeDark ? pass('Homepage dark class applied') : fail('Homepage dark class applied');

  const docsHrefDark = await page.locator('a', { hasText: 'Docs' }).first().getAttribute('href').catch(() => '');
  docsHrefDark?.includes('theme=dark')
    ? pass('Docs link has ?theme=dark')
    : fail('Docs link has ?theme=dark', docsHrefDark);

  const navBg = await page.evaluate(() => getComputedStyle(document.querySelector('nav, header, [class*="navbar"], [class*="NavBar"]') || document.body).backgroundColor);
  !navBg.includes('255, 255, 255')
    ? pass('Navbar not white in dark mode')
    : fail('Navbar not white in dark mode', navBg);

  // --- Blog dark mode ---
  console.log('Blog - dark');
  await page.goto(BASE + '/blog', { waitUntil: 'networkidle', timeout: 30000 });
  await page.evaluate(() => localStorage.setItem('theme', 'dark'));
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const blogDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
  blogDark ? pass('Blog dark class applied') : fail('Blog dark class applied');

  const blogBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  !blogBg.includes('255, 255, 255')
    ? pass('Blog body not white in dark mode (' + blogBg + ')')
    : fail('Blog body is white in dark mode', blogBg);

  // --- Docs search endpoint ---
  if (DOCS) {
    console.log('Docs');
    const resp = await page.request.get(DOCS + '/orama-static-search.json').catch(() => null);
    resp?.ok()
      ? pass('Docs search endpoint 200')
      : fail('Docs search endpoint', resp?.status()?.toString() ?? 'no response');
  }

  await browser.close();

  const passed = results.filter(r => r.ok).length;
  const total = results.length;
  console.log('');
  console.log(passed + '/' + total + ' passed');
  if (passed < total) process.exit(1);
})();
PLAYWRIGHT

node "$SKILL_DIR/run.js" "$SCRIPT"
