/* EPR (physique/quantique/epr). Nécessite outils.js.
   ep-jumeaux : le test de Bell ; ep-ghz : le graphe à compléter ; ep-ordre : qui mesure le premier ? */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, Q = window.Qu;
  if (!Q) return;
  var C = T.C, nf = D.nf, b = Q.b, L = ['A', 'B', 'C'];

  /* ---------- les jumeaux ---------- */
  function Jumeaux(host) {
    var m = 0, plan = [1, 1, 0], n, der, acc = 0, S = T.cadre(host, 0.42, [-3.2, 3.2, -1.3, 1.4], 'Deux jumeaux interrogés séparément. Chacun reçoit une question parmi trois.', 620), S2 = T.cadre(host, 0.14, [-0.03, 1.03, -0.62, 0.62], 'La fréquence des réponses identiques à deux questions différentes, comparée à un tiers et à un quart.', 540);
    var info = T.infos(host, 'Questions différentes, 000 000 essais : réponses identiques dans <b>00,0 %</b> des cas. Sous la barre d\'un tiers : aucun plan ne fait cela.<br>Même question, 000 000 essais : réponses identiques dans <b>100 %</b> des cas.'), ctl = T.commandes(host);
    T.etq(S, 'Un jumeau', -2, 1.25, null, C.rose); T.etq(S, 'L\'autre jumeau', 2, 1.25, null, C.bleu); var pl = T.etq(S, '', 0, 1, null, C.encre), res = T.etq(S, '', 0, -0.95, null, C.encre);
    T.etq(S2, '1/3', 1 / 3, 0.48, null, C.rouge); T.etq(S2, '1/4', 0.25, 0.48, null, C.violet); T.etq(S2, '0', 0, -0.42, null, C.doux); T.etq(S2, '100 %', 1, -0.42, 'e', C.doux);
    function raz() { n = { d: 0, dm: 0, s: 0, sm: 0 }; der = null; }
    function un() { var q = [Math.floor(3 * Math.random()), Math.floor(3 * Math.random())], p = m === 1 ? L.map(function () { return Math.random() < 0.5 ? 1 : 0; }) : plan, r, x; if (m === 2) { x = Math.random() < 0.5 ? 1 : 0; r = [x, q[0] === q[1] || Math.random() < 0.25 ? x : 1 - x]; } else r = [p[q[0]], p[q[1]]]; if (q[0] === q[1]) { n.s++; n.sm += r[0] === r[1]; } else { n.d++; n.dm += r[0] === r[1]; } der = { q: q, r: r, p: m === 2 ? null : p }; }
    function dessiner() {
      T.effacer(S); T.effacer(S2); var p = m === 0 ? plan : der && der.p, t = S.W * 0.022;
      [-2, 2].forEach(function (X, j) { L.forEach(function (l, i) { var y = 0.75 - 0.72 * i, on = der && der.q[j] === i, v = on ? der.r[j] : p ? p[i] : null, co = v === null ? C.gris : v ? C.vert : C.rose; Q.boite(S, X - 0.72, y - 0.29, X + 0.72, y + 0.29, 9, on ? co : '#F8FAFC', on ? co : '#CBD5E1', 1.6); Q.mot(S, l + ' ?', X - 0.38, y, t, on ? '#fff' : C.doux, true); Q.mot(S, v === null ? 'non fixé' : v ? 'oui' : 'non', X + 0.2, y, v === null ? t * 0.8 : t, on ? '#fff' : co, v !== null); }); });
      T.trait(S, -1.15, 0.03, -0.42, 0.03, '#E2E8F0', 2); T.trait(S, 0.42, 0.03, 1.15, 0.03, '#E2E8F0', 2); Q.cercle(S, 0, 0.03, 0.36, der ? (der.r[0] === der.r[1] ? C.vert : C.rose) : '#EEF2F6', null); Q.mot(S, der ? (der.r[0] === der.r[1] ? '=' : '≠') : '?', 0, 0.02, S.W * 0.05, der ? '#fff' : C.gris, true);
      pl.texte(m === 2 ? 'aucun plan' : m ? 'plan tiré au sort' : 'plan commun'); res.texte(der ? (der.q[0] === der.q[1] ? 'même question' : 'questions différentes') : '');
      var f = n.d ? n.dm / n.d : 0; Q.rect(S2, 0, -0.18, 1, 0.18, '#EEF2F6'); Q.rect(S2, 0, -0.18, f, 0.18, f < 0.32 ? C.violet : C.vert); T.trait(S2, 1 / 3, -0.28, 1 / 3, 0.28, C.rouge, 2.4); T.trait(S2, 0.25, -0.28, 0.25, 0.28, C.violet, 2);
      info.innerHTML = 'Questions différentes, ' + n.d.toLocaleString('fr-FR') + ' essais : réponses identiques dans ' + b(n.d ? nf(100 * f, 1) + ' %' : '…') + ' des cas.' + (n.d < 300 ? '' : m === 2 ? ' Sous la barre d\'un tiers : aucun plan ne fait cela.' : ' Jamais moins d\'un tiers, aux fluctuations près.') + '<br>Même question, ' + n.s.toLocaleString('fr-FR') + ' essais : réponses identiques dans ' + b(n.s ? Q.pct(n.sm / n.s) : '…') + ' des cas.';
      bp.forEach(function (o, i) { o.textContent = L[i] + ' : ' + (plan[i] ? 'oui' : 'non'); o.disabled = m !== 0; });
    }
    var ch = T.choix(T.boutons(ctl), [[0, 'Mon plan'], [1, 'Un plan différent à chaque fois'], [2, 'Des photons']], 0, function (v) { m = v; raz(); dessiner(); });
    var gp = T.boutons(ctl), bp = L.map(function (l, i) { return D.bouton(gp, l, function () { plan[i] = 1 - plan[i]; raz(); dessiner(); }); }), bs = T.boutons(ctl);
    D.bouton(bs, 'Interroger une fois', function () { an.marche(false); un(); dessiner(); }); D.bouton(bs, '+ 1 000 fois', function () { for (var k = 0; k < 1000; k++) un(); dessiner(); });
    var an = T.animer(host, function (dt) { acc += dt * 12; while (acc > 1) { un(); acc--; } dessiner(); }, bs, false); raz(); dessiner(); T.suivre([S, S2], dessiner);
  }

  /* ---------- le graphe GHZ ---------- */
  function Ghz(host) {
    var N = [[87, 32, 1, 'h'], [205, 176, 2, 'h'], [300, 292, 3, 'h'], [513, 32, 1, 'v'], [395, 176, 2, 'v'], [300, 126, 3, 'v']], G = [[[0, 1, 2], 1, 'hhh', [178, 252]], [[0, 4, 5], 0, 'hvv', [176, 36]], [[3, 1, 5], 0, 'vhv', [424, 36]], [[3, 4, 2], 0, 'vvh', [424, 252]]], v = [1, 1, 1, 1, 1, 1], mx = 0;
    var S = T.cadre(host, 0.62, [30, 570, -8, 327], 'Six réponses à fixer, positives ou négatives, et quatre règles de parité. Toucher un nœud pour changer sa réponse.', 560), info = T.infos(host, 'Règles respectées : <b>3 sur 4</b> (record : 3). Total compté le long des quatre lignes : 00, un nombre <b>pair</b>. Il faudrait un nombre impair.'), ctl = T.commandes(host);
    var et = G.map(function (g) { return T.etq(S, '', g[3][0], g[3][1], null, C.encre); });
    function ok(g) { return (v[g[0][0]] + v[g[0][1]] + v[g[0][2]]) % 2 === g[1]; }
    function dessiner() {
      T.effacer(S); var nb = 0, tot = 0; G.forEach(function (g, k) { var o = ok(g), s = v[g[0][0]] + v[g[0][1]] + v[g[0][2]], co = o ? C.vert : C.rouge; nb += o; tot += s; T.courbe(S, g[0].map(function (i) { return N[i][0]; }), g[0].map(function (i) { return N[i][1]; }), co, o ? 4 : 3, o ? [] : [7, 6]); et[k].e.style.color = co; et[k].texte('<b>' + g[2] + '</b> : ' + s + (o ? ' ✓' : ' ✗') + '<br><small>il faut ' + (g[1] ? 'impair' : 'pair') + '</small>'); });
      mx = Math.max(mx, nb); N.forEach(function (o, i) { Q.cercle(S, o[0], o[1], 24, v[i] ? C.bleu : '#fff', C.bleu, 2.4); Q.mot(S, v[i] ? '+' : '−', o[0], o[1] + 1, S.W * 0.05, v[i] ? '#fff' : C.bleu, true); Q.mot(S, o[2] + ' ' + o[3], o[0] + (i === 3 ? 6 : i === 5 ? 0 : i === 0 ? -6 : 38), o[1] + (i === 5 ? -34 : i === 0 || i === 3 ? 34 : 4), S.W * 0.026, C.doux); });
      info.innerHTML = 'Règles respectées : ' + b(nb + ' sur 4') + ' (record : ' + mx + '). Total compté le long des quatre lignes : ' + tot + ', un nombre <b>pair</b>. Il faudrait un nombre impair.';
    }
    T.glisser(S, function (x, y) { var j = -1; N.forEach(function (o, i) { if (Math.hypot(o[0] - x, o[1] - y) < 34) j = i; }); if (j < 0) return false; v[j] = 1 - v[j]; dessiner(); }, function () { });
    var g = T.boutons(ctl); D.bouton(g, 'Au hasard', function () { v = v.map(function () { return Math.random() < 0.5 ? 1 : 0; }); dessiner(); });
    D.bouton(g, 'Essayer les 64 plans', function () { var best = 0, c = 0, bv, k; for (k = 0; k < 64; k++) { v = [0, 1, 2, 3, 4, 5].map(function (i) { return k >> i & 1; }); var q = G.filter(ok).length; if (q > best) { best = q; c = 0; } if (q === best) { c++; if (Math.random() < 1 / c) bv = v; } } v = bv; dessiner(); info.innerHTML = 'Les 64 plans essayés : le meilleur respecte ' + b(best + ' règles sur 4') + '. En voici un, parmi ' + c + '.'; }); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- l'ordre des mesures ---------- */
  function Ordre(host) {
    var be = 0, S = T.cadre(host, 0.56, [-4.3, 4.3, -0.55, 4.25], 'Diagramme d\'espace-temps vu par un observateur en mouvement. L\'ordre des mesures A et B dépend de sa vitesse.', 600), info = T.infos(host, 'Pour cet observateur, <b>Alice</b> mesure en premier. C\'est elle qui « réduit » l\'état du photon de Bob.'), ctl = T.commandes(host), eA = T.etq(S, '<b>A</b>', 0, 0, null, C.rose), eB = T.etq(S, '<b>B</b>', 0, 0, null, C.bleu); T.etq(S, 'source', 0, -0.36, null, C.doux); T.etq(S, 'temps', -4.05, 4.02, 's', C.doux);
    function vu(x, t) { var g = 1 / Math.sqrt(1 - be * be); return [g * (x - be * t), g * (t - be * x)]; }
    function dessiner() {
      T.effacer(S); var A = vu(-1.7, 2.1), B = vu(1.7, 2.1); T.fleche(S, -4.2, 0, -4.2, 4.2, C.gris, 1.4, 8); T.trait(S, -4.2, 0, 4.2, 0, '#E2E8F0', 1.3);
      [[A, 'rgba(151,14,83,.09)'], [B, 'rgba(11,79,124,.09)']].forEach(function (o) { var P = o[0], h = 6 - P[1]; Q.poly(S, [P, [P[0] - h, 6], [P[0] + h, 6]], o[1]); });
      T.trait(S, 0, 0, A[0], A[1], '#94A3B8', 1.8); T.trait(S, 0, 0, B[0], B[1], '#94A3B8', 1.8); [[A, C.rose], [B, C.bleu]].forEach(function (o) { T.trait(S, -4.2, o[0][1], 4.2, o[0][1], o[1], 1.5, [5, 5]); });
      Q.boite(S, -0.18, -0.14, 0.18, 0.14, 4, C.encre); T.rond(S, A[0], A[1], 7, C.rose, '#fff'); T.rond(S, B[0], B[1], 7, C.bleu, '#fff'); eA.pose(A[0] - 0.3, A[1] + 0.24); eB.pose(B[0] + 0.3, B[1] + 0.24);
      var d = A[1] - B[1]; info.innerHTML = 'Pour cet observateur, ' + (Math.abs(d) < 0.02 ? 'les deux mesures sont <b>simultanées</b>. Personne n\'est premier.' : d < 0 ? '<b>Alice</b> mesure en premier. C\'est elle qui « réduit » l\'état du photon de Bob.' : '<b>Bob</b> mesure en premier. C\'est lui qui « réduit » l\'état du photon d\'Alice.');
    }
    D.slider(ctl, 'vitesse de l\'observateur', -60, 60, 1, 0, function (x) { return (x < -0.5 ? '−' : '') + Math.round(Math.abs(x)) + ' % de ' + 'c'; }, function (x) { be = x / 100; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  T.poser({ 'ep-jumeaux': Jumeaux, 'ep-ghz': Ghz, 'ep-ordre': Ordre });
})();
