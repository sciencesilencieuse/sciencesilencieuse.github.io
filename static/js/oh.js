/* Oscillateur harmonique quantique : la figure animée de la page physique/tqc/oh.
   Conteneur (rempli par ce script) :
     <div class="oh-enroul"></div>   la fonction z^n sur le plan de phase, qui tourne d'un bloc
   Nécessite dynsys.js (utilitaires communs). Tout le texte écrit ici est en HTML, à la taille du texte de la page. */
(function () {
  'use strict';
  var D = window.Dyn;
  if (!D) return;
  var el = D.el, nf = D.nf, TAU = D.TAU;
  var AXE = '#94A3B8', ENCRE = '#334155';
  var calme = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function hsl(h, l) {
    h = ((h % 360) + 360) % 360;
    var c = 1 - Math.abs(2 * l - 1), x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2, r, g, b;
    if (h < 60) { r = c; g = x; b = 0; } else if (h < 120) { r = x; g = c; b = 0; } else if (h < 180) { r = 0; g = c; b = x; }
    else if (h < 240) { r = 0; g = x; b = c; } else if (h < 300) { r = x; g = 0; b = c; } else { r = c; g = 0; b = x; }
    return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
  }
  function etiquette(S, html, fx, fy, ancre) {
    var e = el('span', 'sch-l dyn-etq', html);
    e.style.left = (100 * fx) + '%'; e.style.top = (100 * fy) + '%';
    e.style.transform = ancre === 'e' ? 'translate(-100%, -50%)' : ancre === 's' ? 'translate(0, -50%)' : 'translate(-50%, -50%)';
    e.style.color = ENCRE;
    S.wrap.appendChild(e);
    return e;
  }

  /* ================================================================ ENROULEMENT
     Coordonnée de poids +1 : z = (X − iP)/√2. Le motif est z^n : teinte = n·arg z, intensité = |z|^n e^{−|z|²/2}
     (normalisée à son maximum, atteint pour |z|² = n). Le plan tourne dans le sens horaire à vitesse constante :
     au point fixe d'angle polaire φ, on voit la valeur initiale prise en φ + θ. */
  function Enroul(host) {
    var RMAX = 5.2, RES = 360, n = 2, gauss = true, th = 0, t0 = 0, cpt = 0;
    var S = D.scene(host, 1, null, [-RMAX, RMAX, -RMAX, RMAX], 340);
    S.cv.setAttribute('role', 'img');
    S.cv.setAttribute('aria-label', 'Disque coloré dont la teinte fait n tours autour de l\'origine, qui tourne d\'un bloc dans le sens horaire.');
    etiquette(S, '<i>X</i>', 0.975, 0.455, 'e');
    etiquette(S, '<i>P</i>', 0.53, 0.035, 's');
    var tb = el('p', 'oh-bande', 'Le cercle déroulé, de l\'angle 0 à 2π&nbsp;: compter les arcs-en-ciel');
    host.appendChild(tb);
    var B = D.scene(host, 0.06, null, [0, 1, 0, 1], 560);
    B.cv.setAttribute('aria-hidden', 'true');

    var ctl = el('div', 'dyn-ctl'); host.appendChild(ctl);
    D.slider(ctl, 'enroulement <i>n</i>', 0, 6, 1, n, function (v) { return String(v); }, function (v) { n = v; motif(); dessiner(); texte(); });
    var bt = el('p', 'dyn-btns'); ctl.appendChild(bt);
    var bG = D.bouton(bt, 'Gaussienne du vide', function () { gauss = !gauss; bG.setAttribute('aria-pressed', gauss); motif(); dessiner(); });
    bG.setAttribute('aria-pressed', 'true');
    var bP = D.bouton(bt, calme ? '▶ Lancer' : '❚❚ Pause', function () {
      self.anime = !self.anime; t0 = 0; bP.textContent = self.anime ? '❚❚ Pause' : '▶ Reprendre'; D.lancer();
    });
    D.bouton(bt, 'Remise à zéro', function () { th = 0; dessiner(); texte(); });
    var info = el('p', 'fig-val dyn-info'); host.appendChild(info);

    var off = document.createElement('canvas'); off.width = off.height = RES;
    var oc = off.getContext('2d');
    function motif() {
      var im = oc.createImageData(RES, RES), d = im.data, c = RES / 2, sc = c / RMAX;
      var mx = n === 0 ? 1 : Math.pow(n, n / 2) * Math.exp(-n / 2);
      for (var y = 0; y < RES; y++) for (var x = 0; x < RES; x++) {
        var X = (x + 0.5 - c) / sc, P = (c - y - 0.5) / sc, r2 = X * X + P * P, i = (y * RES + x) * 4;
        if (r2 > RMAX * RMAX) { d[i + 3] = 0; continue; }
        var z2 = r2 / 2, am = gauss ? Math.min(1, Math.pow(z2, n / 2) * Math.exp(-z2 / 2) / mx) : 1;
        var col = hsl(n * Math.atan2(-P, X) * 180 / Math.PI, 1 - 0.5 * am);
        d[i] = col[0]; d[i + 1] = col[1]; d[i + 2] = col[2]; d[i + 3] = 255;
      }
      oc.putImageData(im, 0, 0);
    }
    function dessiner() {
      var c = S.ctx, W = S.W, H = S.H, k = W / (2 * RMAX);
      c.clearRect(0, 0, W, H);
      c.save(); c.translate(W / 2, H / 2); c.rotate(th);
      c.drawImage(off, -W / 2, -H / 2, W, H);
      c.restore();
      c.strokeStyle = AXE; c.lineWidth = 1;
      c.beginPath(); c.moveTo(4, H / 2); c.lineTo(W - 4, H / 2); c.moveTo(W / 2, 4); c.lineTo(W / 2, H - 4); c.stroke();
      var R = Math.sqrt(2 * n + 1) * k;
      c.setLineDash([5, 4]); c.strokeStyle = ENCRE; c.lineWidth = 1.2;
      c.beginPath(); c.arc(W / 2, H / 2, R, 0, TAU); c.stroke(); c.setLineDash([]);
      c.lineWidth = 2.2; c.strokeStyle = '#fff';
      c.beginPath(); c.arc(W / 2 + R, H / 2, 7, 0, TAU); c.stroke();
      c.lineWidth = 1.4; c.strokeStyle = ENCRE;
      c.beginPath(); c.arc(W / 2 + R, H / 2, 8.5, 0, TAU); c.stroke();
      var b = B.ctx, BW = B.W, BH = B.H;
      for (var x = 0; x < BW; x++) {
        var q = hsl(-n * ((x + 0.5) / BW * 360 + th * 180 / Math.PI), 0.5);
        b.fillStyle = 'rgb(' + (q[0] | 0) + ',' + (q[1] | 0) + ',' + (q[2] | 0) + ')';
        b.fillRect(x, 0, 1.5, BH);
      }
    }
    function texte() {
      var t = th / TAU;
      info.innerHTML = 'Le plan a fait <b>' + nf(t, 2) + '</b> tour' + (t >= 2 ? 's' : '') + '&nbsp;; sous l\'anneau, la teinte en a fait <b>' + nf(n * t, 2) + '</b>.';
    }
    var self = { surveille: host, visible: true, anime: !calme };
    self.pas = function () {
      var now = performance.now(), dt = t0 ? Math.min(0.05, (now - t0) / 1000) : 0;
      t0 = now; th += 0.6 * dt; dessiner();
      if (++cpt % 6 === 0) texte();
    };
    D.observer(S.wrap, function () { var a = S.mesurer(), b = B.mesurer(); if (a || b) dessiner(); });
    document.addEventListener('visibilitychange', function () { t0 = 0; });
    motif(); dessiner(); texte(); D.enregistrer(self);
  }

  /* ---------------------------------------------------------------- initialisation */
  var TYPES = { 'oh-enroul': Enroul };
  function init() {
    Object.keys(TYPES).forEach(function (c) {
      [].forEach.call(document.querySelectorAll('.' + c), function (h) { if (!h.getAttribute('data-ok')) { h.setAttribute('data-ok', '1'); TYPES[c](h); } });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
