/* TQC, partie 8 : réponse et corrélations d'une chaîne d'Ising (tq-aimant), coup sur un oscillateur thermique (tq-reponse). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  function Aimant(host) {
    var N = 41, c = 20, K = 1.1, A = [], B = [], sa, sb, n, i;
    var S = T.cadre(host, 0.2, [-1.5, N + 0.5, -2.1, 2.1], 'Deux rangées de spins.'), P = T.cadre(host, 0.4, [-1.5, N + 0.5, -0.3, 1.2], 'Réponse et corrélation selon la distance.');
    T.etq(P, 'réponse à la source', 0, 1.02, 's', C.rose); T.etq(P, 'accord spontané', 0, 0.84, 's', C.bleu);
    var info = T.infos(host, 'Moyenne sur <b>00000</b> instants. Longueur de corrélation : <b>00,0</b> sites.'), ctl = T.commandes(host);
    function raz() { sa = new Float64Array(N); sb = new Float64Array(N); n = 0; }
    function init() { A = []; B = []; for (i = 0; i < N; i++) { A.push(Math.random() < 0.5 ? 1 : -1); B.push(Math.random() < 0.5 ? 1 : -1); } A[c] = 1; for (i = 0; i < 300; i++) { balaye(A, true); balaye(B, false); } raz(); }
    function balaye(s, tenu) {
      for (var k = 0; k < N; k++) {
        var j = Math.floor(Math.random() * N); if (tenu && j === c) continue;
        var h = K * ((j ? s[j - 1] : 0) + (j < N - 1 ? s[j + 1] : 0)); s[j] = Math.random() < 1 / (1 + Math.exp(-2 * h)) ? 1 : -1;
      }
      if (!tenu && Math.random() < 0.5) for (k = 0; k < N; k++) s[k] = -s[k]; // symétrie globale, accélère la moyenne
    }
    function pas() { for (var r = 0; r < 40; r++) { balaye(A, true); balaye(B, false); n++; for (var i = 0; i < N; i++) { sa[i] += A[i]; sb[i] += B[i] * B[c]; } } dessiner(); }
    function dessiner() {
      T.effacer(S); T.effacer(P);
      for (var i = 0; i < N; i++) {
        T.fleche(S, i, 1.05 - 0.6 * A[i], i, 1.05 + 0.6 * A[i], i === c ? C.rose : A[i] > 0 ? 'rgba(160,40,90,.55)' : C.gris, i === c ? 3 : 1.8, 5);
        T.fleche(S, i, -1.05 - 0.6 * B[i], i, -1.05 + 0.6 * B[i], i === c ? C.bleu : B[i] === B[c] ? 'rgba(11,79,124,.6)' : C.gris, i === c ? 3 : 1.8, 5);
      }
      T.trait(P, -1, 0, N, 0, C.gris, 1);
      T.trace(P, function (x) { return Math.pow(Math.tanh(K), Math.abs(x - c)); }, 0, N - 1, 240, C.gris, 1.4, [5, 4]);
      if (n) for (i = 0; i < N; i++) { var g = P.ctx; g.fillStyle = 'rgba(160,40,90,.28)'; var y0 = P.py(0), y = P.py(sa[i] / n), w = Math.abs(P.px(0.7) - P.px(0)); g.fillRect(P.px(i) - w / 2, Math.min(y, y0), w, Math.abs(y - y0)); T.rond(P, i, sb[i] / n, 3.4, C.bleu, '#fff'); }
      info.innerHTML = 'Moyenne sur <b>' + n + '</b> instants. Longueur de corrélation : <b>' + nf(-1 / Math.log(Math.tanh(K)), 1) + '</b> sites.';
    }
    D.slider(ctl, 'température', 0.5, 3, 0.05, 1 / K, function (v) { return nf(v, 2); }, function (v) { K = 1 / v; init(); dessiner(); });
    var bt = T.boutons(ctl); D.bouton(bt, 'Recommencer', function () { init(); dessiner(); });
    init(); for (i = 0; i < 6; i++) pas(); T.animer(host, pas, bt); dessiner(); T.suivre([S, P], dessiner);
  }

  function Reponse(host) {
    var th = 0.35, pts = [], t = 0, tr = [], w = 1.6, i, d = T.duo(host), xs = [], arme = 0;
    var A = T.cadre(d[0], 1, [-3.2, 3.2, -3.2, 3.2], 'Nuage d\'oscillateurs dans l\'espace position-vitesse.', 320), B = T.cadre(d[1], 1, [0, 12, -3.2, 3.2], 'Position moyenne au cours du temps.', 320);
    T.etq(A, 'position', 3.1, -0.28, 'e', C.doux); T.etq(A, 'vitesse', 0.1, 3, 's', C.doux); T.etq(B, 'position moyenne', 0.3, 2.9, 's', C.rose); T.etq(B, 'temps', 11.8, -0.28, 'e', C.doux);
    var ctl = T.commandes(host);
    for (i = 0; i < 260; i++) pts.push([T.gauss(), T.gauss()]);
    (function () { var a = 0, b = 0; pts.forEach(function (p) { a += p[0]; b += p[1]; }); a /= pts.length; b /= pts.length; pts.forEach(function (p) { p[0] -= a; p[1] -= b; }); })();
    var cx = 0, cv = 0;
    function coup() { cv += 1.3; arme = 1; }
    function pas(dt) {
      var a = w * dt, c = Math.cos(a), s = Math.sin(a), q; t += dt; arme = Math.max(0, arme - dt * 1.6);
      pts.forEach(function (p) { q = p[0] * c + p[1] * s; p[1] = -p[0] * s + p[1] * c; p[0] = q; }); q = cx * c + cv * s; cv = -cx * s + cv * c; cx = q;
      tr.push([t, cx]); while (tr.length && tr[0][0] < t - 12) tr.shift(); dessiner();
    }
    function dessiner() {
      T.effacer(A); T.trait(A, -3.2, 0, 3.2, 0, C.pale, 1); T.trait(A, 0, -3.2, 0, 3.2, C.pale, 1);
      pts.forEach(function (p) { T.rond(A, cx + th * p[0], cv + th * p[1], 2.2, 'rgba(11,79,124,.45)'); });
      if (arme > 0) { A.ctx.globalAlpha = arme; T.fleche(A, -2.4, -0.7, -2.4, 0.8, C.ocre, 4, 11); A.ctx.globalAlpha = 1; }
      T.rond(A, cx, cv, 6, C.rose, '#fff');
      T.effacer(B); T.trait(B, 0, 0, 12, 0, C.gris, 1); var t0 = Math.max(0, t - 12); T.courbe(B, tr.map(function (p) { return p[0] - t0; }), tr.map(function (p) { return p[1]; }), C.rose, 2.6);
    }
    D.slider(ctl, 'température', 0, 1, 0.01, th * th, function (v) { return nf(v, 2); }, function (v) { th = Math.sqrt(v); dessiner(); });
    var bt = T.boutons(ctl), an;
    D.bouton(bt, 'Coup de marteau', function () { coup(); an.marche(true); });
    D.bouton(bt, 'Remettre au repos', function () { cx = cv = 0; tr = []; t = 0; dessiner(); });
    an = T.animer(host, pas, bt); for (i = 0; i < 60; i++) pas(1 / 60); coup(); arme = 0; for (i = 0; i < 120; i++) pas(1 / 60);
    dessiner(); T.suivre([A, B], dessiner);
  }
  T.poser({ 'tq-aimant': Aimant, 'tq-reponse': Reponse });
})();
