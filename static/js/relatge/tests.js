/* Relativité générale, page 5 : les trois tests.
   ge-regles, ge-orbites, ge-eclipse, ge-anneau, ge-pound, ge-avions */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, R = window.Rel, G = window.RG;
  if (!G) return;
  var C = T.C, TAU = D.TAU, nf = D.nf, b = G.b, LUM = R.LUM;

  /* ---------- montres et mètres autour d'un astre très compact ---------- */
  function Regles(host) {
    var S = T.cadre(host, function (w) { return w < 420 ? 0.62 : 0.42; }, [0.2, 6.9, -1.25, 1.75], 'Des montres immobiles à diverses distances, et un ruban gradué.', 560), RS = [1.06, 2, 3, 4.3, 5.9], info = T.infos(host, 'Quand la montre de droite a fait <b>0,0</b> tours, celle qui frôle le rayon <i>R</i><sub>S</sub> en a fait <b>0,0</b>.'), ctl = T.commandes(host), tk = [], ds = 0, r = 1.0005;
    T.etq(S, R.s('<i>R</i><sub>S</sub>'), 1.1, -1.08, 's', C.rouge); T.etq(S, 'loin', 6.8, -1.08, 'e', C.doux); T.etq(S, 'des mètres mis bout à bout', 3.7, -0.62, null, C.vert);
    tk.push(1); var s0 = 2 * Math.sqrt(0.0005); while (r < 6.8) { var h = 0.002; ds = h / Math.sqrt(1 - 1 / (r + h / 2)); r += h; s0 += ds; if (s0 >= 0.42) { tk.push(r); s0 -= 0.42; } }
    G.film(host, T.boutons(ctl), S, function (t) {
      T.effacer(S); var g = S.ctx, X = S.px(1), d = g.createLinearGradient(S.px(0.2), 0, X, 0); d.addColorStop(0, '#0F172A'); d.addColorStop(1, '#334155'); g.fillStyle = d; g.fillRect(0, 0, X, S.H); T.trait(S, 1, -0.9, 1, 1.75, C.rouge, 3); T.trait(S, 1, -0.28, 6.9, -0.28, C.vert, 2.4);
      tk.forEach(function (x, k) { T.trait(S, x, -0.42, x, -0.14, C.vert, 2.2); }); 
      RS.forEach(function (x) { R.horloge(S, Math.max(x, 1.28), 0.75, Math.min(30, S.W * 0.047), t * Math.sqrt(1 - 1 / x), 1, x < 1.2 ? C.rouge : C.bleu); T.trait(S, x, -0.14, Math.max(x, 1.28), 0.3, '#CBD5E1', 1.2); });
      info.innerHTML = 'Quand la montre de droite a fait ' + b(nf(t * Math.sqrt(1 - 1 / 5.9), 1)) + ' tours, celle qui frôle le rayon <i>R</i><sub>S</sub> en a fait ' + b(nf(t * Math.sqrt(1 - 1 / 1.06), 1)) + '.';
    }, 9, 0.35, 4.3);
  }

  /* ---------- le potentiel et l'orbite (GM = c = 1) ---------- */
  function Orbites(host) {
    var ein = true, L = 4.4, r0 = 28, z = T.duo(host), A = T.cadre(z[0], 0.95, [0, 42, -0.062, 0.05], 'La courbe d\'énergie, avec un creux et parfois un sommet.', 320), B = R.cad(z[1], [-31, 31, -31, 31], 'L\'orbite correspondante.', 320), info = T.infos(host, 'L\'orbite est une rosace. À chaque tour, le point le plus proche avance de <b>000°</b>.'), ctl = T.commandes(host), q, tr, per, av, fini, ec;
    T.sous(z[0], 'la bille et la courbe d\'énergie'); T.sous(z[1], 'l\'orbite'); T.etq(A, 'distance', 41.5, -0.0585, 'e', C.doux); T.etq(A, 'Newton', 13, 0.042, 's', C.gris); T.etq(A, 'Einstein', 13, 0.034, 's', C.rose);
    function V(r, e) { return -1 / r + L * L / (2 * r * r) - (e ? L * L / (r * r * r) : 0); }
    function acc(r) { return -1 / (r * r) + L * L / (r * r * r) - (ein ? 3 * L * L / (r * r * r * r) : 0); }
    function init() { q = [r0, 0, 0]; tr = [[r0, 0]]; per = []; av = null; fini = false; ec = 0; }
    function avance(dt) { var n = Math.max(1, Math.round(dt * 10)), h = dt / n, k, v0; for (k = 0; k < n && !fini; k++) { v0 = q[1]; q[1] += 0.5 * h * acc(q[0]); q[0] += h * q[1]; if (q[0] < 2) { fini = true; q[0] = 2; } q[1] += 0.5 * h * acc(q[0]); q[2] += h * L / (q[0] * q[0]); if (v0 < 0 && q[1] >= 0) { per.push([q[0], q[2]]); if (per.length > 1) av = (per[per.length - 1][1] - per[per.length - 2][1] - TAU) * 360 / TAU; } } tr.push([q[0], q[2]]); if (tr.length > 1500) tr.shift(); }
    function dessiner() {
      var k, xs, ys, E = V(r0, ein), X, Y; T.effacer(A); T.effacer(B); T.trait(A, 0, 0, 42, 0, C.gris, 1.2); T.trait(A, 0, E, r0, E, '#CBD5E1', 1.6, [4, 4]);
      [[false, '#AEB9C6', 2], [true, C.rose, 3]].forEach(function (c) { xs = []; ys = []; for (k = 0; k <= 200; k++) { var r = 1.9 + 40 * Math.pow(k / 200, 1.6); xs.push(r); ys.push(D.clamp(V(r, c[0]), -0.08, 0.08)); } T.courbe(A, xs, ys, c[1], c[2]); }); T.rond(A, q[0], fini ? V(q[0], ein) : E, 6.5, C.bleu, '#fff');
      if (ein) { G.disque(B, 0, 0, 2, '#0F172A'); } else G.disque(B, 0, 0, 0.9, LUM);
      var g = B.ctx, n = tr.length; for (k = 1; k < n; k++) { var o = tr[k - 1], p = tr[k]; g.globalAlpha = 0.12 + 0.88 * Math.pow(k / n, 2); T.trait(B, o[0] * Math.cos(o[1]), o[0] * Math.sin(o[1]), p[0] * Math.cos(p[1]), p[0] * Math.sin(p[1]), C.rose, 2); } g.globalAlpha = 1;
      per.slice(-6).forEach(function (p) { T.rond(B, p[0] * Math.cos(p[1]), p[0] * Math.sin(p[1]), 4, '#fff', C.violet); }); T.rond(B, q[0] * Math.cos(q[2]), q[0] * Math.sin(q[2]), 6, C.bleu, '#fff');
      info.innerHTML = fini ? 'La bille est passée par-dessus le sommet&nbsp;: <b>elle tombe dans l\'astre</b>. Chez Newton, le mur l\'aurait arrêtée.' : !ein ? 'Le mur de gauche est infranchissable, et l\'orbite <b>se referme</b> exactement sur elle-même.' : av === null ? 'La bille oscille dans le creux, pendant que l\'astre tourne autour du centre.' : 'L\'orbite est une rosace. À chaque tour, le point le plus proche avance de ' + b(nf(av, 0) + '°') + '.';
    }
    function refaire() { init(); if (!an.anime) for (var k = 0; k < 900 && !fini; k++) avance(2); dessiner(); }
    T.choix(T.boutons(ctl), [[true, 'Einstein'], [false, 'Newton']], true, function (x) { ein = x; refaire(); });
    var g = T.grille(ctl); D.slider(g, 'élan de rotation', 3.5, 5.2, 0.05, L, function (x) { return nf(x, 2); }, function (x) { L = x; refaire(); }); D.slider(g, 'distance de départ', 12, 30, 1, r0, function (x) { return nf(x, 0); }, function (x) { r0 = x; refaire(); }); init();
    var an = T.animer(host, function (dt) { if (fini) { ec += dt; if (ec > 2.5) init(); } else avance(110 * dt); dessiner(); }, T.boutons(ctl)); refaire(); T.suivre([A, B], dessiner);
  }

  /* ---------- l'éclipse de 1919 ---------- */
  function Eclipse(host) {
    var ein = true, q = 1, S = T.cadre(host, function (w) { return w < 420 ? 0.72 : 0.46; }, [-5.4, 5.6, -1.9, 3.1], 'La lumière d\'une étoile, pliée en frôlant le Soleil, et la direction où nous croyons voir l\'étoile.', 560), info = T.infos(host, 'Déviation prévue par Einstein, à <b>0,0</b> rayon du centre du Soleil : <b>0,00 seconde d\'arc</b>.'), ctl = T.commandes(host);
    T.etq(S, 'Terre', -4.9, -0.55, null, C.doux); T.etq(S, 'Soleil éclipsé', 0, -1.6, null, C.doux); var ev = T.etq(S, 'étoile', 5.3, 0, 'e', C.encre), ea = T.etq(S, 'là où on la voit', 5.3, 0, 'e', C.ocre);
    function dessiner(t) {
      T.effacer(S); var al = (ein ? 0.24 : 0.12) / q, y0 = q * 1.0, xT = -4.9, g = S.ctx, k, xs = [], ys = [], m = y0 / 4.9;      // la lumière arrive à la Terre en montant vers le Soleil
      function y(x) { return m * (x - xT) - al * 0.5 * (x + Math.sqrt(x * x + 0.5)); }
      var c = g.createRadialGradient(S.px(0), S.py(0), S.px(0.7) - S.px(0), S.px(0), S.py(0), S.px(2) - S.px(0)); c.addColorStop(0, 'rgba(224,162,27,.55)'); c.addColorStop(1, 'rgba(224,162,27,0)'); g.fillStyle = c; g.beginPath(); g.arc(S.px(0), S.py(0), S.px(2) - S.px(0), 0, TAU); g.fill(); G.disque(S, 0, 0, 0.8, '#1E293B', '#E8B84A', 2);
      G.disque(S, xT, 0, 0.2, '#7FA7C4', '#4B7898', 1.5); for (k = 0; k <= 80; k++) { xs.push(xT + 9.9 * k / 80); ys.push(y(xs[k])); } T.trait(S, xT, 0, 5, m * 9.9, C.ocre, 1.8, [5, 5]); T.courbe(S, xs, ys, LUM, 4);
      T.rond(S, 5, y(5), 7, C.encre, '#fff'); T.rond(S, 5, m * 9.9, 7, '#fff', C.ocre); ev.pose(5.5, y(5) - 0.34); ea.pose(5.5, m * 9.9 + 0.34);
      var u = 5 - ((t * 2.4) % 9.9), w; T.rond(S, u, y(u), 5, '#fff', LUM);
      info.innerHTML = 'Déviation prévue par ' + (ein ? 'Einstein' : 'Newton') + ', à ' + b(nf(q, 1)) + ' rayon' + (q >= 2 ? 's' : '') + ' du centre du Soleil : ' + b(nf((ein ? 1.75 : 0.875) / q, 2) + ' seconde d\'arc') + '.';
    }
    T.choix(T.boutons(ctl), [[true, 'Einstein'], [false, 'Newton']], true, function (x) { ein = x; F.maj(); }); D.slider(ctl, 'distance de passage', 1, 1.6, 0.1, q, function (x) { return nf(x, 1); }, function (x) { q = x; F.maj(); });
    var F = G.film(host, T.boutons(ctl), S, dessiner, 1e6, 1, 1.4);
  }

  /* ---------- la lentille : chaque direction du ciel est renvoyée vers la source ---------- */
  function Anneau(host) {
    var N = 260, sx = 0.35, sy = 0.1, te = 1, S = R.cad(host, [-2.4, 2.4, -2.4, 2.4], 'Une galaxie bleue vue à travers une galaxie jaune, en arcs ou en anneau.', 340), info = T.infos(host, 'La galaxie bleue est presque alignée. Son image est <b>coupée en deux arcs</b>, un de chaque côté.'), ctl = T.commandes(host), cv = document.createElement('canvas'), im; cv.width = cv.height = N; var g2 = cv.getContext('2d'); im = g2.createImageData(N, N); var ET = []; for (var k = 0; k < 40; k++) ET.push([6 * G.hasard(k + 11) - 3, 6 * G.hasard(k + 77) - 3, 0.4 + 0.6 * G.hasard(k + 33)]);
    function dessiner() {
      var i, j, n = 0, a = im.data; for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
        var x = -2.4 + 4.8 * (i + 0.5) / N, y = 2.4 - 4.8 * (j + 0.5) / N, r2 = x * x + y * y + 1e-6, f = 1 - te * te / r2, X = x * f, Y = y * f, u = X - sx, v = Y - sy, p = 0.8 * u + 0.6 * v, q = -0.6 * u + 0.8 * v, d = Math.sqrt(p * p + 3 * q * q), s = Math.exp(-d * d / 0.03) + 0.45 * Math.exp(-d / 0.13) * (0.75 + 0.25 * Math.cos(2 * Math.atan2(q * 1.7, p) + 14 * d)), l = Math.exp(-Math.sqrt(r2) / 0.2) * 1.3, e = 0;
        for (var m = 0; m < 40; m++) { var h = X - ET[m][0], w = Y - ET[m][1]; h = h * h + w * w; if (h < 0.004) e += ET[m][2] * Math.exp(-h / 0.0009); }
        a[n++] = Math.min(255, 10 + 110 * s + 255 * l + 200 * e); a[n++] = Math.min(255, 14 + 165 * s + 205 * l + 200 * e); a[n++] = Math.min(255, 30 + 255 * s + 120 * l + 210 * e); a[n++] = 255;
      }
      g2.putImageData(im, 0, 0); S.ctx.imageSmoothingEnabled = true; S.ctx.drawImage(cv, 0, 0, S.W, S.H); var d0 = Math.hypot(sx, sy);
      info.innerHTML = te < 0.03 ? 'Sans masse au milieu, on voit la galaxie bleue <b>telle qu\'elle est</b>.' : d0 < 0.06 ? 'L\'alignement est parfait&nbsp;: la lumière arrive de tous les côtés à la fois. <b>C\'est l\'anneau d\'Einstein.</b>' : d0 < 0.6 * te ? 'La galaxie bleue est presque alignée. Son image est <b>coupée en deux arcs</b>, un de chaque côté.' : 'La galaxie bleue est loin de l\'axe. Son image principale est <b>repoussée vers l\'extérieur</b>.';
    }
    var g = T.grille(ctl), c1 = D.slider(g, 'décalage de la galaxie bleue', 0, 1.6, 0.02, 0.36, function (x) { return x < 0.01 ? 'aucun' : nf(x, 2); }, function (x) { sx = 0.96 * x; sy = 0.28 * x; dessiner(); }); D.slider(g, 'masse de la galaxie jaune', 0, 1.4, 0.05, 1, function (x) { return x < 0.03 ? 'aucune' : nf(x * x, 2); }, function (x) { te = x; dessiner(); });
    function vers(x, y) { var r = Math.hypot(x, y); if (r > 1.6) { x *= 1.6 / r; y *= 1.6 / r; r = 1.6; } if (r < 0.05) x = y = 0; sx = x; sy = y; c1.set(Math.hypot(x, y)); dessiner(); } T.glisser(S, function (x, y) { vers(x, y); }, vers); S.cv.style.touchAction = 'none';
    sx = 0.96 * 0.36; sy = 0.28 * 0.36; dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- Pound et Rebka ---------- */
  function Pound(host) {
    var v = 0, G0 = 0.55, VM = 0.8, z = T.duo(host), A = T.cadre(z[0], 1.15, [-2.05, 1.5, -0.55, 4.3], 'Une tour : la source sur un haut-parleur en haut, le compteur en bas.', 210), B = T.cadre(z[1], 0.75, [-2.5, 2.9, -0.28, 1.35], 'Le comptage selon la vitesse de la source.', 390), info = T.infos(host, 'Comptages aux deux extrémités : <b>00</b> et <b>00</b>. Déséquilibre : <b>il faut encore ajuster la vitesse</b>.'), ctl = T.commandes(host);
    T.sous(z[0], 'la tour de Harvard'); T.sous(z[1], 'le comptage'); T.etq(A, 'source', 0.62, 3.72, 's', C.violet); T.etq(A, 'fer et compteur', -0.15, -0.3, null, C.encre); T.etq(A, '22,5 m', -1.12, 2, 'e', C.doux); T.etq(B, 'vitesse de la source', 2.85, -0.16, 'e', C.doux);
    function N(x) { return 1 - 0.75 / (1 + (x - G0) * (x - G0) / 0.35); }
    function dessiner(t) {
      var s = Math.sin(4 * t), y = 3.72 + 0.09 * s + 0.12 * v, k, xs = [], ys = []; T.effacer(A); T.effacer(B); G.rect(A, -0.85, 0.05, 0.55, 4.15, '#F8FAFC', '#94A3B8', 2.4); T.trait(A, -1.05, 0.3, -1.05, 3.7, C.gris, 1.4);
      G.rect(A, -0.32, y, 0.02, y + 0.1, C.violet); R.poly(A, [[-0.5, 4.08], [0.2, 4.08], [0.02, y + 0.1], [-0.32, y + 0.1]], '#CBD5E1'); for (k = 0; k < 4; k++) { var q = 3.5 - ((t * 0.9 + k * 0.85) % 3.1); if (q > 0.55) G.onde(A, -0.15, q, -0.15, q - 0.32 + 0.05 * q / 3.5, 0.07, 3, C.violet, 2); } G.rect(A, -0.55, 0.12, 0.25, 0.32, '#475569');
      T.trait(B, -2.5, 0, 2.9, 0, C.gris, 1.2); T.trait(B, 0, 0, 0, 1.25, '#CBD5E1', 1.3, [3, 4]); for (k = 0; k <= 100; k++) { xs.push(-2.5 + 5.4 * k / 100); ys.push(N(xs[k] + G0)); } T.courbe(B, xs, ys, '#CBD5E1', 2); ys = xs.map(N); T.courbe(B, xs, ys, C.rose, 3.2); T.trait(B, G0, 0, G0, N(G0), C.rose, 1.4, [3, 4]);
      var a = v - VM, c = v + VM, x = v + VM * s; [[a, C.bleu], [c, C.ocre]].forEach(function (o) { T.trait(B, o[0], 0, o[0], N(o[0]), o[1], 5); T.rond(B, o[0], N(o[0]), 6, o[1], '#fff'); }); T.trait(B, v, -0.03, v, 0.07, C.vert, 4); T.rond(B, x, N(x), 4.5, C.encre, '#fff');
      var n1 = Math.round(100 * N(a)), n2 = Math.round(100 * N(c)); info.innerHTML = 'Comptages aux deux extrémités : ' + b(n1) + ' et ' + b(n2) + '. ' + (Math.abs(n1 - n2) < 3 ? 'Équilibre&nbsp;: <b>la vitesse ajoutée mesure le décalage</b>.' : 'Déséquilibre : <b>il faut encore ajuster la vitesse</b>.');
    }
    D.slider(ctl, 'vitesse ajoutée à la source', -0.4, 1.2, 0.05, v, function (x) { return G.signe(x / G0 * 0.74, 2) + ' µm/s'; }, function (x) { v = x; F.maj(); });
    var F = G.film(host, T.boutons(ctl), [A, B], dessiner, 1e6, 1, 0.4);
  }

  /* ---------- trois horloges autour du monde ---------- */
  function Avions(host) {
    var z = T.duo(host), A = R.cad(z[0], [-1.75, 1.75, -1.75, 1.75], 'La Terre vue de dessus le pôle Nord, et deux avions.', 300), B = T.cadre(z[1], 0.85, [-250, 340, -0.3, 4.4], 'Les gains et les pertes de chaque horloge.', 340), info = T.infos(host, 'Après un tour du monde, l\'horloge partie vers l\'est a <b>perdu 00 ns</b>, celle partie vers l\'ouest en a <b>gagné 000</b>.'), ctl = T.commandes(host), W = 1;
    T.sous(z[0], 'vu des étoiles, au-dessus du pôle Nord'); T.sous(z[1], 'écart avec l\'horloge restée au sol, en nanosecondes');
    [['vers l\'est', 4.15, C.rose], ['vers l\'ouest', 1.9, C.bleu]].forEach(function (q) { T.etq(B, q[0], -245, q[1], 's', q[2]); });
    var L = [[-184, 3.55, 'vitesse', '#B8A7D9'], [144, 3.05, 'altitude', '#E9B872'], [-40, 2.5, 'total', C.rose], [96, 1.3, 'vitesse', '#B8A7D9'], [179, 0.8, 'altitude', '#E9B872'], [275, 0.25, 'total', C.bleu]]; L.forEach(function (l) { l.push(T.etq(B, '', 0, l[1], 's', C.encre)); });
    G.film(host, T.boutons(ctl), [A, B], function (t) {
      var u = Math.min(1, t), rot = TAU * 1.6 * u, k; T.effacer(A); T.effacer(B); G.disque(A, 0, 0, 1, '#E6F0F7', '#7FA7C4', 2); for (k = 0; k < 8; k++) T.trait(A, 0, 0, Math.cos(rot + TAU * k / 8), Math.sin(rot + TAU * k / 8), '#C6DAE8', 1.2); G.disque(A, 0, 0, 0.5, null, '#C6DAE8', 1.2);
      [[rot, 1, C.encre], [rot + TAU * u, 1.32, C.rose], [rot - TAU * u, 1.32, C.bleu]].forEach(function (q, n) {
        var a = q[0], x = q[1] * Math.cos(a), y = q[1] * Math.sin(a); if (n) { var xs = [], ys = [], w = n === 1 ? 2.6 : 0.6; for (k = 0; k <= 60; k++) { var c = a * k / 60, r = q[1] + (n === 1 ? 0 : 0.12); xs.push(r * Math.cos(c)); ys.push(r * Math.sin(c)); } T.courbe(A, xs, ys, n === 1 ? '#E9CFDC' : '#BCD3E3', 4); x = xs[60]; y = ys[60]; } R.horloge(A, x, y, 12, t * (n + 1) * 0, 1, q[2]);
      });
      T.trait(B, 0, 0, 0, 4, C.gris, 1.4); L.forEach(function (l) { var v = l[0] * u; G.rect(B, 0, l[1] - 0.17, v, l[1] + 0.17, l[3]); l[4].texte(l[2] + ' ' + (v < 0 ? '−' : '+') + nf(Math.abs(v), 0)); l[4].pose(l[0] < 0 ? 8 : v + 8 > 180 ? -8 : v + 8, l[1], l[0] > 170 ? 'e' : 's'); if (l[0] > 170) l[4].pose(-8, l[1], 'e'); });
      info.innerHTML = u < 1 ? 'L\'avion parti vers l\'est ajoute sa vitesse à celle du sol. L\'autre la retranche.' : 'Après un tour du monde, l\'horloge partie vers l\'est a ' + b('perdu 40 ns') + ', celle partie vers l\'ouest en a ' + b('gagné 275') + '.';
    }, 1.35, 0.14, 1);
  }
  T.poser({ 'ge-regles': Regles, 'ge-orbites': Orbites, 'ge-eclipse': Eclipse, 'ge-anneau': Anneau, 'ge-pound': Pound, 'ge-avions': Avions });
})();
