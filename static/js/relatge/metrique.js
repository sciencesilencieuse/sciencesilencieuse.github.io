/* Relativité générale, page 2 : la métrique et les tenseurs.
   ge-carte, ge-obliques, ge-planisphere, ge-reperes */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, R = window.Rel, G = window.RG;
  if (!G) return;
  var C = T.C, TAU = D.TAU, nf = D.nf, b = G.b, RAD = Math.PI / 180;

  /* ---------- changer la taille des cases ---------- */
  function Carte(host) {
    var c = 1, dx = 3, dy = 1.5, gx = 60, gy = 40, S = G.cad(host, [-0.5, 5.5, -0.5, 3.3], 'Une randonnée tracée sur une carte quadrillée, avec ses lignes de niveau.', 540), info = T.infos(host, 'Déplacement : <b>0,00</b> et <b>0,00</b> cases. Pente : <b>000</b> et <b>000</b> m par case.<br>Dénivelé : 0,00 × 000 + 0,00 × 000 = <b>000 m</b>.'), ctl = T.commandes(host);
    T.etq(S, 'refuge', 0.42, 0.12, 's', C.encre); T.etq(S, 'sommet', 3.95, 2.12, 's', C.encre);
    function cabane(S, x, y) { var g = S.ctx, k = G.ech(S) * 0.75, X = S.px(x), Y = S.py(y); g.fillStyle = '#FBF3E6'; g.fillRect(X - 9 * k, Y - 6 * k, 18 * k, 13 * k); g.fillStyle = '#6B4226'; g.fillRect(X - 2.5 * k, Y, 5 * k, 7 * k); g.fillStyle = '#A33A2E'; g.beginPath(); g.moveTo(X - 13 * k, Y - 5 * k); g.lineTo(X, Y - 16 * k); g.lineTo(X + 13 * k, Y - 5 * k); g.fill(); }
    function fanion(S, x, y) { var g = S.ctx, k = G.ech(S) * 0.75, X = S.px(x), Y = S.py(y); g.strokeStyle = '#334155'; g.lineWidth = 2 * k; g.beginPath(); g.moveTo(X, Y); g.lineTo(X, Y - 28 * k); g.stroke(); g.fillStyle = C.rouge; g.beginPath(); g.moveTo(X, Y - 28 * k); g.lineTo(X + 17 * k, Y - 22 * k); g.lineTo(X, Y - 16 * k); g.fill(); }
    function dessiner() {
      var k, x, h; S.ctx.fillStyle = G.rampe(S, S.px(-0.5), S.py(-0.5), S.px(5.41), S.py(3.44), ['#C3DDB3', '#E4E8C0', '#EBD7AC', '#DDB98C']); S.ctx.fillRect(0, 0, S.W, S.H);
      for (h = -40; h <= 460; h += 40) { x = function (y) { return (h - gy * y) / gx; }; T.trait(S, x(-0.5), -0.5, x(3.3), 3.3, 'rgba(140,92,48,.75)', h % 200 ? 1 : 2.2); }
      for (k = -Math.floor(1.2 / c); k * c <= 5; k++) T.trait(S, 0.6 + k * c, -0.5, 0.6 + k * c, 3.3, 'rgba(11,79,124,.4)', 1.1); for (k = -Math.floor(1 / c); k * c <= 3; k++) T.trait(S, -0.5, 0.4 + k * c, 5.5, 0.4 + k * c, 'rgba(11,79,124,.4)', 1.1);
      G.rect(S, 0.6, 0.4, 0.6 + c, 0.4 + c, 'rgba(11,79,124,.2)', C.bleu, 1.8);
      T.fleche(S, 0.6, 0.4, 0.6 + dx, 0.4 + dy, C.rose, 4, 13); cabane(S, 0.6, 0.4); fanion(S, 0.6 + dx, 0.4 + dy);
      info.innerHTML = 'Déplacement : ' + b(nf(dx / c, 2)) + ' et ' + b(nf(dy / c, 2)) + ' cases. Pente : ' + b(nf(gx * c, 0)) + ' et ' + b(nf(gy * c, 0)) + ' m par case.<br>Dénivelé : ' + nf(dx / c, 2) + ' × ' + nf(gx * c, 0) + ' + ' + nf(dy / c, 2) + ' × ' + nf(gy * c, 0) + ' = ' + b('240 m') + '.';
    }
    D.slider(ctl, 'côté d\'une case', 0.25, 2, 0.05, c, function (x) { return nf(x, 2) + ' km'; }, function (x) { c = x; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- deux façons de lire une flèche ---------- */
  function Obliques(host) {
    var th = 60, L = 1, V = [2.5, 1.7], S = G.cad(host, [-1.5, 4.7, -0.9, 3.1], 'Une flèche, deux axes obliques, et les deux façons d\'y lire des coordonnées.', 540), info = T.infos(host, 'Parallèles : <b>−0,00</b> et <b>0,00</b>. Projections : <b>0,00</b> et <b>−0,00</b>.<br>Somme des produits : 0,00 + 0,00 = <b>0,00</b>, le carré de la longueur.'), ctl = T.commandes(host), e1 = T.etq(S, R.s('<b>e</b><sub>1</sub>'), 0, 0, null, C.encre), e2 = T.etq(S, R.s('<b>e</b><sub>2</sub>'), 0, 0, null, C.encre);
    function dessiner() {
      var a = th * RAD, u = [Math.cos(a), Math.sin(a)], A = [L, 0], B = u, det = L * u[1], c1 = (V[0] * u[1] - V[1] * u[0]) / det, c2 = V[1] / u[1], k1 = V[0] * L, k2 = V[0] * u[0] + V[1] * u[1]; G.papier(S);
      R.poly(S, [[0, 0], A, [A[0] + B[0], B[1]], B], 'rgba(107,79,160,.14)', 'rgba(107,79,160,.35)', 1); T.trait(S, -1.5, 0, 4.7, 0, C.gris, 1.2); T.trait(S, -2 * u[0], -2 * u[1], 4 * u[0], 4 * u[1], C.gris, 1.2);
      T.trait(S, V[0], V[1], c1 * L, 0, C.bleu, 2, [6, 5]); T.trait(S, V[0], V[1], c2 * u[0], c2 * u[1], C.bleu, 2, [6, 5]); T.rond(S, c1 * L, 0, 5.5, C.bleu, '#fff'); T.rond(S, c2 * u[0], c2 * u[1], 5.5, C.bleu, '#fff');
      T.trait(S, V[0], V[1], V[0], 0, C.ocre, 2, [2, 4]); T.trait(S, V[0], V[1], k2 * u[0], k2 * u[1], C.ocre, 2, [2, 4]); T.rond(S, V[0], 0, 5.5, C.ocre, '#fff'); T.rond(S, k2 * u[0], k2 * u[1], 5.5, C.ocre, '#fff');
      T.fleche(S, 0, 0, A[0], A[1], C.encre, 3.4, 10); T.fleche(S, 0, 0, B[0], B[1], C.encre, 3.4, 10); T.fleche(S, 0, 0, V[0], V[1], C.rose, 4, 13); e1.pose(L * 0.6, -0.27); e2.pose(0.55 * u[0] - 0.28, 0.55 * u[1] + 0.12);
      info.innerHTML = '<span style="color:' + C.bleu + '">Parallèles</span> : ' + b(G.signe(c1, 2)) + ' et ' + b(G.signe(c2, 2)) + '. <span style="color:' + C.ocre + '">Projections</span> : ' + b(G.signe(k1, 2)) + ' et ' + b(G.signe(k2, 2)) + '.<br>Somme des produits : ' + G.signe(c1 * k1, 2) + ' + ' + G.signe(c2 * k2, 2) + ' = ' + b(nf(c1 * k1 + c2 * k2, 2)) + ', le carré de la longueur.';
    }
    var g = T.grille(ctl); D.slider(g, 'angle entre les axes', 40, 130, 1, th, function (x) { return x + '°'; }, function (x) { th = x; dessiner(); }); D.slider(g, 'longueur du premier vecteur de base', 0.6, 1.6, 0.05, L, function (x) { return nf(x, 2); }, function (x) { L = x; dessiner(); });
    function vers(x, y) { V = [D.clamp(x, -1.2, 4.4), D.clamp(y, 0.2, 2.9)]; dessiner(); } T.glisser(S, function (x, y) { if (Math.hypot(x - V[0], y - V[1]) > 0.7) return false; vers(x, y); }, vers); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- le planisphère et ses taches ---------- */
  function Planisphere(host) {
    var la = 50, dl = 60, z = T.duo(host), A = G.cad(z[0], [-96, 96, -7, 97], 'Un planisphère où les taches s\'étirent vers le pôle.', 420), B = G.E.scene(z[1], { label: 'Le même morceau de Terre, sur le globe.', w: 280, ratio: 1, min: [-0.93, -0.93, -0.93], max: [0.93, 0.93, 0.93], az: 0, ha: 0.75, zoom: 1.3 }), info = T.infos(host, 'Trait droit de la carte : <b>00 000 km</b>. Arc de grand cercle : <b>00 000 km</b>, soit <b>0 000 km</b> de moins.'), ctl = T.commandes(host), droit = B.tube(C.bleu, 0.02, 64), court = B.tube(C.rose, 0.02, 64), VI = [B.bille(0.05, C.encre), B.bille(0.05, C.encre)], q = 7; B.globe();
    /* point du globe à l'altitude r, latitude et longitude en radians */
    function pt(f, g, r) { return G.sph(Math.PI / 2 - f, g).map(function (x) { return r * x; }); }
    [-60, -30, 0, 30, 60].forEach(function (i) { [0, 30, 60, 75].forEach(function (j) { function tache(p, w, r) { var a = TAU * w; return pt(Math.max(0, j + q * p * Math.sin(a)) * RAD, i * RAD + q * p * RAD * Math.cos(a) / Math.cos(j * RAD), r); } B.surface(3, 28, { couleur: '#3E9A93', opacite: 0.55, ombre: false }).tracer(function (p, w) { return tache(p, w, 1.005); }); B.tube(C.vert, 0.007, 28).tracer(function (w) { return tache(1, w, 1.003); }); }); });
    T.sous(z[0], 'la carte'); T.sous(z[1], 'le globe');
    function km(x) { return nf(x, 0).replace(/(\d)(\d{3})$/, '$1 $2') + ' km'; }
    function dessiner() {
      var i, j, k, p = la * RAD, l = dl * RAD; G.papier(A); G.rect(A, -90, 0, 90, 90, G.rampe(A, 0, 0, 0, A.H, ['#EFF7FD', '#BFDAEE']), '#8FAAC0', 1.5); for (i = -60; i <= 60; i += 30) T.trait(A, i, 0, i, 90, 'rgba(255,255,255,.95)', 1.2); for (j = 30; j <= 60; j += 30) T.trait(A, -90, j, 90, j, 'rgba(255,255,255,.95)', 1.2);
      for (i = -60; i <= 60; i += 30) for (j = 0; j <= 75; j += 15) if (j % 30 === 0 || j === 75) {
        var xs = [], ys = [], P = []; for (k = 0; k <= 40; k++) { var a = TAU * k / 40, f = j + q * Math.sin(a), g = i + q * Math.cos(a) / Math.cos(Math.min(86, Math.max(j, f)) * RAD); xs.push(D.clamp(g, -90, 90)); ys.push(D.clamp(f, 0, 90)); P.push([xs[k], ys[k]]); } R.poly(A, P, 'rgba(0,108,101,.3)', C.vert, 1.2);
      }
      var M = [], c = Math.cos(p) * Math.cos(p) * Math.cos(2 * l) + Math.sin(p) * Math.sin(p), om = Math.acos(D.clamp(c, -1, 1)), U = G.sph(Math.PI / 2 - p, -l), W = G.sph(Math.PI / 2 - p, l);
      function gc(w) { var s = Math.sin(om) || 1, x = Math.sin((1 - w) * om) / s, y = Math.sin(w * om) / s; return [x * U[0] + y * W[0], x * U[1] + y * W[1], x * U[2] + y * W[2]]; }
      xs = []; ys = []; for (k = 0; k <= 60; k++) { M = gc(k / 60); xs.push(Math.atan2(M[1], M[0]) / RAD); ys.push(Math.asin(M[2]) / RAD); } T.courbe(A, xs, ys, C.rose, 3.4); T.trait(A, -dl, la, dl, la, C.bleu, 3.4);
      droit.tracer(function (w) { return pt(p, -l + 2 * l * w, 1.005); }); court.tracer(function (w) { return gc(w).map(function (x) { return 1.01 * x; }); });
      [-1, 1].forEach(function (e, k) { T.rond(A, e * dl, la, 6, C.encre, '#fff'); VI[k].poser(pt(p, e * l, 1.01)); });
      var d1 = 6371 * 2 * l * Math.cos(p), d2 = 6371 * om; info.innerHTML = 'Trait droit de la carte : ' + b(km(d1)) + '. Arc de grand cercle : ' + b(km(d2)) + (d1 - d2 > 1 ? ', soit ' + b(km(d1 - d2)) + ' de moins.' : '. C\'est le même chemin.');
    }
    D.slider(ctl, 'latitude des deux villes', 0, 75, 1, la, function (x) { return x + '°'; }, function (x) { la = x; dessiner(); }); dessiner(); T.suivre(A, dessiner);
  }

  /* ---------- le repère qui tourne sous la flèche ---------- */
  function Reperes(host) {
    var cst = true, z = T.duo(host), A = G.cad(z[0], [-2.5, 2.5, -2.5, 2.5], 'Une flèche promenée autour d\'un cercle, avec le repère local.', 300), B = G.cadre(z[1], 0.8, [-26, 386, -1.5, 1.65], 'Les deux coordonnées de la flèche au cours du tour.', 340), info = T.infos(host, 'La flèche n\'a pas bougé, mais ses coordonnées valent <b>−0,00</b> et <b>−0,00</b>. <b>C\'est le repère qui tourne.</b>'), ctl = T.commandes(host);
    T.sous(z[0], 'la promenade'); T.sous(z[1], 'les deux coordonnées'); T.etq(B, 'vers l\'extérieur', 366, 1.42, 'e', C.rose); T.etq(B, 'le long du cercle', 366, -1.32, 'e', C.bleu); T.etq(B, 'tour', 366, 0.13, 'e', C.doux);
    function dessiner(t) {
      var a = Math.min(t, TAU), u = [Math.cos(a), Math.sin(a)], w = [-u[1], u[0]], k, r = 1.45, d = cst ? [1, 0] : u, p = [r * u[0], r * u[1]], xs = [], y1 = [], y2 = []; G.papier(A); G.papier(B); G.disque(A, 0, 0, 2.175, G.halo(A, A.W / 2, A.H / 2, 0, A.W * 0.45, '#FFFFFF', '#DCE9F4'));
      for (k = 1; k <= 3; k++) G.disque(A, 0, 0, k * 0.725, null, '#CFDAE6', 1.1); for (k = 0; k < 12; k++) T.trait(A, 0, 0, 2.4 * Math.cos(TAU * k / 12), 2.4 * Math.sin(TAU * k / 12), '#CFDAE6', 1.1);
      for (k = 0; k < a / 0.52 - 0.3; k++) { var q = k * TAU / 12, e = cst ? [1, 0] : [Math.cos(q), Math.sin(q)]; T.fleche(A, r * Math.cos(q), r * Math.sin(q), r * Math.cos(q) + 0.7 * e[0], r * Math.sin(q) + 0.7 * e[1], '#94C9C2', 2, 7); }
      T.fleche(A, p[0], p[1], p[0] + 0.55 * u[0], p[1] + 0.55 * u[1], C.rose, 2, 7); T.fleche(A, p[0], p[1], p[0] + 0.55 * w[0], p[1] + 0.55 * w[1], C.bleu, 2, 7); T.fleche(A, p[0], p[1], p[0] + 0.9 * d[0], p[1] + 0.9 * d[1], C.vert, 4, 11); T.rond(A, p[0], p[1], 5, C.encre, '#fff');
      T.trait(B, 0, 0, 368, 0, C.gris, 1.2); T.trait(B, 0, -1.2, 0, 1.3, C.gris, 1.2);
      for (k = 0; k <= 80; k++) { var s = a * k / 80; xs.push(s / RAD); y1.push(cst ? Math.cos(s) : 1); y2.push(cst ? -Math.sin(s) : 0); } T.courbe(B, xs, y1, C.rose, 3); T.courbe(B, xs, y2, C.bleu, 3);
      info.innerHTML = cst ? 'La flèche n\'a pas bougé, mais ses coordonnées valent ' + b(G.signe(y1[80], 2)) + ' et ' + b(G.signe(y2[80], 2)) + '. <b>C\'est le repère qui tourne.</b>' : 'Les coordonnées restent à <b>1</b> et <b>0</b>, et pourtant <b>la flèche tourne</b> : le champ s\'écarte de tous les côtés.';
    }
    T.choix(T.boutons(ctl), [[true, 'Flèche constante'], [false, 'Coordonnées constantes']], true, function (x) { cst = x; F.maj(); });
    var F = G.film(host, T.boutons(ctl), [A, B], dessiner, TAU + 1.5, 0.9, 2.2);
  }
  T.poser({ 'ge-carte': Carte, 'ge-obliques': Obliques, 'ge-reperes': Reperes }); G.en3d({ 'ge-planisphere': Planisphere });
})();
