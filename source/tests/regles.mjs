// Joue 400 parties entre bots, sans affichage : durées, équilibre, équipes et limites de gorgées.
import { Jeu } from '../src/jeu.js'; import { JEUX } from '../src/minijeux.js'; import { REPLIQUES } from '../src/textes.js';
let ko = 0; const ok = (n, v, x = '') => { if (!v) ko++; console.log(v ? 'OK   ' : 'RATE ', n, x); }, N = 400, T = [], bu = [], win = {}, dur = {}, taille = []; let seuls = true, paires = true, cul = 0, derniers = true, culMax = 0, duMax = 0, trous = 0;
for (let g = 0; g < N; g++) {
  const J = new Jeu([0, 1, 2, 3].map(i => ({ pid: 'b' + i, nom: 'J' + i, perso: i, bot: 1 }))), S = J.S; let t = 0, ph = '', t0 = 0;
  while (S.ph !== 'podium' && t < 2000) { J.tick(1 / 20); t += 1 / 20; if (/[{}]|undefined|NaN/.test(S.dire.t)) trous++; if (S.ph !== ph) { if (ph === 'jeu') { (dur[S.jeu] ||= []).push(t - t0); const w = win[S.jeu] ||= { n: 0, seul: 0 }; w.n++; if (S.res.gagne.includes(S.seul)) w.seul++; } ph = S.ph; t0 = t; duMax = Math.max(duMax, ...S.du); taille.push(JSON.stringify(S).length); } }
  { const bas = Math.min(...S.j.map(j => j.s.pts)); if (S.j.some(j => (j.cul === 1) !== (j.s.pts === bas))) derniers = false; }
  T.push(t); bu.push(...S.j.map(j => j.s.bu)); culMax = Math.max(culMax, ...S.j.map(j => j.cul)); cul += S.j.reduce((a, j) => a + j.cul, 0); if (new Set(S.prog.filter(p => p.seul >= 0).map(p => p.seul)).size !== 4) seuls = false; if (new Set(S.prog.filter(p => p.eq).map(p => p.eq.join())).size !== 3) paires = false;
}
// Les gorgées : la partie attend chaque joueur, sauf s'il est parti ou si les autres décident de continuer.
{
  const neuf = () => { const J = new Jeu([0, 1, 2, 3].map(i => ({ pid: 'h' + i, nom: 'J' + i, perso: i }))), S = J.S; S.r = 2; S.du = [0, 2, 1, 0]; S.fait = [0, 0, 0, 0]; S.or = []; J.boire(); return [J, S]; }, file = (J, s) => { for (let t = 0; t < s; t += .05) J.tick(.05); };
  { const [J, S] = neuf(); J.action(1, { k: 'bu' }); file(J, 90); ok('gorgées : la partie attend J3 sans limite de temps', S.ph === 'boire' && !S.fait[2]); J.action(2, { k: 'bu' }); file(J, 5); ok('gorgées : elle repart une fois que tous ont appuyé', S.ph === 'roue'); }
  { const [J, S] = neuf(); J.action(1, { k: 'bu' }); S.j[2].parti = 1; file(J, 6); ok('gorgées : un joueur déconnecté ne bloque pas et ne boit rien', S.fait[2] === 2 && !S.j[2].s.bu); }
  { const [J, S] = neuf(); J.action(0, { k: 'saute' }); const tot = S.fait.join(); file(J, 31); J.action(1, { k: 'saute' }); const buveur = S.fait.join(); J.action(0, { k: 'saute' }); ok('gorgées : « continuer sans attendre » après 30 s, jamais avant ni par un buveur', tot === '0,0,0,0' && buveur === '0,0,0,0' && S.fait.join() === '0,2,2,0'); }
}
const moy = l => l.reduce((a, b) => a + b, 0) / l.length; ok('partie de 5 à 10 minutes (bots, sans pause)', moy(T) > 300 && Math.max(...T) < 600, `moyenne ${(moy(T) / 60).toFixed(1)} min, max ${(Math.max(...T) / 60).toFixed(1)}`);
for (const k in dur) ok('durée ' + k, Math.max(...dur[k]) <= 61, `${moy(dur[k]).toFixed(0)} s en moyenne, max ${Math.max(...dur[k]).toFixed(0)}` + (JEUX[k].mode === 'solo' ? `, le joueur seul gagne ${(win[k].seul / win[k].n * 100).toFixed(0)} %` : ''));
ok('chacun est seul une fois', seuls); ok('les 3 paires se forment', paires); ok('5 gorgées au plus par manche : 3 perdues et 2 offertes', duMax <= 5, 'max ' + duMax); ok('cul sec : une seule fois, à la fin, pour les derniers', culMax === 1 && derniers, `${(cul / N).toFixed(2)} par partie`); ok('gorgées par joueur', Math.max(...bu) < 25, `moyenne ${moy(bu).toFixed(1)}, max ${Math.max(...bu)}`); ok('répliques complètes', !trous, Object.values(REPLIQUES).flat().length + ' répliques'); console.log('taille de l\'état', Math.max(...taille)); process.exit(ko ? 1 : 0);
