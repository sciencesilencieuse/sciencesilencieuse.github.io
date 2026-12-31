/* Contextualité (physique/quantique/contextualite). Nécessite outils.js.
   ct-coffrets : la parabole des trois coffrets */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, Q = window.Qu;
  if (!Q) return;
  var C = T.C, b = Q.b;
  function Coffrets(host) {
    var m = 0, pre = [1, 0, 1], ou = null, n = 0, g = 0, S = T.cadre(host, 0.42, [-3, 3, -1.12, 1.4], 'Trois coffrets. Le prétendant prédit leur contenu, le devin en fait ouvrir deux.', 580), info = T.infos(host, 'Le devin fait ouvrir les coffrets 1 et 3, annoncés tous les deux pleins. L\'un est plein, l\'autre vide : <b>perdu</b>.<br>000 parties, 000 gagnées.'), ctl = T.commandes(host);
    var ep = [0, 1, 2].map(function (k) { return T.etq(S, '', -2 + 2 * k, -0.86, null, C.encre); }); T.etq(S, 'votre prédiction', 0, -0.5, null, C.doux);
    function paire() { var P = [[0, 1], [0, 2], [1, 2]].filter(function (p) { return pre[p[0]] === pre[p[1]]; }); return P[Math.floor(P.length * Math.random())]; }
    function jouer() { var p = paire(), c = [null, null, null], r = Math.random() < 0.5 ? 0 : 1; c[p[0]] = r; c[p[1]] = m ? (Math.random() < 0.5 ? 0 : 1) : 1 - r; ou = { p: p, c: c, ok: c[p[0]] === pre[p[0]] && c[p[1]] === pre[p[1]] }; n++; g += ou.ok; }
    function coffre(x, k) {
      var o = ou && ou.c[k] !== null, v = o ? ou.c[k] : null, bon = o && v === pre[k], co = !o ? C.gris : bon ? C.vert : C.rouge; Q.boite(S, x - 0.62, -0.2, x + 0.62, 0.55, 8, o ? '#FFFDF7' : '#EEF2F6', co, 2.4);
      if (o) { Q.poly(S, [[x - 0.62, 0.55], [x - 0.5, 1.02], [x + 0.5, 1.02], [x + 0.62, 0.55]], '#E9DFCF', co, 2); if (v) Q.poly(S, [[x, 0.42], [x + 0.22, 0.2], [x, -0.08], [x - 0.22, 0.2]], C.violet, '#fff', 1.5); else Q.mot(S, 'vide', x, 0.17, S.W * 0.027, C.doux); }
      else { Q.boite(S, x - 0.62, 0.52, x + 0.62, 0.86, 8, '#DCE4EC', co, 2.4); Q.boite(S, x - 0.1, 0.38, x + 0.1, 0.64, 3, C.gris); } Q.mot(S, k + 1, x, 1.2, S.W * 0.03, C.encre, true);
    }
    function dessiner() {
      T.effacer(S); [0, 1, 2].forEach(function (k) { coffre(-2 + 2 * k, k); ep[k].texte('<b>' + (pre[k] ? 'plein' : 'vide') + '</b>'); ep[k].e.style.color = pre[k] ? C.violet : C.doux; bp[k].textContent = 'Coffret ' + (k + 1) + ' : ' + (pre[k] ? 'plein' : 'vide'); });
      var t = !ou ? 'Faites votre prédiction, puis demandez la vérification.' : 'Le devin fait ouvrir les coffrets ' + (ou.p[0] + 1) + ' et ' + (ou.p[1] + 1) + ', annoncés tous les deux ' + (pre[ou.p[0]] ? 'pleins' : 'vides') + '. ' + (ou.c[ou.p[0]] !== ou.c[ou.p[1]] ? 'L\'un est plein, l\'autre vide : <b>perdu</b>.' : ou.ok ? 'C\'est bien ce qu\'on trouve : <b>gagné</b>.' : 'C\'est l\'inverse : <b>perdu</b>.');
      info.innerHTML = t + (n ? '<br>' + n + ' partie' + (n > 1 ? 's' : '') + ', ' + (g ? g + ' gagnée' + (g > 1 ? 's' : '') : 'aucune gagnée') + '.' : '');
    }
    T.choix(T.boutons(ctl), [[0, 'Coffrets du devin'], [1, 'Coffrets ordinaires']], 0, function (v) { m = v; n = g = 0; ou = null; dessiner(); }); var gp = T.boutons(ctl), bp = [0, 1, 2].map(function (k) { return D.bouton(gp, '', function () { pre[k] = 1 - pre[k]; ou = null; dessiner(); }); }), gj = T.boutons(ctl);
    D.bouton(gj, 'Vérifier', function () { jouer(); dessiner(); }); D.bouton(gj, 'Vérifier 100 fois', function () { for (var k = 0; k < 100; k++) jouer(); dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }
  T.poser({ 'ct-coffrets': Coffrets });
})();
