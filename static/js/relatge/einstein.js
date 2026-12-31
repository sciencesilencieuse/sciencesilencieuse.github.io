/* Relativité générale, page 4 : l'équation d'Einstein.
   ge-tenseur, ge-cafe, ge-bord, ge-lambda */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, R = window.Rel, G = window.RG;
  if (!G) return;
  var C = T.C, TAU = D.TAU, nf = D.nf, b = G.b;

  /* ---------- les seize cases du tenseur énergie-impulsion ---------- */
  function Tenseur(host) {
    var ax = ['t', 'x', 'y', 'z'], cas = 0, ij = [0, 0], k, N = 46, P = [], bs = [], t0 = 0;
    var COUL = [C.violet, C.bleu, C.vert, C.ocre], z = T.duo(host), M = D.el('div', 'dyn-btns ge-mat'), S; z[0].appendChild(M);
    S = T.cadre(z[1], 0.75, [-2, 2, -1.5, 1.5], 'Une boîte pleine de grains, au repos ou en mouvement.', 320);
    var info = T.infos(host, 'Quantité de mouvement selon <i>x</i>, transportée selon <i>y</i>. <b>C\'est un cisaillement</b>&nbsp;: une couche de grains en entraîne une autre, comme dans un miel qui coule.'), ctl = T.commandes(host);
    function genre(i, j) { return !i && !j ? 0 : !i || !j ? 1 : i === j ? 2 : 3; }
    for (k = 0; k < 16; k++) (function (i, j) {
      var bt = D.bouton(M, R.s('<i>T</i><sup>' + ax[i] + ax[j] + '</sup>'), function () { ij = [i, j]; cas = genre(i, j); bs.forEach(function (o) { o.setAttribute('aria-pressed', o === bt); }); F.maj(); });
      bt.style.setProperty('--k', COUL[genre(i, j)]); bt.setAttribute('aria-pressed', !i && !j); bs.push(bt);
    })(Math.floor(k / 4), k % 4);
    for (k = 0; k < N; k++) P.push([G.hasard(k) * 4 - 2, G.hasard(k + 60) * 3 - 1.5, TAU * G.hasard(k + 120)]);
    function dessiner(t) {
      var dt = Math.max(0, Math.min(0.05, t - t0)), c = COUL[cas], v = 0.8, i = ij[0], j = ij[1], n = Math.max(i, j); t0 = t; T.effacer(S);
      var ang = n === 1 ? 0 : n === 2 ? TAU / 4 : TAU / 8;
      P.forEach(function (p, m) {
        var vx = 0, vy = 0; if (cas === 1) { vx = v * Math.cos(ang); vy = v * Math.sin(ang); } else if (cas === 2) { var s = m % 2 ? 1 : -1; vx = n === 2 ? 0 : v * s * (n === 3 ? 0.7 : 1); vy = n === 1 ? 0 : v * s * (n === 3 ? 0.7 : 1); } else if (cas === 3) { vx = v * 0.8; vy = v * 0.55; }
        p[0] += vx * dt; p[1] += vy * dt; if (p[0] > 2) p[0] -= 4; if (p[0] < -2) p[0] += 4; if (p[1] > 1.5) p[1] -= 3; if (p[1] < -1.5) p[1] += 3;
        if (Math.abs(p[0]) < 1.3 && Math.abs(p[1]) < 1) { if (cas) T.fleche(S, p[0], p[1], p[0] + 0.36 * vx, p[1] + 0.36 * vy, c, 1.8, 6); T.rond(S, p[0], p[1], 4.2, c); } else T.rond(S, p[0], p[1], 3.2, '#D5DDE6');
      });
      G.rect(S, -1.3, -1, 1.3, 1, null, C.encre, 2.6); if (cas === 1 || cas === 2) { if (n !== 2) T.trait(S, 1.3, -1, 1.3, 1, c, 5); if (n !== 1) T.trait(S, -1.3, 1, 1.3, 1, c, 5); } if (cas === 3) T.trait(S, -1.3, 1, 1.3, 1, c, 5);
      var I = '<i>' + ax[i] + '</i>', J = '<i>' + ax[j] + '</i>', q = i ? 'Quantité de mouvement selon ' + I : 'Énergie', w = j ? ', transportée selon ' + J : ', transportée dans le temps, donc simplement présente';
      info.innerHTML = q + w + '. ' + ['<b>C\'est la densité d\'énergie</b>&nbsp;: ce que contient la boîte au repos.', i ? '<b>C\'est une densité de quantité de mouvement.</b>' : '<b>C\'est un courant d\'énergie</b> qui sort de la boîte.', '<b>C\'est une pression</b>&nbsp;: les grains poussent sur la paroi.', '<b>C\'est un cisaillement</b>&nbsp;: une couche de grains en entraîne une autre, comme dans un miel qui coule.'][cas];
    }
    var F = G.film(host, T.boutons(ctl), S, dessiner, 1e6, 1, 0);
  }

  /* ---------- la boule de marc de café ---------- */
  function Cafe(host) {
    var cas = 'dehors', TM = 0.62, z = T.duo(host), A = R.cad(z[0], [-1.9, 1.9, -1.9, 1.9], 'Une boule de grains lâchée au repos.', 300), B = T.cadre(z[1], 0.85, [-0.1, 1.12, -0.18, 1.75], 'Le volume de la boule au cours du temps.', 310), info = T.infos(host, 'Volume&nbsp;: <b>0,00</b>. Autour, le vide. La boule s\'allonge vers la Terre, <b>mais son volume part à plat</b>&nbsp;: une marée déforme, elle ne comprime pas.'), ctl = T.commandes(host), N = 60, i;
    T.sous(z[0], 'les grains'); T.sous(z[1], 'leur volume'); T.etq(B, 'temps', 1.1, -0.1, 'e', C.doux); T.etq(B, 'volume', 0.02, 1.66, 's', C.doux);
    function axes(x) { var u = x * TM; return cas === 'dehors' ? [Math.cos(u), Math.cosh(Math.SQRT2 * u)] : cas === 'dedans' ? [Math.cos(1.2 * u), Math.cos(1.2 * u)] : [Math.cosh(0.9 * u), Math.cosh(0.9 * u)]; }
    function vol(x) { var a = axes(x); return a[0] * a[0] * a[1]; }
    function dessiner(t) {
      var u = Math.min(1, t), a = axes(u), k, g = A.ctx, xs = [], ys = []; T.effacer(A); T.effacer(B); var c = cas === 'dehors' ? C.bleu : cas === 'dedans' ? C.ocre : C.violet;
      if (cas === 'dedans') for (k = 0; k < 120; k++) T.rond(A, G.hasard(k + 300) * 3.8 - 1.9, G.hasard(k + 500) * 3.8 - 1.9, 2.4, '#E9D3B4'); if (cas === 'dehors') { T.trait(A, 0, -1.3, 0, -1.85, C.gris, 1.5, [3, 4]); T.fleche(A, -1.6, -1.2, -1.6, -1.8, '#7D9A6B', 3, 9); }
      G.disque(A, 0, 0, 1.05, null, '#CBD5E1', 1.6); g.beginPath(); g.ellipse(A.px(0), A.py(0), 1.05 * a[0] * A.W / 3.8, 1.05 * a[1] * A.W / 3.8, 0, 0, TAU); g.globalAlpha = 0.12; g.fillStyle = c; g.fill(); g.globalAlpha = 1; g.strokeStyle = c; g.lineWidth = 2.4; g.stroke();
      for (k = 0; k < N; k++) { var r = 0.98 * Math.sqrt((k + 0.5) / N), f = 2.39996 * k; T.rond(A, r * Math.cos(f) * a[0], r * Math.sin(f) * a[1], 3.4, '#6B4430'); }
      T.trait(B, 0, 0, 1.1, 0, C.gris, 1.2); T.trait(B, 0, 0, 0, 1.6, C.gris, 1.2); T.trait(B, 0, 1, 1.08, 1, '#CBD5E1', 1.4, [4, 5]); for (k = 0; k <= 50; k++) { xs.push(u * k / 50); ys.push(vol(u * k / 50)); } T.courbe(B, xs, ys, c, 3.4); T.rond(B, xs[50], ys[50], 5.5, c, '#fff');
      info.innerHTML = 'Volume&nbsp;: ' + b(nf(vol(u), 2)) + '. ' + { dehors: 'Autour, le vide. La boule s\'allonge vers la Terre, <b>mais son volume part à plat</b>&nbsp;: une marée déforme, elle ne comprime pas.', dedans: 'La boule baigne dans la matière. <b>Son volume diminue</b>, d\'autant plus vite que la matière est dense.', noire: 'Rien que de l\'énergie du vide, dont la pression est négative. <b>Le volume augmente.</b>' }[cas];
    }
    T.choix(T.boutons(ctl), [['dehors', 'Au-dessus de la Terre'], ['dedans', 'Au milieu de la matière'], ['noire', 'Loin des galaxies']], cas, function (x) { cas = x; F.t = F.an.anime ? 0 : 1; F.maj(); });
    var F = G.film(host, T.boutons(ctl), [A, B], dessiner, 1.5, 0.4, 1);
  }

  /* ---------- le bord d'un bord ---------- */
  function Bord(host) {
    var n = 2, S = R.cad(host, [-1.75, 1.75, -1.5, 1.5], 'Un cube dont les faces sont bordées de flèches.', 380), info = T.infos(host, 'Faces assemblées : <b>0</b>. Bords parcourus deux fois, en sens contraires : <b>00</b>. Bords restés seuls : <b>0</b>.'), ctl = T.commandes(host), V = G.vue(0.55, 0.45);
    var FA = [[[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]], [[1, 1, -1], [-1, 1, -1], [-1, 1, 1], [1, 1, 1]], [[1, -1, 1], [1, 1, 1], [-1, 1, 1], [-1, -1, 1]], [[-1, 1, -1], [-1, -1, -1], [-1, -1, 1], [-1, 1, 1]], [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]], [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]]], NO = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [-1, 0, 0], [0, -1, 0], [0, 0, -1]], COL = [C.bleu, C.vert, C.ocre, C.violet, C.rose, C.rouge], s = 0.78;
    function dessiner() {
      T.effacer(S); var E = {}, f, k, nb = 0, seul = 0; for (f = 0; f < n; f++) for (k = 0; k < 4; k++) { var a = FA[f][k].join(), c = FA[f][(k + 1) % 4].join(), id = a < c ? a + '|' + c : c + '|' + a; E[id] = (E[id] || 0) + 1; } Object.keys(E).forEach(function (q) { if (E[q] === 2) nb++; else seul++; });
      function p3(q) { return V([q[0] * s, q[1] * s, q[2] * s]); }
      FA[0].concat(FA[3]).forEach(function (q) { FA[0].concat(FA[3]).forEach(function (w) { if (Math.abs(q[0] - w[0]) + Math.abs(q[1] - w[1]) + Math.abs(q[2] - w[2]) === 2) { var a = p3(q), c = p3(w); T.trait(S, a[0], a[1], c[0], c[1], '#E2E8F0', 1.4); } }); });
      for (var o = 5; o >= 0; o--) if (o < n) (function (f) {
        var P = FA[f], dev = V(NO[f])[2] > 0; S.ctx.globalAlpha = dev ? 0.16 : 0.07; R.poly(S, P.map(p3), COL[f]); S.ctx.globalAlpha = 1;
        for (k = 0; k < 4; k++) { var a = P[k], c = P[(k + 1) % 4], id = a.join() < c.join() ? a.join() + '|' + c.join() : c.join() + '|' + a.join(), dbl = E[id] === 2, i = 0.84, x = [0, 1, 2].map(function (m) { return NO[f][m] ? a[m] : a[m] * i + (c[m] - a[m]) * 0.08; }), y = [0, 1, 2].map(function (m) { return NO[f][m] ? c[m] : c[m] * i - (c[m] - a[m]) * 0.08; }), u = p3(x), w = p3(y); S.ctx.globalAlpha = dev ? 1 : 0.35; T.fleche(S, u[0], u[1], w[0], w[1], dbl ? '#A8B3C0' : COL[f], dbl ? 2 : 3.6, 9); S.ctx.globalAlpha = 1; }
      })(o);
      info.innerHTML = 'Faces assemblées : ' + b(n) + '. Bords parcourus deux fois, en sens contraires : ' + b(nb) + '. Bords restés seuls : ' + b(seul) + '.';
    }
    D.slider(ctl, 'faces assemblées', 1, 6, 1, n, function (x) { return '' + x; }, function (x) { n = x; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- l'univers en équilibre d'Einstein ---------- */
  function Lambda(host) {
    var e = 0.02, z = T.duo(host), A = R.cad(z[0], [-2.3, 2.3, -2.1, 2.1], 'Des galaxies retenues entre deux tendances contraires.', 300), B = T.cadre(z[1], 0.85, [0.1, 2.3, -3.2, -1.2], 'Une bille au sommet d\'une colline.', 320), info = T.infos(host, 'Taille : <b>0,00</b>. L\'attraction l\'emporte, <b>et tout s\'effondre</b>. Plus il rétrécit, plus elle gagne.'), ctl = T.commandes(host), TR;
    T.sous(z[0], 'l\'univers'); T.sous(z[1], 'la même chose, en bille sur une colline'); T.etq(B, 'taille →', 2.28, -3.05, 'e', C.doux);
    function calcul() { var a = 1 + e, v = 0, n; TR = [a]; for (n = 0; n < 1400; n++) { v += 0.005 * (a - 1 / (a * a)); a += 0.005 * v; if (a < 0.4 || a > 2.05) break; if (n % 5 === 4) TR.push(a); } }
    function U(a) { return -1 / a - a * a / 2; }
    function dessiner(t) {
      var a = TR[Math.min(TR.length - 1, Math.floor(t * 40))], k, xs = [], ys = []; T.effacer(A); T.effacer(B); G.disque(A, 0, 0, a, 'rgba(107,79,160,.07)', '#CFC3E4', 1.4);
      for (k = 0; k < 34; k++) { var r = 0.95 * a * Math.sqrt((k + 0.5) / 34), f = 2.39996 * k, g = A.ctx; g.save(); g.translate(A.px(r * Math.cos(f)), A.py(r * Math.sin(f))); g.rotate(6 * G.hasard(k)); g.beginPath(); g.ellipse(0, 0, 6, 2.8, 0, 0, TAU); g.fillStyle = C.violet; g.fill(); g.restore(); }
      for (k = 0; k <= 80; k++) { xs.push(0.36 + 1.84 * k / 80); ys.push(U(xs[k])); } R.poly(B, xs.map(function (x, q) { return [x, ys[q]]; }).concat([[2.2, -2.9], [0.36, -2.9]]), '#F1F5F9'); T.courbe(B, xs, ys, C.gris, 2.6); T.trait(B, 1, -2.9, 1, U(1), '#CBD5E1', 1.3, [3, 4]); T.rond(B, a, U(a) + 0.045, 8, C.rose, '#fff');
      info.innerHTML = 'Taille : ' + b(nf(a, 2)) + '. ' + (Math.abs(e) < 0.001 ? 'L\'équilibre est parfait, <b>tant que rien ne bouge</b>.' : e < 0 ? 'L\'attraction l\'emporte, <b>et tout s\'effondre</b>. Plus il rétrécit, plus elle gagne.' : 'La répulsion l\'emporte, <b>et tout s\'envole</b>. Plus il grandit, plus elle gagne.');
    }
    D.slider(ctl, 'petit écart de départ', -0.05, 0.05, 0.01, e, function (x) { return Math.abs(x) < 0.001 ? 'aucun' : G.signe(100 * x, 0) + ' %'; }, function (x) { e = Math.abs(x) < 0.001 ? 0 : x; calcul(); F.t = F.an.anime ? 0 : 99; F.maj(); }); calcul();
    var F = G.film(host, T.boutons(ctl), [A, B], dessiner, function () { return TR.length / 40 + 1; }, 1, 99);
  }
  T.poser({ 'ge-tenseur': Tenseur, 'ge-cafe': Cafe, 'ge-bord': Bord, 'ge-lambda': Lambda });
})();
