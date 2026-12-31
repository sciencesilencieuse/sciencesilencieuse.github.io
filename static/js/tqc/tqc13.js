/* TQC, partie 13 : Dirac à une dimension (tq-dirac), doubler un électron (tq-chiral), rubans et demi-angle (tq-ceinture). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  function Dirac(host) {
    // réseau dont chaque pas est exactement un pas à la vitesse de la lumière
    var N = 800, L = 20, dx = 2 * L / N, m = 1.5, mode = 'd', t = 0, Tm = 16, xs = [], a = [], tr = [[0], [0]], i;
    for (i = 0; i < N; i++) xs.push(-L + (i + 0.5) * dx);
    var S = T.cadre(host, 0.42, [-L, L, -0.06, 0.72], 'Probabilités des deux composantes.', 620), P = T.cadre(host, 0.3, [0, Tm, -10, 10], 'Position moyenne au cours du temps.', 620), info = T.infos(host, 'Vers la droite : <b>000 %</b>. Vers la gauche : <b>00 %</b>. Vitesse moyenne : <b>−0,00 <span class="sym"><i>c</i></span></b>. En pointillés, la lumière.'), ctl = T.commandes(host);
    T.etq(S, 'va vers la droite', -19.4, 0.66, 's', C.rose); T.etq(S, 'va vers la gauche', -19.4, 0.58, 's', C.bleu); T.etq(P, 'position moyenne', 0.15, 8.6, 's', C.doux); T.etq(P, 'temps →', Tm - 0.1, -8.4, 'e', C.doux);
    function init() { a = [new Float64Array(N), new Float64Array(N), new Float64Array(N), new Float64Array(N)]; t = 0; tr = [[0], [0]]; var s = 0; for (i = 0; i < N; i++) { var g = Math.exp(-xs[i] * xs[i] / (2 * 0.9)); a[0][i] = g; if (mode === 'r') a[2][i] = g; s += a[0][i] * a[0][i] + a[2][i] * a[2][i]; } s = Math.sqrt(s * dx); for (i = 0; i < N; i++) { a[0][i] /= s; a[2][i] /= s; } }
    function melange(h) { var c = Math.cos(m * h), s = Math.sin(m * h), i; for (i = 0; i < N; i++) { var A = a[0][i], B = a[1][i], E = a[2][i], F = a[3][i]; a[0][i] = c * A + s * F; a[1][i] = c * B - s * E; a[2][i] = c * E + s * B; a[3][i] = c * F - s * A; } }
    function pas() { melange(dx / 2); [0, 1].forEach(function (k) { a[k].copyWithin(1, 0, N - 1); a[k][0] = 0; a[k + 2].copyWithin(0, 1); a[k + 2][N - 1] = 0; }); melange(dx / 2); t += dx; }
    function dessiner() {
      var d = [], g = [], x = 0, n = 0, pd = 0, i; for (i = 0; i < N; i++) { d.push(a[0][i] * a[0][i] + a[1][i] * a[1][i]); g.push(a[2][i] * a[2][i] + a[3][i] * a[3][i]); x += xs[i] * (d[i] + g[i]); n += d[i] + g[i]; pd += d[i]; }
      x /= n; if (t > tr[0][tr[0].length - 1]) { tr[0].push(t); tr[1].push(x); }
      T.effacer(S); T.trait(S, -L, 0, L, 0, C.gris, 1); T.trait(S, -t, 0, -t, 0.5, C.gris, 1.2, [3, 5]); T.trait(S, t, 0, t, 0.5, C.gris, 1.2, [3, 5]); T.courbe(S, xs, g, C.bleu, 2.4); T.courbe(S, xs, d, C.rose, 2.4); T.trait(S, x, -0.045, x, 0, C.encre, 4);
      T.effacer(P); T.trait(P, 0, 0, Tm, 0, C.gris, 1); T.trait(P, 0, 0, 10, 10, C.gris, 1.2, [3, 5]); T.trait(P, 0, 0, 10, -10, C.gris, 1.2, [3, 5]); T.courbe(P, tr[0], tr[1], C.encre, 2.4);
      info.innerHTML = 'Vers la droite : <b>' + nf(100 * pd / n, 0) + ' %</b>. Vers la gauche : <b>' + nf(100 * (1 - pd / n), 0) + ' %</b>. Vitesse moyenne : <b>' + nf(2 * pd / n - 1, 2) + ' <span class="sym"><i>c</i></span></b>. En pointillés, la lumière.';
    }
    var b1 = T.boutons(ctl); T.choix(b1, [['d', 'Tout à droite'], ['r', 'Au repos']], 'd', function (v) { mode = v; init(); an.marche(true); dessiner(); });
    D.slider(ctl, 'masse', 0, 4, 0.05, m, function (v) { return nf(v, 2); }, function (v) { m = v; init(); dessiner(); });
    var b2 = T.boutons(ctl), acc = 0; D.bouton(b2, 'Relancer', function () { init(); an.marche(true); }); init();
    var an = T.animer(host, function (dt) { if (t >= Tm) return; acc += dt * 1.8; while (acc > dx) { pas(); acc -= dx; } dessiner(); }, b2); for (i = 0; i < 90; i++) pas(); dessiner(); T.suivre([S, P], dessiner);
  }

  function Chiral(host) {
    var v = 0.8, S = T.cadre(host, 0.36, [-5, 5, -1.8, 1.8], 'Électron, son impulsion et son spin.', 560), info = T.infos(host, 'Hélicité : <b>aucune, il est au repos</b>. Part gauche : <b>00,0 %</b>, part droite : <b>00,0 %</b>.'), ctl = T.commandes(host), ph = 0;
    var e1 = T.etq(S, 'vitesse', 0, 1.35, 'c', C.bleu); T.etq(S, 'spin', 0, -1.45, 'c', C.vert); T.etq(S, '<span class="sym"><i>L</i></span>', -4.35, -1.5, 'c', C.bleu); T.etq(S, '<span class="sym"><i>R</i></span>', 4.35, -1.5, 'c', C.rose);
    function dessiner() {
      T.effacer(S); var g = S.ctx, r = (1 + v) / 2;
      [[-4.35, 1 - r, C.bleu], [4.35, r, C.rose]].forEach(function (b) { g.fillStyle = C.pale; g.fillRect(S.px(b[0] - 0.3), S.py(1.5), S.px(0.6) - S.px(0), S.py(-1.2) - S.py(1.5)); g.fillStyle = b[2]; g.fillRect(S.px(b[0] - 0.3), S.py(-1.2 + 2.7 * b[1]), S.px(0.6) - S.px(0), S.py(-1.2) - S.py(-1.2 + 2.7 * b[1])); });
      if (Math.abs(v) > 0.01) T.fleche(S, 0, 0.95, 2.8 * v, 0.95, C.bleu, 4, 13); e1.pose(0, 1.4);
      T.fleche(S, -1.5, -0.95, 1.5, -0.95, C.vert, 4, 13); T.rond(S, 0, 0, 26, '#eef3f9', C.encre);
      g.strokeStyle = C.vert; g.lineWidth = 2.4;
      g.beginPath(); g.ellipse(S.px(0), S.py(0), 9, 33, 0, -1.35, 1.35); g.stroke(); var q = ((ph / TAU) % 1) * 2.7 - 1.35, X = S.px(0) + 9 * Math.cos(q), Y = S.py(0) + 33 * Math.sin(q); g.fillStyle = C.vert; g.beginPath(); g.arc(X, Y, 5, 0, TAU); g.fill();
      info.innerHTML = 'Hélicité : <b>' + (Math.abs(v) < 0.01 ? 'aucune, il est au repos' : v > 0 ? '+1' : '−1') + '</b>. Part gauche : <b>' + nf(100 * (1 - r), 1) + ' %</b>, part droite : <b>' + nf(100 * r, 1) + ' %</b>.';
    }
    D.slider(ctl, 'vitesse (en <span class="sym"><i>c</i></span>)', -0.99, 0.99, 0.01, v, function (x) { return nf(x, 2); }, function (x) { v = x; dessiner(); }); T.animer(host, function (dt) { ph += dt * 4; dessiner(); }, T.boutons(ctl)); dessiner(); T.suivre(S, dessiner);
  }

  function mul(a, b) { var r = [], i, j; for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) r.push(a[3 * i] * b[j] + a[3 * i + 1] * b[3 + j] + a[3 * i + 2] * b[6 + j]); return r; }
  function app(a, v) { return [a[0] * v[0] + a[1] * v[1] + a[2] * v[2], a[3] * v[0] + a[4] * v[1] + a[5] * v[2], a[6] * v[0] + a[7] * v[1] + a[8] * v[2]]; }
  function Rz(t) { var c = Math.cos(t), s = Math.sin(t); return [c, -s, 0, s, c, 0, 0, 0, 1]; }
  function Rx(t) { var c = Math.cos(t), s = Math.sin(t); return [1, 0, 0, 0, c, -s, 0, s, c]; }

  function Ceinture(host) {
    var th = 0, d = document.createElement('div'); d.style.cssText = 'display:grid;grid-template-columns:minmax(0,2.1fr) minmax(0,1fr);gap:.6em;align-items:center'; host.appendChild(d); var h1 = d.appendChild(D.el('div')), h2 = d.appendChild(D.el('div'));
    var S = T.cadre(h1, 0.86, [-2.25, 2.25, -1.93, 1.93], 'Cube retenu par six rubans.', 420), P = T.cadre(h2, 1.25, [-1.35, 1.35, -1.5, 1.87], 'Facteur du spineur.', 220), info = T.infos(host, 'Angle : <b>000°</b>, le cube est revenu, les rubans non : le spineur vaut −1.'), ctl = T.commandes(host); T.etq(P, 'spineur', 0, 1.62, 'c', C.ocre);
    var vue = mul(Rx(-1.08), Rz(0.5)), dirs = [[[1, 0, 0], [0, 0, 1]], [[-1, 0, 0], [0, 0, 1]], [[0, 1, 0], [0, 0, 1]], [[0, -1, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 0]], [[0, 0, -1], [1, 0, 0]]];
    var cube = [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[-1, 0, 0], [0, 1, 0], [0, 0, 1]], [[0, 1, 0], [1, 0, 0], [0, 0, 1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [1, 0, 0], [0, 1, 0]]], cc = ['#f3c98b', '#c9dcf0', '#f0c3d2', '#cfe6d3', '#fff3dc', '#dcd6ef'];
    function g(s, t) { return mul(mul(mul(Rz(t), Rx(Math.PI * s)), Rz(t)), Rx(-Math.PI * s)); }
    function dessiner() {
      T.effacer(S); var c = S.ctx, q = [], M = 44, t = th / 2, i, k;
      dirs.forEach(function (dr, n) {
        var pr = null; for (k = 0; k <= M; k++) { var u = k / M, s = u * u * (3 - 2 * u), G = mul(vue, g(s, t)), r = 0.42 + 1.42 * u, p = app(G, dr[0]), w = app(G, dr[1]), A = [p[0] * r + 0.12 * w[0], p[1] * r + 0.12 * w[1], p[2] * r + 0.12 * w[2]], B = [p[0] * r - 0.12 * w[0], p[1] * r - 0.12 * w[1], p[2] * r - 0.12 * w[2]];
          if (pr) { var X = [pr[0], A, B, pr[1]], aire = (A[0] - pr[0][0]) * (B[1] - A[1]) - (A[1] - pr[0][1]) * (B[0] - A[0]); q.push({ z: (A[2] + B[2] + pr[0][2] + pr[1][2]) / 4, p: X, f: aire > 0 ? (n < 4 ? '#2f74ad' : '#a03a66') : (n < 4 ? '#9cc3e4' : '#e2a9c0') }); } pr = [A, B]; }
      });
      var G0 = mul(vue, g(0, t)); cube.forEach(function (f, n) { var h = 0.42, a = app(G0, f[0]), b = app(G0, f[1]), e = app(G0, f[2]); if (a[2] < 0) return; var P4 = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(function (z) { return [h * (a[0] + z[0] * b[0] + z[1] * e[0]), h * (a[1] + z[0] * b[1] + z[1] * e[1])]; }); q.push({ z: 0.3 * a[2] + 0.2, p: P4, f: cc[n], b: 1 }); });
      c.strokeStyle = C.pale; c.lineWidth = 1.5; c.beginPath(); c.arc(S.px(0), S.py(0), S.px(1.84) - S.px(0), 0, TAU); c.stroke();
      q.sort(function (a, b) { return a.z - b.z; }); q.forEach(function (z) { c.fillStyle = z.f; c.strokeStyle = z.b ? C.encre : z.f; c.lineWidth = z.b ? 1.6 : 0.8; c.beginPath(); z.p.forEach(function (p, i) { if (i) c.lineTo(S.px(p[0]), S.py(p[1])); else c.moveTo(S.px(p[0]), S.py(p[1])); }); c.closePath(); c.fill(); c.stroke(); });
      T.effacer(P); c = P.ctx; c.strokeStyle = C.gris; c.lineWidth = 1.3; c.beginPath(); c.arc(P.px(0), P.py(0), P.px(1.05) - P.px(0), 0, TAU); c.stroke(); T.fleche(P, 0, 0, 1.05 * Math.cos(-th / 2), 1.05 * Math.sin(-th / 2), C.ocre, 4, 12);
      var a = 180 * th / Math.PI, m = a < 8 || a > 712 ? 'tout est comme au début' : Math.abs(a - 360) < 8 ? 'le cube est revenu, les rubans non : le spineur vaut −1' : a < 360 ? 'premier tour' : 'second tour';
      info.innerHTML = 'Angle : <b>' + nf(a, 0) + '°</b>, ' + m + '.';
    }
    var auto = false, sl = D.slider(ctl, 'angle du cube', 0, 720, 1, 0, function (v) { return nf(v, 0) + '°'; }, function (v) { th = v * Math.PI / 180; dessiner(); }), att = 0;
    var an = T.animer(host, function (dt) { var a = th * 180 / Math.PI, pause = Math.abs(a - 360) < 1 || a < 1; if (pause && att < 1.1) { att += dt; return; } if (!pause) att = 0; a += dt * 75; if (a >= 720) { a = 0; att = 0; } if (a > 360 && th * 180 / Math.PI < 359.5) { a = 360; att = 0; } sl.set(Math.round(a * 10) / 10); th = a * Math.PI / 180; dessiner(); }, T.boutons(ctl)); dessiner(); T.suivre([S, P], dessiner);
  }
  T.poser({ 'tq-dirac': Dirac, 'tq-chiral': Chiral, 'tq-ceinture': Ceinture });
})();
