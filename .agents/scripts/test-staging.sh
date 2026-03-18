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

async function setTheme(page, theme) {
  await page.evaluate((t) => localStorage.setItem('theme', t), theme);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
}

async function checkDarkClass(page, label) {
  const dark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
  dark ? pass(label + ' dark class applied') : fail(label + ' dark class applied');
  return dark;
}

async function checkBodyNotWhite(page, label) {
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  !bg.includes('255, 255, 255')
    ? pass(label + ' body not white (' + bg + ')')
    : fail(label + ' body is white', bg);
}

async function checkTextNotDark(page, selector, label) {
  const color = await page.evaluate((sel) => {
    const el = document.querySelector(sel);
    return el ? getComputedStyle(el).color : null;
  }, selector);
  if (!color) { fail(label + ' element not found', selector); return; }
  // In dark mode text should NOT be near-black rgb(22,26,29) or similar
  const isDarkText = color.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/) && (() => {
    const [,r,g,b] = color.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
    return parseInt(r) < 80 && parseInt(g) < 80 && parseInt(b) < 80;
  })();
  !isDarkText
    ? pass(label + ' text readable in dark mode (' + color + ')')
    : fail(label + ' text too dark in dark mode', color);
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  // ── Homepage light ──────────────────────────────────────────────
  console.log('Homepage - light');
  await page.goto(BASE, { waitUntil: 'networkidle', timeout: 30000 });
  await setTheme(page, 'light');

  const docsHrefLight = await page.locator('a', { hasText: 'Docs' }).first().getAttribute('href').catch(() => '');
  docsHrefLight?.includes('theme=light')
    ? pass('Docs link has ?theme=light')
    : fail('Docs link has ?theme=light', docsHrefLight);

  const logoLight = await page.locator('a[href="/"] svg').count();
  logoLight > 0 ? pass('Logo SVG visible') : fail('Logo SVG visible');

  // ── Homepage dark ───────────────────────────────────────────────
  console.log('Homepage - dark');
  await setTheme(page, 'dark');

  await checkDarkClass(page, 'Homepage');

  const docsHrefDark = await page.locator('a', { hasText: 'Docs' }).first().getAttribute('href').catch(() => '');
  docsHrefDark?.includes('theme=dark')
    ? pass('Docs link has ?theme=dark')
    : fail('Docs link has ?theme=dark', docsHrefDark);

  const navBg = await page.evaluate(() => getComputedStyle(document.querySelector('nav, header, [class*="navbar"], [class*="NavBar"]') || document.body).backgroundColor);
  !navBg.includes('255, 255, 255')
    ? pass('Navbar not white in dark mode')
    : fail('Navbar not white in dark mode', navBg);

  // ── Blog index dark ─────────────────────────────────────────────
  console.log('Blog index - dark');
  await page.goto(BASE + '/blog', { waitUntil: 'networkidle', timeout: 30000 });
  await setTheme(page, 'dark');

  await checkDarkClass(page, 'Blog index');
  await checkBodyNotWhite(page, 'Blog index');
  await checkTextNotDark(page, 'article h3', 'Blog card title');
  await checkTextNotDark(page, 'article p', 'Blog card description');

  // ── Blog index light ────────────────────────────────────────────
  console.log('Blog index - light');
  await setTheme(page, 'light');
  const blogLightBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const blogLightMatch = blogLightBg.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
  const blogLightBright = blogLightMatch && parseInt(blogLightMatch[1]) > 200;
  blogLightBright
    ? pass('Blog index body light in light mode (' + blogLightBg + ')')
    : fail('Blog index body not light in light mode', blogLightBg);

  // ── Blog posts dark ─────────────────────────────────────────────
  const blogPosts = [
    'tiny-seed-fall-2023-accelerator-program',
    'twilio-security',
    'a-guide-to-creating-and-managing-passwords',
  ];

  for (const slug of blogPosts) {
    const shortName = slug.split('-').slice(0, 3).join('-');
    console.log('Blog post - dark: ' + shortName);
    await page.goto(BASE + '/blog/' + slug, { waitUntil: 'networkidle', timeout: 30000 });
    await setTheme(page, 'dark');

    await checkDarkClass(page, shortName);
    await checkBodyNotWhite(page, shortName);

    // Article body text should be readable (not near-black on dark bg)
    const bodyText = await page.evaluate(() => {
      const el = document.querySelector('.render-markdown-div p, .post p');
      return el ? getComputedStyle(el).color : null;
    });
    if (bodyText) {
      const match = bodyText.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
      const isDarkText = match && parseInt(match[1]) < 80 && parseInt(match[2]) < 80 && parseInt(match[3]) < 80;
      !isDarkText
        ? pass(shortName + ' article body readable (' + bodyText + ')')
        : fail(shortName + ' article body too dark', bodyText);
    }

    // TOC links should be readable
    await checkTextNotDark(page, '.toc a, [class*="toc"] a', shortName + ' TOC link');
  }

  // ── API endpoints ────────────────────────────────────────────────
  console.log('API endpoints');

  const attio = await page.request.get(BASE + '/api/attio-health').catch(() => null);
  attio?.ok()
    ? pass('Attio health 200')
    : fail('Attio health', attio?.status()?.toString() ?? 'no response');

  // ── Search endpoints ─────────────────────────────────────────────
  console.log('Search endpoints');

  // Corp site pagefind
  const corpSearch = await page.request.get(BASE + '/pagefind/pagefind.js').catch(() => null);
  corpSearch?.ok()
    ? pass('Corp site pagefind index 200')
    : fail('Corp site pagefind index', corpSearch?.status()?.toString() ?? 'no response');

  // Docs orama
  if (DOCS) {
    const docsSearch = await page.request.get(DOCS + '/orama-static-search.json').catch(() => null);
    docsSearch?.ok()
      ? pass('Docs search endpoint 200')
      : fail('Docs search endpoint', docsSearch?.status()?.toString() ?? 'no response');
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
