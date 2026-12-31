/* Relativité générale, page 3 : la courbure.
   ge-triangle, ge-gyro, ge-chapeau, ge-voisines */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, R = window.Rel, G = window.RG;
  if (!G) return;
  var C = T.C, TAU = D.TAU, nf = D.nf, b = G.b, RAD = Math.PI / 180, PI = Math.PI, PAP = ['#FFFAEC', '#F1DFAE'];      // papier crème

  /* ---------- le triangle à trois angles droits ---------- */
  function Triangle(host) {
    var be = 90, S = G.cad(host, [-1.5, 1.5, -1.1, 1.28], 'Un triangle tracé sur un globe, et une flèche que l\'on promène sur ses côtés.', 420), info = T.infos(host, 'Somme des angles : 90° + 90° + 000° = <b>000°</b>. Au retour, la flèche a tourné de <b>000°</b>.'), ctl = T.commandes(host), az = 0.75, V = G.vue(az, 0.42);
    function dessiner(t) {
      var B = be * RAD, l0 = az - B / 2, u = Math.min(t, 3), k, P = [], p, d; G.papier(S); var der = G.globe(S, V);
      for (k = 0; k <= 20; k++) P.push(G.sph(PI / 2 * k / 20, l0)); for (k = 0; k <= 20; k++) P.push(G.sph(PI / 2, l0 + B * k / 20)); for (k = 20; k >= 0; k--) P.push(G.sph(PI / 2 * k / 20, l0 + B)); R.poly(S, P.map(V), 'rgba(224,162,27,.34)');
      G.ligne3(S, V, function (w) { return G.sph(PI / 2 * w, l0); }, 30, C.ocre, 3, der); G.ligne3(S, V, function (w) { return G.sph(PI / 2, l0 + B * w); }, 40, C.ocre, 3, der); G.ligne3(S, V, function (w) { return G.sph(PI / 2 * w, l0 + B); }, 30, C.ocre, 3, der);
      function etat(s) { var c, l; if (s <= 1) { c = PI / 2 * s; l = l0; } else if (s <= 2) { c = PI / 2; l = l0 + B * (s - 1); } else { c = PI / 2 * (3 - s); l = l0 + B; } return [G.sph(c, l), [Math.cos(c) * Math.cos(l), Math.cos(c) * Math.sin(l), -Math.sin(c)]]; }
      for (k = 0; k <= u * 4 + 0.001; k++) { p = etat(k / 4); G.fleche3(S, V, p[0], p[1], 0.24, '#A993D6', 2, der); }
      p = etat(0); G.fleche3(S, V, p[0], p[1], 0.36, C.violet, 3.4, der); p = etat(u); G.fleche3(S, V, p[0], p[1], 0.36, C.rose, 4, der); d = V(p[0]); T.rond(S, d[0], d[1], 5.5, C.encre, '#fff');
      info.innerHTML = 'Somme des angles : 90° + 90° + ' + be + '° = ' + b((180 + be) + '°') + '. ' + (u >= 3 ? 'Au retour, la flèche a tourné de ' + b(be + '°') + '.' : 'La flèche avance, sans jamais pivoter.');
    }
    D.slider(ctl, 'angle au sommet', 15, 150, 5, be, function (x) { return x + '°'; }, function (x) { be = x; F.maj(); });
    var F = G.film(host, T.boutons(ctl), S, dessiner, 4.8, 0.75, 3);
  }

  /* ---------- le gyroscope autour du cône ----------
     Sur le papier, l'angle total est m = 2π − δ. La couture est en bas. */
  function Gyro(host) {
    var de = 60, tour = true, z = T.duo(host), A = G.cad(z[0], [-2, 2, -2, 2], 'Le papier à plat, avec la part enlevée ou ajoutée.', 300), B = G.cad(z[1], [-2, 2, -2, 2], 'Le même papier, recollé.', 300), info = T.infos(host, 'La boucle entoure la pointe. En franchissant la couture, la flèche garde le même angle <b>avec le bord</b>. Au retour, elle a tourné de <b>−00°</b>.'), ctl = T.commandes(host), V = G.vue(-PI / 2, 0.6);
    T.sous(z[0], 'à plat'); T.sous(z[1], 'recollé');
    function pt3(r, al, m, b0) {      // al : angle sur le papier
      var f = TAU * (al - b0) / m, q = m / TAU; if (q <= 1) return [r * q * Math.cos(f), r * q * Math.sin(f), 0.75 - r * Math.sqrt(1 - q * q)];
      var k = Math.sqrt((q - 1) / 0.75) * Math.cos(2 * f), h = r * Math.sqrt(1 - k * k); return [h * Math.cos(f), h * Math.sin(f), 0.2 + r * k];
    }
    function dessiner(t) {
      var d = de * RAD, m = TAU - d, b0 = -PI / 2 + d / 2, u = Math.min(t, 1), k, P = [[0, 0]], M = 1.75, ex = de < 0; G.papier(A); G.papier(B);
      for (k = 0; k <= 60; k++) P.push([M * Math.cos(b0 + m * k / 60), M * Math.sin(b0 + m * k / 60)]); if (ex) G.disque(A, 0, 0, M, G.rampe(A, 0, 0, 0, A.H, PAP), '#C2AE78', 1.4); else R.poly(A, P, G.rampe(A, 0, 0, 0, A.H, PAP), '#C2AE78', 1.4);
      if (ex) { P = [[0, 0]]; for (k = 0; k <= 20; k++) P.push([M * Math.cos(b0 - d * k / 20), M * Math.sin(b0 - d * k / 20)]); R.poly(A, P, 'rgba(0,108,101,.18)'); }
      [b0, b0 + m].forEach(function (a) { T.trait(A, 0, 0, M * Math.cos(a), M * Math.sin(a), C.vert, 3); });
      G.maille(B, V, function (p, q) { return pt3(M * p, b0 + m * q, m, b0); }, 5, 48, [255, 249, 230], [196, 164, 98]);
      for (k = 1; k <= 4; k++) (function (r) { G.ligne3(B, V, function (w) { return pt3(r, b0 + m * w, m, b0); }, 72, k === 4 ? '#A98F52' : 'rgba(150,120,60,.45)', k === 4 ? 1.8 : 1.1); })(M * k / 4);
      for (k = 0; k < 24; k++) (function (a) { G.ligne3(B, V, function (w) { return pt3(M * w, a, m, b0); }, 2, 'rgba(150,120,60,.3)', 1); })(b0 + m * k / 24); G.ligne3(B, V, function (w) { return pt3(M * w, b0, m, b0); }, 2, C.vert, 3);
      /* le chemin : rend [r, angle sur le papier, direction de la flèche sur le papier] */
      function chemin(w) {
        if (!tour) { var x = 0.15 + 0.5 * Math.cos(TAU * w + 1), y = 1.0 + 0.42 * Math.sin(TAU * w + 1); return [Math.hypot(x, y), Math.atan2(y, x), 0]; }
        var s = b0 + m / 2 + m * w, dir = 0; if (s > b0 + m) { s -= m; dir = -m; } return [1.05 + 0.13 * Math.cos(3 * TAU * w), s, dir];
      }
      function trace(S, w0, w1, coul, ep) { var j, p, q, c = null; for (j = 0; j <= 90; j++) { p = chemin(w0 + (w1 - w0) * j / 90); q = S === A ? [p[0] * Math.cos(p[1]), p[0] * Math.sin(p[1])] : V(pt3(p[0], p[1], m, b0)); if (c && !(S === A && Math.hypot(q[0] - c[0], q[1] - c[1]) > 0.5 && tour && Math.abs(w0 + (w1 - w0) * (j - 0.5) / 90 - 0.5) < 0.03)) T.trait(S, c[0], c[1], q[0], q[1], coul, ep); c = q; } }
      function fl(w, coul, ep) { var p = chemin(w), x = p[0] * Math.cos(p[1]), y = p[0] * Math.sin(p[1]), L = 0.55; T.fleche(A, x, y, x + L * Math.cos(p[2]), y + L * Math.sin(p[2]), coul, ep, 10); var e = 0.03, a2 = p[1] + e * Math.sin(p[2] - p[1]) / p[0], r2 = p[0] + e * Math.cos(p[2] - p[1]), P0 = pt3(p[0], p[1], m, b0), P1 = pt3(r2, a2, m, b0); G.fleche3(B, V, P0, [(P1[0] - P0[0]) / e, (P1[1] - P0[1]) / e, (P1[2] - P0[2]) / e], L, coul, ep); return [x, y, V(P0)]; }
      trace(A, 0, 1, 'rgba(151,14,83,.25)', 2); trace(B, 0, 1, 'rgba(151,14,83,.25)', 2); trace(A, 0, u, C.rose, 3); trace(B, 0, u, C.rose, 3); for (k = 1; k < 8; k++) if (k / 8 <= u) fl(k / 8, '#7FA7C4', 2); fl(0, C.violet, 3.4); var q = fl(u, C.bleu, 4); T.rond(A, q[0], q[1], 5, C.encre, '#fff'); T.rond(B, q[2][0], q[2][1], 5, C.encre, '#fff'); T.rond(A, 0, 0, 4.5, C.vert); 
      info.innerHTML = !tour ? 'La boucle n\'entoure pas la pointe. La flèche revient <b>comme elle était partie</b> : ici, le papier est plat.' : Math.abs(de) < 1 ? 'Pas de part enlevée&nbsp;: le papier est plat et la flèche revient <b>comme elle était partie</b>.' : 'La boucle entoure la pointe. En franchissant la couture, la flèche garde le même angle <b>avec le bord</b>. Au retour, elle a tourné de ' + b(G.signe(de, 0) + '°') + '.';
    }
    T.choix(T.boutons(ctl), [[true, 'Autour de la pointe'], [false, 'À côté de la pointe']], true, function (x) { tour = x; F.maj(); });
    D.slider(ctl, 'part enlevée (ou ajoutée, si négative)', -60, 90, 5, de, function (x) { return G.signe(x, 0) + '°'; }, function (x) { de = x; F.maj(); });
    var F = G.film(host, T.boutons(ctl), [A, B], dessiner, 1.35, 0.17, 1);
  }

  /* ---------- le chapeau posé sur la boule ---------- */
  function Chapeau(host) {
    var al = 45, z = T.duo(host), A = G.cad(z[0], [-1.6, 1.6, -1.13, 2.12], 'Un chapeau pointu posé sur une boule, qui la touche le long d\'un cercle.', 310), B = G.cad(z[1], [-1.6, 1.6, -1.6, 1.65], 'Le chapeau mis à plat : il manque une part.', 310), info = T.infos(host, 'Il manque <b>000°</b> au chapeau. La calotte a une aire de <b>0,00</b>. Le rapport des deux vaut toujours <b>1</b> (en radians, pour une boule de rayon 1).'), ctl = T.commandes(host), V = G.vue(0, 0.35);
    T.sous(z[0], 'le chapeau touche la boule'); T.sous(z[1], 'le chapeau à plat');
    function dessiner() {
      var a = al * RAD, k, der, m = TAU * Math.cos(a), P, L = Math.min(1.5, 0.35 + Math.tan(a)), h = 1 / Math.cos(a), vis = h < 2.05; G.papier(A); G.papier(B); der = G.globe(A, V);
      P = []; for (k = 0; k <= 60; k++) P.push(V(G.sph(a, TAU * k / 60))); R.poly(A, P, 'rgba(224,162,27,.25)'); G.ligne3(A, V, function (w) { return G.sph(a, TAU * w); }, 72, C.rose, 3.4, der);
      var top = vis ? h : 2.05; G.maille(A, V, function (p, q) { var f = TAU * q, g = G.sph(a, f), e = g[2] + (top - g[2]) * p, t = (h - e) / (h - g[2]); return [g[0] * t, g[1] * t, e]; }, 1, 48, [255, 244, 214], [214, 164, 70], 0.62); for (k = 0; k < 28; k++) { var f = TAU * k / 28, p = G.sph(a, f), t = (h - top) / (h - p[2]), q = [p[0] * t, p[1] * t, top], c = V(p), d = V(q); A.ctx.globalAlpha = Math.cos(f) > -0.1 ? 0.9 : 0.25; T.trait(A, c[0], c[1], d[0], d[1], 'rgba(176,122,32,.6)', 1); A.ctx.globalAlpha = 1; }
      var b0 = -PI / 2 + (TAU - m) / 2; P = [[0, 0]]; for (k = 0; k <= 60; k++) P.push([1.45 * Math.cos(b0 + m * k / 60), 1.45 * Math.sin(b0 + m * k / 60)]); R.poly(B, P, G.rampe(B, 0, 0, 0, B.H, PAP), '#C2963A', 1.8);
      P = [[0, 0]]; for (k = 0; k <= 30; k++) P.push([1.45 * Math.cos(b0 - (TAU - m) * k / 30), 1.45 * Math.sin(b0 - (TAU - m) * k / 30)]); R.poly(B, P, 'rgba(151,14,83,.16)'); 
      var xs = [], ys = []; for (k = 0; k <= 60; k++) { xs.push(1.2 * Math.cos(b0 + m * k / 60)); ys.push(1.2 * Math.sin(b0 + m * k / 60)); } T.courbe(B, xs, ys, C.rose, 3.4);
      var ma = 1 - Math.cos(a); info.innerHTML = 'Il manque ' + b(nf(360 * ma, 0) + '°') + ' au chapeau. La calotte a une aire de ' + b(nf(TAU * ma, 2)) + '. Le rapport des deux vaut toujours ' + b('1') + ' (en radians, pour une boule de rayon 1).';
    }
    D.slider(ctl, 'taille de la boucle', 5, 80, 1, al, function (x) { return x + '°'; }, function (x) { al = x; dessiner(); }); dessiner(); T.suivre([A, B], dessiner);
  }

  /* ---------- deux fourmis parties côte à côte ----------
     Surfaces z = f(x, y) ; géodésiques intégrées pas à pas. */
  function Voisines(host) {
    var cas = 'boule', z = T.duo(host), A = G.cad(z[0], [-2.5, 2.5, -1.9, 1.9], 'Deux fourmis parties parallèlement sur une surface.', 350), B = G.cadre(z[1], 0.8, [-0.28, 4.6, -0.3, 2.55], 'La distance entre les deux fourmis.', 320), info = T.infos(host, 'Elles s\'écartent <b>de plus en plus vite</b>, sans que personne ne les pousse. Courbure négative.'), ctl = T.commandes(host), V = G.vue(-1.05, 0.62), J;
    T.sous(z[0], 'la surface'); T.sous(z[1], 'leur distance'); T.etq(B, 'chemin parcouru', 4.35, -0.15, 'e', C.doux); T.etq(B, 'distance', 0.06, 2.35, 's', C.doux);
    var Y0 = -1.7;            // les fourmis partent de la ligne y = Y0, axe de symétrie de la surface : leurs départs sont bien parallèles
    function f(x, y) { y -= Y0; return cas === 'boule' ? Math.sqrt(Math.max(0.01, 18 - x * x - y * y)) - 3.6 : cas === 'selle' ? 0.17 * (y * y - x * x) - 0.9 : 0; }
    function calcul() {
      J = [-1, 1].map(function (e) {
        var x = 0.55 * e, y = Y0, L = [], n, h = 0.01, vx = 0, vy, d = 1e-3; function fx(a, c) { return (f(a + d, c) - f(a - d, c)) / (2 * d); } function fy(a, c) { return (f(a, c + d) - f(a, c - d)) / (2 * d); } vy = 1 / Math.sqrt(1 + fy(x, y) * fy(x, y));
        for (n = 0; n <= 400; n++) { L.push([x, y]); var p = fx(x, y), q = fy(x, y), s = ((f(x + d * vx * 9, y + d * vy * 9) - 2 * f(x, y) + f(x - d * vx * 9, y - d * vy * 9)) / (81 * d * d)) / (1 + p * p + q * q); vx -= h * p * s; vy -= h * q * s; x += h * vx; y += h * vy; if (y > 1.7) break; } return L;
      });
    }
    function P(x, y) { return [x, y, f(x, y)]; }
    function dist(i) { var a = J[0][i], c = J[1][i], k, s = 0, p = P(a[0], a[1]), q; for (k = 1; k <= 20; k++) { q = P(a[0] + (c[0] - a[0]) * k / 20, a[1] + (c[1] - a[1]) * k / 20); s += Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]); p = q; } return s; }
    function dessiner(t) {
      var n = Math.min(J[0].length, J[1].length) - 1, i = Math.min(n, Math.round(100 * t)), k, d0 = dist(0), xs = [], ys = []; G.papier(A); G.papier(B); var E = 1.7; G.maille(A, V, function (p, q) { return P(-E + 2 * E * p, -E + 2 * E * q); }, 18, 18, [240, 248, 254], [84, 134, 176]);
      for (k = -6; k <= 6; k++) (function (q) { G.ligne3(A, V, function (w) { return P(q, -1.7 + 3.4 * w); }, 24, 'rgba(255,255,255,.7)', 1); G.ligne3(A, V, function (w) { return P(-E + 2 * E * w, q); }, 24, 'rgba(255,255,255,.7)', 1); })(E * k / 6);
      J.forEach(function (L, e) { var c = e ? C.rose : C.bleu, m = Math.max(1, i); G.ligne3(A, V, function (w) { var q = L[Math.round(m * w)]; return P(q[0], q[1]); }, Math.min(m, 60), c, 3.4); var q = V(P(L[i][0], L[i][1])); G.perle(A, q[0], q[1], 7, e ? 'rose' : 'bleu', '#fff'); });
      T.trait(B, 0, 0, 4.35, 0, C.gris, 1.2); T.trait(B, 0, 0, 0, 2.2, C.gris, 1.2); T.trait(B, 0, 1, 4.3, 1, '#CBD5E1', 1.4, [4, 5]); for (k = 0; k <= 60; k++) { var j = Math.round(i * k / 60); xs.push(j / 100); ys.push(dist(j) / d0); } T.courbe(B, xs, ys, C.vert, 3.4); T.rond(B, xs[60], ys[60], 5.5, C.vert, '#fff');
      info.innerHTML = cas === 'plat' ? 'Elles restent <b>à la même distance</b>. Courbure nulle.' : cas === 'boule' ? 'Elles se rapprochent <b>de plus en plus vite</b>, sans que personne ne les pousse. Courbure positive.' : 'Elles s\'écartent <b>de plus en plus vite</b>, sans que personne ne les pousse. Courbure négative.';
    }
    T.choix(T.boutons(ctl), [['plat', 'Feuille plate'], ['boule', 'Boule'], ['selle', 'Selle']], cas, function (x) { cas = x; calcul(); F.t = F.an.anime ? 0 : 9; F.maj(); }); calcul();
    var F = G.film(host, T.boutons(ctl), [A, B], dessiner, function () { return J[0].length / 100 + 1.6; }, 1, 9);
  }
  T.poser({ 'ge-triangle': Triangle, 'ge-gyro': Gyro, 'ge-chapeau': Chapeau, 'ge-voisines': Voisines });
})();
