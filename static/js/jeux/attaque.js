/* Théorie des jeux, page « Attaque et défense » : les figures planes (les surfaces en 3D sont dans selles3d.js).
     je-droites   le mélange de Bleu et ses deux pires cas (data-mode="bluff" : la même figure au poker)
     je-tir       tirer au but contre une machine qui apprend vos habitudes
   Nécessite dynsys.js, tqc/commun.js, jeux/outils.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, J = window.Jx;
  if (!D || !T || !J) return;
  var C = T.C, el = D.el, S = J.S, fr = J.fr, pc = J.pc, clamp = D.clamp;

  /* ---------------------------------------------------------------- les deux droites et leur pli */
  function Droites(host) {
    var bluff = host.getAttribute('data-mode') === 'bluff', M = bluff ? null : [80, 100, 100, 60], B = 1, p = bluff ? 0 : 1, vise = null;
    var G = J.graphe(host, function (w) { return w < 480 ? 0.86 : 0.52; }, bluff ? [0, 1, 0, 1.5] : [0, 1, 0, 100], {
      aria: 'Gain moyen selon la part de chaque stratégie, contre chacune des deux réponses de l\'adversaire', max: 640,
      tx: [[0, '0'], [0.5, '50\u00a0%'], [1, '100\u00a0%']], ty: bluff ? [[0, '0'], [0.5, '½'], [1, '1']] : [[0, '0'], [50, '50'], [100, '100']],
      nx: bluff ? 'part des mauvaises cartes jouées en bluff' : 'part du temps où Bleu joue B1', ny: bluff ? 'gain moyen (en pots)' : 'gain moyen de Bleu'
    }), Z = G.Z;
    var e1 = G.et(bluff ? 'il suit' : 'contre R1', C.rose, 0, 0, 's'), e2 = G.et(bluff ? 'il se couche' : 'contre R2', C.ocre, 0, 0, 's');
    var info = T.infos(host, fr(bluff ? 'En bluffant avec 100 % des mauvaises cartes, on est sûr de gagner en moyenne 0,75 pot. C\'est le mieux possible : l\'adversaire ne gagne rien à suivre ni à se coucher.' : 'En jouant B1 67 % du temps, Bleu est sûr de gagner au moins 86,7 en moyenne. C\'est le sommet : Rouge ne peut plus rien y changer, R1 et R2 se valent.')), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl); if (!bluff) gr.classList.add('je-deux');
    if (bluff) D.slider(gr, 'mise, comparée au pot', 0.25, 2, 0.25, B, function (v) { return D.nf(v, 2); }, function (v) { B = v; dessiner(); });
    else [['B1 contre R1', 0], ['B1 contre R2', 1], ['B2 contre R1', 2], ['B2 contre R2', 3]].forEach(function (q) { D.slider(gr, q[0], 0, 100, 1, M[q[1]], function (v) { return '' + Math.round(v); }, function (v) { M[q[1]] = v; dessiner(); }); });
    D.bouton(b, 'Aller au sommet', function () { vise = opt(); an.anime = true; D.lancer(); });
    /* gains [contre R1 en p = 1, contre R2 en p = 1, contre R1 en p = 0, contre R2 en p = 0] */
    function gains() { return bluff ? [0.5, 1, (1 + B) / 2, 0.5] : M; }
    function f(k, x) { var g = gains(); return x * g[k] + (1 - x) * g[k + 2]; }
    function pire(x) { return Math.min(f(0, x), f(1, x)); }
    function opt() { var g = gains(), d = g[0] - g[1] - g[2] + g[3], c = [0, 1], m = 0; if (d) { var q = (g[3] - g[2]) / d; if (q > 0 && q < 1) c.push(q); } c.forEach(function (x) { if (pire(x) > pire(m) + 1e-9) m = x; }); return m; }
    T.glisser(Z, function (x) { vise = null; p = clamp(x, 0, 1); dessiner(); }, function (x) { p = clamp(x, 0, 1); dessiner(); });
    function dessiner() {
      G.fond(); var o = opt(), xs = [0], ys, i; for (i = 1; i <= 100; i++) xs.push(i / 100); xs.push(o); xs.sort(function (a, b) { return a - b; }); ys = xs.map(pire);
      G.aire(xs, ys, 'rgba(11,79,124,.10)'); T.trait(Z, 0, f(0, 0), 1, f(0, 1), C.rose, 2); T.trait(Z, 0, f(1, 0), 1, f(1, 1), C.ocre, 2); T.courbe(Z, xs, ys, C.bleu, 4);
      T.trait(Z, o, 0, o, pire(o), C.vert, 1.4, [5, 4]); T.rond(Z, o, pire(o), 6, '#fff', C.vert);
      T.trait(Z, p, 0, p, Math.max(f(0, p), f(1, p)), C.gris, 1.4); T.rond(Z, p, f(0, p), 4, C.rose); T.rond(Z, p, f(1, p), 4, C.ocre); T.rond(Z, p, pire(p), 7, C.bleu, '#fff');
      var g = gains(), h = f(0, 0.12) >= f(1, 0.12) ? 1 : -1, Y = G.dom[3]; function cote(y, s) { return s > 0 && y > 0.86 * Y ? -1 : s < 0 && y < 0.12 * Y ? 1 : s; }
      e1.pose(0.03, f(0, 0.03), 's', 0, 15 * cote(f(0, 0.03), h)); e2.pose(0.03, f(1, 0.03), 's', 0, 15 * cote(f(1, 0.03), -h));
      var bon = Math.abs(pire(p) - pire(o)) < (bluff ? 0.004 : 0.35);
      info.innerHTML = fr(bluff ? 'En bluffant avec ' + pc(p) + ' des mauvaises cartes, on est sûr de gagner en moyenne ' + D.nf(pire(p), 2) + ' pot. ' + (bon ? 'C\'est le mieux possible : l\'adversaire ne gagne rien à suivre ni à se coucher.' : p < o ? 'L\'adversaire a compris : il se couche dès que l\'on mise.' : 'L\'adversaire a compris : il suit à chaque fois.')
        : 'En jouant B1 ' + pc(p) + ' du temps, Bleu est sûr de gagner au moins ' + D.nf(pire(p), 1) + ' en moyenne. ' + (bon ? o > 0 && o < 1 ? 'C\'est le sommet : Rouge ne peut plus rien y changer, R1 et R2 se valent.' : 'C\'est le sommet, et il est au bord : il y a un point col, une stratégie pure suffit.' : 'Si Rouge le devine, il répond ' + (f(0, p) < f(1, p) ? 'R1' : 'R2') + '.'));
    }
    var an = T.animer(host, function (dt) { if (vise === null) { an.anime = false; return; } p += (vise - p) * Math.min(1, 6 * dt); if (Math.abs(vise - p) < 0.002) { p = vise; vise = null; an.anime = false; } dessiner(); }, null, false);
    T.suivre(Z, dessiner); dessiner();
  }

  /* ---------------------------------------------------------------- le tir au but */
  function Tir(host) {
    var h = [], arrets = 0, part = [], v = null, file = 0, N = 7;                      // h : suite des tirs (0 gauche, 1 droite)
    var w = [], prev = [], i; for (i = 0; i < N; i++) w.push(1);
    var Z = T.cadre(host, function (w) { return w < 480 ? 0.56 : 0.4; }, [0, 10, 0, 1], 'Un but de football, une balle et les gants du gardien', 640); Z.wrap.classList.add('je-rond');
    var ctl = T.commandes(host), b = T.boutons(ctl);
    D.bouton(b, '◀ Tirer à gauche', function () { file = 0; tirer(0); }); D.bouton(b, 'Tirer à droite ▶', function () { file = 0; tirer(1); });
    var info = T.infos(host, fr('Arrêt ! La machine avait parié sur la gauche avant votre tir. 100 tirs, 100 % d\'arrêts. Un hasard parfait en laisserait 50 %.'));
    var G = J.graphe(host, function (w) { return w < 480 ? 0.5 : 0.28; }, [0, 60, 0, 1], { aria: 'Part des tirs arrêtés', max: 640, tx: [[0, '0'], [30, '30'], [60, '60']], ty: [[0, '0'], [0.5, '50\u00a0%'], [1, '100\u00a0%']], nx: 'nombre de tirs', ny: 'tirs arrêtés' });
    var b2 = T.boutons(ctl); D.bouton(b2, 'Laisser une pièce tirer 20 fois', function () { file = 20; suite(); }); D.bouton(b2, '↺ Recommencer', function () { h = []; part = []; arrets = 0; file = 0; v = null; w = w.map(function () { return 1; }); dire(); dessiner(); });
    /* chaque « expert » regarde les k derniers tirs et cherche ce qui les a suivis ; on suit la majorité pondérée, et les experts qui se trompent perdent du poids */
    function avis(k) {
      var n = h.length, c = [0, 0], i, j; if (k === 0) { h.forEach(function (x, i) { c[x] += Math.pow(0.93, n - i); }); return c[0] === c[1] ? null : +(c[1] > c[0]); }
      for (i = k; i < n; i++) { for (j = 1; j <= k && h[i - j] === h[n - j]; j++); if (j > k) c[h[i]] += Math.pow(0.96, n - i); }
      return c[0] === c[1] ? null : +(c[1] > c[0]);
    }
    function deviner() { var s = 0; prev = []; for (var k = 0; k < N; k++) { var a = avis(k); prev.push(a); if (a !== null) s += (a ? 1 : -1) * w[k]; } return Math.abs(s) < 1e-9 ? +(Math.random() < 0.5) : +(s > 0); }
    var pari = deviner();
    function tirer(x) {
      if (v && v.t < 0.35) return; var ok = pari === x; h.push(x); prev.forEach(function (a, k) { if (a !== null) w[k] *= a === x ? 1.12 : 0.8; }); var m = Math.max.apply(null, w); w = w.map(function (y) { return Math.max(0.02, y / m); });
      arrets += ok; part.push(arrets / h.length); v = { x: x, g: pari, t: 0, ok: ok, h: 0.35 + 0.4 * Math.random() }; pari = deviner(); an.anime = true; D.lancer(); dire(); if (T.calme) { v.t = 1; dessiner(); }
    }
    function suite() { if (file > 0) { file--; tirer(+(Math.random() < 0.5)); } }
    function dire() {
      var n = h.length, a = n ? arrets / n : 0;
      info.innerHTML = fr(!n ? 'La machine a déjà choisi son côté. À vous de tirer.' : (v.ok ? 'Arrêt ! La machine avait parié sur la ' : 'But ! La machine avait parié sur la ') + (v.g ? 'droite' : 'gauche') + ' avant votre tir. ' + n + (n > 1 ? ' tirs, ' : ' tir, ') + pc(a) + ' d\'arrêts.' + (n >= 20 ? ' Un hasard parfait en laisserait 50 %.' : ''));
    }
    function dessiner() {
      var g = Z.ctx, W = Z.W, H = Z.H, u = v ? Math.min(1, v.t / 0.42) : 0, e = 1 - (1 - u) * (1 - u), i, c = g.createLinearGradient(0, 0, 0, H);
      c.addColorStop(0, '#CFE4F2'); c.addColorStop(0.7, '#EEF5EC'); c.addColorStop(0.701, '#8FBF7F'); c.addColorStop(1, '#5E9A58'); g.fillStyle = c; g.fillRect(0, 0, W, H);
      var x0 = W * 0.16, x1 = W * 0.84, y0 = H * 0.13, y1 = H * 0.71; g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 1; g.beginPath();
      for (i = 1; i < 22; i++) { g.moveTo(x0 + (x1 - x0) * i / 22, y0); g.lineTo(x0 + (x1 - x0) * i / 22, y1); } for (i = 1; i < 9; i++) { g.moveTo(x0, y0 + (y1 - y0) * i / 9); g.lineTo(x1, y0 + (y1 - y0) * i / 9); } g.stroke();
      g.strokeStyle = '#fff'; g.lineWidth = Math.max(4, W / 90); g.lineCap = 'round'; g.shadowColor = 'rgba(30,50,80,.35)'; g.shadowBlur = 5; g.beginPath(); g.moveTo(x0, y1); g.lineTo(x0, y0); g.lineTo(x1, y0); g.lineTo(x1, y1); g.stroke(); g.shadowBlur = 0;
      var but = v ? [v.x ? 0.72 : 0.28, 0.13 + 0.58 * v.h] : [0.5, 0.88], bx = W * (0.5 + (but[0] - 0.5) * e), by = H * (0.88 + (but[1] - 0.88) * e), r = W / 38 * (1 - 0.3 * e);
      var gx = W * (0.5 + (v ? (v.g ? 0.22 : -0.22) * e : 0)), gy = H * (0.45 + (v ? (0.13 + 0.58 * v.h - 0.45) * e : 0)), s = W / 30;
      [-1, 1].forEach(function (q) { gant(g, gx + q * s * 0.75, gy, s, q); });
      g.fillStyle = 'rgba(20,50,20,.22)'; g.beginPath(); g.ellipse(bx, H * (0.92 - 0.2 * e), r, r * 0.3, 0, 0, D.TAU); g.fill();
      var bg = g.createRadialGradient(bx - r / 3, by - r / 3, r * 0.1, bx, by, r); bg.addColorStop(0, '#fff'); bg.addColorStop(1, '#C5CEDA'); g.fillStyle = bg; g.beginPath(); g.arc(bx, by, r, 0, D.TAU); g.fill(); g.strokeStyle = '#475569'; g.lineWidth = 1; g.stroke();
      g.fillStyle = '#334155'; for (i = 0; i < 5; i++) { var a = i * D.TAU / 5 + 4 * e; g.beginPath(); g.arc(bx + r * 0.62 * Math.cos(a), by + r * 0.62 * Math.sin(a), r * 0.16, 0, D.TAU); g.fill(); }
      G.fond(); var n = part.length, d0 = Math.max(0, n - 60), z = G.Z; T.trait(z, 0, 0.5, 60, 0.5, C.vert, 1.6, [6, 4]); if (n) { var L = part.slice(d0), dx = L.map(function (_, i) { return i + 1; }); T.courbe(z, dx, L, C.bleu, 2.4); T.rond(z, L.length, L[L.length - 1], 4.5, C.bleu, '#fff'); }
    }
    function gant(g, x, y, s, q) {
      g.save(); g.translate(x, y); g.scale(q, 1); g.fillStyle = '#E07A1F'; g.strokeStyle = '#8A4708'; g.lineWidth = 1.2; g.lineJoin = 'round';
      for (var i = 0; i < 4; i++) { g.beginPath(); g.roundRect(-s * 0.42 + i * s * 0.23, -s * (0.78 + (i === 1 || i === 2 ? 0.12 : 0)), s * 0.21, s * 0.75, s * 0.1); g.fill(); g.stroke(); }
      g.save(); g.translate(-s * 0.42, s * 0.05); g.rotate(-0.7); g.beginPath(); g.roundRect(-s * 0.12, -s * 0.5, s * 0.22, s * 0.6, s * 0.1); g.fill(); g.stroke(); g.restore();
      g.beginPath(); g.roundRect(-s * 0.45, -s * 0.2, s * 0.96, s * 0.68, s * 0.16); g.fill(); g.stroke(); g.fillStyle = '#FBE3C4'; g.beginPath(); g.roundRect(-s * 0.38, s * 0.46, s * 0.82, s * 0.24, s * 0.06); g.fill(); g.stroke(); g.restore();
    }
    var an = T.animer(host, function (dt) { if (!v) { an.anime = false; return; } v.t += dt * (file ? 2.2 : 1); dessiner(); if (v.t > 0.5) { if (file) suite(); else an.anime = false; } }, null, false);
    T.suivre([Z, G.Z], dessiner); dire(); dessiner();
  }

  T.poser({ 'je-droites': Droites, 'je-tir': Tir });
})();
