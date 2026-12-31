/* TQC, partie 14 : le signe des fermions (tq-signe), annihilation en muons (tq-mumu). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf;

  function Signe(host) {
    var n = 0, d = T.duo(host), A = T.cadre(d[0], 1, [0, 10, -10, 10.8], 'Fermions.', 300), B = T.cadre(d[1], 1, [0, 10, -10, 10.8], 'Bosons.', 300), info = T.infos(host, 'Énergie totale, à gauche : <b>00,0</b>. À droite : <b>−00,0</b>. À gauche, il faut maintenant monter plus haut. À droite, il n\'y a pas de fond.'), ctl = T.commandes(host), EN = [1, 1.6, 2.4, 3.3, 4.3, 5.4, 6.5, 7.6], anim = 0;
    T.etq(A, 'avec le signe', 5, 10, 'c', C.vert); T.etq(B, 'sans le signe', 5, 10, 'c', C.rose); T.etq(A, 'énergie', 9.8, -9.2, 'e', C.doux); T.etq(B, 'énergie', 9.8, -9.2, 'e', C.doux);
    function dessiner() {
      var k, x, e = 0; [A, B].forEach(function (S) { T.effacer(S); T.trait(S, 0, 0, 10, 0, C.gris, 1.4); });
      EN.forEach(function (E, i) { T.trait(A, 0.5, E, 3, E, C.bleu, 1.6); T.trait(A, 3.7, E, 6.2, E, C.rose, 1.6); if (i < n) { T.rond(A, 1.75, E, 6, C.bleu, '#fff'); T.rond(A, 4.95, E, 6, C.rose, '#fff'); e += 2 * E; } T.trait(B, 0.5, E, 3, E, C.bleu, 1.6); T.trait(B, 3.7, -E, 6.2, -E, C.rose, 1.6); });
      for (k = 0; k < Math.min(n, 24); k++) { x = 0.7 + (k % 8) * 0.3; T.rond(B, x, 1 + 0.16 * ((k / 8) | 0), 4.5, C.bleu, '#fff'); } for (k = 0; k < Math.min(3 * n, 48); k++) T.rond(B, 3.85 + (k % 8) * 0.3, -7.6 - 0.22 * ((k / 8) | 0), 4.5, C.rose, '#fff');
      var eb = n * 1 - 3 * n * 7.6, h = Math.min(9, e / 7), g = A.ctx; g.fillStyle = C.vert; g.fillRect(A.px(7.6), A.py(h), A.px(1.2) - A.px(0), A.py(0) - A.py(h)); g = B.ctx; h = Math.max(-8.6, eb / 24); g.fillStyle = C.rose; g.fillRect(B.px(7.6), B.py(0), B.px(1.2) - B.px(0), B.py(h) - B.py(0));
      info.innerHTML = 'Énergie totale, à gauche : <b>' + nf(e, 1) + '</b>. À droite : <b>' + nf(eb, 1) + '</b>.' + (n >= 8 ? ' À gauche, il faut maintenant monter plus haut. À droite, il n\'y a pas de fond.' : '');
    }
    T.sous(d[0], 'une place par état'); T.sous(d[1], 'le vide gagne à créer de l\'antimatière');
    var b = T.boutons(ctl); D.bouton(b, 'Ajouter', function () { if (n < 400) n++; dessiner(); }); D.bouton(b, 'Ajouter 10 fois', function () { if (n < 400) n += 10; dessiner(); }); D.bouton(b, 'Vider', function () { n = 0; dessiner(); }); n = 2; dessiner(); T.suivre([A, B], dessiner);
  }

  function Mumu(host) {
    var mode = 'm', B = 24, H = new Float64Array(B), tot = 0, tra = [], S = T.cadre(host, 0.42, [-5, 5, -2.1, 2.1], 'Collision et traces des muons.', 600), P = T.cadre(host, 0.36, [-1.08, 1.08, -0.12, 1.75], 'Histogramme des angles.', 600), info = T.infos(host, 'Collisions : <b>00 000</b>. En vert, les spins.'), ctl = T.commandes(host);
    var F = { m: function (c) { return 0.375 * (1 + c * c); }, a: function (c) { return 0.375 * (1 + c) * (1 + c); }, b: function (c) { return 0.375 * (1 - c) * (1 - c); } }, mx = { m: 0.75, a: 1.5, b: 1.5 }, dur = 0;
    T.etq(S, '<span class="sym"><i>e</i>⁻</span>', -4.8, 0.3, 's', C.bleu); T.etq(S, '<span class="sym"><i>e</i>⁺</span>', 4.8, 0.3, 'e', C.ocre); T.etq(P, '<span class="sym">cos <i>θ</i></span>', 1.05, -0.05, 'e', C.doux); T.etq(P, 'fréquence', -1.05, 1.62, 's', C.doux);
    function tirer() { var c, k = 0; do { c = 2 * Math.random() - 1; } while (Math.random() * mx[mode] > F[mode](c) && k++ < 200); H[Math.min(B - 1, ((c + 1) / 2 * B) | 0)]++; tot++; return c; }
    function reset() { H.fill(0); tot = 0; tra = []; }
    function dessiner() {
      T.effacer(S); T.trait(S, -5, 0, 5, 0, C.pale, 1.4, [6, 5]); T.fleche(S, -4.4, 0, -0.5, 0, C.bleu, 2.6, 10); T.fleche(S, 4.4, 0, 0.5, 0, C.ocre, 2.6, 10);
      if (mode !== 'm') { T.fleche(S, -3.4, -0.45, -2.2, -0.45, C.vert, 3, 9); T.fleche(S, 2.2, -0.45, 3.4, -0.45, C.vert, 3, 9); }
      tra.forEach(function (q, i) { var al = 0.12 + 0.88 * Math.pow((i + 1) / tra.length, 5), c = q[0], s = q[1] * Math.sqrt(1 - c * c); S.ctx.globalAlpha = al; T.trait(S, 0, 0, 2 * c, 2 * s, C.rose, 2.2); T.trait(S, 0, 0, -2 * c, -2 * s, C.violet, 2.2); if (i === tra.length - 1 && mode !== 'm') { var z = mode === 'a' ? 1 : -1; [1, -1].forEach(function (w) { T.fleche(S, w * 1.45 * c - z * 0.3 * c - 0.18 * s, w * 1.45 * s - z * 0.3 * s + 0.18 * c, w * 1.45 * c + z * 0.3 * c - 0.18 * s, w * 1.45 * s + z * 0.3 * s + 0.18 * c, C.vert, 3, 9); }); } S.ctx.globalAlpha = 1; });
      T.rond(S, 0, 0, 5, C.encre);
      T.effacer(P); T.trait(P, -1.08, 0, 1.08, 0, C.gris, 1.2); var g = P.ctx, k; g.fillStyle = 'rgba(160,40,90,.28)'; for (k = 0; k < B; k++) { var v = tot ? H[k] / tot * B / 2 : 0; g.fillRect(P.px(-1 + 2 * k / B) + 1, P.py(v), P.px(2 / B) - P.px(0) - 2, P.py(0) - P.py(v)); }
      T.trace(P, F[mode], -1, 1, 120, C.rose, 2.4); info.innerHTML = 'Collisions : <b>' + tot + '</b>.' + (mode === 'm' ? '' : ' En vert, les spins.');
    }
    var b = T.boutons(ctl); T.choix(b, [['m', 'Tous les spins'], ['a', 'Muon de même hélicité'], ['b', 'Muon d\'hélicité opposée']], 'm', function (v) { mode = v; reset(); dessiner(); });
    var b2 = T.boutons(ctl); D.bouton(b2, '+ 5000 collisions', function () { for (var i = 0; i < 5000; i++) tirer(); dessiner(); }); T.animer(host, function (dt) { dur += dt; if (dur < 0.22) return; dur = 0; tra.push([tirer(), Math.random() < 0.5 ? 1 : -1]); if (tra.length > 26) tra.shift(); dessiner(); }, b2);
    for (var i = 0; i < 300; i++) { var c = tirer(); if (i > 280) tra.push([c, Math.random() < 0.5 ? 1 : -1]); } dessiner(); T.suivre([S, P], dessiner);
  }
  T.poser({ 'tq-signe': Signe, 'tq-mumu': Mumu });
})();
