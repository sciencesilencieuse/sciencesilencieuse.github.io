/* Relativité générale, page 3 : la courbure.
   ge-triangle, ge-gyro, ge-chapeau, ge-voisines */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, R = window.Rel, G = window.RG;
  if (!G) return;
  var C = T.C, TAU = D.TAU, nf = D.nf, b = G.b, RAD = Math.PI / 180, PI = Math.PI, PAP = ['#FFFAEC', '#F1DFAE'];      // papier crème

  /* ---------- le triangle à trois angles droits ---------- */
  function Triangle(host) {
    var be = 90, az = 0.75, S = G.E.scene(host, { label: 'Un triangle tracé sur un globe, et une flèche que l\'on promène sur ses côtés.', w: 440, ratio: 0.82, min: [-1.05, -1.05, -1], max: [1.05, 1.05, 1.2], az: az, ha: 0.42, zoom: 1.6 }), info = T.infos(host, 'Somme des angles : 90° + 90° + 000° = <b>000°</b>. Au retour, la flèche a tourné de <b>000°</b>.'), ctl = T.commandes(host), k;
    S.globe(); var aire = S.surface(24, 40, { couleur: '#E9AE2E', opacite: 0.55, ombre: false }), CO = [0, 1, 2].map(function () { return S.tube(C.ocre, 0.017, 48); }), PF = [], dep = S.fleche(C.violet, 0.018), act = S.fleche(C.rose, 0.022), pt = S.bille(0.045, C.encre); for (k = 0; k <= 12; k++) PF.push(S.fleche('#B7A5DE', 0.01));
    function dessiner(t) {
      var B = be * RAD, l0 = az - B / 2, u = Math.min(t, 3), k, p;
      aire.tracer(function (p, q) { var v = G.sph(PI / 2 * p, l0 + B * q); return [1.004 * v[0], 1.004 * v[1], 1.004 * v[2]]; });
      CO[0].tracer(function (w) { return G.sph(PI / 2 * w, l0); }); CO[1].tracer(function (w) { return G.sph(PI / 2, l0 + B * w); }); CO[2].tracer(function (w) { return G.sph(PI / 2 * w, l0 + B); });
      function etat(s) { var c, l; if (s <= 1) { c = PI / 2 * s; l = l0; } else if (s <= 2) { c = PI / 2; l = l0 + B * (s - 1); } else { c = PI / 2 * (3 - s); l = l0 + B; } return [G.sph(c, l).map(function (x) { return 1.02 * x; }), [Math.cos(c) * Math.cos(l), Math.cos(c) * Math.sin(l), -Math.sin(c)]]; }
      PF.forEach(function (f, k) { f.voir(k <= u * 4 + 0.001); p = etat(k / 4); f.poser(p[0], p[1], 0.25); }); p = etat(0); dep.poser(p[0], p[1], 0.38); p = etat(u); act.poser(p[0], p[1], 0.38); pt.poser(p[0]);
      info.innerHTML = 'Somme des angles : 90° + 90° + ' + be + '° = ' + b((180 + be) + '°') + '. ' + (u >= 3 ? 'Au retour, la flèche a tourné de ' + b(be + '°') + '.' : 'La flèche avance, sans jamais pivoter.');
    }
    D.slider(ctl, 'angle au sommet', 15, 150, 5, be, function (x) { return x + '°'; }, function (x) { be = x; F.maj(); });
    var F = G.film(host, T.boutons(ctl), [], dessiner, 4.8, 0.75, 3);
  }

  /* ---------- le gyroscope autour du cône ----------
     Sur le papier, l'angle total est m = 2π − δ. La couture est en bas. */
  function Gyro(host) {
    var de = 60, tour = true, z = T.duo(host), A = G.cad(z[0], [-2, 2, -2, 2], 'Le papier à plat, avec la part enlevée ou ajoutée.', 300), B = G.E.scene(z[1], { label: 'Le même papier, recollé en cône ou en selle.', w: 300, ratio: 1, min: [-1.7, -1.7, -0.65], max: [1.7, 1.7, 1.05], ha: 0.6, zoom: 1.12 }), info = T.infos(host, 'La boucle entoure la pointe. En franchissant la couture, la flèche garde le même angle <b>avec le bord</b>. Au retour, elle a tourné de <b>−00°</b>.'), ctl = T.commandes(host), nappe = B.surface(24, 96, { couleur: '#FBEFCB', trait: '#CDB57C', grille: [4, 24], ep: 5 }), couture = B.tube(C.vert, 0.022, 12), tot = B.tube('#E3B3CB', 0.018, 180), fait = B.tube(C.rose, 0.028, 180), PF = [], dep = B.fleche(C.violet, 0.03), act = B.fleche(C.bleu, 0.036), pt = B.bille(0.07, C.encre), k;
    for (k = 1; k < 8; k++) PF.push(B.fleche('#7FA7C4', 0.018)); T.sous(z[0], 'à plat'); T.sous(z[1], 'recollé');
    function pt3(r, al, m, b0) {      // al : angle sur le papier
      var f = TAU * (al - b0) / m, q = m / TAU; if (q <= 1) return [r * q * Math.cos(f), r * q * Math.sin(f), 0.75 - r * Math.sqrt(1 - q * q)];
      var k = Math.sqrt((q - 1) / 0.75) * Math.cos(2 * f), h = r * Math.sqrt(1 - k * k); return [h * Math.cos(f), h * Math.sin(f), 0.2 + r * k];
    }
    function dessiner(t) {
      var d = de * RAD, m = TAU - d, b0 = -PI / 2 + d / 2, u = Math.min(t, 1), k, P = [[0, 0]], M = 1.75, ex = de < 0; G.papier(A);
      for (k = 0; k <= 60; k++) P.push([M * Math.cos(b0 + m * k / 60), M * Math.sin(b0 + m * k / 60)]); if (ex) G.disque(A, 0, 0, M, G.rampe(A, 0, 0, 0, A.H, PAP), '#C2AE78', 1.4); else R.poly(A, P, G.rampe(A, 0, 0, 0, A.H, PAP), '#C2AE78', 1.4);
      if (ex) { P = [[0, 0]]; for (k = 0; k <= 20; k++) P.push([M * Math.cos(b0 - d * k / 20), M * Math.sin(b0 - d * k / 20)]); R.poly(A, P, 'rgba(0,108,101,.18)'); }
      [b0, b0 + m].forEach(function (a) { T.trait(A, 0, 0, M * Math.cos(a), M * Math.sin(a), C.vert, 3); });
      nappe.tracer(function (p, q) { return pt3(M * p, b0 + m * q, m, b0); }); couture.tracer(function (w) { return pt3(M * w, b0, m, b0); });
      /* le chemin : rend [r, angle sur le papier, direction de la flèche sur le papier] */
      function chemin(w) {
        if (!tour) { var x = 0.15 + 0.5 * Math.cos(TAU * w + 1), y = 1.0 + 0.42 * Math.sin(TAU * w + 1); return [Math.hypot(x, y), Math.atan2(y, x), 0]; }
        var s = b0 + m / 2 + m * w, dir = 0; if (s > b0 + m) { s -= m; dir = -m; } return [1.05 + 0.13 * Math.cos(3 * TAU * w), s, dir];
      }
      function trace(S, w0, w1, coul, ep) { var j, p, q, c = null; for (j = 0; j <= 90; j++) { p = chemin(w0 + (w1 - w0) * j / 90); q = [p[0] * Math.cos(p[1]), p[0] * Math.sin(p[1])]; if (c && !(Math.hypot(q[0] - c[0], q[1] - c[1]) > 0.5 && tour && Math.abs(w0 + (w1 - w0) * (j - 0.5) / 90 - 0.5) < 0.03)) T.trait(S, c[0], c[1], q[0], q[1], coul, ep); c = q; } }
      function sur(w) { var p = chemin(w); return pt3(p[0], p[1], m, b0); }
      function fl(w, coul, ep, f3) { var p = chemin(w), x = p[0] * Math.cos(p[1]), y = p[0] * Math.sin(p[1]), L = 0.55; T.fleche(A, x, y, x + L * Math.cos(p[2]), y + L * Math.sin(p[2]), coul, ep, 10); var e = 0.03, a2 = p[1] + e * Math.sin(p[2] - p[1]) / p[0], r2 = p[0] + e * Math.cos(p[2] - p[1]), P0 = pt3(p[0], p[1], m, b0), P1 = pt3(r2, a2, m, b0); f3.poser(P0, [P1[0] - P0[0], P1[1] - P0[1], P1[2] - P0[2]], L); return [x, y, P0]; }
      trace(A, 0, 1, 'rgba(151,14,83,.25)', 2); tot.tracer(sur); trace(A, 0, u, C.rose, 3); fait.voir(u > 0.004).tracer(sur, 0, u); PF.forEach(function (f, k) { k = (k + 1) / 8; f.voir(k <= u); if (k <= u) fl(k, '#7FA7C4', 2, f); }); fl(0, C.violet, 3.4, dep); var q = fl(u, C.bleu, 4, act); T.rond(A, q[0], q[1], 5, C.encre, '#fff'); pt.poser(q[2]); T.rond(A, 0, 0, 4.5, C.vert); 
      info.innerHTML = !tour ? 'La boucle n\'entoure pas la pointe. La flèche revient <b>comme elle était partie</b> : ici, le papier est plat.' : Math.abs(de) < 1 ? 'Pas de part enlevée&nbsp;: le papier est plat et la flèche revient <b>comme elle était partie</b>.' : 'La boucle entoure la pointe. En franchissant la couture, la flèche garde le même angle <b>avec le bord</b>. Au retour, elle a tourné de ' + b(G.signe(de, 0) + '°') + '.';
    }
    T.choix(T.boutons(ctl), [[true, 'Autour de la pointe'], [false, 'À côté de la pointe']], true, function (x) { tour = x; F.maj(); });
    D.slider(ctl, 'part enlevée (ou ajoutée, si négative)', -60, 90, 5, de, function (x) { return G.signe(x, 0) + '°'; }, function (x) { de = x; F.maj(); });
    var F = G.film(host, T.boutons(ctl), A, dessiner, 1.35, 0.17, 1);
  }

  /* ---------- le chapeau posé sur la boule ---------- */
  function Chapeau(host) {
    var al = 45, z = T.duo(host), A = G.E.scene(z[0], { label: 'Un chapeau pointu posé sur une boule, qui la touche le long d\'un cercle.', w: 320, ratio: 1.05, min: [-1, -1, -1], max: [1, 1, 2.05], az: 0, ha: 0.35, zoom: 1.2 }), B = G.cad(z[1], [-1.6, 1.6, -1.6, 1.65], 'Le chapeau mis à plat : il manque une part.', 310), info = T.infos(host, 'Il manque <b>000°</b> au chapeau. La calotte a une aire de <b>0,00</b>. Le rapport des deux vaut toujours <b>1</b> (en radians, pour une boule de rayon 1).'), ctl = T.commandes(host); A.globe(); var calotte = A.surface(16, 64, { couleur: '#E9AE2E', opacite: 0.5, ombre: false, ferme: true }), cone = A.surface(2, 96, { couleur: '#FFE9B8', trait: '#CF9A3C', grille: [1, 28], ep: 5, opacite: 0.72, ferme: true }), cercle = A.tube(C.rose, 0.024, 96);
    T.sous(z[0], 'le chapeau touche la boule'); T.sous(z[1], 'le chapeau à plat');
    function dessiner() {
      var a = al * RAD, k, m = TAU * Math.cos(a), P, h = 1 / Math.cos(a), vis = h < 2.05; G.papier(B);
      var top = vis ? h : 2.05; calotte.tracer(function (p, q) { return G.sph(a * p, TAU * q).map(function (x) { return 1.004 * x; }); }); cercle.tracer(function (w) { return G.sph(a, TAU * w); });
      cone.tracer(function (p, q) { var g = G.sph(a, TAU * q), e = g[2] + (top - g[2]) * p, t = (h - e) / (h - g[2]); return [1.004 * g[0] * t, 1.004 * g[1] * t, e]; });
      var b0 = -PI / 2 + (TAU - m) / 2; P = [[0, 0]]; for (k = 0; k <= 60; k++) P.push([1.45 * Math.cos(b0 + m * k / 60), 1.45 * Math.sin(b0 + m * k / 60)]); R.poly(B, P, G.rampe(B, 0, 0, 0, B.H, PAP), '#C2963A', 1.8);
      P = [[0, 0]]; for (k = 0; k <= 30; k++) P.push([1.45 * Math.cos(b0 - (TAU - m) * k / 30), 1.45 * Math.sin(b0 - (TAU - m) * k / 30)]); R.poly(B, P, 'rgba(151,14,83,.16)'); 
      var xs = [], ys = []; for (k = 0; k <= 60; k++) { xs.push(1.2 * Math.cos(b0 + m * k / 60)); ys.push(1.2 * Math.sin(b0 + m * k / 60)); } T.courbe(B, xs, ys, C.rose, 3.4);
      var ma = 1 - Math.cos(a); info.innerHTML = 'Il manque ' + b(nf(360 * ma, 0) + '°') + ' au chapeau. La calotte a une aire de ' + b(nf(TAU * ma, 2)) + '. Le rapport des deux vaut toujours ' + b('1') + ' (en radians, pour une boule de rayon 1).';
    }
    D.slider(ctl, 'taille de la boucle', 5, 80, 1, al, function (x) { return x + '°'; }, function (x) { al = x; dessiner(); }); dessiner(); T.suivre(B, dessiner);
  }

  /* ---------- deux fourmis parties côte à côte ----------
     Surfaces z = f(x, y) ; géodésiques intégrées pas à pas. */
  function Voisines(host) {
    var cas = 'boule', z = T.duo(host), A = G.E.scene(z[0], { label: 'Deux fourmis parties parallèlement sur une surface.', w: 400, ratio: 0.7, min: [-1.7, -1.7, -1.45], max: [1.7, 1.7, 1.1], az: -1.05, ha: 0.62, zoom: 1.15 }), B = G.cadre(z[1], 0.8, [-0.28, 4.6, -0.3, 2.55], 'La distance entre les deux fourmis.', 320), info = T.infos(host, 'Elles s\'écartent <b>de plus en plus vite</b>, sans que personne ne les pousse. Courbure négative.'), ctl = T.commandes(host), nappe = A.surface(40, 40, { couleur: '#A9CBE4', trait: '#F4FAFE', grille: [12, 12], ep: 6 }), FO = [C.bleu, C.rose].map(function (c) { return [A.tube(c, 0.03, 90), A.fourmi(c, 1.25)]; }), J;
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
      var n = Math.min(J[0].length, J[1].length) - 1, i = Math.min(n, Math.round(100 * t)), k, d0 = dist(0), xs = [], ys = []; G.papier(B); var E = 1.7; nappe.tracer(function (p, q) { return P(-E + 2 * E * p, -E + 2 * E * q); });
      J.forEach(function (L, e) {
        var m = Math.max(1, i), q = P(L[i][0], L[i][1]), j = Math.min(n, i + 3), o = i === j ? L[i - 3] : L[i], a = P(L[j][0], L[j][1]), c = P(o[0], o[1]), d = 1e-3; FO[e][0].tracer(function (w) { var s = m * w, k = Math.floor(s), r = L[k], v = L[Math.min(n, k + 1)]; return P(r[0] + (v[0] - r[0]) * (s - k), r[1] + (v[1] - r[1]) * (s - k)); });
        FO[e][1].poser(q, [a[0] - c[0], a[1] - c[1], a[2] - c[2]], [-(f(q[0] + d, q[1]) - f(q[0] - d, q[1])) / (2 * d), -(f(q[0], q[1] + d) - f(q[0], q[1] - d)) / (2 * d), 1]);
      });
      T.trait(B, 0, 0, 4.35, 0, C.gris, 1.2); T.trait(B, 0, 0, 0, 2.2, C.gris, 1.2); T.trait(B, 0, 1, 4.3, 1, '#CBD5E1', 1.4, [4, 5]); for (k = 0; k <= 60; k++) { var j = Math.round(i * k / 60); xs.push(j / 100); ys.push(dist(j) / d0); } T.courbe(B, xs, ys, C.vert, 3.4); T.rond(B, xs[60], ys[60], 5.5, C.vert, '#fff');
      info.innerHTML = cas === 'plat' ? 'Elles restent <b>à la même distance</b>. Courbure nulle.' : cas === 'boule' ? 'Elles se rapprochent <b>de plus en plus vite</b>, sans que personne ne les pousse. Courbure positive.' : 'Elles s\'écartent <b>de plus en plus vite</b>, sans que personne ne les pousse. Courbure négative.';
    }
    T.choix(T.boutons(ctl), [['plat', 'Feuille plate'], ['boule', 'Boule'], ['selle', 'Selle']], cas, function (x) { cas = x; calcul(); F.t = F.an.anime ? 0 : 9; F.maj(); }); calcul();
    var F = G.film(host, T.boutons(ctl), B, dessiner, function () { return J[0].length / 100 + 1.6; }, 1, 9);
  }
  G.en3d({ 'ge-triangle': Triangle, 'ge-gyro': Gyro, 'ge-chapeau': Chapeau, 'ge-voisines': Voisines });
})();
