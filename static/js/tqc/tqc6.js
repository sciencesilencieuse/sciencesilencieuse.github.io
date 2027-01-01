/* TQC, partie 6 : poids pendus à une corde (tq-tentes), corde massive frappée (tq-green), G dans la loi de Coulomb (tq-coulomb) ; les deux sources de Yukawa sont dans tqc6-3d.js. Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  /* La corde calculée dépasse de MARGE de chaque côté : les ondes s'y éteignent hors de vue, sans revenir.
     Un même frottement partout, (d/dt + FROT)² au lieu de d²/dt², multiplie chaque réponse par exp(-FROT t) sans changer sa forme ;
     il est plus faible sous la main (FROT_MAIN), pour que l'onde arrive jusqu'aux bords.
     Avec la main, chaque changement de masse repart du repos : on voit le front s'en aller, à côté de deux repères qui vont à la vitesse 1.
     Le front de l'onde va à la vitesse de groupe k/OM ; il part à l'instant T0, quand la main a pris la moitié de son élan.
     Sous la corde, son film : une ligne de pixels par instant, le temps vers le bas ; une vitesse y est une pente.
     Le pas de calcul H est fixe : s'il changeait d'une image à l'autre (16, 17, 17 ms...), la corde se couvrirait de dents de scie.
     L'échelle verticale ech se resserre quand les coups s'accumulent : la corde ne sort jamais du cadre. */
  function Green(host) {
    /* demi-largeur montrée et vitesse du film : de près pour un coup, dont le front est fin, de loin pour la main */
    var PRES = [20, 5], LOIN = [50, 8], vue = PRES;
    var L = 100, X0 = L / 2, MARGE = 40, FROT = 0.02, FROT_MAIN = 0.005, LARG = 0.35, N = 1800, dx = (L + 2 * MARGE) / N, i0 = Math.round(MARGE / dx), i1 = N - i0, UN = 0.75, HAUT = 0.98, H = 0.04, OM = 1;
    var m = 0.6, u = new Float64Array(N + 1), v = new Float64Array(N + 1), frot = new Float64Array(N + 1), main = false, t = 0, rep = 0, marques = [], ech = 1, reste = 0, i, T0 = 5.3;
    var S = T.cadre(host, 0.4, [X0 - vue[0], X0 + vue[0], -1.1, 1.6], 'Corde frappée en un ou plusieurs points.'), xs = [], vus = [], ys = [];
    var F = T.cadre(host, 0.42, [X0 - vue[0], X0 + vue[0], 0, 1], 'Film de la corde : la position en largeur, le temps vers le bas.');
    var NX = 300, NT = 126, film = document.createElement('canvas'), fg, lignes = 0, tL = 0; film.width = NX; film.height = NT; fg = film.getContext('2d');
    for (i = 0; i <= N; i++) { xs.push(i * dx - MARGE); var b = Math.max(0, i0 - i, i - i1) / i0; frot[i] = 0.9 * b * b; if (i >= i0 && i <= i1) vus.push(xs[i]); }
    var ref = T.etq(S, 'un coup', X0 - vue[0] + 0.2, -0.17, 's', C.doux), lum = [-1, 1].map(function () { return T.etq(S, 'lumière', 0, -1, 'c', C.ocre); }), ond = [-1, 1].map(function () { return T.etq(S, 'onde', 0, 1.15, 'c', C.bleu); });
    var eT = T.etq(F, 'temps', X0, 0.5, 's', C.encre).e; eT.style.left = '3.5%'; eT.style.background = 'rgba(255,255,255,.8)'; eT.style.borderRadius = '6px'; eT.style.padding = '0 4px';
    var info = T.infos(host, 'Vitesse du front : <b>0,00</b> fois celle de la lumière.');
    var ctl = T.commandes(host);
    function coup(x, a) { for (var i = 1; i < N; i++) { var d = (xs[i] - x) / LARG; if (Math.abs(d) < 4) v[i] += a * Math.exp(-d * d) / (LARG * 1.772); } }
    function frappe(x) { coup(x, 2 * UN); marques.push([x, 1]); an.marche(true); rep = 0; }
    function duree() { return vue[0] * 0.84; }      // même échelle en largeur et en hauteur : la lumière fait 45°
    function vit() { return m < OM ? Math.sqrt(1 - m * m / (OM * OM)) : 0; }
    function dire() { info.innerHTML = main ? 'Vitesse du front : <b>' + nf(vit(), 2) + '</b> fois celle de la lumière.' : 'Le front d\'un coup va à la vitesse de la lumière.'; }
    function ligne() {
      var im, p, j; if (lignes === NT) { fg.globalCompositeOperation = 'copy'; fg.drawImage(film, 0, -1); fg.globalCompositeOperation = 'source-over'; } else lignes++;
      im = fg.createImageData(NX, 1); p = im.data;
      for (j = 0; j < NX; j++) { var q = u[Math.round((S.r[0] + (j + 0.5) / NX * 2 * vue[0] + MARGE) / dx)] * ech, r = q > 0; p[4 * j] = r ? 11 : 151; p[4 * j + 1] = r ? 79 : 14; p[4 * j + 2] = r ? 124 : 83; p[4 * j + 3] = 235 * Math.min(1, Math.pow(Math.abs(q), 0.8)); }
      fg.putImageData(im, 0, lignes - 1); tL += duree() / NT;
    }
    function repos() { lignes = 0; tL = 0; fg.clearRect(0, 0, NX, NT); u.fill(0); v.fill(0); t = 0; rep = 0; ech = 1; marques = []; }
    function main_(t) { return (1 - Math.exp(-t * t / 40)) * Math.sin(OM * t); }      // elle se met en route doucement
    function pas(dt) {
      var i, max = 0, f0 = main ? FROT_MAIN : FROT; rep += dt; reste += dt * vue[1];
      while (reste >= H) {
        reste -= H; t += H;
        for (i = 1; i < N; i++) v[i] += H * ((u[i + 1] - 2 * u[i] + u[i - 1]) / (dx * dx) - m * m * u[i]);
        if (main) coup(X0, 1.3 * H * main_(t));
        for (i = 1; i < N; i++) { var q = 1 - H * (f0 + frot[i]); u[i] = (u[i] + H * v[i]) * q; v[i] *= q; }
        if (t - tL >= duree() / NT) ligne();
      }
      if (main) rep = 0;
      else if (rep > 9) { rep = 0; coup(X0, 2 * UN); marques.push([X0, 1]); }
      for (i = i0; i <= i1; i++) if (Math.abs(xs[i] - X0) <= vue[0]) max = Math.max(max, Math.abs(u[i]));
      var juste = Math.min(1, HAUT / (max + 1e-9)); ech = Math.min(juste, ech + (juste - ech) * (1 - Math.exp(-dt / 1.5)));
      marques.forEach(function (q) { q[1] -= dt * 0.8; }); marques = marques.filter(function (q) { return q[1] > 0; });
      dessiner();
    }
    function dessiner() {
      var w = vit() * Math.max(0, t - T0), dw = main && w > 0.5 ? Math.max(0, Math.min(1, (vue[0] - w) / 4)) : 0;      // w : chemin fait par le front
      T.effacer(S); if (dw) { S.ctx.fillStyle = 'rgba(11,79,124,' + 0.08 * dw + ')'; S.ctx.fillRect(S.px(X0 - w), S.py(0.95), S.px(X0 + w) - S.px(X0 - w), S.py(-0.95) - S.py(0.95)); }
      T.trait(S, S.r[0], 0, S.r[1], 0, C.pale, 1);
      for (var i = i0; i <= i1; i++) ys[i - i0] = u[i] * ech;
      T.courbe(S, vus, ys, C.bleu, 2.4);
      var vu = main ? 0 : Math.max(0, Math.min(1, (0.97 - ech) / 0.15));      // le repère n'apparaît que si l'échelle a changé
      ref.e.style.opacity = vu; if (vu) { S.ctx.globalAlpha = vu; T.trait(S, S.r[0] + 0.5, 0, S.r[0] + 0.5, UN * ech, C.gris, 2.5); S.ctx.globalAlpha = 1; }
      marques.forEach(function (q) { S.ctx.globalAlpha = q[1]; T.fleche(S, q[0], 1.5, q[0], 1.0, C.rose, 3, 9); S.ctx.globalAlpha = 1; });
      if (main) T.fleche(S, X0, 1.5, X0, 1.0 - 0.12 * main_(t), C.rose, 3, 9);
      [-1, 1].forEach(function (s, k) {
        var d = main ? Math.min(1, t / 8, (L / 2 - t) / 5) : 0, x = X0 + s * t; lum[k].e.style.opacity = Math.max(0, d); if (d <= 0) return;
        S.ctx.globalAlpha = d; T.trait(S, x, -0.85, x, 0.85, C.ocre, 1.6, [5, 4]); S.ctx.globalAlpha = 1; lum[k].pose(D.clamp(x, 8, L - 8), -1);
      });
      [-1, 1].forEach(function (s, k) { var x = X0 + s * w; ond[k].e.style.opacity = dw * Math.max(0, Math.min(1, (w - 7) / 3)); ond[k].pose(D.clamp(x, 5, L - 5), 1.15); if (dw) { S.ctx.globalAlpha = dw; T.trait(S, x, -0.95, x, 0.95, C.bleu, 1.6); S.ctx.globalAlpha = 1; } });
      projeter();
    }
    function projeter() {
      var g = F.ctx, D0 = duree(), haut = tL - lignes * D0 / NT; T.effacer(F);
      g.imageSmoothingEnabled = true; if (lignes) g.drawImage(film, 0, 0, NX, NT, 0, 0, F.W, F.H);
      function pente(v, d, c, tirets) {      // droite x = X0 ± v (t − d), limitée au film déjà tourné
        var a = Math.max(d, haut), b = tL; if (b <= a) return;
        [-1, 1].forEach(function (s) { T.trait(F, X0 + s * v * (a - d), 1 - (a - haut) / D0, X0 + s * v * (b - d), 1 - (b - haut) / D0, c, 2, tirets); });
      }
      if (main) { pente(1, 0, C.ocre, [6, 5]); if (vit()) pente(vit(), T0, C.bleu); }
      var xf = S.r[0] + 0.02 * 2 * vue[0]; T.trait(F, xf, 0.97, xf, 0.08, 'rgba(255,255,255,.8)', 7); T.fleche(F, xf, 0.95, xf, 0.1, C.doux, 1.5, 8);
    }
    D.slider(ctl, 'masse <span class="sym"><i>m</i></span>', 0, 2, 0.1, m, function (x) { return nf(x, 1); }, function (x) { m = x; dire(); if (main) { repos(); dessiner(); } });
    var bt = T.boutons(ctl); T.choix(bt, [[false, 'Coups isolés'], [true, 'Main qui tremble']], false, function (b) { main = b; vue = b ? LOIN : PRES; S.r[0] = X0 - vue[0]; S.r[1] = X0 + vue[0]; F.r[0] = S.r[0]; F.r[1] = S.r[1]; dire(); repos(); if (b) an.marche(true); else frappe(X0); });
    var an = T.animer(host, pas, bt);
    T.glisser(S, function (x) { if (Math.abs(x - X0) > vue[0] - 1) return false; frappe(x); }, function () { });
    coup(X0, 2 * UN); marques.push([X0, 1]); dire(); for (i = 0; i < 60; i++) pas(1 / 60); dessiner(); T.suivre([S, F], dessiner);
  }

  /* Poids accrochés à une corde tendue (tq-tentes) : une tente par poids (ocre), la corde est leur somme (bleu).
     Longueur, tension et poids total valent 1 ; les hauteurs vont vers le bas. */
  function tente(x, a) { return x < a ? x * (1 - a) : a * (1 - x); }
  function Tentes(host) {
    var S = T.cadre(host, 0.44, [-0.05, 1.05, -0.4, 0.065], 'Corde tendue entre deux poteaux, à laquelle pendent des poids.', 640), ctl = T.commandes(host), n = 2, P = [0.25, 0.6], pris = -1;
    function creux(x) { var s = 0; P.forEach(function (a) { s += tente(x, a) / n; }); return s; }
    function dessiner() {
      var g = S.ctx, r = S.px(1) - S.px(0), c = r * 0.055 / Math.pow(n, 0.4);
      T.effacer(S); T.trait(S, 0, 0, 1, 0, C.gris, 1, [5, 5]);
      P.forEach(function (a, k) { g.globalAlpha = k === pris ? 1 : Math.max(0.3, 0.9 - n / 40); T.courbe(S, [0, a, 1], [0, -tente(a, a) / n, 0], C.ocre, k === pris ? 2.6 : 1.5); }); g.globalAlpha = 1;
      var xs = [0].concat(P.slice().sort(function (a, b) { return a - b; }), [1]);
      T.courbe(S, xs, xs.map(function (x) { return -creux(x); }), C.bleu, 3);
      P.forEach(function (a) {
        var X = S.px(a), Y = S.py(-creux(a)), h = r * 0.03; g.strokeStyle = C.encre; g.lineWidth = 1.2; g.beginPath(); g.moveTo(X, Y); g.lineTo(X, Y + h); g.stroke();
        var d = g.createLinearGradient(X - c / 2, 0, X + c / 2, 0); d.addColorStop(0, '#B8326F'); d.addColorStop(1, '#6E0A3C'); g.fillStyle = d;
        g.beginPath(); if (g.roundRect) g.roundRect(X - c / 2, Y + h, c, c, c * 0.2); else g.rect(X - c / 2, Y + h, c, c); g.fill();
        T.rond(S, a, -creux(a), 2.4, C.encre);
      });
      [0, 1].forEach(function (x) { var X = S.px(x), l = r * 0.018, d = g.createLinearGradient(X - l / 2, 0, X + l / 2, 0); d.addColorStop(0, '#94A3B8'); d.addColorStop(1, '#475569'); g.fillStyle = d; g.fillRect(X - l / 2, S.py(0.04), l, S.py(-0.4) - S.py(0.04)); });
    }
    D.slider(ctl, 'nombre de poids', 1, 40, 1, n, function (x) { return nf(x, 0); }, function (x) { n = x; P = []; for (var k = 0; k < n; k++) P.push(n === 2 ? 0.25 + 0.35 * k : (k + 0.5) / n); dessiner(); });
    T.glisser(S, function (x) { var d = 0.12; P.forEach(function (a, k) { if (Math.abs(a - x) < d) { d = Math.abs(a - x); pris = k; } }); if (pris < 0) return false; dessiner(); }, function (x) { P[pris] = D.clamp(x, 0.03, 0.97); dessiner(); }, function () { pris = -1; dessiner(); });
    dessiner(); T.suivre(S, dessiner);
  }

  /* Où est G dans la loi de Coulomb (tq-coulomb) : trois charges, un point M. À gauche, G ne dépend que du trajet (épaisseur du trait) ;
     à droite, chaque barre vaut q × G et la dernière est leur somme. G est compté en unités de 1/4π. */
  function Coulomb(host) {
    var R = 1.5, Q = [[-3, 1.3, 2], [2.7, 1.7, 1], [1.3, -1.9, -1]], M = [-0.9, 0], col = [C.ocre, C.vert, C.violet], pris = -2, d = T.duo(host);
    var S = T.cadre(d[0], 0.74, [-4.6, 4.6, -3.4, 3.4], 'Trois charges et un point M, reliés par des traits.', 420), B = T.cadre(d[1], 0.74, [-0.1, 4.1, -2.8, 2.15], 'Contribution de chaque charge au potentiel en M, et leur somme.', 420), ctl = T.commandes(host);
    function g_(s) { return '<span class="sym"><i>' + s[0] + '</i><sub>' + s[1] + '</sub></span>'; }
    var eM = T.etq(S, '<span class="sym"><i>M</i></span>', 0, 0, 'c', C.rose), eG = col.map(function (c, k) { var e = T.etq(S, '', 0, 0, 'c', c); e.e.style.background = 'rgba(255,255,255,.85)'; e.e.style.borderRadius = '6px'; e.e.style.padding = '0 3px'; return e; });
    var eB = col.map(function (c, k) { return T.etq(B, g_('q' + (k + 1)) + g_('G' + (k + 1)), k + 0.5, -2.5, 'c', c); }); T.etq(B, '<span class="sym"><i>V</i></span>', 3.5, -2.5, 'c', C.bleu);
    var eQ = col.map(function (c, k) { return T.etq(S, g_('q' + (k + 1)), 0, 0, 'c', c); });
    function dist(k) { return Math.hypot(Q[k][0] - M[0], Q[k][1] - M[1]); }
    function barre(x, v, c) { var g = B.ctx; g.fillStyle = c; g.fillRect(B.px(x + 0.16), Math.min(B.py(0), B.py(v)), B.px(0.68) - B.px(0), Math.abs(B.py(v) - B.py(0))); }
    function dessiner() {
      var g = S.ctx, tot = 0, sx = 0, sy = 0; T.effacer(S); T.effacer(B);
      Q.forEach(function (q, k) {
        var r = dist(k), G = 1 / r, ux = (M[0] - q[0]) / r, uy = (M[1] - q[1]) / r, e = 0.8 * D.clamp(2.9 - r, 0, 1) * (ux < 0 ? -1 : 1);      // e : sur un trajet court, l'étiquette s'écarte du trait
        T.trait(S, q[0], q[1], M[0], M[1], col[k], 1.2 + 9 * G); tot += q[2] * G;
        eG[k].texte(g_('G' + (k + 1)) + ' = ' + nf(G, 2)); eG[k].pose(q[0] + ux * r / 2 - uy * e, q[1] + uy * r / 2 + ux * e); barre(k, q[2] * G, col[k]);
        sx += ux; sy += uy; eQ[k].pose(q[0] - ux * 0.75, q[1] - uy * 0.75);
      });
      Q.forEach(function (q, k) {
        var X = S.px(q[0]), Y = S.py(q[1]), a = S.W / 27, o = g.createRadialGradient(X - a * 0.5, Y - a * 0.55, 0, X - a * 0.2, Y - a * 0.2, a * 1.3); o.addColorStop(0, 'rgba(255,255,255,.75)'); o.addColorStop(0.4, col[k]); o.addColorStop(1, col[k]); g.beginPath(); g.arc(X, Y, a, 0, TAU); g.fillStyle = col[k]; g.fill(); g.fillStyle = o; g.fill();
        if (Math.abs(q[2]) > 0.04) { T.trait(S, q[0] - 0.17, q[1], q[0] + 0.17, q[1], '#fff', 2.2); if (q[2] > 0) T.trait(S, q[0], q[1] - 0.17, q[0], q[1] + 0.17, '#fff', 2.2); }
      });
      T.rond(S, M[0], M[1], 6, C.rose, '#fff'); var n = Math.hypot(sx, sy); eM.pose(M[0] + (n > 0.1 ? 0.5 * sx / n : 0), M[1] + (n > 0.1 ? 0.5 * sy / n : -0.5));      // du côté opposé aux charges
      barre(3, tot, C.bleu); T.trait(B, 0, 0, 4, 0, C.gris, 1.2);
    }
    /* deux objets restent à une distance d'au moins R, pour que 1/r tienne dans la figure */
    function place(p, x, y) {
      x = D.clamp(x, -4.1, 4.1); y = D.clamp(y, -2.7, 3);
      var libre = p < 0 ? Q.every(function (q) { return Math.hypot(q[0] - x, q[1] - y) >= R; }) : Math.hypot(M[0] - x, M[1] - y) >= R && Q.every(function (q, k) { return k === p || Math.hypot(q[0] - x, q[1] - y) >= R; });
      if (!libre) return; var o = p < 0 ? M : Q[p]; o[0] = x; o[1] = y; dessiner();
    }
    T.glisser(S, function (x, y) { var b = 0.8; pris = -2; [M].concat(Q).forEach(function (o, k) { var l = Math.hypot(o[0] - x, o[1] - y); if (l < b) { b = l; pris = k - 1; } }); return pris > -2; }, function (x, y) { place(pris, x, y); }, function () { pris = -2; });
    D.slider(ctl, 'charge ' + g_('q1'), -2, 2, 0.1, 2, function (x) { return nf(x, 1); }, function (x) { Q[0][2] = x; dessiner(); });
    dessiner(); T.suivre([S, B], dessiner);
  }

  T.poser({ 'tq-green': Green, 'tq-tentes': Tentes, 'tq-coulomb': Coulomb });
})();
