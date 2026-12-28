// Ouvrir le jeu sur un mauvais réseau : jamais de page blanche, et une copie dans le téléphone après la première visite.
import { chromium } from 'playwright-core'; import { spawn } from 'child_process';
const PORT = +(process.env.PORT || 9100), srv = spawn('node', ['tests/relay.mjs'], { env: { ...process.env, PORT }, stdio: 'ignore' }), dort = ms => new Promise(r => setTimeout(r, ms)); await dort(1000);
let rate = 0; const ok = (n, v, x = '') => { if (!v) rate++; console.log(v ? 'OK   ' : 'RATE ', n, x); }, b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), url = `http://localhost:${PORT}/`;
const page = async route => { const c = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await c.newPage(); if (route) await p.route(/game\.js/, route); await p.goto(url + (route ? '' : '?sw'), { waitUntil: 'commit' }); return p; }, texte = (p, re, ms) => p.waitForFunction(re => new RegExp(re).test(document.getElementById('charge')?.textContent || ''), re, { timeout: ms }).then(() => true, () => false), pret = (p, ms = 40000) => p.waitForSelector('#accueil:not([hidden])', { timeout: ms }).then(() => true, () => false);
await Promise.all([
  (async () => { let n = 0; const p = await page(r => n++ < 2 ? r.abort() : r.continue()); ok('deux échecs puis le jeu démarre', await pret(p), n + ' essais'); })(),
  (async () => { const p = await page(r => r.abort()); ok('réseau bloqué : message clair', await texte(p, 'Impossible de charger', 15000)); ok('bouton Réessayer visible', await p.isVisible('#charge button')); ok('fond violet, pas blanc', await p.evaluate(() => getComputedStyle(document.body).backgroundColor) !== 'rgba(0, 0, 0, 0)'); if (process.env.IMG) await p.screenshot({ path: process.env.IMG }); })(),
  (async () => { const p = await page(() => {}); ok('réseau très lent : message', await texte(p, 'Connexion lente', 9000)); })(),
]);
// À la fin, car le site est coupé pour de bon.
{ const p = await page(); ok('première visite', await pret(p)); await p.evaluate(() => navigator.serviceWorker.ready); await dort(1500); srv.kill(); await dort(300); await p.reload({ waitUntil: 'commit' }).catch(e => console.log(String(e).slice(0, 200))); ok('site injoignable : le jeu s\'ouvre quand même', await pret(p)); }
await b.close(); process.exit(rate ? 1 : 0);
