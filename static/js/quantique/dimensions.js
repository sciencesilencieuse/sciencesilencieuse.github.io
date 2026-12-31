/* Une ontologie à 3N dimensions (physique/quantique/3ndimensions). Nécessite outils.js.
   tn-billes : deux billes, un seul point ; tn-ombres : une densité dans le plan et ses deux ombres */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, Q = window.Qu;
  if (!Q) return;
  var C = T.C, b = Q.b;

  /* ---------- deux billes sur un fil, un point dans un carré ---------- */
  function Billes(host) {
    var x = [0.25, 0.7], v = [0.31, -0.19], tr = [], d = T.duo(host), r = 0.045; d[0].style.alignSelf = 'center';
    var S = T.cadre(d[0], 0.42, [-0.08, 1.08, -0.24, 0.247], 'Deux billes sur un même fil, entre deux murs.', 320), S2 = T.cadre(d[1], 1, [-0.16, 1.06, -0.16, 1.06], 'Le carré des configurations : un seul point, dont les deux coordonnées sont les positions des deux billes.', 310), info = T.infos(host, 'Bille 1 en <b>0,00</b>, bille 2 en <b>0,00</b> : un seul point, de coordonnées <b>(0,00 ; 0,00)</b>. Une collision entre les billes est un rebond du point sur la diagonale.'), ctl = T.commandes(host);
    T.etq(S, 'notre monde : une ligne', 0.5, 0.2, null, C.doux); T.etq(S2, 'position de la bille 1', 0.5, -0.1, null, C.rose); var ey = T.etq(S2, 'bille 2', -0.1, 0.5, null, C.bleu); ey.e.style.transform += ' rotate(-90deg)'; T.etq(S2, 'zone interdite', 0.72, 0.25, null, C.gris);
    function dessiner() {
      T.effacer(S); T.effacer(S2); T.trait(S, 0, 0, 1, 0, '#94A3B8', 2); [0, 1].forEach(function (m) { T.trait(S, m, -0.12, m, 0.12, C.encre, 4); }); [[0, C.rose], [1, C.bleu]].forEach(function (o) { Q.cercle(S, x[o[0]], 0, r, o[1]); Q.mot(S, o[0] + 1, x[o[0]], -0.002, S.W * 0.05, '#fff', true); });
      Q.poly(S2, [[0, 0], [1, 0], [1, 1]], '#EEF2F6'); Q.rect(S2, 0, 0, 1, 1, null, C.encre, 2); T.trait(S2, 0, 0, 1, 1, '#94A3B8', 1.6, [5, 5]); if (tr.length > 1) T.courbe(S2, tr.map(function (p) { return p[0]; }), tr.map(function (p) { return p[1]; }), 'rgba(107,79,160,.4)', 2);
      T.trait(S2, x[0], 0, x[0], x[1], C.rose, 1.6, [4, 4]); T.trait(S2, 0, x[1], x[0], x[1], C.bleu, 1.6, [4, 4]); T.rond(S2, x[0], 0, 5, C.rose); T.rond(S2, 0, x[1], 5, C.bleu); T.rond(S2, x[0], x[1], 8, C.violet, '#fff');
      info.innerHTML = 'Bille 1 en ' + b(D.nf(x[0], 2)) + ', bille 2 en ' + b(D.nf(x[1], 2)) + ' : un seul point, de coordonnées ' + b('(' + D.nf(x[0], 2) + ' ; ' + D.nf(x[1], 2) + ')') + '.' + (an && an.anime ? ' Une collision entre les billes est un rebond du point sur la diagonale.' : '');
    }
    function pose(X, Y) { x = [D.clamp(X, r, 1 - 3 * r), D.clamp(Y, 3 * r, 1 - r)]; if (x[1] - x[0] < 2 * r) { var m = D.clamp((x[0] + x[1]) / 2, 2 * r, 1 - 2 * r); x = [m - r, m + r]; } tr = []; dessiner(); }
    var qui = 0, an; T.glisser(S2, function (X, Y) { an.marche(false); pose(X, Y); }, pose); T.glisser(S, function (X) { an.marche(false); qui = Math.abs(X - x[0]) < Math.abs(X - x[1]) ? 0 : 1; }, function (X) { if (qui) pose(x[0], Math.max(X, x[0] + 2 * r)); else pose(Math.min(X, x[1] - 2 * r), x[1]); });
    an = T.animer(host, function (dt) { x[0] += v[0] * dt; x[1] += v[1] * dt; if (x[0] < r) { x[0] = r; v[0] = Math.abs(v[0]); } if (x[1] > 1 - r) { x[1] = 1 - r; v[1] = -Math.abs(v[1]); } if (x[1] - x[0] < 2 * r && v[0] > v[1]) { v = [v[1], v[0]]; } tr.push(x.slice()); if (tr.length > 700) tr.shift(); dessiner(); }, T.boutons(ctl), false); dessiner(); T.suivre([S, S2], dessiner);
  }

  /* ---------- la densité et ses deux ombres ---------- */
  function Ombres(host) {
    var w = 0, pts = [], der = null, s = 0.075, h = 0.72, l = 0.28, S = T.cadre(host, 1, [-0.42, 1.12, -0.42, 1.12], 'La probabilité jointe des positions des deux particules, et ses projections sur les deux axes.', 440), info = T.infos(host, '<b>État intriqué.</b> Les ombres sont les mêmes que pour l\'état produit. Seule la carte à deux dimensions a changé.'), ctl = T.commandes(host);
    T.etq(S, 'particule 1', 0.5, -0.36, null, C.rose); var e2 = T.etq(S, 'particule 2', -0.36, 0.5, null, C.bleu); e2.e.style.transform += ' rotate(-90deg)'; [['B', l], ['A', h]].forEach(function (o) { T.etq(S, '<b>' + o[0] + '</b>', o[1], -0.055, null, C.rose); }); [['D', l], ['C', h]].forEach(function (o) { T.etq(S, '<b>' + o[0] + '</b>', -0.055, o[1], null, C.bleu); });
    function P(i, j) { return i === j ? (1 - w) / 4 : (1 + w) / 4; }   // i, j = 1 pour A et C (haut), 0 pour B et D
    function g(x, m) { return Math.exp(-(x - m) * (x - m) / (2 * s * s)); }
    function dessiner() {
      T.effacer(S); var c = S.ctx, n = 46, i, j, a; Q.rect(S, 0, 0, 1, 1, '#FBFCFD', '#94A3B8', 1.4);
      for (i = 0; i < n; i++) for (j = 0; j < n; j++) { var X = (i + 0.5) / n, Y = (j + 0.5) / n, z = 0; for (a = 0; a < 4; a++) z += P(a >> 1, a & 1) * g(X, a >> 1 ? h : l) * g(Y, a & 1 ? h : l); if (z > 0.004) { c.fillStyle = 'rgba(107,79,160,' + Math.min(1, 1.8 * z).toFixed(3) + ')'; c.fillRect(S.px(i / n), S.py((j + 1) / n), S.W / 1.54 / n + 0.6, S.W / 1.54 / n + 0.6); } }
      var xs = [], u = [], k; for (k = 0; k <= 100; k++) { xs.push(k / 100); u.push(-0.1 - 0.17 * (g(k / 100, l) + g(k / 100, h))); }
      Q.poly(S, [[0, -0.1]].concat(xs.map(function (x, q) { return [x, u[q]]; }), [[1, -0.1]]), 'rgba(151,14,83,.22)', C.rose, 1.6); Q.poly(S, [[-0.1, 0]].concat(xs.map(function (x, q) { return [u[q], x]; }), [[-0.1, 1]]), 'rgba(11,79,124,.2)', C.bleu, 1.6);
      pts.forEach(function (p) { T.rond(S, p[0], p[1], 2.2, C.encre); }); if (der) { T.trait(S, der[0], 0, der[0], der[1], C.rose, 1.6, [4, 4]); T.trait(S, 0, der[1], der[0], der[1], C.bleu, 1.6, [4, 4]); T.rond(S, der[0], der[1], 6, C.violet, '#fff'); }
      info.innerHTML = (w < 0.02 ? '<b>État produit.</b> Savoir où est la particule 1 n\'apprend rien sur la particule 2.' : w > 0.98 ? '<b>État intriqué.</b> Les ombres sont les mêmes que pour l\'état produit. Seule la carte à deux dimensions a changé.' : 'Corrélation partielle : les ombres n\'ont pas bougé.');
    }
    function un() { var r = Math.random(), a = 0; while (a < 3 && r > P(a >> 1, a & 1)) { r -= P(a >> 1, a & 1); a++; } der = [(a >> 1 ? h : l) + s * T.gauss(), (a & 1 ? h : l) + s * T.gauss()].map(function (z) { return D.clamp(z, 0.01, 0.99); }); pts.push(der); if (pts.length > 600) pts.shift(); }
    var sl = D.slider(ctl, 'corrélation', 0, 100, 1, 0, function (x) { return Math.round(x) + ' %'; }, function (x) { but = null; w = x / 100; pts = []; der = null; dessiner(); }), but = null, g1 = T.boutons(ctl), g2 = T.boutons(ctl);
    function va(z) { return function () { pts = []; der = null; if (T.calme) { w = z; sl.set(100 * w); dessiner(); } else { but = z; an.marche(true); } }; } D.bouton(g1, 'État produit', va(0)); D.bouton(g1, 'État intriqué', va(1)); D.bouton(g2, 'Mesurer une paire', function () { un(); dessiner(); }); D.bouton(g2, '+ 200 paires', function () { for (var k = 0; k < 200; k++) un(); dessiner(); });
    var an = T.animer(host, function (dt) { if (but === null || Math.abs(but - w) < 0.02) { if (but !== null) w = but; but = null; an.marche(false); } else w += (but > w ? 1 : -1) * dt / 1.2; w = D.clamp(w, 0, 1); sl.set(100 * w); dessiner(); }, null, false); dessiner(); T.suivre(S, dessiner);
  }

  T.poser({ 'tn-billes': Billes, 'tn-ombres': Ombres });
})();
