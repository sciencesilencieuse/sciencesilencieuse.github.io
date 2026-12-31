/* TQC, superfluides : critère de Landau (tq-landau), seau tournant (tq-seau), courant dans un anneau (tq-anneau). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  /* couleur d'un angle, adoucie ; a = amplitude entre 0 et 1 */
  function couleur(d, k, h, a) { for (var q = 0; q < 3; q++) d[k + q] = Math.round(255 * (0.6 + 0.38 * (0.5 + 0.5 * Math.cos(h - q * TAU / 3))) * a + 60 * (1 - a)); d[k + 3] = 255; }

  /* ---------- critère de Landau : p en Å⁻¹, E en kelvins, v en m/s ---------- */
  var U = 0.0764;                                        // E = U v p
  var HX = [0, 0.2, 0.4, 0.6, 0.8, 1, 1.1, 1.2, 1.4, 1.6, 1.8, 1.92, 2, 2.2, 2.4, 2.6, 2.8], HY = [0, 3.7, 7.3, 10.6, 12.9, 13.8, 13.92, 13.7, 12.3, 10.4, 8.95, 8.65, 8.8, 10.9, 14, 16.5, 17.4];
  function helium(p) {
    var i = 0, n = HX.length; while (i < n - 2 && p > HX[i + 1]) i++;
    function m(k) { return k === 0 ? 18.3 : k === n - 1 ? 3 : (HY[k + 1] - HY[k - 1]) / (HX[k + 1] - HX[k - 1]); }
    var h = HX[i + 1] - HX[i], t = (p - HX[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * HY[i] + (t3 - 2 * t2 + t) * h * m(i) + (3 * t2 - 2 * t3) * HY[i + 1] + (t3 - t2) * h * m(i + 1);
  }
  var LIQ = {
    libre: { f: function (p) { return 6.06 * p * p; }, vc: 0, nom: 'atomes libres' },
    gaz: { f: function (p) { var e = 6.06 * p * p; return Math.sqrt(e * (e + 9.63)); }, vc: 100, nom: 'gaz avec répulsion' },
    helium: { f: helium, vc: 0, nom: 'hélium' }
  };
  (function () { var m = 1e9, p; for (p = 0.3; p < 2.8; p += 0.005) m = Math.min(m, helium(p) / (U * p)); LIQ.helium.vc = m; })();
  function Landau(host) {
    var L = LIQ.helium, v0 = 40, v = 40, x = 0, grains = [], reste = 0, i;
    var S = T.cadre(host, 0.52, [-0.12, 2.85, -1.6, 21], 'Courbe des excitations et droite de l\'obstacle.', 600), B = T.cadre(host, 0.2, [0, 10, -1, 1], 'Un obstacle avance dans le liquide.', 600), info = T.infos(host, 'Vitesse : <b>000 m/s</b>. La droite reste sous la courbe : <b>rien ne le freine</b>. Vitesse critique : 000 m/s.'), ctl = T.commandes(host);
    T.etq(S, 'énergie', 0.05, 20.3, 's', C.doux); T.etq(S, 'impulsion', 2.83, -0.95, 'e', C.doux);
    var lab = T.etq(S, '<span class="sym"><i>E</i> = <i>vp</i></span>', 2, 10, 's', C.ocre), fond = []; for (i = 0; i < 90; i++) fond.push([Math.random() * 10, Math.random() * 2 - 1]);
    function dessiner() {
      T.effacer(S); T.trait(S, 0, 0, 2.85, 0, C.gris, 1); T.trait(S, 0, 0, 0, 21, C.gris, 1);
      var g = S.ctx, p, a = null; g.fillStyle = 'rgba(151,14,83,.14)'; g.beginPath(); // zone payable : entre la courbe et la droite
      var dedans = false; for (p = 0; p <= 2.8; p += 0.01) { var c = L.f(p), d = U * v * p; if (d > c + 1e-6 && p > 0) { if (!dedans) { g.moveTo(S.px(p), S.py(c)); dedans = true; a = p; } g.lineTo(S.px(p), S.py(Math.min(d, 24))); } else if (dedans) { retour(a, p); dedans = false; } }
      if (dedans) retour(a, 2.8);
      function retour(u, w) { for (var q = w; q >= u; q -= 0.01) g.lineTo(S.px(q), S.py(Math.min(L.f(q), 24))); g.closePath(); }
      g.fill(); T.trace(S, L.f, 0, 2.8, 260, C.bleu, 2.6);
      T.trait(S, 0, 0, 2.85, U * v * 2.85, C.ocre, 2.4);
      var pl = Math.min(2.15, 18.5 / Math.max(0.1, U * v)); lab.pose(pl + 0.05, U * v * pl - 0.9);
      T.effacer(B); g = B.ctx; g.fillStyle = '#EAF2F8'; g.fillRect(0, 0, B.W, B.H);
      fond.forEach(function (q) { T.rond(B, q[0], q[1], 1.6, '#B9CFE0'); });
      grains.forEach(function (q) { g.globalAlpha = Math.max(0, 1 - q[4] / 1.6); T.fleche(B, q[0], q[1], q[0] + 0.32 * q[2], q[1] + 0.32 * q[3], C.rose, 2, 6); }); g.globalAlpha = 1;
      T.rond(B, x, 0, 13, C.ocre, '#fff');
      info.innerHTML = 'Vitesse : <b>' + nf(v, 0) + ' m/s</b>. ' + (v > L.vc + 0.6 ? 'La droite coupe la courbe : <b>l\'obstacle freine</b>.' : v < 1 ? 'L\'obstacle s\'est arrêté.' : 'La droite reste sous la courbe : <b>rien ne le freine</b>.') + ' Vitesse critique : ' + nf(L.vc, 0) + ' m/s.';
    }
    function pas(dt) {
      x += v * dt * 0.035; if (x > 10.4) x = -0.4;
      if (v > L.vc + 0.5) { v -= dt * (0.55 * (v - L.vc) + 1.2); if (v < L.vc) v = L.vc; reste += dt * (3 + 0.12 * (v - L.vc)); while (reste > 1) { reste--; var a = (Math.random() - 0.5) * 2.2; grains.push([x, 0, Math.cos(a), Math.sin(a), 0]); } }
      grains.forEach(function (q) { q[0] += q[2] * dt * 3.2; q[1] += q[3] * dt * 1.3; q[4] += dt; }); grains = grains.filter(function (q) { return q[4] < 1.6; });
      dessiner();
    }
    function relancer() { v = v0; grains = []; dessiner(); }
    T.choix(T.boutons(ctl), [['libre', 'Atomes libres'], ['gaz', 'Gaz avec répulsion'], ['helium', 'Hélium']], 'helium', function (k) { L = LIQ[k]; relancer(); });
    D.slider(ctl, 'vitesse de lancement (m/s)', 0, 200, 1, v0, function (w) { return nf(w, 0); }, function (w) { v0 = w; relancer(); });
    var b = T.boutons(ctl); D.bouton(b, 'Relancer', relancer); T.animer(host, pas, b); dessiner(); T.suivre([S, B], dessiner);
  }

  /* ---------- seau tournant : tourbillons ponctuels dans un disque, rayon 1 ; w = 2πR²Ω/(h/m) ---------- */
  var SEUIL = [13.8, 16.9, 19.1, 21.3, 23.4, 25.4, 27.1, 29.0, 30.9, 32.5, 34.2, 35.8, 37.5, 39.0, 40.7, 42.2, 43.9, 45.2, 46.7, 48.4, 49.7, 51.4, 52.8, 54.2, 55.7, 57.0, 58.4, 60.0, 61.3, 62.7, 64.3, 65.6, 66.9, 68.4, 69.7, 71.0, 72.3]; // calculés à part, avec ln(R/a) = 13,8
  var TR = 0.2526;                                       // tours par seconde pour w = 1 (hélium, R = 0,1 mm)
  function Seau(host) {
    var w = 14 / TR, V = [], rot = 0, sale = 0, N = 120, im = document.createElement('canvas'); im.width = im.height = N;
    var d = T.duo(host), S = T.cadre(d[0], 1, [-1.16, 1.16, -1.16, 1.16], 'Seau vu de dessus, avec ses tourbillons.', 320), P = T.cadre(d[1], 1, [-0.12, 1.08, -7, 84], 'Vitesse moyenne selon la distance au centre.', 320), info = T.infos(host, 'Le seau fait <b>0,0</b> tours par seconde. <b>Le liquide est immobile.</b> Premier tourbillon à 0,0 tours par seconde.'), ctl = T.commandes(host);
    T.etq(P, 'vitesse', 0.03, 80, 's', C.doux); T.etq(P, 'distance au centre', 1.05, -3.6, 'e', C.doux);
    function cible() { var n = 0; while (n < SEUIL.length && w >= SEUIL[n]) n++; return n; }
    function relaxer(k) {
      while (k--) {
        var n = V.length, i, j, G = [];
        for (i = 0; i < n; i++) {
          var a = V[i], r2 = a[0] * a[0] + a[1] * a[1], gx = a[0] * (2 * w - 2 / (1 - r2)), gy = a[1] * (2 * w - 2 / (1 - r2));
          for (j = 0; j < n; j++) if (j !== i) { var b = V[j], s2 = b[0] * b[0] + b[1] * b[1], q = 1 - 2 * (a[0] * b[0] + a[1] * b[1]) + r2 * s2, X = a[0] - b[0], Y = a[1] - b[1], e = X * X + Y * Y + 1e-5; gx += (2 * s2 * a[0] - 2 * b[0]) / q - 2 * X / e; gy += (2 * s2 * a[1] - 2 * b[1]) / q - 2 * Y / e; }
          G.push([gx, gy]);
        }
        for (i = 0; i < n; i++) { var l = Math.hypot(G[i][0], G[i][1]), h = Math.min(0.0022, 0.012 / (l + 1e-9)); V[i][0] -= h * G[i][0]; V[i][1] -= h * G[i][1]; var r = Math.hypot(V[i][0], V[i][1]); if (r > 0.95) { V[i][0] *= 0.95 / r; V[i][1] *= 0.95 / r; } }
      }
    }
    function peindre() {
      var c = im.getContext('2d'), I = c.createImageData(N, N), i, j, k, n = V.length, W = V.map(function (v) { var r = Math.max(1e-3, v[0] * v[0] + v[1] * v[1]); return [v[0] / r, v[1] / r]; });
      for (j = 0; j < N; j++) for (i = 0; i < N; i++) { var x = 2 * (i + 0.5) / N - 1, y = 1 - 2 * (j + 0.5) / N; if (x * x + y * y > 1.03) continue; var h = 0, a = 1; for (k = 0; k < n; k++) { var X = x - V[k][0], Y = y - V[k][1]; h += Math.atan2(Y, X) - Math.atan2(y - W[k][1], x - W[k][0]); a = Math.min(a, (X * X + Y * Y) / 0.0016); } couleur(I.data, 4 * (j * N + i), h, Math.min(1, a)); }
      c.putImageData(I, 0, 0);
    }
    function dessiner() {
      T.effacer(S); var g = S.ctx, R = Math.abs(S.px(1) - S.px(0)), i; g.save(); g.translate(S.px(0), S.py(0)); g.rotate(-rot);
      g.save(); g.beginPath(); g.arc(0, 0, R, 0, TAU); g.clip(); g.imageSmoothingEnabled = true; g.drawImage(im, -R, -R, 2 * R, 2 * R); g.restore();
      g.strokeStyle = C.encre; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, R + 3, 0, TAU); g.stroke(); g.fillStyle = C.ocre; g.beginPath(); g.arc(R + 3, 0, 6, 0, TAU); g.fill();
      V.forEach(function (v) { g.beginPath(); g.arc(v[0] * R, -v[1] * R, 3.6, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = C.encre; g.lineWidth = 1.2; g.stroke(); }); g.restore();
      T.effacer(P); T.trait(P, 0, 0, 1.05, 0, C.gris, 1); T.trait(P, 0, 0, 0, 84, C.gris, 1); T.trait(P, 0, 0, 1, w, C.doux, 1.6, [6, 5]); T.trait(P, 1, 0, 1, 84, C.pale, 1.5);
      var rs = V.map(function (v) { return Math.hypot(v[0], v[1]); }), xs = [], ys = []; for (i = 1; i <= 100; i++) { var r = i / 100, n = 0; rs.forEach(function (q) { n += 1 / (1 + Math.exp(-(r - q) / 0.018)); }); if (V.length && rs[0] < 0.02 && r < 0.05) continue; xs.push(r); ys.push(Math.min(90, n / r)); } T.courbe(P, xs, ys, C.bleu, 2.6);
    }
    function dire() { var n = V.length; info.innerHTML = 'Le seau fait <b>' + nf(w * TR, 1) + '</b> tours par seconde. ' + (n ? 'Tourbillons : <b>' + n + '</b>.' : '<b>Le liquide est immobile.</b> Premier tourbillon à ' + nf(SEUIL[0] * TR, 1) + ' tours par seconde.'); }
    function ajuster() { var n = cible(); if (V.length < n) { var a = Math.random() * TAU; V.push([0.93 * Math.cos(a), 0.93 * Math.sin(a)]); sale = 150; } else if (V.length > n) { var m = 0; V.forEach(function (v, i) { if (Math.hypot(v[0], v[1]) > Math.hypot(V[m][0], V[m][1])) m = i; }); V.splice(m, 1); sale = 150; } }
    var tic = 0;
    function pas(dt) { rot = (rot + dt * w * 0.045) % TAU; if (++tic % 3 === 0) ajuster(); if (sale > 0) { sale--; relaxer(8); if (tic % 3 === 0 || sale === 0) peindre(); } dessiner(); dire(); }
    D.slider(ctl, 'rotation du seau (tours par seconde)', 0, 18, 0.1, w * TR, function (q) { return nf(q, 1); }, function (q) { w = q / TR; sale = 150; if (T.calme || !an.anime) { for (var i = 0; i < 40 && V.length !== cible(); i++) ajuster(); relaxer(600); peindre(); dessiner(); dire(); } });
    for (var i = 0; i < 40; i++) ajuster(); relaxer(900); peindre(); dessiner(); dire();
    var an = T.animer(host, pas, T.boutons(ctl)); T.suivre([S, P], dessiner);
  }

  /* ---------- anneau : effacer un tour en faisant traverser un tourbillon ---------- */
  function Anneau(host) {
    var A = 0.62, B = 1.22, n = 5, sens = -1, V = [1.72, 0.55], t = 0, pris = false, NX = 190, NY = 150, im = document.createElement('canvas'); im.width = NX; im.height = NY;
    var S = T.cadre(host, 0.79, [-1.9, 1.9, -1.5, 1.5], 'Anneau de superfluide et tourbillon déplaçable.', 460), info = T.infos(host, ['Le tourbillon est dans le liquide. Bord intérieur : <b>−0</b> tours ; bord extérieur : <b>−0</b>. Rien n\'est décidé.', 'Le tourbillon a traversé. Le liquide fait maintenant <b>−0</b> tours : son courant a changé d\'un cran.']), ctl = T.commandes(host);
    var tours = T.etq(S, '', 0, 0, 'c', C.encre);
    function dedans() { var r = Math.hypot(V[0], V[1]); return r < A ? -1 : r > B ? 1 : 0; }
    function peindre() {
      var c = im.getContext('2d'), I = c.createImageData(NX, NY), i, j;
      for (j = 0; j < NY; j++) for (i = 0; i < NX; i++) { var x = -1.9 + 3.8 * (i + 0.5) / NX, y = 1.5 - 3 * (j + 0.5) / NY, r = Math.hypot(x, y); if (r < A || r > B) continue; var X = x - V[0], Y = y - V[1]; couleur(I.data, 4 * (j * NX + i), n * Math.atan2(y, x) + sens * Math.atan2(Y, X), Math.min(1, Math.hypot(X, Y) / 0.1)); }
      c.putImageData(I, 0, 0);
    }
    function total() { return n + (dedans() < 0 ? sens : 0); }
    function dessiner() {
      T.effacer(S); var g = S.ctx, i; g.imageSmoothingEnabled = true; g.drawImage(im, S.px(-1.9), S.py(1.5), S.px(1.9) - S.px(-1.9), S.py(-1.5) - S.py(1.5));
      [A, B].forEach(function (r) { g.strokeStyle = C.encre; g.lineWidth = 3; g.beginPath(); g.arc(S.px(0), S.py(0), Math.abs(S.px(r) - S.px(0)), 0, TAU); g.stroke(); });
      var m = total(); for (i = 0; i < 14; i++) { var r = A + 0.1 + (B - A - 0.2) * ((i * 0.382) % 1), a = i * TAU / 14 + t * 0.16 * m / (r * r); T.rond(S, r * Math.cos(a), r * Math.sin(a), 2.6, C.encre); }
      T.rond(S, V[0], V[1], 11, '#fff', C.rose); g.fillStyle = C.rose; g.font = '600 15px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(sens > 0 ? '+' : '−', S.px(V[0]), S.py(V[1]) + 1);
    }
    function dire() {
      var k = dedans(), m = total(); tours.texte('<b>' + m + '</b> tour' + (Math.abs(m) > 1 ? 's' : ''));
      info.innerHTML = k === 0 ? 'Le tourbillon est dans le liquide. Bord intérieur : <b>' + n + '</b> tours ; bord extérieur : <b>' + (n + sens) + '</b>. Rien n\'est décidé.' : k < 0 ? 'Le tourbillon a traversé. Le liquide fait maintenant <b>' + m + '</b> tour' + (Math.abs(m) > 1 ? 's' : '') + ' : son courant a changé d\'un cran.' : 'Le liquide fait <b>' + m + '</b> tour' + (Math.abs(m) > 1 ? 's' : '') + '. Tant que rien ne traverse, ce nombre ne peut pas bouger.';
    }
    function maj() { peindre(); dessiner(); dire(); }
    function neuf() { V = [1.72, 0.55]; maj(); }
    T.glisser(S, function (x, y) { pris = Math.hypot(x - V[0], y - V[1]) < 0.3; return pris; }, function (x, y) { V = [D.clamp(x, -1.8, 1.8), D.clamp(y, -1.4, 1.4)]; maj(); });
    T.choix(T.boutons(ctl), [[-1, 'Tourbillon −1'], [1, 'Tourbillon +1']], -1, function (s) { if (dedans() < 0) n += sens; sens = s; neuf(); });
    var b = T.boutons(ctl); D.bouton(b, 'Un autre tourbillon', function () { if (dedans() < 0) n += sens; neuf(); }); D.bouton(b, 'Recommencer', function () { n = 5; neuf(); });
    T.animer(host, function (dt) { t += dt; dessiner(); }, b); maj(); T.suivre(S, dessiner);
  }
  T.poser({ 'tq-landau': Landau, 'tq-seau': Seau, 'tq-anneau': Anneau });
})();
