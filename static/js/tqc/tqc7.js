/* TQC, partie 7 : câblages de Wick (tq-wick), distribution angulaire de la diffusion (tq-diffusion). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  function Wick(host) {
    var n = 4, groupe = false, L = [], k = 0, acc = 0;
    var S = T.cadre(host, 0.6, [-1.75, 1.75, -1.05, 1.05], 'Points reliés deux à deux.', 480), info = T.infos(host, 'Câblage <b>000</b> sur <b>105</b> : deux boucles et deux lignes communes (72 câblages sur 105).'), ctl = T.commandes(host);
    function apparier(r) { if (!r.length) return [[]]; var a = r[0], o = [], i; for (i = 1; i < r.length; i++) { apparier(r.slice(1, i).concat(r.slice(i + 1))).forEach(function (q) { o.push([[a, r[i]]].concat(q)); }); } return o; }
    function init() { var r = []; for (var i = 0; i < n; i++) r.push(i); L = apparier(r); if (groupe) { // un représentant de chaque sorte d'abord
        L.sort(function () { return Math.random() - 0.5; }); } k = 0; }
    function pos(i) {
      if (!groupe) { var a = TAU * (i + 0.5) / n + Math.PI / 2; return [0.85 * Math.cos(a), 0.85 * Math.sin(a), 0, 0]; }
      var g = i < 4 ? -0.62 : 0.62, b = Math.PI / 4 + (i % 4) * Math.PI / 2; return [g + 0.15 * Math.cos(b), 0.15 * Math.sin(b), Math.cos(b), Math.sin(b)];
    }
    function dessiner() {
      T.effacer(S); var g = S.ctx, c = [C.bleu, C.rose, C.vert, C.ocre, C.violet];
      L[k].forEach(function (p, j) {
        var a = pos(p[0]), b = pos(p[1]), q = groupe ? 0.75 : 0.15, u = Math.abs(S.px(1) - S.px(0));
        g.strokeStyle = groupe ? C.bleu : c[j % 5]; g.lineWidth = 2.8; g.beginPath(); g.moveTo(S.px(a[0]), S.py(a[1]));
        if (groupe) { var A = [a[0] + q * a[2], a[1] + q * a[3]], B = [b[0] + q * b[2], b[1] + q * b[3]]; g.bezierCurveTo(S.px(A[0]), S.py(A[1]), S.px(B[0]), S.py(B[1]), S.px(b[0]), S.py(b[1])); }
        else g.quadraticCurveTo(S.px((a[0] + b[0]) * q), S.py((a[1] + b[1]) * q), S.px(b[0]), S.py(b[1]));
        g.stroke();
      });
      if (groupe) [-0.62, 0.62].forEach(function (x) { for (var i = 0; i < 4; i++) { var b = Math.PI / 4 + i * Math.PI / 2; T.trait(S, x, 0, x + 0.15 * Math.cos(b), 0.15 * Math.sin(b), C.bleu, 2.8); } T.rond(S, x, 0, 8, C.rouge, '#fff'); });
      else for (var i = 0; i < n; i++) { var p = pos(i); T.rond(S, p[0], p[1], 7, C.encre, '#fff'); }
      var t = '';
      if (groupe) { var m = L[k].filter(function (p) { return (p[0] < 4) !== (p[1] < 4); }).length; t = m === 0 ? ' : deux « huit » du vide, séparés (9 câblages sur 105)' : m === 2 ? ' : deux boucles et deux lignes communes (72 câblages sur 105)' : ' : quatre lignes communes (24 câblages sur 105)'; }
      info.innerHTML = 'Câblage <b>' + (k + 1) + '</b> sur <b>' + L.length + '</b>' + t + '.';
    }
    var b1 = T.boutons(ctl);
    T.choix(b1, [[4, '4 champs'], [6, '6 champs'], [8, '8 champs'], ['v', 'Deux vertex <span class="sym"><i>φ</i>⁴</span>']], 4, function (v) { groupe = v === 'v'; n = groupe ? 8 : v; init(); dessiner(); });
    var b2 = T.boutons(ctl); D.bouton(b2, 'Suivant', function () { k = (k + 1) % L.length; dessiner(); });
    init(); T.animer(host, function (dt) { acc += dt; if (acc > (groupe ? 1.6 : n === 8 ? 0.45 : 1)) { acc = 0; k = (k + 1) % L.length; dessiner(); } }, b2);
    dessiner(); T.suivre(S, dessiner);
  }

  function Diffusion(host) {
    var E = 3, mu = 0.6, mode = 't', P = [], M = 1, cdf = [], d = T.duo(host);
    var A = T.cadre(d[0], 1, [-1, 1, -1, 1], 'Particules diffusées depuis une cible centrale.', 320), B = T.cadre(d[1], 1, [-18, 188, -0.16, 1.12], 'Section efficace différentielle en fonction de l\'angle.', 320);
    T.etq(B, 'angle <span class="sym"><i>θ</i></span>', 186, -0.09, 'e', C.doux); T.etq(B, '<span class="sym">d<i>σ</i>/dΩ</span>', -14, 1.05, 's', C.rose); T.etq(B, '90°', 90, -0.09, 'c', C.doux);
    var info = T.infos(host, 'Section efficace totale (unité arbitraire) : <b>0,000</b>. Cherchez <span class="sym"><i>E</i> = <i>μ</i></span>.'), ctl = T.commandes(host);
    function m2(th) {
      var p2 = E * E / 4 - 1, c = Math.cos(th), t = -2 * p2 * (1 - c), u = -2 * p2 * (1 + c), s = E * E, re = 1 / (t - mu * mu), im = 0;
      if (mode === 'u') re += 1 / (u - mu * mu);
      if (mode === 's') { var a = s - mu * mu, g = 0.08 * mu, q = a * a + g * g; re += a / q; im = -g / q; }
      return re * re + im * im;
    }
    function calc() {
      var i, s = 0; M = 0; cdf = [0]; var th0 = 0.06;
      for (i = 0; i <= 180; i++) { var v = m2(Math.max(th0, i * Math.PI / 180)); if (v > M) M = v; s += v * Math.sin(i * Math.PI / 180); cdf.push(s); }
      var tot = s * TAU * Math.PI / 180 / (E * E); cdf = cdf.map(function (x) { return x / s; }); P = [];
      info.innerHTML = 'Section efficace totale (unité arbitraire) : <b>' + nf(tot, tot < 1 ? 3 : 1) + '</b>.' + (mode === 's' ? (Math.abs(E - mu) < 0.12 ? ' <b style="color:' + C.rose + '">Résonance&nbsp;!</b>' : mu > 2.05 ? ' Cherchez <span class="sym"><i>E</i> = <i>μ</i></span>.' : '') : '');
    }
    function tirer() { var r = Math.random(), i = 0; while (i < 180 && cdf[i + 1] < r) i++; return i * Math.PI / 180 * (Math.random() < 0.5 ? 1 : -1); }
    function dessiner() {
      T.effacer(A); T.trait(A, -1, 0, -0.06, 0, C.ocre, 1.4, [5, 4]); T.rond(A, 0, 0, 6, C.rouge, '#fff');
      P.forEach(function (q) { if (q[1] < 0) T.rond(A, q[1], q[2], 2.4, C.ocre); else T.rond(A, q[1] * Math.cos(q[0]), q[1] * Math.sin(q[0]), 2.4, C.bleu); });
      T.effacer(B); T.trait(B, 0, 0, 185, 0, C.gris, 1); T.trait(B, 0, 0, 0, 1.08, C.gris, 1); T.trait(B, 90, 0, 90, 0.02, C.gris, 1);
      T.trace(B, function (a) { return m2(Math.max(0.0, a * Math.PI / 180)) / Math.max(M, m2(0)); }, 0, 180, 180, C.rose, 2.6);
    }
    var bt = T.boutons(ctl); T.choix(bt, [['t', 'Discernables : <span class="sym"><i>t</i></span>'], ['u', 'Identiques : <span class="sym"><i>t</i> + <i>u</i></span>'], ['s', 'Antipsion : <span class="sym"><i>t</i> + <i>s</i></span>']], 't', function (v) { mode = v; calc(); dessiner(); });
    D.slider(ctl, 'énergie <span class="sym"><i>E</i></span> (en <span class="sym"><i>m</i></span>)', 2.1, 8, 0.05, E, function (v) { return nf(v, 2); }, function (v) { E = v; calc(); dessiner(); });
    D.slider(ctl, 'masse du phion <span class="sym"><i>μ</i></span> (en <span class="sym"><i>m</i></span>)', 0.1, 7, 0.1, mu, function (v) { return nf(v, 1); }, function (v) { mu = v; calc(); dessiner(); });
    var b2 = T.boutons(ctl); calc();
    T.animer(host, function (dt) { for (var i = 0; i < 2; i++) if (P.length < 420) P.push([tirer(), -1 - Math.random() * 0.05, (Math.random() - 0.5) * 0.02]); P.forEach(function (q) { q[1] += 0.9 * dt; }); P = P.filter(function (q) { return q[1] < 1.4; }); dessiner(); }, b2);
    dessiner(); T.suivre([A, B], dessiner);
  }
  T.poser({ 'tq-wick': Wick, 'tq-diffusion': Diffusion });
})();
