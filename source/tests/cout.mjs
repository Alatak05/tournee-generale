// Coût de chaque écran pour le téléphone : images par seconde, dessins et points calculés. HZ=120 simule un écran à 120 Hz.
import { chromium } from 'playwright-core'; import { spawn } from 'child_process'; 
const PORT = process.env.PORT || 8400, srv = spawn('node', ['tests/relay.mjs'], { env: { ...process.env, PORT }, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 1000));
const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium', args: ['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true })).newPage(); p.on('pageerror', e => console.log('ERR', e.stack.slice(0,300)));
await p.addInitScript(() => { const r = requestAnimationFrame.bind(window); window.__raf = r; window.__stop = 0; let q = []; window.requestAnimationFrame = f => window.__stop ? q.push(f) : r(t => window.__stop ? q.push(f) : f(t)); window.__b = t => { const l = q; q = []; for (const f of l) f(t); }; });
await p.goto(`http://localhost:${PORT}/`); await p.waitForSelector('#charge', { state: 'detached', timeout: 60000 }); await p.click('#seul'); await p.waitForTimeout(800);
const res = await p.evaluate(async HZ => {
  window.__stop = 1; await new Promise(r => setTimeout(r, 200)); const gl = __g.R.r.getContext(); let verts = 0, prim = 0, calls = 0;
  for (const k of ['drawArrays','drawElements','drawArraysInstanced','drawElementsInstanced']) { gl[k] = (...a) => { const el = k.includes('Elements'), n = el ? a[1] : a[2], i = k.endsWith('Instanced') ? a[a.length-1] : 1; calls++; prim += n*i/3; }; }
  const R = __g.R, J = __g.G.jeu, out = {}; const pj = Object.keys({tartes:1,coffre:1,aveugle:1,videur:1,soleil:1,degaine:1,pinte:1,coupe:1,chrono:1,differences:1,babyfoot:1,bouchons:1,vote:1,pistolets:1,sumo:1,corde:1,telepathie:1});
  const mode = { tartes:'s',coffre:'s',aveugle:'s',videur:'s',soleil:'s',corde:'d',telepathie:'d',babyfoot:'d',bouchons:'d' };
  const vs = () => { let n = 0; R.scene.traverseVisible(o => { if (o.isMesh && (o.count ?? 1)) n += o.geometry.attributes.position.count * (o.isInstancedMesh ? o.count : 1); }); return n; };
  const DT = 1000/HZ, dbt = performance.now.bind(performance); let vt = dbt(); performance.now = () => vt; const mesure = n => { let t = 0; const N = HZ*4; const now0 = dbt; for (let i=0;i<HZ*2.5;i++){ vt += DT; window.__b(vt); J.S.left = Math.max(J.S.left, 20);} calls=prim=0; const a = now0(), images = R.r.info.render.frame; for (let i=0;i<N;i++){ vt += DT; window.__b(vt); J.S.left = Math.max(J.S.left, 20); } const z = now0(); const im = R.r.info.render.frame - images; out[n] = { ms: +((z-a)/N).toFixed(3), calls: Math.round(calls/Math.max(1,im)), ktri: +(prim/Math.max(1,im)/1000).toFixed(1), ksom: +(vs()/1000).toFixed(1), ips: Math.round(im/N*HZ) }; };
  const S = J.S; mesure('bienvenue');
  const pose = (jeu) => { S.r = 2; S.cad = S.res = S.mg = null; S.du=[0,0,0,0]; S.fait=[0,0,0,0]; S.or=[]; const o = { jeu, seul: mode[jeu]==='s' ? 1 : -1, eq: mode[jeu]==='d' ? [0,1,0,1] : null, plus: 0 }; Object.assign(S, o); Object.assign(S.prog[2], o); };
  pose('tartes'); J.va('roue'); J.S.left = 60; mesure('roue'); pose('tartes'); J.regle(); S.left = 60; mesure('regle');
  for (const j of pj) { pose(j); S.left = 0; S.ph = 'regle'; J.tick(.01); S.left = 0; J.tick(.01); mesure(j); }
  pose('pistolets'); S.left=0; S.ph='regle'; J.tick(.01); J.bilan(); S.cad=null; S.left = 60; mesure('bilan'); S.du=[2,0,1,0]; S.fait=[0,0,0,0]; J.boire(); S.left=60; mesure('boire-attente'); S.fait=[1,0,1,0]; S.du=[9,0,9,1]; mesure('boire-gorgees');
  S.j.forEach((j,i)=>{j.s.pts=i}); J.podium(); mesure('podium'); return out; }, +(process.env.HZ||60));
console.table(res); await b.close(); srv.kill();
