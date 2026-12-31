/* Mécanique : outils communs aux figures à plat des pages coriolis, curiosites, energie et paraboles (window.Meca).
   À charger après dynsys.js. Coordonnées en pixels.
     txt(g, texte, x, y, couleur, taille, halo, alignement)     texte gras à liseré, jamais hors du cadre
     fl(g, x1, y1, x2, y2, couleur, épaisseur, pointe)          flèche
     disque(g, x, y, rayon, clair, moyen, foncé)                boule en volume ; barre(g, x, y, longueur, hauteur, couleur)
     repere(host, aspect, x0, x1, y0, aria, largeur)            cadre T.cadre où un mètre vaut autant en x qu'en y
     lecture(host, [noms])                                      résultats en pastilles ; renvoie la fonction qui les remplit */
(function () {
  'use strict';
  var D = window.Dyn;
  if (!D) return;
  var police = '';
  function txt(g, s, x, y, c, t, halo, a) {
    if (!police) police = getComputedStyle(document.body).fontFamily || 'sans-serif';
    g.save(); g.font = 'bold ' + (t || 14) + 'px ' + police; g.textAlign = a || 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    var l = g.measureText(s).width, bord = g.canvas.clientWidth - 4; if (a === 'left' && x + l > bord) x = bord - l;      // jamais hors du cadre
    g.lineWidth = 4; g.strokeStyle = halo || '#fff'; g.strokeText(s, x, y); g.fillStyle = c; g.fillText(s, x, y); g.restore();
  }
  function fl(g, x1, y1, x2, y2, c, e, t) {
    var L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return;
    e = e || 3; t = Math.min(t || 11, L * 0.7); var ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    g.strokeStyle = g.fillStyle = c; g.lineWidth = e; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2 - ux * t * 0.8, y2 - uy * t * 0.8); g.stroke(); g.lineCap = 'butt';
    g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - ux * t - uy * t * 0.5, y2 - uy * t + ux * t * 0.5); g.lineTo(x2 - ux * t + uy * t * 0.5, y2 - uy * t - ux * t * 0.5); g.closePath(); g.fill();
  }
  function lecture(host, noms) {
    var b = D.el('div', 'ca-lect'), vs = noms.map(function (n) { var d = D.el('div', '', '<span class="k">' + n + '</span><span class="v"></span>'); b.appendChild(d); return d.lastChild; });
    host.appendChild(b); return function (l) { l.forEach(function (x, i) { if (vs[i].innerHTML !== x) vs[i].innerHTML = x; }); };
  }
  function disque(g, x, y, r, c1, c2, c3) {
    var d = g.createRadialGradient(x - 0.35 * r, y - 0.4 * r, 0.1 * r, x, y, r); d.addColorStop(0, c1); d.addColorStop(0.65, c2); d.addColorStop(1, c3);
    g.fillStyle = d; g.beginPath(); g.arc(x, y, r, 0, 2 * Math.PI); g.fill();
  }
  function barre(g, x, y, l, h, c, r) { if (l < 0.5 || h < 0.5) return; g.fillStyle = c; g.beginPath(); if (g.roundRect) g.roundRect(x, y, l, h, Math.min(r === undefined ? 6 : r, l / 2, h / 2)); else g.rect(x, y, l, h); g.fill(); }
  function repere(host, asp, x0, x1, y0, aria, max) { return window.TQC.cadre(host, asp, [x0, x1, y0, y0 + asp * (x1 - x0)], aria, max); }
  window.Meca = { disque: disque, barre: barre, repere: repere, txt: txt, fl: fl, lecture: lecture };
})();
