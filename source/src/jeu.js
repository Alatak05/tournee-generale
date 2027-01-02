// Le déroulement de l'émission. Tout l'état tient dans un objet JSON : l'hôte l'envoie, et si
// l'hôte part, un autre téléphone continue avec le dernier état reçu.
import { JEUX, rnd, pick, shuffle } from './minijeux.js';
import { REPLIQUES, TITRES, TITRES_SOFT, TITRES_FIN, gorgees } from './textes.js';
const ALL = [0, 1, 2, 3], PAIRES = [[0, 0, 1, 1], [0, 1, 0, 1], [0, 1, 1, 0]];
export const DUREE = { bienvenue: 6.5, roue: 6, regle: 11, compte: 3, bilan: 5, cadeau: 14, boire: 20 }, PATIENCE = 30, PLAFOND = 10, PIECE = 7; // au plus 10 gorgées d'un coup, même doublées ; la pièce tourne 7 secondes
export const COLS = ['#2f8dff', '#ff4b4b', '#2fc95a', '#ffc21f'], EQ = ['#ff8a1f', '#a94bff'], NB = 10;

// Un vrai tirage au sort : à chaque tour de roue, toutes les cases pas encore sorties ont la même chance, tournées « +2 » et « +5 » comprises.
// On mélange donc toutes les cases d'un coup, et on les prend dans l'ordre jusqu'à dix mini-jeux (les tournées ne comptent pas comme une manche).
// Les rôles tournent : personne n'est seul deux fois avant que chacun l'ait été, et les équipes changent à chaque 2 contre 2.
function programme() {
  const seuls = shuffle(ALL), paires = shuffle(PAIRES), prog = []; let plus = [], s = 0, d = 0;
  for (const c of shuffle([...Object.keys(JEUX), '+2', '+5'])) { if (prog.length === NB) break; if (c[0] === '+') { plus.push(+c); continue; } const m = JEUX[c].mode; prog.push({ jeu: c, seul: m === 'solo' ? seuls[s++ % 4] : -1, eq: m === 'duo' ? paires[d++ % 3] : null, plus }); plus = []; }
  return prog;
}
const stats = () => ({ bu: 0, donne: 0, passe: 0, faux: 0, voix: 0, creme: 0, bombe: 0, tape: 0, ment: 0, tir: 0, pris: 0, deb: 0, pts: 0 });
const joueur = p => ({ pid: p.pid, nom: p.nom, perso: p.perso, bot: p.bot ? 1 : 0, parti: 0, soft: p.soft ? 1 : 0, cul: 0, qd: 0, ack: 0, pret: 0, s: stats() });

export class Jeu {
  // mem : répliques et questions déjà sorties lors des parties d'avant.
  constructor(joueurs, mem = {}) { this.S = { n: 0, ph: 'bienvenue', left: DUREE.bienvenue, r: -1, nb: NB, prog: programme(), j: joueurs.map(joueur), jeu: '', seul: -1, eq: null, mg: null, res: null, du: [0, 0, 0, 0], fait: [0, 0, 0, 0], pf: [0, 0, 0, 0], plus: 0, or: [], cad: null, dire: { n: 0, t: '', m: 'fou' }, evs: [], evn: 0, vu: mem.vu ||= {}, joue: {}, clock: 0, ditA: 0, att: 0 }; this.lier(mem); this.dit('bienvenue', { a: 0, b: 1 }, 'fou'); }
  static reprend(S, mem = {}) { const g = Object.create(Jeu.prototype); g.S = S; g.lier(mem); return g; }
  // Outils donnés aux mini-jeux ; non énumérables, donc jamais envoyés sur le réseau.
  lier(mem) { const S = this.S; for (const [k, v] of Object.entries({ ev: e => { S.evs.push([++S.evn, ...e]); if (S.evs.length > 16) S.evs.shift(); }, dit: (...a) => this.dit(...a), bot: {} })) Object.defineProperty(S, k, { value: v, enumerable: false, writable: true, configurable: true }); this.recent = mem.dit ||= {}; }
  nom(i) { return this.S.j[i].nom; }
  // doux : réplique de jeu, sautée si on n'a pas eu le temps de lire la précédente.
  dit(cle, v = {}, humeur = 'fou', doux = 0) {
    const S = this.S; if (doux && S.clock - S.ditA < Math.min(4.5, this.lire())) return; const l = REPLIQUES[cle], vus = this.recent[cle] = (this.recent[cle] || []).filter(x => l.includes(x)); if (vus.length >= l.length) vus.splice(0, vus.length - (l.length >> 1)); const t = pick(l.filter(x => !vus.includes(x))); vus.push(t);
    const val = { ...v }; for (const k of ['a', 'b']) if (typeof v[k] === 'number') val[k] = this.nom(v[k]); if (v.g) val.g = gorgees(v.g);
    S.dire = { n: S.dire.n + 1, t: t.replace(/\{(\w)\}/g, (m, k) => val[k] ?? '').replace(/^./, c => c.toUpperCase()), m: humeur }; S.ditA = S.clock;
  }
  lire() { return 1.2 + this.S.dire.t.length / 16; }
  va(ph, t = DUREE[ph]) { const S = this.S; S.ph = ph; S.left = t; S.att = 0; for (const j of S.j) j.pret = 0; }
  // Essai solo : lance tout de suite le mini-jeu choisi.
  // « Essayer » : un mini-jeu, ou une tournée générale (« +2 », « +5 »), après laquelle la manche reprend son cours.
  choisit(jeu) { const S = this.S; S.r = Math.min(S.nb - 1, Math.max(0, S.r)); if (jeu[0] === '+') { S.prog[S.r].plus = [+jeu]; S.r--; return this.manche(); } const m = JEUX[jeu].mode; Object.assign(S.prog[S.r], { jeu, seul: m === 'solo' ? (Math.random() < .5 ? 0 : 1 + Math.random() * 3 | 0) : -1, eq: m === 'duo' ? pick(PAIRES) : null, plus: 0 }); S.r--; this.manche(); }
  humain(i) { const j = this.S.j[i]; return !j.bot && !j.parti; }
  // Ceux qui doivent boire et n'ont pas encore appuyé.
  assoiffes() { const S = this.S; return ALL.filter(i => (S.du[i] || S.or.includes(i)) && !S.fait[i]); }
  tousPrets() { return ALL.every(i => !this.humain(i) || this.S.j[i].pret); }

  verres() { const S = this.S; S.du = [0, 0, 0, 0]; S.fait = [0, 0, 0, 0]; S.pf = [0, 0, 0, 0]; S.or = []; }
  manche() { const S = this.S; S.r++; if (S.r >= S.nb) { S.cad = S.res = S.mg = null; S.plus = 0; this.verres(); return this.culsec(); } S.suite = [].concat(S.prog[S.r].plus || []); this.suite(); }
  // Une ou deux tournées générales peuvent sortir avant le mini-jeu de la manche.
  suite() { const S = this.S; S.plus = S.suite?.shift() || 0; this.tourne(); }
  // La roue : un mini-jeu, ou une tournée générale (S.plus), après laquelle elle tourne encore.
  tourne() {
    const S = this.S, p = S.prog[S.r]; S.cad = S.res = S.mg = null; this.verres(); Object.assign(S, { jeu: p.jeu, seul: p.seul, eq: p.eq }); this.va('roue'); this.dit(S.r === S.nb - 1 ? 'finale' : 'roue', { a: Math.random() * 4 | 0 });
  }
  regle() { const S = this.S, J = JEUX[S.jeu], v = J.mode === 'solo' ? { a: S.seul } : J.mode === 'duo' ? { a: ALL.find(i => !S.eq[i]), b: ALL.filter(i => !S.eq[i])[1] } : { a: Math.random() * 4 | 0 }; this.va('regle', S.joue[S.jeu] ? 9 : DUREE.regle); this.dit(J.mode === 'solo' && Math.random() < .3 ? 'seul' : S.jeu, v); S.joue[S.jeu] = 1; }
  bilan() {
    const S = this.S, J = JEUX[S.jeu], R = S.res = J.fin(S), P = shuffle(Object.keys(R.perd).map(Number)); this.va('bilan'); if (R.v) { R.rg = R.v.map(v => 1 + R.v.filter(w => w > v).length); if (!R.lb && S.mg.pts) R.lb = S.mg.pts.map(n => n + (Math.abs(n) > 1 ? ' pts' : ' pt')); } P.forEach(i => { S.du[i] = R.perd[i]; }); R.gagne.forEach(i => { S.j[i].s.pts += J.mode === 'solo' && i === S.seul ? 2 : 1; });
    S.ev(['fin']); if (R.egal) this.dit('egalite', { g: 1 }, 'rire'); else if (S.jeu === 'vote' && P.length) this.dit(P.length > 1 ? 'perdvotes' : 'perdvote', { a: P[0], g: R.perd[P[0]] }, 'rire'); else if (!P.length) this.dit('personne', {}, 'choc'); else if (J.mode === 'solo') { if (R.gagne.includes(S.seul)) this.dit(P.length === 3 ? 'seulgagne' : 'gagne1', { a: S.seul }); else this.dit(R.el ? 'seulmoitie' : 'seulperd', { a: S.seul, g: R.perd[S.seul] }, 'rire'); } else if (J.mode === 'duo') this.dit('equipe', { a: R.gagne[0], b: R.gagne[1] }); else if (P.length === 1 || R.gagne.length !== 1 || Math.random() < .5) { const a = P.sort((x, y) => R.perd[y] - R.perd[x])[0]; this.dit('perd1', { a, g: R.perd[a] }, 'rire'); } else this.dit('gagne1', { a: R.gagne[0] }); S.left = Math.min(7, Math.max(R.v ? 6 : S.left, this.lire())); if (S.r === S.nb - 1) S.left = 8; // dernière manche : tout le temps de la lire avant la fin de la partie
    // Une victoire nette donne souvent des gorgées à offrir .
    if (R.gagne.length && !R.egal && Math.random() < (R.net ? .8 : .3)) S.cad = { q: pick(R.gagne), n: 1 + (Math.random() < .5 ? 1 : 0), d: [0, 0, 0, 0] };
  }
  boire() { const S = this.S; if (!S.du.some(v => v)) return this.manche(); this.va('boire'); if (S.plus) this.dit('plus' + S.plus, {}, S.plus > 2 ? 'choc' : 'rire'); else { const s = ALL.filter(i => S.du[i] && S.j[i].soft); if (s.length && Math.random() < .5) this.dit('soft', { a: pick(s) }); else this.dit('boire'); } }
  // Une seule fois, à la toute fin : le cul sec doré est pour le ou les derniers au classement.
  culsec() {
    const S = this.S, bas = Math.min(...S.j.map(j => j.s.pts)), noms = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1]; S.or = ALL.filter(i => S.j[i].s.pts === bas); S.or.forEach(i => { S.j[i].cul++; }); this.va('boire'); S.ev(['or', S.or[0]]);
    this.dit(S.or.length > 1 ? 'culsecs' : 'culsec', { a: noms(S.or.map(i => this.nom(i))) }, 'choc');
  }
  podium() {
    const S = this.S; S.r = S.nb; const o = [...ALL].sort((a, b) => S.j[b].s.pts - S.j[a].s.pts || S.j[a].s.bu - S.j[b].s.bu || a - b), titre = {}; for (const [k, min, t, p] of TITRES) { const l = ALL.filter(i => !titre[i]).sort((a, b) => S.j[b].s[k] - S.j[a].s[k]); if (l.length && S.j[l[0]].s[k] >= min) titre[l[0]] = [t, p]; }
    const f = shuffle(TITRES_FIN); for (const i of ALL) if (!titre[i]) titre[i] = S.j[i].soft && !Object.values(titre).includes(TITRES_SOFT) ? TITRES_SOFT : f.pop(); S.pod = { o, t: ALL.map(i => titre[i]) }; this.va('podium', 9999); S.ev(['podium']); this.dit('podium', { a: o[0] });
  }

  // ---------- ce que font les joueurs ----------
  action(i, a) {
    const S = this.S, j = S.j[i]; if (!a || typeof a !== 'object') return;
    if (a.k === 'soft') { j.soft = a.v ? 1 : 0; return; }
    if (a.k === 'pret') { if (S.ph === a.ph) j.pret = 1; return; }
    if (S.ph === 'jeu') return JEUX[S.jeu].action?.(S, i, a);
    if (S.ph === 'cadeau' && a.k === 'offre' && S.cad.q === i && S.cad.n > 0) { const n = a.n | 0; if (n < 0 || n > 3 || n === i) return; S.cad.n--; S.cad.d[n]++; S.du[n]++; j.s.donne++; S.ev(['offre', i, n]); this.dit('donne', { a: i, b: n }, 'rire'); if (!S.cad.n) S.left = Math.min(S.left, 3.6); return; }
    if (S.ph === 'cadeau' && a.k === 'rien' && S.cad.q === i) { S.cad.n = 0; S.left = Math.min(S.left, 2.6); this.dit('radin', { a: i }); return; }
    if (S.ph === 'boire' && !S.fait[i] && S.du[i] && !S.or.length) {
      const p = S.pf[i];
      // Quitte ou double, une fois par partie : a.c est le côté choisi, le téléphone de l'hôte lance la pièce.
      if (a.k === 'qd' && !p && !j.qd) { j.qd = 1; S.pf[i] = { c: a.c ? 1 : 0, r: Math.random() < .5 ? 1 : 0, v: Math.random() < .5 ? 1 : 0, e: 'tourne', t: PIECE }; S.att = 0; this.dit('quitte', { a: i }, 'choc'); return; }
      if (a.k === 'donne' && p && p.e === 'donne') { const n = a.n | 0, g = S.du[i]; if (n < 0 || n > 3 || n === i) return; if (S.fait[n]) { S.fait[n] = 0; S.du[n] = 0; S.pf[n] = 0; } S.du[n] = Math.min(PLAFOND, S.du[n] + g); S.du[i] = 0; p.e = 'fini'; p.n = n; S.att = 0; j.s.donne += g; S.ev(['offre', i, n]); this.dit('donne', { a: i, b: n }, 'rire'); return; }
      if (p && (p.e === 'tourne' || (p.e === 'donne' && a.k === 'bu'))) return;
    }
    if (S.ph === 'boire' && (a.k === 'bu' || a.k === 'passe') && !S.fait[i] && (S.du[i] || S.or.includes(i))) { S.fait[i] = a.k === 'bu' ? 1 : 2; if (a.k === 'bu') { if (S.or.includes(i)) j.s.or = 1; else j.s.bu += S.du[i]; S.ev(['bu', i]); } else { j.s.passe++; this.dit('passe', { a: i }); } return; }
    // Quelqu'un a posé son téléphone : après un moment, les autres peuvent continuer sans lui.
    if (S.ph === 'boire' && a.k === 'saute' && S.att >= PATIENCE) { const l = this.assoiffes(); if (!l.includes(i)) l.forEach(q => { S.fait[q] = 2; }); }
  }
  entree(i, c) { const S = this.S; if (S.ph === 'jeu' && Array.isArray(c) && c[3] === S.r && !(JEUX[S.jeu].vitesse && c[0] === null)) JEUX[S.jeu].entree?.(S, i, c); }

  tick(dt) {
    const S = this.S; S.clock += dt; if (S.ph === 'podium') { if (S.left > 9000 && S.left - dt * 1 < 9992) { this.dit('aurevoir'); S.left = 8000; } else if (S.left > 9000) S.left -= dt; return; }
    S.left -= dt; for (const i of ALL) if (!this.humain(i)) this.robot(i, dt);
    if (S.ph === 'jeu') { const J = JEUX[S.jeu], fini = J.tick(S, dt); if (fini || S.left <= 0) this.bilan(); return; }
    // Pas de limite de temps : la partie attend que chaque buveur ait appuyé.
    if (S.ph === 'boire') for (const i of ALL) { const p = S.pf[i]; if (!p || p.e !== 'tourne' || (p.t -= dt) > 0) continue; S.att = 0; if (p.c === p.r) { p.e = 'donne'; this.dit('quittegagne', { a: i, g: S.du[i] }); } else { p.e = 'perdu'; S.du[i] = Math.min(PLAFOND, S.du[i] * 2); this.dit('quitteperd', { a: i, g: S.du[i] }, 'rire'); } S.ev(['piece', i, p.c === p.r ? 1 : 0]); }
    if (S.ph === 'boire') { if (this.assoiffes().length) { S.left = DUREE.boire; S.att += dt; return; } S.left = Math.min(S.left, S.fait.includes(1) ? 4.6 + .7 * Math.max(0, ...S.du.map((d, i) => S.fait[i] === 1 ? d - 3 : 0)) : 1.6); if (S.left <= 0) { if (S.or.length) this.podium(); else if (S.plus) this.suite(); else this.manche(); } return; }
    if (S.ph === 'regle' && this.tousPrets()) S.left = Math.min(S.left, .3);
    if (S.left > 0) return;
    if (S.ph === 'bienvenue') this.manche(); else if (S.ph === 'roue') { if (S.plus) { S.du = [S.plus, S.plus, S.plus, S.plus]; this.boire(); } else this.regle(); } else if (S.ph === 'regle') { const J = JEUX[S.jeu]; if (J.direct) { this.va('jeu', J.duree); J.init(S); } else { this.va('compte'); J.init(S); S.ev(['compte']); } } else if (S.ph === 'compte') { this.va('jeu', JEUX[S.jeu].duree); S.ev(['go']); }
    else if (S.ph === 'bilan') { if (S.cad) { this.va('cadeau'); this.dit('cadeau', { a: S.cad.q, g: S.cad.n }); } else this.boire(); } else if (S.ph === 'cadeau') this.boire();
  }
  robot(i, dt) {
    const S = this.S, j = S.j[i]; if (S.ph === 'jeu') return JEUX[S.jeu].bot(S, i, dt); this.rt ||= []; const k = S.ph + S.r + S.plus; if (this.rk !== k) { this.rk = k; this.rt = ALL.map(() => rnd(1.5, 4)); } if ((this.rt[i] -= dt) > 0) return; this.rt[i] = rnd(1, 1.6);
    if (S.ph === 'cadeau' && S.cad.q === i && S.cad.n) { this.action(i, { k: 'offre', n: pick(ALL.filter(n => n !== i)) }); } if (S.ph === 'boire' && !S.fait[i] && !j.parti && S.pf[i]?.e === 'donne') this.action(i, { k: 'donne', n: pick(ALL.filter(n => n !== i)) }); else if (S.ph === 'boire' && !S.fait[i] && !j.parti && !j.qd && S.du[i] && !S.or.length && Math.random() < .15) this.action(i, { k: 'qd', c: Math.random() < .5 ? 1 : 0 }); else if (S.ph === 'boire') this.action(i, { k: !j.parti && Math.random() < .93 ? 'bu' : 'passe' });
  }
}
