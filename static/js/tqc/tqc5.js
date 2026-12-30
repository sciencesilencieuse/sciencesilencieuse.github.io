/* TQC, partie 5 : phases sur un réseau et champ de jauge (tq-jauge). Nécessite dynsys.js et commun.js.
   Lien rose = désaccord entre deux flèches voisines, donc énergie ; pastille violette = taux de change A porté par le lien. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU, NX = 5, NY = 4;

  function Jauge(host) {
    var th, ax, ay, flux, avec = true, E0, sel = [1, 1, 0], file = null, d = T.duo(host);
    d[0].style.flex = '2 1 18rem'; d[1].style.flex = '1 1 11rem'; d[1].style.alignSelf = 'center';
    var S = T.cadre(d[0], 3.8 / 4.8, [-0.4, NX - 0.6, -0.4, NY - 0.6], 'Réseau de flèches de phase ; les liens deviennent roses quand deux voisines sont en désaccord.', 460);
    var L = T.cadre(d[1], 1, [-1.06, 1.06, -1.06, 1.06], 'Le lien choisi, à la loupe : deux flèches voisines et leur désaccord.', 200);
    var info = T.infos(host, 'Énergie, somme de tous les désaccords : <b>00,00</b> (avant brouillage : 00,00).<br>Lien à la loupe : A = <b>−000°</b>, désaccord <b>000°</b>, énergie <b>0,00</b>.'), ctl = T.commandes(host);
    function id(i, j) { return j * NX + i; }
    function r(a) { return a - TAU * Math.round(a / TAU); }
    function init() {
      th = []; ax = []; ay = []; flux = 0; file = null;
      for (var j = 0; j < NY; j++) for (var i = 0; i < NX; i++) { th[id(i, j)] = 0.7 + 0.25 * i + 0.15 * j; ax[id(i, j)] = 0; ay[id(i, j)] = 0; }
      E0 = energie();
    }
    function liens(f) { for (var j = 0; j < NY; j++) for (var i = 0; i < NX; i++) { if (i < NX - 1) f(i, j, 0); if (j < NY - 1) f(i, j, 1); } }
    function taux(i, j, v) { return (v ? ay : ax)[id(i, j)]; }
    // désaccord d'un lien : la seconde flèche, convertie par A, moins la première
    function ecart(i, j, v) { return r(th[v ? id(i, j + 1) : id(i + 1, j)] + taux(i, j, v) - th[id(i, j)]); }
    function energie() { var e = 0; liens(function (i, j, v) { e += 1 - Math.cos(ecart(i, j, v)); }); return e; }
    function tourner(i, j, al) {
      th[id(i, j)] += al; if (!avec) return;
      if (i < NX - 1) ax[id(i, j)] += al; if (i > 0) ax[id(i - 1, j)] -= al;
      if (j < NY - 1) ay[id(i, j)] += al; if (j > 0) ay[id(i, j - 1)] -= al;
    }
    // les flèches s'arrangent au mieux avec des taux donnés : ce qui reste de désaccord vient du flux seul
    function detendre() {
      for (var n = 0; n < 400; n++) for (var j = 0; j < NY; j++) for (var i = 0; i < NX; i++) {
        var c = 0, s = 0, vois = [];
        if (i < NX - 1) vois.push(th[id(i + 1, j)] + ax[id(i, j)]); if (i > 0) vois.push(th[id(i - 1, j)] - ax[id(i - 1, j)]);
        if (j < NY - 1) vois.push(th[id(i, j + 1)] + ay[id(i, j)]); if (j > 0) vois.push(th[id(i, j - 1)] - ay[id(i, j - 1)]);
        vois.forEach(function (a) { c += Math.cos(a); s += Math.sin(a); }); th[id(i, j)] = Math.atan2(s, c);
      }
    }
    function secteur(S, x, y, R, a, da, coul) { var g = S.ctx; g.fillStyle = coul; g.beginPath(); g.moveTo(S.px(x), S.py(y)); g.arc(S.px(x), S.py(y), R, -a, -(a + da), da > 0); g.closePath(); g.fill(); }
    function dessiner() {
      T.effacer(S); var g = S.ctx, i, j, u = Math.abs(S.px(1) - S.px(0));
      if (flux) { g.fillStyle = 'rgba(224,161,27,.32)'; g.fillRect(S.px(1), S.py(2), S.px(2) - S.px(1), S.py(1) - S.py(2)); }
      liens(function (i, j, v) {
        var k = Math.sqrt((1 - Math.cos(ecart(i, j, v))) / 2), x = i + (v ? 0 : 1), y = j + (v ? 1 : 0);
        T.trait(S, i, j, x, y, C.pale, 2); if (k > 0.01) T.trait(S, i, j, x, y, 'rgba(151,14,83,' + Math.min(1, 0.2 + 1.2 * k).toFixed(2) + ')', 2 + 9 * k);
      });
      for (j = 0; j < NY; j++) for (i = 0; i < NX; i++) {
        T.rond(S, i, j, 0.27 * u, '#fff', C.pale);
        var a = th[id(i, j)]; T.fleche(S, i - 0.22 * Math.cos(a), j - 0.22 * Math.sin(a), i + 0.25 * Math.cos(a), j + 0.25 * Math.sin(a), C.bleu, 2.2, 7);
      }
      liens(function (i, j, v) {
        var x = i + (v ? 0.17 : 0.5), y = j + (v ? 0.5 : 0.17), A = r(taux(i, j, v)), ici = sel[0] === i && sel[1] === j && sel[2] === v, dec = avec ? 0.09 : 0;
        if (avec) { T.rond(S, x, y, 0.105 * u, '#fff', C.gris); if (Math.abs(A) > 0.01) secteur(S, x, y, 0.105 * u - 1, Math.PI / 2, A, C.violet); }
        if (ici) { g.strokeStyle = C.encre; g.lineWidth = 2; g.beginPath(); g.arc(S.px(i + (v ? dec : 0.5)), S.py(j + (v ? 0.5 : dec)), 0.215 * u, 0, TAU); g.stroke(); }
      });
      loupe();
    }
    function loupe() {
      var i = sel[0], j = sel[1], v = sel[2], a1 = th[id(i, j)], a2 = th[v ? id(i, j + 1) : id(i + 1, j)], A = r(taux(i, j, v)), e = ecart(i, j, v), u = Math.abs(L.px(1) - L.px(0));
      T.effacer(L); T.rond(L, 0, 0, u, '#fff', C.gris); secteur(L, 0, 0, 0.96 * u, a1, e, 'rgba(151,14,83,.28)');
      if (Math.abs(A) > 0.01) {
        T.fleche(L, 0, 0, 0.85 * Math.cos(a2), 0.85 * Math.sin(a2), C.gris, 2, 9);
        var g = L.ctx; g.strokeStyle = C.violet; g.lineWidth = 2; g.setLineDash([4, 4]); g.beginPath(); g.arc(L.px(0), L.py(0), 0.5 * u, -a2, -(a2 + A), A > 0); g.stroke(); g.setLineDash([]);
      }
      T.fleche(L, 0, 0, 0.92 * Math.cos(a2 + A), 0.92 * Math.sin(a2 + A), avec ? C.violet : C.gris, 2.8, 11); T.fleche(L, 0, 0, 0.92 * Math.cos(a1), 0.92 * Math.sin(a1), C.bleu, 2.8, 11);
      var E = energie(), deg = 180 / Math.PI;
      info.innerHTML = 'Énergie, somme de tous les désaccords : <b style="color:' + (E > E0 + 0.5 ? C.rose : C.vert) + '">' + nf(E, 2) + '</b> (avant brouillage : ' + nf(E0, 2) + ').<br>Lien à la loupe : ' + (avec ? 'A = <b>' + nf(A * deg, 0).replace('-', '−') + '°</b>, ' : '') + 'désaccord <b>' + nf(Math.abs(e) * deg, 0) + '°</b>, énergie <b>' + nf(1 - Math.cos(e), 2) + '</b>.';
    }
    // chaque flèche i tourne de als[i] en une seconde
    function lancer(als) {
      if (file) avancer(file.reste);
      file = { als: als, reste: 1 }; if (T.calme) avancer(1);
    }
    function avancer(q) {
      q = Math.min(q, file.reste); for (var j = 0; j < NY; j++) for (var i = 0; i < NX; i++) tourner(i, j, q * file.als[id(i, j)]);
      file.reste -= q; if (file.reste < 1e-6) file = null; dessiner();
    }
    var b1 = T.boutons(ctl), b2 = T.boutons(ctl), bf;
    T.choix(b1, [[false, 'Sans champ A'], [true, 'A s\'ajuste']], true, function (v) { avec = v; bf.disabled = !v; bf.style.opacity = v ? '' : 0.4; init(); dessiner(); });
    D.bouton(b2, 'Tout tourner', function () { lancer(th.map(function () { return 0.9; })); });
    D.bouton(b2, 'Brouiller', function () { lancer(th.map(function () { return (Math.random() - 0.5) * TAU; })); });
    bf = D.bouton(b2, 'Percer un flux', function () { if (flux || !avec) return; if (file) avancer(file.reste); flux = 2; ay[id(0, 1)] -= flux; ay[id(1, 1)] -= flux; detendre(); E0 = energie(); dessiner(); });
    D.bouton(b2, '↺', function () { init(); dessiner(); });
    var der = null;
    T.glisser(S, function (x, y) {
      var i = Math.round(x), j = Math.round(y);
      if (i >= 0 && j >= 0 && i < NX && j < NY && Math.hypot(x - i, y - j) < 0.3) { der = [i, j, Math.atan2(y - j, x - i)]; tourner(i, j, 0.5); dessiner(); return true; }
      var m = 0.4; liens(function (i, j, v) { var q = Math.hypot(x - i - (v ? 0 : 0.5), y - j - (v ? 0.5 : 0)); if (q < m) { m = q; sel = [i, j, v]; } }); dessiner(); return false;
    }, function (x, y) { var a = Math.atan2(y - der[1], x - der[0]); tourner(der[0], der[1], r(a - der[2])); der[2] = a; dessiner(); });
    init(); dessiner(); T.suivre([S, L], dessiner);
    T.animer(host, function (dt) { if (file) avancer(dt); }, null, true);
  }
  T.poser({ 'tq-jauge': Jauge });
})();
