// Protecție la închidere: o partidă în curs cere confirmare (beforeunload); în meniu nu.
// Rulare: PW_ROOT=/opt/npm-tools/package.json node tests/unload-guard.test.mjs
import {createRequire} from 'module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const URL_APP = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
const b = await chromium.launch({args: ['--no-sandbox']}); const page = await b.newPage(); let fail = 0;
const chk = (n, c) => { console.log((c ? 'ok  ' : 'FAIL ') + n); if (!c) fail = 1; };
await page.goto(URL_APP);
const fire = () => page.evaluate(() => { const e = new Event('beforeunload', {cancelable: true}); window.dispatchEvent(e); return e.defaultPrevented; });
chk('în meniu: fără avertisment', (await fire()) === false);
await page.evaluate(() => window.__sff.startGame({variant: 'scopone', opts: {}, level: 'h', seed: 'g1', showHands: false, showMem: false, coach: false}));
chk('în partidă: avertisment', (await fire()) === true);
await b.close(); process.exit(fail);
