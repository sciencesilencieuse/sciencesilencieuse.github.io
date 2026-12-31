/* Relativité restreinte, diagrammes d'espace et de temps propre d'Epstein (physique/relatres/temps-propre). Nécessite outils.js.
   ep-compteur, ep-deux, ep-regle, ep-symetrie, ep-jumeaux, ep-croisement, ep-message, ep-temoins, ep-trois, ep-lumiere, ep-fusee, ep-fourmis, ep-voiture, ep-cone, ep-sol, ep-puits, ep-bosse, ep-mercure, ep-horizon */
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

  /* ---------- lecture par étapes ----------
     o.arrets() : les instants où l'on s'arrête (le premier est 0) ; o.fin : l'instant où la lecture continue reprend au début ;
     o.dessiner(t). Renvoie maj(), qui redessine, et recaler(), à appeler quand les arrêts changent. */
  var EPS = 1e-6;
  function etapes(host, ctl, o) {
    var t = 0, e = 0, continu = false, pause = 0, an = T.animer(host, pas, null, false), box = T.boutons(ctl);
    var bP = D.bouton(box, '‹ Étape précédente', function () { var q = o.arrets(), k = q.length - 1; while (k > 0 && q[k] > t - EPS) k--; aller(k); });
    var bS = D.bouton(box, '', function () { var q = o.arrets(), k = 0; while (k < q.length && q[k] < t + EPS) k++; aller(k % q.length); });
    var bC = D.bouton(box, '', function () { continu = !continu; e = null; pause = 0; an.marche(continu); maj(); });
    function maj() { var q = o.arrets(); o.dessiner(t); bP.disabled = t < EPS; bS.textContent = t >= q[q.length - 1] - EPS ? '↺ Recommencer' : 'Étape suivante ›'; bC.textContent = continu ? '❚❚ Pause' : '▶ En continu'; }
    function aller(k) { continu = false; e = k; if (T.calme || k === 0) { t = o.arrets()[k]; an.marche(false); maj(); } else an.marche(true); }
    function pas(dt) {
      var q = o.arrets(), k, t0 = t;
      if (!continu) { t += D.clamp(q[e] - t, -3 * dt, dt); if (Math.abs(q[e] - t) < EPS) { t = q[e]; an.marche(false); } }
      else if (pause > 0) pause -= dt;
      else { t += 0.8 * dt; for (k = 1; k < q.length; k++) if (t0 < q[k] - EPS && t >= q[k] - EPS) { t = q[k]; pause = 2.5; break; } if (t > o.fin) { t = 0; pause = 1; } }
      maj();
    }
    return { maj: maj, recaler: function () { if (e !== null && !an.anime) t = o.arrets()[e]; maj(); } };
  }

  /* ---------- deux lignes qui se croisent ne se rencontrent pas ---------- */
  function Croisement(host) {      // trois arrêts : le départ, Bob au croisement des lignes, la rencontre
    var v = 0.6, d = 2, z = T.duo(host), A = R.cad(z[0], [-0.5, 5.2, -0.6, 5.4], 'Minkowski : le croisement des lignes est la rencontre.', 330), B = R.cad(z[1], [-0.5, 5.2, -0.6, 5.4], 'Epstein : le croisement des lignes n\'est pas la rencontre.', 330), info = T.infos(host, 'Chez Epstein, Bob franchit le point où les lignes se croisent. Alice est encore à la distance <b>0,0</b> de lui : <b>il ne s\'y passe rien</b>.'), ctl = T.commandes(host);
    T.sous(z[0], 'Minkowski'); T.sous(z[1], 'Epstein'); T.etq(A, 'notre temps', 0.12, 5.2, 's', C.doux); T.etq(B, 'temps propre', 0.12, 5.2, 's', C.doux);[A, B].forEach(function (S) { T.etq(S, 'espace', 5.1, -0.33, 'e', C.doux); T.etq(S, 'Bob', 1.85, 4.9, 'e', C.bleu); }); var a1 = T.etq(A, 'Alice', 0, 0, 's', C.rose), a2 = T.etq(B, 'Alice', 0, 0, 's', C.rose);
    function dessiner(t) {
      T.effacer(A); T.effacer(B); var w = lent(v), u = Math.min(t, 5), m = d / v;
      [A, B].forEach(function (S, n) { var f = n ? w : 1; R.quadrillage(S, 0, 5, 0, 5); T.trait(S, 0, 0, 5.2, 0, C.gris, 1.2); T.trait(S, 0, 0, 0, 5.4, C.gris, 1.2); T.trait(S, d, 0, d, 5, '#CBDCE8', 2.4); T.trait(S, 0, 0, 5 * v, 5 * f, '#E9CFDC', 2.4); T.trait(S, d, 0, d, u, C.bleu, 4); T.trait(S, 0, 0, u * v, u * f, C.rose, 4); });
      var bob = u >= m * w - EPS, vu = u >= m - EPS; if (bob && !vu) { T.rond(B, d, m * w, 13, 'rgba(184,104,10,.15)', C.ocre); [A, B].forEach(function (S, n) { T.trait(S, u * v, n ? u * w : u, d, u, C.ocre, 2, [4, 4]); }); }
      if (vu) { T.rond(A, d, m, 12, 'rgba(0,108,101,.25)', C.vert); T.rond(B, d, m, 12, 'rgba(0,108,101,.25)', C.vert); T.rond(B, d, m * w, 12, 'rgba(0,108,101,.25)', C.vert); T.trait(B, d + 0.0, m * w, d, m, C.vert, 2, [4, 4]); }
      T.rond(A, d, u, 6.5, C.bleu, '#fff'); T.rond(B, d, u, 6.5, C.bleu, '#fff'); T.rond(A, u * v, u, 6.5, C.rose, '#fff'); T.rond(B, u * v, u * w, 6.5, C.rose, '#fff');
      a1.pose(Math.min(4.1, 4.6 * v + 0.25), 4.45); a2.pose(Math.min(4.1, 4.6 * v + 0.2), 4.6 * w - 0.35);
      info.innerHTML = bob && !vu ? 'Chez Epstein, Bob ' + (u > m * w + 0.02 ? 'a franchi' : 'franchit') + ' le point où les lignes se croisent. Alice est encore à la distance ' + b(nf(d - u * v, 1)) + ' de lui : <b>il ne s\'y passe rien</b>.' : vu ? '<b>Alice passe devant Bob.</b> Un seul point chez Minkowski, mais deux points chez Epstein, à des hauteurs différentes.' : 'Bob est immobile à la distance 2. Alice vient vers lui.';
    }
    var et = etapes(host, ctl, { arrets: function () { return [0, d / v * lent(v), d / v]; }, fin: 6, dessiner: dessiner });
    D.slider(ctl, 'vitesse d\'Alice', 0.45, 0.95, 0.01, v, R.txt, function (x) { v = x; et.recaler(); }); et.maj(); T.suivre([A, B], et.maj);
  }

  /* ---------- un message rattrape Alice : le problème le plus simple ----------
     La Terre émet à l'instant Q. Réception : t = Q/(1 − v). Sur le dessin d'Epstein, le message est horizontal, à la hauteur Q. */
  function Message(host) {
    var v = 0.6, Q = 2, M = 7, z = T.duo(host), A = R.cad(z[0], [-0.6, 7.3, -0.8, 7.6], 'Minkowski : le message et Alice se croisent là où Alice reçoit le message.', 340), B = R.cad(z[1], [-0.6, 7.3, -0.8, 7.6], 'Epstein : le message croise la ligne d\'Alice à un endroit où elle n\'est plus.', 340), info = T.infos(host, 'Chez Epstein, le message coupe la ligne d\'Alice à la distance <b>0,0</b>. Mais Alice n\'y est plus, elle est déjà à <b>0,0</b>. <b>Fausse réponse.</b>'), ctl = T.commandes(host);
    T.sous(z[0], 'Minkowski'); T.sous(z[1], 'Epstein'); T.etq(A, 'notre temps', 0.15, 7.35, 's', C.doux); T.etq(B, 'temps propre', 0.15, 7.35, 's', C.doux);
    var al = [], me = [], fx = T.etq(B, '✗', 0, 0, null, C.rouge); [A, B].forEach(function (S) { T.etq(S, 'espace', 7.2, -0.45, 'e', C.doux); al.push(T.etq(S, 'Alice', 0, 0, 's', C.rose)); me.push(T.etq(S, 'message', 0, 0, 's', C.ocre)); });
    function dessiner(t) {
      T.effacer(A); T.effacer(B); var w = lent(v), tr = Q / (1 - v), u = Math.min(t, M), xf = v * Q / w, tf = Q + xf, xm = D.clamp(t - Q, 0, tr - Q), parti = t >= Q - EPS, faux = t >= tf - EPS, recu = t >= tr - EPS;
      [A, B].forEach(function (S, n) {
        var f = n ? w : 1; R.quadrillage(S, 0, 7, 0, 7); T.trait(S, 0, 0, 7.3, 0, C.gris, 1.2); T.trait(S, 0, 0, 0, 7.5, C.gris, 1.2); T.trait(S, 0, 0, M * v, M * f, '#E9CFDC', 2.4);
        if (parti) { T.trait(S, 0, Q, xm, n ? Q : Q + xm, R.LUM, 4); T.rond(S, 0, Q, 5, '#fff', R.LUM); }
        T.trait(S, 0, 0, 0, u, C.bleu, 4); T.trait(S, 0, 0, u * v, u * f, C.rose, 4);
        if (n && faux) { T.rond(S, xf, Q, 12, 'rgba(179,38,30,.12)', C.rouge); }
        if (recu) { T.rond(S, v * tr, tr * f, 12, 'rgba(0,108,101,.25)', C.vert); if (n) { T.rond(S, v * tr, Q, 12, 'rgba(0,108,101,.25)', C.vert); T.trait(S, v * tr, Q, v * tr, tr * f, C.vert, 2, [4, 4]); } }
        T.rond(S, 0, u, 6.5, C.bleu, '#fff'); T.rond(S, u * v, u * f, 6.5, C.rose, '#fff'); if (parti) T.rond(S, xm, n ? Q : Q + xm, 6, R.LUM, '#fff');
        al[n].pose(Math.min(5.9, 6.4 * v + 0.35), 6.4 * f - 0.25); me[n].voir(parti); me[n].pose(n ? xm + 0.4 : 0.2, n ? Q : Q + 1.9);
      });
      fx.voir(faux); fx.pose(xf + 0.35, Q - 0.6);
      info.innerHTML = recu ? '<b>Alice reçoit le message</b> à la distance ' + b(nf(v * tr, 1)) + ', et sa montre indique ' + b(nf(w * tr, 1)) + ' ans. Chez Epstein, ils y arrivent à deux hauteurs différentes.' : faux ? 'Chez Epstein, le message coupe la ligne d\'Alice à la distance ' + b(nf(xf, 1)) + '. Mais Alice n\'y est plus, elle est déjà à ' + b(nf(v * t, 1)) + '. <b>Fausse réponse.</b>' : parti ? 'La Terre a 2 ans, le message part. <b>Quand Alice le recevra-t-elle&nbsp;?</b>' : 'Alice s\'éloigne à ' + b(nf(v, 2) + ' <i>c</i>') + '. Dans 2 ans, la Terre lui enverra un message.';
    }
    var et = etapes(host, ctl, { arrets: function () { var x = v * Q / lent(v); return [0, Q, Q + x, Q / (1 - v)]; }, fin: 8.5, dessiner: dessiner });
    D.slider(ctl, 'vitesse d\'Alice', 0.3, 0.7, 0.01, v, R.txt, function (x) { v = x; et.recaler(); }); et.maj(); T.suivre([A, B], et.maj);
  }

  /* ---------- où placer un éclair ? un évènement, autant de hauteurs que de témoins ---------- */
  function Temoins(host) {
    var v = 0.6, t = 0, X = 3, Y = 4, V = [-0.95, -0.8, -0.6, 0, 0.3, 0.6, 0.8, 0.95], z = T.duo(host), r = [-1.3, 7.3, -0.8, 5.4], A = R.cad(z[0], r, 'Minkowski : tous les témoins passent par le même point.', 360), B = R.cad(z[1], r, 'Epstein : chaque témoin place l\'éclair à une hauteur différente.', 360), info = T.infos(host, 'Pour ce témoin, l\'éclair tombe quand sa montre indique <b>0,00</b>. Chez Minkowski, le point n\'a pas bougé.'), ctl = T.commandes(host), eH = T.etq(B, '', 0, 0, 'e', C.rose);
    T.sous(z[0], 'Minkowski'); T.sous(z[1], 'Epstein'); T.etq(A, 'notre temps', 0.12, 5.15, 's', C.doux); T.etq(B, 'temps propre', 0.12, 5.15, 's', C.doux);[A, B].forEach(function (S) { T.etq(S, 'espace', 7.25, -0.45, 'e', C.doux); });
    function eclair(S, x, y, h) { var g = S.ctx, a = S.px(x), c = S.py(y); g.beginPath(); [[0.15, -1], [-0.32, 0.1], [0, 0.1], [-0.15, 1], [0.34, -0.2], [0.02, -0.2]].forEach(function (q, k) { g[k ? 'lineTo' : 'moveTo'](a + q[0] * h, c + q[1] * h); }); g.closePath(); g.fillStyle = R.LUM; g.fill(); g.strokeStyle = '#8A5F0A'; g.lineWidth = 1.2; g.stroke(); }
    function dessiner() {
      T.effacer(A); T.effacer(B); var u = Math.min(t, Y), w = lent(v), la = t >= Y - EPS;
      [A, B].forEach(function (S, n) {
        R.quadrillage(S, -1, 7, 0, 5); T.trait(S, -1.3, 0, 7.3, 0, C.gris, 1.2); T.trait(S, 0, 0, 0, 5.4, C.gris, 1.2);
        V.forEach(function (q) { var f = n ? lent(q) : 1; T.trait(S, X - q * Y, 0, X, Y * f, '#E4E9EF', 1.6); T.trait(S, X - q * Y, 0, X - q * (Y - u), u * f, '#C3CCD8', 2); T.rond(S, X - q * (Y - u), u * f, 4, '#A7B3C2', '#fff'); });
        var f = n ? w : 1; T.trait(S, X - v * Y, 0, X - v * (Y - u), u * f, C.rose, 4); T.rond(S, X - v * (Y - u), u * f, 6.5, C.rose, '#fff');
        if (la) { if (n) V.forEach(function (q) { S.ctx.globalAlpha = 0.4; eclair(S, X, Y * lent(q), 10); S.ctx.globalAlpha = 1; }); eclair(S, X, Y * f, 15); }
      });
      eH.voir(la); eH.texte(b(nf(Y * w, 1))); eH.pose(X - 0.35, Y * w + 0.02);
      info.innerHTML = la ? 'Pour ce témoin, l\'éclair tombe quand sa montre indique ' + b(nf(Y * w, 2)) + '. Chez Minkowski, le point n\'a pas bougé.' : 'Tous les témoins ont rendez-vous au même endroit, au même instant. L\'éclair y tombera.';
    }
    D.slider(ctl, 'vitesse du témoin', -0.95, 0.95, 0.01, v, function (x) { return (x < -0.001 ? '−' : '') + nf(Math.abs(x), 2) + ' c'; }, function (x) { v = x; dessiner(); });
    var an = T.animer(host, function (dt) { t += 1.1 * dt; if (t > 11) t = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) t = Y; dessiner(); T.suivre([A, B], dessiner);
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

  /* ---------- la lumière tombe, donc le bas du faisceau traîne ----------
     Le faisceau tourne autour d'un centre situé à 1/k sous la lampe ; ses fronts restent perpendiculaires au chemin. */
  function Lumiere(host) {
    var k = 0.09, t = 0, E = 1.4, L = 6.6, z = T.duo(host), A = R.cad(z[0], [-1.95, 7.4, -3.7, 1.3], 'Un large faisceau de lumière se courbe vers le bas ; son bord inférieur prend la corde.', 420), B = R.cad(z[1], [-2.1, 2.6, -2.5, 2.1], 'Une maison, avec une horloge au grenier et une horloge à la cave.', 270), info = T.infos(host, 'Dans le même temps, la lumière a parcouru <b>0,0</b> en haut et <b>0,0</b> en bas.<br>Or chacun, chez soi, mesure la même vitesse <i>c</i>. C\'est donc que <b>l\'horloge du bas retarde</b>.'), ctl = T.commandes(host);
    var h1 = T.etq(A, 'haut', 0, 0, 'e', C.violet), h2 = T.etq(A, 'bas', 0, 0, 'e', C.ocre); h1.pose(-0.95, E / 2 + 0.05); h2.pose(-0.95, -E / 2 - 0.05); T.etq(B, 'grenier', 1.05, 1.1, 's', C.violet); T.etq(B, 'cave', 0.62, -1.62, 's', C.ocre);
    function pt(e, s) { if (k < 1e-4) return [s, -e]; var r0 = 1 / k, r = r0 - e, a = s / (r0 + E / 2); return [r * Math.sin(a), r * Math.cos(a) - r0]; }      // e : écart vers le bas ; s : chemin du bord du haut
    function bord(e, s, coul, ep) { var xs = [], ys = [], i, q; for (i = 0; i <= 40; i++) { q = pt(e, s * i / 40); xs.push(q[0]); ys.push(q[1]); } T.courbe(A, xs, ys, coul, ep); }
    function dessiner() {
      T.effacer(A); T.effacer(B); var u = Math.min(t, L), q = (1 - k * E / 2) / (1 + k * E / 2), i, P = [], a, c, g = B.ctx;
      for (i = 0; i <= 40; i++) P.push(pt(-E / 2, u * i / 40)); for (i = 40; i >= 0; i--) P.push(pt(E / 2, u * i / 40)); R.poly(A, P, 'rgba(224,162,27,.22)');
      for (i = 0; i <= u + 1e-6; i += 0.6) { a = pt(-E / 2, i); c = pt(E / 2, i); T.trait(A, a[0], a[1], c[0], c[1], 'rgba(224,162,27,.75)', 1.6); }
      bord(-E / 2, u, C.violet, 3.4); bord(E / 2, u, C.ocre, 3.4); a = pt(-E / 2, u); c = pt(E / 2, u); T.trait(A, a[0], a[1], c[0], c[1], R.LUM, 5); T.rond(A, a[0], a[1], 5.5, C.violet, '#fff'); T.rond(A, c[0], c[1], 5.5, C.ocre, '#fff');
      R.poly(A, [[-0.8, -0.35], [-0.35, -0.35], [0, -E / 2 - 0.12], [0, E / 2 + 0.12], [-0.35, 0.35], [-0.8, 0.35]], C.encre);
      g.fillStyle = '#F1ECE4'; g.fillRect(0, B.py(-0.75), B.W, B.H); R.poly(B, [[-1.3, -0.75], [1.3, -0.75], [1.3, 0.05], [-1.3, 0.05]], '#FBF8F3', '#8A5A3B', 2); R.poly(B, [[-1.65, 0.05], [0, 1.95], [1.65, 0.05]], '#FBF8F3', '#8A5A3B', 2); R.poly(B, [[-1.3, -0.75], [1.3, -0.75], [1.3, -2.25], [-1.3, -2.25]], '#FFFFFF', '#8A5A3B', 2);
      var ry = B.W * 0.095; R.horloge(B, 0, 0.72, ry, u, L, C.violet); R.horloge(B, 0, -1.5, ry, u * q, L, C.ocre);
      info.innerHTML = 'Dans le même temps, la lumière a parcouru ' + b(nf(u, 1)) + ' en haut et ' + b(nf(u * q, 1)) + ' en bas.<br>' + (k < 0.003 ? 'Sans gravité, les deux bords avancent <b>de front</b>, et les horloges sont d\'accord.' : 'Or chacun, chez soi, mesure la même vitesse <i>c</i>. C\'est donc que <b>l\'horloge du bas retarde</b>.');
    }
    D.slider(ctl, 'gravité (énormément exagérée)', 0, 0.14, 0.005, k, function (x) { return x < 0.003 ? 'aucune' : nf(x * 100, 0); }, function (x) { k = x; dessiner(); });
    var an = T.animer(host, function (dt) { t += 1.1 * dt; if (t > L + 2.5) t = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) t = L; dessiner(); T.suivre([A, B], dessiner);
  }

  /* ---------- la fusée d'Einstein : des éclairs du plafond vers le plancher ----------
     Calcul exact (plancher et plafond à X et X + H de l'horizon de Rindler, X = 1/g, c = 1).
     L'éclair émis à l'heure k du plafond est reçu à l'heure X (k/(X + H) + ln(1 + H/X)) du plancher. */
  function Fusee(host) {
    var g = 0.1, t = 0, H = 2.4, FIN = 9.2, YH = 4, YB = 1.4, z = T.duo(host), A = R.cad(z[0], [-2.4, 2.4, -1.5, 7.1], 'Une fusée accélère vers le haut dans un ciel étoilé ; des éclairs descendent du plafond vers le plancher.', 232), B = R.cad(z[1], [-0.35, 7.55, 0, 5.4], 'Chaque éclair relie son départ, sur la ligne du plafond, à son arrivée, sur la ligne du plancher. Les arrivées sont plus serrées.', 480);
    z[0].parentNode.classList.add('duo-fusee'); T.sous(z[0], 'la fusée, vue de l\'extérieur'); T.sous(z[1], 'secondes écoulées depuis le premier éclair');
    var info = T.infos(host, ['Du premier au huitième éclair, il s\'écoule ' + b('0,00&nbsp;s') + ' au plafond, et seulement ' + b('0,00&nbsp;s') + ' au plancher.', 'La fusée n\'accélère pas. Les éclairs arrivent au rythme où ils partent, <b>un par seconde</b>.']), ctl = T.commandes(host), RANG = ['', 'deuxième', 'troisième', 'quatrième', 'cinquième', 'sixième', 'septième', 'huitième'], ETOILES = [], k0;
    T.etq(B, 'le plafond en envoie un toutes les ' + b('1,00&nbsp;s'), -0.1, 5, 's', C.violet); var e2 = T.etq(B, '', -0.1, 0.4, 's', C.ocre);
    for (k0 = 0; k0 < 46; k0++) ETOILES.push([hasard(k0), hasard(k0 + 71.3), 0.5 + 0.9 * hasard(k0 + 193.7)]);
    function hasard(k) { var v = Math.sin(12.9898 * k + 4.1) * 43758.5453; return v - Math.floor(v); }         // toujours les mêmes étoiles
    function haut(X, q) { return g < 1e-4 ? 0 : q * q / (Math.sqrt(X * X + q * q) + X); }                  // chemin parcouru à l'instant q
    function envoi(k) { return g < 1e-4 ? k : (1 / g + H) * Math.sinh(k / (1 / g + H)); }
    function recu(k) { if (g < 1e-4) return [k + H, k + H]; var X = 1 / g, m = X * (k / (X + H) + Math.log(1 + H / X)); return [m, X * Math.sinh(m / X)]; }   // [heure du plancher, instant vu de l'extérieur]
    function heure(X, q) { return g < 1e-4 ? q : X * Math.asinh(q / X); }                                     // montre posée à la distance X de l'horizon
    function forme(S, f, fond, bord, ep) { var c = S.ctx; c.beginPath(); f(c, function (x) { return S.px(x); }, function (y) { return S.py(y); }); c.closePath(); if (fond) { c.fillStyle = fond; c.fill(); } if (bord) { c.strokeStyle = bord; c.lineWidth = ep; c.stroke(); } }
    function degrade(S, y0, y1, c0, c1) { var d = S.ctx.createLinearGradient(0, S.py(y0), 0, S.py(y1)); d.addColorStop(0, c0); d.addColorStop(1, c1); return d; }
    function ciel() {
      var c = A.ctx; c.beginPath(); if (c.roundRect) c.roundRect(0, 0, A.W, A.H, 12); else c.rect(0, 0, A.W, A.H); c.fillStyle = degrade(A, 7.1, -1.5, '#14213D', '#3B5B87'); c.fill();
      c.fillStyle = '#fff'; ETOILES.forEach(function (e) { c.globalAlpha = 0.35 + 0.4 * e[2] / 1.4; c.beginPath(); c.arc(5 + e[0] * (A.W - 10), 5 + e[1] * (A.H - 10), e[2], 0, TAU); c.fill(); }); c.globalAlpha = 1;
    }
    function flamme(bas, w, f, coul) { forme(A, function (c, x, y) { c.moveTo(x(-w), y(bas)); c.quadraticCurveTo(x(-w), y(bas - 0.55 * f), x(0), y(bas - f)); c.quadraticCurveTo(x(w), y(bas - 0.55 * f), x(w), y(bas)); }, coul); }
    function vaisseau(bas, pl) {
      var l = 0.9, d = bas - 0.32;
      if (g > 1e-4) { var f = 0.3 + 5 * g + 0.08 * Math.sin(23 * t); flamme(d, 0.4, f, '#E9A13B'); flamme(d, 0.22, 0.6 * f, '#FCE9B8'); }
      [-1, 1].forEach(function (e) { forme(A, function (c, x, y) { c.moveTo(x(e * l), y(bas + 0.85)); c.quadraticCurveTo(x(e * (l + 0.5)), y(bas + 0.45), x(e * (l + 0.5)), y(bas - 0.4)); c.quadraticCurveTo(x(e * (l + 0.2)), y(bas - 0.12), x(e * l), y(bas - 0.1)); }, '#8FA3BC'); });
      forme(A, function (c, x, y) { c.moveTo(x(-0.5), y(bas)); c.lineTo(x(-0.42), y(d)); c.lineTo(x(0.42), y(d)); c.lineTo(x(0.5), y(bas)); }, '#64748B');
      forme(A, function (c, x, y) { c.moveTo(x(-l), y(pl)); c.quadraticCurveTo(x(-l), y(pl + 0.75), x(0), y(pl + 1.15)); c.quadraticCurveTo(x(l), y(pl + 0.75), x(l), y(pl)); }, '#CBD5E1');
      R.poly(A, [[-l, bas - 0.1], [l, bas - 0.1], [l, pl + 0.02], [-l, pl + 0.02]], '#F8FAFC'); T.rond(A, 0, pl + 0.5, A.W * 0.042, '#5B83B0', '#fff');
    }
    function dessiner() {
      T.effacer(A); T.effacer(B); ciel(); var u = Math.min(t, FIN), X = g < 1e-4 ? 1 : 1 / g, bas = haut(X, u), pl = H + haut(X + H, u), c = A.ctx, k, y, m, r = 1 / (1 + g * H), n2 = 0, l = 0.9, deb = recu(0)[0], eclat = 0, h = Math.max(9, A.W * 0.055), L = [];
      vaisseau(bas, pl);
      T.trait(B, 0, YH, 7.35, YH, '#E3DBF1', 8); T.trait(B, 0, YB, 7.35, YB, '#F3E3CC', 8);
      for (k = 0; k <= 7; k++) { T.rond(B, k, YH, 1.6, C.violet); T.rond(B, k, YB, 1.6, C.ocre); }
      for (k = 0; k <= 7; k++) {
        var te = envoi(k), q = recu(k), w = Math.min(1, (u - te) / (q[1] - te)); if (te > u + EPS) break; m = q[0] - deb;
        T.trait(B, k, YH, k + (m - k) * w, YH + (YB - YH) * w, w < 1 ? R.LUM : '#EBD49B', w < 1 ? 2.4 : 1.6); L.push([k, m, w]);
        if (w >= 1) { n2 = k; eclat = Math.max(eclat, 1 - (u - q[1]) / 0.35); }
        else { y = H + haut(X + H, te) - (u - te); var d = c.createLinearGradient(0, A.py(Math.min(pl, y + 0.75)), 0, A.py(y)); d.addColorStop(0, 'rgba(224,162,27,0)'); d.addColorStop(1, 'rgba(224,162,27,.5)'); R.poly(A, [[-l, y], [l, y], [l, Math.min(pl, y + 0.75)], [-l, Math.min(pl, y + 0.75)]], d); T.trait(A, -l, y, l, y, R.LUM, 3); }
      }
      L.forEach(function (q) { T.trait(B, q[0], YH - 0.2, q[0], YH + 0.2, C.violet, 4); if (q[2] >= 1) T.trait(B, q[1], YB - 0.2, q[1], YB + 0.2, C.ocre, 4); else T.rond(B, q[0] + (q[1] - q[0]) * q[2], YH + (YB - YH) * q[2], 5, R.LUM, '#fff'); });
      T.trait(A, -l, pl, l, pl, C.violet, 5); T.trait(A, -l, bas, l, bas, C.ocre, 5); if (eclat > 0) { c.globalAlpha = eclat; T.trait(A, -l, bas, l, bas, '#FFE08A', 7); c.globalAlpha = 1; }
      T.trait(A, l, pl, 1.85, pl, '#B9A5E0', 1.6); T.trait(A, l, bas, 1.85, bas, '#E0A867', 1.6); R.horloge(A, 1.85, pl, h, heure(X + H, u), 12, C.violet); R.horloge(A, 1.85, bas, h, heure(X, u), 12, C.ocre);
      if (L.length > 1) cote(0, 1, YH + 0.45, C.violet); if (n2 >= 1) cote(0, g < 1e-4 ? 1 : r, YB - 0.45, C.ocre);
      e2.texte('le plancher en reçoit un toutes les ' + b(nf(r, 2) + '&nbsp;s'));
      info.innerHTML = g < 0.003 ? 'La fusée n\'accélère pas. Les éclairs arrivent au rythme où ils partent, <b>un par seconde</b>.' : n2 < 1 ? 'Pendant que l\'éclair descend, <b>le plancher fonce à sa rencontre</b>.' : 'Du premier au ' + RANG[n2] + ' éclair, il s\'écoule ' + b(nf(n2, 2) + '&nbsp;s') + ' au plafond, et seulement ' + b(nf(n2 * r, 2) + '&nbsp;s') + ' au plancher.';
    }
    function cote(x0, x1, y, coul) { T.trait(B, x0, y, x1, y, coul, 1.6); T.trait(B, x0, y - 0.1, x0, y + 0.1, coul, 1.6); T.trait(B, x1, y - 0.1, x1, y + 0.1, coul, 1.6); }
    D.slider(ctl, 'accélération (énormément exagérée)', 0, 0.12, 0.005, g, function (x) { return x < 0.003 ? 'aucune' : nf(x * 100, 0); }, function (x) { g = x; dessiner(); });
    var an = T.animer(host, function (dt) { t += dt; if (t > FIN + 2) t = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) t = FIN; dessiner(); T.suivre([A, B], dessiner);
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

  /* ---------- la même chute, sol droit ou pomme droite ---------- */
  function Sol(host) {
    var s = 0, z = T.duo(host), r = [-0.7, 8.6, -3.6, 2.3], A = R.cad(z[0], r, 'Vu du sol : le sol est droit et la pomme suit une courbe.', 380), B = R.cad(z[1], r, 'Diagramme déroulé : la pomme va tout droit et le sol se courbe vers le haut.', 380), N = nappe(A, B, 0.09), info = T.infos(host, 'La pomme va tout droit, elle ne sent rien. <b>Le sol monte à sa rencontre</b>, et les sépare encore <b>0,00</b>.'), ctl = T.commandes(host);
    T.sous(z[0], 'vu du sol'); T.sous(z[1], 'déroulé'); T.etq(A, 'temps →', 0.1, 0.55, 's', C.doux); T.etq(B, 'temps →', 0.1, 0.55, 's', C.doux); T.etq(A, 'sol', 1.6, -3.15, 's', '#8A5A3B'); T.etq(B, 'sol', 1.6, -3.15, 's', '#8A5A3B'); T.etq(A, 'pomme', 3.2, 0.42, 's', C.rose); T.etq(B, 'pomme', 3.2, -0.42, 's', C.rose);
    function dessiner() {
      T.effacer(A); T.effacer(B); var u = Math.min(s, N.duree(N.H)), k, q = N.inverse(u, 0), xs = [], ys = [], g, h;
      [A, B].forEach(function (S, n) { function p(d, a) { return n ? N.plat(d, a) : [a, -d]; } var P = [], i, m = 7.6; for (i = 0; i <= 40; i++) P.push(p(N.H, m * i / 40)); for (i = 40; i >= 0; i--) P.push(p(N.H + 0.35, m * i / 40)); R.poly(S, P, '#E9DDD2'); for (i = 0; i <= 7; i++) { g = p(0, i); h = p(N.H, i); T.trait(S, g[0], g[1], h[0], h[1], '#E8EDF3', 1); } xs = []; ys = []; for (i = 0; i <= 40; i++) { g = p(N.H, m * i / 40); xs.push(g[0]); ys.push(g[1]); } T.courbe(S, xs, ys, '#8A5A3B', 3.6); });
      xs = []; ys = []; for (k = 0; k <= 50; k++) { g = N.inverse(u * k / 50, 0); xs.push(g[1]); ys.push(-g[0]); } T.courbe(A, xs, ys, C.rose, 3.6); T.trait(B, 0, 0, u, 0, C.rose, 3.6);
      g = N.plat(N.H, q[1]); h = N.plat(q[0], q[1]); if (N.H - q[0] > 0.15) { T.fleche(A, q[1], -q[0] - 0.1, q[1], -q[0] - 0.1 - 0.42 * Math.min(1, u / 2), C.rose, 2.4, 8); k = 0.7 * Math.min(1, u / 2) / Math.max(0.7, N.H - q[0]); if (k > 0.03) T.fleche(B, g[0], g[1], g[0] + (h[0] - g[0]) * k, g[1] + (h[1] - g[1]) * k, '#8A5A3B', 3, 9); }
      T.rond(A, q[1], -q[0], 7, C.rouge, '#fff'); T.rond(B, u, 0, 7, C.rouge, '#fff');
      info.innerHTML = u >= N.duree(N.H) - 1e-6 ? 'Sur les deux dessins, la pomme et le sol se touchent <b>au même instant</b>.' : 'La pomme va tout droit, elle ne sent rien. <b>Le sol monte à sa rencontre</b>. Il reste entre eux ' + b(nf(N.H - q[0], 2)) + '.';
    }
    var an = T.animer(host, function (dt) { s += 1.4 * dt; if (s > N.duree(N.H) + 2.5) s = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) s = 5; dessiner(); T.suivre([A, B], dessiner);
  }

  /* ---------- un puits à travers la Terre ----------
     Surface de révolution de rayon rho(x), x : longueur le long du puits. Dedans (|x| < a) une sphère de rayon Q, dehors un cornet
     en 1/|x| raccordé avec la même pente. Géodésiques : x'' = rho rho' psi'², rho² psi' constant ; la longueur du chemin est notre temps. */
  function Puits(host) {
    var Q = 1.9, a = 1, XM = 4.4, ra = Q * Math.cos(a / Q), pe = Math.sin(a / Q), rinf = ra - a * pe, e = 7, t = 0, S = T.cadre(host, 0.3, [-3.95, 3.95, -1.18, 1.18], 'La Terre percée d\'un puits, et trois billes.', 540), B = T.cadre(host, 0.56, [-3.95, 3.95, -2.05, 2.37], 'La surface d\'espace-temps du puits : un tonneau prolongé par deux cornets.', 540), info = T.infos(host, 'La bille rouge monte plus haut que la violette, mais va plus vite. <b>Elles reviennent ensemble au centre</b>, au bout de 42 minutes.'), ctl = T.commandes(host), TR, TV, Zx = [0], k;
    function rho(x) { x = Math.abs(x); return x < a ? Q * Math.cos(x / Q) : rinf + (ra - rinf) * a / x; }
    function pen(x) { var y = Math.abs(x), p = y < a ? -Math.sin(y / Q) : -(ra - rinf) * a / (y * y); return x < 0 ? -p : p; }
    for (k = 1; k <= 440; k++) { var q0 = pen((k - 0.5) / 100); Zx.push(Zx[k - 1] + 0.01 * Math.sqrt(1 - q0 * q0)); }
    function zed(x) { var y = Math.min(Math.abs(x), XM) * 100, i = Math.min(439, Math.floor(y)), v = Zx[i] + (Zx[i + 1] - Zx[i]) * (y - i); return x < 0 ? -v : v; }
    function chemin(beta) { var L = Q * Math.cos(beta), x = 0, v = Math.sin(beta), psi = 0, h = 0.01, o = [[0, 0]], n, r, w; function acc(y) { r = rho(y); w = L / (r * r); return r * pen(y) * w * w; } for (n = 0; n < 1500; n++) { v += 0.5 * h * acc(x); x += h * v; v += 0.5 * h * acc(x); r = rho(x); psi += h * L / (r * r); o.push([x, psi]); if (Math.abs(x) > XM) break; } return o; }
    function pt(x, psi) { var r = rho(x); return [zed(x) + 0.24 * r * Math.cos(psi), r * Math.sin(psi), Math.cos(psi) >= 0]; }
    function ligne(f, n, coul, ep) { var i, p = f(0), q, c = B.ctx; for (i = 1; i <= n; i++) { q = f(i / n); c.globalAlpha = p[2] && q[2] ? 1 : 0.22; T.trait(B, p[0], p[1], q[0], q[1], coul, ep); p = q; } c.globalAlpha = 1; }
    function trace(o, u, coul) { var n = Math.min(o.length - 1, Math.round(u * 100)), m = Math.max(1, Math.ceil(n / 4)); if (n > 0) ligne(function (w) { var q = o[Math.round(w * n)]; return pt(q[0], q[1]); }, m, coul, 3); var q = o[n], p = pt(q[0], q[1]); if (n < o.length - 1 || Math.abs(q[0]) < XM) { B.ctx.globalAlpha = p[2] ? 1 : 0.4; T.rond(B, p[0], p[1], 6.5, coul, '#fff'); B.ctx.globalAlpha = 1; } return q[0]; }
    T.etq(B, 'loin de la Terre', -3.9, -1.75, 's', C.doux); T.etq(B, 'dans la Terre', 0.1, 2.2, null, C.doux); T.etq(B, 'temps ↑', 3.9, 1.75, 'e', C.doux);
    function dessiner() {
      T.effacer(S); T.effacer(B); var g = S.ctx, rp = S.px(zed(a)) - S.px(0), i, x;
      g.beginPath(); g.arc(S.px(0), S.py(0), rp, 0, TAU); g.fillStyle = '#D9E6D3'; g.fill(); g.strokeStyle = '#7D9A6B'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#fff'; g.fillRect(S.px(0) - rp - 2, S.py(0) - 11, 2 * rp + 4, 22); T.trait(S, -3.9, 0, 3.9, 0, C.gris, 1, [2, 5]);
      for (x = -4; x <= 4.01; x += 0.5) (function (y) { ligne(function (w) { return pt(y, TAU * w - TAU / 2); }, 60, Math.abs(Math.abs(y) - a) < 0.01 ? '#7D9A6B' : '#CBD5E1', Math.abs(Math.abs(y) - a) < 0.01 ? 2.4 : 1.1); })(x);
      for (i = 0; i < 12; i++) (function (ps) { ligne(function (w) { return pt(-4 + 8 * w, ps); }, 40, '#DDE4EC', 1); })(TAU * i / 12);
      trace(CE, t, C.bleu); var xv = trace(TV, t, C.violet), xr = trace(TR, t, C.rouge);
      T.rond(S, 0, 0, 6, C.bleu, '#fff'); T.rond(S, zed(xv), 0, 6, C.violet, '#fff'); if (Math.abs(xr) < XM) T.rond(S, zed(xr), 0, 7, C.rouge, '#fff');
      var mx = 0; TR.forEach(function (q) { mx = Math.max(mx, Math.abs(q[0])); });
      info.innerHTML = mx < a + 0.02 ? 'La bille rouge monte plus haut que la violette, mais va plus vite. <b>Elles reviennent ensemble au centre</b>, au bout de 42 minutes.' : mx < XM ? 'La bille rouge sort du puits et quitte la partie sphérique. Son tour est plus long&nbsp;: <b>elle rentre en retard</b>.' : 'La bille rouge atteint le cylindre. Plus rien ne la ramène&nbsp;: <b>elle s\'est échappée</b>.';
    }
    var CE = chemin(0); TV = chemin(0.22); function lance() { TR = chemin(e * 0.075); } lance();
    D.slider(ctl, 'élan de la bille rouge', 4, 14, 0.5, e, function (x) { return nf(x, 1); }, function (x) { e = x; lance(); t = an.anime ? 0 : 4.5; dessiner(); });
    var an = T.animer(host, function (dt) { t += 1.5 * dt; if (t > 14) t = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) t = 4.5; dessiner(); T.suivre([S, B], dessiner);
  }

  /* ---------- la bosse de l'espace autour du Soleil, en cône de papier ----------
     Le trou du plan a le rayon P, le papier du cône le rayon L = P / (1 − δ/2π). Un angle a sur le papier devient a L/P autour du Soleil. */
  function bosse(z, delta) {
    var P = 1.75, A = R.cad(z[0], [-2.5, 2.5, -2.4, 2.4], 'Le cône de papier, ouvert et mis à plat, avec sa part manquante.', 300), B = R.cad(z[1], [-3, 3, -2, 1.95], 'Une bosse conique posée sur un plan, le Soleil au sommet.', 400), o = { A: A, B: B, P: P };
    T.sous(z[0], 'la bosse, coupée et mise à plat'); T.sous(z[1], 'la bosse, recollée');
    o.regler = function (d) { o.d = d; o.L = P / (1 - d / TAU); o.h = Math.sqrt(Math.max(0, o.L * o.L - P * P)); };
    o.plan = function (x, y, h) { return [x, 0.62 * y + 0.78 * (h || 0) - 0.15]; };
    o.cone = function (r, a) { var q = r * P / o.L, f = a * o.L / P; return o.plan(q * Math.cos(f), q * Math.sin(f), o.h * (1 - r / o.L)); };      // r, a : sur le papier, a compté depuis la droite
    o.ligne = function (S, f, n, coul, ep, ti) { var xs = [], ys = [], i, q; for (i = 0; i <= n; i++) { q = f(i / n); xs.push(q[0]); ys.push(q[1]); } T.courbe(S, xs, ys, coul, ep, ti); };
    o.fond = function () {
      T.effacer(A); T.effacer(B); var i, r, m = TAU - o.d, b0 = TAU / 4 + o.d / 2, Pt = [[0, 0]]; for (i = 0; i <= 60; i++) Pt.push([o.L * Math.cos(b0 + m * i / 60), o.L * Math.sin(b0 + m * i / 60)]); R.poly(A, Pt, '#FBF4E2', '#C9B98C', 1.6);
      for (r = 1; r <= 3; r++) (function (q) { o.ligne(A, function (w) { return [q * Math.cos(b0 + m * w), q * Math.sin(b0 + m * w)]; }, 50, '#EADFC0', 1); })(o.L * r / 4);
      for (i = -4; i <= 4; i++) { var e = o.plan(-3, i * 0.7), f = o.plan(3, i * 0.7), g = o.plan(i * 0.75, -2.8), h = o.plan(i * 0.75, 2.8); T.trait(B, e[0], e[1], f[0], f[1], '#EDF1F5', 1); T.trait(B, g[0], g[1], h[0], h[1], '#EDF1F5', 1); }
      Pt = []; for (i = 0; i < 72; i++) Pt.push(o.plan(P * Math.cos(TAU * i / 72), P * Math.sin(TAU * i / 72))); R.poly(B, Pt, '#FBF4E2', '#C9B98C', 1.6); for (i = 0; i < 24; i++) { e = o.cone(o.L, m * i / 24); f = o.cone(0, 0); T.trait(B, e[0], e[1], f[0], f[1], '#EADFC0', 1); }
      for (r = 1; r <= 3; r++) (function (q) { o.ligne(B, function (w) { return o.cone(q, m * w); }, 60, '#E3D5AE', 1); })(o.L * r / 4);
    };
    o.soleil = function () { [[A, [0, 0]], [B, o.cone(0, 0)]].forEach(function (q) { T.rond(q[0], q[1][0], q[1][1], 15, 'rgba(224,162,27,.25)'); T.rond(q[0], q[1][0], q[1][1], 9, R.LUM, '#fff'); }); };
    o.regler(delta); return o;
  }
  function Deviation(host) {
    var s = 0, bb = 0.6, z = T.duo(host), o = bosse(z, 0.7), info = T.infos(host, 'Sur le papier, le rayon est une ligne droite. Une fois la bosse recollée, il est dévié de <b>00°</b> vers le Soleil.'), ctl = T.commandes(host), A = o.A, B = o.B;
    function dessiner() {
      o.fond(); var L = o.L, P = o.P, i = Math.asin(bb / P), p = L * Math.sin(i), c = L * Math.cos(i), x0 = P * Math.cos(i), dv = (TAU / 2 - 2 * i) * (L / P - 1), l1 = 3 - x0, l2 = 2 * c, tot = l1 + l2 + 2.2, u = Math.min(s, tot), e, f, q;
      function surcone(w) { var y = -c + l2 * w, a = Math.atan2(y, p) + Math.atan2(c, p), r = Math.hypot(p, y), fi = Math.PI + i + a * L / P; return o.plan(r * P / L * Math.cos(fi), r * P / L * Math.sin(fi), o.h * (1 - r / L)); }
      e = o.plan(-3, -bb); f = o.plan(3, -bb); T.trait(B, e[0], e[1], f[0], f[1], C.gris, 1.4, [3, 5]);
      q = o.plan(-3 + Math.min(u, l1), -bb); T.trait(B, e[0], e[1], q[0], q[1], R.LUM, 4);
      T.trait(A, -2.5, -p, -c, -p, '#E9D9AE', 2, [4, 4]); T.trait(A, c, -p, 2.5, -p, '#E9D9AE', 2, [4, 4]);
      if (u > l1) { var w = Math.min(1, (u - l1) / l2); o.ligne(B, function (y) { return surcone(y * w); }, 40, R.LUM, 4); T.trait(A, -c, -p, -c + l2 * w, -p, R.LUM, 4); T.rond(A, -c + l2 * w, -p, 5.5, C.ocre, '#fff'); q = surcone(w); }
      if (u > l1 + l2) { var fi = Math.PI + i + (Math.PI - 2 * i) * L / P, X = P * Math.cos(fi), Y = P * Math.sin(fi), m = u - l1 - l2; e = o.plan(X, Y); q = o.plan(X + m * Math.cos(dv), Y + m * Math.sin(dv)); T.trait(B, e[0], e[1], q[0], q[1], R.LUM, 4); }
      o.soleil(); T.rond(B, q[0], q[1], 5.5, C.ocre, '#fff');
      info.innerHTML = o.d < 0.01 ? 'Sans masse, l\'espace est plat. Le rayon <b>n\'est pas dévié</b>.' : 'Sur le papier, le rayon est une ligne droite. Une fois la bosse recollée, il est dévié de ' + b(nf(deg(dv), 0) + '°') + ' vers le Soleil.';
      return tot;
    }
    D.slider(ctl, 'part de papier enlevée', 0, 60, 1, Math.round(deg(o.d)), function (x) { return x < 0.5 ? 'aucune' : nf(x, 0) + '°'; }, function (x) { o.regler(x * TAU / 360); dessiner(); });
    var an = T.animer(host, function (dt) { s += 1.3 * dt; if (s > dessiner() + 2) s = 0; }, T.boutons(ctl)); if (!an.anime) s = 99; dessiner(); T.suivre([A, B], dessiner);
  }
  function Mercure(host) {
    var a = 0, ex = 0.55, pa = 0.78, z = T.duo(host), o = bosse(z, 0.35), info = T.infos(host, 'Sur le papier, l\'ellipse ne se referme plus. À chaque tour, le point le plus éloigné avance de <b>00°</b>.'), ctl = T.commandes(host), A = o.A, B = o.B;
    function ray(x) { return pa / (1 + ex * Math.cos(x - Math.PI)); }                 // le plus éloigné en x = 0
    function papier(x) { var m = TAU - o.d, y = ((x % m) + m) % m, r = ray(x); return [r * Math.cos(TAU / 4 + o.d / 2 + y), r * Math.sin(TAU / 4 + o.d / 2 + y)]; }
    function dessiner() {
      o.fond(); var m = TAU - o.d, q, k, d0 = Math.max(0, a - TAU), PALE = '#DDA9C0';      // tout reste tracé ; le tour en cours est plus foncé
      function surpapier(d, f, c, ep) { for (var j = Math.floor(d / m); j * m < f; j++) (function (u, v) { if (v > u) o.ligne(A, function (w) { return papier(D.clamp(u + (v - u) * w, j * m + 1e-6, (j + 1) * m - 1e-6)); }, 60, c, ep); })(Math.max(d, j * m), Math.min(f, (j + 1) * m)); }
      function surbosse(d, f, c, ep) { if (f > d) o.ligne(B, function (w) { var x = d + (f - d) * w; return o.cone(ray(x), x); }, Math.ceil((f - d) * 14) + 1, c, ep); }
      surpapier(0, d0, PALE, 1.8); surbosse(0, d0, PALE, 1.8); surpapier(d0, a, C.rose, 3); surbosse(d0, a, C.rose, 2.6);
      for (k = 0; k * TAU <= a + 1e-6; k++) { q = papier(k * TAU); T.rond(A, q[0], q[1], 4.5, '#fff', C.violet); q = o.cone(ray(k * TAU), k * TAU); T.rond(B, q[0], q[1], 4.5, '#fff', C.violet); }
      o.soleil(); q = papier(a); T.rond(A, q[0], q[1], 6.5, C.rose, '#fff'); q = o.cone(ray(a), a); T.rond(B, q[0], q[1], 6.5, C.rose, '#fff');
      info.innerHTML = o.d < 0.01 ? 'Dans un espace plat, l\'ellipse <b>se referme</b> sur elle-même.' : 'Sur le papier, l\'ellipse ne se referme plus. À chaque tour, le point le plus éloigné avance de ' + b(nf(360 * (o.L / o.P - 1), 0) + '°') + '.';
    }
    D.slider(ctl, 'part de papier enlevée', 0, 50, 1, Math.round(deg(o.d)), function (x) { return x < 0.5 ? 'aucune' : nf(x, 0) + '°'; }, function (x) { o.regler(x * TAU / 360); a = an.anime ? 0 : 20; dessiner(); });
    var an = T.animer(host, function (dt) { var r = ray(a); a += 1.5 * dt / (r * r); if (a > 9 * TAU) a = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) a = 20; dessiner(); T.suivre([A, B], dessiner);
  }

  /* ---------- la chute dans un trou noir ----------
     Rayon de l'horizon = 1, départ au repos en r = 2. Surface d'Epstein : tour rho0 / racine(f), longueur dr / f, avec f = 1 − 1/r.
     Elle n'est plus une surface de l'espace ordinaire quand f < (rho0 / 2r²)² : on s'arrête là. */
  function Horizon(host) {
    var P0 = 0.36, RD = 2.7, r0 = 2, E = Math.sqrt(1 - 1 / r0), TM = 13, t = 0, z = T.duo(host), B = R.cad(z[0], [-2.5, 2.5, -5.9, 0.7], 'La surface d\'espace-temps s\'évase sans fin vers l\'horizon ; le chemin de la chute s\'y enroule.', 290), A = R.cad(z[1], [-1.4, 13.6, -1.8, 10.6], 'L\'altitude au cours du temps, à notre montre et à la sienne.', 380), info = T.infos(host, 'À notre montre : <b>00,0</b>. À la sienne : <b>0,00</b>. Il approche de l\'horizon, <b>et nous ne le verrons jamais l\'atteindre</b>.'), ctl = T.commandes(host), W = [], M = [], i, r, f;
    T.sous(z[0], 'la surface d\'espace-temps'); T.sous(z[1], 'la même chute, à deux montres');
    function ef(x) { return 1 - 1 / x; }
    (function () { var n = 900, x = RD, zz = 0, h, m, ds, dp; W.push([x, 0, P0 / Math.sqrt(ef(x))]); for (i = 1; i <= n; i++) { h = 0.004 * (x - 1); m = x - h / 2; f = ef(m); ds = h / f; dp = P0 * 0.5 * Math.pow(f, -1.5) / (m * m) * h; if (dp >= ds) break; x -= h; zz -= Math.sqrt(ds * ds - dp * dp); W.push([x, zz, P0 / Math.sqrt(ef(x))]); } })();
    (function () { var n = 3000, et, tau = 0, tt = 0, a, c; M.push([0, 0, r0]); for (i = 1; i <= n; i++) { et = Math.PI / 2 * (1 - Math.pow(1 - i / n, 3)); a = Math.pow(r0, 1.5) / 2 * (et + Math.sin(et)); r = r0 / 2 * (1 + Math.cos(et)); c = (r + M[i - 1][2]) / 2; if (r - 1 < 1e-7) break; tt += E / ef(c) * (a - tau); tau = a; M.push([tt, tau, r]); if (tt > TM + 0.5) break; } })();
    function a_t(x) { var l = 0, h = M.length - 1, m; while (h - l > 1) { m = (l + h) >> 1; if (M[m][0] <= x) l = m; else h = m; } var q = (x - M[l][0]) / (M[h][0] - M[l][0]); return [M[l][1] + q * (M[h][1] - M[l][1]), M[l][2] + q * (M[h][2] - M[l][2])]; }
    function surf(x) { var l = 0, h = W.length - 1, m; if (x <= W[h][0]) return null; while (h - l > 1) { m = (l + h) >> 1; if (W[m][0] >= x) l = m; else h = m; } var q = (W[l][0] - x) / (W[l][0] - W[h][0]); return [W[l][1] + q * (W[h][1] - W[l][1]), W[l][2] + q * (W[h][2] - W[l][2])]; }
    function pt(zz, rr, psi) { return [rr * Math.sin(psi), zz - 0.26 * rr * Math.cos(psi), Math.cos(psi) >= 0]; }
    function ligne(g, n, coul, ep) { var p = g(0), q, c = B.ctx, k; for (k = 1; k <= n; k++) { q = g(k / n); if (p && q) { c.globalAlpha = p[2] && q[2] ? 1 : 0.22; T.trait(B, p[0], p[1], q[0], q[1], coul, ep); } p = q; } c.globalAlpha = 1; }
    function Y(x) { return 10 * (x - 1); }
    T.etq(B, 'loin', 0.55, 0.3, 's', C.doux); T.etq(B, 'vers l\'horizon, à l\'infini ↓', 0, -5.62, null, C.rouge); T.etq(A, 'altitude', 0.2, 10.35, 's', C.doux); T.etq(A, 'temps', 13.5, -0.95, 'e', C.doux); T.etq(A, 'horizon', 8, -0.95, null, C.rouge); T.etq(A, 'la sienne', 0.2, 1.1, 's', C.rose); T.etq(A, 'la nôtre', 5.1, 6.2, 's', C.bleu);
    function dessiner() {
      T.effacer(A); T.effacer(B); var u = Math.min(t, TM), q = a_t(u), n = W.length - 1, k, xs, ys, xt, m = 0;
      for (k = 0; k <= 11; k++) (function (w) { ligne(function (y) { return pt(w[1], w[2], TAU * y - TAU / 2); }, 60, '#C3CFDB', 1.1); })(W[Math.round(n * k / 11)]);
      for (k = 0; k < 14; k++) (function (ps) { ligne(function (y) { var w = W[Math.round(n * y)]; return pt(w[1], w[2], ps); }, 40, '#DDE4EC', 1); })(TAU * k / 14);
      ligne(function (y) { var c = a_t(u * y), w = surf(c[1]); return w && pt(w[0], w[1], c[0] / P0); }, 160, C.rose, 3); var w = surf(q[1]); if (w) { k = pt(w[0], w[1], q[0] / P0); B.ctx.globalAlpha = k[2] ? 1 : 0.4; T.rond(B, k[0], k[1], 6.5, C.rose, '#fff'); B.ctx.globalAlpha = 1; }
      T.trait(A, 0, 0, 13.5, 0, C.rouge, 2.4); T.trait(A, 0, 0, 0, 10.5, C.gris, 1.3); for (k = 2; k <= 12; k += 2) T.trait(A, k, 0, k, 10, '#EDF1F5', 1);
      [[TM, '#CBDCE8', '#E9CFDC', 2], [u, C.bleu, C.rose, 3.4]].forEach(function (v) { xs = []; ys = []; xt = []; for (m = 0; m <= 120; m++) { var c = a_t(v[0] * m / 120); xs.push(v[0] * m / 120); xt.push(c[0]); ys.push(Y(c[1])); } T.courbe(A, xs, ys, v[1], v[3]); T.courbe(A, xt, ys, v[2], v[3]); });
      T.trait(A, q[0], Y(q[1]), u, Y(q[1]), C.gris, 1.3, [3, 4]); T.rond(A, u, Y(q[1]), 6.5, C.bleu, '#fff'); T.rond(A, q[0], Y(q[1]), 6.5, C.rose, '#fff');
      info.innerHTML = 'À notre montre : ' + b(nf(u, 1)) + '. À la sienne : ' + b(nf(q[0], 2)) + '. ' + (q[1] < 1.06 ? 'Il approche de l\'horizon, <b>et nous ne le verrons jamais l\'atteindre</b>.' : 'Il tombe, et sa montre retarde de plus en plus.');
    }
    var an = T.animer(host, function (dt) { t += 1.2 * dt; if (t > TM + 2) t = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) t = TM; dessiner(); T.suivre([A, B], dessiner);
  }

  T.poser({ 'ep-compteur': Compteur, 'ep-deux': Deux, 'ep-regle': Regle, 'ep-symetrie': Symetrie, 'ep-jumeaux': Jumeaux, 'ep-croisement': Croisement, 'ep-message': Message, 'ep-temoins': Temoins, 'ep-lumiere': Lumiere, 'ep-fusee': Fusee, 'ep-trois': Trois, 'ep-fourmis': Fourmis, 'ep-voiture': Voiture, 'ep-cone': Cone, 'ep-sol': Sol, 'ep-puits': Puits, 'ep-bosse': Deviation, 'ep-mercure': Mercure, 'ep-horizon': Horizon });
})();
