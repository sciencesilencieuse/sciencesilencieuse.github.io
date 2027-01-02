/* Page « Images et matrices » : déplacer les pixels. Après image/outils.js.
     im-deplacer   transposer et retourner un tableau        im-affine   une matrice 2 x 2 déforme la photo
     im-chat       le chat d'Arnold : mélanger, puis retrouver */
(function () {
  'use strict';
  var I = window.Im, T = window.TQC, D = window.Dyn;
  if (!I) return;
  var el = D.el, nf = D.nf, C = T.C;
  function code(s) { return '<code>' + s + '</code>'; }

  /* ------------------------------------------------ transposer, retourner */
  function Deplacer(host) {
    var DEP = [['a', 'b', 'c', 'd'], ['e', 'f', 'g', 'h'], ['i', 'j', 'k', 'l']], A, im0 = null, im, ops, defi;
    var d = I.duo(host), t = I.toile(d[0], 206, 206, 'La photo après les opérations choisies.', 300), tab = el('table', 'im-lettres'); d[0].classList.add('im-centre'); d[1].classList.add('im-centre'); d[1].appendChild(tab);
    var OPS = {
      t: ['image.transpose(1, 0, 2)', function (M) { return M[0].map(function (_, j) { return M.map(function (l) { return l[j]; }); }); }],
      h: ['image[:, ::-1]', function (M) { return M.map(function (l) { return l.slice().reverse(); }); }],
      v: ['image[::-1]', function (M) { return M.slice().reverse(); }]
    };
    function agir(q, k) { var w = k === 't' ? q.h : q.w, h = k === 't' ? q.w : q.h, R = I.neuve(w, h); for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) { var X = k === 't' ? y : k === 'h' ? w - 1 - x : x, Y = k === 't' ? x : k === 'v' ? h - 1 - y : y, a = 4 * (y * w + x), b = 4 * (Y * q.w + X); R.d[a] = q.d[b]; R.d[a + 1] = q.d[b + 1]; R.d[a + 2] = q.d[b + 2]; } return R; }
    function dess() {
      if (im0) { t.g.clearRect(0, 0, 206, 206); t.poser(im, (206 - im.w) >> 1, (206 - im.h) >> 1); }
      tab.innerHTML = A.map(function (l) { return '<tr>' + l.map(function (x) { var n = x.charCodeAt(0) - 97; return '<td style="background:hsl(' + (205 + 11 * (n % 4)) + ',' + 62 + '%,' + (90 - 11 * (n >> 2)) + '%)">' + x + '</td>'; }).join('') + '</tr>'; }).join('');
      info.innerHTML = !ops.length ? 'Le tableau de départ&nbsp;: 3 lignes, 4 colonnes.' : 'Dernière opération&nbsp;: ' + code(OPS[ops[ops.length - 1]][0]) + '. En tout, ' + ops.length + (ops.length > 1 ? ' opérations.' : ' opération.'); if (defi) defi();
    }
    function raz() { A = DEP; im = im0; ops = []; }
    function pareil(B) { return A.length === B.length && A.every(function (l, i) { return l.join('') === B[i].join(''); }); }
    raz(); var info = T.infos(host, 'Dernière opération : <code>image.transpose(1, 0, 2)</code>. En tout, 10 opérations.'), bt = T.boutons(T.commandes(host));
    [['t', 'Transposer'], ['h', 'Gauche ↔ droite'], ['v', 'Haut ↕ bas']].forEach(function (q) { D.bouton(bt, q[1], function () { A = OPS[q[0]][1](A); if (im) im = agir(im, q[0]); ops.push(q[0]); dess(); }); });
    D.bouton(bt, '↺ Début', function () { raz(); dess(); });
    var G = OPS.v[1](OPS.t[1](DEP)), DT = OPS.v[1](OPS.h[1](DEP)), ANTI = OPS.h[1](OPS.v[1](OPS.t[1](DEP)));
    defi = I.defis(host, [
      ['Tourner la photo d’un quart de tour vers la gauche.', function () { return ops.length && pareil(G); }, 'Le haut de la photo doit se retrouver à gauche, et le drapeau rester du bon côté. Deux opérations suffisent.'],
      ['Faire un demi-tour, sans transposer.', function () { return pareil(DT) && ops.indexOf('t') < 0; }],
      ['Transposer par rapport à l’autre diagonale, celle qui monte&nbsp;: les lettres d et i ne bougent pas de leur coin.', function () { return pareil(ANTI); }, 'Trois opérations.']
    ]);
    I.photo(200, function (q) { im0 = q; im = q; ops.forEach(function (k) { im = agir(im, k); }); dess(); }); dess();
  }

  /* ------------------------------------------------ une matrice 2 x 2 */
  function Affine(host) {
    var W = 360, H = 246, im = null, M = [[1, 0], [0, 1]], sens = 'arr', touche = false, pris = -1, defi, U = 2.6;      // U : demi-hauteur de la scène, en longueurs de flèche
    var r = Math.PI / 6, Q = { id: [[1, 0], [0, 1]], rot: [[Math.cos(r), -Math.sin(r)], [Math.sin(r), Math.cos(r)]], zoom: [[2, 0], [0, 2]], cis: [[1, 0.6], [0, 1]], mir: [[-1, 0], [0, 1]], ecr: [[1, 0.5], [0.5, 0.25]] };
    var d = I.duo(host), t = I.toile(d[0], W, H, 'La photo déformée par la matrice.'), ax = el('canvas', 'im-calque'); t.wrap.appendChild(ax); t.wrap.classList.add('im-net', 'im-fond');
    var mat = (function () { var z = el('div', 'im-edition'); d[1].appendChild(z); d[1].classList.add('im-centre'); return I.matrice(z, M, function () { touche = true; mo.aucun(); calc(); }, { nom: 'matrice de la transformation', colonnes: ['<span style="color:' + C.rose + '">image de <i>u</i></span>', '<span style="color:' + C.vert + '">image de <i>v</i></span>'] }); })();
    var txt = el('p', 'im-det'); d[1].appendChild(txt);
    var trous = 0, calc = I.differer(function () {
      if (!im) return; var R = { w: W, h: H, d: new Uint8ClampedArray(4 * W * H) }, a = M[0][0], b = M[0][1], c = M[1][0], e = M[1][1], det = a * e - b * c, x, y, q, k, X, Y, hw = im.w / 2, hh = im.h / 2, n = 0;
      function pose(i, j) { k = 4 * (j * W + i); R.d[k] = im.d[q]; R.d[k + 1] = im.d[q + 1]; R.d[k + 2] = im.d[q + 2]; if (!R.d[k + 3]) n++; R.d[k + 3] = 255; }
      if (sens === 'dep') for (y = 0; y < im.h; y++) for (x = 0; x < im.w; x++) { var u = x + 0.5 - hw, v = hh - y - 0.5; X = Math.floor(W / 2 + a * u + b * v); Y = Math.floor(H / 2 - c * u - e * v); q = 4 * (y * im.w + x); if (X >= 0 && Y >= 0 && X < W && Y < H) pose(X, Y); }
      var dedans = 0; if (Math.abs(det) > 1e-3) for (y = 0; y < H; y++) for (x = 0; x < W; x++) { var p = x + 0.5 - W / 2, s = H / 2 - y - 0.5; X = Math.floor(hw + (e * p - b * s) / det); Y = Math.floor(hh - (a * s - c * p) / det); if (X >= 0 && Y >= 0 && X < im.w && Y < im.h) { dedans++; if (sens === 'arr') { q = 4 * (Y * im.w + X); pose(x, y); } } }
      trous = sens === 'dep' ? Math.max(0, dedans - n) : 0; t.poser(R); axes();
      txt.innerHTML = 'déterminant&nbsp;: <b>' + nf(det, 2).replace('-', '−') + '</b><br>' + (Math.abs(det) < 0.02 ? 'tout s’écrase sur une droite' : 'les aires sont multipliées par ' + nf(Math.abs(det), 2) + (det < 0 ? ',<br>et la photo est retournée' : ''));
      info.innerHTML = sens === 'dep' ? (Math.abs(det) < 0.02 ? 'Des milliers de pixels tombent sur la même droite, et s’y recouvrent.' : trous > 40 ? 'Des cases d’arrivée n’ont reçu aucun pixel&nbsp;: ' + trous + ' trous.' : 'Chaque pixel de départ trouve sa place, presque sans trou.') : Math.abs(det) < 0.02 ? 'La matrice n’a pas d’inverse&nbsp;: impossible de savoir d’où vient chaque pixel d’arrivée.' : 'Chaque case d’arrivée demande d’où elle vient&nbsp;: aucun trou.';
      if (defi) defi();
    });
    function axes() {
      var z = Math.max(2, window.devicePixelRatio || 1), w = t.wrap.clientWidth, h = w * H / W, g = ax.getContext('2d'), u = h / 2 / U; if (ax.width !== Math.round(w * z)) { ax.width = Math.round(w * z); ax.height = Math.round(h * z); } g.setTransform(z, 0, 0, z, 0, 0); g.clearRect(0, 0, w, h);
      var S = { ctx: g, px: function (x) { return w / 2 + x * u; }, py: function (y) { return h / 2 - y * u; } };
      [[M[0][0], M[1][0], C.rose, 'u'], [M[0][1], M[1][1], C.vert, 'v']].forEach(function (q) { T.fleche(S, 0, 0, q[0], q[1], '#fff', 6.5, 15); T.fleche(S, 0, 0, q[0], q[1], q[2], 3.2, 12); g.font = 'italic bold 15px "Work Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; var l = Math.hypot(q[0], q[1]) || 1, X = S.px(q[0] * (1 + 0.24 / l)), Y = S.py(q[1] * (1 + 0.24 / l)); g.strokeStyle = '#fff'; g.lineWidth = 4; g.lineJoin = 'round'; g.strokeText(q[3], X, Y); g.fillStyle = q[2]; g.fillText(q[3], X, Y); });
      T.rond(S, 0, 0, 4, C.encre, '#fff');
    }
    I.pointer(t.cv, function (e, deb) {
      var q = t.cv.getBoundingClientRect(), u = q.height / 2 / U, x = (e.clientX - q.left - q.width / 2) / u, y = (q.height / 2 - e.clientY + q.top) / u;
      if (deb) { var p0 = Math.hypot(x - M[0][0], y - M[1][0]), p1 = Math.hypot(x - M[0][1], y - M[1][1]); pris = Math.min(p0, p1) > 0.9 ? -1 : p0 < p1 ? 0 : 1; }
      if (pris < 0) return; x = Math.round(D.clamp(x, -3.4, 3.4) * 20) / 20; y = Math.round(D.clamp(y, -2.4, 2.4) * 20) / 20; M[0][pris] = x; M[1][pris] = y; touche = true; mo.aucun(); mat.maj(); calc();
    });
    var info = T.infos(host, 'La matrice n’a pas d’inverse : impossible de savoir d’où vient chaque pixel d’arrivée.'), ctl = T.commandes(host);
    T.choix(T.boutons(ctl), [['arr', 'Partir de l’arrivée'], ['dep', 'Partir du départ']], sens, function (s) { sens = s; calc(); });
    var mo = I.modeles(T.boutons(ctl), [['id', 'Identité'], ['rot', 'Tourner'], ['zoom', 'Agrandir'], ['cis', 'Cisailler'], ['mir', 'Miroir'], ['ecr', 'Écraser']], 'id', function (k) { touche = false; mat.set(Q[k]); calc(); });
    function pres(N) { return N.every(function (l, i) { return l.every(function (x, j) { return Math.abs(M[i][j] - x) < 0.08; }); }); }
    defi = I.defis(host, [
      ['Faire un quart de tour vers la gauche.', function () { return touche && pres([[0, -1], [1, 0]]); }, 'Où doivent arriver les deux flèches&nbsp;? Leurs coordonnées sont les colonnes de la matrice.'],
      ['Agrandir la photo jusqu’à voir plus de 5000 trous.', function () { return sens === 'dep' && trous > 5000; }],
      ['Doubler l’aire sans déformer la photo.', function () { var a = M[0][0], b = M[0][1], c = M[1][0], e = M[1][1]; return Math.abs(Math.abs(a * e - b * c) - 2) < 0.12 && Math.abs(a * b + c * e) < 0.1 && Math.abs(Math.hypot(a, c) - Math.hypot(b, e)) < 0.08; }, 'Les deux flèches restent perpendiculaires et de même longueur. Laquelle&nbsp;?']
    ]);
    I.photo(120, function (q) { im = q; calc(); }); D.observer(t.wrap, axes);
  }

  /* ------------------------------------------------ le chat d'Arnold */
  function Chat(host) {
    var N = 124, n = 0, im0 = null, im = null, photo = null, T0 = 15, att = 0, defi, vus = {};
    var t = I.toile(host, N, N, 'La photo, dont les pixels sont mélangés par la matrice du chat d’Arnold.', 340); t.wrap.classList.add('im-net');
    function periode(N) { var a = 1, b = 1, c = 1, d = 2, k = 1; while (!(a % N === 1 && b % N === 0 && c % N === 0 && d % N === 1)) { var p = (a + b) % N, q = (a + 2 * b) % N, r = (c + d) % N, s = (c + 2 * d) % N; a = p; b = q; c = r; d = s; k++; } return k; }
    function preparer() { if (!photo) return; im0 = I.neuve(N, N); var x0 = 20, e = photo.h / N; for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) { var a = 4 * (Math.floor(y * e) * photo.w + x0 + Math.floor(x * e)), b = 4 * (y * N + x); for (var k = 0; k < 3; k++) im0.d[b + k] = photo.d[a + k]; } T0 = periode(N); n = 0; im = im0; dess(); }
    function pas() { var R = I.neuve(N, N); for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) { var a = 4 * (y * N + x), b = 4 * (((x + 2 * y) % N) * N + (x + y) % N); R.d[b] = im.d[a]; R.d[b + 1] = im.d[a + 1]; R.d[b + 2] = im.d[a + 2]; } im = R; n++; dess(); if (n % T0 === 0) { vus[N] = 1; an.marche(false); } }
    function dess() { t.poser(im); info.innerHTML = n === 0 ? 'La photo de départ, ' + N + ' pixels de côté.' : n % T0 === 0 ? '<b>Après ' + n + ' étapes, la photo est revenue</b>, au pixel près.' : 'Étape ' + n + '. Aucun pixel n’a été perdu.'; if (defi) defi(); }
    var info = T.infos(host, '<b>Après 300 étapes, la photo est revenue</b>, au pixel près.'), ctl = T.commandes(host), bt = T.boutons(ctl), an = T.animer(host, function (dt) { att += dt; if (att > (T0 > 60 ? 0.07 : 0.45)) { att = 0; if (im) pas(); } }, bt, false);
    D.bouton(bt, 'Une étape', function () { an.marche(false); if (im) pas(); }); D.bouton(bt, '↺ Début', function () { an.marche(false); n = 0; im = im0; if (im) dess(); });
    T.choix(T.boutons(ctl), [101, 124, 150, 199].map(function (x) { return [x, x + ' pixels']; }), N, function (x) { N = x; an.marche(false); preparer(); });
    defi = I.defis(host, [['Retrouver la photo de départ.', function () { return Object.keys(vus).length > 0; }, 'Laissez tourner.'], ['Retrouver la photo avec deux tailles différentes. Une grande image met-elle toujours plus de temps&nbsp;?', function () { return Object.keys(vus).length > 1; }]]);
    I.photo(300, function (q) { photo = q; preparer(); });
  }

  T.poser({ 'im-deplacer': Deplacer, 'im-affine': Affine, 'im-chat': Chat });
})();
