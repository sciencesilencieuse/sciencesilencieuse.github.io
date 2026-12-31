/* Relativité générale, page 1 : le principe d'équivalence.
   ge-chute, ge-cabines, ge-photon, ge-antipodes, ge-marees */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, R = window.Rel, G = window.RG;
  if (!G) return;
  var C = T.C, TAU = D.TAU, nf = D.nf, b = G.b, LUM = R.LUM, CLAIR = G.N.clair, OR = G.N.or;

  var carte = function (host, r, aria, max) { return G.cad(host, r, aria, max); }, ech = G.ech, rampe = G.rampe, halo = G.halo, plein = G.plein, boite = G.boite, ovale = G.ovale, nuit = G.nuit, nuage = G.nuage, terre = G.terre, bille = G.bille, pomme = G.pomme;

  /* cabine de demi-largeur w et de hauteur h, plancher en y ; o.nez et o.flamme en font une fusée */
  function cabine(S, y, w, h, o) {
    var g = S.ctx, k = ech(S), e = 6 * k, X0 = S.px(-w), X1 = S.px(w), Y0 = S.py(y), Y1 = S.py(y + h), M = (X0 + X1) / 2, L = (X1 - X0) / 2 + e, N = Math.abs(S.py(o.nez || 0) - S.py(0));
    if (o.nez) {
      if (o.flamme) { var F = o.flamme * 52 * k; [[0.62, 1, 'rgba(255,150,60,.9)', 'rgba(255,90,40,0)'], [0.36, 0.7, '#FFE9A8', 'rgba(255,190,90,0)']].forEach(function (q) { g.fillStyle = rampe(S, 0, Y0 + e, 0, Y0 + e + 6 * k + F * q[1], [q[2], q[3]]); g.beginPath(); g.moveTo(M - 24 * k * q[0], Y0 + e + 5 * k); g.quadraticCurveTo(M - 26 * k * q[0], Y0 + e + F * 0.5 * q[1], M, Y0 + e + 6 * k + F * q[1]); g.quadraticCurveTo(M + 26 * k * q[0], Y0 + e + F * 0.5 * q[1], M + 24 * k * q[0], Y0 + e + 5 * k); g.fill(); }); }
      g.fillStyle = '#5B6B80'; g.beginPath(); g.moveTo(M - 13 * k, Y0 + e - 1); g.lineTo(M + 13 * k, Y0 + e - 1); g.lineTo(M + 18 * k, Y0 + e + 7 * k); g.lineTo(M - 18 * k, Y0 + e + 7 * k); g.fill();
      [-1, 1].forEach(function (s) { g.fillStyle = s < 0 ? '#B5226B' : '#8A0D4B'; g.beginPath(); g.moveTo(M + s * (L - 2), Y0 - 44 * k); g.quadraticCurveTo(M + s * (L + 19 * k), Y0 - 24 * k, M + s * (L + 19 * k), Y0 + e + 7 * k); g.quadraticCurveTo(M + s * (L + 8 * k), Y0 + e - 2 * k, M + s * (L - 2), Y0 + e); g.fill(); });
    }
    function coque() { if (!o.nez) { boite(g, M - L, Y1 - e, 2 * L, Y0 - Y1 + 2 * e, 10 * k); return; } g.beginPath(); g.moveTo(M - L, Y0 + e); g.lineTo(M - L, Y1); g.bezierCurveTo(M - L, Y1 - 0.6 * N, M - 0.4 * L, Y1 - 0.95 * N, M, Y1 - N); g.bezierCurveTo(M + 0.4 * L, Y1 - 0.95 * N, M + L, Y1 - 0.6 * N, M + L, Y1); g.lineTo(M + L, Y0 + e); g.closePath(); }
    coque(); g.fillStyle = rampe(S, M - L, 0, M + L, 0, ['#C3CFDD', '#FFFFFF', '#E9EFF6', '#AAB9CB']); g.fill();
    if (o.nez) { g.save(); coque(); g.clip(); g.fillStyle = rampe(S, M - L, 0, M + L, 0, ['#A81A60', '#D0427F', '#7E0B44']); g.fillRect(M - L, Y1 - N - 2, 2 * L, 0.46 * N + 2); g.restore(); }
    boite(g, X0, Y1, X1 - X0, Y0 - Y1, 6 * k); g.fillStyle = rampe(S, 0, Y1, 0, Y0, ['#F9FBFE', '#E4ECF5']); g.fill(); g.strokeStyle = '#8C9DB2'; g.lineWidth = 1.2; g.stroke();
  }
  function duoCartes(z, r, a0, a1, max) { return [carte(z[0], r, a0, max), carte(z[1], r, a1, max)]; }

  /* ---------- le marteau et la plume, sur la Lune : qui bouge ? ---------- */
  function marteau(S, x, y) {
    var g = S.ctx, k = ech(S), X = S.px(x), Y = S.py(y); g.fillStyle = rampe(S, X - 4 * k, 0, X + 4 * k, 0, ['#D29A63', '#8C5A30']); boite(g, X - 3.6 * k, Y - 50 * k, 7.2 * k, 50 * k, 3 * k); g.fill();
    g.fillStyle = rampe(S, 0, Y - 62 * k, 0, Y - 44 * k, ['#F2F5F9', '#9AA8BA', '#6E7D91']); boite(g, X - 19 * k, Y - 61 * k, 11 * k, 17 * k, 2.5 * k); g.fill(); boite(g, X - 9 * k, Y - 59 * k, 17 * k, 13 * k, 2 * k); g.fill(); g.beginPath(); g.moveTo(X + 6 * k, Y - 59 * k); g.quadraticCurveTo(X + 20 * k, Y - 59 * k, X + 23 * k, Y - 46 * k); g.quadraticCurveTo(X + 15 * k, Y - 50 * k, X + 6 * k, Y - 47 * k); g.fill();
  }
  function plume(S, x, y) {
    var g = S.ctx, k = ech(S), i; g.save(); g.translate(S.px(x), S.py(y)); g.rotate(0.2); g.scale(k, k); g.fillStyle = rampe(S, -11, 0, 11, 0, ['#FFFFFF', '#F3D3E1', '#D98FB1']);
    g.beginPath(); g.moveTo(0, -13); g.bezierCurveTo(-13, -20, -13, -46, 3, -64); g.bezierCurveTo(14, -48, 13, -24, 0, -13); g.fill(); g.strokeStyle = 'rgba(151,14,83,.35)'; g.lineWidth = 0.8;
    for (i = 0; i < 7; i++) { var Y = -18 - 5.6 * i, l = 8.6 - Math.abs(i - 2.6) * 1.1; g.beginPath(); g.moveTo(-l, Y - 6); g.lineTo(0, Y); g.lineTo(l, Y - 6); g.stroke(); }
    g.strokeStyle = '#B76A8E'; g.lineWidth = 1.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-2, -32, 3, -62); g.stroke(); g.restore();
  }
  function lune(S, sol) {     // l'horizon est un peu au-dessus de l'endroit où les objets se posent
    var g = S.ctx, k = ech(S), Y = S.py(sol + 0.36), i; g.fillStyle = rampe(S, 0, Y, 0, Y + 330 * k, ['#DADEE6', '#A9B1BF', '#7C869A']); g.beginPath(); g.moveTo(0, S.H); g.lineTo(0, Y);
    for (i = 0; i <= 30; i++) g.lineTo(S.W * i / 30, Y - (2.4 * Math.sin(i * 0.55) + 1.6 * Math.sin(i * 1.3 + 1)) * k); g.lineTo(S.W, S.H); g.fill();
    [[0.14, 15, 13], [0.86, 20, 17], [0.5, 58, 24], [0.1, 74, 26], [0.88, 96, 32], [0.36, 124, 34], [0.72, 160, 40], [0.14, 186, 42], [0.52, 228, 48], [0.9, 262, 50], [0.24, 290, 54]].forEach(function (c) { var X = S.W * c[0], V = Y + c[1] * k, a = c[2] * k; if (V - a > S.H) return; ovale(S, X, V + 0.05 * a, a, 0.27 * a, 'rgba(255,255,255,.4)'); ovale(S, X, V, 0.94 * a, 0.24 * a, 'rgba(82,92,112,.42)'); });
  }
  function Chute(host) {
    var H = 4, P = duoCartes(T.duo(host), [-2.2, 2.2, -0.7, 5.9], 'Sur la Lune, le marteau et la plume tombent vers un sol immobile.', 'Le marteau et la plume ne bougent pas, le sol de la Lune monte vers eux.', 290), info = T.infos(host, 'À gauche comme à droite, la même distance&nbsp;: <b>0,00</b>. <b>Rien ne permet de choisir.</b>'), ctl = T.commandes(host);
    var et = P.map(function (S, n) { T.sous(S.wrap.parentNode, n ? 'Einstein&nbsp;: le sol monte' : 'Newton&nbsp;: ils tombent'); S.wrap.classList.add('ge-nuit'); return T.etq(S, '4,0', 0.1, 2, 's', OR); });
    G.film(host, T.boutons(ctl), P, function (t) {
      var d = Math.min(H, 0.5 * t * t), choc = t - Math.sqrt(2 * H);
      P.forEach(function (S, n) {
        var sol = n ? d : 0, y = n ? H : H - d, k = ech(S), e = H - d, i; nuit(S); terre(S, 1.62, 5.3, 0.3); lune(S, sol);
        [-1.05, 1.05].forEach(function (x, j) { ovale(S, S.px(x), S.py(sol), (15 - 1.8 * e) * k, (3.6 - 0.4 * e) * k, 'rgba(35,44,64,' + (0.5 - 0.09 * e).toFixed(2) + ')'); if (!n && d > 0.2 && d < H) for (i = 1; i < 4; i++) { var tr = t - 0.16 * i; if (tr > 0) { S.ctx.globalAlpha = 0.2 / i; (j ? plume : marteau)(S, x, H - 0.5 * tr * tr); } } S.ctx.globalAlpha = 1; });
        if (choc > 0 && choc < 0.9) [-1.05, 1.05].forEach(function (x) { for (i = 0; i < 9; i++) { var a = Math.PI * (i + 0.5) / 9; S.ctx.globalAlpha = 0.55 * (1 - choc / 0.9); ovale(S, S.px(x) + Math.cos(a) * 34 * choc * k, S.py(sol) - Math.sin(a) * 15 * choc * k, 3.2 * k, 2.6 * k, '#EEF1F5'); } S.ctx.globalAlpha = 1; });
        marteau(S, -1.05, y); plume(S, 1.05, y);
        if (e > 0.5) { var m = sol + 0.36, SOL = '#33415C'; T.trait(S, -0.16, y, 0.16, y, OR, 1.6); T.fleche(S, 0, m, 0, y, OR, 1.6, 7); T.trait(S, -0.16, sol, 0.16, sol, SOL, 1.6); T.fleche(S, 0, m, 0, sol, SOL, 1.6, 7); }
        et[n].voir(e > 0.7); et[n].texte(nf(e, 1)); et[n].pose(0.12, Math.max((sol + y) / 2, sol + 0.6));
        if (d > 0.05 && d < H) { if (n) [-1.75, 1.75].forEach(function (x) { T.fleche(S, x, sol - 0.55, x, sol + 0.1, C.vert, 3.4, 10); }); else [-1.8, 1.8].forEach(function (x) { T.fleche(S, x, y + 0.75, x, y + 0.1, '#8EC5F2', 3.4, 10); }); }
      });
      info.innerHTML = 'À gauche comme à droite, la même distance&nbsp;: ' + b(nf(H - d, 2)) + '. <b>Rien ne permet de choisir.</b>';
    }, 4.6, 1.15, 2);
  }

  /* ---------- quatre cabines, deux sensations ---------- */
  function Cabines(host) {
    var pese = true, cache = false, W = 1.1, h = 2.5, Q = 2.6, z = T.duo(host), P = duoCartes(z, [-2, 2, -1.3, 4.1], 'Une cabine près de la Terre.', 'Une cabine loin de tout.', 300), A = P[0], B = P[1], sa = T.sous(z[0], ''), sb = T.sous(z[1], ''), info = T.infos(host, ['Dehors, tout diffère. Dedans, le ressort est étiré et la balle tombe. <b>Aucune expérience faite à l\'intérieur ne distingue les deux cabines.</b>']), ctl = T.commandes(host);
    /* un ressort pendu au plafond, avec sa masse : étiré quand on pèse, au repos quand on flotte */
    function ressort(S, x, haut, L, inc) {
      var g = S.ctx, k = ech(S), l = Math.abs(S.py(L) - S.py(0)), n = 9, i; g.save(); g.translate(S.px(x), S.py(haut)); g.rotate(inc); g.fillStyle = '#5B6B80'; g.fillRect(-9 * k, 0, 18 * k, 4 * k); g.strokeStyle = '#64748B'; g.lineWidth = 1.9 * k; g.lineJoin = 'round'; g.beginPath(); g.moveTo(0, 4 * k); g.lineTo(0, 9 * k);
      for (i = 0; i < n; i++) g.lineTo((i % 2 ? -7 : 7) * k, 9 * k + (l - 16 * k) * (i + 0.5) / n); g.lineTo(0, l - 7 * k); g.lineTo(0, l); g.stroke(); g.fillStyle = rampe(S, -13 * k, 0, 13 * k, 0, ['#8E78C4', '#BBA5E3', '#5A3F92']); boite(g, -13 * k, l, 26 * k, 24 * k, 4 * k); g.fill(); g.restore();
    }
    function dedans(S, t) {
      var u = t % Q, k = ech(S), i, r = 7.5 * k, bas = r / S.H * 5.4;
      function alt(v) { return Math.max(bas, 1.95 - 0.62 * v * v); }
      ressort(S, -0.45, h, pese ? 1.2 : 0.62, pese ? 0 : 0.05 * Math.sin(2 * TAU * t / 15.6));
      if (pese) { ovale(S, S.px(0.5), S.py(0) - 1, (4 + 3.4 * (2.1 - alt(u))) * k, 1.8 * k, 'rgba(31,53,83,.22)'); for (i = 5; i > 0; i--) if (u - 0.13 * i > 0 && alt(u) > bas) { S.ctx.globalAlpha = 0.26 - 0.04 * i; bille(S, 0.5, alt(u - 0.13 * i), r, '#F58A7A', '#B3261E'); } S.ctx.globalAlpha = 1; bille(S, 0.5, alt(u), r, '#F58A7A', '#B3261E'); }
      else { var w = TAU * t / 15.6; bille(S, 0.5 + 0.05 * Math.sin(2 * w), 1.25 + 0.14 * Math.cos(3 * w), r, '#F58A7A', '#B3261E'); }
    }
    function dessiner(t) {
      var u = t % 5.2, dy = 0.3994 * u * u, v = 0.045 * 0.799 * u, k = ech(A), g = A.ctx, i, y;      // deux hauteurs d'image par période : la boucle est sans saut
      if (pese) {
        plein(A, ['#A9D0EE', '#DDEEF9', '#F6FBFE']); g.fillStyle = halo(A, A.px(-1.45), A.py(3.5), 0, 46 * k, 'rgba(255,232,160,.95)', 'rgba(255,232,160,0)'); g.fillRect(0, 0, A.W, A.H); ovale(A, A.px(-1.45), A.py(3.5), 12 * k, 12 * k, '#FFE38F'); nuage(A, 1.35 + 0.12 * Math.sin(TAU * t / 15.6), 3.45, 13, 0.9); nuage(A, -1.55 - 0.1 * Math.sin(TAU * t / 15.6), 2.3, 9, 0.75);
        ovale(A, A.px(-1.5), A.py(-0.4), 120 * k, 62 * k, '#BFDCB0'); ovale(A, A.px(1.7), A.py(-0.5), 110 * k, 78 * k, '#AFD29E'); g.fillStyle = rampe(A, 0, A.py(0.12), 0, A.H, ['#97C383', '#6E9F5C']); g.fillRect(0, A.py(0.12), A.W, A.H); ovale(A, A.px(0), A.py(-0.1), 100 * k, 8 * k, 'rgba(40,70,40,.25)'); R.arbre(A, 1.68, -0.12, 62 * k); R.arbre(A, -1.72, 0.0, 44 * k);
        nuit(B, dy, v); cabine(A, 0, W, h, {}); cabine(B, 0, W, h, { nez: 1.35, flamme: 0.85 + 0.1 * Math.sin(TAU * 7 * t / 2.6) + 0.05 * Math.sin(TAU * 17 * t / 2.6) });
      } else {
        plein(A, ['#8FC1E8', '#C9E2F5', '#EAF5FC']); for (i = 0; i < 9; i++) { y = -1.3 + (5.4 * G.hasard(i + 5) + dy) % 5.4; nuage(A, (i % 2 ? 1.55 : -1.6) + 0.5 * (G.hasard(i + 20) - 0.5), y, 7 + 7 * G.hasard(i + 33), 0.55 + 0.35 * G.hasard(i + 50)); T.trait(A, -1.9 + 3.8 * G.hasard(i + 70), y, -1.9 + 3.8 * G.hasard(i + 70), y + 0.15 + 4 * v, 'rgba(255,255,255,.8)', 1.6 * k); }
        g.lineCap = 'round'; g.strokeStyle = '#475569'; g.lineWidth = 3 * k; g.beginPath(); g.moveTo(A.px(0), A.py(h + 0.05)); g.bezierCurveTo(A.px(0), A.py(3.1), A.px(0.32 + 0.06 * Math.sin(9 * t)), A.py(3.2), A.px(0.2), A.py(3.6)); g.stroke(); g.lineCap = 'butt';
        nuit(B, 0, 0); cabine(A, 0, W, h, {}); cabine(B, 0, W, h, { nez: 1.35 });
      }
      dedans(A, t); dedans(B, t);
      if (cache) P.forEach(function (S) { var q = S.ctx, e = 6 * ech(S); boite(q, S.px(-W) - e, S.py(h) - e, S.px(W) - S.px(-W) + 2 * e, S.py(0) - S.py(h) + 2 * e, 10 * ech(S)); q.rect(0, 0, S.W, S.H); q.fillStyle = rampe(S, 0, 0, 0, S.H, ['#E9EEF5', '#DCE4EE']); q.fill('evenodd'); q.fillStyle = '#A9B7C8'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = '600 ' + 46 * ech(S) + 'px "Work Sans", sans-serif'; q.fillText('?', S.px(0), S.py(3.42)); });
      sa.innerHTML = cache ? 'cabine 1' : pese ? 'posée sur Terre' : 'en chute libre'; sb.innerHTML = cache ? 'cabine 2' : pese ? 'fusée qui accélère, loin de tout' : 'moteurs coupés, loin de tout';
      info.innerHTML = (cache ? 'Où est la Terre&nbsp;? ' : 'Dehors, tout diffère. ') + (pese ? 'Dedans, le ressort est étiré et la balle tombe. ' : 'Dedans, le ressort est au repos et la balle flotte. ') + '<b>Aucune expérience faite à l\'intérieur ne distingue les deux cabines.</b>';
    }
    T.choix(T.boutons(ctl), [[true, 'On pèse'], [false, 'On flotte']], true, function (v) { pese = v; F.maj(); });
    var bx = T.boutons(ctl), F, bt = D.bouton(bx, 'Cacher le dehors', function () { cache = !cache; bt.setAttribute('aria-pressed', cache); F.maj(); });
    F = G.film(host, bx, P, dessiner, 15.6, 1, 0.9);
  }

  /* ---------- la lumière dans la cabine qui accélère ---------- */
  function Photon(host) {
    var a = 0.3, X = 3, W = 1.5, h = 2.5, z = T.duo(host), P = duoCartes(z, [-2, 2, -0.75, 5.35], 'Vu du dehors, la cabine monte et la lumière va tout droit.', 'Vu du dedans, la lumière se courbe vers le plancher.', 275), A = P[0], B = P[1], info = T.infos(host, 'Vue du dedans, la lumière est tombée de <b>0,00</b>. Personne ne l\'a tirée&nbsp;: <b>c\'est le plancher qui est venu à elle</b>.'), ctl = T.commandes(host);
    T.sous(z[0], 'vu du dehors'); T.sous(z[1], 'vu du dedans');
    function scene(S, y, t) {
      var k = ech(S), g = S.ctx; cabine(S, y, W, h, { nez: 0.88, flamme: a < 0.01 ? 0 : 0.35 + a + 0.05 * Math.sin(40 * t) }); for (var q = 1; q < 5; q++) T.trait(S, -W, y + 0.5 * q, W, y + 0.5 * q, 'rgba(100,116,139,.2)', 1);
      g.fillStyle = '#334155'; boite(g, S.px(-W) - 5 * k, S.py(y + 2) - 6 * k, 12 * k, 12 * k, 3 * k); g.fill();
      [[7, '#FFFFFF'], [5, '#D7E0EA'], [2.4, C.rose]].forEach(function (q) { ovale(S, S.px(W) - 1, S.py(y + 2), 0.45 * q[0] * k, q[0] * k, q[1]); });
    }
    function rayon(S, xs, ys) { var k = ech(S), n = xs.length - 1; S.ctx.lineCap = 'round'; T.courbe(S, xs, ys, 'rgba(255,196,60,.28)', 11 * k); T.courbe(S, xs, ys, 'rgba(255,190,50,.55)', 6 * k); T.courbe(S, xs, ys, LUM, 3 * k); S.ctx.lineCap = 'butt'; S.ctx.fillStyle = halo(S, S.px(xs[n]), S.py(ys[n]), 0, 15 * k, 'rgba(255,214,110,.95)', 'rgba(255,214,110,0)'); S.ctx.beginPath(); S.ctx.arc(S.px(xs[n]), S.py(ys[n]), 15 * k, 0, TAU); S.ctx.fill(); T.rond(S, xs[n], ys[n], 4 * k, '#FFF6DA', LUM); }
    function dessiner(t) {
      var u = Math.min(t, X), y = 0.5 * a * u * u, k, xs = [], ys = [], g = A.ctx, e = ech(A); nuit(A); nuit(B, y, 0.12 * a * u);
      for (k = 0; k < u - 0.05; k++) { g.strokeStyle = 'rgba(220,231,245,.38)'; g.lineWidth = 1.4; g.setLineDash([4, 4]); boite(g, A.px(-W), A.py(0.5 * a * k * k + h), A.px(W) - A.px(-W), A.py(0) - A.py(h), 6 * e); g.stroke(); g.setLineDash([]); }
      scene(A, y, t); scene(B, 0, t); P.forEach(function (S) { T.trait(S, -W, 2, W, 2, '#D9A93A', 1.4, [2, 5]); });
      rayon(A, [-1.5, -1.5 + u], [2, 2]); for (k = 0; k <= 40; k++) { var s = u * k / 40; xs.push(-1.5 + s); ys.push(2 - 0.5 * a * s * s); } rayon(B, xs, ys);
      if (a > 0.01 && t < X) [-1.8, 1.8].forEach(function (x) { T.fleche(A, x, y + 1.0, x, y + 1.7, '#7FD6B4', 3.4, 10); });
      info.innerHTML = a < 0.01 ? 'La cabine n\'accélère pas. Dehors comme dedans, <b>la lumière va tout droit</b>.' : 'Vue du dedans, la lumière est tombée de ' + b(nf(y, 2)) + '. Personne ne l\'a tirée&nbsp;: <b>c\'est le plancher qui est venu à elle</b>.';
    }
    D.slider(ctl, 'accélération (énormément exagérée)', 0, 0.42, 0.01, a, function (x) { return x < 0.01 ? 'aucune' : nf(x * 100, 0); }, function (x) { a = x; F.maj(); });
    var F = G.film(host, T.boutons(ctl), P, dessiner, X + 1.8, 1, X);
  }

  /* ---------- Paris et les antipodes : deux sols qui montent sans s'éloigner ----------
     De chaque côté de la Terre, un cône qui se resserre vers le ciel. Mis à plat, le sol suit un cercle de rayon P. */
  function Antipodes(host) {
    var P = 4.6, h = 1, a = 0.36, YM = Math.sqrt(P * P - (P - h) * (P - h)), z = T.duo(host), A = carte(z[0], [-3.2, 3.2, -0.45, 3.45], 'Mis à plat, les deux sols se courbent chacun vers son ciel.', 330), B = carte(z[1], [-3.2, 3.2, -1.95, 1.95], 'Recollés, les deux sols tournent en rond et gardent la même distance.', 330), info = T.infos(host, 'À plat, les deux sols se sont écartés de <b>0,00</b>. Recollés, ils sont toujours à la même distance, et <b>chaque pomme a rejoint son sol</b>.'), ctl = T.commandes(host), lx = Math.sqrt(1 - a * a);
    T.sous(z[0], 'découpé et mis à plat'); T.sous(z[1], 'recollé');
    T.etq(A, 'Paris', -2.3, -0.22, null, C.encre); T.etq(A, 'antipodes', 2.3, -0.22, null, C.encre); T.etq(A, 'Terre', 0, 0.3, null, '#3F6B32'); T.etq(A, 'temps ↑', 0, 3.05, null, '#3F6B32'); T.etq(B, 'Terre', 0, 0, null, '#2F5524');
    function rond3(e, d, th) { var r = (P - d) * a, ps = th / a; return [e * (1 + d * lx) + 0.22 * r * Math.cos(ps), r * Math.sin(ps), Math.cos(ps) >= 0]; }
    function ligne(f, n, coul, ep, al) { var k, p = f(0), q; for (k = 1; k <= n; k++) { q = f(k / n); B.ctx.globalAlpha = p[2] && q[2] ? 1 : (al === undefined ? 0.3 : al); T.trait(B, p[0], p[1], q[0], q[1], coul, ep); p = q; } B.ctx.globalAlpha = 1; }
    function chute(s) { return [P - Math.hypot(P - h, s), Math.atan2(s, P - h)]; }
    /* une face entière (avant ou arrière) d'une bande, d'un seul tenant pour ne laisser aucun joint */
    function bande(p0, p1, avant, fond) { var pts = [], k; for (k = 0; k <= 30; k++) pts.push(p0(a * ((avant ? -0.5 : 0.5) * Math.PI + Math.PI * k / 30))); for (k = 30; k >= 0; k--) pts.push(p1(a * ((avant ? -0.5 : 0.5) * Math.PI + Math.PI * k / 30))); R.poly(B, pts, fond); }
    function bord(e, d) { return function (th) { return rond3(e, d, th); }; }
    function sol(e, m, n) { var xs = [], ys = [], k; for (k = 0; k <= n; k++) { var q = m * k / n; xs.push(e * (1 + P * (1 - Math.cos(q)))); ys.push(P * Math.sin(q)); } return [xs, ys]; }
    G.film(host, T.boutons(ctl), [A, B], function (t) {
      var u = Math.min(t, YM), th = chute(u)[1] * u / YM + (u / P) * (1 - u / YM), k, e0 = ech(A), g = A.ctx, s, H0 = B.py(1.66), H1 = B.py(-1.66);
      g.fillStyle = rampe(A, 0, 0, A.W, 0, ['#C6DEF2', '#EDF5FB', '#EDF5FB', '#C6DEF2']); g.fillRect(0, 0, A.W, A.H); s = [sol(-1, 1.02, 30), sol(1, 1.02, 30)]; var f = []; for (k = 0; k <= 30; k++) f.push([s[1][0][k], s[1][1][k]]); for (k = 30; k >= 0; k--) f.push([s[0][0][k], s[0][1][k]]); R.poly(A, f, rampe(A, A.px(-3), 0, A.px(3), 0, ['#8DBB78', '#D5E8CA', '#D5E8CA', '#8DBB78']));
      for (k = 1; k < 5; k++) T.trait(A, -3.2, k, 3.2, k, 'rgba(100,116,139,.13)', 1); g.fillStyle = 'rgba(255,255,255,.72)'; g.fillRect(0, A.py(0), A.W, A.H); T.trait(A, -3.2, 0, 3.2, 0, '#8C9DB2', 1.4);
      plein(B, ['#F3F8FC', '#E4EDF6']); var bleu = rampe(B, 0, H0, 0, H1, ['#E3F0FA', '#A9CBE6', '#6F9FC6']), bleuF = rampe(B, 0, H0, 0, H1, ['rgba(214,232,246,.72)', 'rgba(150,190,222,.62)', 'rgba(96,144,188,.72)']), vert = rampe(B, 0, H0, 0, H1, ['#CFE6C2', '#8FBC79']), vertF = rampe(B, 0, H0, 0, H1, ['rgba(203,228,190,.85)', 'rgba(148,193,126,.8)', 'rgba(94,143,74,.85)']);
      [-1, 1].forEach(function (e) { bande(bord(e, 0), bord(e, 2.08), false, bleu); }); bande(bord(-1, 0), bord(1, 0), false, vert);
      [-1, 1].forEach(function (e) { bande(bord(e, 0), bord(e, 2.08), true, bleuF); }); bande(bord(-1, 0), bord(1, 0), true, vertF);
      [-1, 1].forEach(function (e) {
        var c; for (k = 1; k <= 4; k++) (function (d) { ligne(function (w) { return rond3(e, d, a * (TAU * w - Math.PI)); }, 60, 'rgba(255,255,255,.85)', 1.1, 0.35); })(k * 0.52); for (k = 0; k < 12; k++) (function (ps) { ligne(function (w) { return rond3(e, 2.08 * w, a * ps); }, 8, 'rgba(255,255,255,.7)', 1, 0.3); })(TAU * k / 12);
        ligne(function (w) { return rond3(e, 0, a * (TAU * w - Math.PI)); }, 60, '#6E9F5C', 2, 0.35);
        c = sol(e, 1.02, 30); T.courbe(A, c[0], c[1], 'rgba(79,115,64,.4)', 2); T.trait(A, e * (1 + h), 0, e * (1 + h), YM, 'rgba(179,38,30,.35)', 1.6, [3, 4]); c = sol(e, th, 30); g.lineCap = 'round'; T.courbe(A, c[0], c[1], '#4F7340', 4.5 * e0); T.trait(A, e * (1 + h), 0, e * (1 + h), u, C.rouge, 3 * e0); g.lineCap = 'butt';
        if (Math.abs(c[0][30]) < 1.3) { var v = 0.45; T.fleche(A, c[0][30], c[1][30], c[0][30] + e * v, c[1][30], C.vert, 2.6, 8); } T.rond(A, c[0][30], c[1][30], 5.5 * e0, '#4F7340', '#fff'); pomme(A, e * (1 + h), u, 7.5 * e0);
        ligne(function (w) { return rond3(e, 0, th * w); }, 50, '#3E6130', 4.5 * e0, 0.4); ligne(function (w) { var q = chute(u * w); return rond3(e, q[0], q[1]); }, 50, C.rouge, 3 * e0, 0.45);
        c = rond3(e, 0, th); T.rond(B, c[0], c[1], 5.5 * e0, '#3E6130', '#fff'); c = chute(u); c = rond3(e, c[0], c[1]); pomme(B, c[0], c[1], 7 * e0);
      });
      info.innerHTML = 'À plat, les deux sols se sont écartés de ' + b(nf(2 * P * (1 - Math.cos(th)), 2)) + '. Recollés, ils sont toujours à la même distance' + (u >= YM ? ', et <b>chaque pomme a rejoint son sol</b>.' : '.');
    }, YM + 2, 0.8, YM);
  }

  /* ---------- les marées : ce que la chute libre n'efface pas ---------- */
  function Marees(host) {
    var a = 0.5, N = 28, R0 = 6.2, RF = 2.3, z = T.duo(host), A = carte(z[0], [-2.15, 2.15, -0.35, 7.75], 'Un anneau de billes tombe vers la Terre et s\'allonge.', 235), B = carte(z[1], [-1.55, 1.55, -2.1, 2.1], 'Le même anneau, vu de la cabine qui tombe avec lui.', 310), info = T.infos(host, 'Dans la cabine, les billes du haut et du bas s\'écartent, celles des côtés se rapprochent. Écart&nbsp;: <b>0,00</b> rayon terrestre.'), ctl = T.commandes(host), J, fin;
    T.sous(z[0], 'vu de loin'); T.sous(z[1], 'vu de la cabine'); B.wrap.classList.add('ge-nuit'); T.etq(B, 'vers la Terre ↓', 0, -1.87, null, CLAIR);
    function calcul() {
      J = []; var P = [[0, R0, 0, 0]], k, n = 0; for (k = 0; k < N; k++) P.push([a * Math.sin(TAU * k / N), R0 + a * Math.cos(TAU * k / N), 0, 0]);
      while (P[0][1] > RF && Math.min.apply(null, P.map(function (p) { return p[1]; })) > 1.12 && P[0][1] - Math.min.apply(null, P.map(function (p) { return p[1]; })) < a + 0.55 && n < 5000) { if (n % 20 === 0) J.push(P.map(function (p) { return [p[0], p[1]]; })); P.forEach(function (p) { var r = Math.hypot(p[0], p[1]), f = -1 / (r * r * r), h = 0.01; p[2] += h * f * p[0]; p[3] += h * f * p[1]; p[0] += h * p[2]; p[1] += h * p[3]; }); n++; } fin = J.length - 1;
    }
    function cadre(S, y, w, h, coque, r) { var g = S.ctx, k = ech(S), X = S.px(-w), Y = S.py(y + h), L = S.px(w) - X, V = S.py(y - h) - Y; if (coque) { boite(g, X - coque * k, Y - coque * k, L + 2 * coque * k, V + 2 * coque * k, (r + coque) * k); g.fillStyle = rampe(S, X, 0, X + L, 0, ['#C3CFDD', '#FFFFFF', '#E9EFF6', '#AAB9CB']); g.fill(); boite(g, X, Y, L, V, r * k); g.fillStyle = rampe(S, 0, Y, 0, Y + V, ['#F9FBFE', '#E4ECF5']); g.fill(); g.strokeStyle = '#8C9DB2'; g.lineWidth = 1.2; g.stroke(); } else { boite(g, X, Y, L, V, r * k); g.fillStyle = 'rgba(255,255,255,.14)'; g.fill(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 1.6; g.stroke(); } }
    function dessiner(t) {
      var i = Math.min(fin, Math.floor(t * 20)), P = J[i], c = P[0], k, ka = ech(A), kb = ech(B); nuit(A); nuit(B); terre(A, 0, 0, 1);
      T.trait(A, 0, 1.05, 0, c[1] - a - 0.62, 'rgba(220,231,245,.4)', 1.2, [3, 5]); cadre(A, c[1], a + 0.42, a + 0.62, 0, 8); cadre(B, 0, a + 0.42, a + 0.62, 7, 9);
      B.ctx.setLineDash([4, 4]); G.disque(B, 0, 0, a, null, '#9FB0C4', 1.4); B.ctx.setLineDash([]);
      for (k = 1; k <= N; k++) { bille(A, P[k][0], P[k][1], 3.6 * ka, '#FFC1DC', '#E0558F'); var x = P[k][0], y = P[k][1] - c[1], X = J[0][k][0], Y = J[0][k][1] - R0; if (k % 7 === 1 && Math.hypot(x - X, y - Y) > 0.05) T.fleche(B, X, Y, x, y, C.rose, 2, 6); } for (k = 1; k <= N; k++) bille(B, P[k][0], P[k][1] - c[1], 5 * kb, '#EE86B4', '#970E53'); bille(A, c[0], c[1], 3.6 * ka, '#D8ECFF', '#5AA2DC'); bille(B, 0, 0, 5.5 * kb, '#6DB4E8', '#0B4F7C');
      var e = P[1][1] - c[1] - a; info.innerHTML = 'Dans la cabine, les billes du haut et du bas s\'écartent, celles des côtés se rapprochent. Écart&nbsp;: ' + b(nf(e, 2)) + ' rayon terrestre.';
    }
    D.slider(ctl, 'taille de la cabine', 0.05, 0.8, 0.05, a, function (x) { return x < 0.11 ? 'petite' : nf(x, 2); }, function (x) { a = x; calcul(); F.maj(); }); calcul();
    var F = G.film(host, T.boutons(ctl), [A, B], dessiner, function () { return fin / 20 + 1.6; }, 1.1 * 3, 99);
  }
  T.poser({ 'ge-chute': Chute, 'ge-cabines': Cabines, 'ge-photon': Photon, 'ge-antipodes': Antipodes, 'ge-marees': Marees });
})();
