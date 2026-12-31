/* ER = EPR (physique/quantique/erepr). Nécessite outils.js.
   er-pont (coupes de Kruskal, exactes), er-penrose, er-page, er-decoud */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, Q = window.Qu;
  if (!Q) return;
  var C = T.C, nf = D.nf, b = Q.b, LUM = '#E0A21B';

  /* ---------- le goulot se referme devant le photon ----------
     Unités 2GM/c² = 1. Sur la coupe T = cste des coordonnées de Kruskal, (r-1)e^r = X²-T², et la métrique est
     ds² = (4/r)e^{-r} dX² + r² dφ² : on la plonge en intégrant dz² = ds² - dr². */
  function rayon(q) { var r = q > 0 ? 1 + Math.log(1 + q) * 0.6 : Math.max(0.02, 1 - Math.sqrt(Math.min(1, -q)) * 0.98), k; for (k = 0; k < 30; k++) { var e = Math.exp(r), d = ((r - 1) * e - q) / (r * e); r = Math.max(0.004, r - d); if (Math.abs(d) < 1e-7) break; } return r; }
  function Pont(host) {
    var c0 = 0.55, t = 0, fin = 0.985, S = T.cadre(host, 0.56, [-3.5, 3.5, -1.96, 1.96], 'Le pont d\'Einstein et Rosen vu comme une surface : deux évasements reliés par un goulot qui se resserre pendant qu\'un photon tente de le traverser.', 620);
    var info = T.infos(host, 'Le photon a passé le goulot, mais la sortie s\'éloigne plus vite que lui.<br>Rayon du goulot : <b>0,00</b> fois celui de l\'horizon.'), ctl = T.commandes(host);
    T.etq(S, 'côté Alice', -1.15, 1.72, null, C.rose); T.etq(S, 'côté Bob', 1.15, 1.72, null, C.bleu);
    function dessiner() {
      T.effacer(S); var g = S.ctx, N = 240, XM = 3.4, dX = XM / N, P = [[0, rayon(-t * t)]], z = 0, i, r0 = P[0][1], xp = t - c0, k;
      for (i = 1; i <= N; i++) { var X = i * dX, r = rayon(X * X - t * t), m = X - dX / 2, rm = rayon(m * m - t * t), dr = 2 * m / (rm * Math.exp(rm)); z += Math.sqrt(Math.max(0, 4 / rm * Math.exp(-rm) - dr * dr)) * dX; P.push([z, r]); }
      function lire(X) { var a = Math.min(N - 1e-6, Math.abs(X) / dX), j = Math.floor(a), f = a - j, z = P[j][0] + (P[j + 1][0] - P[j][0]) * f, r = P[j][1] + (P[j + 1][1] - P[j][1]) * f; return [X < 0 ? -z : z, r]; }
      var e = 0.8, haut = [], bas = []; for (i = N; i >= 0; i--) { haut.push([-P[i][0], P[i][1] * e]); } for (i = 1; i <= N; i++) haut.push([P[i][0], P[i][1] * e]); bas = haut.map(function (p) { return [p[0], -p[1]]; }).reverse();
      var gr = g.createLinearGradient(S.px(-3), 0, S.px(3), 0); gr.addColorStop(0, '#F3D9E5'); gr.addColorStop(0.5, '#E9E4EF'); gr.addColorStop(1, '#D5E4EF'); Q.poly(S, haut.concat(bas), gr);
      [[-1, '#F3D9E5'], [1, '#D5E4EF']].forEach(function (o) { var p = P[N]; g.beginPath(); g.ellipse(S.px(o[0] * p[0]), S.py(0), Math.abs(S.px(p[1] * e * 0.26) - S.px(0)), Math.abs(S.py(p[1] * e) - S.py(0)), 0, 0, D.TAU); g.fillStyle = o[1]; g.fill(); g.strokeStyle = 'rgba(71,85,105,.45)'; g.lineWidth = 1.2; g.stroke(); });
      function anneau(X, coul, ep, tir) { var p = lire(X), rx = p[1] * e * 0.26, Rx = Math.abs(S.px(rx) - S.px(0)), Ry = Math.abs(S.py(p[1] * e) - S.py(0)); g.strokeStyle = coul; g.lineWidth = ep; g.setLineDash(tir || []); g.beginPath(); g.ellipse(S.px(p[0]), S.py(0), Rx, Ry, 0, 0, D.TAU); g.stroke(); g.setLineDash([]); }
      for (k = 0.35; k < XM; k += 0.35) { anneau(k, 'rgba(71,85,105,.28)', 1); anneau(-k, 'rgba(71,85,105,.28)', 1); }
      if (t > 0.02) { anneau(t, C.bleu, 2, [5, 4]); anneau(-t, C.rose, 2, [5, 4]); } anneau(0, C.encre, 2);
      g.strokeStyle = '#64748B'; g.lineWidth = 1.6; [1, -1].forEach(function (s) { g.beginPath(); haut.forEach(function (p, j) { var x = S.px(p[0]), y = S.py(s * p[1]); if (j) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke(); });
      var p = lire(xp); for (k = 5; k > 0; k--) { var q = lire(Math.max(xp - 0.05 * k, -c0)); g.globalAlpha = 0.5 - 0.08 * k; T.rond(S, q[0], -q[1] * e * 0.55, 5, LUM); } g.globalAlpha = 1; T.rond(S, p[0], -p[1] * e * 0.55, 6.5, LUM, '#fff');
      info.innerHTML = (t >= fin - 1e-6 ? 'Le goulot s\'est pincé. ' + (xp > 0 ? 'Le photon l\'avait passé, mais n\'est jamais ressorti.' : 'Le photon est arrivé trop tard.') : xp < -t ? 'Le photon approche de l\'horizon d\'Alice.' : xp < 0 ? 'Il est entré : le voilà dans le pont.' : 'Il a passé le goulot, mais la sortie s\'éloigne plus vite que lui.') + '<br>Rayon du goulot : ' + b(nf(r0, 2)) + ' fois celui de l\'horizon.';
    }
    var bs = T.boutons(ctl), pause = 0, an;
    D.bouton(bs, '↺ Relancer le photon', function () { t = 0; pause = 0; an.marche(true); });
    D.slider(ctl, 'avance du photon', 0.05, 0.95, 0.05, 1 - c0, function (x) { return nf(x, 2); }, function (x) { c0 = 1 - x; t = 0; pause = 0; dessiner(); });
    an = T.animer(host, function (dt) { if (t < fin) t = Math.min(fin, t + 0.17 * dt); else { pause += dt; if (pause > 3) { t = 0; pause = 0; } } dessiner(); }, bs); if (!an.anime) t = 0.8; dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- diagramme de Penrose : deux plongeurs ---------- */
  function Penrose(host) {
    var tA = -1.5, tB = -1.1, R = 1.6, v = 0.86, h = 9, S = T.cadre(host, 0.6, [-2.15, 2.15, -1.2, 1.38], 'Diagramme de Penrose de deux trous noirs reliés. Alice plonge à gauche, Bob à droite. Ils peuvent se croiser à l\'intérieur avant la singularité.', 620);
    var info = T.infos(host, 'Ils se croisent <b>à l\'intérieur</b>, avant de finir tous les deux sur la singularité. Aucun des deux ne peut le raconter dehors.'), ctl = T.commandes(host), mode = 0;
    T.etq(S, 'singularité', 0, 1.2, null, C.rouge); T.etq(S, 'dehors,<br>côté Alice', -1.72, 0, null, C.rose); T.etq(S, 'dehors,<br>côté Bob', 1.72, 0, null, C.bleu); T.etq(S, 'intérieur<br>commun', 0, 0.42, null, C.doux); T.etq(S, 'passé', 0, -0.55, null, C.gris);
    function lieu(t) { var a = Math.atan(R * Math.exp(t)) * 2 / Math.PI, c = Math.atan(R * Math.exp(-t)) * 2 / Math.PI; return [a + c, a - c]; }
    function dessiner() {
      T.effacer(S); var i, z = []; Q.poly(S, [[0, 0], [1, 1], [2, 0], [1, -1]], '#EAF2F8'); Q.poly(S, [[0, 0], [-1, 1], [-2, 0], [-1, -1]], '#F9EDF3'); Q.poly(S, [[0, 0], [1, 1], [-1, 1]], '#ECEEF1'); Q.poly(S, [[0, 0], [1, -1], [-1, -1]], '#F7F8FA');
      T.trait(S, -1, -1, 1, 1, '#64748B', 1.6); T.trait(S, 1, -1, -1, 1, '#64748B', 1.6); T.trait(S, 1, 1, 2, 0, '#B6C4D4', 1.2); T.trait(S, 2, 0, 1, -1, '#B6C4D4', 1.2); T.trait(S, -1, 1, -2, 0, '#B6C4D4', 1.2); T.trait(S, -2, 0, -1, -1, '#B6C4D4', 1.2);
      for (i = 0; i <= 60; i++) z.push(-1 + i / 30); T.courbe(S, z, z.map(function (x, k) { return 1 + (k % 2 ? 0.025 : -0.025); }), C.rouge, 2.2); T.courbe(S, z, z.map(function (x, k) { return -1 + (k % 2 ? 0.025 : -0.025); }), '#D9B5B2', 1.4);
      function reste(sg, t0, coul) { var x = [], y = [], k, p; for (k = 0; k <= 60; k++) { p = lieu(-6 + (t0 + 6) * k / 60); x.push(sg * p[0]); y.push(p[1]); } T.courbe(S, x, y, coul, 2.4); x = []; y = []; for (k = 0; k <= 40; k++) { p = lieu(t0 + (6 - t0) * k / 40); x.push(sg * p[0]); y.push(p[1]); } T.courbe(S, x, y, coul, 1, [3, 4]); }
      reste(-1, tA, C.rose); reste(1, tB, C.bleu); var pA = lieu(tA), pB = lieu(tB); pA[0] = -pA[0];
      /* droites x = xA + v(T - TA) et x = xB - v(T - TB) */
      var Tm = (pB[0] - pA[0] + v * (pA[1] + pB[1])) / (2 * v), ok = Tm < 1 && Tm > Math.max(pA[1], pB[1]), haut = Math.min(h, 1);
      function vit(p, sg) { var t1 = Math.min(haut, 1); return t1 > p[1] ? [p[0] + sg * v * (t1 - p[1]), t1] : p; }
      var eA = vit(pA, 1), eB = vit(pB, -1); T.trait(S, pA[0], pA[1], eA[0], eA[1], C.rose, 3); T.trait(S, pB[0], pB[1], eB[0], eB[1], C.bleu, 3);
      if (mode) { [0.12, 0.3, 0.5, 0.7].forEach(function (f) { var y = pA[1] + f * (1 - pA[1]), x = pA[0] + v * (y - pA[1]), d; if (x < -y) { return; } d = 1 - y; T.trait(S, x, y, x + d, 1, LUM, 1.8); T.trait(S, x, y, x - d, 1, LUM, 1.8); T.rond(S, x, y, 3.6, LUM, '#fff'); }); }
      T.rond(S, eA[0], eA[1], 6, C.rose, '#fff'); T.rond(S, eB[0], eB[1], 6, C.bleu, '#fff'); if (ok && haut >= Tm) { T.rond(S, pA[0] + v * (Tm - pA[1]), Tm, 9, 'rgba(224,161,27,.35)', LUM); }
      info.innerHTML = mode ? 'Les éclairs d\'Alice, à 45°, finissent tous sur la singularité. ' + b('Aucun ne ressort côté Bob.') : ok ? 'Ils se croisent ' + b('à l\'intérieur') + ', avant de finir tous les deux sur la singularité. Aucun des deux ne peut le raconter dehors.' : 'Trop tard : la singularité arrive avant qu\'ils se croisent. ' + b('Il fallait plonger plus tôt.');
    }
    var g = T.grille(ctl), f = function (x) { return (x < -0.04 ? '−' : x > 0.04 ? '+' : '') + nf(Math.abs(x), 1); };
    D.slider(g, 'Alice plonge à', -2, 2, 0.1, tA, f, function (x) { tA = x; dessiner(); }); D.slider(g, 'Bob plonge à', -2, 2, 0.1, tB, f, function (x) { tB = x; dessiner(); });
    T.choix(T.boutons(ctl), [[0, 'Se rencontrer'], [1, 'Faire signe à Bob, resté dehors']], 0, function (x) { mode = x; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- courbe de Page ---------- */
  function Page(host) {
    var t = 0.25, S = T.cadre(host, 0.42, [-0.16, 2.12, -0.12, 0.84], 'À gauche, un trou noir qui s\'évapore. À droite, l\'entropie du rayonnement : la courbe de Hawking monte toujours, celle de Page redescend.', 660), info = T.infos(host, 'Après le <b>temps de Page</b>, chaque nouveau photon doit être intriqué avec l\'<b>ancien rayonnement</b> pour que l\'entropie redescende.'), ctl = T.commandes(host), P = [], k;
    for (k = 0; k < 90; k++) { var u = (k + 0.5) / 90; P.push([1 - Math.pow(1 - u, 1.5), k * 2.39996, 0.5 + 0.5 * ((k * 0.618) % 1)]); }
    var X0 = 1.02, L = 1.02; function hk(t) { return 1.5 * (1 - Math.pow(1 - t, 2 / 3)); } function sb(t) { return Math.pow(1 - t, 2 / 3); } var tp = 1 - Math.pow(0.6, 1.5), K = 0.48;
    T.etq(S, 'entropie', X0 + 0.02, 0.8, 's', C.doux); T.etq(S, 'Hawking', X0 + 0.8 * L, K * hk(0.8) + 0.07, 'e', C.rouge); T.etq(S, 'Page', X0 + 0.83 * L, 0.13, 'e', C.vert); T.etq(S, 'temps de Page', X0 + tp * L, -0.06, null, C.doux);
    function dessiner() {
      T.effacer(S); var r = 0.2 * Math.pow(1 - t, 1 / 3); P.forEach(function (p) { if (p[0] > t) return; var d = Math.min(1, (t - p[0]) * 6), R = 0.2 + d * 0.22 * p[2]; T.rond(S, 0.4 + R * Math.cos(p[1]), 0.38 + R * Math.sin(p[1]), 2.6, p[0] < tp ? LUM : C.vert); }); Q.cercle(S, 0.4, 0.38, r, '#1E293B');
      T.fleche(S, X0, 0, X0 + L + 0.04, 0, '#94A3B8', 1.4); T.fleche(S, X0, 0, X0, 0.75, '#94A3B8', 1.4); T.trait(S, X0 + tp * L, 0, X0 + tp * L, K * 0.6, '#CBD5E1', 1.2, [4, 4]);
      T.trace(S, function (x) { return K * hk((x - X0) / L); }, X0, X0 + L * 0.9999, 90, '#E8B9B5', 1.6); T.trace(S, function (x) { var u = (x - X0) / L; return K * Math.min(hk(u), sb(u)); }, X0, X0 + L * 0.9999, 120, '#A9CFC9', 1.6);
      T.trace(S, function (x) { return K * hk((x - X0) / L); }, X0, X0 + L * t, 60, C.rouge, 3); T.trace(S, function (x) { var u = (x - X0) / L; return K * Math.min(hk(u), sb(u)); }, X0, X0 + L * t, 90, C.vert, 3);
      T.rond(S, X0 + L * t, K * hk(t), 5, C.rouge, '#fff'); T.rond(S, X0 + L * t, K * Math.min(hk(t), sb(t)), 5, C.vert, '#fff');
      info.innerHTML = t < tp ? 'Avant le ' + b('temps de Page') + ', chaque photon émis est intriqué avec l\'' + b('intérieur') + ' du trou. Les deux courbes sont d\'accord.' : 'Après le ' + b('temps de Page') + ', chaque nouveau photon doit être intriqué avec l\'' + b('ancien rayonnement') + ' pour que l\'entropie redescende.';
    }
    D.slider(ctl, 'évaporation', 0, 0.99, 0.01, t, function (x) { return Q.pct(x); }, function (x) { t = x; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- découdre l'espace ---------- */
  function Decoud(host) {
    var a = 1, S = T.cadre(host, 0.42, [-3.1, 3.1, -1.3, 1.3], 'Un espace d\'un seul tenant, cousu par des fils d\'intrication. Quand on retire les fils, le goulot s\'amincit, s\'allonge et finit par rompre.', 620), info = T.infos(host, 'Fils d\'intrication entre les deux moitiés : <b>24</b>. Aire du col : <b>100 %</b>. Distance entre les deux moitiés : <b>0,00</b>, et elle s\'allonge.'), ctl = T.commandes(host), N = 24;
    var eg = T.etq(S, 'moitié gauche', -1.6, 0, null, C.rose), ed = T.etq(S, 'moitié droite', 1.6, 0, null, C.bleu);
    function dessiner() {
      T.effacer(S); var g = S.ctx, n = Math.round(N * a), f = n / N, dl = f > 0 ? Math.min(0.9, 0.24 * -Math.log(f)) : 1.05, w = f * 0.92, cx = 1.05 + dl, R = 1.05, k, x, h = [], M = 120, demi = cx + R; eg.pose(-cx, 0); ed.pose(cx, 0);
      function prof(x) { var u = Math.abs(x), d = Math.abs(u - cx), disque = d < R ? Math.sqrt(R * R - d * d) : 0; if (f === 0) return disque; return u < cx ? Math.max(disque, w + (R - w) * Math.pow(u / cx, 2 + 2.2 * (1 - f))) : disque; }
      function forme(x0, x1, coul) { h = []; for (k = 0; k <= M; k++) { x = x0 + (x1 - x0) * k / M; h.push([x, prof(x)]); } Q.poly(S, h.concat(h.slice().reverse().map(function (p) { return [p[0], -p[1]]; })), coul, '#64748B', 1.6); }
      var gr = g.createLinearGradient(S.px(-demi), 0, S.px(demi), 0); gr.addColorStop(0, '#F3D9E5'); gr.addColorStop(0.5, '#ECEAF1'); gr.addColorStop(1, '#D5E4EF');
      if (f > 0) forme(-demi, demi, gr); else { forme(-demi, -cx + R, '#F3D9E5'); forme(cx - R, demi, '#D5E4EF'); }
      for (k = 0; k < n; k++) { var y = n > 1 ? -1 + 2 * k / (n - 1) : 0, X = cx - 0.1 - 0.35 * Math.abs(y), xs = [], ys = [], j; for (j = 0; j <= 30; j++) { x = -X + 2 * X * j / 30; xs.push(x); ys.push(y * 0.86 * Math.min(prof(x), 0.92)); } T.courbe(S, xs, ys, 'rgba(107,79,160,.55)', 1.2); T.rond(S, -X, ys[0], 2.6, C.rose); T.rond(S, X, ys[30], 2.6, C.bleu); }
      eg.pose(-cx - 0.42, f > 0.05 ? 1.2 : 0); ed.pose(cx + 0.42, f > 0.05 ? 1.2 : 0);
      info.innerHTML = 'Fils d\'intrication entre les deux moitiés : ' + b(n) + '. ' + (n ? 'Aire du col : ' + b(Q.pct(f)) + '. ' + (f < 0.999 ? 'Les deux moitiés s\'éloignent.' : 'L\'espace est d\'un seul tenant.') : b('Deux espaces séparés') + ' : aucun chemin ne va plus de l\'un à l\'autre.');
    }
    D.slider(ctl, 'intrication entre les deux moitiés', 0, 1, 1 / N, a, function (x) { return Q.pct(x); }, function (x) { a = x; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }
  T.poser({ 'er-pont': Pont, 'er-penrose': Penrose, 'er-page': Page, 'er-decoud': Decoud });
})();
