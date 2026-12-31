/* Notions fondamentales (physique/quantique/fondations). Nécessite outils.js.
   fo-melange : superposition ou mélange ; fo-bloch : la sphère ; fo-clone : la photocopieuse ; fo-tele : la téléportation */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, Q = window.Qu;
  if (!Q) return;
  var C = T.C, nf = D.nf, b = Q.b, RD = Math.PI / 180, R12 = Math.SQRT1_2;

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

  /* ---------- la sphère de Bloch ---------- */
  function Bloch(host) {
    var th = 60, ph = 50, r = 1, v, vue = [0.62, 0.32], mvt = null, dep = null, d = T.duo(host); d[0].style.flex = '3 1 16rem'; d[1].style.flex = '2 1 12rem'; d[1].style.alignSelf = 'center';
    var S = T.cadre(d[0], 0.92, [-1.5, 1.5, -1.38, 1.38], 'La sphère de Bloch : un état de qubit est une flèche partant du centre. Glisser pour tourner la vue.', 380), S2 = T.cadre(d[1], 0.86, [-0.5, 1.28, -0.35, 3.05], 'Les probabilités des résultats pour les mesures X, Y et Z.', 270);
    var info = T.infos(host, 'État pur : ' + Q.s('0,000 |0⟩ + e<sup>i 000°</sup> × 0,000 |1⟩') + '. La mesure de <i>Z</i> a donné <b>0</b> : l\'état a <b>sauté</b> au pôle nord, il n\'a pas tourné.'), ctl = T.commandes(host), msg = '';
    var pts = [['0', [0, 0, 1]], ['1', [0, 0, -1]], ['+', [1, 0, 0]], ['−', [-1, 0, 0]], ['+i', [0, 1, 0]], ['−i', [0, -1, 0]]].map(function (o) { return [T.etq(S, Q.ket(o[0]), 0, 0, null, C.encre), o[1]]; });
    var ax = ['X', 'Y', 'Z'].map(function (a, k) { var y = 2.5 - k; return [T.etq(S2, Q.s('<i>' + a + '</i>'), -0.36, y, null, C.encre), T.etq(S2, '', -0.12, y + 0.36, 's', C.bleu), T.etq(S2, '', 1.12, y + 0.36, 'e', C.rose)]; }), nom = [['+', '−'], ['+i', '−i'], ['0', '1']];
    function depuis() { v = [r * Math.sin(th * RD) * Math.cos(ph * RD), r * Math.sin(th * RD) * Math.sin(ph * RD), r * Math.cos(th * RD)]; }
    function vers() { r = Math.min(1, Math.hypot(v[0], v[1], v[2])); if (r > 0.005) { th = Math.acos(D.clamp(v[2] / r, -1, 1)) / RD; if (Math.hypot(v[0], v[1]) > 0.005) ph = (Math.atan2(v[1], v[0]) / RD + 360) % 360; } sT.set(Math.round(th)); sP.set(Math.round(ph) % 360); sR.set(r); }
    function dessiner() {
      T.effacer(S); T.effacer(S2); Q.sphere(S, 0, 0, 1, vue);
      pts.forEach(function (o) { var p = Q.proj(o[1], vue); T.rond(S, p[0], p[1], 3.5, p[2] > -0.01 ? C.encre : '#B6C2CF'); var m = Math.max(0.25, Math.hypot(p[0], p[1])), q = 0.24 / m; o[0].pose(p[0] * (1 + q), p[1] * (1 + q) - (p[1] < 0.3 && m < 0.9 ? 0.06 : 0)); o[0].e.style.opacity = p[2] > -0.01 ? 1 : 0.5; });
      [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(function (a) { var p = Q.proj(a, vue); T.trait(S, -p[0], -p[1], p[0], p[1], '#D5DEE7', 1.1); });
      if (mvt && mvt.n && mvt.n.length) { var q = Q.proj(mvt.n, vue); T.trait(S, -1.15 * q[0], -1.15 * q[1], 1.15 * q[0], 1.15 * q[1], C.ocre, 2.2, [6, 4]); }
      var p = Q.proj(v, vue), z = Q.proj([v[0], v[1], 0], vue); T.trait(S, p[0], p[1], z[0], z[1], '#C9A3B7', 1.3, [3, 3]); T.trait(S, 0, 0, z[0], z[1], '#C9A3B7', 1.3, [3, 3]); if (r > 0.03) T.fleche(S, 0, 0, p[0], p[1], C.rose, 3.4, 12); T.rond(S, p[0], p[1], 5, C.rose, '#fff');
      ax.forEach(function (o, k) { var y = 2.5 - k, P = (1 + v[k]) / 2; Q.rect(S2, 0, y - 0.17, P, y + 0.17, C.bleu); Q.rect(S2, P, y - 0.17, 1, y + 0.17, '#D9A5BD'); o[1].texte(Q.ket(nom[k][0]) + ' ' + Q.pct(P)); o[2].texte(Q.pct(1 - P) + ' ' + Q.ket(nom[k][1])); });
      info.innerHTML = (r > 0.995 ? 'État pur : ' + Q.s(th < 0.6 ? '|0⟩' : th > 179.4 ? '|1⟩' : nf(Math.cos(th * RD / 2), 2) + ' |0⟩ + e<sup>i ' + Math.round(ph) + '°</sup> × ' + nf(Math.sin(th * RD / 2), 2) + ' |1⟩') + '.' : r < 0.01 ? 'Au centre : l\'état maximalement mixte. Toute mesure est un pile ou face.' : 'État mixte : la flèche a pour longueur ' + b(nf(r, 2)) + '.') + (msg ? ' ' + msg : '');
    }
    var sT = D.slider(ctl, 'colatitude ' + Q.s('<i>θ</i>'), 0, 180, 1, th, function (x) { return Math.round(x) + '°'; }, function (x) { th = x; man(); }), sP = D.slider(ctl, 'longitude ' + Q.s('<i>φ</i>'), 0, 359, 1, ph, function (x) { return Math.round(x) + '°'; }, function (x) { ph = x; man(); }), sR = D.slider(ctl, 'longueur de la flèche', 0, 1, 0.01, 1, function (x) { return nf(x, 2); }, function (x) { r = x; man(); });
    function man() { mvt = null; msg = ''; an.marche(false); depuis(); dessiner(); }
    function porte(n, a, nm) { return function () { if (mvt) finir(); mvt = { n: n, a: a, t: 0, v0: v.slice() }; msg = 'La porte ' + Q.s('<i>' + nm + '</i>') + ' fait <b>tourner</b> la sphère' + (Math.abs(a) > 3 ? ' d\'un demi-tour.' : ' d\'un quart de tour.'); if (T.calme) finir(); else an.marche(true); }; }
    function mesurer() { if (mvt) finir(); var h = Math.random() < (1 + v[2]) / 2; mvt = null; v = [0, 0, h ? 1 : -1]; msg = 'La mesure de ' + Q.s('<i>Z</i>') + ' a donné ' + b(h ? 0 : 1) + ' : l\'état a <b>sauté</b> au pôle ' + (h ? 'nord' : 'sud') + ', il n\'a pas tourné.'; vers(); dessiner(); }
    function finir() { v = Q.tourner(mvt.v0, mvt.n, mvt.a); mvt = null; an.marche(false); vers(); dessiner(); }
    var g = T.boutons(ctl); [['X', [1, 0, 0], Math.PI], ['Y', [0, 1, 0], Math.PI], ['Z', [0, 0, 1], Math.PI], ['H', [R12, 0, R12], Math.PI], ['S', [0, 0, 1], Math.PI / 2]].forEach(function (o) { D.bouton(g, 'Porte ' + o[0], porte(o[1], o[2], o[0])); }); D.bouton(g, 'Mesurer Z', mesurer);
    var an = T.animer(host, function (dt) { if (!mvt) { an.marche(false); return; } mvt.t += dt / 1.1; if (mvt.t >= 1) { finir(); return; } v = Q.tourner(mvt.v0, mvt.n, mvt.a * Q.lisse(mvt.t)); vers(); dessiner(); }, null, false);
    T.glisser(S, function (x, y) { dep = [x, y, vue[0], vue[1]]; }, function (x, y) { vue = [dep[2] - 1.3 * (x - dep[0]), D.clamp(dep[3] - 1.3 * (y - dep[1]), -1.4, 1.4)]; dessiner(); }); depuis(); dessiner(); T.suivre([S, S2], dessiner);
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

  T.poser({ 'fo-melange': Melange, 'fo-bloch': Bloch, 'fo-clone': Clone, 'fo-tele': Tele });
})();
