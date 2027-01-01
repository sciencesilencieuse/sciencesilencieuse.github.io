/* Analyse en composantes principales : l'explorateur de composantes (window.ACP.explorateur).
   Un menu (l'éboulis) passe d'une composante à l'autre. À gauche la carte des scores, à droite les charges ; un clic sur
   une variable montre sa carte, un clic sur un département détaille son score. Les commentaires sont écrits dans la page :
     <div class="acp-txt" data-jeu="panache" data-k="3" data-plus="75" data-titre="Ouvriers contre artisans">…</div>
   data-plus = département dont le score doit être positif (le signe d'une composante est arbitraire).
   Conteneurs : <div class="acp-france"></div>, <div class="acp-prenoms"></div>, <div class="acp-sup"></div>, <div class="acp-epreuve"></div>, <div class="acp-nuage"></div> */
(function () {
  'use strict';
  var A = window.ACP, D = window.Dyn, T = window.TQC;
  if (!A) return;
  var el = D.el, nb = A.nb, KMAX = 8;
  var CORSE = ['2A', '2B'];
  function codes(c) { return c === '20' ? CORSE : [c]; }

  /* jeu = { cle, dep: [codes], noms: [variables], cols: [[valeurs]], u(j) : unité, long } */
  function explorateur(host, geo, opt) {
    opt = opt || {};
    var nomDep = { '20': 'Corse' }; geo.dep.forEach(function (d) { nomDep[d.c] = d.n; });
    var textes = opt.textes || [], J = null, R = null, k = 0, sel = null, dep = null, tout = false, ligne = {};
    var eb = A.eboulis(host, KMAX, function (n) { sel = null; k = n; montrer(); });
    var titre = el('p', 'acp-titre'); titre.setAttribute('aria-live', 'polite'); host.appendChild(titre);
    var corps = el('div', 'acp-corps'), g = el('div', 'acp-g'), dr = el('div', 'acp-d'); corps.appendChild(g); corps.appendChild(dr); host.appendChild(corps);
    var C = A.carte(g, geo), leg = el('div', 'acp-leg', '<span></span><i></i><span></span>'); g.appendChild(leg);
    var info = el('p', 'fig-val dyn-info acp-info'); g.appendChild(info);
    var tete = el('div', 'acp-tete'), liste = el('div', 'acp-liste'), pied = el('p', 'dyn-btns acp-pied'); dr.appendChild(tete); dr.appendChild(liste); dr.appendChild(pied);
    var outils = el('div', 'acp-outils'); host.appendChild(outils);
    var idl = 'acp-dl-' + Math.random().toString(36).slice(2, 8);
    var lv = el('label', '', (opt.variable || 'Voir une variable') + ' '), iv = el('input'), dl = el('datalist'); iv.type = 'search'; iv.setAttribute('list', idl); iv.placeholder = opt.exemple || ''; dl.id = idl; lv.appendChild(iv); lv.appendChild(dl); outils.appendChild(lv);
    var ld = el('label', '', 'Détailler un département '), sd = el('select'); ld.appendChild(sd); outils.appendChild(ld);
    var comm = el('div', 'acp-comm'); host.appendChild(comm);
    iv.addEventListener('input', function () { var q = A.norm(iv.value.trim()), j = J ? J.noms.findIndex(function (n) { return A.norm(n) === q; }) : -1; iv.classList.toggle('acp-inconnu', false); if (j >= 0) { sel = j; montrer(); } });
    iv.addEventListener('change', function () { var q = A.norm(iv.value.trim()); iv.classList.toggle('acp-inconnu', !!q && !J.noms.some(function (n) { return A.norm(n) === q; })); });
    sd.addEventListener('change', function () { dep = sd.value || null; montrer(); });
    C.survol = function (c) { dire(c && ligne[c] !== undefined ? c : null); };
    C.clic = function (c) { if (ligne[c] === undefined) return; c = J.dep[ligne[c]]; dep = dep === c ? null : c; montrer(); };

    function valeurs() { return sel === null ? R.s[k] : R.Z[sel]; }
    function dire(c) {
      if (!c && dep) c = codes(dep)[0];
      if (!c) { info.textContent = sel === null ? 'Survolez ou touchez un département.' : 'Du bleu (sous la moyenne) au rouge (au-dessus).'; return; }
      var i = ligne[c], n = nomDep[J.dep[i]];
      info.innerHTML = '<b>' + n + '</b>&nbsp;: ' + (sel === null ? 'score ' + nb(R.s[k][i], 1) : nb(J.cols[sel][i]) + (J.u ? '&nbsp;' + J.u(sel) : ''));
    }
    function trouve(j) { return [].filter.call(textes, function (t) { return t.getAttribute('data-jeu') === J.cle && +t.getAttribute('data-k') === j + 1; })[0]; }
    function montrer() {
      if (!R) return; if (k >= R.K) k = 0;
      eb.choisir(k); var t = trouve(k), v = valeurs(), a = Array.from(v, Math.abs).sort(function (x, y) { return y - x; }), cap = a[Math.min(3, a.length - 1)] || 1, cum = 0, i;
      for (i = 0; i <= k; i++) cum += R.r[i];
      titre.innerHTML = '<b>Composante ' + (k + 1) + (t && t.getAttribute('data-titre') ? '&nbsp;: ' + t.getAttribute('data-titre') : '') + '</b><span>' + nb(100 * R.r[k], 1) + '&nbsp;% de l\'inertie, ' + nb(100 * cum, 0) + '&nbsp;% avec les précédentes</span>';
      if (!k) titre.querySelector('span').innerHTML = nb(100 * R.r[0], 1) + '&nbsp;% de l\'inertie';
      C.colorier(function (c) { return ligne[c] === undefined ? null : A.teinte(v[ligne[c]] / cap); }); C.choisir(dep ? codes(dep) : null);
      C.titre(sel === null ? 'Carte des scores des départements sur la composante ' + (k + 1) : 'Carte : ' + J.noms[sel]);
      var mi = Math.min.apply(null, v), ma = Math.max.apply(null, v), sp = leg.querySelectorAll('span');
      function dv(z) { return sel === null ? nb(z, 0) : nb(R.m[sel] + z * R.e[sel]); }
      sp[0].textContent = dv(mi); sp[1].textContent = dv(ma);
      leg.querySelector('i').style.background = 'linear-gradient(90deg,' + [-1, -0.6, -0.25, 0, 0.25, 0.6, 1].map(function (x) { return A.teinte(x); }).join(',') + ')';
      sd.value = dep || ''; lister(); dire(null);
      if (opt.textes) { comm.textContent = ''; comm.appendChild(t || el('p', 'acp-vide', J.muet || 'Pas de commentaire pour cet axe&nbsp;: à vous de l\'interpréter, ou de décider qu\'il ne veut rien dire.')); }
      if (opt.change) opt.change(J, R, k);
    }
    function lister() {
      var L = [], j, o, m, mob = window.innerWidth < 600, N = opt.lignes || (mob ? 7 : 10); pied.textContent = '';
      for (j = 0; j < R.p; j++) L.push(j);
      if (sel !== null) {
        var cr = []; for (j = 0; j < R.K && j < 6; j++) cr.push({ n: 'Composante ' + (j + 1), v: A.correlation(J.cols[sel], Array.from(R.s[j])), id: j });
        tete.innerHTML = '<b></b><br>Corrélation avec chaque axe'; tete.querySelector('b').textContent = J.noms[sel] + (J.u && J.u(sel) ? ' (' + J.u(sel) + ')' : '');
        A.barres(liste, cr, { max: 1 });
        D.bouton(pied, '← Retour à la composante ' + (k + 1), function () { sel = null; iv.value = ''; montrer(); }); return;
      }
      if (dep !== null) {
        var i = J.dep.indexOf(dep); L.forEach(function (j) { L[j] = { n: J.noms[j], v: R.Z[j][i] * R.v[k][j], id: j }; });
        L.sort(function (a, b) { return Math.abs(b.v) - Math.abs(a.v); }); m = L.slice(0, 2 * N - 4).sort(function (a, b) { return b.v - a.v; });
        var reste = R.s[k][i] - m.reduce(function (s, l) { return s + l.v; }, 0);
        tete.innerHTML = '<b>' + nomDep[dep] + '&nbsp;: score ' + nb(R.s[k][i], 1) + '</b><br>Valeur réduite × charge, variable par variable'; m.push({ sep: 'Toutes les autres, ensemble&nbsp;: ' + nb(reste, 2) });
        A.barres(liste, m, { clic: voir }); D.bouton(pied, '← Retour aux charges', function () { dep = null; montrer(); }); return;
      }
      L.sort(function (a, b) { return R.v[k][b] - R.v[k][a]; }); L = L.map(function (j) { return { n: J.noms[j], v: R.v[k][j], id: j }; });
      if (!tout && L.length > 2 * N) L = L.slice(0, N).concat([{ sep: '… ' + (L.length - 2 * N) + ' autres …' }], L.slice(-N)); else if (tout && L.length > 80) L = L.slice(0, 40).concat([{ sep: '…' }], L.slice(-40));
      tete.innerHTML = '<b>Charges</b>&nbsp;: la recette de l\'axe<br>Touchez une variable pour voir sa carte'; A.barres(liste, L, { clic: voir, dec: R.p > 300 ? 3 : 2 });
      if (R.p > 2 * N) D.bouton(pied, tout ? 'Voir l\'essentiel' : R.p > 80 ? 'Voir 80 variables' : 'Voir les ' + R.p + ' variables', function () { tout = !tout; montrer(); });
    }
    function voir(j) { sel = j; iv.value = J.noms[j]; montrer(); }

    var api = {
      poser: function (jeu, k0) {
        J = jeu; sel = null; iv.value = ''; ligne = {};
        J.dep.forEach(function (c, i) { codes(c).forEach(function (d) { ligne[d] = i; }); }); if (dep && J.dep.indexOf(dep) < 0) dep = null;
        R = J.acp || (J.acp = A.calculer(J.cols, 10));
        for (var j = 0; j < R.K; j++) { var t = trouve(j), c = t && t.getAttribute('data-plus') || J.plus, i = J.dep.indexOf(c); if (i >= 0 && R.s[j][i] < 0) A.retourner(R, j); }
        eb.poser(R.r); if (k0 !== undefined) k = k0; if (k >= Math.min(R.K, KMAX)) k = 0;
        if (J.cols.length <= 2500) { dl.innerHTML = J.noms.slice(0, 1700).map(function (n) { return '<option value="' + n.replace(/"/g, '&quot;') + '">'; }).join(''); }
        sd.innerHTML = '<option value="">—</option>' + J.dep.map(function (c) { return '<option value="' + c + '">' + nomDep[c] + '</option>'; }).join('');
        montrer();
        var ici = J; if (J.h) eb.hasard(J.h, R.r); else setTimeout(function () { ici.h = A.hasard(ici.cols, ici.cols.length > 400 ? 3 : ici.cols.length > 60 ? 8 : 60); if (J === ici) eb.hasard(ici.h, R.r); }, 250);
      }
    };
    return api;
  }

  /* ------------------------------------------------------------------ jeux de données */
  function parHab(col, pop, m) { return col.map(function (v, i) { return v / pop[i] * m; }); }
  function transposer(X) { return X[0].map(function (_, j) { return X.map(function (l) { return l[j]; }); }); }
  var JEUX = {
    /* le panaché (six dimensions, quatre indicateurs chacune) ou tout le catalogue */
    insee: function (tout) {
      return Promise.all([A.charger('insee.json'), A.charger('indicateurs.json')]).then(function (q) {
        var I = {}, l = []; q[1].indicateurs.forEach(function (i) { I[i.id] = i; if (tout) l.push(i.id); }); if (!tout) q[1].panache.forEach(function (d) { l = l.concat(d[1]); });
        return { cle: tout ? 'insee' : 'panache', dep: q[0].dep, ids: l, panache: q[1].panache, cat: q[1].indicateurs, val: q[0].val, noms: l.map(function (i) { return I[i].nom; }), cols: l.map(function (i) { return q[0].val[i]; }), u: function (j) { return I[l[j]].u; } };
      });
    },
    equip: function () {
      return A.charger('equipements.json').then(function (d) { return { cle: 'equip', dep: d.dep, noms: d.noms, cols: d.X.map(function (c) { return parHab(c, d.pop, 1e4); }), u: function () { return 'pour 10\u00a0000 habitants'; } }; });
    },
    prenoms: function (p) {
      return A.charger('prenoms-' + p + '.json').then(function (d) { return { cle: p, plus: '93', dep: d.dep, noms: d.noms, cols: d.X.map(function (c) { return c.map(function (v, i) { return 100 * v / d.tot[i]; }); }), u: function () { return '% des naissances'; } }; });
    }
  };
  var garde = {};
  function jeu(t, a) { var c = t + (a || ''); return garde[c] || (garde[c] = JEUX[t](a)); }
  function panne(host) { return function (e) { console.error(e); host.appendChild(el('p', 'acp-vide', 'Les données n\'ont pas pu être chargées. Rechargez la page pour réessayer.')); }; }

  function monter(host, choix, v0, opt) {
    var textes = [].slice.call(host.querySelectorAll('.acp-txt')); textes.forEach(function (t) { t.remove(); });
    A.approche(host, function () {
      A.charger('carte.json').then(function (geo) {
        var box = T.boutons(host); box.classList.add('acp-jeux'); opt.textes = textes;
        var E = explorateur(host, geo, opt), attendu;
        function aller(c, k) { attendu = c; host.classList.add('acp-charge'); return choix.filter(function (q) { return q[0] === c; })[0][2]().then(function (j) { if (attendu !== c) return; host.classList.remove('acp-charge'); E.poser(j, k); }).catch(panne(host)); }
        T.choix(box, choix, v0, function (c) { aller(c, 0); }); aller(v0, 0);
      }).catch(panne(host));
    });
  }
  function france(host) {
    monter(host, [['panache', 'Le panaché', function () { return jeu('insee'); }], ['insee', 'Tous les indicateurs', function () { return jeu('insee', 'tout'); }], ['equip', 'Commerces et services', function () { return jeu('equip'); }]], 'panache', { variable: 'Voir une variable', exemple: 'Pauvreté' });
  }
  function prenoms(host) {
    monter(host, [['1900', '1900-1919'], ['1920', '1920-1945'], ['1946', '1946-1965'], ['1966', '1966-1985'], ['1986', '1986-1999'], ['2000', '2000-2020'], ['2016', '2016-2025']].map(function (p) { return [p[0], p[1], function () { return jeu('prenoms', p[0]); }]; }), '2000', { variable: 'Voir un prénom', exemple: 'Alice' });
  }

  /* ACP du panaché, orientée une fois pour toutes : Paris à droite, la Seine-Saint-Denis du côté de la pauvreté */
  var SIGNES = ['75', '75', '93', '93'];
  function reference() {
    return jeu('insee').then(function (j) { var R = A.calculer(j.cols, 6); SIGNES.forEach(function (d, k) { if (R.s[k][j.dep.indexOf(d)] < 0) A.retourner(R, k); }); return { j: j, R: R }; });
  }

  /* variables supplémentaires : projetées sur les axes sans avoir servi à les calculer */
  function supplementaires(host) {
    A.approche(host, function () {
      Promise.all([reference(), A.charger('supplementaires.json'), A.charger('carte.json')]).then(function (q) {
        var j = q[0].j, R = q[0].R, nom = {}, I = {}; q[2].dep.forEach(function (d) { nom[d.c] = d.n; }); j.cat.forEach(function (i) { I[i.id] = i; });
        var V = q[1].vars.concat([['evh', 'Espérance de vie', 'ans (hommes)'], ['ineg', 'Inégalités', '(D9/D1)'], ['proc', 'Procurations', '% en 2026'], ['mars', 'Mariages de même sexe', '% des mariages']].map(function (v) { return { n: v[1], u: v[2], x: j.val[v[0]] }; }));
        V.forEach(function (v) { v.c = [0, 1, 2].map(function (k) { return A.correlation(v.x, Array.from(R.s[k])); }); });
        var pl = [0, 1], sel = V[0], box = T.boutons(host), U = 12.6;
        var P = A.plan(host, { aspect: function (w) { return w < 500 ? 1.05 : 0.72; }, aria: 'Départements et variables supplémentaires dans un plan de deux composantes' });
        var o = el('div', 'acp-outils'), l = el('label', '', 'Colorer selon '), s = el('select'); V.forEach(function (v, i) { var p = el('option', '', v.n); p.value = i; s.appendChild(p); }); l.appendChild(s); o.appendChild(l); host.appendChild(o);
        var inf = T.infos(host, ['Mariages de même sexe : corrélations 0,01 avec l\'axe 1, −0,19 avec l\'axe 2 et −0,01 avec l\'axe 3']);
        function dire(p) {
          if (p && p.i !== undefined) inf.innerHTML = '<b>' + p.t + '</b>&nbsp;: ' + nb(sel.x[p.i]) + '&nbsp;' + sel.u;
          else { var v = p && p.v || sel; inf.innerHTML = '<b>' + v.n + '</b>&nbsp;: corrélations ' + nb(v.c[0], 2) + ' avec l\'axe 1, ' + nb(v.c[1], 2) + ' avec l\'axe 2 et ' + nb(v.c[2], 2) + ' avec l\'axe 3'; }
        }
        function poser() {
          var a = pl[0], b = pl[1], t = sel.x.slice().sort(function (x, y) { return x - y; }), mi = t[4], ma = t[t.length - 5];
          P.poser({ u: U, ax: ['axe ' + (a + 1), 'axe ' + (b + 1)], pts: j.dep.map(function (d, i) { return { x: R.s[a][i], y: R.s[b][i], t: nom[d], r: 4.5, c: A.melange('#DCE6EE', '#004D80', D.clamp((sel.x[i] - mi) / (ma - mi), 0, 1)), b: '#8FA9BD', ct: '#64748B', i: i }; }).sort(function (x, y) { return Math.hypot(y.x, y.y) - Math.hypot(x.x, x.y); }),
            fl: V.filter(function (v) { return v !== sel; }).concat([sel]).map(function (v) { return { x: U * v.c[a], y: U * v.c[b], t: v.n, c: v === sel ? '#970E53' : '#B8680A', e: v === sel ? 3.4 : 1.4, mou: v !== sel, v: v }; }) }); dire();
        }
        T.choix(box, [['01', 'Axes 1 et 2'], ['02', 'Axes 1 et 3'], ['12', 'Axes 2 et 3']], '01', function (v) { pl = [+v[0], +v[1]]; poser(); });
        s.addEventListener('change', function () { sel = V[+s.value]; poser(); }); P.survol = dire; poser();
      }).catch(panne(host));
    });
  }

  /* mise à l'épreuve : on refait l'ACP avec un tableau amputé ou d'autres indicateurs, et l'on cherche les axes d'origine */
  function epreuve(host) {
    A.approche(host, function () {
      reference().then(function (q) {
        var j = q.j, R = q.R, IDF = ['75', '77', '78', '91', '92', '93', '94', '95'], tour = -1, NOMS = ['Axe 1', 'Axe 2', 'Axe 3', 'Axe 4'], th = {}; j.cat.forEach(function (i) { (th[i.th] = th[i.th] || []).push(i.id); });
        var box = T.boutons(host), ti = el('p', 'acp-titre'), eb, z = el('div', 'acp-epr'); ti.setAttribute('aria-live', 'polite'); host.appendChild(ti); eb = A.eboulis(host, 6, function () {}); host.appendChild(el('div', 'acp-tete', 'Part de chaque axe d\'origine retrouvée, en %')); host.appendChild(z); var inf = T.infos(host, ['L\'axe 4 passe sous le tiret orange : il ne dépasse plus le hasard.']);
        function essai(ids, hors, titre, neuf) {
          var g = j.dep.map(function (d, i) { return i; }).filter(function (i) { return hors.indexOf(j.dep[i]) < 0; }), c = ids.map(function (id) { return g.map(function (i) { return j.val[id][i]; }); }), N = A.calculer(c, 6), h = A.hasard(c, 60);
          var part = [0, 1, 2, 3].map(function (k) { var x = g.map(function (i) { return R.s[k][i]; }), s = 0, m; for (m = 0; m < (k < 3 ? 3 : 4); m++) s += Math.pow(A.correlation(x, Array.from(N.s[m])), 2); return 100 * s; });
          ti.innerHTML = '<b>' + titre + '</b><span>' + g.length + ' départements, ' + ids.length + ' indicateurs</span>'; if (neuf) ti.querySelector('span').textContent = neuf.join(', ');
          eb.poser(N.r); eb.hasard(h, N.r); A.barres(z, part.map(function (p, k) { return { n: NOMS[k], v: p, c: k < 3 ? '#006C65' : '#94A3B8' }; }), { max: 100, dec: 0, positif: true });
          var n = 0; while (n < 6 && N.r[n] > h[n]) n++; inf.innerHTML = '<b>' + n + ' axes</b> dépassent ici le hasard. Le quatrième pèse ' + nb(100 * N.r[3], 1) + '&nbsp;%, pour un seuil de ' + nb(100 * h[3], 1) + '&nbsp;%.';
        }
        function b(t, f) { D.bouton(box, t, f); }
        b('Le panaché entier', function () { essai(j.ids, [], 'Le panaché entier'); });
        b('Retirer Paris', function () { essai(j.ids, ['75'], 'Sans Paris'); });
        b('Retirer l\'Île-de-France', function () { essai(j.ids, IDF, 'Sans l\'Île-de-France'); });
        b('Retirer une dimension', function () { tour = (tour + 1) % j.panache.length; var d = j.panache[tour]; essai(j.ids.filter(function (i) { return d[1].indexOf(i) < 0; }), [], 'Sans la dimension «\u00a0' + d[0] + '\u00a0»'); });
        b('Tirer d\'autres indicateurs', function () { var l = []; Object.keys(th).forEach(function (t) { var c = th[t].slice(), k; for (k = 0; k < 4; k++) l.push(c.splice(Math.floor(Math.random() * c.length), 1)[0]); }); essai(l, [], 'Vingt-quatre indicateurs au hasard', l.map(function (i) { return j.cat.filter(function (c) { return c.id === i; })[0].nom; })); });
        essai(j.ids, [], 'Le panaché entier');
      }).catch(panne(host));
    });
  }
  /* les prénoms de 2000-2020 dans un plan de deux composantes */
  function nuage(host) {
    A.approche(host, function () {
      Promise.all([jeu('prenoms', '2000'), A.charger('carte.json')]).then(function (q) {
        var j = q[0], R = j.acp || (j.acp = A.calculer(j.cols, 10)), nom = { '20': 'Corse' }, signe = [1, 1, 1, 1]; q[1].dep.forEach(function (d) { nom[d.c] = d.n; });
        var gr = [['Paris', ['75', '92', '78'], '#970E53'], ['Seine-Saint-Denis et voisins', ['93', '94', '95', '91', '77'], '#B8680A'], ['Corse', ['20'], '#006C65'], ['Bretagne', ['22', '29', '35', '56', '44'], '#0B4F7C'], ['Alsace, Moselle', ['67', '68', '57'], '#6B4FA0'], ['Nord, Picardie', ['59', '62', '80', '02', '60'], '#B3261E']], coul = {};
        gr.forEach(function (g) { g[1].forEach(function (c) { coul[c] = g[2]; }); });
        var max = j.cols.map(function (c) { var m = 0; c.forEach(function (v, i) { if (v > c[m]) m = i; }); return j.dep[m]; });
        var box = T.boutons(host), P = A.plan(host, { zoom: true, aspect: function (w) { return w < 500 ? 1.05 : 0.72; }, aria: 'Prénoms dans le plan de deux composantes' }), pts = [];
        function poser(a, b) {
          pts = j.noms.map(function (n, i) { return { x: signe[a] * R.v[a][i] * Math.sqrt(R.l[a]), y: signe[b] * R.v[b][i] * Math.sqrt(R.l[b]), t: n, r: 2.6, c: coul[max[i]] || '#A8B3C2', ct: coul[max[i]] || '#64748B', d: max[i] }; });
          P.poser({ pts: pts, u: 0.85, ax: ['composante ' + (a + 1), 'composante ' + (b + 1)] }); dire();
        }
        T.choix(box, [[0, 'Composantes 1 et 2'], [1, 'Composantes 2 et 3'], [2, 'Composantes 3 et 4']], 1, function (a) { poser(a, a + 1); });
        host.appendChild(el('p', 'acp-cles', gr.map(function (g) { return '<span><i style="background:' + g[2] + '"></i>' + g[0] + '</span>'; }).join('') + '<span><i style="background:#A8B3C2"></i>ailleurs</span>'));
        var o = el('div', 'acp-outils'), l = el('label', '', 'Trouver un prénom '), i = el('input'); i.type = 'search'; i.placeholder = 'Marius'; l.appendChild(i); o.appendChild(l); host.appendChild(o);
        i.addEventListener('input', function () { var q = A.norm(i.value.trim()), p = pts.filter(function (p) { return A.norm(p.t) === q; })[0]; if (p) { P.montrer(p); dire(p); } });
        var inf = T.infos(host, ['Jean-Baptiste : le plus fréquent en Seine-Saint-Denis et ailleurs']);
        function dire(p) { inf.innerHTML = p ? '<b>' + p.t + '</b>&nbsp;: sa plus forte fréquence est en ' + nom[p.d] : j.noms.length + ' prénoms. La couleur dit où chacun est le plus fréquent.'; if (p) inf.innerHTML = '<b>' + p.t + '</b>&nbsp;: record de fréquence, ' + nom[p.d]; }
        P.survol = dire; poser(1, 2);
      }).catch(panne(host));
    });
  }

  A.explorateur = explorateur; A.jeu = jeu; A.panne = panne;
  T.poser({ 'acp-france': france, 'acp-prenoms': prenoms, 'acp-sup': supplementaires, 'acp-epreuve': epreuve, 'acp-nuage': nuage });
})();
