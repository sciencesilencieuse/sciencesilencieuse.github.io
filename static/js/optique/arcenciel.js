/* Arc-en-ciel.
   Conteneurs :  oa-goutte  le trajet d'un rayon rouge et d'un rayon violet dans une goutte, et l'angle de sortie
                 oa-ciel    le ciel, goutte après goutte ; hauteur du Soleil, vue d'avion, polariseur
   Nécessite dynsys.js et optique/commun.js.
   Angles comptés depuis le point antisolaire (l'ombre de la tête de l'observateur). Indice de l'eau : formule de Cauchy.
   Intensités : rayons répartis uniformément sur la section de la goutte, coefficients de Fresnel pour chaque
   polarisation, puis lissage sur le diamètre apparent du Soleil (0,53°). Les interférences sont négligées. */
(function () {
  'use strict';
  var D = window.Dyn, O = window.Opt;
  if (!D || !O) return;
  var el = D.el, nf = D.nf, TAU = D.TAU, RAD = O.RAD, GR = O.GR, MA = O.MA;
  var ROUGE = '#D0312D', VIOLET = '#6A3FC4', LR = 660, LV = 410;
  function indice(l) { var u = 1 / (l * l); return 1.3199 + 6878 * u - 1.132e9 * u * u + 1.11e14 * u * u * u; }
  function angle(b, n, k) { var i = Math.asin(b), r = Math.asin(b / n); return (k === 1 ? 4 * r - 2 * i : Math.PI + 2 * i - 6 * r) / RAD; }
  function toile(host, ratio, aria) { var S = D.scene(host, ratio, null, [0, 1, 0, 1]); S.cv.setAttribute('role', 'img'); S.cv.setAttribute('aria-label', aria); return S; }
  function trait(c, x0, y0, x1, y1, col, ep, ti) { c.strokeStyle = col; c.lineWidth = ep || 1; c.setLineDash(ti || []); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.setLineDash([]); }

  /* ================================================================ 1. une goutte */
  O.figure('oa-goutte', function (host) {
    var duo = el('div', 'dyn-duo'), h1 = el('div'), h2 = el('div'); h1.style.flexGrow = '1.35'; duo.appendChild(h1); duo.appendChild(h2); host.appendChild(duo);
    var A = toile(h1, 0.86, 'Un rayon de lumière blanche entre dans une goutte, s\'y réfléchit et en ressort, le rouge et le violet dans des directions différentes.'), G = toile(h2, 1.12, 'Angle de sortie en fonction de la hauteur d\'entrée, pour le rouge et le violet.');
    var EA = O.etiquettes(A), EG = O.etiquettes(G), P = { b: 0.7, k: 1, f: false };
    function tracer(b, n, k) {           // sommets successifs dans la goutte de rayon 1, y vers le haut, lumière vers +x ; dernier élément : direction de sortie
      var s = k === 1 ? 1 : -1, y = s * b, p = [-Math.sqrt(1 - y * y), y], d = [1, 0], pts = [p], j;
      function refr(d, N, m) { var c = -(d[0] * N[0] + d[1] * N[1]), q = m * c - Math.sqrt(Math.max(0, 1 - m * m * (1 - c * c))); return [m * d[0] + q * N[0], m * d[1] + q * N[1]]; }
      d = refr(d, p, 1 / n);
      for (j = 0; j <= k; j++) { var u = -2 * (p[0] * d[0] + p[1] * d[1]); p = [p[0] + u * d[0], p[1] + u * d[1]]; pts.push(p); if (j < k) { var w = 2 * (d[0] * p[0] + d[1] * p[1]); d = [d[0] - w * p[0], d[1] - w * p[1]]; } }
      return { pts: pts, d: refr(d, [-p[0], -p[1]], n) };
    }
    function dessiner() {
      var c = A.ctx, W = A.W, H = A.H, R = H * 0.29, cx = W * 0.62, cy = H * 0.36, nr = indice(LR), nv = indice(LV), s = P.k === 1 ? 1 : -1; if (P.k === 2) cy = H * 0.42;
      c.clearRect(0, 0, W, H);
      var gr = c.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R); gr.addColorStop(0, '#F4FAFD'); gr.addColorStop(1, '#CFE6F2');
      c.fillStyle = gr; c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.fill(); c.strokeStyle = '#7FB0CC'; c.lineWidth = 1.5; c.stroke();
      trait(c, 0, cy, W, cy, '#CBD5E1', 1, [4, 5]);
      function chemin(b, n, col, ep, al, ent) {
        var q = tracer(b, n, P.k), i, L = 3; c.globalAlpha = al;
        if (ent) { c.globalAlpha = al * (P.f ? 0.5 : 1); trait(c, 0, cy - R * q.pts[0][1], cx + R * q.pts[0][0], cy - R * q.pts[0][1], '#C9A227', ep + (P.f ? 0 : 0.8)); c.globalAlpha = al; }
        c.strokeStyle = col; c.lineWidth = ep; c.beginPath(); q.pts.forEach(function (p, i) { if (i) c.lineTo(cx + R * p[0], cy - R * p[1]); else c.moveTo(cx + R * p[0], cy - R * p[1]); });
        var f = q.pts[q.pts.length - 1]; c.lineTo(cx + R * (f[0] + L * q.d[0]), cy - R * (f[1] + L * q.d[1])); c.stroke(); c.globalAlpha = 1;
      }
      if (P.f) { for (var i = 1; i < 60; i++) { chemin(i / 60, nr, ROUGE, 0.8, 0.45, true); } } else { chemin(P.b, nv, VIOLET, 2.4, 1, true); chemin(P.b, nr, ROUGE, 2.4, 1, false); O.fleche(c, 4, cy - s * R * P.b, 34, cy - s * R * P.b, '#C9A227', 3, 10); }
      EA.pose('s', 6, cy - s * R * (P.f ? 1 : P.b) - 9, 'lumière du Soleil', '#8A6D10', { ax: 0, ay: 1 });
      EA.pose('o', W - 4, H - 4, P.f ? 'les rayons se serrent<br>à ' + (P.k === 1 ? '42°' : '51°') : 'vers l\'observateur ↙', GR, { ax: 1, ay: 1 });
      // courbes
      c = G.ctx; W = G.W; H = G.H; var ox = 38, oy = H - 24, w = W - ox - 10, h = oy - 20, lo = P.k === 1 ? 0 : 45, hi = P.k === 1 ? 45 : 90;
      function X(b) { return ox + w * b; } function Y(a) { return oy - h * (a - lo) / (hi - lo); }
      c.clearRect(0, 0, W, H); trait(c, ox, oy, W - 4, oy, '#94A3B8', 1.2); trait(c, ox, oy, ox, 14, '#94A3B8', 1.2);
      c.save(); c.beginPath(); c.rect(ox, 10, w + 6, oy - 10); c.clip();
      [[nv, VIOLET], [nr, ROUGE]].forEach(function (z) { c.strokeStyle = z[1]; c.lineWidth = 2.2; c.beginPath(); for (var b = 0; b <= 1.0001; b += 0.01) { var a = angle(Math.min(b, 1), z[0], P.k); if (b) c.lineTo(X(b), Y(a)); else c.moveTo(X(b), Y(a)); } c.stroke(); });
      if (!P.f) [[nv, VIOLET], [nr, ROUGE]].forEach(function (z) { c.fillStyle = z[1]; c.strokeStyle = '#fff'; c.lineWidth = 1.4; c.beginPath(); c.arc(X(P.b), Y(angle(P.b, z[0], P.k)), 4.6, 0, TAU); c.fill(); c.stroke(); });
      c.restore();
      var ex = P.k === 1 ? 42.3 : 50.4; trait(c, ox, Y(ex), W - 6, Y(ex), 'rgba(208,49,45,.5)', 1, [4, 4]);
      EG.pose('e', X(0.03), Y(ex) + (P.k === 1 ? -3 : 3), P.k === 1 ? 'maximum' : 'minimum', ROUGE, { ax: 0, ay: P.k === 1 ? 1 : 0, t: '0.8em' });
      [0, 1, 2, 3].forEach(function (j) { var a = lo + 15 * j; EG.pose('y' + j, ox - 5, Y(a), a + '°', GR, { ax: 1, t: '0.8em' }); });
      EG.pose('x', W - 6, oy + 5, 'hauteur d\'entrée', GR, { ax: 1, ay: 0, t: '0.8em' }); EG.pose('t', ox + 6, 2, 'angle de sortie', GR, { ax: 0, ay: 0, t: '0.8em' });
      var r = angle(P.b, nr, P.k), v = angle(P.b, nv, P.k);
      info.innerHTML = P.f ? (P.k === 1 ? 'Beaucoup de hauteurs d\'entrée différentes donnent presque le même angle, près du maximum&nbsp;: la lumière <b>s\'accumule à 42°</b>.' : 'Avec deux réflexions, l\'accumulation se fait près d\'un minimum, à <b>51°</b>, et l\'ordre des couleurs est inversé.')
        : 'Le rouge ressort à <b>' + nf(r, 1) + '°</b> de la direction d\'arrivée, le violet à <b>' + nf(v, 1) + '°</b>.';
    }
    var g = O.grille(host), info = el('p', 'fig-val dyn-info'); host.appendChild(info);
    D.slider(g, 'hauteur d\'entrée, en rayons de la goutte', 0, 0.99, 0.01, P.b, function (v) { return nf(v, 2); }, function (v) { P.b = v; if (P.f) { P.f = false; ch.set('un'); } dessiner(); });
    O.choix(g.parentNode, [[1, 'une réflexion'], [2, 'deux réflexions']], P.k, function (v) { P.k = v; dessiner(); });
    var ch = O.choix(g.parentNode, [['un', 'un rayon blanc'], ['f', 'un faisceau rouge']], 'un', function (v) { P.f = v === 'f'; dessiner(); });
    D.observer(host, function () { var a = A.mesurer(), b = G.mesurer(); if (a || b) dessiner(); });
    dessiner(); D.reserver(info, 'Beaucoup de hauteurs d\'entrée différentes donnent presque le même angle, près du maximum&nbsp;: la lumière <b>s\'accumule à 42°</b>.');
  });

  /* ================================================================ 2. le ciel */
  var table = null, PAS = 0.1, NB = 660;
  function calculer() {                 // table[t] = [couleur linéaire pour le champ tangent à l'arc, idem pour le champ radial]
    var ts = [], tp = [], i, j, k, l, N = 2600;
    for (i = 0; i < NB; i++) { ts.push([0, 0, 0]); tp.push([0, 0, 0]); }
    for (l = 0; l < O.L.length; l++) {
      var n = indice(O.L[l]), s = new Float64Array(NB), p = new Float64Array(NB);
      for (j = 0; j < N; j++) {
        var b = (j + 0.5) / N, a = Math.asin(b), r = Math.asin(b / n), Rs = Math.pow(Math.sin(a - r) / Math.sin(a + r), 2), Rp = Math.pow(Math.tan(a - r) / Math.tan(a + r), 2);
        for (k = 1; k <= 2; k++) { var t = angle(b, n, k), o = Math.floor(t / PAS); if (o < 0 || o >= NB) continue; var w = b / Math.max(0.02, Math.sin(t * RAD)); s[o] += w * (1 - Rs) * (1 - Rs) * Math.pow(Rs, k); p[o] += w * (1 - Rp) * (1 - Rp) * Math.pow(Rp, k); }
      }
      for (i = 0; i < NB; i++) { var S = 0, Q = 0, m = 0; for (j = -3; j <= 3; j++) if (i + j >= 0 && i + j < NB) { S += s[i + j]; Q += p[i + j]; m++; } for (j = 0; j < 3; j++) { ts[i][j] += S / m * O.P[l][j]; tp[i][j] += Q / m * O.P[l][j]; } }
    }
    var M = 0; for (i = 300; i < 460; i++) M = Math.max(M, ts[i][0] + tp[i][0]);
    [ts, tp].forEach(function (z) { z.forEach(function (c) { c[0] /= M; c[1] /= M; c[2] /= M; }); });
    table = [ts, tp];
  }
  O.figure('oa-ciel', function (host) {
    var S = toile(host, 0.56, 'Un arc-en-ciel construit goutte après goutte, avec l\'arc secondaire et la bande sombre entre les deux.'), E = O.etiquettes(S), P = { h: 12, v: 'sol', p: false, a: 0 }, n = 0, avant = 0, self;
    var FOND = [0.13, 0.17, 0.23];
    function geo() { var W = S.W, H = S.H; if (P.v === 'avion') return { x: W / 2, y: H / 2, e: H / 114, hz: null }; var e = Math.min(W / 112, H * 0.86 / 57), hz = H * 0.88; return { x: W / 2, y: hz + P.h * e, e: e, hz: hz }; }
    function vider() {
      var c = S.ctx, q = geo(); n = 0; c.fillStyle = O.css(O.versRGB(FOND)); c.fillRect(0, 0, S.W, S.H);
      if (q.hz) sol(); marques(); if (self) { self.anime = true; D.lancer(); }
    }
    function sol() { var c = S.ctx, q = geo(), g = c.createLinearGradient(0, q.hz, 0, S.H); g.addColorStop(0, '#5F7F56'); g.addColorStop(1, '#46603F'); c.fillStyle = g; c.fillRect(0, q.hz, S.W, S.H - q.hz); }
    function marques() {
      var q = geo(); E.cacher('a'); E.cacher('s');
      if (P.v === 'avion') E.pose('a', q.x, q.y, 'ombre de l\'avion', '#fff', { ombre: false });
      else if (P.h > 42.3) E.pose('s', q.x, q.hz - 14, 'l\'arc principal est sous l\'horizon', '#fff', { ombre: false });
    }
    function gouttes(N) {
      if (!table) calculer();
      var c = S.ctx, q = geo(), k, W = S.W, haut = q.hz || S.H, t = Math.max(1.4, W / 460);
      for (k = 0; k < N; k++) {
        var x = Math.random() * W, y = Math.random() * haut, dx = x - q.x, dy = y - q.y, d = Math.hypot(dx, dy) / q.e, o = Math.floor(d / PAS); if (o >= NB) o = NB - 1;
        var s = table[0][o], p = table[1][o], ws = 1, wp = 1;
        if (P.p) { var ph = Math.atan2(dx, -dy), a = P.a * RAD - ph; ws = Math.pow(Math.sin(a), 2); wp = 1 - ws; }   // le champ tangent est à 90° du rayon de l'arc
        var f = P.p ? 0.5 : 1, col = [0, 1, 2].map(function (j) { return FOND[j] * f + 0.62 * (ws * s[j] + wp * p[j]); });
        c.fillStyle = O.css(O.versRGB(col)); c.fillRect(x, y, t, t);
      }
      n += N;
    }
    self = { surveille: host, visible: true, anime: true, pas: function () { var t = performance.now(), f = D.clamp((t - avant) * 0.06, 0.5, 6); avant = t; gouttes(Math.round((300 + n * 0.06) * f)); marques(); if (n > S.W * S.H * 1.6) self.anime = false; } };
    var g = O.grille(host), info = el('p', 'fig-val dyn-info');
    D.slider(g, 'hauteur du Soleil', 0, 60, 1, P.h, function (v) { return Math.round(v) + '°'; }, function (v) { P.h = v; if (P.v === 'avion') { P.v = 'sol'; ch.set('sol'); } vider(); dire(); });
    var sp = D.slider(g, 'direction du polariseur', 0, 180, 1, P.a, function (v) { return Math.round(v) + '°'; }, function (v) { P.a = v; vider(); }); sp.inp.parentNode.style.visibility = 'hidden';
    var ch = O.choix(g.parentNode, [['sol', 'depuis le sol'], ['avion', 'depuis un avion']], P.v, function (v) { P.v = v; vider(); dire(); });
    var p = el('p', 'dyn-btns'); g.parentNode.appendChild(p);
    var b = D.bouton(p, 'Regarder à travers un polariseur', function () { P.p = !P.p; b.textContent = P.p ? 'Retirer le polariseur' : 'Regarder à travers un polariseur'; sp.inp.parentNode.style.visibility = P.p ? '' : 'hidden'; vider(); dire(); });
    D.bouton(p, '↺ Goutte après goutte', vider); host.appendChild(info);
    function dire() {
      info.innerHTML = P.p ? 'Là où la direction du polariseur est perpendiculaire à l\'arc, <b>l\'arc s\'efface</b>&nbsp;: sa lumière est polarisée le long de l\'arc.'
        : P.v === 'avion' ? 'Vu d\'assez haut, l\'arc-en-ciel est un <b>cercle entier</b>, centré sur l\'ombre de l\'avion.'
          : P.h < 42 ? 'Le sommet de l\'arc est à ' + (42 - P.h) + '° au-dessus de l\'horizon&nbsp;: plus le Soleil est haut, plus l\'arc est bas.' : 'Le Soleil est à plus de 42°&nbsp;: <b>pas d\'arc principal</b> pour un observateur au sol.';
    }
    D.observer(host, function () { if (S.mesurer()) vider(); });
    dire(); D.reserver(info, 'Là où la direction du polariseur est perpendiculaire à l\'arc, <b>l\'arc s\'efface</b>&nbsp;: sa lumière est polarisée le long de l\'arc.');
    vider(); D.enregistrer(self); D.lancer();
  });
})();
