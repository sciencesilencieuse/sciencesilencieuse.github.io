/* Inférence bayésienne (maths/stat/bayes) : outils communs aux figures de la section.
   Convention : prune = l'hypothèse H est vraie, bleu = elle est fausse ; couleur vive = compatible avec l'indice reçu.
   window.By :
     H, N, Hp, Np, OR, SABLE     couleurs
     pc(p), nb(x, d), fr(h)      pourcentage, nombre à virgule, espaces insécables
     zone(host, aspect, aria, max)   dessin en pixels : Z.ctx, Z.W, Z.H
     boucle(host, zones, f)      f(dt) dessine ; s'arrête quand plus rien ne bouge ; renvoie la fonction qui réveille
     vers(a, b, dt, k)           rapproche a de b et signale que quelque chose bouge ; bouge() le signale à la main
     txt, rect, disque, jeton, barre, de   dessins courants
     repere(Z, o)                axes gradués ; o = { m: [gauche, droite, bas, haut], x, y, tx, ty, nx, ny } ; renvoie X(v), Y(v)
     alea(n)                     hasard reproductible
   Nécessite dynsys.js et tqc/commun.js ; suivi du script de la page. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC;
  if (!D || !T) return;
  var C = T.C, TAU = Math.PI * 2, H = C.rose, N = C.bleu, Hp = '#F1D3DF', Np = '#CBDDEB', OR = '#E0A030', SABLE = '#EEF1F5', fam = null, actif = false;

  function fr(h) { return h.replace(/ ([:;?!%»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (\d{3})/g, '$1\u00a0$2'); }
  function nb(x, d) { var s = D.nf(x, d === undefined ? (Math.abs(x - Math.round(x)) < 1e-9 ? 0 : 1) : d), q = s.split(','); q[0] = q[0].replace(/\B(?=(\d{3})+$)/g, '\u00a0'); return q.join(',').replace('-', '−'); }
  function pc(p) { var x = 100 * p; if (p < 1 && x >= 99.995) return '>\u00a099,99\u00a0%'; if (p > 0 && x < 1e-4) return '<\u00a00,0001\u00a0%'; return nb(x, x <= 0 || x >= 99.995 ? 0 : x < 0.01 ? 4 : x < 0.1 ? 3 : x < 1 ? 2 : x < 10 ? 1 : x > 99 ? 2 : 0) + '\u00a0%'; }
  function police() { return fam || (fam = getComputedStyle(document.body).fontFamily); }
  function txt(g, s, x, y, o) {
    o = o || {}; g.font = (o.w || 500) + ' ' + (o.s || 15) + 'px ' + police(); g.textAlign = o.a || 'left'; g.textBaseline = 'middle';
    if (o.f) { var l = g.measureText(s).width + 14, k = (o.s || 15) + 9; rect(g, x - (o.a === 'center' ? l / 2 : o.a === 'right' ? l - 7 : 7), y - k / 2 - 1, l, k, 7, o.f); g.font = (o.w || 500) + ' ' + (o.s || 15) + 'px ' + police(); }
    if (o.h) { g.lineWidth = 4; g.lineJoin = 'round'; g.strokeStyle = o.h; g.strokeText(s, x, y); }
    g.fillStyle = o.c || C.encre; g.fillText(s, x, y);
  }
  function large(g, s, t, w) { g.font = (w || 500) + ' ' + (t || 15) + 'px ' + police(); return g.measureText(s).width; }
  function rect(g, x, y, w, h, r, fond, bord, ep) { g.beginPath(); g.roundRect(x, y, Math.max(0, w), Math.max(0, h), r || 0); if (fond) { g.fillStyle = fond; g.fill(); } if (bord) { g.strokeStyle = bord; g.lineWidth = ep || 1.5; g.stroke(); } }
  function disque(g, x, y, r, fond, bord, ep) { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); if (fond) { g.fillStyle = fond; g.fill(); } if (bord) { g.strokeStyle = bord; g.lineWidth = ep || 1.5; g.stroke(); } }
  function trait(g, x, y, u, v, c, ep, tirets) { g.strokeStyle = c; g.lineWidth = ep || 1.5; g.setLineDash(tirets || []); g.beginPath(); g.moveTo(x, y); g.lineTo(u, v); g.stroke(); g.setLineDash([]); }
  /* pastille en léger relief */
  function jeton(g, x, y, r, c) {
    disque(g, x, y, r, c); if (r < 4) return;
    var d = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); d.addColorStop(0, 'rgba(255,255,255,.55)'); d.addColorStop(0.55, 'rgba(255,255,255,0)'); d.addColorStop(1, 'rgba(15,23,42,.22)');
    disque(g, x, y, r, d);
  }
  /* barre partagée : part p en prune, le reste en bleu ; les textes ne s'écrivent que s'ils tiennent */
  function barre(g, x, y, w, h, p, l1, l2, c1, c2) {
    var u = D.clamp(p, 0, 1) * w, s = Math.min(16, h * 0.52); g.save(); g.beginPath(); g.roundRect(x, y, w, h, 8); g.clip();
    g.fillStyle = c2 || N; g.fillRect(x, y, w, h); g.fillStyle = c1 || H; g.fillRect(x, y, u, h); g.restore();
    if (l1 && large(g, l1, s, 600) + 10 < u) txt(g, l1, x + u / 2, y + h / 2 + 1, { a: 'center', s: s, w: 600, c: '#fff' });
    if (l2 && large(g, l2, s, 600) + 10 < w - u) txt(g, l2, x + u + (w - u) / 2, y + h / 2 + 1, { a: 'center', s: s, w: 600, c: '#fff' });
  }
  var PTS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, 1], [-1, 1], [1, -1]], 5: [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], 6: [[-1, -1], [1, 1], [-1, 1], [1, -1], [-1, 0], [1, 0]] };
  function de(g, x, y, c, n, fond, enc) {
    var d = g.createLinearGradient(x, y - c / 2, x, y + c / 2); d.addColorStop(0, '#fff'); d.addColorStop(1, '#E4E9EF');
    rect(g, x - c / 2, y - c / 2, c, c, c * 0.2, fond || d, enc || '#8493A6', c > 30 ? 2 : 1.2);
    PTS[n].forEach(function (p) { disque(g, x + p[0] * c * 0.26, y + p[1] * c * 0.26, c * 0.09, fond ? '#fff' : C.encre); });
  }
  function alea(n) { return function () { n = (n * 1664525 + 1013904223) >>> 0; return n / 4294967296; }; }
  function zone(host, aspect, aria, max) { return T.cadre(host, aspect, [0, 1, 0, 1], aria, max); }
  function vers(a, b, dt, k) { if (T.calme || Math.abs(b - a) < 4e-4 * (1 + Math.abs(b))) return b; actif = true; return a + (b - a) * (1 - Math.exp(-(k || 6) * dt)); }
  function bouge() { actif = true; }
  function boucle(host, zones, f) {
    zones = [].concat(zones); var an;
    function un(dt) { actif = false; zones.forEach(function (Z) { T.effacer(Z); }); f(dt); return actif; }
    an = T.animer(host, function (dt) { if (!un(dt)) an.anime = false; }, null, false);
    T.suivre(zones, function () { un(0); });
    un(0); if (actif) an.marche(true);
    if (document.fonts && document.fonts.load) Promise.all(['500', '600'].map(function (w) { return document.fonts.load(w + ' 15px ' + police()); })).then(function () { un(0); if (actif) an.marche(true); }, function () {});   // la police du site arrive parfois après le premier dessin
    return function () { un(0); an.marche(true); };
  }
  function repere(Z, o) {
    var g = Z.ctx, m = o.m || [44, 12, 40, 26], x = o.x, y = o.y, ox = o.ox || 0, w = (o.w || Z.W) - m[0] - m[1], h = Z.H - m[2] - m[3];
    function X(v) { return ox + m[0] + w * (v - x[0]) / (x[1] - x[0]); } function Y(v) { return m[3] + h * (y[1] - v) / (y[1] - y[0]); }
    (o.ty || []).forEach(function (q) { trait(g, X(x[0]), Y(q[0]), X(x[1]), Y(q[0]), '#E8EDF3', 1); txt(g, q[1], X(x[0]) - 7, Y(q[0]), { s: 13, a: 'right', c: C.doux }); });
    trait(g, X(x[0]), Y(y[0]), X(x[1]), Y(y[0]), '#94A3B8', 1.2);
    (o.tx || []).forEach(function (q) { trait(g, X(q[0]), Y(y[0]), X(q[0]), Y(y[0]) + 5, '#94A3B8', 1.2); txt(g, q[1], X(q[0]), Y(y[0]) + 15, { s: 13, a: 'center', c: C.doux }); });
    if (o.nx) txt(g, o.nx, X(x[1]), Y(y[0]) + 32, { s: 13.5, a: 'right' }); if (o.ny) txt(g, o.ny, ox + 2, 10, { s: 13.5 });
    return { X: X, Y: Y, w: w, h: h };
  }
  function ligne(g, P, c, ep, tirets) { g.strokeStyle = c; g.lineWidth = ep || 2.4; g.lineJoin = 'round'; g.setLineDash(tirets || []); g.beginPath(); P.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.stroke(); g.setLineDash([]); }
  function aire(g, P, y0, c) { if (P.length < 2) return; g.fillStyle = c; g.beginPath(); g.moveTo(P[0][0], y0); P.forEach(function (p) { g.lineTo(p[0], p[1]); }); g.lineTo(P[P.length - 1][0], y0); g.closePath(); g.fill(); }
  function eteindre(b, non) { b.disabled = !!non; }
  window.By = { H: H, N: N, Hp: Hp, Np: Np, OR: OR, SABLE: SABLE, pc: pc, nb: nb, fr: fr, txt: txt, large: large, rect: rect, disque: disque, trait: trait, jeton: jeton, barre: barre, de: de, alea: alea, zone: zone, vers: vers, bouge: bouge, boucle: boucle, repere: repere, ligne: ligne, aire: aire, eteindre: eteindre };
})();
