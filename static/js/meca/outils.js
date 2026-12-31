/* Mécanique : outils communs aux figures à plat des pages coriolis et curiosites (window.Meca).
   À charger après dynsys.js. Coordonnées en pixels.
     txt(g, texte, x, y, couleur, taille, halo, alignement)     texte gras à liseré, jamais hors du cadre
     fl(g, x1, y1, x2, y2, couleur, épaisseur, pointe)          flèche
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
  window.Meca = { txt: txt, fl: fl, lecture: lecture };
})();
