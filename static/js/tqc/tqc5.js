/* TQC, partie 5 : phases sur un réseau et champ de jauge (tq-jauge). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU, NX = 7, NY = 5;

  function Jauge(host) {
    var th, ax, ay, flux, avec = true, E0;
    var S = T.cadre(host, 0.68, [-0.6, NX - 0.4, -0.55, NY - 0.45], 'Réseau de flèches de phase reliées par des liens colorés.', 560);
    var info = T.infos(host, 'Énergie du champ : <b>000,00</b> (au départ : 00,00). Flux dans la case : <b>−0,00</b>, inchangé par les brouillages.'), ctl = T.commandes(host);
    function id(i, j) { return j * NX + i; }
    function r(a) { return a - TAU * Math.round(a / TAU); }
    function init() {
      th = []; ax = []; ay = []; flux = 0; var i, j;
      for (j = 0; j < NY; j++) for (i = 0; i < NX; i++) { th[id(i, j)] = 0.9 + 0.13 * i + 0.1 * j; ax[id(i, j)] = 0; ay[id(i, j)] = 0; }
      E0 = energie(true);
    }
    // coût d'un lien : écart de phase corrigé par le taux de change
    function energie(a) {
      var e = 0, i, j;
      for (j = 0; j < NY; j++) for (i = 0; i < NX; i++) {
        if (i < NX - 1) e += 1 - Math.cos(th[id(i + 1, j)] - th[id(i, j)] + (a ? ax[id(i, j)] : 0));
        if (j < NY - 1) e += 1 - Math.cos(th[id(i, j + 1)] - th[id(i, j)] + (a ? ay[id(i, j)] : 0));
      }
      return e;
    }
    function tourner(i, j, al) {
      th[id(i, j)] += al; if (!avec) return;
      if (i < NX - 1) ax[id(i, j)] += al; if (i > 0) ax[id(i - 1, j)] -= al;
      if (j < NY - 1) ay[id(i, j)] += al; if (j > 0) ay[id(i, j - 1)] -= al;
    }
    function dessiner() {
      T.effacer(S); var g = S.ctx, i, j, R = Math.abs(S.px(0.36) - S.px(0));
      for (j = 0; j < NY - 1; j++) for (i = 0; i < NX - 1; i++) {
        var f = r(ax[id(i, j)] + ay[id(i + 1, j)] - ax[id(i, j + 1)] - ay[id(i, j)]);
        if (Math.abs(f) > 0.01) { g.globalAlpha = 0.18 + 0.5 * Math.min(1, Math.abs(f) / Math.PI); g.fillStyle = C.ocre; g.fillRect(S.px(i), S.py(j + 1), S.px(i + 1) - S.px(i), S.py(j) - S.py(j + 1)); g.globalAlpha = 1; }
      }
      function lien(x1, y1, x2, y2, a) { a = r(a); T.trait(S, x1, y1, x2, y2, Math.abs(a) < 0.01 ? C.pale : (a > 0 ? 'rgba(107,79,160,' : 'rgba(0,108,101,') + (0.25 + 0.75 * Math.abs(a) / Math.PI).toFixed(2) + ')', Math.abs(a) < 0.01 ? 1.5 : 3.4); }
      for (j = 0; j < NY; j++) for (i = 0; i < NX; i++) { if (i < NX - 1) lien(i, j, i + 1, j, ax[id(i, j)]); if (j < NY - 1) lien(i, j, i, j + 1, ay[id(i, j)]); }
      for (j = 0; j < NY; j++) for (i = 0; i < NX; i++) {
        g.beginPath(); g.arc(S.px(i), S.py(j), R, 0, TAU); g.fillStyle = 'rgba(255,255,255,.92)'; g.fill(); g.strokeStyle = C.pale; g.lineWidth = 1; g.stroke();
        var a = th[id(i, j)]; T.fleche(S, i - 0.27 * Math.cos(a), j - 0.27 * Math.sin(a), i + 0.3 * Math.cos(a), j + 0.3 * Math.sin(a), C.bleu, 2.2, 7);
      }
      var e = energie(true);
      info.innerHTML = 'Énergie du champ : <b style="color:' + (e > 1.5 * E0 + 1.5 ? C.rose : C.vert) + '">' + nf(e, 2) + '</b> (au départ : ' + nf(E0, 2) + ')' + (Math.abs(flux) > 0.01 ? '. Flux dans la case : <b>' + nf(flux, 2) + '</b>, inchangé par les brouillages.' : '');
    }
    var b1 = T.boutons(ctl);
    T.choix(b1, [[false, 'Sans champ A'], [true, 'A s\'ajuste']], true, function (v) { avec = v; init(); dessiner(); });
    var b2 = T.boutons(ctl);
    D.bouton(b2, 'Tout tourner', function () { for (var i = 0; i < th.length; i++) th[i] += 0.7; dessiner(); });
    D.bouton(b2, 'Brouiller', function () { for (var j = 0; j < NY; j++) for (var i = 0; i < NX; i++) tourner(i, j, (Math.random() - 0.5) * TAU); dessiner(); });
    D.bouton(b2, 'Percer un flux', function () { if (flux) return; flux = 2; for (var i = 0; i <= 2; i++) ay[id(i, 2)] -= flux; dessiner(); });
    D.bouton(b2, '↺', function () { init(); dessiner(); });
    var der = null;
    T.glisser(S, function (x, y) { var i = Math.round(x), j = Math.round(y); if (i < 0 || j < 0 || i >= NX || j >= NY || Math.hypot(x - i, y - j) > 0.45) return false; der = [i, j, Math.atan2(y - j, x - i)]; tourner(i, j, 0.5); dessiner(); }, function (x, y) { var a = Math.atan2(y - der[1], x - der[0]); tourner(der[0], der[1], r(a - der[2])); der[2] = a; dessiner(); });
    init(); dessiner(); T.suivre(S, dessiner);
  }
  T.poser({ 'tq-jauge': Jauge });
})();
