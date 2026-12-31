/* Mécanique quantique : outils communs aux animations de physique/quantique.
   Nécessite dynsys.js (window.Dyn) et tqc/commun.js (window.TQC). Expose window.Qu. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, TAU = D.TAU;
  function b(x) { return '<b>' + x + '</b>'; }
  function s(h) { return '<span class="sym">' + h + '</span>'; }
  function ket(h) { return s('|' + h + '⟩'); }
  function pct(x, d) { return D.nf(100 * x, d || 0) + ' %'; }
  /* polygone en coordonnées de la scène */
  function poly(S, pts, fond, bord, ep) {
    var g = S.ctx; g.beginPath(); pts.forEach(function (p, k) { if (k) g.lineTo(S.px(p[0]), S.py(p[1])); else g.moveTo(S.px(p[0]), S.py(p[1])); }); g.closePath();
    if (fond) { g.fillStyle = fond; g.fill(); } if (bord) { g.strokeStyle = bord; g.lineWidth = ep || 1; g.stroke(); }
  }
  function rect(S, x0, y0, x1, y1, fond, bord, ep) { poly(S, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], fond, bord, ep); }
  /* rectangle arrondi, rayon en pixels */
  function boite(S, x0, y0, x1, y1, r, fond, bord, ep) {
    var g = S.ctx, X = S.px(x0), Y = S.py(y1), w = S.px(x1) - X, h = S.py(y0) - Y;
    g.beginPath(); if (g.roundRect) g.roundRect(X, Y, w, h, r); else g.rect(X, Y, w, h);
    if (fond) { g.fillStyle = fond; g.fill(); } if (bord) { g.strokeStyle = bord; g.lineWidth = ep || 1.5; g.stroke(); }
  }
  /* cercle : rayon en unités de la scène */
  function cercle(S, x, y, r, fond, bord, ep, tirets) {
    var g = S.ctx; g.beginPath(); g.arc(S.px(x), S.py(y), Math.abs(S.px(x + r) - S.px(x)), 0, TAU);
    if (fond) { g.fillStyle = fond; g.fill(); } if (bord) { g.setLineDash(tirets || []); g.strokeStyle = bord; g.lineWidth = ep || 1.5; g.stroke(); g.setLineDash([]); }
  }
  /* petit texte dessiné dans le canevas (chiffres, signes) ; taille en pixels */
  function mot(S, t, x, y, px, coul, gras) {
    var g = S.ctx; px = Math.max(px, 9.5); g.fillStyle = coul; g.font = (gras ? '700 ' : '') + px + 'px "Work Sans", system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, S.px(x), S.py(y));
  }
  function mel(a, c, t) { return a + (c - a) * t; }
  function lisse(t) { t = D.clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  /* rotation de v autour de l'axe unitaire n */
  function tourner(v, n, a) {
    var c = Math.cos(a), q = Math.sin(a), p = (v[0] * n[0] + v[1] * n[1] + v[2] * n[2]) * (1 - c);
    return [v[0] * c + (n[1] * v[2] - n[2] * v[1]) * q + n[0] * p, v[1] * c + (n[2] * v[0] - n[0] * v[2]) * q + n[1] * p, v[2] * c + (n[0] * v[1] - n[1] * v[0]) * q + n[2] * p];
  }
  function sg(x, d) { var t = D.nf(Math.abs(x), d === undefined ? 2 : d); return x < 0 && /[1-9]/.test(t) ? '−' + t : t; }
  window.Qu = { b: b, s: s, ket: ket, pct: pct, poly: poly, rect: rect, boite: boite, cercle: cercle, mot: mot, mel: mel, lisse: lisse, tourner: tourner, sg: sg };
})();
