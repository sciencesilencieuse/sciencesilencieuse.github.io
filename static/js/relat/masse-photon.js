/* Relativité restreinte, la masse du photon (physique/relatres/masse-photon). Nécessite outils.js.
   ph-proton, ph-balance, ph-suivre, ph-triangle, ph-boite */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, R = window.Rel;
  if (!R) return;
  var C = T.C, nf = D.nf, LUM = R.LUM, TAU = D.TAU;
  function b(x) { return '<b>' + x + '</b>'; }
  function rect(S, x0, y0, x1, y1, fond, bord, ep) { R.poly(S, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], fond, bord, ep); }
  function onde(S, x, y, L, lam, amp, coul, ep, ph) { var xs = [], ys = [], k, n = 90; for (k = 0; k <= n; k++) { var s = k / n; xs.push(x - L / 2 + L * s); ys.push(y + amp * Math.pow(Math.sin(Math.PI * s), 2) * Math.sin(TAU * (L * (s - 0.5)) / lam + (ph || 0))); } T.courbe(S, xs, ys, coul, ep); }

  /* ---------- ce qui pèse dans un proton ---------- */
  function Proton(host) {
    var t = 0, S = R.cad(host, [-5, 5, -1.9, 1.9], 'Un proton : trois quarks légers, agités, tenus par le champ fort.', 560), S2 = T.cadre(host, 0.13, [0, 100, 0, 13], 'Répartition de la masse du proton.', 560), ctl = T.commandes(host);
    T.etq(S2, 'masse des trois quarks : <b>1 %</b>', 0, 2.2, 's', C.rose); T.etq(S2, 'énergie des quarks et de leurs liens : <b>99 %</b>', 100, 2.2, 'e', '#8A5A00');
    function pos(k) { var a = k * TAU / 3 + 0.9 * t; return [0.95 * Math.cos(a) + 0.33 * Math.sin(5.1 * t + 2 * k), 0.95 * Math.sin(a) + 0.33 * Math.cos(6.3 * t + 1.3 * k)]; }
    function dessiner() {
      T.effacer(S); T.effacer(S2); var P = [pos(0), pos(1), pos(2)], k, j, m = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3], r = S.W / 10;
      for (k = 4; k > 0; k--) T.rond(S, 0, 0, r * (1.05 + 0.18 * k), 'rgba(224,161,27,' + (0.05 + 0.03 * (4 - k)) + ')');
      P.forEach(function (p, i) { var xs = [], ys = [], dx = m[0] - p[0], dy = m[1] - p[1], l = Math.hypot(dx, dy) || 1; for (j = 0; j <= 40; j++) { var s = j / 40, h = 0.1 * Math.sin(Math.PI * s) * Math.sin(TAU * 4 * s + 9 * t + i); xs.push(p[0] + dx * s - dy / l * h); ys.push(p[1] + dy * s + dx / l * h); } T.courbe(S, xs, ys, LUM, 2.6); });
      P.forEach(function (p, i) { T.rond(S, p[0], p[1], 7, [C.rose, C.rose, C.bleu][i], '#fff'); });
      rect(S2, 0, 6, 1, 12, C.rose); rect(S2, 1, 6, 100, 12, R.PALE, LUM, 1);
    }
    T.animer(host, function (dt) { t += 0.8 * dt; dessiner(); }, T.boutons(ctl)); dessiner(); T.suivre([S, S2], dessiner);
  }

  /* ---------- la balance ---------- */
  function Balance(host) {
    var q = 0, e = 0.6, t = 0, S = R.cad(host, [-5, 5, -0.2, 5.2], 'Une balance et l\'objet posé dessus.', 520), aff = T.etq(S, '', 0, 0.75, null, '#fff'), info = T.infos(host, 'Énergie de mouvement ajoutée : <b>00 J</b>. La balance roule <b>avec la balle</b> et affiche la même valeur : la masse n\'a pas changé.'), ctl = T.commandes(host), mol = [], ph = [], k;
    for (k = 0; k < 26; k++) mol.push([Math.random(), Math.random(), Math.random() * 9, Math.random() * 9]); for (k = 0; k < 9; k++) ph.push([Math.random(), Math.random(), Math.random() * TAU]);
    function masse(E) { var m = E / 8.98755e16 * 1e15; return m < 1000 ? nf(m, m < 10 ? 2 : 0) + ' pg' : nf(m / 1000, 1) + ' ng'; }   // picogrammes : 1 pg = 1e-15 kg
    function dessiner() {
      T.effacer(S); var j, xs, ys, E, m = '', bal = q === 3, h;
      if (bal) { for (j = -2; j < 5; j++) { var X = ((j * 2.6 - 5 * e * t) % 13 + 19.5) % 13 - 6.5; R.arbre(S, X, 0, S.H * 0.55, 0.22); } }
      T.trait(S, -5, 0, 5, 0, C.gris, 1.4);
      rect(S, -1.9, 0.25, 1.9, 1.2, '#334155'); rect(S, -2.5, 1.32, 2.5, 1.5, '#94A3B8'); T.trait(S, 0, 1.2, 0, 1.35, '#64748B', 6); if (bal) { T.rond(S, -1.4, 0.17, S.W * 0.017, '#64748B'); T.rond(S, 1.4, 0.17, S.W * 0.017, '#64748B'); }
      if (q === 0) { h = 3 - 1.7 * e; xs = []; ys = []; for (j = 0; j <= 240; j++) { xs.push(0.72 * Math.cos(TAU * 7 * j / 240)); ys.push(1.72 + (h - 0.2) * j / 240 + 0.09 * Math.sin(TAU * 7 * j / 240)); } T.courbe(S, xs, ys, C.violet, 2.6); rect(S, -1, 1.5, 1, 1.68, '#475569'); rect(S, -1, 1.55 + h, 1, 1.73 + h, '#475569'); T.trait(S, -0.95, 1.6, -0.95, 1.6 + h, '#475569', 2); T.trait(S, 0.95, 1.6, 0.95, 1.6 + h, '#475569', 2); E = 100 * e * e; m = 'Énergie mise dans le ressort : ' + b(nf(E, 0) + ' J') + '. Masse en plus : ' + b(masse(E)) + '.'; }
      else if (q === 1) { R.poly(S, [[-0.95, 1.5], [0.95, 1.5], [1.2, 3.9], [-1.2, 3.9]], '#F8FAFC', '#94A3B8', 2); R.poly(S, [[-0.9, 1.62], [0.9, 1.62], [1.07, 3.4], [-1.07, 3.4]], 'rgb(' + Math.round(150 + 60 * e) + ',' + Math.round(110 - 30 * e) + ',70)'); mol.forEach(function (o) { var a = 0.03 + 0.16 * e; T.rond(S, -0.72 + 1.44 * o[0] + a * Math.sin(13 * t + o[2]), 1.85 + 1.3 * o[1] + a * Math.cos(11 * t + o[3]), 3, 'rgba(255,255,255,.85)'); }); for (j = -1; j <= 1; j++) if (e > 0.25) { xs = []; ys = []; for (h = 0; h <= 20; h++) { xs.push(j * 0.45 + 0.09 * Math.sin(h * 0.5 - 3 * t + j)); ys.push(4.05 + 0.9 * e * h / 20); } T.courbe(S, xs, ys, 'rgba(100,116,139,.4)', 2); } E = 62800 * e; m = 'Le café passe de 20 à ' + nf(20 + 60 * e, 0) + ' °C, soit ' + b(nf(E / 1000, 0) + ' kJ') + '. Masse en plus : ' + b(masse(E)) + '.'; }
      else if (q === 2) { rect(S, -1.6, 1.5, 1.6, 4.3, 'rgba(224,161,27,' + (0.05 + 0.3 * e) + ')', '#64748B', 4); ph.slice(0, Math.round(9 * e)).forEach(function (o) { var tri = function (u) { u = ((u % 2) + 2) % 2; return u < 1 ? u : 2 - u; }, x = -1.2 + 2.4 * tri(o[0] + 1.1 * t * Math.cos(o[2])), y = 1.9 + 2 * tri(o[1] + 1.1 * t * Math.sin(o[2])); onde(S, x, y, 0.7, 0.2, 0.14, '#B8680A', 1.8, 6 * t); }); E = 1e6 * e; m = 'Énergie de la lumière enfermée : ' + b(nf(E / 1000, 0) + ' kJ') + '. Masse en plus : ' + b(masse(E)) + '.'; }
      else { T.rond(S, 0, 2.05, S.W * 0.052, '#C9D94A', '#8A9A1E'); E = 0.5 * 0.058 * Math.pow(50 * e, 2); m = 'Énergie de mouvement ajoutée : ' + b(nf(E, 0) + ' J') + '. La balance roule ' + b('avec la balle') + ' et affiche la même valeur : la masse n\'a pas changé.'; if (e > 0.05) T.fleche(S, 1.1, 2.6, 1.1 + 2.6 * e, 2.6, C.rose, 3, 10); }
      aff.texte('<b style="text-shadow:none">' + (q === 3 || E < 0.5 ? 'm' : 'm + ' + masse(E)) + '</b>'); info.innerHTML = m;
    }
    var bs = T.boutons(ctl); T.choix(bs, [[0, 'Un ressort'], [1, 'Un café'], [2, 'Une boîte de lumière'], [3, 'Une balle lancée']], 0, function (x) { q = x; dessiner(); });
    D.slider(ctl, 'énergie ajoutée', 0, 1, 0.01, e, function (x) { return nf(100 * x, 0) + ' %'; }, function (x) { e = x; dessiner(); });
    T.animer(host, function (dt) { t += dt; dessiner(); }, bs); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- courir après une balle, courir après un photon ---------- */
  function Suivre(host) {
    var q = 0, v = 0, t = 0, x = 0, U = 0.6, S = R.cad(host, [0, 12, 0, 2.7], 'Vous roulez vers la droite, l\'objet est devant vous.', 600), G = T.cadre(host, 0.42, [-0.04, 1.03, -0.22, 2.1], 'L\'énergie mesurée en fonction de votre vitesse.', 480), info = T.infos(host, 'La balle vous fuit à <b>−0,00 c</b>. Énergie mesurée : <b>0,00</b> <i>mc</i>². Vous l\'avez rattrapée : ce qui reste est son énergie au repos.'), ctl = T.commandes(host);
    T.etq(G, 'énergie mesurée', 0.012, 1.98, 's', C.doux); T.etq(G, 'votre vitesse', 1.02, -0.13, 'e', C.doux); var eR = T.etq(G, '<i>mc</i>²', -0.0, 1, 's', C.vert), eB = T.etq(G, '', 0, 0, 's', C.rose);
    function En(w) { return q ? Math.sqrt((1 - w) / (1 + w)) : R.gam(U) * R.gam(w) * (1 - U * w); }
    function dessiner() {
      T.effacer(S); T.effacer(G); var j, E = En(v), rel = q ? 1 : (U - v) / (1 - U * v), X;
      for (j = 0; j < 6; j++) { X = (((j * 2.6 - 2.6 * v * t) % 15.6) + 15.6) % 15.6 - 1.8; R.arbre(S, X, 0.35, S.H * 0.55, 0.25); } T.trait(S, 0, 0.35, 12, 0.35, C.gris, 1.6); R.voiture(S, 1.7, 0.35, S.H * 0.3, C.bleu, 1, 1);
      X = 3.4 + (((x % 8) + 8) % 8); if (q) onde(S, X, 1.35, 2.2, 0.34 / E, 0.42, R.decale(1 / E), 2.6, 0); else { T.rond(S, X, 0.75, S.W * 0.018, '#C9D94A', '#8A9A1E'); if (Math.abs(rel) > 0.02) T.fleche(S, X, 1.35, X + 1.6 * rel, 1.35, C.rose, 3, 9); }
      T.trait(G, 0, 0, 1.02, 0, C.gris, 1.3); T.trait(G, 0, 0, 0, 2.1, C.gris, 1.3); T.trait(G, 1, 0, 1, 2.1, LUM, 2, [5, 4]); if (!q) T.trait(G, 0, 1, 1, 1, C.vert, 1.6, [6, 4]); eR.voir(!q); if (!q) eR.pose(0.02, 0.86);
      T.trace(G, En, 0, q ? 0.9999 : 0.945, 120, C.rose, 3); T.rond(G, v, E, 7, C.rose, '#fff'); eB.voir(false);
      info.innerHTML = q ? 'Le photon vous fuit toujours à ' + b('1,00 <i>c</i>') + '. Énergie mesurée : ' + b(nf(100 * E, 0) + ' %') + ' de sa valeur sur la route. ' + (v > 0.9 ? 'Elle baisse sans fin, sans jamais buter sur un minimum.' : '') : (rel < -0.005 ? 'Vous avez dépassé la balle, elle recule à ' : 'La balle vous fuit à ') + b(nf(Math.abs(rel), 2) + ' <i>c</i>') + '. Énergie mesurée : ' + b(nf(E, 2)) + ' <i>mc</i>². ' + (Math.abs(rel) < 0.015 ? 'Vous l\'avez rattrapée : ce qui reste est son énergie au repos.' : '');
    }
    var bs = T.boutons(ctl); T.choix(bs, [[0, 'Une balle à 0,6 <i>c</i>'], [1, 'Un photon']], 0, function (y) { q = y; x = 0; dessiner(); });
    D.slider(ctl, 'votre vitesse', 0, 0.94, 0.01, v, R.txt, function (y) { v = y; dessiner(); });
    T.animer(host, function (dt) { t += dt; x += 2.6 * dt * (q ? 1 : (U - v) / (1 - U * v)); dessiner(); }, bs); dessiner(); T.suivre([S, G], dessiner);
  }

  /* ---------- le triangle de l'énergie ---------- */
  function Triangle(host) {
    var m = 1.5, p = 2, S = R.cad(host, [-0.5, 5.4, -0.65, 3.4], 'Un triangle rectangle : quantité de mouvement à la base, masse en hauteur, énergie en hypoténuse.', 500), info = T.infos(host, 'Vitesse = base ÷ hypoténuse = <b>0,00 c</b>. Pas de masse : le triangle est plat, <b>la vitesse est <i>c</i></b>, quelle que soit l\'énergie.'), ctl = T.commandes(host);
    var eP = T.etq(S, '', 0, 0, null, C.bleu), eM = T.etq(S, '', 0, 0, 's', C.rose), eE = T.etq(S, '', 0, 0, 'e', C.encre);
    function dessiner() {
      T.effacer(S); var E = Math.hypot(p, m), v = E > 0 ? p / E : 0; R.quadrillage(S, 0, 5, 0, 3); T.trait(S, -0.2, 0, 5.4, 0, C.gris, 1.2);
      R.poly(S, [[0, 0], [p, 0], [p, m]], 'rgba(224,161,27,.13)'); T.trait(S, 0, 0, p, 0, C.bleu, 5); T.trait(S, p, 0, p, m, C.rose, 5); T.trait(S, 0, 0, p, m, m < 0.01 ? '#C98A1B' : C.encre, 4); T.rond(S, p, m, 8, C.encre, '#fff');
      eP.texte('<i>pc</i> = ' + nf(p, 1)); eP.pose(p / 2, -0.32); eP.voir(p > 0.5); eM.texte('<i>mc</i>² = ' + nf(m, 1)); eM.pose(p + 0.15, m / 2); eM.voir(m > 0.2); eE.texte('<i>E</i> = ' + nf(E, 2)); eE.pose(p / 2 - 0.15, m / 2 + 0.3); eE.voir(m > 0.25 || p > 1);
      info.innerHTML = E < 0.05 ? 'Ni masse, ni mouvement : il n\'y a <b>rien</b>.' : 'Vitesse = base ÷ hypoténuse = ' + b(nf(v, 2) + ' <i>c</i>') + '. ' + (m < 0.01 ? 'Pas de masse : le triangle est plat, <b>la vitesse est <i>c</i></b>, quelle que soit l\'énergie.' : p < 0.01 ? 'Au repos, il reste <b><i>E</i> = <i>mc</i>²</b>.' : '');
    }
    var g = T.grille(ctl), s1 = D.slider(g, 'masse', 0, 3, 0.1, m, function (x) { return nf(x, 1); }, function (x) { m = x; dessiner(); }), s2 = D.slider(g, 'quantité de mouvement', 0, 4, 0.1, p, function (x) { return nf(x, 1); }, function (x) { p = x; dessiner(); });
    function vers(X, Y) { p = Math.round(10 * D.clamp(X, 0, 4)) / 10; m = Math.round(10 * D.clamp(Y, 0, 3)) / 10; s1.set(m); s2.set(p); dessiner(); }
    T.glisser(S, function (X, Y) { vers(X, Y); }, vers); S.cv.style.touchAction = 'none'; dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- deux photons : une masse sans rien de massif ---------- */
  function Boite(host) {
    var a = 120, t = 0, S = R.cad(host, [-2.7, 2.7, -1.5, 1.5], 'Deux photons de même énergie, qui partent en faisant un angle.', 500), S2 = T.cadre(host, 0.15, [0, 2, 0, 0.3], 'Énergie, quantité de mouvement et masse de la paire.', 420), info = T.infos(host, 'Énergie totale : <b>2</b>. Quantité de mouvement totale : <b>0,00</b>. Masse de la paire : <b>0,00</b>.'), ctl = T.commandes(host), eS = T.etq(S, 'la paire', 0, 0, null, C.vert);
    T.etq(S2, 'énergie', 0.02, 0.255, 's', C.encre); T.etq(S2, '<span style="text-shadow:none">masse</span>', 0.02, 0.105, 's', '#fff');
    function dessiner() {
      T.effacer(S); T.effacer(S2); var h = a * TAU / 720, c = Math.cos(h), s = Math.sin(h), u = (t * 1.1) % 2.4;
      [1, -1].forEach(function (k) { T.trait(S, 0, 0, 2.6 * c, 2.6 * s * k, '#EEDDB0', 1.6, [5, 5]); T.fleche(S, 0, 0, c, s * k, '#B8680A', 3.6, 11); T.rond(S, u * c, u * s * k, 7, LUM, '#fff'); });
      if (c > 0.02) { T.trait(S, c, s, 2 * c, 0, '#D9B98A', 1.4, [3, 4]); T.trait(S, c, -s, 2 * c, 0, '#D9B98A', 1.4, [3, 4]); T.fleche(S, 0, 0, 2 * c, 0, C.vert, 4, 12); } else T.rond(S, 0, 0, 7, C.vert, '#fff');
      eS.pose(c > 0.02 ? Math.min(2 * c + 0.4, 2.3) : 0.45, c > 0.02 ? (2 * c > 1.8 ? 0.28 : 0) : 0); eS.voir(a > 25);
      rect(S2, 0, 0.17, 2, 0.29, R.PALE, LUM, 1); rect(S2, 0, 0.02, Math.max(0.004, 2 * s), 0.14, C.rose);
      info.innerHTML = 'Énergie totale : ' + b('2') + '. Quantité de mouvement totale : ' + b(nf(2 * c, 2)) + '. Masse de la paire : ' + b(nf(2 * s, 2)) + '.';
    }
    D.slider(ctl, 'angle entre les deux photons', 0, 180, 1, a, function (x) { return nf(x, 0) + '°'; }, function (x) { a = x; dessiner(); });
    T.animer(host, function (dt) { t += dt; dessiner(); }, T.boutons(ctl)); dessiner(); T.suivre([S, S2], dessiner);
  }

  T.poser({ 'ph-proton': Proton, 'ph-balance': Balance, 'ph-suivre': Suivre, 'ph-triangle': Triangle, 'ph-boite': Boite });
})();
