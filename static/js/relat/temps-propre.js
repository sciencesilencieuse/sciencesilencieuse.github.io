/* Relativité restreinte, diagrammes d'espace et de temps propre d'Epstein (physique/relatres/temps-propre). Nécessite outils.js.
   ep-compteur, ep-deux, ep-regle, ep-symetrie, ep-jumeaux, ep-croisement, ep-message, ep-temoins, ep-trois, ep-lumiere, ep-fusee, ep-sol, ep-puits
   Les figures en vraie 3D (cônes, bosses, horizon) sont dans temps-propre3d.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, R = window.Rel;
  if (!R) return;
  var C = T.C, nf = D.nf, LUM = R.LUM, TAU = D.TAU;
  function b(x) { return '<b>' + x + '</b>'; }
  function lent(v) { return Math.sqrt(Math.max(0, 1 - v * v)); }
  function deg(a) { return a * 180 / Math.PI; }
  function hasard(k) { var v = Math.sin(12.9898 * k + 4.1) * 43758.5453; return v - Math.floor(v); }         // toujours les mêmes étoiles
  function forme(S, f, fond, bord, ep) { var c = S.ctx; c.beginPath(); f(c, function (x) { return S.px(x); }, function (y) { return S.py(y); }); c.closePath(); if (fond) { c.fillStyle = fond; c.fill(); } if (bord) { c.strokeStyle = bord; c.lineWidth = ep; c.stroke(); } }
  function degrade(S, y0, y1, c0, c1) { var d = S.ctx.createLinearGradient(0, S.py(y0), 0, S.py(y1)); d.addColorStop(0, c0); d.addColorStop(1, c1); return d; }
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
     Une maison en coupe au bord d'une falaise, la nuit : le faisceau sort de toute sa hauteur, du grenier à la cave.
     Il tourne autour d'un centre situé à 1/k sous la fenêtre ; ses fronts restent perpendiculaires au chemin. */
  function Lumiere(host) {
    var k = 0.09, t = 0, E = 2.4, L = 6.2, HAUT = '#C3AEF2', BAS = '#F2A65A', A = R.cad(host, [-4.4, 6.8, -3.6, 3], 'La nuit, une maison en coupe au bord d\'une falaise. Un large faisceau de lumière en sort et se courbe vers le bas ; son bord inférieur prend la corde. L\'horloge de la cave retarde sur celle du grenier.', 720);
    var info = T.infos(host, 'Dans le même temps, la lumière a parcouru <b>0,0</b> en haut et <b>0,0</b> en bas.<br>Or chacun, chez soi, mesure la même vitesse <i>c</i>. C\'est donc que <b>l\'horloge du bas retarde</b>.'), ctl = T.commandes(host), ETOILES = [], i0;
    for (i0 = 0; i0 < 90; i0++) ETOILES.push([hasard(i0 + 11.7), hasard(i0 + 83.1), 0.5 + 0.9 * hasard(i0 + 207.3)]);
    [T.etq(A, 'grenier', -2.75, 0.82, 'e', '#DDD0F8'), T.etq(A, 'cave', -2.75, -1.14, 'e', '#F9CF9C')].forEach(function (q) { q.e.style.textShadow = '0 1px 3px rgba(15,20,40,.7)'; q.e.style.fontSize = 'clamp(12.5px, 2.2vw, 16px)'; });      // texte clair sur fond sombre
    function pt(e, s) { if (k < 1e-4) return [s, -e]; var r0 = 1 / k, r = r0 - e, a = s / (r0 + E / 2); return [r * Math.sin(a), r * Math.cos(a) - r0]; }      // e : écart vers le bas ; s : chemin du bord du haut
    function bord(e, s, coul, ep) { var xs = [], ys = [], i, q; for (i = 0; i <= 40; i++) { q = pt(e, s * i / 40); xs.push(q[0]); ys.push(q[1]); } T.courbe(A, xs, ys, coul, ep); }
    function relief(y0, amp, f, p, coul) { forme(A, function (c, x, y) { var i, X; c.moveTo(x(-4.4), y(-3.6)); for (i = 0; i <= 80; i++) { X = -4.4 + 11.2 * i / 80; c.lineTo(x(X), y(y0 + amp * (Math.sin(f * X + p) + 0.45 * Math.sin(2.3 * f * X + 2 * p)))); } c.lineTo(x(6.8), y(-3.6)); }, coul); }
    function decor(e) {
      var c = A.ctx, m;
      c.fillStyle = degrade(A, 3, -3.2, '#101B38', '#5F7FA8'); c.fillRect(0, 0, A.W, A.H);
      c.fillStyle = '#fff'; ETOILES.forEach(function (q) { c.globalAlpha = (0.35 + 0.3 * q[2]) * (1 - 0.8 * q[1]); c.beginPath(); c.arc(q[0] * A.W, q[1] * A.H * 0.75, q[2] * Math.max(0.7, e / 64), 0, TAU); c.fill(); }); c.globalAlpha = 1;
      m = c.createRadialGradient(A.px(5.5), A.py(2.15), 0.2 * e, A.px(5.5), A.py(2.15), 1.6 * e); m.addColorStop(0, 'rgba(255,248,225,.3)'); m.addColorStop(0.45, 'rgba(255,248,225,.08)'); m.addColorStop(1, 'rgba(255,248,225,0)'); c.fillStyle = m; c.fillRect(0, 0, A.W, A.H); T.rond(A, 5.5, 2.15, 0.3 * e, '#FFF6DC');
      relief(-2.3, 0.2, 0.9, 0.6, '#47648D'); relief(-2.75, 0.17, 1.2, 2.1, '#2F4A70'); relief(-3.2, 0.11, 1.5, 4.4, '#1D3152');
    }
    function faisceau(u, e) {
      if (u < 1e-3) return;
      var P = [], i, s, a, d, c = A.ctx, n = pt(-E / 2, u), g = c.createLinearGradient(A.px(0), 0, A.px(Math.max(0.5, n[0])), 0);
      g.addColorStop(0, 'rgba(255,226,140,.62)'); g.addColorStop(1, 'rgba(255,214,110,.3)');
      for (i = 0; i <= 40; i++) P.push(pt(-E / 2, u * i / 40)); for (i = 40; i >= 0; i--) P.push(pt(E / 2, u * i / 40)); R.poly(A, P, g);
      for (s = u - 0.62; s > 0; s -= 0.62) { a = pt(-E / 2, s); d = pt(E / 2, s); T.trait(A, a[0], a[1], d[0], d[1], 'rgba(255,240,190,.6)', Math.max(1, e / 40)); }      // les fronts avancent avec la lumière
      var ep = Math.max(2.4, e / 17); bord(-E / 2, u, HAUT, ep); bord(E / 2, u, BAS, ep); a = pt(-E / 2, u); d = pt(E / 2, u);
      c.save(); c.shadowColor = '#FFD766'; c.shadowBlur = 0.35 * e; T.trait(A, a[0], a[1], d[0], d[1], '#FFF1B8', Math.max(3, e / 13)); c.restore();
      T.rond(A, a[0], a[1], Math.max(3.6, e / 11), HAUT, '#fff'); T.rond(A, d[0], d[1], Math.max(3.6, e / 11), BAS, '#fff');
    }
    function maison(e) {
      var mur = '#7A5238', c = A.ctx, ep = Math.max(1.6, e / 20);
      forme(A, function (c, x, y) { c.moveTo(x(-4.4), y(-0.5)); c.lineTo(x(-0.02), y(-0.55)); c.lineTo(x(0.02), y(-1.7)); c.quadraticCurveTo(x(0.3), y(-1.8), x(0.24), y(-2.2)); c.quadraticCurveTo(x(0.75), y(-2.5), x(0.6), y(-2.9)); c.quadraticCurveTo(x(1.05), y(-3.2), x(1.15), y(-3.6)); c.lineTo(x(-4.4), y(-3.6)); }, degrade(A, -0.5, -3.6, '#6B5140', '#33302F'));
      [[-3.7, -2.1, 0.2], [-2.7, -2.75, 0.26], [-1.3, -2.4, 0.18], [-0.4, -3, 0.24], [-3.3, -3.2, 0.16], [-1.9, -3.3, 0.14]].forEach(function (q) { c.beginPath(); c.ellipse(A.px(q[0]), A.py(q[1]), q[2] * e, 0.55 * q[2] * e, 0, 0, TAU); c.fillStyle = 'rgba(255,255,255,.07)'; c.fill(); });
      T.trait(A, -4.4, -0.47, -2.6, -0.47, '#5C7F45', Math.max(3, e / 11)); R.arbre(A, -3.65, -0.47, 1.15 * e);
      R.poly(A, [[-2.15, 1.5], [-1.8, 1.5], [-1.8, 2.5], [-2.15, 2.5]], '#8D5F43');
      R.poly(A, [[-2.6, 0.45], [0, 0.45], [0, 1.3], [-1.3, 2.4], [-2.6, 1.3]], degrade(A, 2.4, 0.45, '#FFF1D2', '#FFE3AE'));
      R.poly(A, [[-2.6, 0.45], [0, 0.45], [0, -0.55], [-2.6, -0.55]], degrade(A, 0.45, -0.55, '#FFF6E2', '#FBE2B8'));
      R.poly(A, [[-2.6, -0.55], [0, -0.55], [0, -1.75], [-2.6, -1.75]], degrade(A, -0.55, -1.75, '#D9D0C4', '#B9AEA2'));
      R.poly(A, [[-2.25, -0.15], [-1.65, -0.15], [-1.65, 0.28], [-2.25, 0.28]], '#3C5680', '#fff', ep * 0.8); T.trait(A, -1.95, -0.15, -1.95, 0.28, '#fff', ep * 0.6);      // au rez-de-chaussée, une fenêtre et une table
      R.poly(A, [[-1.2, -0.2], [-0.4, -0.2], [-0.4, -0.27], [-1.2, -0.27]], mur); T.trait(A, -1.08, -0.27, -1.08, -0.55, mur, ep * 0.8); T.trait(A, -0.52, -0.27, -0.52, -0.55, mur, ep * 0.8);
      T.trait(A, -0.8, 0.45, -0.8, 0.28, mur, 1.2); forme(A, function (c, x, y) { c.moveTo(x(-0.98), y(0.13)); c.lineTo(x(-0.88), y(0.28)); c.lineTo(x(-0.72), y(0.28)); c.lineTo(x(-0.62), y(0.13)); }, '#C9553D');
      [0.45, -0.55].forEach(function (y) { T.trait(A, -2.6, y, 0, y, mur, ep * 1.3); }); R.poly(A, [[-2.6, 1.3], [-2.6, -1.75], [0, -1.75], [0, 1.3]], null, mur, ep * 1.5);
      c.lineJoin = c.lineCap = 'round'; T.courbe(A, [-2.78, -1.3, 0.18], [1.24, 2.46, 1.24], '#A8482F', Math.max(4, e / 7)); c.lineCap = 'butt';
      c.save(); c.shadowColor = '#FFD766'; c.shadowBlur = 0.3 * e; T.trait(A, 0, -E / 2, 0, E / 2, '#FFEDB0', Math.max(3.5, e / 9)); c.restore();      // la baie vitrée d'où part le faisceau
    }
    function retard(x, y, r, v0, v1) { var c = A.ctx, a = TAU * v0 / L - TAU / 4, d = TAU * v1 / L - TAU / 4; c.beginPath(); c.moveTo(A.px(x), A.py(y)); c.arc(A.px(x), A.py(y), r * 0.9, a, d); c.closePath(); c.fillStyle = 'rgba(184,104,10,.5)'; c.fill(); }
    function dessiner() {
      T.effacer(A); var u = Math.min(t, L), q = (1 - k * E / 2) / (1 + k * E / 2), e = A.W / 11.2, c = A.ctx;      // e : pixels par unité
      c.save(); c.beginPath(); if (c.roundRect) c.roundRect(0, 0, A.W, A.H, 12); else c.rect(0, 0, A.W, A.H); c.clip();
      decor(e); faisceau(u, e); maison(e); R.horloge(A, -1.3, 1.1, 0.49 * e, u, L, C.violet); R.horloge(A, -1.3, -1.14, 0.49 * e, u * q, L, C.ocre); if (q < 1) retard(-1.3, -1.14, 0.49 * e, u * q, u);
      c.restore();
      info.innerHTML = 'Dans le même temps, la lumière a parcouru ' + b(nf(u, 1)) + ' en haut et ' + b(nf(u * q, 1)) + ' en bas.<br>' + (k < 0.003 ? 'Sans gravité, les deux bords avancent <b>de front</b>, et les horloges sont d\'accord.' : 'Or chacun, chez soi, mesure la même vitesse <i>c</i>. C\'est donc que <b>l\'horloge du bas retarde</b>.');
    }
    D.slider(ctl, 'gravité (énormément exagérée)', 0, 0.14, 0.005, k, function (x) { return x < 0.003 ? 'aucune' : nf(x * 100, 0); }, function (x) { k = x; dessiner(); });
    var an = T.animer(host, function (dt) { t += 1.1 * dt; if (t > L + 2.5) t = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) t = L; dessiner(); T.suivre([A], dessiner);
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
    function haut(X, q) { return g < 1e-4 ? 0 : q * q / (Math.sqrt(X * X + q * q) + X); }                  // chemin parcouru à l'instant q
    function envoi(k) { return g < 1e-4 ? k : (1 / g + H) * Math.sinh(k / (1 / g + H)); }
    function recu(k) { if (g < 1e-4) return [k + H, k + H]; var X = 1 / g, m = X * (k / (X + H) + Math.log(1 + H / X)); return [m, X * Math.sinh(m / X)]; }   // [heure du plancher, instant vu de l'extérieur]
    function heure(X, q) { return g < 1e-4 ? q : X * Math.asinh(q / X); }                                     // montre posée à la distance X de l'horizon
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

  /* ---------- la même chute, sol droit ou pomme droite ---------- */
  /* le cône mis à plat : profondeur d le long des rayons, temps a le long des arcs de rayon 1/g + d (le cône enroulé est dans temps-propre3d.js) */
  function nappe(g) {
    var r0 = 1 / g, H = 2.4;
    return { g: g, H: H, plat: function (d, a) { return [(r0 + d) * Math.sin(a * g), r0 - (r0 + d) * Math.cos(a * g)]; },
      inverse: function (X, Y) { return [Math.hypot(X, r0 - Y) - r0, Math.atan2(X, r0 - Y) / g]; }, duree: function (h) { return Math.min(8.2, Math.sqrt(2 * h / g + h * h)); } };
  }
  function Sol(host) {
    var s = 0, z = T.duo(host), r = [-0.7, 8.6, -3.6, 2.3], A = R.cad(z[0], r, 'Vu du sol : le sol est droit et la pomme suit une courbe.', 380), B = R.cad(z[1], r, 'Diagramme déroulé : la pomme va tout droit et le sol se courbe vers le haut.', 380), N = nappe(0.09), info = T.infos(host, 'La pomme va tout droit, elle ne sent rien. <b>Le sol monte à sa rencontre</b>, et les sépare encore <b>0,00</b>.'), ctl = T.commandes(host);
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

  T.poser({ 'ep-compteur': Compteur, 'ep-deux': Deux, 'ep-regle': Regle, 'ep-symetrie': Symetrie, 'ep-jumeaux': Jumeaux, 'ep-croisement': Croisement, 'ep-message': Message, 'ep-temoins': Temoins, 'ep-lumiere': Lumiere, 'ep-fusee': Fusee, 'ep-trois': Trois, 'ep-sol': Sol, 'ep-puits': Puits });
})();
