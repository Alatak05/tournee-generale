// Les règles des mini-jeux, sans affichage. S.mg est l'état du mini-jeu : du JSON simple,
// envoyé tel quel aux autres téléphones. Seul le téléphone hôte exécute ces fonctions.
// fin(S) rend { perd: { joueur: gorgées }, gagne: [joueurs], net } ; net = victoire écrasante.
import { FAUX, VRAI, VOTES, TELEPATHIE, EQUIPES } from './textes.js'; import { ALIMENTS, pose, part, vise } from './apero.js'; import { SCENES } from './affiches.js';
export const rnd = (a, b) => a + Math.random() * (b - a), pick = l => l[Math.random() * l.length | 0], shuffle = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [l[i], l[j]] = [l[j], l[i]]; } return l; };
const ALL = [0, 1, 2, 3], clamp = (v, a, b) => Math.max(a, Math.min(b, v)), others = i => ALL.filter(j => j !== i), fresh = (S, k, list) => { const u = S.vu[k] ||= []; if (u.length >= list.length) u.length = 0; let n; do n = Math.random() * list.length | 0; while (u.includes(n)); u.push(n); return n; };
export const MODES = { solo: '1 contre 3', ffa: 'Chacun pour soi', duo: '2 contre 2' };
// Terrain des tartes : x de -TX à TX, z de TZ0 (fond) à TZ1.
export const TX = 2.3, TZ0 = -3.6, TZ1 = .9, TV = 4, VOL = .78, RAYON = 1.045, COFFRES = ['à gauche', 'au milieu', 'à droite'];
// Arène commune aux pistolets et au cache-cache. PLOTS : obstacles ronds [x, z, rayon].
export const AX = 2.65, AZ0 = -4.3, AZ1 = 2.3, AC = -1, PLOTS = { pistolets: [[-1.4, -2.7, .5], [1.4, -2.7, .5], [-1.4, .7, .5], [1.4, .7, .5], [0, -1, .5]], aveugle: [[-1.75, -1.1, .55], [1.6, -2.7, .6], [1.5, .9, .55]], videur: [[0, -.4, .45]], braquage: [[-1.3, AC, .5], [1.3, AC, .5]] }, PORTES = [-1.15, 1.15], CAMPS = [AZ1 - .6, AZ0 + .6], BONUS = ['Vie', 'Rafale', 'Vitesse', 'Bouclier'], BV = 5.2;
const TERRAIN = { tartes: [TX, TZ0, TZ1], pistolets: [AX, AZ0, AZ1], aveugle: [AX, AZ0, AZ1], videur: [AX, -3.95, AZ1], braquage: [AX, AZ0, AZ1] };
// Garde un point dans le terrain et hors des obstacles. Même calcul sur l'hôte et sur le téléphone du joueur.
export function cale(jeu, p) { const [X, a, b] = TERRAIN[jeu]; for (const [x, z, r] of PLOTS[jeu] || []) { const dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz), R = r + .34; if (d < R) { const k = d > .001 ? R / d : 1; p.x = x + (d > .001 ? dx * k : R); p.z = z + dz * k; } } p.x = clamp(p.x, -X, X); p.z = clamp(p.z, a, b); return p; }
// Tartes : ceux qui esquivent se heurtent. Chacun est repoussé moins vite qu'il ne court : on peut gêner et pousser,
// mais en insistant on finit toujours par passer, même coincé dans un coin.
export function heurte(S, i, p, dt) { const m = S.mg; for (const k of others(S.seul)) { if (k === i || !m.v[k]) continue; let dx = p.x - m.x[k], dz = p.z - m.z[k]; const d = Math.hypot(dx, dz), e = .98 - d; if (e <= 0) continue; if (d < .01) { dx = i < k ? -1 : 1; dz = 0; } else { dx /= d; dz /= d; } const v = Math.min(3, e * 14) * dt; p.x += dx * v; p.z += dz * v; } return cale(S.jeu, p); }
const place = (S, i, c) => { const m = S.mg, p = cale(S.jeu, { x: +c[0] || 0, z: +c[1] || 0 }); m.x[i] = p.x; m.z[i] = p.z; };
const vaVers = (S, i, x, z, v) => { const m = S.mg, dx = x - m.x[i], dz = z - m.z[i], d = Math.hypot(dx, dz); if (d > .06) place(S, i, [m.x[i] + dx / d * Math.min(d, v), m.z[i] + dz / d * Math.min(d, v)]); return d; };
const libre = (jeu, x1, z1, x2, z2) => PLOTS[jeu].every(([x, z, r]) => { const dx = x2 - x1, dz = z2 - z1, t = clamp(((x - x1) * dx + (z - z1) * dz) / (dx * dx + dz * dz || 1), 0, 1); return Math.hypot(x1 + dx * t - x, z1 + dz * t - z) > r + .08; });

export const JEUX = {
  tartes: {
    nom: 'Tarte dans ta face', court: 'TARTES', mode: 'solo', duree: 25, vif: true,
    regle: (S, i) => i === S.seul ? 'Touche l\'écran là où la tarte doit tomber. Deux tartes par victime !' : 'Glisse ton doigt pour courir. Bloque les autres, évite les ronds rouges : deux tartes et tu sors !',
    init(S) { const m = { x: [0, 0, 0, 0], z: [3.6, 0, 0, 0], v: [2, 2, 2, 2], p: [], cd: 0, id: 0, lance: 0, plouf: 0 }; others(S.seul).forEach((i, k) => { m.x[i] = (k - 1) * 1.5; m.z[i] = -1.4; }); m.z[S.seul] = 3.6; S.mg = m; S.bot = {}; },
    vitesse: (S, i) => i === S.seul || !S.mg.v[i] ? 0 : TV,
    entree(S, i, c) { const m = S.mg; if (i === S.seul || !m.v[i]) return; const x = clamp(+c[0] || 0, -TX, TX), z = clamp(+c[1] || 0, TZ0, TZ1); m.x[i] = x; m.z[i] = z; },
    action(S, i, a) { const m = S.mg; if (a.k !== 't' || i !== S.seul || m.cd > .08) return; m.cd = .42; m.lance++; m.p.push([++m.id, clamp(+a.x || 0, -TX - .5, TX + .5), clamp(+a.z || 0, TZ0 - .5, TZ1 + .5), VOL]); S.ev(['lance', i]); },
    tick(S, dt) {
      const m = S.mg; m.cd = Math.max(0, m.cd - dt);
      for (const p of m.p) { p[3] -= dt; if (p[3] > 0) continue; let hit = 0; for (const i of others(S.seul)) if (m.v[i] && Math.hypot(m.x[i] - p[1], m.z[i] - p[2]) < RAYON) { hit = 1; m.v[i]--; S.j[i].s.creme++; S.ev(['creme', i, p[1], p[2]]); S.dit(m.v[i] ? 'touche' : 'dehors', { a: i }, 'rire', 1); } if (!hit) { S.ev(['splat', p[1], p[2]]); if (++m.plouf % 9 === 0) S.dit('rate', { a: S.seul }, 'rire', 1); } }
      m.p = m.p.filter(p => p[3] > 0); return others(S.seul).every(i => !m.v[i]);
    },
    bot(S, i, dt) {
      const m = S.mg, b = S.bot[i] ||= { x: m.x[i], z: m.z[i], t: 0, r: rnd(.5, .85) }; b.t -= dt;
      if (i === S.seul) { if (b.t < 0) { b.t = rnd(.45, .75); const c = others(i).filter(j => m.v[j]); if (c.length) { const j = pick(c), q = S.bot['p' + j] || [m.x[j], m.z[j]], f = rnd(0, 1.1); this.action(S, i, { k: 't', x: m.x[j] + (m.x[j] - q[0]) * f + rnd(-.5, .5), z: m.z[j] + (m.z[j] - q[1]) * f + rnd(-.5, .5) }); S.bot['p' + j] = [m.x[j], m.z[j]]; } } return; }
      if (!m.v[i]) return; if (b.t < 0) { b.t = rnd(.5, 1.4); b.x = rnd(-TX, TX); b.z = rnd(TZ0, TZ1); }
      for (const p of m.p) if (p[3] < .5 && p[3] > .1 && (p[0] * 7 + i * 3) % 10 < 6 && Math.hypot(p[1] - m.x[i], p[2] - m.z[i]) < 1.1) { const a = Math.atan2(m.z[i] - p[2], m.x[i] - p[1]) || 1; b.x = clamp(p[1] + Math.cos(a) * 1.6, -TX, TX); b.z = clamp(p[2] + Math.sin(a) * 1.6, TZ0, TZ1); b.t = .4; }
      const dx = b.x - m.x[i], dz = b.z - m.z[i], d = Math.hypot(dx, dz), v = Math.min(d, 3.2 * dt); const p = heurte(S, i, { x: m.x[i] + (d > .02 ? dx / d * v : 0), z: m.z[i] + (d > .02 ? dz / d * v : 0) }, dt); this.entree(S, i, [p.x, p.z]);
    },
    fin(S) { const m = S.mg, o = others(S.seul), vifs = o.filter(i => m.v[i]); return vifs.length ? { perd: { [S.seul]: vifs.length }, gagne: vifs } : { perd: Object.fromEntries(o.map(i => [i, 2])), gagne: [S.seul], net: 1 }; },
  },

  coffre: {
    nom: 'Le coffre piégé', court: 'BLUFF', mode: 'solo', duree: 22,
    regle: (S, i) => i === S.seul ? 'Cache la bombe dans un coffre, puis baratine tout le monde à voix haute !' : 'Une bombe est cachée dans un coffre. Assieds-toi sur un autre !',
    init(S) { S.mg = { e: 'cache', t: 5, b: -1, dit: -1, c: [-1, -1, -1, -1], tic: 0 }; S.bot = {}; },
    action(S, i, a) {
      const m = S.mg, n = a.n | 0; if (n < 0 || n > 2) return;
      if (i === S.seul) { if (m.e === 'cache' && a.k === 'b') { m.b = n; m.e = 'choix'; m.t = 10; S.ev(['cache']); } else if (m.e === 'choix' && a.k === 'dit' && m.dit !== n) { m.dit = n; S.dit('annonce', { a: i, c: COFFRES[n] }, 'choc', 1); } }
      else if (a.k === 'c' && m.e === 'choix' && m.c[i] !== n) { if (m.c[i] >= 0) S.dit('bouge', { a: i }, 'rire', 1); m.c[i] = n; S.ev(['saut', i]); }
    },
    tick(S, dt) {
      const m = S.mg; m.t -= dt;
      if (m.e === 'cache' && m.t <= 0) this.action(S, S.seul, { k: 'b', n: Math.random() * 3 | 0 });
      else if (m.e === 'choix') { if (!m.tic && m.t < 4) { m.tic = 1; S.dit('tique', {}, 'choc'); } if (m.t <= 0) { for (const i of others(S.seul)) if (m.c[i] < 0) m.c[i] = Math.random() * 3 | 0; m.e = 'suspense'; m.t = 2.2; S.ev(['tambour']); } }
      else if (m.e === 'suspense' && m.t <= 0) { m.e = 'boum'; m.t = 2.6; S.ev(['boum', m.b]); for (const i of others(S.seul)) if (m.c[i] === m.b) S.j[i].s.bombe++; if (m.dit >= 0 && m.dit !== m.b) S.j[S.seul].s.ment++; }
      else if (m.e === 'boum' && m.t <= 0) return true;
    },
    bot(S, i, dt) { const m = S.mg, b = S.bot[i] ||= { t: rnd(1.2, 3) }; b.t -= dt; if (b.t > 0) return; b.t = rnd(3, 6); if (i === S.seul) this.action(S, i, { k: m.e === 'cache' ? 'b' : 'dit', n: Math.random() * 3 | 0 }); else if (m.e === 'choix' && (m.c[i] < 0 || Math.random() < .3)) this.action(S, i, { k: 'c', n: Math.random() * 3 | 0 }); },
    fin(S) { const m = S.mg, o = others(S.seul), pris = o.filter(i => m.c[i] === m.b); return pris.length ? { perd: Object.fromEntries(pris.map(i => [i, 2])), gagne: [S.seul], net: pris.length === 3 } : { perd: { [S.seul]: 3 }, gagne: o }; },
  },

  aveugle: {
    nom: 'Dans le noir', court: 'NOIR', mode: 'solo', duree: 38, vif: true,
    regle: (S, i) => i === S.seul ? 'Tu ne vois rien ! Glisse ton doigt pour marcher, suis les atchoum et touche les trois autres.' : 'Ne te fais pas toucher ! Toutes les 5 secondes, vous éternuez tous et le chasseur vous repère : bouge vite !',
    init(S) { const m = S.mg = { x: [0, 0, 0, 0], z: [0, 0, 0, 0], v: [1, 1, 1, 1], at: 5 }; m.z[S.seul] = AC; const c = shuffle([[-2.2, -3.8], [2.2, -4], [-2.2, 1.8], [2.3, 2.1], [0, -4]]); others(S.seul).forEach((i, k) => { [m.x[i], m.z[i]] = c[k]; }); S.bot = {}; },
    vitesse: (S, i) => !S.mg.v[i] ? 0 : i === S.seul ? 3.72 : 3.1,
    entree(S, i, c) { if (S.mg.v[i]) place(S, i, c); },
    tick(S, dt) {
      const m = S.mg, s = S.seul; for (const i of others(s)) { if (!m.v[i]) continue; if (Math.hypot(m.x[i] - m.x[s], m.z[i] - m.z[s]) < .7) { m.v[i] = 0; S.j[i].s.pris++; S.ev(['pris', i, m.x[i], m.z[i]]); S.dit('attrape', { a: i, b: s }, 'rire', 1); } }
      if ((m.at -= dt) <= 0) { m.at = 5; const l = others(s).filter(i => m.v[i]); S.bot.sons = []; l.forEach(i => this.eternue(S, i)); if (Math.random() < .35) S.dit('atchoum', { a: s }, 'rire', 1); } return others(s).every(i => !m.v[i]);
    },
    eternue(S, i) { const m = S.mg, x = +(m.x[i] + rnd(-.45, .45)).toFixed(2), z = +(m.z[i] + rnd(-.45, .45)).toFixed(2); S.bot.sons.push([x, z]); if (S.bot[i]) S.bot[i].fuit = .5; S.ev(['atchoum', i, x, z]); }, // le rond n'est jamais tout à fait précis
    bot(S, i, dt) {
      const m = S.mg, b = S.bot[i] ||= { x: m.x[i], z: m.z[i], t: rnd(1, 2), peur: 1.6 }; b.t -= dt; if (!m.v[i]) return;
      if (i === S.seul) { if (S.bot.sons?.length) { const l = p => Math.hypot(p[0] - m.x[i], p[1] - m.z[i]), q = S.bot.sons.sort((p, r) => l(p) - l(r))[0]; b.x = q[0] + rnd(-.3, .3); b.z = q[1] + rnd(-.3, .3); S.bot.sons = null; b.t = 1.6; } if (b.t < 0) { b.t = rnd(1, 1.8); b.x = rnd(-AX, AX); b.z = rnd(AZ0, AZ1); } vaVers(S, i, b.x, b.z, 3.42 * dt); return; }
      const sx = m.x[S.seul], sz = m.z[S.seul], d = Math.hypot(m.x[i] - sx, m.z[i] - sz); if (b.fuit > 0 && (b.fuit -= dt) <= 0) b.t = -1; if (b.t < 0 && (d < b.peur || b.fuit < 0)) { b.fuit = 0; b.t = rnd(.25, .6); b.peur = rnd(.85, 1.9); let best = -99; for (let k = 0; k < 10; k++) { const an = k * .628 + rnd(0, .6), p = cale('aveugle', { x: m.x[i] + Math.cos(an) * 1.7, z: m.z[i] + Math.sin(an) * 1.7 }), q = Math.hypot(p.x - sx, p.z - sz) + Math.hypot((p.x + m.x[i]) / 2 - sx, (p.z + m.z[i]) / 2 - sz) - Math.max(0, Math.hypot(p.x, p.z - AC) - 2.3) * .5; if (q > best) { best = q; b.x = p.x; b.z = p.z; } } } vaVers(S, i, b.x, b.z, 2.9 * dt);
    },
    fin(S) { const o = others(S.seul), vifs = o.filter(i => S.mg.v[i]); return vifs.length ? { perd: { [S.seul]: vifs.length }, gagne: vifs } : { perd: Object.fromEntries(o.map(i => [i, 2])), gagne: [S.seul], net: 1 }; },
  },

  videur: {
    nom: 'Le videur', court: 'VIDEUR', mode: 'solo', duree: 26, vif: true,
    regle: (S, i) => i === S.seul ? 'Tu gardes les deux portes ! Glisse ton doigt et touche ceux qui essaient d\'entrer.' : 'Faufile-toi par une des deux portes sans te faire toucher. Touché, tu repars du trottoir !',
    init(S) { const m = S.mg = { x: [0, 0, 0, 0], z: [0, 0, 0, 0], v: [1, 1, 1, 1], tp: [0, 0, 0, 0], et: [0, 0, 0, 0], n: 0 }; m.z[S.seul] = -2.6; others(S.seul).forEach((i, k) => { m.x[i] = (k - 1) * 1.7; m.z[i] = AZ1; }); S.bot = {}; },
    vitesse: (S, i) => !S.mg.v[i] || S.mg.et[i] > 0 ? 0 : i === S.seul ? 3.025 : 2.75,
    entree(S, i, c) { const m = S.mg; if (m.v[i] && !(m.et[i] > 0) && (c[6] === undefined || c[6] === m.tp[i])) place(S, i, c); },
    tick(S, dt) {
      const m = S.mg, s = S.seul; for (const i of others(s)) { if (!m.v[i]) continue; m.et[i] = Math.max(0, m.et[i] - dt); if (Math.hypot(m.x[i] - m.x[s], m.z[i] - m.z[s]) < .85 && m.z[i] < 1.2) { S.ev(['refoule', i, m.x[i], m.z[i]]); m.z[i] = AZ1; m.x[i] = clamp(m.x[i], -2.2, 2.2); m.et[i] = 1.1; m.tp[i]++; S.dit('refoule', { a: i, b: s }, 'rire', 1); } else if (m.z[i] < -3.72 && PORTES.some(x => Math.abs(m.x[i] - x) < .55)) { m.v[i] = 0; m.n++; S.ev(['entre', i]); S.dit('entre', { a: i }, 'fou', 1); } } return others(s).every(i => !m.v[i]);
    },
    bot(S, i, dt) {
      const m = S.mg, b = S.bot[i] ||= { t: rnd(0, .8), x: m.x[i], z: m.z[i], p: pick(PORTES) }; b.t -= dt; if (!m.v[i] || m.et[i] > 0) return; const v = this.vitesse(S, i) * .92 * dt;
      if (i === S.seul) { if (b.t < 0) { b.t = rnd(.12, .3); const l = others(i).filter(k => m.v[k] && !(m.et[k] > 0)).sort((a, c) => m.z[a] - m.z[c])[0]; if (l !== undefined && m.z[l] < .7) { b.x = m.x[l]; b.z = m.z[l] - .15; } else { b.x = 0; b.z = -2.8; } } vaVers(S, i, b.x, b.z, v); return; }
      const loin = Math.abs(m.x[S.seul] - b.p) > PORTES[1]; if (b.t < 0) { b.t = rnd(.4, 1); if (!loin && m.z[i] > -1.5) b.p = Math.random() < .6 ? -b.p : b.p; b.va = loin || Math.random() < .35; } vaVers(S, i, b.p + (b.va ? 0 : rnd(-.5, .5)), b.va ? -3.9 : 1, v);
    },
    fin(S) { const o = others(S.seul), d = o.filter(i => !S.mg.v[i]); return d.length ? { perd: { [S.seul]: d.length }, gagne: d } : { perd: Object.fromEntries(o.map(i => [i, 2])), gagne: [S.seul], net: 1 }; },
  },

  // 1, 2, 3, soleil au comptoir. b : ce que fait le barman ; d : part de la pinte bue ; l : hauteur du verre (0 posé, 1 à la bouche).
  soleil: {
    nom: '1, 2, 3, barman !', court: '1, 2, 3', mode: 'solo', duree: 40, vif: true, PINTE: 13,
    regle: (S, i) => i === S.seul ? 'Tu es le barman, de dos. Retourne-toi au bon moment pour surprendre ceux qui boivent !' : 'Garde appuyé pour boire dans le dos du barman. Relâche avant qu\'il se retourne ! Finis ta pinte pour gagner.',
    init(S) { S.mg = { b: 'dos', t: 1.5, d: [0, 0, 0, 0], l: [0, 0, 0, 0], h: [0, 0, 0, 0], v: [1, 1, 1, 1], g: 0 }; S.bot = {}; },
    entree(S, i, c) { if (i !== S.seul) S.mg.h[i] = c[2] ? 1 : 0; },
    // Se retourner prend un peu de temps, et la feinte commence pareil : les clients doivent deviner.
    action(S, i, a) { const m = S.mg; if (a.k !== 'r' || i !== S.seul || m.b !== 'dos' || m.t > 0) return; m.b = a.f ? 'feinte' : 'tourne'; m.t = a.f ? .5 : .65; S.ev(['tourne']); },
    tick(S, dt) {
      const m = S.mg, o = others(S.seul); m.t = Math.max(0, m.t - dt); if (m.t <= 0 && m.b !== 'dos') { const b = m.b; m.b = b === 'tourne' ? 'regarde' : 'dos'; m.t = b === 'tourne' ? 1.5 : b === 'feinte' ? .8 : 1.1; if (m.b === 'regarde') { m.g = .12; S.ev(['regarde']); } }
      if (m.b === 'regarde') m.g = Math.max(0, m.g - dt);
      for (const i of o) { if (!m.v[i] || m.d[i] >= 1) { m.l[i] = 0; continue; } m.l[i] = +clamp(m.l[i] + (m.h[i] ? dt / .2 : -dt / .13), 0, 1).toFixed(2);
        if (m.b === 'regarde' && !m.g && m.l[i] > .35) { m.v[i] = 0; S.j[i].s.pris++; S.ev(['chope', i]); S.dit('chope', { a: i, b: S.seul }, 'rire', 1); } else if (m.l[i] >= 1) { m.d[i] = Math.min(1, +(m.d[i] + dt / this.PINTE).toFixed(4)); if (m.d[i] >= 1) { S.ev(['vide', i]); S.dit('vide', { a: i, b: S.seul }, 'fou', 1); } } }
      return o.every(i => !m.v[i] || m.d[i] >= 1);
    },
    bot(S, i, dt) {
      const m = S.mg, b = S.bot[i] ||= { t: rnd(.3, 1.5), b: '' };
      if (i === S.seul) { if (m.b !== 'dos' || m.t > 0) { b.t = rnd(.3, 2.8); return; } if ((b.t -= dt) < 0) this.action(S, i, { k: 'r', f: Math.random() < .25 }); return; }
      if (b.b !== m.b) { b.b = m.b; b.t = m.b === 'dos' ? rnd(.15, .7) : rnd(.32, .85); } if ((b.t -= dt) < 0) m.h[i] = m.b === 'dos' ? 1 : 0;
    },
    fin(S) { const m = S.mg, o = others(S.seul), g = o.filter(i => m.d[i] >= 1), pris = o.filter(i => !m.v[i]); return g.length ? { perd: { [S.seul]: g.length, ...Object.fromEntries(pris.map(i => [i, 1])) }, gagne: g } : { perd: Object.fromEntries(o.map(i => [i, m.v[i] ? 1 : 2])), gagne: [S.seul], net: pris.length === 3 }; },
  },

  degaine: {
    nom: 'Dégaine !', court: 'DÉGAINE', mode: 'ffa', duree: 50,
    regle: () => `Tape dès que tu lis « ${VRAI} ». Pas avant, et pas pour autre chose. Trois duels !`,
    init(S) { S.mg = { n: 0, pts: [0, 0, 0, 0] }; this.duel(S); },
    duel(S) { const m = S.mg; m.r = [null, null, null, null]; m.file = shuffle(FAUX).slice(0, 1 + Math.random() * 4 | 0); m.e = 'vide'; m.t = rnd(1.2, 2); m.txt = ''; m.k = (m.k || 0) + 1; m.der = null; S.bot = {}; },
    // Chaque téléphone mesure son propre temps, à partir du moment où il affiche le mot : la connexion ne compte pas.
    action(S, i, a) {
      const m = S.mg; if (a.k !== 'd' || a.n !== m.n || m.r[i] !== null || m.e === 'bilan') return; const ms = Math.round(+a.ms);
      if (!(ms >= 0)) { m.r[i] = -1; S.j[i].s.faux++; S.ev(['faux', i]); S.dit('fauxdepart', { a: i }, 'rire', 1); } else if (m.e === 'vrai') { m.r[i] = Math.max(80, ms); S.ev(['tir', i]); }
    },
    tick(S, dt) {
      const m = S.mg; m.t -= dt; if (m.e === 'vrai' && m.r.every(v => v !== null)) m.t = Math.min(m.t, 0); if (m.e !== 'bilan' && m.r.every(v => v === -1)) { m.t = 0; m.e = 'vrai'; } if (m.t > 0) return;
      if (m.e === 'vide') { m.k++; if (m.file.length) { m.txt = m.file.pop(); m.e = 'faux'; m.t = rnd(.9, 1.5); } else { m.txt = VRAI; m.e = 'vrai'; m.t = 3; S.ev(['vrai']); } m.c = Math.random() * 4 | 0; }
      else if (m.e === 'faux') { m.txt = ''; m.k++; m.e = 'vide'; m.t = rnd(.35, 1.1); }
      else if (m.e === 'vrai') { m.r = m.r.map(v => v ?? 9999); const ok = ALL.filter(i => m.r[i] > 0 && m.r[i] < 9999).sort((a, b) => m.r[a] - m.r[b]); ok.forEach((i, k) => m.pts[i] += 3 - k); ALL.forEach(i => { if (m.r[i] === -1) m.pts[i]--; }); m.e = 'bilan'; m.t = 3; m.der = ok; if (ok.length) S.dit('rapide', { a: ok[0], n: m.r[ok[0]] }, 'fou', 1); }
      else { if (++m.n >= 3) return true; this.duel(S); }
    },
    bot(S, i, dt) { const m = S.mg, b = S.bot[i] ||= { t: rnd(.3, .75), f: Math.random() < .13 }; if (m.r[i] !== null) return; if (m.e === 'faux' && b.f) this.action(S, i, { k: 'd', n: m.n, ms: -1 }); if (m.e === 'vrai' && (b.t -= dt) < 0) this.action(S, i, { k: 'd', n: m.n, ms: 3000 - m.t * 1000 }); },
    fin: S => classement(S.mg.pts),
  },

  pinte: {
    nom: 'La pinte parfaite', court: 'PINTE', mode: 'ffa', duree: 48,
    regle: () => 'Garde le doigt appuyé pour verser, lâche pile sur le trait. Un seul essai par pinte, et si ça déborde, tu bois !',
    init(S) { S.mg = { n: 0, pts: [0, 0, 0, 0], deb: [0, 0, 0, 0] }; this.pinte(S); },
    // c : le trait à atteindre ; d : secondes pour remplir la pinte ; o : chope opaque, on ne voit que le fond.
    pinte(S) { const m = S.mg; m.v = [null, null, null, null]; m.c = +rnd(.6, .9).toFixed(3); m.d = [3.4, 2, 2.8][m.n]; m.o = m.n === 2 ? 1 : 0; m.e = 'verse'; m.t = 10; m.der = null; S.bot = {}; },
    // Chaque téléphone mesure lui-même ce qu'il a versé : la connexion ne compte pas.
    action(S, i, a) { const m = S.mg, v = +a.v; if (a.k !== 'p' || a.n !== m.n || m.e !== 'verse' || m.v[i] !== null || !(v >= 0)) return; m.v[i] = Math.min(1, v); if (v >= 1) { m.deb[i]++; S.j[i].s.deb++; S.ev(['deborde', i]); S.dit('deborde', { a: i }, 'rire', 1); } else S.ev(['pose', i]); },
    ecart: (m, i) => m.v[i] >= 1 ? 9 : Math.abs(m.v[i] - m.c),
    tick(S, dt) {
      const m = S.mg; m.t -= dt; if (m.e === 'verse' && m.v.every(v => v !== null)) m.t = Math.min(m.t, .7); if (m.t > 0) return;
      if (m.e === 'verse') { m.v = m.v.map(v => v ?? 0); m.der = [...ALL].sort((a, b) => this.ecart(m, a) - this.ecart(m, b)); m.der.forEach((i, k) => { if (m.v[i] > 0 && m.v[i] < 1) m.pts[i] += 3 - k; }); m.e = 'bilan'; m.t = 4; const g = m.der[0]; S.ev(['tournee', g]); if (this.ecart(m, g) < .012) S.dit('parfaite', { a: g }, 'fou', 1); }
      else { if (++m.n >= 3) return true; this.pinte(S); }
    },
    bot(S, i, dt) { const m = S.mg, b = S.bot[i] ||= { t: rnd(.8, 3) + m.c * m.d, v: m.c + (rnd(-1, 1) + rnd(-1, 1)) * [.07, .1, .13][m.n] }; if (m.e === 'verse' && m.v[i] === null && (b.t -= dt) < 0) this.action(S, i, { k: 'p', n: m.n, v: Math.max(.05, b.v) }); },
    fin(S) { const m = S.mg, R = classement(m.pts); ALL.forEach(i => { if (m.deb[i]) R.perd[i] = Math.min(3, (R.perd[i] || 0) + m.deb[i]); }); return R; },
  },

  coupe: {
    nom: 'La planche apéro', court: 'APÉRO', mode: 'ffa', duree: 55,
    regle: () => 'Glisse le couteau, puis coupe ! La part de GAUCHE doit faire pile le pourcentage demandé. Trois planches, un seul coup de couteau.',
    init(S) { S.mg = { n: 0, pts: [0, 0, 0, 0] }; this.planche(S); },
    // f : l'aliment ; a : son inclinaison ; c : le pourcentage demandé ; k : où chacun a coupé ; v : la part obtenue.
    planche(S) { const m = S.mg; m.f = fresh(S, 'c', ALIMENTS); m.a = +rnd(-ALIMENTS[m.f].a, ALIMENTS[m.f].a).toFixed(3); do m.c = Math.round(rnd(22, 78)); while (Math.abs(m.c - 50) < 3); m.k = [null, null, null, null]; m.v = [null, null, null, null]; m.e = 'coupe'; m.T = m.t = [14, 11, 9][m.n]; m.der = null; S.bot = {}; },
    action(S, i, a) { const m = S.mg, x = +a.x; if (a.k !== 'c' || a.n !== m.n || m.e !== 'coupe' || m.k[i] !== null || !(x >= 0 && x <= 640)) return; m.k[i] = +x.toFixed(1); m.v[i] = +part(pose(m.f, m.a), x).toFixed(1); S.ev(['tranche', i]); },
    ecart: (m, i) => m.v[i] === null ? 999 : Math.abs(m.v[i] - m.c),
    tick(S, dt) {
      const m = S.mg; m.t -= dt; if (m.e === 'coupe' && m.v.every(v => v !== null)) m.t = Math.min(m.t, 1.8); if (m.t > 0) return;
      if (m.e === 'coupe') { m.der = [...ALL].sort((a, b) => this.ecart(m, a) - this.ecart(m, b)); m.der.forEach((i, k) => { if (m.v[i] !== null) m.pts[i] += 3 - k; }); m.e = 'bilan'; m.t = 4.5; const g = m.der[0], q = m.der[3]; S.ev(['tournee', g]); if (this.ecart(m, g) < 1) S.dit('tranche', { a: g }, 'fou', 1); else if (m.v[q] !== null && this.ecart(m, q) > 14) S.dit('boucher', { a: q }, 'rire', 1); }
      else { if (++m.n >= 3) return true; this.planche(S); }
    },
    bot(S, i, dt) { const m = S.mg, b = S.bot[i] ||= { t: rnd(2.5, 6) }; if (m.e === 'coupe' && m.k[i] === null && (b.t -= dt) < 0) this.action(S, i, { k: 'c', n: m.n, x: vise(pose(m.f, m.a), clamp(m.c + (rnd(-1, 1) + rnd(-1, 1)) * 9, 5, 95)) }); },
    fin(S) { return classement(S.mg.pts); },
  },

  differences: {
    nom: 'Les 7 différences', court: '7 DIFF', mode: 'ffa', duree: 30,
    regle: () => 'Deux affiches, 7 différences, 20 secondes. Touche-les avant les autres : une différence trouvée est prise ! Le dernier boit 2 gorgées.',
    // s : la scène ; d : les 7 détails modifiés, les mêmes pour tous ; q : qui a trouvé chacun.
    init(S) { const s = fresh(S, 'a', SCENES); S.mg = { s, d: shuffle(SCENES[s].e.map((_, i) => i)).slice(0, 7), q: Array(7).fill(null), pts: [0, 0, 0, 0], e: 'cherche', t: 20 }; S.bot = {}; },
    action(S, i, a) { const m = S.mg, k = m.d.indexOf(a.n | 0); if (a.k !== 'd' || m.e !== 'cherche' || k < 0 || m.q[k] !== null) return; m.q[k] = i; m.pts[i]++; S.ev(['trouve', i, m.d[k]]); if (m.q.every(q => q !== null)) S.dit('sept', {}, 'fou', 1); },
    tick(S, dt) { const m = S.mg; m.t -= dt; if (m.e === 'cherche') { if (m.t <= 0 || m.q.every(q => q !== null)) { m.e = 'bilan'; m.t = 3.5; } } else if (m.t <= 0) return true; },
    bot(S, i, dt) { const m = S.mg, b = S.bot[i] ||= { t: rnd(3, 11) }; if (m.e !== 'cherche' || (b.t -= dt) > 0) return; b.t = rnd(5, 12); const l = m.d.filter((_, k) => m.q[k] === null); if (l.length) this.action(S, i, { k: 'd', n: pick(l) }); },
    fin(S) { const p = S.mg.pts, bas = Math.min(...p), haut = Math.max(...p); return bas === haut ? egalite() : { perd: Object.fromEntries(ALL.filter(i => p[i] === bas).map(i => [i, 2])), gagne: ALL.filter(i => p[i] === haut), net: haut >= 4 }; },
  },

  vote: {
    nom: 'Balance ton pote', court: 'VOTE', mode: 'ffa', duree: 60,
    regle: () => 'Qui est le plus capable de… ? Vote en secret. Le plus voté boit !',
    init(S) { S.mg = { n: 0, tot: [0, 0, 0, 0] }; this.question(S); },
    question(S) { const m = S.mg; m.q = VOTES[fresh(S, 'v', VOTES)]; m.v = [-1, -1, -1, -1]; m.e = 'vote'; m.t = 14; S.bot = {}; },
    action(S, i, a) { const m = S.mg, n = a.n | 0; if (a.k !== 'v' || m.e !== 'vote' || n < 0 || n > 3 || n === i) return; if (m.v[i] < 0) S.ev(['urne', i]); m.v[i] = n; },
    tick(S, dt) {
      const m = S.mg; m.t -= dt; if (m.e === 'vote' && m.v.every(v => v >= 0)) m.t = Math.min(m.t, .6); if (m.t > 0) return;
      if (m.e === 'vote') { m.c = [0, 0, 0, 0]; for (const v of m.v) if (v >= 0) m.c[v]++; const h = Math.max(...m.c), top = h ? ALL.filter(i => m.c[i] === h) : []; m.top = top; m.c.forEach((c, i) => { S.j[i].s.voix += c; }); top.forEach(i => { m.tot[i] += h; }); m.e = 'bilan'; m.t = 5; S.ev(['verdict', ...top]); if (top.length === 1) S.dit('verdict', { a: top[0], n: h }, 'rire', 1); else S.dit('partage', {}, 'rire', 1); }
      else { if (++m.n >= 2) return true; this.question(S); }
    },
    bot(S, i, dt) { const m = S.mg, b = S.bot[i] ||= { t: rnd(1.5, 5) }; if (m.e === 'vote' && m.v[i] < 0 && (b.t -= dt) < 0) this.action(S, i, { k: 'v', n: pick(others(i)) }); },
    fin(S) { const t = S.mg.tot, perd = {}; ALL.forEach(i => { if (t[i]) perd[i] = Math.min(3, Math.ceil(t[i] / 2)); }); return { perd, gagne: ALL.filter(i => !t[i]) }; },
  },

  pistolets: {
    nom: 'Dernier debout', court: 'PISTOLETS', mode: 'ffa', duree: 48, vif: true,
    regle: () => 'Glisse pour courir, relâche pour tirer : la visée est automatique. Ramasse les caisses !',
    init(S) { S.mg = { x: [-2.2, 2.2, -2.2, 2.2], z: [-3.9, -3.9, 1.9, 1.9], v: [8, 8, 8, 8], a: [0, 0, 0, 0], p: [], c: [], bo: ALL.map(() => [0, 0, 0]), o: [0, 0, 0, 0], ko: 0, id: 0, nc: 2, r: 9 }; const q = shuffle(ALL), m = S.mg; m.x = q.map(k => m.x[k]); m.z = q.map(k => m.z[k]); S.bot = {}; },
    vitesse: (S, i) => S.mg.v[i] <= 0 ? 0 : S.mg.bo[i][1] > 0 ? 4.4 : 3.2,
    entree(S, i, c) { if (S.mg.v[i] > 0) place(S, i, c); },
    blesse(S, i, par) {
      const m = S.mg; if (m.v[i] <= 0) return; if (m.bo[i][2] > 0) { m.bo[i][2]--; S.ev(['pare', i]); return; } m.v[i]--; S.ev(['balle', i]); if (m.v[i] > 0) return; m.o[i] = ++m.ko; m.bo[i] = [0, 0, 0]; S.ev(['ko', i]); if (par >= 0) { S.j[par].s.tir++; S.dit('ko', { a: i, b: par }, 'fou', 1); } else S.dit('brule', { a: i }, 'rire', 1);
    },
    tick(S, dt) {
      const m = S.mg, vifs = ALL.filter(i => m.v[i] > 0), t = this.duree - S.left;
      for (const i of vifs) {
        const h = S.bot['h' + i] ||= { x: m.x[i], z: m.z[i], im: 0, cd: rnd(.3, .6), b: 0 }, b = m.bo[i]; b[0] = Math.max(0, b[0] - dt); b[1] = Math.max(0, b[1] - dt); const dx = m.x[i] - h.x, dz = m.z[i] - h.z; h.x = m.x[i]; h.z = m.z[i]; if (Math.hypot(dx, dz) > .012) { h.im = 0; m.a[i] = Math.atan2(dx, dz); } else h.im += dt; h.cd -= dt;
        if (h.im > .1) { let c = -1, bd = 99; for (const k of vifs) if (k !== i) { const d = Math.hypot(m.x[k] - m.x[i], m.z[k] - m.z[i]) + (libre('pistolets', m.x[i], m.z[i], m.x[k], m.z[k]) ? 0 : 6); if (d < bd) { bd = d; c = k; } } if (c >= 0) { const a = m.a[i] = Math.atan2(m.x[c] - m.x[i], m.z[c] - m.z[i]); if (h.cd <= 0) { h.cd = 1.05; for (const e of b[0] > 0 ? [-.2, 0, .2] : [0]) m.p.push([++m.id, m.x[i] + Math.sin(a) * .45, m.z[i] + Math.cos(a) * .45, +(a + e + rnd(-.16, .16)).toFixed(3), i]); S.ev(['feu', i]); } } }
        for (const c of m.c) if (c[4] <= 0 && !c[5] && Math.hypot(c[2] - m.x[i], c[3] - m.z[i]) < .68) { c[5] = 1; if (c[1] === 0) m.v[i] = Math.min(10, m.v[i] + 3); else if (c[1] === 3) b[2] = 2; else b[c[1] - 1] = 7; S.ev(['bonus', i, c[1]]); if (Math.random() < .5) S.dit('bonus', { a: i }, 'fou', 1); }
        if (Math.hypot(m.x[i], m.z[i] - AC) > m.r && (h.b += dt) > 1.1) { h.b = 0; this.blesse(S, i, -1); }
      }
      for (const p of m.p) for (let k = 0; k < 2 && p[4] >= 0; k++) { p[1] += Math.sin(p[3]) * BV * dt / 2; p[2] += Math.cos(p[3]) * BV * dt / 2; if (Math.abs(p[1]) > AX + .5 || p[2] < AZ0 - .5 || p[2] > AZ1 + .5 || PLOTS.pistolets.some(([x, z, r]) => Math.hypot(p[1] - x, p[2] - z) < r)) { p[4] = -1; break; } for (const i of vifs) if (i !== p[4] && m.v[i] > 0 && Math.hypot(p[1] - m.x[i], p[2] - m.z[i]) < .4) { this.blesse(S, i, p[4]); p[4] = -1; break; } }
      m.p = m.p.filter(p => p[4] >= 0); for (const c of m.c) c[4] = Math.max(0, c[4] - dt); m.c = m.c.filter(c => !c[5]);
      if ((m.nc -= dt) <= 0) { m.nc = 3.2; if (m.c.length < 3) { let p; for (let k = 0; k < 9; k++) { p = { x: rnd(-2.3, 2.3), z: rnd(AZ0 + .4, AZ1 - .4) }; cale('pistolets', p); if (Math.hypot(p.x, p.z - AC) < m.r - .3) break; } m.c.push([++m.id, Math.random() * 4 | 0, +p.x.toFixed(2), +p.z.toFixed(2), .9, 0]); } }
      if (t > 24) { if (m.r === 9) { m.r = 4.3; S.dit('zone', {}, 'choc', 1); S.ev(['zone']); } m.r = Math.max(1, m.r - dt * .19); } return ALL.filter(i => m.v[i] > 0).length <= 1;
    },
    bot(S, i, dt) {
      const m = S.mg, b = S.bot[i] ||= { t: rnd(.2, .8), va: 1, x: rnd(-2, 2), z: rnd(-3, 1) }; if (m.v[i] <= 0) return; b.t -= dt; const dehors = Math.hypot(m.x[i], m.z[i] - AC) > m.r - .3;
      if (b.t < 0 || (dehors && !b.va)) { b.va = !b.va || dehors ? 1 : 0; b.t = b.va ? rnd(.4, 1) : rnd(.6, 1.5); if (b.va) { const c = m.c[0]; if (dehors) { b.x = rnd(-.6, .6); b.z = AC + rnd(-.8, .8); } else if (c && Math.random() < .6) { b.x = c[2]; b.z = c[3]; } else { b.x = rnd(-AX, AX); b.z = rnd(AZ0, AZ1); } } } if (b.va) vaVers(S, i, b.x, b.z, this.vitesse(S, i) * .9 * dt);
    },
    fin(S) { const m = S.mg; return classement(ALL.map(i => m.v[i] > 0 ? 10 + m.v[i] : m.o[i])); },
  },

  sumo: {
    nom: 'Sumo de comptoir', court: 'SUMO', mode: 'ffa', duree: 40, vif: true, pousse: true,
    regle: () => 'Glisse pour avancer, relâche pour CHARGER ! Pousse les autres hors de la table, elle rétrécit.',
    init(S) { const m = S.mg = { x: [0, 0, 0, 0], z: [0, 0, 0, 0], v: [1, 1, 1, 1], vx: [0, 0, 0, 0], vz: [0, 0, 0, 0], ch: [0, 0, 0, 0], o: [0, 0, 0, 0], ko: 0, r: 2.75 }; shuffle(ALL).forEach((i, k) => { m.x[i] = Math.sin(k * Math.PI / 2 + .78) * 1.7; m.z[i] = AC + Math.cos(k * Math.PI / 2 + .78) * 1.7; }); S.bot = {}; },
    entree(S, i, c) { if (S.mg.v[i]) this.manche(S, i, +c[4] || 0, +c[5] || 0); },
    manche(S, i, x, z) {
      const m = S.mg, b = S.bot['s' + i] ||= { x: 0, z: 0, lx: 0, lz: -1 }, d = Math.hypot(x, z); if (d > 1) { x /= d; z /= d; } if (d > .3) { b.lx = x / Math.min(d, 1); b.lz = z / Math.min(d, 1); }
      if (d < .1 && Math.hypot(b.x, b.z) > .3 && m.ch[i] <= 0) { m.vx[i] += b.lx * 4.4; m.vz[i] += b.lz * 4.4; m.ch[i] = 1.6; S.ev(['charge', i]); } b.x = x; b.z = z;
    },
    tick(S, dt) {
      const m = S.mg, vifs = ALL.filter(i => m.v[i]); m.r = Math.max(.75, m.r - dt * (m.r > 2 ? .045 : .062)); for (const i of vifs) { const b = S.bot['s' + i] || { x: 0, z: 0 }; m.ch[i] = Math.max(0, m.ch[i] - dt); const f = Math.exp(-3.1 * dt); m.vx[i] = (m.vx[i] + b.x * 7.5 * dt) * f; m.vz[i] = (m.vz[i] + b.z * 7.5 * dt) * f; m.x[i] += m.vx[i] * dt; m.z[i] += m.vz[i] * dt; }
      for (const i of vifs) for (const k of vifs) if (k > i) { let dx = m.x[k] - m.x[i], dz = m.z[k] - m.z[i]; const d = Math.hypot(dx, dz) || .01; if (d > .86) continue; dx /= d; dz /= d; const e = (.86 - d) / 2; m.x[i] -= dx * e; m.z[i] -= dz * e; m.x[k] += dx * e; m.z[k] += dz * e; const v = (m.vx[i] - m.vx[k]) * dx + (m.vz[i] - m.vz[k]) * dz; if (v > 0) { const ci = m.ch[i] > 1.1, ck = m.ch[k] > 1.1, p = v * .7 + .5, wi = ci && !ck ? .35 : ck && !ci ? 1.5 : 1, wk = 2 - wi < .6 ? .35 : ck && !ci ? .35 : ci && !ck ? 1.5 : 1; m.vx[i] -= dx * p * wi; m.vz[i] -= dz * p * wi; m.vx[k] += dx * p * wk; m.vz[k] += dz * p * wk; if (v > 1.6) S.ev(['choc', i, (m.x[i] + m.x[k]) / 2, (m.z[i] + m.z[k]) / 2]); S.bot['d' + i] = [k, S.clock]; S.bot['d' + k] = [i, S.clock]; } }
      for (const i of vifs) if (Math.hypot(m.x[i], m.z[i] - AC) > m.r + .1) { m.v[i] = 0; m.o[i] = ++m.ko; S.ev(['chute', i]); const der = S.bot['d' + i], par = der && S.clock - der[1] < 2.5 ? der[0] : undefined; S.dit(par !== undefined ? 'chute' : 'seulchute', { a: i, b: par ?? i }, 'rire', 1); } return ALL.filter(i => m.v[i]).length <= 1;
    },
    bot(S, i, dt) {
      const m = S.mg, b = S.bot[i] ||= { t: rnd(.3, 1), x: 0, z: 0 }; if (!m.v[i]) return; b.t -= dt; const bord = Math.hypot(m.x[i], m.z[i] - AC) / m.r;
      if (b.t < 0) { b.t = rnd(.25, .6); if (bord > .72) { b.x = -m.x[i]; b.z = AC - m.z[i]; } else { const c = others(i).filter(k => m.v[k]).sort((p, q) => Math.hypot(m.x[p] - m.x[i], m.z[p] - m.z[i]) - Math.hypot(m.x[q] - m.x[i], m.z[q] - m.z[i]))[0]; if (c === undefined) return; b.x = m.x[c] - m.x[i]; b.z = m.z[c] - m.z[i]; if (m.ch[i] <= 0 && Math.hypot(b.x, b.z) < 1.5 && Math.random() < .5) { this.manche(S, i, b.x, b.z); this.manche(S, i, 0, 0); b.x = b.z = 0; b.t = .35; } } const d = Math.hypot(b.x, b.z) || 1; b.x *= .75 / d; b.z *= .75 / d; } const q = S.bot['s' + i]; if (b.x || b.z || !q) this.manche(S, i, b.x, b.z); else { q.x = q.z = 0; }
    },
    fin: S => classement(ALL.map(i => S.mg.v[i] ? 10 : S.mg.o[i])),
  },

  corde: {
    nom: 'Tir à la corde', court: 'CORDE', mode: 'duo', duree: 20, vif: true,
    regle: () => 'Martèle le gros bouton le plus vite possible !',
    init(S) { S.mg = { n: [0, 0, 0, 0], p: 0, u: [0, 0, 0, 0], a: 0 }; S.bot = {}; },
    entree(S, i, c) { const m = S.mg, n = c[2] | 0, max = m.u[i] + 3; if (n > m.n[i]) { const d = Math.min(n - m.n[i], Math.max(0, max)); m.n[i] = n; this.tire(S, i, d); } },
    tire(S, i, d) { const m = S.mg; m.u[i] -= d; m.p += (S.eq[i] ? 1 : -1) * d * .019; S.j[i].s.tape += d; },
    tick(S, dt) { const m = S.mg; for (const i of ALL) m.u[i] = Math.min(4, m.u[i] + 15 * dt); m.a += dt; if (m.a > 5) { m.a = 0; const t = m.p < 0 ? 0 : 1; if (Math.abs(m.p) > .2) S.dit('mene', { t: 'Les ' + EQUIPES[t], u: EQUIPES[t] }, 'fou', 1); else S.dit('serre', {}, 'choc', 1); } return Math.abs(m.p) >= 1; },
    bot(S, i, dt) { const b = S.bot[i] ||= { n: S.mg.n[i], v: rnd(5, 7.5) }; b.n += b.v * dt * rnd(.6, 1.4); const n = Math.floor(b.n); if (n > S.mg.n[i]) this.entree(S, i, [0, 0, n]); },
    fin(S) { const m = S.mg, g = m.p < 0 ? 0 : 1; if (!m.p) return egalite(); return duo(S, g, Math.abs(m.p) >= 1 ? 3 : Math.abs(m.p) > .35 ? 2 : 1); },
  },

  telepathie: {
    nom: 'Télépathie', court: 'TÉLÉPATHIE', mode: 'duo', duree: 70,
    regle: () => 'Réponds la même chose que ton équipier. Interdit de parler ou de faire des signes !',
    init(S) { S.mg = { n: 0, pts: [0, 0] }; this.question(S); },
    question(S) { const m = S.mg; m.q = TELEPATHIE[fresh(S, 't', TELEPATHIE)]; m.r = [-1, -1, -1, -1]; m.e = 'choix'; m.t = 8; S.bot = {}; },
    action(S, i, a) { const m = S.mg, n = a.n | 0; if (a.k === 'r' && m.e === 'choix' && m.r[i] < 0 && n >= 0 && n < 4) { m.r[i] = n; S.ev(['urne', i]); } },
    tick(S, dt) {
      const m = S.mg; m.t -= dt; if (m.e === 'choix' && m.r.every(v => v >= 0)) m.t = Math.min(m.t, .4); if (m.t > 0) return;
      if (m.e === 'choix') { m.ok = [0, 1].map(t => { const [a, b] = ALL.filter(i => S.eq[i] === t); return m.r[a] >= 0 && m.r[a] === m.r[b] ? 1 : 0; }); m.pts = m.pts.map((p, t) => p + m.ok[t]); m.e = 'bilan'; m.t = 3.6; const t = m.ok[0] === m.ok[1] ? m.n % 2 : m.ok[0] ? 0 : 1, bon = m.ok[t], [a, b] = ALL.filter(i => S.eq[i] === t); S.ev(['accord', ...m.ok]); S.dit(bon ? 'pareil' : 'different', { a, b }, bon ? 'fou' : 'rire', 1); }
      else { if (++m.n >= 4) return true; this.question(S); }
    },
    bot(S, i, dt) { const m = S.mg, b = S.bot[i] ||= { t: rnd(1, 4.5) }; if (m.e === 'choix' && m.r[i] < 0 && (b.t -= dt) < 0) this.action(S, i, { k: 'r', n: Math.random() < .55 ? 0 : Math.random() * 4 | 0 }); },
    fin(S) { const [a, b] = S.mg.pts; return a === b ? egalite() : duo(S, a > b ? 0 : 1, Math.min(3, Math.abs(a - b))); },
  },
  braquage: {
    nom: 'Le braquage', court: 'BRAQUAGE', mode: 'duo', duree: 40, vif: true,
    regle: () => 'Vole les fûts d\'en face et ramène-les dans ton camp. Touche un voleur : il lâche tout !',
    init(S) { const m = S.mg = { x: [0, 0, 0, 0], z: [0, 0, 0, 0], v: [1, 1, 1, 1], et: [0, 0, 0, 0], f: [], s: [3, 3] }; [0, 1].forEach(t => { ALL.filter(i => S.eq[i] === t).forEach((i, k) => { m.x[i] = k ? .45 : -.45; m.z[i] = t ? AZ0 + 1.5 : AZ1 - 1.5; }); for (let k = 0; k < 3; k++) m.f.push([(k - 1) * 1.5, CAMPS[t], -1, 0]); }); S.bot = {}; },
    vitesse: (S, i) => S.mg.et[i] > 0 ? 0 : S.mg.f.some(f => f[2] === i) ? 2.6 : 3.3,
    entree(S, i, c) { if (!(S.mg.et[i] > 0)) place(S, i, c); },
    camp: z => Math.abs(z - CAMPS[0]) < .85 ? 0 : Math.abs(z - CAMPS[1]) < .85 ? 1 : -1,
    tick(S, dt) {
      const m = S.mg; for (const i of ALL) m.et[i] = Math.max(0, m.et[i] - dt); for (const f of m.f) f[3] = Math.max(0, f[3] - dt);
      for (const f of m.f) { if (f[2] >= 0) { const i = f[2]; f[0] = m.x[i]; f[1] = m.z[i]; if (this.camp(f[1]) === S.eq[i]) { f[2] = -1; f[3] = .3; f[1] = CAMPS[S.eq[i]]; for (let k = 0; k < 6 && m.f.some(g => g !== f && g[2] < 0 && Math.hypot(g[0] - f[0], g[1] - f[1]) < .6); k++) f[0] = rnd(-2.2, 2.2); S.j[i].s.vol++; S.ev(['butin', i]); if (Math.random() < .6) S.dit('butin', { a: i }, 'fou', 1); } continue; }
        for (const i of ALL) if (!f[3] && !(m.et[i] > 0) && !m.f.some(g => g[2] === i) && this.camp(f[1]) !== S.eq[i] && Math.hypot(m.x[i] - f[0], m.z[i] - f[1]) < .62) { f[2] = i; S.ev(['prend', i]); break; } }
      for (const f of m.f) if (f[2] >= 0) for (const k of ALL) if (f[2] >= 0 && S.eq[k] !== S.eq[f[2]] && !(m.et[k] > 0) && Math.hypot(m.x[k] - m.x[f[2]], m.z[k] - m.z[f[2]]) < .72) { const i = f[2]; f[2] = -1; f[3] = .8; m.et[i] = 1; S.ev(['lache', i, k]); S.dit('lache', { a: i, b: k }, 'rire', 1); }
      m.s = [0, 1].map(t => m.f.filter(f => f[2] < 0 && this.camp(f[1]) === t).length); return m.s.includes(6);
    },
    bot(S, i, dt) {
      const m = S.mg, b = S.bot[i] ||= { t: 0, x: 0, z: 0, d: Math.random() < .5 }; if (m.et[i] > 0) return; b.t -= dt; const t = S.eq[i], charge = m.f.some(f => f[2] === i);
      if (b.t < 0) { b.t = rnd(.2, .5); const vol = m.f.find(f => f[2] >= 0 && S.eq[f[2]] !== t); if (charge) { b.x = clamp(m.x[i] + rnd(-1, 1), -2.2, 2.2); b.z = CAMPS[t]; } else if (vol && (b.d || Math.random() < .3)) { b.x = vol[0]; b.z = vol[1]; } else { const l = m.f.filter(f => f[2] < 0 && this.camp(f[1]) !== t).sort((p, q) => Math.hypot(p[0] - m.x[i], p[1] - m.z[i]) - Math.hypot(q[0] - m.x[i], q[1] - m.z[i])); if (l[0]) { b.x = l[0][0]; b.z = l[0][1]; } else { b.x = rnd(-2, 2); b.z = AC; } } } vaVers(S, i, b.x, b.z, this.vitesse(S, i) * .9 * dt);
    },
    fin(S) { const [a, b] = S.mg.s; return a === b ? egalite() : duo(S, a > b ? 0 : 1, clamp(Math.ceil(Math.abs(a - b) / 2), 1, 3)); },
  },
};
const egalite = () => ({ perd: { 0: 1, 1: 1, 2: 1, 3: 1 }, gagne: [], egal: 1 }), duo = (S, g, n) => ({ perd: Object.fromEntries(ALL.filter(i => S.eq[i] !== g).map(i => [i, n])), gagne: ALL.filter(i => S.eq[i] === g), net: n === 3 });
// Le premier gagne, le dernier boit 2, l'avant-dernier 1. À égalité partout, tout le monde boit 1.
function classement(p) { const h = Math.max(...p), b = Math.min(...p); if (h === b) return egalite(); const perd = {}, bas = ALL.filter(i => p[i] === b), rang = [...ALL].sort((x, y) => p[x] - p[y]); bas.forEach(i => { perd[i] = 2; }); if (bas.length === 1 && p[rang[1]] < h && p[rang[1]] < p[rang[2]]) perd[rang[1]] = 1; return { perd, gagne: ALL.filter(i => p[i] === h), net: ALL.filter(i => p[i] === h).length === 1 }; }
export const LISTE = Object.keys(JEUX);
