/* Température, chaleur, pression (physique/phistat/phistat) : les animations en deux dimensions.
     ps-choc       une bille légère et rapide en heurte une lourde ; mille chocs au hasard et le bilan d'énergie
     ps-melange    deux gaz séparés par une cloison : les énergies moyennes se rejoignent
     ps-brown      un gros grain bousculé par des petites : sa trajectoire, et son énergie moyenne
     ps-echelle    la température de 10^-11 à 10^13 kelvins, et ce que k_B T peut casser
     ps-puits      un atome dans un puits de Lennard-Jones : part cinétique, part potentielle, distance moyenne
     ps-piston     gaz sans interaction sous un piston chargé
   Les figures en 3D sont dans temperature3d.js. Nécessite phistat/outils.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, G = window.RG, P = window.PS;
  if (!P) return;
  var C = T.C, nf = D.nf, TAU = D.TAU, clamp = D.clamp, b = G.b, dire = P.dire, ROUGE = '#D2452F', BLEU = '#2B7CBE', ROSE = '#BE548A';

  /* ================================================================ UN CHOC */
  function Choc(host) {
    var m1 = 1, m2 = 4, E1 = 3, E2 = 1, r1 = 0.42, r2 = 0.66, v1 = Math.sqrt(2 * E1 / m1), v2 = Math.sqrt(2 * E2 / m2), dec = 0.35, ang = 180, t = -1.1, an, H = [], somme = 0, N = 0, der = 0;
    var S = T.cadre(host, function (w) { return w < 480 ? 0.62 : 0.5; }, [-5, 5, -2.5, 2.5], 'Une petite bille rouge rapide heurte une grosse bille bleue lente. Les directions de départ dépendent de la position du choc.', 620);
    var B = T.cadre(host, function (w) { return w < 480 ? 0.42 : 0.27; }, [-3.4, 3.4, -0.2, 1.18], 'Histogramme de l\'énergie passée de la rouge à la bleue au cours de chocs tirés au hasard.', 620);
    T.etq(B, 'la bleue donne', -3.3, 1.08, 's', BLEU); T.etq(B, 'la rouge donne', 3.3, 1.08, 'e', ROUGE); T.etq(B, '0', 0, -0.11, 'c', C.doux); var em = T.etq(B, 'moyenne', 0, 0.9, 's', C.encre);
    function choc(d, a) {                               // vitesses après le choc ; d : décalage, a : direction de la bleue (radians)
      var w = [v2 * Math.cos(a), v2 * Math.sin(a)], ux = v1 - w[0], uy = -w[1], u = Math.hypot(ux, uy), hx = ux / u, hy = uy / u, c = Math.sqrt(1 - d * d), n = [c * hx - d * hy, c * hy + d * hx], J = 2 * m1 * m2 / (m1 + m2) * u * c;
      var a1 = [v1 - J / m1 * n[0], -J / m1 * n[1]], a2 = [w[0] + J / m2 * n[0], w[1] + J / m2 * n[1]];
      return { w: w, n: n, a1: a1, a2: a2, u: u, don: 0.5 * m2 * (a2[0] * a2[0] + a2[1] * a2[1]) - E2 };
    }
    function unhasard() { for (; ;) { var a = TAU * Math.random(), d = 2 * Math.random() - 1, q = choc(d, a); if (Math.random() * (v1 + v2) < q.u) return [d, a, q.don]; } }   // les chocs frontaux, plus rapides, sont plus fréquents
    function noter(e) { var k = Math.floor((e + 3) / 0.25); H[k] = (H[k] || 0) + 1; somme += e; N++; }
    function dessiner() {
      var q = choc(dec, ang * TAU / 360), R = r1 + r2, c1 = [-q.n[0] * R * m2 / (m1 + m2) * 0.9, -q.n[1] * R * 0.72], c2 = [c1[0] + q.n[0] * R, c1[1] + q.n[1] * R], k = 1.25, s = t * k;
      function pos(c, av, ap) { var v = s < 0 ? av : ap; return [c[0] + v[0] * s, c[1] + v[1] * s]; }
      T.effacer(S);
      [[c1, [v1, 0], q.a1, ROUGE], [c2, q.w, q.a2, BLEU]].forEach(function (o) { T.trait(S, o[0][0] - 9 * o[1][0], o[0][1] - 9 * o[1][1], o[0][0], o[0][1], o[3], 1.2, [2, 5]); S.ctx.globalAlpha = 0.45; T.trait(S, o[0][0], o[0][1], o[0][0] + 9 * o[2][0], o[0][1] + 9 * o[2][1], o[3], 2); S.ctx.globalAlpha = 1; });
      var p1 = pos(c1, [v1, 0], q.a1), p2 = pos(c2, q.w, q.a2), w1 = s < 0 ? [v1, 0] : q.a1, w2 = s < 0 ? q.w : q.a2, e1 = s < 0 ? E1 : E1 - q.don, e2 = s < 0 ? E2 : E2 + q.don;
      if (Math.abs(t) < 0.16) G.eclat(S, c1[0] + q.n[0] * r1, c1[1] + q.n[1] * r1, 40 * (1 - Math.abs(t) / 0.16), 'rgba(255,200,80,.8)', 'rgba(255,200,80,0)');
      G.perle(S, p1[0], p1[1], S.px(r1) - S.px(0), 'rouge'); G.perle(S, p2[0], p2[1], S.px(r2) - S.px(0), 'bleu');
      T.fleche(S, p1[0], p1[1], p1[0] + 0.55 * w1[0], p1[1] + 0.55 * w1[1], C.encre, 2, 8); T.fleche(S, p2[0], p2[1], p2[0] + 0.55 * w2[0], p2[1] + 0.55 * w2[1], C.encre, 2, 8);
      dire(info, (s < 0 ? 'Avant le choc' : 'Après le choc') + ' : ' + b(nf(e1, 1)) + ' pour la rouge, ' + b(nf(e2, 1)) + ' pour la bleue.<br>' + (N ? 'Sur ' + P.milliers(N) + ' choc' + (N > 1 ? 's' : '') + ', la rouge donne en moyenne ' + b(G.signe(somme / N, 2)) + '.' : 'Ici, ' + (q.don >= 0 ? 'la rouge donne ' : 'la bleue donne ') + b(nf(Math.abs(q.don), 1)) + '.'));
      histo(q.don);
    }
    function histo(don) {
      T.effacer(B); var mx = 1, k; for (k = 0; k < 26; k++) mx = Math.max(mx, H[k] || 0);
      for (k = 0; k < 26; k++) if (H[k]) { var x = -3 + 0.25 * k; G.rect(B, x + 0.02, 0, x + 0.23, 0.9 * H[k] / mx, x >= 0 ? ROUGE : BLEU); }
      T.trait(B, -3.3, 0, 3.3, 0, C.gris, 1.2); T.trait(B, 0, 0, 0, 1, C.gris, 1, [3, 3]);
      if (!N) { T.fleche(B, don, 0.5, don, 0.02, C.encre, 2, 8); em.texte('ce choc'); em.pose(don, 0.62, 'c'); } else { T.trait(B, somme / N, 0, somme / N, 0.95, C.encre, 2.4); em.texte('moyenne'); em.pose(somme / N + 0.08, 0.95, 's'); }
    }
    var info = T.infos(host, 'Après le choc : <b>0,0</b> pour la rouge, <b>0,0</b> pour la bleue.<br>Sur 10 000 chocs, la rouge donne en moyenne <b>−0,00</b>.'), ctl = T.commandes(host), gr = T.grille(ctl), bs = T.boutons(ctl);
    function neuf() { H = []; N = somme = 0; t = -1.1; }
    var s1 = D.slider(gr, 'décalage', -0.95, 0.95, 0.05, dec, function (v) { return G.signe(v, 2); }, function (v) { dec = v; neuf(); dessiner(); }), s2 = D.slider(gr, 'direction de la bleue', 0, 360, 5, ang, function (v) { return v + '°'; }, function (v) { ang = v; neuf(); dessiner(); });
    function tirer(n) { for (var q, k = 0; k < n; k++) { q = unhasard(); noter(q[2]); } dec = clamp(q[0], -0.95, 0.95); ang = (q[1] * 360 / TAU); s1.set(dec); s2.set(ang = 5 * Math.round(ang / 5)); t = -1.1; an.marche(true); dessiner(); }
    D.bouton(bs, 'Un choc au hasard', function () { tirer(1); }); D.bouton(bs, 'Mille chocs', function () { tirer(1000); });
    an = T.animer(host, function (dt) { t += 0.75 * dt; if (t > 1.5) t = -1.1; dessiner(); }, bs); if (!an.anime) t = 0.6; dessiner(); T.suivre([S, B], dessiner);
  }

  /* ================================================================ DEUX GAZ EN CONTACT */
  function Melange(host) {
    var L = 12, Hh = 5.2, rap = 6, Q, mode = 'inst', hist, ech, temps, ouvert, an;
    var S = T.cadre(host, Hh / L * 1.02, [-0.1, L + 0.1, -0.1, Hh + 0.1], 'Une boîte coupée en deux : des petites billes rapides à gauche, des grosses billes lentes à droite.', 680);
    var B = T.cadre(host, function (w) { return w < 480 ? 0.42 : 0.26; }, [-0.02, 1.14, -0.13, 1.2], 'Énergie cinétique moyenne des deux espèces au cours du temps.', 680);
    T.etq(B, 'énergie moyenne', 0.01, 1.14, 's', C.doux); T.etq(B, 'temps', 1.0, -0.09, 'e', C.doux); var e1 = T.etq(B, 'légères', 1, 1, 's', ROUGE), e2 = T.etq(B, 'lourdes', 1, 0.2, 's', BLEU);
    function depart() {
      Q = P.Disques({ L: L, H: Hh, cloison: 6, especes: [{ n: 70, m: 1, r: 0.13, x0: 0, x1: 6 }, { n: 45, m: rap, r: 0.2, x0: 6, x1: 12 }] });
      Q.chauffer(0, 5); Q.chauffer(1, 0.8); hist = [[5, 0.8]]; ech = temps = 0; ouvert = false; if (bt) bt.textContent = 'Retirer la cloison';
    }
    function dessiner() {
      T.effacer(S); P.boite(S, 0, 0, L, Hh, '#F6F9FC');
      if (!ouvert) { S.ctx.fillStyle = '#7C93A8'; S.ctx.fillRect(S.px(6) - 2.5, S.py(Hh), 5, S.py(0) - S.py(Hh)); }
      Q.P.forEach(function (p) { P.grain(S, p.x, p.y, p.r, P.tiede((mode === 'inst' ? Q.E(p) : p.moy) / 7.2)); });
      T.effacer(B); var n = hist.length, xs = hist.map(function (_, i) { return i / 420; }); P.axe(B, 0, 1.0, 0, 1.08);
      [[0, ROUGE, e1], [1, BLEU, e2]].forEach(function (q) { var ys = hist.map(function (h) { return h[q[0]] / 5.6; }); T.courbe(B, xs, ys, q[1], 2.2); T.rond(B, xs[n - 1], ys[n - 1], 4, q[1]); q.y = ys[n - 1]; });
      var ya = hist[n - 1][0] / 5.6, yb = hist[n - 1][1] / 5.6; if (Math.abs(ya - yb) < 0.16) { var mi = (ya + yb) / 2, s = ya >= yb ? 1 : -1; ya = mi + 0.08 * s; yb = mi - 0.08 * s; } e1.pose(xs[n - 1] + 0.012, ya, 's'); e2.pose(xs[n - 1] + 0.012, yb, 's');
      var l = hist[n - 1], va = Math.sqrt(2 * l[0]), vb = Math.sqrt(2 * l[1] / rap);
      dire(info, 'Énergie moyenne : ' + b(nf(l[0], 1)) + ' pour les légères, ' + b(nf(l[1], 1)) + ' pour les lourdes.<br>Vitesse typique : ' + b(nf(va, 1)) + ' contre ' + b(nf(vb, 1)) + '.');
    }
    function pas(dt) {
      Q.pas(0.55 * dt); temps += dt; var f = Math.min(0.2, dt / Math.max(0.3, Math.min(25, 0.8 * temps))); Q.P.forEach(function (p) { p.moy += (Q.E(p) - p.moy) * f; });
      ech += dt; if (ech > 0.1) { ech = 0; var z = hist[hist.length - 1], a = ouvert ? 0.12 : 1; hist.push([z[0] + a * (Q.moyenne(0) - z[0]), z[1] + a * (Q.moyenne(1) - z[1])]); if (hist.length > 420) hist.shift(); }
    }
    var info = T.infos(host, 'Énergie moyenne : <b>0,0</b> pour les légères, <b>0,0</b> pour les lourdes.<br>Vitesse typique : <b>0,0</b> contre <b>0,0</b>.'), ctl = T.commandes(host), gr = T.grille(ctl), bs = T.boutons(ctl), bc = T.boutons(ctl), bt;
    D.slider(gr, 'masse d\'une lourde', 1, 16, 1, rap, function (v) { return v + ' fois une légère'; }, function (v) { rap = v; depart(); dessiner(); });
    bt = D.bouton(bs, 'Retirer la cloison', function () { if (ouvert) depart(); else { ouvert = true; Q.cloison = null; temps = 0; bt.textContent = '↺ Recommencer'; } an.marche(true); });
    an = T.animer(host, function (dt) { pas(dt); dessiner(); }, bs);
    T.choix(bc, [['inst', 'Couleur : énergie de l\'instant'], ['moy', 'Couleur : moyenne dans le temps']], 'inst', function (m) { mode = m; temps = Math.min(temps, 1); dessiner(); });
    depart(); dessiner(); T.suivre([S, B], dessiner);
  }

  /* ================================================================ LE GRAIN DE BROWN */
  function Brown(host) {
    var L = 12, Hh = 6, temp = 1, M = 20, Q, tr, mg, mp, n, cache = false, an;
    var S = T.cadre(host, Hh / L, [-0.1, L + 0.1, -0.1, Hh + 0.1], 'Un gros grain jaune avance en zigzag, bousculé par des centaines de petites billes.', 680);
    var B = T.cadre(host, function (w) { return w < 480 ? 0.3 : 0.17; }, [0, 10, 0, 2.1], 'Énergie moyenne d\'une petite bille et du gros grain, en barres.', 560);
    T.etq(B, 'une bille', 2.9, 1.5, 'e', BLEU); T.etq(B, 'le gros grain', 2.9, 0.5, 'e', C.ocre);
    function depart() {
      Q = P.Disques({ L: L, H: Hh, especes: [{ n: 1, m: M, r: 0.55, x0: 5.3, x1: 6.7 }, { n: 230, m: 1, r: 0.075, x0: 0, x1: L }] }); Q.P[0].x = 6; Q.P[0].y = 3;
      Q.P.forEach(function (p, i) { if (i && Math.hypot(p.x - 6, p.y - 3) < 0.7) { p.x = p.x < 6 ? p.x - 1.3 : p.x + 1.3; } }); Q.chauffer(1, 2 * temp); Q.chauffer(0, 2 * temp); tr = [[6, 3]]; mg = mp = n = 0;
    }
    function dessiner() {
      T.effacer(S); P.boite(S, 0, 0, L, Hh, '#F6F9FC'); var g = Q.P[0];
      if (!cache) Q.P.forEach(function (p, i) { if (i) P.grain(S, p.x, p.y, p.r, P.tiede(Q.E(p) / 9)); });
      T.courbe(S, tr.map(function (q) { return q[0]; }), tr.map(function (q) { return q[1]; }), 'rgba(184,104,10,.75)', 1.6); G.perle(S, g.x, g.y, S.px(g.r) - S.px(0), 'ocre');
      T.effacer(B); var e1 = n ? mp / n : 2 * temp, e0 = n ? mg / n : 2 * temp; [[1.5, e1, BLEU], [0.5, e0, C.ocre]].forEach(function (q) { G.rect(B, 3.2, q[0] - 0.3, 3.2 + 6.6, q[0] + 0.3, '#EDF2F7'); G.rect(B, 3.2, q[0] - 0.3, 3.2 + Math.min(6.6, 1.05 * q[1]), q[0] + 0.3, q[2]); });
      dire(info, 'Énergie moyenne depuis le départ : ' + b(nf(e1, 1)) + ' pour une petite bille, ' + b(nf(e0, 1)) + ' pour le grain.<br>Le grain est ' + M + ' fois plus lourd, et ' + b(nf(Math.sqrt(M), 1) + ' fois plus lent') + '.');
    }
    var info = T.infos(host, 'Énergie moyenne depuis le départ : <b>0,0</b> pour une petite bille, <b>0,0</b> pour le grain.<br>Le grain est 100 fois plus lourd, et <b>10,0 fois plus lent</b>.'), ctl = T.commandes(host), gr = T.grille(ctl), bs = T.boutons(ctl), acc = 0;
    D.slider(gr, 'température', 0.25, 3, 0.25, temp, function (v) { return nf(v, 2); }, function (v) { var f = Math.sqrt(v / temp); temp = v; Q.P.forEach(function (p) { p.vx *= f; p.vy *= f; }); mg = mp = n = 0; });
    D.slider(gr, 'masse du grain', 5, 100, 5, M, function (v) { return v + ' billes'; }, function (v) { M = v; depart(); });
    var bo = D.bouton(bs, 'Ce que Brown voyait', function () { cache = !cache; bo.setAttribute('aria-pressed', cache); dessiner(); }); bo.setAttribute('aria-pressed', false);
    an = T.animer(host, function (dt) { Q.pas(1.5 * dt); mg += Q.E(Q.P[0]); mp += Q.moyenne(1); n++; acc += dt; if (acc > 0.05) { acc = 0; tr.push([Q.P[0].x, Q.P[0].y]); if (tr.length > 1500) tr.shift(); } dessiner(); }, bs);
    depart(); dessiner(); T.suivre([S, B], dessiner);
  }

  /* ================================================================ L'ÉCHELLE DES TEMPÉRATURES */
  function Echelle(host) {
    var LX = [[-10.42, 'le record du froid : des atomes de rubidium en chute libre, à Brême, en 2021', 'le record du froid'], [-7.2, 'un trou noir d\'une masse solaire : il est plus froid que l\'espace', 'un trou noir'], [-1.7, 'un ordinateur quantique dans son réfrigérateur', 'qubits'], [0.435, 'le fond du ciel : ce qu\'il reste du Big Bang', 'l\'espace'], [1.89, 'l\'azote liquide', 'azote liquide'], [2.47, 'une pièce confortable', 'vous'], [3.26, 'la flamme d\'une bougie', 'une bougie'], [3.76, 'la surface du Soleil', 'surface du Soleil'], [4.45, 'un éclair', 'un éclair'], [7.19, 'le cœur du Soleil : la fusion commence', 'cœur du Soleil'], [8.18, 'un réacteur à fusion', 'fusion'], [10.0, 'l\'explosion d\'une étoile', 'supernova'], [12.74, 'le record du chaud : des noyaux de plomb qui se percutent au CERN, en 2012', 'le record du chaud']];
    var SE = [[-99, 'Il ne reste qu\'un frisson. Un gaz d\'atomes peut y devenir une seule onde.'], [0.3, 'Presque tout est gelé. Seul l\'hélium reste liquide.'], [1.7, 'Les molécules se lient : des liquides, des cristaux.'], [3.0, 'Les molécules les plus fragiles se brisent.'], [3.6, 'Les molécules se brisent. Les solides ont tous fondu.'], [4.1, 'Les atomes perdent leurs électrons : c\'est un plasma.'], [7.0, 'Les noyaux se heurtent assez fort pour fusionner.'], [9.6, 'Les noyaux eux-mêmes éclatent.'], [12.1, 'Protons et neutrons fondent en une soupe de quarks.']];
    var x = 2.47, S = T.cadre(host, function (w) { return w < 480 ? 0.42 : 0.23; }, [-12.2, 14.4, -1.6, 2.2], 'Axe des températures, de dix puissance moins onze à dix puissance treize kelvins.', 720), et = T.etq(S, '', 0, 1.7, 'c', C.encre); et.e.style.whiteSpace = 'nowrap';
    [-9, -6, -3, 0, 3, 6, 9, 12].forEach(function (n) { T.etq(S, P.exposant(n).replace('10<sup>0</sup>', '1'), n, -1.05, 'c', C.doux); });
    function coul(u) { return P.tiede(clamp((u + 2) / 11, 0, 1)); }
    function dessiner() {
      T.effacer(S); var g = S.ctx, q = g.createLinearGradient(S.px(-11.5), 0, S.px(13.5), 0), k; for (k = 0; k <= 12; k++) q.addColorStop(k / 12, coul(-11.5 + 25 * k / 12));
      g.fillStyle = q; G.boite(g, S.px(-11.6), S.py(0.32), S.px(13.6) - S.px(-11.6), S.py(-0.32) - S.py(0.32), 7); g.fill();
      for (k = -11; k <= 13; k++) T.trait(S, k, -0.32, k, k % 3 ? -0.45 : -0.62, C.gris, 1); LX.forEach(function (l) { T.rond(S, l[0], 0, 2.6, '#fff'); });
      var pr = LX.reduce(function (a, c) { return Math.abs(c[0] - x) < Math.abs(a[0] - x) ? c : a; }), pres = Math.abs(pr[0] - x) < 0.24, s = SE.filter(function (o) { return o[0] <= x; }).pop(), t = Math.pow(10, x);
      T.trait(S, x, -0.32, x, 1.1, C.encre, 2); T.rond(S, x, 0, 7, '#fff', C.encre); et.texte(pr[2]); et.voir(pres); et.pose(clamp(x, -8.2, 10), 1.6);
      var ev = P.k * t / 1.602177e-19; dire(info, (x > -2 && x < 4.5 ? 'T = ' + b((t < 10 ? nf(t, t < 0.1 ? 3 : 1) : P.milliers(t)) + ' K') : 'T = ' + b(P.sci(t, 1) + ' K')) + (pres ? ' : ' + pr[1] + '.' : '.') + '<br>Énergie <i>k<sub>B</sub>T</i> : ' + b((ev > 0.01 && ev < 1000 ? nf(ev, ev < 1 ? 3 : 0) : P.sci(ev, 1)) + ' eV') + '. ' + s[1]);
    }
    var info = T.infos(host, 'T = <b>5,5 × 10<sup>12</sup> K</b> : le record du chaud : des noyaux de plomb qui se percutent au CERN, en 2012.<br>Énergie <i>k<sub>B</sub>T</i> : <b>4,7 × 10<sup>8</sup> eV</b>. Il ne reste qu\'un frisson. Un gaz d\'atomes peut y devenir une seule onde.'), ctl = T.commandes(host), bs, sl;
    sl = D.slider(ctl, 'température', -11, 13, 0.01, x, function (v) { return '10^' + nf(v, 1); }, function (v) { x = v; dessiner(); }); sl.inp.parentNode.querySelector('.badge').style.display = 'none'; sl.inp.style.width = '100%';
    bs = T.boutons(ctl); D.bouton(bs, '‹ Plus froid', function () { aller(-1); }); D.bouton(bs, 'Plus chaud ›', function () { aller(1); });
    function aller(s) { var l = LX.filter(function (o) { return s > 0 ? o[0] > x + 0.03 : o[0] < x - 0.03; }), o = s > 0 ? l[0] : l[l.length - 1]; if (o) { x = o[0]; sl.set(x); dessiner(); } }
    T.glisser(S, function (X) { x = clamp(X, -11, 13); sl.set(x); dessiner(); }, function (X) { x = clamp(X, -11, 13); sl.set(x); dessiner(); });
    dessiner(); T.suivre(S, dessiner);
  }

  /* ================================================================ LE PUITS : ÉNERGIE POTENTIELLE ET DILATATION */
  function Puits(host) {
    var E = 0.3, x, v, moy, per, an;                   // U(r) = (1/r)^12 - 2 (1/r)^6, minimum -1 en r = 1, masse 1
    function U(r) { var s = Math.pow(r, -6); return s * s - 2 * s; } function F(r) { var s = Math.pow(r, -6); return 12 * (s * s - s) / r; }
    var S = T.cadre(host, function (w) { return w < 480 ? 0.78 : 0.5; }, [0.55, 2.75, -1.62, 0.62], 'Énergie potentielle entre deux atomes en fonction de leur distance. Une bille oscille dans le puits.', 620);
    T.etq(S, 'énergie', 0.66, 0.54, 's', C.doux); T.etq(S, 'distance', 2.72, 0.09, 'e', C.doux); var em = T.etq(S, 'moyenne', 1, 0.2, 'c', C.rose), ek = T.etq(S, 'cinétique', 1, -0.5, 's', C.bleu), eu = T.etq(S, 'potentielle', 1, -0.9, 's', C.rose);
    function bilan() {                                  // moyennes dans le temps, sur une période exacte
      var r = 1, w = Math.sqrt(2 * E), dt = 0.0008, n = 0, sk = 0, su = 0, sr = 0, signe = 0; for (; n < 60000; n++) { w += F(r) * dt / 2; r += w * dt; w += F(r) * dt / 2; sk += w * w / 2; su += U(r) + 1; sr += r; if (signe === 0 && w < 0) signe = 1; if (signe === 1 && w > 0) signe = 2; if (signe === 2 && r >= 1) break; }
      moy = { k: sk / n, u: su / n, r: sr / n }; x = 1; v = Math.sqrt(2 * E);
    }
    function dessiner() {
      T.effacer(S); P.axe(S, 0.62, 2.72, 0, 0.56); T.trait(S, 0.62, 0, 0.62, -1.15, C.gris, 1.3);
      var e = E - 1, a = 1, c = 1; while (U(a) < e) a -= 0.002; while (U(c) < e && c < 4) c += 0.002;
      var xs = [], ys = [], r; for (r = a; r <= c; r += 0.01) { xs.push(r); ys.push(U(r)); } R.poly(S, xs.map(function (q, i) { return [q, ys[i]]; }).concat([[c, e], [a, e]]), 'rgba(190,84,138,.13)');
      T.trace(S, U, 0.885, 2.7, 160, C.encre, 2.6); T.trait(S, a, e, c, e, ROUGE, 1.6, [5, 4]); T.trait(S, moy.r, U(moy.r), moy.r, 0.13, C.rose, 1.6, [3, 4]); em.pose(clamp(moy.r, 1.1, 2.3), 0.22);
      var X = S.px(x), y = U(x); T.trait(S, x, -1, x, y, C.rose, 4); T.trait(S, x, y, x, e, C.bleu, 4); G.perle(S, x, y, 9, 'ocre');
      var dr = 2.02, h = 0.62; [[moy.u, C.rose, 0], [moy.k, C.bleu, moy.u]].forEach(function (q) { G.rect(S, dr, -1 + q[2], dr + 0.13, -1 + q[2] + q[0], q[1]); }); eu.pose(dr + 0.16, -1 + Math.max(0.05, moy.u / 2), 's'); ek.pose(dr + 0.16, -1 + Math.max(0.16, moy.u + moy.k / 2), 's');
      var y0 = -1.38, rr = 0.135 * (S.px(1) - S.px(0)) * 1.4; S.ctx.strokeStyle = C.gris; S.ctx.lineWidth = 1.6; S.ctx.beginPath(); var x0 = S.px(0.72), x1 = S.px(0.72 + x), Y = S.py(y0), k; for (k = 0; k <= 60; k++) { var q = k / 60; S.ctx.lineTo(x0 + (x1 - x0) * q, Y + 5 * Math.sin(TAU * 7 * q)); } S.ctx.stroke(); G.perle(S, 0.72, y0, rr * 0.62, 'bleu'); G.perle(S, 0.72 + x, y0, rr * 0.62, 'bleu');
      dire(info, 'L\'énergie apportée se partage : ' + b(Math.round(100 * moy.k / E) + ' %') + ' en agitation, ' + b(100 - Math.round(100 * moy.k / E) + ' %') + ' en éloignement.<br>Distance moyenne : ' + b('+' + nf(100 * (moy.r - 1), 1) + ' %') + ' par rapport au repos.');
    }
    var R = window.Rel, info = T.infos(host, 'L\'énergie apportée se partage : <b>00 %</b> en agitation, <b>00 %</b> en éloignement.<br>Distance moyenne : <b>+00,0 %</b> par rapport au repos.'), ctl = T.commandes(host), bs;
    D.slider(ctl, 'énergie apportée', 0.02, 0.9, 0.01, E, function (w) { return Math.round(100 * w) + ' % de la liaison'; }, function (w) { E = w; bilan(); dessiner(); }); bs = T.boutons(ctl);
    an = T.animer(host, function (dt) { var n = 24, h = 0.38 * dt / n; while (n--) { v += F(x) * h / 2; x += v * h; v += F(x) * h / 2; } dessiner(); }, bs);
    bilan(); dessiner(); T.suivre(S, dessiner);
  }

  /* ================================================================ LE PISTON : P V = N k T (en deux dimensions, P est une force par longueur) */
  function Piston(host) {
    var L = 7, N = 160, temp = 1, poids = 3, Q = [], h = 5, vh = 0, MASSE = 60, Pm = 0, hm = 5, an, chocs = [];
    function F() { return 12 * poids; } function heq() { return N * temp / F(); }
    var S = T.cadre(host, function (w) { return w < 480 ? 1.05 : 0.72; }, [-2.2, 9.2, -0.25, 10.6], 'Un gaz enfermé sous un piston mobile chargé de poids.', 560), ep = T.etq(S, 'prévu', 7.2, 5, 's', C.rose), ef = T.etq(S, '', 0, 0, 's', C.encre); ef.voir(false);
    function lancer(p, bas) { p.vx = T.gauss() * Math.sqrt(temp); p.vy = bas ? Math.sqrt(-2 * temp * Math.log(1 - Math.random())) : T.gauss() * Math.sqrt(temp); }
    function peupler() { while (Q.length < N) { var p = { x: Math.random() * L, y: Math.random() * h }; lancer(p); Q.push(p); } Q.length = N; }
    function pas(dt) {
      var n = 4, d = dt / n, J, i; while (n--) {
        J = 0; h += vh * d; vh -= F() / MASSE * d;
        for (i = 0; i < N; i++) {
          var p = Q[i]; p.x += p.vx * d; p.y += p.vy * d; if (p.x < 0) { p.x = -p.x; p.vx = Math.abs(p.vx); } if (p.x > L) { p.x = 2 * L - p.x; p.vx = -Math.abs(p.vx); }
          if (p.y < 0) { p.y = 0.001; lancer(p, true); } if (p.y > h) { p.y = h - 0.001; if (p.vy > vh) { J += 2 * (p.vy - vh); p.vy = 2 * vh - p.vy; if (chocs.length < 40) chocs.push([p.x, 1]); } }
        }
        vh += J / MASSE; vh *= 1 - 1.1 * d; if (h < 0.5) { h = 0.5; vh = Math.max(0, vh); } if (h > 9) { h = 9; vh = Math.min(0, vh); } hm += (h - hm) * d * 0.7;
      }
      chocs.forEach(function (c) { c[1] -= 4 * dt; }); chocs = chocs.filter(function (c) { return c[1] > 0; });
    }
    function dessiner() {
      var g = S.ctx, u = S.px(1) - S.px(0), y = S.py(h); T.effacer(S); g.fillStyle = 'rgba(' + P.mel([[225, 236, 247], [248, 228, 226]], (temp - 0.4) / 1.8).join(',') + ',1)'; g.fillRect(S.px(0), y, L * u, S.py(0) - y);
      Q.forEach(function (p) { P.grain(S, p.x, Math.min(p.y, h - 0.06), 0.075, P.tiede((p.vx * p.vx + p.vy * p.vy) / 8)); });
      chocs.forEach(function (c) { G.eclat(S, c[0], h, 9, 'rgba(255,170,60,' + (0.9 * c[1]).toFixed(2) + ')', 'rgba(255,170,60,0)'); });
      T.trait(S, 0, heq(), L + 0.1, heq(), C.rose, 1.4, [5, 4]); ep.pose(L + 0.2, clamp(heq(), 0.3, 9), 's');
      g.strokeStyle = '#64788C'; g.lineWidth = 5; g.lineJoin = 'round'; g.beginPath(); g.moveTo(S.px(0) - 2.5, S.py(10.2)); g.lineTo(S.px(0) - 2.5, S.py(0) + 2.5); g.lineTo(S.px(L) + 2.5, S.py(0) + 2.5); g.lineTo(S.px(L) + 2.5, S.py(10.2)); g.stroke();
      var gr = g.createLinearGradient(0, y - 0.36 * u, 0, y); gr.addColorStop(0, '#C6D0DB'); gr.addColorStop(1, '#8796A7'); g.fillStyle = gr; g.fillRect(S.px(0), y - 0.36 * u, L * u, 0.36 * u);
      for (var k = 0; k < poids; k++) { var w = 2.5 - 0.0 * k, hh = Math.min(0.42, 1.9 / poids) * u; g.fillStyle = k % 2 ? '#3D5168' : '#4E647D'; G.boite(g, S.px(L / 2 - w / 2), y - 0.36 * u - (k + 1) * hh, w * u, hh - 1.5, 3); g.fill(); }
      dire(info, 'Poids × hauteur : ' + b(nf(F() * hm, 0)) + '. Nombre × température : ' + b(nf(N * temp, 0)) + '.<br>' + (Math.abs(hm / heq() - 1) < 0.06 ? 'Le piston tient, porté par les seuls chocs.' : 'Le piston cherche sa place.'));
    }
    var info = T.infos(host, 'Poids × hauteur : <b>000</b>. Nombre × température : <b>000</b>.<br>Le piston tient, porté par les seuls chocs.'), ctl = T.commandes(host), gr = T.grille(ctl), bs = T.boutons(ctl);
        D.slider(gr, 'billes', 60, 300, 10, N, function (v) { return v; }, function (v) { N = v; peupler(); }); D.slider(gr, 'température', 0.4, 1.8, 0.1, temp, function (v) { return nf(v, 1); }, function (v) { var f = Math.sqrt(v / temp); temp = v; Q.forEach(function (p) { p.vx *= f; p.vy *= f; }); }); D.slider(gr, 'poids', 2, 8, 1, poids, function (v) { return v; }, function (v) { poids = v; });
    h = hm = heq(); peupler(); an = T.animer(host, function (dt) { pas(1.5 * dt); dessiner(); }, bs); dessiner(); T.suivre(S, dessiner);
  }

  T.poser({ 'ps-choc': Choc, 'ps-melange': Melange, 'ps-brown': Brown, 'ps-echelle': Echelle, 'ps-puits': Puits, 'ps-piston': Piston });
})();
