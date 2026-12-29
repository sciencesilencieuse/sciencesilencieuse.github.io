/* TQC, partie 2 : paquet d'ondes de Klein-Gordon (tq-kg), ligne d'univers en zigzag (tq-zigzag). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  function KG(host) {
    var L = 60, NX = 300, m = 1, k0 = 2, t = 0, modes = [];
    var S = T.cadre(host, 0.32, [0, L, -1.35, 1.35], 'Paquet d\'ondes qui avance sur une corde rattachée au sol par des ressorts.');
    var d = T.duo(host);
    var R = T.cadre(d[0], 0.62, [-0.3, 5, -0.5, 5.4], 'Relation de dispersion : pulsation en fonction du vecteur d\'onde.', 300);
    T.etq(R, 'k', 4.85, 0.35, 'c', C.doux); T.etq(R, 'ω', 0.3, 5.0, 'c', C.doux); var em = T.etq(R, 'm', -0.02, 1, 'e', C.rose);
    var info = T.infos(d[1], 'énergie ω = <b>0,00</b><br>vitesse du paquet = <b>−0,00&nbsp;c</b>'), ctl = T.commandes(d[1]);
    var xs = [], ys = new Float64Array(NX + 1), i;
    for (i = 0; i <= NX; i++) xs.push(L * i / NX);
    function preparer() {
      modes = []; var s = 0.32, n, som = 0;
      for (n = -80; n <= 80; n++) { var k = TAU * n / L, a = Math.exp(-(k - k0) * (k - k0) / (2 * s * s)); if (a > 0.004) { modes.push([k, a, Math.sqrt(k * k + m * m)]); som += a; } }
      modes.forEach(function (q) { q[1] /= som; });
      t = 0;
    }
    function om(k) { return Math.sqrt(k * k + m * m); }
    function dessiner() {
      var x0 = 12, i, j;
      for (i = 0; i <= NX; i++) { var s = 0, X = xs[i] - x0; for (j = 0; j < modes.length; j++) s += modes[j][1] * Math.cos(modes[j][0] * X - modes[j][2] * t); ys[i] = 1.15 * s; }
      T.effacer(S);
      T.trait(S, 0, 0, L, 0, C.pale, 1);
      var g = S.ctx; g.globalAlpha = Math.min(0.75, 0.3 * m);
      for (i = 4; i < NX; i += 6) T.trait(S, xs[i], -1.3, xs[i], ys[i], C.gris, 1, [2, 2]);
      g.globalAlpha = 1;
      var xl = (x0 + t) % L; T.trait(S, xl, -1.3, xl, 1.3, C.ocre, 1.6);
      T.courbe(S, xs, ys, C.bleu, 2.4);
      T.effacer(R);
      T.trait(R, 0, 0, 4.9, 0, C.gris, 1); T.trait(R, 0, 0, 0, 5.3, C.gris, 1);
      T.trait(R, 0, 0, 4.9, 4.9, C.ocre, 1.3, [4, 4]); T.trace(R, om, 0, 4.9, 60, C.rose, 2.4);
      var v = k0 / (om(k0) || 1), w = om(k0); T.trait(R, k0 - 0.9 / Math.hypot(1, v), w - 0.9 * v / Math.hypot(1, v), k0 + 0.9 / Math.hypot(1, v), w + 0.9 * v / Math.hypot(1, v), C.bleu, 3);
      T.rond(R, k0, w, 5, C.bleu, '#fff'); em.pose(-0.02, Math.max(m, 0.3)); em.voir(m > 0.05);
    }
    function texte() { var w = om(k0); info.innerHTML = 'énergie ω = <b>' + nf(w, 2) + '</b><br>vitesse du paquet = <b>' + nf(w ? k0 / w : 1, 2) + '&nbsp;c</b>'; }
    D.slider(ctl, 'masse m', 0, 3, 0.1, m, function (v) { return nf(v, 1); }, function (v) { m = v; preparer(); dessiner(); texte(); });
    D.slider(ctl, 'impulsion k', 0, 4, 0.1, k0, function (v) { return nf(v, 1); }, function (v) { k0 = v; preparer(); dessiner(); texte(); });
    var bt = T.boutons(ctl);
    D.bouton(bt, '↺ Repartir', function () { t = 0; dessiner(); });
    T.animer(host, function (dt) { t += 3.2 * dt; if (t > 1.6 * L) t = 0; dessiner(); }, bt);
    preparer(); dessiner(); texte(); T.suivre([S, R], dessiner);
  }

  function Zigzag(host) {
    // ligne d'univers paramétrée : t(s) monte, descend, remonte
    var P = [], n = 300, now = 0.12, sens = 1;
    function tt(s) { var u = s - 0.5; return 0.5 + 9.54 * u * u * u - 1.385 * u; }
    (function () { for (var i = 0; i <= n; i++) { var s = i / n; P.push([0.12 + 0.76 * s + 0.03 * Math.sin(6 * s), tt(s)]); } })();
    var S = T.cadre(host, 0.62, [0, 1, -0.02, 1.06], 'Ligne d\'univers en forme de zigzag dans un diagramme d\'espace-temps, balayée par une droite de temps constant.', 520);
    T.etq(S, 'temps ↑', 0.012, 1.01, 's', C.doux); T.etq(S, 'espace →', 0.985, 0.03, 'e', C.doux);
    var ep = T.etq(S, 'présent', 0.985, now + 0.035, 'e', C.encre);
    function dessiner() {
      T.effacer(S); var g = S.ctx, i;
      g.lineWidth = 3; g.lineCap = 'round';
      for (i = 0; i < n; i++) {
        var a = P[i], b = P[i + 1], haut = b[1] >= a[1]; if (Math.min(a[1], b[1]) > 1.06) continue;
        g.globalAlpha = Math.max(a[1], b[1]) <= now ? 1 : 0.22;
        T.trait(S, a[0], a[1], b[0], b[1], haut ? C.bleu : C.rose, 3);
      }
      g.globalAlpha = 1; g.lineCap = 'butt';
      T.trait(S, 0, now, 1, now, C.encre, 1.4, [6, 4]); ep.pose(0.985, now + 0.035);
      var ne = 0, na = 0;
      for (i = 0; i < n; i++) {
        var u = P[i], v = P[i + 1]; if ((u[1] - now) * (v[1] - now) > 0 || u[1] === v[1]) continue;
        var f = (now - u[1]) / (v[1] - u[1]); if (f < 0 || f >= 1) continue;
        var x = u[0] + f * (v[0] - u[0]), up = v[1] > u[1]; if (up) ne++; else na++;
        T.rond(S, x, now, 9, up ? C.bleu : C.rose, '#fff'); g.fillStyle = '#fff'; g.font = 'bold 14px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(up ? '−' : '+', S.px(x), S.py(now) + 0.5);
      }
      info.innerHTML = 'On voit <b style="color:' + C.bleu + '">' + ne + ' électron' + (ne > 1 ? 's' : '') + '</b>' + (na ? ' et <b style="color:' + C.rose + '">' + na + ' positron</b>' : '') + '. Charge totale&nbsp;: <b>' + (na - ne === -1 ? '−1' : na - ne) + '</b>.';
    }
    var ctl = T.commandes(host), info = T.infos(host, 'On voit <b>2 électrons</b> et <b>1 positron</b>. Charge totale&nbsp;: <b>−1</b>.');
    var sl = D.slider(ctl, 'temps', 0.02, 0.98, 0.005, now, function (v) { return nf(v, 2); }, function (v) { now = v; an.marche(false); dessiner(); });
    var bt = T.boutons(ctl);
    var an = T.animer(host, function (dt) { now += 0.11 * dt * sens; if (now > 0.98) { now = 0.02; } sl.set(now); dessiner(); }, bt);
    dessiner(); T.suivre(S, dessiner);
  }
  T.poser({ 'tq-kg': KG, 'tq-zigzag': Zigzag });
})();
