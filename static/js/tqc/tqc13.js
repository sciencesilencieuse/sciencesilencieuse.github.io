/* TQC, partie 13 : Dirac à une dimension (tq-dirac), doubler un électron (tq-chiral) ; les rubans sont dans tqc13-3d.js. Nécessite dynsys.js et commun.js. */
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

  T.poser({ 'tq-dirac': Dirac, 'tq-chiral': Chiral });
})();
