/* ER = EPR (physique/quantique/erepr). Nécessite outils.js.
   er-penrose, er-page. Les surfaces er-pont et er-decoud sont en 3D, dans erepr3d.js */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, Q = window.Qu;
  if (!Q) return;
  var C = T.C, nf = D.nf, b = Q.b, LUM = '#E0A21B';

  /* ---------- diagramme de Penrose : deux plongeurs ---------- */
  function Penrose(host) {
    var tA = -1.5, tB = -1.1, R = 1.6, v = 0.86, h = 9, S = T.cadre(host, 0.6, [-2.15, 2.15, -1.2, 1.38], 'Diagramme de Penrose de deux trous noirs reliés. Alice plonge à gauche, Bob à droite. Ils peuvent se croiser à l\'intérieur avant la singularité.', 620);
    var info = T.infos(host, 'Ils se croisent <b>à l\'intérieur</b>, avant de finir tous les deux sur la singularité. Aucun des deux ne peut le raconter dehors.'), ctl = T.commandes(host), mode = 0;
    T.etq(S, 'singularité', 0, 1.2, null, C.rouge); T.etq(S, 'dehors,<br>côté Alice', -1.72, 0, null, C.rose); T.etq(S, 'dehors,<br>côté Bob', 1.72, 0, null, C.bleu); T.etq(S, 'intérieur<br>commun', 0, 0.42, null, C.doux); T.etq(S, 'passé', 0, -0.55, null, C.gris);
    function lieu(t) { var a = Math.atan(R * Math.exp(t)) * 2 / Math.PI, c = Math.atan(R * Math.exp(-t)) * 2 / Math.PI; return [a + c, a - c]; }
    function dessiner() {
      T.effacer(S); var i, z = []; Q.poly(S, [[0, 0], [1, 1], [2, 0], [1, -1]], '#EAF2F8'); Q.poly(S, [[0, 0], [-1, 1], [-2, 0], [-1, -1]], '#F9EDF3'); Q.poly(S, [[0, 0], [1, 1], [-1, 1]], '#ECEEF1'); Q.poly(S, [[0, 0], [1, -1], [-1, -1]], '#F7F8FA');
      T.trait(S, -1, -1, 1, 1, '#64748B', 1.6); T.trait(S, 1, -1, -1, 1, '#64748B', 1.6); T.trait(S, 1, 1, 2, 0, '#B6C4D4', 1.2); T.trait(S, 2, 0, 1, -1, '#B6C4D4', 1.2); T.trait(S, -1, 1, -2, 0, '#B6C4D4', 1.2); T.trait(S, -2, 0, -1, -1, '#B6C4D4', 1.2);
      for (i = 0; i <= 60; i++) z.push(-1 + i / 30); T.courbe(S, z, z.map(function (x, k) { return 1 + (k % 2 ? 0.025 : -0.025); }), C.rouge, 2.2); T.courbe(S, z, z.map(function (x, k) { return -1 + (k % 2 ? 0.025 : -0.025); }), '#D9B5B2', 1.4);
      function reste(sg, t0, coul) { var x = [], y = [], k, p; for (k = 0; k <= 60; k++) { p = lieu(-6 + (t0 + 6) * k / 60); x.push(sg * p[0]); y.push(p[1]); } T.courbe(S, x, y, coul, 2.4); x = []; y = []; for (k = 0; k <= 40; k++) { p = lieu(t0 + (6 - t0) * k / 40); x.push(sg * p[0]); y.push(p[1]); } T.courbe(S, x, y, coul, 1, [3, 4]); }
      reste(-1, tA, C.rose); reste(1, tB, C.bleu); var pA = lieu(tA), pB = lieu(tB); pA[0] = -pA[0];
      /* droites x = xA + v(T - TA) et x = xB - v(T - TB) */
      var Tm = (pB[0] - pA[0] + v * (pA[1] + pB[1])) / (2 * v), ok = Tm < 1 && Tm > Math.max(pA[1], pB[1]), haut = Math.min(h, 1);
      function vit(p, sg) { var t1 = Math.min(haut, 1); return t1 > p[1] ? [p[0] + sg * v * (t1 - p[1]), t1] : p; }
      var eA = vit(pA, 1), eB = vit(pB, -1); T.trait(S, pA[0], pA[1], eA[0], eA[1], C.rose, 3); T.trait(S, pB[0], pB[1], eB[0], eB[1], C.bleu, 3);
      if (mode) { [0.12, 0.3, 0.5, 0.7].forEach(function (f) { var y = pA[1] + f * (1 - pA[1]), x = pA[0] + v * (y - pA[1]), d; if (x < -y) { return; } d = 1 - y; T.trait(S, x, y, x + d, 1, LUM, 1.8); T.trait(S, x, y, x - d, 1, LUM, 1.8); T.rond(S, x, y, 3.6, LUM, '#fff'); }); }
      T.rond(S, eA[0], eA[1], 6, C.rose, '#fff'); T.rond(S, eB[0], eB[1], 6, C.bleu, '#fff'); if (ok && haut >= Tm) { T.rond(S, pA[0] + v * (Tm - pA[1]), Tm, 9, 'rgba(224,161,27,.35)', LUM); }
      info.innerHTML = mode ? 'Les éclairs d\'Alice, à 45°, finissent tous sur la singularité. ' + b('Aucun ne ressort côté Bob.') : ok ? 'Ils se croisent ' + b('à l\'intérieur') + ', avant de finir tous les deux sur la singularité. Aucun des deux ne peut le raconter dehors.' : 'Trop tard : la singularité arrive avant qu\'ils se croisent. ' + b('Il fallait plonger plus tôt.');
    }
    var g = T.grille(ctl), f = function (x) { return (x < -0.04 ? '−' : x > 0.04 ? '+' : '') + nf(Math.abs(x), 1); };
    D.slider(g, 'Alice plonge à', -2, 2, 0.1, tA, f, function (x) { tA = x; dessiner(); }); D.slider(g, 'Bob plonge à', -2, 2, 0.1, tB, f, function (x) { tB = x; dessiner(); });
    T.choix(T.boutons(ctl), [[0, 'Se rencontrer'], [1, 'Faire signe à Bob, resté dehors']], 0, function (x) { mode = x; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- courbe de Page ---------- */
  function Page(host) {
    var t = 0.25, S = T.cadre(host, 0.42, [-0.16, 2.12, -0.12, 0.84], 'À gauche, un trou noir qui s\'évapore. À droite, l\'entropie du rayonnement : la courbe de Hawking monte toujours, celle de Page redescend.', 660), info = T.infos(host, 'Après le <b>temps de Page</b>, chaque nouveau photon doit être intriqué avec l\'<b>ancien rayonnement</b> pour que l\'entropie redescende.'), ctl = T.commandes(host), P = [], k;
    for (k = 0; k < 90; k++) { var u = (k + 0.5) / 90; P.push([1 - Math.pow(1 - u, 1.5), k * 2.39996, 0.5 + 0.5 * ((k * 0.618) % 1)]); }
    var X0 = 1.02, L = 1.02; function hk(t) { return 1.5 * (1 - Math.pow(1 - t, 2 / 3)); } function sb(t) { return Math.pow(1 - t, 2 / 3); } var tp = 1 - Math.pow(0.6, 1.5), K = 0.48;
    T.etq(S, 'entropie', X0 + 0.02, 0.8, 's', C.doux); T.etq(S, 'Hawking', X0 + 0.8 * L, K * hk(0.8) + 0.07, 'e', C.rouge); T.etq(S, 'Page', X0 + 0.83 * L, 0.13, 'e', C.vert); T.etq(S, 'temps de Page', X0 + tp * L, -0.06, null, C.doux);
    function dessiner() {
      T.effacer(S); var r = 0.2 * Math.pow(1 - t, 1 / 3); P.forEach(function (p) { if (p[0] > t) return; var d = Math.min(1, (t - p[0]) * 6), R = 0.2 + d * 0.22 * p[2]; T.rond(S, 0.4 + R * Math.cos(p[1]), 0.38 + R * Math.sin(p[1]), 2.6, p[0] < tp ? LUM : C.vert); }); Q.cercle(S, 0.4, 0.38, r, '#1E293B');
      T.fleche(S, X0, 0, X0 + L + 0.04, 0, '#94A3B8', 1.4); T.fleche(S, X0, 0, X0, 0.75, '#94A3B8', 1.4); T.trait(S, X0 + tp * L, 0, X0 + tp * L, K * 0.6, '#CBD5E1', 1.2, [4, 4]);
      T.trace(S, function (x) { return K * hk((x - X0) / L); }, X0, X0 + L * 0.9999, 90, '#E8B9B5', 1.6); T.trace(S, function (x) { var u = (x - X0) / L; return K * Math.min(hk(u), sb(u)); }, X0, X0 + L * 0.9999, 120, '#A9CFC9', 1.6);
      T.trace(S, function (x) { return K * hk((x - X0) / L); }, X0, X0 + L * t, 60, C.rouge, 3); T.trace(S, function (x) { var u = (x - X0) / L; return K * Math.min(hk(u), sb(u)); }, X0, X0 + L * t, 90, C.vert, 3);
      T.rond(S, X0 + L * t, K * hk(t), 5, C.rouge, '#fff'); T.rond(S, X0 + L * t, K * Math.min(hk(t), sb(t)), 5, C.vert, '#fff');
      info.innerHTML = t < tp ? 'Avant le ' + b('temps de Page') + ', chaque photon émis est intriqué avec l\'' + b('intérieur') + ' du trou. Les deux courbes sont d\'accord.' : 'Après le ' + b('temps de Page') + ', chaque nouveau photon doit être intriqué avec l\'' + b('ancien rayonnement') + ' pour que l\'entropie redescende.';
    }
    D.slider(ctl, 'évaporation', 0, 0.99, 0.01, t, function (x) { return Q.pct(x); }, function (x) { t = x; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  T.poser({ 'er-penrose': Penrose, 'er-page': Page });
})();
