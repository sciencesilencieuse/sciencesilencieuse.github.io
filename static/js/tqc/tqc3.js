/* TQC, partie 3 : exponentielle par petits pas (tq-pas), cuvette ronde ou ovale (tq-noether). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  function Pas(host) {
    var N = 4, th = 2.2;
    var S = T.cadre(host, 0.62, [-3.1, 3.1, -1.75, 2.1], 'Rotation d\'une flèche obtenue par une suite de petits pas perpendiculaires.', 560);
    var info = T.infos(host, 'Longueur finale : <b>00,000</b> (il faudrait 1)'), ctl = T.commandes(host);
    function dessiner() {
      T.effacer(S); var g = S.ctx, i, x = 1, y = 0;
      g.strokeStyle = C.gris; g.lineWidth = 1.2; g.setLineDash([5, 4]); g.beginPath(); g.ellipse(S.px(0), S.py(0), Math.abs(S.px(1) - S.px(0)), Math.abs(S.py(1) - S.py(0)), 0, 0, TAU); g.stroke(); g.setLineDash([]);
      T.fleche(S, 0, 0, 1, 0, C.gris, 2); T.fleche(S, 0, 0, Math.cos(th), Math.sin(th), C.vert, 2.4);
      var P = [[1, 0]], e = th / N;
      for (i = 0; i < N; i++) { var nx = x - e * y, ny = y + e * x; x = nx; y = ny; P.push([x, y]); }
      if (N <= 24) for (i = 1; i < N; i++) T.trait(S, 0, 0, P[i][0], P[i][1], C.pale, 1);
      for (i = 0; i < N; i++) T.trait(S, P[i][0], P[i][1], P[i + 1][0], P[i + 1][1], C.rose, 2.4);
      if (N <= 40) P.forEach(function (p) { T.rond(S, p[0], p[1], 3, C.rose); });
      T.fleche(S, 0, 0, x, y, C.bleu, 2.8);
      info.innerHTML = 'Longueur finale : <b>' + nf(Math.hypot(x, y), 3) + '</b> (il faudrait 1)';
    }
    var val = [1, 2, 3, 4, 6, 8, 12, 16, 24, 40, 80, 200, 1000];
    D.slider(ctl, 'nombre de pas <span class="sym"><i>N</i></span>', 0, 12, 1, 3, function (v) { return '' + val[v]; }, function (v) { N = val[v]; dessiner(); });
    D.slider(ctl, 'angle <span class="sym"><i>θ</i></span>', 0.2, 3.14, 0.02, th, function (v) { return nf(v * 180 / Math.PI, 0) + '°'; }, function (v) { th = v; dessiner(); });
    dessiner(); T.suivre(S, dessiner);
  }

  function Noether(host) {
    var e = 0, s, tr, h, t;
    var d = T.duo(host);
    var A = T.cadre(d[0], 1, [-1.6, 1.6, -1.6, 1.6], 'Bille roulant dans une cuvette vue de dessus.', 320);
    var B = T.cadre(d[1], 0.95, [0, 30, -0.95, 1.65], 'Moment cinétique et énergie en fonction du temps.', 380);
    T.etq(B, 'temps', 29.6, -0.88, 'e', C.doux); T.etq(B, 'moment cinétique', 0.6, 1.54, 's', C.rose); T.etq(B, 'énergie', 29.4, 1.54, 'e', C.vert);   // le moment cinétique reste entre −0,78 et 1,2 à tous les réglages
    var ctl = T.commandes(host);
    function init() { s = [1.25, 0, 0, 0.62]; tr = []; h = []; t = 0; }
    function acc(x, y) { var a = 1 - 0.6 * e, b = 1 + 0.6 * e, r2 = a * x * x + b * y * y; return [-a * x * (1 + 0.6 * r2), -b * y * (1 + 0.6 * r2)]; }
    function pot(x, y) { var a = 1 - 0.6 * e, b = 1 + 0.6 * e, r2 = a * x * x + b * y * y; return r2 / 2 + 0.15 * r2 * r2; }
    function pas(dt) {
      var n = 12, k = dt * 1.6 / n, i, a = acc(s[0], s[1]);
      for (i = 0; i < n; i++) { s[2] += a[0] * k / 2; s[3] += a[1] * k / 2; s[0] += s[2] * k; s[1] += s[3] * k; a = acc(s[0], s[1]); s[2] += a[0] * k / 2; s[3] += a[1] * k / 2; }
      t += dt * 1.6; tr.push([s[0], s[1]]); if (tr.length > 420) tr.shift();
      h.push([t, s[0] * s[3] - s[1] * s[2], 0.5 * (s[2] * s[2] + s[3] * s[3]) + pot(s[0], s[1])]);
      while (h.length && h[0][0] < t - 30) h.shift();
      dessiner();
    }
    function dessiner() {
      T.effacer(A); var g = A.ctx, i, R = Math.abs(A.px(1) - A.px(0));
      for (i = 1; i <= 5; i++) { var q = i * 0.29; g.strokeStyle = C.pale; g.lineWidth = 1.2; g.beginPath(); g.ellipse(A.px(0), A.py(0), q * R / Math.sqrt(1 - 0.6 * e), q * R / Math.sqrt(1 + 0.6 * e), 0, 0, TAU); g.stroke(); }
      if (tr.length > 1) T.courbe(A, tr.map(function (p) { return p[0]; }), tr.map(function (p) { return p[1]; }), C.gris, 1.3);
      T.trait(A, 0, 0, s[0], s[1], C.rose, 1, [3, 3]); T.rond(A, s[0], s[1], 7, C.bleu, '#fff');
      T.effacer(B); T.trait(B, 0, 0, 30, 0, C.gris, 1);
      if (h.length > 1) { var t0 = Math.max(0, t - 30), xs = h.map(function (p) { return p[0] - t0; }); T.courbe(B, xs, h.map(function (p) { return p[1]; }), C.rose, 2.4); T.courbe(B, xs, h.map(function (p) { return p[2]; }), C.vert, 2); }
    }
    D.slider(ctl, 'cuvette', 0, 1, 0.02, 0, function (v) { return v === 0 ? 'ronde' : 'ovale ' + nf(v, 2); }, function (v) { e = v; init(); dessiner(); });
    var bt = T.boutons(ctl); D.bouton(bt, '↺ Relancer', function () { init(); dessiner(); });
    init(); for (var i = 0; i < 60; i++) { pas(0.03); }
    T.animer(host, pas, bt); T.suivre([A, B], dessiner);
  }
  T.poser({ 'tq-pas': Pas, 'tq-noether': Noether });
})();
