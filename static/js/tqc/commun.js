/* Théorie quantique des champs : petit socle commun aux figures animées (physique/tqc/gifted_amateur).
   Complète dynsys.js (window.Dyn). Chaque page charge ensuite son propre script tqcN.js, qui appelle
   TQC.poser({ 'classe-du-conteneur': fonction }). Le texte écrit par ces scripts est du HTML (pas de LaTeX). */
(function () {
  'use strict';
  var D = window.Dyn;
  if (!D) return;
  var el = D.el, TAU = D.TAU;
  var C = { bleu: '#0B4F7C', rose: '#970E53', vert: '#006C65', ocre: '#B8680A', violet: '#6B4FA0', rouge: '#B3261E', gris: '#94A3B8', pale: '#E2E8F0', encre: '#334155', doux: '#64748B' };
  var calme = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* zone de dessin : aspect = hauteur/largeur, r = [xmin, xmax, ymin, ymax], aria = description, max = largeur maximale */
  function cadre(host, aspect, r, aria, max) {
    var S = D.scene(host, aspect, null, r, max);
    S.cv.setAttribute('role', 'img'); S.cv.setAttribute('aria-label', aria);
    return S;
  }
  /* étiquette HTML posée en coordonnées de la scène */
  function etq(S, html, x, y, ancre, couleur) {
    var e = el('span', 'sch-l dyn-etq', html);
    if (couleur) e.style.color = couleur;
    S.wrap.appendChild(e);
    var o = {
      e: e,
      pose: function (X, Y, a) {
        e.style.left = (100 * (X - S.r[0]) / (S.r[1] - S.r[0])).toFixed(2) + '%';
        e.style.top = (100 * (S.r[3] - Y) / (S.r[3] - S.r[2])).toFixed(2) + '%';
        a = a || ancre;
        e.style.transform = a === 'e' ? 'translate(-100%,-50%)' : a === 's' ? 'translate(0,-50%)' : 'translate(-50%,-50%)';
      },
      texte: function (h) { if (e.innerHTML !== h) e.innerHTML = h; },
      voir: function (b) { e.style.display = b ? '' : 'none'; }
    };
    o.pose(x, y);
    return o;
  }
  function trait(S, x1, y1, x2, y2, coul, ep, tirets) {
    var g = S.ctx; g.strokeStyle = coul; g.lineWidth = ep || 1; g.setLineDash(tirets || []);
    g.beginPath(); g.moveTo(S.px(x1), S.py(y1)); g.lineTo(S.px(x2), S.py(y2)); g.stroke(); g.setLineDash([]);
  }
  function courbe(S, xs, ys, coul, ep, tirets) {
    var g = S.ctx, n = xs.length; g.strokeStyle = coul; g.lineWidth = ep || 2; g.lineJoin = 'round'; g.setLineDash(tirets || []);
    g.beginPath(); for (var i = 0; i < n; i++) { var X = S.px(xs[i]), Y = S.py(ys[i]); if (i) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke(); g.setLineDash([]);
  }
  function trace(S, f, a, b, n, coul, ep, tirets) {
    var xs = [], ys = []; for (var i = 0; i <= n; i++) { var x = a + (b - a) * i / n; xs.push(x); ys.push(f(x)); }
    courbe(S, xs, ys, coul, ep, tirets);
  }
  function rond(S, x, y, r, coul, bord) {
    var g = S.ctx; g.beginPath(); g.arc(S.px(x), S.py(y), r, 0, TAU); g.fillStyle = coul; g.fill();
    if (bord) { g.strokeStyle = bord; g.lineWidth = 1.5; g.stroke(); }
  }
  /* flèche en coordonnées de la scène */
  function fleche(S, x1, y1, x2, y2, coul, ep, t) {
    var g = S.ctx, a = S.px(x1), b = S.py(y1), c = S.px(x2), d = S.py(y2), L = Math.hypot(c - a, d - b);
    if (L < 0.5) return;
    ep = ep || 2; t = Math.min(t || 7, L * 0.6);
    var ux = (c - a) / L, uy = (d - b) / L;
    g.strokeStyle = g.fillStyle = coul; g.lineWidth = ep; g.lineCap = 'round';
    g.beginPath(); g.moveTo(a, b); g.lineTo(c - ux * t * 0.8, d - uy * t * 0.8); g.stroke(); g.lineCap = 'butt';
    g.beginPath(); g.moveTo(c, d); g.lineTo(c - ux * t - uy * t * 0.5, d - uy * t + ux * t * 0.5); g.lineTo(c - ux * t + uy * t * 0.5, d - uy * t - ux * t * 0.5); g.closePath(); g.fill();
  }
  function effacer(S) { S.ctx.clearRect(0, 0, S.W, S.H); }
  function commandes(host) { var c = el('div', 'dyn-ctl'); host.appendChild(c); return c; }
  function grille(ctl) { var g = el('div', 'ctl-grid2'); ctl.appendChild(g); return g; }
  function boutons(ctl) { var p = el('p', 'dyn-btns'); ctl.appendChild(p); return p; }
  function infos(host, textes) { var p = el('p', 'fig-val dyn-info'); host.appendChild(p); return D.reserver(p, textes); }   // textes : voir Dyn.reserver
  function sous(host, html) { var p = el('p', 'tqc-sous', html); host.appendChild(p); return p; }
  function duo(host) { var d = el('div', 'tqc-duo'), a = el('div'), b = el('div'); d.appendChild(a); d.appendChild(b); host.appendChild(d); return [a, b]; }
  /* groupe de boutons exclusifs ; choix = [[valeur, texte], ...] */
  function choix(box, liste, v0, cb) {
    var bs = liste.map(function (q) {
      var b = D.bouton(box, q[1], function () { bs.forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); cb(q[0]); });
      b.setAttribute('aria-pressed', q[0] === v0); return b;
    });
    return bs;
  }
  /* boucle d'animation : pas(dt) est appelé à chaque image, dt en secondes (borné) ; bouton pause facultatif */
  function animer(host, pas, box, depart) {
    var t0 = 0, o = { surveille: host, visible: true, anime: depart === undefined ? !calme : depart };
    o.pas = function () { var t = performance.now(), dt = t0 && t - t0 < 300 ? Math.min(0.05, (t - t0) / 1000) : 1 / 60; t0 = t; pas(dt); };
    o.marche = function (b) { o.anime = b; t0 = 0; if (o.bt) o.bt.textContent = b ? '❚❚ Pause' : '▶ Lancer'; if (b) D.lancer(); };
    if (box) o.bt = D.bouton(box, o.anime ? '❚❚ Pause' : '▶ Lancer', function () { o.marche(!o.anime); });
    D.enregistrer(o); D.lancer();
    return o;
  }
  /* redessine quand la largeur change */
  function suivre(scenes, dessin) {
    [].concat(scenes).forEach(function (S) { D.observer(S.wrap, function () { if (S.mesurer()) dessin(); }); });
  }
  /* glisser à la souris ou au doigt : debut(x, y) renvoie faux pour ignorer, puis bouge(x, y), fin() */
  function glisser(S, debut, bouge, fin) {
    var actif = false;
    function pos(e) { var r = S.cv.getBoundingClientRect(); return [S.ix(e.clientX - r.left), S.iy(e.clientY - r.top)]; }
    S.cv.style.touchAction = 'pan-y'; S.cv.style.cursor = 'pointer';
    S.cv.addEventListener('pointerdown', function (e) { var p = pos(e); if (debut(p[0], p[1]) === false) return; actif = true; try { S.cv.setPointerCapture(e.pointerId); } catch (x) { } e.preventDefault(); });
    S.cv.addEventListener('pointermove', function (e) { if (actif) { var p = pos(e); bouge(p[0], p[1]); } });
    function lache() { if (actif) { actif = false; if (fin) fin(); } }
    S.cv.addEventListener('pointerup', lache); S.cv.addEventListener('pointercancel', lache);
  }
  /* nombre pseudo-aléatoire gaussien */
  function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); }
  function teinte(a, l, s) { return 'hsl(' + (((a / TAU * 360) % 360) + 360) % 360 + ',' + (s === undefined ? 75 : s) + '%,' + (l === undefined ? 45 : l) + '%)'; }
  function poser(types) {
    function init() {
      Object.keys(types).forEach(function (c) {
        [].forEach.call(document.querySelectorAll('.' + c), function (h) { if (!h.getAttribute('data-ok')) { h.setAttribute('data-ok', '1'); types[c](h); } });
      });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  }
  window.TQC = { C: C, calme: calme, cadre: cadre, etq: etq, trait: trait, courbe: courbe, trace: trace, rond: rond, fleche: fleche, effacer: effacer, commandes: commandes, grille: grille, boutons: boutons, infos: infos, sous: sous, duo: duo, choix: choix, animer: animer, suivre: suivre, glisser: glisser, gauss: gauss, teinte: teinte, poser: poser };
})();
