// Resetarea statisticilor locale (Scopone). Rulare: node tests/stats-reset.test.mjs
import {createRequire} from 'module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
let pass = 0, fail = 0;
const ok = (c, n, i) => { if (c) { pass++; console.log('  ok   ' + n); } else { fail++; console.log('  FAIL ' + n + (i === undefined ? '' : ' ' + JSON.stringify(i).slice(0, 300))); } };
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const errs = [], net = [];
for (const L of ['ro', 'en', 'hu']) {
  const ctx = await browser.newContext({viewport: {width: 1100, height: 800}, locale: L});
  await ctx.route(/^https?:/, r => r.abort());
  await ctx.addInitScript(() => { try { localStorage.setItem('scopone.stats.v1', JSON.stringify({scopone: {w: 3, l: 1}})); } catch (e) {} });
  const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message)); p.on('request', r => { if (/^https?:/.test(r.url())) net.push(r.url()); });
  await p.goto('file://' + path.join(HERE, '..', 'index.html')); await p.waitForTimeout(1000);
  await p.locator('[role=tab]').nth(3).click(); await p.waitForTimeout(300);
  const lab = await p.textContent('#stats-reset');
  ok(lab && lab.length > 5, L + ': buton cu text', lab);
  await p.evaluate(() => document.getElementById('stats-reset').click());
  await p.waitForSelector('dialog.fff-dlg[open]', {timeout: 4000});
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('scopone.stats.v1') || '{}')).length === 1), L + ': Anulare păstrează statisticile');
  await p.evaluate(() => document.getElementById('stats-reset').click());
  await p.waitForSelector('dialog.fff-dlg[open]');
  const bs = await p.$$('dialog.fff-dlg[open] button'); await bs[bs.length - 1].click(); await p.waitForTimeout(500);
  ok(await p.evaluate(() => localStorage.getItem('scopone.stats.v1') === '{}'), L + ': după confirmare: statistici goale');
  ok(await p.evaluate(() => !document.getElementById('stats-reset')), L + ': butonul dispare când nu mai sunt date');
  await ctx.close();
}
ok(errs.length === 0 && net.length === 0, '0 erori/rețea', [errs, net]);
await browser.close(); console.log(`\n${pass} reușite, ${fail} eșuate`); process.exit(fail ? 1 : 0);
