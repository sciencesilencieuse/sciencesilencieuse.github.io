/* Page « Ordinateur » : bancs d'essai complémentaires.
     <div class="or-traces"></div>      un bit de mémoire dans le temps : on dessine i et s, la sortie suit
     <div class="or-cascade"></div>     additionneur à huit étages, et la retenue qui court
     <div class="or-soustraire"></div>  soustraire en additionnant, sur un cadran de 256 positions
     <div class="or-battement"></div>   un anneau de portes NON, qui bat ou qui se fige
     <div class="or-lectures"></div>    un même octet lu de cinq façons
     <div class="or-saut"></div>        les portes du saut conditionnel
   Nécessite dynsys.js, tqc/commun.js, ordinateur/outils.js, ual.js et machine.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, O = window.Ord;
  if (!O || !O.Machine) return;
  var el = D.el, C = O.C, txt = O.txt, bit = O.bit;
  function it(s) { return '<tspan font-style="italic">' + s + '</tspan>'; }

  /* ================================================================ UN BIT DANS LE TEMPS */
  function Traces(host) {
    var N = 16, I = '0110011010011100', E = '0011000000100000', i = I.split('').map(Number), s = E.split('').map(Number), defi;
    var X0 = 44, P = 27.5, Y = { i: 48, s: 98, o: 152 };
    function sortie() { var o = 0; return i.map(function (v, t) { return o = s[t] ? v : o; }); }
    function onde(v, y, c, ep) { var d = ''; v.forEach(function (q, t) { var h = y - (q ? 24 : 0); d += t ? ' V' + h + ' H' + (X0 + P * (t + 1)) : 'M' + X0 + ',' + h + ' H' + (X0 + P); }); return O.trait(d, c, ep); }
    var S = O.planche(host, [500, 176], 'Trois lignes de temps : l\'entrée i et la commande s se dessinent en cliquant, la sortie o en découle.', function () {
      var f = '', o = sortie(), t;
      for (t = 0; t < N; t++) if (s[t]) f += '<rect x="' + (X0 + P * t) + '" y="16" width="' + P + '" height="144" fill="' + C.fO + '"/>';
      for (t = 0; t <= N; t++) f += O.trait('M' + (X0 + P * t) + ',16 V160', C.pale, 0.8);
      f += onde(i, Y.i, C.bleu, 2) + onde(s, Y.s, C.ocre, 2) + onde(o, Y.o, C.vert, 2.6);
      f += txt(24, Y.i - 12, it('i'), { t: 16, c: C.bleu }) + txt(24, Y.s - 12, it('s'), { t: 16, c: '#8A5208' }) + txt(24, Y.o - 12, it('o'), { t: 16, c: C.vert });
      ['i', 's'].forEach(function (n) { for (t = 0; t < N; t++) f += O.touche(n + t, n + ', instant ' + (t + 1) + ', vaut ' + (n === 'i' ? i : s)[t], '<rect class="or-cible" x="' + (X0 + P * t) + '" y="' + (Y[n] - 30) + '" width="' + P + '" height="36" fill="#fff" fill-opacity="0"/>'); });
      return f;
    }, 700);
    var info = T.infos(host, ['La porte <i>s</i> s\'est ouverte pendant 16 instants sur 16. L\'entrée a changé 15 fois, la sortie 15 fois seulement.']);
    var bt = T.boutons(T.commandes(host));
    D.bouton(bt, 'Entrée au hasard', function () { i = i.map(function () { return Math.random() < 0.5 ? 1 : 0; }); maj(); });
    D.bouton(bt, 'Baisser <i>s</i> partout', function () { s = s.map(function () { return 0; }); maj(); });
    S.clic(function (k) { var v = k[0] === 'i' ? i : s; v[+k.slice(1)] ^= 1; maj(); });
    function chgt(v) { return v.reduce(function (n, q, t) { return n + (t && q !== v[t - 1] ? 1 : 0); }, 0); }
    function somme(v) { return v.reduce(function (x, y) { return x + y; }, 0); }
    function maj() {
      S.dessiner(); var o = sortie(), n = somme(s), a = chgt(i), b = chgt(o);
      info.innerHTML = 'La porte <i>s</i> est ouverte pendant ' + n + ' instant' + (n > 1 ? 's' : '') + ' sur 16. L\'entrée change ' + a + ' fois, la sortie ' + (b ? b + ' fois.' : 'ne bouge pas.');
      if (defi) defi();
    }
    maj();
    defi = O.defis(host, [
      ['Avec un seul instant d\'ouverture, attraper un 1 et le garder jusqu\'au bout.', function () { return somme(s) === 1 && sortie()[15] === 1; }],
      ['Faire bouger l\'entrée au moins cinq fois sans que la sortie bouge, alors que <i>s</i> s\'ouvre au moins trois fois.', function () { return chgt(i) >= 5 && !chgt(sortie()) && somme(s) >= 3; }, 'N\'ouvrez la porte que lorsque l\'entrée a la bonne valeur.'],
      ['Obtenir une sortie identique à l\'entrée, avec le moins d\'ouvertures possible.', function () { var o = sortie(), n = 0; i.forEach(function (v, t) { if (v !== (t ? i[t - 1] : 0)) n++; }); return n > 1 && o.join() === i.join() && somme(s) === n; }, 'Il suffit d\'ouvrir quand l\'entrée change.']
    ]);
  }

  /* ================================================================ LA RETENUE QUI COURT */
  function Cascade(host) {
    var a = 0x5B, b = 0x2E, r = 0, c = [], file = null, defi;
    function pas(c) { var n = [r]; for (var k = 0; k < 8; k++) { var x = a >> k & 1, y = b >> k & 1; n.push(x & y | c[k] & (x ^ y)); } return n; }
    function zero() { return [r, 0, 0, 0, 0, 0, 0, 0, 0]; }
    function stable() { var x = zero(), n = 0, y; while ((y = pas(x)).join() !== x.join()) { x = y; n++; } return { c: x, n: n }; }
    function somme(c) { var v = 0; for (var k = 0; k < 8; k++) v |= ((a >> k & 1) ^ (b >> k & 1) ^ c[k]) << k; return v; }
    var S = O.planche(host, [500, 204], 'Huit additionneurs en cascade : la retenue de chacun entre dans celui de gauche.', function () {
      var f = '', l = [], v = somme(c);
      function X(k) { return 428 - 50 * k; }
      for (var k = 0; k < 8; k++) {
        var x = X(k), va = a >> k & 1, vb = b >> k & 1;
        l.push(['M' + (x - 8) + ',32 V92', va, C.bleu], ['M' + (x + 8) + ',62 V92', vb, C.rose], ['M' + (x + (k ? 34 : 38)) + ',112 H' + (x + 16), c[k]], ['M' + x + ',132 V158', v >> k & 1, C.vert]);
        f += O.boite(x - 16, 92, 32, 40, { c: C.bleu, f: c[k] ? C.fO : C.fB }) + txt(x, 112, '+', { t: 18, c: C.bleu });
        f += bit(x - 8, 22, va, { cle: 'a' + k, nom: 'bit ' + k + ' de a', w: 20, c: C.bleu }) + bit(x + 8, 52, vb, { cle: 'b' + k, nom: 'bit ' + k + ' de b', w: 20, c: C.rose }) + bit(x, 169, v >> k & 1, { w: 22, c: C.vert }) + txt(x, 194, 1 << k, { t: 11, c: C.doux });
      }
      l.push(['M' + (X(7) - 16) + ',112 H46', c[8]]);
      f = O.fils(l) + f + bit(476, 112, r, { cle: 'r', nom: 'retenue entrante', w: 20 }) + bit(35, 112, c[8], { w: 22 });
      return f + txt(476, 90, 'entre', { t: 12, c: '#8A5208' }) + txt(35, 90, 'sort', { t: 12, c: '#8A5208' }) + txt(28, 22, it('a') + ' = ' + a, { t: 13, c: C.bleu }) + txt(28, 52, it('b') + ' = ' + b, { t: 13, c: C.rose }) + txt(32, 169, v, { t: 15, c: C.vert, g: 1 });
    }, 700);
    var info = T.infos(host, ['<b>Après 8 retards de porte</b>, la somme affichée est 000. Ce n\'est pas encore la bonne&nbsp;: la retenue n\'est pas arrivée au bout.']);
    var bt = T.boutons(T.commandes(host));
    D.bouton(bt, '▶ Voir courir la retenue', courir);
    D.bouton(bt, '255 + 1', function () { a = 255; b = 1; r = 0; courir(); });
    D.bouton(bt, 'Au hasard', function () { a = O.hasard(); b = O.hasard(); maj(); });
    S.clic(function (k) { if (k === 'r') r ^= 1; else if (k[0] === 'a') a ^= 1 << +k[1]; else b ^= 1 << +k[1]; maj(); });
    function courir() {
      clearTimeout(file); c = zero(); var n = 0;
      if (T.calme) { maj(); return; }
      (function suite() {
        S.dessiner(); var y = pas(c), fini = y.join() === c.join();
        info.innerHTML = fini ? bilan() : '<b>Après ' + n + ' retard' + (n > 1 ? 's' : '') + ' de porte</b>, la somme affichée est ' + somme(c) + '. Ce n\'est pas encore la bonne&nbsp;: la retenue n\'est pas arrivée au bout.';
        if (fini) { if (defi) defi(); return; }
        file = setTimeout(function () { c = y; n++; suite(); }, 750);
      })();
    }
    function bilan() { var t = a + b + r, n = stable().n; return a + ' + ' + b + (r ? ' + 1' : '') + ' = <b>' + t + '</b>' + (t > 255 ? '&nbsp;: il reste ' + (t & 255) + ' et une retenue' : '') + '. ' + (n ? 'Le résultat est sûr au bout de ' + n + ' retard' + (n > 1 ? 's' : '') + '.' : 'Aucune retenue, donc aucune attente.'); }
    function maj() { clearTimeout(file); c = stable().c; S.dessiner(); info.innerHTML = bilan(); if (defi) defi(); }
    maj();
    defi = O.defis(host, [
      ['Obtenir 255 sans la moindre retenue, avec deux nombres non nuls.', function () { return a && b && a + b === 255 && !r; }],
      ['Trouver une addition qui oblige à attendre huit retards.', function () { return stable().n === 8; }, 'La retenue doit naître tout à droite et trouver un seul 1 dans chaque colonne suivante.'],
      ['Faire disparaître le résultat&nbsp;: deux nombres non nuls dont la somme affichée est 0.', function () { return a && b && !somme(stable().c); }]
    ]);
  }

  /* ================================================================ SOUSTRAIRE EN ADDITIONNANT */
  function Soustraire(host) {
    var a = 60, b = 25, defi;
    var duo = el('div', 'dyn-duo'), g = el('div'), d = el('div'); g.style.flex = '1 1 15rem'; d.style.flex = '1 1 17rem'; duo.appendChild(g); duo.appendChild(d); host.appendChild(duo);
    var S = O.planche(g, [290, 268], 'Cadran de 256 positions : reculer de b ou avancer de 256 moins b mène au même endroit.', function () {
      var f = '<circle cx="145" cy="134" r="100" fill="none" stroke="' + C.gris + '" stroke-width="1.3" vector-effect="non-scaling-stroke"/>', v;
      function P(v, r) { var t = (v / 256 - 0.25) * 2 * Math.PI; return [145 + r * Math.cos(t), 134 + r * Math.sin(t)]; }
      function p(q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }
      function arc(de, n, r, coul) {
        if (!n) return ''; var s = '', m = Math.max(2, Math.ceil(Math.abs(n) / 3)), sg = n > 0 ? 1 : -1, bout = de + n - sg * Math.min(5, Math.abs(n) * 0.6);
        for (var k = 0; k <= m; k++) s += (k ? ' L' : 'M') + p(P(de + (bout - de) * k / m, r));
        return O.trait(s, coul, 2.3) + '<path d="M' + p(P(de + n, r)) + ' L' + p(P(bout - sg, r - 6)) + ' L' + p(P(bout - sg, r + 6)) + ' Z" fill="' + coul + '"/>';
      }
      for (v = 0; v < 256; v += 8) f += O.trait('M' + p(P(v, 100)) + ' L' + p(P(v, v % 32 ? 96 : 91)), C.gris, 1);
      for (v = 0; v < 256; v += 32) f += txt(P(v, 117)[0].toFixed(1), P(v, 117)[1].toFixed(1), v, { t: 12, c: C.doux });
      f += arc(a, -b, 82, C.rose) + arc(a, b ? 256 - b : 0, 62, C.vert);
      var A = P(a, 100), R = P(a - b, 100);
      f += '<circle cx="' + A[0] + '" cy="' + A[1] + '" r="6" fill="' + C.bleu + '"/><circle cx="' + R[0] + '" cy="' + R[1] + '" r="6" fill="' + C.ocre + '" stroke="#fff" stroke-width="1.5"/>';
      return f + txt(145, 112, 'reculer de ' + b, { t: 13, c: C.rose }) + txt(145, 134, 'ou', { t: 12, c: C.doux }) + txt(145, 156, 'avancer de ' + (b ? 256 - b : 0), { t: 13, c: C.vert });
    }, 330);
    var t = el('div', 'or-pose'); d.appendChild(t);
    var gr = T.grille(T.commandes(d));
    D.slider(gr, '<i>a</i>', 0, 255, 1, a, function (v) { return Math.round(v); }, function (v) { a = v; maj(); });
    D.slider(gr, '<i>b</i>', 0, 255, 1, b, function (v) { return Math.round(v); }, function (v) { b = v; maj(); });
    var info = T.infos(host, ['100 − 200 = −100. Le cadran a passé le zéro par la gauche et affiche <b>156</b>, qui vaut 256 − 100. La retenue 0 signale ce résultat négatif.']);
    function maj() {
      var n = ~b & 255, s = a + n + 1, v = s & 255, c = s >> 8;
      function li(nom, bits, dec, cl) { return '<span class="' + (cl || '') + '">' + nom + '</span><b class="' + (cl || '') + '">' + bits + '</b><i class="' + (cl || '') + '">' + dec + '</i>'; }
      t.innerHTML = li('<em>b</em>', O.bin(b), b) + li('NON <em>b</em>', O.bin(n), n) + li('<em>a</em>', O.bin(a), a) + li('et encore 1', O.bin(1), 1) + li('somme', '<s>' + c + '</s>&#8239;' + O.bin(v), v, 'total');
      S.dessiner();
      info.innerHTML = a + ' − ' + b + ' = ' + (a - b < 0 ? '−' + (b - a) : '<b>' + v + '</b>') + '. ' + (a < b ? 'Le cadran a passé le zéro par la gauche et affiche <b>' + v + '</b>, qui vaut 256 − ' + (b - a) + '. La retenue 0 signale ce résultat négatif.' : 'La retenue vaut 1&nbsp;: elle signale que <i>a</i> est au moins égal à <i>b</i>.');
      if (defi) defi();
    }
    maj();
    defi = O.defis(host, [
      ['Calculer 0 − 1, et découvrir l\'écriture de −1.', function () { return a === 0 && b === 1; }],
      ['Trouver un nombre non nul qui est son propre opposé.', function () { return a === 0 && b === 128; }, 'Partez de <i>a</i> = 0. Reculer ou avancer doit donner le même chemin.']
    ]);
  }

  /* ================================================================ UN ANNEAU DE NON */
  function Battement(host) {
    var n = 1, L = 2, v, retour, etat, reste, prog, tps, hist, defi, PORTE = 0.3, ctl = T.commandes(host);
    function dureeFil() { return 0.2 + 0.3 * L; }
    function periode() { return 2 * (n * PORTE + dureeFil()); }
    /* etat : numéro de la porte qui va basculer, 'fil' si le signal court sur le fil de retour, 'calme' si rien ne bouge */
    function raz() { v = []; retour = 0; for (var i = 0; i < n; i++) v[i] = 1 - (i ? v[i - 1] : 0); tps = 0; hist = [[0, v[n - 1]]]; if (v[n - 1] !== retour) partir(); else etat = 'calme'; }
    function partir() { etat = 'fil'; reste = dureeFil(); }
    function avancer(dt) {
      tps += dt; if (etat === 'calme') return; reste -= dt;
      if (reste > 0) return;
      if (etat === 'fil') { retour = v[n - 1]; etat = 0; reste = PORTE; return; }
      v[etat] = 1 - (etat ? v[etat - 1] : retour);
      if (etat < n - 1) { etat++; reste = PORTE; } else { hist.push([tps, v[n - 1]]); if (hist.length > 60) hist.shift(); partir(); }
    }
    T.choix(T.boutons(ctl), [1, 2, 3, 4, 5].map(function (k) { return [k, k + ' NON']; }), n, function (k) { n = k; raz(); maj(); });
    var S = O.planche(host, [500, 236], 'Des portes NON en ligne, dont la dernière est reliée à la première par un fil de retour ; dessous, le signal au cours du temps.', function () {
      var f = '', l = [], g = '', pasX = 320 / n, i, P = [[446, 46], [446, 112]], k;
      for (k = 0; k < L; k++) { var x = 420 - 340 / L * (k + 0.25), w = 340 / L * 0.42; P.push([x, 112], [x, 82], [x - w, 82], [x - w, 112]); }
      P.push([54, 112], [54, 46]);
      function gx(i) { return 90 + pasX * (i + 0.5) - 18; }
      for (i = 0; i < n; i++) { g += O.porte('NON', gx(i), 46, 0.7, { c: C.ocre, f: etat === i ? C.fO : '#fff', vif: etat === i }); if (i) l.push(['M' + (gx(i - 1) + 40) + ',46 H' + (gx(i) + 3), v[i - 1]]); }
      l.push(['M54,46 H' + (gx(0) + 3), retour], ['M' + (gx(n - 1) + 40) + ',46 H446', v[n - 1]]);
      function chemin(q) { return 'M' + q.map(function (z) { return z[0].toFixed(1) + ',' + z[1].toFixed(1); }).join(' L'); }
      if (etat === 'fil') {
        var tot = 0, d = [], a, avant = [P[0]], but, m;
        for (k = 1; k < P.length; k++) { d[k] = Math.abs(P[k][0] - P[k - 1][0]) + Math.abs(P[k][1] - P[k - 1][1]); tot += d[k]; }
        but = tot * (1 - Math.max(0, reste) / dureeFil()); k = 1;
        while (k < P.length - 1 && but > d[k]) { but -= d[k]; avant.push(P[k]); k++; }
        a = Math.min(1, but / d[k]); m = [P[k - 1][0] + a * (P[k][0] - P[k - 1][0]), P[k - 1][1] + a * (P[k][1] - P[k - 1][1])]; avant.push(m);
        l.push([chemin(avant), v[n - 1]], [chemin([m].concat(P.slice(k))), retour]); g += '<circle cx="' + m[0].toFixed(1) + '" cy="' + m[1].toFixed(1) + '" r="5" fill="' + C.rose + '"/>';
      } else l.push([chemin(P), retour]);
      f = O.fils(l) + O.noeud(446, 46, v[n - 1]) + g + bit(470, 46, v[n - 1], { w: 22 }) + O.trait('M446,46 H459', v[n - 1] ? C.ocre : C.gris, v[n - 1] ? 2.1 : 1.25);
      /* signal de sortie, les huit dernières secondes */
      var X1 = 482, E = 54, t0 = tps - 8, s = '', y0 = 212, pre = null;
      hist.forEach(function (h) { var x = Math.max(X1 - 8 * E, X1 - (tps - h[0]) * E).toFixed(1), y = y0 - (h[1] ? 34 : 0); if (h[0] < t0) { pre = y; return; } if (!s) s = pre === null ? 'M' + x + ',' + y : 'M' + (X1 - 8 * E) + ',' + pre + ' H' + x + ' V' + y; else s += ' H' + x + ' V' + y; });
      if (!s) s = 'M' + (X1 - 8 * E) + ',' + pre;
      f += O.trait('M' + (X1 - 8 * E) + ',' + y0 + ' H' + X1, C.pale, 1) + O.trait(s + ' H' + X1, C.ocre, 2.4);
      return f + txt(26, 195, 'sortie', { t: 13, c: '#8A5208' }) + txt(250, 228, 'temps', { t: 12, c: C.doux }) + txt(250, 128, 'fil de retour', { t: 12, c: C.doux });
    }, 680);
    var info = T.infos(host, ['<b>L\'anneau est figé.</b> Après un tour, le signal revient tel qu\'il était parti&nbsp;: la boucle est d\'accord avec elle-même. Elle ne bat pas, elle se souvient.']);
    var bt = T.boutons(ctl), an = T.animer(host, function (dt) { avancer(dt); S.dessiner(); }, bt);
    D.slider(T.grille(ctl), 'longueur du fil', 0, 6, 1, L, function (x) { return Math.round(x) ? '+ ' + Math.round(x) : 'court'; }, function (x) { L = x; raz(); maj(); });
    function maj() {
      S.dessiner();
      info.innerHTML = etat === 'calme' ? '<b>L\'anneau est figé.</b> Après un tour, le signal revient tel qu\'il était parti&nbsp;: la boucle est d\'accord avec elle-même. Elle ne bat pas, elle se souvient.'
        : '<b>L\'anneau bat</b>, une fois toutes les ' + periode().toFixed(1).replace('.', ',') + ' secondes. À chaque tour, le signal revient inversé, et tout est à refaire.';
      if (defi) defi();
    }
    raz(); maj();
    defi = O.defis(host, [
      ['Trouver un anneau qui ne bat pas.', function () { return n % 2 === 0; }, 'Que fait un NON suivi d\'un autre NON&nbsp;?'],
      ['Trouver le battement le plus rapide.', function () { return n === 1 && L === 0; }],
      ['Trouver le plus lent.', function () { return n === 5 && L === 6; }]
    ]);
  }

  /* ================================================================ UN OCTET, CINQ LECTURES */
  function Lectures(host) {
    var v = 0x86, defi, oc = O.octet(O.octets(host), 'octet', v, function (x) { v = x; maj(); }), box = el('div', 'or-lect'); host.appendChild(box);
    var bt = T.boutons(T.commandes(host));
    [['Au hasard', null], ['«&#8239;A&#8239;»', 65], ['255', 255]].forEach(function (q) { D.bouton(bt, q[0], function () { v = q[1] === null ? O.hasard() : q[1]; oc.set(v); maj(); }); });
    function carte(t, x, c) { return '<div style="border-color:' + c + '"><span style="color:' + c + '">' + t + '</span><b>' + x + '</b></div>'; }
    function maj() {
      var car = v < 32 || v === 127 ? 'signe invisible' : v > 127 ? 'hors du code' : v === 32 ? 'espace' : '«&#8239;' + String.fromCharCode(v).replace('&', '&amp;').replace('<', '&lt;') + '&#8239;»', p = '';
      for (var k = 7; k >= 0; k--) p += '<i class="' + (v >> k & 1 ? 'un' : '') + '"></i>';
      box.innerHTML = carte('un nombre', v, C.bleu) + carte('un nombre relatif', v > 127 ? '−' + (256 - v) : v, C.violet) + carte('un caractère ASCII', car, C.rose) + carte('huit points', '<span class="or-pts">' + p + '</span>', C.vert) + carte('une instruction', O.lisible(v).replace('adresse', '…'), '#8A5208');
      if (defi) defi();
    }
    maj();
    defi = O.defis(host, [
      ['Trouver l\'octet qui veut dire à la fois «&nbsp;?&nbsp;» et «&nbsp;saute à l\'adresse contenue dans un registre&nbsp;».', function () { return v === 63; }, 'JMPR commence par 0011.'],
      ['Trouver −1. Quelle instruction est-ce&nbsp;?', function () { return v === 255; }],
      ['Trouver l\'instruction qui double R0. Quel nombre est-ce&nbsp;?', function () { return v === 0x80 || v === 0xA0; }, 'Il y en a deux&nbsp;: SHL R0, ou R0 ajouté à lui-même.']
    ]);
  }

  /* ================================================================ LE SAUT CONDITIONNEL */
  function Saut(host) {
    var m = 4, op = 7, a = 40, b = 25, defi, NOM = ['C', 'A', 'E', 'Z'];
    function F() { return O.calcul(op, a, b, 0); }
    function saute() { var q = F(); return NOM.some(function (n, k) { return m >> (3 - k) & 1 && q[n]; }) ? 1 : 0; }
    var ctl = T.commandes(host);
    T.choix(T.boutons(ctl), [[7, 'CMP <i>a</i>, <i>b</i>'], [0, 'ADD <i>a</i>, <i>b</i>'], [6, 'XOR <i>a</i>, <i>b</i>']], op, function (k) { op = k; maj(); });
    var S = O.planche(host, [500, 216], 'Quatre portes ET comparent les bits de l\'instruction aux drapeaux ; une porte OU décide du saut.', function () {
      var q = F(), l = [], f = '', j = saute();
      NOM.forEach(function (n, k) {
        var y = 52 + 44 * k, i = m >> (3 - k) & 1, d = q[n], w = i & d;
        l.push(['M74,' + (y - 8) + ' H192', i], ['M140,' + (y + 8) + ' H192', d, C.rose], ['M232,' + y + ' H306', w]);
        f += bit(64, y - 8, i, { cle: 'm' + k, nom: 'bit ' + n + ' de l\'instruction', w: 22 }) + bit(130, y + 8, d, { w: 22, c: C.rose }) + txt(36, y - 8, n, { t: 15, g: 1, c: i ? '#8A5208' : C.doux }) + O.porte('ET', 192, y, 0.8, { f: w ? C.fO : C.fB });
      });
      l.push(['M366,118 H396', j]);
      f = O.fils(l) + '<path d="M290,34 H306 Q346,44 368,118 Q346,192 306,202 H290 Q314,118 290,34 Z" fill="' + (j ? C.fO : C.fB) + '" stroke="' + C.bleu + '" stroke-width="1.5" vector-effect="non-scaling-stroke"/>' + f;
      f += O.boite(396, 92, 100, 52, { c: j ? C.ocre : C.gris, f: j ? C.ocre : '#fff', r: 9 }) + txt(446, 118, j ? 'saut' : 'pas de saut', { t: 15, g: 1, c: j ? '#fff' : C.doux });
      return f + txt(64, 14, 'instruction', { t: 13, c: '#8A5208' }) + txt(152, 14, 'drapeaux', { t: 13, c: C.rose });
    }, 660);
    var info = T.infos(host, ['<b>JCAEZ</b> saute si la retenue est levée, si <i>a</i> &gt; <i>b</i>, si <i>a</i> = <i>b</i> ou si le résultat est nul. Ici, <i>a</i> = 000 et <i>b</i> = 000&nbsp;: le programme continue tout droit.']);
    var gr = T.grille(ctl);
    D.slider(gr, '<i>a</i>', 0, 255, 1, a, function (v) { return Math.round(v); }, function (v) { a = v; maj(); });
    D.slider(gr, '<i>b</i>', 0, 255, 1, b, function (v) { return Math.round(v); }, function (v) { b = v; maj(); });
    S.clic(function (k) { m ^= 1 << (3 - +k[1]); maj(); });
    function maj() {
      S.dessiner();
      var dit = ['la retenue est levée', '<i>a</i> &gt; <i>b</i>', '<i>a</i> = <i>b</i>', 'le résultat est nul'].filter(function (x, k) { return m >> (3 - k) & 1; }), n = 'J' + NOM.filter(function (x, k) { return m >> (3 - k) & 1; }).join('');
      info.innerHTML = m ? '<b>' + n + '</b> saute si ' + dit.map(function (x, k) { return (k ? k === dit.length - 1 ? ' ou si ' : ', si ' : '') + x; }).join('') + '. Ici, <i>a</i> = ' + a + ' et <i>b</i> = ' + b + '&nbsp;: ' + (saute() ? 'le programme saute.' : 'le programme continue tout droit.') : '<b>Aucun drapeau n\'est surveillé.</b> L\'instruction occupe deux octets et ne fait rien.';
      if (defi) defi();
    }
    maj();
    defi = O.defis(host, [
      ['Après CMP, sauter si <i>a</i> ≥ <i>b</i>, et seulement alors.', function () { return op === 7 && m === 6; }],
      ['Détecter une addition qui dépasse 255, et sauter.', function () { return op === 0 && m === 8 && saute(); }],
      ['Trouver, après CMP, un drapeau toujours levé.', function () { return op === 7 && m === 1; }, 'CMP ne laisse sortir aucun octet&nbsp;: les huit fils du résultat sont à 0.']
    ]);
  }

  T.poser({ 'or-traces': Traces, 'or-cascade': Cascade, 'or-soustraire': Soustraire, 'or-battement': Battement, 'or-lectures': Lectures, 'or-saut': Saut });
})();
