/* Page « Ordinateur », cinquième partie : les périphériques.
     <div class="or-adaptateur"></div>   le circuit qui relie un clavier au bus, et qui reconnaît son adresse
     <div class="or-dialogue"></div>     un clavier et un écran pilotés par un programme de 35 octets
   Nécessite dynsys.js, tqc/commun.js, ordinateur/outils.js, ordinateur/ual.js et ordinateur/machine.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, O = window.Ord;
  if (!O || !O.Machine) return;
  var el = D.el, C = O.C, txt = O.txt, CLAVIER = 15, ECRAN = 7;

  /* ================================================================ L'ADAPTATEUR DU CLAVIER */
  function Adaptateur(host) {
    var defi, lu = false;
    var R2 = CLAVIER, R3 = 0, code = 65, M = 0, F = { b: 0, so: 0, ad: 0, s: 0, e: 0 }, file = [];
    var S = O.planche(host, [520, 326], 'Adaptateur du clavier : huit fils du bus entrent dans une porte ET qui reconnaît l\'adresse 15 ; un bit de mémoire retient que le clavier est choisi ; une autre porte ET fait sortir le code de la touche.', function () {
      var l = [], g = '', nd = '', k, v, y, ok = F.b === CLAVIER ? 1 : 0, sM = F.so & F.ad & F.s, eR = M & F.e & (1 - F.ad) & (1 - F.so), plein = F.b || F.so || F.e;
      for (k = 0; k < 8; k++) {
        v = F.b >> (7 - k) & 1; y = 34 + 15 * k;
        if (k < 4) { l.push(['M44,' + y + ' H96', v], ['M112,' + y + ' H150', 1 - v]); g += O.porte('NON', 95, y, 0.28, { c: C.ocre, f: '#fff' }); }
        else l.push(['M44,' + y + ' H150', v]);
      }
      g += '<path d="M150,25 H166 A34,61.5 0 0 1 166,148 H150 Z" fill="' + (ok ? C.fO : C.fB) + '" stroke="' + C.bleu + '" stroke-width="1.5" vector-effect="non-scaling-stroke"/>' + txt(172, 87, '= ' + CLAVIER, { t: 14, g: 1, c: ok ? '#8A5208' : C.bleu });
      l.push(['M200,86.5 H262', ok], ['M302,96 H318 V264 H336', M], ['M412,288 H446 V152', eR], ['M216,212 H238 V108 H262', sM]);
      /* les quatre fils de commande */
      l.push(['M62,190 H150', F.so], ['M62,212 H150', F.ad], ['M62,234 H150', F.s], ['M62,256 H300 V280 H336', F.e]);
      l.push(['M74,190 V312 H108', F.so], ['M124,312 H336', 1 - F.so], ['M90,212 V296 H108', F.ad], ['M124,296 H336', 1 - F.ad]);
      nd += O.noeud(74, 190, F.so) + O.noeud(90, 212, F.ad);
      g += O.porte('NON', 107, 312, 0.28, { c: C.ocre, f: '#fff' }) + O.porte('NON', 107, 296, 0.28, { c: C.ocre, f: '#fff' });
      g += O.porte('ET', 150, 212, 1.32, { f: sM ? C.fO : C.fB }) + O.porte('ET', 336, 288, 1.52, { f: eR ? C.fO : C.fB });
      g += O.boite(262, 70, 40, 54, { c: C.rose, f: M ? C.rose : C.fR }) + txt(282, 97, M, { t: 17, g: 1, c: M ? '#fff' : C.rose });
      g += O.boite(384, 60, 124, 92, { c: C.vert, f: eR ? C.fO : C.fV, r: 9 }) + txt(446, 78, 'clavier', { t: 13, c: C.vert }) + txt(446, 104, code ? String.fromCharCode(code) : '–', { t: 22, g: 1 }) + txt(446, 132, code ? O.bin(code) : 'aucune touche', { t: 13, c: C.doux });
      function n(y, t, v) { return txt(56, y, t, { t: 13, a: 'end', c: v ? '#8A5208' : C.doux, g: v }); }
      g += n(190, 'sortie', F.so) + n(212, S.w < 480 ? 'adr.' : 'adresse', F.ad) + n(234, '<tspan font-style="italic">s</tspan>', F.s) + n(256, '<tspan font-style="italic">e</tspan>', F.e) + txt(282, 136, 'choisi', { t: 12, c: C.rose });
      return O.bus('M446,60 V11 H41 V143', plein) + O.fils(l) + nd + g + txt(243, 24, plein ? 'bus&nbsp;: ' + F.b : 'bus', { t: 13, c: plein ? '#8A5208' : C.doux, g: plein });
    }, 660);
    var ctl = T.commandes(host), bt = T.boutons(ctl);
    D.bouton(bt, 'OUT Addr, R2', function () {
      jouer([[{ b: R2, so: 1, ad: 1 }, '<b>OUT Addr, R2.</b> L\'octet ' + R2 + ' est sur le bus. Les fils «&nbsp;sortie&nbsp;» et «&nbsp;adresse&nbsp;» préviennent tout le monde&nbsp;: c\'est un appel.'],
        [{ b: R2, so: 1, ad: 1, s: 1 }, R2 === CLAVIER ? '<b>Le clavier reconnaît son adresse.</b> Il le note dans son bit de mémoire&nbsp;: il est choisi.' : '<b>Ce n\'est pas l\'adresse du clavier.</b> Son bit de mémoire passe à 0&nbsp;: il se taira.', function () { M = R2 === CLAVIER ? 1 : 0; }],
        [{}, M_dit]]);
    });
    D.bouton(bt, 'IN Data, R3', function () {
      jouer([[{ e: 1 }, function () { return M ? '<b>IN Data, R3.</b> Le clavier est choisi&nbsp;: sa barrière se lève, et le code de la touche part sur le bus.' : '<b>IN Data, R3.</b> Le clavier n\'est pas choisi&nbsp;: sa barrière reste baissée, et le bus reste à 0.'; }, function () { F.b = M ? code : 0; R3 = F.b; }],
        [{}, function () { return 'R3 contient maintenant <b>' + R3 + '</b>' + (R3 ? ', le code de la lettre ' + String.fromCharCode(R3) + '.' : '.'); }]]);
    });
    D.bouton(bt, 'Autre touche', function () { code = 65 + (code - 65 + 1 + Math.floor(Math.random() * 25)) % 26; S.dessiner(); });
    D.slider(T.grille(ctl), 'R2, l\'adresse appelée', 0, 31, 1, R2, function (v) { v = Math.round(v); return v + (v === CLAVIER ? ' (clavier)' : v === ECRAN ? ' (écran)' : ''); }, function (v) { R2 = v; });
    var info = T.infos(host, ['<b>OUT Addr, R2.</b> L\'octet 15 est sur le bus. Les fils «&nbsp;sortie&nbsp;» et «&nbsp;adresse&nbsp;» préviennent tout le monde&nbsp;: c\'est un appel.', '<b>IN Data, R3.</b> Le clavier n\'est pas choisi&nbsp;: sa barrière reste baissée, et le bus reste à 0.']);
    function M_dit() { return M ? 'Le bus est libre, mais le clavier se souvient qu\'on lui parle. On peut lire la touche.' : 'Le bus est libre. Le clavier n\'est pas choisi&nbsp;: une lecture ne donnerait rien.'; }
    function jouer(pas) {
      file.forEach(clearTimeout); file = [];
      pas.forEach(function (q, i) {
        function un() { F = { b: 0, so: 0, ad: 0, s: 0, e: 0 }; for (var c in q[0]) F[c] = q[0][c]; if (q[2]) q[2](); S.dessiner(); info.innerHTML = typeof q[1] === 'function' ? q[1]() : q[1]; if (defi) defi(); }
        if (T.calme || !i) un(); else file.push(setTimeout(un, 2600 * i));
      });
    }
    info.innerHTML = 'Appelez d\'abord le clavier avec OUT Addr, puis lisez la touche avec IN Data.'; S.dessiner();
    defi = O.defis(host, [
      ['Lire la touche&nbsp;: son code doit arriver dans R3.', function () { return R3 === code; }],
      ['Obtenir un 0 dans R3, alors qu\'une touche attend.', function () { lu = lu || R3 > 0; return lu && !R3; }, 'Appelez un autre appareil avant de lire.']
    ]);
  }

  /* ================================================================ LE CLAVIER, L'ÉCRAN ET LEUR PROGRAMME */
  /* dessins des lettres : sept lignes de cinq points par lettre, deux chiffres hexadécimaux par ligne */
  var POLICE = ('0E11111F111111 1E11111E11111E 0E11101010110E 1E11111111111E 1F10101E10101F 1F10101E101010 0E11101711110F 1111111F111111 0E04040404040E 0702020202120C '
    + '11121418141211 1010101010101F 111B1515111111 11111915131111 0E11111111110E 1E11111E101010 0E11111115120D 1E11111E141211 0F10100E01011E 1F040404040404 '
    + '1111111111110E 11111111110A04 1111111515150A 11110A040A1111 1111110A040404 1F01020408101F').split(' ');
  var DEBUT = 216, PROG = [
    ['XOR R2, R2', 'R2&nbsp;: numéro de la case'], ['DATA R0, 15', 'adresse du clavier'], ['OUT Addr, R0', 'appeler le clavier'],
    ['IN Data, R1', 'lire la touche'], ['OR R1, R1', 'est-ce 0&nbsp;?'], ['JZ 220', 'si oui, relire'],
    ['DATA R0, 31', 'masque 0001&#8239;1111'], ['AND R0, R1', 'garder cinq bits'], ['SHL R1', 'fois 2'], ['SHL R1', 'fois 4'], ['SHL R1', 'fois 8'],
    ['DATA R0, 7', 'adresse de l\'écran'], ['OUT Addr, R0', 'appeler l\'écran'], ['OUT Data, R2', 'annoncer la case'],
    ['LD R1, R3', 'lire une ligne du dessin'], ['OUT Data, R3', 'l\'envoyer à l\'écran'], ['DATA R0, 1', ''], ['ADD R0, R1', 'ligne suivante'],
    ['DATA R0, 7', ''], ['AND R1, R0', 'huit lignes faites&nbsp;?'], ['JZ 246', 'si oui, sortir'], ['JMP 234', 'sinon, continuer'],
    ['DATA R0, 1', ''], ['ADD R0, R2', 'case suivante'], ['JMP 217', 'recommencer']
  ];
  /* le monde extérieur : un clavier à l'adresse 15, un écran de 32 cases à l'adresse 7 */
  function Monde() { this.code = 0; this.choisi = -1; this.vider(); }
  Monde.prototype.vider = function () { this.pix = []; for (var k = 0; k < 256; k++) this.pix[k] = 0; this.ligne = -1; this.cellule = 0; this.vu = true; };
  Monde.prototype.ecrire = function (v, adresse) {
    if (adresse) { this.choisi = v; this.ligne = -1; return; }
    if (this.choisi !== ECRAN) return;
    if (this.ligne < 0) { this.cellule = v & 31; this.ligne = 0; } else if (this.ligne < 8) { this.pix[8 * this.cellule + this.ligne++] = v; this.vu = true; }
  };
  Monde.prototype.lire = function (adresse) { if (adresse || this.choisi !== CLAVIER) return 0; var c = this.code; this.code = 0; return c; };
  function preparer() {
    var M = new O.Machine(), ad = DEBUT, lignes = [];
    POLICE.forEach(function (h, n) { for (var i = 0; i < 7; i++) M.ram[8 * (n + 1) + i] = parseInt(h.substr(2 * i, 2), 16) << 2; });
    PROG.forEach(function (q) { lignes.push(ad); O.coder(q[0]).forEach(function (x) { M.ram[ad++] = x; }); });
    M.raz(DEBUT); M.io = new Monde();
    return { M: M, lignes: lignes, fin: ad };
  }

  function Dialogue(host) {
    var P = preparer(), M = P.M, W = M.io, vit = 3, reste = 0, vus = {}, attente = [], delai = 0, PAS = [4, 60, 1200, 12000];
    var duo = el('div', 'dyn-duo or-dialogue-duo'), g = el('div'), d = el('div'); g.style.flex = '1 1 17rem'; d.style.flex = '0 1 auto'; duo.appendChild(g); duo.appendChild(d); host.appendChild(duo);
    var S = O.planche(g, [344, 192], 'Écran de 64 points sur 32, où s\'affichent les lettres tapées.', function () {
      var f = '<rect x="2" y="2" width="340" height="188" rx="14" fill="#334155"/><rect x="8" y="10" width="328" height="172" rx="7" fill="#0F1E2E"/>', p = '';
      for (var k = 0; k < 256; k++) { var v = W.pix[k]; if (!v) continue; var c = k >> 3, x0 = 12 + 40 * (c & 7), y = 16 + 40 * (c >> 3) + 5 * (k & 7); for (var b = 0; b < 8; b++) if (v >> (7 - b) & 1) p += 'M' + (x0 + 5 * b + 0.3) + ',' + (y + 0.3) + 'h4.4v4.4h-4.4z'; }
      var n = M.R[2] & 31;
      return f + '<path d="' + p + '" fill="#9BE7C4"/><rect x="' + (13 + 40 * (n & 7)) + '" y="' + (53 + 40 * (n >> 3)) + '" width="28" height="2" fill="#9BE7C4" opacity="0.6"/>';
    }, 480);
    var kb = el('div', 'or-clavier'); kb.tabIndex = 0; kb.setAttribute('role', 'group'); kb.setAttribute('aria-label', 'Clavier'); g.appendChild(kb);
    ['AZERTYUIOP', 'QSDFGHJKLM', 'WXCVBN '].forEach(function (r) { var q = el('div'); kb.appendChild(q); r.split('').forEach(function (c) { var b = el('button', c === ' ' ? 'espace' : '', c === ' ' ? 'espace' : c); b.type = 'button'; b.addEventListener('click', function () { attente = []; frapper(c); }); q.appendChild(b); }); });
    /* clavier de l'ordinateur, quand la figure a le focus */
    kb.addEventListener('keydown', function (e) { if (e.ctrlKey || e.metaKey || e.altKey) return; var c = e.key.length === 1 ? e.key.toUpperCase() : ''; if (/^[A-Z]$/.test(c) || c === ' ' && e.target === kb) { e.preventDefault(); attente = []; frapper(c); } });
    var ctl = T.commandes(g), bt = T.boutons(ctl), an;
    D.bouton(bt, 'Taper BONJOUR', function () { attente = 'BONJOUR '.split(''); delai = 0; if (!an.anime) an.marche(true); });
    D.bouton(bt, '↺ Redémarrer', function () { attente = []; W.vider(); W.code = 0; W.choisi = -1; M.raz(DEBUT); vus = {}; vus[DEBUT] = 1; maj(); });
    D.slider(T.grille(ctl), 'vitesse', 1, 4, 1, vit, function (v) { return ['4', '60', '1200', '12\u202F000'][Math.round(v) - 1] + ' étapes/s'; }, function (v) { vit = v; });
    var info = T.infos(g, ['<b>Le programme attend.</b> Il redemande sans cesse «&nbsp;une touche&nbsp;?&nbsp;», et le clavier répond 0.']);
    var tab = el('table', 'or-liste or-commente'); d.appendChild(tab);
    tab.innerHTML = '<thead><tr><th>adresse</th><th>assembleur</th><th>rôle</th></tr></thead><tbody>' + PROG.map(function (q, i) { return '<tr data-a="' + P.lignes[i] + '"><td>' + P.lignes[i] + '</td><td>' + q[0] + '</td><td>' + q[1] + '</td></tr>'; }).join('') + '</tbody>';
    var rangs = [].slice.call(tab.querySelectorAll('tr[data-a]'));
    function frapper(c) { W.code = c.charCodeAt(0); if (!an.anime) an.marche(true); }
    function maj() {
      if (W.vu) { S.dessiner(); W.vu = false; }
      rangs.forEach(function (r) { var c = vus[r.getAttribute('data-a')] ? 'ici' : ''; if (r.className !== c) r.className = c; });
      var m = W.choisi === ECRAN ? '<b>L\'écran est choisi.</b> Le programme lui envoie le dessin de la lettre, ligne par ligne.' : W.code ? '<b>Une touche attend.</b> Son code, ' + W.code + ', est prêt dans le clavier.' : '<b>Le programme attend.</b> Il redemande sans cesse «&nbsp;une touche&nbsp;?&nbsp;», et le clavier répond 0.';
      if (maj.m !== m) info.innerHTML = maj.m = m;
    }
    function avancer(n) { vus = {}; for (var k = 0; k < n; k++) { if (M.pas === 1) avancer.ad = M.IAR; vus[avancer.ad] = 1; M.etape(); } }
    avancer.ad = DEBUT;
    an = T.animer(host, function (dt) {
      delai -= dt;
      if (attente.length && !W.code && W.choisi === CLAVIER && delai <= 0) { W.code = attente.shift().charCodeAt(0); delai = 0.25; }
      reste += dt * PAS[vit - 1]; var n = Math.floor(reste); reste -= n;
      if (n) { avancer(n); W.vu = W.vu || M.pas < 3; maj(); }
    }, bt);
    vus[DEBUT] = 1; maj();
  }
  O.preparerDialogue = preparer;

  T.poser({ 'or-adaptateur': Adaptateur, 'or-dialogue': Dialogue });
})();
