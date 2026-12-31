// La planche apéro : la forme des aliments, le calcul des parts et leur dessin.
// Tout est dans un repère de 640 sur 330 ; le couteau coupe verticalement en x.
export const PW = 640, PH = 330;
const { PI, sin, cos, sign, abs, min, max } = Math, tour = (n, f) => Array.from({ length: n }, (_, k) => f(k / n * 2 * PI));
// Arrondit les coins d'un polygone.
const rond = (p, n = 3) => { for (; n--;) p = p.flatMap(([x, y], i) => { const [X, Y] = p[(i + 1) % p.length]; return [[x * .8 + X * .2, y * .8 + Y * .2], [x * .2 + X * .8, y * .2 + Y * .8]]; }); return p; };
const taches = (x, c, l) => { x.fillStyle = c; for (const [a, b, r, s = 1] of l) { x.beginPath(); x.ellipse(a, b, r, r * s, 0, 0, 7); x.fill(); } };
const traits = (x, c, w, l) => { x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'round'; for (const [a, b, d, e] of l) { x.beginPath(); x.moveTo(a, b); x.lineTo(d, e); x.stroke(); } };
const grains = n => Array.from({ length: n }, (_, k) => [sin(k * 12.99) * .95, sin(k * 78.2 + 1) * .95]);
// nom : après « Coupe 60 % … » ; a : inclinaison maximale ; p : contour ; c : couleur ; d : détails.
export const ALIMENTS = [
  { nom: 'du saucisson', a: .2, c: '#b5423c', p: tour(64, t => { const x = sign(cos(t)) * abs(cos(t)) ** .55; return [x, sign(sin(t)) * abs(sin(t)) ** .7 * .3 + .1 * x * x]; }), d: x => { taches(x, '#d9695c', grains(40).map(([a, b]) => [a, b * .4 + .05, .05, .7])); taches(x, '#ffe3d6', grains(34).map(([a, b]) => [b, a * .4 + .05, .028])); traits(x, '#fff4', .05, [[-.75, -.13, .6, -.19]]); } },
  { nom: 'du biscuit étoile', a: 3, c: '#f0b04a', p: rond(tour(10, t => [cos(t) * (round(t) ? .46 : 1), sin(t) * (round(t) ? .46 : 1)]), 3), d: x => { taches(x, '#ffd079', [[0, 0, .42]]); taches(x, '#fff6dd', grains(38).map(([a, b]) => [a * .8, b * .8, .026])); } },
  { nom: 'du fromage', a: 3, c: '#ffd23f', p: rond([[-1, .42], [1, .5], [1, -.5]], 2), d: x => { taches(x, '#e8a81c', [[.55, .12, .15], [.05, .3, .1], [.75, -.2, .09], [-.35, .36, .06], [.3, -.02, .06], [.84, .36, .07]]); traits(x, '#fff5', .05, [[-.6, .2, .7, -.32]]); } },
  { nom: 'de la carotte', a: .25, c: '#ff8a1f', p: rond([[-1, .02], [-.2, -.2], [.65, -.33], [.98, -.22], [.98, .22], [.65, .33], [-.2, .2]], 3), d: x => { traits(x, '#d9640a', .025, [[-.5, -.1, -.4, .02], [-.1, .16, -.02, .02], [.2, -.24, .28, -.08], [.5, .28, .56, .1], [.72, -.28, .78, -.1]]); traits(x, '#ffc07a', .05, [[-.3, -.1, .6, -.2]]); taches(x, '#5fae3c', [[1, 0, .07, 2]]); } },
  { nom: 'du cornichon', a: .3, c: '#6fae3a', p: tour(72, t => { const x = cos(t), e = .27 * (1 + .09 * sin(x * 13 + (sin(t) > 0 ? 1 : 3))); return [x, sign(sin(t)) * abs(sin(t)) ** .8 * e + .28 * x * x - .1]; }), d: x => { taches(x, '#4d8526', grains(30).map(([a, b]) => [a * .9, .28 * a * a * .8 - .1 + b * .2, .032])); traits(x, '#d6f0a0', .04, [[-.6, -.08, -.1, -.22], [.05, -.22, .3, -.2]]); } },
  { nom: 'du biscuit poisson', a: .6, c: '#f59a3c', p: rond([[-1, 0], [-.55, -.44], [.1, -.44], [.5, -.12], [1, -.48], [.86, 0], [1, .48], [.5, .12], [.1, .44], [-.55, .44]], 3), d: x => { taches(x, '#ffbf73', [[-.35, -.05, .3, .7]]); taches(x, '#1b1330', [[-.62, -.12, .06]]); traits(x, '#c96d18', .035, [[-.75, .13, -.6, .2], [-.05, -.2, .02, 0], [.02, 0, -.05, .2], [.72, -.18, .86, -.24], [.72, .18, .86, .24]]); } },
  { nom: 'de la chips', a: 3, c: '#f8cf57', p: tour(64, t => { const r = 1 + .06 * sin(3 * t + 1) + .035 * sin(5 * t); return [cos(t) * r, sin(t) * r * .66]; }), d: x => { traits(x, '#dba52c', .05, [-.7, -.42, -.14, .14, .42, .7].map(k => [k - .1, -.7, k + .1, .7])); taches(x, '#c4811c', grains(16).map(([a, b]) => [a * .8, b * .5, .03])); } },
  { nom: 'de la part de pizza', a: 3, c: '#ffc93f', p: rond([[-1, 0], [.68, -.62], [.94, -.55], [1, 0], [.94, .55], [.68, .62]], 2), d: x => { traits(x, '#c9803a', .3, [[.9, -.7, .96, 0], [.96, 0, .9, .7]]); taches(x, '#d43c30', [[.42, -.22, .15], [.4, .26, .14], [-.12, .02, .14], [-.55, -.02, .08]]); taches(x, '#3f9142', [[.12, -.24, .05, .6], [.14, .28, .05, .6], [.62, .02, .06, .6], [-.36, .1, .04]]); } },
  { nom: 'du biscuit cœur', a: 3, c: '#c9813f', p: tour(64, t => [16 * sin(t) ** 3 / 17, -(13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t)) / 17]), d: x => { taches(x, '#e3a566', [[-.35, -.25, .35], [.35, -.25, .35], [0, .15, .4]]); taches(x, '#5a2f14', grains(22).map(([a, b]) => [a * .75, b * .6 - .05, .05])); } },
  { nom: 'de l\'avocat', a: 3, c: '#4c7a2c', p: rond([[-1, -.12], [-.5, -.32], [.1, -.58], [.75, -.56], [1, 0], [.75, .56], [.1, .58], [-.5, .32], [-1, .12]], 3), d: x => { taches(x, '#d8e87a', [[.35, 0, .54, .88], [-.3, 0, .56, .42]]); taches(x, '#8a5228', [[.4, 0, .28]]); taches(x, '#b97a45', [[.32, -.1, .09]]); } },
];
function round(t) { return Math.round(t / PI * 5) % 2; }
// L'aliment n, tourné de a et posé au milieu de la planche.
export function pose(n, a) { const f = ALIMENTS[n], C = cos(a), D = sin(a), q = f.p.map(([x, y]) => [x * C - y * D, x * D + y * C]), X = q.map(p => p[0]), Y = q.map(p => p[1]), x0 = min(...X), x1 = max(...X), y0 = min(...Y), y1 = max(...Y), k = min(490 / (x1 - x0), 212 / (y1 - y0)), cx = PW / 2 - k * (x0 + x1) / 2, cy = 172 - k * (y0 + y1) / 2; return { n, a, k, cx, cy, q: q.map(([x, y]) => [cx + x * k, cy + y * k]), x0: cx + x0 * k, x1: cx + x1 * k }; }
const aire = p => abs(p.reduce((s, [x, y], i) => { const [X, Y] = p[(i + 1) % p.length]; return s + x * Y - X * y; }, 0)) / 2;
// Pourcentage de la surface qui se trouve à gauche du couteau.
export function part({ q }, x) { const g = []; q.forEach(([a, b], i) => { const [c, d] = q[(i + 1) % q.length]; if (a <= x) g.push([a, b]); if ((a <= x) !== (c <= x)) g.push([x, b + (d - b) * (x - a) / (c - a)]); }); return g.length < 3 ? 0 : aire(g) / aire(q) * 100; }
// Où couper pour obtenir c %.
export function vise(P, c) { let a = P.x0, b = P.x1; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (part(P, m) < c) a = m; else b = m; } return (a + b) / 2; }

const rr = (x, a, b, w, h, r) => { x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); };
function aliment(x, P) {
  const f = ALIMENTS[P.n], trace = () => { x.beginPath(); P.q.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); };
  x.save(); trace(); x.fillStyle = f.c; x.fill(); x.clip(); x.save(); x.translate(P.cx, P.cy); x.rotate(P.a); x.scale(P.k, P.k); f.d(x); x.restore(); x.restore(); trace(); x.lineJoin = 'round'; x.lineWidth = 7; x.strokeStyle = '#1b1330'; x.stroke();
}
// x : contexte 2D ; cx : position du couteau ; o : 0 avant la coupe, puis de 0 à 1 quand les deux parts s'écartent.
export function dessine(x, P, cx, o, textes) {
  x.clearRect(0, 0, PW, PH); x.fillStyle = '#1b1330'; x.beginPath(); rr(x, 4, 34, PW - 8, PH - 38, 34); x.fill(); x.save(); x.beginPath(); rr(x, 11, 41, PW - 22, PH - 58, 28); x.clip(); x.fillStyle = '#c98b50'; x.fillRect(0, 0, PW, PH); for (let i = 0; i < 6; i++) { x.fillStyle = i % 2 ? '#d79a5e' : '#c98b50'; x.fillRect(0, 41 + i * 46, PW, 46); x.strokeStyle = '#a96c36'; x.lineWidth = 2.5; for (const k of [0, 23]) { x.beginPath(); x.moveTo(0, 41 + i * 46 + k); x.bezierCurveTo(200, 34 + i * 46 + k + (i % 3) * 7, 420, 52 + i * 46 + k - (i % 2) * 14, PW, 42 + i * 46 + k); x.stroke(); } } x.restore();
  const cote = (g, dx) => { x.save(); x.translate(dx, 0); x.beginPath(); if (g) x.rect(-80, 0, cx + 80, PH); else x.rect(cx, 0, PW, PH); x.clip(); x.save(); x.translate(5, 9); x.globalAlpha = .28; x.fillStyle = '#1b1330'; x.beginPath(); P.q.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.fill(); x.restore(); aliment(x, P); x.restore(); };
  const e = o * 17; cote(1, -e); cote(0, e);
  const y = o ? 6 * o : 0; if (!o || o < 1) { x.globalAlpha = o ? 1 - o : 1; x.strokeStyle = '#1b1330'; x.lineWidth = 9; x.beginPath(); x.moveTo(cx, 40 + y); x.lineTo(cx, PH - 18); x.stroke(); x.strokeStyle = '#fff'; x.lineWidth = 4; x.stroke(); x.fillStyle = '#ff4b4b'; x.strokeStyle = '#1b1330'; x.lineWidth = 5; x.beginPath(); rr(x, cx - 15, 3 + y, 30, 50, 12); x.fill(); x.stroke(); x.globalAlpha = 1; }
  x.font = '30px Lilita, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 9; x.strokeStyle = '#1b1330'; for (const [t, tx, ty, c] of textes) { x.fillStyle = c; x.strokeText(t, tx, ty); x.fillText(t, tx, ty); }
}
