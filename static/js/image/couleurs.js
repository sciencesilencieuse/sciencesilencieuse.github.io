/* Page « Images et matrices », première moitié : les nombres et les couleurs. Après image/outils.js.
     im-loupe      la photo et les nombres de 64 pixels      im-melangeur  une matrice 3 x 3 agit sur les couleurs
     im-synthese   trois lumières qui s'additionnent         im-courbe     une courbe agit sur chaque valeur, histogrammes
     im-damier     mélanger deux couleurs à distance          im-secret     une image cachée dans les derniers bits
     im-toutes     les 16 777 216 couleurs, en zoomant */
(function () {
  'use strict';
  var I = window.Im, T = window.TQC, D = window.Dyn;
  if (!I) return;
  var el = D.el, nf = D.nf, C = T.C, MONO = 'Menlo, Consolas, "DejaVu Sans Mono", monospace';
  function carre(c) { return '<span class="im-pastille" style="background:rgb(' + c.join(',') + ')"></span>'; }
  function code(s) { return '<code>' + s + '</code>'; }

  /* ------------------------------------------------ la loupe */
  function Loupe(host) {
    var N = 8, L = 600, H = 411, im = null, x0 = 92, y0 = 36, px = 97, py = 40, mode = 'rvb', defi;
    var d = I.duo(host), A = I.toile(d[0], L, H, 'La photo, et la fenêtre de la loupe.'), fen = el('div', 'im-fenetre'); A.wrap.appendChild(fen);
    var S = T.cadre(d[1], 0.94, [-0.95, N, -N, 0.62], 'Soixante-quatre pixels agrandis, avec leurs nombres.');
    function val(x, y) { var k = 4 * (y * L + x); return [im.d[k], im.d[k + 1], im.d[k + 2]]; }
    function dess() {
      fen.style.left = 100 * x0 / L + '%'; fen.style.top = 100 * y0 / H + '%'; fen.style.width = 100 * N / L + '%'; fen.style.height = 100 * N / H + '%';
      if (!im) return;
      var g = S.ctx, u = S.px(1) - S.px(0), i, j, k; T.effacer(S); g.textAlign = 'center'; g.textBaseline = 'middle';
      for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
        var v = val(x0 + i, y0 + j), m = mode === 'rvb' ? -1 : +mode, c = m < 0 ? v : [0, 1, 2].map(function (q) { return q === m ? v[q] : 0; }), X = S.px(i), Y = S.py(-j);
        g.fillStyle = 'rgb(' + c.join(',') + ')'; g.fillRect(X, Y, u + 0.5, u + 0.5);
        var clair = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2] > 120; g.fillStyle = clair ? '#111827' : '#fff';
        if (m < 0) { g.font = Math.max(8, u * 0.265) + 'px ' + MONO; for (k = 0; k < 3; k++) g.fillText(v[k], X + u / 2, Y + u * (0.22 + 0.285 * k)); }
        else { g.font = Math.max(10, u * 0.38) + 'px ' + MONO; g.fillText(v[m], X + u / 2, Y + u / 2); }
      }
      g.font = Math.max(9, u * 0.25) + 'px "Work Sans", sans-serif'; g.fillStyle = C.doux;
      for (i = 0; i < N; i++) { g.fillStyle = x0 + i === px ? C.rose : C.doux; g.fillText(x0 + i, S.px(i + 0.5), S.py(0.3)); g.fillStyle = y0 + i === py ? C.rose : C.doux; g.fillText(y0 + i, S.px(-0.48), S.py(-i - 0.5)); }
      g.strokeStyle = '#fff'; g.lineWidth = 4; g.strokeRect(S.px(px - x0), S.py(y0 - py), u, u); g.strokeStyle = C.rose; g.lineWidth = 2; g.strokeRect(S.px(px - x0), S.py(y0 - py), u, u);
      var p = val(px, py); info.innerHTML = carre(p) + ' ligne ' + py + ', colonne ' + px + '&nbsp;: <b>' + code('image[' + py + ', ' + px + '] = [' + I.rvb(p[0], p[1], p[2]) + ']') + '</b>';
      if (defi) defi();
    }
    function viser(x, y, centre) { px = D.clamp(x, 0, L - 1); py = D.clamp(y, 0, H - 1); if (centre || px < x0 || px >= x0 + N) x0 = D.clamp(centre ? px - 4 : px < x0 ? px : px - N + 1, 0, L - N); if (centre || py < y0 || py >= y0 + N) y0 = D.clamp(centre ? py - 4 : py < y0 ? py : py - N + 1, 0, H - N); dess(); }
    I.pointer(A.cv, function (e) { var p = A.pos(e); viser(p[0], p[1], true); });
    I.pointer(S.cv, function (e) { var r = S.cv.getBoundingClientRect(), i = Math.floor(S.ix(e.clientX - r.left)), j = Math.floor(-S.iy(e.clientY - r.top)); if (i >= 0 && j >= 0 && i < N && j < N) viser(x0 + i, y0 + j); }, true);
    [A.cv, S.cv].forEach(function (c) { c.tabIndex = 0; c.addEventListener('keydown', function (e) { var q = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (q) { e.preventDefault(); viser(px + q[0], py + q[1]); } }); });
    var info = T.infos(host, 'ligne 400, colonne 500&nbsp;: image[400, 500] = [255, 255, 255] et la suite'), ctl = T.commandes(host);
    T.choix(T.boutons(ctl), [['rvb', 'Les trois'], ['0', 'Rouge'], ['1', 'Vert'], ['2', 'Bleu']], mode, function (m) { mode = m; dess(); });
    I.choisir(T.boutons(ctl));
    defi = I.defis(host, [
      ['Aller sur le pixel ' + code('image[0, 599]') + '.', function () { return im && px === 599 && py === 0; }, 'La ligne d’abord, la colonne ensuite. Les flèches du clavier déplacent d’un pixel.'],
      ['Trouver un pixel franchement rouge&nbsp;: plus de 150 de rouge, moins de 100 de vert et de bleu.', function () { if (!im) return false; var p = val(px, py); return p[0] > 150 && p[1] < 100 && p[2] < 100; }, 'Les rameurs portent des gilets.'],
      ['Trouver un pixel gris&nbsp;: trois nombres égaux, à 3 près.', function () { if (!im) return false; var p = val(px, py); return Math.max.apply(0, p) - Math.min.apply(0, p) <= 3 && (px !== 97 || py !== 40); }]
    ]);
    I.photo(L, function (q) { im = q; A.poser(q); dess(); }); T.suivre(S, dess);
  }

  /* ------------------------------------------------ trois lumières */
  function Synthese(host) {
    var v = [255, 255, 255], P = [[3.55, 2.55], [5, 5], [6.45, 2.55]], R = 2.35, pris = -1, defi;
    var S = T.cadre(host, 0.7, [0, 10, 0, 7.5], 'Trois taches de lumière, rouge, verte et bleue, qui se superposent sur un fond noir.', 460); S.cv.classList.add('im-rond');
    function dess() {
      var g = S.ctx, u = S.px(1) - S.px(0); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, S.W, S.H); g.globalCompositeOperation = 'lighter';
      P.forEach(function (p, k) { var c = [0, 0, 0]; c[k] = v[k]; g.fillStyle = 'rgb(' + c.join(',') + ')'; g.beginPath(); g.arc(S.px(p[0]), S.py(p[1]), R * u, 0, 7); g.fill(); });
      g.globalCompositeOperation = 'source-over';
      info.innerHTML = carre(v) + ' au centre, les trois ensemble&nbsp;: <b>' + code('[' + I.rvb(v[0], v[1], v[2]) + ']') + '</b>'; if (defi) defi();
    }
    T.glisser(S, function (x, y) { pris = -1; var m = R; P.forEach(function (p, k) { var q = Math.hypot(p[0] - x, p[1] - y); if (q < m) { m = q; pris = k; } }); return pris >= 0; }, function (x, y) { P[pris] = [D.clamp(x, 0.5, 9.5), D.clamp(y, 0.5, 7)]; dess(); });
    var info = T.infos(host, 'au centre, les trois ensemble : [255, 255, 255] ---'), ctl = T.commandes(host), ss = ['rouge', 'vert', 'bleu'].map(function (n, k) { return D.slider(ctl, n, 0, 255, 1, 255, function (x) { return '' + x; }, function (x) { v[k] = x; dess(); }); });
    defi = I.defis(host, [
      ['Faire de l’orange.', function () { return v[0] > 220 && v[1] > 95 && v[1] < 180 && v[2] < 60; }, 'Entre le rouge et le jaune, et le jaune est fait de rouge et de vert.'],
      ['Faire un gris moyen.', function () { return Math.max.apply(0, v) - Math.min.apply(0, v) < 9 && v[0] > 90 && v[0] < 200; }],
      ['Faire du marron.', function () { return v[0] >= 70 && v[0] <= 165 && v[1] > 0.3 * v[0] && v[1] < 0.68 * v[0] && v[2] < 0.35 * v[0]; }, 'Le marron n’est dans aucun arc-en-ciel. C’est un orange qui manque de lumière.']
    ]);
    dess(); T.suivre(S, dess);
  }

  /* ------------------------------------------------ le damier : un pixel physique de l'écran par pixel de la toile */
  function Damier(host) {
    var t = 24, v = 128, paire = 'rv', defi, wrap = el('div', 'dyn-stage im-damier'), cv = el('canvas'), W = 0, H = 0, dpr = 1;
    wrap.style.maxWidth = '460px'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Un damier de deux couleurs, et en son milieu un carré uni.'); wrap.appendChild(cv); host.appendChild(wrap);
    var PP = { rv: [[255, 0, 0], [0, 255, 0]], vb: [[0, 255, 0], [0, 0, 255]], rb: [[255, 0, 0], [0, 0, 255]], nb: [[0, 0, 0], [255, 255, 255]] };
    function carreCoul() { var p = PP[paire]; return [0, 1, 2].map(function (k) { return p[0][k] || p[1][k] ? v : 0; }); }
    function mesurer() { dpr = window.devicePixelRatio || 1; var w = Math.round(wrap.clientWidth * dpr); if (w === W) return false; W = cv.width = w; H = cv.height = Math.round(w * 0.56); return true; }
    function dess() {
      var g = cv.getContext('2d'), im = g.createImageData(W, H), d = im.data, c = Math.max(1, Math.round(t === 1 ? 1 : t * dpr)), p = PP[paire], m = carreCoul(), cote = Math.round(H * 0.21), x, y, k = 0;
      for (y = 0; y < H; y++) for (x = 0; x < W; x++) { var q = Math.abs(x - W / 2) < cote && Math.abs(y - H / 2) < cote ? m : p[(Math.floor(x / c) + Math.floor(y / c)) & 1]; d[k++] = q[0]; d[k++] = q[1]; d[k++] = q[2]; d[k++] = 255; }
      g.putImageData(im, 0, 0); info.innerHTML = carre(m) + ' carré du milieu&nbsp;: ' + code('[' + I.rvb(m[0], m[1], m[2]) + ']'); if (defi) defi();
    }
    var info = T.infos(host, 'carré du milieu : [255, 255, 255] ---'), ctl = T.commandes(host);
    T.choix(T.boutons(ctl), [['rv', 'Rouge et vert'], ['vb', 'Vert et bleu'], ['rb', 'Rouge et bleu'], ['nb', 'Noir et blanc']], paire, function (x) { paire = x; dess(); });
    var g2 = T.grille(ctl); D.slider(g2, 'côté des cases', 1, 40, 1, t, function (x) { return x + ' px'; }, function (x) { t = x; dess(); }); D.slider(g2, 'valeur du carré', 0, 255, 1, v, function (x) { return '' + x; }, function (x) { v = x; dess(); });
    defi = I.defis(host, [['Cases de 1&nbsp;px&nbsp;: régler le carré jusqu’à ce qu’il se fonde dans le damier. Reculez-vous, ou plissez les yeux.', function () { return t <= 2 && v >= 176 && v <= 200; }, 'La moyenne de 0 et 255 est 128. Et pourtant ce n’est pas la bonne réponse.']]);
    mesurer(); dess(); D.observer(wrap, function () { if (mesurer()) dess(); });
  }

  /* ------------------------------------------------ toutes les couleurs */
  function Toutes(host) {
    var N = 4096, V = 512, Z = [1 / 8, 1 / 2, 2, 8, 32], z = 0, cx = 2048, cy = 2048, sp = [], x, y, k = 0, dir = 0, defi, vu = null;
    for (y = 0; y < 16; y++) sp.push(new Array(16).fill(-1));
    x = y = 0; var DX = [1, 0, -1, 0], DY = [0, 1, 0, -1];
    for (k = 0; k < 256; k++) { sp[y][x] = k; var a = x + DX[dir], b = y + DY[dir]; if (a < 0 || b < 0 || a > 15 || b > 15 || sp[b][a] >= 0) { dir = (dir + 1) % 4; a = x + DX[dir]; b = y + DY[dir]; } x = a; y = b; }
    var t = I.toile(host, V, V, 'Une image où chaque couleur apparaît exactement une fois.', 440); t.wrap.classList.add('im-net');
    function coin() { var c = V / Z[z] / 2; cx = D.clamp(cx, c, N - c); cy = D.clamp(cy, c, N - c); return [cx - c, cy - c]; }
    function dess() {
      var o = coin(), e = 1 / Z[z], im = I.neuve(V, V), d = im.d, i = 0;
      for (var q = 0; q < V; q++) for (var p = 0; p < V; p++, i += 4) { var X = Math.floor(o[0] + p * e), Y = Math.floor(o[1] + q * e); d[i] = Y >> 4; d[i + 1] = X >> 4; d[i + 2] = e >= 8 ? 128 : e === 2 ? (sp[Y & 15][X & 15] + sp[(Y + 1) & 15][(X + 1) & 15]) / 2 : sp[Y & 15][X & 15]; }
      t.poser(im); moins.disabled = z === 0; txt();
    }
    function txt() {
      info.innerHTML = vu ? carre(vu) + ' ligne ' + vu[3] + ', colonne ' + vu[4] + '&nbsp;: <b>' + code('[' + I.rvb(vu[0], vu[1], vu[2]) + ']') + '</b>' : z === 0 ? 'L’image entière&nbsp;: 4096 pixels de côté, réduits ici huit fois.' : 'Cliquez pour approcher encore.'; if (defi) defi();
    }
    function lirePix(e) { var o = coin(), r = t.cv.getBoundingClientRect(), X = Math.floor(o[0] + D.clamp((e.clientX - r.left) / r.width, 0, 0.9999) * V / Z[z]), Y = Math.floor(o[1] + D.clamp((e.clientY - r.top) / r.height, 0, 0.9999) * V / Z[z]); return [Y >> 4, X >> 4, sp[Y & 15][X & 15], Y, X]; }
    t.cv.style.cursor = 'zoom-in';
    t.cv.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { vu = lirePix(e); txt(); } });
    t.cv.addEventListener('click', function (e) { vu = lirePix(e); if (z < Z.length - 1) { cx = vu[4] + 0.5; cy = vu[3] + 0.5; z++; } if (z === Z.length - 1) t.cv.style.cursor = 'crosshair'; dess(); });
    var info = T.infos(host, 'ligne 4000, colonne 4000 : [255, 255, 255] ---'), bt = T.boutons(T.commandes(host)), moins = D.bouton(bt, 'Reculer', function () { z = Math.max(0, z - 1); vu = null; t.cv.style.cursor = 'zoom-in'; dess(); });
    D.bouton(bt, 'Image entière', function () { z = 0; vu = null; t.cv.style.cursor = 'zoom-in'; dess(); });
    defi = I.defis(host, [['Arriver au plus près, là où l’on voit la spirale des 256 bleus.', function () { return z === 4; }], ['Retrouver le pixel ' + code('[200, 100, 50]') + ', au bleu près&nbsp;: 200 de rouge, 100 de vert.', function () { return z >= 3 && vu && vu[0] === 200 && vu[1] === 100; }, 'Le rouge augmente quand on descend, le vert quand on va vers la droite. Chaque gros pixel fait 16 pixels de côté.']]);
    dess();
  }

  /* ------------------------------------------------ le mélangeur : une matrice 3 x 3 sur les couleurs */
  function Melangeur(host) {
    var Q = { id: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], r: [[1, 0, 0], [0, 0, 0], [0, 0, 0]], moy: [[1 / 3, 1 / 3, 1 / 3], [1 / 3, 1 / 3, 1 / 3], [1 / 3, 1 / 3, 1 / 3]], oeil: [[0.299, 0.587, 0.114], [0.299, 0.587, 0.114], [0.299, 0.587, 0.114]], sepia: [[0.393, 0.769, 0.189], [0.349, 0.686, 0.168], [0.272, 0.534, 0.131]], ech: [[0, 0, 1], [0, 1, 0], [1, 0, 0]], dalt: [[0.625, 0.375, 0], [0.7, 0.3, 0], [0, 0.3, 0.7]] };
    var im = null, touche = false, defi, M = Q.sepia.map(function (l) { return l.slice(); });
    var V = I.volet(host, 480, 329, 'La photo avant et après le mélange des couleurs.', 560);
    var calc = I.differer(function () { if (!im) return; V.montrer(im, I.pixels(im, function (r, v, b) { return [M[0][0] * r + M[0][1] * v + M[0][2] * b, M[1][0] * r + M[1][1] * v + M[1][2] * b, M[2][0] * r + M[2][1] * v + M[2][2] * b]; })); if (defi) defi(); });
    var ctl = T.commandes(host), zone = el('div', 'im-edition'); host.insertBefore(zone, ctl);
    var K = ['rouge', 'vert', 'bleu'].map(function (n, k) { return '<span style="color:' + I.RVB[k] + '">' + n + '</span>'; });
    var mat = I.matrice(zone, M, function () { touche = true; mo.aucun(); calc(); }, { nom: 'mélange des couleurs', colonnes: K, lignes: K.map(function (x) { return 'nouveau ' + x + ' ='; }) });
    var mo = I.modeles(T.boutons(ctl), [['id', 'Identité'], ['r', 'Rouge seul'], ['moy', 'Gris (moyenne)'], ['oeil', 'Gris (œil)'], ['sepia', 'Sépia'], ['ech', 'Échange'], ['dalt', 'Daltonien']], 'sepia', function (k) { touche = false; mat.set(Q[k]); calc(); });
    function pres(a, b) { return Math.abs(a - b) < 0.05; }
    defi = I.defis(host, [
      ['Éteindre seulement le bleu.', function () { return touche && Q.id.every(function (l, i) { return l.every(function (x, j) { return pres(M[i][j], i === 2 ? 0 : x); }); }); }, 'Partez de l’identité.'],
      ['Assombrir toute l’image de moitié, sans changer les teintes.', function () { return touche && Q.id.every(function (l, i) { return l.every(function (x, j) { return pres(M[i][j], x / 2); }); }); }],
      ['Faire une image grise où le ciel bleu devient presque noir, comme avec le filtre rouge des photographes.', function () { var l = M[0]; return touche && M.every(function (q) { return q.every(function (x, j) { return pres(x, l[j]); }); }) && l[0] > 0.6 && l[2] <= 0.05 && l[0] + l[1] + l[2] <= 1.3; }, 'Trois lignes identiques donnent du gris. Il reste à choisir la couleur que l’on écoute. Un coefficient peut même être négatif.']
    ]);
    I.photo(480, function (q) { im = q; calc(); });
  }

  /* ------------------------------------------------ la courbe */
  function Courbe(host) {
    var X = [0, 64, 128, 191, 255], im = null, Y = X.slice(), fn = null, touche = false, pris = -1, defi, lut = [], ha = [], hb = [];
    var d = I.duo(host), V = I.volet(d[0], 480, 329, 'La photo avant et après la transformation des valeurs.'), S = T.cadre(d[1], 0.94, [-0.04, 1.32, -0.3, 0.99], 'La courbe qui transforme les valeurs, avec l’histogramme de départ en bas et celui d’arrivée à droite.');
    T.etq(S, 'valeur de départ →', 0.5, -0.25, 'c', C.doux).e.style.fontSize = '0.8em';
    var P = { id: [X, null], neg: [[255, 191, 127, 64, 0], null], clair: [[0, 110, 180, 225, 255], null], contr: [[0, 20, 128, 235, 255], null], seuil: [null, function (v) { return v < 128 ? 0 : 255; }], niv: [null, function (v) { return Math.round(v / 85) * 85; }], deb: [null, function (v) { return (v + 80) % 256; }] };
    function f(v) { if (fn) return fn(v); for (var k = 0; k < 4; k++) if (v <= X[k + 1]) return Math.round(Y[k] + (Y[k + 1] - Y[k]) * (v - X[k]) / (X[k + 1] - X[k])); return Y[4]; }
    function histo(q) { var h = new Float64Array(256), g = I.gris(q); for (var i = 0; i < g.length; i++) h[Math.round(g[i])]++; for (i = 0; i < 256; i++) h[i] /= g.length; return h; }
    var calc = I.differer(function () {
      if (!im) return; for (var v = 0; v < 256; v++) lut[v] = f(v);
      var r = I.pixels(im, function (a, b, c) { return [lut[a], lut[b], lut[c]]; }); V.montrer(im, r); ha = histo(im); hb = histo(r); dess(); if (defi) defi();
    });
    function dess() {
      var g = S.ctx, i, m; T.effacer(S); if (!ha.length) return;
      function h(t, a, coul) { m = 0; for (i = 0; i < 256; i++) m = Math.max(m, Math.min(t[i], 0.035)); g.fillStyle = coul; for (i = 0; i < 256; i++) { var l = Math.min(1, t[i] / m) * 0.18; if (a) g.fillRect(S.px(i / 256), S.py(-0.2 + l), (S.px(1) - S.px(0)) / 256 + 0.4, S.py(-0.2) - S.py(-0.2 + l)); else g.fillRect(S.px(1.05), S.py((i + 1) / 256 * 0.95), S.px(1.05 + l) - S.px(1.05), (S.py(0) - S.py(0.95)) / 256 + 0.4); } }
      h(ha, true, '#9DB7CE'); h(hb, false, '#D9A7BF');
      g.strokeStyle = C.pale; g.lineWidth = 1; for (i = 0; i <= 4; i++) { T.trait(S, i / 4, 0, i / 4, 0.95, C.pale, 1); T.trait(S, 0, i / 4 * 0.95, 1, i / 4 * 0.95, C.pale, 1); }
      var xs = [], ys = [], morceaux = []; for (i = 0; i < 256; i++) { if (i && Math.abs(lut[i] - lut[i - 1]) > 60) { morceaux.push([xs, ys]); xs = []; ys = []; } xs.push(i / 255); ys.push(lut[i] / 255 * 0.95); } morceaux.push([xs, ys]);
      morceaux.forEach(function (q) { T.courbe(S, q[0], q[1], C.rose, 2.6); });
      if (!fn) X.forEach(function (x, k) { T.rond(S, x / 255, Y[k] / 255 * 0.95, pris === k ? 8 : 6.5, C.rose, '#fff'); });
    }
    T.glisser(S, function (x, y) { pris = -1; var m = 0.14; X.forEach(function (q, k) { var e = Math.abs(q / 255 - x); if (e < m) { m = e; pris = k; } }); if (pris < 0 || y < -0.1) return false; if (fn) { Y = X.map(f); fn = null; } touche = true; mo.aucun(); }, function (x, y) { Y[pris] = Math.round(D.clamp(y / 0.95, 0, 1) * 255); calc(); }, function () { pris = -1; calc(); });
    var ctl = T.commandes(host), mo = I.modeles(T.boutons(ctl), [['id', 'Identité'], ['neg', 'Négatif'], ['clair', 'Éclaircir'], ['contr', 'Contraste'], ['seuil', 'Seuil'], ['niv', '4 niveaux'], ['deb', '+ 80 sur un octet']], 'id', function (k) { touche = false; fn = P[k][1]; if (P[k][0]) Y = P[k][0].slice(); calc(); });
    defi = I.defis(host, [
      ['Fabriquer le négatif en tirant les points.', function () { return touche && !fn && X.every(function (x, k) { return Math.abs(Y[k] - 255 + x) < 16; }); }],
      ['Rendre toute l’image du même gris.', function () { return touche && Math.max.apply(0, Y) - Math.min.apply(0, Y) < 8; }, 'Quelle courbe donne la même arrivée à tous les départs&nbsp;? Aucun calcul ne pourra ensuite retrouver la photo.'],
      ['Brûler le ciel&nbsp;: plus d’un tiers de la photo à 255, et des noirs toujours noirs.', function () { return touche && hb[255] + hb[254] > 0.33 && Y[0] < 12; }]
    ]);
    I.photo(480, function (q) { im = q; calc(); }); T.suivre(S, dess);
  }

  /* ------------------------------------------------ l'image cachée */
  function Secret(host) {
    var L = 300, H = 206, k = 2, im = null, s = null, defi, lu = false;
    function carte() {
      var c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }), i; c.width = L; c.height = H; g.fillStyle = '#7FB7D6'; g.fillRect(0, 0, L, H);
      g.strokeStyle = '#B9DCEC'; g.lineWidth = 2; for (i = 0; i < 26; i++) { var x = (i * 73) % L, y = (i * 47) % H; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 5, y - 5, x + 10, y); g.quadraticCurveTo(x + 15, y + 5, x + 20, y); g.stroke(); }
      g.beginPath(); g.moveTo(52, 110); g.bezierCurveTo(40, 40, 120, 22, 165, 40); g.bezierCurveTo(215, 20, 275, 60, 258, 112); g.bezierCurveTo(262, 170, 190, 190, 150, 172); g.bezierCurveTo(100, 192, 55, 165, 52, 110); g.fillStyle = '#F2DDA4'; g.fill(); g.strokeStyle = '#C79A4B'; g.lineWidth = 3; g.stroke();
      [[95, 82, 22], [118, 68, 18], [84, 104, 15], [212, 76, 20]].forEach(function (q) { g.fillStyle = '#5E9C5A'; g.beginPath(); g.arc(q[0], q[1], q[2], 0, 7); g.fill(); });
      g.fillStyle = '#9A8572'; g.beginPath(); g.moveTo(140, 104); g.lineTo(163, 62); g.lineTo(188, 104); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(155, 77); g.lineTo(163, 62); g.lineTo(172, 77); g.fill();
      g.setLineDash([8, 6]); g.strokeStyle = '#7A3B1D'; g.lineWidth = 3.5; g.beginPath(); g.moveTo(78, 150); g.bezierCurveTo(110, 120, 150, 165, 205, 137); g.stroke(); g.setLineDash([]);
      g.strokeStyle = '#B3261E'; g.lineWidth = 8; g.beginPath(); g.moveTo(206, 124); g.lineTo(230, 148); g.moveTo(230, 124); g.lineTo(206, 148); g.stroke();
      return { w: L, h: H, d: g.getImageData(0, 0, L, H).data };
    }
    var d = I.duo(host), A = I.toile(d[0], L, H, 'La photo, dont les derniers bits portent une autre image.'), B = I.toile(d[1], L, H, 'L’image relue dans les derniers bits.');
    d[0].appendChild(el('p', 'tqc-sous', 'la photo envoyée')); d[1].appendChild(el('p', 'tqc-sous', 'ses derniers bits, relus'));
    function bin(v) { var b = ('0000000' + v.toString(2)).slice(-8); return '<code><b style="color:' + C.bleu + '">' + b.slice(0, 8 - k) + '</b><b style="color:' + C.rose + '">' + b.slice(8 - k) + '</b></code>'; }
    function dess() {
      if (!im) return; s = s || carte(); var a = I.neuve(L, H), b = I.neuve(L, H), m = 255 << k & 255;
      for (var i = 0; i < a.d.length; i++) { if (i % 4 === 3) continue; var v = (im.d[i] & m) | (s.d[i] >> (8 - k)); a.d[i] = v; b.d[i] = (v << (8 - k)) & 255; }
      A.poser(a); B.poser(b); var j = 4 * (30 * L + 200) + 2;
      info.innerHTML = 'Un octet de ciel&nbsp;: ' + bin(im.d[j]) + ' devient ' + bin(a.d[j]) + '. Il change de ' + Math.abs(a.d[j] - im.d[j]) + ', et au pire de ' + ((1 << k) - 1) + '.'; if (defi) defi();
    }
    var info = T.infos(host, 'Un octet de ciel : 11111111 devient 11111111. Il change de 100, et au pire de 127.');
    D.slider(T.commandes(host), 'bits donnés au secret', 1, 7, 1, k, function (x) { return x + ' sur 8'; }, function (x) { k = x; dess(); });
    I.photo(L, function (q) { im = q; dess(); });
  }

  T.poser({ 'im-loupe': Loupe, 'im-synthese': Synthese, 'im-damier': Damier, 'im-toutes': Toutes, 'im-melangeur': Melangeur, 'im-courbe': Courbe, 'im-secret': Secret });
})();
