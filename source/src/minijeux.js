// Les règles des mini-jeux, sans affichage. S.mg est l'état du mini-jeu : du JSON simple,
// envoyé tel quel aux autres téléphones. Seul le téléphone hôte exécute ces fonctions.
// fin(S) rend { perd: { joueur: gorgées }, gagne: [joueurs], net, v, lb } ; v = scores du classement, lb = leur texte ; net = victoire écrasante.
import { FAUX, VRAI, VOTES, TELEPATHIE, EQUIPES } from './textes.js'; import { ALIMENTS, pose, part, vise } from './apero.js'; import { SCENES } from './affiches.js';
export const rnd = (a, b) => a + Math.random() * (b - a), pick = l => l[Math.random() * l.length | 0], shuffle = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [l[i], l[j]] = [l[j], l[i]]; } return l; };
const ALL = [0, 1, 2, 3], clamp = (v, a, b) => Math.max(a, Math.min(b, v)), others = i => ALL.filter(j => j !== i), fresh = (S, k, list) => { const u = S.vu[k] ||= []; if (u.length >= list.length) u.length = 0; let n; do n = Math.random() * list.length | 0; while (u.includes(n)); u.push(n); return n; };
export const MODES = { solo: '1 contre 3', ffa: 'Chacun pour soi', duo: '2 contre 2' };
// Terrain des tartes : x de -TX à TX, z de TZ0 (fond) à TZ1.
export const TX = 2.3, TZ0 = -3.6, TZ1 = .9, TV = 3.6, VOL = .78, RAYON = 1.045, COFFRES = ['à gauche', 'au milieu', 'à droite'];
// Arène commune aux pistolets et au cache-cache. PLOTS : obstacles ronds [x, z, rayon].
export const AX = 2.65, AZ0 = -4.3, AZ1 = 2.3, AC = -1, PLOTS = { pistolets: [[-1.4, -2.7, .5], [1.4, -2.7, .5], [-1.4, .7, .5], [1.4, .7, .5], [0, -1, .5]], aveugle: [[-1.75, -1.1, .55], [1.6, -2.7, .6], [1.5, .9, .55]], videur: [[0, -.4, .45]] }, PORTES = [-1.15, 1.15], BONUS = ['Vie', 'Rafale', 'Vitesse', 'Bouclier'], BV = 5.2;
// Bouchons : chaque équipe a sa pyramide au fond de son couloir. Rang r : 0 en bas, 4 coupes, puis 3, 2, 1.
// Un tir est décrit par son point d'arrivée dans le plan de la pyramide ; BT = durée du vol.
export const BT = .6, BY = 1.1, BPX = 1.5, COUPES = [4, 3, 2, 1].flatMap((n, r) => Array.from({ length: n }, (_, c) => ({ r, c, x: (c - (n - 1) / 2) * .52, y: 1.05 + r * .55 })));
COUPES.forEach(o => { o.sous = o.r ? [o.c, o.c + 1].map(c => COUPES.findIndex(q => q.r === o.r - 1 && q.c === c)) : []; });
export const NC = COUPES.length, PLEIN = 2 ** NC - 1;
export const reste = m => { let n = 0; for (; m; m &= m - 1) n++; return n; };
// Calcul numéro n de la partie : la même suite pour les deux équipes, de plus en plus corsée. Rend [texte, quatre choix, bonne réponse].
export function calcul(graine, n) {
  let g = (graine * 7919 + n * 104729 + 13) >>> 0; const R = () => { g = (g + 0x6d2b79f5) >>> 0; let t = g; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }, E = (a, b) => a + Math.floor(R() * (b - a + 1)), k = R(); let t, v;
  if (n < 3) { if (k < .5) { const a = E(6, 19), b = E(4, 15); t = `${a} + ${b}`; v = a + b; } else { const a = E(3, 9), b = E(2, 5); t = `${a} × ${b}`; v = a * b; } }
  else if (k < .3) { const a = E(18, 69), b = E(13, 39); t = `${a} + ${b}`; v = a + b; } else if (k < .55) { const b = E(8, 29), a = b + E(7, 48); t = `${a} − ${b}`; v = a - b; } else if (k < .85 || n < 7) { const a = E(3, 9), b = E(4, 9); t = `${a} × ${b}`; v = a * b; } else { const a = E(3, 8), b = E(3, 8), c = E(2, 9); t = `${a} × ${b} + ${c}`; v = a * b + c; }
  const c = [v], p = [1, -1, 2, -2, 10, -10, 3, -3]; while (c.length < 4) { const q = v + p[E(0, 7)]; if (q > 0 && !c.includes(q)) c.push(q); } for (let i = 3; i; i--) { const j = E(0, i); [c[i], c[j]] = [c[j], c[i]]; } return [t, c, v];
}
// Babyfoot : centre de la table, demi-largeur, demi-longueur, demi-but, et place des trois figurines d'un attaquant.
export const BZ = -1, BX = 2.5, BL = 3.05, BUT = .95, ECARTS = [-1.5, 0, 1.5];
const TERRAIN = { tartes: [TX, TZ0, TZ1], pistolets: [AX, AZ0, AZ1], aveugle: [AX, AZ0, AZ1], videur: [AX, -3.95, AZ1] };
// Garde un point dans le terrain et hors des obstacles. Même calcul sur l'hôte et sur le téléphone du joueur.
export function cale(jeu, p) { const [X, a, b] = TERRAIN[jeu]; for (const [x, z, r] of PLOTS[jeu] || []) { const dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz), R = r + .34; if (d < R) { const k = d > .001 ? R / d : 1; p.x = x + (d > .001 ? dx * k : R); p.z = z + dz * k; } } p.x = clamp(p.x, -X, X); p.z = clamp(p.z, a, b); return p; }
// Tartes : ceux qui esquivent se heurtent. Chacun est repoussé moins vite qu'il ne court : on peut gêner et pousser,
// mais en insistant on finit toujours par passer, même coincé dans un coin.
export function heurte(S, i, p, dt) { const m = S.mg; for (const k of others(S.seul)) { if (k === i || !m.v[k]) continue; let dx = p.x - m.x[k], dz = p.z - m.z[k]; const d = Math.hypot(dx, dz), e = .98 - d; if (e <= 0) continue; if (d < .01) { dx = i < k ? -1 : 1; dz = 0; } else { dx /= d; dz /= d; } const v = Math.min(2.7, e * 12.6) * dt; p.x += dx * v; p.z += dz * v; } return cale(S.jeu, p); }
const place = (S, i, c) => { const m = S.mg, p = cale(S.jeu, { x: +c[0] || 0, z: +c[1] || 0 }); m.x[i] = p.x; m.z[i] = p.z; };
const vaVers = (S, i, x, z, v) => { const m = S.mg, dx = x - m.x[i], dz = z - m.z[i], d = Math.hypot(dx, dz); if (d > .06) place(S, i, [m.x[i] + dx / d * Math.min(d, v), m.z[i] + dz / d * Math.min(d, v)]); return d; };
const libre = (jeu, x1, z1, x2, z2) => PLOTS[jeu].every(([x, z, r]) => { const dx = x2 - x1, dz = z2 - z1, t = clamp(((x - x1) * dx + (z - z1) * dz) / (dx * dx + dz * dz || 1), 0, 1); return Math.hypot(x1 + dx * t - x, z1 + dz * t - z) > r + .08; });

export const JEUX = {
  // cd : le lanceur attend une demi-seconde au départ, puis entre deux tartes (0,08 s de tolérance).
  tartes: {
    nom: 'Tarte dans ta face', court: 'TARTES', mode: 'solo', duree: 25, vif: true,
    regle: (S, i) => i === S.seul ? 'Touche l\'écran là où la tarte doit tomber. Deux tartes par victime !' : 'Glisse ton doigt pour courir. Bloque les autres, évite les ronds rouges : deux tartes et tu sors !',
    init(S) { const m = { x: [0, 0, 0, 0], z: [3.6, 0, 0, 0], v: [2, 2, 2, 2], p: [], cd: .54, id: 0, lance: 0, plouf: 0 }; others(S.seul).forEach((i, k) => { m.x[i] = (k - 1) * 1.5; m.z[i] = -1.4; }); m.z[S.seul] = 3.6; S.mg = m; S.bot = {}; },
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
      const dx = b.x - m.x[i], dz = b.z - m.z[i], d = Math.hypot(dx, dz), v = Math.min(d, 2.88 * dt); const p = heurte(S, i, { x: m.x[i] + (d > .02 ? dx / d * v : 0), z: m.z[i] + (d > .02 ? dz / d * v : 0) }, dt); this.entree(S, i, [p.x, p.z]);
    },
    fin: S => seulContre(S, i => !S.mg.v[i]),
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
    fin: S => seulContre(S, i => S.mg.c[i] === S.mg.b),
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
    fin: S => seulContre(S, i => !S.mg.v[i]),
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
    fin: S => seulContre(S, i => S.mg.v[i]), // v : encore dehors à la fin
  },

  // 1, 2, 3, soleil au comptoir. b : ce que fait le barman ; d : part de la pinte bue ; l : hauteur du verre (0 posé, 1 à la bouche).
  soleil: {
    nom: '1, 2, 3, barman !', court: '1, 2, 3', mode: 'solo', duree: 40, vif: true, PINTE: 9.75, ALERTE: .5, ATTENTE: 2, LIBRES: 3,
    regle: (S, i) => i === S.seul ? 'Tu es le barman, de dos. Retourne-toi pour surprendre ceux qui boivent, et feinte autant que tu veux !' : 'Garde appuyé pour boire dans le dos du barman. Relâche avant qu\'il se retourne ! Finis ta pinte pour gagner.',
    init(S) { S.mg = { b: 'dos', t: 0, c: 0, n: 0, d: [0, 0, 0, 0], l: [0, 0, 0, 0], h: [0, 0, 0, 0], v: [1, 1, 1, 1], g: 0 }; S.bot = {}; },
    entree(S, i, c) { if (i !== S.seul) S.mg.h[i] = c[2] ? 1 : 0; },
    // ALERTE : le temps du « Attention… », le même pour la feinte : les clients doivent deviner.
    // LIBRES : les premiers retournements (m.n) sont sans délai ; ensuite, ATTENTE (m.c) entre deux. La feinte n'attend jamais, et le barman peut se retourner en pleine feinte.
    action(S, i, a) { const m = S.mg; if (a.k !== 'r' || i !== S.seul || (m.b !== 'dos' && m.b !== 'feinte') || (!a.f && m.c > 0)) return; m.b = a.f ? 'feinte' : 'tourne'; m.t = this.ALERTE; S.ev(['tourne']); },
    tick(S, dt) {
      const m = S.mg, o = others(S.seul); m.t = Math.max(0, m.t - dt); m.c = Math.max(0, m.c - dt); if (m.t <= 0 && m.b !== 'dos') { const b = m.b; m.b = b === 'tourne' ? 'regarde' : 'dos'; m.t = b === 'tourne' ? 1.5 : 0; if (b === 'regarde' && ++m.n >= this.LIBRES) m.c = this.ATTENTE; if (m.b === 'regarde') { m.g = .12; S.ev(['regarde']); } }
      if (m.b === 'regarde') m.g = Math.max(0, m.g - dt);
      for (const i of o) { if (!m.v[i] || m.d[i] >= 1) { m.l[i] = 0; continue; } m.l[i] = +clamp(m.l[i] + (m.h[i] ? dt / .2 : -dt / .13), 0, 1).toFixed(2);
        if (m.b === 'regarde' && !m.g && m.l[i] > .35) { m.v[i] = 0; S.j[i].s.pris++; S.ev(['chope', i]); S.dit('chope', { a: i, b: S.seul }, 'rire', 1); } else if (m.l[i] >= 1) { m.d[i] = Math.min(1, +(m.d[i] + dt / this.PINTE).toFixed(4)); if (m.d[i] >= 1) { S.ev(['vide', i]); S.dit('vide', { a: i, b: S.seul }, 'fou', 1); } } }
      return o.every(i => !m.v[i] || m.d[i] >= 1);
    },
    bot(S, i, dt) {
      const m = S.mg, b = S.bot[i] ||= { t: rnd(.3, 1.5), b: '' };
      if (i === S.seul) { if (m.b !== 'dos') { b.t = m.b === 'feinte' ? rnd(.2, 1.6) : rnd(.7, 3.8); return; } if ((b.t -= dt) < 0) this.action(S, i, { k: 'r', f: m.c > 0 || Math.random() < .3 ? 1 : 0 }); return; }
      if (b.b !== m.b) { b.b = m.b; b.t = m.b === 'dos' ? rnd(.15, .7) : rnd(.24, .68); } if ((b.t -= dt) < 0) m.h[i] = m.b === 'dos' ? 1 : 0;
    },
    fin: S => seulContre(S, i => !S.mg.v[i]),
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
    regle: () => 'Garde le doigt appuyé pour verser, lâche pile sur le trait. Trois pintes : le plus gros écart au total perd, et si ça déborde, tu bois !',
    init(S) { S.mg = { n: 0, ec: [0, 0, 0, 0], deb: [0, 0, 0, 0] }; this.pinte(S); },
    // c : le trait à atteindre ; d : secondes pour remplir la pinte ; o : chope opaque, on ne voit que le fond.
    pinte(S) { const m = S.mg; m.v = [null, null, null, null]; m.c = +rnd(.6, .9).toFixed(3); m.d = [3.4, 2, 2.8][m.n]; m.o = m.n === 2 ? 1 : 0; m.e = 'verse'; m.t = 10; m.der = null; S.bot = {}; },
    // Chaque téléphone mesure lui-même ce qu'il a versé : la connexion ne compte pas.
    action(S, i, a) { const m = S.mg, v = +a.v; if (a.k !== 'p' || a.n !== m.n || m.e !== 'verse' || m.v[i] !== null || !(v >= 0)) return; m.v[i] = Math.min(1, v); if (v >= 1) { m.deb[i]++; S.j[i].s.deb++; S.ev(['deborde', i]); S.dit('deborde', { a: i }, 'rire', 1); } else S.ev(['pose', i]); },
    // ec : écarts cumulés, en % de la pinte. Une pinte qui déborde compte DEBORDE, une pinte vide compte tout le trait.
    DEBORDE: .5, ecart(m, i) { return m.v[i] >= 1 ? this.DEBORDE : Math.abs(m.v[i] - m.c); },
    tick(S, dt) {
      const m = S.mg; m.t -= dt; if (m.e === 'verse' && m.v.every(v => v !== null)) m.t = Math.min(m.t, .7); if (m.t > 0) return;
      if (m.e === 'verse') { m.v = m.v.map(v => v ?? 0); m.der = [...ALL].sort((a, b) => this.ecart(m, a) - this.ecart(m, b)); ALL.forEach(i => { m.ec[i] = +(m.ec[i] + this.ecart(m, i) * 100).toFixed(1); }); m.e = 'bilan'; m.t = 4; const g = m.der[0]; S.ev(['tournee', g]); if (this.ecart(m, g) < .012) S.dit('parfaite', { a: g }, 'fou', 1); }
      else { if (++m.n >= 3) return true; this.pinte(S); }
    },
    bot(S, i, dt) { const m = S.mg, b = S.bot[i] ||= { t: rnd(.8, 3) + m.c * m.d, v: m.c + (rnd(-1, 1) + rnd(-1, 1)) * [.07, .1, .13][m.n] }; if (m.e === 'verse' && m.v[i] === null && (b.t -= dt) < 0) this.action(S, i, { k: 'p', n: m.n, v: Math.max(.05, b.v) }); },
    fin(S) { const m = S.mg, R = parEcart(m.ec); ALL.forEach(i => { if (m.deb[i]) R.perd[i] = Math.min(3, (R.perd[i] || 0) + m.deb[i]); }); return R; },
  },

  coupe: {
    nom: 'La planche apéro', court: 'APÉRO', mode: 'ffa', duree: 55,
    regle: () => 'Glisse le couteau, puis coupe ! La part de GAUCHE doit faire pile le pourcentage demandé. Trois planches : le plus gros écart au total perd !',
    init(S) { S.mg = { n: 0, ec: [0, 0, 0, 0] }; this.planche(S); },
    // f : l'aliment ; a : son inclinaison ; c : le pourcentage demandé ; k : où chacun a coupé ; v : la part obtenue.
    planche(S) { const m = S.mg; m.f = fresh(S, 'c', ALIMENTS); m.a = +rnd(-ALIMENTS[m.f].a, ALIMENTS[m.f].a).toFixed(3); do m.c = Math.round(rnd(22, 78)); while (Math.abs(m.c - 50) < 3); m.k = [null, null, null, null]; m.v = [null, null, null, null]; m.e = 'coupe'; m.T = m.t = [14, 11, 9][m.n]; m.der = null; S.bot = {}; },
    action(S, i, a) { const m = S.mg, x = +a.x; if (a.k !== 'c' || a.n !== m.n || m.e !== 'coupe' || m.k[i] !== null || !(x >= 0 && x <= 640)) return; m.k[i] = +x.toFixed(1); m.v[i] = +part(pose(m.f, m.a), x).toFixed(1); S.ev(['tranche', i]); },
    // ec : écarts cumulés, en %. Ne pas couper compte plus que la pire des découpes.
    ecart: (m, i) => m.v[i] === null ? 80 : Math.abs(m.v[i] - m.c),
    tick(S, dt) {
      const m = S.mg; m.t -= dt; if (m.e === 'coupe' && m.v.every(v => v !== null)) m.t = Math.min(m.t, 1.8); if (m.t > 0) return;
      if (m.e === 'coupe') { m.der = [...ALL].sort((a, b) => this.ecart(m, a) - this.ecart(m, b)); ALL.forEach(i => { m.ec[i] = +(m.ec[i] + this.ecart(m, i)).toFixed(1); }); m.e = 'bilan'; m.t = 4.5; const g = m.der[0], q = m.der[3]; S.ev(['tournee', g]); if (this.ecart(m, g) < 1) S.dit('tranche', { a: g }, 'fou', 1); else if (m.v[q] !== null && this.ecart(m, q) > 14) S.dit('boucher', { a: q }, 'rire', 1); }
      else { if (++m.n >= 3) return true; this.planche(S); }
    },
    bot(S, i, dt) { const m = S.mg, b = S.bot[i] ||= { t: rnd(2.5, 6) }; if (m.e === 'coupe' && m.k[i] === null && (b.t -= dt) < 0) this.action(S, i, { k: 'c', n: m.n, x: vise(pose(m.f, m.a), clamp(m.c + (rnd(-1, 1) + rnd(-1, 1)) * 9, 5, 95)) }); },
    fin: S => parEcart(S.mg.ec),
  },

  chrono: {
    nom: 'Le chrono invisible', court: 'CHRONO', mode: 'ffa', duree: 80, direct: true, // direct : pas de « 3, 2, 1 » avant le jeu, chaque manche a déjà le sien ; duree : assez pour finir les trois manches, même si personne n'appuie
    regle: () => 'On te donne un temps. Le chrono part, puis disparaît après 1 seconde ! Appuie quand tu penses que le temps est atteint. Trois manches, et le dernier boit 2 gorgées.',
    init(S) { S.mg = { n: 0, ec: [0, 0, 0, 0] }; this.temps(S); },
    // c : le temps à deviner ; k : ce que chacun a mesuré ; ec : écarts cumulés, en secondes. MAX : au-delà de c, c'est trop tard.
    MAX: 6,
    temps(S) { const m = S.mg; m.c = [pick([4, 5, 6]), pick([7, 8, 9, 10]), pick([3.5, 6.5, 8.5, 11])][m.n]; m.k = [null, null, null, null]; m.e = 'annonce'; m.t = 4; m.der = null; S.bot = {}; },
    // Chaque téléphone mesure lui-même : la connexion ne compte pas. Aucun événement : les autres ne doivent rien deviner.
    action(S, i, a) { const m = S.mg, v = +a.v; if (a.k !== 't' || a.n !== m.n || m.e !== 'court' || m.k[i] !== null || !(v >= 0)) return; m.k[i] = +Math.min(m.c + this.MAX, v).toFixed(2); },
    ecart: (m, i) => +Math.abs(m.k[i] - m.c).toFixed(2),
    tick(S, dt) {
      const m = S.mg; m.t -= dt; if (m.e === 'court' && m.k.every(v => v !== null)) m.t = Math.min(m.t, .8); if (m.t > 0) return;
      if (m.e === 'annonce') { m.e = 'court'; m.t = m.c + this.MAX; }
      else if (m.e === 'court') { m.k = m.k.map(v => v ?? m.c + this.MAX); ALL.forEach(i => { m.ec[i] = +(m.ec[i] + this.ecart(m, i)).toFixed(2); }); m.der = [...ALL].sort((a, b) => this.ecart(m, a) - this.ecart(m, b)); m.e = 'bilan'; m.t = 4.2; const g = m.der[0], q = m.der[3]; S.ev(['tournee', g]); if (this.ecart(m, g) <= .1) S.dit('pilepoil', { a: g }, 'fou', 1); else if (this.ecart(m, q) > 2) S.dit('horloge', { a: q }, 'rire', 1); }
      else { if (++m.n >= 3) return true; this.temps(S); }
    },
    bot(S, i) { const m = S.mg; if (m.e !== 'court' || m.k[i] !== null) return; const b = S.bot[i] ||= { v: Math.max(.5, m.c * (1 + (rnd(-1, 1) + rnd(-1, 1)) * .13)) }; if (m.c + this.MAX - m.t >= b.v) this.action(S, i, { k: 't', n: m.n, v: b.v }); },
    fin(S) { const e = S.mg.ec, pire = Math.max(...e), top = Math.min(...e), R = pire === top ? egalite() : { perd: Object.fromEntries(ALL.filter(i => e[i] === pire).map(i => [i, 2])), gagne: ALL.filter(i => e[i] === top), net: 1 }; return { ...R, v: e.map(x => -x), lb: e.map(x => x.toFixed(2).replace('.', ',') + ' s') }; },
  },

  differences: {
    nom: 'Les 7 différences', court: '7 DIFF', mode: 'ffa', duree: 30,
    regle: () => 'Deux affiches, 7 différences, 20 secondes. Touche-les avant les autres : une différence trouvée est prise ! Le dernier boit 2 gorgées.',
    // s : la scène ; d : les 7 détails modifiés, les mêmes pour tous ; q : qui a trouvé chacun.
    init(S) { const s = fresh(S, 'a', SCENES); S.mg = { s, d: shuffle(SCENES[s].e.map((_, i) => i)).slice(0, 7), q: Array(7).fill(null), pts: [0, 0, 0, 0], e: 'cherche', t: 20 }; S.bot = {}; },
    action(S, i, a) { const m = S.mg, k = m.d.indexOf(a.n | 0); if (a.k !== 'd' || m.e !== 'cherche' || k < 0 || m.q[k] !== null) return; m.q[k] = i; m.pts[i]++; S.ev(['trouve', i, m.d[k]]); if (m.q.every(q => q !== null)) S.dit('sept', {}, 'fou', 1); },
    tick(S, dt) { const m = S.mg; m.t -= dt; if (m.e === 'cherche') { if (m.t <= 0 || m.q.every(q => q !== null)) { m.e = 'bilan'; m.t = 3.5; } } else if (m.t <= 0) return true; },
    bot(S, i, dt) { const m = S.mg, b = S.bot[i] ||= { t: rnd(3, 11) }; if (m.e !== 'cherche' || (b.t -= dt) > 0) return; b.t = rnd(5, 12); const l = m.d.filter((_, k) => m.q[k] === null); if (l.length) this.action(S, i, { k: 'd', n: pick(l) }); },
    fin(S) { const p = S.mg.pts, bas = Math.min(...p), haut = Math.max(...p); return bas === haut ? { ...egalite(), v: p } : { v: p, perd: Object.fromEntries(ALL.filter(i => p[i] === bas).map(i => [i, 2])), gagne: ALL.filter(i => p[i] === haut), net: haut >= 4 }; },
  },

  vote: {
    nom: 'Balance ton pote', court: 'VOTE', mode: 'ffa', duree: 85, QUESTIONS: 4,
    regle: () => 'Qui est le plus capable de… ? Vote en secret. Quatre questions, et les plus votés boivent !',
    init(S) { S.mg = { n: 0, tot: [0, 0, 0, 0] }; this.question(S); },
    question(S) { const m = S.mg; m.q = VOTES[fresh(S, 'v', VOTES)]; m.v = [-1, -1, -1, -1]; m.e = 'vote'; m.t = 14; S.bot = {}; },
    action(S, i, a) { const m = S.mg, n = a.n | 0; if (a.k !== 'v' || m.e !== 'vote' || n < 0 || n > 3 || n === i) return; if (m.v[i] < 0) S.ev(['urne', i]); m.v[i] = n; },
    tick(S, dt) {
      const m = S.mg; m.t -= dt; if (m.e === 'vote' && m.v.every(v => v >= 0)) m.t = Math.min(m.t, .6); if (m.t > 0) return;
      if (m.e === 'vote') { m.c = [0, 0, 0, 0]; for (const v of m.v) if (v >= 0) m.c[v]++; const h = Math.max(...m.c), top = h ? ALL.filter(i => m.c[i] === h) : []; m.top = top; m.c.forEach((c, i) => { S.j[i].s.voix += c; }); top.forEach(i => { m.tot[i] += h; }); m.e = 'bilan'; m.t = 5; S.ev(['verdict', ...top]); if (top.length === 1) S.dit('verdict', { a: top[0], n: h }, 'rire', 1); else S.dit('partage', {}, 'rire', 1); }
      else { if (++m.n >= this.QUESTIONS) return true; this.question(S); }
    },
    bot(S, i, dt) { const m = S.mg, b = S.bot[i] ||= { t: rnd(1.5, 5) }; if (m.e === 'vote' && m.v[i] < 0 && (b.t -= dt) < 0) this.action(S, i, { k: 'v', n: pick(others(i)) }); },
    fin(S) { const t = S.mg.tot, perd = {}, bas = Math.min(...t) < Math.max(...t) ? Math.min(...t) : 0; /* le moins voté ne boit pas */ ALL.forEach(i => { if (t[i] > bas) perd[i] = Math.min(3, Math.ceil(t[i] / this.QUESTIONS)); }); return { perd, v: t.map(n => -n), lb: t.map(n => n + (n > 1 ? ' votes' : ' vote')), gagne: ALL.filter(i => t[i] === bas) }; },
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
    nom: 'Sumo de comptoir', court: 'SUMO', mode: 'ffa', duree: 40, vif: true, pousse: true, nerveux: true, V: 3.63, REP: 16,
    regle: () => 'Glisse pour avancer, relâche pour CHARGER ! Pousse les autres hors de la table, elle rétrécit.',
    init(S) { const m = S.mg = { x: [0, 0, 0, 0], z: [0, 0, 0, 0], v: [1, 1, 1, 1], vx: [0, 0, 0, 0], vz: [0, 0, 0, 0], ch: [0, 0, 0, 0], o: [0, 0, 0, 0], ko: 0, r: 2.75 }; shuffle(ALL).forEach((i, k) => { m.x[i] = Math.sin(k * Math.PI / 2 + .78) * 1.7; m.z[i] = AC + Math.cos(k * Math.PI / 2 + .78) * 1.7; }); S.bot = {}; },
    entree(S, i, c) { if (S.mg.v[i]) this.manche(S, i, +c[4] || 0, +c[5] || 0); },
    manche(S, i, x, z) {
      const m = S.mg, b = S.bot['s' + i] ||= { x: 0, z: 0, lx: 0, lz: -1 }, d = Math.hypot(x, z); if (d > 1) { x /= d; z /= d; } if (d > .3) { b.lx = x / Math.min(d, 1); b.lz = z / Math.min(d, 1); }
      if (d < .1 && Math.hypot(b.x, b.z) > .3 && m.ch[i] <= 0) { m.vx[i] += b.lx * 6.6; m.vz[i] += b.lz * 6.6; m.ch[i] = 1.6; S.ev(['charge', i]); } b.x = x; b.z = z;
    },
    // Deux vitesses : les pas (w), qui répondent tout de suite au doigt, et l'élan d'une charge ou d'un choc (v), qui s'use.
    pas(b, x, z, dt) { const k = 1 - Math.exp(-this.REP * dt); b.wx = (b.wx || 0) + (x * this.V - (b.wx || 0)) * k; b.wz = (b.wz || 0) + (z * this.V - (b.wz || 0)) * k; },
    tick(S, dt) {
      const m = S.mg, vifs = ALL.filter(i => m.v[i]), W = i => S.bot['s' + i] ||= { x: 0, z: 0, lx: 0, lz: -1 }; m.r = Math.max(.75, m.r - dt * (m.r > 2 ? .045 : .062)); for (const i of vifs) { const b = W(i); m.ch[i] = Math.max(0, m.ch[i] - dt); this.pas(b, b.x, b.z, dt); const f = Math.exp(-4.65 * dt); m.vx[i] *= f; m.vz[i] *= f; m.x[i] += (m.vx[i] + b.wx) * dt; m.z[i] += (m.vz[i] + b.wz) * dt; }
      for (const i of vifs) for (const k of vifs) if (k > i) { let dx = m.x[k] - m.x[i], dz = m.z[k] - m.z[i]; const d = Math.hypot(dx, dz) || .01; if (d > .86) continue; dx /= d; dz /= d; const e = (.86 - d) / 2; m.x[i] -= dx * e; m.z[i] -= dz * e; m.x[k] += dx * e; m.z[k] += dz * e; const A = W(i), B = W(k), v = (m.vx[i] + A.wx - m.vx[k] - B.wx) * dx + (m.vz[i] + A.wz - m.vz[k] - B.wz) * dz; if (v > 0) { const ci = m.ch[i] > 1.1, ck = m.ch[k] > 1.1, p = v * .7 + .75, wi = ci && !ck ? .35 : ck && !ci ? 1.5 : 1, wk = 2 - wi < .6 ? .35 : ck && !ci ? .35 : ci && !ck ? 1.5 : 1; m.vx[i] -= dx * p * wi; m.vz[i] -= dz * p * wi; m.vx[k] += dx * p * wk; m.vz[k] += dz * p * wk; if (v > 2.4) S.ev(['choc', i, (m.x[i] + m.x[k]) / 2, (m.z[i] + m.z[k]) / 2]); S.bot['d' + i] = [k, S.clock]; S.bot['d' + k] = [i, S.clock]; } }
      for (const i of vifs) if (Math.hypot(m.x[i], m.z[i] - AC) > m.r + .1) { m.v[i] = 0; m.o[i] = ++m.ko; S.ev(['chute', i]); const der = S.bot['d' + i], par = der && S.clock - der[1] < 2.5 ? der[0] : undefined; S.dit(par !== undefined ? 'chute' : 'seulchute', { a: i, b: par ?? i }, 'rire', 1); } return ALL.filter(i => m.v[i]).length <= 1;
    },
    bot(S, i, dt) {
      const m = S.mg, b = S.bot[i] ||= { t: rnd(.3, 1), x: 0, z: 0 }; if (!m.v[i]) return; b.t -= dt; const bord = Math.hypot(m.x[i], m.z[i] - AC) / m.r;
      if (b.t < 0) { b.t = rnd(.25, .6); if (bord > .72) { b.x = -m.x[i]; b.z = AC - m.z[i]; } else { const c = others(i).filter(k => m.v[k]).sort((p, q) => Math.hypot(m.x[p] - m.x[i], m.z[p] - m.z[i]) - Math.hypot(m.x[q] - m.x[i], m.z[q] - m.z[i]))[0]; if (c === undefined) return; b.x = m.x[c] - m.x[i]; b.z = m.z[c] - m.z[i]; if (m.ch[i] <= 0 && Math.hypot(b.x, b.z) < 1.5 && Math.random() < .5) { this.manche(S, i, b.x, b.z); this.manche(S, i, 0, 0); b.x = b.z = 0; b.t = .35; } } const d = Math.hypot(b.x, b.z) || 1; b.x *= .75 / d; b.z *= .75 / d; } const q = S.bot['s' + i]; if (b.x || b.z || !q) this.manche(S, i, b.x, b.z); else { q.x = q.z = 0; }
    },
    fin: S => classement(ALL.map(i => S.mg.v[i] ? 10 : S.mg.o[i])),
  },

  babyfoot: {
    // Une table, quatre barres. Équipe 0 en bas (elle attaque vers le fond), équipe 1 au fond. Par équipe : un gardien seul,
    // et un attaquant avec deux figurines à ses côtés. m.b = balle [x, z, vx, vz] ; m.s = buts ; m.g[i] = gardien.
    nom: 'Le babyfoot', court: 'BABYFOOT', mode: 'duo', duree: 60, vif: true, nerveux: true, BUTS: 3,
    regle: () => 'Un au but, un à l\'attaque. Glisse pour bouger, relâche pour TIRER ! Le premier à 3 buts gagne.',
    init(S) { const g = [0, 0, 0, 0]; for (const e of [0, 1]) g[pick(ALL.filter(i => S.eq[i] === e))] = 1; S.mg = { g, x: [0, 0, 0, 0], z: ALL.map(i => BZ + (S.eq[i] ? -1 : 1) * (g[i] ? 2.5 : -1.35)), b: [0, BZ, 0, 0], s: [0, 0], k: [0, 0, 0, 0], d: -1, p: 0, v: [1, 1, 1, 1] }; S.bot = { ox: [0, 0, 0, 0], vx: [0, 0, 0, 0], cd: [0, 0, 0, 0] }; this.engage(S, Math.random() < .5 ? 0 : 1); },
    // La balle repart du milieu, vers l'équipe e.
    engage(S, e) { const m = S.mg; m.b = [rnd(-.5, .5), BZ, rnd(-1.2, 1.2), e ? -2 : 2]; m.p = 0; m.d = -1; },
    vitesse: (S, i) => S.mg.g[i] ? 3.3 : 3, cadre(S, i, p) { const X = S.mg.g[i] ? 1.3 : .8; p.x = clamp(p.x, -X, X); p.z = S.mg.z[i]; return p; },
    entree(S, i, c) { S.mg.x[i] = this.cadre(S, i, { x: +c[0] || 0 }).x; },
    action(S, i, a) { const m = S.mg; if (a.k !== 't' || m.p || S.bot.cd[i] > 0) return; m.k[i] = .26; S.bot.cd[i] = .5; S.ev(['frappe', i]); },
    tick(S, dt) {
      const m = S.mg, B = S.bot, b = m.b; for (const i of ALL) { m.k[i] = Math.max(0, m.k[i] - dt); B.cd[i] -= dt; B.vx[i] = B.vx[i] * .6 + clamp((m.x[i] - B.ox[i]) / dt, -4, 4) * .4; B.ox[i] = m.x[i]; }
      if (m.p) { m.p -= dt; if (m.p <= 0) { if (Math.max(...m.s) >= this.BUTS) return true; this.engage(S, B.e); } return; }
      for (let q = 0; q < 4; q++) {
        const h = dt / 4, z0 = b[1]; b[0] += b[2] * h; b[1] += b[3] * h;
        if (Math.abs(b[0]) > BX - .2) { b[0] = Math.sign(b[0]) * (BX - .2); b[2] *= -.8; if (Math.abs(b[2]) > 1.5) S.ev(['bande']); }
        const dz = b[1] - BZ, e = dz > 0 ? 0 : 1;
        if (Math.abs(dz) > BL - .2) { if (Math.abs(b[0]) < BUT) { if (Math.abs(dz) > BL + .1) { const g = 1 - e, csc = m.d >= 0 && S.eq[m.d] !== g, a = m.d >= 0 ? m.d : ALL.find(i => S.eq[i] === g); m.s[g]++; m.w = g; m.p = m.s[g] >= this.BUTS ? 1.8 : 2.4; B.e = e; b[2] = b[3] = 0; S.ev(['but', g, a]); S.dit(csc ? 'csc' : 'but', { a }, csc ? 'rire' : 'joie', 1); return; } } else { b[1] = BZ + Math.sign(dz) * (BL - .2); b[3] *= -.7; S.ev(['bande']); } }
        for (const i of ALL) for (const o of m.g[i] ? [0] : ECARTS) {
          const f = S.eq[i] ? 1 : -1, dx = b[0] - m.x[i] - o, D = (b[1] - m.z[i]) * f, D0 = (z0 - m.z[i]) * f;
          // Le tir part vers le but, du côté où la balle touche la figurine : à gauche du pied, il file à gauche.
          if (m.k[i] > 0 && D > -.4 && D < .85 && Math.abs(dx) < .62) { const but = BZ + f * BL; b[3] = f * 8; b[2] = clamp((clamp(dx * 2.3, -1, 1) * BUT * 1.15 - b[0]) * 8 / Math.abs(but - b[1]) + B.vx[i] * .3, -7, 7); m.k[i] = 0; m.d = i; S.ev(['tape', i, b[0], b[1]]); }
          // Une figurine arrête ce qui vient d'en face, et laisse passer les passes de son camp.
          else if (b[3] * f < 0 && D0 >= .28 && D < .28 && Math.abs(dx) < .48) { b[1] = m.z[i] + f * .28; b[3] = f * Math.max(1.8, Math.abs(b[3]) * .4); b[2] = clamp(b[2] * .5 + dx * 3 + B.vx[i] * .35, -3, 3); m.d = i; S.ev(['bande']); }
        }
      }
      const f = Math.exp(-.28 * dt); b[2] *= f; b[3] *= f; if (Math.abs(b[3]) < 1.8) b[3] = (Math.sign(b[3]) || 1) * 1.8;
    },
    bot(S, i, dt) {
      const m = S.mg, b = m.b, q = S.bot[i] ||= { t: 0, e: 0, x: 0 }, f = S.eq[i] ? 1 : -1, D = (b[1] - m.z[i]) * f; if (m.p) return; q.t -= dt;
      if (q.t < 0) { q.t = rnd(.14, .3); q.e = rnd(-.4, .4); const t = clamp(b[3] * f < 0 && D > 0 ? D / -(b[3] * f) : 0, 0, .5); let x = b[0] + b[2] * t; if (Math.abs(x) > BX - .2) x = Math.sign(x) * 2 * (BX - .2) - x; q.x = (m.g[i] ? clamp(x, -.95, .95) : x - ECARTS.map(o => [Math.abs(x - o - m.x[i]), o]).sort((p, r) => p[0] - r[0])[0][1]) + q.e; }
      const v = this.vitesse(S, i) * .62 * dt; m.x[i] = this.cadre(S, i, { x: m.x[i] + clamp(q.x - m.x[i], -v, v) }).x;
      if (D > -.35 && D < .7 && (m.g[i] ? [0] : ECARTS).some(o => Math.abs(b[0] - m.x[i] - o) < .55) && Math.random() < dt * 8) this.action(S, i, { k: 't' });
    },
    fin(S) { const [a, b] = S.mg.s; return a === b ? egalite() : duo(S, a > b ? 0 : 1, clamp(Math.abs(a - b), 1, 3)); },
  },
  bouchons: {
    // Par équipe e : m.c[i] = 1 pour le calculateur ; m.n = calcul en cours, le même pour les deux : le premier qui trouve prend le bouchon ; m.q = qui vient de le gagner, affiché pendant m.a ; m.p[e] = pénalité ; m.u[e] = bouchons en réserve ;
    // m.g[e] = coupes encore debout (un bit par coupe). m.b = bouchons en vol [id, équipe, x, y, temps de vol, vent].
    // m.w = vent, le même pour les deux : il décale l'arrivée des bouchons tirés pendant qu'il souffle. Un bouchon garde le vent de son départ.
    nom: 'Bataille de bouchons', court: 'BOUCHONS', mode: 'duo', duree: 50, vif: true, PENA: 3, RECH: .5, PAUSE: .9, DUEL: .22,
    regle: () => 'Calculateurs : même calcul, le plus rapide gagne un bouchon. Tireurs : rasez votre pyramide avant l\'autre !',
    init(S) { const c = [0, 0, 0, 0]; for (const e of [0, 1]) c[pick(ALL.filter(i => S.eq[i] === e))] = 1; S.mg = { c, gr: Math.random() * 1e5 | 0, n: 0, q: -1, a: 0, p: [0, 0], u: [2, 2], r: [0, 0], g: [PLEIN, PLEIN], b: [], k: 0, f: 0, w: 0 }; S.bot = { vent: rnd(5, 8) }; },
    action(S, i, a) {
      const m = S.mg, e = S.eq[i]; if (m.f) return;
      if (a.k === 'r' && m.c[i]) { if (a.n !== m.n || m.a > 0 || m.p[e] > 0) return;
        // Duel de vitesse : chaque téléphone mesure son propre temps (a.t). On attend un court instant la réponse de l'autre, pour que le réseau n'avantage personne.
        if (a.v === calcul(m.gr, m.n)[2]) { const t = Number.isFinite(+a.t) ? Math.max(.2, +a.t) : 99, d = S.bot.duel; if (!d) S.bot.duel = { i, t, r: this.DUEL }; else if (d.i !== i && t < d.t) { d.i = i; d.t = t; } } else { m.p[e] = this.PENA; S.ev(['erreur', i, e]); if (Math.random() < .5) S.dit('calcul', { a: i }, 'rire', 1); } }
      else if (a.k === 't' && !m.c[i]) { const x = +a.x, y = +a.y; if (!Number.isFinite(x + y) || m.u[e] < 1 || m.r[e] > .12) return; m.u[e]--; m.r[e] = this.RECH;
        // Le vent vient de changer et le téléphone ne le savait pas encore : on garde celui que le tireur voyait.
        const v = S.bot.avant, w = v && S.clock - v[1] < .4 && a.w === v[0] ? v[0] : m.w; m.b.push([m.k++, e, clamp(x, -2.6, 2.6), clamp(y, .2, 3.8), 0, w]); S.ev(['bouchon', i]); }
    },
    tick(S, dt) {
      const m = S.mg; if (m.f) { m.f -= dt; return m.f <= 0; } const du = S.bot.duel; if (du && (du.r -= dt) <= 0) { S.bot.duel = null; const e = S.eq[du.i]; m.u[e]++; m.q = du.i; m.a = this.PAUSE; S.ev(['juste', du.i, e]); } else if (m.a > 0) { m.a -= dt; if (m.a <= 0) { m.a = 0; m.q = -1; m.n++; } }
      S.bot.vent = (S.bot.vent ?? rnd(3, 6)) - dt; if (S.bot.vent < 0) { S.bot.avant = [m.w, S.clock]; m.w = m.w ? 0 : pick([-1, 1]) * Math.round(rnd(.45, 1.15) * 100) / 100; S.bot.vent = m.w ? rnd(5, 8) : rnd(3, 6); S.ev(['vent', m.w]); if (m.w && Math.random() < .6) S.dit('vent', {}, 'choc', 1); }
      for (const e of [0, 1]) { m.p[e] = Math.max(0, m.p[e] - dt); m.r[e] = Math.max(0, m.r[e] - dt); }
      for (const b of m.b) { b[4] += dt; if (b[4] < BT || m.f) continue; const e = b[1]; let n = -1, dm = .3; for (let k = 0; k < NC; k++) if (m.g[e] >> k & 1) { const d = Math.hypot(b[2] + b[5] - COUPES[k].x, b[3] - COUPES[k].y); if (d < dm) { dm = d; n = k; } }
        if (n < 0) { S.ev(['rate', e]); continue; } const av = reste(m.g[e]); m.g[e] &= ~(1 << n); for (let k = 0; k < NC; k++) if (COUPES[k].r && COUPES[k].sous.every(s => !(m.g[e] >> s & 1))) m.g[e] &= ~(1 << k); const nb = av - reste(m.g[e]), i = ALL.find(k => S.eq[k] === e && !m.c[k]); S.ev(['coupes', i, e, nb]); if (!m.g[e]) { m.f = 1.8; S.dit('pyramide', { a: i }, 'joie', 1); } else if (nb >= 4) S.dit('cascade', { a: i }, 'choc', 1); }
      m.b = m.b.filter(b => b[4] < BT);
    },
    bot(S, i, dt) {
      const m = S.mg, e = S.eq[i], q = S.bot[i] ||= { t: rnd(2.5, 4.5) }; if (m.f) return;
      if (m.c[i]) { if (q.n !== m.n) { q.n = m.n; q.t = q.T = rnd(1.8, 4.6); } if (m.p[e] > 0 || m.a > 0) return; q.t -= dt; if (q.t > 0) return; q.t = rnd(.8, 2); const [, c, v] = calcul(m.gr, m.n); this.action(S, i, { k: 'r', n: m.n, t: q.T, v: Math.random() < .88 ? v : c.find(x => x !== v) }); }
      else { if (!m.u[e] || m.r[e]) return; q.t -= dt; if (q.t > 0) return; q.t = rnd(.6, 1.6); const l = COUPES.filter((_, k) => m.g[e] >> k & 1), c = l[Math.random() * Math.random() * l.length | 0]; if (c) this.action(S, i, { k: 't', x: c.x - m.w * rnd(.5, 1.2) + rnd(-.45, .45), y: c.y + rnd(-.42, .42) }); }
    },
    fin(S) { const [a, b] = S.mg.g.map(reste), d = Math.abs(a - b); return d ? duo(S, a < b ? 0 : 1, d >= 6 ? 3 : d >= 3 ? 2 : 1) : egalite(); },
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
    nom: 'Télépathie', court: 'TÉLÉPATHIE', mode: 'duo', duree: 60,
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
};
const egalite = () => ({ perd: { 0: 1, 1: 1, 2: 1, 3: 1 }, gagne: [], egal: 1 }), duo = (S, g, n) => ({ perd: Object.fromEntries(ALL.filter(i => S.eq[i] !== g).map(i => [i, n])), gagne: ALL.filter(i => S.eq[i] === g), net: n === 3 });
// Écarts cumulés en % : le plus petit gagne.
const parEcart = ec => ({ ...classement(ec.map(x => -x)), lb: ec.map(x => x.toFixed(1).replace('.', ',') + ' %') });
// 1 contre 3 : chaque éliminé boit 3 gorgées, le joueur seul en boit 3 moins le nombre d'éliminés. Gagne celui qui ne boit rien.
function seulContre(S, sorti) { const o = others(S.seul), e = o.filter(sorti), n = 3 - e.length; return { perd: Object.fromEntries([...e.map(i => [i, 3]), ...(n ? [[S.seul, n]] : [])]), gagne: n ? o.filter(i => !e.includes(i)) : [S.seul], net: !n || n === 3, el: e.length }; }
// v : le score de chacun, pour le classement affiché. Le premier gagne, le dernier boit 2, l'avant-dernier 1. À égalité partout, tout le monde boit 1.
function classement(p) { const h = Math.max(...p), b = Math.min(...p); if (h === b) return { ...egalite(), v: p }; const perd = {}, bas = ALL.filter(i => p[i] === b), rang = [...ALL].sort((x, y) => p[x] - p[y]); bas.forEach(i => { perd[i] = 2; }); if (bas.length === 1 && p[rang[1]] < h && p[rang[1]] < p[rang[2]]) perd[rang[1]] = 1; return { perd, v: p, gagne: ALL.filter(i => p[i] === h), net: ALL.filter(i => p[i] === h).length === 1 }; }
export const LISTE = Object.keys(JEUX);
