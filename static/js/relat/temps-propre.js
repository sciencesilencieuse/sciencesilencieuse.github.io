/* Relativité restreinte, diagrammes d'espace et de temps propre d'Epstein (physique/relatres/temps-propre). Nécessite outils.js.
   ep-compteur, ep-deux, ep-regle, ep-symetrie, ep-jumeaux, ep-croisement, ep-trois, ep-cone */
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
  function Croisement(host) {
    var v = 0.6, t = 0, d = 2, z = T.duo(host), A = R.cad(z[0], [-0.5, 5.2, -0.6, 5.4], 'Minkowski : le croisement des lignes est la rencontre.', 330), B = R.cad(z[1], [-0.5, 5.2, -0.6, 5.4], 'Epstein : le croisement des lignes n\'est pas la rencontre.', 330), info = T.infos(host, '<b>Alice passe devant Bob.</b> À gauche, un seul point. À droite, deux points à la même distance, à des hauteurs différentes.'), ctl = T.commandes(host);
    T.sous(z[0], 'Minkowski'); T.sous(z[1], 'Epstein'); T.etq(A, 'notre temps', 0.12, 5.2, 's', C.doux); T.etq(B, 'temps propre', 0.12, 5.2, 's', C.doux);[A, B].forEach(function (S) { T.etq(S, 'espace', 5.1, -0.33, 'e', C.doux); T.etq(S, 'Bob', 1.85, 4.9, 'e', C.bleu); }); var a1 = T.etq(A, 'Alice', 0, 0, 's', C.rose), a2 = T.etq(B, 'Alice', 0, 0, 's', C.rose);
    function dessiner() {
      T.effacer(A); T.effacer(B); var w = lent(v), u = Math.min(t, 5), m = d / v;
      [A, B].forEach(function (S, n) { var f = n ? w : 1; R.quadrillage(S, 0, 5, 0, 5); T.trait(S, 0, 0, 5.2, 0, C.gris, 1.2); T.trait(S, 0, 0, 0, 5.4, C.gris, 1.2); T.trait(S, d, 0, d, 5, '#CBDCE8', 2.4); T.trait(S, 0, 0, 5 * v, 5 * f, '#E9CFDC', 2.4); T.trait(S, d, 0, d, u, C.bleu, 4); T.trait(S, 0, 0, u * v, u * f, C.rose, 4); });
      if (t >= m) { T.rond(A, d, m, 12, 'rgba(0,108,101,.25)', C.vert); T.rond(B, d, m, 12, 'rgba(0,108,101,.25)', C.vert); T.rond(B, d, m * w, 12, 'rgba(0,108,101,.25)', C.vert); T.trait(B, d + 0.0, m * w, d, m, C.vert, 2, [4, 4]); }
      T.rond(A, d, u, 6.5, C.bleu, '#fff'); T.rond(B, d, u, 6.5, C.bleu, '#fff'); T.rond(A, u * v, u, 6.5, C.rose, '#fff'); T.rond(B, u * v, u * w, 6.5, C.rose, '#fff');
      a1.pose(Math.min(4.1, 4.6 * v + 0.25), 4.45); a2.pose(Math.min(4.1, 4.6 * v + 0.2), 4.6 * w - 0.35);
      info.innerHTML = u >= m * w && u < m - 0.02 ? 'À droite, Bob a déjà franchi le point où les lignes se croisent. Alice n\'est pas là : <b>rien ne s\'y passe</b>.' : t >= m ? '<b>Alice passe devant Bob.</b> À gauche, un seul point. À droite, deux points à la même distance, à des hauteurs différentes.' : 'Bob est immobile à la distance 2. Alice vient vers lui.';
    }
    D.slider(ctl, 'vitesse d\'Alice', 0.45, 0.95, 0.01, v, R.txt, function (x) { v = x; dessiner(); });
    var an = T.animer(host, function (dt) { t += 0.8 * dt; if (t > 7) t = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) t = 5; dessiner(); T.suivre([A, B], dessiner);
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

  /* ---------- le cylindre et le cône : pourquoi une pomme tombe ----------
     À plat : profondeur d le long des rayons, temps le long des arcs de rayon ρ = 1/g + d.
     Enroulé : le tour fait C0 à la hauteur de départ, le demi-angle α du cône vérifie sin α = g C0 / 2π. */
  function Cone(host) {
    var g = 0.09, s = 0, D0 = 0.7, H = 2.4, C0 = 7, z = T.duo(host), A = R.cad(z[0], [-0.5, 8.6, -3.2, 4.2], 'Le diagramme à plat : une ligne droite finit par rejoindre le sol, qui se courbe vers elle.', 380), B = R.cad(z[1], [-2.6, 2.6, -3.2, 1.6], 'Le même diagramme enroulé en cône.', 330), info = T.infos(host, 'La pomme lâchée suit une ligne droite. Elle est descendue de <b>0,00</b>, sans qu\'aucune force ne la tire.'), ctl = T.commandes(host);
    T.sous(z[0], 'à plat'); T.sous(z[1], 'enroulé'); var eT = T.etq(A, 'branche', 0, 0, 's', C.bleu), eS = T.etq(A, 'sol', 0, 0, 's', '#8A5A3B'), eC = T.etq(A, 'temps →', 0.1, 1.1, 's', C.doux);
    function plat(d, a) { if (g < 1e-4) return [a, -d]; var r0 = 1 / g, r = r0 + d; return [r * Math.sin(a * g), r0 - r * Math.cos(a * g)]; }   // a : longueur d'arc comptée à la hauteur d = 0
    function chute(q) { if (g < 1e-4) return [0, q]; var r0 = 1 / g; return [Math.hypot(r0, q) - r0, Math.atan2(q, r0) / g]; }                    // chemin droit de longueur q → (d, a)
    function rond3(d, a) { var sa = g * C0 / TAU, r = (g < 1e-4 ? C0 / TAU : (1 / g + d) * sa), psi = TAU * a / C0, zz = -d * Math.sqrt(1 - sa * sa); return [r * Math.sin(psi), zz - 0.28 * r * Math.cos(psi), Math.cos(psi) >= 0]; }
    function ligneA(f, n, m, coul, ep, ti) { var xs = [], ys = [], k, q; for (k = 0; k <= n; k++) { q = f(m * k / n); xs.push(q[0]); ys.push(q[1]); } T.courbe(A, xs, ys, coul, ep, ti); }
    function ligneB(f, n, m, coul, ep) { var k, q, p = null, c = B.ctx; for (k = 0; k <= n; k++) { q = f(m * k / n); if (p) { c.globalAlpha = q[2] && p[2] ? 1 : 0.22; T.trait(B, p[0], p[1], q[0], q[1], coul, ep); } p = q; } c.globalAlpha = 1; }
    function fin() { return Math.min(8.2, g < 1e-4 ? 99 : Math.sqrt(2 * H / g + H * H)); }
    function dessiner() {
      T.effacer(A); T.effacer(B); var u = Math.min(s, fin()), k, q, c, m = 8.3;
      for (k = 0; k <= 8; k++) { var a0 = plat(-D0, k), a1 = plat(H, k); T.trait(A, a0[0], a0[1], a1[0], a1[1], '#E2E8F0', 1); }
      [-D0, 0.8, 1.6].forEach(function (d) { ligneA(function (a) { return plat(d, a); }, 40, m, '#E2E8F0', 1); });
      ligneA(function (a) { return plat(0, a); }, 40, m, '#BBD0E0', 2); ligneA(function (a) { return plat(H, a); }, 40, m, '#8A5A3B', 3.4);
      ligneA(function (a) { return plat(0, a); }, 40, u, C.bleu, 3.4); T.trait(A, 0, 0, u, 0, C.rose, 3.4); q = plat(0, u); T.rond(A, q[0], q[1], 6.5, C.bleu, '#fff'); T.rond(A, u, 0, 7, C.rouge, '#fff'); T.rond(A, 0, 0, 4, C.encre, '#fff');
      eT.pose(plat(0, 4.4)[0] - 0.2, plat(0, 4.4)[1] + 0.45, 'e'); eT.voir(g > 0.03); eS.pose(plat(H, 3)[0], plat(H, 3)[1] - 0.38);
      [-D0, 0, 0.8, 1.6].forEach(function (d) { ligneB(function (a) { return rond3(d, a); }, 72, C0, '#C3CFDB', 1.1); }); ligneB(function (a) { return rond3(H, a); }, 72, C0, '#8A5A3B', 3); for (k = 0; k < 14; k++) ligneB(function (d) { return rond3(d - D0, k * C0 / 14); }, 1, H + D0, '#D5DEE8', 1);
      ligneB(function (a) { return rond3(0, a); }, 80, u, C.bleu, 3.2); ligneB(function (l) { var p = chute(l); return rond3(p[0], p[1]); }, 80, u, C.rose, 3.4);
      q = rond3(0, u); T.rond(B, q[0], q[1], q[2] ? 6 : 4, q[2] ? C.bleu : '#A9C0D1', '#fff'); c = chute(u); q = rond3(c[0], c[1]); T.rond(B, q[0], q[1], q[2] ? 7 : 4.5, q[2] ? C.rouge : '#E3B3B0', '#fff');
      info.innerHTML = g < 0.003 ? 'Sans gravité, le diagramme est un cylindre. La pomme lâchée <b>reste où elle est</b>.' : 'La pomme lâchée suit une ligne droite. Elle est descendue de ' + b(nf(c[0], 2)) + ', sans qu\'aucune force ne la tire.';
    }
    D.slider(ctl, 'ralentissement du temps vers le bas', 0, 0.14, 0.005, g, function (x) { return x < 0.003 ? 'aucun' : nf(x * 100, 0) + ' %'; }, function (x) { g = x; dessiner(); });
    var an = T.animer(host, function (dt) { s += 1.5 * dt; if (s > fin() + 2.5) s = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) s = 9; dessiner(); T.suivre([A, B], dessiner);
  }

  T.poser({ 'ep-compteur': Compteur, 'ep-deux': Deux, 'ep-regle': Regle, 'ep-symetrie': Symetrie, 'ep-jumeaux': Jumeaux, 'ep-croisement': Croisement, 'ep-trois': Trois, 'ep-cone': Cone });
})();
