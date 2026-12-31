/* Relativité générale, page 1 : le principe d'équivalence.
   ge-chute, ge-cabines, ge-photon, ge-antipodes, ge-marees */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, R = window.Rel, G = window.RG;
  if (!G) return;
  var C = T.C, TAU = D.TAU, nf = D.nf, b = G.b, LUM = R.LUM;

  /* ---------- le marteau et la plume : qui bouge ? ---------- */
  function marteau(S, x, y) { var g = S.ctx, X = S.px(x), Y = S.py(y); g.fillStyle = '#8A5A3B'; g.fillRect(X - 3, Y - 40, 6, 40); g.fillStyle = '#475569'; g.fillRect(X - 15, Y - 50, 30, 14); }
  function plume(S, x, y) { var g = S.ctx, X = S.px(x), Y = S.py(y); g.strokeStyle = C.rose; g.fillStyle = '#F0D3E0'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X - 15, Y - 26, X + 4, Y - 50); g.quadraticCurveTo(X + 15, Y - 26, X, Y); g.fill(); g.stroke(); g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X - 1, Y - 26, X + 4, Y - 50); g.stroke(); }
  function Chute(host) {
    var H = 4, z = T.duo(host), r = [-2.2, 2.2, -0.7, 5.9], A = R.cad(z[0], r, 'Le marteau et la plume tombent vers un sol immobile.', 290), B = R.cad(z[1], r, 'Le marteau et la plume ne bougent pas, le sol monte vers eux.', 290), info = T.infos(host, 'Distance entre le sol et les objets : <b>0,00</b> à gauche, <b>0,00</b> à droite. <b>Rien ne permet de choisir.</b>'), ctl = T.commandes(host);
    T.sous(z[0], 'Newton : ils tombent'); T.sous(z[1], 'Einstein : le sol monte');
    G.film(host, T.boutons(ctl), [A, B], function (t) {
      var d = Math.min(H, 0.5 * t * t), k;
      [A, B].forEach(function (S, n) {
        T.effacer(S); for (k = 0; k <= 5; k++) T.trait(S, -2.2, k, 2.2, k, '#EDF1F5', 1);
        var sol = n ? d : 0, y = n ? H : H - d; G.rect(S, -2.2, -0.7, 2.2, sol, '#D9DEE5'); T.trait(S, -2.2, sol, 2.2, sol, '#7B8794', 3); marteau(S, -0.8, y); plume(S, 0.8, y);
        if (d > 0.05 && d < H) { if (n) T.fleche(S, 0, sol - 0.6, 0, sol - 0.1, C.vert, 3, 9); else [-1.5, 1.5].forEach(function (x) { T.fleche(S, x, y + 0.8, x, y + 0.2, C.bleu, 3, 9); }); }
      });
      info.innerHTML = 'Distance entre le sol et les objets : ' + b(nf(H - d, 2)) + ' à gauche, ' + b(nf(H - d, 2)) + ' à droite. <b>Rien ne permet de choisir.</b>';
    }, 4.6, 1.15, 2);
  }

  /* ---------- quatre cabines, deux sensations ---------- */
  function Cabines(host) {
    var pese = true, cache = false, z = T.duo(host), r = [-2, 2, -1.5, 3.9], A = R.cad(z[0], r, 'Une cabine près de la Terre.', 300), B = R.cad(z[1], r, 'Une cabine loin de tout.', 300), sa = T.sous(z[0], ''), sb = T.sous(z[1], ''), info = T.infos(host, ['Dehors, tout diffère. Dedans, on pèse et la balle tombe. <b>Aucune expérience faite à l\'intérieur ne distingue les deux cabines.</b>']), ctl = T.commandes(host), Q = 2.6;
    function cabine(S, t) {
      var u = t % Q, y = 1.33 - Math.min(1.2, 0.5 * 1.1 * u * u); G.rect(S, -1.1, 0, 1.1, 2.6, '#FFFFFF', '#334155', 4);
      if (pese) { G.bonhomme(S, -0.35, 0.04, 1.75, C.bleu); T.rond(S, 0.32, y, 7, C.rouge, '#fff'); if (u < 1.5) T.fleche(S, 0.75, 1.3, 0.75, 0.6, C.rouge, 2, 8); }
      else { var w = 0.12 * Math.sin(1.1 * t); G.bonhomme(S, -0.4, 0.45 + w, 1.7, C.bleu, 0.25 + 0.1 * Math.sin(0.7 * t), true); T.rond(S, 0.55, 1.5 + 0.1 * Math.cos(0.9 * t), 7, C.rouge, '#fff'); }
    }
    function etoiles(S, dy) { var k; G.rect(S, -2, -1.5, 2, 3.9, '#1E293B'); for (k = 0; k < 34; k++) { var y = -1.5 + (((G.hasard(k + 40) * 5.4 - dy) % 5.4) + 5.4) % 5.4; T.rond(S, -1.95 + 3.9 * G.hasard(k), y, 0.8 + 1.1 * G.hasard(k + 90), 'rgba(255,255,255,.75)'); } }
    function dessiner(t) {
      var u = t % 6, k; T.effacer(A); T.effacer(B);
      G.rect(A, -2, -1.5, 2, 3.9, '#EAF3FA');
      if (pese) { G.rect(A, -2, -1.5, 2, 0, '#CFE0C6'); T.trait(A, -2, 0, 2, 0, '#7D9A6B', 3); R.arbre(A, 1.6, 0, 60); etoiles(B, 0.5 * u * u); var f = 0.5 + 0.12 * Math.sin(30 * t); R.poly(B, [[-0.5, -0.12], [0.5, -0.12], [0, -0.35 - f]], '#E8862E'); R.poly(B, [[-0.25, -0.12], [0.25, -0.12], [0, -0.2 - f * 0.6]], '#FBD46B'); }
      else { for (k = 0; k < 7; k++) { var y = -1.5 + (G.hasard(k) * 5.4 + 0.45 * u * u) % 5.4, x = (k % 2 ? 1.3 : -1.95) + 0.3 * G.hasard(k + 7); T.trait(A, x, y, x, y + 0.5 + 0.12 * u, '#A9C4D8', 2); } T.trait(A, 0, 2.6, 0, 3.0, '#334155', 3); T.trait(A, 0, 3.0, 0.12, 3.15, '#334155', 2); etoiles(B, 0); }
      cabine(A, t); cabine(B, t);
      if (cache) [A, B].forEach(function (S) { [[-2, -1.5, -1.13, 3.9], [1.13, -1.5, 2, 3.9], [-1.14, 2.64, 1.14, 3.9], [-1.14, -1.5, 1.14, -0.04]].forEach(function (q) { G.rect(S, q[0], q[1], q[2], q[3], '#E8ECF1'); }); });
      sa.innerHTML = cache ? 'cabine 1' : pese ? 'posée sur Terre' : 'en chute libre'; sb.innerHTML = cache ? 'cabine 2' : pese ? 'fusée qui accélère, loin de tout' : 'moteurs coupés, loin de tout';
      info.innerHTML = (cache ? 'Où est la Terre&nbsp;? ' : 'Dehors, tout diffère. ') + (pese ? 'Dedans, on pèse et la balle tombe. ' : 'Dedans, on flotte et la balle aussi. ') + '<b>Aucune expérience faite à l\'intérieur ne distingue les deux cabines.</b>';
    }
    T.choix(T.boutons(ctl), [[true, 'On pèse'], [false, 'On flotte']], true, function (v) { pese = v; F.maj(); });
    var bx = T.boutons(ctl), F, bt = D.bouton(bx, 'Cacher le dehors', function () { cache = !cache; bt.setAttribute('aria-pressed', cache); F.maj(); });
    F = G.film(host, bx, [A, B], dessiner, 15.6, 1, 0.9);
  }

  /* ---------- la lumière dans la cabine qui accélère ---------- */
  function Photon(host) {
    var a = 0.3, X = 3, z = T.duo(host), r = [-2, 2, -0.3, 5], A = R.cad(z[0], r, 'Vu du dehors, la cabine monte et la lumière va tout droit.', 300), B = R.cad(z[1], r, 'Vu du dedans, la lumière se courbe vers le plancher.', 300), info = T.infos(host, 'Vue du dedans, la lumière est tombée de <b>0,00</b>. Personne ne l\'a tirée&nbsp;: <b>c\'est le plancher qui est venu à elle</b>.'), ctl = T.commandes(host);
    T.sous(z[0], 'vu du dehors'); T.sous(z[1], 'vu du dedans');
    function boite(S, y, al) { S.ctx.globalAlpha = al; G.rect(S, -1.5, y, 1.5, y + 2.6, al === 1 ? 'rgba(255,255,255,.7)' : null, '#334155', al === 1 ? 3.5 : 1.5); S.ctx.globalAlpha = 1; }
    function dessiner(t) {
      var u = Math.min(t, X), y = 0.5 * a * u * u, k, xs = [], ys = []; T.effacer(A); T.effacer(B);
      for (k = 0; k < u - 0.05; k++) boite(A, 0.5 * a * k * k, 0.18); boite(A, y, 1); G.bonhomme(A, 0.7, y + 0.03, 1.5, C.bleu);
      T.trait(A, -1.5, 2, 1.5, 2, R.PALE, 2, [3, 5]); T.trait(A, -1.5, 2, -1.5 + u, 2, LUM, 4); T.rond(A, -1.5 + u, 2, 6, LUM, '#fff'); G.rect(A, -1.8, y + 1.9, -1.5, y + 2.1, '#475569');
      if (a > 0.01 && t < X) T.fleche(A, 0, y - 0.28 > -0.3 ? y - 0.28 : -0.28, 0, y + 0.25, C.vert, 3, 9);
      boite(B, 0, 1); G.bonhomme(B, 0.7, 0.03, 1.5, C.bleu); G.rect(B, -1.8, 1.9, -1.5, 2.1, '#475569'); T.trait(B, -1.5, 2, 1.5, 2, R.PALE, 2, [3, 5]);
      for (k = 0; k <= 40; k++) { var s = u * k / 40; xs.push(-1.5 + s); ys.push(2 - 0.5 * a * s * s); } T.courbe(B, xs, ys, LUM, 4); T.rond(B, xs[40], ys[40], 6, LUM, '#fff');
      info.innerHTML = a < 0.01 ? 'La cabine n\'accélère pas. Dehors comme dedans, <b>la lumière va tout droit</b>.' : 'Vue du dedans, la lumière est tombée de ' + b(nf(y, 2)) + '. Personne ne l\'a tirée&nbsp;: <b>c\'est le plancher qui est venu à elle</b>.';
    }
    D.slider(ctl, 'accélération (énormément exagérée)', 0, 0.42, 0.01, a, function (x) { return x < 0.01 ? 'aucune' : nf(x * 100, 0); }, function (x) { a = x; F.maj(); });
    var F = G.film(host, T.boutons(ctl), [A, B], dessiner, X + 1.8, 1, X);
  }

  /* ---------- Paris et les antipodes : deux sols qui montent sans s'éloigner ----------
     De chaque côté de la Terre, un cône qui se resserre vers le ciel. Mis à plat, le sol suit un cercle de rayon P. */
  function Antipodes(host) {
    var P = 4.6, h = 1, a = 0.36, YM = Math.sqrt(P * P - (P - h) * (P - h)), z = T.duo(host), A = R.cad(z[0], [-3.2, 3.2, -0.35, 4.2], 'Mis à plat, les deux sols se courbent chacun vers son ciel.', 330), B = R.cad(z[1], [-3.2, 3.2, -2.25, 2.3], 'Recollés, les deux sols tournent en rond et gardent la même distance.', 330), info = T.infos(host, 'À plat, les deux sols se sont écartés de <b>0,00</b>. Recollés, ils sont toujours à la même distance, et <b>chaque pomme a rejoint son sol</b>.'), ctl = T.commandes(host);
    T.sous(z[0], 'découpé et mis à plat'); T.sous(z[1], 'recollé');
    T.etq(A, 'Paris', -2.6, -0.17, null, C.vert); T.etq(A, 'antipodes', 2.5, -0.17, null, C.vert); T.etq(A, 'Terre', 0, 0.3, null, C.doux); T.etq(A, 'temps ↑', -3.1, 3.95, 's', C.doux); T.etq(B, 'Terre', 0, 0, null, C.doux);
    var lx = Math.sqrt(1 - a * a);
    function rond3(e, d, th) { var r = (P - d) * a, ps = th / a; return [e * (1 + d * lx) + 0.22 * r * Math.cos(ps), r * Math.sin(ps), Math.cos(ps) >= 0]; }
    function ligne(f, n, coul, ep) { var k, p = f(0), q; for (k = 1; k <= n; k++) { q = f(k / n); B.ctx.globalAlpha = p[2] && q[2] ? 1 : 0.22; T.trait(B, p[0], p[1], q[0], q[1], coul, ep); p = q; } B.ctx.globalAlpha = 1; }
    function pomme(s) { return [P - Math.hypot(P - h, s), Math.atan2(s, P - h)]; }
    G.film(host, T.boutons(ctl), [A, B], function (t) {
      var u = Math.min(t, YM), th = pomme(u)[1] * u / YM + (u / P) * (1 - u / YM), k, q; T.effacer(A); T.effacer(B);
      var fond = []; for (k = 0; k <= 20; k++) { q = 0.86 * k / 20; fond.push([1 + P * (1 - Math.cos(q)), P * Math.sin(q)]); } for (k = 20; k >= 0; k--) fond.push([-fond[k][0], fond[k][1]]); R.poly(A, fond, '#EEF4EA');
      T.trait(A, -3.2, 0, 3.2, 0, C.gris, 1.2);
      [-1, 1].forEach(function (e) {
        var xs = [], ys = []; for (k = 0; k <= 30; k++) { q = 0.86 * k / 30; xs.push(e * (1 + P * (1 - Math.cos(q)))); ys.push(P * Math.sin(q)); } T.courbe(A, xs, ys, '#BFD0B4', 2.4); T.trait(A, e * (1 + h), 0, e * (1 + h), YM, '#EFC9C6', 2);
        xs = []; ys = []; for (k = 0; k <= 30; k++) { q = th * k / 30; xs.push(e * (1 + P * (1 - Math.cos(q)))); ys.push(P * Math.sin(q)); } T.courbe(A, xs, ys, '#6E8F5B', 4.5); T.rond(A, xs[30], ys[30], 6, '#6E8F5B', '#fff'); T.trait(A, e * (1 + h), 0, e * (1 + h), u, C.rouge, 3.4); T.rond(A, e * (1 + h), u, 7, C.rouge, '#fff');
        for (k = 0; k <= 4; k++) (function (d) { ligne(function (w) { return rond3(e, d, a * (TAU * w - Math.PI)); }, 60, k ? '#CBD5E1' : '#7D9A6B', k ? 1.1 : 3); })(k * 0.52);
        for (k = 0; k < 10; k++) (function (ps) { ligne(function (w) { return rond3(e, 2.08 * w, a * ps); }, 8, '#DDE4EC', 1); })(TAU * k / 10);
        for (k = 0; k < 14; k++) (function (ps) { var p = rond3(1, 0, a * ps), v = rond3(-1, 0, a * ps); if (e > 0) { B.ctx.globalAlpha = p[2] ? 0.7 : 0.2; T.trait(B, v[0], v[1], p[0], p[1], '#CBDDBF', 1.4); B.ctx.globalAlpha = 1; } })(TAU * k / 14);
        ligne(function (w) { return rond3(e, 0, th * w); }, 50, '#4F7340', 4.5); ligne(function (w) { var c = pomme(u * w); return rond3(e, c[0], c[1]); }, 50, C.rouge, 3.2);
        q = rond3(e, 0, th); T.rond(B, q[0], q[1], 6, '#4F7340', '#fff'); var c = pomme(u); q = rond3(e, c[0], c[1]); T.rond(B, q[0], q[1], 6.5, C.rouge, '#fff');
      });
      info.innerHTML = 'À plat, les deux sols se sont écartés de ' + b(nf(2 * P * (1 - Math.cos(th)), 2)) + '. Recollés, ils sont toujours à la même distance' + (u >= YM ? ', et <b>chaque pomme a rejoint son sol</b>.' : '.');
    }, YM + 2, 0.8, YM);
  }

  /* ---------- les marées : ce que la chute libre n'efface pas ---------- */
  function Marees(host) {
    var a = 0.5, N = 28, R0 = 6.2, RF = 2.3, z = T.duo(host), A = R.cad(z[0], [-1.9, 1.9, -0.9, 7.1], 'Un anneau de billes tombe vers la Terre et s\'allonge.', 230), B = R.cad(z[1], [-1.5, 1.5, -1.9, 1.9], 'Le même anneau, vu de la cabine qui tombe avec lui.', 300), info = T.infos(host, 'Dans la cabine, les billes du haut et du bas s\'écartent, celles des côtés se rapprochent. Écart&nbsp;: <b>0,00</b> rayon terrestre.'), ctl = T.commandes(host), J, fin;
    T.sous(z[0], 'vu de loin'); T.sous(z[1], 'vu de la cabine');
    function calcul() {
      J = []; var P = [[0, R0, 0, 0]], k, n = 0; for (k = 0; k < N; k++) P.push([a * Math.sin(TAU * k / N), R0 + a * Math.cos(TAU * k / N), 0, 0]);
      while (P[0][1] > RF && Math.min.apply(null, P.map(function (p) { return p[1]; })) > 1.12 && n < 5000) { if (n % 20 === 0) J.push(P.map(function (p) { return [p[0], p[1]]; })); P.forEach(function (p) { var r = Math.hypot(p[0], p[1]), f = -1 / (r * r * r), h = 0.01; p[2] += h * f * p[0]; p[3] += h * f * p[1]; p[0] += h * p[2]; p[1] += h * p[3]; }); n++; } fin = J.length - 1;
    }
    function dessiner(t) {
      var i = Math.min(fin, Math.floor(t * 20)), P = J[i], c = P[0], k; T.effacer(A); T.effacer(B); G.disque(A, 0, 0, 1, '#D9E6D3', '#7D9A6B', 2);
      T.trait(A, 0, 1, 0, 7.1, '#E2E8F0', 1, [3, 5]); G.rect(A, -a - 0.18, c[1] - a - 0.18, a + 0.18, c[1] + a + 0.18, null, '#94A3B8', 1.5);
      G.rect(B, -a - 0.42, -a - 0.62, a + 0.42, a + 0.62, '#FBFCFD', '#334155', 3); G.disque(B, 0, 0, a, null, '#CBD5E1', 1.6);
      for (k = 1; k <= N; k++) { T.rond(A, P[k][0], P[k][1], 2.6, C.rose); var x = P[k][0], y = P[k][1] - c[1], X = J[0][k][0], Y = J[0][k][1] - R0; if (k % 7 === 1) T.trait(B, X, Y, x, y, C.rose, 1.4); T.rond(B, x, y, 5, C.rose, '#fff'); } T.rond(A, c[0], c[1], 3, C.bleu); T.rond(B, 0, 0, 5, C.bleu, '#fff');
      var e = P[1][1] - c[1] - a; info.innerHTML = 'Dans la cabine, les billes du haut et du bas s\'écartent, celles des côtés se rapprochent. Écart&nbsp;: ' + b(nf(e, 2)) + ' rayon terrestre.';
    }
    D.slider(ctl, 'taille de la cabine', 0.05, 0.8, 0.05, a, function (x) { return x < 0.11 ? 'petite' : nf(x, 2); }, function (x) { a = x; calcul(); F.maj(); }); calcul();
    var F = G.film(host, T.boutons(ctl), [A, B], dessiner, function () { return fin / 20 + 1.6; }, 1.1 * 3, 99);
  }
  T.poser({ 'ge-chute': Chute, 'ge-cabines': Cabines, 'ge-photon': Photon, 'ge-antipodes': Antipodes, 'ge-marees': Marees });
})();
