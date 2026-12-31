/* TQC, partie 11 : termes séculaires (tq-seculaire), pôle déplacé (tq-pole), flot (tq-flot), modèle XY (tq-xy). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  function Seculaire(host) {
    var e = 0.15, X = 80, S = T.cadre(host, 0.46, [-2, X, -3.1, 3.1], 'Trois solutions de l\'oscillateur anharmonique.', 620), info = T.infos(host, 'Fréquence nue : <b>1</b>. Fréquence physique, au premier ordre : <b>0,000</b>.'), ctl = T.commandes(host);
    T.etq(S, '<span class="sym"><i>x</i></span>', -1.4, 2.8, 's', C.doux); T.etq(S, 'temps →', X - 1, -2.8, 'e', C.doux);
    function dessiner() {
      T.effacer(S); T.trait(S, -2, 0, X, 0, C.pale, 1);
      var xs = [], ys = [], s = [1, 0], h = 0.02, i, n = Math.round(X / h), f = function (t, u) { return [u[1], -u[0] - e * u[0] * u[0] * u[0]]; }, t;
      for (i = 0; i <= n; i++) { if (i % 5 === 0) { xs.push(i * h); ys.push(s[0]); } var k1 = f(0, s), k2 = f(0, [s[0] + h / 2 * k1[0], s[1] + h / 2 * k1[1]]), k3 = f(0, [s[0] + h / 2 * k2[0], s[1] + h / 2 * k2[1]]), k4 = f(0, [s[0] + h * k3[0], s[1] + h * k3[1]]); s = [s[0] + h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), s[1] + h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])]; }
      T.courbe(S, xs, ys, 'rgba(120,130,145,.55)', 6);
      var g = S.ctx; g.save(); g.beginPath(); g.rect(S.px(-2), S.py(3.1), S.px(X) - S.px(-2), S.py(-3.1) - S.py(3.1)); g.clip();
      T.trace(S, function (t) { return t < 0 ? NaN : Math.cos(t) + e * (-0.375 * t * Math.sin(t) + (Math.cos(3 * t) - Math.cos(t)) / 32); }, 0, X, 900, C.rose, 1.8);
      var w = 1 + 0.375 * e; T.trace(S, function (t) { return Math.cos(w * t) + e * (Math.cos(3 * w * t) - Math.cos(w * t)) / 32; }, 0, X, 900, C.bleu, 1.8); g.restore();
      info.innerHTML = 'Fréquence nue : <b>1</b>. Fréquence physique, au premier ordre : <b>' + nf(w, 3) + '</b>.';
    }
    D.slider(ctl, 'raideur <span class="sym"><i>ε</i></span>', 0, 0.3, 0.005, e, function (v) { return nf(v, 3); }, function (v) { e = v; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  function Pole(host) {
    var N = 3, s = 0.5, S = T.cadre(host, 0.55, [-1.2, 4.2, -8, 8], 'Somme partielle et somme complète du propagateur.', 600), ctl = T.commandes(host), e2;
    T.etq(S, 'ancienne masse', 0.93, -7.2, 'e', C.rose); e2 = T.etq(S, 'masse physique', 1.6, 7.2, 's', C.bleu); T.etq(S, '<span class="sym"><i>p</i>²</span>', 4.1, -0.8, 'e', C.doux);
    function dessiner() {
      T.effacer(S); T.trait(S, -1.2, 0, 4.2, 0, C.gris, 1); T.trait(S, 1, -8, 1, 8, C.rose, 1.2, [5, 5]); T.trait(S, 1 + s, -8, 1 + s, 8, C.bleu, 1.2, [5, 5]); e2.pose(1 + s + 0.08, 7.2);
      var g = S.ctx; g.save(); g.beginPath(); g.rect(S.px(-1.2), S.py(8), S.px(4.2) - S.px(-1.2), S.py(-8) - S.py(8)); g.clip();
      var ex = function (x) { return 1 / (x - 1 - s); }, pa = function (x) { var u = x - 1, a = 0, k, q = 1 / u; for (k = 0; k < N; k++) { a += q; q *= s / u; } return D.clamp(a, -60, 60); };
      T.trace(S, ex, -1.2, 1 + s - 0.004, 400, C.bleu, 2.6); T.trace(S, ex, 1 + s + 0.004, 4.2, 400, C.bleu, 2.6);
      T.trace(S, pa, -1.2, 0.996, 500, C.rose, 2); T.trace(S, pa, 1.004, 4.2, 700, C.rose, 2); g.restore();
    }
    D.slider(ctl, 'nombre de colliers <span class="sym"><i>N</i></span>', 1, 40, 1, N, function (v) { return nf(v, 0); }, function (v) { N = v; dessiner(); });
    D.slider(ctl, 'self-énergie <span class="sym">Σ</span>', 0.1, 1.2, 0.01, s, function (v) { return nf(v, 2); }, function (v) { s = v; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  function Flot(host) {
    var F = { r: function (g) { return 1.1 * (g - 0.5) * g * 1.6; }, a: function (g) { return -1.6 * 1.1 * (g - 0.5) * g; }, p: function (g) { return 0.55 * g * g; }, m: function (g) { return -0.55 * g * g - 0.02 * g; } }, mode = 'p', L = 0, Lm = 6, pts = [], H = [];
    var A = T.cadre(host, 0.36, [-0.03, 1.06, -0.62, 0.62], 'Fonction bêta.', 600), B = T.cadre(host, 0.42, [-0.15, Lm, -0.04, 1.08], 'Couplage en fonction de l\'échelle.', 600), ctl = T.commandes(host);
    T.etq(A, '<span class="sym"><i>β</i>(<i>g</i>)</span>', 0.012, 0.52, 's', C.doux); T.etq(A, '<span class="sym"><i>g</i></span>', 1.045, -0.08, 'c', C.doux); T.etq(B, '<span class="sym"><i>g</i></span>', -0.06, 1.0, 's', C.doux); T.etq(B, 'ln(échelle) →', Lm - 0.08, 0.02, 'e', C.doux);
    function semer(c) { L = 0; pts = []; H = []; for (var i = 0; i < 9; i++) pts.push(c === undefined ? 0.06 + i * 0.11 : D.clamp(c + (i - 4) * 0.025, 0.004, 1.04)); H = pts.map(function (p) { return [[0], [p]]; }); }
    function coul(i) { return 'hsl(' + (205 + i * 16) + ',62%,42%)'; }
    function dessiner() {
      T.effacer(A); T.trait(A, -0.03, 0, 1.06, 0, C.gris, 1.4); T.trait(A, 0, -0.62, 0, 0.62, C.gris, 1); T.trace(A, F[mode], 0, 1.06, 200, C.rose, 2.4);
      for (var x = 0.09; x < 1.05; x += 0.12) { var b = F[mode](x), d = D.clamp(b * 0.35, -0.05, 0.05); if (Math.abs(d) > 0.004) T.fleche(A, x - d / 2, 0, x + d, 0, 'rgba(90,100,120,.55)', 1.6, 7); }
      if (mode === 'r' || mode === 'a') T.rond(A, 0.5, 0, 7, mode === 'a' ? C.ocre : '#fff', C.ocre);
      pts.forEach(function (p, i) { if (p <= 1.06) T.rond(A, p, 0, 5, coul(i), '#fff'); });
      T.effacer(B); T.trait(B, 0, 0, Lm, 0, C.gris, 1); T.trait(B, 0, 0, 0, 1.08, C.gris, 1); if (mode === 'r' || mode === 'a') T.trait(B, 0, 0.5, Lm, 0.5, C.ocre, 1.2, [6, 5]);
      H.forEach(function (h, i) { T.courbe(B, h[0], h[1], coul(i), 2.1); });
    }
    function pas(dt) { if (L < Lm) { var h = dt * 1.1; L += h; pts = pts.map(function (p, i) { if (p > 1.1) return p; var k = F[mode](p), q = Math.max(0, p + h * F[mode](p + h / 2 * k)); H[i][0].push(L); H[i][1].push(q); return q; }); } dessiner(); }
    var b1 = T.boutons(ctl); T.choix(b1, [['p', 'Électrodynamique'], ['m', 'Force forte'], ['r', 'Point répulsif'], ['a', 'Point attractif']], 'p', function (v) { mode = v; semer(); an.marche(true); dessiner(); });
    var b2 = T.boutons(ctl); D.bouton(b2, 'Relancer', function () { semer(); an.marche(true); }); T.glisser(A, function (x) { semer(x); return false; }, function () {}); semer(); var an = T.animer(host, pas, b2); dessiner(); T.suivre([A, B], dessiner);
  }

  function XY(host) {
    var W = 40, Hh = 24, a = new Float64Array(W * Hh), Tp = 0.5, i, S = T.cadre(host, Hh / W, [0, W, 0, Hh], 'Réseau de flèches avec ses vortex.', 640), info = T.infos(host, 'Vortex et antivortex : <b>000</b> en moyenne, sur 0000 places.'), ctl = T.commandes(host), moy = 0;
    function hasard() { for (var i = 0; i < a.length; i++) a[i] = Math.random() * TAU; }
    function balaye(n) { while (n--) { var x = (Math.random() * W) | 0, y = (Math.random() * Hh) | 0, k = y * W + x, v = a[k], w = v + (Math.random() - 0.5) * 2 * Math.min(Math.PI, 1.6 * Math.sqrt(Tp) + 0.3), r = a[y * W + (x + 1) % W], l = a[y * W + (x + W - 1) % W], u = a[((y + 1) % Hh) * W + x], d = a[((y + Hh - 1) % Hh) * W + x], dE = Math.cos(v - r) + Math.cos(v - l) + Math.cos(v - u) + Math.cos(v - d) - Math.cos(w - r) - Math.cos(w - l) - Math.cos(w - u) - Math.cos(w - d); if (dE <= 0 || Math.random() < Math.exp(-dE / Tp)) a[k] = w; } }
    function pli(d) { return d - TAU * Math.round(d / TAU); }
    function dessiner() {
      var g = S.ctx, x, y, n = 0, w = S.px(1) - S.px(0) + 0.6; T.effacer(S);
      for (y = 0; y < Hh; y++) for (x = 0; x < W; x++) { var t = a[y * W + x]; g.fillStyle = T.teinte(t, 84, 60); g.fillRect(S.px(x), S.py(y + 1), w, w); }
      for (y = 0; y < Hh; y++) for (x = 0; x < W; x++) { t = a[y * W + x]; T.trait(S, x + 0.5 - 0.33 * Math.cos(t), y + 0.5 - 0.33 * Math.sin(t), x + 0.5 + 0.33 * Math.cos(t), y + 0.5 + 0.33 * Math.sin(t), 'rgba(40,50,70,.5)', 1.1); T.rond(S, x + 0.5 + 0.33 * Math.cos(t), y + 0.5 + 0.33 * Math.sin(t), 1.5, 'rgba(40,50,70,.7)'); }
      for (y = 0; y < Hh - 1; y++) for (x = 0; x < W - 1; x++) { var A = a[y * W + x], B = a[y * W + x + 1], c = a[(y + 1) * W + x + 1], d = a[(y + 1) * W + x], q = Math.round((pli(B - A) + pli(c - B) + pli(d - c) + pli(A - d)) / TAU); if (q) { n++; T.rond(S, x + 1, y + 1, 5.5, q > 0 ? C.rose : C.vert, '#fff'); } }
      moy = moy ? moy * 0.95 + n * 0.05 : n; info.innerHTML = 'Vortex et antivortex : <b>' + nf(moy, 0) + '</b> en moyenne, sur ' + (W - 1) * (Hh - 1) + ' places.';
    }
    D.slider(ctl, 'température (en <span class="sym"><i>J</i>/<i>k</i><sub>B</sub></span>)', 0.1, 2, 0.01, Tp, function (v) { return nf(v, 2); }, function (v) { Tp = v; });
    var b = T.boutons(ctl); D.bouton(b, 'Tremper (tout mélanger)', function () { hasard(); moy = 0; an.marche(true); dessiner(); }); var an = T.animer(host, function () { balaye(1500); dessiner(); }, b);
    for (i = 0; i < a.length; i++) a[i] = 0.6; balaye(300000); dessiner(); T.suivre(S, dessiner);
  }
  T.poser({ 'tq-seculaire': Seculaire, 'tq-pole': Pole, 'tq-flot': Flot, 'tq-xy': XY });
})();
