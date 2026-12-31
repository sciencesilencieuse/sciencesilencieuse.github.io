/* TQC, intermède sur l'espace-temps : écho radar (tq-radar), changement d'observateur (tq-ecrase), ligne d'univers à déformer (tq-detour), somme de deux flèches énergie-impulsion (tq-masse). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf;
  var LUM = '#E0A21B';
  function heures(x) { return nf(x, 2) + ' h'; }

  /* ---------- écho : envoi à 1, réception à k (montre de Bob), retour à k² ---------- */
  function Radar(host) {
    var v = 0.6, t = 0, k, S = T.cadre(host, 1.05, [-1.1, 5, -0.35, 6.055], 'Diagramme d\'espace-temps : un éclair part d\'Alice, atteint Bob et revient.', 430), info = T.infos(host, 'Pour Alice, Bob reçoit l\'éclair à la date <b>0,00 h</b>, à la distance <b>0,00</b>. La montre de Bob indique <b>0,00 h</b>.<br>0,00² − 0,00² = <b>0,00</b> = 0,00²'), ctl = T.commandes(host);
    var eA = T.etq(S, 'Alice', -0.15, 5.8, 'e', C.bleu), eB = T.etq(S, 'Bob', 0, 0, 's', C.rose), e1 = T.etq(S, '1 h', -0.2, 1, 'e', C.bleu), e2 = T.etq(S, '', 0, 0, 's', C.rose), e3 = T.etq(S, '', -0.2, 0, 'e', C.bleu), eM = T.etq(S, '', -0.2, 0, 'e', C.doux);
    T.etq(S, 'espace →', 4.95, -0.15, 'e', C.doux);
    function calc() { k = Math.sqrt((1 + v) / (1 - v)); }
    function dessiner() {
      T.effacer(S); var i, tb = (k * k + 1) / 2, xb = (k * k - 1) / 2, g = Math.sqrt(1 - v * v), fin = 5.85;
      T.trait(S, -1.1, 0, 5, 0, C.pale, 1); T.trait(S, 0, -0.35, 0, 6.05, C.bleu, 3); T.trait(S, 0, 0, v * fin, fin, C.rose, 3);
      for (i = 0; i <= 6; i++) T.trait(S, -0.09, i, 0.09, i, C.bleu, 2);
      for (i = 0; i / g <= fin; i++) { var y = i / g, x = v * y, n = Math.hypot(1, v); T.trait(S, x - 0.09 / n, y + 0.09 * v / n, x + 0.09 / n, y - 0.09 * v / n, C.rose, 2); }
      T.trait(S, 0, 1, xb, tb, '#F3DFAE', 2); T.trait(S, xb, tb, 0, k * k, '#F3DFAE', 2);
      if (t > 1) T.trait(S, 0, 1, Math.min(xb, t - 1), Math.min(tb, t), LUM, 3.4);
      if (t > tb) T.trait(S, xb, tb, xb - Math.min(xb, t - tb), Math.min(k * k, t), LUM, 3.4);
      T.trait(S, 0, tb, xb, tb, C.gris, 1.2, [4, 4]);
      T.rond(S, 0, 1, 5, C.bleu, '#fff'); T.rond(S, 0, k * k, 5, C.bleu, '#fff'); T.rond(S, xb, tb, 6, C.rose, '#fff');
      T.rond(S, 0, Math.min(t, fin), 6.5, C.bleu, '#fff'); T.rond(S, v * Math.min(t, fin), Math.min(t, fin), 6.5, C.rose, '#fff');
      if (t > 1 && t < k * k) T.rond(S, t < tb ? t - 1 : k * k - t, t, 5, LUM, '#fff');
      eB.pose(v * 5.6 + 0.2, 5.6); e2.texte('<b>' + heures(k) + '</b>'); e2.pose(xb + 0.2, tb); e3.texte(heures(k * k)); e3.pose(-0.2, k * k); eM.texte(heures(tb)); eM.pose(-0.2, tb);
      e3.voir(k * k < 5.5 && k * k - tb > 0.3); eM.voir(tb - 1 > 0.3); eA.voir(true); e1.voir(true);
      info.innerHTML = 'Pour Alice, Bob reçoit l\'éclair à la date <b>' + heures(tb) + '</b>, à la distance <b>' + nf(xb, 2) + '</b>. La montre de Bob indique <b>' + heures(k) + '</b>.<br>' + nf(tb, 2) + '² − ' + nf(xb, 2) + '² = <b>' + nf(k * k, 2) + '</b> = ' + nf(k, 2) + '²';
    }
    D.slider(ctl, 'vitesse de Bob (fraction de <span class="sym"><i>c</i></span>)', 0, 0.68, 0.01, v, function (x) { return nf(x, 2); }, function (x) { v = x; calc(); t = an.anime ? 0 : 6.5; dessiner(); });
    var an = T.animer(host, function (dt) { t += 0.9 * dt; if (t > 7.3) t = 0; dessiner(); }, T.boutons(ctl)); calc(); if (!an.anime) t = 6.5; dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- écraser la carte : t' − x' = k (t − x), t' + x' = (t + x)/k ; E est repéré par (a, b) = (t − x, t + x) pour Alice ---------- */
  function Ecrase(host) {
    var v = 0, k = 1, a = 1, b = 3, R = 3.3, S = T.cadre(host, 1, [-R, R, -R, R], 'Carte de l\'espace-temps déformée par un changement d\'observateur.', 440), info = T.infos(host, 'E : <span class="sym"><i>t</i></span> = <b>−0,00</b>, <span class="sym"><i>x</i></span> = <b>−0,00</b>. <span class="sym"><i>t</i>² − <i>x</i>²</span> = <b>−0,00</b>, toujours.<br>Pour cet observateur, E est <b>en même temps que O</b>. D\'autres diront le contraire.'), ctl = T.commandes(host), pts = [], i, j;
    for (i = -4; i <= 4; i++) for (j = -4; j <= 4; j++) pts.push([i, j]);
    T.etq(S, 'temps', 0.12, R - 0.2, 's', C.doux); T.etq(S, 'espace', R - 0.08, -0.22, 'e', C.doux); var eE = T.etq(S, '<b>E</b>', 0, 0, 's', C.rose); T.etq(S, '<b>O</b>', -0.14, -0.22, 'e', C.encre);
    function xt(p, q) { p *= k; q /= k; return [(q - p) / 2, (p + q) / 2]; }
    function ligne(p, q, r, s, c, e, d) { var A = xt(p, q), B = xt(r, s); T.trait(S, A[0], A[1], B[0], B[1], c, e, d); }
    function dessiner() {
      T.effacer(S); var g = S.ctx, n, q, s = a * b, m, xs, ts, u, G = 9;
      for (n = -8; n <= 8; n++) { ligne(n - G, n + G, n + G, n - G, '#E8EDF3', 1); ligne(-G - n, -G + n, G - n, G + n, '#E8EDF3', 1); }
      T.trait(S, -R, 0, R, 0, C.gris, 1); T.trait(S, 0, -R, 0, R, C.gris, 1);
      if (Math.abs(v) > 0.005) { ligne(-G, -G, G, G, '#8FB3CC', 1.8); ligne(-G, G, G, -G, '#8FB3CC', 1.8, [5, 5]); }
      T.trait(S, -R, -R, R, R, LUM, 2); T.trait(S, -R, R, R, -R, LUM, 2);
      // rectangle posé sur les diagonales, d'aire proportionnelle à |t² − x²|
      g.fillStyle = s >= 0 ? 'rgba(0,108,101,.20)' : 'rgba(151,14,83,.16)'; g.beginPath(); [[0, 0], [a, 0], [a, b], [0, b]].forEach(function (c) { q = xt(c[0], c[1]); g.lineTo(S.px(q[0]), S.py(q[1])); }); g.closePath(); g.fill();
      if (Math.abs(s) > 0.02) { m = Math.sqrt(Math.abs(s)); xs = []; ts = []; for (n = -40; n <= 40; n++) { u = n / 40 * 3; var c = m * (Math.exp(u) + Math.exp(-u)) / 2, h = m * (Math.exp(u) - Math.exp(-u)) / 2; if (s > 0) { xs.push(h); ts.push((a > 0 ? 1 : -1) * c); } else { ts.push(h); xs.push((b > a ? 1 : -1) * c); } } T.courbe(S, xs, ts, s > 0 ? C.vert : C.rose, 1.6, [6, 4]); }
      pts.forEach(function (p) { q = xt(p[1] - p[0], p[1] + p[0]); T.rond(S, q[0], q[1], 2.4, '#B6C2D0'); });
      T.rond(S, 0, 0, 5, C.encre, '#fff'); q = xt(a, b); T.rond(S, q[0], q[1], 8, C.rose, '#fff'); eE.pose(q[0] + 0.2, q[1] + 0.12); eE.voir(Math.abs(q[0]) < R - 0.4 && Math.abs(q[1]) < R - 0.2);
      var t = Math.abs(q[1]) < 0.005 ? 0 : q[1], x = Math.abs(q[0]) < 0.005 ? 0 : q[0];
      info.innerHTML = 'E : <span class="sym"><i>t</i></span> = <b>' + nf(t, 2) + '</b>, <span class="sym"><i>x</i></span> = <b>' + nf(x, 2) + '</b>. <span class="sym"><i>t</i>² − <i>x</i>²</span> = <b>' + nf(Math.abs(s) < 0.005 ? 0 : s, 2) + '</b>, toujours.<br>Pour cet observateur, E est <b>' + (Math.abs(t) < 0.03 ? 'en même temps que O' : t > 0 ? 'après O' : 'avant O') + '</b>. ' + (Math.abs(s) < 0.02 ? 'Seule la lumière les relie.' : s > 0 ? 'Tout le monde est d\'accord.' : 'D\'autres diront le contraire.');
    }
    function regle(x) { v = x; k = Math.sqrt((1 + v) / (1 - v)); }
    D.slider(ctl, 'vitesse de l\'observateur', -0.8, 0.8, 0.01, v, function (x) { return nf(x, 2); }, function (x) { regle(x); dessiner(); });
    function met(p) { a = p[0]; b = p[1]; dessiner(); }
    var bt = T.boutons(ctl); D.bouton(bt, 'E après O', function () { met([1, 3]); }); D.bouton(bt, 'E sur le cône', function () { met([0, 2]); }); D.bouton(bt, 'E ailleurs', function () { met([-1, 2]); });
    function vers(x, y) { x = D.clamp(x, -R + 0.2, R - 0.2); y = D.clamp(y, -R + 0.2, R - 0.2); a = (y - x) / k; b = (y + x) * k; dessiner(); }
    T.glisser(S, function (x, y) { var q = xt(a, b); if (Math.hypot(x - q[0], y - q[1]) > 0.8) return false; vers(x, y); }, vers);
    dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- ligne d'univers à déformer entre (0, 0) et (0, 10) ; neuf points mobiles ---------- */
  function Detour(host) {
    var N = 10, V = 0.999, X, S = T.cadre(host, 0.98, [-5.6, 5.6, -0.5, 10.476], 'Deux lignes d\'univers entre deux rendez-vous.', 430), info = T.infos(host, 'Alice a vieilli de <b>10 ans</b>, Bob de <b>10,0 ans</b>. On ne peut pas faire mieux.'), ctl = T.commandes(host), j = 5;
    T.etq(S, 'départ', 0.3, -0.12, 's', C.doux); T.etq(S, 'retrouvailles', 0.3, 10.15, 's', C.doux); T.etq(S, 'Alice', -0.2, 3.5, 'e', C.bleu); var eB = T.etq(S, 'Bob', 0, 0, 's', C.rose);
    function met(f) { X = []; for (var i = 0; i <= N; i++) X.push(f(i)); dessiner(); }
    function dessiner() {
      T.effacer(S); var i, n, tau = 0, d, xs = [], ts = [];
      T.trait(S, 0, 0, 5, 5, '#F3DFAE', 1.5); T.trait(S, 0, 0, -5, 5, '#F3DFAE', 1.5); T.trait(S, 5, 5, 0, 10, '#F3DFAE', 1.5); T.trait(S, -5, 5, 0, 10, '#F3DFAE', 1.5);
      T.trait(S, 0, 0, 0, 10, C.bleu, 3); for (i = 0; i <= 10; i++) T.rond(S, 0, i, 4, C.bleu, '#fff');
      for (i = 0; i <= N; i++) { xs.push(X[i]); ts.push(i); } T.courbe(S, xs, ts, C.rose, 3.2);
      var suiv = 1; for (i = 0; i < N; i++) { d = Math.sqrt(Math.max(0, 1 - Math.pow(X[i + 1] - X[i], 2))); while (d > 0 && suiv <= tau + d + 1e-9) { n = (suiv - tau) / d; T.rond(S, X[i] + n * (X[i + 1] - X[i]), i + n, 5, C.rose, '#fff'); suiv++; } tau += d; }
      n = 0; for (i = 1; i < N; i++) if (Math.abs(X[i]) > Math.abs(X[n])) n = i; eB.voir(n > 0 && Math.abs(X[n]) > 0.6); eB.pose(X[n] + (X[n] > 0 ? 0.25 : -0.25), n, X[n] > 0 ? 's' : 'e');
      info.innerHTML = 'Alice a vieilli de <b>10 ans</b>, Bob de <b>' + nf(tau, 1) + ' an' + (tau >= 1.95 ? 's' : '') + '</b>.' + (tau > 9.995 ? ' On ne peut pas faire mieux.' : tau < 1 ? ' Presque rien !' : '');
    }
    function vers(x) { var m = Math.min(j, N - j) * V, i; X[j] = D.clamp(x, -m, m); for (i = j - 1; i > 0; i--) X[i] = D.clamp(X[i], Math.max(X[i + 1] - V, -i * V), Math.min(X[i + 1] + V, i * V)); for (i = j + 1; i < N; i++) X[i] = D.clamp(X[i], Math.max(X[i - 1] - V, -(N - i) * V), Math.min(X[i - 1] + V, (N - i) * V)); dessiner(); }
    T.glisser(S, function (x, y) { j = D.clamp(Math.round(y), 1, N - 1); if (Math.abs(x - X[j]) > 1.4) return false; vers(x); }, vers);
    S.cv.style.touchAction = 'none'; S.cv.style.cursor = 'grab';
    var bt = T.boutons(ctl); function ar(i) { return 0.6 * Math.min(i, N - i); }
    D.bouton(bt, 'Tout droit', function () { met(function () { return 0; }); }); D.bouton(bt, 'Aller-retour à 0,6', function () { met(ar); }); D.bouton(bt, 'En zigzag', function () { met(function (i) { return i % 2 ? 0.997 : 0; }); });
    met(ar); T.suivre(S, dessiner);
  }

  /* ---------- somme de deux flèches (p, E) ---------- */
  function Masse(host) {
    var m = 0, p1 = 2, p2 = -1.5, S = T.cadre(host, 0.86, [-4.2, 4.2, -0.45, 6.774], 'Deux flèches énergie-impulsion mises bout à bout.', 460), info = T.infos(host, 'Masses séparées : <b>50</b> et <b>50</b>. Masse de l\'ensemble : √(100,00² − 00,00²) = <b>100,00</b>.'), ctl = T.commandes(host);
    T.etq(S, 'énergie', 0.15, 6.55, 's', C.doux); T.etq(S, 'impulsion', 4.15, -0.22, 'e', C.doux); var eM = T.etq(S, '', 0, 0, 'e', C.vert);
    function en(p) { return Math.sqrt(p * p + m * m); }
    function dessiner() {
      T.effacer(S); var E = en(p1) + en(p2), P = p1 + p2, M = Math.sqrt(Math.max(0, E * E - P * P)); if (M < 1e-6) M = 0;
      T.trait(S, -4.2, 0, 4.2, 0, C.gris, 1); T.trait(S, 0, -0.45, 0, 6.77, C.gris, 1); T.trait(S, 0, 0, 4.2, 4.2, '#F3DFAE', 1.6); T.trait(S, 0, 0, -4.2, 4.2, '#F3DFAE', 1.6);
      if (m) T.trace(S, function (x) { return Math.sqrt(x * x + m * m); }, -4.2, 4.2, 80, '#D5DCE5', 1.5);
      if (M > 0.02) { T.trace(S, function (x) { return Math.sqrt(x * x + M * M); }, -4.2, 4.2, 80, C.vert, 1.8, [6, 4]); T.trait(S, 0, 0, 0, M, 'rgba(0,108,101,.35)', 7); T.rond(S, 0, M, 5, C.vert, '#fff'); }
      T.fleche(S, 0, 0, p1, en(p1), C.bleu, 3.4, 11); T.fleche(S, p1, en(p1), P, E, C.rose, 3.4, 11); if (M > 0.02) T.fleche(S, 0, 0, P, E, C.encre, 2.2, 10);
      eM.texte('<b>masse ' + nf(M, 1) + '</b>'); eM.voir(M > 0.4); eM.pose(P > 0 ? -0.2 : 0.2, M - 0.28, P > 0 ? 'e' : 's');
      info.innerHTML = 'Masses séparées : <b>' + nf(m, 0) + '</b> et <b>' + nf(m, 0) + '</b>. Masse de l\'ensemble : √(' + nf(E, 2) + '² − ' + nf(Math.abs(P) < 0.005 ? 0 : Math.abs(P), 2) + '²) = <b>' + nf(M, 2) + '</b>.';
    }
    T.choix(T.boutons(ctl), [[0, 'Deux éclairs'], [1, 'Deux billes de masse 1']], 0, function (x) { m = x; dessiner(); });
    var g = T.grille(ctl); D.slider(g, 'impulsion de la bleue', -3, 3, 0.1, p1, function (x) { return nf(x, 1); }, function (x) { p1 = x; dessiner(); }); D.slider(g, 'impulsion de la rose', -3, 3, 0.1, p2, function (x) { return nf(x, 1); }, function (x) { p2 = x; dessiner(); });
    dessiner(); T.suivre(S, dessiner);
  }

  T.poser({ 'tq-radar': Radar, 'tq-ecrase': Ecrase, 'tq-detour': Detour, 'tq-masse': Masse });
})();
