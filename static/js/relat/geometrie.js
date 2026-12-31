/* Relativité restreinte, géométrie de l'espace-temps (physique/relatres/geometrie). Nécessite outils.js.
   rg-film, rg-flash, rg-synchro, rg-vitesses, rg-cones, rg-gamma, rg-doppler, rg-triangles, rg-grange,
   rg-hyperbole, rg-rotation, rg-compas, rg-energie */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, R = window.Rel;
  if (!R) return;
  var C = T.C, nf = D.nf, LUM = R.LUM, i = R.i, gam = R.gam;
  function b(x) { return '<b>' + x + '</b>'; }

  /* ---------- 1. empiler des photos : une tranche par instant ---------- */
  function Film(host) {
    var v = 0.5, t = 0, ref = 'a', M = 7, S = R.cad(host, [-5.2, 5.2, -0.5, 8.1], 'Des photos prises à des instants successifs sont empilées : l\'arbre et la voiture tracent des lignes.', 520), info = T.infos(host, 'Dans le référentiel de la voiture, la voiture vieillit sur place et l\'arbre s\'éloigne vers la gauche.'), ctl = T.commandes(host);
    T.etq(S, 'temps', -5.1, 7.9, 's', C.doux); T.etq(S, 'espace', 5.1, -0.28, 'e', C.doux);
    function dessiner() {
      T.effacer(S); var k, h = S.W * 0.085, xa, xv;
      for (k = 0; k <= M; k++) T.trait(S, -5.2, k, 5.2, k, k <= t ? '#CBD5E1' : '#EEF2F6', 1.2);
      function pa(u) { return ref === 'a' ? 0 : -v * u; } function pv(u) { return ref === 'a' ? v * u : 0; }
      T.trait(S, pa(0), 0, pa(t), t, 'rgba(0,108,101,.55)', 5); T.trait(S, pv(0), 0, pv(t), t, 'rgba(151,14,83,.5)', 5);
      for (k = 0; k <= M; k++) if (k < t - 0.02) { R.arbre(S, pa(k), k, h, 0.33); R.voiture(S, pv(k), k, h * 0.72, C.rose, 0.33); }
      T.trait(S, -5.2, t, 5.2, t, C.encre, 2); R.arbre(S, pa(t), t, h * 1.15); R.voiture(S, pv(t), t, h * 0.85, C.rose);
      info.innerHTML = ref === 'a' ? 'Dans le référentiel de l\'arbre, l\'arbre vieillit sur place et la voiture s\'éloigne vers la droite.' : 'Dans le référentiel de la voiture, la voiture vieillit sur place et l\'arbre s\'éloigne vers la gauche.';
    }
    T.choix(T.boutons(ctl), [['a', 'Référentiel de l\'arbre'], ['v', 'Référentiel de la voiture']], ref, function (x) { ref = x; dessiner(); });
    D.slider(ctl, 'vitesse relative (cases par photo)', 0, 0.7, 0.05, v, function (x) { return nf(x, 2); }, function (x) { v = x; dessiner(); });
    var an = T.animer(host, function (dt) { t += 1.1 * dt; if (t > M + 1) t = 0; var u = t; t = Math.min(t, M); dessiner(); t = u; }, T.boutons(ctl)); if (!an.anime) t = M; dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- 1. un éclair vu de la voiture : incliner la tranche jusqu'à ce que la voiture soit au milieu ---------- */
  function Flash(host) {
    var v = 0.4, p = 0, cible = null, S = R.cad(host, [-6.4, 6.4, -0.4, 6.8], 'La voiture au milieu, ou non, des deux éclairs partis vers l\'avant et vers l\'arrière.', 560), info = T.infos(host, 'Sur cette tranche, l\'éclair de gauche est <b>00,00 fois</b> plus loin de la voiture que celui de droite : la lumière n\'a pas la même vitesse dans les deux sens.'), ctl = T.commandes(host);
    var eV = T.etq(S, 'voiture', 0, 0, 's', C.rose), eG = T.etq(S, '', 0, 0, null, C.vert), eD = T.etq(S, '', 0, 0, null, C.violet); T.etq(S, 'arbre', -0.15, 6.55, 'e', C.bleu); T.etq(S, 'lumière', 5.0, 5.75, 'e', '#A06D0B'); T.etq(S, 'lumière', -5.0, 5.75, 's', '#A06D0B');
    function dessiner() {
      T.effacer(S); var k, H = Math.min(3.3, 6 * (1 - p) / (1 - p * v)), xd = H * (1 - p * v) / (1 - p), xg = -H * (1 - p * v) / (1 + p), xv = v * H, ra = (xv - xg) / (xd - xv);
      for (k = -8; k <= 16; k++) T.trait(S, -6.4, k + p * (-6.4), 6.4, k + p * 6.4, '#DCE6EE', 1.2);
      R.poly(S, [[0, 0], [7, 7], [-7, 7]], 'rgba(224,162,27,.07)');
      T.trait(S, 0, 0, 6.8, 6.8, LUM, 3); T.trait(S, 0, 0, -6.8, 6.8, LUM, 3); T.trait(S, 0, 0, 0, 6.8, C.bleu, 2.4); T.trait(S, 0, 0, v * 6.8, 6.8, C.rose, 3.4);
      T.trait(S, xg, -xg, xv, H, C.vert, 5); T.trait(S, xv, H, xd, xd, C.violet, 5); T.rond(S, xg, -xg, 6, LUM, '#fff'); T.rond(S, xd, xd, 6, LUM, '#fff'); R.voiture(S, xv, H, S.W * 0.055, C.rose);
      R.arbre(S, 0, 0, S.W * 0.06); eV.pose(v * 6.2 + 0.2, 6.15); eG.texte(nf(xv - xg, 1)); eG.pose((xg + xv) / 2, (-xg + H) / 2 - 0.36); eD.texte(nf(xd - xv, 1)); eD.pose((xd + xv) / 2 + 0.1, (xd + H) / 2 - 0.36);
      info.innerHTML = Math.abs(ra - 1) < 0.012 ? '<b>La voiture est exactement au milieu.</b> Sur cette tranche, la lumière s\'éloigne à la même vitesse des deux côtés.' : 'Sur cette tranche, l\'éclair de ' + (ra > 1 ? 'gauche' : 'droite') + ' est <b>' + nf(ra > 1 ? ra : 1 / ra, 2) + ' fois</b> plus loin de la voiture que celui de ' + (ra > 1 ? 'droite' : 'gauche') + ' : la lumière n\'a pas la même vitesse dans les deux sens.';
    }
    var g = T.grille(ctl); D.slider(g, 'vitesse de la voiture', 0, 0.7, 0.01, v, R.txt, function (x) { v = x; dessiner(); }); var sp = D.slider(g, 'inclinaison de la tranche', 0, 0.75, 0.01, p, function (x) { return nf(x, 2); }, function (x) { p = x; an.marche(false); dessiner(); });
    var bt = T.boutons(ctl); D.bouton(bt, 'Galilée : tranche horizontale', function () { cible = 0; an.marche(true); }); D.bouton(bt, 'Einstein : la voiture au milieu', function () { cible = v; an.marche(true); });
    var an = T.animer(host, function (dt) { if (cible === null) { an.marche(false); return; } var d = cible - p; if (Math.abs(d) < 0.004) { p = cible; cible = null; an.marche(false); } else p += d * Math.min(1, 5 * dt); sp.set(p); dessiner(); }, null, false); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- 1. synchroniser deux montres avec un écho ---------- */
  function Synchro(host) {
    var v = 0.4, t = 0, ein = true, d = 1.6, t0 = 0.5, S = R.cad(host, [-0.7, 6.3, -0.35, 6.5], 'Alice envoie un éclair à Bob, qui le renvoie. Le milieu de l\'attente d\'Alice donne la date du rebond.', 440), info = T.infos(host, 'Alice prend le milieu de son attente. La tranche « en même temps » est penchée : la date du rebond dépend du référentiel.'), ctl = T.commandes(host);
    var eA = T.etq(S, 'Alice', 0, 0, 'e', C.rose), eB = T.etq(S, 'Bob', 0, 0, 's', C.rose), e0 = T.etq(S, 'envoi', 0, 0, 'e', C.doux), e1 = T.etq(S, 'retour', 0, 0, 'e', C.doux), eM = T.etq(S, '<b>milieu</b>', 0, 0, 'e', C.vert);
    function dessiner() {
      T.effacer(S); var t1 = t0 + (ein ? d / (1 - v) : d), t2 = t1 + (ein ? d / (1 + v) : d), tm = (t0 + t2) / 2, fin = 6.5, k, p = ein ? v : 0;
      for (k = 0; k < 7; k++) T.trait(S, -0.7, k, 6.3, k, '#EEF2F6', 1);
      T.trait(S, 0, 0, v * fin, fin, C.rose, 3); T.trait(S, d, 0, d + v * fin, fin, C.rose, 3);
      T.trait(S, v * t0, t0, d + v * t1, t1, R.PALE, 2.2); T.trait(S, d + v * t1, t1, v * t2, t2, R.PALE, 2.2);
      function lie(a, bb, ta, tb) { var u = D.clamp((t - ta) / (tb - ta), 0, 1); if (u > 0) T.trait(S, a[0], a[1], a[0] + u * (bb[0] - a[0]), a[1] + u * (bb[1] - a[1]), LUM, 3.4); }
      lie([v * t0, t0], [d + v * t1, t1], t0, t1); lie([d + v * t1, t1], [v * t2, t2], t1, t2);
      if (t >= t2) { T.trait(S, v * tm - 3, tm - 3 * p, v * tm + 6, tm + 6 * p, 'rgba(0,108,101,.8)', 2.4, [6, 5]); T.rond(S, v * tm, tm, 6, C.vert, '#fff'); }
      T.rond(S, v * t0, t0, 5, LUM, '#fff'); T.rond(S, v * t2, t2, 5, LUM, '#fff'); T.rond(S, d + v * t1, t1, 5.5, LUM, '#fff');
      R.voiture(S, v * Math.min(t, 6.1), Math.min(t, 6.1), S.W * 0.07, C.rose); R.voiture(S, d + v * Math.min(t, 6.1), Math.min(t, 6.1), S.W * 0.07, C.rose);
      eA.pose(v * 6.2 - 0.2, 6.2); eB.pose(d + v * 6.2 + 0.25, 6.2); e0.pose(v * t0 - 0.2, t0); e1.pose(v * t2 - 0.2, t2); eM.pose(v * tm - 0.2, tm + 0.05); eM.voir(t >= t2 && t2 - tm > 0.3);
      info.innerHTML = ein ? 'Alice prend le milieu de son attente. ' + (v < 0.01 ? 'Au repos, la tranche « en même temps » est horizontale.' : 'La tranche « en même temps » est <b>penchée</b> : la date du rebond dépend du référentiel.') : 'Chez Newton, l\'éclair profite de l\'élan de la voiture à l\'aller et le perd au retour. La tranche reste <b>horizontale</b> pour tout le monde.';
    }
    T.choix(T.boutons(ctl), [[false, 'Newton'], [true, 'Einstein']], ein, function (x) { ein = x; t = an.anime ? 0 : 7; dessiner(); });
    D.slider(ctl, 'vitesse des deux voitures', 0, 0.6, 0.01, v, R.txt, function (x) { v = x; dessiner(); });
    var an = T.animer(host, function (dt) { t += 1.2 * dt; if (t > 9) t = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) t = 7; dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- 2. composition des vitesses ---------- */
  function Vitesses(host) {
    var v = 0.5, w = 0.5, S = R.cad(host, [-0.6, 7.2, -0.6, 7.2], 'Diagramme d\'espace-temps du quai, du train et du chariot.', 460), info = T.infos(host, 'Vu du quai, le chariot avance de <b>0,00</b> case d\'espace quand il monte de <b>0,00</b> cases de temps : <b>0,000 c</b>.<br>L\'addition ordinaire aurait donné 0,00 c, plus vite que la lumière.'), ctl = T.commandes(host);
    var eT = T.etq(S, 'train', 0, 0, null, C.rose), eX = T.etq(S, 'maintenant du train', 0, 0, 'e', C.rose), eC = T.etq(S, '<b>chariot</b>', 0, 0, 's', C.vert); T.etq(S, 'quai', -0.12, 6.95, 'e', C.bleu); T.etq(S, 'lumière', 6.95, 6.6, 'e', '#A06D0B');
    function dessiner() {
      T.effacer(S); var a = 6 / (1 + v), q = [a * (v + w), a * (1 + v * w)], u = (v + w) / (1 + v * w), m = 7.2 / Math.max(1, 1);
      R.quadrillage(S, 0, 7, 0, 7); T.trait(S, 0, 0, 7.2, 7.2, LUM, 3); T.trait(S, 0, -0.6, 0, 7.2, C.bleu, 2.4); T.trait(S, -0.6, 0, 7.2, 0, C.bleu, 1.6);
      T.trait(S, 0, 0, v * m, m, C.rose, 3); T.trait(S, 0, 0, m, v * m, C.rose, 1.6); T.trait(S, 0, 0, u * m, m, C.vert, 3.2);
      T.trait(S, a * v, a, a * (1 + v), a * (1 + v), C.rose, 2, [6, 4]);
      T.trait(S, q[0], q[1], 0, q[1], C.vert, 1.3, [3, 4]); T.trait(S, q[0], q[1], q[0], 0, C.vert, 1.3, [3, 4]);
      T.rond(S, a * v, a, 6, C.rose, '#fff'); T.rond(S, a * (1 + v), a * (1 + v), 6, LUM, '#fff'); T.rond(S, q[0], q[1], 7, C.vert, '#fff');
      eT.pose(v * 6.6 - 0.25, 6.6, 'e'); eT.voir(v > 0.12); eX.pose(7.1, v * 7.1 - 0.35 - 0.2 * v); eC.pose(q[0] + 0.3, q[1] - 0.25);
      info.innerHTML = 'Vu du quai, le chariot avance de ' + b(nf(q[0], 2)) + ' case' + (q[0] >= 2 ? 's' : '') + ' d\'espace quand il monte de ' + b(nf(q[1], 2)) + ' cases de temps : ' + b(nf(u, u > 0.995 ? 4 : 2) + ' <i>c</i>') + '.<br>L\'addition ordinaire aurait donné ' + nf(v + w, 2) + ' <i>c</i>' + (v + w > 1.0001 ? ', plus vite que la lumière.' : '.');
    }
    var g = T.grille(ctl); var s1 = D.slider(g, 'vitesse du train', 0, 0.95, 0.01, v, R.txt, function (x) { v = x; dessiner(); }), s2 = D.slider(g, 'vitesse du chariot dans le train', 0, 1, 0.01, w, R.txt, function (x) { w = x; dessiner(); });
    var bt = T.boutons(ctl);[['½ et ½', 0.5, 0.5], ['0,1 et 0,1', 0.1, 0.1], ['0,9 et 0,9', 0.9, 0.9], ['une lampe dans le train', 0.6, 1]].forEach(function (q) { D.bouton(bt, q[0], function () { v = q[1]; w = q[2]; s1.set(v); s2.set(w); dessiner(); }); });
    dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- 2. cônes de lumière et causalité ---------- */
  function Cones(host) {
    var P = [{ n: 'A', x: -1, t: 3 }, { n: 'B', x: 1.5, t: 2 }, { n: 'C', x: 0.8, t: 5 }], sel = 0, S = R.cad(host, [-5, 5, 0, 7.4], 'Trois évènements et le cône de lumière de l\'un d\'eux.', 520), info = T.infos(host, '<b>A et B</b> : aucun ne peut causer l\'autre. <b>B et C</b> : aucun ne peut causer l\'autre. <b>A et C</b> : seule la lumière les relie.'), ctl = T.commandes(host);
    P.forEach(function (p) { p.e = T.etq(S, b(p.n), 0, 0, 's', C.encre); }); T.etq(S, 'temps', -4.9, 7.15, 's', C.doux); T.etq(S, 'espace', 4.9, 0.2, 'e', C.doux); var eF = T.etq(S, '', 0, 0, null, '#A06D0B'), eP = T.etq(S, '', 0, 0, null, '#A06D0B');
    function type(p, q) { var dt = Math.abs(p.t - q.t), dx = Math.abs(p.x - q.x); return Math.abs(dt - dx) < 0.06 ? 0 : dt > dx ? 1 : -1; }
    function phrase(p, q) { var k = type(p, q), a = p.t < q.t ? p : q, z = a === p ? q : p; return '<b>' + p.n + ' et ' + q.n + '</b> : ' + (k > 0 ? a.n + ' peut causer ' + z.n : k < 0 ? 'aucun ne peut causer l\'autre' : 'seule la lumière les relie') + '. '; }
    function dessiner() {
      T.effacer(S); R.quadrillage(S, -5, 5, 0, 7); var p = P[sel], L = 13;
      R.poly(S, [[p.x, p.t], [p.x + L, p.t + L], [p.x - L, p.t + L]], 'rgba(224,162,27,.20)'); R.poly(S, [[p.x, p.t], [p.x + L, p.t - L], [p.x - L, p.t - L]], 'rgba(224,162,27,.13)');
      T.trait(S, p.x - L, p.t - L, p.x + L, p.t + L, LUM, 1.6); T.trait(S, p.x + L, p.t - L, p.x - L, p.t + L, LUM, 1.6);
      [[0, 1], [1, 2], [0, 2]].forEach(function (q) { var A = P[q[0]], B = P[q[1]], k = type(A, B); T.trait(S, A.x, A.t, B.x, B.t, k > 0 ? C.vert : k < 0 ? C.rose : LUM, 3, k < 0 ? [7, 5] : null); });
      P.forEach(function (q, k) { T.rond(S, q.x, q.t, k === sel ? 9 : 7, k === sel ? C.bleu : C.doux, '#fff'); q.e.pose(q.x + 0.27, q.t + 0.05); });
      eF.texte('futur de ' + p.n); eF.pose(D.clamp(p.x, -3.9, 3.9), Math.min(7.15, p.t + 2.1)); eP.texte('passé de ' + p.n); eP.pose(D.clamp(p.x, -3.9, 3.9), Math.max(0.25, p.t - 2)); eF.voir(p.t < 5.8); eP.voir(p.t > 1.3);
      info.innerHTML = phrase(P[0], P[1]) + phrase(P[1], P[2]) + phrase(P[0], P[2]);
    }
    function vers(x, y) { P[sel].x = D.clamp(Math.round(x * 10) / 10, -4.7, 4.5); P[sel].t = D.clamp(Math.round(y * 10) / 10, 0.3, 7); dessiner(); }
    T.glisser(S, function (x, y) { var m = 9, n = -1; P.forEach(function (q, k) { var d = Math.hypot(q.x - x, q.t - y); if (d < m) { m = d; n = k; } }); if (m > 0.9) return false; sel = n; vers(x, y); }, vers); S.cv.style.cursor = 'grab'; S.cv.style.touchAction = 'none';
    dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- 3. dilatation du temps, vue par chacun ---------- */
  function Gamma(host) {
    var v = 0.6, t = 0, ref = 't', S = R.cad(host, [-1.6, 9.4, -0.7, 10.9], 'La ligne de la Terre, celle de la fusée, et la tranche « maintenant » de l\'une ou de l\'autre.', 480), info = T.infos(host, 'Pour la fusée, quand sa montre indique <b>00,0</b>, celle de la Terre indique <b>00,0</b>. C\'est la montre de la Terre qui retarde.'), ctl = T.commandes(host);
    var eT = T.etq(S, 'Terre', -0.2, 10.6, 'e', C.bleu), eF = T.etq(S, 'fusée', 0, 0, 's', C.rose), n1 = T.etq(S, '', 0, 0, 'e', C.bleu), n2 = T.etq(S, '', 0, 0, 's', C.rose);
    function dessiner() {
      T.effacer(S); var g = gam(v), k, u, tb, ta, n = Math.hypot(1, v);
      u = Math.min(t, 10); if (ref === 't') { tb = u; ta = u / g; } else { ta = u / g; tb = ta / g; }
      var X = g * v * ta, Y = g * ta;
      T.trait(S, 0, -0.4, 0, 10.9, C.bleu, 2.6); T.trait(S, 0, 0, v * 10.9, 10.9, C.rose, 2.6);
      for (k = 0; k <= 10; k++) { T.trait(S, -0.14, k, 0.14, k, C.bleu, 2); if (g * k < 10.8) T.trait(S, g * v * k - 0.14 / n, g * k + 0.14 * v / n, g * v * k + 0.14 / n, g * k - 0.14 * v / n, C.rose, 2); }
      T.trait(S, 0, tb, X, Y, ref === 't' ? C.bleu : C.rose, 2.4, [7, 5]); T.trait(S, 0, tb, -1.6, tb - (ref === 't' ? 0 : v * 1.6), ref === 't' ? C.bleu : C.rose, 1.2, [7, 5]); T.trait(S, X, Y, 9.4, Y + (ref === 't' ? 0 : v * (9.4 - X)), ref === 't' ? C.bleu : C.rose, 1.2, [7, 5]);
      var r = Math.max(13, S.W * 0.042); R.horloge(S, 0, tb, r, tb, 10, C.bleu); R.horloge(S, X, Y, r, ta, 10, C.rose);
      eF.pose(v * 10.6 + 0.3, 10.6); n1.texte(b(nf(tb, 1))); n1.pose(-0.72, tb + 0.3); n2.texte(b(nf(ta, 1))); n2.pose(X + 0.72, Y - 0.3);
      info.innerHTML = ref === 't' ? 'Pour la Terre, quand sa montre indique ' + b(nf(tb, 1)) + ', celle de la fusée indique ' + b(nf(ta, 1)) + '. C\'est la montre de la fusée qui retarde.' : 'Pour la fusée, quand sa montre indique ' + b(nf(ta, 1)) + ', celle de la Terre indique ' + b(nf(tb, 1)) + '. C\'est la montre de la Terre qui retarde.';
    }
    T.choix(T.boutons(ctl), [['t', 'Maintenant de la Terre'], ['f', 'Maintenant de la fusée']], ref, function (x) { ref = x; dessiner(); });
    D.slider(ctl, 'vitesse de la fusée', 0, 0.85, 0.01, v, R.txt, function (x) { v = x; dessiner(); });
    var an = T.animer(host, function (dt) { t += 1.7 * dt; if (t > 12.5) t = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) t = 10; dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- 3. effet Doppler ---------- */
  function Doppler(host) {
    var v = 0.6, t = 0, S = R.cad(host, [-1.2, 6.8, -0.3, 7.7], 'Une fusée envoie des éclairs réguliers à la Terre.', 440), info = T.infos(host, 'La fusée envoie un éclair par seconde de sa montre. La Terre en reçoit un toutes les <b>0,00 s</b> : le jaune devient plus rouge, et s\'assombrit.'), ctl = T.commandes(host);
    T.etq(S, 'Terre', -0.15, 7.45, 'e', C.bleu); var eF = T.etq(S, 'fusée', 0, 0, 's', C.rose);
    function dessiner() {
      T.effacer(S); var g = gam(v), k, x0 = v >= 0 ? 0.25 : 0.25 - v * 7.4, col = R.decale(Math.sqrt((1 + v) / (1 - v))), te, xe, ta, u, f = Math.min(t, 7.6);
      T.trait(S, 0, -0.3, 0, 7.7, C.bleu, 2.6); T.trait(S, x0, 0, x0 + v * 7.7, 7.7, C.rose, 2.6);
      for (k = 0; g * k < 7.6; k++) {
        te = g * k; xe = x0 + v * te; ta = te + xe; T.trait(S, xe, te, 0, ta, '#EEF0F3', 1.6);
        if (f > te) { u = Math.min(1, (f - te) / xe); T.trait(S, xe, te, xe * (1 - u), te + u * xe, LUM, 2.6); if (u < 1) T.rond(S, xe * (1 - u), te + u * xe, 4.5, LUM, '#fff'); else T.rond(S, 0, ta, 7, col, '#fff'); T.rond(S, xe, te, 5, LUM, '#fff'); }
      }
      R.fusee(S, x0 + v * f, f, S.W * 0.055, C.rose, v >= 0 ? 0 : Math.PI); eF.pose(x0 + v * 4 + 0.35, 4); var q = Math.sqrt((1 + v) / (1 - v));
      info.innerHTML = 'La fusée envoie un éclair par seconde de sa montre. La Terre en reçoit un toutes les ' + b(nf(q, 2) + ' s') + ' : ' + (Math.abs(v) < 0.03 ? 'le jaune reste jaune.' : 'le jaune vire ' + (q > 1.32 ? 'à l\'<b>infrarouge</b>, invisible.' : q > 1 ? 'au <b style="color:' + col + '">rouge</b>.' : q > 0.7 ? 'au <b style="color:' + col + '">bleu</b>.' : 'à l\'<b>ultraviolet</b>, invisible.'));
    }
    D.slider(ctl, 'vitesse de la fusée (− elle approche, + elle s\'éloigne)', -0.8, 0.8, 0.02, v, function (x) { return (x > 0 ? '+' : x < 0 ? '−' : '') + nf(Math.abs(x), 2) + ' c'; }, function (x) { v = x; dessiner(); });
    var an = T.animer(host, function (dt) { t += 1.2 * dt; if (t > 9) t = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) t = 8; dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- 4. les quatre longueurs de la transformation de Lorentz ---------- */
  function Triangles(host) {
    var v = 0.5, X = 2.2, Y = 3.2, S = R.cad(host, [-0.9, 7.4, -0.7, 7.4], 'Un évènement P repéré dans deux référentiels, et les deux triangles semblables.', 470), info = T.infos(host, 'Au repos : <span class="sym"><i>ct</i></span> = <b>0,00</b> + <b>0,00</b> = <b>0,00</b> et <span class="sym"><i>x</i></span> = <b>0,00</b> + <b>0,00</b> = <b>0,00</b>.<br>En mouvement : <span class="sym"><i>ct</i>′</span> = <b>0,00</b> et <span class="sym"><i>x</i>′</span> = <b>0,00</b>.'), ctl = T.commandes(host);
    var ea = T.etq(S, i('a'), 0, 0, 'e', C.vert), eb = T.etq(S, i('b'), 0, 0, 's', C.vert), es = T.etq(S, i('s'), 0, 0, null, C.vert), er = T.etq(S, i('r'), 0, 0, null, C.vert), eP = T.etq(S, '<b>P</b>', 0, 0, 's', C.encre), e1 = T.etq(S, R.s('<i>ct</i>′'), 0, 0, 's', C.rose), e2 = T.etq(S, R.s('<i>x</i>′'), 0, 0, null, C.rose);
    T.etq(S, i('ct'), -0.2, 7.2, 'e', C.bleu); T.etq(S, i('x'), 7.3, -0.35, 'e', C.bleu);
    function dessiner() {
      T.effacer(S); var g = gam(v), qx = g * v * Y, qy = g * Y, px = qx + g * X, py = qy + g * v * X;
      R.quadrillage(S, 0, 7, 0, 7); R.poly(S, [[0, 0], [0, qy], [qx, qy]], 'rgba(0,108,101,.20)', C.vert, 1.4); R.poly(S, [[qx, qy], [px, qy], [px, py]], 'rgba(0,108,101,.20)', C.vert, 1.4);
      T.trait(S, 0, 0, 7.4, 7.4, LUM, 2); T.trait(S, 0, 0, 0, 7.4, C.bleu, 2.2); T.trait(S, 0, 0, 7.4, 0, C.bleu, 2.2); T.trait(S, 0, 0, v * 7.4, 7.4, C.rose, 2.6); T.trait(S, 0, 0, 7.4, v * 7.4, C.rose, 2.6);
      T.trait(S, px, py, g * X, g * v * X, C.rose, 1.6, [6, 4]); T.trait(S, px, py, qx, qy, C.rose, 1.6, [6, 4]); T.trait(S, px, py, 0, py, C.bleu, 1.4, [3, 4]); T.trait(S, px, py, px, 0, C.bleu, 1.4, [3, 4]);
      T.rond(S, qx, qy, 5, C.rose, '#fff'); T.rond(S, g * X, g * v * X, 5, C.rose, '#fff'); T.rond(S, px, py, 8, C.encre, '#fff');
      ea.pose(-0.15, qy / 2); es.pose(qx * 0.5, qy + 0.27); es.voir(qx > 0.5); er.pose((qx + px) / 2, qy - 0.27); eb.pose(px + 0.15, (qy + py) / 2); eb.voir(py - qy > 0.35); eP.pose(px + 0.25, py + 0.25); e1.pose(v * 7.1 + 0.18, 7.0); e2.pose(7.1, v * 7.1 + 0.35);
      info.innerHTML = 'Au repos : ' + i('ct') + ' = ' + b(nf(qy, 2)) + ' + ' + b(nf(py - qy, 2)) + ' = ' + b(nf(py, 2)) + ' et ' + i('x') + ' = ' + b(nf(qx, 2)) + ' + ' + b(nf(px - qx, 2)) + ' = ' + b(nf(px, 2)) + '.<br>En mouvement : ' + R.s('<i>ct</i>′') + ' = ' + b(nf(Y, 2)) + ' et ' + R.s('<i>x</i>′') + ' = ' + b(nf(X, 2)) + '.';
    }
    function borne() { var g = gam(v), m = Math.max(g * (v * Y + X), g * (Y + v * X)) / 6.9; if (m > 1) { X /= m; Y /= m; } }
    D.slider(ctl, 'vitesse', 0, 0.75, 0.01, v, R.txt, function (x) { v = x; borne(); dessiner(); });
    function vers(x, y) { var g = gam(v); X = Math.max(0.3, g * (x - v * y)); Y = Math.max(0.3, g * (y - v * x)); borne(); dessiner(); }
    T.glisser(S, function (x, y) { var g = gam(v); if (Math.hypot(x - g * (v * Y + X), y - g * (Y + v * X)) > 1) return false; vers(x, y); }, vers); S.cv.style.cursor = 'grab'; S.cv.style.touchAction = 'none';
    dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- 4. la perche et la grange : v = 0,6 ; grange de 4, perche de 5 ---------- */
  function Grange(host) {
    var v = 0.6, g = 1.25, t = -4.5, ref = 'g', S0 = T.cadre(host, 0.19, [-7, 7, -0.5, 2.16], 'La grange et la perche à l\'instant choisi.', 560), S = R.cad(host, [-7, 7, -4.6, 4.6], 'Les bandes d\'espace-temps balayées par la grange et par la perche, coupées par une tranche.', 560), info = T.infos(host, 'Dans le référentiel de la perche, elle mesure 5 et la grange 3,2. L\'avant est déjà sorti, l\'arrière n\'est pas encore entré : <b>elle ne tient pas</b>.'), ctl = T.commandes(host);
    T.etq(S, 'grange', 0, 4.25, null, C.bleu); T.etq(S, 'perche', 4.2, 3.2, null, '#8A5A0B'); T.etq(S, 'temps', -6.9, 4.3, 's', C.doux);
    function dessiner() {
      T.effacer(S0); T.effacer(S); var pg = ref === 'g', lg = pg ? 4 : 3.2, lp = pg ? 4 : 5, cg = pg ? 0 : -v * t, cp = pg ? v * t : 0, gc = S0.ctx, dedans = cp - lp / 2 >= cg - lg / 2 - 0.03 && cp + lp / 2 <= cg + lg / 2 + 0.03;
      R.poly(S0, [[cg - lg / 2, 0], [cg - lg / 2, 1.3], [cg, 2.05], [cg + lg / 2, 1.3], [cg + lg / 2, 0]], dedans ? 'rgba(0,108,101,.22)' : 'rgba(11,79,124,.16)', dedans ? C.vert : C.bleu, 2);
      T.trait(S0, -7, 0, 7, 0, C.gris, 1.4); T.trait(S0, cp - lp / 2, 0.6, cp + lp / 2, 0.6, '#C98A1B', 7); T.rond(S0, cp + lp / 2, 0.6, 5, C.rose, '#fff'); T.rond(S0, cp - lp / 2, 0.6, 5, C.violet, '#fff');
      R.poly(S, [[-2, -5], [2, -5], [2, 5], [-2, 5]], 'rgba(11,79,124,.16)', C.bleu, 1.5); R.poly(S, [[-2 - 3, -5], [2 - 3, -5], [2 + 3, 5], [-2 + 3, 5]], 'rgba(224,162,27,.28)', '#C98A1B', 1.5);
      function y(x) { return pg ? t : t / g + v * x; } T.trait(S, -7, y(-7), 7, y(7), C.encre, 2.2);
      // la perche sur la tranche, et ses deux bouts : x = ±2 + v y(x)
      var xa = pg ? 2 + v * t : (2 + v * t / g) / (1 - v * v), xr = pg ? -2 + v * t : (-2 + v * t / g) / (1 - v * v); T.trait(S, xr, y(xr), xa, y(xa), '#C98A1B', 6); T.rond(S, xa, y(xa), 6, C.rose, '#fff'); T.rond(S, xr, y(xr), 6, C.violet, '#fff');
      var sorti = cp + lp / 2 > cg + lg / 2 + 0.03, entre = cp - lp / 2 >= cg - lg / 2 - 0.03;
      info.innerHTML = (pg ? 'Dans le référentiel de la grange, elle mesure 4 et la perche 4. ' : 'Dans le référentiel de la perche, elle mesure 5 et la grange 3,2. ') + (dedans ? '<b>La perche tient tout entière dans la grange.</b>' : sorti && !entre ? 'L\'avant est déjà sorti, l\'arrière n\'est pas encore entré : <b>elle ne tient pas</b>.' : sorti ? 'La perche ressort.' : 'La perche arrive.');
    }
    T.choix(T.boutons(ctl), [['g', 'Référentiel de la grange'], ['p', 'Référentiel de la perche']], ref, function (x) { ref = x; dessiner(); });
    var st = D.slider(ctl, 'instant', -4.5, 4.5, 0.05, t, function (x) { return (x < -0.001 ? '−' : '') + nf(Math.abs(x), 1); }, function (x) { t = x; an.marche(false); dessiner(); }), pause = 0;
    var an = T.animer(host, function (dt) { if (pause > 0) { pause -= dt; return; } var av = t; t += 1.3 * dt; if (av < 0 && t >= 0) { t = 0; pause = 1.4; } if (t > 4.5) t = -4.5; st.set(t); dessiner(); }, T.boutons(ctl)); if (!an.anime) { t = 0; st.set(0); } dessiner(); T.suivre([S0, S], dessiner);
  }

  /* ---------- 5. tous les observateurs notent la même durée ---------- */
  function Hyperbole(host) {
    var u = 0, mode = 't', V = [0, 0.2, 0.4, 0.6, 0.75, 0.86, 0.93], S = R.cad(host, [-0.5, 8, -0.5, 8], 'Des observateurs de vitesses différentes notent le même temps sur leur montre : les points forment une hyperbole.', 470), info = T.infos(host, 'Chacun marque un point à la distance <b>0,0</b> de l\'origine, à l\'instant zéro de son propre référentiel.'), ctl = T.commandes(host);
    var cou = [C.bleu, C.violet, C.rose, C.rouge, C.ocre, '#7A8B1E', C.vert], ex = T.etq(S, 'temps', 0.15, 7.75, 's', C.doux); T.etq(S, 'espace', 7.9, -0.25, 'e', C.doux); T.etq(S, 'lumière', 7.95, 6.5, 'e', '#A06D0B');
    function pt(v, q) { var g = gam(v); return mode === 't' ? [g * v * q, g * q] : [g * q, g * v * q]; }
    function dessiner() {
      T.effacer(S); R.quadrillage(S, 0, 8, 0, 8); T.trait(S, 0, 0, 8, 8, LUM, 2.6); T.trait(S, 0, 0, 0, 8, C.gris, 1.2); T.trait(S, 0, 0, 8, 0, C.gris, 1.2);
      var q = Math.min(u, 4), k, m;
      V.forEach(function (v, n) { var a = pt(v, 9); T.trait(S, 0, 0, a[0], a[1], cou[n], 1.6); });
      for (m = 1; m <= 4; m++) if (q >= m) { var xs = [], ys = []; for (k = 0; k <= 60; k++) { var h = 2.2 * k / 60, c = m * Math.cosh(h), s = m * Math.sinh(h); xs.push(mode === 't' ? s : c); ys.push(mode === 't' ? c : s); } T.courbe(S, xs, ys, 'rgba(51,65,85,.55)', 1.8, [6, 4]); V.forEach(function (v, n) { var a = pt(v, m); T.rond(S, a[0], a[1], 4, cou[n], '#fff'); }); }
      V.forEach(function (v, n) { var a = pt(v, q); T.rond(S, a[0], a[1], 7, cou[n], '#fff'); });
      info.innerHTML = mode === 't' ? 'Toutes ces montres indiquent ' + b(nf(q, 1) + ' s') + '. Elles sont parties ensemble de l\'origine.' : 'Chacun marque un point à la distance ' + b(nf(q, 1)) + ' de l\'origine, à l\'instant zéro de son propre référentiel.';
    }
    T.choix(T.boutons(ctl), [['t', 'La même durée'], ['x', 'La même longueur']], mode, function (x) { mode = x; u = an.anime ? 0 : 4; dessiner(); });
    var an = T.animer(host, function (dt) { u += 0.8 * dt; if (u > 6) u = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) u = 4; dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- 5. rotation ordinaire et rotation hyperbolique ---------- */
  function Rotation(host) {
    var a = 0.45, z = T.duo(host), L = 3.4, A = R.cad(z[0], [-L, L, -L, L], 'Une rotation ordinaire : le point glisse sur un cercle.', 330), B = R.cad(z[1], [-L, L, -L, L], 'Une rotation hyperbolique : le point glisse sur une hyperbole.', 330), i1 = T.infos(z[0], '<b>−0,00</b>² + <b>−0,00</b>² = <b>4,00</b>'), i2 = T.infos(z[1], '<b>−0,00</b>² − <b>−0,00</b>² = <b>4,00</b>'), ctl = T.commandes(host);
    function n(x) { return b((x < -0.004 ? '−' : '') + nf(Math.abs(x), 2)); }
    T.etq(A, i('y'), 0.15, 3.2, 's', C.doux); T.etq(A, i('x'), 3.3, -0.25, 'e', C.doux); T.etq(B, i('ct'), 0.15, 3.2, 's', C.doux); T.etq(B, i('x'), 3.3, -0.25, 'e', C.doux);
    function grille(S, M, coul) { for (var k = -4; k <= 4; k++) { var p = [M[0] * k, M[1] * k], q = [M[2] * k, M[3] * k]; T.trait(S, p[0] - 4 * M[2], p[1] - 4 * M[3], p[0] + 4 * M[2], p[1] + 4 * M[3], coul, k ? 1 : 2.2); T.trait(S, q[0] - 4 * M[0], q[1] - 4 * M[1], q[0] + 4 * M[0], q[1] + 4 * M[1], coul, k ? 1 : 2.2); } }
    function dessiner() {
      var th = a * Math.PI / 2, et = a * 1.25, k, xs = [], ys = [], xb = [], yb = [], c = Math.cos(th), s = Math.sin(th), h = Math.cosh(et), q = Math.sinh(et);
      T.effacer(A); T.effacer(B); grille(A, [c, -s, s, c], '#E9CFDC'); grille(B, [h, q, q, h], '#E9CFDC');
      for (k = 0; k <= 80; k++) { xs.push(2 * Math.cos(D.TAU * k / 80)); ys.push(2 * Math.sin(D.TAU * k / 80)); var e = -1.6 + 3.2 * k / 80; xb.push(2 * Math.sinh(e)); yb.push(2 * Math.cosh(e)); }
      T.trait(A, -L, 0, L, 0, C.gris, 1); T.trait(A, 0, -L, 0, L, C.gris, 1); T.trait(B, -L, 0, L, 0, C.gris, 1); T.trait(B, 0, -L, 0, L, C.gris, 1); T.trait(B, -L, -L, L, L, LUM, 1.8); T.trait(B, -L, L, L, -L, LUM, 1.8);
      T.courbe(A, xs, ys, C.vert, 2.2); T.courbe(B, xb, yb, C.vert, 2.2); T.courbe(B, xb, yb.map(function (y) { return -y; }), 'rgba(0,108,101,.3)', 1.6);
      T.fleche(A, 0, 0, 2 * s, 2 * c, C.rose, 3.4, 11); T.fleche(B, 0, 0, 2 * q, 2 * h, C.rose, 3.4, 11);
      i1.innerHTML = n(2 * s) + '² + ' + n(2 * c) + '² = <b>4,00</b>'; i2.innerHTML = n(2 * h) + '² − ' + n(2 * q) + '² = <b>4,00</b>';
    }
    var sl = D.slider(ctl, 'tourner', -1, 1, 0.01, a, function (x) { return (x < -0.001 ? '−' : '') + nf(Math.abs(x), 2); }, function (x) { a = x; an.marche(false); dessiner(); }), ph = 0.45;
    var an = T.animer(host, function (dt) { ph += 0.6 * dt; a = 0.85 * Math.sin(ph); sl.set(a); dessiner(); }, T.boutons(ctl)); dessiner(); T.suivre([A, B], dessiner);
  }

  /* ---------- 5. l'hyperbole au compas ---------- */
  function Compas(host) {
    var x = 2, vus = {}, s = 2, S = R.cad(host, [-1.4, 6.4, -0.6, 6.4], 'Construction au compas d\'un point de l\'hyperbole.', 440), info = T.infos(host, 'Rayon du cercle : √(<b>0,0</b>² + 2²) = <b>0,00</b>. C\'est la hauteur du point.'), ctl = T.commandes(host);
    T.etq(S, i('s'), -0.2, s, 'e', C.vert); var eX = T.etq(S, i('x'), 0, 0, null, C.bleu), eP = T.etq(S, i('ct'), 0, 0, 's', C.rose);
    function dessiner() {
      T.effacer(S); var r = Math.hypot(x, s), k, xs = [], ys = [], f = Math.atan2(s, -x);
      R.quadrillage(S, 0, 6, 0, 6); T.trait(S, 0, 0, 0, 6.4, C.gris, 1.4); T.trait(S, 0, 0, 6.4, 0, C.gris, 1.4); T.trait(S, 0, 0, 6.4, 6.4, R.PALE, 1.6);
      for (k = 0; k <= 50; k++) { var a = f + 0.12 - (f + 0.12 - Math.PI / 2 + 0.35) * k / 50; xs.push(x + r * Math.cos(a)); ys.push(r * Math.sin(a)); } T.courbe(S, xs, ys, C.doux, 1.8, [6, 5]);
      T.trait(S, x, 0, x, 6.4, C.bleu, 1.2, [3, 4]); T.trait(S, x, 0, 0, s, C.rose, 2.6); T.trait(S, x, 0, x, r, C.rose, 2.6);
      Object.keys(vus).forEach(function (q) { q = +q / 4; T.rond(S, q, Math.hypot(q, s), 4, 'rgba(0,108,101,.65)'); });
      if (Object.keys(vus).length > 20) T.trace(S, function (q) { return Math.sqrt(q * q + s * s); }, 0, 6.3, 60, C.vert, 2.4);
      T.rond(S, 0, s, 6, C.vert, '#fff'); T.rond(S, x, 0, 5.5, C.bleu, '#fff'); T.rond(S, x, r, 7, C.rose, '#fff'); eX.pose(x, -0.33); eP.pose(x + 0.2, r / 2);
      info.innerHTML = 'Rayon du cercle : √(' + b(nf(x, 1)) + '² + 2²) = ' + b(nf(r, 2)) + '. C\'est la hauteur du point.';
    }
    function met(y) { x = y; vus[Math.round(x * 4)] = 1; dessiner(); }
    var sl = D.slider(ctl, 'abscisse de la pointe', 0, 5.8, 0.05, x, function (y) { return nf(y, 1); }, function (y) { an.marche(false); met(y); }), bt = T.boutons(ctl), sens = 1;
    var an = T.animer(host, function (dt) { var y = x + sens * 1.1 * dt; if (y > 5.8) { y = 5.8; sens = -1; } if (y < 0) { y = 0; sens = 1; } sl.set(y); met(y); }, bt); D.bouton(bt, 'Effacer', function () { vus = {}; dessiner(); }); met(x); T.suivre(S, dessiner);
  }

  /* ---------- 6. le vecteur énergie-impulsion ---------- */
  function Energie(host) {
    var v = 0.5, mode = 'm', m = 1.6, S = R.cad(host, [-4.6, 4.6, -0.5, 6.3], 'La flèche énergie-impulsion glisse sur une hyperbole quand on change de vitesse.', 520), info = T.infos(host, 'L\'énergie vaut <b>0,00 fois</b> l\'énergie de repos. Mouvement dans l\'espace : <b>0,00</b>. Newton aurait dit <b>0,00</b>.<br>Ce qui ne change pas : la masse.'), ctl = T.commandes(host);
    T.etq(S, 'temps : ' + i('E') + '/' + i('c'), 0.15, 6.05, 's', C.doux); T.etq(S, 'espace : ' + i('p'), 4.5, -0.27, 'e', C.doux); var eM = T.etq(S, R.s('<i>mc</i>'), 0, 0, 'e', C.vert), eE = T.etq(S, '', 0, 0, 'e', C.bleu);
    function dessiner() {
      T.effacer(S); var g = gam(v), k = Math.sqrt((1 + v) / (1 - v)), p, E;
      if (mode === 'm') { p = g * m * v; E = g * m; } else { p = 1.4 * k; E = p; }
      T.trait(S, -4.6, 0, 4.6, 0, C.gris, 1.2); T.trait(S, 0, -0.5, 0, 6.3, C.gris, 1.2); T.trait(S, 0, 0, 6.3, 6.3, LUM, 2.2); T.trait(S, 0, 0, -6.3, 6.3, LUM, 2.2);
      if (mode === 'm') { T.trace(S, function (x) { return Math.sqrt(x * x + m * m); }, -4.6, 4.6, 90, C.vert, 2, [6, 4]); T.rond(S, 0, m, 5, C.vert, '#fff'); }
      T.trait(S, p, E, 0, E, C.bleu, 1.4, [3, 4]); T.trait(S, p, E, p, 0, C.rose, 1.4, [3, 4]); T.trait(S, 0, 0, 0, E, 'rgba(11,79,124,.35)', 8); T.trait(S, 0, 0, p, 0, 'rgba(151,14,83,.35)', 8); T.fleche(S, 0, 0, p, E, mode === 'm' ? C.encre : '#C98A1B', 3.6, 12);
      eM.voir(mode === 'm'); eM.pose(p >= 0 ? -0.2 : 0.2, m - 0.25, p >= 0 ? 'e' : 's'); eE.texte(i('E') + '/' + i('c')); eE.pose(p >= 0 ? -0.2 : 0.2, E + 0.1, p >= 0 ? 'e' : 's'); eE.voir(E > m + 0.45 || mode !== 'm');
      info.innerHTML = mode === 'm' ? 'L\'énergie vaut ' + b(nf(g, 2) + ' fois') + ' l\'énergie de repos, dont ' + b(nf(g - 1, 2)) + ' de mouvement. Newton aurait dit ' + b(nf(v * v / 2, 2)) + '.<br>À l\'arrêt, la flèche ne disparaît pas : il reste ' + R.s('<i>mc</i>') + '.' : 'Pour cet observateur, l\'éclair a ' + b(nf(k, 2) + ' fois') + ' son énergie de départ.<br>La flèche s\'allonge ou raccourcit, mais reste à 45°. Aucun observateur ne la redresse.';
    }
    T.choix(T.boutons(ctl), [['m', 'Un corps qui a une masse'], ['l', 'Un éclair de lumière']], mode, function (x) { mode = x; dessiner(); });
    D.slider(ctl, 'vitesse (du corps, ou de l\'observateur qui vient vers l\'éclair)', -0.88, 0.88, 0.01, v, function (x) { return (x < -0.001 ? '−' : '') + nf(Math.abs(x), 2) + ' c'; }, function (x) { v = x; dessiner(); });
    dessiner(); T.suivre(S, dessiner);
  }

  T.poser({ 'rg-film': Film, 'rg-flash': Flash, 'rg-synchro': Synchro, 'rg-vitesses': Vitesses, 'rg-cones': Cones, 'rg-gamma': Gamma, 'rg-doppler': Doppler, 'rg-triangles': Triangles, 'rg-grange': Grange, 'rg-hyperbole': Hyperbole, 'rg-rotation': Rotation, 'rg-compas': Compas, 'rg-energie': Energie });
})();
