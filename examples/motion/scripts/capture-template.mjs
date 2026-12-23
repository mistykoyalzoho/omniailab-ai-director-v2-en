// ---
// name: omniailab-motion-script-capture-template
// description: capture-template.mjs — A three-piece asset capture script template for turning real product pages into promotional film materials
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
// Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

// capture-template.mjs — A three-piece asset capture script template for turning real product pages into promotional film materials
// Generic page screenshot pipeline template: BASE/output directory/routes/selectors are all hoisted to CONFIG
//
// Produces the three-piece suite (all asset sources for the promotional film's 3D page planes):
//   1. Full-page 2x screenshots for each route (deviceScaleFactor: 2, ensuring 3D scene textures remain crisp)
//   2. per-element cutout (Element-level PNGs with transparent background via omitBackground, for "floating UI chips")
//   3. layout.json (Bounding boxes of each element in the full-page coordinate system, for layout-accurate animations)
//
// Usage:
//   node capture-template.mjs
//
// Prerequisites (all three are hard requirements):
//   1. The target product must be running locally (CONFIG.BASE must be accessible);
//   2. npm i puppeteer (the only dependency of this script);
//   3. [Red Line] Mock data injection first — the page must be populated with "fictional yet realistic" demo data before capturing.
//      Screenshots taken from an empty database or lorem ipsum will be unusable; real customer data cannot be exposed either.
//      Perform data injection first (seed script / fixture environment), verify the page looks visually correct, and then run this script.
//
// Refactoring Guide: Only modify the CONFIG below. Each page entry = one route;
// boxes record coordinates only (goes to layout.json), cutouts record coordinates + save element PNGs.

import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// ======================================================================
// CONFIG — Modify according to the target product (values below are an imaginary "acme-crm" product example)
// ======================================================================
const CONFIG = {
  // Local address of the target product (start the product first)
  BASE: 'http://localhost:3000',

  // Output directory for screenshots and layout.json (relative to this script's directory; typically points
  // to the Remotion project's public/textures/live for staticFile() referencing)
  OUT_DIR: '../../public/textures/live',
  LAYOUT_JSON: '../../src/live-layout.json',

  // Viewport: 1920x1080 @2x is the empirical value for 3D page plane textures
  VIEWPORT: { width: 1920, height: 1080, deviceScaleFactor: 2 },

  // Additional settlement milliseconds after navigation completes per page (waiting for fonts/async data; see settle())
  SETTLE_MS: 600,

  // Route manifest: each entry = a page to be captured
  PAGES: [
    {
      name: 'home',                 // Key in layout.json and filename prefix for full-page screenshots
      path: '/',                    // Route relative to BASE
      // waitMs: 1500,              // Optional: extra wait time for this page (e.g., real-time collaboration data sync)
      // Elements to record coordinates for without outputting images (goes into layout.<name>.boxes.<key>)
      boxes: [
        // all: true -> record an array of bounding boxes for all matching elements; otherwise record only the first one
        { key: 'sections', selector: 'main h2', all: true },
      ],
      // Element-level screenshots (cutout PNG + bounding box). omitBackground: true produces a transparent background,
      // used for UI chips that need to "float" above the page plane with custom material composition
      cutouts: [
        { name: 'nav', selector: 'header, [role="banner"]' },
        { name: 'card', selector: 'article', all: true, max: 12 },       // card1.png, card2.png...
        { name: 'float-search', selector: 'input', parent: true, omitBackground: true },
        { name: 'float-filter', selector: 'main button', omitBackground: true },
      ],
      // Optional: Set certain elements to visibility:hidden before taking another full-page screenshot,
      // serving as a clean background plate for "element flying in" shots (<name>-empty.png)
      hideForEmptyPlate: 'article',
    },
    {
      name: 'detail',
      // Detail page route hardcoded with a demo data ID (imaginary example; replace with a mock data entity ID
      // injected into your product)
      path: '/customers/demo-0001',
      boxes: [
        { key: 'rows', selector: 'table tbody tr, [role="row"]', all: true, max: 8 },
      ],
      cutouts: [],
      // Optional: Interactions to execute on the page before capturing (e.g., clicking a specific tab),
      // waiting an additional interactWaitMs upon return before taking an extra <name>-after.png full-page screenshot
      interact: () => {
        const tab = [...document.querySelectorAll('button, [role="tab"], a')]
          .find((e) => /order|orders/.test(e.textContent ?? ''));
        if (tab) { tab.click(); return true; }
        return false;
      },
      interactWaitMs: 800,
    },
    {
      name: 'reports',
      path: '/reports/weekly',
      waitMs: 1500, // Example: wait for editor/collaborative document content to sync in
      boxes: [
        { key: 'paras', selector: '.ProseMirror > p', all: true },
      ],
      cutouts: [],
    },
  ],
};
// ======================================================================
// The following is generic capture logic and generally requires no modification
// ======================================================================

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(here, CONFIG.OUT_DIR);
const layoutPath = path.resolve(here, CONFIG.LAYOUT_JSON);
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(path.dirname(layoutPath), { recursive: true });

const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.setViewport(CONFIG.VIEWPORT);

// Wait for fonts to load before settling briefly — avoids capturing FOUT/skeleton screens
const settle = async () => {
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, CONFIG.SETTLE_MS));
};

// Convert element bounding box to the full-page coordinate system (coordinate system of fullPage screenshots)
const pageBox = (el) =>
  el.evaluate((e) => {
    const r = e.getBoundingClientRect();
    return { x: r.x + window.scrollX, y: r.y + window.scrollY, w: r.width, h: r.height };
  });

const layout = { pageW: CONFIG.VIEWPORT.width };

for (const pg of CONFIG.PAGES) {
  await page.goto(`${CONFIG.BASE}${pg.path}`, { waitUntil: 'networkidle0' });
  await settle();
  if (pg.waitMs) await new Promise((r) => setTimeout(r, pg.waitMs));

  const entry = { pageH: await page.evaluate(() => document.documentElement.scrollHeight) };
  layout[pg.name] = entry;

  // ---- 1. Full-page 2x screenshot ----
  await page.screenshot({ path: `${outDir}/${pg.name}-full.png`, fullPage: true });
  console.log(`captured ${pg.name}-full`, entry.pageH);

  // ---- 2. boxes: Record coordinates only ----
  entry.boxes = {};
  for (const b of pg.boxes ?? []) {
    const els = await page.$$(b.selector);
    const picked = b.all ? els.slice(0, b.max ?? els.length) : els.slice(0, 1);
    const boxes = [];
    for (const el of picked) boxes.push(await pageBox(el));
    entry.boxes[b.key] = b.all ? boxes : boxes[0] ?? null;
    console.log(`  boxes.${b.key}:`, boxes.length);
  }

  // ---- 3. cutouts: Element PNG + bounding box ----
  entry.cutouts = [];
  for (const c of pg.cutouts ?? []) {
    let els = await page.$$(c.selector);
    if (c.parent) {
      // Get the parent container of the matching element (e.g., the rounded shell of an input)
      const parents = [];
      for (const el of els) {
        const h = await el.evaluateHandle((e) => e.parentElement);
        const p = h.asElement();
        if (p) parents.push(p);
      }
      els = parents;
    }
    const picked = c.all ? els.slice(0, c.max ?? els.length) : els.slice(0, 1);
    for (let i = 0; i < picked.length; i++) {
      const file = c.all ? `${c.name}${i + 1}.png` : `${c.name}.png`;
      const bb = await pageBox(picked[i]);
      try {
        await picked[i].screenshot({
          path: `${outDir}/${file}`,
          omitBackground: !!c.omitBackground,
        });
      } catch (e) {
        console.log(`  cutout miss ${file}:`, e.message);
        continue;
      }
      entry.cutouts.push({ file, ...bb });
      console.log(`  captured ${file}`, bb);
    }
    if (picked.length === 0) console.log(`  cutout miss ${c.name} (no match: ${c.selector})`);
  }

  // ---- 4. Supplementary full-page image after in-page interaction (optional) ----
  if (pg.interact) {
    const did = await page.evaluate(pg.interact);
    if (did) {
      await new Promise((r) => setTimeout(r, pg.interactWaitMs ?? 800));
      await page.screenshot({ path: `${outDir}/${pg.name}-after.png`, fullPage: true });
      entry.afterPageH = await page.evaluate(() => document.documentElement.scrollHeight);
      console.log(`captured ${pg.name}-after`);
    }
  }

  // ---- 5. Empty background plate (optional): Hide elements and capture again for flying-in shots ----
  if (pg.hideForEmptyPlate) {
    await page.evaluate((sel) => {
      document.querySelectorAll(sel).forEach((el) => { el.style.visibility = 'hidden'; });
    }, pg.hideForEmptyPlate);
    await page.screenshot({ path: `${outDir}/${pg.name}-empty.png`, fullPage: true });
    console.log(`captured ${pg.name}-empty`);
    // Restore to avoid affecting subsequent steps on the same page (in the current implementation, this step is already the last step for the page)
    await page.evaluate((sel) => {
      document.querySelectorAll(sel).forEach((el) => { el.style.visibility = ''; });
    }, pg.hideForEmptyPlate);
  }
}

fs.writeFileSync(layoutPath, JSON.stringify(layout, null, 1));
console.log('wrote', layoutPath);
await browser.close();
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, transmission, or secondary distribution is strictly prohibited.
