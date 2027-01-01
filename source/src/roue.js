// La roue : un disque dessiné une fois, qui tourne, et un cadre fixe avec ses ampoules et deux pintes au centre, qui trinquent à l'arrêt.
import { JEUX, LISTE } from './minijeux.js';
const N = '#1b1330', TAU = Math.PI * 2, R = 264;
const TONS = { solo: [['#ff7fb0', '#f0287f'], ['#f75fa6', '#c4137a']], ffa: [['#ffd45c', '#ff9d14'], ['#ffb950', '#f5761a']], duo: [['#6fc0ff', '#1f72ea'], ['#6fc0ff', '#1f72ea']], '+2': [['#6ff09a', '#16a34a']], '+5': [['#57408f', '#150c2b']] };
export const LEGENDE = [['#f0287f', '1 contre 3'], ['#ff9d14', 'Chacun pour soi'], ['#1f72ea', '2 contre 2']];
// Un « chacun pour soi » entre chaque groupe, pour que les couleurs alternent tout autour.
const par = m => LISTE.filter(k => JEUX[k].mode === m), F = par('ffa'), s = par('solo'), d = par('duo'), O = [[s[0]], ['+2'], [s[1], d[0]], [s[2]], [d[1], s[3]], ['+5'], [s[4], d[2]], [d[3]], ...s.slice(5).map(k => [k]), ...d.slice(4).map(k => [k])];
export const CASES = Array.from({ length: Math.max(F.length, O.length) }, (_, i) => [F[i], ...(O[i] || [])]).flat().filter(Boolean);

// Petits dessins, dans un carré de 40 centré sur 0.
let x; const trait = (c, l = 3.5) => { if (c) { x.fillStyle = c; x.fill(); } if (l) { x.lineWidth = l; x.strokeStyle = N; x.stroke(); } };
const rond = (c, a, b, r, l) => { x.beginPath(); x.arc(a, b, r, 0, TAU); trait(c, l); }, poly = (c, p, l) => { x.beginPath(); p.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); trait(c, l); }, bloc = (c, a, b, w, h, l) => poly(c, [[a, b], [a + w, b], [a + w, b + h], [a, b + h]], l), ligne = (c, l, ...p) => { x.beginPath(); p.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.lineWidth = l; x.strokeStyle = c; x.stroke(); };
const chope = () => { x.beginPath(); x.arc(9, 3, 7, -1.5, 1.5); x.lineWidth = 9; x.strokeStyle = N; x.stroke(); x.lineWidth = 3; x.strokeStyle = '#fff'; x.stroke(); bloc('#ffb21f', -12, -9, 20, 25); ligne('#ffe08a', 3, [-6, -2], [-6, 10]); ligne('#ffe08a', 3, [1, -2], [1, 10]); for (const [a, b, r] of [[-10, -10, 6], [6, -10, 6], [-2, -13, 7]]) rond('#fff', a, b, r); rond('#fff', -2, -9, 6, 0); };
const DESSINS = {
  tartes() { poly('#d98a3a', [[-17, 2], [17, 2], [11, 15], [-11, 15]]); for (const [a, b, r] of [[-10, -1, 7], [10, -1, 7], [0, -5, 9]]) rond('#fff', a, b, r); bloc('#fff', -11, -3, 22, 5, 0); rond('#ff3b4e', 0, -14, 4.5); },
  coffre() { x.beginPath(); x.moveTo(-16, -2); x.quadraticCurveTo(-16, -15, 0, -15); x.quadraticCurveTo(16, -15, 16, -2); x.closePath(); trait('#b8703a'); bloc('#8f4f24', -16, -2, 32, 16); bloc('#ffcb2e', -5, -6, 10, 11); rond(N, 0, 0, 2, 0); },
  aveugle() { x.beginPath(); x.arc(-1, 0, 16, .9, 5.1); x.quadraticCurveTo(-8, 2, 9, 12.5); x.closePath(); trait('#ffe066'); rond('#8a4bff', 10, -7, 3, 2.5); },
  videur() { ligne(N, 5, [-17, -6], [17, -6]); for (const a of [-9, 9]) { x.beginPath(); x.moveTo(a - 8, -7); x.lineTo(a + 8, -7); x.quadraticCurveTo(a + 8, 8, a, 8); x.quadraticCurveTo(a - 8, 8, a - 8, -7); trait('#2b2250'); ligne('#fff', 2.5, [a - 4, -3], [a - 1, -3]); } },
  soleil() { x.beginPath(); x.moveTo(-18, 0); x.quadraticCurveTo(0, -20, 18, 0); x.quadraticCurveTo(0, 20, -18, 0); trait('#fff'); rond('#2f8dff', 0, 0, 7.5); rond(N, 0, 0, 3.2, 0); rond('#fff', 2.5, -2.5, 1.8, 0); },
  degaine() { poly('#ffe03b', [[4, -18], [-12, 3], [-2, 3], [-5, 18], [12, -5], [2, -5]]); },
  pinte: chope,
  coupe() { poly('#ffcb2e', [[-17, 4], [14, -13], [17, 4]]); bloc('#ffb21f', -17, 4, 34, 11); rond('#e08a00', -6, 10, 3, 0); rond('#e08a00', 8, 9, 2.5, 0); rond('#e08a00', 7, -2, 3, 0); },
  chrono() { bloc('#ff3b4e', -4, -19, 8, 6); rond('#ff3b4e', 0, 2, 15); rond('#fff', 0, 2, 10, 2.5); ligne(N, 3, [0, 2], [0, -4]); ligne(N, 3, [0, 2], [4, 4]); },
  differences() { ligne(N, 10, [5, 5], [14, 14]); ligne('#ff8a1f', 4.5, [6, 6], [14, 14]); rond('#a8e6ff', -3, -3, 11.5, 4); ligne('#fff', 3, [-9, -4], [-5, -9]); },
  babyfoot() { ligne(N, 6, [-19, -5], [19, -5]); ligne('#cfd6e6', 2, [-18, -5], [18, -5]); bloc('#2f8dff', -6, -9, 12, 16); bloc('#2f8dff', -4, 7, 8, 8); rond('#ffc79a', 0, -13, 5); rond('#fff', 13, 11, 5); },
  bouchons() { x.save(); x.rotate(.6); bloc('#1f8a4c', -7, -2, 14, 20); poly('#1f8a4c', [[-7, -2], [-3, -9], [3, -9], [7, -2]]); bloc('#fff', -7, 4, 14, 7, 2.5); bloc('#ffcb2e', -4, -12, 8, 5); x.restore(); bloc('#d99a55', 7, -18, 8, 7, 3); ligne('#fff', 3, [2, -18], [4, -14]); ligne('#fff', 3, [17, -6], [13, -8]); },
  vote() { bloc('#fff', -7, -18, 14, 16); ligne('#ff3b4e', 3, [-3, -14], [3, -8]); ligne('#ff3b4e', 3, [3, -14], [-3, -8]); bloc('#8a4bff', -16, -3, 32, 18); ligne(N, 3.5, [-9, 2], [9, 2]); },
  pistolets() { poly('#2fc95a', [[-15, -10], [12, -10], [12, -1], [1, -1], [-3, 13], [-13, 13], [-10, -1], [-15, -1]]); bloc('#ffcb2e', -8, -16, 11, 6); rond('#3fb4ff', 17, -6, 3.5, 2.5); },
  sumo() { rond('#ff4b4b', -9, 4, 9.5); rond('#2f8dff', 9, 4, 9.5); poly('#ffe03b', [[0, -19], [3, -12], [10, -12], [4, -7], [0, -2], [-4, -7], [-10, -12], [-3, -12]], 2.5); for (const [a, k] of [[-9, 1], [9, -1]]) rond(N, a + k * 4, 2, 1.8, 0); },
  corde() { ligne(N, 11, [-18, 3], [18, 3]); ligne('#e8c38a', 5.5, [-18, 3], [18, 3]); for (const a of [-12, -6, 6, 12]) ligne('#a87a3c', 2, [a - 1.5, 5.5], [a + 1.5, .5]); poly('#ff3b4e', [[-5, -2], [5, -2], [5, 16], [0, 11], [-5, 16]], 3); },
  telepathie() { for (const l of [3.5, 0]) for (const [a, b, r] of [[-9, -3, 8], [9, -3, 8], [0, -8, 9], [0, 1, 8]]) rond('#fff', a, b, r, l); rond('#fff', -8, 13, 3.5, 2.5); for (const a of [-7, 0, 7]) rond('#8a4bff', a, -4, 2.3, 0); },
  '+2': chope,
  '+5'() { poly('#ffcb2e', [[-16, 12], [-18, -10], [-8, -1], [0, -15], [8, -1], [18, -10], [16, 12]]); rond('#ff3b4e', 0, 5, 3, 2); rond('#3fb4ff', -9, 6, 2.2, 1.5); rond('#3fb4ff', 9, 6, 2.2, 1.5); },
};

// g : la case gagnante ; les autres s'assombrissent une fois la roue arrêtée.
export function disque(cv, g = -1) {
  const n = CASES.length, D = Math.PI / n, vu = {}; x = cv.getContext('2d'); x.setTransform(cv.width / 600, 0, 0, cv.width / 600, cv.width / 2, cv.width / 2); x.clearRect(-300, -300, 600, 600); x.lineJoin = x.lineCap = 'round';
  CASES.forEach((k, i) => {
    const J = JEUX[k], m = J ? J.mode : k, t = J ? J.court : k + ' GORGÉES', a = i * TAU / n - Math.PI / 2; vu[m] = (vu[m] || 0) + 1; const [c1, c2] = TONS[m][vu[m] % TONS[m].length], f = x.createRadialGradient(0, 0, 50, 0, 0, R); f.addColorStop(0, c2); f.addColorStop(1, c1);
    const part = () => { x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, R, a - D, a + D); x.closePath(); }; part(); x.fillStyle = f; x.fill(); x.lineWidth = 5; x.strokeStyle = N; x.stroke();
    x.save(); x.rotate(a); x.beginPath(); x.moveTo(70, -70 * Math.tan(D) + 4.5); x.lineTo(R - 4, -(R - 4) * Math.tan(D) * .985 + 5); x.lineWidth = 2.5; x.strokeStyle = '#ffffff66'; x.stroke();
    // Les lettres grandissent du centre vers le bord, comme la part. On prend la plus grande taille qui tient entre 200 et 74.
    x.font = '100px Lilita'; x.textAlign = 'right'; x.textBaseline = 'middle'; const larg = [...t].map(c => x.measureText(c).width / 100), lettres = P => { let r = 200; const l = []; for (let q = t.length - 1; q >= 0; q--) { const p = P * (.12 + .88 * r / 200); l.push([t[q], r, p]); r -= larg[q] * p; } return [l, r]; };
    let P = 47; while (lettres(P)[1] < 74) P--; const L = lettres(P)[0]; x.strokeStyle = N; for (const [c, r, p] of L) { x.font = p + 'px Lilita'; x.lineWidth = p * .24; x.strokeText(c, r, 1 + p * .04); } x.fillStyle = k === '+5' ? '#ffcb2e' : '#fff'; for (const [c, r, p] of L) { x.font = p + 'px Lilita'; x.fillText(c, r, 1); }
    x.translate(231, 0); x.rotate(Math.PI / 2); x.beginPath(); x.arc(0, 3, 27, 0, TAU); x.fillStyle = N; x.fill(); x.beginPath(); x.arc(0, 0, 26, 0, TAU); x.fillStyle = k === '+5' ? '#8a4bff' : '#fff6e0'; x.fill(); x.lineWidth = 4; x.strokeStyle = N; x.stroke(); DESSINS[k] && DESSINS[k](); x.restore();
    if (g >= 0 && g !== i) { part(); x.fillStyle = '#1b133088'; x.fill(); }
  });
  if (g >= 0) { const a = g * TAU / n - Math.PI / 2; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, R - 3, a - D, a + D); x.closePath(); x.lineWidth = 9; x.strokeStyle = '#fff'; x.stroke(); }
}
const AMP = 20, rayon = 282;
// Une pinte, anse à gauche, centrée sur 0 ; l'autre est son reflet.
const PINTE = `<path d="M-13-8H-20Q-25-8-25-3V7Q-25 12-20 12H-13" fill="none" stroke="${N}" stroke-width="11"/><path d="M-13-8H-20Q-25-8-25-3V7Q-25 12-20 12H-13" fill="none" stroke="#fff" stroke-width="4.500"/><path d="M-14-16H14L12 22Q12 25 8 25H-8Q-12 25-12 22Z" fill="#ffb21f" stroke="${N}" stroke-width="4" stroke-linejoin="round"/><path d="M-6-4V16M1-4V16M8-4V16" stroke="#ffe08a" stroke-width="3.500" stroke-linecap="round"/><path d="M-17-13Q-22-22-13-25Q-9-33 0-29Q9-34 13-25Q22-22 17-13Q13-8 9-12Q7-3 2-6Q0-10-3-11Q-12-7-17-13Z" fill="#fff" stroke="${N}" stroke-width="4" stroke-linejoin="round"/>`;
const GOUTTES = [[-34, -34, 5], [-15, -50, 6.5], [6, -56, 5], [22, -46, 7], [38, -28, 4.5], [0, -40, 4]];
export const cadre = () => `<svg viewBox="-300 -300 600 600" aria-hidden="true"><defs><linearGradient id="orR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".35" stop-color="#ffc21f"/><stop offset=".7" stop-color="#e58a00"/><stop offset="1" stop-color="#ffd452"/></linearGradient><linearGradient id="lui" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="omb"><stop offset=".86" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></radialGradient></defs>
<circle r="${R}" fill="url(#omb)"/><path d="M-225-92A243 243 0 0 1 225-92Q0-190-225-92Z" fill="url(#lui)"/><circle r="${rayon}" fill="none" stroke="${N}" stroke-width="36"/><circle r="${rayon}" fill="none" stroke="url(#orR)" stroke-width="27"/>${Array.from({ length: AMP }, (_, i) => { const a = (i + .5) * TAU / AMP, p = `cx="${(Math.cos(a) * rayon).toFixed(1)}" cy="${(Math.sin(a) * rayon).toFixed(1)}"`; return `<circle ${p} r="8.500" fill="#b4560a" stroke="${N}" stroke-width="2.500"/><g class="amp${i % 2 ? ' b' : ''}"><circle ${p} r="14" fill="#fff6c0" opacity=".45"/><circle ${p} r="7.500" fill="#fffbe0"/></g>`; }).join('')}
<circle r="60" cy="4" fill="${N}"/><circle r="58" fill="url(#orR)" stroke="${N}" stroke-width="5"/><circle r="47" fill="#5b2aa8" stroke="${N}" stroke-width="4"/><g transform="translate(0 5)"><g transform="translate(-20 0)"><g class="pinteR">${PINTE}</g></g><g transform="translate(20 0) scale(-1 1)"><g class="pinteR">${PINTE}</g></g>${GOUTTES.map(([a, b, r]) => `<circle class="goutte" style="--x:${a}px;--y:${b}px" cy="-20" r="${r}" fill="#fff" stroke="${N}" stroke-width="2.500"/>`).join('')}</g></svg><b class="fleche"><svg viewBox="0 0 60 74"><path d="M30 70L6 26A25 25 0 1 1 54 26Z" fill="#ff2f7d" stroke="${N}" stroke-width="6" stroke-linejoin="round"/><circle cx="30" cy="25" r="11" fill="#fff" stroke="${N}" stroke-width="5"/><path d="M14 18A19 19 0 0 1 25 8" stroke="#ffb3d0" stroke-width="4" fill="none" stroke-linecap="round"/></svg></b>`;
