/* Relativité restreinte, le paradoxe des jumeaux (physique/relatres/jumeaux). Nécessite outils.js.
   ju-damier, ju-demi-tour, ju-recentre, ju-signaux, ju-gps */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, R = window.Rel;
  if (!R) return;
  var C = T.C, nf = D.nf, LUM = R.LUM, gam = R.gam;
  function b(x) { return '<b>' + x + '</b>'; }

  /* ---------- déformer le damier, en trois étapes ---------- */
  function Damier(host) {
    var v = 0.6, et = 0, M = [1, 0, 0, 1], S = R.cad(host, [-1.6, 8.4, -0.9, 6.6], 'Le damier d\'Alice posé sur celui de Bob.', 540), info = T.infos(host, 'Lumière sur le damier d\'Alice : <b>0,00 c</b>. Aire d\'une case : <b>0,00</b>.<br>Quand Bob compte 5 h, Alice en est à <b>0,00</b> h. Quand Alice compte 5 h, elle estime que Bob en est à <b>0,00</b> h.'), ctl = T.commandes(host);
    T.etq(S, 'temps de Bob', 0.12, 6.4, 's', C.bleu); T.etq(S, 'espace de Bob', 8.35, -0.5, 'e', C.bleu); var eT = T.etq(S, 'temps d\'Alice', 0, 0, 's', C.rose);
    function but() { var g = gam(v); return et === 0 ? [1, 0, 0, 1] : et === 1 ? [1, v, 0, 1] : et === 2 ? [1, v, v, 1] : [g, g * v, g * v, g]; }
    function P(x, t) { return [M[0] * x + M[1] * t, M[2] * x + M[3] * t]; }
    function dessiner() {
      T.effacer(S); var i, j, g = S.ctx, L, q; R.quadrillage(S, -1, 8, 0, 6, '#D6E0EA');
      g.save(); g.beginPath(); g.rect(S.px(-1.6), S.py(6.6), S.px(8.4) - S.px(-1.6), S.py(-0.9) - S.py(6.6)); g.clip();
      for (i = -6; i < 11; i++) for (j = 0; j < 7; j++) if ((i + j) % 2 === 0) { L = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)]; R.poly(S, L, i === 0 && j === 0 ? 'rgba(151,14,83,.5)' : 'rgba(151,14,83,.13)'); }
      T.trait(S, 0, 0, 6.6, 6.6, LUM, 4); var d = P(7, 7); T.trait(S, 0, 0, d[0], d[1], C.rose, 2, [7, 6]);
      T.trait(S, 0, -0.9, 0, 6.6, C.bleu, 2); T.trait(S, -1.6, 0, 8.4, 0, C.bleu, 2); var a = P(0, 9), e = P(9, 0), f = P(-6, 0); T.trait(S, 0, 0, a[0], a[1], C.rose, 3.2); T.trait(S, f[0], f[1], e[0], e[1], C.rose, 3.2);
      if (et > 0) { T.trait(S, -1.6, 5, 8.4, 5, C.bleu, 1.6, [5, 5]); var u = P(-8, 5), w = P(9, 5); T.trait(S, u[0], u[1], w[0], w[1], C.rose, 1.6, [5, 5]); T.rond(S, 0, 5, 5.5, C.bleu, '#fff'); q = P(0, 5); T.rond(S, q[0], q[1], 5.5, C.rose, '#fff'); q = M[3] > 0 ? 5 / M[3] : 5; T.rond(S, M[1] * q, 5, 5.5, '#fff', C.rose); T.rond(S, 0, (M[3] - M[1] * M[2] / M[0]) * 5, 5.5, '#fff', C.bleu); }
      g.restore();
      var h = P(0, 5.9 / M[3]); eT.pose(h[0] + 0.15, 5.75); eT.voir(et > 0);
      var lum = (M[0] + M[1]) / (M[2] + M[3]), aire = M[0] * M[3] - M[1] * M[2];
      info.innerHTML = 'Lumière sur le damier d\'Alice : ' + b(nf(lum, 2) + ' <i>c</i>') + '. Aire d\'une case : ' + b(nf(aire, 2)) + '.<br>Quand Bob compte 5 h, Alice en est à ' + b(nf(5 / M[3], 2)) + ' h. Quand Alice compte 5 h, elle estime que Bob en est à ' + b(nf(5 * aire / M[0], 2)) + ' h.';
    }
    function aller() { if (T.calme || !an) { M = but(); dessiner(); } else an.marche(true); }
    T.choix(T.boutons(ctl), [[0, 'Alice immobile'], [1, 'Pencher le temps'], [2, 'Pencher aussi l\'espace'], [3, 'Étirer']], 0, function (x) { et = x; aller(); });
    D.slider(ctl, 'vitesse d\'Alice', 0, 0.8, 0.01, v, R.txt, function (x) { v = x; M = but(); dessiner(); });
    var an = T.animer(host, function (dt) { var B = but(), r = 0, k; for (k = 0; k < 4; k++) { M[k] += (B[k] - M[k]) * Math.min(1, 3.5 * dt); r = Math.max(r, Math.abs(B[k] - M[k])); } if (r < 0.002) { M = B; an.marche(false); } dessiner(); }, null, false); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- le « maintenant » d'Alice balaie la vie de Bob ---------- */
  function DemiTour(host) {
    var v = 0.6, q = 1, s = 0, PV = 2.2, S = R.cad(host, [-1.9, 6.4, -0.5, 10.6], 'La ligne d\'univers de Bob, celle d\'Alice, et la ligne de ce qui est simultané.', 420), S2 = T.cadre(host, 0.13, [0, 10, 0, 1.2], 'Le temps de Bob, tel qu\'Alice le compte.', 520), info = T.infos(host, 'Alice fait demi-tour. Elle a <b>0,0</b> ans de voyage. <b>Maintenant</b>, pour elle, Bob en a <b>00,0</b>.'), ctl = T.commandes(host);
    T.etq(S, 'Bob', -0.25, 9.2, 'e', C.bleu); var eA = T.etq(S, 'Alice', 0, 0, 's', C.rose), e1 = T.etq(S2, '', 0, 0.28, null, C.bleu), e2 = T.etq(S2, '', 0, 0.28, null, '#A06D0B'), e3 = T.etq(S2, '', 0, 0.28, null, C.bleu);
    function dessiner() {
      T.effacer(S); T.effacer(S2); var w = Math.sqrt(1 - v * v), h = 5 * w, u, t, x, tb, al, ph = s < h ? 0 : s < h + PV ? 1 : 2, a1 = 5 * (1 - v * v), k, j;
      if (ph === 0) { al = s; t = al / w; u = v; } else if (ph === 1) { al = h; t = 5; var z = (s - h) / PV; u = v * (1 - 2 * z * z * (3 - 2 * z)); } else { al = Math.min(2 * h, s - PV); t = al / w; u = -v; } x = v * Math.min(t, 10 - t); if (q === 0) { u = 0; } tb = t - u * x;
      for (k = 1; k < 10; k++) T.rond(S, 0, k, 2.6, '#9DB7CC');
      if (q) { R.poly(S, [[0, a1], [5 * v, 5], [0, 10 - a1]], 'rgba(224,161,27,.16)'); if (ph === 0) R.poly(S, [[0, 0], [x, t], [0, tb]], 'rgba(11,79,124,.12)'); else R.poly(S, [[0, 0], [5 * v, 5], [0, a1]], 'rgba(11,79,124,.12)'); if (ph === 2) R.poly(S, [[5 * v, 5], [x, t], [0, tb], [0, 10 - a1]], 'rgba(11,79,124,.12)'); }
      T.trait(S, 0, 0, 0, 10, C.bleu, 3.4); T.trait(S, 0, 0, 5 * v, 5, C.rose, 3.4); T.trait(S, 5 * v, 5, 0, 10, C.rose, 3.4);
      var xa = -1.7, xb = 6.2; T.trait(S, xa, t + u * (xa - x), xb, t + u * (xb - x), q ? C.rose : C.bleu, 2, [7, 5]);
      T.rond(S, 0, tb, 7, C.bleu, '#fff'); T.rond(S, x, t, 7, C.rose, '#fff'); eA.pose(5 * v + 0.25, 5.45);
      function R2(p, r, c) { if (r > p) R.poly(S2, [[p, 0.55], [r, 0.55], [r, 1.1], [p, 1.1]], c); }
      R2(0, 10, '#EEF2F6'); if (q) { R2(0, Math.min(tb, a1), C.bleu); R2(a1, Math.min(tb, 10 - a1), LUM); R2(10 - a1, tb, C.bleu); } else R2(0, tb, C.bleu); for (j = 0; j <= 10; j++) T.trait(S2, j, 0.55, j, 0.65, '#fff', 1.2);
      e1.texte(b(nf(a1, 1))); e1.pose(a1 / 2, 0.28); e2.texte(b(nf(10 * v * v, 1))); e2.pose(5, 0.28); e3.texte(b(nf(a1, 1))); e3.pose(10 - a1 / 2, 0.28); [e1, e2, e3].forEach(function (e, i) { e.voir(!!q && (i === 0 ? tb >= a1 - 0.01 : i === 1 ? tb >= 10 - a1 - 0.01 && v > 0.2 : tb > 9.99)); });
      info.innerHTML = q ? (ph === 0 ? 'Alice s\'éloigne.' : ph === 1 ? 'Alice fait demi-tour.' : al > 2 * h - 0.01 ? 'Retrouvailles.' : 'Alice revient.') + ' Elle a ' + b(nf(al, 1)) + ' ans de voyage. ' + b('Maintenant') + ', pour elle, Bob en a ' + b(nf(tb, 1)) + '.' : 'Bob attend depuis ' + b(nf(t, 1)) + ' ans. ' + b('Maintenant') + ', pour lui, Alice en a compté ' + b(nf(al, 1)) + '.';
    }
    var bs = T.boutons(ctl); T.choix(bs, [[1, 'Le « maintenant » d\'Alice'], [0, 'Celui de Bob']], 1, function (x) { q = x; s = 0; dessiner(); });
    D.slider(ctl, 'vitesse d\'Alice', 0, 0.9, 0.01, v, R.txt, function (x) { v = x; dessiner(); });
    var an = T.animer(host, function (dt) { var h = 5 * Math.sqrt(1 - v * v); s += (1.4 * h / 4 + 0.15) * dt; if (!q && s > h && s < h + PV) s = h + PV; if (s > 2 * h + PV + 3) s = 0; dessiner(); }, bs); if (!an.anime) s = 99; dessiner(); T.suivre([S, S2], dessiner);
  }

  /* ---------- la même histoire, dessinée par n'importe quel voyageur ---------- */
  function Recentre(host) {
    var w = 0, S = R.cad(host, [-10.5, 10.5, -0.6, 13.4], 'Les deux histoires, vues depuis un observateur quelconque.', 500), info = T.infos(host, 'Bob : <b>10,0</b> ans. Alice : 0,0 + 0,0 = <b>0,0</b> ans. Sur cette carte, Alice va à <b>0,00 c</b>, puis à <b>0,00 c</b>.'), ctl = T.commandes(host), eB = T.etq(S, 'Bob', 0, 0, null, C.bleu), eA = T.etq(S, 'Alice', 0, 0, null, C.rose);
    function L(x, t) { var g = gam(w); return [g * (x - w * t), g * (t - w * x)]; }
    function dessiner() {
      T.effacer(S); R.quadrillage(S, -10, 10, 0, 13); var O = L(0, 0), V = L(3, 5), F = L(0, 10), k, p, A = Math.sqrt(V[1] * V[1] - V[0] * V[0]), B = Math.sqrt(Math.pow(F[1] - V[1], 2) - Math.pow(F[0] - V[0], 2)), Q = Math.sqrt(F[1] * F[1] - F[0] * F[0]);
      T.trait(S, O[0], O[1], F[0], F[1], C.bleu, 3.6); T.trait(S, O[0], O[1], V[0], V[1], C.rose, 3.6); T.trait(S, V[0], V[1], F[0], F[1], C.rose, 3.6);
      for (k = 1; k < 10; k++) { p = L(0, k); T.rond(S, p[0], p[1], 4, '#fff', C.bleu); } for (k = 1; k < 8; k++) { p = L(0.6 * Math.min(1.25 * k, 10 - 1.25 * k), 1.25 * k); T.rond(S, p[0], p[1], 4, '#fff', C.rose); }
      T.rond(S, O[0], O[1], 6, C.encre, '#fff'); T.rond(S, F[0], F[1], 6, C.encre, '#fff'); T.rond(S, V[0], V[1], 6, C.rose, '#fff');
      p = L(0, 5); eB.pose(p[0] - 0.9, p[1] + 0.2); eA.pose(V[0] + 1.1, V[1]);
      function vit(a) { return (a < -0.005 ? '−' : '') + nf(Math.abs(a), 2) + ' <i>c</i>'; }
      info.innerHTML = 'Bob : ' + b(nf(Q, 1)) + ' ans. Alice : ' + nf(A, 1) + ' + ' + nf(B, 1) + ' = ' + b(nf(A + B, 1)) + ' ans. Sur cette carte, Alice va à ' + b(vit((0.6 - w) / (1 - 0.6 * w))) + ', puis à ' + b(vit((-0.6 - w) / (1 + 0.6 * w))) + '.';
    }
    var sl = D.slider(ctl, 'vitesse de celui qui dessine', -0.65, 0.65, 0.01, w, function (x) { return (x < -0.004 ? '−' : '') + nf(Math.abs(x), 2) + ' c'; }, function (x) { w = x; dessiner(); }), bs = T.boutons(ctl);
    [['Bob', 0], ['Alice à l\'aller', 0.6], ['Alice au retour', -0.6]].forEach(function (o) { D.bouton(bs, o[0], function () { w = o[1]; sl.set(w); dessiner(); }); }); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- un éclair par an ---------- */
  function Signaux(host) {
    var q = 0, t = 0, S = R.cad(host, [-2, 5.6, -0.5, 10.5], 'Un jumeau envoie un éclair par an, l\'autre les compte.', 400), info = T.infos(host, 'Pendant ses 4 ans d\'aller, Alice reçoit <b>0</b> éclairs. Pendant ses 4 ans de retour, <b>0</b>. Total : <b>00</b>.'), ctl = T.commandes(host), I = [[], []], k;
    for (k = 1; k <= 10; k++) { var r = 2.5 * k <= 5 ? 2.5 * k : (6 + k) / 1.6; I[0].push([0, k, 0.6 * Math.min(r, 10 - r), r, r <= 5.001]); }
    for (k = 1; k <= 8; k++) { var te = 1.25 * k, xe = 0.6 * Math.min(te, 10 - te); I[1].push([xe, te, 0, te + xe, te <= 5.001]); }
    T.etq(S, 'Bob', -0.3, 0.6, 'e', C.bleu); T.etq(S, 'Alice', 3.3, 5, 's', C.rose);
    function dessiner() {
      T.effacer(S); var n = [0, 0], c = q ? C.bleu : C.rose; T.trait(S, 0, 0, 0, 10, '#CBDCE8', 2.6); T.trait(S, 0, 0, 3, 5, '#E9CFDC', 2.6); T.trait(S, 3, 5, 0, 10, '#E9CFDC', 2.6); T.trait(S, -2, Math.min(t, 10), 5.6, Math.min(t, 10), '#E2E8F0', 1.2); var u = Math.min(t, 10);
      T.trait(S, 0, 0, 0, u, C.bleu, 3.6); T.trait(S, 0, 0, 0.6 * Math.min(u, 5), Math.min(u, 5), C.rose, 3.6); if (u > 5) T.trait(S, 3, 5, 0.6 * (10 - u), u, C.rose, 3.6);
      I[q].forEach(function (o) { if (u < o[1] - 1e-9) return; var f = Math.min(1, (u - o[1]) / Math.max(1e-6, o[3] - o[1])), X = o[0] + (o[2] - o[0]) * f, Y = o[1] + (o[3] - o[1]) * f; T.trait(S, o[0], o[1], X, Y, LUM, 2.2); T.rond(S, o[0], o[1], 3.6, '#fff', q ? C.rose : C.bleu); if (f >= 1 || u >= o[3] - 1e-6) { n[o[4] ? 0 : 1]++; T.rond(S, o[2], o[3], 5, c, '#fff'); } else T.rond(S, X, Y, 4.5, LUM, '#fff'); });
      T.rond(S, 0, u, 7, C.bleu, '#fff'); T.rond(S, 0.6 * Math.min(u, 10 - u), u, 7, C.rose, '#fff');
      info.innerHTML = q ? 'Bob reçoit ' + b(n[0]) + ' éclairs partis à l\'aller, étalés sur 8 ans, puis ' + b(n[1]) + ' partis au retour, en 2 ans. Total : ' + b(n[0] + n[1]) + '.' : 'Pendant ses 4 ans d\'aller, Alice reçoit ' + b(n[0]) + ' éclairs. Pendant ses 4 ans de retour, ' + b(n[1]) + '. Total : ' + b(n[0] + n[1]) + '.';
    }
    var bs = T.boutons(ctl); T.choix(bs, [[0, 'Bob envoie'], [1, 'Alice envoie']], 0, function (x) { q = x; if (T.calme) t = 10; else t = 0; dessiner(); });
    var an = T.animer(host, function (dt) { t += 1.15 * dt; if (t > 13) t = 0; dessiner(); }, bs); if (!an.anime) t = 10; dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- une horloge en orbite ---------- */
  function Gps(host) {
    var alt = 20.2, K = 4.4350e-3 * 86400 * 1e6, RT = 6.371e6, S = T.cadre(host, 0.55, [-2.2, 38, -36, 66], 'Avance quotidienne d\'une horloge en orbite selon son altitude.', 520), info = T.infos(host, 'Vitesse : <b>−00,0 µs</b>. Altitude : <b>+00,0 µs</b>. En tout, l\'horloge prend <b>00,0 µs</b> d\'avance par jour.'), ctl = T.commandes(host);
    function vit(h) { return -K / (2 * (RT + h * 1e6)); } function gra(h) { return K * (1 / RT - 1 / (RT + h * 1e6)); }
    T.etq(S, 'µs par jour', 0.4, 62, 's', C.doux); T.etq(S, 'altitude (milliers de km)', 37.8, -32, 'e', C.doux); T.etq(S, 'l\'altitude', 36, 56, 'e', C.vert); T.etq(S, 'la vitesse', 36, -9.5, 'e', C.bleu); T.etq(S, 'les deux', 36, 37, 'e', C.rose);
    function dessiner() {
      T.effacer(S); var k; for (k = -20; k <= 60; k += 20) T.trait(S, 0, k, 38, k, k ? '#E8EDF3' : C.gris, k ? 1 : 1.5); for (k = 0; k <= 30; k += 10) T.trait(S, k, -1.5, k, 1.5, C.gris, 1.3); T.trait(S, 0, -36, 0, 66, C.gris, 1.3);
      T.trace(S, gra, 0.2, 37, 120, C.vert, 2); T.trace(S, vit, 0.2, 37, 120, C.bleu, 2); T.trace(S, function (h) { return gra(h) + vit(h); }, 0.2, 37, 120, C.rose, 3.4);
      T.trait(S, alt, vit(alt), alt, gra(alt), C.gris, 1.2, [3, 4]); T.rond(S, alt, vit(alt), 5, C.bleu, '#fff'); T.rond(S, alt, gra(alt), 5, C.vert, '#fff'); var s = vit(alt) + gra(alt); T.rond(S, alt, s, 7, C.rose, '#fff');
      info.innerHTML = 'Vitesse : ' + b('−' + nf(-vit(alt), 1) + ' µs') + '. Altitude : ' + b('+' + nf(gra(alt), 1) + ' µs') + '. En tout, l\'horloge prend ' + b(nf(Math.abs(s), 1) + ' µs') + (s < 0 ? ' de retard' : ' d\'avance') + ' par jour.';
    }
    var sl = D.slider(ctl, 'altitude', 0.4, 36, 0.1, alt, function (x) { return nf(x * 1000, 0) + ' km'; }, function (x) { alt = x; dessiner(); }), bs = T.boutons(ctl);
    [['Station spatiale', 0.4], ['GPS', 20.2], ['Géostationnaire', 35.8]].forEach(function (o) { D.bouton(bs, o[0], function () { alt = o[1]; sl.set(alt); dessiner(); }); }); dessiner(); T.suivre(S, dessiner);
  }

  T.poser({ 'ju-damier': Damier, 'ju-demi-tour': DemiTour, 'ju-recentre': Recentre, 'ju-signaux': Signaux, 'ju-gps': Gps });
})();
