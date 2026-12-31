/* TQC, partie 6 : fonction de Green d'une corde massive (tq-green) ; les deux sources de Yukawa sont dans tqc6-3d.js. Nécessite dynsys.js et commun.js. */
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

  T.poser({ 'tq-green': Green });
})();
