/* Théorie des jeux (maths/jeux) : outils communs aux figures de la section.
   window.Jx = { S, fr, pc, graphe, damier, melange, hex }
     S(h)        symbole mathématique dans un texte HTML
     fr(h)       espaces insécables devant ? ! : ; %
     pc(x, d)    pourcentage
     graphe(...) repère gradué, marges en pixels (étiquettes à la taille du texte)
     damier(...) grille de cases colorées, une couleur par case
   Nécessite dynsys.js et tqc/commun.js ; suivi du script de la page. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC;
  if (!D || !T) return;
  var C = T.C;
  function S(h) { return '<span class="sym">' + h + '</span>'; }
  function fr(h) { return h.replace(/ ([:;?!%»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(donnant-donnant|fois-ci)/gi, '<span style="white-space:nowrap">$1</span>'); }
  function pc(x, d) { return D.nf(100 * x, d || 0) + '\u00a0%'; }
  function hex(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function melange(a, b, u) { a = hex(a); b = hex(b); return 'rgb(' + a.map(function (x, i) { return Math.round(x + (b[i] - x) * u); }).join(',') + ')'; }

  /* dom = [x0, x1, y0, y1] ; o : tx, ty = [[valeur, texte], …], nx, ny = noms des axes, m = [gauche, droite, bas, haut] en pixels, aria, max */
  function graphe(host, aspect, dom, o) {
    var Z = T.cadre(host, aspect, dom.slice(), o.aria || '', o.max), m = o.m || [o.ty ? 46 : 14, 14, o.nx ? 46 : 26, o.ny ? 30 : 10], G = { Z: Z, dom: dom, libres: [] }, W = 0, H = 0;
    function lab(q) { return { v: q[0], e: T.etq(Z, q[1], 0, 0, 'c', C.doux) }; }
    var X = (o.tx || []).map(lab), Y = (o.ty || []).map(lab), nx = o.nx ? T.etq(Z, o.nx, 0, 0, 'e', C.encre) : null, ny = o.ny ? T.etq(Z, o.ny, 0, 0, 's', C.encre) : null;
    function u(p) { return p * (Z.r[1] - Z.r[0]) / Z.W; } function v(p) { return p * (Z.r[3] - Z.r[2]) / Z.H; }
    G.u = u; G.v = v;
    G.cadrer = function (force) {
      if (!force && W === Z.W && H === Z.H) return; W = Z.W; H = Z.H;
      var ax = (dom[1] - dom[0]) / (W - m[0] - m[1]), ay = (dom[3] - dom[2]) / (H - m[2] - m[3]);
      Z.r = [dom[0] - m[0] * ax, dom[1] + m[1] * ax, dom[2] - m[2] * ay, dom[3] + m[3] * ay];
      X.forEach(function (q) { q.e.pose(q.v, dom[2] - v(14)); }); Y.forEach(function (q) { q.e.pose(dom[0] - u(7), q.v, 'e'); });
      if (nx) nx.pose(dom[1] + u(m[1] - 2), dom[2] - v(35), 'e'); if (ny) ny.pose(Z.r[0] + u(2), Z.r[3] - v(11), 's');
      G.libres.forEach(function (f) { f(); });
    };
    /* étiquette libre, décalée de dx, dy pixels */
    G.et = function (html, coul, x, y, a, dx, dy) {
      var e = T.etq(Z, html, 0, 0, a || 'c', coul), p = [x, y, a, dx || 0, dy || 0];
      function mettre() { if (p[0] !== undefined) e.pose(p[0] + u(p[3]), p[1] + v(p[4]), p[2]); }
      G.libres.push(mettre); mettre(); return { texte: e.texte, voir: e.voir, pose: function (x, y, a, dx, dy) { p = [x, y, a || p[2], dx === undefined ? p[3] : dx, dy === undefined ? p[4] : dy]; mettre(); } };
    };
    G.fond = function () {
      G.cadrer(); T.effacer(Z);
      Y.forEach(function (q) { if (q.v > dom[2]) T.trait(Z, dom[0], q.v, dom[1], q.v, '#E8EDF3', 1); });
      T.trait(Z, dom[0], dom[2], dom[1], dom[2], '#94A3B8', 1.2); T.trait(Z, dom[0], dom[2], dom[0], dom[3], '#94A3B8', 1.2);
      X.forEach(function (q) { T.trait(Z, q.v, dom[2], q.v, dom[2] - v(5), '#94A3B8', 1.2); });
    };
    /* remplit sous une ligne brisée ; bas facultatif */
    G.aire = function (xs, ys, coul, bas) {
      var g = Z.ctx, i, n = xs.length; if (n < 2) return; g.fillStyle = coul; g.beginPath(); g.moveTo(Z.px(xs[0]), Z.py(bas === undefined ? dom[2] : bas));
      for (i = 0; i < n; i++) g.lineTo(Z.px(xs[i]), Z.py(ys[i])); g.lineTo(Z.px(xs[n - 1]), Z.py(bas === undefined ? dom[2] : bas)); g.closePath(); g.fill();
    };
    G.serie = function (ys, coul, ep, tirets) { T.courbe(Z, ys.map(function (_, i) { return i; }), ys, coul, ep, tirets); };
    G.cadrer(); return G;
  }

  /* n colonnes, m lignes ; peindre(etat, couleurs) : etat[i] = indice de couleur, couleurs = [[r, v, b], …] */
  function damier(host, n, m, aria, max) {
    var Z = T.cadre(host, m / n, [0, n, 0, m], aria, max), cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.width = n; cv.height = m; Z.wrap.classList.add('filet-jx');
    var im = g.createImageData(n, m), der = null;
    Z.peindre = function (e, c) {
      if (e) { der = [e, c]; } if (!der) return; e = der[0]; c = der[1];
      for (var i = 0, a = im.data; i < n * m; i++) { var q = c[e[i]]; a[4 * i] = q[0]; a[4 * i + 1] = q[1]; a[4 * i + 2] = q[2]; a[4 * i + 3] = 255; }
      g.putImageData(im, 0, 0); Z.ctx.imageSmoothingEnabled = false; T.effacer(Z); Z.ctx.drawImage(cv, 0, 0, Z.W, Z.H);
    };
    return Z;
  }
  window.Jx = { S: S, fr: fr, pc: pc, hex: hex, melange: melange, graphe: graphe, damier: damier };
})();
