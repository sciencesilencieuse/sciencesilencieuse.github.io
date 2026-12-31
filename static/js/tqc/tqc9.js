/* TQC, partie 9 : particule en temps imaginaire (tq-tempsimag), chapeau mexicain (tq-chapeau), état cohérent (tq-coherent). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  function TempsImag(host) {
    var N = 64, beta = 6, pot = 'h', q = new Float64Array(N), H, tot, B = 80, L = 3.2, ex = [], cl = [], pas0 = 0.7, d = T.duo(host);
    var A = T.cadre(d[0], 1, [-L, L, -0.06, 1.06], 'Trajectoire fermée en temps imaginaire.', 330), P = T.cadre(d[1], 1, [-L, L, -0.1, 1.15], 'Histogramme des positions.', 330);
    T.etq(A, 'temps imaginaire ↑', -L + 0.1, 1.02, 's', C.doux); T.etq(A, 'position', L - 0.1, -0.02, 'e', C.doux);
    T.etq(P, 'quantique', L - 0.1, 1.08, 'e', C.rose); T.etq(P, 'classique', L - 0.1, 1.0, 'e', C.doux);
    var info = T.infos(host, 'Température : <b>00,00</b> (unité <span class="sym"><i>ħω</i>/<i>k</i><sub>B</sub></span>). Le tour du temps imaginaire mesure <span class="sym"><i>β</i></span> = <b>00,0</b>.'), ctl = T.commandes(host);
    function V(x) { return pot === 'h' ? 0.5 * x * x : 0.4 * (x * x - 2) * (x * x - 2); }
    function raz() { H = new Float64Array(B); tot = 0; }
    function exact() { // matrice densité par élévations au carré, même découpage du temps
      var n = 97, h = 2 * (L + 0.6) / (n - 1), dt = beta / N, M = [], i, j, k, r, S, x = function (i) { return -L - 0.6 + i * h; };
      for (i = 0; i < n; i++) { M[i] = new Float64Array(n); for (j = 0; j < n; j++) { var u = x(i) - x(j); M[i][j] = Math.exp(-u * u / (2 * dt) - dt * (V(x(i)) + V(x(j))) / 2) * h / Math.sqrt(TAU * dt); } }
      for (r = 0; r < 6; r++) { S = []; for (i = 0; i < n; i++) { S[i] = new Float64Array(n); for (k = 0; k < n; k++) { var a = M[i][k]; if (a > 1e-14) for (j = 0; j < n; j++) S[i][j] += a * M[k][j]; } } var m = 0; for (i = 0; i < n; i++) m = Math.max(m, S[i][i]); for (i = 0; i < n; i++) for (j = 0; j < n; j++) S[i][j] /= m; M = S; }
      var z = 0; for (i = 0; i < n; i++) z += M[i][i] * h; ex = []; for (i = 0; i < n; i++) ex.push([x(i), M[i][i] / z]);
      z = 0; for (i = 0; i < n; i++) z += Math.exp(-beta * V(x(i))) * h; cl = ex.map(function (e) { return [e[0], Math.exp(-beta * V(e[0])) / z]; });
    }
    function balaye() {
      var dt = beta / N, w = Math.min(1.6 * Math.sqrt(dt), 1), i, k;
      for (k = 0; k < N; k++) {
        i = Math.floor(Math.random() * N); var a = q[(i + N - 1) % N], b = q[(i + 1) % N], y = q[i] + w * (2 * Math.random() - 1);
        var dS = ((y - a) * (y - a) + (y - b) * (y - b) - (q[i] - a) * (q[i] - a) - (q[i] - b) * (q[i] - b)) / (2 * dt) + dt * (V(y) - V(q[i]));
        if (dS < 0 || Math.random() < Math.exp(-dS)) q[i] = y;
      }
      // déplacement d'ensemble, et miroir (les deux potentiels sont pairs)
      var s = 0.8 * (2 * Math.random() - 1), e = 0; for (i = 0; i < N; i++) e += dt * (V(q[i] + s) - V(q[i])); if (e < 0 || Math.random() < Math.exp(-e)) for (i = 0; i < N; i++) q[i] += s;
      if (Math.random() < 0.0008) for (i = 0; i < N; i++) q[i] = -q[i];
      // réflexion d'un segment entre deux passages par zéro (instantons)
      var c = Math.floor(Math.random() * N), l = 2 + Math.floor(Math.random() * N / 2), av = 0, ap = 0; for (i = 0; i < N; i++) av += Math.pow(q[(i + 1) % N] - q[i], 2);
      for (i = 0; i < l; i++) q[(c + i) % N] *= -1; for (i = 0; i < N; i++) ap += Math.pow(q[(i + 1) % N] - q[i], 2);
      if (ap > av && Math.random() > Math.exp(-(ap - av) / (2 * dt))) for (i = 0; i < l; i++) q[(c + i) % N] *= -1;
    }
    function pas() { for (var r = 0; r < 25; r++) { balaye(); for (var i = 0; i < N; i++) { var b = Math.floor((q[i] + L) / (2 * L) * B); if (b >= 0 && b < B) H[b]++; tot++; } } dessiner(); }
    function dessiner() {
      T.effacer(A); var i, g = A.ctx, n = 60; T.trait(A, -L, 0, L, 0, C.gris, 1); T.trait(A, -L, 1, L, 1, C.gris, 1, [4, 4]);
      for (i = 0; i < n; i++) { var x = -L + 2 * L * i / n, v = Math.min(1, V(x + L / n) / 3); g.fillStyle = 'rgba(11,79,124,' + (0.16 * v) + ')'; g.fillRect(A.px(x), A.py(1), Math.abs(A.px(2 * L / n) - A.px(0)) + 0.6, A.py(0) - A.py(1)); }
      var xs = [], ys = []; for (i = 0; i <= N; i++) { xs.push(q[i % N]); ys.push(i / N); } T.courbe(A, xs, ys, C.bleu, 2.2); T.rond(A, q[0], 0, 5, C.rose, '#fff'); T.rond(A, q[0], 1, 5, C.rose, '#fff');
      T.effacer(P); g = P.ctx; T.trait(P, -L, 0, L, 0, C.gris, 1); g.fillStyle = 'rgba(11,79,124,.28)'; var w = Math.abs(P.px(2 * L / B) - P.px(0));
      if (tot) for (i = 0; i < B; i++) { var y = H[i] / tot * B / (2 * L); g.fillRect(P.px(-L + 2 * L * i / B), P.py(y), w - 0.5, P.py(0) - P.py(y)); }
      function c(t, coul, l, ti) { var k = t.filter(function (e) { return Math.abs(e[0]) <= L; }); T.courbe(P, k.map(function (e) { return e[0]; }), k.map(function (e) { return e[1]; }), coul, l, ti); }
      c(cl, C.gris, 1.4, [5, 4]); c(ex, C.rose, 2.4);
      info.innerHTML = 'Température : <b>' + nf(1 / beta, 2) + '</b> (unité <span class="sym"><i>ħω</i>/<i>k</i><sub>B</sub></span>). Le tour du temps imaginaire mesure <span class="sym"><i>β</i></span> = <b>' + nf(beta, 1) + '</b>.';
    }
    function change() { for (var i = 0; i < N; i++) q[i] = pot === 'h' ? 0 : 1.4; raz(); exact(); for (i = 0; i < 200; i++) balaye(); dessiner(); }
    var b1 = T.boutons(ctl); T.choix(b1, [['h', 'Puits simple'], ['d', 'Double puits']], 'h', function (v) { pot = v; change(); });
    D.slider(ctl, 'longueur du tour <span class="sym"><i>β</i></span>', 0.5, 10, 0.5, beta, function (v) { return nf(v, 1); }, function (v) { beta = v; change(); });
    var b2 = T.boutons(ctl); change(); for (var i = 0; i < 10; i++) pas(); T.animer(host, pas, b2); dessiner(); T.suivre([A, P], dessiner);
  }

  function Chapeau(host) {
    var a = 0.6, b = 1.2, x = 0, y = 0, vx = 0, vy = 0, R = 1.25, t = 0, tr = [], CA = 0.5, SA = 0.87; // vue plongeante
    var S = T.cadre(host, 0.64, [-1.75, 1.75, -1.05, 1.19], 'Bille dans un potentiel en forme de chapeau.', 520), P = T.cadre(host, 0.24, [0, 10, -0.55, 0.55], 'Déplacements radial et angulaire.', 520);
    var e1 = T.etq(P, 'vers la paroi (massif)', 0.15, 0.48, 's', C.rose), e2 = T.etq(P, 'le long du creux (Goldstone)', 0.15, -0.36, 's', C.vert);
    var info = T.infos(host, 'Au-dessous de <span class="sym"><i>T</i><sub><i>c</i></sub></span> : un cercle de vides (en ocre).'), ctl = T.commandes(host);
    function U(r) { return 0.5 * a * r * r + 0.25 * b * r * r * r * r; }
    function r0() { return a < 0 ? Math.sqrt(-a / b) : 0; }
    function pr(X, Y) { var z = U(Math.hypot(X, Y)); return [X, Y * CA + 2.1 * z * SA - 0.05]; }
    function bord() { return Math.sqrt((-0.5 * a + Math.sqrt(0.25 * a * a + b * 0.3)) / (0.5 * b)); }
    function pas(dt) {
      var n = 6, h = dt * 2.4 / n, k; t += dt;
      for (k = 0; k < n; k++) { var r2 = x * x + y * y, f = -(a + b * r2); vx += h * (f * x - 0.12 * vx); vy += h * (f * y - 0.12 * vy); if (r2 < 0.04) { vx += 0.02 * T.gauss() * Math.sqrt(h); vy += 0.02 * T.gauss() * Math.sqrt(h); } x += h * vx; y += h * vy; }
      var r = Math.hypot(x, y); if (r > 1.2) { x *= 1.2 / r; y *= 1.2 / r; vx *= 0.5; vy *= 0.5; }
      if (a < 0 && r > 0.3) { var th = Math.atan2(y, x); if (!tr.length) th0 = th; var d = th - th0; d = Math.atan2(Math.sin(d), Math.cos(d)); tr.push([t, r - r0(), d * r0() * 0.5]); } else tr = [];
      while (tr.length && tr[0][0] < t - 10) tr.shift(); dessiner();
    }
    var th0 = 0;
    function dessiner() {
      T.effacer(S); var i, j, g = S.ctx, p; R = bord();
      for (j = 1; j <= 10; j++) { var r = R * j / 10; g.strokeStyle = 'hsl(' + (215 - 9 * j) + ',45%,' + (62 + j) + '%)'; g.lineWidth = 1.1; g.beginPath(); for (i = 0; i <= 72; i++) { p = pr(r * Math.cos(TAU * i / 72), r * Math.sin(TAU * i / 72)); if (i) g.lineTo(S.px(p[0]), S.py(p[1])); else g.moveTo(S.px(p[0]), S.py(p[1])); } g.stroke(); }
      for (i = 0; i < 24; i++) { g.strokeStyle = 'rgba(11,79,124,.22)'; g.beginPath(); for (j = 0; j <= 20; j++) { p = pr(R * j / 20 * Math.cos(TAU * i / 24), R * j / 20 * Math.sin(TAU * i / 24)); if (j) g.lineTo(S.px(p[0]), S.py(p[1])); else g.moveTo(S.px(p[0]), S.py(p[1])); } g.stroke(); }
      if (a < 0) { g.strokeStyle = C.ocre; g.lineWidth = 2.6; g.beginPath(); for (i = 0; i <= 90; i++) { p = pr(r0() * Math.cos(TAU * i / 90), r0() * Math.sin(TAU * i / 90)); if (i) g.lineTo(S.px(p[0]), S.py(p[1])); else g.moveTo(S.px(p[0]), S.py(p[1])); } g.stroke(); }
      p = pr(x, y); T.rond(S, p[0], p[1] + 0.045, 9, C.rose, '#fff');
      T.effacer(P); T.trait(P, 0, 0, 10, 0, C.gris, 1); if (tr.length > 1) { var t0 = Math.max(tr[0][0], t - 10), X = tr.map(function (q) { return q[0] - t0; }); T.courbe(P, X, tr.map(function (q) { return D.clamp(q[1], -0.5, 0.5); }), C.rose, 2.2); T.courbe(P, X, tr.map(function (q) { return D.clamp(q[2], -0.5, 0.5); }), C.vert, 2.2); }
      info.innerHTML = a >= 0 ? 'Au-dessus de <span class="sym"><i>T</i><sub><i>c</i></sub></span> : un seul vide, au centre.' : 'Au-dessous de <span class="sym"><i>T</i><sub><i>c</i></sub></span> : un cercle de vides (en ocre).';
    }
    D.slider(ctl, 'température (<span class="sym"><i>T</i> − <i>T</i><sub><i>c</i></sub></span>)', -1, 1, 0.02, a, function (v) { return nf(v, 2); }, function (v) { var av = a; a = v; if (av >= 0 && a < 0) tr = []; an.marche(true); dessiner(); });
    var bt = T.boutons(ctl), an;
    function pousse(rad) { var r = Math.hypot(x, y) || 1, ux = x / r || 1, uy = y / r || 0; tr = []; if (rad) { vx += 0.38 * ux; vy += 0.38 * uy; } else { vx += -0.4 * uy; vy += 0.4 * ux; } an.marche(true); }
    D.bouton(bt, 'Pousser vers la paroi', function () { pousse(true); }); D.bouton(bt, 'Pousser le long du creux', function () { pousse(false); });
    an = T.animer(host, pas, bt); dessiner(); T.suivre([S, P], dessiner);
  }

  function Coherent(host) {
    var al = 2, mode = 'c', t = 0, L = 7, S = T.cadre(host, 0.42, [-L, L, -0.12, 1.02], 'Probabilité de présence dans un puits harmonique.', 560), P = T.cadre(host, 0.26, [-0.8, 20.8, -0.16, 1.1], 'Nombre de quanta.', 560);
    T.etq(P, 'nombre de quanta <span class="sym"><i>n</i></span>', 20.6, 0.95, 'e', C.doux); T.etq(P, '0', 0, -0.09, 'c', C.doux); T.etq(P, '10', 10, -0.09, 'c', C.doux); T.etq(P, '20', 20, -0.09, 'c', C.doux);
    var ctl = T.commandes(host), Nn = 0;
    function herm(n, x) { var a = Math.pow(Math.PI, -0.25) * Math.exp(-x * x / 2), b = Math.SQRT2 * x * a, i, c; if (!n) return a; for (i = 1; i < n; i++) { c = Math.sqrt(2 / (i + 1)) * x * b - Math.sqrt(i / (i + 1)) * a; a = b; b = c; } return b; }
    function poisson(n) { var m = al * al, p = Math.exp(-m); for (var i = 1; i <= n; i++) p *= m / i; return p; }
    function dessiner() {
      Nn = Math.round(al * al); T.effacer(S); T.effacer(P); T.trait(S, -L, 0, L, 0, C.gris, 1); T.trace(S, function (x) { return Math.min(1.1, 0.021 * x * x); }, -L, L, 80, C.gris, 1.5);
      var q = Math.SQRT2 * al * Math.cos(1.5 * t), f = mode === 'c' ? function (x) { return 1.3 * Math.exp(-(x - q) * (x - q)) / Math.sqrt(Math.PI); } : function (x) { var h = herm(Nn, x); return 1.3 * h * h; }, g = S.ctx, i, n = 320;
      g.fillStyle = 'rgba(160,40,90,.16)'; g.beginPath(); g.moveTo(S.px(-L), S.py(0)); for (i = 0; i <= n; i++) { var x = -L + 2 * L * i / n; g.lineTo(S.px(x), S.py(f(x))); } g.lineTo(S.px(L), S.py(0)); g.fill(); T.trace(S, f, -L, L, n, C.rose, 2.4);
      if (mode === 'c') T.rond(S, q, 0, 6, C.rose, '#fff');
      T.trait(P, -0.6, 0, 20.6, 0, C.gris, 1); g = P.ctx; var w = Math.abs(P.px(0.7) - P.px(0)); g.fillStyle = C.bleu; for (i = 0; i <= 20; i++) { var y = mode === 'c' ? poisson(i) : (i === Nn ? 1 : 0); g.fillRect(P.px(i) - w / 2, P.py(y), w, P.py(0) - P.py(y)); }
    }
    D.slider(ctl, 'amplitude <span class="sym">|<i>α</i>|</span>', 0, 3.3, 0.1, al, function (v) { return nf(v, 1); }, function (v) { al = v; dessiner(); });
    var bt = T.boutons(ctl); T.choix(bt, [['c', 'État cohérent'], ['n', 'Nombre fixé']], 'c', function (v) { mode = v; dessiner(); });
    T.animer(host, function (dt) { t += dt; dessiner(); }, bt); dessiner(); T.suivre([S, P], dessiner);
  }
  T.poser({ 'tq-tempsimag': TempsImag, 'tq-chapeau': Chapeau, 'tq-coherent': Coherent });
})();
