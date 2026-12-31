/* Page « Ordinateur », deuxième partie : l'unité arithmétique et logique.
     <div class="or-decaleur"></div>      décalages à gauche et à droite
     <div class="or-huit"></div>          NON, ET, OU, XOR sur huit bits, et les lettres
     <div class="or-additionneur"></div>  additionneur à trois bits, porte par porte
     <div class="or-comparateur"></div>   comparateur en cascade, et le détail d'un étage
     <div class="or-ual"></div>           les sept outils, le décodeur et les quatre drapeaux
     <div class="or-bus1"></div>          la pièce qui remplace un octet par le nombre 1
   Nécessite dynsys.js, tqc/commun.js et ordinateur/outils.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, O = window.Ord;
  if (!O) return;
  var C = O.C, txt = O.txt, bit = O.bit;
  function it(s) { return '<tspan font-style="italic">' + s + '</tspan>'; }

  /* le calcul lui-même, partagé avec la machine complète (Ord.calcul) */
  var NOMS = ['ADD', 'SHR', 'SHL', 'NOT', 'AND', 'OR', 'XOR', 'CMP'];
  function outils(a, b, r) {
    return [
      { v: (a + b + r) & 255, c: (a + b + r) >> 8 },
      { v: (a >> 1) | (r << 7), c: a & 1 },
      { v: ((a << 1) & 255) | r, c: a >> 7 },
      { v: ~a & 255, c: 0 }, { v: a & b, c: 0 }, { v: a | b, c: 0 }, { v: a ^ b, c: 0 }, { v: 0, c: 0 }
    ];
  }
  function calcul(op, a, b, r) {
    var o = outils(a, b, r)[op];
    return { v: o.v, C: o.c, A: a > b ? 1 : 0, E: a === b ? 1 : 0, Z: o.v === 0 ? 1 : 0 };
  }
  O.calcul = calcul; O.NOMS = NOMS;

  /* ================================================================ DÉCALEURS */
  function Decaleur(host) {
    var defi;
    var a = 0x44, sens = 'g', boucle = false, r = 0;
    T.choix(T.boutons(T.commandes(host)), [['g', '← À gauche (SHL)'], ['d', 'À droite (SHR) →']], sens, function (k) { sens = k; maj(); });
    function entre() { return boucle ? (sens === 'g' ? a >> 7 : a & 1) : r; }
    function sort() { return sens === 'g' ? a >> 7 : a & 1; }
    function res() { return calcul(sens === 'g' ? 2 : 1, a, 0, entre()).v; }
    var S = O.planche(host, [470, 186], 'Huit fils d\'entrée, en haut, reliés aux huit fils de sortie, en bas, avec un rang de décalage.', function () {
      var l = [], f = '', v = res(), g = sens === 'g', re = entre(), so = sort();
      function X(b) { return 95 + 40 * (7 - b); }
      for (var b = 7; b >= 0; b--) {
        var va = a >> b & 1, cible = g ? b + 1 : b - 1, h = 66 + 0 * b;
        if (cible >= 0 && cible < 8) l.push(['M' + X(b) + ',42 V' + h + ' L' + X(cible) + ',118 V144', va]);
        f += bit(X(b), 30, va, { cle: 'a' + b, nom: 'entrée de poids ' + (1 << b), w: 24 }) + bit(X(b), 156, v >> b & 1, { w: 24, c: C.vert }) + txt(X(b), 8, 1 << b, { t: 11.5, c: C.doux }) + txt(X(b), 178, 1 << b, { t: 11.5, c: C.doux });
      }
      if (g) l.push(['M' + X(7) + ',42 V66 L55,92 H28', so, C.rose], ['M442,92 H415 L' + X(0) + ',118 V144', re, C.rose]);
      else l.push(['M' + X(0) + ',42 V66 L415,92 H442', so, C.rose], ['M28,92 H55 L' + X(7) + ',118 V144', re, C.rose]);
      var xs = g ? 22 : 448, xe = g ? 448 : 22;
      if (boucle) l.push(['M' + xs + ',104 V184 H' + xe + ' V104', so, C.rose]);
      f = O.fils(l) + f + bit(xs, 92, so, { w: 24, c: C.rose }) + (boucle ? bit(xe, 92, re, { w: 24, c: C.rose }) : bit(xe, 92, re, { cle: 'r', nom: 'bit entrant', w: 24, c: C.rose }));
      return f + txt(xs, 70, 'sort', { t: 13, c: C.rose }) + txt(xe, 70, 'entre', { t: 13, c: C.rose });
    }, 640);
    S.H += 6; S.svg.setAttribute('viewBox', '0 0 470 192');
    var bt = T.boutons(T.commandes(host));
    var bb = D.bouton(bt, 'Relier la sortie à l\'entrée', function () { boucle = !boucle; bb.setAttribute('aria-pressed', boucle); maj(); }); bb.setAttribute('aria-pressed', false);
    D.bouton(bt, 'Décaler encore', function () { a = res(); maj(); });
    var info = T.infos(host, ['0000&#8239;0000 → 0000&#8239;0000. En décimal, 000 devient <b>000</b>&nbsp;: c\'est le double.<br>Le bit sorti vaut 128, trop grand pour l\'octet.']);
    S.clic(function (k) { if (k === 'r') r ^= 1; else a ^= 1 << +k[1]; maj(); });
    function maj() { if (defi) defi();
      S.dessiner(); var v = res(), re = entre(), so = sort(), m;
      if (sens === 'g') m = re && so ? 'Le 1 perdu à gauche est revenu par la droite&nbsp;: l\'octet tourne en rond.' : so ? 'Un 1 est sorti par la gauche&nbsp;: le double, ' + 2 * a + ', ne tient pas sur huit bits.' : re ? 'C\'est le double, plus le bit entrant.' : 'C\'est le double.';
      else m = re && so ? 'Le 1 perdu à droite est revenu par la gauche&nbsp;: l\'octet tourne en rond.' : re ? 'C\'est la moitié, plus 128, apporté par le bit entrant.' : so ? 'C\'est la moitié&nbsp;; le bit sorti est le reste de la division par 2.' : 'C\'est la moitié.';
      info.innerHTML = O.bin(a) + ' → <b>' + O.bin(v) + '</b>. En décimal, ' + a + ' devient <b>' + v + '</b>.<br>' + m;
    }
    maj();
    defi = O.defis(host, [
      ['Trouver un nombre dont le double ne tient plus sur huit bits.', function () { return sens === 'g' && a > 127; }],
      ['Transformer 1 en 128 en un seul décalage.', function () { return sens === 'd' && a === 1 && entre() === 1; }, 'Reliez la sortie à l\'entrée.']
    ]);
  }

  /* ================================================================ HUIT PORTES CÔTE À CÔTE */
  function Huit(host) {
    var defi;
    var a = 0x65, b = 0xDF, op = 4;
    var bo = T.choix(T.boutons(T.commandes(host)), [[3, 'NON'], [4, 'ET'], [5, 'OU'], [6, 'XOR']], op, function (k) { op = k; maj(); });
    function lettre(v) { return v > 32 && v < 127 ? '«&#8239;' + String.fromCharCode(v).replace('&', '&amp;').replace('<', '&lt;') + '&#8239;»' : ''; }
    var S = O.planche(host, [470, 184], 'Huit portes identiques, une par rang ; chacune combine un bit de a et un bit de b.', function () {
      var f = '', l = [], v = calcul(op, a, b, 0).v, type = { 3: 'NON', 4: 'ET', 5: 'OU', 6: 'XOR' }[op], seul = op === 3;
      for (var k = 0; k < 8; k++) {
        var x = 66 + 43 * k, q = 7 - k, va = a >> q & 1, vb = b >> q & 1, vc = v >> q & 1, dx = seul ? 0 : 7.5;
        l.push(['M' + (x - dx) + ',34 V' + (seul ? 94 : 92), va]);
        if (!seul) l.push(['M' + (x + dx) + ',70 V92', vb]);
        l.push(['M' + x + ',' + (seul ? 130 : 128) + ' V148', vc]);
        f += O.porte(type, x, 91, seul ? 0.7 : 0.75, { bas: 1 });
        f += bit(x - dx, 24, va, { cle: 'a' + q, nom: 'bit ' + q + ' de a', w: 20, c: C.bleu }) + (seul ? '' : bit(x + dx, 60, vb, { cle: 'b' + q, nom: 'bit ' + q + ' de b', w: 20, c: C.rose })) + bit(x, 160, vc, { w: 22, c: C.vert });
      }
      f = O.fils(l) + f + txt(22, 24, it('a'), { t: 16, c: C.bleu }) + (seul ? '' : txt(22, 60, it('b'), { t: 16, c: C.rose })) + txt(22, 160, it('c'), { t: 16, c: C.vert });
      return f + txt(432, 24, lettre(a) || a, { t: 15, c: C.bleu }) + (seul ? '' : txt(432, 60, b, { t: 14, c: C.rose })) + txt(432, 160, lettre(v) || v, { t: 15, c: C.vert, g: 1 });
    }, 660);
    var bt = T.boutons(T.commandes(host));
    function regler(o, x, y) { op = o; a = x; b = y; bo.forEach(function (q, i) { q.setAttribute('aria-pressed', i + 3 === o); }); maj(); }
    function au(d) { return d + Math.floor(26 * Math.random()); }
    D.bouton(bt, 'Minuscule → majuscule', function () { regler(4, au(97), 0xDF); });
    D.bouton(bt, 'Majuscule → minuscule', function () { regler(5, au(65), 0x20); });
    D.bouton(bt, 'Identiques&nbsp;?', function () { var x = au(97); regler(6, x, x); });
    S.clic(function (k) { if (k[0] === 'a') a ^= 1 << +k[1]; else b ^= 1 << +k[1]; maj(); });
    var info = T.infos(host, ['<b>ET</b>&nbsp;: là où <i>b</i> vaut 0, la sortie est forcée à 0&nbsp;; ailleurs, <i>a</i> passe sans changement. Le masque 1101&#8239;1111 éteint le bit de poids 32, celui des minuscules.']);
    function maj() { if (defi) defi();
      S.dessiner(); var v = calcul(op, a, b, 0).v;
      info.innerHTML = op === 3 ? '<b>NON</b>&nbsp;: chaque bit est inversé. ' + a + ' devient ' + v + ', et leur somme fait toujours 255.'
        : op === 4 ? '<b>ET</b>&nbsp;: là où <i>b</i> vaut 0, la sortie est forcée à 0&nbsp;; ailleurs, <i>a</i> passe sans changement.' + (b === 0xDF ? ' Le masque 1101&#8239;1111 éteint le bit de poids 32, celui des minuscules.' : '')
          : op === 5 ? '<b>OU</b>&nbsp;: là où <i>b</i> vaut 1, la sortie est forcée à 1&nbsp;; ailleurs, <i>a</i> passe sans changement.' + (b === 0x20 ? ' Le masque 0010&#8239;0000 allume le bit des minuscules.' : '')
            : '<b>XOR</b>&nbsp;: la sortie signale les différences. ' + (v ? 'Ici, <i>a</i> et <i>b</i> ne sont pas égaux.' : 'Rien que des 0&nbsp;: les deux octets sont identiques.');
    }
    maj();
    defi = O.defis(host, [
      ['Garder les quatre bits de droite de <i>a</i> et effacer les autres, quel que soit <i>a</i>.', function () { return op === 4 && b === 15; }],
      ['Inverser tous les bits de <i>a</i> sans utiliser NON.', function () { return op === 6 && b === 255; }, 'Le XOR inverse un bit quand l\'autre vaut 1.']
    ]);
  }

  /* ================================================================ ADDITIONNEUR À TROIS BITS */
  function Additionneur(host) {
    var defi, vus = { 7: 1 };
    var a = 1, b = 1, r = 1;
    var S = O.planche(host, [500, 232], 'Deux portes XOR donnent le chiffre ; deux portes ET et une porte OU donnent la retenue.', function () {
      var x = a ^ b, c = x ^ r, e1 = r & x, e2 = a & b, rr = e1 | e2;
      var f = O.fils([
        ['M40,40 H122', a], ['M86,40 V180 H236', a], ['M40,60 H122', b], ['M64,60 V200 H236', b],
        ['M172,50 H312', x], ['M192,50 V140 H236', x], ['M40,100 H212', r], ['M212,100 V70 H312', r], ['M212,100 V120 H236', r],
        ['M286,130 H314 V152 H340', e1], ['M286,190 H314 V172 H340', e2], ['M360,60 H446', c], ['M388,162 H446', rr]
      ]) + O.noeud(86, 40, a) + O.noeud(64, 60, b) + O.noeud(192, 50, x) + O.noeud(212, 100, r);
      f += O.porte('XOR', 120, 50, 1, {}) + O.porte('XOR', 310, 60, 1, {}) + O.porte('ET', 236, 130, 1, {}) + O.porte('ET', 236, 190, 1, {}) + O.porte('OU', 338, 162, 1, {});
      f += bit(30, 38, a, { cle: 'a', nom: 'a', w: 22, c: C.bleu }) + bit(30, 63, b, { cle: 'b', nom: 'b', w: 22, c: C.rose }) + bit(30, 100, r, { cle: 'r', nom: 'retenue entrante', w: 22 }) + bit(456, 60, c, { w: 24, c: C.vert }) + bit(456, 162, rr, { w: 24 });
      return f + txt(10, 38, it('a'), { t: 15, c: C.bleu }) + txt(10, 63, it('b'), { t: 15, c: C.rose }) + txt(30, 122, 'retenue', { t: 12.5, c: '#8A5208' }) + txt(456, 36, 'chiffre', { t: 12.5, c: C.vert }) + txt(456, 186, 'retenue', { t: 12.5, c: '#8A5208' });
    }, 660);
    var info = T.infos(host, ['1 + 1 + 1 = <b>11</b> en binaire, c\'est-à-dire 3&nbsp;: chiffre 1, retenue 1.']);
    S.clic(function (k) { if (k === 'a') a ^= 1; else if (k === 'b') b ^= 1; else r ^= 1; maj(); });
    function maj() { if (defi) defi(); S.dessiner(); var n = a + b + r; info.innerHTML = a + ' + ' + b + ' + ' + r + ' = <b>' + (n >> 1) + (n & 1) + '</b> en binaire, c\'est-à-dire ' + n + '&nbsp;: chiffre ' + (n & 1) + ', retenue ' + (n >> 1) + '.'; }
    maj();
    defi = O.defis(host, [
      ['Obtenir le chiffre 0 avec une retenue de 1.', function () { return a + b + r === 2; }],
      ['Passer en revue les huit cas possibles.', function () { vus[4 * a + 2 * b + r] = 1; return Object.keys(vus).length === 8; }]
    ]);
  }

  /* ================================================================ COMPARATEUR */
  function Comparateur(host) {
    var defi;
    var a = 0x55, b = 0x4B, sel = 3;                        // sel : rang en partant du poids fort
    function etats() { var E = [1], G = [0]; for (var k = 0; k < 8; k++) { var x = a >> (7 - k) & 1, y = b >> (7 - k) & 1, d = x ^ y; G.push(G[k] | (E[k] & x & d)); E.push(E[k] & (1 - d)); } return { E: E, G: G }; }
    var S = O.planche(host, [500, 168], 'Huit étages en cascade, du bit de poids fort au bit de poids faible.', function () {
      var q = etats(), f = '', l = [], s = '';
      for (var k = 0; k < 8; k++) {
        var x = 72 + 49 * k, va = a >> (7 - k) & 1, vb = b >> (7 - k) & 1;
        l.push(['M' + (x - 8) + ',32 V86', va], ['M' + (x + 8) + ',62 V86', vb], ['M' + (x - 32) + ',102 H' + (x - 17), q.E[k], C.vert], ['M' + (x - 32) + ',124 H' + (x - 17), q.G[k], C.rouge]);
        s += O.touche('s' + k, 'voir l\'étage ' + (k + 1), O.boite(x - 17, 86, 34, 54, { f: k === sel ? C.fO : C.fB, c: k === sel ? C.ocre : C.bleu, ep: k === sel ? 2.2 : 1.4 }) + txt(x, 102, '=', { t: 15, c: q.E[k + 1] ? C.vert : C.gris, g: q.E[k + 1] }) + txt(x, 124, '&gt;', { t: 15, c: q.G[k + 1] ? C.rouge : C.gris, g: q.G[k + 1] }));
        s += bit(x - 8, 22, va, { cle: 'a' + (7 - k), nom: 'bit de a', w: 20, c: C.bleu }) + bit(x + 8, 52, vb, { cle: 'b' + (7 - k), nom: 'bit de b', w: 20, c: C.rose });
      }
      l.push(['M432,102 H452', q.E[8], C.vert], ['M432,124 H452', q.G[8], C.rouge]);
      f = O.fils(l) + s + bit(30, 102, 1, { w: 20, c: C.vert }) + bit(30, 124, 0, { w: 20, c: C.rouge }) + bit(463, 102, q.E[8], { w: 22, c: C.vert }) + bit(463, 126, q.G[8], { w: 22, c: C.rouge });
      return f + txt(26, 22, it('a') + ' = ' + a, { t: 14, c: C.bleu }) + txt(26, 52, it('b') + ' = ' + b, { t: 14, c: C.rose }) + txt(463, 80, it('a') + ' = ' + it('b'), { t: 13, c: C.vert }) + txt(463, 149, it('a') + ' &gt; ' + it('b'), { t: 13, c: C.rouge });
    });
    var S2 = O.planche(host, [500, 236], 'Détail d\'un étage : un XOR repère la différence, les portes ET et OU mettent à jour les deux réponses.', function () {
      var q = etats(), k = sel, x = a >> (7 - k) & 1, y = b >> (7 - k) & 1, d = x ^ y, e = q.E[k], g = q.G[k], nd = 1 - d, e3 = e & x & d;
      var f = O.fils([
        ['M52,30 H342', e, C.vert], ['M294,30 V124 H342', e, C.vert], ['M52,140 H116', x], ['M84,140 V184 H280 V152 H342', x], ['M52,160 H116', y],
        ['M164,150 H262 V138 H342', d], ['M190,150 V96 H218', d], ['M258,96 H316 V50 H342', nd],
        ['M392,40 H452', q.E[k + 1], C.vert], ['M392,138 H406 V194 H416', e3], ['M52,214 H416', g, C.rouge], ['M438,204 H456', q.G[k + 1], C.rouge]
      ]) + O.noeud(294, 30, e, C.vert) + O.noeud(84, 140, x) + O.noeud(190, 150, d);
      f += O.porte('XOR', 114, 150, 1, {}) + O.porte('NON', 216, 96, 0.72, { c: C.ocre, f: '#fff' }) + O.porte('ET', 342, 40, 1, {}) + O.porte('ET', 342, 138, 1, {}) + O.porte('OU', 400, 204, 0.9, {});
      f += bit(42, 30, e, { w: 20, c: C.vert }) + bit(42, 138, x, { cle: 'x', nom: 'bit de a', w: 20, c: C.bleu }) + bit(42, 162, y, { cle: 'y', nom: 'bit de b', w: 20, c: C.rose }) + bit(42, 214, g, { w: 20, c: C.rouge }) + bit(463, 40, q.E[k + 1], { w: 22, c: C.vert }) + bit(466, 204, q.G[k + 1], { w: 22, c: C.rouge });
      return f + txt(54, 12, 'égaux jusqu\'ici', { t: 13, c: C.vert }) + txt(18, 138, it('a'), { t: 15, c: C.bleu }) + txt(18, 162, it('b'), { t: 15, c: C.rose }) + txt(64, 193, it('a') + ' plus grand', { t: 13, c: C.rouge }) + txt(212, 140, 'différents', { t: 12.5, c: C.doux }) + txt(442, 12, 'étage ' + (k + 1) + ' sur 8', { t: 13, c: '#8A5208', g: 1 });
    });
    var bt = T.boutons(T.commandes(host));
    D.bouton(bt, '◀', function () { sel = (sel + 7) % 8; maj(); }).setAttribute('aria-label', 'étage précédent');
    D.bouton(bt, 'Étage suivant ▶', function () { sel = (sel + 1) % 8; maj(); });
    D.bouton(bt, 'Deux octets au hasard', function () { a = O.hasard(); b = Math.random() < 0.5 ? O.hasard() : a ^ (1 << Math.floor(5 * Math.random())); sel = 0; maj(); });
    D.bouton(bt, '<i>a</i> = <i>b</i>', function () { b = a; maj(); });
    var info = T.infos(host, ['Étage 8, <i>a</i> = 1 et <i>b</i> = 0&nbsp;: première différence, et c\'est <i>a</i> qui a le 1. Il est le plus grand. La réponse est tombée, les étages suivants ne feront que la transmettre.']);
    S.clic(function (c) { if (c[0] === 's') sel = +c[1]; else if (c[0] === 'a') { a ^= 1 << +c[1]; sel = 7 - +c[1]; } else { b ^= 1 << +c[1]; sel = 7 - +c[1]; } maj(); });
    S2.clic(function (c) { if (c === 'x') a ^= 1 << (7 - sel); else b ^= 1 << (7 - sel); maj(); });
    function maj() { if (defi) defi();
      S.dessiner(); S2.dessiner();
      var q = etats(), x = a >> (7 - sel) & 1, y = b >> (7 - sel) & 1;
      info.innerHTML = 'Étage ' + (sel + 1) + ', <i>a</i> = ' + x + ' et <i>b</i> = ' + y + '&nbsp;: '
        + (!q.E[sel] ? 'la réponse est déjà tombée plus haut, cet étage la transmet sans la toucher.' : x === y ? 'toujours pas de différence. On passe la question à l\'étage suivant.'
          : x ? 'première différence, et c\'est <i>a</i> qui a le 1. Il est le plus grand.' : 'première différence, et c\'est <i>b</i> qui a le 1. Ils ne sont pas égaux, et <i>a</i> n\'est pas le plus grand.');
    }
    maj();
    defi = O.defis(host, [
      ['Retarder la réponse jusqu\'au dernier étage.', function () { return (a ^ b) === 1; }, 'Tous les bits doivent être égaux, sauf le dernier.'],
      ['Rendre <i>a</i> plus grand que <i>b</i>, alors que <i>b</i> a davantage de 1.', function () { function n(x) { return O.bin(x).split('1').length; } return a > b && n(b) > n(a); }]
    ]);
  }

  /* ================================================================ L'UAL AU COMPLET */
  function Ual(host) {
    var defi;
    var a = 47, b = 46, r = 0, op = 0;
    var TEINTE = ['#4F5DB8', '#B01E5E', '#0B7078', '#C2770B', '#3F7F33', '#1F78B4', '#C93A78'];
    var g = O.octets(host), oa = O.octet(g, '<i>a</i>', a, function (v) { a = v; maj(); }, C.bleu), ob = O.octet(g, '<i>b</i>', b, function (v) { b = v; maj(); }, C.rose);
    var bo = T.choix(T.boutons(T.commandes(host)), NOMS.map(function (n, k) { return [k, n]; }), op, function (k) { op = k; maj(); });
    var S = O.planche(host, [520, 428], 'Les sept outils calculent en même temps ; un décodeur choisit celui dont le résultat atteint le bus c.', function () {
      var res = outils(a, b, r), o = calcul(op, a, b, r), f = '', l = [], nd = O.noeud(137, 92, r) + O.noeud(137, 138, r), y, k, YD = 372;
      f += O.boite(74, 8, 366, 398, { f: '#FBFCFE', c: C.rose, tirets: '5 4', r: 10 });
      f += O.bus('M26,27 H96 V' + (34 + 46 * 6 - 7), 1, C.bleu) + O.bus('M26,42 H118 V' + (34 + 46 * 6 + 8), 1, C.rose);
      f += O.bus('M392,34 V310', op < 7) + O.bus('M392,172 H500', op < 7);
      for (k = 0; k < 7; k++) {
        y = 34 + 46 * k; var deux = k === 0 || k > 3, act = k === op;
        f += O.bus('M96,' + (y - (deux ? 7 : 0)) + ' H150', 1, C.bleu) + (deux ? O.bus('M118,' + (y + 8) + ' H150', 1, C.rose) : '') + O.bus('M232,' + y + ' H344', act) + O.bus('M368,' + y + ' H392', act);
      }
      for (k = 0; k < 7; k++) { y = 34 + 46 * k; var xr = 264 + 11 * k; l.push(['M' + xr + ',' + (YD - 14) + ' V' + (y + 19) + ' H356 V' + (y + 11), k === op]); }
      for (k = 0; k < 3; k++) l.push(['M50,' + (YD - 9 + 9 * k) + ' H250', op >> (2 - k) & 1]);
      l.push(['M440,60 H500', o.A], ['M440,84 H500', o.E], ['M440,108 H500', o.C], ['M440,196 H500', o.Z], ['M392,196 H440', o.Z], ['M36,400 H137 V46 H150', r], ['M137,92 H150', r], ['M137,138 H150', r]);
      f += O.fils(l) + nd;
      for (k = 0; k < 7; k++) {
        y = 34 + 46 * k; act = k === op;
        f += O.touche('o' + k, 'choisir ' + NOMS[k], O.boite(150, y - 16, 82, 32, { c: TEINTE[k], f: act ? TEINTE[k] : '#fff', r: 7, ep: act ? 2 : 1.4 }) + txt(172, y, NOMS[k], { t: 13, g: 1, c: act ? '#fff' : TEINTE[k] }) + txt(212, y, res[k].v, { t: 13.5, c: act ? '#fff' : C.doux }));
        f += O.boite(344, y - 11, 24, 22, { c: C.vert, f: act ? C.fO : C.fV }) + txt(356, y, 'E', { t: 12, c: C.vert });
      }
      f += O.boite(250, YD - 14, 92, 28, { c: C.ocre, f: '#FFF8EC' }) + txt(296, YD, 'décodeur', { t: 12.5, c: '#8A5208' });
      f += O.boite(14, YD - 15, 36, 30, { c: C.ocre, f: '#fff' }) + txt(32, YD, ('00' + op.toString(2)).slice(-3), { t: 14, g: 1, c: '#8A5208' }) + txt(32, YD - 26, 'op', { t: 13, c: C.doux });
      f += txt(8, 25, it('a'), { t: 15, c: C.bleu, a: 'start' }) + txt(8, 44, it('b'), { t: 15, c: C.rose, a: 'start' });
      return f + drapeau(60, 'A', o.A) + drapeau(84, 'E', o.E) + drapeau(108, 'C', o.C) + drapeau(196, 'Z', o.Z) + txt(478, 154, it('c') + ' = ' + o.v, { t: 15, g: 1, c: C.vert })
        + O.touche('r', 'retenue entrante, vaut ' + r, bit(26, 400, r, { w: 20 })) + txt(16, 420, 'retenue entrante', { t: 12, a: 'start', c: '#8A5208' });
    }, 700);
    function drapeau(y, n, v) { return O.boite(496, y - 10, 20, 20, { r: 5, c: C.rose, f: v ? C.rose : '#fff' }) + txt(506, y, n, { t: 13, g: 1, c: v ? '#fff' : C.rose }); }
    S.clic(function (c) { if (c === 'r') r ^= 1; else { op = +c[1]; bo.forEach(function (q, i) { q.setAttribute('aria-pressed', i === op); }); } maj(); });
    var DIT = [
      function () { return a + ' + ' + b + (r ? ' + 1' : '') + ' = <b>' + (a + b + r) + '</b>' + (a + b + r > 255 ? '&nbsp;: trop grand pour un octet. Il reste ' + ((a + b + r) & 255) + ', et le drapeau C se lève.' : '.'); },
      function () { return 'Décalage à droite&nbsp;: la moitié de ' + a + '. Le bit sorti va dans C.'; },
      function () { return 'Décalage à gauche&nbsp;: le double de ' + a + '. Le bit sorti va dans C.'; },
      function () { return 'Chaque bit de <i>a</i> est inversé.'; },
      function () { return 'ET bit à bit&nbsp;: on ne garde que les 1 communs.'; },
      function () { return 'OU bit à bit&nbsp;: on réunit les 1.'; },
      function () { return 'XOR bit à bit&nbsp;: on garde les différences.'; },
      function () { return 'La sortie 7 du décodeur n\'est reliée à rien&nbsp;: aucun octet ne sort. Seuls A et E comptent&nbsp;; ici, <i>a</i> ' + (a > b ? '&gt;' : a === b ? '=' : '&lt;') + ' <i>b</i>.'; }
    ];
    var info = T.infos(host, ['La sortie 7 du décodeur n\'est reliée à rien&nbsp;: aucun octet ne sort. Seuls A et E comptent&nbsp;; ici, <i>a</i> &gt; <i>b</i>.']);
    function maj() { if (defi) defi(); S.dessiner(); info.innerHTML = '<b>' + NOMS[op] + '</b>&nbsp;: ' + DIT[op](); }
    maj();
    defi = O.defis(host, [
      ['Lever C et Z ensemble&nbsp;: une somme de 256 exactement.', function () { return op === 0 && a + b + r === 256; }],
      ['Lever A et Z ensemble, sans utiliser CMP.', function () { return op !== 7 && calcul(op, a, b, r).A && calcul(op, a, b, r).Z; }, 'Essayez un ET entre deux octets qui n\'ont aucun 1 en commun.'],
      ['Trouver deux octets pour lesquels ADD, OR et XOR donnent le même résultat, non nul.', function () { return a && b && !r && !(a & b); }]
    ]);
  }

  /* ================================================================ BUS 1 */
  function Bus1(host) {
    var a = 0xB6, u = 0;
    var S = O.planche(host, [470, 176], 'Sept portes ET et une porte OU : quand la commande vaut 1, la sortie est le nombre 1.', function () {
      var f = '', l = [], nd = '';
      for (var k = 0; k < 8; k++) {
        var x = 40 + 44 * k, v = a >> (7 - k) & 1, der = k === 7, s = der ? v | u : v & (1 - u);
        l.push(['M' + (x + 7.5) + ',30 V96', v], ['M' + x + ',132 V148', s]);
        if (!der) { l.push(['M' + (x - 7.5) + ',58 V96', 1 - u]); nd += k ? O.noeud(x - 7.5, 58, 1 - u) : ''; }
        f += O.porte(der ? 'OU' : 'ET', x, 95, 0.75, { bas: 1 }) + bit(x + 7.5, 20, v, { cle: 'a' + (7 - k), nom: 'bit d\'entrée', w: 20 }) + bit(x, 159, s, { w: 21, c: C.vert });
      }
      l.push(['M32.5,58 H374', 1 - u], ['M414,58 H436', u], ['M426,58 V80 H340.5 V96', u]); nd += O.noeud(426, 58, u);
      return O.fils(l) + nd + f + '<g transform="rotate(180 394 58)">' + O.porte('NON', 372, 58, 0.72, { c: C.ocre, f: '#fff' }) + '</g>' + bit(446, 58, u, { cle: 'u', nom: 'commande bus 1', w: 22 }) + txt(446, 80, 'bus 1', { t: 12.5, c: '#8A5208' });
    }, 620);
    var info = T.infos(host, ['Commande à 1&nbsp;: quoi qu\'il arrive en entrée, il sort 0000&#8239;0001, le nombre 1.']);
    S.clic(function (c) { if (c === 'u') u ^= 1; else a ^= 1 << +c[1]; maj(); });
    function maj() { S.dessiner(); info.innerHTML = u ? 'Commande à 1&nbsp;: quoi qu\'il arrive en entrée, il sort 0000&#8239;0001, le <b>nombre 1</b>.' : 'Commande à 0&nbsp;: l\'octet traverse sans changer. Cliquez sur «&nbsp;bus 1&nbsp;».'; }
    maj();
  }

  T.poser({ 'or-decaleur': Decaleur, 'or-huit': Huit, 'or-additionneur': Additionneur, 'or-comparateur': Comparateur, 'or-ual': Ual, 'or-bus1': Bus1 });
})();
