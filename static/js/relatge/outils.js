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
    disque(S, 0, 0, 1, halo(S, S.px(-0.35), S.py(0.45), 0, 1.5 * Math.abs(S.px(1) - S.px(0)), '#FFFFFF', '#9DBFDC'), '#8FAAC0', 1.4);
    function derriere(p) { return V(p)[2] < 0; }
    var k; for (k = -2; k <= 2; k++) (function (l) { ligne3(S, V, function (w) { return sph(Math.PI / 2 - l, TAU * w); }, 60, k ? '#B3CADD' : '#8FAEC6', 1, derriere); })(k * Math.PI / 6);
    for (k = 0; k < 12; k++) (function (l) { ligne3(S, V, function (w) { return sph(Math.PI * w, l); }, 30, '#B3CADD', 1, derriere); })(k * Math.PI / 6);
    return derriere;
  }
  function sph(col, lon) { return [Math.sin(col) * Math.cos(lon), Math.sin(col) * Math.sin(lon), Math.cos(col)]; }
  function rect(S, x0, y0, x1, y1, fond, bord, ep) { R.poly(S, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], fond, bord, ep); }
  function hasard(k) { var v = Math.sin(12.9898 * k + 4.1) * 43758.5453; return v - Math.floor(v); }
  function onde(S, x0, y0, x1, y1, amp, n, coul, ep) { var i, xs = [], ys = [], L = Math.hypot(x1 - x0, y1 - y0) || 1, ux = (x1 - x0) / L, uy = (y1 - y0) / L; for (i = 0; i <= n * 12; i++) { var s = i / (n * 12), a = amp * Math.sin(TAU * n * s); xs.push(x0 + (x1 - x0) * s - uy * a); ys.push(y0 + (y1 - y0) * s + ux * a); } T.courbe(S, xs, ys, coul, ep || 2); }
  /* ---------- décor : cartes aux coins ronds, ciels, objets en volume ---------- */
  /* couleurs lisibles sur un ciel de nuit */
  var N = { clair: '#DCE7F5', or: '#FFD98A', rouge: '#FFA79B', vert: '#8FE0C4', bleu: '#9CCBF2', rose: '#F7A8C9', violet: '#CDBBF0' };
  function cadre(host, aspect, r, aria, max) { var S = T.cadre(host, aspect, r, aria, max); S.wrap.classList.add('ge-carte'); return S; }
  function cad(host, r, aria, max) { return cadre(host, (r[3] - r[2]) / (r[1] - r[0]), r, aria, max); }
  function noir(S) { S.wrap.classList.add('ge-nuit'); return S; }         // étiquettes ombrées de sombre
  function ech(S) { return S.W / 300; }                                   // les tailles en pixels suivent la largeur
  function rampe(S, x0, y0, x1, y1, cs) { var l = S.ctx.createLinearGradient(x0, y0, x1, y1); cs.forEach(function (c, k) { l.addColorStop(k / (cs.length - 1), c); }); return l; }
  function halo(S, X, Y, r0, r1, c0, c1) { var l = S.ctx.createRadialGradient(X, Y, r0, X, Y, r1); l.addColorStop(0, c0); l.addColorStop(1, c1); return l; }
  function plein(S, cs) { S.ctx.fillStyle = rampe(S, 0, 0, 0, S.H, cs); S.ctx.fillRect(0, 0, S.W, S.H); }
  function boite(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function ovale(S, X, Y, a, c, coul) { var g = S.ctx; g.fillStyle = coul; g.beginPath(); g.ellipse(X, Y, a, c, 0, 0, TAU); g.fill(); }
  /* ciel étoilé ; dy : défilement vers le bas, file : longueur des traînées (unités de la scène) */
  function nuit(S, dy, file) {
    var g = S.ctx, k, n = Math.round(52 * S.H / S.W), u = S.H / (S.r[3] - S.r[2]), e = ech(S); plein(S, ['#0D1730', '#1B2B50', '#33477A']);
    g.lineCap = 'round';
    for (k = 0; k < n; k++) {
      var X = S.W * hasard(k + 3), Y = ((S.H * hasard(k + 61) + (dy || 0) * u) % S.H + S.H) % S.H, r = (0.5 + 1.1 * Math.pow(hasard(k + 130), 3)) * e * 1.2;
      if (k % 13 === 0) { g.fillStyle = halo(S, X, Y, 0, 7 * e, 'rgba(190,215,255,.45)', 'rgba(190,215,255,0)'); g.fillRect(X - 7 * e, Y - 7 * e, 14 * e, 14 * e); r = 1.5 * e; }
      g.strokeStyle = 'rgba(255,255,255,' + (0.35 + 0.6 * hasard(k + 200)).toFixed(2) + ')'; g.lineWidth = 2 * r; g.beginPath(); g.moveTo(X, Y); g.lineTo(X, Y - (file || 0) * u - 0.01); g.stroke();
    }
    g.lineCap = 'butt';
  }
  function nuage(S, x, y, h, al) { var g = S.ctx, X = S.px(x), Y = S.py(y), k = h * ech(S); g.fillStyle = 'rgba(255,255,255,' + al + ')'; g.beginPath(); [[-1.1, 0, 0.55], [-0.4, -0.35, 0.75], [0.45, -0.2, 0.62], [1.1, 0.05, 0.45]].forEach(function (q) { g.moveTo(X + (q[0] + q[2]) * k, Y + q[1] * k); g.arc(X + q[0] * k, Y + q[1] * k, q[2] * k, 0, TAU); }); g.fill(); boite(g, X - 1.6 * k, Y - 0.05 * k, 3.1 * k, 0.55 * k, 0.27 * k); g.fill(); }
  function terre(S, x, y, r, sanspole) {
    var g = S.ctx, X = S.px(x), Y = S.py(y), q = Math.abs(S.px(r) - S.px(0)); g.fillStyle = halo(S, X, Y, q * 0.95, q * 1.28, 'rgba(140,195,255,.55)', 'rgba(140,195,255,0)'); g.beginPath(); g.arc(X, Y, q * 1.28, 0, TAU); g.fill();
    g.save(); g.beginPath(); g.arc(X, Y, q, 0, TAU); g.clip(); g.fillStyle = halo(S, X - 0.35 * q, Y - 0.4 * q, 0, 1.6 * q, '#6DB4E8', '#1F5F9E'); g.fillRect(X - q, Y - q, 2 * q, 2 * q);
    [[-0.35, -0.42, 0.34, 0.24, 0.5], [-0.2, 0.2, 0.22, 0.38, -0.2], [0.5, -0.3, 0.42, 0.26, 0.3], [0.52, 0.22, 0.2, 0.28, 0.3], [-0.72, 0.05, 0.16, 0.2, 0], [0.05, -0.68, 0.2, 0.1, 0]].forEach(function (c) { g.fillStyle = '#7DB46C'; g.beginPath(); g.ellipse(X + c[0] * q, Y + c[1] * q, c[2] * q, c[3] * q, c[4], 0, TAU); g.fill(); });
    g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 0.08 * q; [[-0.75, -0.18, -0.2], [0.1, -0.05, 0.6], [-0.5, 0.5, 0.2], [0.25, -0.52, 0.7]].forEach(function (c) { g.beginPath(); g.moveTo(X + c[0] * q, Y + c[1] * q); g.lineTo(X + c[2] * q, Y + (c[1] + 0.04) * q); g.stroke(); }); g.lineCap = 'butt';
    if (!sanspole) ovale(S, X, Y - 0.98 * q, 0.42 * q, 0.13 * q, '#F4FAFF');
    g.fillStyle = halo(S, X - 0.35 * q, Y - 0.4 * q, 0.6 * q, 1.55 * q, 'rgba(8,18,45,0)', 'rgba(8,18,45,.6)'); g.fillRect(X - q, Y - q, 2 * q, 2 * q); g.restore();
  }
  function bille(S, x, y, r, clair, sombre) { var g = S.ctx, X = S.px(x), Y = S.py(y); g.fillStyle = halo(S, X - 0.35 * r, Y - 0.4 * r, 0, 1.35 * r, clair, sombre); g.beginPath(); g.arc(X, Y, r, 0, TAU); g.fill(); }
  /* montre de gousset : a, angle de l'aiguille en tours ; coul, couleur de l'aiguille et du liseré */
  function montre(S, x, y, r, a, coul) {
    var g = S.ctx, X = S.px(x), Y = S.py(y), k, w; g.save(); g.translate(X, Y);
    g.fillStyle = halo(S, 0, 0.18 * r, 0.8 * r, 1.45 * r, 'rgba(2,6,18,.55)', 'rgba(2,6,18,0)'); g.beginPath(); g.arc(0, 0.18 * r, 1.45 * r, 0, TAU); g.fill();
    g.strokeStyle = '#C9D3E0'; g.lineWidth = 0.12 * r; g.beginPath(); g.arc(0, -1.36 * r, 0.2 * r, 0, TAU); g.stroke(); g.fillStyle = '#AEBBCC'; g.fillRect(-0.13 * r, -1.24 * r, 0.26 * r, 0.28 * r);
    w = g.createLinearGradient(-r, -r, r, r); [[0, '#FFFFFF'], [0.35, '#B9C5D4'], [0.6, '#6F7F95'], [1, '#E8EEF5']].forEach(function (q) { w.addColorStop(q[0], q[1]); }); g.fillStyle = w; g.beginPath(); g.arc(0, 0, 1.06 * r, 0, TAU); g.fill();
    g.fillStyle = halo(S, -0.25 * r, -0.3 * r, 0, 1.25 * r, '#FFFFFF', '#DCE4EE'); g.beginPath(); g.arc(0, 0, 0.88 * r, 0, TAU); g.fill(); g.strokeStyle = coul; g.lineWidth = Math.max(1, 0.07 * r); g.stroke();
    g.strokeStyle = '#7C8DA3'; for (k = 0; k < 12; k++) { w = TAU * k / 12; g.lineWidth = k % 3 ? 0.8 : Math.max(1.2, 0.08 * r); g.beginPath(); g.moveTo(0.76 * r * Math.cos(w), 0.76 * r * Math.sin(w)); g.lineTo((k % 3 ? 0.68 : 0.6) * r * Math.cos(w), (k % 3 ? 0.68 : 0.6) * r * Math.sin(w)); g.stroke(); }
    g.rotate(TAU * a); g.strokeStyle = coul; g.lineCap = 'round'; g.lineWidth = Math.max(1.6, 0.12 * r); g.beginPath(); g.moveTo(0, 0.18 * r); g.lineTo(0, -0.62 * r); g.stroke(); g.fillStyle = coul; g.beginPath(); g.arc(0, 0, 0.12 * r, 0, TAU); g.fill(); g.restore();
  }
  function pomme(S, x, y, r) { var g = S.ctx, X = S.px(x), Y = S.py(y); bille(S, x, y, r, '#F58A7A', '#B3261E'); g.strokeStyle = '#6B4226'; g.lineWidth = Math.max(1.3, 0.2 * r); g.beginPath(); g.moveTo(X, Y - 0.8 * r); g.quadraticCurveTo(X, Y - 1.3 * r, X + 0.25 * r, Y - 1.5 * r); g.stroke(); g.fillStyle = '#5E8F45'; g.beginPath(); g.ellipse(X + 0.6 * r, Y - 1.25 * r, 0.42 * r, 0.2 * r, -0.5, 0, TAU); g.fill(); }
  function papier(S) { S.wrap.classList.add('ge-nu'); T.effacer(S); }      // fond neutre : le dessin est posé sur la page, sans cadre
  var PERLES = { bleu: ['#7DB8E8', '#0B4F7C'], rose: ['#EE86B4', '#970E53'], vert: ['#6CC9B8', '#006C65'], ocre: ['#F4C480', '#B8680A'], violet: ['#BBA5E3', '#6B4FA0'], rouge: ['#F58A7A', '#B3261E'], encre: ['#94A5BA', '#334155'], clair: ['#FFFFFF', '#A9BFD6'] };
  function perle(S, x, y, r, nom, bord) { var c = PERLES[nom]; bille(S, x, y, r, c[0], c[1]); if (bord) { S.ctx.strokeStyle = bord; S.ctx.lineWidth = 1.4; S.ctx.beginPath(); S.ctx.arc(S.px(x), S.py(y), r, 0, TAU); S.ctx.stroke(); } }
  function eclat(S, x, y, r, c0, c1) { var g = S.ctx, X = S.px(x), Y = S.py(y); g.fillStyle = halo(S, X, Y, 0, r, c0, c1); g.beginPath(); g.arc(X, Y, r, 0, TAU); g.fill(); }
  function soleil(S, x, y, r) { var q = Math.abs(S.px(r) - S.px(0)); eclat(S, x, y, 2.6 * q, 'rgba(255,200,90,.6)', 'rgba(255,200,90,0)'); bille(S, x, y, q, '#FFF3C4', '#F0A62E'); }
  function trounoir(S, x, y, r) { var g = S.ctx, q = Math.abs(S.px(r) - S.px(0)), X = S.px(x), Y = S.py(y); g.fillStyle = halo(S, X, Y, 0.9 * q, 1.75 * q, 'rgba(255,176,96,.85)', 'rgba(255,140,80,0)'); g.beginPath(); g.arc(X, Y, 1.75 * q, 0, TAU); g.fill(); disque(S, x, y, r, '#04060D', '#FFD9A8', 1.4); }
  /* trait lumineux : un cœur vif dans un halo de la même couleur (rgb : '255,196,60') */
  function lueur(S, xs, ys, rgb, coeur, ep) { S.ctx.lineCap = 'round'; T.courbe(S, xs, ys, 'rgba(' + rgb + ',.22)', 4 * ep); T.courbe(S, xs, ys, 'rgba(' + rgb + ',.45)', 2.2 * ep); T.courbe(S, xs, ys, coeur, ep); S.ctx.lineCap = 'butt'; }
  /* surface de l'espace peinte face par face, de la plus lointaine à la plus proche ; c0 clair, c1 sombre : [r, v, b] */
  function maille(S, V, f, nu, nv, c0, c1, al) {
    var g = S.ctx, P = [], Q = [], i, j; for (i = 0; i <= nu; i++) { P.push([]); for (j = 0; j <= nv; j++) P[i].push(V(f(i / nu, j / nv))); }
    for (i = 0; i < nu; i++) for (j = 0; j < nv; j++) { var a = P[i][j], b1 = P[i + 1][j], c = P[i + 1][j + 1], d = P[i][j + 1], u = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], w = [d[0] - b1[0], d[1] - b1[1], d[2] - b1[2]], n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], L = Math.hypot(n[0], n[1], n[2]) || 1; Q.push([a[2] + b1[2] + c[2] + d[2], [a, b1, c, d], Math.min(1, Math.abs(-0.42 * n[0] + 0.62 * n[1] + 0.66 * n[2]) / L)]); }
    Q.sort(function (x, y) { return x[0] - y[0]; }); g.globalAlpha = al === undefined ? 1 : al; g.lineJoin = 'round';
    Q.forEach(function (q) { var c = 'rgb(' + [0, 1, 2].map(function (m) { return Math.round(c1[m] + (c0[m] - c1[m]) * q[2]); }).join() + ')'; g.beginPath(); q[1].forEach(function (p, m) { if (m) g.lineTo(S.px(p[0]), S.py(p[1])); else g.moveTo(S.px(p[0]), S.py(p[1])); }); g.closePath(); g.fillStyle = c; g.fill(); if (al === undefined) { g.strokeStyle = c; g.lineWidth = 0.8; g.stroke(); } }); g.globalAlpha = 1;
  }
  window.RG = { b: b, signe: signe, film: film, vue: vue, ligne3: ligne3, fleche3: fleche3, disque: disque, globe: globe, sph: sph, rect: rect, hasard: hasard, onde: onde,
    N: N, cadre: cadre, cad: cad, noir: noir, ech: ech, rampe: rampe, halo: halo, plein: plein, papier: papier, boite: boite, ovale: ovale, nuit: nuit, nuage: nuage, terre: terre, bille: bille, perle: perle, montre: montre, pomme: pomme, eclat: eclat, soleil: soleil, trounoir: trounoir, lueur: lueur, maille: maille };
})();
