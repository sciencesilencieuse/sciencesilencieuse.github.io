/* Relativité restreinte, diagrammes d'espace et de temps propre d'Epstein (physique/relatres/temps-propre). Nécessite outils.js.
   ep-compteur, ep-deux, ep-regle, ep-symetrie, ep-jumeaux, ep-croisement, ep-trois, ep-fourmis, ep-voiture, ep-cone */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, R = window.Rel;
  if (!R) return;
  var C = T.C, nf = D.nf, LUM = R.LUM, TAU = D.TAU;
  function b(x) { return '<b>' + x + '</b>'; }
  function lent(v) { return Math.sqrt(Math.max(0, 1 - v * v)); }
  function deg(a) { return a * 180 / Math.PI; }
  function arc(S, r, a0, a1, coul, ep, tirets) { var xs = [], ys = [], k; for (k = 0; k <= 60; k++) { var a = a0 + (a1 - a0) * k / 60; xs.push(r * Math.sin(a)); ys.push(r * Math.cos(a)); } T.courbe(S, xs, ys, coul, ep, tirets); }   // angles comptés depuis la verticale

  /* ---------- le compteur cosmique ---------- */
  function Compteur(host) {
    var v = 0.6, x = 0, tau = 0, S = R.cad(host, [-1.45, 1.45, -0.16, 1.2], 'Une aiguille de longueur fixe, partagée entre l\'espace et le temps.', 520), S2 = T.cadre(host, 0.13, [0, 10, 0, 1.3], 'Une horloge qui se déplace et qui bat plus ou moins vite.', 520), info = T.infos(host, 'Vitesse dans l\'espace : <b>0,00 c</b>. Vitesse dans le temps : <b>0,00</b> seconde de sa montre par seconde de la nôtre.'), ctl = T.commandes(host);
    T.etq(S, 'temps propre', 0.04, 1.14, 's', C.doux); T.etq(S, 'espace', 1.42, -0.1, 'e', C.doux); var e1 = T.etq(S, '', 0, 0, null, C.rose), e2 = T.etq(S, '', 0, 0, 'e', C.bleu);
    function dessiner() {
      T.effacer(S); T.effacer(S2); var w = lent(v), k;
      arc(S, 1, -TAU / 4, TAU / 4, '#CBD5E1', 2); for (k = -9; k <= 9; k++) { var a = k * TAU / 36; T.trait(S, 0.97 * Math.sin(a), 0.97 * Math.cos(a), 1.03 * Math.sin(a), 1.03 * Math.cos(a), C.gris, 1.4); }
      T.trait(S, -1.4, 0, 1.4, 0, C.gris, 1.2); T.trait(S, 0, 0, 0, 1.18, C.gris, 1.2);
      T.trait(S, v, w, v, 0, C.gris, 1.3, [3, 4]); T.trait(S, v, w, 0, w, C.gris, 1.3, [3, 4]); T.trait(S, 0, 0, v, 0, 'rgba(151,14,83,.45)', 9); T.trait(S, 0, 0, 0, w, 'rgba(11,79,124,.45)', 9); T.fleche(S, 0, 0, v, w, Math.abs(v) > 0.999 ? '#C98A1B' : C.encre, 4, 14); T.rond(S, 0, 0, 6, C.encre, '#fff');
      e1.texte(b(nf(Math.abs(v), 2))); e1.pose(v / 2, -0.09); e1.voir(Math.abs(v) > 0.12); e2.texte(b(nf(w, 2))); e2.pose(v >= 0 ? -0.05 : 0.05, w / 2, v >= 0 ? 'e' : 's'); e2.voir(w > 0.12);
      T.trait(S2, 0, 0.1, 10, 0.1, C.gris, 1.2); for (k = 0; k <= 10; k++) T.trait(S2, k, 0.1, k, 0.22, C.gris, 1.2); R.horloge(S2, 0.6 + ((x % 8.8) + 8.8) % 8.8, 0.72, S2.H * 0.4, tau, 4, Math.abs(v) > 0.999 ? '#C98A1B' : C.rose);
      info.innerHTML = 'Vitesse dans l\'espace : ' + b(nf(Math.abs(v), 2) + ' <i>c</i>') + '. Vitesse dans le temps : ' + b(nf(w, 2)) + ' seconde de sa montre par seconde de la nôtre.';
    }
    var sl = D.slider(ctl, 'part de la vitesse détournée vers l\'espace', -1, 1, 0.01, v, function (y) { return (y < -0.001 ? '−' : '') + nf(Math.abs(y), 2) + ' c'; }, function (y) { v = y; dessiner(); });
    function vers(X, Y) { v = Math.sin(D.clamp(Math.atan2(X, Math.max(0, Y)), -TAU / 4, TAU / 4)); if (Math.abs(v) > 0.995) v = v > 0 ? 1 : -1; if (Math.abs(v) < 0.02) v = 0; sl.set(v); dessiner(); }
    T.glisser(S, function (X, Y) { vers(X, Y); }, vers); S.cv.style.touchAction = 'none';
    T.animer(host, function (dt) { x += 2.2 * v * dt; tau += lent(v) * dt; dessiner(); }, T.boutons(ctl)); dessiner(); T.suivre([S, S2], dessiner);
  }

  /* ---------- le même départ, sur les deux dessins ---------- */
  function Deux(host) {
    var v = 0.6, t = 0, V = [0, 0.3, 0.6, 0.8, 0.95, 1], z = T.duo(host), A = R.cad(z[0], [-0.5, 5.7, -0.6, 5.6], 'Diagramme de Minkowski : espace et temps de l\'observateur.', 330), B = R.cad(z[1], [-0.5, 5.7, -0.6, 5.6], 'Diagramme d\'Epstein : espace et temps propre de chacun.', 330), info = T.infos(host, 'Pour nous, <b>0,0</b> s ont passé. Ce voyageur a parcouru <b>0,0</b> et vieilli de <b>0,0</b> s. 0,0² + 0,0² = <b>00,0</b> = 0,0²'), ctl = T.commandes(host);
    T.sous(z[0], 'Minkowski'); T.sous(z[1], 'Epstein'); T.etq(A, 'notre temps', 0.12, 5.4, 's', C.doux); T.etq(B, 'temps propre', 0.12, 5.4, 's', C.doux);[A, B].forEach(function (S) { T.etq(S, 'espace', 5.65, -0.32, 'e', C.doux); });
    function dessiner() {
      T.effacer(A); T.effacer(B); var u = Math.min(t, 5), k, w = lent(v);
      [A, B].forEach(function (S) { R.quadrillage(S, 0, 5, 0, 5); T.trait(S, 0, 0, 5.7, 0, C.gris, 1.3); T.trait(S, 0, 0, 0, 5.6, C.gris, 1.3); });
      T.trait(A, 0, u, u, u, C.vert, 2, [6, 4]); arc(B, u, 0, TAU / 4, C.vert, 2, [6, 4]);
      V.forEach(function (q) { var c = q === 1 ? LUM : '#C3CCD8'; T.trait(A, 0, 0, q * u, u, c, 2); T.trait(B, 0, 0, q * u, lent(q) * u, c, 2); T.rond(A, q * u, u, 4, c, '#fff'); T.rond(B, q * u, lent(q) * u, 4, c, '#fff'); });
      T.trait(A, 0, 0, v * u, u, C.rose, 3.6); T.trait(B, 0, 0, v * u, w * u, C.rose, 3.6);
      for (k = 1; k <= w * u + 1e-6; k++) { T.rond(A, v * k / w, k / w, 4.5, '#fff', C.rose); T.rond(B, v * k / w, k, 4.5, '#fff', C.rose); }
      T.rond(A, v * u, u, 7, C.rose, '#fff'); T.rond(B, v * u, w * u, 7, C.rose, '#fff'); T.trait(B, v * u, w * u, 0, w * u, C.bleu, 1.3, [3, 4]);
      info.innerHTML = 'Pour nous, ' + b(nf(u, 1)) + ' s ont passé. Ce voyageur a parcouru ' + b(nf(v * u, 1)) + ' et vieilli de ' + b(nf(w * u, 1)) + ' s. ' + nf(v * u, 1) + '² + ' + nf(w * u, 1) + '² = ' + b(nf(u * u, 1)) + ' = ' + nf(u, 1) + '²';
    }
    D.slider(ctl, 'vitesse du voyageur', 0, 1, 0.01, v, R.txt, function (x) { v = x; dessiner(); });
    var an = T.animer(host, function (dt) { t += 1.1 * dt; if (t > 7) t = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) t = 5; dessiner(); T.suivre([A, B], dessiner);
  }

  /* ---------- une règle qui bascule : longueur contractée et montres décalées ---------- */
  function Regle(host) {
    var v = 0.6, t = 0, L = 4, S = R.cad(host, [-0.9, 8.1, -1, 5.8], 'Une fusée inclinée dans l\'espace et le temps propre ; son ombre sur l\'axe d\'espace est plus courte.', 500), info = T.infos(host, 'Longueur au repos : 4. Son ombre dans notre espace : <b>0,00</b>. La montre de queue avance de <b>0,00</b> sur celle de tête.'), ctl = T.commandes(host);
    T.etq(S, 'temps propre', 0.12, 5.55, 's', C.doux); T.etq(S, 'espace', 8.05, -0.75, 'e', C.doux); var eO = T.etq(S, '', 0, 0, null, C.rose), eQ = T.etq(S, 'queue', 0, 0, 'e', C.violet), eT = T.etq(S, 'tête', 0, 0, 's', C.violet);
    function dessiner() {
      T.effacer(S); var w = lent(v), u = Math.min(t, 4), xq = v * u, yq = L * v + w * u, xt = xq + L * w, yt = w * u, r = Math.max(11, S.W * 0.034), k, g = S.ctx;
      R.quadrillage(S, 0, 8, 0, 5); T.trait(S, -0.9, 0, 8.1, 0, C.gris, 1.4); T.trait(S, 0, -0.2, 0, 5.8, C.gris, 1.4);
      T.fleche(S, xq, yq, xq + 0.9 * v, yq + 0.9 * w, 'rgba(100,116,139,.6)', 2, 8); T.fleche(S, xt, yt, xt + 0.9 * v, yt + 0.9 * w, 'rgba(100,116,139,.6)', 2, 8);
      T.trait(S, 0, L * v, xq, yq, 'rgba(100,116,139,.35)', 2); T.trait(S, L * w, 0, xt, yt, 'rgba(100,116,139,.35)', 2);
      T.trait(S, xq, yq, xq, 0, C.gris, 1.2, [3, 4]); T.trait(S, xt, yt, xt, 0, C.gris, 1.2, [3, 4]); T.trait(S, xq, 0, xt, 0, 'rgba(151,14,83,.55)', 9); if (v > 0.05) T.trait(S, xt, yt, xq, yt, C.gris, 1.2, [3, 4]);
      T.trait(S, xq, yq, xt, yt, C.violet, Math.max(7, S.W * 0.02)); R.horloge(S, xq, yq, r, yq, 4, C.violet); R.horloge(S, xt, yt, r, yt, 4, C.violet);
      eO.texte('ombre : ' + b(nf(L * w, 2))); eO.pose((xq + xt) / 2, -0.4); eO.voir(true); eQ.pose(xq - 0.45, yq + 0.1); eQ.voir(xq > 0.6 || v < 0.02 ? xq > 0.6 : false); eT.pose(xt + 0.45, yt + 0.1);
      info.innerHTML = 'Longueur au repos : 4. Son ombre dans notre espace : ' + b(nf(L * w, 2)) + '. ' + (v < 0.005 ? 'Les deux montres sont d\'accord.' : 'La montre de queue avance de ' + b(nf(L * v, 2)) + ' sur celle de tête.');
    }
    D.slider(ctl, 'vitesse de la fusée', 0, 0.98, 0.01, v, R.txt, function (x) { v = x; dessiner(); });
    var an = T.animer(host, function (dt) { t += 0.9 * dt; if (t > 5.5) t = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) t = 1; dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- tourner la page : la symétrie entre deux observateurs ---------- */
  function Symetrie(host) {
    var v = 0.6, p = 0, cible = 0, S = R.cad(host, [-9.5, 9.5, -0.9, 11], 'Deux flèches de même longueur ; la verticale est le temps de celui qui observe.', 460), info = T.infos(host, 'Alice se croit immobile. Quand sa montre indique 10, elle estime que celle de Bob indique <b>00,0</b>.'), ctl = T.commandes(host), eA = T.etq(S, '<b>Alice</b>', 0, 0, null, C.bleu), eB = T.etq(S, '<b>Bob</b>', 0, 0, null, C.rose), eO = T.etq(S, '', 0, 0, 'e', C.vert);
    function dessiner() {
      T.effacer(S); var th = Math.asin(v), a = -p * th, c = th - p * th, w = lent(v), k; arc(S, 10, -TAU / 4, TAU / 4, '#D5DCE5', 1.6); T.trait(S, -9.5, 0, 9.5, 0, C.gris, 1.2); T.trait(S, 0, 0, 0, 11, C.gris, 1.2, [3, 4]);
      T.fleche(S, 0, 0, 10 * Math.sin(a), 10 * Math.cos(a), C.bleu, 4, 13); T.fleche(S, 0, 0, 10 * Math.sin(c), 10 * Math.cos(c), C.rose, 4, 13);
      for (k = 1; k < 10; k++) { T.rond(S, k * Math.sin(a), k * Math.cos(a), 3, '#fff', C.bleu); T.rond(S, k * Math.sin(c), k * Math.cos(c), 3, '#fff', C.rose); }
      eA.pose(10.6 * Math.sin(a) - 0.6, 10.55 * Math.cos(a), 'e'); eB.pose(10.6 * Math.sin(c) + 0.6, 10.55 * Math.cos(c), 's');
      var fin = p < 0.01 || p > 0.99; if (fin) { var q = p < 0.5 ? c : a, X = 10 * Math.sin(q); T.trait(S, X, 10 * w, 0, 10 * w, C.vert, 2, [6, 4]); T.rond(S, 0, 10 * w, 6, C.vert, '#fff'); eO.texte(b(nf(10 * w, 1))); eO.pose(p < 0.5 ? -0.4 : 0.4, 10 * w, p < 0.5 ? 'e' : 's'); } eO.voir(fin && v > 0.12);
      info.innerHTML = (cible < 0.5 ? 'Alice se croit immobile. Quand sa montre indique 10, elle estime que celle de Bob indique ' : 'Bob se croit immobile. Quand sa montre indique 10, il estime que celle d\'Alice indique ') + b(nf(10 * w, 1)) + '.';
    }
    T.choix(T.boutons(ctl), [[0, 'La page d\'Alice'], [1, 'La page de Bob']], 0, function (x) { cible = x; if (T.calme) { p = x; dessiner(); } else an.marche(true); });
    D.slider(ctl, 'vitesse relative', 0, 0.95, 0.01, v, R.txt, function (x) { v = x; dessiner(); });
    var an = T.animer(host, function (dt) { var d = cible - p; if (Math.abs(d) < 0.005) { p = cible; an.marche(false); } else p += d * Math.min(1, 5 * dt); dessiner(); }, null, false); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- les jumeaux, sur les deux dessins ---------- */
  function Jumeaux(host) {
    var v = 0.6, t = 0, z = T.duo(host), A = R.cad(z[0], [-1.9, 5.6, -0.6, 10.7], 'Minkowski : les jumeaux se retrouvent en un seul point.', 300), B = R.cad(z[1], [-1.9, 5.6, -0.6, 10.7], 'Epstein : deux chemins de même longueur, qui n\'arrivent pas à la même hauteur.', 300), info = T.infos(host, 'Les deux chemins d\'Epstein ont la même longueur, <b>00,0</b>. Bob a vieilli de <b>00,0</b> ans, Alice de <b>00,0</b> ans.'), ctl = T.commandes(host);
    T.sous(z[0], 'Minkowski'); T.sous(z[1], 'Epstein'); T.etq(A, 'temps de Bob', 0.2, 10.45, 's', C.doux); T.etq(B, 'temps propre', 0.2, 10.45, 's', C.doux);[A, B].forEach(function (S) { T.etq(S, 'espace', 5.5, -0.35, 'e', C.doux); T.etq(S, 'Bob', -0.25, 4, 'e', C.bleu); }); var a1 = T.etq(A, 'Alice', 0, 0, 's', C.rose), a2 = T.etq(B, 'Alice', 0, 0, 's', C.rose), eR = T.etq(B, '', 0, 0, 'e', C.vert);
    function dessiner() {
      T.effacer(A); T.effacer(B); var w = lent(v), u = Math.min(t, 10), k; function X(q) { return v * Math.min(q, 10 - q); }
      [A, B].forEach(function (S, n) { var f = n ? w : 1; R.quadrillage(S, 0, 5, 0, 10); T.trait(S, -0.3, 0, 5.6, 0, C.gris, 1.2); T.trait(S, 0, 0, X(5), 5 * f, '#E9CFDC', 2.4); T.trait(S, X(5), 5 * f, 0, 10 * f, '#E9CFDC', 2.4); T.trait(S, 0, 0, 0, 10, '#CBDCE8', 2.4);
        T.trait(S, 0, 0, 0, u, C.bleu, 4); T.trait(S, 0, 0, X(Math.min(u, 5)), Math.min(u, 5) * f, C.rose, 4); if (u > 5) T.trait(S, X(5), 5 * f, X(u), u * f, C.rose, 4);
        for (k = 1; k <= 10; k++) if (k <= u + 1e-6) T.rond(S, 0, k, 3.4, '#fff', C.bleu); for (k = 1; k <= w * u + 1e-6; k++) T.rond(S, X(k / w), n ? k : k / w, 3.4, '#fff', C.rose);
        T.rond(S, 0, u, 7, C.bleu, '#fff'); T.rond(S, X(u), u * f, 7, C.rose, '#fff'); });
      if (t >= 10 && v > 0.05) { T.trait(B, -0.55, 10 * w, -0.55, 10, C.vert, 4); eR.texte(b(nf(10 - 10 * w, 1))); eR.pose(-0.75, 5 + 5 * w); } eR.voir(t >= 10 && v > 0.05);
      a1.pose(X(5) + 0.25, 5); a2.pose(X(5) + 0.25, 5 * w);
      info.innerHTML = 'Les deux chemins d\'Epstein ont la même longueur, ' + b(nf(u, 1)) + '. Bob a vieilli de ' + b(nf(u, 1)) + ' ans, Alice de ' + b(nf(w * u, 1)) + ' ans.';
    }
    D.slider(ctl, 'vitesse d\'Alice', 0, 0.98, 0.01, v, R.txt, function (x) { v = x; dessiner(); });
    var an = T.animer(host, function (dt) { t += 1.9 * dt; if (t > 14) t = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) t = 10; dessiner(); T.suivre([A, B], dessiner);
  }

  /* ---------- deux lignes qui se croisent ne se rencontrent pas ---------- */
  function Croisement(host) {      // trois arrêts : le départ, Bob au croisement des lignes, la rencontre
    var v = 0.6, t = 0, d = 2, e = 0, continu = false, pause = 0, EPS = 1e-6, z = T.duo(host), A = R.cad(z[0], [-0.5, 5.2, -0.6, 5.4], 'Minkowski : le croisement des lignes est la rencontre.', 330), B = R.cad(z[1], [-0.5, 5.2, -0.6, 5.4], 'Epstein : le croisement des lignes n\'est pas la rencontre.', 330), info = T.infos(host, 'Chez Epstein, Bob franchit le point où les lignes se croisent. Alice est encore à la distance <b>0,0</b> de lui : <b>il ne s\'y passe rien</b>.'), ctl = T.commandes(host);
    T.sous(z[0], 'Minkowski'); T.sous(z[1], 'Epstein'); T.etq(A, 'notre temps', 0.12, 5.2, 's', C.doux); T.etq(B, 'temps propre', 0.12, 5.2, 's', C.doux);[A, B].forEach(function (S) { T.etq(S, 'espace', 5.1, -0.33, 'e', C.doux); T.etq(S, 'Bob', 1.85, 4.9, 'e', C.bleu); }); var a1 = T.etq(A, 'Alice', 0, 0, 's', C.rose), a2 = T.etq(B, 'Alice', 0, 0, 's', C.rose);
    function dessiner() {
      T.effacer(A); T.effacer(B); var w = lent(v), u = Math.min(t, 5), m = d / v;
      [A, B].forEach(function (S, n) { var f = n ? w : 1; R.quadrillage(S, 0, 5, 0, 5); T.trait(S, 0, 0, 5.2, 0, C.gris, 1.2); T.trait(S, 0, 0, 0, 5.4, C.gris, 1.2); T.trait(S, d, 0, d, 5, '#CBDCE8', 2.4); T.trait(S, 0, 0, 5 * v, 5 * f, '#E9CFDC', 2.4); T.trait(S, d, 0, d, u, C.bleu, 4); T.trait(S, 0, 0, u * v, u * f, C.rose, 4); });
      var bob = u >= m * w - EPS, vu = u >= m - EPS; if (bob && !vu) { T.rond(B, d, m * w, 13, 'rgba(184,104,10,.15)', C.ocre); [A, B].forEach(function (S, n) { T.trait(S, u * v, n ? u * w : u, d, u, C.ocre, 2, [4, 4]); }); }
      if (vu) { T.rond(A, d, m, 12, 'rgba(0,108,101,.25)', C.vert); T.rond(B, d, m, 12, 'rgba(0,108,101,.25)', C.vert); T.rond(B, d, m * w, 12, 'rgba(0,108,101,.25)', C.vert); T.trait(B, d + 0.0, m * w, d, m, C.vert, 2, [4, 4]); }
      T.rond(A, d, u, 6.5, C.bleu, '#fff'); T.rond(B, d, u, 6.5, C.bleu, '#fff'); T.rond(A, u * v, u, 6.5, C.rose, '#fff'); T.rond(B, u * v, u * w, 6.5, C.rose, '#fff');
      a1.pose(Math.min(4.1, 4.6 * v + 0.25), 4.45); a2.pose(Math.min(4.1, 4.6 * v + 0.2), 4.6 * w - 0.35);
      info.innerHTML = bob && !vu ? 'Chez Epstein, Bob ' + (u > m * w + 0.02 ? 'a franchi' : 'franchit') + ' le point où les lignes se croisent. Alice est encore à la distance ' + b(nf(d - u * v, 1)) + ' de lui : <b>il ne s\'y passe rien</b>.' : vu ? '<b>Alice passe devant Bob.</b> Un seul point chez Minkowski, mais deux points chez Epstein, à des hauteurs différentes.' : 'Bob est immobile à la distance 2. Alice vient vers lui.';
      bP.disabled = t < EPS; bS.textContent = vu ? '↺ Recommencer' : 'Étape suivante ›'; bC.textContent = continu ? '❚❚ Pause' : '▶ En continu';
    }
    function arrets() { return [0, d / v * lent(v), d / v]; }
    function aller(k) { continu = false; e = k; if (T.calme || k === 0) { t = arrets()[k]; an.marche(false); dessiner(); } else an.marche(true); }
    function pas(dt) {
      var q = arrets(), k, t0 = t;
      if (!continu) { t += D.clamp(q[e] - t, -3 * dt, dt); if (Math.abs(q[e] - t) < EPS) { t = q[e]; an.marche(false); } }
      else if (pause > 0) pause -= dt;
      else { t += 0.8 * dt; for (k = 1; k < 3; k++) if (t0 < q[k] - EPS && t >= q[k] - EPS) { t = q[k]; pause = 2.5; } if (t > 6) { t = 0; pause = 1; } }
      dessiner();
    }
    var bts = T.boutons(ctl), bP = D.bouton(bts, '‹ Étape précédente', function () { var q = arrets(), k = 2; while (k > 0 && q[k] > t - EPS) k--; aller(k); }), bS = D.bouton(bts, '', function () { var q = arrets(), k = 0; while (k < 3 && q[k] < t + EPS) k++; aller(k % 3); }), bC = D.bouton(bts, '', function () { continu = !continu; e = null; pause = 0; an.marche(continu); dessiner(); });
    D.slider(ctl, 'vitesse d\'Alice', 0.45, 0.95, 0.01, v, R.txt, function (x) { v = x; if (e !== null && !an.anime) t = arrets()[e]; dessiner(); });
    var an = T.animer(host, pas, null, false); dessiner(); T.suivre([A, B], dessiner);
  }

  /* ---------- trois observateurs : les angles ne s'ajoutent pas ---------- */
  function Trois(host) {
    var v = 0.6, w = 0.6, S = R.cad(host, [-1.35, 1.35, -0.12, 1.16], 'Deux fusées parties en sens contraires, et l\'angle entre leurs flèches.', 470), info = T.infos(host, 'Angle entre les deux flèches : <b>000°</b>. En tournant la page, on prédirait une vitesse relative de <b>0,00 c</b>.<br>La vraie valeur est <b>0,00 c</b>. L\'une remonterait même le temps de l\'autre !'), ctl = T.commandes(host);
    var e1 = T.etq(S, 'fusée A', 0, 0, 'e', C.rose), e2 = T.etq(S, 'fusée B', 0, 0, 's', C.violet), eA = T.etq(S, '', 0, 0.42, null, C.vert); T.etq(S, 'nous', 0.04, 1.11, 's', C.bleu);
    function dessiner() {
      T.effacer(S); var a = Math.asin(v), c = Math.asin(w), s = a + c, vr = (v + w) / (1 + v * w); arc(S, 1, -TAU / 4, TAU / 4, '#CBD5E1', 2); T.trait(S, -1.35, 0, 1.35, 0, C.gris, 1.2); T.fleche(S, 0, 0, 0, 1, 'rgba(11,79,124,.45)', 2.4, 10);
      arc(S, 0.32, -a, c, C.vert, 3); T.fleche(S, 0, 0, -v, lent(v), C.rose, 4, 13); T.fleche(S, 0, 0, w, lent(w), C.violet, 4, 13);
      e1.pose(-v * 1.03 - 0.03, lent(v) * 1.04 + 0.02); e2.pose(w * 1.03 + 0.03, lent(w) * 1.04 + 0.02); eA.texte(b(nf(deg(s), 0) + '°')); eA.pose(0.42 * Math.sin((c - a) / 2) + 0.07, 0.42 * Math.cos((c - a) / 2));
      info.innerHTML = 'Angle entre les deux flèches : ' + b(nf(deg(s), 0) + '°') + '. ' + (s > TAU / 4 + 0.01 ? 'En tournant la page, <b>l\'une reculerait dans le temps</b> de l\'autre !' : 'En tournant la page, on prédirait une vitesse relative de ' + b(nf(Math.sin(s), 2) + ' <i>c</i>') + '.') + '<br>La vraie valeur est ' + b(nf(vr, 2) + ' <i>c</i>') + '.';
    }
    var g = T.grille(ctl); D.slider(g, 'vitesse de A, vers la gauche', 0, 0.95, 0.01, v, R.txt, function (x) { v = x; dessiner(); }); D.slider(g, 'vitesse de B, vers la droite', 0, 0.95, 0.01, w, R.txt, function (x) { w = x; dessiner(); });
    dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- deux fourmis de même vitesse : pourquoi un cône ----------
     Un tour = un an. La fourmi du bas perd la fraction f du temps : sa piste est 1/(1 − f) fois plus longue. */
  function fourmi(c, X, Y, ang, h, coul, a) {      // en pixels ; h : longueur du corps, ang : direction de la tête
    var k; c.save(); c.globalAlpha = a; c.translate(X, Y); c.rotate(ang); c.strokeStyle = c.fillStyle = coul; c.lineWidth = Math.max(1.1, h / 16);
    for (k = -1; k <= 1; k++) { c.beginPath(); c.moveTo((k * 0.2 - 0.05) * h, -0.36 * h); c.lineTo(k * 0.08 * h, 0); c.lineTo((k * 0.2 - 0.05) * h, 0.36 * h); c.stroke(); }
    c.beginPath(); c.moveTo(0.58 * h, -0.2 * h); c.lineTo(0.34 * h, 0); c.lineTo(0.58 * h, 0.2 * h); c.stroke();
    [[-0.32, 0.24, 0.17], [0, 0.14, 0.11], [0.29, 0.14, 0.13]].forEach(function (q) { c.beginPath(); c.ellipse(q[0] * h, 0, q[1] * h, q[2] * h, 0, 0, TAU); c.fill(); }); c.restore();
  }
  function Fourmis(host) {
    var f = 0.25, s = 0, N = 4, R0 = 0.95, H = 2.3, z = T.duo(host), A = R.cad(z[0], [-2.75, 2.75, -1.95, 1.75], 'Deux fourmis tournent à la même vitesse autour d\'une surface évasée vers le bas.', 380), B = R.cad(z[1], [-1.3, 4.75, -1.75, 1.85], 'Les deux pistes déroulées : même chemin parcouru, mais des années plus longues en bas.', 380), info = T.infos(host, 'Même chemin parcouru, mais <b>0,0</b> ans au grenier et <b>0,0</b> ans à la cave.<br>La piste du bas est plus longue : la fourmi du bas <b>prend du retard</b>.'), ctl = T.commandes(host);
    T.sous(z[0], 'les pistes, enroulées'); T.sous(z[1], 'les pistes, déroulées'); T.etq(A, 'grenier', -1.25, 1.35, 'e', C.bleu); var eC = T.etq(A, 'cave', 0, 0, 'e', C.rose), nb = [[], []], k;
    T.etq(B, 'grenier', -0.42, 0.95, 'e', C.bleu); T.etq(B, 'cave', -0.42, -0.6, 'e', C.rose);
    [0, 1].forEach(function (n) { for (k = 1; k <= N; k++) nb[n].push(T.etq(B, k + (k > 1 ? ' ans' : ' an'), 0, 0, null, n ? C.rose : C.bleu)); });
    function pt(u, psi) { var r1 = R0 / (1 - f), r = R0 + (r1 - R0) * u, h = Math.sqrt(H * H - (r1 - R0) * (r1 - R0)); return [r * Math.sin(psi), 1.2 - h * u - 0.28 * r * Math.cos(psi), Math.cos(psi) >= 0]; }
    function anneau(u, coul, ep) { var c = A.ctx, k, p = pt(u, 0), q; for (k = 1; k <= 72; k++) { q = pt(u, TAU * k / 72); c.globalAlpha = p[2] && q[2] ? 1 : 0.28; T.trait(A, p[0], p[1], q[0], q[1], coul, ep); p = q; } c.globalAlpha = 1; }
    function marche(u, psi, coul) { var p = pt(u, psi), q = pt(u, psi + 0.02); fourmi(A.ctx, A.px(p[0]), A.py(p[1]), Math.atan2(A.py(q[1]) - A.py(p[1]), A.px(q[0]) - A.px(p[0])), Math.max(20, A.W * 0.075), coul, p[2] ? 1 : 0.35); }
    function dessiner() {
      T.effacer(A); T.effacer(B); var u = Math.min(s, N), a = [u, u * (1 - f)], c = A.ctx, k, p, q;
      for (k = 0; k < 12; k++) { p = pt(0, TAU * k / 12); q = pt(1, TAU * k / 12); c.globalAlpha = p[2] ? 1 : 0.35; T.trait(A, p[0], p[1], q[0], q[1], k ? '#D5DEE8' : C.encre, k ? 1 : 2.2); } c.globalAlpha = 1;
      anneau(0, C.bleu, 3); anneau(1, C.rose, 3); p = pt(1, -TAU / 4); eC.pose(p[0] - 0.12, p[1] - 0.32);
      marche(0, TAU * a[0], C.bleu); marche(1, TAU * a[1], C.rose);
      [[0.95, 1, C.bleu], [-0.6, 1 / (1 - f), C.rose]].forEach(function (l, n) {
        T.trait(B, 0, l[0], 4.6, l[0], '#D5DEE8', 9); T.trait(B, 0, l[0], u, l[0], l[2], 3); T.trait(B, 0, l[0] - 0.22, 0, l[0] + 0.22, C.encre, 2.2);
        for (k = 1; k <= N; k++) { var x = k * l[1], v = x <= 4.5; if (v) T.trait(B, x, l[0] - 0.2, x, l[0] + 0.2, l[2], 2.4); nb[n][k - 1].voir(v); if (v) { nb[n][k - 1].pose(x, l[0] - 0.45); nb[n][k - 1].e.style.opacity = x <= u + 1e-6 ? 1 : 0.4; } }
      });
      T.trait(B, u, 0.24, u, -0.34, C.vert, 1.8, [4, 4]); fourmi(B.ctx, B.px(u), B.py(0.95), 0, Math.max(20, B.W * 0.075), C.bleu, 1); fourmi(B.ctx, B.px(u), B.py(-0.6), 0, Math.max(20, B.W * 0.075), C.rose, 1);
      info.innerHTML = 'Même chemin parcouru' + (f < 0.005 ? ' : ' : ', mais ') + b(nf(a[0], 1)) + ' ans au grenier et ' + b(nf(a[1], 1)) + ' ans à la cave.<br>' + (f < 0.005 ? 'Les deux pistes sont égales : les fourmis restent <b>côte à côte</b>.' : 'La piste du bas est plus longue : la fourmi du bas <b>prend du retard</b>.');
    }
    D.slider(ctl, 'temps perdu à la cave', 0, 0.45, 0.01, f, function (x) { return x < 0.005 ? 'aucun' : nf(x * 100, 0) + ' %'; }, function (x) { f = x; dessiner(); });
    var an = T.animer(host, function (dt) { s += 0.3 * dt; if (s > N + 0.8) s = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) s = N; dessiner(); T.suivre([A, B], dessiner);
  }

  /* ---------- le cylindre et le cône, à plat (scène A) et enroulés (scène B) ----------
     À plat : profondeur d le long des rayons, temps le long des arcs de rayon ρ = 1/g + d.
     Enroulé : le tour fait C0 à la hauteur de départ, le demi-angle α du cône vérifie sin α = g C0 / 2π. */
  function nappe(A, B, g0) {
    var D0 = 0.7, H = 2.4, C0 = 7, o = { g: g0, H: H };
    o.plat = function (d, a) { if (o.g < 1e-4) return [a, -d]; var r0 = 1 / o.g, r = r0 + d; return [r * Math.sin(a * o.g), r0 - r * Math.cos(a * o.g)]; };   // a : longueur d'arc comptée à la hauteur d = 0
    o.inverse = function (X, Y) { if (o.g < 1e-4) return [-Y, X]; var r0 = 1 / o.g; return [Math.hypot(X, r0 - Y) - r0, Math.atan2(X, r0 - Y) / o.g]; };         // point du plan → (d, a)
    o.rond3 = function (d, a) { var sa = o.g * C0 / TAU, r = (o.g < 1e-4 ? C0 / TAU : (1 / o.g + d) * sa), psi = TAU * a / C0, zz = -d * Math.sqrt(1 - sa * sa); return [r * Math.sin(psi), zz - 0.28 * r * Math.cos(psi), Math.cos(psi) >= 0]; };
    o.ligneA = function (f, n, m, coul, ep, ti) { var xs = [], ys = [], k, q; for (k = 0; k <= n; k++) { q = f(m * k / n); xs.push(q[0]); ys.push(q[1]); } T.courbe(A, xs, ys, coul, ep, ti); };
    o.ligneB = function (f, n, m, coul, ep) { var k, q, p = null, c = B.ctx; for (k = 0; k <= n; k++) { q = f(m * k / n); if (p) { c.globalAlpha = q[2] && p[2] ? 1 : 0.22; T.trait(B, p[0], p[1], q[0], q[1], coul, ep); } p = q; } c.globalAlpha = 1; };
    o.duree = function (h) { return Math.min(8.2, o.g < 1e-4 ? 99 : Math.sqrt(2 * h / o.g + h * h)); };      // chemin droit pour descendre de h
    o.fond = function () {
      var k, m = 8.3; T.effacer(A); T.effacer(B);
      for (k = 0; k <= 8; k++) { var a0 = o.plat(-D0, k), a1 = o.plat(H, k); T.trait(A, a0[0], a0[1], a1[0], a1[1], '#E2E8F0', 1); }
      [-D0, 0.8, 1.6].forEach(function (d) { o.ligneA(function (a) { return o.plat(d, a); }, 40, m, '#E2E8F0', 1); });
      o.ligneA(function (a) { return o.plat(0, a); }, 40, m, '#BBD0E0', 2); o.ligneA(function (a) { return o.plat(H, a); }, 40, m, '#8A5A3B', 3.4);
      [-D0, 0, 0.8, 1.6].forEach(function (d) { o.ligneB(function (a) { return o.rond3(d, a); }, 72, C0, '#C3CFDB', 1.1); }); o.ligneB(function (a) { return o.rond3(H, a); }, 72, C0, '#8A5A3B', 3); for (k = 0; k < 14; k++) o.ligneB(function (d) { return o.rond3(d - D0, k * C0 / 14); }, 1, H + D0, '#D5DEE8', 1);
    };
    return o;
  }
  function pcent(x) { return x < 0.003 ? 'aucun' : nf(x * 100, 0) + ' %'; }

  /* ---------- une petite voiture sur le cône : les deux côtés roulent autant ---------- */
  function Voiture(host) {
    var s = 0, droit = true, L = 1.25, E = 0.4, z = T.duo(host), A = R.cad(z[0], [-0.9, 8.6, -3.2, 4.2], 'À plat : la voiture roule tout droit, ou braque pour suivre la piste courbe.', 380), B = R.cad(z[1], [-2.6, 2.6, -3.2, 1.6], 'La même voiture sur le cône.', 330), N = nappe(A, B, 0.09), info = T.infos(host, 'Pour rester à la même hauteur, il faut <b>braquer sans cesse vers le haut</b>.<br>Roues du haut : <b>0,0</b>. Roues du bas : <b>0,0</b>.'), ctl = T.commandes(host);
    T.sous(z[0], 'à plat'); T.sous(z[1], 'enroulé'); var eT = T.etq(A, 'même hauteur', 0, 0, 'e', C.doux), eS = T.etq(A, 'sol', 0, 0, 's', '#8A5A3B');
    function versB(p) { var q = N.inverse(p[0], p[1]); return N.rond3(q[0], q[1]); }
    function lieu(q, e) { if (droit) return [q, -e]; return N.plat(e, q); }                                         // côté e (positif vers le bas) après un chemin q
    function duree() { if (!droit || N.g < 1e-4) return 8.2; var r0 = 1 / N.g, a = r0 + N.H, c = r0 + E + 0.1; return Math.min(8.2, Math.sqrt(a * a - c * c) - 0.8 * L); }   // la roue avant du bas touche le sol
    function pave(x, y, th, x0, x1, y0, y1, fond, bord) {      // rectangle lié à la voiture, dessiné à plat et sur le cône
      var c = Math.cos(th), n = Math.sin(th), P = [], k; [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].forEach(function (p, i, t) { var q = t[(i + 1) % 4]; for (k = 0; k < 4; k++) { var X = p[0] + (q[0] - p[0]) * k / 4, Y = p[1] + (q[1] - p[1]) * k / 4; P.push([x + X * c - Y * n, y + X * n + Y * c]); } });
      R.poly(A, P, fond, bord, 1.2); var Q = P.map(versB); var mx = (x0 + x1) / 2, my = (y0 + y1) / 2, m = N.inverse(x + mx * c - my * n, y + mx * n + my * c); B.ctx.globalAlpha = N.rond3(m[0], m[1])[2] ? 1 : 0.3; R.poly(B, Q, fond, bord, 1.2); B.ctx.globalAlpha = 1;
    }
    function dessiner() {
      N.fond(); var u = Math.min(s, duree()), p = lieu(u, 0), th = droit ? 0 : u * N.g, br = droit || N.g < 0.003 ? 0 : 0.12 + 3 * N.g, c = Math.cos(th), n = Math.sin(th), q = N.plat(0, 5.2);
      [[-E, C.violet], [E, C.ocre]].forEach(function (r) { N.ligneA(function (l) { return lieu(l, r[0]); }, 60, u, r[1], 3); N.ligneB(function (l) { return versB(lieu(l, r[0])); }, 80, u, r[1], 3); });
      [[-E, C.violet], [E, C.ocre]].forEach(function (r) { pave(p[0], p[1], th, -0.17, 0.17, -r[0] - 0.09, -r[0] + 0.09, r[1]); var X = L * 0.62, Y = -r[0]; pave(p[0] + X * c - Y * n, p[1] + X * n + Y * c, th + br, -0.17, 0.17, -0.09, 0.09, r[1]); });
      pave(p[0], p[1], th, -0.3, L - 0.17, -0.3, 0.3, C.rose, '#fff'); pave(p[0], p[1], th, 0.42, 0.68, -0.23, 0.23, '#fff');
      eT.pose(q[0], q[1] + 0.5); eT.voir(N.g > 0.05 && droit); q = N.plat(N.H, 3); eS.pose(q[0], q[1] - 0.38);
      var hb = droit ? [u, u] : [u * (1 - N.g * E), u * (1 + N.g * E)], d = N.inverse(p[0], p[1])[0];
      info.innerHTML = (N.g < 0.003 ? 'Sur un cylindre, rouler droit suffit pour <b>rester à la même hauteur</b>.' : droit ? 'Volant droit, la voiture est descendue de ' + b(nf(d, 1)) + '.' : 'Pour rester à la même hauteur, il faut <b>braquer sans cesse vers le haut</b>.') + '<br>Roues du haut : ' + b(nf(hb[0], 1)) + '. Roues du bas : ' + b(nf(hb[1], 1)) + '.';
    }
    T.choix(T.boutons(ctl), [[true, 'Volant droit'], [false, 'Rester à la même hauteur']], true, function (x) { droit = x; s = an.anime ? 0 : 6; dessiner(); });
    D.slider(ctl, 'ralentissement du temps vers le bas', 0, 0.14, 0.005, N.g, pcent, function (x) { N.g = x; dessiner(); });
    var an = T.animer(host, function (dt) { s += 1.3 * dt; if (s > duree() + 2) s = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) s = 6; dessiner(); T.suivre([A, B], dessiner);
  }

  /* ---------- la pomme : une ligne droite sur le cône ---------- */
  function Cone(host) {
    var s = 0, z = T.duo(host), A = R.cad(z[0], [-0.5, 8.6, -3.2, 4.2], 'Le diagramme à plat : une ligne droite finit par rejoindre le sol, qui se courbe vers elle.', 380), B = R.cad(z[1], [-2.6, 2.6, -3.2, 1.6], 'Le même diagramme enroulé en cône.', 330), N = nappe(A, B, 0.09), info = T.infos(host, 'La pomme lâchée suit une ligne droite. Elle est descendue de <b>0,00</b>, sans qu\'aucune force ne la tire.'), ctl = T.commandes(host);
    T.sous(z[0], 'à plat'); T.sous(z[1], 'enroulé'); var eT = T.etq(A, 'branche', 0, 0, 's', C.bleu), eS = T.etq(A, 'sol', 0, 0, 's', '#8A5A3B'); T.etq(A, 'temps →', 0.1, 1.1, 's', C.doux);
    function chute(q) { return N.inverse(q, 0); }                    // chemin droit de longueur q → (d, a)
    function dessiner() {
      N.fond(); var u = Math.min(s, N.duree(N.H)), q, c = chute(u);
      N.ligneA(function (a) { return N.plat(0, a); }, 40, u, C.bleu, 3.4); T.trait(A, 0, 0, u, 0, C.rose, 3.4); q = N.plat(0, u); T.rond(A, q[0], q[1], 6.5, C.bleu, '#fff'); T.rond(A, u, 0, 7, C.rouge, '#fff'); T.rond(A, 0, 0, 4, C.encre, '#fff');
      q = N.plat(0, 4.4); eT.pose(q[0] - 0.2, q[1] + 0.45, 'e'); eT.voir(N.g > 0.03); q = N.plat(N.H, 3); eS.pose(q[0], q[1] - 0.38);
      N.ligneB(function (a) { return N.rond3(0, a); }, 80, u, C.bleu, 3.2); N.ligneB(function (l) { var p = chute(l); return N.rond3(p[0], p[1]); }, 80, u, C.rose, 3.4);
      q = N.rond3(0, u); T.rond(B, q[0], q[1], q[2] ? 6 : 4, q[2] ? C.bleu : '#A9C0D1', '#fff'); q = N.rond3(c[0], c[1]); T.rond(B, q[0], q[1], q[2] ? 7 : 4.5, q[2] ? C.rouge : '#E3B3B0', '#fff');
      info.innerHTML = N.g < 0.003 ? 'Sans gravité, le diagramme est un cylindre. La pomme lâchée <b>reste où elle est</b>.' : 'La pomme lâchée suit une ligne droite. Elle est descendue de ' + b(nf(c[0], 2)) + ', sans qu\'aucune force ne la tire.';
    }
    D.slider(ctl, 'ralentissement du temps vers le bas', 0, 0.14, 0.005, N.g, pcent, function (x) { N.g = x; dessiner(); });
    var an = T.animer(host, function (dt) { s += 1.5 * dt; if (s > N.duree(N.H) + 2.5) s = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) s = 9; dessiner(); T.suivre([A, B], dessiner);
  }

  T.poser({ 'ep-compteur': Compteur, 'ep-deux': Deux, 'ep-regle': Regle, 'ep-symetrie': Symetrie, 'ep-jumeaux': Jumeaux, 'ep-croisement': Croisement, 'ep-trois': Trois, 'ep-fourmis': Fourmis, 'ep-voiture': Voiture, 'ep-cone': Cone });
})();
