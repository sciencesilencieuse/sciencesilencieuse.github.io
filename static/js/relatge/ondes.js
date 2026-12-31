/* Relativité générale, page 8 : les ondes gravitationnelles.
   ge-poles, ge-polar, ge-ligo, ge-spirale, ge-pulsar */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, R = window.Rel, G = window.RG;
  if (!G) return;
  var C = T.C, TAU = D.TAU, nf = D.nf, b = G.b, LUM = R.LUM, N = G.N;
  function anneau(S, cx, cy, r, hp, hc, coul, n, ray) { var k, xs = [], ys = []; for (k = 0; k <= 60; k++) { var a = TAU * k / 60, x = r * Math.cos(a), y = r * Math.sin(a); xs.push(cx + x * (1 + hp) + y * hc); ys.push(cy + y * (1 - hp) + x * hc); } T.courbe(S, xs, ys, coul, 1.4); for (k = 0; k < n; k++) { var i = Math.round(60 * k / n); T.rond(S, xs[i], ys[i], ray, coul); } }

  /* ---------- quatre façons de secouer le monde ---------- */
  function Poles(host) {
    var cas = 'deux', w = 2.2, S = G.cad(host, [-4.6, 4.6, -2.6, 2.6], 'Une source qui remue, et des billes témoins au loin.', 560), info = T.infos(host, 'Pour faire bouger un astre, il faut en repousser un autre. Le centre de masse reste fixe, <b>et les deux effets s\'annulent au loin</b>.'), ctl = T.commandes(host);
    function ronds(t, coul) { for (var k = 0; k < 6; k++) { var r = 0.4 + ((t * w / 1.7 + k * TAU / 1.7) % (6 * TAU / 1.7)); if (r < 5.6) G.disque(S, 0, 0, r, null, coul, 3); } }
    function dessiner(t) {
      var k, a, g = S.ctx, xs, ys, i; G.nuit(S);
      if (cas === 'deux') { for (k = 0; k < 2; k++) { xs = []; ys = []; for (i = 0; i <= 200; i++) { var r = 0.9 + 4.6 * i / 200; a = w * t - 1.7 * (r - 0.9) + Math.PI * k; xs.push(r * Math.cos(a)); ys.push(r * Math.sin(a)); } T.courbe(S, xs, ys, 'rgba(167,139,230,.2)', 20); T.courbe(S, xs, ys, 'rgba(178,152,238,.42)', 10); T.courbe(S, xs, ys, 'rgba(225,212,255,.6)', 2.4); } a = w * t; [1, -1].forEach(function (e) { G.trounoir(S, 0.55 * e * Math.cos(a), 0.55 * e * Math.sin(a), 0.24); }); }
      else if (cas === 'clin') { ronds(t, 'rgba(255,217,138,.42)'); a = 0.5 + 0.5 * Math.sin(w * t); g.globalAlpha = a; G.eclat(S, 0, 0, 12 + 30 * a, 'rgba(255,217,138,.6)', 'rgba(255,217,138,0)'); G.perle(S, 0, 0, 5 + 12 * a, 'ocre'); g.globalAlpha = 1; }
      else if (cas === 'charges') { ronds(t, 'rgba(205,187,240,.42)'); a = 0.55 * Math.sin(w * t); G.perle(S, 0, a, 14, 'rouge'); G.perle(S, 0, -a, 14, 'bleu'); [[a, true], [-a, false]].forEach(function (q) { var x = S.px(0), y = S.py(q[0]); g.strokeStyle = '#fff'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x - 5, y); g.lineTo(x + 5, y); if (q[1]) { g.moveTo(x, y - 5); g.lineTo(x, y + 5); } g.stroke(); }); }
      else { a = 0.75 * Math.sin(w * t); T.trait(S, 0, -0.5, 0, 0.5, N.clair, 1.4, [3, 3]); G.perle(S, a, 0, 16, 'bleu'); G.perle(S, -1.6 * a, 0, 11, 'rose'); }
      [[-3.7, 1.5], [3.7, 1.5], [-3.7, -1.5], [3.7, -1.5]].forEach(function (p) {
        var r = Math.hypot(p[0], p[1]), f = Math.atan2(p[1], p[0]); g.fillStyle = 'rgba(12,22,46,.82)'; g.beginPath(); g.arc(S.px(p[0]), S.py(p[1]), S.px(0.8) - S.px(0), 0, TAU); g.fill(); g.strokeStyle = 'rgba(220,231,245,.35)'; g.lineWidth = 1.2; g.stroke();
        if (cas === 'charges') { var d = 0.4 * Math.sin(w * t - 1.7 * r); T.trait(S, p[0], p[1] - 0.45, p[0], p[1] + 0.45, 'rgba(220,231,245,.5)', 1.4, [3, 3]); G.perle(S, p[0], p[1] + d, 7, 'vert'); return; }
        if (cas === 'clin') { var q = 0.55 * (1 + 0.16 * Math.sin(w * t - 1.7 * (r - 0.4))); anneau(S, p[0], p[1], q, 0, 0, '#C9C2AE', 12, 3.2); return; }
        anneau(S, p[0], p[1], 0.55, cas === 'deux' ? 0.2 * Math.cos(2 * (f - w * t + 1.7 * (r - 0.9))) : 0, 0, N.vert, 12, 3.4);
      });
      info.innerHTML = { clin: 'Une masse qui apparaît et disparaît ferait une belle onde. Mais l\'énergie ne surgit pas de nulle part. <b>Interdit.</b>', recul: 'Pour faire bouger un astre, il faut en repousser un autre. Le centre de masse reste fixe, <b>et les deux effets s\'annulent au loin</b>.', charges: 'Une charge + monte quand la charge − descend. Les masses se compensent, <b>pas les charges</b>. L\'onde électromagnétique part.', deux: 'Deux astres tournent l\'un autour de l\'autre. Vue de loin, la masse s\'allonge dans un sens, puis dans l\'autre. <b>L\'onde gravitationnelle part.</b>' }[cas];
    }
    T.choix(T.boutons(ctl), [['clin', 'Clignoter'], ['recul', 'Se repousser'], ['charges', 'Deux charges'], ['deux', 'Tourner à deux']], cas, function (x) { cas = x; F.maj(); }); var F = G.film(host, T.boutons(ctl), S, dessiner, 1e6, 1, 0.3);
  }

  /* ---------- les polarisations ---------- */
  function Polar(host) {
    var cas = 'plus', A = 0.25, S = G.cad(host, [-1.6, 1.6, -1.5, 1.5], 'Un anneau de billes au passage d\'une onde.', 330), info = T.infos(host, 'La forme tourne, mais <b>chaque bille ne fait qu\'un petit cercle sur place</b>. Suivez la bille rose.'), ctl = T.commandes(host);
    function h(t) { return [cas === 'croix' ? 0 : A * Math.cos(t), cas === 'plus' ? 0 : A * (cas === 'croix' ? Math.cos(t) : Math.sin(t))]; }
    function dessiner(t) {
      G.nuit(S); S.ctx.setLineDash([4, 5]); G.disque(S, 0, 0, 1, null, 'rgba(220,231,245,.55)', 1.4); S.ctx.setLineDash([]); var q = h(t), k, N = 20; anneau(S, 0, 0, 1, q[0], q[1], 'rgba(156,203,242,.7)', 0, 0);
      for (k = 0; k < N; k++) { var a = TAU * (k + 0.5) / N, x = Math.cos(a), y = Math.sin(a), xs = [], ys = [], i; for (i = 0; i <= 24; i++) { var o = h(TAU * i / 24); xs.push(x * (1 + o[0]) + y * o[1]); ys.push(y * (1 - o[0]) + x * o[1]); } T.courbe(S, xs, ys, 'rgba(220,231,245,.35)', 1.4); if (k === 2) G.bille(S, x * (1 + q[0]) + y * q[1], y * (1 - q[0]) + x * q[1], 8.5, '#FFD3E4', '#E0558F'); else G.bille(S, x * (1 + q[0]) + y * q[1], y * (1 - q[0]) + x * q[1], 6.5, '#D6ECFF', '#3E8CCB'); }
      info.innerHTML = { plus: 'L\'anneau s\'allonge dans un sens pendant qu\'il se serre dans l\'autre. <b>C\'est la polarisation +.</b>', croix: 'Exactement la même chose, <b>tournée de 45°</b>. C\'est la polarisation ×.', rond: 'La forme tourne, mais <b>chaque bille ne fait qu\'un petit cercle sur place</b>. Suivez la bille rose.' }[cas];
    }
    T.choix(T.boutons(ctl), [['plus', 'Polarisation +'], ['croix', 'Polarisation ×'], ['rond', 'Circulaire']], cas, function (x) { cas = x; F.maj(); }); D.slider(ctl, 'amplitude (énormément exagérée)', 0, 0.4, 0.01, A, function (x) { return nf(x, 2); }, function (x) { A = x; F.maj(); }); var F = G.film(host, T.boutons(ctl), S, dessiner, 1e6, 2, 0.4);
  }

  /* ---------- l'interféromètre ---------- */
  function Ligo(host) {
    var A = 0.12, z = T.duo(host), S = G.cad(z[0], [-1.65, 3.35, -1.5, 3.3], 'Un laser coupé en deux, deux bras perpendiculaires, deux miroirs.', 320), B = G.cadre(z[1], 0.8, [-0.45, 8.5, -0.28, 1.3], 'La lumière reçue au cours du temps.', 330), info = T.infos(host, 'Différence de longueur : <b>−0,00</b> longueur d\'onde. Lumière reçue : <b>000 %</b>.'), ctl = T.commandes(host);
    T.sous(z[0], 'vu de dessus'); T.sous(z[1], 'la lumière reçue'); T.etq(S, 'laser', -1.15, 0.32, null, C.rouge); T.etq(S, 'détecteur', 0.42, -1.18, 's', C.encre); T.etq(B, 'temps', 8.1, -0.14, 'e', C.doux);
    function d(t) { return 4 * A * Math.sin(2.2 * t); } function I(t) { var s = Math.sin(Math.PI * d(t)); return s * s; }
    function dessiner(t) {
      var h = A * 0.9 * Math.sin(2.2 * t), Lx = 2.6 * (1 + h), Ly = 2.6 * (1 - h), k, xs = [], ys = []; G.papier(S); G.papier(B); var g = S.ctx, ka = G.ech(S), out = I(t); function faisceau(x0, y0, x1, y1, f, ep) { if (f < 0.02) return; G.lueur(S, [x0, x1], [y0, y1], '255,70,60', 'rgba(226,40,34,' + f.toFixed(2) + ')', ep); }
      [[-0.42, 2.95, -0.42, 0.42], [-0.42, 0.42, -0.42, 2.95]].forEach(function (q) { G.boite(g, S.px(q[0]), S.py(q[3]), S.px(q[1]) - S.px(q[0]), S.py(q[2]) - S.py(q[3]), 12 * ka); g.fillStyle = 'rgba(120,150,185,.13)'; g.fill(); });
      faisceau(-0.85, 0, 0, 0, 1, 3.2); faisceau(0, 0, Lx, 0, 0.8, 2.2); faisceau(0, 0, 0, Ly, 0.8, 2.2); S.ctx.globalAlpha = out; faisceau(0, 0, 0, -1, 1, 3.6); S.ctx.globalAlpha = 1; T.trait(S, -0.24, -0.24, 0.24, 0.24, 'rgba(125,184,232,.95)', 7); T.trait(S, -0.24, -0.24, 0.24, 0.24, '#EAF5FE', 2);
      G.boite(g, S.px(-1.5), S.py(0.17), S.px(-0.82) - S.px(-1.5), S.py(-0.17) - S.py(0.17), 4 * ka); g.fillStyle = G.rampe(S, 0, S.py(0.17), 0, S.py(-0.17), ['#AAB9CB', '#5B6B80', '#334155']); g.fill();
      G.rect(S, Lx, -0.34, Lx + 0.15, 0.34, G.rampe(S, S.px(Lx), 0, S.px(Lx + 0.15), 0, ['#E3EAF2', '#5B6B80'])); G.rect(S, -0.34, Ly, 0.34, Ly + 0.15, G.rampe(S, 0, S.py(Ly), 0, S.py(Ly + 0.15), ['#E3EAF2', '#5B6B80'])); T.trait(S, 2.6, -0.5, 2.6, 0.5, '#94A5BA', 1.3, [3, 3]); T.trait(S, -0.5, 2.6, 0.5, 2.6, '#94A5BA', 1.3, [3, 3]); G.disque(S, 0, -1.14, 0.19, '#2A3648', '#7C8DA3', 2.6); G.eclat(S, 0, -1.14, 26 * ka, 'rgba(255,80,60,' + (0.95 * out).toFixed(2) + ')', 'rgba(255,80,60,0)');
      T.trait(B, 0, 0, 8.1, 0, C.gris, 1.2); T.trait(B, 0, 0, 0, 1.15, C.gris, 1.2); for (k = 0; k <= 160; k++) { xs.push(8 * k / 160); ys.push(I(t - 8 + xs[k])); } R.poly(B, xs.map(function (x, q) { return [x, ys[q]]; }).concat([[8, 0], [0, 0]]), 'rgba(179,38,30,.1)'); T.courbe(B, xs, ys, C.rouge, 3); T.rond(B, 8, ys[160], 5, C.rouge, '#fff');
      info.innerHTML = 'Différence de longueur : ' + b(G.signe(d(t), 2)) + ' longueur d\'onde. Lumière reçue : ' + b(nf(100 * I(t), 0) + ' %') + '.';
    }
    D.slider(ctl, 'amplitude de l\'onde (énormément exagérée)', 0, 0.12, 0.01, A, function (x) { return x < 0.005 ? 'aucune' : nf(100 * x, 0); }, function (x) { A = x; F.maj(); }); var F = G.film(host, T.boutons(ctl), [S, B], dessiner, 1e6, 1, 0.4);
  }

  /* ---------- la danse finale ---------- */
  function Spirale(host) {
    var TF = 9, z = T.duo(host), S = G.cad(z[0], [-1.5, 1.5, -1.4, 1.4], 'Deux trous noirs tournent en se rapprochant.', 280), B = G.cadre(z[1], 0.68, [-0.4, 11.6, -1.55, 1.5], 'L\'onde reçue, de plus en plus forte et de plus en plus aiguë.', 400), info = T.infos(host, 'Ils se rapprochent. L\'onde devient <b>plus forte et plus aiguë</b>, de plus en plus vite.'), ctl = T.commandes(host); T.sous(z[0], 'la source'); T.sous(z[1], 'l\'onde reçue'); T.etq(B, 'temps', 11.2, -1.36, 'e', C.doux);
    function x(t) { return Math.max(0.012, 1 - t / TF); } function sep(t) { return Math.pow(x(t), 0.25); } function ph(t) { return -26 * Math.pow(x(t), 0.625); } var pf = ph(TF), wf = 26 * 0.625 * Math.pow(0.012, -0.375) / TF;
    function h(t) { if (t < TF * 0.988) return 0.32 / sep(t) * Math.cos(2 * ph(t)); var u = t - TF * 0.988; return 0.32 / sep(TF) * Math.exp(-3.4 * u) * Math.cos(2 * (pf + wf * u)); }
    G.film(host, T.boutons(ctl), [S, B], function (t) {
      G.nuit(S); G.papier(B); var k, u = Math.min(t, 11), xs = [], ys = [], n = Math.max(2, Math.round(u * 60)), fus = u > TF * 0.988; for (k = 1; k < 5; k++) G.disque(S, 0, 0, k * 0.33, null, 'rgba(205,187,240,.22)', 1.2);
      if (!fus) { var a = ph(u), r = 0.95 * sep(u); [1, -1].forEach(function (e) { xs = []; ys = []; for (k = 0; k <= 30; k++) { var q = Math.max(0, u - 0.9 * k / 30 * sep(u)); xs.push(e * 0.95 * sep(q) * Math.cos(ph(q))); ys.push(e * 0.95 * sep(q) * Math.sin(ph(q))); } T.courbe(S, xs, ys, 'rgba(255,190,130,.5)', 3); }); [1, -1].forEach(function (e) { G.trounoir(S, e * r * Math.cos(a), e * r * Math.sin(a), 0.18); }); } else G.trounoir(S, 0, 0, 0.32 + 0.05 * Math.exp(-3 * (u - TF)) * Math.cos(14 * u));
      T.trait(B, 0, 0, 11.2, 0, '#CBD5E1', 1.2); xs = []; ys = []; for (k = 0; k <= n; k++) { xs.push(u * k / n); ys.push(h(xs[k])); } T.courbe(B, xs, ys, C.violet, 2.2); T.rond(B, u, ys[n], 5, C.violet, '#fff');
      info.innerHTML = fus ? 'Les deux n\'en font plus qu\'un, qui vibre encore un instant, <b>puis se tait</b>.' : 'Ils se rapprochent. L\'onde devient <b>plus forte et plus aiguë</b>, de plus en plus vite.';
    }, 12.5, 1.1, 10.4);
  }

  /* ---------- le pulsar de Hulse et Taylor ---------- */
  function Pulsar(host) {
    var e = 0.617, z = T.duo(host), S = G.cad(z[0], [-1.9, 1.9, -1.6, 1.6], 'Un pulsar et sa compagne sur leurs ellipses.', 290), B = G.cadre(z[1], 0.82, [-8.5, 42.5, -53, 8], 'L\'avance accumulée du rendez-vous, en secondes.', 340), info = T.infos(host, 'Après <b>00</b> ans, le rendez-vous a <b>00,0 secondes</b> d\'avance. L\'orbite, elle, n\'a raccourci que de 0,0 millième de seconde.'), ctl = T.commandes(host); T.sous(z[0], 'une orbite, 7 h 45 min'); T.sous(z[1], 'avance du rendez-vous, prévue par Einstein'); T.etq(B, 'années', 40.6, 4.2, 'e', C.doux);[10, 20, 30, 40].forEach(function (k) { T.etq(B, '−' + k + ' s', -0.7, -k, 'e', C.doux); T.etq(B, '' + k, k === 40 ? 39.4 : k, -49, null, C.doux); });
    function av(a) { var s = a * 3.156e7; return -0.5 * 2.423e-12 / 27907 * s * s; }
    G.film(host, T.boutons(ctl), [S, B], function (t) {
      G.nuit(S); G.papier(B); var M = 2.4 * t, E = M, k, a = Math.min(40, 4 * t), xs, ys; for (k = 0; k < 12; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); var X = Math.cos(E) - e, Y = Math.sqrt(1 - e * e) * Math.sin(E), f = 0.98; [1, -1].forEach(function (s) { xs = []; ys = []; for (k = 0; k <= 80; k++) { var q = TAU * k / 80; xs.push(s * f * (Math.cos(q) - e)); ys.push(s * f * Math.sqrt(1 - e * e) * Math.sin(q)); } T.courbe(S, xs, ys, s > 0 ? 'rgba(247,168,201,.55)' : 'rgba(220,231,245,.4)', 1.8); });
      var px = f * X, py = f * Y, w = 7 * t; [0, Math.PI].forEach(function (o) { R.poly(S, [[px, py], [px + 0.85 * Math.cos(w + o - 0.14), py + 0.85 * Math.sin(w + o - 0.14)], [px + 0.85 * Math.cos(w + o + 0.14), py + 0.85 * Math.sin(w + o + 0.14)]], G.halo(S, S.px(px), S.py(py), 0, S.px(0.85) - S.px(0), 'rgba(255,232,160,.95)', 'rgba(255,217,138,0)')); }); G.eclat(S, px, py, 18, 'rgba(247,168,201,.8)', 'rgba(247,168,201,0)'); G.bille(S, px, py, 7.5, '#FFE3EE', '#D8387C'); G.eclat(S, -px, -py, 16, 'rgba(190,215,245,.5)', 'rgba(190,215,245,0)'); G.bille(S, -px, -py, 7.5, '#F2F7FD', '#7D92AC'); T.trait(S, -0.06, 0, 0.06, 0, N.clair, 1.6); T.trait(S, 0, -0.06, 0, 0.06, N.clair, 1.6);
      for (k = 10; k <= 40; k += 10) { T.trait(B, 0, -k, 40.5, -k, '#D9E3ED', 1); T.trait(B, k, 0, k, -46, '#D9E3ED', 1); } T.trait(B, 0, 0, 40.5, 0, C.gris, 1.2); T.trait(B, 0, 0, 0, -46, C.gris, 1.2); [[31.8, 'rgba(151,14,83,.28)', 2], [Math.min(a, 31.8), C.rose, 3.4]].forEach(function (c) { xs = []; ys = []; for (k = 0; k <= 50; k++) { xs.push(c[0] * k / 50); ys.push(av(xs[k])); } T.courbe(B, xs, ys, c[1], c[2]); }); a = Math.min(a, 31.8); T.rond(B, a, av(a), 6, C.rose, '#fff');
      info.innerHTML = 'Après ' + b(nf(a, 0)) + ' ans, le rendez-vous a ' + b(nf(-av(a), 1) + ' secondes') + ' d\'avance. L\'orbite, elle, n\'a raccourci que de ' + nf(a * 0.0765, 1) + ' millième' + (a * 0.0765 >= 1.95 ? 's' : '') + ' de seconde.';
    }, 9.5, 1, 7.5);
  }
  /* ---------- la vitesse du pulsar, lue dans la fréquence de ses tops ----------
     Orbite de PSR B1913+16 : e = 0,617, K = 201 km/s, périastre à 179° en 1974, +4,2266° par an. */
  function Doppler(host) {
    var e = 0.617, K = 201, an = 1974, z = T.duo(host), S = G.cad(z[0], [-1.9, 1.9, -2.15, 1.75], 'L\'orbite du pulsar vue de dessus, la Terre en bas.', 290), B = G.cadre(z[1], 0.88, [-2.3, 10.2, -395, 315], 'La vitesse du pulsar par rapport à nous, au cours d\'une orbite.', 350), info = T.infos(host, 'En 2000, le pulsar <b>s\'approche à 000 km/s</b>. Il tape <b>16,000 fois</b> par seconde au lieu de 16,940.'), ctl = T.commandes(host);
    T.sous(z[0], 'l\'orbite, vue de dessus'); T.sous(z[1], 'sa vitesse vers nous ou à l\'opposé, en km/s'); T.etq(G.noir(S), 'vers la Terre', 0, -2.0, null, N.clair); T.etq(B, 's\'éloigne', 3.88, 268, null, C.rouge); T.etq(B, 's\'approche', 1.6, -345, null, C.bleu); T.etq(B, 'heures', 7.95, 0, 's', C.doux); [-300, -200, -100, 100, 200].forEach(function (v) { T.etq(B, v < 0 ? '−' + -v : '+' + v, -0.15, v, 'e', C.doux); });
    function om() { return (179 + 4.2266 * (an - 1974)) * TAU / 360; }
    function anom(M) { var E = M, k; for (k = 0; k < 14; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2)); }
    function vit(f) { return K * (Math.cos(f + om()) + e * Math.cos(om())); }
    /* repère : la profondeur, comptée en s'éloignant de la Terre, vaut r sin(f + om) ; on la porte vers le haut */
    function pos(f) { var r = 1.02 * (1 - e * e) / (1 + e * Math.cos(f)); return [r * Math.cos(f + om()), r * Math.sin(f + om())]; }
    function dessiner(t) {
      var k, xs = [], ys = [], h = (t * 1.3) % 7.75, f = anom(TAU * h / 7.75 + Math.PI), p = pos(f), v = vit(f), c = v > 0 ? C.rouge : C.bleu; G.nuit(S); G.papier(B); T.fleche(S, 0, -1.5, 0, -1.83, N.clair, 2, 8);
      for (k = 0; k <= 120; k++) { var q = pos(TAU * k / 120); xs.push(q[0]); ys.push(q[1]); } T.courbe(S, xs, ys, 'rgba(247,168,201,.6)', 2); T.courbe(S, xs.map(function (x) { return -x; }), ys.map(function (y) { return -y; }), 'rgba(220,231,245,.4)', 1.6); q = pos(0); T.rond(S, q[0], q[1], 3.6, '#fff', N.violet); T.trait(S, -0.06, 0, 0.06, 0, N.clair, 1.6); T.trait(S, 0, -0.06, 0, 0.06, N.clair, 1.6); G.bille(S, -p[0], -p[1], 7.5, '#F2F7FD', '#7D92AC');
      T.fleche(S, p[0], p[1], p[0], p[1] + v / 420, v > 0 ? N.rouge : N.bleu, 3, 9); G.eclat(S, p[0], p[1], 18, 'rgba(247,168,201,.8)', 'rgba(247,168,201,0)'); G.bille(S, p[0], p[1], 8, '#FFE3EE', '#D8387C');
      G.rect(B, 0, 0, 7.75, 240, G.rampe(B, 0, B.py(240), 0, B.py(0), ['#F6CDC8', '#FDF1EF'])); G.rect(B, 0, -375, 7.75, 0, G.rampe(B, 0, B.py(0), 0, B.py(-375), ['#EDF5FB', '#B9D6EC'])); T.trait(B, 0, 0, 7.75, 0, C.gris, 1.4); T.trait(B, 0, -375, 0, 300, C.gris, 1.2); [-300, -200, -100, 100, 200].forEach(function (y) { T.trait(B, 0, y, 7.75, y, '#fff', 1.4); }); xs = []; ys = []; for (k = 0; k <= 240; k++) { xs.push(7.75 * k / 240); ys.push(vit(anom(TAU * k / 240 + Math.PI))); } T.courbe(B, xs, ys, C.violet, 3); T.trait(B, h, 0, h, v, c, 1.6, [3, 3]); T.rond(B, h, v, 6, C.rose, '#fff');
      info.innerHTML = 'En ' + an + ', le pulsar ' + b((v > 0 ? 's\'éloigne à ' : 's\'approche à ') + nf(Math.abs(v), 0) + ' km/s') + '. Il tape ' + b(nf(16.940 * (1 - v / 299792), 3) + ' fois') + ' par seconde au lieu de 16,940.';
    }
    D.slider(ctl, 'année', 1974, 2014, 1, an, function (x) { return '' + x; }, function (x) { an = x; F.maj(); }); var F = G.film(host, T.boutons(ctl), [S, B], dessiner, 1e6, 1, 0.5);
  }
  /* ---------- trois emballements à écouter : cadence K / (temps restant)^p ----------
     Fusions : f = (1/π) (5/256τ)^(3/8) (G M/c³)^(-5/8), avec une « masse de gazouillis » M de 30,4 soleils (14 septembre 2015)
     ou 1,198 soleil (17 août 2017). Disque d'Euler : loi de Moffatt, 6° à 100 s de la fin, comme à la page Curiosités.
     [nom, K en Hz, p, durée jouée, fin, amorti final, couleur, étiquette x, y] ; les sons sont calculés, ce ne sont pas des enregistrements. */
  function Gazouillis(host) {
    var S = G.cadre(host, function (w) { return w < 420 ? 0.92 : 0.52; }, [-2.62, 3.25, 0.72, 3.5], 'La cadence de trois phénomènes en fonction du temps qui reste avant la fin. Toutes les trois montent.', 600), info = (T.sous(host, 'temps qui reste avant la fin'), T.infos)(host, ['Plus que <b>00,0 s</b>. Deux étoiles à neutrons font vibrer l\'espace <b>0 000 fois</b> par seconde.', 'Choisissez un son. Le point suivra la courbe en temps réel, jusqu\'au silence.']), ctl = T.commandes(host), box = T.boutons(ctl), aigu = 1, jeu = null, ctx = null;
    var L = [['trous noirs', 17.88, 0.375, 0.7, 0.001, 0.004, C.rose, 3.12, 2.6, 'Deux trous noirs font vibrer l\'espace '], ['étoiles à neutrons', 134.9, 0.375, 12, 0.0014, 0.001, C.bleu, 0.55, 2.76, 'Deux étoiles à neutrons font vibrer l\'espace '], ['disque d\'Euler', 34.3, 1 / 6, 12, 0.0015, 0.001, C.vert, 3.12, 1.5, 'Le disque frappe la table ']], REPOS = 'Choisissez un son. Le point suivra la courbe en temps réel, jusqu\'au silence.';
    L.forEach(function (l) { T.etq(S, b(l[0]), l[7], l[8], 'e', l[6]); }); [[-2, '100 s'], [-1, '10 s'], [0, '1 s'], [1, '0,1 s'], [2, '10 ms'], [3, '1 ms']].forEach(function (q) { T.etq(S, q[1], q[0], 0.86, null, C.doux); }); [[1, '10'], [2, '100'], [3, '1000']].forEach(function (q) { T.etq(S, q[1], -2.12, q[1] === '10' ? 1.04 : q[0], 'e', C.doux); }); T.etq(S, 'fois par seconde', -2.55, 3.4, 's', C.doux);
    function f(l, x) { return l[1] * Math.pow(x, -l[2]); }
    function dessiner() {
      var k, x, g = S.ctx; G.papier(S); g.fillStyle = 'rgba(71,85,105,.09)'; g.fillRect(S.px(-2), S.py(1.301), S.px(3.2) - S.px(-2), S.py(1) - S.py(1.301));
      for (k = -2; k <= 3; k++) T.trait(S, k, 1, k, 3.3, '#E2E8F0', 1); for (k = 2; k <= 3; k++) T.trait(S, -2, k, 3.2, k, '#E2E8F0', 1); T.trait(S, -2, 1, 3.2, 1, C.gris, 1.4); T.trait(S, -2, 1, -2, 3.3, C.gris, 1.4);
      L.forEach(function (l, n) { var on = !jeu || jeu.n === n, xs = [], ys = []; for (k = 0; k <= 60; k++) { x = Math.pow(10, 2 + (Math.log10(l[4]) - 2) * k / 60); if (f(l, x) < 10) continue; xs.push(-Math.log10(x)); ys.push(Math.log10(f(l, x))); } g.globalAlpha = on ? 1 : 0.28; T.courbe(S, xs, ys, l[6], jeu && on ? 3.6 : 2.6); T.rond(S, xs[xs.length - 1], ys[ys.length - 1], 4, '#fff', l[6]); g.globalAlpha = 1; });
      if (jeu && jeu.r > 0) { var l = L[jeu.n]; x = Math.max(jeu.r, l[4]); G.eclat(S, -Math.log10(x), Math.log10(f(l, x)), 20, 'rgba(255,205,90,.75)', 'rgba(255,205,90,0)'); T.rond(S, -Math.log10(x), Math.log10(f(l, x)), 7, l[6], '#fff'); }
    }
    /* le son est calculé d'avance : la phase est l'intégrale de la cadence */
    function tampon(l) {
      var sr = ctx.sampleRate, d = l[3], q = Math.round(sr * (d - l[4])), m = Math.round(sr * 8 * l[5]), B = ctx.createBuffer(1, q + m, sr), y = B.getChannelData(0), u = 1 - l[2], euler = l[2] < 0.2, i, h, x, c, v, a, fin = l[1] / u * (Math.pow(d, u) - Math.pow(l[4], u));
      for (i = 0; i < q + m; i++) { x = d - i / sr; if (i < q) { c = l[1] / u * (Math.pow(d, u) - Math.pow(x, u)); a = euler ? 0.4 : Math.pow(x / l[4], -0.25); } else { c = fin + f(l, l[4]) * (i - q) / sr; a = (euler ? 0.4 : 1) * Math.exp(-(i - q) / sr / l[5]); } c *= TAU * aigu; v = Math.sin(c); if (euler) for (h = 2; h < 9; h++) v += Math.sin(h * c) / h; y[i] = 0.55 * a * v * Math.min(1, i / sr / (0.12 * Math.min(d, 2))); }
      return B;
    }
    function arreter() { if (!jeu) return; var j = jeu; jeu = null; try { j.s.stop(); } catch (e) { } bs.forEach(function (x) { x.setAttribute('aria-pressed', false); }); }
    function jouer(n) {
      var meme = jeu && jeu.n === n; arreter(); if (meme) { info.innerHTML = REPOS; dessiner(); return; }
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); var s = ctx.createBufferSource(), j; s.buffer = tampon(L[n]); s.connect(ctx.destination); j = jeu = { n: n, s: s, t0: ctx.currentTime + 0.12, r: L[n][3] }; s.start(j.t0); bs[n].setAttribute('aria-pressed', true);
      (function image() {
        if (jeu !== j) return; var l = L[n]; j.r = Math.min(l[3], l[3] - (ctx.currentTime - j.t0));
        if (j.r < -0.35) { arreter(); info.innerHTML = n === 2 ? 'Clac. Le disque est à plat, et ' + b('tout se tait') + '.' : 'Les deux astres n\'en font plus qu\'un, et ' + b('tout se tait') + '.'; dessiner(); return; }
        var x = Math.max(j.r, l[4]); info.innerHTML = 'Plus que ' + b(x < 0.1 ? nf(1000 * x, 0) + ' ms' : nf(x, 1) + ' s') + '. ' + l[9] + b(nf(f(l, x), 0) + ' fois') + ' par seconde.'; dessiner(); requestAnimationFrame(image);
      })();
    }
    var bs = L.map(function (l, n) { var x = D.bouton(box, l[0], function () { jouer(n); }); x.setAttribute('aria-pressed', false); return x; }), haut = D.bouton(T.boutons(ctl), 'quatre fois plus aigu', function () { aigu = aigu === 1 ? 4 : 1; haut.setAttribute('aria-pressed', aigu === 4); if (jeu) { var n = jeu.n; arreter(); jouer(n); } }); haut.setAttribute('aria-pressed', false);
    new IntersectionObserver(function (e) { if (!e[0].isIntersecting && jeu) { arreter(); info.innerHTML = REPOS; dessiner(); } }).observe(host);
    info.innerHTML = REPOS; dessiner(); T.suivre(S, dessiner);
  }
  T.poser({ 'ge-gazouillis': Gazouillis, 'ge-poles': Poles, 'ge-polar': Polar, 'ge-ligo': Ligo, 'ge-spirale': Spirale, 'ge-doppler': Doppler, 'ge-pulsar': Pulsar });
})();
