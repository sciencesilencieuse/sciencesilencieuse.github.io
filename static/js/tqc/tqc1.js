/* TQC, partie 1 : chaîne d'oscillateurs couplés (tq-chaine), Hubbard à deux sites (tq-hubbard). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  function Chaine(host) {
    var N = 24, x = new Float64Array(N), v = new Float64Array(N), Etot = 1, K = 14;
    var S = T.cadre(host, 0.26, [-0.8, N - 0.2, -1.25, 1.25], 'Chaîne de vingt-quatre masses reliées par des ressorts, en mouvement.');
    var d = T.duo(host);
    var A = T.cadre(d[0], 0.5, [-0.7, N - 0.3, 0, 1.08], 'Énergie de chaque masse.');
    var B = T.cadre(d[1], 0.5, [-0.7, N / 2 + 0.7, 0, 1.08], 'Énergie de chaque mode.');
    T.sous(d[0], 'énergie de chaque masse'); T.sous(d[1], 'énergie de chaque mode (ondes longues → courtes)');
    var cos = [], i, k;
    for (k = 0; k <= N / 2; k++) { cos.push([]); for (i = 0; i < N; i++) cos[k].push([Math.cos(TAU * k * i / N), Math.sin(TAU * k * i / N)]); }
    function acc(i) { return K * (x[(i + 1) % N] + x[(i + N - 1) % N] - 2 * x[i]); }
    function emasses() { var e = []; for (var i = 0; i < N; i++) { var a = x[(i + 1) % N] - x[i], b = x[i] - x[(i + N - 1) % N]; e.push(v[i] * v[i] / 2 + K / 4 * (a * a + b * b)); } return e; }
    function emodes() {
      var e = [];
      for (var k = 0; k <= N / 2; k++) {
        var xc = 0, xs = 0, vc = 0, vs = 0; for (var i = 0; i < N; i++) { var q = cos[k][i]; xc += x[i] * q[0]; xs += x[i] * q[1]; vc += v[i] * q[0]; vs += v[i] * q[1]; }
        var w2 = 4 * K * Math.pow(Math.sin(Math.PI * k / N), 2), f = (k === 0 || k === N / 2) ? 1 : 2;
        e.push(f * ((vc * vc + vs * vs) / 2 + w2 * (xc * xc + xs * xs) / 2) / N);
      }
      return e;
    }
    function barres(P, e, coul, max) { var g = P.ctx; T.effacer(P); T.trait(P, P.r[0], 0.003, P.r[1], 0.003, C.gris, 1.5); g.fillStyle = coul; e.forEach(function (q, i) { var h = Math.min(1.02, q / max); g.fillRect(P.px(i - 0.36), P.py(h), P.px(0.36) - P.px(-0.36), P.py(0) - P.py(h)); }); }
    var maxA = 1, maxB = 1;
    function dessiner() {
      T.effacer(S); T.trait(S, -0.6, 0, N - 0.4, 0, C.pale, 1);
      var xs = [], ys = [], i; for (i = 0; i < N; i++) { xs.push(i); ys.push(x[i]); }
      T.courbe(S, xs, ys, C.gris, 1.4);
      for (i = 0; i < N; i++) T.rond(S, i, x[i], Math.max(3.4, S.W / 110), C.bleu, '#fff');
      barres(A, emasses(), C.ocre, maxA); barres(B, emodes(), C.vert, maxB);
    }
    function regler() { var a = emasses(), b = emodes(); maxA = Math.max.apply(0, a) * 0.8; maxB = Math.max.apply(0, b) * 1.05; dessiner(); }
    function zero() { x.fill(0); v.fill(0); }
    function moy() { var m = 0; for (var i = 0; i < N; i++) m += x[i] / N; for (i = 0; i < N; i++) x[i] -= m; }
    function mode(k, a, s) { for (var i = 0; i < N; i++) { x[i] += a * Math.cos(TAU * k * i / N); v[i] += (s || 0) * a * 2 * Math.sqrt(K) * Math.sin(Math.PI * k / N) * Math.sin(TAU * k * i / N); } }
    var ctl = T.commandes(host), bt = T.boutons(ctl);
    D.bouton(bt, 'Pincer une masse', function () { zero(); x[8] = 1.1; moy(); regler(); an.marche(true); });
    D.bouton(bt, 'Un seul mode', function () { zero(); mode(1 + Math.floor(Math.random() * 5), 0.8, 0); regler(); an.marche(true); });
    D.bouton(bt, 'Deux modes', function () { zero(); mode(2, 0.5, 1); mode(5, 0.4, -1); regler(); an.marche(true); });
    var an = T.animer(host, function (dt) {
      var n = 6, h = dt / n, s, i;
      for (s = 0; s < n; s++) { for (i = 0; i < N; i++) v[i] += h / 2 * acc(i); for (i = 0; i < N; i++) x[i] += h * v[i]; for (i = 0; i < N; i++) v[i] += h / 2 * acc(i); }
      dessiner();
    }, bt);
    x[8] = 1.1; moy(); regler(); T.suivre([S, A, B], dessiner);
  }

  function Hubbard(host) {
    var U = 4, d = T.duo(host);
    var S = T.cadre(d[0], 0.78, [-0.9, 12.4, -2.35, 0.75], 'Énergies de l\'état à spins opposés et de l\'état à spins parallèles en fonction de U.');
    var P = T.cadre(d[1], 0.78, [0, 10, 0, 7.8], 'Deux sites et la probabilité de double occupation.');
    T.etq(S, '<span class="sym"><i>U</i>/<i>t</i></span>', 12.2, 0.5, 'e', C.doux); T.etq(S, '<span class="sym"><i>E</i>/<i>t</i></span>', 0.25, 0.58, 's', C.doux);
    T.etq(S, '−2', -0.15, -2, 'e', C.doux); T.etq(S, '−1', -0.15, -1, 'e', C.doux);
    T.etq(S, 'parallèles', 6.6, 0.22, 'c', C.bleu); T.etq(S, 'opposés', 5.2, -1.45, 'c', C.rose);
    function E(u) { return u / 2 - Math.sqrt(u * u + 16) / 2; }
    function pd(u) { var e = E(u); return e * e / (e * e + 4); }   // vecteur propre (S, D) ∝ (2, −E)
    T.etq(P, 'séparés', 2.7, 7.1, 'c', C.encre); T.etq(P, 'ensemble', 7.5, 7.1, 'c', C.encre);
    var e1 = T.etq(P, '', 2.7, 0.5, 'c', C.vert), e2 = T.etq(P, '', 7.5, 0.5, 'c', C.ocre);
    function dessiner() {
      T.effacer(S);
      T.trait(S, 0, -2.3, 0, 0.7, C.gris, 1); T.trait(S, 0, 0, 12.3, 0, C.bleu, 2.4);
      T.trace(S, E, 0, 12.3, 80, C.rose, 2.6); T.trace(S, function (u) { return -4 / u; }, 2.1, 12.3, 60, C.gris, 1.3, [4, 4]);
      T.trait(S, U, -2.3, U, 0.4, C.encre, 1, [3, 3]); T.rond(S, U, E(U), 5.5, C.rose, '#fff'); T.rond(S, U, 0, 5.5, C.bleu, '#fff');
      T.effacer(P); var p = pd(U), g = P.ctx;
      g.fillStyle = C.vert; g.fillRect(P.px(1.7), P.py(1 + 5.3 * (1 - p)), P.px(2) - P.px(0), P.py(1) - P.py(1 + 5.3 * (1 - p)));
      g.fillStyle = C.ocre; g.fillRect(P.px(6.5), P.py(1 + 5.3 * p), P.px(2) - P.px(0), P.py(1) - P.py(1 + 5.3 * p));
      T.trait(P, 0.6, 1, 9.4, 1, C.gris, 1.5);
      e1.texte('<b>' + nf(100 * (1 - p), 0) + '&nbsp;%</b>'); e2.texte('<b>' + nf(100 * p, 0) + '&nbsp;%</b>');
      info.innerHTML = 'Gain des spins opposés&nbsp;: <b>' + nf(-E(U), 2) + '&nbsp;<span class="sym"><i>t</i></span></b><br>' + (U > 2 ? 'L\'approximation <span class="sym">4<i>t</i>²/<i>U</i></span>, en pointillés, donne ' + nf(4 / U, 2) + '&nbsp;<span class="sym"><i>t</i></span>.' : 'Répulsion trop faible pour l\'approximation <span class="sym">4<i>t</i>²/<i>U</i></span>.');
    }
    var ctl = T.commandes(host), info = T.infos(host, '<br>Répulsion trop faible pour l\'approximation <span class="sym">4<i>t</i>²/<i>U</i></span>.');
    D.slider(ctl, 'répulsion <span class="sym"><i>U</i>/<i>t</i></span>', 0, 12, 0.1, U, function (v) { return nf(v, 1); }, function (v) { U = v; dessiner(); });
    dessiner(); T.suivre([S, P], dessiner);
  }
  T.poser({ 'tq-chaine': Chaine, 'tq-hubbard': Hubbard });
})();
