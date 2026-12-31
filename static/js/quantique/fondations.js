/* Notions fondamentales (physique/quantique/fondations). Nécessite outils.js.
   fo-melange : superposition ou mélange ; fo-clone : la photocopieuse ; fo-tele : la téléportation.
   La sphère de Bloch (fo-bloch) est en 3D, dans fondations3d.js */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, Q = window.Qu;
  if (!Q) return;
  var C = T.C, nf = D.nf, b = Q.b, RD = Math.PI / 180;

  /* ---------- superposition ou mélange ---------- */
  function Melange(host) {
    var base = 0, n, vus, acc = 0, d = T.duo(host), SC = d.map(function (h, i) { return T.cadre(h, 0.8, [-2, 2, -1.45, 1.75], i ? 'Un mélange : la source tire à pile ou face entre deux états.' : 'Une superposition : la source prépare toujours le même état.', 320); });
    var info = T.infos(host, 'Dans la base { |0⟩, |1⟩ }, après 00 000 mesures : <b>impossible</b> de distinguer les deux sources.<br>La superposition donne + à coup sûr, le mélange une fois sur deux.'), ctl = T.commandes(host), ex = [], bas = [];
    SC.forEach(function (S, i) { T.etq(S, i ? '<b>Mélange</b>' : '<b>Superposition</b>', 0, 1.62, null, i ? C.ocre : C.violet); ex.push([T.etq(S, '', 0.45, -1.3, null, C.encre), T.etq(S, '', 1.35, -1.3, null, C.encre)]); bas.push([T.etq(S, '', 0.45, 0, null, C.encre), T.etq(S, '', 1.35, 0, null, C.encre)]); T.etq(S, 'source', -1.35, -0.45, null, C.doux); });
    function raz() { n = [[0, 0], [0, 0]]; vus = [null, null]; }
    function un() { var pr = Math.random() < 0.5 ? 0 : 1; vus = ['+', pr]; n[0][base ? 0 : Math.random() < 0.5 ? 0 : 1]++; n[1][base ? (Math.random() < 0.5 ? 0 : 1) : pr]++; }
    function dessiner() {
      SC.forEach(function (S, i) {
        var co = i ? C.ocre : C.violet, N = n[i][0] + n[i][1]; T.effacer(S); Q.boite(S, -1.85, -0.2, -0.85, 0.6, 9, i ? '#FDF5E9' : '#F1ECF8', co, 2); Q.mot(S, vus[i] === null ? '?' : '|' + vus[i] + '⟩', -1.35, 0.2, S.W * 0.075, co, true); T.fleche(S, -0.78, 0.2, -0.15, 0.2, C.gris, 2.2, 9);
        T.trait(S, 0, -1.05, 1.8, -1.05, '#94A3B8', 1.4);
        [0, 1].forEach(function (k) { var x = 0.45 + 0.9 * k, f = N ? n[i][k] / N : 0; Q.rect(S, x - 0.3, -1.05, x + 0.3, -1.05 + 2 * f, co); ex[i][k].texte(Q.ket(base ? (k ? '−' : '+') : k)); bas[i][k].pose(x, -1.05 + 2 * f + 0.16); bas[i][k].texte(N ? Q.pct(f) : ''); });
      });
      var N = n[0][0] + n[0][1]; info.innerHTML = 'Dans la base { ' + (base ? '|+⟩, |−⟩' : '|0⟩, |1⟩') + ' }, après ' + N.toLocaleString('fr-FR') + ' mesures : ' + (N < 30 ? 'attendons un peu.' : base ? 'les deux sources n\'ont <b>rien à voir</b>.<br>La superposition donne + à coup sûr, le mélange une fois sur deux.' : b('impossible') + ' de distinguer les deux sources.');
    }
    T.choix(T.boutons(ctl), [[0, 'Mesurer 0 ou 1'], [1, 'Mesurer + ou −']], 0, function (v) { base = v; raz(); dessiner(); });
    var bs = T.boutons(ctl); D.bouton(bs, 'Une mesure', function () { an.marche(false); un(); dessiner(); }); D.bouton(bs, '+ 500 mesures', function () { for (var k = 0; k < 500; k++) un(); dessiner(); });
    var an = T.animer(host, function (dt) { acc += dt * 25; while (acc > 1) { un(); acc--; } if (n[0][0] + n[0][1] > 20000) raz(); dessiner(); }, bs, false); raz(); dessiner(); T.suivre(SC, dessiner);
  }

  /* ---------- la photocopieuse ---------- */
  function Clone(host) {
    var th = 90, d = T.duo(host), SC = d.map(function (h, i) { return T.cadre(h, 0.86, [-0.75, 2.35, -0.3, 2.62], i ? 'Les amplitudes de l\'état réellement produit par la machine.' : 'Les amplitudes de deux copies parfaites.', 280); }), info = T.infos(host, 'Ressemblance (fidélité) avec deux vraies copies : <b>000 %</b>. Les cases croisées manquent : la machine a fabriqué une paire intriquée.'), ctl = T.commandes(host), et = [];
    SC.forEach(function (S, i) { T.etq(S, i ? '<b>ce qui sort</b>' : '<b>ce qu\'on voulait</b>', 1, 2.5, null, i ? C.rose : C.vert); [0, 1].forEach(function (k) { T.etq(S, Q.ket(k), 0.5 + k, -0.14, null, C.encre); T.etq(S, Q.ket(k), -0.22, 1.5 - k, null, C.encre); }); });
    function dessiner() {
      var a = Math.cos(th * RD / 2), c = Math.sin(th * RD / 2), M = [[a * a, a * c, c * a, c * c], [a, 0, 0, c]], F = Math.pow(a * a * a + c * c * c, 2);
      SC.forEach(function (S, i) { T.effacer(S); M[i].forEach(function (m, k) { var x = k % 2, y = 1 - Math.floor(k / 2), z = m * m, co = i ? '151,14,83' : '0,108,101'; Q.rect(S, x + 0.03, y + 0.03, x + 0.97, y + 0.97, '#F6F8FA', '#CBD5E1', 1.2); if (z > 1e-4) Q.rect(S, x + 0.03, y + 0.03, x + 0.97, y + 0.97, 'rgba(' + co + ',' + (0.12 + 0.75 * z).toFixed(3) + ')'); Q.mot(S, Q.pct(z), x + 0.5, y + 0.5, S.W * 0.065, z > 0.45 ? '#fff' : C.encre, true); }); });
      info.innerHTML = 'Ressemblance (fidélité) avec deux vraies copies : ' + b(Q.pct(F)) + '. ' + (F > 0.9999 ? 'La copie est parfaite.' : F > 0.97 ? 'Presque, mais pas tout à fait.' : 'Les cases croisées manquent : la machine a fabriqué une paire intriquée.');
    }
    var sl = D.slider(ctl, 'état à copier, angle ' + Q.s('<i>θ</i>') + ' sur la sphère', 0, 180, 1, th, function (x) { return Math.round(x) + '°'; }, function (x) { th = x; dessiner(); }), g = T.boutons(ctl); [['|0⟩', 0], ['|+⟩', 90], ['|1⟩', 180]].forEach(function (o) { D.bouton(g, 'Copier ' + o[0], function () { th = o[1]; sl.set(th); dessiner(); }); }); dessiner(); T.suivre(SC, dessiner);
  }

  /* ---------- la téléportation, étape par étape ---------- */
  function Tele(host) {
    var th = 50, et = 0, k = 0, t = 1, his = [], noms = ['Φ<sup>+</sup>', 'Φ<sup>−</sup>', 'Ψ<sup>+</sup>', 'Ψ<sup>−</sup>'], bits = ['00', '01', '10', '11'], cor = ['rien', 'Z', 'X', 'X puis Z'];
    var S = T.cadre(host, 0.5, [-3.4, 3.4, -1.75, 1.65], 'Le qubit à transmettre chez Alice, la paire intriquée partagée avec Bob, et le coup de téléphone.', 660);
    var tx = ['Alice veut envoyer la flèche rose. Les deux qubits de la paire, pris seuls, n\'ont <b>aucune direction</b>.', 'Alice mesure ses deux qubits <b>ensemble</b> et trouve ', 'Alice téléphone à Bob : « ', 'Bob applique '], info = T.infos(host, 'Alice mesure ses deux qubits <b>ensemble</b> et trouve ' + Q.s(noms[1]) + '. Sa flèche a disparu. Celle de Bob est apparue, mais <b>retournée</b>, et il ne le sait pas.'), ctl = T.commandes(host);
    T.etq(S, 'Alice', -2.2, 1.5, null, C.rose); T.etq(S, 'Bob', 2.3, 1.5, null, C.bleu); var l1 = T.etq(S, '', -2.7, -0.42, null, C.doux), l2 = T.etq(S, '', -1.45, -0.42, null, C.doux), l3 = T.etq(S, '', 2.3, -0.42, null, C.doux), li = T.etq(S, 'intriqués', 0.45, 0.62, null, C.violet), lb = T.etq(S, '', -2.1, 1.12, null, C.violet);
    function etat(i, a) { return i === 0 ? a : i === 1 ? -a : i === 2 ? 180 - a : 180 + a; }   // Z, X, XZ dans le plan méridien, angle depuis le nord
    function disque(x, a, coul, op) { Q.cercle(S, x, 0.35, 0.5, '#fff', '#94A3B8', 1.6); T.trait(S, x, -0.15, x, 0.85, '#E2E8F0', 1.1); T.trait(S, x - 0.5, 0.35, x + 0.5, 0.35, '#E2E8F0', 1.1); if (a === null) { Q.cercle(S, x, 0.35, 0.07, C.violet); return; } T.fleche(S, x, 0.35, x + 0.46 * Math.sin(a * RD), 0.35 + 0.46 * Math.cos(a * RD), coul, 3.4, 11); }
    function dessiner() {
      T.effacer(S); Q.boite(S, -3.35, -0.62, -0.85, 1.3, 12, '#FDF6F9', '#E7C9D6', 1.4); Q.boite(S, 1.55, -0.62, 3.05, 1.3, 12, '#F3F8FC', '#C4D7E5', 1.4);
      if (et === 0) { var xs = [], ys = []; for (var i = 0; i <= 80; i++) { xs.push(-0.93 + 2.7 * i / 80); ys.push(0.35 + 0.09 * Math.sin(i * 0.63)); } T.courbe(S, xs, ys, C.violet, 2); }
      li.voir(et === 0); disque(-2.7, et === 0 ? th : null, C.rose); disque(-1.45, null); if (et > 0) { Q.boite(S, -3.27, -0.2, -0.88, 0.93, 26, null, C.violet, 2.4); } lb.texte(et > 0 ? 'résultat ' + Q.s(noms[k]) : '');
      l1.texte(et ? '' : 'l\'original'); l2.texte(et ? '' : 'moitié'); l3.texte(et === 3 && t >= 1 ? '<b>arrivé !</b>' : et ? 'à corriger ?' : 'moitié');
      var a = etat(k, th), f = et === 3 ? Q.lisse(t) : 0, fin = th; if (k === 0) a = th; disque(2.3, et === 0 ? null : f >= 1 ? fin : a, C.rose);
      if (et === 3 && k && t < 1) { S.ctx.globalAlpha = 1; disque(2.3, trans(f), C.rose); }
      if (et === 2) { T.trait(S, -0.8, -1.05, 1.5, -1.05, '#CBD5E1', 2); var x = -0.6 + 1.9 * Q.lisse(t); Q.boite(S, x - 0.26, -1.25, x + 0.26, -0.85, 8, C.encre); Q.mot(S, bits[k], x, -1.06, S.W * 0.026, '#fff', true); }
      if (et === 3) Q.mot(S, 'correction : ' + cor[k], 2.3, -0.95, S.W * 0.023, C.bleu, true);
      // les flèches reçues par Bob avant correction, au fil des essais
      his.slice(-60).forEach(function (o, j) { Q.boite(S, -3.3 + (j % 30) * 0.12, -1.42 - 0.14 * Math.floor(j / 30), -3.21 + (j % 30) * 0.12, -1.33 - 0.14 * Math.floor(j / 30), 1, [C.vert, C.ocre, C.violet, C.rose][o]); });
      info.innerHTML = et === 0 ? tx[0] : et === 1 ? tx[1] + Q.s(noms[k]) + '. Sa flèche a disparu. ' + (k ? 'Celle de Bob est apparue, mais <b>retournée</b>, et il ne le sait pas.' : 'Celle de Bob est déjà la bonne, mais <b>il ne le sait pas</b>.') : et === 2 ? tx[2] + bits[k] + ' ». Deux bits, rien de plus, à la vitesse d\'un <b>signal ordinaire</b>.' : (k ? tx[3] + b(cor[k]) + ' : ' : 'Bob ne touche à rien : ') + 'son qubit est l\'état de départ. Alice, elle, ne l\'a plus.';
    }
    function trans(f) { // Z : retournement gauche-droite ; X : haut-bas ; X puis Z : les deux, l'un après l'autre
      var a = etat(k, th) * RD, x = Math.sin(a), z = Math.cos(a), c; if (k === 1) x *= Math.cos(Math.PI * f); else if (k === 2) z *= Math.cos(Math.PI * f); else { c = 2 * f; z *= Math.cos(Math.PI * Math.min(1, c)); x *= Math.cos(Math.PI * Math.max(0, c - 1)); }
      return Math.atan2(x, z) / RD;
    }
    var noma = ['Mesurer (Alice)', 'Téléphoner', 'Corriger (Bob)', 'Recommencer'];
    var bs, bt, sl = D.slider(ctl, 'direction de la flèche à envoyer', -180, 180, 1, th, function (x) { return (x < -0.5 ? '−' : '') + Math.round(Math.abs(x)) + '°'; }, function (x) { th = x; et = 0; bt.textContent = noma[0]; an.marche(false); dessiner(); });
    bs = T.boutons(ctl); bt = D.bouton(bs, noma[0], function () { et = (et + 1) % 4; if (et === 1) { k = Math.floor(4 * Math.random()); his.push(k); } bt.textContent = noma[et]; t = T.calme || et < 2 ? 1 : 0; an.marche(t < 1); dessiner(); });
    var an = T.animer(host, function (dt) { t += dt / 1.3; if (t >= 1) { t = 1; an.marche(false); } dessiner(); }, null, false); dessiner(); T.suivre(S, dessiner);
  }

  T.poser({ 'fo-melange': Melange, 'fo-clone': Clone, 'fo-tele': Tele });
})();
