// Personnages et décor (technique de Royaumes des Dômes Mini) : formes simples, fusionnées avec leur contour noir : une pièce = un seul dessin.
import * as THREE from 'three';
const G = {
  s: new THREE.SphereGeometry(.5, 16, 11), q: new THREE.SphereGeometry(.5, 8, 6), b: new THREE.BoxGeometry(1, 1, 1), c: new THREE.CylinderGeometry(.5, .5, 1, 16), k: new THREE.ConeGeometry(.5, 1, 10), p: new THREE.ConeGeometry(.5, 1, 4), t: new THREE.CylinderGeometry(.32, .5, 1, 10), i: new THREE.IcosahedronGeometry(.5, 0), o: new THREE.TorusGeometry(.4, .12, 6, 14), h: new THREE.SphereGeometry(.5, 12, 5, 0, Math.PI * 2, 0, Math.PI / 2),
};
for (const k in G) G[k] = G[k].index ? G[k].toNonIndexed() : G[k];
const col = new THREE.Color(), M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3(), N3 = new THREE.Matrix3();
const INK = '#1b1330';
// prims : [forme, couleur, x, y, z, sx, sy, sz, rx, ry, rz, sansContour]
export function build(prims, ink = .045) {
  const pos = [], nor = [], color = [], v = new THREE.Vector3(), n = new THREE.Vector3();
  const inkC = new THREE.Color(INK);
  for (const [g, c, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx, rx = 0, ry = 0, rz = 0, no] of prims) {
    const geo = G[g], P = geo.attributes.position, Nn = geo.attributes.normal; col.set(c);
    M4.compose(V.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), S.set(sx, sy, sz)); N3.getNormalMatrix(M4);
    const pts = [], nrm = [], sm = new Map();
    for (let i = 0; i < P.count; i++) {
      v.fromBufferAttribute(P, i); const key = v.toArray().map(a => Math.round(a * 500)).join(); v.applyMatrix4(M4); n.fromBufferAttribute(Nn, i).applyMatrix3(N3).normalize();
      pts.push(v.clone()); nrm.push(n.clone()); const o = sm.get(key); if (o) o.add(n); else sm.set(key, n.clone()); pts[i].key = key;
      pos.push(v.x, v.y, v.z); nor.push(n.x, n.y, n.z); const sh = .86 + .14 * Math.max(0, n.y); color.push(col.r * sh, col.g * sh, col.b * sh);
    }
    if (ink && !no) for (let i = 0; i < pts.length; i += 3) for (const j of [i, i + 2, i + 1]) {
      const m = sm.get(pts[j].key), l = m.length() || 1; pos.push(pts[j].x + m.x / l * ink, pts[j].y + m.y / l * ink, pts[j].z + m.z / l * ink); nor.push(0, -1, 0); color.push(inkC.r, inkC.g, inkC.b);
    }
  }
  const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); out.setAttribute('color', new THREE.Float32BufferAttribute(color, 3)); out.computeBoundingSphere(); return out;
}
export const eyes = (y, z, w = .17, s = .13, c = '#1b1330') => [['q', '#fff', -w, y, z, s * 1.35, s * 1.7, s * .8, 0, 0, 0, 1], ['q', '#fff', w, y, z, s * 1.35, s * 1.7, s * .8, 0, 0, 0, 1], ['q', c, -w, y, z + s * .3, s * .8, s * 1.1, s * .6, 0, 0, 0, 1], ['q', c, w, y, z + s * .3, s * .8, s * 1.1, s * .6, 0, 0, 0, 1]];
const GOLD = '#ffcb2e', PEAU = ['#ffc79a', '#c98a5b', '#8d5a3a', '#f3b58a'];
const dk = (t, k = .6) => '#' + col.set(t).multiplyScalar(k * k).getHexString(), lt = (t, k = .5) => '#' + col.set(t).lerp(new THREE.Color('#fff'), k).getHexString();
// Un candidat : très grosse tête, petit corps, grosses mains. Avant = +z. La couleur t du joueur domine toujours.
const gars = (t, o) => ({
  body: { p: [0, 0, 0], g: [['s', o.torse || t, 0, .7, 0, .84, .8, .68], ['s', lt(t, .55), 0, .66, .12, .56, .56, .5], ['s', o.peau, 0, 1.46, .02, 1.04, .96, .94], ...(o.yeux || eyes(1.5, .47, .2, .165)), ...o.plus] },
  armL: { p: [-.52, .92, .05], g: [['s', t, 0, -.1, .04, .32, .38, .32], ['s', o.main || o.peau, -.03, -.32, .14, .33]] },
  armR: { p: [.52, .92, .05], g: [['s', t, 0, -.1, .04, .32, .38, .32], ['s', o.main || o.peau, .03, -.32, .14, .33]] },
  legL: { p: [-.21, .4, 0], g: [['c', dk(t, .75), 0, -.12, 0, .28, .3, .28], ['s', o.bottes || '#fff', 0, -.28, .08, .36, .24, .5]] },
  legR: { p: [.21, .4, 0], g: [['c', dk(t, .75), 0, -.12, 0, .28, .3, .28], ['s', o.bottes || '#fff', 0, -.28, .08, .36, .24, .5]] },
});
const bouche = (y = 1.2, z = .44, w = .26) => ['s', '#7a1f3a', 0, y, z, w, .12, .1, 0, 0, 0, 1], capuche = c => ['h', c, 0, 1.5, -.08, 1.2, 1.2, 1.12], dents = (y, z, n = 5, w = .13) => Array.from({ length: n }, (_, i) => { const a = (i - (n - 1) / 2) * .33; return ['k', '#fff', Math.sin(a) * .56, y, Math.cos(a) * z, w, .2, .08, 3.14, a, 0, 1]; });
export const PERSOS = [
  ['Requin', t => gars(t, { peau: PEAU[0], plus: [capuche(t), ['s', t, 0, 1.34, -.2, 1.16, 1, .9], ['p', dk(t, .85), 0, 2.2, -.2, .16, .7, .62, -.35], ...dents(1.78, .52), ['p', dk(t, .85), 0, .75, -.55, .14, .9, .5, -1.1], bouche()] })],
  ['Cocotte', t => gars(t, { peau: t, main: lt(t), bottes: '#ff9b2f', plus: [['k', '#ffb12f', 0, 1.34, .58, .3, .42, .26, 1.57], ['s', '#ff3b4e', 0, 1.96, .12, .2, .32, .26], ['s', '#ff3b4e', 0, 2.02, -.1, .2, .4, .28], ['s', '#ff3b4e', 0, 1.94, -.32, .18, .3, .24], ['s', '#ff3b4e', 0, 1.14, .48, .14, .24, .12], ['k', lt(t), 0, .8, -.5, .5, .6, .16, -.9], ['s', lt(t), 0, .62, .16, .62, .62, .5]] })],
  ['Licorne', t => gars(t, { peau: '#fff6fb', main: '#fff6fb', bottes: GOLD, plus: [['k', GOLD, 0, 2.2, .22, .2, .66, .2, .3], ['s', '#ffd3e4', 0, 1.24, .4, .62, .42, .34], ['q', '#c96a90', -.12, 1.28, .58, .08, .08, .05, 0, 0, 0, 1], ['q', '#c96a90', .12, 1.28, .58, .08, .08, .05, 0, 0, 0, 1], ['s', t, 0, 1.98, -.08, .44, .36, .5], ['s', lt(t, .4), 0, 1.72, -.42, .46, .5, .42], ['s', t, 0, 1.3, -.5, .44, .5, .4], ['k', '#fff6fb', -.38, 1.98, -.02, .2, .36, .14, 0, 0, .35], ['k', '#fff6fb', .38, 1.98, -.02, .2, .36, .14, 0, 0, -.35]] })],
  ['Viking', t => gars(t, { peau: PEAU[3], bottes: '#7a4b2a', plus: [['h', t, 0, 1.58, -.02, 1.14, .98, 1.08], ['c', GOLD, 0, 1.6, -.02, 1.16, .1, 1.1], ['k', '#fff3dc', -.66, 1.98, 0, .24, .66, .24, 0, 0, .5], ['k', '#fff3dc', .66, 1.98, 0, .24, .66, .24, 0, 0, -.5], ['s', '#ff9a3d', 0, 1.08, .3, .74, .5, .46], ['s', '#ffb05c', -.16, 1.24, .5, .34, .14, .14, 0, 0, .25], ['s', '#ffb05c', .16, 1.24, .5, .34, .14, .14, 0, 0, -.25]] })],
  ['Cow-boy', t => gars(t, { peau: PEAU[1], bottes: '#7a4b2a', plus: [['c', t, 0, 1.78, 0, 1.66, .1, 1.5], ['t', t, 0, 2.06, 0, .92, .52, .82], ['c', GOLD, 0, 1.87, 0, .92, .1, .84], ['k', lt(t, .3), 0, 1.02, .34, .6, .4, .3, 3.14], bouche(1.22), ['b', '#3a2418', 0, 1.3, .49, .34, .08, .06, 0, 0, 0, 1]] })],
  ['Disco', t => gars(t, { peau: PEAU[2], bottes: GOLD, yeux: [['b', GOLD, 0, 1.54, .47, .86, .1, .08], ['c', '#ff5db1', -.21, 1.52, .5, .38, .1, .36, 1.57], ['c', '#ff5db1', .21, 1.52, .5, .38, .1, .36, 1.57]], plus: [['s', t, 0, 1.92, -.12, 1.5, 1.1, 1.3], ['s', lt(t, .25), -.55, 1.62, -.14, .6, .7, .7], ['s', lt(t, .25), .55, 1.62, -.14, .6, .7, .7], ['b', GOLD, 0, 1.76, .5, .9, .1, .1], bouche(1.2, .45, .3), ['i', GOLD, 0, .86, .36, .22]] })],
  ['Pirate', t => gars(t, { peau: PEAU[0], bottes: '#3a2a20', plus: [['h', t, 0, 1.56, -.03, 1.12, .96, 1.06], ['s', t, .56, 1.5, -.24, .26], ['k', t, .72, 1.3, -.28, .18, .4, .12, 0, 0, .5], ['s', '#fff', -.2, 1.86, .36, .16, .14, .1, 0, 0, 0, 1], ['s', '#fff', .16, 1.9, .34, .16, .14, .1, 0, 0, 0, 1], ['c', '#1b1330', .2, 1.5, .53, .36, .08, .38, 1.57, 0, 0, 1], ['b', '#1b1330', 0, 1.62, .47, 1, .06, .06, 0, 0, .18, 1], ['s', '#3a2418', 0, 1.02, .4, .24, .34, .2], bouche(1.2, .46), ['o', GOLD, -.55, 1.26, .06, .22, .22, .2, 0, 1.57]] })],
  ['Robot', t => gars(t, { peau: '#dfe7f5', main: '#8d97ad', bottes: '#8d97ad', yeux: [['b', '#1b1330', 0, 1.5, .44, .84, .4, .12], ['b', '#6dffd0', -.2, 1.52, .5, .2, .22, .06, 0, 0, 0, 1], ['b', '#6dffd0', .2, 1.52, .5, .2, .22, .06, 0, 0, 0, 1]], plus: [['b', t, 0, 1.92, 0, .96, .2, .86], ['c', '#8d97ad', 0, 2.14, 0, .08, .4, .08], ['s', '#ff4b6b', 0, 2.38, 0, .24], ['c', t, -.56, 1.48, 0, .4, .16, .4, 0, 0, 1.57], ['c', t, .56, 1.48, 0, .4, .16, .4, 0, 0, 1.57], ['b', '#8d97ad', 0, 1.18, .43, .36, .1, .08, 0, 0, 0, 1], ['b', GOLD, 0, .78, .32, .26, .18, .12]] })],
];
// Jacky : banane gominée, moustache, veste à paillettes, micro doré.
const paillettes = Array.from({ length: 26 }, (_, i) => { const a = i * 2.4, y = .5 + (i % 9) * .062; return ['i', i % 3 ? '#ffe27a' : '#fff', Math.sin(a) * .5, y, Math.cos(a) * .41, .07, .07, .05, 0, a, 0, 1]; });
const JACKY = ouvert => ({
  body: { p: [0, 0, 0], g: [['s', '#e3269a', 0, .74, 0, 1, .92, .8], ...paillettes, ['b', '#fff', 0, .8, .34, .3, .5, .14], ['k', GOLD, -.13, 1.04, .45, .2, .24, .14, 0, 0, -1.57], ['k', GOLD, .13, 1.04, .45, .2, .24, .14, 0, 0, 1.57], ['s', '#ffbe8c', 0, 1.52, .02, 1.04, 1, .94], ['s', '#ff9f7a', 0, 1.46, .52, .22, .2, .2], ...eyes(1.62, .45, .2, .17), ['b', '#4a2412', -.22, 1.88, .44, .3, .07, .08, 0, 0, .2, 1], ['b', '#4a2412', .22, 1.88, .44, .3, .07, .08, 0, 0, -.2, 1],
    ['s', '#5a2c14', -.17, 1.33, .52, .4, .16, .16, 0, 0, .25], ['s', '#5a2c14', .17, 1.33, .52, .4, .16, .16, 0, 0, -.25], ouvert ? ['s', '#7a1230', 0, 1.14, .4, .42, .3, .2, 0, 0, 0, 1] : ['b', '#fff', 0, 1.19, .45, .36, .1, .06, 0, 0, 0, 1], ...(ouvert ? [['b', '#fff', 0, 1.22, .47, .3, .06, .06, 0, 0, 0, 1], ['s', '#ff6b8a', 0, 1.07, .46, .22, .1, .08, 0, 0, 0, 1]] : []),
    ['s', '#5a2c14', 0, 1.98, -.06, 1.06, .5, .96], ['s', '#6e3719', .02, 2.18, .2, .86, .5, .6], ['s', '#7d4220', .1, 2.3, .36, .6, .36, .4], ['s', '#5a2c14', -.5, 1.6, -.02, .16, .44, .3], ['s', '#5a2c14', .5, 1.6, -.02, .16, .44, .3]] },
  armL: { p: [-.6, .98, .05], g: [['s', '#e3269a', 0, -.12, .04, .36, .44, .36], ['s', '#fff', -.02, -.3, .1, .32, .14, .32], ['s', '#ffbe8c', -.03, -.42, .14, .34]] },
  armR: { p: [.6, .98, .05], g: [['s', '#e3269a', 0, -.12, .04, .36, .44, .36], ['s', '#fff', .02, -.3, .1, .32, .14, .32], ['s', '#ffbe8c', .03, -.42, .14, .34], ['c', '#3a3550', .03, -.36, .34, .12, .5, .12, 1.3], ['s', GOLD, .03, -.28, .62, .28]] },
  legL: { p: [-.23, .42, 0], g: [['c', '#fff', 0, -.12, 0, .32, .32, .32], ['s', GOLD, 0, -.3, .09, .38, .24, .54]] }, legR: { p: [.23, .42, 0], g: [['c', '#fff', 0, -.12, 0, .32, .32, .32], ['s', GOLD, 0, -.3, .09, .38, .24, .54]] },
});
const cache = new Map();
// Chaque couple (personnage, couleur) a sa propre clé : deux téléphones affichent forcément la même chose.
export function modele(perso, c) {
  const id = perso + '|' + c; let m = cache.get(id); if (m) return m; const def = perso === 'jacky' ? JACKY(0) : perso === 'jackyO' ? JACKY(1) : PERSOS[perso][1](c); m = {}; for (const k in def) m[k] = { geo: build(def[k].g, .045), p: def[k].p }; cache.set(id, m); return m;
}
export const OBJETS = {
  chope: () => [['c', '#ffb21f', 0, 0, 0, .34, .44, .34], ['s', '#fff', 0, .25, 0, .4, .2, .4], ['s', '#fff', .1, .32, .05, .2, .16, .2], ['o', '#ffe9b8', .24, 0, 0, .3, .34, .4]],
  soft: () => [['t', '#5fe0ff', 0, 0, 0, .36, .46, .36, 3.14], ['c', '#ff5db1', .08, .32, 0, .05, .4, .05, 0, 0, -.3], ['s', '#ffcb2e', -.15, .24, 0, .2, .2, .06]],
  shot: () => [['t', '#ffe27a', 0, 0, 0, .24, .3, .24, 3.14], ['i', '#fff', 0, .2, 0, .1]],
  eau: () => [['t', '#bdf0ff', 0, 0, 0, .34, .48, .34, 3.14]],
  tarte: () => [['t', '#e0a050', 0, 0, 0, .62, .16, .62, 3.14], ['s', '#fff', 0, .12, 0, .54, .24, .54], ['s', '#fff', .05, .22, 0, .3, .2, .3], ['s', '#ff3b4e', 0, .34, 0, .15]],
  creme: () => [['s', '#fff', 0, 1.5, .4, .92, .74, .36, 0, 0, 0, 1], ['s', '#fff', -.36, 1.76, .34, .36, .3, .3, 0, 0, 0, 1], ['s', '#fff', .4, 1.3, .36, .4, .36, .3, 0, 0, 0, 1], ['s', '#fff7e0', .1, 1.16, .46, .3, .4, .22, 0, 0, 0, 1], ['s', '#ff3b4e', .1, 1.6, .6, .15, .15, .15, 0, 0, 0, 1], ['q', '#1b1330', -.2, 1.56, .57, .1, .12, .06, 0, 0, 0, 1], ['q', '#1b1330', .26, 1.6, .55, .1, .12, .06, 0, 0, 0, 1]],
  coffreBas: () => [['b', '#b5702f', 0, .36, 0, 1.25, .7, .86], ['b', GOLD, -.5, .36, 0, .14, .74, .9], ['b', GOLD, .5, .36, 0, .14, .74, .9], ['b', GOLD, 0, .58, .44, .26, .3, .1], ['b', '#2a1a10', 0, .72, 0, 1.05, .03, .7, 0, 0, 0, 1]],
  coffreHaut: () => [['c', '#c98040', 0, 0, .43, .86, 1.25, .56, 0, 0, 1.57], ['c', GOLD, -.5, 0, .43, .92, .14, .62, 0, 0, 1.57], ['c', GOLD, .5, 0, .43, .92, .14, .62, 0, 0, 1.57]],
  bombe: () => [['s', '#2b2540', 0, .4, 0, .7], ['c', '#4a4266', 0, .76, 0, .22, .14, .22], ['c', '#d8b070', .06, .9, 0, .06, .3, .06, 0, 0, -.4], ['i', '#ff8a1f', .14, 1.06, 0, .24], ['q', '#fff', -.14, .5, .3, .12, .14, .08, 0, 0, 0, 1], ['q', '#fff', .14, .5, .3, .12, .14, .08, 0, 0, 0, 1]],
  noeud: () => [['s', '#fff', 0, 0, 0, .3], ['k', '#ff3b4e', 0, -.34, 0, .34, .5, .06, 3.14]],
};
