/* TQC, supraconducteurs : sillage dans le réseau (tq-sillage), paires et pelures de Fermi (tq-pelure), flèches d'Anderson (tq-fleches),
   Meissner (tq-meissner), Josephson (tq-josephson). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  /* ---------- sillage : ions sur ressorts, électron rapide ---------- */
  function Sillage(host) {
    var M = 1, ions = [], xe = -1.5, i, NX = 15, vit = 7, xs = [], ref = [], q = [];
    var S = T.cadre(host, 0.36, [-0.7, 14.7, -2.6, 2.6], 'Réseau d\'ions traversé par des électrons.', 640), P = T.cadre(host, 0.17, [-0.7, 14.7, -0.4, 1.75], 'Charge positive accumulée le long de la ligne.', 640), ctl = T.commandes(host);
    T.etq(P, 'charge positive en trop', -0.55, 1.55, 's', C.rose);
    for (i = 0; i < NX; i++) [-1.5, -0.5, 0.5, 1.5].forEach(function (y) { ions.push({ x: i, y: y, a: 0, b: 0, u: 0, v: 0 }); });
    for (i = 0; i <= 150; i++) xs.push(-0.5 + 15 * i / 150);
    function dens(x) { var s = 0; ions.forEach(function (o) { var X = x - o.x - o.a, Y = o.y + o.b; s += Math.exp(-(X * X + Y * Y) / 0.4); }); return s; }
    ref = xs.map(dens);
    var x2 = -9;
    function pas(dt) {
      var n = 3, h = dt / n; while (n--) {
        xe += vit * h; if (xe > 27) { xe = -1.5; }
        ions.forEach(function (o) { var X = xe - o.x - o.a, Y = -o.y - o.b, r2 = X * X + Y * Y + 0.35, f = xe < 16 ? 3.4 / (r2 * Math.sqrt(r2)) : 0; o.u += h * (f * X - 7 * o.a - 0.9 * o.u * 1) / M; o.v += h * (f * Y - 7 * o.b - 0.9 * o.v) / M; o.a += h * o.u; o.b += h * o.v; });
      }
      dessiner();
    }
    function dessiner() {
      T.effacer(S); T.trait(S, -0.7, 0, 14.7, 0, C.pale, 1.5, [5, 5]);
      ions.forEach(function (o) { T.rond(S, o.x + o.a, o.y + o.b, 7.5, '#D9A6BE', '#fff'); });
      q = xs.map(function (x, i) { return 1.3 * (dens(x) - ref[i]); });
      // maximum du sillage, derrière le premier électron
      var m = 0, k = -1; q.forEach(function (v, i) { if (xs[i] < xe - 1 && xs[i] > 0.4 && xs[i] < 14 && v > m) { m = v; k = i; } });
      var but = k >= 0 && m > 0.12 ? xs[k] : -9; x2 = but < 0 ? -9 : x2 < 0 ? but : x2 + 0.18 * (but - x2);
      if (xe < 15) { T.rond(S, xe, 0, 8, C.bleu, '#fff'); T.fleche(S, xe + 0.3, 0, xe + 1.2, 0, C.bleu, 2.4, 8); }
      if (x2 > 0) T.rond(S, x2, 0, 8, C.vert, '#fff');
      T.effacer(P); T.trait(P, -0.7, 0, 14.7, 0, C.gris, 1); var g = P.ctx; g.fillStyle = 'rgba(151,14,83,.16)'; g.beginPath(); g.moveTo(P.px(xs[0]), P.py(0)); q.forEach(function (v, i) { g.lineTo(P.px(xs[i]), P.py(D.clamp(v, -0.3, 1.2))); }); g.lineTo(P.px(xs[150]), P.py(0)); g.fill();
      T.courbe(P, xs, q.map(function (v) { return D.clamp(v, -0.3, 1.2); }), C.rose, 2); if (xe < 15) T.rond(P, xe, 0, 4, C.bleu); if (x2 > 0) T.rond(P, x2, 0, 4, C.vert);
    }
    D.slider(ctl, 'masse des ions', 0.4, 4, 0.1, 1, function (v) { return nf(v, 1); }, function (v) { M = v; });
    T.animer(host, pas, T.boutons(ctl)); for (i = 0; i < 80; i++) pas(1 / 60); T.suivre([S, P], dessiner);
  }

  /* ---------- deux pelures de Fermi décalées ---------- */
  function Pelure(host) {
    var e = 0.09, P = 0, N = 300, H = 210, im = document.createElement('canvas'), ok = [], paire = null, tps = 0; im.width = N; im.height = H;
    var S = T.cadre(host, 0.7, [-1.75, 1.75, -1.225, 1.225], 'Deux pelures de Fermi décalées et leur intersection.', 480), info = T.infos(host, 'États accessibles à la paire : <b>00,0 %</b> de la pelure.'), ctl = T.commandes(host), part = 1;
    function calcul() {
      var c = im.getContext('2d'), I = c.createImageData(N, H), i, j, k, a = 0, b = 0; ok = [];
      for (j = 0; j < H; j++) for (i = 0; i < N; i++) {
        var x = -1.75 + 3.5 * (i + 0.5) / N, y = 1.225 - 2.45 * (j + 0.5) / H, r1 = Math.hypot(x + P / 2, y), r2 = Math.hypot(x - P / 2, y), d1 = r1 > 1 && r1 < 1 + e, d2 = r2 > 1 && r2 < 1 + e; k = 4 * (j * N + i);
        var v = d1 && d2 ? [151, 14, 83, 255] : d1 ? [120, 165, 200, 170] : d2 ? [120, 180, 170, 170] : r1 < 1 && r2 < 1 ? [226, 232, 240, 255] : r1 < 1 || r2 < 1 ? [240, 244, 248, 255] : [0, 0, 0, 0];
        for (var q = 0; q < 4; q++) I.data[k + q] = v[q];
        if (d1 && d2) ok.push([x, y]);
      }
      c.putImageData(I, 0, 0);
      // à trois dimensions : volume de l'intersection rapporté à celui d'une pelure (axe de révolution : P)
      for (var x3 = -1.2; x3 < 1.2; x3 += 0.004) for (var y3 = 0.002; y3 < 1.2; y3 += 0.004) { var u = Math.hypot(x3 + P / 2, y3), w = Math.hypot(x3 - P / 2, y3); if (u > 1 && u < 1 + e && w > 1 && w < 1 + e) a += y3; }
      b = (2 / 3) * (Math.pow(1 + e, 3) - 1) / (0.004 * 0.004); part = Math.min(1, a / b);
      saut(); info.innerHTML = 'États accessibles à la paire : <b>' + nf(100 * part, part < 0.1 ? 1 : 0) + ' %</b> de la pelure.';
    }
    function saut() { paire = ok.length ? ok[Math.floor(Math.random() * ok.length)] : null; }
    function dessiner() {
      T.effacer(S); var g = S.ctx; g.imageSmoothingEnabled = true; g.drawImage(im, S.px(-1.75), S.py(1.225), S.px(1.75) - S.px(-1.75), S.py(-1.225) - S.py(1.225));
      if (paire) { // premier électron : centre −P/2 ; second : centre +P/2, impulsion opposée
        var x = paire[0], y = paire[1]; T.fleche(S, -P / 2, 0, x, y, C.bleu, 2.6, 9); T.fleche(S, P / 2, 0, -x, -y, C.vert, 2.6, 9); T.rond(S, x, y, 6, C.bleu, '#fff'); T.rond(S, -x, -y, 6, C.vert, '#fff');
      }
      T.rond(S, -P / 2, 0, 3, C.bleu); T.rond(S, P / 2, 0, 3, C.vert);
    }
    D.slider(ctl, 'impulsion totale (en <span class="sym"><i>p</i><sub>F</sub></span>)', 0, 0.8, 0.01, 0, function (v) { return nf(v, 2); }, function (v) { P = v; calcul(); dessiner(); });
    calcul(); T.animer(host, function (dt) { tps += dt; if (tps > 0.45) { tps = 0; saut(); dessiner(); } }, T.boutons(ctl)); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- flèches d'Anderson, accord avec elles-mêmes ; énergies en unités de ħω_D ---------- */
  function th(x) { return x > 20 ? 1 : Math.tanh(x); }
  function second(la, d, Te) { var n = 400, h = 1 / n, s = 0; for (var i = 0; i < n; i++) { var x = (i + 0.5) * h, E = Math.sqrt(x * x + d * d); s += h * th(E / (2 * Te)) / E; } return la * d * s; }
  function gap(la, Te) { var a = 1e-4, b = 3; if (second(la, a, Te) < a) return 0; for (var i = 0; i < 40; i++) { var m = (a + b) / 2; if (second(la, m, Te) > m) a = m; else b = m; } return a; }
  function Fleches(host) {
    var la = 0.6, Te = 0.01, d = 0.02, N = 25, Tc = 0, X = 1.35, etroit = host.clientWidth < 480, S = T.cadre(host, etroit ? 0.34 : 0.2, [-X - 0.05, X + 0.05, -0.29, 0.25], 'Rangée de flèches autour de la surface de Fermi.', 640), P = T.cadre(host, etroit ? 0.6 : 0.36, [-X - 0.05, X + 0.05, etroit ? -0.24 : -0.16, 1.45], 'Énergie d\'un électron isolé.', 640), info = T.infos(host, '<span class="sym">Δ</span> = <b>0,000</b> <span class="sym"><i>ħω</i><sub>D</sub></span>. <b>Plus d\'accord possible</b> : le métal est redevenu ordinaire. Température critique : 0,000 ; rapport <span class="sym">2Δ(0)/<i>k</i><sub>B</sub><i>T</i><sub><i>c</i></sub></span> = <b>0,00</b>.'), ctl = T.commandes(host);
    T.etq(S, 'places occupées', -X, -0.245, 's', C.doux); T.etq(S, 'places vides', X, -0.245, 'e', C.doux); T.etq(P, 'énergie <span class="sym"><i>E</i></span>', 0.03, 1.38, 's', C.doux); T.etq(P, '<span class="sym"><i>ξ</i></span>, énergie depuis la surface de Fermi', X, etroit ? -0.12 : -0.085, 'e', C.doux); var ld = T.etq(P, '<span class="sym">Δ</span>', 0.05, 0.1, 's', C.rose);
    function critique() { var a = 0.001, b = 1.5; for (var i = 0; i < 30; i++) { var m = (a + b) / 2; if (gap(la, m) > 0) a = m; else b = m; } Tc = a; }
    function dessiner() {
      T.effacer(S); T.trait(S, 0, -0.29, 0, 0.25, C.pale, 1.5, [5, 4]);
      for (var i = 0; i < N; i++) { var x = -1.3 + 2.6 * i / (N - 1), E = Math.sqrt(x * x + d * d) || 1e-6, l = th(E / (2 * Te)), h = Math.abs(S.py(0.15) - S.py(0)) / Math.abs(S.px(1) - S.px(0)), cx = l * h * d / E, cy = -l * 0.15 * x / E; T.fleche(S, x - cx / 2, -cy / 2 * 1.5, x + cx, cy, 'hsl(' + (205 + 125 * d / E) + ',72%,38%)', 2.6, 8); }
      T.effacer(P); T.trait(P, -X, 0, X, 0, C.gris, 1); T.trait(P, 0, 0, 0, 1.45, C.gris, 1);
      if (d > 0.01) { var g = P.ctx; g.fillStyle = 'rgba(151,14,83,.10)'; g.fillRect(P.px(-X), P.py(d), P.px(X) - P.px(-X), P.py(0) - P.py(d)); }
      T.trace(P, Math.abs, -1.3, 1.3, 200, C.gris, 1.6, [6, 5]); T.trace(P, function (x) { return Math.sqrt(x * x + d * d); }, -1.3, 1.3, 260, C.bleu, 2.8); ld.pose(0.04, Math.max(0.09, d / 2)); ld.voir(d > 0.06);
      info.innerHTML = '<span class="sym">Δ</span> = <b>' + nf(d, 3) + '</b> <span class="sym"><i>ħω</i><sub>D</sub></span>. ' + (Te < Tc ? 'Les flèches se tiennent.' : '<b>Plus d\'accord possible</b> : le métal est redevenu ordinaire.') + ' Température critique : ' + nf(Tc, 3) + ' ; rapport <span class="sym">2Δ(0)/<i>k</i><sub>B</sub><i>T</i><sub><i>c</i></sub></span> = <b>' + nf(2 * gap(la, 0.002) / Tc, 2) + '</b>.';
    }
    D.slider(ctl, 'attraction <span class="sym"><i>λ</i></span>', 0.25, 0.8, 0.01, la, function (v) { return nf(v, 2); }, function (v) { la = v; critique(); if (T.calme) d = gap(la, Te); dessiner(); });
    D.slider(ctl, 'température (en <span class="sym"><i>ħω</i><sub>D</sub>/<i>k</i><sub>B</sub></span>)', 0.005, 0.4, 0.005, 0.01, function (v) { return nf(v, 3); }, function (v) { Te = v; if (T.calme) d = gap(la, Te); dessiner(); });
    critique(); if (T.calme) d = gap(la, Te);
    T.animer(host, function (dt) { var s = Math.max(second(la, d, Te), 0) - d; d += 5 * dt * s; if (d < 0.004) d = 0.004; dessiner(); }, null, true); dessiner(); T.suivre([S, P], dessiner);
  }

  /* ---------- Meissner : cylindre dans un champ transverse ; A(r,φ) = F(r) cos φ, lignes de champ = lignes de niveau ---------- */
  function I0(x) { var s = 1, t = 1, k; for (k = 1; k < 60; k++) { t *= x * x / (4 * k * k); s += t; if (t < 1e-12 * s) break; } return s; }
  function I1(x) { var s = x / 2, t = x / 2, k; for (k = 1; k < 60; k++) { t *= x * x / (4 * k * (k + 1)); s += t; if (t < 1e-12 * s) break; } return s; }
  function Meissner(host) {
    var sup = true, froid = false, chp = true, c = 0, be = 1, bf = 0, NX = 121, NY = 81, X = 3, Y = 2, F = new Float64Array(NX * NY);
    var S = T.cadre(host, 0.667, [-X, X, -Y, Y], 'Lignes de champ magnétique autour d\'un cylindre.', 520), info = T.infos(host, 'Le champ extérieur est coupé, mais <b>le conducteur parfait garde l\'ancien</b> : il est devenu un aimant.'), ctl = T.commandes(host);
    function calcul() {
      var x = 0.02 + 14 * c * c, i1 = I1(x), rho = x * I0(x) / i1 - 1, b = (1 - rho) / (1 + rho), al = (1 + b) / i1, bg = sup ? 0 : bf * c, e = be - bg, i, j;
      if (!sup) { x = c > 0 ? 40 : 0.02; b = c > 0 ? -c : 0; al = null; }
      for (j = 0; j < NY; j++) for (i = 0; i < NX; i++) { var u = -X + 2 * X * i / (NX - 1), v = -Y + 2 * Y * j / (NY - 1), r = Math.hypot(u, v) || 1e-9, f; if (sup) f = r < 1 ? al * I1(x * r) : r + b / r; else f = r < 1 ? r * (1 + b) : r + b / r; F[j * NX + i] = (e * f + bg * (r)) * u / r; }
    }
    function lignes() {
      var g = S.ctx, i, j, k; g.strokeStyle = C.bleu; g.lineWidth = 1.7; g.lineCap = 'round'; g.beginPath();
      for (k = -14; k <= 14; k++) { var L = (k + 0.5) * 0.25; for (j = 0; j < NY - 1; j++) for (i = 0; i < NX - 1; i++) {
        var a = F[j * NX + i] - L, b = F[j * NX + i + 1] - L, d = F[(j + 1) * NX + i] - L, e = F[(j + 1) * NX + i + 1] - L, p = [];
        if (a * b < 0) p.push([i + a / (a - b), j]); if (a * d < 0) p.push([i, j + a / (a - d)]); if (b * e < 0) p.push([i + 1, j + b / (b - e)]); if (d * e < 0) p.push([i + d / (d - e), j + 1]);
        if (p.length >= 2) { g.moveTo(S.px(-X + 2 * X * p[0][0] / (NX - 1)), S.py(-Y + 2 * Y * p[0][1] / (NY - 1))); g.lineTo(S.px(-X + 2 * X * p[1][0] / (NX - 1)), S.py(-Y + 2 * Y * p[1][1] / (NY - 1))); }
      } } g.stroke(); g.lineCap = 'butt';
    }
    function dessiner() {
      T.effacer(S); var g = S.ctx, R = Math.abs(S.px(1) - S.px(0)); g.beginPath(); g.arc(S.px(0), S.py(0), R, 0, TAU); g.fillStyle = froid ? '#D6E6F2' : '#F8DFD2'; g.fill(); lignes(); g.strokeStyle = froid ? C.bleu : C.ocre; g.lineWidth = 2.5; g.beginPath(); g.arc(S.px(0), S.py(0), R, 0, TAU); g.stroke();
      info.innerHTML = !froid ? 'Chaud : un métal ordinaire. Le champ, ' + (chp ? 'appliqué depuis longtemps, le traverse.' : 'absent, ne lui a laissé aucun souvenir.') : sup ? (chp ? 'Froid : <b>le champ est chassé</b>, quel que soit l\'ordre des opérations.' : 'Froid et sans champ : rien à l\'intérieur, <b>aucun souvenir</b>.') : bf > 0.5 ? (chp ? 'Froid : rien n\'a changé, <b>le champ est resté dedans</b>.' : 'Le champ extérieur est coupé, mais <b>le conducteur parfait garde l\'ancien</b> : il est devenu un aimant.') : (chp ? 'Refroidi sans champ : <b>il refuse le nouveau</b>, comme un supraconducteur.' : 'Refroidi sans champ : il n\'y a rien à garder.');
    }
    var but = 1, b0 = T.boutons(ctl), b1 = T.boutons(ctl), bt, bc;
    function maj(net) { but = chp ? 1 : 0; bt.textContent = froid ? 'Réchauffer' : 'Refroidir'; bc.textContent = chp ? 'Couper le champ' : 'Appliquer le champ'; if (net || T.calme) { be = but; c = froid ? 1 : 0; } calcul(); dessiner(); }
    T.choix(b0, [[1, 'Supraconducteur'], [0, 'Conducteur parfait']], 1, function (v) { sup = !!v; froid = false; bf = 0; c = 0; chp = true; maj(true); });
    bt = D.bouton(b1, 'Refroidir', function () { froid = !froid; if (froid) { bf = but; if (!sup) { be = but; c = 1; } } maj(); });
    bc = D.bouton(b1, 'Couper le champ', function () { chp = !chp; maj(); });
    T.animer(host, function (dt) { var k = 1 - Math.exp(-4.5 * dt), z = froid ? 1 : 0, bouge = Math.abs(but - be) > 1e-3 || Math.abs(z - c) > 1e-3; if (!bouge) return; be += k * (but - be); c += k * (z - c); if (Math.abs(but - be) < 2e-3) be = but; if (Math.abs(z - c) < 2e-3) c = z; calcul(); dessiner(); }, null, true);
    maj(true); T.suivre(S, dessiner);
  }

  /* ---------- Josephson : jonction amortie, δ'' = I − sin δ − γ δ' ---------- */
  function Josephson(host) {
    var I = 0.6, d = 0, w = 0, t = 0, h = [], moy = 0, G = 1.1, du = T.duo(host), S = T.cadre(du[0], 0.92, [-1.45, 1.45, -1.38, 1.3], 'Pendule équivalent.', 300), Q = T.cadre(du[1], 0.92, [-2, 2, -1.75, 1.93], 'Les deux phases.', 300), P = T.cadre(host, 0.24, [0, 20, -0.7, 3.1], 'Tension en fonction du temps.', 600), info = T.infos(host, ['Courant : 0,00 <span class="sym"><i>I</i><sub><i>c</i></sub></span>. L\'écart tourne sans fin : <b>une tension apparaît</b>, et elle oscille.', 'Courant : 0,00 <span class="sym"><i>I</i><sub><i>c</i></sub></span>. L\'écart s\'arrête à <b>00°</b> : le courant passe, <b>sans tension</b>.']), ctl = T.commandes(host);
    T.etq(S, 'le pendule', -1.4, 1.2, 's', C.doux); T.etq(Q, '<span class="sym"><i>θ</i>₁</span>', -1, -1.35, 'c', C.bleu); T.etq(Q, '<span class="sym"><i>θ</i>₂</span>', 1, -1.35, 'c', C.rose); T.etq(Q, 'les deux phases', 0, 1.75, 'c', C.doux); T.etq(P, 'tension', 0.15, 2.85, 's', C.rose);
    function pas(dt) {
      var n = 8, k = dt * 2.6 / n; while (n--) { w += k * (I - Math.sin(d) - G * w); d += k * w; t += k; } h.push([t, w]); while (h.length && h[0][0] < t - 20) h.shift(); moy += (w - moy) * Math.min(1, dt * 0.7); dessiner();
    }
    function dessiner() {
      T.effacer(S); var g = S.ctx, x = Math.sin(d), y = -Math.cos(d); g.strokeStyle = C.pale; g.lineWidth = 1.5; g.beginPath(); g.arc(S.px(0), S.py(0), Math.abs(S.px(1) - S.px(0)), 0, TAU); g.stroke(); T.trait(S, 0, 0, 0, -1, C.gris, 1.2, [5, 4]); T.trait(S, 0, 0, x, y, C.encre, 3); T.rond(S, 0, 0, 4, C.encre); T.rond(S, x, y, 12, C.rose, '#fff');
      if (I > 0.03) { g.strokeStyle = C.ocre; g.lineWidth = 3; var a = Math.min(4.6, 2.2 * I), r = Math.abs(S.px(0.34) - S.px(0)); g.beginPath(); g.arc(S.px(0), S.py(0), r, Math.PI / 2, Math.PI / 2 - a, true); g.stroke(); var f = -Math.PI / 2 + a; T.fleche(S, 0.34 * Math.cos(f - 0.25), 0.34 * Math.sin(f - 0.25), 0.34 * Math.cos(f + 0.12), 0.34 * Math.sin(f + 0.12), C.ocre, 3, 10); }
      T.effacer(Q); g = Q.ctx; [[-1, 0, C.bleu], [1, d, C.rose]].forEach(function (q) { g.fillStyle = '#F6F8FA'; g.strokeStyle = C.gris; g.lineWidth = 1.4; g.beginPath(); g.arc(Q.px(q[0]), Q.py(0), Math.abs(Q.px(0.86) - Q.px(0)), 0, TAU); g.fill(); g.stroke(); T.fleche(Q, q[0], 0, q[0] - 0.8 * Math.sin(q[1]), 0.8 * Math.cos(q[1]), q[2], 3.4, 12); });
      T.effacer(P); T.trait(P, 0, 0, 20, 0, C.gris, 1); if (h.length > 1) { var t1 = t - 20; T.courbe(P, h.map(function (q) { return q[0] - t1; }), h.map(function (q) { return D.clamp(q[1], -0.6, 3); }), C.rose, 2.2); }
      info.innerHTML = I <= 1 ? 'Courant : ' + nf(I, 2) + ' <span class="sym"><i>I</i><sub><i>c</i></sub></span>. L\'écart s\'arrête à <b>' + nf(Math.asin(Math.min(1, I)) * 360 / TAU, 0) + '°</b> : le courant passe, <b>sans tension</b>.' : 'Courant : ' + nf(I, 2) + ' <span class="sym"><i>I</i><sub><i>c</i></sub></span>. L\'écart tourne sans fin : <b>une tension apparaît</b>, et elle oscille.';
    }
    D.slider(ctl, 'courant imposé (en <span class="sym"><i>I</i><sub><i>c</i></sub></span>)', 0, 2, 0.01, I, function (v) { return nf(v, 2); }, function (v) { I = v; dessiner(); });
    T.animer(host, pas, T.boutons(ctl)); for (var i = 0; i < 200; i++) pas(1 / 30); T.suivre([S, Q, P], dessiner);
  }
  T.poser({ 'tq-sillage': Sillage, 'tq-pelure': Pelure, 'tq-fleches': Fleches, 'tq-meissner': Meissner, 'tq-josephson': Josephson });
})();
