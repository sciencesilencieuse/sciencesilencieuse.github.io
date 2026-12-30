/* Outils communs aux animations d'optique (arcenciel.js, lentilles.js, polar-*.js).
   Nécessite dynsys.js (window.Dyn). Expose window.Opt :
   - etiquettes(S)        étiquettes HTML posées sur une scène, en pixels
   - spectre              couleur sRGB d'un spectre I(λ) (fonctions CIE 1931 approchées par des gaussiennes,
                          Wyman, Sloan et Shirley, 2013), blanc de référence : spectre plat
   - J                    vecteurs et matrices de Jones, dans la base (h, v) d'un observateur qui reçoit la lumière :
                          h vers sa droite, v vers le haut ; un angle est compté depuis la verticale, vers la droite.
                          Le champ est la partie réelle de J·exp(i(kz − ωt)) : un retard est une phase positive.
   - choix(...)           groupe de boutons dont un seul est enfoncé
   - figure(...)          crée les animations d'une page à partir de leur classe CSS                                  */
(function () {
  'use strict';
  var D = window.Dyn;
  if (!D) return;
  var el = D.el, RAD = Math.PI / 180;

  function etiquettes(S) {
    var m = {};
    return {
      pose: function (id, x, y, html, col, o) {
        o = o || {};
        var e = m[id];
        if (!e) { e = m[id] = el('span', 'sch-l dyn-etq'); S.wrap.appendChild(e); e._h = null; }
        if (e._h !== html) { e.innerHTML = html; e._h = html; }
        var ax = o.ax === undefined ? 0.5 : o.ax, ay = o.ay === undefined ? 0.5 : o.ay;
        e.style.display = ''; e.style.color = col || '#475569'; e.style.fontSize = o.t || '0.86em';
        e.style.left = x.toFixed(1) + 'px'; e.style.top = y.toFixed(1) + 'px';
        e.style.transform = 'translate(' + (-100 * ax) + '%,' + (-100 * ay) + '%)';
        if (o.ombre === false) e.style.textShadow = 'none';
        // une étiquette ne sort pas de la figure
        if (!o.libre) {
          var w = e.offsetWidth, g = x - ax * w;
          if (g < 2) e.style.left = (2 + ax * w).toFixed(1) + 'px';
          else if (g + w > S.W - 2) e.style.left = (S.W - 2 - (1 - ax) * w).toFixed(1) + 'px';
        }
        return e;
      },
      cacher: function (id) { if (m[id]) m[id].style.display = 'none'; }
    };
  }

  /* ------------------------------------------------------------ couleurs */
  function g(x, m, a, b) { var t = (x - m) / (x < m ? a : b); return Math.exp(-0.5 * t * t); }
  function xyz(l) {
    return [1.056 * g(l, 599.8, 37.9, 31.0) + 0.362 * g(l, 442.0, 16.0, 26.7) - 0.065 * g(l, 501.1, 20.4, 26.2),
      0.821 * g(l, 568.8, 46.9, 40.5) + 0.286 * g(l, 530.9, 16.3, 31.1),
      1.217 * g(l, 437.0, 11.8, 36.0) + 0.681 * g(l, 459.0, 26.0, 13.8)];
  }
  function lin(c) { return [3.2406 * c[0] - 1.5372 * c[1] - 0.4986 * c[2], -0.9689 * c[0] + 1.8758 * c[1] + 0.0415 * c[2], 0.0557 * c[0] - 0.2040 * c[1] + 1.0570 * c[2]]; }
  var L = [], P = [], som = [0, 0, 0], i;
  for (i = 0; i <= 45; i++) { L.push(400 + i * 300 / 45); var q = lin(xyz(L[i])); P.push(q); som[0] += q[0]; som[1] += q[1]; som[2] += q[2]; }
  P.forEach(function (p) { p[0] /= som[0]; p[1] /= som[1]; p[2] /= som[2]; });
  function gam(x) { x = Math.max(0, Math.min(1, x)); return Math.round(255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055)); }
  function versRGB(c) {             // composantes linéaires → octets, en ramenant les couleurs non affichables vers le gris
    var m = Math.min(c[0], c[1], c[2]);
    if (m < 0) c = [c[0] - m, c[1] - m, c[2] - m];
    return [gam(c[0]), gam(c[1]), gam(c[2])];
  }
  function somme(I) { var c = [0, 0, 0]; for (var k = 0; k < L.length; k++) { c[0] += I[k] * P[k][0]; c[1] += I[k] * P[k][1]; c[2] += I[k] * P[k][2]; } return c; }
  function css(c, a) { return a === undefined ? 'rgb(' + c.join(',') + ')' : 'rgba(' + c.join(',') + ',' + a + ')'; }
  function mono(l) {                // couleur vive d'une lumière monochromatique
    var c = lin(xyz(l)), m = Math.min(c[0], c[1], c[2], 0), M;
    c = [c[0] - m, c[1] - m, c[2] - m]; M = Math.max(c[0], c[1], c[2]) || 1;
    var f = l < 425 ? 0.45 + 0.55 * (l - 395) / 30 : l > 660 ? 1 - 0.5 * (l - 660) / 60 : 1;
    return [gam(f * c[0] / M), gam(f * c[1] / M), gam(f * c[2] / M)];
  }

  /* ------------------------------------------------------------ Jones : J = [hr, hi, vr, vi] */
  function lineaire(a, A) { A = A === undefined ? 1 : A; return [A * Math.sin(a * RAD), 0, A * Math.cos(a * RAD), 0]; }
  function comp(J, a) {             // composante complexe selon la direction a
    var s = Math.sin(a * RAD), c = Math.cos(a * RAD);
    return [J[0] * s + J[2] * c, J[1] * s + J[3] * c];
  }
  function recompose(u, a, w) {     // u selon a, w selon a + 90°
    var s = Math.sin(a * RAD), c = Math.cos(a * RAD);
    return [u[0] * s + w[0] * c, u[1] * s + w[1] * c, u[0] * c - w[0] * s, u[1] * c - w[1] * s];
  }
  function polariseur(J, a) { return recompose(comp(J, a), a, [0, 0]); }
  function lame(J, rapide, delta) { // delta : retard de phase (radians) de l'axe lent, à 90° de l'axe rapide
    var u = comp(J, rapide), w = comp(J, rapide + 90), c = Math.cos(delta), s = Math.sin(delta);
    return recompose(u, rapide, [w[0] * c - w[1] * s, w[0] * s + w[1] * c]);
  }
  function intensite(J) { return J[0] * J[0] + J[1] * J[1] + J[2] * J[2] + J[3] * J[3]; }
  function champ(J, ph) { var c = Math.cos(ph), s = Math.sin(ph); return [J[0] * c - J[1] * s, J[2] * c - J[3] * s]; }  // Re(J e^{iφ})
  function forme(J) {               // description de l'ellipse : S3/S0 > 0 si le champ tourne dans le sens des aiguilles d'une montre pour qui le reçoit
    var S0 = intensite(J), S1 = J[2] * J[2] + J[3] * J[3] - J[0] * J[0] - J[1] * J[1], S2 = 2 * (J[0] * J[2] + J[1] * J[3]);
    // champ à z fixé : Re(J e^{−iωt}) ; h en retard sur v donne une rotation de v (haut) vers h (droite) : sens horaire
    var S3 = 2 * (J[1] * J[2] - J[0] * J[3]);
    if (S0 < 1e-9) return { I: 0, s: 0, ang: 0, nom: 'aucune lumière' };
    var s = S3 / S0, ang = 0.5 * Math.atan2(S2, S1) / RAD, nom;
    if (Math.abs(s) < 0.035) nom = 'rectiligne';
    else if (Math.abs(s) > 0.995) nom = 'circulaire';
    else nom = 'elliptique';
    return { I: S0, s: s, ang: ang, nom: nom };
  }

  /* ------------------------------------------------------------ dessin */
  function fleche(c, x0, y0, x1, y1, col, ep, tete) {
    var dx = x1 - x0, dy = y1 - y0, n = Math.hypot(dx, dy);
    if (n < 0.8) return;
    var h = Math.min(tete || 8, n * 0.6), ux = dx / n, uy = dy / n;
    c.strokeStyle = col; c.fillStyle = col; c.lineWidth = ep || 2; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1 - ux * h * 0.8, y1 - uy * h * 0.8); c.stroke();
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - ux * h - uy * h * 0.42, y1 - uy * h + ux * h * 0.42);
    c.lineTo(x1 - ux * h + uy * h * 0.42, y1 - uy * h - ux * h * 0.42); c.closePath(); c.fill();
  }
  function double(c, x, y, dx, dy, col, ep, tete) { fleche(c, x, y, x + dx, y + dy, col, ep, tete); fleche(c, x, y, x - dx, y - dy, col, ep, tete); }

  function choix(box, options, val, cb) {
    var p = el('p', 'dyn-btns'), b = {};
    options.forEach(function (o) {
      b[o[0]] = D.bouton(p, o[1], function () { maj(o[0]); cb(o[0]); });
    });
    function maj(v) { for (var k in b) b[k].setAttribute('aria-pressed', k === String(v) ? 'true' : 'false'); }
    box.appendChild(p); maj(val);
    return { set: maj, p: p };
  }
  function grille(host) { var c = el('div', 'dyn-ctl'), g2 = el('div', 'ctl-grid2'); c.appendChild(g2); host.appendChild(c); return g2; }

  var calme = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  /* boucle d'animation : dessiner(dt) ; bouton Pause facultatif */
  function animer(host, scenes, dessiner, btns) {
    var self = { surveille: host, visible: true, anime: !calme }, avant = 0;
    self.pas = function () { var t = performance.now(), dt = Math.min(0.05, avant ? (t - avant) / 1000 : 0.016); avant = t; dessiner(dt); };
    D.observer(host, function () { var c = false; scenes.forEach(function (s) { if (s.mesurer()) c = true; }); if (c) dessiner(0); });
    if (btns) {
      var b = D.bouton(btns, calme ? '▶ Animer' : '❚❚ Pause', function () { self.anime = !self.anime; b.textContent = self.anime ? '❚❚ Pause' : '▶ Animer'; avant = 0; D.lancer(); });
    }
    dessiner(0); D.enregistrer(self); D.lancer();
    return self;
  }
  function figure(classe, f) {
    function init() { [].forEach.call(document.querySelectorAll('.' + classe), function (h) { if (!h.getAttribute('data-ok')) { h.setAttribute('data-ok', '1'); f(h); } }); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  }

  window.Opt = {
    RAD: RAD, etiquettes: etiquettes, L: L, P: P, somme: somme, versRGB: versRGB, css: css, mono: mono,
    J: { lineaire: lineaire, comp: comp, recompose: recompose, polariseur: polariseur, lame: lame, intensite: intensite, champ: champ, forme: forme },
    fleche: fleche, double: double, choix: choix, grille: grille, animer: animer, figure: figure,
    BL: '#0B4F7C', MA: '#970E53', VE: '#006C65', AM: '#B8680A', VI: '#6B4FA0', GR: '#64748B', NO: '#334155'
  };
})();
