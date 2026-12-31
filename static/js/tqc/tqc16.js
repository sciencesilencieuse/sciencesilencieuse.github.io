/* TQC, partie 16 : écran du vide (tq-ecran), course de alpha (tq-course), avance du spin (tq-gyro). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU, AL = 1 / 137.036;

  // charge vue à la distance r (en longueurs de Compton réduites), potentiel d'Uehling
  function uehling(r) { var s = 0, n = 400, i, w; for (i = 0; i < n; i++) { w = (i + 0.5) / n; var x = w * 30, u = Math.cosh(x), f = Math.exp(-2 * r * u) * (1 + 0.5 / (u * u)) * Math.pow(Math.sinh(x), 2) / (u * u); s += f; } return 2 * AL / (3 * Math.PI) * s * 30 / n; }

  function Ecran(host) {
    var lr = 0.6, S = T.cadre(host, 0.62, [-1.61, 1.61, -1, 1], 'Charge entourée de paires du vide.', 480), P = T.cadre(host, 0.36, [-9, 1.4, -0.4, 3.9], 'Charge apparente en fonction de la distance.', 560), info = T.infos(host), ctl = T.commandes(host), pr = [], i;
    T.etq(P, 'supplément de charge (%)', -8.9, 3.55, 's', C.doux); T.etq(P, 'distance (longueur de Compton = 1, log)', 1.3, -0.2, 'e', C.doux);
    function naitre(q) { q.a = Math.random() * TAU; q.r = 0.12 + 0.8 * Math.pow(Math.random(), 1.2); q.t = 0; q.T = 0.7 + 1.1 * Math.random(); q.b = (Math.random() - 0.5) * 1.1; } for (i = 0; i < 90; i++) { var q = {}; naitre(q); q.t = Math.random() * q.T; pr.push(q); }
    var X = [], Y = []; for (i = 0; i <= 90; i++) { X.push(-9 + 10.4 * i / 90); Y.push(100 * uehling(Math.pow(10, X[i]))); }
    function dessiner() {
      T.effacer(S); var g = S.ctx, R = 0.1 + 0.88 * (lr + 9) / 10.4; pr.forEach(function (q) { var f = Math.sin(Math.PI * q.t / q.T), l = 0.055 * f, x = q.r * Math.cos(q.a), y = q.r * Math.sin(q.a), c = Math.cos(q.a + q.b), s = Math.sin(q.a + q.b); g.globalAlpha = 0.85 * f; T.trait(S, x - l * c, y - l * s, x + l * c, y + l * s, C.gris, 1.4); T.rond(S, x - l * c, y - l * s, 4, C.rose); T.rond(S, x + l * c, y + l * s, 4, C.bleu); g.globalAlpha = 1; });
      T.rond(S, 0, 0, 9, C.bleu, '#fff'); g.strokeStyle = C.ocre; g.lineWidth = 2.4; g.beginPath(); g.arc(S.px(0), S.py(0), S.px(R) - S.px(0), 0, TAU); g.stroke();
      T.effacer(P); T.trait(P, -9, 0, 1.4, 0, C.gris, 1.2); T.courbe(P, X, Y, C.bleu, 2.4); var u = 100 * uehling(Math.pow(10, lr)); T.trait(P, lr, 0, lr, u, C.ocre, 1.4, [4, 4]); T.rond(P, lr, u, 6, C.ocre, '#fff');
      info.innerHTML = 'Charge vue à cette distance : <b>' + nf(1 + u / 100, 5) + ' e</b>.';
    }
    D.slider(ctl, 'distance de la sonde', -9, 1.4, 0.05, lr, function (v) { var m = 3.86e-13 * Math.pow(10, v), e = Math.floor(Math.log(m) / Math.LN10); return nf(m / Math.pow(10, e), 1) + ' · 10' + String(e).replace(/[-0-9]/g, function (c) { return c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }) + ' m'; }, function (v) { lr = v; dessiner(); });
    T.animer(host, function (dt) { pr.forEach(function (q) { q.t += dt; if (q.t > q.T) naitre(q); }); dessiner(); }, T.boutons(ctl)); dessiner(); T.suivre([S, P], dessiner);
  }

  function lignes(S, X, Y, x0, x1, y0, y1) { X.forEach(function (x) { T.trait(S, x, y0, x, y1, C.pale, 1); }); Y.forEach(function (y) { T.trait(S, x0, y, x1, y, C.pale, 1); }); }

  function Course(host) {
    var E = [['électron', 0.000511, 1], ['muon', 0.10566, 1], ['quarks légers', 0.97, 2], ['quark c', 1.4, 4 / 3], ['tau', 1.777, 1], ['quark b', 4.4, 1 / 3]], on = [true, false, false, false, false, false], x0 = Math.log(0.000511) / Math.LN10, S = T.cadre(host, 0.5, [x0 - 0.2, 2.6, 127, 138.2], 'Inverse de alpha en fonction de l\'énergie.', 600), info = T.infos(host, 'À 91 GeV : <b>1/000,0</b>. Le recensement est complet !'), ctl = T.commandes(host);
    var gx = [-3, -2, -1, 0, 1, 2], gy = [128, 130, 132, 134, 136]; ['1 MeV', '', '100 MeV', '1 GeV', '', '100 GeV'].forEach(function (t, i) { if (t) T.etq(S, t, gx[i], 127.35, 'c', C.doux); }); gy.forEach(function (y) { T.etq(S, '' + y, x0 - 0.15, y + 0.3, 's', C.doux); }); T.etq(S, '<span class="sym">1/<i>α</i></span>', x0 - 0.15, 137.75, 's', C.encre); T.etq(S, 'mesuré', 1.82, 128.3, 'e', C.rose);
    function val(mu) { var s = 137.036; E.forEach(function (e, i) { if (on[i] && mu > e[1]) s -= 2 / (3 * Math.PI) * e[2] * Math.log(mu / e[1]); }); return s; }
    function dessiner() { T.effacer(S); lignes(S, gx, gy, x0 - 0.2, 2.6, 127, 138.2); E.forEach(function (e, i) { if (on[i]) { var l = Math.log(e[1]) / Math.LN10; T.trait(S, l, 127, l, val(e[1]), C.ocre, 1, [3, 4]); } }); T.trace(S, function (l) { return val(Math.pow(10, l)); }, x0 - 0.2, 2.6, 300, C.bleu, 2.8); T.rond(S, 1.96, 128.9, 6, C.rose, '#fff'); var v = val(91.19); info.innerHTML = 'À 91 GeV : <b>1/' + nf(v, 1) + '</b>. ' + (Math.abs(v - 128.9) < 0.15 ? 'Le recensement est complet !' : 'Il manque des habitants.'); }
    var b = T.boutons(ctl); E.forEach(function (e, i) { var B = D.bouton(b, e[0], function () { on[i] = !on[i]; B.classList.toggle('actif', on[i]); B.setAttribute('aria-pressed', on[i]); dessiner(); }); if (B && on[i]) { B.classList.add('actif'); B.setAttribute('aria-pressed', true); } }); dessiner(); T.suivre(S, dessiner);
  }

  function Gyro(host) {
    var a = 0.05, ph = 0, S = T.cadre(host, 0.66, [-1.7, 1.7, -1.12, 1.12], 'Électron dans un champ magnétique, vitesse et spin.', 500), info = T.infos(host, 'Tours : <b>0000</b>. Avance du spin : <b>0000°</b>, soit 00,00 tours.'), ctl = T.commandes(host), acc = 1;
    T.etq(S, 'champ vers vous', 0, 0, 'c', C.gris); T.etq(S, 'vitesse', -1.62, 0.98, 's', C.bleu); T.etq(S, 'spin', -1.62, 0.82, 's', C.vert);
    function dessiner() {
      T.effacer(S); var g = S.ctx, i, j; for (i = -3; i <= 3; i++) for (j = -2; j <= 2; j++) { if (j === 0 && Math.abs(i) < 2) continue; T.rond(S, i * 0.5, j * 0.45, 1.6, C.gris); g.strokeStyle = C.pale; g.lineWidth = 1; g.beginPath(); g.arc(S.px(i * 0.5), S.py(j * 0.45), 5, 0, TAU); g.stroke(); }
      g.strokeStyle = C.gris; g.lineWidth = 1.4; g.beginPath(); g.arc(S.px(0), S.py(0), S.px(0.72) - S.px(0), 0, TAU); g.stroke();
      var x = 0.72 * Math.cos(ph), y = 0.72 * Math.sin(ph), v = ph + Math.PI / 2, s = v + a * ph; g.fillStyle = 'rgba(46,125,90,.18)'; var A = (a * ph) % TAU; g.beginPath(); g.moveTo(S.px(x), S.py(y)); g.arc(S.px(x), S.py(y), 26, -v, -(v + A), true); g.closePath(); g.fill();
      T.fleche(S, x, y, x + 0.36 * Math.cos(v), y + 0.36 * Math.sin(v), C.bleu, 3, 10); T.fleche(S, x, y, x + 0.3 * Math.cos(s), y + 0.3 * Math.sin(s), C.vert, 4, 10); T.rond(S, x, y, 7, C.encre);
      var n = ph / TAU, av = a * ph * 180 / Math.PI; info.innerHTML = 'Tours : <b>' + nf(n, n < 100 ? 1 : 0) + '</b>. Avance du spin : <b>' + nf(av, av < 100 ? 1 : 0) + '°</b>' + (av > 360 ? ', soit ' + nf(av / 360, 2) + ' tour' + (av >= 720 ? 's' : '') : '') + '.';
    }
    var sl = D.slider(ctl, 'anomalie <span class="sym"><i>a</i></span>', 0, 0.15, 0.001, a, function (v) { return Math.abs(v - 0.00116) < 1e-5 ? '0,00116' : nf(v, 3); }, function (v) { a = v; ph = 0; dessiner(); });
    var b = T.boutons(ctl); D.bouton(b, '<span class="sym"><i>g</i> = 2</span> exactement', function () { a = 0; sl.set(0); ph = 0; dessiner(); }); D.bouton(b, 'Vraie valeur', function () { sl.set(0.001); a = 0.00115965; ph = 0; dessiner(); }); D.bouton(b, '+ 100 tours', function () { ph += 100 * TAU; dessiner(); }); T.animer(host, function (dt) { ph += dt * 2.4; dessiner(); }, T.boutons(ctl)); dessiner(); T.suivre(S, dessiner);
  }
  T.poser({ 'tq-ecran': Ecran, 'tq-course': Course, 'tq-gyro': Gyro });
})();
