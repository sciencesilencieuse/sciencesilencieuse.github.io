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
    S = G.cadre(z[1], 0.75, [-2, 2, -1.5, 1.5], 'Une boîte pleine de grains, au repos ou en mouvement.', 320);
    var info = T.infos(host, 'Quantité de mouvement selon <i>x</i>, transportée selon <i>y</i>. <b>C\'est un cisaillement</b>&nbsp;: une couche de grains en entraîne une autre, comme dans un miel qui coule.'), ctl = T.commandes(host);
    function genre(i, j) { return !i && !j ? 0 : !i || !j ? 1 : i === j ? 2 : 3; }
    for (k = 0; k < 16; k++) (function (i, j) {
      var bt = D.bouton(M, R.s('<i>T</i><sup>' + ax[i] + ax[j] + '</sup>'), function () { ij = [i, j]; cas = genre(i, j); bs.forEach(function (o) { o.setAttribute('aria-pressed', o === bt); }); F.maj(); });
      bt.style.setProperty('--k', COUL[genre(i, j)]); bt.setAttribute('aria-pressed', !i && !j); bs.push(bt);
    })(Math.floor(k / 4), k % 4);
    for (k = 0; k < N; k++) P.push([G.hasard(k) * 4 - 2, G.hasard(k + 60) * 3 - 1.5, TAU * G.hasard(k + 120)]);
    function dessiner(t) {
      var dt = Math.max(0, Math.min(0.05, t - t0)), c = COUL[cas], v = 0.8, i = ij[0], j = ij[1], n = Math.max(i, j); t0 = t; G.papier(S);
      var g = S.ctx, x0 = S.px(-1.3), y0 = S.py(1), NOM = ['violet', 'bleu', 'vert', 'ocre'][cas]; g.fillStyle = '#FFFFFF'; g.fillRect(x0, y0, S.px(1.3) - x0, S.py(-1) - y0);
      var ang = n === 1 ? 0 : n === 2 ? TAU / 4 : TAU / 8;
      P.forEach(function (p, m) {
        var vx = 0, vy = 0; if (cas === 1) { vx = v * Math.cos(ang); vy = v * Math.sin(ang); } else if (cas === 2) { var s = m % 2 ? 1 : -1; vx = n === 2 ? 0 : v * s * (n === 3 ? 0.7 : 1); vy = n === 1 ? 0 : v * s * (n === 3 ? 0.7 : 1); } else if (cas === 3) { vx = v * 0.8; vy = v * 0.55; }
        p[0] += vx * dt; p[1] += vy * dt; if (p[0] > 2) p[0] -= 4; if (p[0] < -2) p[0] += 4; if (p[1] > 1.5) p[1] -= 3; if (p[1] < -1.5) p[1] += 3;
        if (Math.abs(p[0]) < 1.3 && Math.abs(p[1]) < 1) { if (cas) T.fleche(S, p[0], p[1], p[0] + 0.36 * vx, p[1] + 0.36 * vy, c, 1.8, 6); G.perle(S, p[0], p[1], 5, NOM); } else T.rond(S, p[0], p[1], 3.2, '#CBD7E4');
      });
      G.boite(g, x0 - 2, y0 - 2, S.px(1.3) - x0 + 4, S.py(-1) - y0 + 4, 5); g.strokeStyle = '#7C8DA3'; g.lineWidth = 4; g.stroke(); if (cas === 1 || cas === 2) { if (n !== 2) T.trait(S, 1.3, -1, 1.3, 1, c, 5); if (n !== 1) T.trait(S, -1.3, 1, 1.3, 1, c, 5); } if (cas === 3) T.trait(S, -1.3, 1, 1.3, 1, c, 5);
      var I = '<i>' + ax[i] + '</i>', J = '<i>' + ax[j] + '</i>', q = i ? 'Quantité de mouvement selon ' + I : 'Énergie', w = j ? ', transportée selon ' + J : ', transportée dans le temps, donc simplement présente';
      info.innerHTML = q + w + '. ' + ['<b>C\'est la densité d\'énergie</b>&nbsp;: ce que contient la boîte au repos.', i ? '<b>C\'est une densité de quantité de mouvement.</b>' : '<b>C\'est un courant d\'énergie</b> qui sort de la boîte.', '<b>C\'est une pression</b>&nbsp;: les grains poussent sur la paroi.', '<b>C\'est un cisaillement</b>&nbsp;: une couche de grains en entraîne une autre, comme dans un miel qui coule.'][cas];
    }
    var F = G.film(host, T.boutons(ctl), S, dessiner, 1e6, 1, 0);
  }

  /* ---------- la boule de marc de café ---------- */
  function Cafe(host) {
    var cas = 'dehors', TM = 0.62, z = T.duo(host), A = G.cad(z[0], [-1.9, 1.9, -1.9, 1.9], 'Une boule de grains lâchée au repos.', 300), B = G.cadre(z[1], 0.85, [-0.1, 1.16, -0.2, 1.8], 'Le volume de la boule au cours du temps.', 310), info = T.infos(host, 'Volume&nbsp;: <b>0,00</b>. Autour, le vide. La boule s\'allonge vers la Terre, <b>mais son volume part à plat</b>&nbsp;: une marée déforme, elle ne comprime pas.'), ctl = T.commandes(host), N = 60, i;
    T.sous(z[0], 'les grains'); T.sous(z[1], 'leur volume'); T.etq(B, 'temps', 1.1, -0.1, 'e', C.doux); T.etq(B, 'volume', 0.02, 1.66, 's', C.doux);
    function grain(S, x, y, q, an) { var g = S.ctx; g.save(); g.translate(S.px(x), S.py(y)); g.rotate(an); g.fillStyle = '#6A4129'; g.beginPath(); g.ellipse(0, 0, q, 0.68 * q, 0, 0, TAU); g.fill(); g.strokeStyle = '#D9B48C'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(-0.8 * q, 0); g.quadraticCurveTo(-0.2 * q, -0.4 * q, 0, 0); g.quadraticCurveTo(0.2 * q, 0.4 * q, 0.8 * q, 0); g.stroke(); g.restore(); }
    function axes(x) { var u = x * TM; return cas === 'dehors' ? [Math.cos(u), Math.cosh(Math.SQRT2 * u)] : cas === 'dedans' ? [Math.cos(1.2 * u), Math.cos(1.2 * u)] : [Math.cosh(0.9 * u), Math.cosh(0.9 * u)]; }
    function vol(x) { var a = axes(x); return a[0] * a[0] * a[1]; }
    function dessiner(t) {
      var u = Math.min(1, t), a = axes(u), k, g = A.ctx, xs = [], ys = []; G.papier(B); var c = cas === 'dehors' ? C.bleu : cas === 'dedans' ? C.ocre : C.violet, ka = G.ech(A), clair = cas === 'dedans' ? 'rgba(120,72,20,.55)' : 'rgba(220,231,245,.6)';
      if (cas === 'dedans') G.plein(A, ['#F3DDBB', '#DDB27C']); else G.nuit(A); if (cas === 'dehors') G.terre(A, 0, -5.5, 4.1, true); if (cas === 'noire') { G.eclat(A, -1.2, 1.1, 90 * ka, 'rgba(150,110,220,.35)', 'rgba(150,110,220,0)'); G.eclat(A, 1.3, -1, 100 * ka, 'rgba(120,120,230,.3)', 'rgba(120,120,230,0)'); }
      if (cas === 'dedans') for (k = 0; k < 120; k++) T.rond(A, G.hasard(k + 300) * 3.8 - 1.9, G.hasard(k + 500) * 3.8 - 1.9, 2.6 * ka, 'rgba(150,95,35,.38)');
      g.setLineDash([4, 4]); G.disque(A, 0, 0, 1.05, null, clair, 1.4); g.setLineDash([]); g.beginPath(); g.ellipse(A.px(0), A.py(0), 1.05 * a[0] * A.W / 3.8, 1.05 * a[1] * A.W / 3.8, 0, 0, TAU); g.fillStyle = G.halo(A, A.px(-0.3), A.py(0.4), 0, 1.5 * A.W / 3.8, 'rgba(255,253,247,.97)', 'rgba(240,222,196,.93)'); g.fill(); g.strokeStyle = '#B98A55'; g.lineWidth = 2; g.stroke();
      for (k = 0; k < N; k++) { var r = 0.98 * Math.sqrt((k + 0.5) / N), f = 2.39996 * k; grain(A, r * Math.cos(f) * a[0], r * Math.sin(f) * a[1], 4.6 * ka, 6 * G.hasard(k)); }
      T.trait(B, 0, 0, 1.1, 0, C.gris, 1.2); T.trait(B, 0, 0, 0, 1.6, C.gris, 1.2); T.trait(B, 0, 1, 1.08, 1, '#CBD5E1', 1.4, [4, 5]); for (k = 0; k <= 50; k++) { xs.push(u * k / 50); ys.push(vol(u * k / 50)); } T.courbe(B, xs, ys, c, 3.4); T.rond(B, xs[50], ys[50], 5.5, c, '#fff');
      info.innerHTML = 'Volume&nbsp;: ' + b(nf(vol(u), 2)) + '. ' + { dehors: 'Autour, le vide. La boule s\'allonge vers la Terre, <b>mais son volume part à plat</b>&nbsp;: une marée déforme, elle ne comprime pas.', dedans: 'La boule baigne dans la matière. <b>Son volume diminue</b>, d\'autant plus vite que la matière est dense.', noire: 'Rien que de l\'énergie du vide, dont la pression est négative. <b>Le volume augmente.</b>' }[cas];
    }
    T.choix(T.boutons(ctl), [['dehors', 'Au-dessus de la Terre'], ['dedans', 'Au milieu de la matière'], ['noire', 'Loin des galaxies']], cas, function (x) { cas = x; F.t = F.an.anime ? 0 : 1; F.maj(); });
    var F = G.film(host, T.boutons(ctl), [A, B], dessiner, 1.5, 0.4, 1);
  }

  /* ---------- le bord d'un bord ---------- */
  function Bord(host) {
    var n = 2, S = G.E.scene(host, { label: 'Un cube dont les faces sont bordées de flèches.', w: 400, ratio: 0.86, min: [-1, -1, -1], max: [1, 1, 1], az: 0.55, ha: 0.45 }), info = T.infos(host, 'Faces assemblées : <b>0</b>. Bords parcourus deux fois, en sens contraires : <b>00</b>. Bords restés seuls : <b>0</b>.'), ctl = T.commandes(host);
    var FA = [[[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]], [[1, 1, -1], [-1, 1, -1], [-1, 1, 1], [1, 1, 1]], [[1, -1, 1], [1, 1, 1], [-1, 1, 1], [-1, -1, 1]], [[-1, 1, -1], [-1, -1, -1], [-1, -1, 1], [-1, 1, 1]], [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]], [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]]], NO = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [-1, 0, 0], [0, -1, 0], [0, 0, -1]], COL = [C.bleu, C.vert, C.ocre, C.violet, C.rose, C.rouge], GRIS = '#A3B1C2', FL;
    FA[0].concat(FA[3]).forEach(function (q, i, L) { L.forEach(function (w, j) { if (j > i && Math.abs(q[0] - w[0]) + Math.abs(q[1] - w[1]) + Math.abs(q[2] - w[2]) === 2) S.barre(q, w, 0.012, '#B6C3D1'); }); });
    /* chaque face : une vitre, et quatre flèches posées juste au-dessus, le long des bords */
    FL = FA.map(function (P, f) {
      var vitre = S.surface(1, 1, { couleur: COL[f], opacite: 0.24, ombre: false }).tracer(function (p, q) { return [0, 1, 2].map(function (m) { return P[0][m] + (P[1][m] - P[0][m]) * q + (P[3][m] - P[0][m]) * p; }); });
      return { vitre: vitre, fl: P.map(function (a, k) { var c = P[(k + 1) % 4]; function pt(w) { return [0, 1, 2].map(function (m) { return NO[f][m] ? 1.03 * a[m] : 0.84 * a[m] + (c[m] - a[m]) * w; }); } var u = pt(0.08), v = pt(0.76); return S.fleche(COL[f], 0.026).poser(u, [v[0] - u[0], v[1] - u[1], v[2] - u[2]]); }) };
    });
    function dessiner() {
      var E = {}, f, k, nb = 0, seul = 0; for (f = 0; f < n; f++) for (k = 0; k < 4; k++) { var a = FA[f][k].join(), c = FA[f][(k + 1) % 4].join(), id = a < c ? a + '|' + c : c + '|' + a; E[id] = (E[id] || 0) + 1; } Object.keys(E).forEach(function (q) { if (E[q] === 2) nb++; else seul++; });
      FL.forEach(function (F, f) {
        F.vitre.voir(f < n); F.fl.forEach(function (x, k) { var a = FA[f][k].join(), c = FA[f][(k + 1) % 4].join(); x.voir(f < n); x.matiere.color.set(E[a < c ? a + '|' + c : c + '|' + a] === 2 ? GRIS : COL[f]); });
      });
      info.innerHTML = 'Faces assemblées : ' + b(n) + '. Bords parcourus deux fois, en sens contraires : ' + b(nb) + '. Bords restés seuls : ' + b(seul) + '.';
    }
    D.slider(ctl, 'faces assemblées', 1, 6, 1, n, function (x) { return '' + x; }, function (x) { n = x; dessiner(); }); dessiner();
  }

  /* ---------- l'univers en équilibre d'Einstein ---------- */
  function Lambda(host) {
    var e = 0.02, z = T.duo(host), A = G.cad(z[0], [-2.3, 2.3, -2.1, 2.1], 'Des galaxies retenues entre deux tendances contraires.', 300), B = G.cadre(z[1], 0.85, [0.06, 2.38, -3.2, -1.2], 'Une bille au sommet d\'une colline.', 320), info = T.infos(host, 'Taille : <b>0,00</b>. L\'attraction l\'emporte, <b>et tout s\'effondre</b>. Plus il rétrécit, plus elle gagne.'), ctl = T.commandes(host), TR;
    T.sous(z[0], 'l\'univers'); T.sous(z[1], 'la même chose, en bille sur une colline'); T.etq(B, 'taille →', 2.28, -3.05, 'e', C.doux);
    function calcul() { var a = 1 + e, v = 0, n; TR = [a]; for (n = 0; n < 1400; n++) { v += 0.005 * (a - 1 / (a * a)); a += 0.005 * v; if (a < 0.4 || a > 2.05) break; if (n % 5 === 4) TR.push(a); } }
    function U(a) { return -1 / a - a * a / 2; }
    function dessiner(t) {
      var a = TR[Math.min(TR.length - 1, Math.floor(t * 40))], k, xs = [], ys = []; G.nuit(A); G.papier(B); G.disque(A, 0, 0, a, G.halo(A, A.px(0), A.py(0), 0, a * A.W / 4.6, 'rgba(150,125,220,.42)', 'rgba(110,90,200,.2)'), 'rgba(205,187,240,.75)', 1.4);
      for (k = 0; k < 34; k++) { var r = 0.95 * a * Math.sqrt((k + 0.5) / 34), f = 2.39996 * k, g = A.ctx; g.save(); g.translate(A.px(r * Math.cos(f)), A.py(r * Math.sin(f))); g.rotate(6 * G.hasard(k)); g.scale(G.ech(A), 0.5 * G.ech(A)); g.fillStyle = G.halo(A, 0, 0, 0, 10, '#FFF6DE', 'rgba(205,187,240,0)'); g.beginPath(); g.arc(0, 0, 10, 0, TAU); g.fill(); g.strokeStyle = 'rgba(235,225,255,.8)'; g.lineWidth = 1.2; [0, Math.PI].forEach(function (o) { g.beginPath(); for (var w = 0; w < 9; w++) { var ro = 2 + 0.75 * w, an = o + 0.42 * w; g.lineTo(ro * Math.cos(an), ro * Math.sin(an)); } g.stroke(); }); g.restore(); }
      for (k = 0; k <= 80; k++) { xs.push(0.36 + 1.84 * k / 80); ys.push(U(xs[k])); } R.poly(B, xs.map(function (x, q) { return [x, ys[q]]; }).concat([[2.2, -2.9], [0.36, -2.9]]), G.rampe(B, 0, B.py(-1.5), 0, B.H, ['#B7D3A2', '#E7F0DE'])); T.courbe(B, xs, ys, '#6E9F5C', 3); T.trait(B, 1, -2.9, 1, U(1), 'rgba(60,95,50,.5)', 1.3, [3, 4]); G.perle(B, a, U(a) + 0.055, 9, 'rose');
      info.innerHTML = 'Taille : ' + b(nf(a, 2)) + '. ' + (Math.abs(e) < 0.001 ? 'L\'équilibre est parfait, <b>tant que rien ne bouge</b>.' : e < 0 ? 'L\'attraction l\'emporte, <b>et tout s\'effondre</b>. Plus il rétrécit, plus elle gagne.' : 'La répulsion l\'emporte, <b>et tout s\'envole</b>. Plus il grandit, plus elle gagne.');
    }
    D.slider(ctl, 'petit écart de départ', -0.05, 0.05, 0.01, e, function (x) { return Math.abs(x) < 0.001 ? 'aucun' : G.signe(100 * x, 0) + ' %'; }, function (x) { e = Math.abs(x) < 0.001 ? 0 : x; calcul(); F.t = F.an.anime ? 0 : 99; F.maj(); }); calcul();
    var F = G.film(host, T.boutons(ctl), [A, B], dessiner, function () { return TR.length / 40 + 1; }, 1, 99);
  }
  T.poser({ 'ge-tenseur': Tenseur, 'ge-cafe': Cafe, 'ge-lambda': Lambda }); G.en3d({ 'ge-bord': Bord });
})();
