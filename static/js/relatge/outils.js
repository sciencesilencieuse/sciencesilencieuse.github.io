/* Relativité générale : outils communs aux animations de physique/relatge.
   Nécessite dynsys.js (window.Dyn), tqc/commun.js (window.TQC) et relat/outils.js (window.Rel). Expose window.RG. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, R = window.Rel;
  if (!T || !R) return;
  var C = T.C, TAU = D.TAU;
  function b(x) { return '<b>' + x + '</b>'; }
  function signe(x, n) { return (x < 0 && Math.abs(x) >= 0.5 * Math.pow(10, -n) ? '−' : '') + D.nf(Math.abs(x), n); }
  /* film : dess(t) est rappelé à chaque image ; fin() est la durée d'une boucle, fixe l'instant montré quand rien ne bouge */
  function film(host, box, scenes, dess, fin, vit, fixe) {
    var o = { t: 0 };
    o.maj = function () { dess(o.t); };
    o.an = T.animer(host, function (dt) { o.t += vit * dt; if (o.t > (typeof fin === 'function' ? fin() : fin)) o.t = 0; o.maj(); }, box);
    if (!o.an.anime) o.t = fixe;
    o.maj(); T.suivre(scenes, o.maj);
    return o;
  }
  /* point de vue : az tourne autour de la verticale, el est la hauteur de la caméra ; rend [x, y, profondeur], profondeur > 0 vers nous */
  function vue(az, el) {
    var ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), se = Math.sin(el);
    return function (p) { var d = ca * p[0] + sa * p[1]; return [-sa * p[0] + ca * p[1], p[2] * ce - d * se, d * ce + p[2] * se]; };
  }
  /* ligne de l'espace : f(w), w de 0 à 1, rend un point 3D ; cache(p) dit si le point est derrière */
  function ligne3(S, V, f, n, coul, ep, cache, tirets) {
    var g = S.ctx, k, p = f(0), q, a = V(p), c, h = cache ? cache(p) : false, h2;
    for (k = 1; k <= n; k++) { q = f(k / n); c = V(q); h2 = cache ? cache(q) : false; g.globalAlpha = h || h2 ? 0.2 : 1; T.trait(S, a[0], a[1], c[0], c[1], coul, ep, tirets); a = c; h = h2; }
    g.globalAlpha = 1;
  }
  function fleche3(S, V, p, d, L, coul, ep, cache) { var a = V(p), c = V([p[0] + L * d[0], p[1] + L * d[1], p[2] + L * d[2]]); S.ctx.globalAlpha = cache && cache(p) ? 0.35 : 1; T.fleche(S, a[0], a[1], c[0], c[1], coul, ep || 3, 9); S.ctx.globalAlpha = 1; }
  function disque(S, x, y, r, fond, bord, ep) { var g = S.ctx; g.beginPath(); g.arc(S.px(x), S.py(y), Math.abs(S.px(r) - S.px(0)), 0, TAU); if (fond) { g.fillStyle = fond; g.fill(); } if (bord) { g.strokeStyle = bord; g.lineWidth = ep || 1.4; g.stroke(); } }
  /* globe quadrillé de rayon 1 */
  function globe(S, V) {
    disque(S, 0, 0, 1, '#F3F8FC', '#9FB6C8', 1.6);
    function derriere(p) { return V(p)[2] < 0; }
    var k; for (k = -2; k <= 2; k++) (function (l) { ligne3(S, V, function (w) { return sph(Math.PI / 2 - l, TAU * w); }, 60, k ? '#CBD9E5' : '#A9BFD0', 1, derriere); })(k * Math.PI / 6);
    for (k = 0; k < 12; k++) (function (l) { ligne3(S, V, function (w) { return sph(Math.PI * w, l); }, 30, '#CBD9E5', 1, derriere); })(k * Math.PI / 6);
    return derriere;
  }
  function sph(col, lon) { return [Math.sin(col) * Math.cos(lon), Math.sin(col) * Math.sin(lon), Math.cos(col)]; }
  function bonhomme(S, x, y, h, coul, ang, bras) {      // pieds en (x, y), h en unités de la scène
    var g = S.ctx, u = Math.abs(S.py(h) - S.py(0)); g.save(); g.translate(S.px(x), S.py(y)); g.rotate(ang || 0); g.strokeStyle = g.fillStyle = coul; g.lineWidth = Math.max(2, u * 0.06); g.lineCap = 'round';
    g.beginPath(); g.arc(0, -0.86 * u, 0.13 * u, 0, TAU); g.fill();
    g.beginPath(); g.moveTo(0, -0.74 * u); g.lineTo(0, -0.38 * u); g.lineTo(-0.15 * u, 0); g.moveTo(0, -0.38 * u); g.lineTo(0.15 * u, 0);
    if (bras) { g.moveTo(-0.3 * u, -0.78 * u); g.lineTo(0, -0.63 * u); g.lineTo(0.3 * u, -0.78 * u); } else { g.moveTo(-0.2 * u, -0.42 * u); g.lineTo(0, -0.66 * u); g.lineTo(0.34 * u, -0.62 * u); }
    g.stroke(); g.restore(); g.lineCap = 'butt';
  }
  function rect(S, x0, y0, x1, y1, fond, bord, ep) { R.poly(S, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], fond, bord, ep); }
  function hasard(k) { var v = Math.sin(12.9898 * k + 4.1) * 43758.5453; return v - Math.floor(v); }
  function onde(S, x0, y0, x1, y1, amp, n, coul, ep) { var i, xs = [], ys = [], L = Math.hypot(x1 - x0, y1 - y0) || 1, ux = (x1 - x0) / L, uy = (y1 - y0) / L; for (i = 0; i <= n * 12; i++) { var s = i / (n * 12), a = amp * Math.sin(TAU * n * s); xs.push(x0 + (x1 - x0) * s - uy * a); ys.push(y0 + (y1 - y0) * s + ux * a); } T.courbe(S, xs, ys, coul, ep || 2); }
  window.RG = { b: b, signe: signe, film: film, vue: vue, ligne3: ligne3, fleche3: fleche3, disque: disque, globe: globe, sph: sph, bonhomme: bonhomme, rect: rect, hasard: hasard, onde: onde };
})();
