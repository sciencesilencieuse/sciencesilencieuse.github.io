/* TQC, partie 0 : déformer une histoire (tq-action), additionner les histoires (tq-fleches). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf;

  /* Unités : durée 1, hauteur du cadre 1, énergie comptée en m·g·(hauteur du cadre). Avec g·τ² = G·(hauteur), T = v²/(2G), V = x (pesanteur). */
  function Action(host) {
    var N = 48, x = new Float64Array(N + 1), G = 6, pot = 'g', A = 0.12, B = 0.12, detend = false, pris = null, base = null;
    var S = T.cadre(host, 0.62, [-0.04, 1.04, 0, 1.06], 'Trajectoire déformable entre deux points fixes, dans un diagramme hauteur en fonction du temps.', 560);
    T.etq(S, 'temps', 1.0, 0.035, 'e', C.doux); T.etq(S, 'hauteur', 0.0, 1.0, 's', C.doux);
    T.etq(S, 'A', -0.005, 0.2, 'c', C.bleu); T.etq(S, 'B', 1.005, 0.2, 'c', C.bleu);
    function dV(y) { return pot === 'g' ? 1 : 0; }
    function cible(t) { return A + (B - A) * t + (pot === 'g' ? G / 2 * t * (1 - t) : 0); }
    function hist(f) { for (var i = 0; i <= N; i++) x[i] = f(i / N); }
    function energies(f) {
      var t = 0, v = 0, i, a, b;
      for (i = 0; i < N; i++) { a = f ? f(i / N) : x[i]; b = f ? f((i + 1) / N) : x[i + 1]; t += (b - a) * (b - a) * N * N / (2 * G) / N; if (pot === 'g') v += (a + b) / 2 / N; }
      return [t, v];
    }
    function dessiner() {
      T.effacer(S);
      T.trait(S, 0, 0, 0, 1.03, C.gris, 1); T.trait(S, -0.02, 0.07, 1.03, 0.07, C.gris, 1);
      T.trace(S, cible, 0, 1, 80, C.gris, 1.6, [5, 4]);
      var xs = [], ys = [], i;
      for (i = 0; i <= N; i++) { xs.push(i / N); ys.push(x[i]); }
      for (i = 3; i < N; i += 3) {   // ce que réclame le nœud : courbure − V'
        var r = 0, k; for (k = -1; k <= 1; k++) if (i + k > 0 && i + k < N) r += ((x[i + k + 1] - 2 * x[i + k] + x[i + k - 1]) * N * N / G + dV(x[i])) / 3;
        var L = D.clamp(r * 0.03, -0.16, 0.16);
        if (Math.abs(L) > 0.004) T.fleche(S, i / N, x[i], i / N, x[i] + L, C.ocre, 1.5, 6);
      }
      T.courbe(S, xs, ys, C.rose, 2.8);
      T.rond(S, 0, A, 5.5, C.bleu, '#fff'); T.rond(S, 1, B, 5.5, C.bleu, '#fff');
      var e = energies(), m = energies(cible);
      info.innerHTML = 'cinétique moyenne <b>' + nf(e[0], 3) + '</b> &nbsp;−&nbsp; potentielle moyenne <b>' + nf(e[1], 3) + '</b> &nbsp;=&nbsp; <b style="color:' + C.rose + '">' + nf(e[0] - e[1], 3) + '</b><br>trajectoire de Newton&nbsp;: <b>' + nf(m[0] - m[1], 3) + '</b>';
    }
    var ctl = T.commandes(host), bt = T.boutons(ctl), info = T.infos(host, 'cinétique moyenne <b>00,000</b> &nbsp;−&nbsp; potentielle moyenne <b>00,000</b> &nbsp;=&nbsp; <b>−00,000</b><br>trajectoire de Newton&nbsp;: <b>−0,000</b>');
    var an = T.animer(host, function () {
      if (!detend) { an.anime = false; return; }
      var mx = 0;
      for (var s = 0; s < 14; s++) { var p = x[0]; for (var i = 1; i < N; i++) { var c = x[i], d = 0.5 * (x[i + 1] - 2 * c + p + dV(c) * G / N / N); p = c; x[i] = c + d; mx = Math.max(mx, Math.abs(d)); } }
      if (mx < 2e-6) { detend = false; }
      dessiner();
    }, null, false);
    D.bouton(bt, 'Détendre la trajectoire', function () { detend = true; an.marche(true); });
    D.bouton(bt, 'Une histoire absurde', function () { detend = false; var a = 0.3 * Math.random(), b = 0.2 + 0.2 * Math.random(), k = 2 + Math.floor(3 * Math.random()); hist(function (t) { return D.clamp(A + (B - A) * t + a * Math.sin(Math.PI * t) + b * Math.pow(Math.sin(k * Math.PI * t), 2), 0.08, 1.02); }); dessiner(); });
    var bp = T.boutons(ctl);
    T.choix(bp, [['g', 'Avec pesanteur'], ['l', 'Sans pesanteur']], 'g', function (v) { pot = v; detend = true; an.marche(true); });
    T.glisser(S, function (X, Y) {
      if (X < 0.02 || X > 0.98) return false;
      detend = false; pris = X; base = Array.prototype.slice.call(x); base.y = Y; return true;
    }, function (X, Y) {
      var w = 0.11;
      for (var i = 1; i < N; i++) { var t = i / N, b = Math.exp(-(t - pris) * (t - pris) / (2 * w * w)) * Math.min(1, t / 0.08, (1 - t) / 0.08); x[i] = D.clamp(base[i] + (Y - base.y) * b, 0.02, 1.04); }
      dessiner();
    });
    hist(function (t) { return A + 0.55 * Math.sin(Math.PI * t) * (1 + 0.45 * Math.sin(3 * Math.PI * t)); });
    dessiner(); T.suivre(S, dessiner);
  }

  /* S(h)/ħ = K (h/h0 − 1)² à une constante près, K = (8 m h0² / 3 τ ħ) */
  function Fleches(host) {
    var K = 40, n = 121, hmax = 2;
    var d = T.duo(host);
    var G1 = T.cadre(d[0], 0.95, [-0.05, 1.05, -0.12, 2.15], 'Famille de paraboles de hauteurs variées entre les mêmes extrémités.');
    var G2 = T.cadre(d[1], 0.95, [-1, 1, -0.95, 0.95], 'Somme des flèches associées aux trajectoires, qui dessine une spirale double.');
    T.sous(d[0], 'les histoires'); T.sous(d[1], 'leurs flèches, bout à bout');
    function coul(u) { var w = Math.abs(u) * Math.sqrt(K); return w < 1.25 ? C.rose : C.bleu; }
    function dessiner() {
      T.effacer(G1); T.effacer(G2);
      T.trait(G1, -0.03, 0, 1.03, 0, C.gris, 1);
      var i, u, g = G1.ctx;
      for (i = 0; i < n; i += 4) { u = i / (n - 1) * hmax - 1; g.globalAlpha = Math.abs(u) * Math.sqrt(K) < 1.25 ? 0.9 : 0.35; (function (h) { T.trace(G1, function (t) { return 4 * h * t * (1 - t); }, 0, 1, 40, coul(u), 1.4); })(u + 1); }
      g.globalAlpha = 1;
      T.trace(G1, function (t) { return 4 * t * (1 - t); }, 0, 1, 60, C.encre, 2.6);
      T.rond(G1, 0, 0, 5, C.bleu, '#fff'); T.rond(G1, 1, 0, 5, C.bleu, '#fff');
      var X = [0], Y = [0], cs = [], m = 1441, ph0 = Math.PI / 4;
      for (i = 0; i < m; i++) { u = i / (m - 1) * hmax - 1; var a = K * u * u - ph0; X.push(X[i] + Math.cos(a) / m); Y.push(Y[i] + Math.sin(a) / m); cs.push(coul(u)); }
      var cx = (X[0] + X[m]) / 2, cy = (Y[0] + Y[m]) / 2, ext = 0;
      for (i = 0; i <= m; i++) ext = Math.max(ext, Math.abs(X[i] - cx), Math.abs(Y[i] - cy));
      var z = 0.86 / ext;
      function px(i) { return (X[i] - cx) * z; } function py(i) { return (Y[i] - cy) * z; }
      var pas = 12;
      for (i = 0; i + pas <= m; i += pas) T.fleche(G2, px(i), py(i), px(i + pas), py(i + pas), cs[i + 6], 1.7, 5);
      T.fleche(G2, px(0), py(0), px(m), py(m), C.encre, 2.6, 11);
      var f = Math.min(1, 1.25 / Math.sqrt(K));
      info.innerHTML = 'Histoires qui comptent&nbsp;: hauteur classique à <b>±&nbsp;' + nf(100 * f, 0) + '&nbsp;%</b> près. Longueur du total&nbsp;: <b>' + nf(100 * Math.hypot(X[m], Y[m]), 0) + '&nbsp;%</b> de ce que donneraient des flèches toutes alignées.';
    }
    var ctl = T.commandes(host), info = T.infos(host, 'Histoires qui comptent&nbsp;: hauteur classique à <b>±&nbsp;000&nbsp;%</b> près. Longueur du total&nbsp;: <b>000&nbsp;%</b> de ce que donneraient des flèches toutes alignées.');
    D.slider(ctl, 'taille de <span class="sym"><i>ħ</i></span>', 0, 1, 0.01, 0.45, function (v) { return v < 0.3 ? 'petite' : v < 0.7 ? 'moyenne' : 'grande'; }, function (v) { K = 3 * Math.pow(100, 1 - v); dessiner(); });
    K = 3 * Math.pow(100, 0.55); dessiner(); T.suivre([G1, G2], dessiner);
  }
  T.poser({ 'tq-action': Action, 'tq-fleches': Fleches });
})();
