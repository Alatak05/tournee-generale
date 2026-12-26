// Les règles des mini-jeux, sans affichage. S.mg est l'état du mini-jeu : du JSON simple,
// envoyé tel quel aux autres téléphones. Seul le téléphone hôte exécute ces fonctions.
// fin(S) rend { perd: { joueur: gorgées }, gagne: [joueurs], net } ; net = victoire écrasante.
import { FAUX, VRAI, VOTES, TELEPATHIE, EQUIPES } from './textes.js';
export const rnd = (a, b) => a + Math.random() * (b - a), pick = l => l[Math.random() * l.length | 0], shuffle = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [l[i], l[j]] = [l[j], l[i]]; } return l; };
const ALL = [0, 1, 2, 3], clamp = (v, a, b) => Math.max(a, Math.min(b, v)), others = i => ALL.filter(j => j !== i), fresh = (S, k, list) => { const u = S.vu[k] ||= []; if (u.length >= list.length) u.length = 0; let n; do n = Math.random() * list.length | 0; while (u.includes(n)); u.push(n); return n; };
export const MODES = { solo: '1 contre 3', ffa: 'Chacun pour soi', duo: '2 contre 2' };
// Terrain des tartes : x de -TX à TX, z de TZ0 (fond) à TZ1.
export const TX = 2.3, TZ0 = -3.6, TZ1 = .9, TV = 4, VOL = .78, RAYON = 1.045, COFFRES = ['à gauche', 'au milieu', 'à droite'];

export const JEUX = {
  tartes: {
    nom: 'Tarte dans ta face', court: 'TARTES', mode: 'solo', duree: 25, vif: true,
    regle: (S, i) => i === S.seul ? 'Touche l\'écran là où la tarte doit tomber. Deux tartes par victime !' : 'Glisse ton doigt pour courir. Évite les ronds rouges : deux tartes et tu sors !',
    init(S) { const m = { x: [0, 0, 0, 0], z: [3.6, 0, 0, 0], v: [2, 2, 2, 2], p: [], cd: 0, id: 0, lance: 0, plouf: 0 }; others(S.seul).forEach((i, k) => { m.x[i] = (k - 1) * 1.5; m.z[i] = -1.4; }); m.z[S.seul] = 3.6; S.mg = m; S.bot = {}; },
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
      const dx = b.x - m.x[i], dz = b.z - m.z[i], d = Math.hypot(dx, dz), v = Math.min(d, 3.2 * dt); if (d > .02) this.entree(S, i, [m.x[i] + dx / d * v, m.z[i] + dz / d * v]);
    },
    fin(S) { const m = S.mg, o = others(S.seul), vifs = o.filter(i => m.v[i]); return vifs.length ? { perd: { [S.seul]: vifs.length }, gagne: vifs } : { perd: Object.fromEntries(o.map(i => [i, 2])), gagne: [S.seul], net: 1 }; },
  },

  coffre: {
    nom: 'Le coffre piégé', court: 'BLUFF', mode: 'solo', duree: 34,
    regle: (S, i) => i === S.seul ? 'Cache la bombe dans un coffre, puis baratine tout le monde à voix haute !' : 'Une bombe est cachée dans un coffre. Assieds-toi sur un autre !',
    init(S) { S.mg = { e: 'cache', t: 9, b: -1, dit: -1, c: [-1, -1, -1, -1], tic: 0 }; S.bot = {}; },
    action(S, i, a) {
      const m = S.mg, n = a.n | 0; if (n < 0 || n > 2) return;
      if (i === S.seul) { if (m.e === 'cache' && a.k === 'b') { m.b = n; m.e = 'choix'; m.t = 20; S.ev(['cache']); } else if (m.e === 'choix' && a.k === 'dit' && m.dit !== n) { m.dit = n; S.dit('annonce', { a: i, c: COFFRES[n] }, 'choc', 1); } }
      else if (a.k === 'c' && m.e === 'choix' && m.c[i] !== n) { if (m.c[i] >= 0) S.dit('bouge', { a: i }, 'rire', 1); m.c[i] = n; S.ev(['saut', i]); }
    },
    tick(S, dt) {
      const m = S.mg; m.t -= dt;
      if (m.e === 'cache' && m.t <= 0) this.action(S, S.seul, { k: 'b', n: Math.random() * 3 | 0 });
      else if (m.e === 'choix') { if (!m.tic && m.t < 5) { m.tic = 1; S.dit('tique', {}, 'choc', 1); } if (m.t <= 0) { for (const i of others(S.seul)) if (m.c[i] < 0) m.c[i] = Math.random() * 3 | 0; m.e = 'suspense'; m.t = 2.2; S.ev(['tambour']); } }
      else if (m.e === 'suspense' && m.t <= 0) { m.e = 'boum'; m.t = 2.6; S.ev(['boum', m.b]); for (const i of others(S.seul)) if (m.c[i] === m.b) S.j[i].s.bombe++; if (m.dit >= 0 && m.dit !== m.b) S.j[S.seul].s.ment++; }
      else if (m.e === 'boum' && m.t <= 0) return true;
    },
    bot(S, i, dt) { const m = S.mg, b = S.bot[i] ||= { t: rnd(1.5, 4) }; b.t -= dt; if (b.t > 0) return; b.t = rnd(4, 9); if (i === S.seul) this.action(S, i, { k: m.e === 'cache' ? 'b' : 'dit', n: Math.random() * 3 | 0 }); else if (m.e === 'choix' && (m.c[i] < 0 || Math.random() < .3)) this.action(S, i, { k: 'c', n: Math.random() * 3 | 0 }); },
    fin(S) { const m = S.mg, o = others(S.seul), pris = o.filter(i => m.c[i] === m.b); return pris.length ? { perd: Object.fromEntries(pris.map(i => [i, 2])), gagne: [S.seul], net: pris.length === 3 } : { perd: { [S.seul]: 3 }, gagne: o }; },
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

  corde: {
    nom: 'Tir à la corde', court: 'CORDE', mode: 'duo', duree: 20, vif: true,
    regle: () => 'Tape à gauche, à droite, à gauche, à droite… le plus vite possible !',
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
};
const egalite = () => ({ perd: { 0: 1, 1: 1, 2: 1, 3: 1 }, gagne: [], egal: 1 }), duo = (S, g, n) => ({ perd: Object.fromEntries(ALL.filter(i => S.eq[i] !== g).map(i => [i, n])), gagne: ALL.filter(i => S.eq[i] === g), net: n === 3 });
// Le premier gagne, le dernier boit 2, l'avant-dernier 1. À égalité partout, tout le monde boit 1.
function classement(p) { const h = Math.max(...p), b = Math.min(...p); if (h === b) return egalite(); const perd = {}, bas = ALL.filter(i => p[i] === b), rang = [...ALL].sort((x, y) => p[x] - p[y]); bas.forEach(i => { perd[i] = 2; }); if (bas.length === 1 && p[rang[1]] < h && p[rang[1]] < p[rang[2]]) perd[rang[1]] = 1; return { perd, gagne: ALL.filter(i => p[i] === h), net: ALL.filter(i => p[i] === h).length === 1 }; }
export const LISTE = Object.keys(JEUX);
