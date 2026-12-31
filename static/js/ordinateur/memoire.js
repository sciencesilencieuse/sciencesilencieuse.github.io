/* Page « Ordinateur », première partie : la mémoire.
     <div class="or-memoire"></div>    un bit retenu par quatre NON-ET
     <div class="or-registre"></div>   octet, barrière et registre
     <div class="or-bus"></div>        cinq registres sur un même bus
     <div class="or-decodeur"></div>   décodeurs 2 x 4 et 3 x 8
     <div class="or-ram"></div>        RAM de 256 octets et l'une de ses intersections
   Nécessite dynsys.js, tqc/commun.js et ordinateur/outils.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, O = window.Ord;
  if (!O) return;
  var el = D.el, C = O.C, txt = O.txt, bit = O.bit;

  /* ================================================================ UN BIT DE MÉMOIRE */
  function Memoire(host) {
    var defi, zero = false;
    var V = { i: 0, s: 0, a: 1, b: 1, c: 0, o: 1 }, vif = null, minut = null;
    var S = O.planche(host, [470, 206], 'Quatre portes NON-ET ; les deux de droite sont rebouclées l\'une sur l\'autre et retiennent un bit.', function () {
      var f = O.fils([
        ['M44,50 H100', V.i], ['M44,170 H214', V.s], ['M70,170 V70 H100', V.s],
        ['M152,60 H180 V50 H326', V.a], ['M180,60 V150 H214', V.a],
        ['M266,160 H292 V170 H326', V.b],
        ['M378,60 H440', V.o], ['M404,60 V92 L306,126 V150 H326', V.o],
        ['M378,160 H404 V126 L306,92 V70 H326', V.c]
      ]);
      f += O.noeud(70, 170, V.s) + O.noeud(180, 60, V.a) + O.noeud(404, 60, V.o);
      [['a', 100, 60], ['b', 214, 160], ['o', 326, 60], ['c', 326, 160]].forEach(function (g) { f += O.porte('NONET', g[1], g[2], 0.9, { vif: vif === g[0], f: vif === g[0] ? C.fO : 0 }); });
      f += bit(32, 50, V.i, { cle: 'i', nom: 'entrée i', w: 24 }) + bit(32, 170, V.s, { cle: 's', nom: 'commande s', w: 24 }) + bit(452, 60, V.o, { w: 24, c: C.vert });
      function n(x, y, q) { return txt(x, y, '<tspan font-style="italic">' + q + '</tspan>', { t: 15, c: C.doux }); }
      return f + n(10, 50, 'i') + n(10, 170, 's') + n(240, 38, 'a') + n(279, 148, 'b') + n(452, 36, 'o') + n(416, 160, 'c');
    }, 640);
    var bt = T.boutons(T.commandes(host));
    var bi = O.bascule(bt, '<i>i</i>', V.i, function (v) { changer('i', v); }), bs = O.bascule(bt, '<i>s</i>', V.s, function (v) { changer('s', v); });
    var info = T.infos(host, ['<b>s = 0&nbsp;: la porte est fermée.</b> L\'entrée <i>i</i> vaut 0, mais la sortie garde le 1 qu\'elle avait au moment de la fermeture.']);
    S.clic(function (k) { (k === 'i' ? bi : bs).set(1 - V[k]); changer(k, 1 - V[k]); });
    function non(x, y) { return 1 - (x & y); }
    function voulu() { return { a: non(V.i, V.s), b: non(V.a, V.s), o: non(V.a, V.c), c: non(V.o, V.b) }; }
    function avancer() {
      var w = voulu(), k = ['a', 'b', 'o', 'c'].filter(function (q) { return w[q] !== V[q]; })[0];
      vif = k || null;
      if (k) V[k] = w[k];
      return !!k;
    }
    function changer(k, v) {
      V[k] = v; clearTimeout(minut);
      if (T.calme) { while (avancer()) { /* jusqu'à l'équilibre */ } S.dessiner(); dire(); return; }
      vif = null; S.dessiner();
      (function suite() { minut = setTimeout(function () { var b = avancer(); S.dessiner(); if (b) suite(); else dire(); }, 330); })();
      dire();
    }
    function dire() { if (defi) defi();
      info.innerHTML = V.s ? '<b>s = 1&nbsp;: la porte est ouverte.</b> La sortie <i>o</i> recopie l\'entrée <i>i</i>, qui vaut ' + V.i + '.'
        : '<b>s = 0&nbsp;: la porte est fermée.</b> L\'entrée <i>i</i> vaut ' + V.i + (V.i === V.o ? ', mais elle peut changer&nbsp;: la sortie gardera son ' + V.o + '.' : ', mais la sortie garde le ' + V.o + ' qu\'elle avait au moment de la fermeture.');
    }
    S.dessiner(); dire();
    defi = O.defis(host, [
      ['Faire retenir un 0&nbsp;: la sortie vaut 0 alors que l\'entrée vaut 1.', function () { return !V.s && V.i && !V.o ? (zero = true) : false; }],
      ['Puis l\'inverse&nbsp;: retenir un 1 pendant que l\'entrée vaut 0.', function () { return zero && !V.s && !V.i && V.o === 1; }]
    ]);
  }

  /* ================================================================ OCTET + BARRIÈRE = REGISTRE */
  function Registre(host) {
    var defi;
    var i = 0x35, m = 0x4B, s = 0, e = 0;
    var S = O.planche(host, [480, 262], 'Huit fils entrent dans huit bits de mémoire, puis traversent huit portes ET commandées par e.', function () {
      var l = [], nd = '', o = e ? m : 0;
      for (var k = 0; k < 8; k++) {
        var b = 7 - k, y = 35 + 23 * k;
        l.push(['M50,' + y + ' H152', i >> b & 1], ['M178,' + y + ' H270 V' + (y - 5) + ' H304', m >> b & 1], ['M329,' + y + ' H436', o >> b & 1], ['M278,' + (y + 5) + ' H304', e]);
        nd += O.noeud(278, y + 5, e);
      }
      l.push(['M278,40 V248 H50', e], ['M165,208 V228 H50', s]);
      var f = O.boite(112, 12, 262, 206, { f: '#FAFCFD', c: C.vert, tirets: '5 4', r: 9 }) + O.boite(140, 22, 50, 186, { f: C.fR, c: C.rose }) + O.boite(288, 22, 56, 186, { f: C.fV, c: C.vert }) + O.fils(l) + nd;
      for (k = 0; k < 8; k++) {
        b = 7 - k; y = 35 + 23 * k;
        f += bit(40, y, i >> b & 1, { cle: 'i' + b, nom: 'entrée ' + b, w: 18, t: 12 }) + bit(165, y, m >> b & 1, { w: 18, t: 12, c: C.rose }) + O.porte('ET', 304, y, 0.5, { c: C.vert, f: '#fff' }) + bit(446, y, o >> b & 1, { w: 18, t: 12, c: C.vert });
      }
      f += bit(40, 228, s, { cle: 's', nom: 'commande s', w: 18, t: 12 }) + bit(40, 248, e, { cle: 'e', nom: 'commande e', w: 18, t: 12 });
      function n(x, y, q, c, t) { return txt(x, y, q, { t: t || 14, c: c || C.doux }); }
      return f + n(20, 228, '<tspan font-style="italic">s</tspan>') + n(20, 248, '<tspan font-style="italic">e</tspan>') + txt(14, 115, 'entrée', { t: 13, c: C.doux, r: -90 }) + txt(468, 115, 'sortie', { t: 13, c: C.doux, r: 90 })
        + n(200, 230, 'octet', C.rose, 13) + n(316, 230, 'barrière', C.vert, 13);
    }, 640);
    var bt = T.boutons(T.commandes(host));
    var bs = O.bascule(bt, '<i>s</i> (écrire)', s, function (v) { s = v; maj(); }), be = O.bascule(bt, '<i>e</i> (lire)', e, function (v) { e = v; maj(); });
    D.bouton(bt, 'Autre octet en entrée', function () { i = O.hasard(); maj(); });
    var info = T.infos(host, ['Entrée&nbsp;: 0000&#8239;0000 = 000. En mémoire&nbsp;: <b>0000&#8239;0000 = 000</b>. Sortie&nbsp;: 0000&#8239;0000 = 000.<br><i>s</i> = 1&nbsp;: l\'octet suit l\'entrée. <i>e</i> = 0&nbsp;: la barrière est baissée, rien ne sort.']);
    S.clic(function (k) { if (k === 's') { s ^= 1; bs.set(s); } else if (k === 'e') { e ^= 1; be.set(e); } else i ^= 1 << +k[1]; maj(); });
    function maj() { if (defi) defi();
      if (s) m = i;
      S.dessiner();
      info.innerHTML = 'Entrée&nbsp;: ' + O.bin(i) + ' = ' + i + '. En mémoire&nbsp;: <b>' + O.bin(m) + ' = ' + m + '</b>. Sortie&nbsp;: ' + O.bin(e ? m : 0) + ' = ' + (e ? m : 0) + '.<br>'
        + '<i>s</i> = ' + s + (s ? '&nbsp;: l\'octet suit l\'entrée. ' : '&nbsp;: l\'octet ne bouge plus. ') + '<i>e</i> = ' + e + (e ? '&nbsp;: la barrière est levée, l\'octet sort.' : '&nbsp;: la barrière est baissée, rien ne sort.');
    }
    maj();
    defi = O.defis(host, [
      ['Mettre le nombre 42 en mémoire.', function () { return m === 42; }, '42 = 32 + 8 + 2. La colonne du haut est le bit de poids 128.'],
      ['Le garder en mémoire pendant que l\'entrée vaut 0.', function () { return m === 42 && !i && !s; }],
      ['Rendre le registre transparent&nbsp;: la sortie suit l\'entrée.', function () { return s === 1 && e === 1; }]
    ]);
  }

  /* ================================================================ LE BUS PARTAGÉ */
  function Bus(host) {
    var defi;
    var R = [18, 7, 132, 201, 64], e = [0, 0, 0, 0, 0], s = [0, 0, 0, 0, 0], file = [];
    var S = O.planche(host, [500, 190], 'Cinq registres branchés sur le même bus, chacun avec ses commandes s et e.', function () {
      var ouv = e.filter(Boolean).length, v = valeur(), col = ouv > 1 ? C.rouge : C.ocre, f = '';
      for (var k = 0; k < 5; k++) { var x = 14 + 97 * k; f += O.bus('M' + (x + 12) + ',38 V84', s[k] && ouv, col) + O.bus('M' + (x + 72) + ',38 V84', e[k], col); }
      f += O.bus('M4,36 H496', ouv, col);
      for (k = 0; k < 5; k++) {
        x = 14 + 97 * k;
        f += O.boite(x, 84, 84, 42, { c: C.vert, f: s[k] && ouv ? C.fO : C.fV }) + txt(x + 22, 105, 'R' + (k + 1), { t: 13, c: C.vert }) + txt(x + 58, 105, R[k], { t: 16, g: 1 });
        f += O.fils([['M' + (x + 22) + ',126 V146', s[k]], ['M' + (x + 62) + ',126 V146', e[k]]]);
        f += bouton_(x + 22, 159, 's', s[k], k) + bouton_(x + 62, 159, 'e', e[k], k);
      }
      return f + txt(250, 14, ouv ? 'bus&nbsp;: ' + O.bin(v) + ' = ' + v : 'bus&nbsp;: rien', { t: 14, c: ouv > 1 ? C.rouge : ouv ? '#8A5208' : C.doux, g: ouv });
    });
    function bouton_(x, y, n, v, k) { return O.touche(n + k, 'commande ' + n + ' du registre ' + (k + 1) + ', vaut ' + v, O.boite(x - 16, y - 13, 32, 26, { r: 13, c: C.ocre, f: v ? C.ocre : '#fff', ep: 1.3 }) + txt(x, y, '<tspan font-style="italic">' + n + '</tspan>', { t: 14, c: v ? '#fff' : '#8A5208' })); }
    function valeur() { return R.reduce(function (o, r, k) { return e[k] ? o | r : o; }, 0); }
    var bt = T.boutons(T.commandes(host));
    D.bouton(bt, '▶ Copier R4 dans R1 et R5', function () {
      stop(); e = [0, 0, 0, 0, 0]; s = e.slice(); if (R[3] === R[0] && R[3] === R[4]) R[3] = O.hasard();
      var pas = [
        function () { e[3] = 1; maj('On ouvre R4 avec son <i>e</i>&nbsp;: son contenu se répand sur tout le bus.'); },
        function () { s[0] = s[4] = 1; maj('On lève les <i>s</i> de R1 et de R5&nbsp;: ils enregistrent ce qui passe.'); },
        function () { s[0] = s[4] = 0; maj('On baisse les <i>s</i>&nbsp;: R1 et R5 gardent leur copie.'); },
        function () { e[3] = 0; maj('On referme R4. Le bus est libre pour le transfert suivant.'); }
      ];
      if (T.calme) { pas.forEach(function (p) { p(); }); return; }
      pas.forEach(function (p, k) { file.push(setTimeout(p, 150 + 1700 * k)); });
    });
    D.bouton(bt, 'Tout refermer', function () { stop(); e = [0, 0, 0, 0, 0]; s = e.slice(); maj(); });
    D.bouton(bt, '↺ Début', function () { stop(); e = [0, 0, 0, 0, 0]; s = e.slice(); R = [18, 7, 132, 201, 64]; maj(); });
    var info = T.infos(host, ['<b>Deux registres parlent en même temps.</b> Leurs 1 se mélangent sur les mêmes fils, et le bus transporte un octet qui n\'appartient à personne.']);
    function stop() { file.forEach(clearTimeout); file = []; }
    S.clic(function (c) { stop(); var t = c[0] === 's' ? s : e; t[+c[1]] ^= 1; maj(); });
    function maj(m) { if (defi) defi();
      var ouv = e.filter(Boolean).length, ec = s.filter(Boolean).length;
      if (ec) { var v = valeur(); R = R.map(function (r, k) { return s[k] ? v : r; }); }
      S.dessiner();
      info.innerHTML = m || (ouv > 1 ? '<b>Deux registres parlent en même temps.</b> Leurs 1 se mélangent sur les mêmes fils, et le bus transporte un octet qui n\'appartient à personne.'
        : ouv && ec ? 'Un registre parle, ' + (ec > 1 ? ec + ' autres écoutent' : 'un autre écoute') + '&nbsp;: la copie est faite.'
          : ouv ? 'Un registre parle, personne n\'écoute. Levez un <i>s</i> pour enregistrer.'
            : ec ? 'Personne ne parle&nbsp;: les huit fils sont à 0, et c\'est ce 0 qui est enregistré.' : 'Tous les registres sont fermés. Cliquez sur un <i>e</i> pour lire, sur un <i>s</i> pour écrire.');
    }
    maj();
    defi = O.defis(host, [
      ['Mettre R3 à zéro, alors qu\'aucun registre ne contient de zéro.', function () { return R[2] === 0; }, 'Que transporte le bus quand personne ne parle&nbsp;?'],
      ['Provoquer une collision, et enregistrer le mélange.', function () { return e[0] + e[1] + e[2] + e[3] + e[4] > 1 && s[0] + s[1] + s[2] + s[3] + s[4] > 0; }],
      ['Échanger R1 et R2&nbsp;: 18 et 7 doivent changer de place.', function () { return R[0] === 7 && R[1] === 18; }, 'Comme pour échanger le contenu de deux verres, il en faut un troisième.']
    ]);
  }

  /* ================================================================ DÉCODEURS */
  function Decodeur(host) {
    var defi;
    var n = 3, v = 5;
    T.choix(T.boutons(T.commandes(host)), [[2, '2 entrées, 4 sorties'], [3, '3 entrées, 8 sorties']], n, function (k) { n = k; v &= (1 << n) - 1; S.w = 0; S.mesurer(); S.dessiner(); dire(); });
    var S = O.planche(host, function () { return [430, n === 3 ? 330 : 226]; }, 'Chaque entrée descend sur deux fils, l\'un direct, l\'autre inversé ; une porte ET par combinaison.', function () {
      var l = [], g = '', nd = '', N = 1 << n, y0 = 84, dy = 31, bas = y0 + dy * (N - 1) + 8;
      function X(j) { return 40 + 70 * j + (n === 2 ? 35 : 0); }
      for (var j = 0; j < n; j++) {
        var b = v >> (n - 1 - j) & 1, x = X(j);
        l.push(['M' + x + ',28 V' + bas, b], ['M' + x + ',36 H' + (x + 28) + ' V42', b], ['M' + (x + 28) + ',62 V' + bas, 1 - b]);
        nd += O.noeud(x, 36, b);
        g += O.porte('NON', x + 28, 40, 0.42, { bas: 1, c: C.ocre, f: '#fff' }) + bit(x, 16, b, { cle: 'b' + j, nom: 'entrée ' + 'abc'[j], w: 24 }) + txt(x - 21, 16, '<tspan font-style="italic">' + 'abc'[j] + '</tspan>', { t: 15, c: C.doux });
      }
      for (var k = 0; k < N; k++) {
        var y = y0 + dy * k, ici = k === v;
        for (j = 0; j < n; j++) {
          var veut = k >> (n - 1 - j) & 1, val = (v >> (n - 1 - j) & 1) === veut ? 1 : 0, xs = X(j) + (veut ? 0 : 28), ys = y + (n === 3 ? 7 * (j - 1) : 12 * j - 6);
          l.push(['M' + xs + ',' + ys + ' H270', val]); nd += O.noeud(xs, ys, val);
        }
        l.push(['M303,' + y + ' H348', ici]);
        g += O.porte('ET', 270, y, 0.64, { f: ici ? C.fO : C.fB }) + bit(360, y, ici ? 1 : 0, { w: 20, t: 12 }) + txt(380, y, ('00' + k.toString(2)).slice(-n), { t: 13, a: 'start', c: ici ? '#8A5208' : C.doux, g: ici });
      }
      return O.fils(l) + nd + g;
    }, 560);
    S.clic(function (c) { v ^= 1 << (n - 1 - +c[1]); S.dessiner(); dire(); });
    var info = T.infos(host, ['Entrée 000&nbsp;: une seule porte reçoit trois 1, celle de la ligne 000, la sortie numéro 0.']);
    function dire() { if (defi) defi(); var b = ('00' + v.toString(2)).slice(-n); info.innerHTML = 'Entrée ' + b + '&nbsp;: une seule porte reçoit ' + (n === 3 ? 'trois' : 'deux') + ' 1, celle de la ligne <b>' + b + '</b>, la sortie numéro <b>' + v + '</b>.'; }
    S.dessiner(); dire();
    defi = O.defis(host, [
      ['Avec trois entrées, allumer la sortie 6.', function () { return n === 3 && v === 6; }],
      ['Allumer la seule sortie qui ne demande aucun 1.', function () { return v === 0; }]
    ]);
  }

  /* ================================================================ LA RAM */
  function Ram(host) {
    var defi;
    /* au départ, la mémoire contient un petit dessin : une case non nulle est un point allumé */
    var DESSIN = ['0000000000000000', '0000000000000000', '0000100000100000', '0000010001000000', '0000111111100000', '0001101110110000', '0011111111111000', '0010111111101000', '0010100000101000', '0000011011000000', '0000000000000000'];
    var M = [], a = 0x6B, b = 0xC9, s = 0, e = 0;
    for (var y = 0; y < 16; y++) for (var x = 0; x < 16; x++) { var q = DESSIN[y - 2] || ''; M[16 * x + y] = q[x] === '1' ? 90 + (37 * x + 71 * y) % 160 : 0; }
    var duo = el('div', 'dyn-duo'), g1 = el('div'), g2 = el('div'); g1.style.flex = '1.75 1 18rem'; g2.style.flex = '1 1 13rem'; duo.appendChild(g1); duo.appendChild(g2); host.appendChild(duo);
    var P = 16.4, X0 = 122, Y0 = 82;
    var S1 = O.planche(g1, [396, 392], 'Grille de 16 colonnes et 16 lignes : l\'adresse choisit une colonne et une ligne, donc un registre.', function () {
      var f = '', l = [], col = a >> 4, lig = a & 15, k, w = 16 * P;
      for (k = 0; k < 256; k++) if (M[k]) f += '<rect data-c="m' + k + '" x="' + (X0 + P * (k >> 4) + 1).toFixed(1) + '" y="' + (Y0 + P * (k & 15) + 1).toFixed(1) + '" width="' + (P - 2) + '" height="' + (P - 2) + '" rx="2.5" fill="#970E53" opacity="' + (0.22 + 0.6 * M[k] / 255).toFixed(2) + '"/>';
      for (k = 0; k < 16; k++) { var c = X0 + P * (k + 0.5), r = Y0 + P * (k + 0.5); f += O.trait('M' + c.toFixed(1) + ',64 V' + (Y0 + w + 6).toFixed(1), k === col ? C.ocre : '#C5D0DC', k === col ? 2.1 : 0.7) + O.trait('M104,' + r.toFixed(1) + ' H' + (X0 + w + 4).toFixed(1), k === lig ? C.ocre : '#C5D0DC', k === lig ? 2.1 : 0.7); }
      f += '<rect data-c="grille" x="' + X0 + '" y="' + Y0 + '" width="' + w + '" height="' + w + '" fill="#fff" fill-opacity="0"/>';
      for (k = 0; k < 8; k++) {
        var v = a >> (7 - k) & 1, yb = 92 + 21 * k;
        if (k < 4) l.push(['M36,' + yb + ' H' + (48 + 6 * k) + ' V' + (10 + 7 * k) + ' H' + (276 - 10 * k) + ' V44', v]);
        else l.push(['M36,' + yb + ' H' + (72 - 6 * (k - 4)) + ' V' + (250 + 9 * (k - 4)) + ' H84', v]);
      }
      f += O.fils(l) + O.boite(X0, 44, w, 20, { c: C.ocre, f: '#FFF8EC' }) + txt(X0 + w / 2 - 60, 54.5, 'décodeur', { t: 12, c: '#8A5208' }) + txt(X0 + w / 2 + 60, 54.5, 'colonne ' + col, { t: 12, c: '#8A5208', g: 1 })
        + O.boite(84, Y0, 20, w, { c: C.ocre, f: '#FFF8EC' }) + txt(94.5, Y0 + w / 2 + 62, 'décodeur', { t: 12, c: '#8A5208', r: -90 }) + txt(94.5, Y0 + w / 2 - 62, 'ligne ' + lig, { t: 12, c: '#8A5208', g: 1, r: -90 });
      f += O.boite(12, 78, 24, 175, { c: C.vert, f: C.fV });
      for (k = 0; k < 8; k++) f += bit(24, 92 + 21 * k, a >> (7 - k) & 1, { cle: 'a' + (7 - k), nom: 'bit d\'adresse', w: 18, t: 12 });
      f += txt(24, 266, 'MAR', { t: 12, c: C.vert });
      f += '<circle cx="' + (X0 + P * (col + 0.5)).toFixed(1) + '" cy="' + (Y0 + P * (lig + 0.5)).toFixed(1) + '" r="10" fill="' + C.ocre + '" fill-opacity="0.18" stroke="' + C.ocre + '" stroke-width="1.6" vector-effect="non-scaling-stroke" pointer-events="none"/>';
      f += O.bus('M40,368 H390', s || e) + O.fils([['M40,378 H390', s], ['M40,387 H390', e]]);
      for (k = 0; k < 16; k++) f += O.trait('M' + (X0 + P * (k + 0.5)).toFixed(1) + ',' + (Y0 + w + 6).toFixed(1) + ' V365', '#C5D0DC', 0.9);
      return f + txt(34, 366, 'bus', { t: 12, a: 'end', c: C.doux }) + txt(34, 378, '<tspan font-style="italic">s</tspan>', { t: 12, a: 'end', c: C.doux }) + txt(34, 388, '<tspan font-style="italic">e</tspan>', { t: 12, a: 'end', c: C.doux });
    });
    var S2 = O.planche(g2, [262, 306], 'À l\'intersection : une porte ET repère la case choisie et laisse passer s et e jusqu\'à son registre.', function () {
      var f = O.fils([
        ['M30,8 V296', 1], ['M6,58 H256', 1], ['M52,58 V72 H70', 1], ['M30,88 H70', 1],
        ['M110,80 H126 V142 H146', 1], ['M126,142 V192 H146', 1],
        ['M112,282 V158 H146', s], ['M98,296 V208 H146', e], ['M186,150 H202', s], ['M186,200 H202', e]
      ]);
      f += O.bus('M228,218 V268', s || e) + O.bus('M44,268 H256', s || e) + O.fils([['M44,282 H256', s], ['M44,296 H256', e]]);
      f += O.noeud(52, 58, 1) + O.noeud(30, 88, 1) + O.noeud(126, 142, 1) + O.noeud(112, 282, s) + O.noeud(98, 296, e);
      f += O.porte('ET', 70, 80, 0.8, { f: C.fO }) + O.porte('ET', 146, 150, 0.8) + O.porte('ET', 146, 200, 0.8);
      f += O.boite(202, 132, 54, 86, { c: C.rose, f: s ? C.fO : C.fR }) + txt(229, 158, M[a], { t: 17, g: 1 }) + txt(229, 196, 'case ' + a, { t: 11.5, c: C.rose });
      return f + txt(38, 14, 'colonne ' + (a >> 4), { t: 12, a: 'start', c: '#8A5208' }) + txt(254, 46, 'ligne ' + (a & 15), { t: 12, a: 'end', c: '#8A5208' }) + txt(194, 140, '<tspan font-style="italic">s</tspan>', { t: 13, c: C.doux }) + txt(194, 190, '<tspan font-style="italic">e</tspan>', { t: 13, c: C.doux });
    }, 290);
    var g = O.octets(host), oa = O.octet(g, 'adresse', a, function (v) { a = v; maj(); }, C.vert), ob = O.octet(g, 'bus', b, function (v) { b = v; maj(); }, '#8A5208');
    var bt = T.boutons(T.commandes(host));
    var bs = O.bascule(bt, '<i>s</i> (écrire)', s, function (v) { s = v; if (s && e) { e = 0; be.set(0); } maj(); }), be = O.bascule(bt, '<i>e</i> (lire)', e, function (v) { e = v; if (s && e) { s = 0; bs.set(0); } maj(); });
    D.bouton(bt, 'Effacer la case', function () { M[a] = 0; s = e = 0; bs.set(0); be.set(0); maj(); });
    var info = T.infos(host, ['Adresse 0000&#8239;0000&nbsp;: colonne 0000 = 00, ligne 0000 = 00. La case 000 contient <b>000</b>.<br><i>s</i> = 1&nbsp;: l\'octet du bus, 000, s\'enregistre dans la case.']);
    S1.clic(function (c) { if (c[0] === 'a') { a ^= 1 << +c[1]; oa.set(a); maj(); } });
    S1.svg.addEventListener('click', function (ev) {
      var t = ev.target.getAttribute && ev.target.getAttribute('data-c');
      if (!t || (t !== 'grille' && t[0] !== 'm')) return;
      var r = S1.svg.getBoundingClientRect(), c = Math.floor(((ev.clientX - r.left) * S1.k - X0) / P), l = Math.floor(((ev.clientY - r.top) * S1.k - Y0) / P);
      if (c < 0 || c > 15 || l < 0 || l > 15) return;
      a = 16 * c + l; oa.set(a); s = e = 0; bs.set(0); be.set(0); maj();
    });
    function maj() { if (defi) defi();
      if (s) M[a] = b;
      if (e) { b = M[a]; ob.set(b); }
      S1.dessiner(); S2.dessiner();
      info.innerHTML = 'Adresse ' + O.bin(a) + '&nbsp;: colonne ' + (a >> 4) + ', ligne ' + (a & 15) + '. La case ' + a + ' contient <b>' + M[a] + '</b>.<br>'
        + (s ? '<i>s</i> = 1&nbsp;: l\'octet du bus, ' + b + ', s\'enregistre dans la case.' : e ? '<i>e</i> = 1&nbsp;: l\'octet de la case part sur le bus.' : 'Ni lecture ni écriture&nbsp;: la case est choisie, mais elle attend.');
    }
    maj();
    defi = O.defis(host, [
      ['Écrire 99 dans la case 200.', function () { return M[200] === 99; }, 'Trois temps&nbsp;: l\'adresse, l\'octet sur le bus, puis <i>s</i>.'],
      ['Recopier la case 200 dans la case 17, sans retoucher aux bits du bus.', function () { return M[200] === 99 && M[17] === 99; }, 'Lisez d\'abord la case 200&nbsp;: son contenu reste sur le bus.']
    ]);
  }

  T.poser({ 'or-memoire': Memoire, 'or-registre': Registre, 'or-bus': Bus, 'or-decodeur': Decodeur, 'or-ram': Ram });
})();
