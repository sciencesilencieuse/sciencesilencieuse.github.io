/* TQC, partie 6 : fonction de Green d'une corde massive (tq-green) ; les deux sources de Yukawa sont dans tqc6-3d.js. Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  /* La corde calculée dépasse de MARGE de chaque côté : les ondes s'y éteignent hors de vue, sans revenir.
     Un même frottement partout, (d/dt + FROT)² au lieu de d²/dt², multiplie chaque réponse par exp(-FROT t) sans changer sa forme.
     Le pas de calcul H est fixe : s'il changeait d'une image à l'autre (16, 17, 17 ms...), la corde se couvrirait de dents de scie.
     L'échelle verticale ech se resserre quand les coups s'accumulent : la corde ne sort jamais du cadre. */
  function Green(host) {
    var L = 40, MARGE = 30, FROT = 0.03, N = 1000, dx = (L + 2 * MARGE) / N, i0 = Math.round(MARGE / dx), i1 = N - i0, UN = 0.75, HAUT = 0.98, H = 0.02, OM = 1.008;
    var m = 0.6, u = new Float64Array(N + 1), v = new Float64Array(N + 1), frot = new Float64Array(N + 1), main = false, t = 0, rep = 0, marques = [], ech = 1, reste = 0, i;
    var S = T.cadre(host, 0.4, [0, L, -1.1, 1.6], 'Corde frappée en un ou plusieurs points.'), xs = [], vus = [], ys = [];
    for (i = 0; i <= N; i++) { xs.push(i * dx - MARGE); var b = Math.max(0, i0 - i, i - i1) / i0; frot[i] = FROT + 0.9 * b * b; if (i >= i0 && i <= i1) vus.push(xs[i]); }
    var ref = T.etq(S, 'un coup', 0.2, -0.17, 's', C.doux);
    var ctl = T.commandes(host);
    function coup(x, a) { for (var i = 1; i < N; i++) { var d = (xs[i] - x) / 0.35; if (Math.abs(d) < 4) v[i] += a * Math.exp(-d * d) / (0.35 * 1.772); } }
    function frappe(x) { coup(x, 2 * UN); marques.push([x, 1]); an.marche(true); rep = 0; }
    function pas(dt) {
      var i, max = 0; rep += dt; reste += dt * 5;
      while (reste >= H) {
        reste -= H; t += H;
        for (i = 1; i < N; i++) v[i] += H * ((u[i + 1] - 2 * u[i] + u[i - 1]) / (dx * dx) - m * m * u[i]);
        if (main) coup(20, 1.44 * H * Math.cos(OM * t));
        for (i = 1; i < N; i++) { var q = 1 - H * frot[i]; u[i] = (u[i] + H * v[i]) * q; v[i] *= q; }
      }
      if (main) rep = 0;
      else if (rep > 9) { rep = 0; coup(20, 2 * UN); marques.push([20, 1]); }
      for (i = i0; i <= i1; i++) max = Math.max(max, Math.abs(u[i]));
      var juste = Math.min(1, HAUT / (max + 1e-9)); ech = Math.min(juste, ech + (juste - ech) * (1 - Math.exp(-dt / 1.5)));
      marques.forEach(function (q) { q[1] -= dt * 0.8; }); marques = marques.filter(function (q) { return q[1] > 0; });
      dessiner();
    }
    function dessiner() {
      T.effacer(S); T.trait(S, 0, 0, L, 0, C.pale, 1);
      for (var i = i0; i <= i1; i++) ys[i - i0] = u[i] * ech;
      T.courbe(S, vus, ys, C.bleu, 2.4);
      var vu = main ? 0 : Math.max(0, Math.min(1, (0.97 - ech) / 0.15));      // le repère n'apparaît que si l'échelle a changé
      ref.e.style.opacity = vu; if (vu) { S.ctx.globalAlpha = vu; T.trait(S, 0.5, 0, 0.5, UN * ech, C.gris, 2.5); S.ctx.globalAlpha = 1; }
      marques.forEach(function (q) { S.ctx.globalAlpha = q[1]; T.fleche(S, q[0], 1.5, q[0], 1.0, C.rose, 3, 9); S.ctx.globalAlpha = 1; });
      if (main) T.fleche(S, 20, 1.5, 20, 1.0 + 0.12 * Math.cos(OM * t), C.rose, 3, 9);
    }
    D.slider(ctl, 'masse <span class="sym"><i>m</i></span>', 0, 2, 0.1, m, function (x) { return nf(x, 1); }, function (x) { m = x; });
    var bt = T.boutons(ctl); T.choix(bt, [[false, 'Coups isolés'], [true, 'Main qui tremble']], false, function (b) { main = b; u.fill(0); v.fill(0); t = 0; rep = 0; ech = 1; marques = []; if (!b) frappe(20); });
    var an = T.animer(host, pas, bt);
    T.glisser(S, function (x) { if (x < 1 || x > L - 1) return false; frappe(x); }, function () { });
    coup(20, 2 * UN); marques.push([20, 1]); for (i = 0; i < 60; i++) pas(1 / 60); dessiner(); T.suivre(S, dessiner);
  }

  T.poser({ 'tq-green': Green });
})();
