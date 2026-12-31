/* TQC, Majorana : doubler une particule (tq-doubler), spectre de la double bêta (tq-bbeta), chaîne de Kitaev (tq-kitaev), échanges de quatre moitiés (tq-tresses). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  /* ---------- la particule va à v = 0,5 ; vue par l'observateur : u = (v − w)/(1 − v w) ; le spin reste vers la gauche ---------- */
  function Doubler(host) {
    var type = 2, w = 0, x = -1, V = 0.5, d = T.duo(host), S = T.cadre(d[0], 1, [-1.5, 1.5, -1.5, 1.5], 'Une particule, son mouvement et son spin, vus par l\'observateur.', 330), P = T.cadre(d[1], 1, [0, 2, 0, 2], 'Les états possibles de la particule.', 330), info = T.infos(host, ['Doublé, c\'est un neutre droitier. On l\'appelait <b>antineutrino</b>. C\'est la même particule.', 'Doublé, c\'est un neutrino droitier : <b>une particule que personne n\'a jamais vue</b>.']), ctl = T.commandes(host);
    var eN = T.etq(S, '', 0, -0.62, 'c', C.encre), eM = T.etq(S, 'mouvement', 0, 1.02, 'c', C.bleu), eS = T.etq(S, 'spin', 0, 0.5, 'c', C.vert); T.etq(P, 'gaucher', 0.58, 1.88, 'c', C.doux); T.etq(P, 'droitier', 1.45, 1.88, 'c', C.doux);
    var cases = [[0.58, 1.32], [1.45, 1.32], [0.58, 0.5], [1.45, 0.5]], et = cases.map(function (c) { return T.etq(P, '', c[0], c[1], 'c', C.encre); });
    et.forEach(function (e) { e.e.style.textAlign = 'center'; e.e.style.lineHeight = '1.25'; });
    var NOM = [['électron', 'électron', 'positron', 'positron'], ['neutrino', 'neutrino<br><small>jamais vu</small>', 'antineutrino<br><small>jamais vu</small>', 'antineutrino'], ['neutrino', '', '', '« antineutrino »']];
    function vit() { return (V - w) / (1 - V * w); }
    function dessiner() {
      T.effacer(S); T.effacer(P); var g = S.ctx, u = vit(), arret = Math.abs(u) < 0.012, L = u > 0, i, on = arret ? -1 : type === 2 ? (L ? 0 : 3) : (L ? 0 : 1);
      for (i = -8; i <= 8; i++) { var q = ((i * 0.4 - sol) % 3.2 + 4.8) % 3.2 - 1.6; T.trait(S, q, -1.2, q, -1.08, C.gris, 1.5); } T.trait(S, -1.5, -1.2, 1.5, -1.2, C.gris, 1.5);
      T.rond(S, x, 0, 15, type === 0 ? C.bleu : C.violet, '#fff'); if (type === 0) { g.fillStyle = '#fff'; g.font = '600 20px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('−', S.px(x), S.py(0)); }
      T.fleche(S, x + 0.36, 0.3, x - 0.36, 0.3, C.vert, 5, 13); if (!arret) T.fleche(S, x - 0.45 * D.clamp(u / 0.5, -1.3, 1.3), 0.8, x + 0.45 * D.clamp(u / 0.5, -1.3, 1.3), 0.8, C.bleu, 3.4, 12);
      eM.pose(x, 1.0); eM.voir(!arret); eS.pose(x, 0.5); eN.pose(x, -0.36); eN.texte('<b>' + (arret ? 'à l\'arrêt' : L ? 'gaucher' : 'droitier') + '</b>');
      cases.forEach(function (c, i) { var n = NOM[type][i], G = P.ctx, l = P.px(0.8) - P.px(0), h = 0.68 * P.H / 2; et[i].texte(n && (i === on ? '<b>' + n + '</b>' : n)); if (!n) return; G.beginPath(); G.rect(P.px(c[0]) - l / 2, P.py(c[1]) - h / 2, l, h); G.fillStyle = i === on ? '#E6DFF2' : '#F8FAFC'; G.fill(); G.lineWidth = i === on ? 3 : 1.4; G.strokeStyle = i === on ? C.violet : '#CBD5E1'; G.setLineDash(type === 1 && (i === 1 || i === 2) ? [5, 4] : []); G.stroke(); G.setLineDash([]); });
      if (type === 2) T.fleche(P, 0.85, 1.02, 1.18, 0.82, C.gris, 1.8, 8);
      info.innerHTML = arret ? 'Vous allez exactement à sa vitesse. Il n\'est ni gaucher, ni droitier.' : L ? 'Vous ne l\'avez pas doublée. Son spin est opposé à son mouvement : <b>gaucher</b>.' : ['Doublé, l\'électron est droitier, mais <b>toujours négatif</b>. Ce n\'est pas un positron.', 'Doublé, c\'est un neutrino droitier : <b>une particule que personne n\'a jamais vue</b>.', 'Doublé, c\'est un neutre droitier. On l\'appelait <b>antineutrino</b>. C\'est la même particule.'][type];
    }
    var sol = 0;
    T.choix(T.boutons(ctl), [[0, 'Électron'], [1, 'Neutrino de Dirac'], [2, 'Neutrino de Majorana']], 2, function (k) { type = k; dessiner(); });
    D.slider(ctl, 'votre vitesse (fraction de <span class="sym"><i>c</i></span>)', -0.5, 0.95, 0.01, w, function (q) { return nf(q, 2); }, function (q) { w = q; dessiner(); });
    T.animer(host, function (dt) { x += 0.9 * vit() * dt; sol += 0.9 * w * dt; if (x > 1.75) x = -1.75; if (x < -1.75) x = 1.75; dessiner(); }, T.boutons(ctl)); x = -0.3; dessiner(); T.suivre([S, P], dessiner);
  }

  /* ---------- double bêta du xénon 136 : dN/dK ∝ K (Q − K)^5 (1 + 2K + 4K²/3 + K³/3 + K⁴/30), K en unités de m_e ---------- */
  function Bbeta(host) {
    var Q = 2.458, me = 0.511, maj = true, res = 2, f = 0.0015, NB = 60, NZ = 36, cdf = [], h, z0, z1, n, d = T.duo(host), S = T.cadre(d[0], 1, [-0.12, 3, -0.14, 1.15], 'Spectre complet de l\'énergie des deux électrons.', 330), P = T.cadre(d[1], 1, [1.76, 3, -0.14, 1.15], 'Fin du spectre, agrandie.', 330), info = T.infos(host, '<b>00 000</b> désintégrations. La bosse s\'éteint avant 2,46 MeV : les antineutrinos emportent toujours quelque chose.'), ctl = T.commandes(host);
    (function () { var s = 0, i, K, q = Q / me; for (i = 0; i <= 600; i++) { K = q * i / 600; s += K * Math.pow(q - K, 5) * (1 + 2 * K + 4 * K * K / 3 + K * K * K / 3 + Math.pow(K, 4) / 30); cdf.push(s); } for (i = 0; i <= 600; i++) cdf[i] /= s; })();
    T.etq(S, 'énergie (MeV)', 2.96, -0.08, 'e', C.doux); T.etq(P, 'énergie (MeV)', 2.98, -0.08, 'e', C.doux); T.etq(S, 'tout', 1.5, 1.06, 'c', C.encre); T.etq(P, 'la fin, agrandie', 2.4, 1.06, 'c', C.encre); T.etq(S, '1', 1, -0.08, 'c', C.doux); T.etq(P, '2', 2, -0.08, 'c', C.doux);
    function zero() { var i; h = []; z0 = []; z1 = []; n = 0; for (i = 0; i < NB; i++) h.push(0); for (i = 0; i < NZ; i++) { z0.push(0); z1.push(0); } }
    function tire(k) { for (; k > 0 && n < 400000; k--) { var s = maj && Math.random() < f, e; if (s) e = Q; else { var u = Math.random(), a = 0, b = 600, m; while (b - a > 1) { m = (a + b) >> 1; if (cdf[m] < u) a = m; else b = m; } e = Q * (a + (u - cdf[a]) / (cdf[b] - cdf[a] || 1)) / 600; } e += T.gauss() * res / 100 * Math.sqrt(e * Q); var i = Math.floor(e / 3 * NB); if (i >= 0 && i < NB) h[i]++; i = Math.floor((e - 1.8) / 1.2 * NZ); if (i >= 0 && i < NZ) (s ? z1 : z0)[i]++; n++; } }
    function dessiner() {
      T.effacer(S); T.effacer(P); var i, M = Math.max(10, Math.max.apply(null, h)), g = S.ctx, ref = Math.max(12, 0.0009 * n), a, b, y0, y1; g.fillStyle = 'rgba(214,158,46,.16)'; g.fillRect(S.px(1.8), S.py(1), S.px(3) - S.px(1.8), S.py(0) - S.py(1));
      g.fillStyle = 'rgba(11,79,124,.6)'; for (i = 0; i < NB; i++) { a = S.px(3 * i / NB); b = S.px(3 * (i + 1) / NB); y0 = h[i] / M; g.fillRect(a, S.py(y0), b - a - 0.8, S.py(0) - S.py(y0)); }
      T.trait(S, 0, 0, 3, 0, C.gris, 1); g = P.ctx; for (i = 0; i < NZ; i++) { a = P.px(1.8 + 1.2 * i / NZ); b = P.px(1.8 + 1.2 * (i + 1) / NZ); y0 = Math.min(1, z0[i] / ref); y1 = Math.min(1, (z0[i] + z1[i]) / ref); g.fillStyle = 'rgba(11,79,124,.6)'; g.fillRect(a, P.py(y0), b - a - 0.8, P.py(0) - P.py(y0)); g.fillStyle = C.rose; g.fillRect(a, P.py(y1), b - a - 0.8, P.py(y0) - P.py(y1)); }
      T.trait(P, 1.8, 0, 3, 0, C.gris, 1); T.trait(P, Q, 0, Q, 1, C.ocre, 1.3, [4, 4]);
      info.innerHTML = '<b>' + n.toLocaleString('fr-FR') + '</b> désintégrations. ' + (!maj ? 'La bosse s\'éteint avant 2,46 MeV : les antineutrinos emportent toujours quelque chose.' : res < 4 ? 'En rose, celles <b>sans neutrinos</b>, toutes à 2,46 MeV.' : 'Le détecteur est imprécis : la bosse déborde sur le pic.');
    }
    T.choix(T.boutons(ctl), [[true, 'Majorana'], [false, 'Dirac']], true, function (b) { maj = b; neuf(); });
    D.slider(ctl, 'imprécision du détecteur', 0.5, 10, 0.5, res, function (x) { return nf(x, 1) + ' %'; }, function (x) { res = x; neuf(); });
    function neuf() { zero(); if (!an.anime) tire(400000); dessiner(); }
    var bt = T.boutons(ctl), an; D.bouton(bt, 'Recommencer', function () { neuf(); }); zero(); an = T.animer(host, function () { if (n < 400000) { tire(1500); dessiner(); } }, bt); neuf(); T.suivre([S, P], dessiner);
  }

  /* ---------- chaîne de Kitaev : lien r dans un siège, lien 1 entre voisins ; niveaux = valeurs singulières de la matrice bidiagonale ---------- */
  function Kitaev(host) {
    var N = 14, r = 0.4, G = [], i, S = T.cadre(host, 0.17, [-1.7, 28.7, -2.58, 2.59], 'Une rangée de sièges, chacun coupé en deux perles.', 620), P = T.cadre(host, 0.5, [-0.2, 2.05, -3.2, 3.2], 'Niveaux d\'énergie en fonction du rapport des liens.', 620), info = T.infos(host, 'Chaque perle est mariée à sa jumelle. Plus rien au bout, plus rien à zéro : <b>0,00</b>.'), ctl = T.commandes(host);
    T.etq(P, 'énergie', -0.17, 2.95, 's', C.doux); T.etq(P, '0', -0.03, 0, 'e', C.doux); T.etq(P, 'rapport des liens →', 0.03, -2.95, 's', C.doux); T.etq(P, '1', 1.03, 2.95, 's', C.doux);
    /* nombre de valeurs propres de M Mᵀ inférieures à x (suite de Sturm) */
    function sous(r, x) { var c = 0, q = 1, i; for (i = 0; i < N; i++) { var a = r * r + (i ? 1 : 0) - x; q = i ? a - r * r / q : a; if (Math.abs(q) < 1e-300) q = 1e-300; if (q < 0) c++; } return c; }
    function niveaux(r) { var o = [], k, j; for (k = 1; k <= N; k++) { var a = 0, b = (1 + r) * (1 + r) + 0.01; for (j = 0; j < 46; j++) { var m = (a + b) / 2; if (sous(r, m) >= k) b = m; else a = m; } o.push(Math.sqrt((a + b) / 2)); } return o; }
    function mode(r) { // vecteur du plus bas niveau, par itération inverse
      var v = [], i, t, e = niveaux(r)[0], s = e * e * (1 - 1e-9) - 1e-13; for (i = 0; i < N; i++) v.push(Math.pow(-Math.min(r, 0.98), i) + 1e-6);
      for (t = 0; t < 6; t++) { var c = [], d = [], a, m; for (i = 0; i < N; i++) { a = r * r + (i ? 1 : 0) - s; m = a - (i ? r * c[i - 1] : 0); if (Math.abs(m) < 1e-14) m = 1e-14; c.push(r / m); d.push((v[i] - (i ? r * d[i - 1] : 0)) / m); } for (i = N - 2; i >= 0; i--) d[i] -= c[i] * d[i + 1]; m = Math.sqrt(d.reduce(function (p, q) { return p + q * q; }, 0)); v = d.map(function (q) { return q / m; }); } return v; }
    for (i = 0; i <= 100; i++) G.push(niveaux(i / 50));
    function dessiner() {
      T.effacer(S); T.effacer(P); var g = S.ctx, k, v = mode(r), E = niveaux(r), u = S.W / 30.4, m = Math.max(1, r);
      for (k = 0; k < N; k++) { var x = 2 * k; g.beginPath(); var a = S.px(x - 0.42), w = 1.84 * u, h = 2.0 * u; if (g.roundRect) g.roundRect(a, S.py(0) - h / 2, w, h, h / 2.4); else g.rect(a, S.py(0) - h / 2, w, h); g.fillStyle = '#F1F5F9'; g.fill(); g.strokeStyle = '#D5DCE5'; g.lineWidth = 1; g.stroke(); }
      for (k = 0; k < N; k++) { if (r > 0.01) T.trait(S, 2 * k, 0, 2 * k + 1, 0, C.bleu, 0.6 + 0.5 * u * r / m); if (k < N - 1) T.trait(S, 2 * k + 1, 0, 2 * k + 2, 0, C.ocre, 0.6 + 0.5 * u / m); }
      for (k = 0; k < N; k++) { T.rond(S, 2 * k, 0, 0.28 * u, C.encre); T.rond(S, 2 * k + 1, 0, 0.28 * u, C.encre); g.fillStyle = 'rgba(151,14,83,.38)'; g.beginPath(); g.arc(S.px(2 * k), S.py(0), 1.5 * u * Math.abs(v[k]), 0, TAU); g.fill(); g.beginPath(); g.arc(S.px(2 * k + 1), S.py(0), 1.5 * u * Math.abs(v[N - 1 - k]), 0, TAU); g.fill(); }
      T.trait(P, 0, 0, 2, 0, C.pale, 1); T.trait(P, 1, -3.2, 1, 3.2, C.pale, 1.2, [4, 4]); T.trait(P, 0, -3.2, 0, 3.2, C.gris, 1);
      for (k = 0; k < N; k++) { var xs = [], y = [], z = []; G.forEach(function (q, j) { xs.push(j / 50); y.push(q[k]); z.push(-q[k]); }); T.courbe(P, xs, y, k ? '#8FB3CC' : C.rose, k ? 1.2 : 2.8); T.courbe(P, xs, z, k ? '#8FB3CC' : C.rose, k ? 1.2 : 2.8); }
      T.trait(P, r, -3.2, r, 3.2, C.encre, 1.2); T.rond(P, r, E[0], 5.5, C.rose, '#fff'); T.rond(P, r, -E[0], 5.5, C.rose, '#fff');
      info.innerHTML = E[0] < 0.02 ? 'Une moitié à chaque bout. Énergie : <b>' + (E[0] < 1e-3 ? 'zéro, à moins d\'un millième près' : nf(E[0], 3)) + '</b>.' : r < 1.12 ? 'Les deux moitiés se touchent. Énergie : <b>' + nf(E[0], 2) + '</b>.' : 'Chaque perle est mariée à sa jumelle. Plus rien au bout, plus rien à zéro : <b>' + nf(E[0], 2) + '</b>.';
    }
    D.slider(ctl, 'liens dans un siège / entre voisins', 0, 2, 0.02, r, function (x) { return nf(x, 2); }, function (x) { r = x; dessiner(); });
    dessiner(); T.suivre([S, P], dessiner);
  }

  /* ---------- quatre moitiés, parité fixée : échanger 1-2 ou 3-4 = quart de tour autour de z, 2-3 = quart de tour autour de x ---------- */
  function Tresses(host) {
    var A = [], file = [], etat, avant = null, tr, cours = null, MAX = 8, COUL = [C.bleu, C.rose, C.vert, C.ocre], d = T.duo(host), S = T.cadre(d[0], 1, [0.3, 4.7, -0.8, 8.4], 'Quatre fils que l\'on tresse, le temps allant vers le haut.', 330), P = T.cadre(d[1], 1, [-1.45, 1.45, -1.45, 1.45], 'État du système sur une sphère.', 330), info = T.infos(host, 'Les deux sièges sont vides. Si l\'on regarde, on trouve les sièges occupés <b>000 %</b> du temps.'), ctl = T.commandes(host);
    [1, 2, 3, 4].forEach(function (k) { T.etq(S, String(k), k, -0.45, 'c', COUL[k - 1]); }); T.etq(P, 'vides', 0, 1.32, 'c', C.doux); T.etq(P, 'occupés', 0, -1.32, 'c', C.doux); var eP = T.etq(P, 'essai précédent', 0, 0, 'c', C.doux);
    function pr(v) { var a = -0.45, c = Math.cos(a), s = Math.sin(a), x = c * v[0] - s * v[1], y = s * v[0] + c * v[1], e = 0.32; return [x, Math.cos(e) * v[2] + Math.sin(e) * y, Math.cos(e) * y - Math.sin(e) * v[2]]; } // profondeur > 0 : derrière
    function tourne(v, k, f) { var c = Math.cos(f), s = Math.sin(f); return k === 2 ? [v[0], c * v[1] - s * v[2], s * v[1] + c * v[2]] : [c * v[0] - s * v[1], s * v[0] + c * v[1], v[2]]; }
    function neuf() { A = []; file = []; cours = null; etat = [0, 0, 1]; tr = [etat]; }
    function fil(p) { // position de chaque fil au niveau p, à partir de la liste A
      var ordre = [0, 1, 2, 3]; for (var i = 0; i < p; i++) { var k = A[i][0], q = ordre[k - 1]; ordre[k - 1] = ordre[k]; ordre[k] = q; } return ordre; }
    function dessiner() {
      T.effacer(S); T.effacer(P); var i, j, k, g = S.ctx, n = A.length, u, s;
      for (i = 0; i < n; i++) { var o = fil(i), p = A[i][1]; k = A[i][0]; for (j = 0; j < 4; j++) if (j !== k - 1 && j !== k) T.trait(S, j + 1, i, j + 1, i + p, COUL[o[j]], 4.5);
        [[k, k + 1, 1], [k + 1, k, 0]].forEach(function (q) { function tour(co, ep) { var xs = [], ys = []; for (s = 0; s <= 20; s++) { u = p * s / 20; xs.push(q[0] + (q[1] - q[0]) * u * u * (3 - 2 * u)); ys.push(i + u); } T.courbe(S, xs, ys, co, ep); } if (!q[2]) tour('#fff', 11); tour(COUL[o[q[0] - 1]], 4.5); }); }
      if (!n) for (j = 0; j < 4; j++) T.trait(S, j + 1, 0, j + 1, 0.35, COUL[j], 4.5);
      g = P.ctx; g.beginPath(); g.arc(P.px(0), P.py(0), P.W / 2.9, 0, TAU); g.fillStyle = '#F1F5F9'; g.fill(); g.strokeStyle = '#CBD5E1'; g.lineWidth = 1.2; g.stroke();
      [function (a) { return [Math.cos(a), Math.sin(a), 0]; }, function (a) { return [0, Math.cos(a), Math.sin(a)]; }, function (a) { return [Math.cos(a), 0, Math.sin(a)]; }].forEach(function (F) { for (i = 0; i < 60; i++) { var a = pr(F(TAU * i / 60)), b = pr(F(TAU * (i + 1) / 60)); T.trait(P, a[0], a[1], b[0], b[1], a[2] < 0 ? '#A9B4C2' : '#DDE3EA', a[2] < 0 ? 1.3 : 1); } });
      for (i = 1; i < tr.length; i++) { var a = pr(tr[i - 1]), b = pr(tr[i]); T.trait(P, a[0], a[1], b[0], b[1], a[2] < 0.02 ? C.rose : '#E3B5CB', 3); }
      eP.voir(!!avant); if (avant) { var h = pr(avant); T.rond(P, h[0], h[1], 7, '#fff', C.gris); eP.pose(h[0], h[1] - 0.2); }
      var e = pr(etat); T.trait(P, 0, 0, e[0], e[1], C.rose, 1.6); T.rond(P, e[0], e[1], 8, C.rose, '#fff');
      var z = Math.round((1 - etat[2]) * 50); info.innerHTML = (n ? 'Tresse : <b>' + A.map(function (q) { return q[0] + '-' + (q[0] + 1); }).join(', ') + '</b>. ' : 'Les deux sièges sont vides. ') + 'Si l\'on regarde, on trouve les sièges occupés <b>' + z + ' %</b> du temps.';
    }
    function pas(dt) {
      if (!cours) { if (!file.length) return; if (A.length >= MAX) { file = []; return; } cours = { k: file.shift(), p: 0, v: etat }; A.push([cours.k, 0]); }
      cours.p = Math.min(1, cours.p + 1.3 * dt); A[A.length - 1][1] = cours.p; etat = tourne(cours.v, cours.k, cours.p * TAU / 4); tr.push(etat); if (cours.p >= 1) { etat = etat.map(function (q) { return Math.abs(q) < 1e-9 ? 0 : q; }); cours = null; } dessiner();
    }
    function ajoute(l, vide) { if (vide) { var n = etat, u = A.length > 0 && !cours; neuf(); avant = u ? n : null; } if (A.length + file.length >= MAX) return; l.forEach(function (k) { file.push(k); }); if (T.calme) while (file.length || cours) pas(0.05); D.lancer(); }
    var b1 = T.boutons(ctl), b2 = T.boutons(ctl); [[1, 'Échanger 1-2'], [2, 'Échanger 2-3'], [3, 'Échanger 3-4']].forEach(function (q) { D.bouton(b1, q[1], function () { ajoute([q[0]]); }); });
    D.bouton(b2, '1-2 puis 2-3', function () { ajoute([1, 2], true); }); D.bouton(b2, '2-3 puis 1-2', function () { ajoute([2, 1], true); }); D.bouton(b2, 'Effacer', function () { neuf(); avant = null; dessiner(); });
    neuf(); T.animer(host, pas, null, true); dessiner(); T.suivre([S, P], dessiner);
  }

  T.poser({ 'tq-doubler': Doubler, 'tq-bbeta': Bbeta, 'tq-kitaev': Kitaev, 'tq-tresses': Tresses });
})();
