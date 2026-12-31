/* Théorie-jouet de Spekkens (physique/quantique/spekkens). Nécessite outils.js.
   sp-labo : un système élémentaire à mesurer ; sp-paire : une paire corrélée partagée par Alice et Bob */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, Q = window.Qu;
  if (!Q) return;
  var C = T.C, b = Q.b, PL = '#477FA4', CL = { Z: [[1, 2], [3, 4]], X: [[1, 3], [2, 4]], Y: [[2, 3], [1, 4]] }, QB = { '12': '|0⟩', '34': '|1⟩', '13': '|+⟩', '24': '|−⟩', '23': '|+i⟩', '14': '|−i⟩' };
  function hasard(L) { return L[Math.floor(L.length * Math.random())]; }
  function ou(L) { return Q.s(L.join(' ∨ ')); }
  function rom(k) { return k ? 'II' : 'I'; }

  function Labo(host) {
    var reel, sait, his, vu = false, saut = null, S = T.cadre(host, 0.4, [-3, 3, -0.95, 1.45], 'Quatre cases. Les cases colorées sont encore possibles. La bille cachée est dans l\'une d\'elles.', 600), info = T.infos(host, 'Mesure de <i>X</i> : la bille était dans 2 ∨ 4 (résultat II). Vous le savez, mais la mesure a <b>secoué</b> la bille : elle a pu changer de case à l\'intérieur de cette classe.'), ctl = T.commandes(host), msg = '';
    var et = T.etq(S, '', 0, 1.25, null, C.encre), eh = T.etq(S, '', 0, -0.8, null, C.doux);
    function neuf() { sait = [1, 2]; reel = hasard(sait); his = []; saut = null; msg = 'La bille est préparée dans la case 1 ou la case 2. On n\'en saura pas plus.'; }
    function dessiner() {
      T.effacer(S); [1, 2, 3, 4].forEach(function (k) { var x = -1.8 + 1.2 * (k - 1), on = sait.indexOf(k) >= 0; Q.boite(S, x - 0.52, -0.45, x + 0.52, 0.6, 9, on ? '#DCE8F0' : '#fff', on ? PL : '#DCE4EC', on ? 2.4 : 1.4); Q.mot(S, k, x, 0.8, S.W * 0.028, on ? PL : C.gris, true); if (vu && reel === k) { Q.cercle(S, x, 0.07, 0.27, C.rose); } else if (!vu && on) Q.mot(S, '?', x, 0.07, S.W * 0.06, PL, true); });
      if (vu && saut && saut !== reel) { var a = -1.8 + 1.2 * (saut - 1), c = -1.8 + 1.2 * (reel - 1); Q.cercle(S, a, 0.07, 0.27, null, C.rose, 1.6, [4, 4]); }
      et.texte('Ce que l\'on sait : ' + ou(sait) + ', analogue de ' + Q.s(QB[sait.join('')])); eh.texte(his.length ? 'mesures : ' + his.slice(-7).map(function (h) { return '<b>' + h[0] + '</b> ' + h[1]; }).join(' · ') : ''); info.innerHTML = msg;
    }
    var g = T.boutons(ctl), h = T.boutons(ctl); ['Z', 'X', 'Y'].forEach(function (m) { D.bouton(g, 'Mesurer ' + m, function () { var k = CL[m][0].indexOf(reel) >= 0 ? 0 : 1, sur = sait.join('') === CL[m][k].join(''); saut = reel; sait = CL[m][k].slice(); reel = hasard(sait); his.push([m, rom(k)]); msg = sur ? 'Même question, même réponse : le résultat était certain. On n\'apprend rien de neuf.' : 'Mesure de <i>' + m + '</i> : la bille était dans ' + ou(sait) + ' (résultat ' + rom(k) + '). Vous le savez, mais la mesure a <b>secoué</b> la bille : elle a pu changer de case à l\'intérieur de cette classe.'; dessiner(); }); });
    var bt = D.bouton(h, 'Tricher : montrer la bille', function () { vu = !vu; bt.setAttribute('aria-pressed', vu); dessiner(); }); bt.setAttribute('aria-pressed', false); D.bouton(h, 'Recommencer', function () { neuf(); dessiner(); }); neuf(); dessiner(); T.suivre(S, dessiner);
  }

  function Paire(host) {
    var r, A, B, vu = false, msg, corr, S = T.cadre(host, 0.78, [-2.35, 4.75, -1.15, 4.4], 'Une grille de seize cases : la ligne donne l\'état du système d\'Alice, la colonne celui de Bob. Les cases colorées sont encore possibles.', 520), info = T.infos(host, 'Alice trouve II : son système était dans ' + ou([2, 4]) + '. Elle en <b>déduit</b> que celui de Bob est dans ' + ou([2, 4]) + '. La bille de Bob n\'a pas bougé. Seule sa carte à elle a changé.'), ctl = T.commandes(host);
    T.etq(S, 'Alice', -1.5, 4.18, null, C.rose); T.etq(S, 'Bob', 4.35, -0.75, null, C.bleu); T.etq(S, 'ce qu\'elle sait<br>de son système', -1.72, 2, null, C.rose); T.etq(S, 'ce qu\'elle sait du système de Bob', 2, -1.05, null, C.bleu);
    function neuf() { r = [hasard([1, 2, 3, 4])]; r[1] = r[0]; A = B = [1, 2, 3, 4]; corr = true; msg = 'Les deux billes sont dans la même case. Laquelle ? Personne ne le sait.'; }
    function dessiner() {
      T.effacer(S); var i, j, k; for (i = 1; i <= 4; i++) for (j = 1; j <= 4; j++) { var on = corr ? i === j : A.indexOf(i) >= 0 && B.indexOf(j) >= 0; Q.rect(S, j - 1, i - 1, j, i, on ? PL : '#fff', '#94A3B8', 1.2); }
      for (k = 1; k <= 4; k++) { Q.rect(S, -0.62, k - 0.95, -0.2, k - 0.05, A.indexOf(k) >= 0 ? '#D9A5BD' : '#fff', C.rose, 1.2); Q.mot(S, k, -0.41, k - 0.5, S.W * 0.032, C.encre, true); Q.rect(S, k - 0.95, -0.62, k - 0.05, -0.2, B.indexOf(k) >= 0 ? '#A9C6DA' : '#fff', C.bleu, 1.2); Q.mot(S, k, k - 0.5, -0.41, S.W * 0.032, C.encre, true); }
      if (vu) { T.trait(S, -0.2, r[0] - 0.5, r[1] - 0.5, r[0] - 0.5, C.rose, 1.6, [4, 4]); T.trait(S, r[1] - 0.5, -0.2, r[1] - 0.5, r[0] - 0.5, C.bleu, 1.6, [4, 4]); T.rond(S, r[1] - 0.5, r[0] - 0.5, S.W * 0.024, '#F2B632', C.encre); }
      info.innerHTML = msg; bs.forEach(function (o) { o.disabled = !corr; });
    }
    var g = T.boutons(ctl), h = T.boutons(ctl), bs = ['Z', 'X', 'Y'].map(function (m) { return D.bouton(g, 'Alice mesure ' + m, function () { var k = CL[m][0].indexOf(r[0]) >= 0 ? 0 : 1; A = B = CL[m][k].slice(); corr = false; r = [hasard(A), r[1]]; msg = 'Alice trouve ' + rom(k) + ' : son système était dans ' + ou(A) + '. Elle en <b>déduit</b> que celui de Bob est dans ' + ou(B) + '. La bille de Bob n\'a pas bougé. Seule sa carte à elle a changé.'; dessiner(); }); });
    var bt = D.bouton(h, 'Tricher : montrer l\'état réel', function () { vu = !vu; bt.setAttribute('aria-pressed', vu); dessiner(); }); bt.setAttribute('aria-pressed', false); D.bouton(h, 'Nouvelle paire', function () { neuf(); dessiner(); }); neuf(); dessiner(); T.suivre(S, dessiner);
  }

  T.poser({ 'sp-labo': Labo, 'sp-paire': Paire });
})();
