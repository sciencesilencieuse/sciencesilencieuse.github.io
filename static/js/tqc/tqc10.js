/* TQC, partie 10 : Aharonov-Bohm (tq-ab), kinks (tq-kink), vortex (tq-vortex), tresses (tq-tresse). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  function AB(host) {
    var fl = 0, t = 0, S = T.cadre(host, 0.46, [0, 10, -2.3, 2.3], 'Deux fentes, un solénoïde et un écran.', 600), P = T.cadre(host, 0.3, [-10, 10, -0.12, 1.12], 'Intensité sur l\'écran.', 600);
    T.etq(P, 'intensité sur l\'écran', -9.8, 1.02, 's', C.rose); T.etq(S, 'flux', 5, -0.02, 'c', C.encre); var ctl = T.commandes(host), fx = 2.5, a = 0.95, X = 9.6;
    function I(y) { var ph = 1.9 * y + TAU * fl, s = 0.42 * y, e = Math.abs(s) < 1e-6 ? 1 : Math.sin(s) / s; return e * e * Math.pow(Math.cos(ph / 2), 2); }
    function dessiner() {
      T.effacer(S); var g = S.ctx, i, k;
      for (k = 0; k < 2; k++) { // fronts d'onde, déphasés de part et d'autre
        var s = k ? -1 : 1, d = (t * 0.55 + (k ? fl : 0)) % 1;
        for (i = 0; i < 9; i++) { var r = (i + d) * 0.85; if (r < 0.1) continue; g.strokeStyle = k ? 'rgba(160,40,90,' + (0.55 * Math.exp(-r / 6)) + ')' : 'rgba(11,79,124,' + (0.55 * Math.exp(-r / 6)) + ')'; g.lineWidth = 1.6; g.beginPath(); g.arc(S.px(fx), S.py(s * a), Math.abs(S.px(r) - S.px(0)), -1.2, 1.2); g.stroke(); }
      }
      for (i = 0; i < 4; i++) { var x = 0.1 + ((i + (t * 0.55) % 1) * 0.85); if (x < fx - 0.1) T.trait(S, x, -2.1, x, 2.1, C.pale, 2); }
      g.fillStyle = C.encre; [[2.3, 1.15], [0.75, -0.75], [-1.15, -2.3]].forEach(function (q) { g.fillRect(S.px(fx) - 4, S.py(q[0]), 8, S.py(q[1]) - S.py(q[0])); });
      T.trait(S, X, -2.3, X, 2.3, C.encre, 3);
      T.rond(S, 5, 0, 24, fl ? 'hsl(42,90%,' + (88 - 22 * Math.min(1, fl)) + '%)' : '#fff', C.ocre);
      for (i = -40; i <= 40; i++) { var y = i / 40 * 2.2, v = I(y / 2.2 * 10); g.fillStyle = 'rgba(160,40,90,' + v + ')'; g.fillRect(S.px(X) + 3, S.py(y), 12, S.py(-0.06) - S.py(0)); }
      T.effacer(P); T.trait(P, -10, 0, 10, 0, C.gris, 1); T.trace(P, function (y) { var s = 0.42 * y, e = Math.abs(s) < 1e-6 ? 1 : Math.sin(s) / s; return e * e; }, -10, 10, 120, C.gris, 1.2, [5, 4]); T.trace(P, I, -10, 10, 400, C.rose, 2.2);
    }
    D.slider(ctl, 'flux (en quanta <span class="sym"><i>h</i>/<i>q</i></span>)', 0, 2, 0.01, 0, function (v) { return nf(v, 2); }, function (v) { fl = v; dessiner(); });
    T.animer(host, function (dt) { t += dt; dessiner(); }, T.boutons(ctl)); dessiner(); T.suivre([S, P], dessiner);
  }

  function Kink(host) {
    var N = 600, L = 30, dx = 2 * L / N, u = new Float64Array(N + 1), w = new Float64Array(N + 1), mode = 'p', vit = 0.3, t = 0, xs = [], i;
    var S = T.cadre(host, 0.46, [-L * 0.72, L * 0.72, -1.95, 1.95], 'Champ en fonction de la position.', 620), info = T.infos(host), ctl = T.commandes(host);
    T.etq(S, '<span class="sym">+<i>v</i></span>', -21, 1.18, 's', C.doux); T.etq(S, '<span class="sym">−<i>v</i></span>', -21, -1.25, 's', C.doux); for (i = 0; i <= N; i++) xs.push(-L + i * dx);
    // unités où U = (1 − φ²)²/2·½ : φ'' = −φ(1−φ²)·... profil tanh(x/√2)
    function init() {
      var g = 1 / Math.sqrt(1 - vit * vit), i, k = g / Math.SQRT2, x0 = 9; t = 0;
      for (i = 0; i <= N; i++) { var x = xs[i];
        if (mode === 'p') { var a = Math.tanh(k * (x + x0)), b = Math.tanh(k * (x - x0)); u[i] = a - b - 1; w[i] = -vit * k * (1 - a * a) - vit * k * (1 - b * b); }
        else { a = Math.tanh(k * (x + 9)); u[i] = a; w[i] = -vit * k * (1 - a * a); } }
    }
    function pas(dt) {
      var tot = dt * 7, n = Math.ceil(tot / (0.5 * dx)), h = tot / n, k, i, f; t += tot;
      for (k = 0; k < n; k++) {
        for (i = 1; i < N; i++) { f = (u[i + 1] - 2 * u[i] + u[i - 1]) / (dx * dx) + u[i] * (1 - u[i] * u[i]); w[i] += h * f; }
        for (i = 1; i < N; i++) { var b = Math.min(i, N - i) / 60; if (b < 1) w[i] *= 1 - 0.12 * (1 - b) * (1 - b); u[i] += h * w[i]; }
        u[0] = u[1]; u[N] = u[N - 1];
      }
      dessiner();
    }
    function dessiner() {
      T.effacer(S); T.trait(S, -L, 1, L, 1, C.pale, 1.5, [6, 5]); T.trait(S, -L, -1, L, -1, C.pale, 1.5, [6, 5]); T.trait(S, -L, 0, L, 0, C.pale, 1);
      var g = S.ctx, i; g.fillStyle = 'rgba(190,120,20,.22)'; g.beginPath(); g.moveTo(S.px(-L), S.py(-1.9)); for (i = 1; i < N; i++) { var d = (u[i + 1] - u[i - 1]) / (2 * dx), q = 1 - u[i] * u[i], e = 0.5 * w[i] * w[i] + 0.5 * d * d + 0.25 * q * q; g.lineTo(S.px(xs[i]), S.py(-1.9 + 1.1 * e)); } g.lineTo(S.px(L), S.py(-1.9)); g.fill();
      T.courbe(S, xs, u, C.bleu, 2.6);
      var z = 0; for (i = 1; i <= N; i++) if (u[i] * u[i - 1] < 0) { z++; T.rond(S, xs[i], 0, 5, u[i] > 0 ? C.rose : C.vert, '#fff'); }
      info.innerHTML = 'Charge topologique : <b>' + Math.round((u[N - 20] - u[20]) / 2) + '</b>. En ocre, la densité d\'énergie.';
    }
    var b1 = T.boutons(ctl), an; T.choix(b1, [['p', 'Kink et antikink'], ['k', 'Kink seul']], 'p', function (v) { mode = v; init(); an.marche(true); dessiner(); });
    D.slider(ctl, 'vitesse (en <span class="sym"><i>c</i></span>)', 0.1, 0.7, 0.005, vit, function (v) { return nf(v, 3); }, function (v) { vit = v; init(); dessiner(); });
    var b2 = T.boutons(ctl); D.bouton(b2, 'Relancer', function () { init(); an.marche(true); dessiner(); });
    D.bouton(b2, 'Secouer', function () { var c = (Math.random() - 0.5) * 16, s = Math.random() < 0.5 ? 1 : -1; for (var i = 1; i < N; i++) w[i] += 0.9 * s * Math.exp(-(xs[i] - c) * (xs[i] - c) / 3); an.marche(true); });
    init(); an = T.animer(host, pas, b2); for (i = 0; i < 40; i++) pas(1 / 60); dessiner(); T.suivre(S, dessiner);
  }

  function Vortex(host) {
    var V = [[-1.1, 0.2, 1], [1.1, -0.2, -1]], pris = -1, S = T.cadre(host, 0.62, [-3.2, 3.2, -1.98, 1.98], 'Champ de flèches autour de vortex déplaçables.', 560), info = T.infos(host, 'Tours comptés par la boucle : <b>+0</b>. Énergie : <b>00,0</b> (unité <span class="sym"><i>v</i>²</span>).'), ctl = T.commandes(host), B = [0, 0, 1.7], img = document.createElement('canvas'); img.width = 128; img.height = 80;
    function ang(x, y) { var a = 0; V.forEach(function (v) { a += v[2] * Math.atan2(y - v[1], x - v[0]); }); return a; }
    function amp(x, y) { var a = 1; V.forEach(function (v) { var r = Math.hypot(x - v[0], y - v[1]); a *= Math.tanh(r / 0.28); }); return a; }
    function energie() { var e = 0, h = 0.08, x, y; for (x = -3.2; x < 3.2; x += h) for (y = -1.98; y < 1.98; y += h) { var gx = 0, gy = 0; V.forEach(function (v) { var X = x + h / 2 - v[0], Y = y + h / 2 - v[1], r2 = X * X + Y * Y + 0.01; gx += -v[2] * Y / r2; gy += v[2] * X / r2; }); var a = amp(x + h / 2, y + h / 2); e += (gx * gx + gy * gy) * a * a * h * h / 2; } return e; }
    function dessiner() {
      var g = S.ctx, c = img.getContext('2d'), d = c.createImageData(128, 80), i, j, x, y; T.effacer(S);
      for (j = 0; j < 80; j++) for (i = 0; i < 128; i++) { x = -3.2 + 6.4 * (i + 0.5) / 128; y = 1.98 - 3.96 * (j + 0.5) / 80; var h = ang(x, y), a = amp(x, y), k = 4 * (j * 128 + i); for (var q = 0; q < 3; q++) { var s = 0.5 + 0.5 * Math.cos(h - q * TAU / 3); d.data[k + q] = Math.round(255 * (0.62 + 0.36 * s) * a + 70 * (1 - a)); } d.data[k + 3] = 255; }
      c.putImageData(d, 0, 0); g.imageSmoothingEnabled = true; g.drawImage(img, S.px(-3.2), S.py(1.98), S.px(3.2) - S.px(-3.2), S.py(-1.98) - S.py(1.98));
      for (x = -3; x <= 3.01; x += 0.375) for (y = -1.8; y <= 1.81; y += 0.36) { h = ang(x, y); a = 0.15 * amp(x, y); if (a > 0.03) T.fleche(S, x - a * Math.cos(h), y - a * Math.sin(h), x + a * Math.cos(h), y + a * Math.sin(h), 'rgba(30,40,60,.8)', 1.4, 4.5); }
      g.strokeStyle = '#fff'; g.lineWidth = 2.5; g.setLineDash([7, 5]); g.beginPath(); g.arc(S.px(B[0]), S.py(B[1]), Math.abs(S.px(B[2]) - S.px(0)), 0, TAU); g.stroke(); g.setLineDash([]);
      var n = 0; V.forEach(function (v) { T.rond(S, v[0], v[1], 10, v[2] > 0 ? C.rose : C.vert, '#fff'); if (Math.hypot(v[0] - B[0], v[1] - B[1]) < B[2]) n += v[2]; });
      info.innerHTML = 'Tours comptés par la boucle : <b>' + (n > 0 ? '+' : '') + n + '</b>. Énergie : <b>' + nf(energie(), 1) + '</b> (unité <span class="sym"><i>v</i>²</span>).';
    }
    var bt = T.boutons(ctl); T.choix(bt, [['pm', 'Paire (+1, −1)'], ['pp', 'Deux +1'], ['p', 'Un seul']], 'pm', function (m) { V = m === 'pm' ? [[-1.1, 0.2, 1], [1.1, -0.2, -1]] : m === 'pp' ? [[-0.8, 0, 1], [0.8, 0, 1]] : [[0, 0, 1]]; dessiner(); });
    T.glisser(S, function (x, y) { var m = 0.45; pris = -1; V.forEach(function (v, i) { var r = Math.hypot(x - v[0], y - v[1]); if (r < m) { m = r; pris = i; } }); return pris >= 0; }, function (x, y) { if (pris < 0 || !V[pris]) return; V[pris][0] = D.clamp(x, -3, 3); V[pris][1] = D.clamp(y, -1.8, 1.8); if (V.length === 2 && V[0][2] !== V[1][2] && Math.hypot(V[0][0] - V[1][0], V[0][1] - V[1][1]) < 0.22) { V = []; pris = -1; } dessiner(); });
    dessiner(); T.suivre(S, dessiner);
  }

  function Tresse(host) {
    var eta = 1 / 3, n = 0, cible = 0, a = 0, S = null, d = T.duo(host); S = T.cadre(d[0], 1.15, [-1.5, 1.5, -0.35, 3.1], 'Lignes d\'univers de deux particules.', 300); var P = T.cadre(d[1], 1.15, [-1.4, 1.4, -1.5, 1.72], 'Phase accumulée.', 300);
    T.etq(S, 'temps ↑', -1.42, 3, 's', C.doux); T.etq(P, 'phase', 0, 1.55, 'c', C.doux); var info = T.infos(host, 'Échanges : <b>00</b>. Anyon : chaque échange tourne la phase de 000°.'), ctl = T.commandes(host), pas = 0.42;
    function dessiner() {
      T.effacer(S); var g = S.ctx, k, i, tours = Math.max(6, Math.abs(a) / Math.PI), H = 2.9, h = H / tours, m = Math.abs(a) / Math.PI, s = a < 0 ? -1 : 1, seg = [];
      for (i = 0; i < 160; i++) { var z = m * i / 160, z2 = m * (i + 1) / 160; for (k = 0; k < 2; k++) { var p = s * z * Math.PI + k * Math.PI, q = s * z2 * Math.PI + k * Math.PI; seg.push([Math.sin(p), 0.75 * Math.cos(p), z * h + 0.09 * Math.sin(p) * -1, 0.75 * Math.cos(q), z2 * h - 0.09 * Math.sin(q), k ? C.rose : C.bleu]); } }
      seg.sort(function (x, y) { return y[0] - x[0]; }); seg.forEach(function (q) { T.trait(S, q[1], q[2], q[3], q[4], '#fff', 8); T.trait(S, q[1], q[2], q[3], q[4], q[5], 4); });
      for (k = 0; k < 2; k++) { p = a + k * Math.PI; T.rond(S, 0.75 * Math.cos(p), m * h - 0.09 * Math.sin(p), 9, k ? C.rose : C.bleu, '#fff'); }
      T.effacer(P); g = P.ctx; g.strokeStyle = C.gris; g.lineWidth = 1.2; g.beginPath(); g.arc(P.px(0), P.py(0), Math.abs(P.px(1.1) - P.px(0)), 0, TAU); g.stroke();
      for (i = 0; i <= Math.abs(Math.round(cible / Math.PI)); i++) { var f = eta * i * Math.PI * s; T.rond(P, 1.1 * Math.cos(f), 1.1 * Math.sin(f), 3.5, C.ocre); }
      f = eta * a; T.fleche(P, 0, 0, 1.1 * Math.cos(f), 1.1 * Math.sin(f), C.ocre, 3.5, 12);
      var e = Math.round(cible / Math.PI); info.innerHTML = 'Échanges : <b>' + e + '</b>. ' + (Math.abs(eta - Math.round(eta)) < 1e-9 ? (Math.round(eta) % 2 ? 'Fermion : chaque échange change le signe.' : 'Boson : rien ne change jamais.') : 'Anyon : chaque échange tourne la phase de ' + nf(eta * 180, 0) + '°.');
    }
    var b1 = T.boutons(ctl); T.choix(b1, [[0, 'Boson'], [1, 'Fermion'], [1 / 3, 'Anyon 1/3'], [0.5, 'Anyon 1/2']], 1 / 3, function (v) { eta = v; dessiner(); });
    var b2 = T.boutons(ctl), en = false;
    function va() { if (en) return; en = true; var der = 0; requestAnimationFrame(function f(ts) { var dt = der ? Math.min(0.05, (ts - der) / 1000) : 0; der = ts; var dd = cible - a, v = 3.4 * dt; if (Math.abs(dd) <= v || T.calme) { a = cible; en = false; } else a += dd > 0 ? v : -v; dessiner(); if (en) requestAnimationFrame(f); }); }
    D.bouton(b2, 'Échanger ↺', function () { if (cible < 9 * Math.PI) cible += Math.PI; va(); }); D.bouton(b2, 'Échanger ↻', function () { if (cible > -9 * Math.PI) cible -= Math.PI; va(); }); D.bouton(b2, 'Effacer', function () { a = cible = 0; dessiner(); });
    a = cible = 2 * Math.PI; dessiner(); T.suivre([S, P], dessiner);
  }
  T.poser({ 'tq-ab': AB, 'tq-kink': Kink, 'tq-vortex': Vortex, 'tq-tresse': Tresse });
})();
