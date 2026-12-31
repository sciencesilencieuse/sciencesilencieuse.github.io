/* TQC, partie 18 : trou d'échange (tq-trou), cohésion du jellium (tq-cohesion), oscillations de Friedel (tq-friedel),
   plasmon (tq-plasmon), réflexion de la lumière par un métal (tq-miroir). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  function Trou(host) {
    var q = T.duo(host), S = T.cadre(q[0], 1, [-9, 9, -9, 9], 'Photos superposées des électrons autour de l\'un d\'eux.', 300), P = T.cadre(q[1], 1, [0, 9, -0.16, 1.3], 'Densité selon la distance.', 300), info = T.infos(host, 'Photos : <b>000</b>. Près du centre, aucun électron de même spin.'), ctl = T.commandes(host), n = 0, B = new Float64Array(18), O = new Float64Array(18), vu = 'haut';
    function g(x) { if (x < 0.05) return x * x / 5; var j = (Math.sin(x) - x * Math.cos(x)) / (x * x * x); return 1 - 9 * j * j; }
    T.etq(P, 'même spin', 6.3, 0.72, 'c', C.bleu); T.etq(P, 'spin opposé', 2.3, 1.17, 'c', C.ocre); T.etq(P, 'distance <span class="sym"><i>p</i><sub>F</sub><i>r</i></span>', 8.8, -0.09, 'e', C.doux);
    function points(k) {
      var c = S.ctx, i; for (i = 0; i < k; i++) { var x = (Math.random() * 2 - 1) * 9, y = (Math.random() * 2 - 1) * 9, r = Math.hypot(x, y), up = Math.random() < 0.5; if (up && Math.random() > g(r)) continue; if (r < 9) (up ? B : O)[(r * 2) | 0]++; if (vu === 'deux' || (vu === 'haut') === up) { c.fillStyle = up ? 'rgba(11,79,124,.55)' : 'rgba(184,104,10,.42)'; c.beginPath(); c.arc(S.px(x), S.py(y), 1.3, 0, TAU); c.fill(); } }
      n += k; T.rond(S, 0, 0, 5, C.rose, '#fff');
    }
    function graphe() {
      T.effacer(P); T.trait(P, 0, 0, 9, 0, C.gris, 1.2); T.trait(P, 0, 1, 9, 1, C.pale, 1); for (var i = 0; i < 18; i++) { var a = n / 2 * Math.PI * (Math.pow((i + 1) / 2, 2) - i * i / 4) / 324; if (a < 1) continue; P.ctx.fillStyle = 'rgba(11,79,124,.28)'; var h = B[i] / a; P.ctx.fillRect(P.px(i / 2) + 1, P.py(h), P.px(0.5) - P.px(0) - 2, P.py(0) - P.py(h)); T.rond(P, i / 2 + 0.25, O[i] / a, 2.6, C.ocre); } T.trace(P, g, 0, 9, 160, C.bleu, 2.6);
      info.innerHTML = 'Photos : <b>' + nf(n / 40, 0) + '</b>. Près du centre, aucun électron de même spin.';
    }
    function reset() { T.effacer(S); n = 0; B.fill(0); O.fill(0); points(1200); graphe(); }
    var b = T.boutons(ctl); T.choix(b, [['deux', 'Les deux'], ['haut', 'Même spin'], ['bas', 'Spin opposé']], 'haut', function (v) { vu = v; reset(); });
    T.animer(host, function () { if (n < 20000) { points(40); graphe(); } }, b); reset(); T.suivre([S, P], reset);
  }

  function Cohesion(host) {
    var rs = 2, S = T.cadre(host, 0.56, [0.6, 9, -2, 3.2], 'Énergie par électron selon la densité.', 600), info = T.infos(host, 'Énergie : <b>−0,00 eV</b> par électron. Trop serré : les électrons, confinés, veulent s\'étaler.'), ctl = T.commandes(host), Ry = 13.606;
    function E(x) { return Ry * (2.21 / (x * x) - 0.916 / x); }
    [2, 4, 6, 8].forEach(function (x) { T.etq(S, String(x), x, -1.8, 'c', C.doux); }); T.etq(S, '<span class="sym"><i>r</i><sub><i>s</i></sub></span>', 8.8, -1.8, 'c', C.doux); T.etq(S, 'énergie par électron (eV)', 0.75, 2.98, 's', C.doux); T.etq(S, 'serré', 1.15, -1.8, 'c', C.gris); T.etq(S, 'cinétique', 5.9, 1.25, 'c', C.ocre); T.etq(S, 'échange', 7.9, -1.2, 'c', C.vert);
    var M = [['Al', 2.07], ['Cu', 2.67], ['Li', 3.25], ['Na', 3.93], ['K', 4.86], ['Cs', 5.62]]; M.forEach(function (m) { T.etq(S, m[0], m[1], 0.28, 'c', C.violet); });
    function dessiner() {
      T.effacer(S); [-1, 1, 2, 3].forEach(function (y) { T.trait(S, 0.6, y, 9, y, C.pale, 1); }); T.trait(S, 0.6, 0, 9, 0, C.gris, 1.3); M.forEach(function (m) { T.trait(S, m[1], -0.1, m[1], 0.1, C.violet, 2); });
      T.trace(S, function (x) { return Math.min(4, Ry * 2.21 / (x * x)); }, 0.6, 9, 200, C.ocre, 1.6, [6, 5]); T.trace(S, function (x) { return Math.max(-3, -Ry * 0.916 / x); }, 0.6, 9, 200, C.vert, 1.6, [6, 5]); T.trace(S, function (x) { return Math.min(4, E(x)); }, 0.6, 9, 300, C.rose, 3); T.rond(S, rs, Math.min(3.1, E(rs)), 7, C.rose, '#fff');
      var f = Ry * (2 * 2.21 / (rs * rs * rs) - 0.916 / (rs * rs)); if (Math.abs(f) > 0.004) T.fleche(S, rs, Math.min(3.1, E(rs)), rs + D.clamp(f * 1.2, -1.2, 1.2) + (f > 0 ? 0.25 : -0.25), Math.min(3.1, E(rs)), C.encre, 2.5, 9);
      info.innerHTML = 'Énergie : <b>' + nf(E(rs), 2) + ' eV</b> par électron. ' + (Math.abs(rs - 4.83) < 0.12 ? '<b>Équilibre.</b>' : rs < 4.83 ? 'Trop serré : les électrons, confinés, veulent s\'étaler.' : 'Trop étalé : l\'échange resserre tout.');
    }
    D.slider(ctl, 'espace par électron r_s'.replace('r_s', '<span class="sym"><i>r</i><sub><i>s</i></sub></span>'), 1.6, 8.8, 0.01, rs, function (v) { return nf(v, 2); }, function (v) { rs = v; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  function Friedel(host) {
    // densité autour d'une charge : n(r) = 1/(2π² r) ∫ q sin(qr) (1 - 1/ε(q)) dq ; q en 1/Å
    var rs = 2.67, X = 14, N = 280, S = T.cadre(host, 0.62, [-X, X, -0.62 * X, 0.62 * X], 'Rides de densité autour d\'une charge.', 520), P = T.cadre(host, 0.34, [0, X, -1.25, 1.25], 'Densité multipliée par le cube de la distance.', 520), info = T.infos(host, 'Une ride tous les <b>00,00 Å</b> : la moitié de la longueur d\'onde des électrons de surface.'), ctl = T.commandes(host), tab = new Float64Array(N + 1), im = document.createElement('canvas'), kF; im.width = 280; im.height = 174;
    T.etq(P, '<span class="sym"><i>r</i>³</span> × densité', 0.3, 1.02, 's', C.doux); T.etq(P, '14 Å', X - 0.15, -1.02, 'e', C.doux);
    function F(x) { if (x < 1e-3) return 2; var d = Math.abs(1 - x); return d < 1e-9 ? 1 : 1 + (1 - x * x) / (2 * x) * Math.log((1 + x) / d); }
    function calc() {
      kF = 1.9192 / (rs * 0.5292); var qt2 = 4 * kF / (Math.PI * 0.5292), Q = 9 * kF, n = 3000, dq = Q / n, w = new Float64Array(n), i, j; for (i = 0; i < n; i++) { var q = (i + 0.5) * dq, u = qt2 / (q * q) * F(q / (2 * kF)) / 2; w[i] = q * u / (1 + u) * Math.exp(-Math.pow(q / (4 * kF), 4)); }
      var mx = 0; for (j = 0; j <= N; j++) { var r = X * j / N, s = 0; for (i = 0; i < n; i++) s += w[i] * Math.sin((i + 0.5) * dq * r); tab[j] = r * r * s; if (r > 5 && Math.abs(tab[j]) > mx) mx = Math.abs(tab[j]); } for (j = 0; j <= N; j++) tab[j] /= mx * 1.15;
      var g = im.getContext('2d'), I = g.createImageData(280, 174), k = 0; for (j = 0; j < 174; j++) for (i = 0; i < 280; i++) { var rr = X * Math.hypot((i + 0.5) / 140 - 1, ((j + 0.5) / 87 - 1) * 0.62), t = rr / X * N, a = Math.min(N - 1, t | 0), v = t > N ? 0 : tab[a] + (tab[a + 1] - tab[a]) * (t - a), z = D.clamp(v, -1, 1) * (t > N ? 0 : 1); I.data[k++] = z > 0 ? 255 - 244 * z : 255 + 71 * z; I.data[k++] = z > 0 ? 255 - 176 * z : 255 + 151 * z; I.data[k++] = z > 0 ? 255 - 131 * z : 255 + 245 * z; I.data[k++] = 255; } g.putImageData(I, 0, 0);
    }
    function dessiner() {
      T.effacer(S); S.ctx.imageSmoothingEnabled = true; S.ctx.drawImage(im, 0, 0, S.W, S.H); T.rond(S, 0, 0, 6, C.rose, '#fff'); T.effacer(P); T.trait(P, 0, 0, X, 0, C.gris, 1.2); var xs = [], ys = [], L = Math.PI / kF; for (var j = 0; j <= N; j++) { xs.push(X * j / N); ys.push(D.clamp(tab[j], -1.25, 1.25)); } T.courbe(P, xs, ys, C.bleu, 2.4);
      info.innerHTML = 'Une ride tous les <b>' + nf(L, 2) + ' Å</b> : la moitié de la longueur d\'onde des électrons de surface.';
    }
    D.slider(ctl, 'espace par électron <span class="sym"><i>r</i><sub><i>s</i></sub></span>', 1.8, 6, 0.05, rs, function (v) { return nf(v, 2) + (Math.abs(v - 2.67) < 0.03 ? ' (cuivre)' : Math.abs(v - 3.93) < 0.03 ? ' (sodium)' : ''); }, function (v) { rs = v; calc(); dessiner(); }); calc(); dessiner(); T.suivre([S, P], dessiner);
  }

  function Plasmon(host) {
    var x = 0.32, vx = 0, n = 1, S = T.cadre(host, 0.44, [-1.7, 1.7, -0.62, 0.876], 'Mer d\'électrons qui oscille dans une gelée positive.', 600), info = T.infos(host, 'Énergie d\'un plasmon : <b>00,0 eV</b> (aluminium).'), ctl = T.commandes(host), E = [], pris = false, hx = [];
    for (var i = 0; i < 240; i++) E.push([(Math.random() * 2 - 1) * 1.15, (Math.random() * 2 - 1) * 0.5, T.gauss() * 0.10, T.gauss() * 0.10]);
    T.etq(S, 'position de la mer', -1.62, 0.8, 's', C.doux);
    function dessiner() {
      T.effacer(S); var g = S.ctx; g.fillStyle = 'rgba(151,14,83,.13)'; g.fillRect(S.px(-1.15), S.py(0.5), S.px(1.15) - S.px(-1.15), S.py(-0.5) - S.py(0.5)); var m = Math.round(240 * Math.min(1, n / 1.6)); g.fillStyle = C.bleu; for (var i = 0; i < m; i++) { g.beginPath(); g.arc(S.px(E[i][0] + x), S.py(E[i][1]), 2.4, 0, TAU); g.fill(); }
      if (Math.abs(x) > 0.02) for (var k = -1; k <= 1; k++) T.fleche(S, x > 0 ? -0.9 : 0.9, 0.3 * k, (x > 0 ? -0.9 : 0.9) + 2.4 * x * n, 0.3 * k, C.rose, 2, 9);
      if (hx.length > 1) { var xs = [], ys = []; for (i = 0; i < hx.length; i++) { xs.push(1.65 - (hx.length - 1 - i) * 0.011); ys.push(0.7 + 0.3 * hx[i]); } T.courbe(S, xs, ys, C.ocre, 2); }
      info.innerHTML = 'Énergie d\'un plasmon : <b>' + nf(15.8 * Math.sqrt(n), 1) + ' eV</b>' + (Math.abs(n - 1) < 0.03 ? ' (aluminium).' : Math.abs(n - 0.14) < 0.012 ? ' (sodium).' : '.');
    }
    D.slider(ctl, 'densité (aluminium = 1)', 0.05, 1.6, 0.01, n, function (v) { return nf(v, 2); }, function (v) { n = v; dessiner(); });
    var b = T.boutons(ctl); D.bouton(b, 'Écarter et lâcher', function () { x = 0.42; vx = 0; hx = []; an.marche(true); });
    var an = T.animer(host, function (dt) { if (!pris) { var w2 = 30 * n, h = dt / 4; for (var s = 0; s < 4; s++) { vx -= w2 * x * h; x += vx * h; } } E.forEach(function (e) { e[0] += e[2] * dt; e[1] += e[3] * dt; if (Math.abs(e[0]) > 1.15) { e[0] = D.clamp(e[0], -1.15, 1.15); e[2] *= -1; } if (Math.abs(e[1]) > 0.5) { e[1] = D.clamp(e[1], -0.5, 0.5); e[3] *= -1; } }); hx.push(x); if (hx.length > 190) hx.shift(); dessiner(); }, b);
    T.glisser(S, function () { pris = true; an.marche(true); }, function (X) { x = D.clamp(X * 0.6, -0.5, 0.5); vx = 0; }, function () { pris = false; }); dessiner(); T.suivre(S, dessiner);
  }

  function Miroir(host) {
    var wp = 5.9, w = 2.3, t = 0, S = T.cadre(host, 0.44, [-6, 6, -2.64, 2.64], 'Onde lumineuse arrivant sur un métal.', 600), info = T.infos(host, 'Lumière renvoyée : <b>000 %</b>. Ultraviolet extrême : le métal est <b>transparent</b>.'), ctl = T.commandes(host);
    T.etq(S, 'vide', -5.8, 2.35, 's', C.doux); T.etq(S, 'métal', 5.8, 2.35, 'e', C.encre);
    function coul() { if (w < 1.65) return '#8E1B1B'; if (w > 3.26) return C.violet; var l = 1239.84 / w, h = l > 645 ? 0 : l > 580 ? 50 * (645 - l) / 65 : l > 500 ? 50 + 80 * (580 - l) / 80 : l > 440 ? 130 + 105 * (500 - l) / 60 : 235 + 40 * (440 - l) / 60; return 'hsl(' + nf(h, 0) + ',85%,42%)'; }
    function dessiner() {
      T.effacer(S); var g = S.ctx, e = 1 - wp * wp / (w * w), k = Math.min(9, 0.9 * w + 0.6), om = 3.2, r, ti, xs = [], ys = [], xi = [], yi = [], i; g.fillStyle = 'rgba(100,116,139,.22)'; g.fillRect(S.px(0), 0, S.W, S.H); T.trait(S, -6, 0, 6, 0, C.gris, 1);
      // n = a (réel, transparent) ou i a (évanescent) ; r = (1 - n)/(1 + n), t = 2/(1 + n), complexes
      var tr = e > 0, a = Math.sqrt(Math.abs(e)); if (tr) { r = [(1 - a) / (1 + a), 0]; ti = [2 / (1 + a), 0]; } else { var d = 1 + a * a; r = [(1 - a * a) / d, -2 * a / d]; ti = [2 / d, -2 * a / d]; }
      function re(z, p) { return z[0] * Math.cos(p) - z[1] * Math.sin(p); }
      for (i = 0; i <= 500; i++) { var x = -6 + 12 * i / 500, y; if (x < 0) { xi.push(x); yi.push(Math.cos(k * x - om * t)); y = Math.cos(k * x - om * t) + re(r, -k * x - om * t); } else y = tr ? ti[0] * Math.cos(k * a * x - om * t) : re(ti, -om * t) * Math.exp(-k * a * x); xs.push(x); ys.push(y); }
      T.courbe(S, xi, yi, C.gris, 1.3, [5, 4]); T.courbe(S, xs, ys, coul(), 3); var R = r[0] * r[0] + r[1] * r[1];
      info.innerHTML = 'Lumière renvoyée : <b>' + nf(100 * R, R < 0.1 ? 1 : 0) + ' %</b>. ' + (w < 1.65 ? 'Infrarouge' : w < 3.27 ? 'Lumière <b>visible</b>' : w < 12 ? 'Ultraviolet' : 'Ultraviolet extrême') + (tr ? ' : le métal est <b>transparent</b>.' : ' : le métal est un <b>miroir</b>.');
    }
    D.slider(ctl, 'énergie des photons', 0.8, 20, 0.05, w, function (v) { return nf(v, 1) + ' eV'; }, function (v) { w = v; dessiner(); });
    var b = T.boutons(ctl); T.choix(b, [[5.9, 'Sodium'], [15.8, 'Aluminium']], wp, function (v) { wp = v; dessiner(); });
    T.animer(host, function (dt) { t += dt; dessiner(); }, b); dessiner(); T.suivre(S, dessiner);
  }
  T.poser({ 'tq-trou': Trou, 'tq-cohesion': Cohesion, 'tq-friedel': Friedel, 'tq-plasmon': Plasmon, 'tq-miroir': Miroir });
})();
