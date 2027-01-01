/* Entropie (physique/phistat/entropie) : les animations en deux dimensions.
     en-balle        une balle rebondit : le mouvement d'ensemble devient agitation ; le film se joue dans les deux sens
     en-pieces       N particules, deux pièces : on en tire une au sort et elle change de pièce
     en-equilibre    deux corps échangent des grains d'énergie ; l'entropie totale et ses pentes
     en-boltzmann    400 atomes se passent des grains d'énergie au hasard : l'exponentielle apparaît
     en-moteur       une machine thermique et sa comptabilité d'entropie
     en-flocon       gaz sur réseau triangulaire : l'ordre du cristal est payé par la chaleur rendue au-dehors
     en-huile        huile et eau sur réseau : seules comptent les orientations de l'eau, aucune énergie
     en-billes       disques durs agités (Monte-Carlo) : ils s'alignent quand la place manque
     en-nuage        nuage en équilibre du viriel qui se contracte, et son compte d'entropie par atome
     en-ciel         la Terre sous un Soleil dans un ciel noir, ou sous un ciel uniformément tiède
     en-code         disque hyperbolique : ce qu'on lit de l'intérieur quand on efface des morceaux du bord
     en-complexite   entropie et complexité d'un trou noir (schéma, échelles logarithmiques)
   Les figures en 3D sont dans entropie3d.js. Nécessite dynsys.js, tqc/commun.js, relat/outils.js et relatge/outils.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, G = window.RG;
  if (!T || !G) return;
  var C = T.C, nf = D.nf, TAU = D.TAU, clamp = D.clamp, b = G.b;
  var BRAISE = '#D2452F', ETEINT = '#D5DDE6', NB = '\u00a0';
  function insec(h) { return h.replace(/ ([:;?!%])/g, NB + '$1'); }
  function dire(p, h) { h = insec(h); if (p.innerHTML !== h) p.innerHTML = h; }
  function mel(a, c, u) { return 'rgb(' + [0, 1, 2].map(function (k) { return Math.round(a[k] + (c[k] - a[k]) * u); }).join(',') + ')'; }
  var R_ET = [213, 221, 230], R_BR = [210, 69, 47], R_JA = [255, 190, 92];
  /* éteint, puis braise, puis jaune vif */
  function feu(u) { u = clamp(u, 0, 1); return u < 0.6 ? mel(R_ET, R_BR, u / 0.6) : mel(R_BR, R_JA, (u - 0.6) / 0.4); }
  /* logarithme de la factorielle */
  var LF = [0]; function lnf(n) { for (var k = LF.length; k <= n; k++) LF.push(LF[k - 1] + Math.log(k)); return LF[n]; }
  function lnC(n, k) { return k < 0 || k > n ? 0 : lnf(n) - lnf(k) - lnf(n - k); }
  function milliers(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f'); }
  window.EN = { insec: insec, dire: dire, lnC: lnC, milliers: milliers, BRAISE: BRAISE, ETEINT: ETEINT };

  /* ================================================================ LA BALLE
     Tout est une fonction du temps t : on peut donc passer le film dans l'autre sens, sans tricher. */
  function Balle(host) {
    var S = T.cadre(host, 6.3 / 12, [0, 12, 0, 6.3], 'Une balle rebondit de moins en moins haut sur un sol fait d\'atomes, qui s\'agitent de plus en plus.');
    var e = 0.77, g = 9, h0 = 3.5, t0 = Math.sqrt(2 * h0 / g), v0 = Math.sqrt(2 * g * h0), SOL = 1.35, RB = 0.66, chocs = [], k, t = 0, sens = 1, fin;
    for (k = 0, t = t0; k < 16; k++) { chocs.push({ t: t, x: 0, dE: Math.pow(e, 2 * k) * (1 - e * e) }); t += 2 * v0 * Math.pow(e, k + 1) / g; }
    fin = t0 * (1 + e) / (1 - e) + 1.6; t = 0;
    function xb(s) { return 1.5 + 9 * (1 - Math.exp(-s / 2.6)) / (1 - Math.exp(-fin / 2.6)) * 0.93; }
    chocs.forEach(function (c) { c.x = xb(c.t); });
    function vol(s) {                                   // hauteur et vitesse de la balle
      if (s < t0) return [h0 - g * s * s / 2, -g * s];
      for (var j = 0; j < chocs.length - 1; j++) if (s < chocs[j + 1].t) { var u = s - chocs[j].t, v = v0 * Math.pow(e, j + 1); return [v * u - g * u * u / 2, v - g * u]; }
      return [0, 0];
    }
    var sol = [], balle = [], i, j;
    for (j = 0; j < 4; j++) for (i = 0; i < 31; i++) sol.push({ x: 0.1 + i * 0.395 + (j % 2) * 0.197, y: SOL - 0.19 - j * 0.34 });
    for (j = -2; j <= 2; j++) for (i = -2; i <= 2; i++) { var q = i + j / 2, p = j * 0.866; if (Math.hypot(q, p) < 2.05) balle.push({ x: q * 0.27, y: p * 0.27 }); }
    sol.concat(balle).forEach(function (a, n) { a.p = TAU * G.hasard(n + 7); a.q = TAU * G.hasard(n + 77); a.w = 13 + 9 * G.hasard(n + 177); a.u = 13 + 9 * G.hasard(n + 277); });
    function chaleur(x, y, s) {                         // énergie désordonnée près de (x, y) : chaque choc laisse une tache qui s'étale
      var c = 0; chocs.forEach(function (o) { if (s > o.t) { var w2 = 0.35 + 2.2 * (s - o.t); c += o.dE * Math.min(1, (s - o.t) / 0.07) * Math.exp(-((x - o.x) * (x - o.x) + 2 * (SOL - y) * (SOL - y)) / (2 * w2)) / Math.sqrt(w2); } });
      return c;
    }
    function atome(x, y, a, c, r, vx, vy) {
      var A = 0.1 * Math.sqrt(c), X = x + A * Math.sin(a.w * t + a.p), Y = y + A * Math.sin(a.u * t + a.q), ux = 1.15 * A * Math.cos(a.w * t + a.p) * a.w / 4.5, uy = 1.15 * A * Math.cos(a.u * t + a.q) * a.u / 4.5;
      T.rond(S, X, Y, r, feu(0.95 * Math.sqrt(c)));
      ux = sens * ux + vx; uy = sens * uy + vy; if (Math.hypot(ux, uy) > 0.1) T.fleche(S, X, Y, X + ux, Y + uy, C.encre, 1.1, 4);
    }
    function dessiner() {
      T.effacer(S); var h = vol(t), x = xb(t), y = SOL + RB + h[0], v = h[1], cb = 0, k1 = S.W / 12;
      chocs.forEach(function (o) { cb += o.dE * clamp((t - o.t) / 0.07, 0, 1); });
      var gr = S.ctx, ov = 0.5 * (1 - h[0] / 4); G.ovale(S, S.px(x), S.py(SOL + 0.02), RB * k1 * (0.7 + ov), 0.1 * k1, 'rgba(51,65,85,' + (0.05 + 0.2 * ov).toFixed(2) + ')');
      sol.forEach(function (a) { atome(a.x, a.y, a, chaleur(a.x, a.y, t), 0.165 * k1, 0, 0); });
      gr.fillStyle = 'rgba(226,232,240,.55)'; gr.beginPath(); gr.arc(S.px(x), S.py(y), RB * k1, 0, TAU); gr.fill();
      balle.forEach(function (a) { atome(x + a.x, y + a.y, a, 0.55 * cb * cb, 0.115 * k1, 0, sens * v * 0.07); });
      var o = Math.round(100 * (1 - cb));
      dire(info, 'Mouvement d\'ensemble : ' + b(o + ' %') + '. Agitation désordonnée : ' + b((100 - o) + ' %') + '.<br>' + (sens > 0 ? (o > 3 ? 'À chaque choc, une part du mouvement se perd dans la foule des atomes.' : 'Tout est encore là, mais éparpillé.') : 'Aucune loi n\'est violée, et pourtant vous savez que le film est à l\'envers.'));
    }
    var info = T.infos(host, 'Mouvement d\'ensemble : <b>000 %</b>. Agitation désordonnée : <b>000 %</b>.<br>Aucune loi n\'est violée, et pourtant vous savez que le film est à l\'envers.'), ctl = T.commandes(host), bs = T.boutons(ctl), an;
    T.choix(bs, [[1, 'À l\'endroit'], [-1, 'À l\'envers']], 1, function (s) { sens = s; t = s > 0 ? 0 : fin; an.marche(true); });
    an = T.animer(host, function (dt) { t += 0.8 * sens * dt; if (t > fin + 0.8) t = 0; if (t < -0.6) t = fin; var s = t; t = clamp(t, 0, fin); dessiner(); t = s; }, bs);
    if (!an.anime) t = 2; dessiner(); T.suivre(S, dessiner);
  }

  /* ================================================================ DEUX PIÈCES */
  function Pieces(host) {
    var N = 72, vit = 1, ou = [], k = 72, pas = 0, credit = 0, retours = 0, hist = [], an;
    var CONF = { 8: [2, 4, '256'], 72: [8, 9], 1800: [40, 45] };
    var S = T.cadre(host, 0.5, [0, 18, 0, 9], 'Deux pièces côte à côte. Chaque case allumée est une particule présente.', 560);
    var duo = T.duo(host), A = T.cadre(duo[0], 0.62, [-0.02, 1.02, -0.14, 1.12], 'Énergie dans la pièce de gauche au cours du temps.'), B = T.cadre(duo[1], 0.62, [-0.02, 1.02, -0.14, 1.12], 'Entropie en fonction de l\'énergie de la pièce de gauche.');
    T.etq(A, 'énergie à gauche', 0.01, 1.07, 's', BRAISE); T.etq(A, 'temps', 1.01, -0.08, 'e', C.doux); T.etq(A, 'moitié', 1.01, 0.56, 'e', C.doux);
    T.etq(B, 'entropie', 0.01, 1.07, 's', C.vert); T.etq(B, 'tout à droite', 0.0, -0.08, 's', C.doux); T.etq(B, 'tout à gauche', 1.01, -0.08, 'e', C.doux);
    function ligne() {
      var s = lnC(N, k) / Math.LN2, d = N === 8 ? 'Retours au point de départ : ' + b(retours) + ', après ' + b(milliers(pas)) + ' tirages.' : N === 72 ? 'Pour revoir tout le monde à gauche : ' + b('5' + NB + '000' + NB + 'milliards de' + NB + 'milliards') + ' de tirages en moyenne.' : 'Pour revoir tout le monde à gauche : un nombre de tirages à ' + b('542 chiffres') + '.';
      return 'À gauche : ' + b(milliers(k)) + ' sur ' + milliers(N) + '. Entropie : ' + b(nf(s, s < 100 ? 1 : 0) + ' bits') + '.<br>' + d;
    }
    function depart() { ou = []; for (var i = 0; i < N; i++) ou.push(1); k = N; pas = 0; retours = 0; credit = 0; hist = [1]; }
    function dessiner() {
      var g = S.ctx, c = CONF[N][0], l = CONF[N][1], m = S.W / 18, L = 8 * m, H = 9 * m * 0.94, y0 = 0.27 * m, i, u = L / c, v = H / l, jeu = N > 1000 ? 0.06 : 0.1; T.effacer(S);
      [0.5 * m, 9.5 * m].forEach(function (x0, cote) {
        g.fillStyle = '#F4F7FA'; G.boite(g, x0 - 0.18 * m, y0 - 0.18 * m, L + 0.36 * m, H + 0.36 * m, 0.3 * m); g.fill(); g.strokeStyle = cote ? '#B9C8D6' : C.encre; g.lineWidth = 1.4; g.stroke();
        for (i = 0; i < N; i++) { var pl = ou[i] === (cote ? 0 : 1); if (!pl && N > 1000) continue; g.fillStyle = pl ? BRAISE : '#E3E9EF'; var X = x0 + (i % c) * u, Y = y0 + Math.floor(i / c) * v; if (N > 1000) g.fillRect(X + jeu * u, Y + jeu * v, u * (1 - 2 * jeu), v * (1 - 2 * jeu)); else { G.boite(g, X + jeu * u, Y + jeu * v, u * (1 - 2 * jeu), v * (1 - 2 * jeu), 0.16 * Math.min(u, v)); g.fill(); } }
      });
      T.effacer(A); T.trait(A, 0, 0, 1, 0, C.gris, 1); T.trait(A, 0, 0, 0, 1, C.gris, 1); T.trait(A, 0, 0.5, 1, 0.5, C.gris, 1, [4, 4]);
      var n = hist.length, xs = []; for (i = 0; i < n; i++) xs.push(i / 400); T.courbe(A, xs, hist, BRAISE, 1.8); T.rond(A, xs[n - 1], hist[n - 1], 4, BRAISE);
      T.effacer(B); T.trait(B, 0, 0, 1, 0, C.gris, 1); T.trait(B, 0, 0, 0, 1, C.gris, 1); var mx = lnC(N, N / 2);
      if (N < 100) for (i = 0; i <= N; i++) T.rond(B, i / N, lnC(N, i) / mx, N === 8 ? 3 : 1.7, '#7FB8B2'); else T.trace(B, function (x) { return lnC(N, Math.round(x * N)) / mx; }, 0, 1, 200, '#7FB8B2', 2);
      T.rond(B, k / N, lnC(N, k) / mx, 6, C.vert, '#fff');
    }
    function tirer() { var i = Math.floor(Math.random() * N); ou[i] = 1 - ou[i]; k += ou[i] ? 1 : -1; pas++; if (k === N) retours++; }
    var info = T.infos(host, 'À gauche : <b>1 800</b> sur 1 800. Entropie : <b>1 795 bits</b>.<br>Pour revoir tout le monde à gauche : <b>5&nbsp;000&nbsp;milliards de&nbsp;milliards</b> de tirages en moyenne.'), ctl = T.commandes(host), b1 = T.boutons(ctl), b2 = T.boutons(ctl), ech = 0;
    T.choix(b1, [[8, '8 particules'], [72, '72 particules'], [1800, '1' + NB + '800 particules']], 72, function (n) { N = n; depart(); maj(); an.marche(true); });
    T.choix(b2, [[1, 'Vitesse × 1'], [20, 'Vitesse × 20']], 1, function (v) { vit = v; });
    D.bouton(b2, '↺ Tous à gauche', function () { depart(); maj(); an.marche(true); });
    function maj() { dessiner(); dire(info, ligne()); }
    an = T.animer(host, function (dt) {
      credit += dt * vit * Math.max(4, N / 5); while (credit >= 1) { tirer(); credit--; }
      ech += dt; if (ech > 0.045) { ech = 0; hist.push(k / N); if (hist.length > 400) hist.shift(); }
      maj();
    }, b2);
    depart(); if (!an.anime) { for (var z = 0; z < 60; z++) { tirer(); hist.push(k / N); } } maj(); T.suivre([S, A, B], dessiner);
  }

  /* ================================================================ DEUX CORPS EN CONTACT
     Chaque case est un oscillateur qui contient n grains. Entropie exacte : ln C(q + c - 1, q). */
  function Equilibre(host) {
    var CA = 24, CB = 72, Q = 192, n = [], qa = 150, credit = 0, an;
    var S = T.cadre(host, function (w) { return w < 480 ? 0.5 : 0.36; }, [0, 25.2, 0, 9], 'Deux corps en contact, un petit et un grand, faits de cases plus ou moins remplies d\'énergie.');
    var eA = T.etq(S, '', 0.1, 8.4, 's', C.bleu), eB = T.etq(S, '', 25.1, 8.4, 'e', C.ocre);
    var P = T.cadre(host, function (w) { return w < 480 ? 0.66 : 0.42; }, [-4, Q + 4, -12, 190], 'Entropie de chaque corps et entropie totale, selon l\'énergie du petit.');
    T.etq(P, 'entropie totale', 138, 177, null, C.encre); T.etq(P, 'corps A', 138, 50, null, C.bleu); T.etq(P, 'corps B', 34, 112, 's', C.ocre); T.etq(P, 'énergie de A →', Q + 2, -5, 'e', C.doux);
    function sA(q) { return lnC(q + CA - 1, q); } function sB(q) { return lnC(Q - q + CB - 1, Q - q); }
    function pente(c, q) { return Math.log((q + c) / (q + 1e-9)); }          // gain d'entropie pour un grain de plus
    function verser() { n = []; var i; for (i = 0; i < CA + CB; i++) n.push(0); function jeter(de, c, q) { for (var k = 0; k < q; k++) { var tot = Math.random() * (c + k), a = 0; for (i = de; i < de + c; i++) { a += n[i] + 1; if (a >= tot) break; } n[Math.min(i, de + c - 1)]++; } } jeter(0, CA, qa); jeter(CA, CB, Q - qa); }
    function dessiner() {
      var g = S.ctx, m = S.W / 25.2, i; T.effacer(S);
      function corps(x0, col, lig, de, coul) {
        var h = S.H / 9, y0 = 1.35 * h, u = m, v = 7.2 * h / lig; g.fillStyle = '#F4F7FA'; G.boite(g, x0 * m - 0.2 * m, y0 - 0.2 * m, col * u + 0.4 * m, lig * v + 0.4 * m, 0.3 * m); g.fill(); g.strokeStyle = coul; g.lineWidth = 1.6; g.stroke();
        for (i = 0; i < col * lig; i++) { g.fillStyle = feu(1 - Math.exp(-n[de + i] / 4.2)); G.boite(g, x0 * m + (i % col) * u + 0.07 * m, y0 + Math.floor(i / col) * v + 0.07 * m, u - 0.14 * m, v - 0.14 * m, 0.18 * m); g.fill(); }
      }
      corps(0.3, 6, 4, 0, C.bleu); corps(6.9, 18, 4, CA, C.ocre);
      T.effacer(P); T.trait(P, 0, 0, Q, 0, C.gris, 1); T.trait(P, 0, 0, 0, 185, C.gris, 1); var eq = Q * CA / (CA + CB); T.trait(P, eq, 0, eq, sA(eq) + sB(eq), C.gris, 1, [4, 4]);
      T.trace(P, function (x) { return sA(Math.round(x)); }, 0, Q, Q, C.bleu, 2); T.trace(P, function (x) { return sB(Math.round(x)); }, 0, Q, Q, C.ocre, 2); T.trace(P, function (x) { return sA(Math.round(x)) + sB(Math.round(x)); }, 0, Q, Q, C.encre, 2.6);
      [[sA, C.bleu, pente(CA, Math.max(qa, 0.6))], [sB, C.ocre, -pente(CB, Math.max(Q - qa, 0.6))]].forEach(function (o) { var y = o[0](qa), l = 26 / Math.hypot(1, o[2]); T.trait(P, qa - l, y - l * o[2], qa + l, y + l * o[2], o[1], 4); T.rond(P, qa, y, 5, o[1], '#fff'); });
      T.rond(P, qa, sA(qa) + sB(qa), 6, C.encre, '#fff');
      var ta = 1 / pente(CA, Math.max(qa, 0.05)), tb = 1 / pente(CB, Math.max(Q - qa, 0.05)); eA.texte(insec('A, temp. ' + b(nf(ta, 1)))); eB.texte(insec('B, temp. ' + b(nf(tb, 1))));
      var perte = qa > 0 ? sA(qa) - sA(qa - 1) : 0, gain = qa > 0 ? sB(qa - 1) - sB(qa) : 0, d = gain - perte;
      dire(info, 'Si A donne un grain à B, A perd ' + b(nf(perte, 2)) + ' d\'entropie et B en gagne ' + b(nf(gain, 2)) + '.<br>' + (Math.abs(d) < 0.06 ? 'Les deux prix sont les mêmes : plus rien ne pousse l\'énergie d\'un côté ou de l\'autre.' : d > 0 ? 'Le bilan est positif : l\'énergie coule de A vers B.' : 'Ce serait une perte : l\'énergie coule plutôt de B vers A.'));
    }
    var info = T.infos(host, 'Si A donne un grain à B, A perd <b>0,00</b> d\'entropie et B en gagne <b>0,00</b>.<br>Les deux prix sont les mêmes : plus rien ne pousse l\'énergie d\'un côté ou de l\'autre.'), ctl = T.commandes(host);
    var s = D.slider(ctl, 'énergie confiée à A', 0, Q, 1, qa, function (x) { return x + ' grains sur ' + Q; }, function (x) { qa = x; verser(); an.marche(false); an.bt.textContent = '▶ Laisser faire'; dessiner(); }), bs = T.boutons(ctl);
    an = T.animer(host, function (dt) {
      credit += dt * 900; while (credit >= 1) { credit--; var i = Math.floor(Math.random() * (CA + CB)), j = Math.floor(Math.random() * (CA + CB)); if (n[i] > 0) { n[i]--; n[j]++; qa += (j < CA ? 1 : 0) - (i < CA ? 1 : 0); } }
      s.set(qa); dessiner();
    }, bs, false);
    an.bt.textContent = '▶ Laisser faire'; verser(); dessiner(); T.suivre([S, P], dessiner);
  }

  /* ================================================================ L'EXPONENTIELLE DE BOLTZMANN */
  function Boltzmann(host) {
    var N = 400, moy = 3, n = [], his = [], credit = 0, tours = 0, an, M = 15;
    var duo = T.duo(host), S = T.cadre(duo[0], 1, [0, 20, 0, 20], 'Quatre cents atomes, colorés selon le nombre de grains d\'énergie qu\'ils portent.', 300), H = T.cadre(duo[1], 1, [-0.9, M + 0.6, -0.09, 1.08], 'Nombre d\'atomes selon leur énergie.', 300), i;
    T.etq(H, 'nombre d\'atomes', -0.5, 1.03, 's', BRAISE); T.etq(H, 'grains portés →', M + 0.5, -0.05, 'e', C.doux); [0, 5].forEach(function (k) { T.etq(H, String(k), k, -0.05, null, C.doux); });
    function raz() { n = []; for (i = 0; i < N; i++) n.push(moy); tours = 0; his = []; for (i = 0; i <= M; i++) his.push(0); his[moy] = N; }
    function dessiner() {
      var g = S.ctx, u = S.W / 20; T.effacer(S); for (i = 0; i < N; i++) { g.fillStyle = feu(1 - Math.exp(-n[i] / 3.6)); g.beginPath(); g.arc((i % 20 + 0.5) * u, (Math.floor(i / 20) + 0.5) * u, 0.42 * u, 0, TAU); g.fill(); }
      var c = [], p = 1 / (1 + moy), q = moy / (1 + moy), mx; for (i = 0; i <= M; i++) c.push(0); n.forEach(function (x) { if (x <= M) c[x]++; }); for (i = 0; i <= M; i++) his[i] += (c[i] - his[i]) * (an && an.anime ? 0.06 : 1);
      mx = Math.max(p * N * 1.18, Math.max.apply(null, his)); T.effacer(H); T.trait(H, -0.5, 0, M + 0.5, 0, C.gris, 1);
      for (i = 0; i <= M; i++) { H.ctx.fillStyle = feu(0.12 + 0.88 * (1 - Math.exp(-i / 3.6))); var x0 = H.px(i - 0.4), y = H.py(his[i] / mx); H.ctx.fillRect(x0, y, H.px(i + 0.4) - x0, H.py(0) - y); }
      T.trace(H, function (x) { return N * p * Math.pow(q, x) / mx; }, 0, M, 60, C.encre, 2, [5, 4]);
      dire(info, tours < 0.5 ? 'Au départ, l\'égalité parfaite : chaque atome a ' + b(moy + (moy > 1 ? ' grains' : ' grain')) + '.' : 'Après ' + b(milliers(tours)) + ' échanges par atome : ' + b(c[0]) + ' atomes n\'ont plus rien, le plus riche a ' + b(Math.max.apply(null, n)) + ' grains.');
    }
    var info = T.infos(host, 'Après <b>1 000</b> échanges par atome : <b>000</b> atomes n\'ont plus rien, le plus riche a <b>00</b> grains.'), ctl = T.commandes(host);
    D.slider(ctl, 'énergie moyenne (la température)', 1, 6, 1, moy, function (x) { return x + (x > 1 ? ' grains' : ' grain') + ' par atome'; }, function (x) { moy = x; raz(); dessiner(); an.marche(true); });
    var bs = T.boutons(ctl); D.bouton(bs, '↺ Égalité parfaite', function () { raz(); dessiner(); an.marche(true); });
    raz();
    an = T.animer(host, function (dt) { credit += dt * N * (tours < 6 ? 1.6 : 8); while (credit >= 1) { credit--; var a = Math.floor(Math.random() * N), d = Math.floor(Math.random() * N); tours += 1 / N; if (n[a] > 0) { n[a]--; n[d]++; } } dessiner(); }, bs);
    if (!an.anime) { for (i = 0; i < N * 60; i++) { var a = Math.floor(Math.random() * N), d = Math.floor(Math.random() * N); if (n[a] > 0) { n[a]--; n[d]++; } } tours = 60; }
    dessiner(); T.suivre([S, H], dessiner);
  }

  /* ================================================================ LA MACHINE THERMIQUE
     Pour 1 000 J pris à la source chaude : elle perd 1000/Tc, la source froide gagne (1000 - W)/Tf. */
  function Moteur(host) {
    var Tc = 800, Tf = 300, w = 0.4, ph = 0;
    var S = T.cadre(host, function (x) { return x < 480 ? 0.86 : 0.6; }, [0, 16, 0, 10], 'Une machine prend de la chaleur à une source chaude, en rend une partie à une source froide et fournit du travail. À droite, les entropies perdue et gagnée.');
    var eC = T.etq(S, '', 4, 9.15, null, '#fff'), eF = T.etq(S, '', 4, 0.85, null, '#fff'), eQ = T.etq(S, '', 5.7, 7.35, 's', BRAISE), eR = T.etq(S, '', 5.5, 2.45, 's', C.bleu), eW = T.etq(S, '', 8.5, 5.95, null, C.vert);
    var e1 = T.etq(S, 'perdue', 11.7, 0.85, null, BRAISE), e2 = T.etq(S, 'gagnée', 14.6, 0.85, null, C.bleu), v1 = T.etq(S, '', 11.7, 8, null, BRAISE), v2 = T.etq(S, '', 14.6, 8, null, C.bleu); T.etq(S, 'entropie (J/K)', 13.1, 9.6, null, C.encre);
    [eC, eF].forEach(function (x) { x.e.style.textShadow = 'none'; }); [e1, e2].forEach(function (x) { x.e.style.textAlign = 'center'; x.e.style.whiteSpace = 'nowrap'; });
    function dessiner() {
      var g = S.ctx, u = S.W / 16, v = S.H / 10, W = 1000 * w, Qf = 1000 - W, sp = 1000 / Tc, sg = Qf / Tf, max = 1 - Tf / Tc, ok = sg >= sp - 1e-9, i; T.effacer(S);
      function bloc(y, c0, c1) { var l = g.createLinearGradient(0, S.py(y + 1.5), 0, S.py(y)); l.addColorStop(0, c0); l.addColorStop(1, c1); g.fillStyle = l; G.boite(g, S.px(1), S.py(y + 1.5), 6 * u, 1.5 * v, 0.35 * u); g.fill(); }
      var lq = 2.2, lf = lq * (1 - w), lw = lq * w * v, xc = 4, flou = ok ? 1 : 0.35;
      function ruban(x0, y0, l0, x1, y1, l1, c0, c1) { var q = g.createLinearGradient(0, S.py(y0), 0, S.py(y1)); q.addColorStop(0, c0); q.addColorStop(1, c1); g.fillStyle = q; g.fillRect(S.px(x0 - l0 / 2), S.py(y0), l0 * u, S.py(y1) - S.py(y0)); }
      g.globalAlpha = flou; ruban(xc, 8.5, lq, xc, 5, lq, BRAISE, '#E9A07A'); if (lf > 0.01) ruban(xc, 5, lf, xc, 1.5, lf, '#8DB3CF', C.bleu);
      if (lw > 0.5) { var X0 = S.px(4.9), X1 = S.px(9.2), Y = S.py(5), t = Math.min(1.1 * u, 0.9 * u + lw * 0.3); g.fillStyle = C.vert; g.beginPath(); g.moveTo(X0, Y - lw / 2); g.lineTo(X1 - t, Y - lw / 2); g.lineTo(X1 - t, Y - lw / 2 - 0.28 * v); g.lineTo(X1, Y); g.lineTo(X1 - t, Y + lw / 2 + 0.28 * v); g.lineTo(X1 - t, Y + lw / 2); g.lineTo(X0, Y + lw / 2); g.closePath(); g.fill(); }
      for (i = 0; i < 5; i++) { var f = (i / 5 + ph) % 1; g.fillStyle = 'rgba(255,255,255,.55)'; var y = 8.5 - 3 * f; g.beginPath(); g.moveTo(S.px(3.75), S.py(y)); g.lineTo(S.px(4.25), S.py(y)); g.lineTo(S.px(4), S.py(y - 0.35)); g.fill(); if (lf > 0.6) { y = 4.2 - 2.4 * f; g.beginPath(); g.moveTo(S.px(3.8), S.py(y)); g.lineTo(S.px(4.2), S.py(y)); g.lineTo(S.px(4), S.py(y - 0.3)); g.fill(); } }
      g.globalAlpha = 1; bloc(8.4, '#B3261E', BRAISE); bloc(0.1, C.bleu, '#073652');
      var r = 1.45 * u; g.fillStyle = '#fff'; g.beginPath(); g.arc(S.px(4), S.py(5), r, 0, TAU); g.fill(); g.strokeStyle = C.encre; g.lineWidth = 2; g.stroke();
      g.save(); g.translate(S.px(4), S.py(5)); g.rotate(TAU * ph * (ok ? 1 : 0)); g.fillStyle = ok ? C.encre : '#B8C2CE'; g.beginPath(); for (i = 0; i < 48; i++) { var a = TAU * i / 48, q = (i % 6 < 3 ? 0.95 : 0.74) * r; g.lineTo(q * Math.cos(a), q * Math.sin(a)); } g.closePath(); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, 0.3 * r, 0, TAU); g.fill(); g.restore();
      if (!ok) { g.strokeStyle = C.rouge; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(S.px(4) - r * 0.7, S.py(5) - r * 0.7); g.lineTo(S.px(4) + r * 0.7, S.py(5) + r * 0.7); g.moveTo(S.px(4) + r * 0.7, S.py(5) - r * 0.7); g.lineTo(S.px(4) - r * 0.7, S.py(5) + r * 0.7); g.stroke(); g.lineCap = 'butt'; }
      var k = 6.3 / 4.2, y0 = 1.5; function barre(x, s, c) { g.fillStyle = c; G.boite(g, S.px(x - 0.75), S.py(y0 + k * s), 1.5 * u, k * s * v + 0.01, Math.min(0.15 * u, k * s * v / 2)); g.fill(); }
      barre(11.7, sp, BRAISE); if (sg > 0.02) barre(14.6, Math.min(sg, 4.9), C.bleu); T.trait(S, 10.6, y0, 15.7, y0, C.gris, 1); T.trait(S, 10.6, y0 + k * sp, 15.7, y0 + k * sp, BRAISE, 1.4, [5, 4]);
      v1.pose(11.7, y0 + k * sp + 0.42); v1.texte(b(nf(sp, 2))); v2.pose(14.6, y0 + k * Math.min(sg, 4.9) + 0.42); v2.texte(b(nf(sg, 2)));
      eC.texte(insec('chaude : ' + b(Tc + ' K'))); eF.texte(insec('froide : ' + b(Tf + ' K'))); eQ.texte('1' + NB + '000 J'); eR.texte(Math.round(Qf) + ' J'); eW.pose(7.7, 5 + lq * w / 2 + 0.75); eW.texte('travail ' + b(Math.round(W) + ' J'));
      dire(info, (ok ? (sg - sp < 0.03 ? 'L\'entropie est tout juste remboursée : ' + b('la machine parfaite') + ', celle de Carnot.' : 'L\'entropie de l\'Univers augmente de ' + b(nf(sg - sp, 2) + ' J/K') + ' : la machine tourne.') : 'L\'entropie de l\'Univers baisserait de ' + b(nf(sp - sg, 2) + ' J/K') + ' : ' + b('impossible') + '.') + '<br>Avec ces deux sources, on ne peut pas dépasser ' + b(Math.floor(100 * max + 1e-6) + ' %') + '.');
    }
    var info = T.infos(host, 'L\'entropie de l\'Univers augmente de <b>0,00 J/K</b> : la machine tourne.<br>Avec ces deux sources, on ne peut pas dépasser <b>00 %</b>.'), ctl = T.commandes(host), gr = T.grille(ctl), K = function (x) { return x + ' K'; };
    D.slider(ctl, 'part transformée en travail', 0, 1, 0.01, w, function (x) { return nf(100 * x, 0) + ' %'; }, function (x) { w = x; dessiner(); });
    D.slider(gr, 'source chaude', 400, 1500, 10, Tc, K, function (x) { Tc = x; dessiner(); }); D.slider(gr, 'source froide', 200, 390, 10, Tf, K, function (x) { Tf = x; dessiner(); });
    ctl.appendChild(gr); T.animer(host, function (dt) { ph = (ph + 0.16 * dt) % 1; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  /* ================================================================ LE FLOCON
     Gaz sur réseau triangulaire (bords raccordés), énergie -1 par lien, dynamique de Metropolis à nombre constant.
     Température critique exacte : 1/ln 3 = 0,91. */
  function Flocon(host) {
    var L = 56, M = 40, N = 420, occ = new Uint8Array(L * M), pos = [], T0 = 0.5, liens = 0, aff = 0, etinc = [], credit = 0, an;
    var h = Math.sqrt(3) / 2, S = T.cadre(host, (M + 3) * h / (L + 3), [0, L + 3, 0, (M + 3) * h], 'Des molécules sur un plan : à froid, elles se collent en cristaux ; à chaud, elles restent dispersées.');
    function id(x, y) { return ((y + M) % M) * L + (x + L) % L; }
    var VP = [[1, 0], [-1, 0], [0, 1], [0, -1], [-1, 1], [-1, -1]], VI = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1]];
    function voisins(s) { var x = s % L, y = (s / L) | 0, v = y % 2 ? VI : VP, c = 0, k; for (k = 0; k < 6; k++) c += occ[id(x + v[k][0], y + v[k][1])]; return c; }
    function semer() { occ.fill(0); pos = []; while (pos.length < N) { var s = Math.floor(Math.random() * L * M); if (!occ[s]) { occ[s] = 1; pos.push(s); } } compter(); aff = liens; etinc = []; }
    function compter() { liens = 0; pos.forEach(function (s) { liens += voisins(s); }); liens /= 2; }
    function pas() {
      var i = Math.floor(Math.random() * N), s = pos[i], d, e0, e1; if (Math.random() < 0.75) { var v = ((s / L) | 0) % 2 ? VI : VP, k = v[Math.floor(Math.random() * 6)]; d = id(s % L + k[0], ((s / L) | 0) + k[1]); } else d = Math.floor(Math.random() * L * M);
      if (occ[d]) return; e0 = voisins(s); occ[s] = 0; e1 = voisins(d); if (e1 >= e0 || Math.random() < Math.exp((e1 - e0) / T0)) { occ[d] = 1; pos[i] = d; liens += e1 - e0; } else occ[s] = 1;
    }
    function dessiner() {
      T.effacer(S); var r = 0.44 * S.W / (L + 3);
      pos.forEach(function (s) { var x = s % L, y = (s / L) | 0, c = voisins(s); T.rond(S, x + 1.75 + (y % 2) * 0.5, (y + 1.9) * h, r, mel([158, 190, 214], [0, 66, 112], c / 6)); });
      etinc.forEach(function (q) { S.ctx.globalAlpha = clamp(1.4 * (1 - q.u), 0, 1); T.rond(S, q.x, q.y, r * 1.15, q.s > 0 ? BRAISE : C.ocre); }); S.ctx.globalAlpha = 1;
      dire(info, 'Liens formés : ' + b(milliers(liens)) + '. Chaque lien rend un grain de chaleur, qui vaut au-dehors ' + b(nf(1 / T0, 1)) + ' d\'entropie.<br>' + (T0 < 0.8 ? 'Il fait froid, ce grain vaut cher : ' + b('l\'ordre est rentable') + '.' : T0 < 1 ? 'À la limite : des amas se font et se défont.' : 'Il fait chaud, ce grain ne vaut presque rien : ' + b('mieux vaut se disperser') + '.'));
    }
    var info = T.infos(host, 'Liens formés : <b>1 000</b>. Chaque lien rend un grain de chaleur, qui vaut au-dehors <b>0,0</b> d\'entropie.<br>Il fait chaud, ce grain ne vaut presque rien : <b>mieux vaut se disperser</b>.'), ctl = T.commandes(host);
    D.slider(ctl, 'température du dehors', 0.35, 1.6, 0.05, T0, function (x) { return nf(x, 2); }, function (x) { T0 = x; dessiner(); });
    var bs = T.boutons(ctl); D.bouton(bs, '↺ Disperser', function () { semer(); dessiner(); an.marche(true); });
    an = T.animer(host, function (dt) {
      credit += dt * 70000; var c = 0; while (credit >= 1 && c < 9000) { pas(); credit--; c++; } if (credit > 20000) credit = 0;
      aff += (liens - aff) * Math.min(1, dt * 1.5); var d = liens - aff, k, n = Math.min(3, Math.abs(d) / 25);
      if (Math.random() < n) for (k = 0; k < Math.ceil(n); k++) if (etinc.length < 70) { var s = pos[Math.floor(Math.random() * N)], a = TAU * Math.random(); etinc.push({ x0: s % L + 1.75, y0: (((s / L) | 0) + 1.9) * h, a: a, u: 0, s: d > 0 ? 1 : -1 }); }
      etinc.forEach(function (q) { q.u += dt * 0.9; var z = 26 * (q.s > 0 ? q.u : 1 - q.u); q.x = q.x0 + z * Math.cos(q.a); q.y = q.y0 + z * Math.sin(q.a); }); etinc = etinc.filter(function (q) { return q.u < 1; });
      dessiner();
    }, bs);
    semer(); if (!an.anime) for (var k = 0; k < 400000; k++) pas(); dessiner(); T.suivre(S, dessiner);
  }

  /* ================================================================ L'HUILE ET L'EAU
     Chaque molécule d'eau a 12 orientations, ou q si elle touche l'huile. Tous les micro-états sont équiprobables :
     une disposition de l'huile pèse donc (q/12)^(nombre de molécules d'eau qui la touchent). */
  function Huile(host) {
    var L = 32, M = 19, N = 86, q = 4, occ = new Uint8Array(L * M), nb = new Uint8Array(L * M), ang = new Float32Array(L * M), vu = new Float32Array(L * M), pos = [], g0 = 0, credit = 0, an, i;
    var h = Math.sqrt(3) / 2, S = T.cadre(host, (M + 0.4) * h / (L + 0.7), [0, L + 0.7, 0, (M + 0.4) * h], 'Des molécules d\'huile parmi des molécules d\'eau. Peu à peu, l\'huile se rassemble en gouttes.', 620);
    var VP = [[1, 0], [-1, 0], [0, 1], [0, -1], [-1, 1], [-1, -1]], VI = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1]], V = [];
    /* bords fermés : une case hors du cadre compte comme absente (-1) */
    for (i = 0; i < L * M; i++) V.push(((((i / L) | 0) % 2) ? VI : VP).map(function (v) { var x = i % L + v[0], y = ((i / L) | 0) + v[1]; return x < 0 || x >= L || y < 0 || y >= M ? -1 : y * L + x; }));
    function poser(s) { var k, v; if (nb[s]) g0--; occ[s] = 1; for (k = 0; k < 6; k++) { v = V[s][k]; if (v >= 0) { if (!nb[v] && !occ[v]) g0++; nb[v]++; } } }
    function oter(s) { var k, v; occ[s] = 0; if (nb[s]) g0++; for (k = 0; k < 6; k++) { v = V[s][k]; if (v >= 0) { nb[v]--; if (!nb[v] && !occ[v]) g0--; } } }
    function bord(s) { var x = s % L, y = (s / L) | 0; return x < 1 || y < 1 || x > L - 2 || y > M - 2; }   // l'huile reste entourée d'eau
    function semer() { occ.fill(0); nb.fill(0); g0 = 0; pos = []; while (pos.length < N) { var s = Math.floor(Math.random() * L * M); if (!occ[s] && !bord(s)) { poser(s); pos.push(s); } } }
    function pas() {
      var i = Math.floor(Math.random() * N), s = pos[i], d = Math.random() < 0.8 ? V[s][Math.floor(Math.random() * 6)] : Math.floor(Math.random() * L * M), a = g0;
      if (d < 0 || occ[d] || bord(d)) return; oter(s); poser(d); if (g0 <= a || Math.random() < Math.pow(q / 12, g0 - a)) pos[i] = d; else { oter(d); poser(s); }
    }
    function dessiner() {
      T.effacer(S); var g = S.ctx, u = S.W / (L + 0.7), i, X, Y, a;
      for (i = 0; i < L * M; i++) {
        X = S.px(i % L + 0.6 + (((i / L) | 0) % 2) * 0.5); Y = S.py((((i / L) | 0) + 0.68) * h);
        if (occ[i]) { g.fillStyle = '#E0A12B'; g.beginPath(); g.arc(X, Y, 0.53 * u, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,244,205,.75)'; g.beginPath(); g.arc(X - 0.16 * u, Y - 0.17 * u, 0.15 * u, 0, TAU); g.fill(); vu[i] = 0; continue; }
        vu[i] += ((nb[i] ? 1 : 0) - vu[i]) * 0.25; a = ang[i]; var k = vu[i] * (1 - q / 12) / (2 / 3);
        g.fillStyle = mel([178, 212, 236], [235, 160, 196], k); g.beginPath(); g.arc(X + 0.33 * u * Math.cos(a + 0.91), Y + 0.33 * u * Math.sin(a + 0.91), 0.17 * u, 0, TAU); g.arc(X + 0.33 * u * Math.cos(a - 0.91), Y + 0.33 * u * Math.sin(a - 0.91), 0.17 * u, 0, TAU); g.fill();
        g.fillStyle = mel([104, 164, 208], [178, 24, 94], k); g.beginPath(); g.arc(X, Y, 0.28 * u, 0, TAU); g.fill();
      }
      dire(info, 'Molécules d\'eau au contact : ' + b(g0) + '. Orientations perdues : ' + b(milliers(g0 * Math.log(12 / q) / Math.LN2) + ' bits') + '. Énergie échangée : ' + b('aucune') + '.<br>' + (q === 12 ? 'L\'eau tourne librement partout : ' + b('l\'huile se mélange') + '.' : q > 8 ? 'L\'eau est à peine gênée : le mélange résiste.' : 'Plus l\'huile se rassemble, ' + b('plus l\'eau est libre') + '.'));
    }
    var info = T.infos(host, 'Molécules d\'eau au contact : <b>000</b>. Orientations perdues : <b>0 000 bits</b>. Énergie échangée : <b>aucune</b>.<br>L\'eau tourne librement partout : <b>l\'huile se mélange</b>.'), ctl = T.commandes(host);
    D.slider(ctl, 'liberté de l\'eau au contact', 1, 12, 1, q, function (x) { return x + ' sur 12'; }, function (x) { q = Math.round(x); dessiner(); });
    var bs = T.boutons(ctl); D.bouton(bs, '↺ Secouer', function () { semer(); dessiner(); an.marche(true); });
    an = T.animer(host, function (dt) {
      credit = Math.min(3000, credit + dt * 14000); while (credit >= 1) { pas(); credit--; }
      for (var i = 0; i < L * M; i++) if (!occ[i]) ang[i] += (nb[i] ? 0.12 + 0.5 * (q - 1) / 11 : 0.62) * T.gauss() * Math.sqrt(60 * dt);
      dessiner();
    }, bs);
    for (i = 0; i < L * M; i++) ang[i] = TAU * Math.random(); semer(); if (!an.anime) for (i = 0; i < 400000; i++) pas(); dessiner(); T.suivre(S, dessiner);
  }

  /* ================================================================ LES BILLES DURES
     Disques durs, bords périodiques : un déplacement est accepté s'il ne crée aucun recouvrement. Aucune énergie. */
  function Billes(host) {
    var nx = 20, ny = 14, N = nx * ny, W = nx, H = ny * Math.sqrt(3) / 2, CX = 20, CY = 12, x = new Float64Array(N), y = new Float64Array(N), xa = new Float64Array(N), ya = new Float64Array(N), psi = new Float32Array(N), cases = [], ou = new Int32Array(N), r = 0.4, cible = 0.6, an, i, n6 = 0;
    var S = T.cadre(host, H / W, [0, W, 0, H], 'Des billes dures agitées. Quand la place manque, elles s\'alignent en rangées régulières.', 600);
    function rayon(f) { return Math.sqrt(f * W * H / (N * Math.PI)); }
    function plein() { return N * Math.PI * r * r / (W * H); }
    function ecart(d, l) { return d > l / 2 ? d - l : d < -l / 2 ? d + l : d; }
    function caseDe(X, Y) { return Math.min(CY - 1, (Y / H * CY) | 0) * CX + Math.min(CX - 1, (X / W * CX) | 0); }
    /* rappelle f(j, dx, dy) pour les billes des neuf cases autour de (X, Y), sauf i ; s'arrête si f renvoie vrai */
    function autour(i, X, Y, f) {
      var c = caseDe(X, Y), cx = c % CX, cy = (c / CX) | 0, a, e, k, l;
      for (a = -1; a <= 1; a++) for (e = -1; e <= 1; e++) { l = cases[((cy + a + CY) % CY) * CX + (cx + e + CX) % CX]; for (k = 0; k < l.length; k++) if (l[k] !== i && f(l[k], ecart(x[l[k]] - X, W), ecart(y[l[k]] - Y, H))) return true; }
      return false;
    }
    function ranger() { cases = []; for (var k = 0; k < CX * CY; k++) cases.push([]); for (k = 0; k < N; k++) { ou[k] = caseDe(x[k], y[k]); cases[ou[k]].push(k); } }
    function balayage() {
      var n, i, X, Y, d2 = 4 * r * r, pasx = Math.max(0.05, 0.5 * (1 - 2 * r) + 0.03), touche = function (j, dx, dy) { return dx * dx + dy * dy < d2; }, c, l;
      for (n = 0; n < N; n++) { i = (Math.random() * N) | 0; X = (x[i] + pasx * (2 * Math.random() - 1) + W) % W; Y = (y[i] + pasx * (2 * Math.random() - 1) + H) % H; if (autour(i, X, Y, touche)) continue; x[i] = X; y[i] = Y; c = caseDe(X, Y); if (c !== ou[i]) { l = cases[ou[i]]; l.splice(l.indexOf(i), 1); cases[c].push(i); ou[i] = c; } }
    }
    function gonfler() {                                  // le rayon suit la cible, dans la limite de la place libre
      var R = rayon(cible), m = 9; if (r >= R) { r = R; return; }
      for (var i = 0; i < N; i++) autour(i, x[i], y[i], function (j, dx, dy) { var d = dx * dx + dy * dy; if (d < m) m = d; return false; });
      r = Math.min(R, r + 0.0006, Math.max(r, Math.sqrt(m) / 2 - 1e-6));
    }
    function ordre() { n6 = 0; for (var i = 0; i < N; i++) { var c = 0, s = 0, n = 0; autour(i, x[i], y[i], function (j, dx, dy) { if (dx * dx + dy * dy < 1.96) { var a = 6 * Math.atan2(dy, dx); c += Math.cos(a); s += Math.sin(a); n++; } return false; }); var p = n > 2 ? Math.hypot(c, s) / n : 0; psi[i] += (p - psi[i]) * 0.06; if (psi[i] > 0.75) n6++; } }
    function melanger() { var k; r = rayon(0.3); for (k = 0; k < N; k++) { x[k] = (k % nx + 0.5 * (((k / nx) | 0) % 2) + 0.25) % W; y[k] = (((k / nx) | 0) + 0.5) * Math.sqrt(3) / 2; } ranger(); for (k = 0; k < 300; k++) balayage(); for (k = 0; k < 900 && r < rayon(Math.min(cible, 0.66)) - 1e-5; k++) { balayage(); balayage(); gonfler(); } xa.set(x); ya.set(y); psi.fill(0.4); for (k = 0; k < 60; k++) ordre(); }
    function dessiner() {
      T.effacer(S); var k = S.W / W, R = r * k * 0.97, i, a, e, X, Y;
      for (i = 0; i < N; i++) { var u = clamp((psi[i] - 0.45) / 0.45, 0, 1), c0 = mel([250, 222, 176], [140, 190, 228], u), c1 = mel([214, 152, 72], [0, 72, 122], u); for (a = -1; a <= 1; a++) for (e = -1; e <= 1; e++) { X = xa[i] + a * W; Y = ya[i] + e * H; if (X > -r && X < W + r && Y > -r && Y < H + r) G.bille(S, X, Y, R, c0, c1); } }
      var f = plein();
      dire(info, 'Place occupée : ' + b(Math.round(100 * f) + ' %') + '. Billes bien entourées : ' + b(Math.round(100 * n6 / N) + ' %') + '.<br>' + (f < 0.695 ? 'Il reste de la place : le fouillis offre ' + b('plus de possibilités') + '.' : f < 0.725 ? 'À la limite : des rangées se forment et se défont.' : 'La place manque : ' + b('en rangs, chacune peut encore bouger') + '.'));
    }
    var info = T.infos(host, 'Place occupée : <b>00 %</b>. Billes bien entourées : <b>000 %</b>.<br>La place manque : <b>en rangs, chacune peut encore bouger</b>.'), ctl = T.commandes(host);
    D.slider(ctl, 'place occupée par les billes', 0.4, 0.8, 0.01, cible, function (v) { return Math.round(100 * v) + ' %'; }, function (v) { cible = v; if (r > rayon(v)) r = rayon(v); an.marche(true); });
    var bs = T.boutons(ctl); D.bouton(bs, '↺ Mélanger', function () { melanger(); dessiner(); an.marche(true); });
    an = T.animer(host, function () {
      for (var k = 0; k < 24; k++) { balayage(); if (k % 4 === 0) gonfler(); } ordre();
      for (k = 0; k < N; k++) { xa[k] = (xa[k] + 0.16 * ecart(x[k] - xa[k], W) + W) % W; ya[k] = (ya[k] + 0.16 * ecart(y[k] - ya[k], H) + H) % H; } dessiner();
    }, bs);
    melanger(); dessiner(); T.suivre(S, dessiner);
  }

  /* ================================================================ LE NUAGE QUI S'EFFONDRE
     Sphère homogène en équilibre : chaque atome décrit une ellipse, à une pulsation en R^(-3/2) ; la température varie en 1/R. */
  function Nuage(host) {
    var d = T.duo(host), S = G.noir(G.cadre(d[0], 0.86, [-5, 5, -4.3, 4.3], 'Un nuage de gaz se contracte, s\'échauffe et rayonne.')), P = T.cadre(d[1], 0.86, [0, 9, -11.2, 7.4], 'Entropie par atome : la position en perd, la vitesse en gagne, la lumière emporte le reste.');
    var N = 230, at = [], i, u = 0, ph = 0, tps = 0, grains = [], credit = 0, an;
    function dir() { var z = 2 * Math.random() - 1, f = TAU * Math.random(), s = Math.sqrt(1 - z * z); return [s * Math.cos(f), s * Math.sin(f), z]; }
    for (i = 0; i < N; i++) { var rr = Math.cbrt(Math.random()), a = dir(), v = dir(), th; do th = Math.random() * TAU / 4; while (Math.random() > Math.pow(Math.sin(th), 2)); var w = Math.sqrt(1 - rr * rr) * Math.sin(th); at.push({ a: a.map(function (q) { return q * rr; }), v: v.map(function (q) { return q * w; }) }); }
    at.forEach(function (o) { o.n = 0.6 + 0.8 * Math.random(); });
    T.etq(P, 'bits par atome', 0.1, 6.9, 's', C.doux);
    var noms = [['place', 1.7, C.bleu], ['vitesse', 4.5, BRAISE], ['lumière', 7.3, C.ocre]].map(function (q) { T.etq(P, q[0], q[1], -10.5, null, q[2]); return { x: q[1], c: q[2], e: T.etq(P, '', q[1], 1, null, q[2]) }; });
    function chaud(k) { return k < 0.5 ? mel([190, 70, 50], [255, 176, 84], k * 2) : mel([255, 176, 84], [255, 250, 232], k * 2 - 1); }
    function dessiner() {
      var R = Math.pow(2, -3 * u), g = S.ctx, E = G.ech(S), q = 3.5 * R, cl = chaud(u), px = S.W / 10; G.nuit(S);
      G.eclat(S, 0, 0, (q * 1.5 + 0.9 * u) * px, cl.replace('rgb', 'rgba').replace(')', ',' + (0.16 + 0.75 * u * u).toFixed(2) + ')'), cl.replace('rgb', 'rgba').replace(')', ',0)'));
      g.fillStyle = cl; at.forEach(function (o) { var c = Math.cos(ph), s = Math.sin(ph), X = q * (o.a[0] * c + o.v[0] * s), Y = q * (o.a[1] * c + o.v[1] * s), Z = o.a[2] * c + o.v[2] * s; g.globalAlpha = 0.6 + 0.35 * Z; g.beginPath(); g.arc(S.px(X), S.py(Y), (1.35 + 0.35 * Z) * o.n * E * (1 - 0.35 * u), 0, TAU); g.fill(); }); g.globalAlpha = 1;
      grains.forEach(function (o) { var l = 0.85 - 0.25 * o.k, c = Math.cos(o.a), s = Math.sin(o.a); g.globalAlpha = clamp(3 * (1 - o.d / 6.6), 0, 1); G.onde(S, o.d * c, o.d * s, (o.d + l) * c, (o.d + l) * s, 0.11, 1.5 + 3 * o.k, chaud(0.15 + 0.5 * o.k), 1.5 * E); }); g.globalAlpha = 1;
      T.effacer(P); var h = [-9 * u, 4.5 * u, 4.5 * u], m = S.px(1) - S.px(0);
      h.forEach(function (v, k) { var o = noms[k], X = P.px(o.x - 0.85), Lg = P.px(1.7) - P.px(0), y0 = P.py(0), y1 = P.py(v), c = P.ctx; c.fillStyle = o.c; c.fillRect(X, Math.min(y0, y1), Lg, Math.abs(y1 - y0)); if (k === 2 && u > 0.02) { var l = c.createLinearGradient(0, y1, 0, y1 - 26); l.addColorStop(0, 'rgba(184,104,10,.55)'); l.addColorStop(1, 'rgba(184,104,10,0)'); c.fillStyle = l; c.fillRect(X, y1 - 26, Lg, 26); } o.e.texte((v < -0.05 ? '−' : v > 0.05 ? '+' : '') + nf(Math.abs(v), 1)); o.e.pose(o.x, k ? -0.9 : 0.9); });
      T.trait(P, 0.2, 0, 8.8, 0, C.gris, 1.2);
      dire(info, 'Rayon divisé par ' + b(nf(1 / R, 1)) + ', température multipliée par ' + b(nf(1 / R, 1)) + '.<br>' + (u < 0.01 ? 'Le nuage est vaste et froid. Il commence à rayonner.' : 'Le gaz a perdu ' + b(nf(4.5 * u, 1) + ' bits') + ' par atome, la lumière en a emporté ' + b('au moins autant') + '.'));
    }
    var info = T.infos(host, 'Rayon divisé par <b>0,0</b>, température multipliée par <b>0,0</b>.<br>Le gaz a perdu <b>0,0 bits</b> par atome, la lumière en a emporté <b>au moins autant</b>.'), ctl = T.commandes(host), fin = 0;
    var cu = D.slider(ctl, 'contraction du nuage', 0, 1, 0.005, u, function (x) { return 'rayon ÷ ' + nf(Math.pow(2, 3 * x), 1); }, function (x) { u = x; an.marche(false); dessiner(); }), bs = T.boutons(ctl);
    an = T.animer(host, function (dt) {
      if (u < 1) { u = Math.min(1, u + 0.065 * dt); credit += dt * (7 + 9 * u); } else if ((fin += dt) > 4) { fin = 0; u = 0; grains = []; }
      ph += 0.42 * Math.pow(2, 4.5 * u * 0.72) * dt; while (credit >= 1) { credit--; grains.push({ a: TAU * Math.random(), d: 3.5 * Math.pow(2, -3 * u) * (0.5 + 0.5 * Math.random()), k: u }); }
      grains.forEach(function (o) { o.d += 3 * dt; }); grains = grains.filter(function (o) { return o.d < 6.6; }); cu.set(u); dessiner();
    }, bs);
    if (!an.anime) u = 0.5; dessiner(); T.suivre([S, P], dessiner);
  }

  /* ================================================================ LE CIEL QUI NOUS NOURRIT
     Flux absorbé : 240 W/m². Entropie d'un rayonnement thermique : 4/3 du flux divisé par la température de la source. */
  function Ciel(host) {
    var S = G.noir(G.cadre(host, 0.52, [0, 16, 0, 8.32], 'La Terre reçoit de la lumière et renvoie de l\'infrarouge.', 680)), soleil = true, vie = 1, L = [], credit = 0, TX = 9.6, TY = 4.16, TR = 1.55, XS = 1.5, an;
    var e1 = T.etq(S, '', 0.35, 2.3, 's', '#FFE2A0'), e2 = T.etq(S, '', 15.7, 7.7, 'e', '#FFC9BD');
    function ajoute(t) { L.push(t); }
    function rendre() { var a = TAU * Math.random(); ajoute({ x: TX + TR * 0.9 * Math.cos(a), y: TY + TR * 0.9 * Math.sin(a), a: a, s: 1 }); }
    function avancer(dt) {
      credit += dt * 0.95;
      if (soleil) while (credit >= 1) { credit--; ajoute({ x: XS + 0.9, y: TY + 1.5 * (Math.random() - 0.5), a: 0, s: 0 }); }
      else while (credit >= 0.05) { credit -= 0.05; var a = TAU * Math.random(); ajoute({ x: TX + 11 * Math.cos(a), y: TY + 11 * Math.sin(a), a: a + Math.PI, s: -1 }); }
      L.forEach(function (o) { o.x += 2.9 * dt * Math.cos(o.a); o.y += 2.9 * dt * Math.sin(o.a); });
      var neuf = 0; L = L.filter(function (o) { var d = Math.hypot(o.x - TX, o.y - TY); if (o.s < 1 && d < TR * 0.8) { neuf += o.s ? 1 : 20; return false; } return o.s < 1 ? true : d < 11; });
      while (neuf--> 0) attente.push(0.9 * Math.random()); attente = attente.map(function (t) { return t - dt; }).filter(function (t) { if (t <= 0) rendre(); return t > 0; });
      vie += ((soleil ? 1 : 0) - vie) * Math.min(1, dt * 0.5);
    }
    var attente = [];
    function dessiner() {
      var g = S.ctx, E = G.ech(S) * 0.62, X = S.px(TX), Y = S.py(TY), R = TR * S.W / 16;
      if (soleil) { G.nuit(S); G.soleil(S, XS, TY, 0.85); } else G.plein(S, ['#6E2F35', '#7A363A', '#6E2F35']);
      L.forEach(function (o) { var c = Math.cos(o.a), s = Math.sin(o.a), l = o.s ? 0.62 : 0.95, d = Math.hypot(o.x - TX, o.y - TY); g.globalAlpha = o.s === 1 ? clamp((d - TR * 0.85) / 0.5, 0, 0.9) : 0.95; G.onde(S, o.x - l * c, o.y - l * s, o.x, o.y, o.s ? 0.07 : 0.17, o.s ? 1 : 6, o.s ? '#FF9C86' : '#FFE07A', (o.s ? 1.5 : 2.1) * E); }); g.globalAlpha = 1;
      G.terre(S, TX, TY, TR); var k = (1 - vie) * 0.86; if (k > 0.01) { g.fillStyle = G.halo(S, X - 0.35 * R, Y - 0.4 * R, 0, 1.6 * R, 'rgba(168,142,128,' + k.toFixed(2) + ')', 'rgba(88,66,62,' + k.toFixed(2) + ')'); g.beginPath(); g.arc(X, Y, R, 0, TAU); g.fill(); }
      e1.texte(soleil ? 'Soleil, ' + b('5 800 K') : ''); e2.texte(soleil ? 'ciel noir, ' + b('3 K') : 'ciel tiède, ' + b('255 K'));
      dire(info, 'Reçu : ' + b('240 W/m²') + ', en ' + b(soleil ? '1 photon' : '20 photons') + '. Rendu : ' + b('240 W/m²') + ', en ' + b('20 photons') + '.<br>Entropie exportée : ' + b(soleil ? '1,2 J/K' : 'aucune') + (soleil ? ' par seconde et par mètre carré. Le moulin tourne.' : '. Autant d\'énergie, mais plus de chute : le moulin s\'arrête.'));
    }
    var info = T.infos(host, 'Reçu : <b>240 W/m²</b>, en <b>20 photons</b>. Rendu : <b>240 W/m²</b>, en <b>20 photons</b>.<br>Entropie exportée : <b>aucune</b>. Autant d\'énergie, mais plus de chute : le moulin s\'arrête.'), ctl = T.commandes(host), bs = T.boutons(ctl);
    T.choix(bs, [[true, 'Soleil dans un ciel noir'], [false, 'Ciel partout tiède']], true, function (v) { soleil = v; L = []; attente = []; if (!an.anime) { vie = v ? 1 : 0; for (var k = 0; k < 400; k++) avancer(1 / 60); } dessiner(); });
    an = T.animer(host, function (dt) { avancer(dt); dessiner(); }, bs); for (var k = 0; k < 400; k++) avancer(1 / 60); dessiner(); T.suivre(S, dessiner);
  }

  /* ================================================================ LE BORD QUI SE RÉPARE
     Coupe d'espace hyperbolique (disque de Poincaré) pavée de pentagones, quatre par sommet. Le bord est fait de douze
     morceaux ; la région lisible depuis les morceaux restants est limitée par les géodésiques les plus courtes
     (formule de Ryu-Takayanagi) : on essaie tous les appariements sans croisement de leurs extrémités. */
  function Code(host) {
    var NS = 12, su = [], k, tuiles = [], sommeil = 0;
    for (k = 0; k < NS; k++) su.push(true);
    var S = T.cadre(host, 1, [-1.24, 1.24, -1.24, 1.24], 'Un disque pavé de pentagones, entouré de douze morceaux de bord que l\'on peut effacer.', 430); S.cv.style.cursor = 'pointer';
    /* pavage {5, 4} */
    function cercle(a, c) { var d = 2 * (a[0] * c[1] - a[1] * c[0]); if (Math.abs(d) < 1e-9) return null; var p = a[0] * a[0] + a[1] * a[1] + 1, q = c[0] * c[0] + c[1] * c[1] + 1, x = (p * c[1] - q * a[1]) / d, y = (q * a[0] - p * c[0]) / d; return [x, y, Math.sqrt(Math.max(0, x * x + y * y - 1))]; }
    function miroir(p, c, a) { if (!c) { var l = Math.hypot(a[0], a[1]), ux = a[0] / l, uy = a[1] / l, s = 2 * (p[0] * ux + p[1] * uy); return [s * ux - p[0], s * uy - p[1]]; } var x = p[0] - c[0], y = p[1] - c[1], m = c[2] * c[2] / (x * x + y * y); return [c[0] + x * m, c[1] + y * m]; }
    (function paver() {
      var t36 = Math.tan(Math.PI / 5), r = Math.sqrt((1 - t36) / (1 + t36)), P = [], vu = {}, file, i; for (i = 0; i < 5; i++) P.push([r * Math.cos(TAU * i / 5 + Math.PI / 2), r * Math.sin(TAU * i / 5 + Math.PI / 2)]);
      file = [{ P: P, c: [0, 0] }]; vu['0.000,0.000'] = 1;
      while (file.length && tuiles.length < 900) { var q = file.shift(); tuiles.push(q); for (i = 0; i < 5; i++) { var a = q.P[i], d = q.P[(i + 1) % 5], ce = cercle(a, d), c2 = miroir(q.c, ce, a); if (Math.hypot(c2[0], c2[1]) > 0.975) continue; var cle = (c2[0] + 1e-6).toFixed(3) + ',' + (c2[1] + 1e-6).toFixed(3); if (vu[cle]) continue; vu[cle] = 1; file.push({ P: q.P.map(function (p) { return miroir(p, ce, a); }), c: c2 }); } }
      tuiles.forEach(function (q) { q.t = []; for (var i = 0; i < 5; i++) { var a = q.P[i], d = q.P[(i + 1) % 5], c = cercle(a, d), n = Math.hypot(a[0] - d[0], a[1] - d[1]) > 0.06 ? 8 : 1, j; if (!c) { q.t.push(a); continue; } var w0 = Math.atan2(a[1] - c[1], a[0] - c[0]), dw = Math.atan2(d[1] - c[1], d[0] - c[0]) - w0; dw = Math.atan2(Math.sin(dw), Math.cos(dw)); for (j = 0; j < n; j++) q.t.push([c[0] + c[2] * Math.cos(w0 + dw * j / n), c[1] + c[2] * Math.sin(w0 + dw * j / n)]); } });
    })();
    function ang(k) { return TAU * k / NS + Math.PI / 2 - TAU / 24; }
    /* du côté de l'arc allant de a à d ? */
    function cote(p, a, d) { var m = (a + d) / 2, h = (d - a) / 2; return Math.cos(h) * (p[0] * p[0] + p[1] * p[1] + 1) - 2 * (p[0] * Math.cos(m) + p[1] * Math.sin(m)) < 0; }
    function paires(L) { if (!L.length) return [[]]; var R = []; for (var i = 1; i < L.length; i += 2) { var A = paires(L.slice(1, i)), B = paires(L.slice(i + 1)); A.forEach(function (x) { B.forEach(function (y) { R.push([[L[0], L[i]]].concat(x, y)); }); }); } return R; }
    var coupe = [], ref = 0, limite = false;
    function dans(p, cp) { var n = 0, q = [Math.cos(ref), Math.sin(ref)]; cp.forEach(function (g) { if (cote(p, g[0], g[1]) !== cote(q, g[0], g[1])) n++; }); return n % 2 === 0; }
    function calculer() {
      var E = [], i, n = su.filter(Boolean).length; coupe = []; limite = false; if (!n || n === NS) return n > 0;
      for (i = 0; i < NS; i++) if (su[i] !== su[(i + NS - 1) % NS]) E.push(ang(i)); for (i = 0; i < NS; i++) if (su[i]) { ref = ang(i) + TAU / NS / 2; break; }
      var L = paires(E).map(function (P) { var s = 0; P.forEach(function (g) { s += 2 * Math.log(Math.abs(Math.sin((g[1] - g[0]) / 2))); }); return [s, P]; }).sort(function (x, y) { return x[0] - y[0]; });
      coupe = L[0][1]; var c0 = dans([1e-4, 2e-4], coupe); L.forEach(function (x) { if (x[0] < L[0][0] + 1e-6 && dans([1e-4, 2e-4], x[1]) !== c0) limite = true; }); coupe.forEach(function (g) { if (Math.abs(Math.cos((g[1] - g[0]) / 2)) < 1e-9) limite = true; });
      return c0;
    }
    function dessiner() {
      var g = S.ctx, n = su.filter(Boolean).length, lu = calculer(), R = S.W / 2.48; T.effacer(S);
      g.fillStyle = '#F4F7FA'; g.beginPath(); g.arc(S.px(0), S.py(0), R, 0, TAU); g.fill();
      tuiles.forEach(function (q, i) { var l = n === NS || (n > 0 && dans(q.c, coupe)); if (!i && limite) l = null; g.beginPath(); q.t.forEach(function (p) { g.lineTo(S.px(p[0]), S.py(p[1])); }); g.closePath(); g.fillStyle = l === null ? '#F0D9B5' : l ? (i % 2 ? '#8CCBC3' : '#A6D8D1') : '#E6EBF1'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1; g.stroke(); });
      coupe.forEach(function (o) { var m = (o[0] + o[1]) / 2, h = (o[1] - o[0]) / 2, xs = [], ys = [], i; if (Math.abs(Math.cos(h)) < 1e-6) { xs = [Math.cos(o[0]), Math.cos(o[1])]; ys = [Math.sin(o[0]), Math.sin(o[1])]; } else { var cx = Math.cos(m) / Math.cos(h), cy = Math.sin(m) / Math.cos(h), r = Math.abs(Math.tan(h)), w0 = Math.atan2(Math.sin(o[0]) - cy, Math.cos(o[0]) - cx), dw = Math.atan2(Math.sin(o[1]) - cy, Math.cos(o[1]) - cx) - w0; dw = Math.atan2(Math.sin(dw), Math.cos(dw)); for (i = 0; i <= 60; i++) { xs.push(cx + r * Math.cos(w0 + dw * i / 60)); ys.push(cy + r * Math.sin(w0 + dw * i / 60)); } } T.courbe(S, xs, ys, C.rose, 3); });
      for (var i = 0; i < NS; i++) { g.strokeStyle = su[i] ? C.vert : '#CBD5E1'; g.lineWidth = R * 0.1; g.beginPath(); g.arc(S.px(0), S.py(0), R * 1.1, -ang(i + 1) + 0.02, -ang(i) - 0.02); g.setLineDash(su[i] ? [] : [3, 4]); g.stroke(); g.setLineDash([]); }
      T.rond(S, 0, 0, R * 0.1, limite ? C.ocre : lu ? C.vert : '#94A3B8', '#fff');
      g.fillStyle = '#fff'; g.font = '700 ' + Math.round(R * 0.12) + 'px "Work Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(limite || !lu ? '?' : '1', S.px(0), S.py(0) + 1);
      dire(info, 'Bord effacé : ' + b((NS - n) + ' morceau' + (NS - n > 1 ? 'x' : '') + ' sur ' + NS) + '. ' + (limite ? 'Le bit du centre est ' + b('juste à la limite') + '.' : lu ? 'Le bit du centre reste ' + b('lisible') + '.' : 'Le bit du centre est ' + b('perdu') + '.'));
    }
    S.cv.addEventListener('click', function (e) { var r = S.cv.getBoundingClientRect(), x = S.ix(e.clientX - r.left), y = S.iy(e.clientY - r.top), a = Math.atan2(y, x), q = Math.hypot(x, y); if (q < 0.55) return; k = Math.floor((((a - ang(0)) % TAU + TAU) % TAU) / TAU * NS); su[k] = !su[k]; dessiner(); });
    var info = T.infos(host, 'Bord effacé : <b>12 morceaux sur 12</b>. Le bit du centre est <b>juste à la limite</b>.'), ctl = T.commandes(host), bs = T.boutons(ctl);
    function poser(f) { return function () { su = su.map(function (x, i) { return f(i); }); dessiner(); }; }
    D.bouton(bs, 'Bord entier', poser(function () { return true; })); D.bouton(bs, 'Effacer un tiers', poser(function (i) { return i > 3; })); D.bouton(bs, 'N\'en garder qu\'un tiers', poser(function (i) { return i < 4; }));
    D.bouton(bs, 'Effacer au hasard', function () { var L = su.map(function (x, i) { return i; }).filter(function (i) { return su[i]; }); if (L.length) su[L[Math.floor(Math.random() * L.length)]] = false; dessiner(); });
    su = su.map(function (x, i) { return i > 3; }); dessiner(); T.suivre(S, dessiner);
  }

  /* ================================================================ ENTROPIE ET COMPLEXITÉ
     Schéma : en abscisse log10 du temps (unités du temps de mélange), la complexité croît comme t jusqu'à e^S. */
  function Complexite(host) {
    var u = 0.3, ZS = 9, an;                           // ZS : là où l'on arrête, symbolique, la croissance
    var S = T.cadre(host, function (w) { return w < 480 ? 0.42 : 0.27; }, [0, 12, -1.75, 1.75], 'L\'intérieur d\'un trou noir dessiné comme un tube qui s\'allonge.'), P = T.cadre(host, function (w) { return w < 480 ? 0.62 : 0.4; }, [-0.5, 12, -0.9, 10.2], 'L\'entropie sature vite, la complexité continue de croître très longtemps.');
    T.etq(S, 'horizon', 1.35, -1.55, null, C.encre); var eT = T.etq(S, 'intérieur', 5, 1.55, null, C.rose);
    T.etq(P, 'entropie', 3.3, 3.0, 's', C.vert); T.etq(P, 'complexité', 5.3, 6.9, 'e', C.rose); T.etq(P, 'temps (× 10 à chaque graduation) →', 12, -0.55, 'e', C.doux); T.etq(P, 'équilibre atteint', 1.1, 8.9, 's', C.doux); T.etq(P, 'presque jamais', 11.9, 7.9, 'e', C.doux);
    function cx(z) { return z < ZS ? z : ZS; } function cs(z) { return 2.1 * (1 - Math.exp(-Math.pow(Math.max(0, z), 1.6) * 1.7)); }
    function dessiner() {
      var g = S.ctx, z = 11.4 * u, l = 0.4 + cx(z) * 1.02, x0 = 1.35, m = S.W / 12, v = S.H / 3.5, i; T.effacer(S);
      var X0 = S.px(x0), X1 = S.px(x0 + l), ry = 1.12 * v, rx = 0.34 * m, lg = g.createLinearGradient(0, S.py(1.1), 0, S.py(-1.1)); lg.addColorStop(0, '#E7B4CC'); lg.addColorStop(0.35, '#F7E3EC'); lg.addColorStop(1, '#B65582');
      g.fillStyle = lg; g.beginPath(); g.ellipse(X1, S.py(0), rx, ry, 0, -Math.PI / 2, Math.PI / 2); g.lineTo(X0, S.py(0) + ry); g.lineTo(X0, S.py(0) - ry); g.closePath(); g.fill();
      for (i = 1; i <= Math.floor(cx(z)); i++) { g.strokeStyle = 'rgba(151,14,83,.5)'; g.lineWidth = 1.3; g.beginPath(); g.ellipse(S.px(x0 + 0.4 + 1.02 * i - 0.2), S.py(0), rx, ry, 0, -Math.PI / 2, Math.PI / 2); g.stroke(); }
      g.fillStyle = '#0B1020'; g.beginPath(); g.ellipse(X0, S.py(0), rx, ry, 0, 0, TAU); g.fill(); g.strokeStyle = '#E0A21B'; g.lineWidth = 2.5; g.stroke(); eT.pose(clamp(x0 + l / 2, 2.6, 10), 1.55); eT.voir(z > 1.2);
      T.effacer(P); T.trait(P, 0, 0, 11.7, 0, C.gris, 1); T.trait(P, 0, 0, 0, 9.9, C.gris, 1); for (i = 1; i < 12; i++) T.trait(P, i, 0, i, 0.14, C.gris, 1); T.trait(P, 1.4, 0, 1.4, 8.4, C.gris, 1, [3, 4]);
      T.trace(P, cs, 0, 11.4, 120, '#A8D3CE', 2); T.trace(P, cx, 0, 11.4, 120, '#E3B3CA', 2); if (z > 0.02) { T.trace(P, cs, 0, z, 120, C.vert, 3); T.trace(P, cx, 0, z, 120, C.rose, 3); } T.rond(P, z, cs(z), 6, C.vert, '#fff'); T.rond(P, z, cx(z), 6, C.rose, '#fff');
      dire(info, z < 1.4 ? 'Le trou noir vient de se former : tout change encore.' : z < ZS ? 'De l\'extérieur, ' + b('plus rien ne bouge') + '. Dedans, le tube s\'allonge toujours.' : 'La complexité sature enfin, après un temps que l\'Univers ne verra jamais.');
    }
    var info = T.infos(host, 'De l\'extérieur, <b>plus rien ne bouge</b>. Dedans, le tube s\'allonge toujours.'), ctl = T.commandes(host), bs, s = D.slider(ctl, 'temps écoulé', 0, 1, 0.005, u, function (x) { return x < 0.13 ? 'début' : x < 0.79 ? 'longtemps' : 'une éternité'; }, function (x) { u = x; an.marche(false); dessiner(); }); bs = T.boutons(ctl);
    an = T.animer(host, function (dt) { u += 0.07 * dt; if (u > 1) u = 0; s.set(u); dessiner(); }, bs); dessiner(); T.suivre([S, P], dessiner);
  }

  T.poser({ 'en-balle': Balle, 'en-pieces': Pieces, 'en-equilibre': Equilibre, 'en-boltzmann': Boltzmann, 'en-moteur': Moteur, 'en-flocon': Flocon, 'en-huile': Huile, 'en-billes': Billes, 'en-nuage': Nuage, 'en-ciel': Ciel, 'en-code': Code, 'en-complexite': Complexite });
})();
