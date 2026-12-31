/* Relativité générale, page 2 : la métrique et les tenseurs.
   ge-carte, ge-obliques, ge-planisphere, ge-reperes */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, R = window.Rel, G = window.RG;
  if (!G) return;
  var C = T.C, TAU = D.TAU, nf = D.nf, b = G.b, RAD = Math.PI / 180;

  /* ---------- changer la taille des cases ---------- */
  function Carte(host) {
    var c = 1, dx = 3, dy = 1.5, gx = 60, gy = 40, S = R.cad(host, [-0.5, 5.5, -0.5, 3.3], 'Une randonnée tracée sur une carte quadrillée, avec ses lignes de niveau.', 540), info = T.infos(host, 'Déplacement : <b>0,00</b> et <b>0,00</b> cases. Pente : <b>000</b> et <b>000</b> m par case.<br>Dénivelé : 0,00 × 000 + 0,00 × 000 = <b>000 m</b>.'), ctl = T.commandes(host);
    T.etq(S, 'refuge', 0.72, 0.18, 's', C.encre); T.etq(S, 'sommet', 4.12, 2.12, 's', C.encre);
    function dessiner() {
      var k, x, h; T.effacer(S); G.rect(S, -0.5, -0.5, 5.5, 3.3, '#FAFBF6');
      for (h = -40; h <= 460; h += 40) { x = function (y) { return (h - gy * y) / gx; }; T.trait(S, x(-0.5), -0.5, x(3.3), 3.3, '#C9A27B', 1.3); }
      for (k = -Math.floor(1.2 / c); k * c <= 5; k++) T.trait(S, 0.6 + k * c, -0.5, 0.6 + k * c, 3.3, '#9DB9CF', 1.1); for (k = -Math.floor(1 / c); k * c <= 3; k++) T.trait(S, -0.5, 0.4 + k * c, 5.5, 0.4 + k * c, '#9DB9CF', 1.1);
      G.rect(S, 0.6, 0.4, 0.6 + c, 0.4 + c, 'rgba(11,79,124,.12)', C.bleu, 1.6);
      T.fleche(S, 0.6, 0.4, 0.6 + dx, 0.4 + dy, C.rose, 4, 13); T.rond(S, 0.6, 0.4, 5, C.encre, '#fff');
      info.innerHTML = 'Déplacement : ' + b(nf(dx / c, 2)) + ' et ' + b(nf(dy / c, 2)) + ' cases. Pente : ' + b(nf(gx * c, 0)) + ' et ' + b(nf(gy * c, 0)) + ' m par case.<br>Dénivelé : ' + nf(dx / c, 2) + ' × ' + nf(gx * c, 0) + ' + ' + nf(dy / c, 2) + ' × ' + nf(gy * c, 0) + ' = ' + b('240 m') + '.';
    }
    D.slider(ctl, 'côté d\'une case', 0.25, 2, 0.05, c, function (x) { return nf(x, 2) + ' km'; }, function (x) { c = x; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- deux façons de lire une flèche ---------- */
  function Obliques(host) {
    var th = 60, L = 1, V = [2.5, 1.7], S = R.cad(host, [-1.5, 4.7, -0.9, 3.1], 'Une flèche, deux axes obliques, et les deux façons d\'y lire des coordonnées.', 540), info = T.infos(host, 'Parallèles : <b>−0,00</b> et <b>0,00</b>. Projections : <b>0,00</b> et <b>−0,00</b>.<br>Somme des produits : 0,00 + 0,00 = <b>0,00</b>, le carré de la longueur.'), ctl = T.commandes(host), e1 = T.etq(S, R.s('<b>e</b><sub>1</sub>'), 0, 0, null, C.encre), e2 = T.etq(S, R.s('<b>e</b><sub>2</sub>'), 0, 0, null, C.encre);
    function dessiner() {
      var a = th * RAD, u = [Math.cos(a), Math.sin(a)], A = [L, 0], B = u, det = L * u[1], c1 = (V[0] * u[1] - V[1] * u[0]) / det, c2 = V[1] / u[1], k1 = V[0] * L, k2 = V[0] * u[0] + V[1] * u[1]; T.effacer(S);
      T.trait(S, -1.5, 0, 4.7, 0, C.gris, 1.2); T.trait(S, -2 * u[0], -2 * u[1], 4 * u[0], 4 * u[1], C.gris, 1.2);
      T.trait(S, V[0], V[1], c1 * L, 0, C.bleu, 2, [6, 5]); T.trait(S, V[0], V[1], c2 * u[0], c2 * u[1], C.bleu, 2, [6, 5]); T.rond(S, c1 * L, 0, 5.5, C.bleu, '#fff'); T.rond(S, c2 * u[0], c2 * u[1], 5.5, C.bleu, '#fff');
      T.trait(S, V[0], V[1], V[0], 0, C.ocre, 2, [2, 4]); T.trait(S, V[0], V[1], k2 * u[0], k2 * u[1], C.ocre, 2, [2, 4]); T.rond(S, V[0], 0, 5.5, C.ocre, '#fff'); T.rond(S, k2 * u[0], k2 * u[1], 5.5, C.ocre, '#fff');
      T.fleche(S, 0, 0, A[0], A[1], C.encre, 3.4, 10); T.fleche(S, 0, 0, B[0], B[1], C.encre, 3.4, 10); T.fleche(S, 0, 0, V[0], V[1], C.rose, 4, 13); e1.pose(L * 0.6, -0.27); e2.pose(0.55 * u[0] - 0.28, 0.55 * u[1] + 0.12);
      info.innerHTML = '<span style="color:' + C.bleu + '">Parallèles</span> : ' + b(G.signe(c1, 2)) + ' et ' + b(G.signe(c2, 2)) + '. <span style="color:' + C.ocre + '">Projections</span> : ' + b(G.signe(k1, 2)) + ' et ' + b(G.signe(k2, 2)) + '.<br>Somme des produits : ' + G.signe(c1 * k1, 2) + ' + ' + G.signe(c2 * k2, 2) + ' = ' + b(nf(c1 * k1 + c2 * k2, 2)) + ', le carré de la longueur.';
    }
    var g = T.grille(ctl); D.slider(g, 'angle entre les axes', 40, 130, 1, th, function (x) { return x + '°'; }, function (x) { th = x; dessiner(); }); D.slider(g, 'longueur du premier vecteur de base', 0.6, 1.6, 0.05, L, function (x) { return nf(x, 2); }, function (x) { L = x; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- le planisphère et ses taches ---------- */
  function Planisphere(host) {
    var la = 50, dl = 60, z = T.duo(host), A = R.cad(z[0], [-90, 90, -8, 92], 'Un planisphère où les taches s\'étirent vers le pôle.', 420), B = R.cad(z[1], [-1.08, 1.08, -1.08, 1.08], 'Le même morceau de Terre, sur le globe.', 250), info = T.infos(host, 'Trait droit de la carte : <b>00 000 km</b>. Arc de grand cercle : <b>00 000 km</b>, soit <b>0 000 km</b> de moins.'), ctl = T.commandes(host), v = G.vue(0, 0.75);
    T.sous(z[0], 'la carte'); T.sous(z[1], 'le globe');
    function km(x) { return nf(x, 0).replace(/(\d)(\d{3})$/, '$1 $2') + ' km'; }
    function dessiner() {
      var i, j, k, p = la * RAD, l = dl * RAD; T.effacer(A); T.effacer(B); G.rect(A, -90, 0, 90, 90, '#F3F8FC', '#9FB6C8', 1.5); for (i = -60; i <= 60; i += 30) T.trait(A, i, 0, i, 90, '#CBD9E5', 1); for (j = 30; j <= 60; j += 30) T.trait(A, -90, j, 90, j, '#CBD9E5', 1);
      var der = G.globe(B, v), q = 7;
      for (i = -60; i <= 60; i += 30) for (j = 0; j <= 75; j += 15) if (j % 30 === 0 || j === 75) {
        var xs = [], ys = [], P = []; for (k = 0; k <= 40; k++) { var a = TAU * k / 40, f = j + q * Math.sin(a), g = i + q * Math.cos(a) / Math.cos(Math.min(86, Math.max(j, f)) * RAD); xs.push(D.clamp(g, -90, 90)); ys.push(D.clamp(f, 0, 90)); P.push([xs[k], ys[k]]); } R.poly(A, P, 'rgba(0,108,101,.16)', C.vert, 1.2);
        (function (i, j) { G.ligne3(B, v, function (w) { var a = TAU * w, f = Math.max(0, j + q * Math.sin(a)) * RAD, g = i * RAD + q * RAD * Math.cos(a) / Math.cos(j * RAD); return G.sph(Math.PI / 2 - f, g); }, 24, C.vert, 1.4, der); })(i, j);
      }
      var M = [], c = Math.cos(p) * Math.cos(p) * Math.cos(2 * l) + Math.sin(p) * Math.sin(p), om = Math.acos(D.clamp(c, -1, 1)), U = G.sph(Math.PI / 2 - p, -l), W = G.sph(Math.PI / 2 - p, l);
      function gc(w) { var s = Math.sin(om) || 1, x = Math.sin((1 - w) * om) / s, y = Math.sin(w * om) / s; return [x * U[0] + y * W[0], x * U[1] + y * W[1], x * U[2] + y * W[2]]; }
      xs = []; ys = []; for (k = 0; k <= 60; k++) { M = gc(k / 60); xs.push(Math.atan2(M[1], M[0]) / RAD); ys.push(Math.asin(M[2]) / RAD); } T.courbe(A, xs, ys, C.rose, 3.4); T.trait(A, -dl, la, dl, la, C.bleu, 3.4);
      G.ligne3(B, v, function (w) { return G.sph(Math.PI / 2 - p, -l + 2 * l * w); }, 60, C.bleu, 3.4, der); G.ligne3(B, v, gc, 60, C.rose, 3.4, der);
      [-1, 1].forEach(function (e) { T.rond(A, e * dl, la, 6, C.encre, '#fff'); var o = v(G.sph(Math.PI / 2 - p, e * l)); T.rond(B, o[0], o[1], 6, C.encre, '#fff'); });
      var d1 = 6371 * 2 * l * Math.cos(p), d2 = 6371 * om; info.innerHTML = 'Trait droit de la carte : ' + b(km(d1)) + '. Arc de grand cercle : ' + b(km(d2)) + (d1 - d2 > 1 ? ', soit ' + b(km(d1 - d2)) + ' de moins.' : '. C\'est le même chemin.');
    }
    D.slider(ctl, 'latitude des deux villes', 0, 75, 1, la, function (x) { return x + '°'; }, function (x) { la = x; dessiner(); }); dessiner(); T.suivre([A, B], dessiner);
  }

  /* ---------- le repère qui tourne sous la flèche ---------- */
  function Reperes(host) {
    var cst = true, z = T.duo(host), A = R.cad(z[0], [-2.5, 2.5, -2.5, 2.5], 'Une flèche promenée autour d\'un cercle, avec le repère local.', 300), B = T.cadre(z[1], 0.8, [-20, 372, -1.45, 1.6], 'Les deux coordonnées de la flèche au cours du tour.', 340), info = T.infos(host, 'La flèche n\'a pas bougé, mais ses coordonnées valent <b>−0,00</b> et <b>−0,00</b>. <b>C\'est le repère qui tourne.</b>'), ctl = T.commandes(host);
    T.sous(z[0], 'la promenade'); T.sous(z[1], 'les deux coordonnées'); T.etq(B, 'vers l\'extérieur', 366, 1.42, 'e', C.rose); T.etq(B, 'le long du cercle', 366, -1.32, 'e', C.bleu); T.etq(B, 'tour', 366, 0.13, 'e', C.doux);
    function dessiner(t) {
      var a = Math.min(t, TAU), u = [Math.cos(a), Math.sin(a)], w = [-u[1], u[0]], k, r = 1.45, d = cst ? [1, 0] : u, p = [r * u[0], r * u[1]], xs = [], y1 = [], y2 = []; T.effacer(A); T.effacer(B);
      for (k = 1; k <= 3; k++) G.disque(A, 0, 0, k * 0.725, null, '#E2E8F0', 1.1); for (k = 0; k < 12; k++) T.trait(A, 0, 0, 2.4 * Math.cos(TAU * k / 12), 2.4 * Math.sin(TAU * k / 12), '#E2E8F0', 1.1);
      for (k = 0; k < a / 0.52 - 0.3; k++) { var q = k * TAU / 12, e = cst ? [1, 0] : [Math.cos(q), Math.sin(q)]; T.fleche(A, r * Math.cos(q), r * Math.sin(q), r * Math.cos(q) + 0.7 * e[0], r * Math.sin(q) + 0.7 * e[1], '#B9D8D4', 2, 7); }
      T.fleche(A, p[0], p[1], p[0] + 0.55 * u[0], p[1] + 0.55 * u[1], C.rose, 2, 7); T.fleche(A, p[0], p[1], p[0] + 0.55 * w[0], p[1] + 0.55 * w[1], C.bleu, 2, 7); T.fleche(A, p[0], p[1], p[0] + 0.9 * d[0], p[1] + 0.9 * d[1], C.vert, 4, 11); T.rond(A, p[0], p[1], 5, C.encre, '#fff');
      T.trait(B, 0, 0, 368, 0, C.gris, 1.2); T.trait(B, 0, -1.2, 0, 1.3, C.gris, 1.2);
      for (k = 0; k <= 80; k++) { var s = a * k / 80; xs.push(s / RAD); y1.push(cst ? Math.cos(s) : 1); y2.push(cst ? -Math.sin(s) : 0); } T.courbe(B, xs, y1, C.rose, 3); T.courbe(B, xs, y2, C.bleu, 3);
      info.innerHTML = cst ? 'La flèche n\'a pas bougé, mais ses coordonnées valent ' + b(G.signe(y1[80], 2)) + ' et ' + b(G.signe(y2[80], 2)) + '. <b>C\'est le repère qui tourne.</b>' : 'Les coordonnées restent à <b>1</b> et <b>0</b>, et pourtant <b>la flèche tourne</b> : le champ s\'écarte de tous les côtés.';
    }
    T.choix(T.boutons(ctl), [[true, 'Flèche constante'], [false, 'Coordonnées constantes']], true, function (x) { cst = x; F.maj(); });
    var F = G.film(host, T.boutons(ctl), [A, B], dessiner, TAU + 1.5, 0.9, 2.2);
  }
  T.poser({ 'ge-carte': Carte, 'ge-obliques': Obliques, 'ge-planisphere': Planisphere, 'ge-reperes': Reperes });
})();
