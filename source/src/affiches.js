// Les 7 différences : deux affiches presque pareilles, dessinées en 400 sur 220.
// Chaque scène a un fond et des détails [x, y, rayon, dessin(alt)] ; alt vaut vrai pour la version modifiée.
export const AW = 400, AH = 220;
const N = '#1b1330'; let x;
const trait = (w = 2.5) => { x.lineWidth = w; x.strokeStyle = N; x.lineJoin = x.lineCap = 'round'; x.stroke(); };
const boite = (c, a, b, w, h, r = 3, t = 2.5) => { r = Math.min(r, w / 2, h / 2); x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); x.fillStyle = c; x.fill(); if (t) trait(t); };
const rond = (c, a, b, r, s = 1, t = 2.5) => { x.beginPath(); x.ellipse(a, b, r, r * s, 0, 0, 7); x.fillStyle = c; x.fill(); if (t) trait(t); };
const poly = (c, p, t = 2.5) => { x.beginPath(); p.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); if (c) { x.fillStyle = c; x.fill(); } if (t) trait(t); };
const ligne = (c, w, ...p) => { x.beginPath(); p.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.lineCap = x.lineJoin = 'round'; x.lineWidth = w; x.strokeStyle = c; x.stroke(); };
const arc = (c, w, a, b, r, d, f) => { x.beginPath(); x.arc(a, b, r, d, f); x.lineCap = 'round'; x.lineWidth = w; x.strokeStyle = c; x.stroke(); };
const etoile = (c, a, b, r, t = 2) => poly(c, Array.from({ length: 10 }, (_, k) => { const q = k % 2 ? r * .45 : r, g = k * Math.PI / 5 - Math.PI / 2; return [a + Math.cos(g) * q, b + Math.sin(g) * q]; }), t);
const bouteille = (c, a, etiq, h = 30) => { boite(c, a - 7, 62 - h, 14, h, 4); boite(c, a - 3, 62 - h - 10, 6, 11, 2); boite('#fff4d6', a - 6, 62 - h + 9, 12, 11, 1, 1.5); etiq?.(a, 62 - h + 14.5); };

export const SCENES = [
  { nom: 'Le bar de Kader', fond() {
    x.fillStyle = '#5b2aa8'; x.fillRect(0, 0, AW, AH); x.fillStyle = '#6a35bd'; for (let i = 0; i < 10; i++) x.fillRect(i * 44, 0, 22, AH);
    boite('#8a5228', 14, 62, 172, 8, 2); boite('#b8733a', -5, 150, 410, 80, 2); boite('#ffcb2e', -5, 145, 410, 10, 2); for (let i = 0; i < 6; i++) boite('#a3622f', 8 + i * 66, 193, 54, 40, 4, 2);
    // Kader, derrière le comptoir.
    boite(N, 172, 112, 56, 34, 14); poly('#fff', [[190, 113], [210, 113], [200, 136]], 2); rond('#6b3f24', 200, 92, 21, 1.05); arc('#fff', 4, 200, 97, 9, .35, 2.8);
  }, e: [
    [345, 34, 19, a => { rond('#fff4d6', 345, 34, 17); a ? ligne(N, 3, [345, 23], [345, 34], [336, 38]) : ligne(N, 3, [345, 23], [345, 34], [354, 34]); }],
    [232, 24, 20, a => { boite(N, 205, 10, 54, 26, 6); x.font = '18px Lilita, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#8ff0ff'; x.fillText(a ? 'BRA' : 'BAR', 232, 24); }],
    [32, 45, 15, a => { if (!a) bouteille('#2fc95a', 32); }],
    [66, 45, 15, a => bouteille(a ? '#2f8dff' : '#ff4b4b', 66, (p, q) => rond('#1b1330', p, q, 2.5, 1, 0))],
    [100, 42, 15, a => bouteille('#ffb21f', 100, (p, q) => a ? ligne('#e3269a', 3, [p - 3, q], [p + 3, q]) : etoile('#e3269a', p, q, 5, 0), 36)],
    [152, 52, 24, a => { for (const p of a ? [136, 154] : [134, 152, 170]) { poly('#dff4ff', [[p - 8, 40], [p + 8, 40], [p, 52]], 2); ligne(N, 2, [p, 52], [p, 61]); ligne(N, 2.5, [p - 5, 61], [p + 5, 61]); } }],
    [288, 28, 17, a => { ligne(N, 2.5, [288, 0], [288, 16]); if (!a) { x.globalAlpha = .28; poly('#ffe27a', [[276, 30], [300, 30], [318, 88], [258, 88]], 0); x.globalAlpha = 1; } poly('#ff8a1f', [[280, 14], [296, 14], [304, 31], [272, 31]]); if (!a) rond('#fff3b0', 288, 33, 5, .8, 2); }],
    [368, 94, 24, a => { boite('#ffcb2e', 344, 72, 48, 42, 3); boite('#8fd8ff', 349, 77, 38, 32, 1, 2); poly('#fff', [[350, 108], [364, 88], [374, 101], [380, 94], [386, 108]], 2); if (!a) rond('#ffb21f', 378, 85, 4, 1, 1.5); }],
    [292, 112, 20, a => { rond('#fff4d6', 292, 112, 18); rond('#ff4b4b', 292, 112, 12); rond('#fff4d6', 292, 112, 7, 1, 1.5); rond('#2fc95a', 292, 112, 3, 1, 0); if (!a) { ligne(N, 3, [292, 112], [303, 100]); poly('#2f8dff', [[301, 97], [309, 92], [307, 102]], 1.5); } }],
    [200, 126, 13, a => { if (a) { poly('#ff5db1', [[197, 116], [203, 116], [206, 137], [200, 143], [194, 137]], 2); } else { poly('#ff5db1', [[200, 120], [189, 114], [189, 127]], 2); poly('#ff5db1', [[200, 120], [211, 114], [211, 127]], 2); } }],
    [200, 88, 14, a => { if (a) { rond('#8ff0ff', 191, 88, 7.5); rond('#8ff0ff', 209, 88, 7.5); } else { boite(N, 183, 82, 15, 11, 3); boite(N, 202, 82, 15, 11, 3); } ligne(N, 2.5, [197, 86], [203, 86]); }],
    [118, 128, 18, a => { boite('#ffab1a', 107, 112, 22, 33, 3); arc(N, 4, 131, 128, 8, -1.4, 1.4); if (!a) for (const [p, q] of [[111, 111], [118, 108], [125, 111]]) rond('#fff', p, q, 6, 1, 2); }],
    [160, 173, 18, a => { rond('#e8f4ff', 160, 175, 24, .42); for (const p of a ? [150, 160] : [146, 157, 168]) { rond('#c94a40', p, 171, 7, .8, 2); rond('#ffd9cc', p - 1, 170, 1.6, 1, 0); rond('#ffd9cc', p + 3, 172, 1.4, 1, 0); } }],
    [252, 170, 17, a => { if (!a) { ligne(N, 2.5, [256, 164], [262, 147]); poly('#ff4b4b', [[262, 146], [275, 150], [261, 155]], 1.8); } for (const p of [244, 252, 260]) rond('#7fbf3a', p, 165, 5, .9, 2); poly('#ff8a1f', [[236, 168], [268, 168], [262, 182], [242, 182]]); }],
    [330, 128, 19, a => { boite('#cfd6e6', 324, 118, 12, 28, 3); boite('#cfd6e6', 316, 124, 14, 6, 2); a ? rond('#ffcb2e', 330, 108, 8) : boite('#ff4b4b', 325, 98, 10, 20, 4); }],
    [368, 170, 16, a => { boite('#fff4d6', 361, 166, 14, 18, 3); ligne(N, 2, [368, 166], [368, 161]); if (!a) { poly('#ff8a1f', [[368, 146], [374, 157], [368, 162], [362, 157]], 2); } }],
    [52, 124, 24, a => { arc('#ff9d3c', 6, 76, 133, a ? 9 : 10, a ? 0 : 3.4, a ? 2.4 : 6); rond('#ff9d3c', 56, 136, 17, .6); rond('#ff9d3c', 42, 121, 12); poly('#ff9d3c', [[32, 114], [33, 102], [41, 110]], 2); poly('#ff9d3c', [[44, 110], [51, 102], [52, 114]], 2); rond(N, 38, 120, 2, 1, 0); rond(N, 47, 120, 2, 1, 0); arc(N, 1.8, 42.500, 124, 3, .3, 2.8); }],
  ] },
  { nom: 'Vacances à la plage', fond() {
    x.fillStyle = '#7fd4ff'; x.fillRect(0, 0, AW, AH); x.fillStyle = '#b5e8ff'; x.fillRect(0, 55, AW, 40); boite('#2f8dff', -5, 92, 410, 60, 2); for (let i = 0; i < 9; i++) arc('#9fd0ff', 2.5, 20 + i * 46, 118 + (i % 2) * 12, 8, 3.4, 6); x.beginPath(); x.moveTo(-5, 146); x.quadraticCurveTo(110, 128, 220, 144); x.quadraticCurveTo(320, 156, 405, 138); x.lineTo(405, 230); x.lineTo(-5, 230); x.closePath(); x.fillStyle = '#ffe0a0'; x.fill(); trait(); for (let i = 0; i < 30; i++) rond('#e8bf74', (i * 67) % 400, 158 + (i * 29) % 58, 1.4, 1, 0);
  }, e: [
    [338, 34, 22, a => { for (let k = 0; k < 10; k++) { const g = k * .628; ligne('#ffb21f', 4, [338 + Math.cos(g) * 22, 34 + Math.sin(g) * 22], [338 + Math.cos(g) * 28, 34 + Math.sin(g) * 28]); } rond('#ffcb2e', 338, 34, 18); arc(N, 2.5, 338, 38, 7, .3, 2.8); if (a) { rond(N, 332, 31, 2.2, 1, 0); rond(N, 344, 31, 2.2, 1, 0); } else { boite(N, 325, 27, 12, 8, 3); boite(N, 339, 27, 12, 8, 3); ligne(N, 2, [325, 29], [351, 29]); } }],
    [60, 32, 24, a => { for (const [p, q, r] of a ? [[48, 36, 11], [64, 34, 13]] : [[42, 36, 11], [58, 29, 14], [76, 35, 12]]) rond('#fff', p, q, r, .85); }],
    [172, 80, 22, a => { poly('#fff', [[172, 52], [172, 88], [150, 88]]); poly(a ? '#2fc95a' : '#ff4b4b', [[176, 58], [176, 88], [194, 88]]); poly('#8a5228', [[148, 91], [198, 91], [188, 104], [156, 104]]); }],
    [232, 32, 19, a => { for (const [p, q] of a ? [[228, 34]] : [[222, 26], [242, 38]]) { arc(N, 3, p - 6, q + 3, 6.5, 3.6, 6); arc(N, 3, p + 6, q + 3, 6.5, 3.4, 5.9); } }],
    [268, 78, 21, a => { poly('#7a4a9e', [[244, 92], [261, 66], [275, 66], [292, 92]]); poly('#ff6a2b', [[261, 66], [275, 66], [272, 74], [268, 70], [264, 75]], 1.8); if (!a) { rond('#d8d2e8', 268, 57, 6, .9, 2); rond('#d8d2e8', 276, 48, 5, .9, 2); } }],
    [38, 106, 19, a => { const s = a ? -1 : 1, X = p => 38 + p * s; rond('#ffcb2e', 38, 112, 17, .5); rond('#ffcb2e', X(8), 98, 9); poly('#ff8a1f', [[X(16), 97], [X(25), 100], [X(16), 103]], 2); rond(N, X(10), 96, 2, 1, 0); }],
    [90, 122, 28, a => { ligne(N, 6, [104, 108], [112, 184]); ligne('#fff4d6', 3, [104, 108], [112, 184]); const p = [[62, 134], [70, 114], [86, 103], [104, 100], [122, 104], [138, 116], [146, 136]]; poly('#fff', p); poly('#ff4b8b', [[86, 103], [104, 100], [122, 104], [118, 136], [90, 135]], 2); if (a) poly('#ff4b8b', [[62, 134], [70, 114], [77, 108], [74, 134]], 2); rond('#ffcb2e', 104, 99, 4, 1, 2); }],
    [160, 194, 25, a => { poly('#2fc95a', [[134, 180], [184, 180], [192, 208], [126, 208]]); if (a) for (const [p, q] of [[145, 188], [160, 200], [175, 188], [140, 202], [180, 202]]) rond('#fff', p, q, 3.500, 1, 0); else for (const k of [.3, .7]) ligne('#fff', 5, [134 - 8 * k + 3, 180 + 28 * k], [184 + 8 * k - 3, 180 + 28 * k]); }],
    [214, 166, 20, a => { boite('#ff4b4b', 196, 158, 38, 24, 3); boite('#fff', 193, 150, 44, 10, 3); if (a) rond('#fff', 215, 170, 6, 1, 2); else etoile('#fff', 215, 170, 8); }],
    [250, 200, 20, a => { for (const s of a ? [1] : [-1, 1]) { ligne(N, 4, [250 + s * 11, 200], [250 + s * 18, 192]); rond('#ff6a2b', 250 + s * 19, 188, 5.500); } for (const s of [-1, 1]) ligne(N, 2.5, [250 + s * 10, 207], [250 + s * 17, 211]); rond('#ff6a2b', 250, 203, 13, .7); rond('#fff', 245, 195, 3.500, 1, 1.8); rond('#fff', 255, 195, 3.500, 1, 1.8); rond(N, 245, 195, 1.200, 1, 0); rond(N, 255, 195, 1.200, 1, 0); }],
    [366, 104, 27, a => { ligne(N, 13, [376, 176], [370, 140], [366, 100]); ligne('#b8733a', 8, [376, 176], [370, 140], [366, 100]); for (const [p, q] of [[334, 92], [340, 74], [366, 68], [392, 78], [398, 98]]) { x.beginPath(); x.moveTo(366, 98); x.quadraticCurveTo((366 + p) / 2, q - 14, p, q + 12); x.quadraticCurveTo((366 + p) / 2 + 2, q + 4, 366, 98); x.closePath(); x.fillStyle = '#2fa84a'; x.fill(); trait(2); } if (!a) { rond('#7a4a22', 360, 103, 5.500, 1, 2); rond('#7a4a22', 371, 105, 5.500, 1, 2); } }],
    [274, 158, 17, a => { rond('#fff', 274, 158, 14); poly(a ? '#ffcb2e' : '#2f8dff', [[274, 158], [263, 149], [274, 144], [285, 149]], 1.8); poly('#ff4b8b', [[274, 158], [264, 168], [274, 172], [284, 168]], 1.8); }],
    [324, 184, 22, a => { boite('#e8b860', 304, 180, 40, 26, 2); boite('#e8b860', 301, 172, 11, 34, 2); boite('#e8b860', 336, 172, 11, 34, 2); boite('#e8b860', 317, 164, 14, 24, 2); boite(N, 319, 194, 10, 12, 4, 0); if (!a) { ligne(N, 2.5, [324, 164], [324, 148]); poly('#ff4b4b', [[324, 148], [337, 153], [324, 158]], 1.8); } }],
    [28, 196, 17, a => { a ? (poly('#ffb6d9', [[28, 208], [14, 192], [20, 183], [36, 183], [42, 192]]), ligne(N, 1.8, [28, 206], [24, 185]), ligne(N, 1.8, [28, 206], [33, 185])) : etoile('#ff8a1f', 28, 196, 16, 2.5); }],
    [78, 200, 17, a => { for (const p of a ? [78] : [70, 86]) { rond('#2f8dff', p, 200, 6, 1.9); ligne('#fff', 2.5, [p, 192], [p - 4, 199]); ligne('#fff', 2.5, [p, 192], [p + 4, 199]); } }],
    [380, 196, 17, a => { poly('#ff9ad2', [[370, 186], [392, 186], [388, 210], [374, 210]]); ligne(N, 2.5, [384, 186], [390, 172]); if (!a) { x.beginPath(); x.arc(376, 183, 11, Math.PI, 0); x.closePath(); x.fillStyle = '#ffcb2e'; x.fill(); trait(2); } }],
  ] },
];
// Dessine une affiche ; alt : les détails modifiés.
export function affiche(ctx, s, alt) { x = ctx; x.clearRect(0, 0, AW, AH); SCENES[s].fond(); SCENES[s].e.forEach(([, , , f], i) => f(alt.includes(i))); }
export function cercle(ctx, s, i, c, k = 1) { const [a, b, r] = SCENES[s].e[i]; for (const [w, q] of [[7, N], [4, c]]) { ctx.beginPath(); ctx.arc(a, b, (r + 3) * k, 0, 7); ctx.lineWidth = w; ctx.strokeStyle = q; ctx.stroke(); } }
// Le détail touché, parmi ceux de la liste, ou -1.
export function touche(s, l, a, b) { let m = -1, d = 1e9; for (const i of l) { const [p, q, r] = SCENES[s].e[i], g = Math.hypot(a - p, b - q); if (g < r + 9 && g < d) { d = g; m = i; } } return m; }
