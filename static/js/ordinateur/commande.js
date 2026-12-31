/* Page « Ordinateur », quatrième partie : les circuits de l'unité de contrôle.
     <div class="or-pas"></div>       le pas-à-pas : douze bits de mémoire en chaîne qui comptent les étapes
     <div class="or-cablage"></div>   la matrice de câblage : quels fils se lèvent, pour quelle instruction, à quelle étape
   Le câblage n'est pas recopié à la main : il est déduit d'Ord.Machine.ordres, que le simulateur exécute.
   Nécessite dynsys.js, tqc/commun.js, ordinateur/outils.js, ordinateur/ual.js et ordinateur/machine.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, O = window.Ord;
  if (!O || !O.Machine) return;
  var C = O.C, txt = O.txt, bit = O.bit;
  /* porte tournée : (x, y) est le milieu du bord d'entrée ; -90 regarde vers le haut, 180 vers la gauche */
  function tournee(type, x, y, e, angle, o) { return '<g transform="translate(' + x + ',' + y + ') rotate(' + angle + ')">' + O.porte(type, 0, 0, e, o) + '</g>'; }

  /* ================================================================ LE PAS-À-PAS */
  function Pas(host) {
    var clk = 1, r = 0, m = [], k, attente = 0;
    for (k = 0; k < 12; k++) m[k] = 0;
    function propager() { for (var i = 0; i < 12; i++) if (i % 2 ? clk | r : (1 - clk) | r) m[i] = i ? m[i - 1] : 1 - r; }
    function etapes() { var s = [r | (1 - m[1])]; for (var j = 2; j < 7; j++) s.push(m[2 * j - 3] & (1 - m[2 * j - 1])); s.push(m[11]); return s; }
    /* un pas : l'horloge bascule, sauf si la chaîne est pleine, auquel cas le reset agit d'abord */
    function avancer() { if (m[11] || r) r = m[11]; else clk = 1 - clk; propager(); }
    var S = O.planche(host, [520, 286], 'Douze bits de mémoire en chaîne ; un sur deux s\'ouvre quand l\'horloge monte, les autres quand elle descend. Des portes en tirent sept fils, allumés à tour de rôle.', function () {
      var A = (1 - clk) | r, B = clk | r, s = etapes(), l = [], g = '', nd = '', i, x;
      function X(i) { return 118 + 33 * i; }
      function TAP(j) { return 101.5 + 66 * j; }
      l.push(['M' + TAP(6) + ',150 H513 V278 H5 V150 H68', r], ['M62,150 V100 H' + (TAP(1) - 39) + ' V84', r], ['M62,150 V219.5 H72', r], ['M62,219.5 V246.5 H72', r]);
      l.push(['M27,209 H34', clk], ['M30,209 V257.5 H72', clk], ['M53,209 H72', 1 - clk], ['M92,150 H107', 1 - r]);
      l.push(['M97,214 H' + (X(10) - 6), A], ['M97,252 H' + (X(11) - 6), B]);
      nd += O.noeud(62, 150, r) + O.noeud(62, 219.5, r) + O.noeud(30, 209, clk);
      for (i = 0; i < 12; i++) {
        x = X(i);
        l.push(['M' + (x - 6) + ',' + (i % 2 ? 252 : 214) + ' V163', i % 2 ? B : A], ['M' + (x + 11) + ',150 H' + (i < 11 ? x + 22 : TAP(6)), m[i]]);
        if (i < 10) nd += O.noeud(x - 6, i % 2 ? 252 : 214, i % 2 ? B : A);
        g += O.boite(x - 11, 137, 22, 26, { c: C.rose, f: m[i] ? C.rose : C.fR, r: 4 }) + txt(x, 150.5, m[i], { t: 13, c: m[i] ? '#fff' : C.rose });
      }
      for (var j = 1; j < 7; j++) {
        var t = TAP(j), G = t - 33, w = m[2 * j - 1];
        l.push(['M' + t + ',150 V' + (j < 6 ? 100 : 44), w], ['M' + t + ',108 H' + (t - 5), w], ['M' + (t - 22) + ',108 H' + (G + 6) + ' V84', 1 - w], ['M' + G + ',54 V44', s[j - 1]]);
        if (j < 6) l.push(['M' + t + ',100 H' + (t + 27) + ' V84', w]);
        nd += O.noeud(t, 150, w) + O.noeud(t, 108, w);
        g += tournee('NON', t - 5, 108, 0.3, 180, { c: C.ocre, f: '#fff' }) + tournee(j === 1 ? 'OU' : 'ET', G, 84, 0.6, -90, { f: s[j - 1] ? C.fO : C.fB });
      }
      for (j = 1; j < 8; j++) { x = j < 7 ? TAP(j) - 33 : TAP(6); g += bit(x, 34, s[j - 1], { w: 20 }) + txt(x, 13, j, { t: 14, g: s[j - 1], c: s[j - 1] ? '#8A5208' : C.doux }); }
      g += O.porte('NON', 68, 150, 0.42, { c: C.ocre, f: '#fff' }) + O.porte('NON', 34, 209, 0.34, { c: C.ocre, f: '#fff' }) + O.porte('OU', 70, 214, 0.55) + O.porte('OU', 70, 252, 0.55) + bit(17, 209, clk, { w: 20 });
      return O.fils(l) + nd + g + txt(66, 13, 'étape', { t: 13, c: C.doux }) + txt(11, 138, 'reset', { t: 12, c: C.doux, a: 'start' }) + txt(9, 189, 'horloge', { t: 12, c: C.doux, a: 'start' });
    });
    var info = T.infos(host, ['<b>Étape 1, l\'horloge descend.</b> Les mémoires impaires s\'ouvrent. Le 1 avance d\'une case, mais les fils du haut ne changent pas encore.']);
    var bt = T.boutons(T.commandes(host));
    D.bouton(bt, 'Avancer ▶', function () { an.marche(false); avancer(); maj(); });
    var an = T.animer(host, function (dt) { attente += dt; if (attente < 0.8) return; attente = 0; avancer(); maj(); }, bt);
    function maj() {
      S.dessiner();
      var e = etapes().indexOf(1) + 1;
      info.innerHTML = r ? '<b>Remise à zéro.</b> Le reset ouvre toutes les mémoires à la fois&nbsp;: un 0 traverse la chaîne, et l\'étape 1 se rallume.'
        : m[11] ? '<b>Étape 7.</b> Le 1 est au bout de la chaîne. Ce fil est relié au reset&nbsp;: il ne reste allumé qu\'un instant.'
          : clk ? '<b>Étape ' + e + ', l\'horloge ' + (e > 1 ? 'monte' : 'est en haut') + '.</b> Les mémoires paires s\'ouvrent' + (e > 1 ? ', et le fil ' + e + ' s\'allume.' : ', mais la chaîne est encore vide.')
            : '<b>Étape ' + e + ', l\'horloge descend.</b> Les mémoires impaires s\'ouvrent. Le 1 avance d\'une case, mais les fils du haut ne changent pas encore.';
    }
    maj();
  }

  /* ================================================================ LE CÂBLAGE COMPLET */
  function Cablage(host) {
    var defi;
    var M = new O.Machine();
    /* R1 tient le rôle du registre A, R2 celui du registre B */
    var G = [['toutes', '', 0, [1, 2, 3]], ['calcul', '1', 0x86, [4, 5, 6]], ['LD', '000', 0x06, [4, 5]], ['ST', '001', 0x16, [4, 5]], ['DATA', '010', 0x22, [4, 5, 6]], ['JMPR', '011', 0x32, [4]], ['JMP', '100', 0x40, [4, 5]], ['JC', '101', 0x58, [4, 5, 6]], ['CLF', '110', 0x60, [4]], ['OUT', '111', 0x7A, [4]], ['IN', '111', 0x72, [5]]];
    var COL = [['b1', 'bus 1'], ['eIAR', 'IAR'], ['eRAM', 'RAM'], ['eACC', 'ACC'], ['eR1', 'reg. A'], ['eR2', 'reg. B'], ['eES', 'périph.'], ['sIR', 'IR'], ['sMAR', 'MAR'], ['sIAR', 'IAR'], ['sACC', 'ACC'], ['sRAM', 'RAM'], ['sTMP', 'TMP'], ['d', 'drap.'], ['sR2', 'reg. B'], ['sES', 'périph.']];
    var IDX = {}, RANGS = [], sel = 1, p = 4, cmp = 0, drap = 1;
    COL.forEach(function (c, i) { IDX[c[0]] = i; });
    function ordres(I, pas, F) { M.IR = I; M.F = { C: F, A: 0, E: 0, Z: 0 }; return M.ordres(pas); }
    G.forEach(function (g, i) {
      g[3].forEach(function (pas) {
        var q = ordres(g[2], pas, 1), c = q.s.map(function (n) { return IDX['s' + n]; });
        if (q.e) c.push(IDX['e' + q.e]); if (q.b1) c.push(IDX.b1); if (q.d) c.push(IDX.d);
        RANGS.push({ g: i, pas: pas, c: c.sort(function (a, b) { return a - b; }), cond: (i === 1 || i === 7) && pas === 6 || i > 8 });
      });
    });
    function format(w) { var h = w < 520 ? 19 : 16; return [540, 48 + h * RANGS.length + 5 * G.length + 146, h]; }
    function X(c) { return 200 + 20.5 * c + (c > 6 ? 16 : 0); }
    function PX(k) { return 90 + 11 * (k - 1); }
    var S = O.planche(host, format, 'Matrice de câblage : une ligne par porte ET, qui réunit une instruction et une étape ; une colonne par fil de commande.', function () {
      var h = S.forme, l = [], nd = '', g = '', cible = '', y = 48, Y = [], prec = 0, on = COL.map(function () { return 0; }), haut = [], nb = [];
      RANGS.forEach(function (R, i) { if (R.g !== prec) { y += 5; prec = R.g; } Y[i] = y; y += h; });
      var bas = y + 4;
      RANGS.forEach(function (R, i) {
        var tous = R.g === 0, act = R.pas === p && (tous || R.g === sel) && !(R.g === 1 && p === 6 && cmp) && !(R.g === 7 && p === 6 && !drap), yy = Y[i], fin = X(R.c[R.c.length - 1]);
        var choisi = !tous && R.g === sel, premier = !i || RANGS[i - 1].g !== R.g, px = PX(R.pas), t = R.pas === p;
        if (act || choisi && t) g += '<rect x="0" y="' + (yy - h / 2) + '" width="540" height="' + h + '" rx="4" fill="' + C.fO + '" opacity="0.75"/>';
        if (tous) l.push(['M' + px + ',' + yy + ' H' + fin, act]);
        else l.push(['M' + px + ',' + (yy - 3.6) + ' H162', t], ['M153,' + (yy + 3.6) + ' H162', choisi], ['M179,' + yy + ' H' + fin, act]);
        nd += O.noeud(px, tous ? yy : yy - 3.6, t);
        if (premier) {
          var n = G[R.g], der = i; while (RANGS[der + 1] && RANGS[der + 1].g === R.g) der++;
          if (!tous) l.push(['M82,' + (yy + 3.6) + ' H153 V' + (Y[der] + 3.6), choisi]);
          g += txt(2, yy, n[0], { t: 13, a: 'start', g: choisi, c: choisi ? '#8A5208' : C.encre }) + txt(79, yy, n[1], { t: 12, a: 'end', c: choisi ? '#8A5208' : C.doux });
        }
        R.c.forEach(function (c) { nd += O.noeud(X(c), yy, act); on[c] |= act ? 1 : 0; if (haut[c] === undefined) haut[c] = yy; nb[c] = (nb[c] || 0) + 1; });
        if (!tous) nd += O.porte('ET', 160, yy, 0.36, { c: R.cond ? C.rose : C.bleu, f: act ? C.fO : R.cond ? C.fR : C.fB });
        cible += O.touche('r' + i, G[R.g][0] + ', étape ' + R.pas, '<rect class="or-cible" x="0" y="' + (yy - h / 2) + '" width="540" height="' + h + '" fill="#fff" fill-opacity="0"/>');
      });
      for (var k = 1; k < 7; k++) { var d = RANGS.map(function (R, i) { return R.pas === k ? i : -1; }).filter(function (i) { return i >= 0; }).pop(); l.push(['M' + PX(k) + ',28 V' + (Y[d] - (d > 2 ? 3.6 : 0)), k === p]); g += txt(PX(k), 18, k, { t: 13, g: k === p, c: k === p ? '#8A5208' : C.doux }); }
      var yo = bas, ye = bas + 34, ya = bas + 46;
      l.push(['M184,' + ye + ' H' + (X(6) + 3.4), 1, C.vert], ['M' + (X(7) - 9) + ',' + (ye + 5) + ' H' + (X(15) + 3.4), 1, C.rose]);
      COL.forEach(function (c, i) {
        var x = X(i), s = i > 6, v = on[i], yc = s ? ye + 5 : ye, ou = nb[i] > 1;
        l.push(['M' + x + ',' + haut[i] + ' V' + (ou ? yo + 3 : i ? ya - 8 : ya + 18), v]);
        if (ou) { g += O.porte('OU', x, yo, 0.38, { bas: 1, f: v ? C.fO : C.fB }); l.push(['M' + x + ',' + (yo + 19) + ' V' + (i ? ya - 8 : ya + 18), v]); }
        if (i) { l.push(['M' + x + ',' + (ya - 8) + ' H' + (x - 3.4) + ' V' + ya, v], ['M' + (x + 3.4) + ',' + yc + ' V' + ya, 1, s ? C.rose : C.vert], ['M' + x + ',' + (ya + 17) + ' V' + (ya + 22), v]); g += O.porte('ET', x, ya, 0.34, { bas: 1, c: s ? C.rose : C.vert, f: v ? C.fO : '#fff' }); nd += O.noeud(x + 3.4, yc, 1, s ? C.rose : C.vert); }
        g += txt(x, ya + 27, c[1], { t: 13, a: 'end', r: -90, g: v, c: v ? '#8A5208' : C.doux });
      });
      g += txt(180, ye, 'horloge <tspan font-style="italic">e</tspan>', { t: 12, a: 'end', c: C.vert }) + txt(X(7) - 13, ye + 5, '<tspan font-style="italic">s</tspan>', { t: 13, a: 'end', c: C.rose });
      g += txt((X(1) + X(6)) / 2, 18, 'qui parle (<tspan font-style="italic">e</tspan>)', { t: 13, c: C.vert }) + txt((X(7) + X(15)) / 2, 18, 'qui écoute (<tspan font-style="italic">s</tspan>)', { t: 13, c: C.rose }) + (S.w < 520 ? '' : txt(2, 18, 'instruction', { t: 12, a: 'start', c: C.doux }));
      return g + O.fils(l) + nd + cible;
    }, 620);
    var bt = T.boutons(T.commandes(host));
    D.bouton(bt, 'Étape suivante ▶', function () { p = p % 6 + 1; maj(); });
    D.bouton(bt, 'Instruction suivante ▼', function () { sel = sel % 10 + 1; p = Math.max(p, 4); if (sel === 10) p = 5; else if (sel === 9) p = 4; maj(); });
    var bc = O.bascule(bt, 'CMP', cmp, function (v) { cmp = v; maj(); }), bd = O.bascule(bt, 'drapeau C', drap, function (v) { drap = v; maj(); });
    var info = T.infos(host, ['<b>calcul, étape 5.</b> R1 arrive à l\'entrée <i>a</i>. L\'UAL compare, et seuls les drapeaux comptent&nbsp;: ACC ne reçoit qu\'un 0, qui ne servira pas.']);
    S.clic(function (c) { var R = RANGS[+c.slice(1)]; p = R.pas; if (R.g) sel = R.g; maj(); });
    function maj() { if (defi) defi();
      bc.b.style.display = sel === 1 ? '' : 'none'; bd.b.style.display = sel === 7 ? '' : 'none';
      S.dessiner();
      var q = ordres(sel === 1 && cmp ? 0xF6 : G[sel][2], p, drap), nom = p < 4 ? 'Toutes les instructions' : sel === 1 ? (cmp ? 'CMP' : 'ADD') : G[sel][0];
      info.innerHTML = '<b>' + nom + ', étape ' + p + '.</b> ' + q.t;
    }
    maj();
    defi = O.defis(host, [
      ['Trouver l\'instruction et l\'étape où la RAM écoute.', function () { return sel === 3 && p === 5; }],
      ['Trouver une instruction qui se sert de bus 1 après l\'étape 3.', function () { return p === 4 && (sel === 4 || sel === 7 || sel === 8); }, 'Suivez vers le bas la première colonne.'],
      ['Éteindre l\'étape 6 du calcul.', function () { return sel === 1 && p === 6 && cmp === 1; }, 'Quelle opération n\'a aucun résultat à ranger&nbsp;?']
    ]);
  }

  T.poser({ 'or-pas': Pas, 'or-cablage': Cablage });
})();
