/* Page « Ordinateur » : les deux ateliers.
     <div class="or-manuel"></div>   on remplace l'unité de contrôle : qui parle, qui écoute, quel calcul, puis un battement
     <div class="or-atelier"></div>  on écrit un programme en assembleur, la machine l'exécute et le corrige
   Nécessite dynsys.js, tqc/commun.js, ordinateur/outils.js, ual.js et machine.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, O = window.Ord;
  if (!O || !O.Machine) return;
  var el = D.el, C = O.C, NOMS = O.NOMS;

  /* ================================================================ À LA PLACE DE L'UNITÉ DE CONTRÔLE */
  var MISSIONS = [
    { nom: 'Copier', but: 'Copier R1 dans R3.', R: [12, 30, 7, 0], ok: function (M) { return M.R[3] === 30; }, sol: [['R1', ['R3']]] },
    { nom: 'Ajouter 1', but: 'Ajouter 1 à R2, sans toucher aux trois autres registres.', R: [12, 30, 7, 0], ok: function (M) { return M.R.join() === '12,30,8,0'; }, sol: [['R2', ['ACC'], 0, 1], ['ACC', ['R2']]] },
    { nom: 'Additionner', but: 'Mettre R0 + R1 dans R2.', R: [12, 30, 7, 0], ok: function (M) { return M.R[2] === 42; }, sol: [['R1', ['TMP']], ['R0', ['ACC']], ['ACC', ['R2']]] },
    { nom: 'Écrire en RAM', but: 'Ranger R0 dans la case 200. Son adresse est déjà dans R1.', R: [12, 200, 7, 0], ok: function (M) { return M.ram[200] === 12; }, sol: [['R1', ['MAR']], ['R0', ['RAM']]] },
    { nom: 'Lire et ajouter', but: 'Ajouter à R0 le contenu de la case 200. Son adresse est dans R1.', R: [12, 200, 7, 0], ram: 30, ok: function (M) { return M.R[0] === 42; }, sol: [['R1', ['MAR']], ['RAM', ['TMP']], ['R0', ['ACC']], ['ACC', ['R0']]] },
    { nom: 'Échanger', but: 'Échanger R0 et R1, sans toucher à R2 ni à R3.', R: [12, 30, 7, 99], ok: function (M) { return M.R.join() === '30,12,7,99'; }, sol: [['R0', ['ACC']], ['R1', ['R0']], ['ACC', ['R1']]] }
  ];
  function Manuel(host) {
    var M = new O.Machine(), mi = 0, e = '', s = [], op = 0, b1 = 0, n = 0, fini = false, demo = [], reussies = {};
    var bm = T.choix(T.boutons(T.commandes(host)), MISSIONS.map(function (m, k) { return [k, m.nom]; }), 0, function (k) { mi = k; charger(); });
    var but = el('p', 'or-but'); host.appendChild(but);
    var S = O.planche(host, O.formatMachine, 'La machine sans son unité de contrôle : les fils que vous levez s\'allument.', function () { return O.dessinerMachine(S, M, q(), { titre: 'C\'est vous', sous: n + (n > 1 ? ' battements' : ' battement') }); });
    function q() { var v = M.lire(e); return { e: e, s: s, op: op, b1: b1, d: false, p: 0, bus: v, u: O.calcul(op, v, b1 ? 1 : M.TMP, 0) }; }
    var info = T.infos(host, ['<b>R0</b> parle&nbsp;: 200 est sur le bus. <b>MAR</b>, <b>RAM</b> et <b>ACC</b> écoutent. L\'UAL calcule ADD et trouve 200. Faites battre l\'horloge.']);
    var tab = el('div', 'or-commandes'); host.appendChild(tab);
    function rangee(titre, coul, liste, cb) {
      var nom = el('span', 'or-rang', titre), p = el('p', 'dyn-btns'), o = {}; nom.style.color = coul; tab.appendChild(nom); tab.appendChild(p);
      liste.forEach(function (x) { o[x[0]] = D.bouton(p, x[1], function () { stop(); cb(x[0]); maj(); }); }); return o;
    }
    var be = rangee('qui parle (<i>e</i>)', C.vert, ['R0', 'R1', 'R2', 'R3', 'ACC', 'RAM'].map(function (x) { return [x, x]; }), function (x) { e = e === x ? '' : x; });
    var bs = rangee('qui écoute (<i>s</i>)', C.rose, ['R0', 'R1', 'R2', 'R3', 'TMP', 'ACC', 'MAR', 'RAM'].map(function (x) { return [x, x]; }), function (x) { var k = s.indexOf(x); if (k < 0) s = s.concat(x); else s = s.filter(function (z) { return z !== x; }); });
    var bo = rangee('UAL', '#8A5208', NOMS.slice(0, 7).map(function (x, k) { return [k, x]; }).concat([['b1', 'bus 1']]), function (x) { if (x === 'b1') b1 ^= 1; else op = x; });
    var bt = T.boutons(T.commandes(host));
    var bat = D.bouton(bt, 'Battement d\'horloge ▶', function () { stop(); battre(); });
    D.bouton(bt, '↺ Recommencer', charger);
    D.bouton(bt, 'Montrer une solution', function () {
      charger(); var sol = MISSIONS[mi].sol, k = 0;
      function pose() { var z = sol[k]; e = z[0]; s = z[1]; op = z[2] || 0; b1 = z[3] || 0; maj(); }
      function suite() { if (k >= sol.length) return; pose(); demo.push(setTimeout(function () { battre(true); k++; demo.push(setTimeout(suite, 1100)); }, 1900)); }
      if (T.calme) for (; k < sol.length; k++) { pose(); battre(true); } else suite();
    });
    function stop() { demo.forEach(clearTimeout); demo = []; }
    function charger() { stop(); var m = MISSIONS[mi], k; for (k = 0; k < 256; k++) M.ram[k] = 0; M.raz(0); M.R = m.R.slice(); if (m.ram) M.ram[200] = m.ram; e = ''; s = []; op = 0; b1 = 0; n = 0; fini = false; but.innerHTML = '<b>Mission&nbsp;:</b> ' + m.but; maj(); }
    function battre(montre) {
      if (fini) return;
      if (e === 'ACC' && s.indexOf('ACC') >= 0) { info.innerHTML = '<b>Impossible.</b> Si ACC parle et écoute à la fois, son contenu retourne dans l\'UAL, qui le change, ce qui change ACC… Le circuit s\'emballe.'; return; }
      if (!s.length) { info.innerHTML = 'Personne n\'écoute&nbsp;: ce battement ne servirait à rien.'; return; }
      var z = q(), dit = s.map(function (x) { return x + ' = ' + (x === 'ACC' ? z.u.v : z.bus); }), vide = !e;
      s.forEach(function (x) { if (x === 'RAM') M.ecrire(x, z.bus); }); s.forEach(function (x) { if (x !== 'RAM') M.ecrire(x, x === 'ACC' ? z.u.v : z.bus); });
      n++; e = ''; s = []; op = 0; b1 = 0; fini = MISSIONS[mi].ok(M); maj();
      var mini = MISSIONS[mi].sol.length;
      info.innerHTML = fini ? (montre ? '<b>Voilà, en ' + n + ' battement' + (n > 1 ? 's' : '') + '.</b> Recommencez sans aide.' : '<b>Mission accomplie en ' + n + ' battement' + (n > 1 ? 's' : '') + '.</b> ' + (n > mini ? 'Il est possible de le faire en ' + mini + '.' : 'On ne peut pas faire mieux.'))
        : 'Enregistré&nbsp;: ' + dit.join(', ') + '.' + (vide ? ' Personne ne parlait, le bus était à 0.' : '');
      if (fini && !montre) { reussies[mi] = 1; bm[mi].innerHTML = '✓ ' + MISSIONS[mi].nom; }
    }
    function maj() {
      S.dessiner(); var k, z = q();
      for (k in be) be[k].setAttribute('aria-pressed', k === e);
      for (k in bs) bs[k].setAttribute('aria-pressed', s.indexOf(k) >= 0);
      for (k in bo) bo[k].setAttribute('aria-pressed', k === 'b1' ? !!b1 : +k === op);
      bat.disabled = fini;
      if (fini) return;
      info.innerHTML = !e && !s.length ? (n ? 'Au transfert suivant.' : 'Choisissez qui parle et qui écoute, puis faites battre l\'horloge.')
        : (e ? '<b>' + e + '</b> parle&nbsp;: ' + z.bus + ' est sur le bus. ' : 'Personne ne parle. ')
          + (s.length ? '<b>' + s.join('</b>, <b>').replace(/, (?=[^,]*$)/, ' et ') + '</b> ' + (s.length > 1 ? 'écoutent' : 'écoute') + '. ' : 'Personne n\'écoute encore. ')
          + (s.indexOf('ACC') >= 0 ? 'L\'UAL calcule ' + NOMS[op] + ' et trouve ' + z.u.v + '. ' : '') + (e && s.length ? 'Faites battre l\'horloge.' : '');
    }
    charger();
  }

  /* ================================================================ L'ASSEMBLEUR
     Accepte des étiquettes (« tour: »), des commentaires (« ; … ») et des nombres de -128 à 255. */
  var MODELE = { ADD: 2, AND: 2, OR: 2, XOR: 2, CMP: 2, LD: 2, ST: 2, SHR: 1, SHL: 1, NOT: 1, JMPR: 1, DATA: 'd', JMP: 'a', CLF: 0 };
  function assembler(src) {
    var et = {}, L = [], err = null, ad = 0;
    function faute(n, m) { if (!err) err = { n: n, m: 'Ligne ' + n + '&nbsp;: ' + m }; }
    function propre(x) { return x.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
    src.split('\n').forEach(function (l, i) {
      l = l.replace(/;.*/, '').trim(); var m;
      while ((m = /^([A-Za-zÀ-ÿ_][\wÀ-ÿ]*)\s*:\s*/.exec(l))) { var nom = m[1].toLowerCase(); if (et[nom] !== undefined) faute(i + 1, 'l\'étiquette «&nbsp;' + nom + '&nbsp;» existe déjà.'); et[nom] = ad; l = l.slice(m[0].length); }
      if (!l) return;
      var t = l.split(/[\s,]+/), op = t[0].toUpperCase(), k = /^J[CAEZ]+$/.test(op) ? 'a' : MODELE[op];
      L.push({ n: i + 1, ad: ad, op: op, k: k, t: t.slice(1).filter(Boolean) }); ad += k === 'd' || k === 'a' ? 2 : 1;
    });
    function reg(x) { return /^r[0-3]$/i.test(x || ''); }
    function val(x) { x = (x || '').toLowerCase(); if (et[x] !== undefined) return et[x]; if (!/^-?\d+$/.test(x)) return null; return +x >= -128 && +x <= 255 ? +x & 255 : null; }
    L.forEach(function (q) {
      var t = q.t, v, op = q.op;
      if (q.k === undefined) { faute(q.n, op === 'IN' || op === 'OUT' ? 'aucun périphérique n\'est branché ici.' : 'je ne connais pas «&nbsp;' + propre(op) + '&nbsp;».'); return; }
      if (q.k === 2 && !(t.length === 2 && reg(t[0]) && reg(t[1]))) { faute(q.n, 'il faut deux registres, comme dans ' + op + ' R0, R1.'); return; }
      if (q.k === 1 && !(t.length === 1 && reg(t[0]))) { faute(q.n, 'il faut un registre, comme dans ' + op + ' R0.'); return; }
      if (q.k === 0 && t.length) { faute(q.n, op + ' s\'écrit seul.'); return; }
      if (q.k === 'd') { v = val(t[1]); if (!(t.length === 2 && reg(t[0])) || v === null) { faute(q.n, 'il faut un registre et un nombre d\'un octet, comme dans DATA R0, 42.'); return; } t = [t[0], v]; }
      if (q.k === 'a') { v = val(t[0]); if (t.length !== 1 || v === null) { faute(q.n, 'l\'adresse ou l\'étiquette du saut est introuvable.'); return; } t = [v]; }
      q.l = (op + ' ' + t.join(', ').toUpperCase()).trim(); q.o = O.coder(q.l);
    });
    if (ad > 256) faute(L[L.length - 1].n, 'le programme ne tient plus dans la mémoire.');
    return { err: err, L: L, fin: ad };
  }
  function installer(P, r0, r1) { var M = new O.Machine(); P.L.forEach(function (q) { q.o.forEach(function (x, k) { M.ram[q.ad + k] = x; }); }); M.R = [r0, r1, 0, 0]; return M; }
  function courir(M, P, max) { var n = 0; while (!(M.pas === 1 && M.IAR === P.fin)) { if (n++ > max) return -1; M.etape(); } return n; }
  O.assembler = assembler;

  var DEFIS = [
    { nom: 'Premier pas', but: 'Mettre 42 dans R2.', f: function () { return 42; }, dep: 'DATA R2, 41    ; il manque 1', sol: 'DATA R2, 42' },
    { nom: 'Soustraire', but: 'Mettre R1 − R0 dans R2. Un résultat négatif s\'écrit avec 256 de plus.', f: function (a, b) { return (b - a) & 255; }, dep: 'NOT R0         ; un début', sol: 'NOT R0\nDATA R2, 1\nADD R0, R2     ; R2 vaut maintenant -R0\nCLF            ; oublier la retenue\nADD R1, R2' },
    { nom: 'Le plus grand', but: 'Mettre dans R2 le plus grand des deux nombres R0 et R1.', f: function (a, b) { return Math.max(a, b); }, dep: 'CMP R0, R1\nJA premier     ; si R0 > R1\n\npremier:\n', sol: 'XOR R2, R2     ; R2 = 0\nCMP R0, R1\nJA premier\nOR R1, R2      ; copie R1\nJMP fin\npremier:\nOR R0, R2      ; copie R0\nfin:' },
    { nom: 'Compter les 1', but: 'Compter dans R2 les 1 de l\'écriture binaire de R0.', f: function (a) { var n = 0; while (a) { n += a & 1; a >>= 1; } return n; }, dep: 'tour:\nSHR R0         ; le bit tombe dans C\n', sol: 'XOR R2, R2\nXOR R3, R3     ; R3 reste nul\ntour:\nSHR R0         ; le bit tombe dans C\nADD R3, R2     ; ajoute 0 et la retenue\nOR R0, R0      ; R0 est-il vide ?\nJZ fin\nJMP tour\nfin:' },
    { nom: 'Libre', but: 'À vous de choisir. Voici un compte à rebours à partir de R0.', dep: 'DATA R1, -1\ntour:\nCLF\nADD R1, R0     ; un de moins\nJZ fin\nJMP tour\nfin:' }
  ];
  function Atelier(host) {
    var d = 0, textes = DEFIS.map(function (x) { return x.dep; }), P, M, r0 = 25, r1 = 60, tours = 0, defait = false;
    var bd = T.choix(T.boutons(T.commandes(host)), DEFIS.map(function (x, k) { return [k, x.nom]; }), 0, function (k) { d = k; ta.value = textes[k]; ouvrir(); });
    var but = el('p', 'or-but'); host.appendChild(but);
    var duo = el('div', 'dyn-duo or-etabli'), g = el('div'), dr = el('div'); g.style.flex = '1 1 16rem'; dr.style.flex = '1 1 17rem'; duo.appendChild(g); duo.appendChild(dr); host.appendChild(duo);
    var ta = el('textarea', 'or-code'); ta.spellcheck = false; ta.rows = 12; ta.setAttribute('aria-label', 'Votre programme en assembleur'); ta.setAttribute('autocapitalize', 'off'); ta.setAttribute('autocomplete', 'off'); g.appendChild(ta);
    var cadre = el('div', 'or-traduit'), tab = el('table', 'or-liste'); cadre.appendChild(tab); dr.appendChild(cadre);
    var info = T.infos(host, ['<b>Pas encore.</b> Avec R0 = 200 et R1 = 200, on attend 200 dans R2, et votre programme y laisse 200. Ces valeurs sont chargées&nbsp;: déroulez-le pas à pas.']);
    var reg = el('div', 'or-regs or-regs-ligne'); host.appendChild(reg);
    var ctl = T.commandes(host), bt = T.boutons(ctl), actifs = [];
    actifs.push(D.bouton(bt, 'Instruction ▶', function () { if (fini()) charger(); do M.etape(); while (M.pas !== 1); tours++; montrer(fini() ? bilan() : 'Prochaine instruction à l\'adresse ' + M.IAR + '.'); }));
    actifs.push(D.bouton(bt, 'Exécuter ▶▶', function () { if (fini()) charger(); var n = courir(M, P, 60000); if (n >= 0) tours += Math.round(n / 6); montrer(n < 0 ? '<b>Le programme ne s\'arrête pas.</b> Après 10&#8239;000 instructions, il n\'a toujours pas atteint sa fin.' : bilan()); }));
    D.bouton(bt, '↺ Début', function () { ouvrir(); });
    var bv = D.bouton(bt, 'Vérifier', verifier), bs = D.bouton(bt, 'Voir une solution', function () { if (ta.value === DEFIS[d].sol) return; ta.value = DEFIS[d].sol; defait = true; ouvrir(); });
    actifs.push(bv);
    var gr = T.grille(ctl), c0 = D.slider(gr, 'R0 au départ', 0, 255, 1, r0, function (v) { return Math.round(v); }, function (v) { r0 = v; ouvrir(); }), c1 = D.slider(gr, 'R1 au départ', 0, 255, 1, r1, function (v) { return Math.round(v); }, function (v) { r1 = v; ouvrir(); });
    ta.addEventListener('input', function () { textes[d] = ta.value; defait = false; ouvrir(); });
    function fini() { return M.pas === 1 && M.IAR === P.fin; }
    function bilan() { return '<b>Programme terminé</b>, en ' + tours + ' instruction' + (tours > 1 ? 's' : '') + '. R2 contient ' + M.R[2] + '.'; }
    function charger() { M = installer(P, r0, r1); tours = 0; }
    function ouvrir() {
      but.innerHTML = '<b>' + (DEFIS[d].f ? 'Défi' : 'Libre') + '&nbsp;:</b> ' + DEFIS[d].but; bv.style.display = bs.style.display = DEFIS[d].f ? '' : 'none';
      P = assembler(ta.value); actifs.forEach(function (b) { b.disabled = !!P.err || !P.L.length; });
      if (P.err) { ta.classList.add('faute'); info.innerHTML = '<b>' + P.err.m.replace('&nbsp;: ', '&nbsp;:</b> '); return; }
      ta.classList.remove('faute'); charger();
      tab.innerHTML = '<thead><tr><th>adresse</th><th>langage machine</th><th>assembleur</th></tr></thead><tbody>' + P.L.map(function (q) { return '<tr data-a="' + q.ad + '"><td>' + q.ad + '</td><td>' + q.o.map(function (v) { return O.bin(v); }).join('<br>') + '</td><td>' + q.l + '</td></tr>'; }).join('') + '<tr data-a="' + P.fin + '"><td>' + P.fin + '</td><td></td><td class="fin">fin</td></tr></tbody>';
      montrer(P.L.length ? 'Programme traduit&nbsp;: ' + P.fin + ' octet' + (P.fin > 1 ? 's' : '') + '. Exécutez, ou avancez instruction par instruction.' : 'Écrivez une première instruction, par exemple DATA R2, 42.');
    }
    function verifier() {
      var cas = [[0, 0], [255, 255], [0, 255], [255, 0], [1, 1], [128, 127], [127, 128]], k, f = DEFIS[d].f; while (cas.length < 40) cas.push([O.hasard(), O.hasard()]);
      for (k = 0; k < cas.length; k++) {
        var X = installer(P, cas[k][0], cas[k][1]), n = courir(X, P, 60000), v = f(cas[k][0], cas[k][1]);
        if (n >= 0 && X.R[2] === v) continue;
        r0 = cas[k][0]; r1 = cas[k][1]; c0.set(r0); c1.set(r1); charger();
        montrer('<b>Pas encore.</b> Avec R0 = ' + r0 + ' et R1 = ' + r1 + (n < 0 ? ', votre programme ne s\'arrête pas.' : ', on attend ' + v + ' dans R2, et votre programme y laisse ' + X.R[2] + '.') + ' Ces valeurs sont chargées&nbsp;: déroulez-le pas à pas.'); return;
      }
      montrer('<b>Juste, quarante fois sur quarante.</b> ' + (defait ? 'Mais cette solution n\'était pas la vôtre…' : 'Votre programme occupe ' + P.fin + ' octet' + (P.fin > 1 ? 's' : '') + '.'));
      if (!defait) bd[d].innerHTML = '✓ ' + DEFIS[d].nom;
    }
    function montrer(m) {
      [].forEach.call(tab.querySelectorAll('tr[data-a]'), function (r) { var i = +r.getAttribute('data-a') === M.IAR; r.className = i ? 'ici' : ''; if (i) { var h = r.offsetTop; if (h < cadre.scrollTop + 24 || h + r.offsetHeight > cadre.scrollTop + cadre.clientHeight) cadre.scrollTop = Math.max(0, h - 60); } });
      reg.innerHTML = M.R.map(function (v, k) { return '<div class="or-reg"><b>R' + k + '</b><i>' + O.bin(v) + '</i><em>' + v + '</em></div>'; }).join('') + '<div class="or-drap">' + ['C', 'A', 'E', 'Z'].map(function (x) { return '<span class="' + (M.F[x] ? 'un' : '') + '">' + x + ' ' + M.F[x] + '</span>'; }).join('') + '</div>';
      info.innerHTML = m;
    }
    ta.value = textes[0]; ouvrir();
  }
  O.DEFIS = DEFIS; O.MISSIONS = MISSIONS; O.courir = courir; O.installer = installer;

  T.poser({ 'or-manuel': Manuel, 'or-atelier': Atelier });
})();
