/* Une ontologie à 3N dimensions (physique/quantique/3ndimensions). Nécessite outils.js.
   tn-billes : deux ou trois billes, un seul point dans un carré ou dans un cube.
   Le cube (Qu.cube) et le relief de tn-ombres sont en 3D, dans dimensions3d.js, chargé après. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, Q = window.Qu;
  if (!Q) return;
  var C = T.C, b = Q.b, COUL = [C.rose, C.bleu, C.vert];

  /* ---------- des billes sur un fil, un point dans un carré ou dans un cube ---------- */
  function Billes(host) {
    var x = [0.25, 0.7], v = [0.31, -0.19], tr = [], r = 0.045, cube = null, an, d = T.duo(host); d[0].style.alignSelf = 'center';
    var S = T.cadre(d[0], 0.42, [-0.08, 1.08, -0.24, 0.247], 'Des billes sur un même fil, entre deux murs.', 320), S2 = T.cadre(d[1], 1, [-0.16, 1.06, -0.16, 1.06], 'Le carré des configurations : un seul point, dont les deux coordonnées sont les positions des deux billes.', 310);
    var info = T.infos(host, ['Billes en <b>0,00</b>, <b>0,00</b> et <b>0,00</b> : un seul point, de coordonnées <b style="white-space:nowrap">(0,00 ; 0,00 ; 0,00)</b>. Une collision entre deux billes est un rebond du point sur une face.']), ctl = T.commandes(host);
    T.etq(S, 'notre monde : une ligne', 0.5, 0.2, null, C.doux); T.etq(S2, 'position de la bille 1', 0.5, -0.1, null, C.rose); var ey = T.etq(S2, 'bille 2', -0.1, 0.5, null, C.bleu); ey.e.style.transform += ' rotate(-90deg)'; T.etq(S2, 'zone interdite', 0.72, 0.25, null, C.gris);
    function carre() {
      T.effacer(S2); Q.poly(S2, [[0, 0], [1, 0], [1, 1]], '#EEF2F6'); Q.rect(S2, 0, 0, 1, 1, null, C.encre, 2); T.trait(S2, 0, 0, 1, 1, '#94A3B8', 1.6, [5, 5]);
      var P = tr.concat([x]); if (tr.length) T.courbe(S2, P.map(function (p) { return p[0]; }), P.map(function (p) { return p[1]; }), 'rgba(107,79,160,.4)', 2);
      T.trait(S2, x[0], 0, x[0], x[1], C.rose, 1.6, [4, 4]); T.trait(S2, 0, x[1], x[0], x[1], C.bleu, 1.6, [4, 4]); T.rond(S2, x[0], 0, 5, C.rose); T.rond(S2, 0, x[1], 5, C.bleu); T.rond(S2, x[0], x[1], 8, C.violet, '#fff');
    }
    function dessiner() {
      T.effacer(S); T.trait(S, 0, 0, 1, 0, '#94A3B8', 2); [0, 1].forEach(function (m) { T.trait(S, m, -0.12, m, 0.12, C.encre, 4); }); x.forEach(function (u, k) { Q.cercle(S, u, 0, r, COUL[k]); Q.mot(S, k + 1, u, -0.002, S.W * 0.05, '#fff', true); });
      if (x.length === 3) cube.poser(x, tr); else carre();
      var n = x.map(function (u) { return D.nf(u, 2); }), trois = n.length === 3;
      info.innerHTML = (trois ? 'Billes en ' + b(n[0]) + ', ' + b(n[1]) + ' et ' + b(n[2]) : 'Bille 1 en ' + b(n[0]) + ', bille 2 en ' + b(n[1])) + ' : un seul point, de coordonnées ' + '<b style="white-space:nowrap">(' + n.join(' ; ') + ')</b>' + '.' + (an && an.anime ? ' Une collision entre ' + (trois ? 'deux' : 'les') + ' billes est un rebond du point sur ' + (trois ? 'une face.' : 'la diagonale.') : '');
    }
    /* la bille k va en u, sans traverser ses voisines */
    function pousser(k, u) { x[k] = D.clamp(u, k ? x[k - 1] + 2 * r : r, k < x.length - 1 ? x[k + 1] - 2 * r : 1 - r); tr = []; dessiner(); }
    function pose(X, Y) { x = [D.clamp(X, r, 1 - 3 * r), D.clamp(Y, 3 * r, 1 - r)]; if (x[1] - x[0] < 2 * r) { var m = D.clamp((x[0] + x[1]) / 2, 2 * r, 1 - 2 * r); x = [m - r, m + r]; } tr = []; dessiner(); }
    var qui = 0; T.glisser(S2, function (X, Y) { an.marche(false); pose(X, Y); }, pose);
    T.glisser(S, function (X) { an.marche(false); qui = 0; x.forEach(function (u, k) { if (Math.abs(X - u) < Math.abs(X - x[qui])) qui = k; }); }, function (X) { pousser(qui, X); });
    var ch = T.choix(T.boutons(ctl), [[2, 'Deux billes'], [3, 'Trois billes']], 2, function (n) {
      if (n === 3 && !cube) cube = Q.cube && Q.cube(d[1], r);
      if (n === 3 && !cube) { ch[0].click(); return; }
      S2.wrap.style.display = n === 3 ? 'none' : ''; if (cube) { cube.zone.style.display = n === 3 ? '' : 'none'; cube.zone.style.marginTop = 0; }
      x = n === 3 ? [0.2, 0.45, 0.8] : [0.25, 0.7]; v = n === 3 ? [0.33, -0.13, 0.21] : [0.31, -0.19]; tr = []; if (n === 2) S2.mesurer(); dessiner();
    });
    /* le chemin est fait de segments : on ne garde que les rebonds */
    an = T.animer(host, function (dt) {
      var n = x.length, k, w; if (!tr.length) tr.push(x.slice()); for (k = 0; k < n; k++) x[k] += v[k] * dt;
      var choc = false; if (x[0] < r) { x[0] = r; if (v[0] < 0) { v[0] = -v[0]; choc = true; } } if (x[n - 1] > 1 - r) { x[n - 1] = 1 - r; if (v[n - 1] > 0) { v[n - 1] = -v[n - 1]; choc = true; } }
      for (k = 0; k < n - 1; k++) if (x[k + 1] - x[k] < 2 * r && v[k] > v[k + 1]) { w = v[k]; v[k] = v[k + 1]; v[k + 1] = w; choc = true; }
      if (choc) { tr.push(x.slice()); if (tr.length > 60) tr.shift(); } dessiner();
    }, T.boutons(ctl), false); dessiner(); T.suivre([S, S2], dessiner);
  }

  T.poser({ 'tn-billes': Billes });
})();
