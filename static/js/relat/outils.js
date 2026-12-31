/* Relativité restreinte : outils communs aux animations de physique/relatres.
   Nécessite dynsys.js (window.Dyn) et tqc/commun.js (window.TQC). Expose window.Rel.
   Convention : l'espace est à l'horizontale, le temps monte, c = 1. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, TAU = D.TAU, LUM = '#E0A21B';
  function gam(v) { return 1 / Math.sqrt(1 - v * v); }
  function s(h) { return '<span class="sym">' + h + '</span>'; }
  function i(h) { return s('<i>' + h + '</i>'); }
  /* zone de dessin où une case d'espace et une case de temps ont la même taille : la lumière est à 45° */
  function cad(host, r, aria, max) { return T.cadre(host, (r[3] - r[2]) / (r[1] - r[0]), r, aria, max); }
  function poly(S, pts, fond, bord, ep) {
    var g = S.ctx; g.beginPath(); pts.forEach(function (p, k) { if (k) g.lineTo(S.px(p[0]), S.py(p[1])); else g.moveTo(S.px(p[0]), S.py(p[1])); }); g.closePath();
    if (fond) { g.fillStyle = fond; g.fill(); } if (bord) { g.strokeStyle = bord; g.lineWidth = ep || 1; g.stroke(); }
  }
  function quadrillage(S, x0, x1, y0, y1, coul) { var k; for (k = Math.ceil(x0); k <= x1; k++) T.trait(S, k, y0, k, y1, coul || '#E8EDF3', 1); for (k = Math.ceil(y0); k <= y1; k++) T.trait(S, x0, k, x1, k, coul || '#E8EDF3', 1); }
  /* cadran : r en pixels, val en heures (un tour = per) */
  function horloge(S, x, y, r, val, per, coul) {
    var g = S.ctx, X = S.px(x), Y = S.py(y), k, a = TAU * val / per - TAU / 4;
    g.beginPath(); g.arc(X, Y, r, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = coul; g.lineWidth = Math.max(1.6, r / 9); g.stroke();
    if (r > 13) for (k = 0; k < 12; k++) { var b = TAU * k / 12; g.beginPath(); g.moveTo(X + r * 0.78 * Math.cos(b), Y + r * 0.78 * Math.sin(b)); g.lineTo(X + r * 0.9 * Math.cos(b), Y + r * 0.9 * Math.sin(b)); g.lineWidth = 1; g.stroke(); }
    g.beginPath(); g.moveTo(X, Y); g.lineTo(X + r * 0.7 * Math.cos(a), Y + r * 0.7 * Math.sin(a)); g.lineWidth = Math.max(1.6, r / 9); g.lineCap = 'round'; g.stroke(); g.lineCap = 'butt';
  }
  function arbre(S, x, y, h, a) {      // h : hauteur en pixels, posé en (x, y)
    var g = S.ctx, X = S.px(x), Y = S.py(y); g.globalAlpha = a === undefined ? 1 : a;
    g.fillStyle = '#8A5A3B'; g.fillRect(X - h * 0.07, Y - h * 0.45, h * 0.14, h * 0.45); g.fillStyle = '#5E7F35';
    [[0, 0.68, 0.27], [-0.2, 0.56, 0.2], [0.2, 0.56, 0.2]].forEach(function (q) { g.beginPath(); g.arc(X + q[0] * h, Y - q[1] * h, q[2] * h, 0, TAU); g.fill(); }); g.globalAlpha = 1;
  }
  function voiture(S, x, y, h, coul, a, sens) {
    var g = S.ctx, X = S.px(x), Y = S.py(y), d = sens < 0 ? -1 : 1; g.globalAlpha = a === undefined ? 1 : a; g.save(); g.translate(X, Y); g.scale(d, 1);
    g.fillStyle = coul; g.beginPath(); g.moveTo(-0.62 * h, -0.14 * h); g.lineTo(-0.62 * h, -0.42 * h); g.lineTo(-0.4 * h, -0.46 * h); g.lineTo(-0.26 * h, -0.74 * h); g.lineTo(0.16 * h, -0.74 * h); g.lineTo(0.34 * h, -0.46 * h); g.lineTo(0.62 * h, -0.38 * h); g.lineTo(0.62 * h, -0.14 * h); g.closePath(); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-0.27 * h, -0.47 * h); g.lineTo(-0.18 * h, -0.66 * h); g.lineTo(0.12 * h, -0.66 * h); g.lineTo(0.23 * h, -0.47 * h); g.closePath(); g.fill();
    g.fillStyle = '#334155'; [-0.34, 0.36].forEach(function (q) { g.beginPath(); g.arc(q * h, -0.12 * h, 0.13 * h, 0, TAU); g.fill(); }); g.restore(); g.globalAlpha = 1;
  }
  function fusee(S, x, y, h, coul, ang) {   // ang : direction du nez, 0 vers la droite ; centrée en (x, y)
    var g = S.ctx; g.save(); g.translate(S.px(x), S.py(y)); g.rotate(-(ang || 0)); g.fillStyle = coul;
    g.beginPath(); g.moveTo(0.62 * h, 0); g.quadraticCurveTo(0.3 * h, -0.26 * h, -0.4 * h, -0.2 * h); g.lineTo(-0.4 * h, 0.2 * h); g.quadraticCurveTo(0.3 * h, 0.26 * h, 0.62 * h, 0); g.fill();
    g.beginPath(); g.moveTo(-0.2 * h, -0.18 * h); g.lineTo(-0.58 * h, -0.4 * h); g.lineTo(-0.44 * h, 0); g.lineTo(-0.58 * h, 0.4 * h); g.lineTo(-0.2 * h, 0.18 * h); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(0.14 * h, 0, 0.09 * h, 0, TAU); g.fill(); g.restore();
  }
  /* couleur d'un éclair jaune (570 nm) dont la longueur d'onde est multipliée par k */
  function decale(k) { var l = 570 * k, f = l > 700 ? Math.max(0.6, 1 - (l - 700) / 500) : l < 420 ? Math.max(0.6, 1 - (420 - l) / 300) : 1; return 'hsl(' + D.clamp((690 - l) / 290 * 275, 0, 275).toFixed(0) + ',85%,' + (45 * f).toFixed(0) + '%)'; }
  function pc(v) { return D.nf(v, 2) + ' <i>c</i>'; }
  function txt(v) { return D.nf(v, 2) + ' c'; }   // pastille des curseurs (texte brut)
  window.Rel = { LUM: LUM, PALE: '#F3DFAE', gam: gam, s: s, i: i, cad: cad, poly: poly, quadrillage: quadrillage, horloge: horloge, arbre: arbre, voiture: voiture, fusee: fusee, decale: decale, pc: pc, txt: txt };
})();
