/* TQC, partie 6 : fonction de Green d'une corde massive (tq-green), deux sources de Yukawa (tq-yukawa). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  function Green(host) {
    var N = 400, L = 40, dx = L / N, m = 0.6, u = new Float64Array(N + 1), v = new Float64Array(N + 1), main = false, t = 0, rep = 0, marques = [], i;
    var S = T.cadre(host, 0.4, [0, L, -1.1, 1.6], 'Corde frappée en un ou plusieurs points.'), xs = []; for (i = 0; i <= N; i++) xs.push(i * dx);
    var ctl = T.commandes(host);
    function coup(x, a) { for (var i = 1; i < N; i++) { var d = (xs[i] - x) / 0.35; if (Math.abs(d) < 4) v[i] += a * Math.exp(-d * d) / (0.35 * 1.772); } }
    function frappe(x) { coup(x, 1.5); marques.push([x, 1]); an.marche(true); rep = 0; }
    function pas(dt) {
      var n = 1 + Math.ceil(dt * 5 / (0.8 * dx)), h = dt * 5 / n, k, i; t += dt; rep += dt;
      for (k = 0; k < n; k++) {
        for (i = 1; i < N; i++) v[i] += h * ((u[i + 1] - 2 * u[i] + u[i - 1]) / (dx * dx) - m * m * u[i]);
        for (i = 1; i < N; i++) { var b = Math.min(i, N - i) / 30; u[i] += h * v[i]; if (b < 1) { var q = 1 - 0.09 * (1 - b) * (1 - b); u[i] *= q; v[i] *= q; } }
      }
      if (main) coup(20, 3.2 * dt * 5 * 0.45 * Math.cos(1.6 * t * 5 * 0.45 * 1.4));
      else if (rep > 9) { rep = 0; coup(20, 1.5); marques.push([20, 1]); }
      marques.forEach(function (q) { q[1] -= dt * 0.8; }); marques = marques.filter(function (q) { return q[1] > 0; });
      dessiner();
    }
    function dessiner() {
      T.effacer(S); T.trait(S, 0, 0, L, 0, C.pale, 1); T.courbe(S, xs, u, C.bleu, 2.4);
      marques.forEach(function (q) { S.ctx.globalAlpha = q[1]; T.fleche(S, q[0], 1.5, q[0], 1.0, C.rose, 3, 9); S.ctx.globalAlpha = 1; });
      if (main) T.fleche(S, 20, 1.5, 20, 1.0 + 0.12 * Math.cos(1.6 * t * 3.15), C.rose, 3, 9);
    }
    D.slider(ctl, 'masse <span class="sym"><i>m</i></span>', 0, 2, 0.1, m, function (x) { return nf(x, 1); }, function (x) { m = x; });
    var bt = T.boutons(ctl); T.choix(bt, [[false, 'Coups isolés'], [true, 'Main qui tremble']], false, function (b) { main = b; u.fill(0); v.fill(0); t = 0; rep = 0; if (!b) frappe(20); });
    var an = T.animer(host, pas, bt);
    T.glisser(S, function (x) { if (x < 1 || x > L - 1) return false; frappe(x); }, function () { });
    coup(20, 1.5); marques.push([20, 1]); for (i = 0; i < 60; i++) pas(1 / 60); dessiner(); T.suivre(S, dessiner);
  }

  function Yukawa(host) {
    var m = 0.7, r = 2.4, S = T.cadre(host, 0.46, [-6, 6, -3.1, 0.9], 'Creux du champ autour de deux sources.', 620);
    var er = T.etq(S, '', 0, 0.55, 'c', C.encre), info = T.infos(host, 'Portée <span class="sym">1/<i>m</i></span> : <b>infinie</b>. Force : <b>000,0</b> (elle vaudrait 000,0 si <span class="sym"><i>m</i></span> = 0).'), ctl = T.commandes(host);
    var P = T.cadre(host, 0.36, [0, 7, -1.7, 0.25], 'Énergie en fonction de la distance.', 420);
    T.etq(P, 'écart <span class="sym"><i>r</i></span>', 6.9, 0.14, 'e', C.doux); T.etq(P, 'énergie <span class="sym"><i>V</i>(<i>r</i>)</span>', 6.9, -1.45, 'e', C.rose); var ep = T.etq(P, '<span class="sym">1/<i>m</i></span>', 0, 0.14, 'c', C.ocre);
    function f(d) { d = Math.sqrt(d * d + 0.12); return Math.exp(-m * d) / d; }
    function V(x) { return -Math.exp(-m * x) / x; }
    function dessiner() {
      T.effacer(S); var g = S.ctx, i, n = 240, a = r / 2;
      function prof(x) { return -0.75 * (f(x - a) + f(x + a)); }
      T.trait(S, -6, 0, 6, 0, C.pale, 1);
      g.fillStyle = 'rgba(11,79,124,.10)'; g.beginPath(); g.moveTo(S.px(-6), S.py(0)); for (i = 0; i <= n; i++) { var x = -6 + 12 * i / n; g.lineTo(S.px(x), S.py(prof(x))); } g.lineTo(S.px(6), S.py(0)); g.closePath(); g.fill();
      T.trace(S, prof, -6, 6, n, C.bleu, 2.4);
      var F = Math.exp(-m * r) * (m / r + 1 / (r * r)), l = Math.min(1.6, 2.2 * F); [-1, 1].forEach(function (s) { T.rond(S, s * a, prof(s * a) + 0.22, 9, C.rose, '#fff'); if (l > 0.08 && r > 0.9) T.fleche(S, s * a - s * 0.25, prof(s * a) + 0.22, s * a - s * (0.25 + Math.min(l, a - 0.3)), prof(s * a) + 0.22, C.ocre, 2.4, 8); });
      T.trait(S, -a, 0.3, a, 0.3, C.encre, 1); er.texte('<span class="sym"><i>r</i></span>');
      T.effacer(P); T.trait(P, 0, 0, 7, 0, C.gris, 1); T.trace(P, function (x) { return -1 / x; }, 0.6, 7, 80, C.gris, 1.2, [4, 4]); T.trace(P, V, 0.45, 7, 90, C.rose, 2.4);
      if (m > 0.14) { T.trait(P, 1 / m, 0, 1 / m, -0.2, C.ocre, 1.5); ep.pose(1 / m, 0.14); } ep.voir(m > 0.14); T.rond(P, r, V(r), 5, C.rose, '#fff');
      info.innerHTML = 'Portée <span class="sym">1/<i>m</i></span> : <b>' + (m < 0.03 ? 'infinie' : nf(1 / m, 1)) + '</b>. Force : <b>' + nf(100 * F, 1) + '</b> (elle vaudrait ' + nf(100 / (r * r), 1) + ' si <span class="sym"><i>m</i></span> = 0).';
    }
    var sr = D.slider(ctl, 'écart <span class="sym"><i>r</i></span>', 0.8, 6, 0.05, r, function (v) { return nf(v, 1); }, function (v) { r = v; dessiner(); });
    D.slider(ctl, 'masse du champ', 0, 2, 0.05, m, function (v) { return nf(v, 2); }, function (v) { m = v; dessiner(); });
    T.glisser(S, function (x) { return Math.abs(Math.abs(x) - r / 2) < 0.8; }, function (x) { r = D.clamp(2 * Math.abs(x), 0.8, 6); sr.set(r); dessiner(); });
    dessiner(); T.suivre([S, P], dessiner);
  }
  T.poser({ 'tq-green': Green, 'tq-yukawa': Yukawa });
})();
