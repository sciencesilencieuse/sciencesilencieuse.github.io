/* TQC, partie 4 : fluctuations du vide (tq-vide), limite non relativiste (tq-horloge), nombre et phase (tq-nombre), polarisation longitudinale (tq-polar). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  function Vide(host) {
    var L = 20, m = 0.6, KM = 90, K = 8, coh = false, t = 0, NX = 420, A = [], n, i, H = 6.5;   // H : demi-hauteur affichée, assez grande pour les pics à presque tous les tirages
    var S = T.cadre(host, 0.52, [0, L, -H, H], 'Champ fluctuant dans le vide.');
    for (n = -KM; n <= KM; n++) { var k = TAU * n / L, w = Math.sqrt(k * k + m * m), s = Math.sqrt(1 / (2 * w * L)) * 1.5; A.push([n, k, w, s * T.gauss(), s * T.gauss()]); }
    var xs = [], ys = [], yc = []; for (i = 0; i <= NX; i++) { xs.push(L * i / NX); ys.push(0); yc.push(0); }
    function dessiner() {
      var act = A.filter(function (q) { return Math.abs(q[0]) <= K; }), j, k0 = TAU * 3 / L, w0 = Math.sqrt(k0 * k0 + m * m), v = 0;
      act.forEach(function (q) { v += q[2] ? 2.25 / (2 * q[2] * L) * 1 : 0; });
      for (i = 0; i <= NX; i++) { var s = 0, x = xs[i]; for (j = 0; j < act.length; j++) { var q = act[j], ph = q[1] * x - q[2] * t; s += q[3] * Math.cos(ph) + q[4] * Math.sin(ph); } yc[i] = coh ? 1.1 * Math.cos(k0 * x - w0 * t) : 0; ys[i] = s + yc[i]; }
      var pic = 0; for (i = 0; i <= NX; i++) pic = Math.max(pic, Math.abs(ys[i]));
      if (pic * 1.03 > S.r[3]) { S.r[3] = pic * 1.03; S.r[2] = -S.r[3]; }   // pic exceptionnel : l'échelle s'élargit au lieu de couper
      T.effacer(S); var g = S.ctx, e = Math.sqrt(v), y;
      g.fillStyle = 'rgba(11,79,124,.09)'; g.beginPath(); for (i = 0; i <= NX; i++) g.lineTo(S.px(xs[i]), S.py(yc[i] + e)); for (i = NX; i >= 0; i--) g.lineTo(S.px(xs[i]), S.py(yc[i] - e)); g.closePath(); g.fill();
      T.trait(S, 0, 0, L, 0, C.gris, 1); if (coh) T.courbe(S, xs, yc, C.rose, 1.6, [5, 4]);
      T.courbe(S, xs, ys, C.bleu, 1.8);
      info.innerHTML = 'Modes pris en compte : <b>' + (2 * K + 1) + '</b>. Agitation typique (bande bleutée) : <b>' + nf(e, 2) + '</b>. Énergie du vide : <b>' + nf(act.reduce(function (a, q) { return a + q[2] / 2; }, 0), 0) + '</b>.';
    }
    var info = T.infos(host, 'Modes pris en compte : <b>000</b>. Agitation typique (bande bleutée) : <b>0,00</b>. Énergie du vide : <b>0000</b>.'), ctl = T.commandes(host);
    D.slider(ctl, 'ondes de plus en plus courtes', 1, KM, 1, K, function (v) { return 'jusqu\'à ' + v; }, function (v) { K = v; S.r[2] = -H; S.r[3] = H; dessiner(); });
    var bt = T.boutons(ctl); T.choix(bt, [[false, 'Vide'], [true, 'Vide + une onde']], false, function (v) { coh = v; S.r[2] = -H; S.r[3] = H; dessiner(); });
    T.animer(host, function (dt) { t += 0.7 * dt; dessiner(); }, bt); dessiner(); T.suivre(S, dessiner);
  }

  /* limite non relativiste : dispersion (hyperbole et parabole) et phases de ψ et de Ψ ; m = 1, l'horloge fait W radians par seconde */
  function Horloge(host) {
    var p = 0.5, t = 0, W = 5, d = T.duo(host);
    var A = T.cadre(d[0], 0.8, [-1.75, 1.75, -0.3, 2.5], 'Énergie en fonction de l\'impulsion : hyperbole relativiste et parabole de Schrödinger.', 360);
    var B = T.cadre(d[1], 0.8, [-2.4, 2.4, -2.1, 1.74], 'Deux cadrans : la phase rapide de ψ, la phase lente de Ψ.', 360);
    T.etq(A, 'impulsion', 1.7, -0.16, 'e', C.doux); T.etq(A, 'énergie', 0.07, 2.36, 's', C.doux); T.etq(A, '<span class="sym"><i>m</i></span>', -0.07, 0.82, 'e', C.doux);
    T.etq(B, '<span class="sym"><i>ψ</i></span>, rapide', -1.2, -1.45, 'c', C.encre); T.etq(B, '<span class="sym">Ψ</span>, lente', 1.2, -1.45, 'c', C.encre);
    var info = T.infos(host, 'Énergie cinétique : <b>0,000&nbsp;<span class="sym"><i>m</i></span></b>. Pour Schrödinger : <b>0,000&nbsp;<span class="sym"><i>m</i></span></b> (+<b>00,0&nbsp;%</b>).'), ctl = T.commandes(host);
    function cadran(x) { var g = B.ctx; g.strokeStyle = C.gris; g.lineWidth = 1.4; g.beginPath(); g.arc(B.px(x), B.py(0), Math.abs(B.px(1.05) - B.px(0)), 0, TAU); g.stroke(); T.rond(B, x, 0, 3, C.gris); }
    function aiguille(x, a, coul, ep, r) { T.fleche(B, x, 0, x + r * Math.cos(a), r * Math.sin(a), coul, ep, 9); }
    function dessiner() {
      var E = Math.sqrt(1 + p * p), k = p * p / 2, haut = Math.PI / 2;
      T.effacer(A); T.trait(A, -1.75, 0, 1.75, 0, C.gris, 1); T.trait(A, 0, -0.3, 0, 2.5, C.gris, 1); T.trait(A, -1.75, 1, 1.75, 1, C.gris, 1, [3, 4]);
      T.trace(A, function (x) { return 1 + x * x / 2; }, -1.75, 1.75, 80, C.rose, 2, [6, 4]); T.trace(A, function (x) { return Math.sqrt(1 + x * x); }, -1.75, 1.75, 80, C.bleu, 2.4);
      T.trait(A, p, 0, p, 1, C.gris, 5); T.trait(A, p, 1, p, E, C.bleu, 5); T.rond(A, p, 1 + k, 4.5, C.rose, '#fff'); T.rond(A, p, E, 5.5, C.bleu, '#fff');
      T.effacer(B); cadran(-1.2); cadran(1.2);
      aiguille(-1.2, haut - E * W * t, C.bleu, 2.6, 0.95); aiguille(1.2, haut - k * W * t, C.rose, 2.4, 0.7); aiguille(1.2, haut - (E - 1) * W * t, C.bleu, 2.6, 0.95);
      info.innerHTML = 'Énergie cinétique : <b>' + nf(E - 1, 3) + '&nbsp;<span class="sym"><i>m</i></span></b>. Pour Schrödinger : <b>' + nf(k, 3) + '&nbsp;<span class="sym"><i>m</i></span></b> (+<b>' + nf(100 * (k / (E - 1) - 1), 1) + '&nbsp;%</b>).';
    }
    D.slider(ctl, 'impulsion (en <span class="sym"><i>m</i></span>)', 0.1, 1.5, 0.05, p, function (v) { return nf(v, 2); }, function (v) { p = v; t = 0; dessiner(); });
    var bt = T.boutons(ctl); D.bouton(bt, '↺ Remettre à l\'heure', function () { t = 0; dessiner(); });
    T.animer(host, function (dt) { t += dt; dessiner(); }, bt); dessiner(); T.suivre([A, B], dessiner);
  }

  function Nombre(host) {
    var sg = 0.9, N0 = 12, NM = 24, d = T.duo(host);
    var A = T.cadre(d[0], 0.8, [-1, 25, -0.16, 1.12], 'Probabilités du nombre de particules.', 360), B = T.cadre(d[1], 0.8, [-1.5, 1.5, -1.2, 1.2], 'Probabilité de la phase autour d\'un cadran.', 360);
    T.etq(A, 'nombre <span class="sym"><i>N</i></span>', 24.6, -0.1, 'e', C.doux); T.etq(A, 'probabilité', -0.6, 1.04, 's', C.doux); T.etq(B, 'phase <span class="sym"><i>θ</i></span>', 1.45, 1.05, 'e', C.doux);
    var info = T.infos(host, '<span class="sym"><i>N</i></span> est connu exactement : la phase est <b>totalement indéterminée</b>.'), ctl = T.commandes(host), ph = 0;
    function dessiner() {
      var c = [], n, i, M = 0, s2 = 0;
      for (n = 0; n <= NM; n++) { c[n] = sg < 0.02 ? (n === N0 ? 1 : 0) : Math.exp(-(n - N0) * (n - N0) / (4 * sg * sg)); s2 += c[n] * c[n]; }
      T.effacer(A); T.trait(A, -1, 0, 25, 0, C.gris, 1); var g = A.ctx; g.fillStyle = C.bleu;
      for (n = 0; n <= NM; n++) { var h = c[n] * c[n]; if (h > 0.002) g.fillRect(A.px(n - 0.35), A.py(h), A.px(n + 0.35) - A.px(n - 0.35), A.py(0) - A.py(h)); }
      T.effacer(B); g = B.ctx; var P = [], n0 = 240;
      for (i = 0; i <= n0; i++) { var a = TAU * i / n0, re = 0, im = 0; for (n = 0; n <= NM; n++) { re += c[n] * Math.cos((n - N0) * (a - ph)); im += c[n] * Math.sin((n - N0) * (a - ph)); } var p = (re * re + im * im) / s2; P.push([a, p]); if (p > M) M = p; }
      var r0 = 0.45, k = 0.62 * Math.min(1, M / 6 + 0.12) / M;
      g.fillStyle = 'rgba(151,14,83,.16)'; g.strokeStyle = C.rose; g.lineWidth = 2; g.beginPath(); P.forEach(function (q) { var r = r0 + k * q[1]; g.lineTo(B.px(r * Math.cos(q[0])), B.py(r * Math.sin(q[0]))); }); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#fff'; g.strokeStyle = C.gris; g.lineWidth = 1.2; g.beginPath(); g.arc(B.px(0), B.py(0), Math.abs(B.px(r0) - B.px(0)), 0, TAU); g.fill(); g.stroke();
      if (sg >= 0.2) T.fleche(B, 0, 0, r0 * 0.9 * Math.cos(ph), r0 * 0.9 * Math.sin(ph), C.rose, 2.4);
      info.innerHTML = sg < 0.02 ? '<span class="sym"><i>N</i></span> est connu exactement : la phase est <b>totalement indéterminée</b>.' : '<span class="sym">Δ<i>N</i></span> = <b>' + nf(sg, 1) + '</b>, donc <span class="sym">Δ<i>θ</i></span> ≈ <b>' + (sg < 0.4 ? 'tout le cadran' : nf(1 / (2 * sg) * 180 / Math.PI, 0) + '°') + '</b>.';
    }
    D.slider(ctl, 'incertitude sur <span class="sym"><i>N</i></span>', 0, 4, 0.1, sg, function (v) { return nf(v, 1); }, function (v) { sg = v; dessiner(); });
    T.animer(host, function (dt) { ph += 0.5 * dt; dessiner(); }, T.boutons(ctl)); dessiner(); T.suivre([A, B], dessiner);
  }

  function Polar(host) {
    var f = 0.5, S = T.cadre(host, 0.62, [-1.2, 6.2, -0.4, 4.2], 'Impulsion et polarisation longitudinale dans le plan espace-temps.', 520);
    T.etq(S, '<span class="sym"><i>z</i></span>', 6.05, -0.22, 'c', C.doux); T.etq(S, '<span class="sym"><i>t</i></span>', -0.2, 4.0, 'c', C.doux); T.etq(S, 'lumière', 4.05, 3.55, 's', C.ocre);
    var ep = T.etq(S, '', 0, 0, 'e', C.bleu), ee = T.etq(S, '', 0, 0, 's', C.rose), info = T.infos(host, 'Vitesse : <b>−0,000&nbsp;<span class="sym"><i>c</i></span></b>. Allongement de <span class="sym"><i>ε</i><sub>3</sub></span> : <span class="sym"><i>E</i>/<i>m</i></span> = <b>00,00</b>.'), ctl = T.commandes(host);
    function dessiner() {
      T.effacer(S); T.trait(S, -1.2, 0, 6.2, 0, C.gris, 1); T.trait(S, 0, -0.4, 0, 4.2, C.gris, 1); T.trait(S, 0, 0, 4.2, 4.2, C.ocre, 1.4, [5, 4]);
      T.trace(S, function (x) { return Math.sqrt(1 + x * x); }, -1.2, 4.1, 80, C.pale, 2);
      var xs = [], ys = [], i; for (i = 0; i <= 60; i++) { var u = -0.4 + 2.5 * i / 60; xs.push(Math.cosh(u)); ys.push(Math.sinh(u)); } T.courbe(S, xs, ys, C.pale, 2);
      var c = Math.cosh(f), s = Math.sinh(f);
      T.fleche(S, 0, 0, s, c, C.bleu, 3, 10); T.fleche(S, 0, 0, c, s, C.rose, 3, 10);
      ep.pose(s - 0.12, c + 0.12); ep.texte('<span class="sym"><i>p</i>/<i>m</i></span>'); ee.pose(c + 0.12, s - 0.12); ee.texte('<span class="sym"><i>ε</i><sub>3</sub></span>');
      info.innerHTML = 'Vitesse : <b>' + nf(Math.tanh(f), 3) + '&nbsp;<span class="sym"><i>c</i></span></b>. Allongement de <span class="sym"><i>ε</i><sub>3</sub></span> : <span class="sym"><i>E</i>/<i>m</i></span> = <b>' + nf(c, 2) + '</b>.';
    }
    D.slider(ctl, 'élan (rapidité)', 0, 2, 0.02, f, function (v) { return nf(v, 2); }, function (v) { f = v; dessiner(); });
    dessiner(); T.suivre(S, dessiner);
  }
  T.poser({ 'tq-vide': Vide, 'tq-horloge': Horloge, 'tq-nombre': Nombre, 'tq-polar': Polar });
})();
