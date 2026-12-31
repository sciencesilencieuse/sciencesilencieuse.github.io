/* Relativité générale, page 6 : l'horizon.
   ge-rindler, ge-riviere, ge-cones */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, R = window.Rel, G = window.RG;
  if (!G) return;
  var C = T.C, TAU = D.TAU, nf = D.nf, b = G.b, LUM = R.LUM;

  /* ---------- le caillou lâché de la fusée ----------
     Fusée : x² − t² = 1. Caillou : x = 1. L'éclair parti à l'instant s arrive quand la montre de la fusée marque −ln(1 − s). */
  function Rindler(host) {
    var TM = 3.3, S = G.cad(host, [-0.6, 4.2, -0.45, 3.5], 'La fusée suit une hyperbole, le caillou une verticale, et la lumière des diagonales.', 480), info = T.infos(host, 'Montres&nbsp;: caillou <b>0,00</b>, fusée <b>0,00</b>. Le caillou a franchi la diagonale. <b>La fusée n\'en saura jamais rien.</b>'), ctl = T.commandes(host);
    T.etq(S, 'temps ↑', 0.08, 3.3, 's', C.doux); T.etq(S, 'espace', 4.05, -0.2, 'e', C.doux); T.etq(S, 'fusée', 3.05, 2.5, 's', C.bleu); T.etq(S, 'caillou', 0.93, 2.85, 'e', C.rose); T.etq(S, 'horizon', 0.95, 0.2, 'e', C.rouge);
    G.film(host, T.boutons(ctl), S, function (t) {
      var u = Math.min(t, TM), k, xs = [], ys = [], x1; G.papier(S); R.poly(S, [[-0.6, -0.6], [0, 0], [3.6, 3.6], [-0.6, 3.6]], G.rampe(S, 0, 0, S.px(1.4), S.py(1), ['#F0C3BD', '#FCEFEC'])); T.trait(S, -0.5, 0, 4.1, 0, C.gris, 1.2); T.trait(S, 0, -0.4, 0, 3.4, C.gris, 1.2); T.trait(S, 0, 0, 3.6, 3.6, C.rouge, 3);
      for (k = 0; k <= 60; k++) { ys.push(3.45 * k / 60); xs.push(Math.sqrt(1 + ys[k] * ys[k])); } T.courbe(S, xs, ys, 'rgba(11,79,124,.28)', 2); T.trait(S, 1, 0, 1, 3.45, 'rgba(151,14,83,.25)', 2);
      for (k = 0; k < 13; k++) { var s = 0.15 * k; if (s > u) continue; var q = 1 - s, ta = q > 0.01 ? (1 - q * q) / (2 * q) : 1e9, e = Math.min(u, ta), c = s < 0.95 ? R.decale(Math.min(1.24, 1 / Math.pow(Math.max(q, 0.1), 0.18))) : '#B9A9A6'; T.trait(S, 1, s, 1 + e - s, e, c, 2.2); T.rond(S, 1, s, 3.4, c); if (ta <= u) T.rond(S, Math.sqrt(1 + ta * ta), ta, 4.4, c, '#fff'); else T.rond(S, 1 + e - s, e, 3.4, c); }
      xs = []; ys = []; for (k = 0; k <= 60; k++) { ys.push(u * k / 60); xs.push(Math.sqrt(1 + ys[k] * ys[k])); } T.courbe(S, xs, ys, C.bleu, 3.6); T.trait(S, 1, 0, 1, u, C.rose, 3.6); R.fusee(S, xs[60], u, 26, C.bleu, 0); G.perle(S, 1, u, 8, 'rose', '#fff');
      info.innerHTML = 'Montres&nbsp;: caillou ' + b(nf(u, 2)) + ', fusée ' + b(nf(Math.asinh(u), 2)) + '. ' + (u < 1 ? 'Les éclairs du caillou arrivent de plus en plus espacés.' : 'Le caillou a franchi la diagonale. <b>La fusée n\'en saura jamais rien.</b>');
    }, TM + 1.6, 0.5, 2.6);
  }

  /* ---------- la rivière ----------
     L'espace coule vers le centre à la vitesse r^(−1/2) (horizon en r = 1). Rayons lumineux : H = |p| + v·p. */
  function Riviere(host) {
    var r0 = 1.6, S = G.cad(host, [-3, 3, -2.3, 2.3], 'Un courant qui accélère vers le centre, et un éclair lancé dans ce courant.', 520), info = T.infos(host, 'Le courant va à <b>0,00 <i>c</i></b>. Face au courant, la lumière n\'avance plus. <b>L\'éclair tout entier est emporté vers le centre.</b>'), ctl = T.commandes(host), P, t0 = 0, FL = [], k; for (k = 0; k < 90; k++) FL.push([0.2 + 3.5 * G.hasard(k), TAU * G.hasard(k + 200)]); T.etq(G.noir(S), 'horizon', 0, 1.19, null, '#FFE3DD');
    function init() { P = []; for (k = 0; k < 72; k++) P.push([r0, 0, Math.cos(TAU * k / 72), Math.sin(TAU * k / 72), true]); }
    function pas(h) {
      P.forEach(function (p) { if (!p[4]) return; var r = Math.hypot(p[0], p[1]); if (r < 0.06) { p[4] = false; return; } var n = Math.hypot(p[2], p[3]), v = Math.pow(r, -0.5), pr = (p[0] * p[2] + p[1] * p[3]) / r, ux = p[0] / r, uy = p[1] / r; var ax = 0.5 * v / r * pr, dx = p[2] / n - v * ux, dy = p[3] / n - v * uy; var dpx = -ax * ux + v / r * (p[2] - pr * ux), dpy = -ax * uy + v / r * (p[3] - pr * uy); p[0] += h * dx; p[1] += h * dy; p[2] += h * dpx; p[3] += h * dpy; });
      FL.forEach(function (f) { f[0] -= h * Math.pow(f[0], -0.5); if (f[0] < 0.12) f[0] = 3.6; });
    }
    function dessiner(t) {
      if (t < t0) init(); else { var d = Math.min(0.06, t - t0), n = Math.ceil(d / 0.006); for (k = 0; k < n; k++) pas(d / n); } t0 = t; var u0 = S.px(1) - S.px(0), X0 = S.px(0), Y0 = S.py(0), g = S.ctx, ka = G.ech(S) * 0.6, f0 = g.createRadialGradient(X0, Y0, 0, X0, Y0, 3.6 * u0); [[0, '#050B18'], [0.1, '#0B2142'], [0.277, '#22588F'], [0.279, '#3B7DB5'], [0.55, '#8DC0E2'], [1, '#D3E9F7']].forEach(function (q) { f0.addColorStop(q[0], q[1]); }); g.fillStyle = f0; g.fillRect(0, 0, S.W, S.H); G.disque(S, 0, 0, 1, null, '#FFB3A6', 2.6);
      FL.forEach(function (f) { var v = Math.min(2.4, Math.pow(f[0], -0.5)), c = Math.cos(f[1]), s = Math.sin(f[1]); T.trait(S, (f[0] + 0.16 * v) * c, (f[0] + 0.16 * v) * s, f[0] * c, f[0] * s, 'rgba(255,255,255,' + Math.min(0.85, 0.35 + 0.2 * v).toFixed(2) + ')', 1.8); }); G.eclat(S, 0, 0, 0.2 * u0, '#000000', 'rgba(0,0,0,0)');
      var der = null, m = 0, no = 0; g.lineJoin = 'round'; g.beginPath(); P.slice(36).concat(P.slice(0, 36)).forEach(function (p) { if (!p[4]) { der = null; no++; return; } m = Math.max(m, Math.hypot(p[0], p[1])); if (der) g.lineTo(S.px(p[0]), S.py(p[1])); else g.moveTo(S.px(p[0]), S.py(p[1])); der = p; }); if (!no) g.closePath(); [['rgba(255,214,110,.3)', 12], ['rgba(255,205,90,.55)', 6.5], ['#FFE9A8', 2.8]].forEach(function (q) { g.strokeStyle = q[0]; g.lineWidth = q[1]; g.stroke(); }); G.perle(S, r0, 0, 6.5, 'ocre', '#fff');
      var v = Math.pow(r0, -0.5); info.innerHTML = 'Le courant va à ' + b(nf(v, 2) + ' <i>c</i>') + '. ' + (r0 > 1.02 ? 'Face au courant, la lumière avance encore. <b>Une partie de l\'éclair s\'échappe.</b>' : r0 > 0.98 ? 'Face au courant, la lumière fait du sur-place. <b>C\'est l\'horizon.</b>' : 'Face au courant, la lumière recule. <b>L\'éclair tout entier est emporté vers le centre.</b>');
    }
    D.slider(ctl, 'distance au centre', 0.5, 2.5, 0.05, r0, function (x) { return Math.abs(x - 1) < 0.01 ? 'horizon' : nf(x, 2); }, function (x) { r0 = x; F.t = 0; t0 = 1; dessiner(0); if (!F.an.anime) for (k = 0; k < 10; k++) dessiner(0.06 * (k + 1)); }); init();
    var F = G.film(host, T.boutons(ctl), S, dessiner, function () { return r0 < 1 ? 1.4 : 3.4; }, 0.7, 0); if (!F.an.anime) for (k = 0; k < 12; k++) dessiner(0.06 * (k + 1));
  }

  /* ---------- les cônes de lumière, dans deux systèmes de coordonnées ---------- */
  function Cones(host) {
    var r = 1.8, z = T.duo(host), r4 = [-0.14, 4.1, -0.38, 4.15], A = G.cad(z[0], r4, 'Avec les montres lointaines, les cônes se ferment à l\'horizon.', 330), B = G.cad(z[1], r4, 'Avec les coordonnées du voyageur, les cônes basculent.', 330), info = T.infos(host, 'À la distance <b>0,00</b>, le cône penche mais son bord droit s\'éloigne encore. <b>On peut toujours repartir.</b>'), ctl = T.commandes(host);
    T.sous(z[0], 'heure des montres lointaines'); T.sous(z[1], 'heure réglée sur la lumière qui tombe');[A, B].forEach(function (S) { T.etq(S, 'distance', 3.95, -0.2, 'e', C.doux); T.etq(S, 'horizon', 1.06, 3.95, 's', C.rouge); });
    function dirs(x, ef) { var f = 1 - 1 / x, a, c; if (ef) { a = [-1, 1]; c = Math.abs(x - 1) < 1e-3 ? [0, 1] : x > 1 ? [1, (x + 1) / (x - 1)] : [-1, (1 + x) / (1 - x)]; } else if (Math.abs(f) < 1e-3) { a = [0, 1]; c = [0, 1]; } else if (x > 1) { a = [-1, 1 / f]; c = [1, 1 / f]; } else { a = [-1, 1 / Math.abs(f)]; c = [-1, -1 / Math.abs(f)]; } return [a, c].map(function (d) { var n = Math.hypot(d[0], d[1]); return [d[0] / n, d[1] / n]; }); }
    function cone(S, x, t, L, ef, fort) { var d = dirs(x, ef); R.poly(S, [[x, t], [x + L * d[0][0], t + L * d[0][1]], [x + L * d[1][0], t + L * d[1][1]]], fort ? G.halo(S, S.px(x), S.py(t), 0, S.px(L) - S.px(0), 'rgba(255,226,140,.95)', 'rgba(240,170,40,.55)') : 'rgba(110,130,160,.26)', fort ? C.ocre : '#8092A8', fort ? 2.4 : 1.2); if (fort) G.perle(S, x, t, 7, 'rose', '#fff'); }
    function dessiner() {
      [A, B].forEach(function (S, n) {
        G.papier(S); G.rect(S, 0, 0, 1, 4.15, G.rampe(S, S.px(0), 0, S.px(1), 0, ['#9AA5B5', '#E9DAD9'])); T.trait(S, 0, 0, 4, 0, C.gris, 1.2); T.trait(S, 1, 0, 1, 4.15, C.rouge, 3); T.trait(S, 0, 0, 0, 4.15, '#0F172A', 5);
        [0.35, 0.68, 1.25, 1.8, 2.5, 3.3].forEach(function (x) { if (Math.abs(x - r) > 0.17) cone(S, x, 0.55, 0.5, n, false); }); cone(S, r, 2, 1.05, n, true);
      });
      info.innerHTML = 'À la distance ' + b(nf(r, 2)) + ', ' + (r > 1.02 ? 'le cône penche mais son bord droit s\'éloigne encore. <b>On peut toujours repartir.</b>' : r > 0.98 ? 'le bord droit du cône est vertical. <b>La lumière elle-même fait du sur-place.</b>' : 'le cône entier regarde vers la gauche. <b>Se rapprocher du centre n\'est plus un choix, c\'est l\'avenir.</b>');
    }
    D.slider(ctl, 'distance au centre', 0.3, 3.2, 0.05, r, function (x) { return Math.abs(x - 1) < 0.01 ? 'horizon' : nf(x, 2); }, function (x) { r = x; dessiner(); }); dessiner(); T.suivre([A, B], dessiner);
  }
  T.poser({ 'ge-rindler': Rindler, 'ge-riviere': Riviere, 'ge-cones': Cones });
})();
