/* Lentilles.
   Conteneurs :  ol-epaisse  rayons réfractés exactement par une lentille épaisse, foyer et plan principal des matrices
                 ol-conj     construction de l'image par une lentille mince
   Nécessite dynsys.js et optique/commun.js. Longueurs en centimètres. */
(function () {
  'use strict';
  var D = window.Dyn, O = window.Opt;
  if (!D || !O) return;
  var el = D.el, nf = D.nf, TAU = D.TAU, BL = O.BL, MA = O.MA, VE = O.VE, AM = O.AM, GR = O.GR;
  function toile(host, ratio, aria) { var S = D.scene(host, ratio, null, [0, 1, 0, 1]); S.cv.setAttribute('role', 'img'); S.cv.setAttribute('aria-label', aria); return S; }
  function trait(c, x0, y0, x1, y1, col, ep, ti) { c.strokeStyle = col; c.lineWidth = ep || 1; c.setLineDash(ti || []); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.setLineDash([]); }

  /* ================================================================ 1. lentille épaisse */
  O.figure('ol-epaisse', function (host) {
    var S = toile(host, 0.46, 'Un faisceau parallèle traverse une lentille épaisse ; les rayons du bord coupent l\'axe avant ceux du centre.'), E = O.etiquettes(S), P = { r1: 6, r2: 6, e: 2.6, n: 1.5, h: 1 };
    function matrice() {                // (y, nθ), de la première face à la seconde
      var V1 = (P.n - 1) / P.r1, V2 = (P.n - 1) / P.r2, t = P.e / P.n, A = 1 - t * V1, C = -V1 - V2 + t * V1 * V2;
      return { f: -1 / C, xF: P.e / 2 - A / C, xH: P.e / 2 + (1 - A) / C };
    }
    function bord() { var h = 3; while (h > 0.3 && P.r1 - Math.sqrt(Math.max(0, P.r1 * P.r1 - h * h)) + P.r2 - Math.sqrt(Math.max(0, P.r2 * P.r2 - h * h)) > P.e - 0.12) h -= 0.02; return Math.min(h, P.r1 * 0.95, P.r2 * 0.95); }
    function rayon(y) {                 // tracé exact : sphère, Descartes, sphère, Descartes
      var c1 = -P.e / 2 + P.r1, c2 = P.e / 2 - P.r2, x = c1 - Math.sqrt(P.r1 * P.r1 - y * y), N = [(x - c1) / P.r1, y / P.r1], d;
      function refr(d, N, m) { var c = -(d[0] * N[0] + d[1] * N[1]), k = 1 - m * m * (1 - c * c); if (k < 0) return null; var q = m * c - Math.sqrt(k); return [m * d[0] + q * N[0], m * d[1] + q * N[1]]; }
      d = refr([1, 0], N, 1 / P.n);
      var px = x - c2, b = px * d[0] + y * d[1], u = -b + Math.sqrt(b * b - (px * px + y * y - P.r2 * P.r2)), q = [x + u * d[0], y + u * d[1]];
      var f = refr(d, [-(q[0] - c2) / P.r2, -q[1] / P.r2], P.n);
      return { a: [x, y], b: q, d: f, x: f && Math.abs(f[1]) > 1e-9 ? q[0] - q[1] * f[0] / f[1] : null };
    }
    function dessiner() {
      var c = S.ctx, W = S.W, H = S.H, k, M = matrice(), h = bord(), x0 = -4.5, x1 = Math.max(9, M.xF + 2.2), s = Math.min(W / (x1 - x0), H / 7.2), X = function (x) { return (x - x0) * s; }, Y = function (y) { return H / 2 - y * s; };
      c.clearRect(0, 0, W, H); trait(c, 0, H / 2, W, H / 2, '#94A3B8', 1, [6, 4]);
      var c1 = -P.e / 2 + P.r1, c2 = P.e / 2 - P.r2, a1 = Math.asin(h / P.r1), a2 = Math.asin(h / P.r2);
      c.beginPath(); c.arc(X(c1), Y(0), P.r1 * s, Math.PI - a1, Math.PI + a1); c.arc(X(c2), Y(0), P.r2 * s, -a2, a2); c.closePath(); c.fillStyle = 'rgba(103,190,214,.28)'; c.fill(); c.strokeStyle = '#0E7490'; c.lineWidth = 1.6; c.stroke();
      var n = 7, hm = h * 0.93 * P.h, m = null;
      for (k = -n; k <= n; k++) {
        var y = hm * k / n, q = rayon(y || 1e-6), f = Math.abs(k) / n, col = 'rgb(' + Math.round(11 + 173 * f) + ',' + Math.round(79 + 25 * f) + ',' + Math.round(124 - 114 * f) + ')';
        trait(c, 0, Y(y), X(q.a[0]), Y(y), col, 1.5); trait(c, X(q.a[0]), Y(q.a[1]), X(q.b[0]), Y(q.b[1]), col, 1.5);
        if (q.d) trait(c, X(q.b[0]), Y(q.b[1]), X(q.b[0] + 40 * q.d[0]), Y(q.b[1] + 40 * q.d[1]), col, 1.5);
        if (k === n) m = q.x;
      }
      // construction de Gauss : le rayon parallèle à l'axe semble tourner sur le plan principal image
      trait(c, X(M.xH), Y(h * 1.12), X(M.xH), Y(-h * 1.12), MA, 1.6, [5, 4]);
      c.fillStyle = MA; c.beginPath(); c.arc(X(M.xF), Y(0), 5, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.stroke();
      E.pose('F', X(M.xF), Y(0) + 9, '<i>F</i>′', MA, { ay: 0, t: '1em' }); E.pose('H', X(M.xH), Y(h * 1.12) - 3, '<i>H</i>′', MA, { ay: 1, t: '1em' });
      var V = 1 / ((P.n - 1) * (1 / P.r1 + 1 / P.r2));
      info.innerHTML = 'Distance focale <i>H</i>′<i>F</i>′ = <b>' + nf(M.f, 2) + '&nbsp;cm</b> (' + nf(V, 2) + '&nbsp;cm si l\'on néglige l\'épaisseur). Le rayon le plus éloigné coupe l\'axe <b>' + nf(Math.max(0, M.xF - m), 2) + '&nbsp;cm</b> avant <i>F</i>′.';
    }
    var g = O.grille(host), info = el('p', 'fig-val dyn-info'); host.appendChild(info);
    function cm(v) { return nf(v, 1) + ' cm'; }
    D.slider(g, 'rayon de la première face', 3.5, 15, 0.1, P.r1, cm, function (v) { P.r1 = v; dessiner(); });
    D.slider(g, 'rayon de la seconde face', 3.5, 15, 0.1, P.r2, cm, function (v) { P.r2 = v; dessiner(); });
    D.slider(g, 'épaisseur au centre', 1, 5, 0.1, P.e, cm, function (v) { P.e = v; dessiner(); });
    D.slider(g, 'indice du verre', 1.3, 1.9, 0.01, P.n, function (v) { return nf(v, 2); }, function (v) { P.n = v; dessiner(); });
    D.slider(g, 'ouverture du faisceau', 0.05, 1, 0.01, P.h, function (v) { return Math.round(100 * v) + ' %'; }, function (v) { P.h = v; dessiner(); });
    D.observer(host, function () { if (S.mesurer()) dessiner(); }); dessiner(); D.reserver(info, info.innerHTML);
  });

  /* ================================================================ 2. construction de l'image */
  O.figure('ol-conj', function (host) {
    var S = toile(host, 0.46, 'Construction de l\'image d\'un objet par une lentille mince, avec trois rayons.'), E = O.etiquettes(S), P = { d: 9, f: 4 }, U = 15;
    function dessiner() {
      var c = S.ctx, W = S.W, H = S.H, s = W / (2 * U), X = function (x) { return W / 2 + x * s; }, Y = function (y) { return H / 2 - y * s; }, h = 2, d = P.d, f = P.f, inf = Math.abs(d - f) < 0.03, xi = inf ? null : d * f / (d - f), yi = inf ? null : -h * xi / d;
      c.clearRect(0, 0, W, H); trait(c, 0, H / 2, W, H / 2, '#94A3B8', 1.1);
      O.double(c, X(0), Y(0), 0, 5.6 * s, '#0E7490', 2.2, 9);
      if (f < 0) { c.clearRect(X(0) - 8, Y(6.2), 16, 0.9 * s); c.clearRect(X(0) - 8, Y(-5.3), 16, 0.9 * s); [1, -1].forEach(function (k) { trait(c, X(0), Y(k * 5.3), X(0) - 7, Y(k * 5.3) - k * 8, '#0E7490', 2.2); trait(c, X(0), Y(k * 5.3), X(0) + 7, Y(k * 5.3) - k * 8, '#0E7490', 2.2); }); }
      // trois rayons issus du sommet de l'objet : parallèle à l'axe, par le centre, par le foyer objet
      [[h, BL], [0, VE], [Math.abs(d - f) < 0.03 ? null : -h * f / (d - f), AM]].forEach(function (z) {
        var y = z[0]; if (y === null || Math.abs(y) > 40) return;
        var p = inf ? -h / d : (yi - y) / xi;            // pente après la lentille
        trait(c, X(-d), Y(h), X(0), Y(y), z[1], 2); trait(c, X(0), Y(y), X(U), Y(y + p * U), z[1], 2);
        if (!inf && xi < 0) trait(c, X(0), Y(y), X(Math.max(-3 * U, xi)), Y(y + p * Math.max(-3 * U, xi)), z[1], 1.2, [4, 4]);
      });
      [[f, '<i>F</i>′'], [-f, '<i>F</i>']].forEach(function (z, i) { c.fillStyle = MA; c.beginPath(); c.arc(X(z[0]), Y(0), 4.2, 0, TAU); c.fill(); E.pose('f' + i, X(z[0]), Y(0) + 8, z[1], MA, { ay: 0, t: '1em' }); });
      O.fleche(c, X(-d), Y(0), X(-d), Y(h), '#1E293B', 3.4, 11); E.pose('o', X(-d), Y(h) - 5, 'objet', '#1E293B', { ay: 1 });
      if (!inf && Math.abs(xi) < U * 1.02) { c.globalAlpha = xi > 0 ? 1 : 0.55; O.fleche(c, X(xi), Y(0), X(xi), Y(yi), MA, 3.4, 11); c.globalAlpha = 1; E.pose('i', X(xi), D.clamp(Y(yi) + (yi > 0 ? -5 : 5), 16, H - 16), xi > 0 ? 'image réelle' : 'image virtuelle', MA, { ay: yi > 0 ? 1 : 0 }); } else E.cacher('i');
      var g = inf ? 0 : yi / h;
      info.innerHTML = inf ? 'L\'objet est au foyer&nbsp;: les rayons sortent parallèles, <b>l\'image est à l\'infini</b>.' : 'Image ' + (xi > 0 ? 'réelle, <b>' + nf(xi, 1) + '&nbsp;cm après</b> la lentille' : 'virtuelle, <b>' + nf(-xi, 1) + '&nbsp;cm avant</b> la lentille') + ', ' + (g < 0 ? 'renversée' : 'droite') + ', ' + nf(Math.abs(g), 2) + '&nbsp;fois la taille de l\'objet.';
    }
    var g = O.grille(host), info = el('p', 'fig-val dyn-info'); host.appendChild(info);
    var sd = D.slider(g, 'distance de l\'objet à la lentille', 0.8, 14.5, 0.1, P.d, function (v) { return nf(v, 1) + ' cm'; }, function (v) { P.d = v; dessiner(); });
    D.slider(g, 'distance focale <i>f</i>′', 1.5, 8, 0.1, P.f, function (v) { return (P.f < 0 ? '−' : '') + nf(v, 1) + ' cm'; }, function (v) { P.f = (P.f < 0 ? -1 : 1) * v; dessiner(); });
    O.choix(g.parentNode, [['c', 'lentille convergente'], ['d', 'lentille divergente']], 'c', function (v) { P.f = (v === 'd' ? -1 : 1) * Math.abs(P.f); dessiner(); });
    var tire = false; S.cv.style.touchAction = 'pan-y'; S.cv.style.cursor = 'ew-resize';
    function bouge(ev) { var r = S.cv.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * 2 * U - U; P.d = Math.round(10 * D.clamp(-x, 0.8, 14.5)) / 10; sd.set(P.d); dessiner(); }
    S.cv.addEventListener('pointerdown', function (ev) { tire = true; try { S.cv.setPointerCapture(ev.pointerId); } catch (x) { /* pointeur déjà relâché */ } bouge(ev); });
    S.cv.addEventListener('pointermove', function (ev) { if (tire) bouge(ev); });
    ['pointerup', 'pointercancel'].forEach(function (n) { S.cv.addEventListener(n, function () { tire = false; }); });
    D.observer(host, function () { if (S.mesurer()) dessiner(); }); dessiner(); D.reserver(info, 'Image virtuelle, <b>10,0&nbsp;cm avant</b> la lentille, renversée, 10,00&nbsp;fois la taille de l\'objet.');
  });
})();
