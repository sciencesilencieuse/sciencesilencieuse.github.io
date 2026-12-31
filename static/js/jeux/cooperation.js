/* Théorie des jeux, page « Naissance de la coopération ».
     je-ombre    ce que rapporte la trahison selon la chance de se revoir
     je-bruit    deux stratégies face à face, avec des erreurs
     je-voisins  le dilemme du prisonnier sur un damier (Nowak et May, 1992)
     je-pot      le pot commun, avec ou sans punition
   Gains du dilemme : 3 et 3, 5 et 0, 1 et 1. Nécessite dynsys.js, tqc/commun.js, jeux/outils.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, J = window.Jx;
  if (!D || !T || !J) return;
  var C = T.C, fr = J.fr, pc = J.pc, clamp = D.clamp, nf = D.nf, R = Math.random;

  /* ---------------------------------------------------------------- l'ombre du futur */
  function Ombre(host) {
    var w = 0.4, G = J.graphe(host, function (l) { return l < 480 ? 0.8 : 0.48; }, [0, 1, 0, 5], { aria: 'Gain moyen par tour face à donnant-donnant, selon la chance de rejouer ensemble', max: 640, tx: [[0, '0'], [0.5, '50\u00a0%'], [1, '100\u00a0%']], ty: [[0, '0'], [1, '1'], [3, '3'], [5, '5']], nx: 'chance de se revoir après chaque tour', ny: 'gain moyen par tour' }), Z = G.Z;
    G.et('coopérer', C.vert, 0.04, 3, 's', 0, -13); G.et('trahir toujours', C.rouge, 0.62, 2.52, 'e', -12, -12); G.et('un tour sur deux', C.ocre, 0.43, 3.55, 's', 0, 14);
    var bande = T.cadre(host, function (l) { return l < 480 ? 0.09 : 0.055; }, [0, 1, 0, 1], 'Un exemple de partie : une case par rencontre', 640), info = T.infos(host, fr('On se revoit en moyenne 2,5 fois. Le mieux face à donnant-donnant est de trahir un tour sur deux : l\'avenir ne pèse pas assez lourd.')), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl), n = 1;
    D.slider(gr, 'chance de se revoir', 0, 0.98, 0.01, w, function (v) { return pc(v); }, function (v) { w = v; partie(); });
    D.bouton(b, 'Une autre partie', partie);
    function partie() { n = 1; while (R() < w && n < 400) n++; dessiner(); }
    var g = [function () { return 3; }, function (x) { return 5 - 4 * x; }, function (x) { return 5 / (1 + x); }];
    function dessiner() {
      G.fond(); [C.vert, C.rouge, C.ocre].forEach(function (c, i) { T.trace(Z, g[i], 0, 1, 60, c, i ? 2.4 : 3.4); });
      T.trait(Z, 2 / 3, 0, 2 / 3, 5, C.vert, 1.2, [5, 5]); T.trait(Z, w, 0, w, 5, C.gris, 1.4); var v = g.map(function (f) { return f(w); }), k = v.indexOf(Math.max.apply(null, v));
      v.forEach(function (y, i) { T.rond(Z, w, y, i === k ? 7 : 4, [C.vert, C.rouge, C.ocre][i], '#fff'); });
      var q = bande.ctx, m = Math.min(n, 40), c = bande.W / 40; T.effacer(bande); for (var i = 0; i < m; i++) { q.fillStyle = J.melange('#0B4F7C', '#BFD3E3', i / 40); q.beginPath(); q.roundRect(i * c + 1, 1, c - 2, bande.H - 2, 3); q.fill(); }
      var moy = 1 / (1 - w); info.innerHTML = fr('On se voit en moyenne ' + nf(moy, 1) + ' fois (cette fois-ci : ' + n + '). ' + (w >= 2 / 3 ? 'Face à donnant-donnant, coopérer devient le meilleur calcul, même pour un égoïste.' : 'Face à donnant-donnant, le mieux est de ' + (k === 1 ? 'trahir toujours' : 'trahir un tour sur deux') + ' : l\'avenir ne pèse pas assez lourd.'));
    }
    T.suivre([Z, bande], dessiner); partie();
  }

  /* ---------------------------------------------------------------- la vendetta */
  /* 1 = coopérer ; m = mon dernier coup, o = le sien */
  var ST = {
    tft: ['Donnant-donnant', function (m, o) { return o; }], gen: ['Généreux', function (m, o) { return o || R() < 1 / 3 ? 1 : 0; }],
    pav: ['Gagne, reste', function (m, o) { return m === o ? 1 : 0; }], ran: ['Rancunier', function (m, o, s) { if (!o) s.r = 1; return s.r ? 0 : 1; }]
  };
  function gain(x, y) { return x ? (y ? 3 : 0) : (y ? 5 : 1); }
  function Bruit(host) {
    var cle = 'tft', e = 0.03, N = 48, a = 1, bb = 1, sa = {}, sb = {}, F = [], t = 0, som = 0, nb = 0;
    T.choix(T.boutons(host), Object.keys(ST).map(function (k) { return [k, ST[k][0]]; }), cle, function (k) { cle = k; raz(); });
    var Z = T.cadre(host, function (l) { return l < 480 ? 0.24 : 0.15; }, [0, N, 0, 1], 'Les coups des deux joueurs, tour après tour : vert s\'ils coopèrent, rouge s\'ils trahissent', 680);
    var G = J.graphe(host, function (l) { return l < 480 ? 0.5 : 0.26; }, [0, 300, 0, 3], { aria: 'Gain moyen par tour', max: 680, ty: [[0, '0'], [1, '1'], [2, '2'], [3, '3']], ny: 'gain moyen par tour', tx: [[0, '0'], [150, '150'], [300, '300']], nx: 'nombre de tours' });
    var info = T.infos(host, fr('Deux joueurs « Donnant-donnant », 3 % d\'erreurs : 2,27 points par tour, au lieu de 3 sans erreur.')), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl), M = [];
    D.slider(gr, 'erreurs', 0, 0.15, 0.01, e, function (v) { return pc(v); }, function (v) { e = v; raz(); });
    D.bouton(b, 'Provoquer une erreur', function () { force = 1; }); var force = 0;
    function raz() { a = bb = 1; sa = {}; sb = {}; F = []; M = []; som = nb = 0; if (T.calme) for (var i = 0; i < 300; i++) tour(); dessiner(); }
    function tour() {
      var f = ST[cle][1], x = f(a, bb, sa), y = f(bb, a, sb), ex = R() < e || force, ey = R() < e; force = 0; if (ex) x = 1 - x; if (ey) y = 1 - y;
      a = x; bb = y; F.push([x, y, ex, ey]); if (F.length > N + 1) F.shift(); som += (gain(x, y) + gain(y, x)) / 2; nb++; if (nb <= 300) M.push(som / nb);
    }
    function dessiner() {
      var g = Z.ctx, c = Z.W / N, h = Z.H / 2, d = F.length > N ? t : 0; T.effacer(Z);
      F.forEach(function (q, i) { [0, 1].forEach(function (j) { var X = (i - d) * c, Y = j * h; g.fillStyle = q[j] ? '#3D9C86' : '#D0483E'; g.beginPath(); g.roundRect(X + 1, Y + 2, c - 2, h - 4, 3); g.fill(); if (q[j + 2]) { g.fillStyle = '#fff'; g.beginPath(); g.arc(X + c / 2, Y + h / 2, Math.min(c * 0.22, 4), 0, D.TAU); g.fill(); } }); });
      G.fond(); G.serie(M, C.bleu, 2.4); if (M.length) T.rond(G.Z, M.length - 1, M[M.length - 1], 4.5, C.bleu, '#fff');
      info.innerHTML = fr('Deux joueurs « ' + ST[cle][0] + ' », ' + pc(e) + ' d\'erreurs : ' + (nb ? nf(som / nb, 2) : '3') + ' points par tour, au lieu de 3 sans erreur.');
    }
    var an = T.animer(host, function (dt) { t += dt * (nb < 60 ? 9 : 26); while (t >= 1) { t -= 1; tour(); } dessiner(); }, b);
    T.suivre([Z, G.Z], dessiner); raz();
  }

  /* ---------------------------------------------------------------- le damier de Nowak et May */
  function Voisins(host) {
    var n = 99, a, av, v = 1.9, H = [], t = 0, COUL = [J.hex('#C2372B'), J.hex('#1F5F93'), J.hex('#F2C14E'), J.hex('#4FAE8C')];           // traître, coopérateur, nouveau traître, nouveau coopérateur
    var d = T.duo(host), Z = J.damier(d[0], n, n, 'Damier de joueurs qui coopèrent ou trahissent'), G = J.graphe(d[1], 0.86, [0, 200, 0, 1], { aria: 'Part des coopérateurs au fil des générations', tx: [[0, '0'], [100, '100'], [200, '200']], ty: [[0, '0'], [0.5, '50\u00a0%'], [1, '100\u00a0%']], nx: 'générations', ny: 'part de coopérateurs' });
    var info = T.infos(host, fr('Génération 1000 : 32 % de coopérateurs. Cliquez sur le damier pour y placer des traîtres.')), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'gain de la trahison', 1, 2.2, 0.05, v, function (x) { return nf(x, 2); }, function (x) { v = x + 0.001; });
    D.bouton(b, 'Un seul traître', function () { debut(0); }); D.bouton(b, 'Départ au hasard', function () { debut(1); });
    function debut(h) { a = new Uint8Array(n * n); for (var i = 0; i < n * n; i++) a[i] = h ? +(R() < 0.8) : 1; if (!h) a[(n * n - 1) / 2] = 0; av = a.slice(); H = []; t = 0; noter(); if (T.calme) for (i = 0; i < 60; i++) pas(); else if (an && !an.anime) an.marche(true); dessiner(); }
    function noter() { var s = 0; for (var i = 0; i < n * n; i++) s += a[i]; H.push(s / n / n); if (H.length > 201) H.shift(); }
    function pas() {
      var s = new Float32Array(n * n), c = new Uint8Array(n * n), x, y, i, X, Y, k;
      for (y = 0; y < n; y++) for (x = 0; x < n; x++) { k = 0; for (Y = Math.max(0, y - 1); Y <= Math.min(n - 1, y + 1); Y++) for (X = Math.max(0, x - 1); X <= Math.min(n - 1, x + 1); X++) k += a[Y * n + X]; i = y * n + x; s[i] = a[i] ? k : v * k; }
      for (y = 0; y < n; y++) for (x = 0; x < n; x++) { i = y * n + x; var m = s[i], r = a[i]; for (Y = Math.max(0, y - 1); Y <= Math.min(n - 1, y + 1); Y++) for (X = Math.max(0, x - 1); X <= Math.min(n - 1, x + 1); X++) if (s[Y * n + X] > m + 1e-6) { m = s[Y * n + X]; r = a[Y * n + X]; } c[i] = r; }
      av = a; a = c; t++; noter();
    }
    T.glisser(Z, poser, poser); function poser(x, y) { x = Math.floor(x); y = n - 1 - Math.floor(y); if (x >= 0 && y >= 0 && x < n && y < n) { a[y * n + x] = 0; dessiner(); } }
    function dessiner() {
      var e = new Uint8Array(n * n); for (var i = 0; i < n * n; i++) e[i] = a[i] === av[i] ? a[i] : 2 + a[i]; Z.peindre(e, COUL);
      G.fond(); G.aire(H.map(function (_, i) { return i; }), H, 'rgba(31,95,147,.14)'); G.serie(H, C.bleu, 2.2); info.innerHTML = fr('Génération ' + t + ' : ' + pc(H[H.length - 1]) + ' de coopérateurs. Cliquez sur le damier pour y placer des traîtres.');
    }
    var h = 0, an = T.animer(host, function (dt) { h += dt; if (h > (t < 40 ? 0.13 : 0.07)) { h = 0; pas(); dessiner(); } }, b);
    T.suivre([Z, G.Z], dessiner); debut(0);
  }

  /* ---------------------------------------------------------------- le pot commun */
  function Pot(host) {
    var N = 40, puni = false, J0 = [], per = 0, M = [], i, u = 1, amendes = 0;
    var G = J.graphe(host, function (l) { return l < 480 ? 0.62 : 0.36; }, [0, 30, 0, 20], { aria: 'Mise moyenne dans le pot commun, manche après manche', max: 640, tx: [[0, '0'], [10, '10'], [20, '20'], [30, '30']], ty: [[0, '0'], [10, '10'], [20, '20']], nx: 'manches', ny: 'mise moyenne (sur 20 jetons)' }), Z = G.Z;
    var B = T.cadre(host, function (l) { return l < 480 ? 0.3 : 0.18; }, [0, N, 0, 20], 'La mise de chacun des quarante joueurs', 640);
    T.sous(host, 'Une barre par joueur. En rose, les profiteurs&nbsp;; en bleu, ceux qui donnent si les autres donnent.');
    var info = T.infos(host, fr('Manche 30, avec punition : on mise 19,5 jetons sur 20 en moyenne. Les amendes suffisent presque à être inutiles.')), b = T.boutons(T.commandes(host));
    var bp = D.bouton(b, 'Autoriser la punition', function () { puni = !puni; bp.textContent = puni ? 'Interdire la punition' : 'Autoriser la punition'; if (M.length >= 31) M = M.slice(-1); if (!an.anime) an.marche(true); });
    D.bouton(b, '↺ Recommencer', function () { puni = false; bp.textContent = 'Autoriser la punition'; debut(); });
    function debut() { J0 = []; for (var i = 0; i < N; i++) { var p = i % 10 < 3; J0.push({ p: p, m: p ? 6 * R() : 8 + 10 * R(), peur: 0, v: 0 }); } per = 0; M = []; amendes = 0; noter(); if (!an.anime && !T.calme) an.marche(true); if (T.calme) { for (i = 0; i < 12; i++) manche(); puni = true; for (i = 0; i < 14; i++) manche(); } dessiner(); }
    function noter() { M.push(J0.reduce(function (s, j) { return s + j.m; }, 0) / N); if (M.length > 31) M.shift(); }
    function manche() {
      var o = J0.slice().sort(function () { return R() - 0.5; }), g, k; amendes = 0;
      for (k = 0; k < N; k += 4) {
        g = o.slice(k, k + 4); var s = g.reduce(function (x, j) { return x + j.m; }, 0);
        g.forEach(function (j) {
          var autres = (s - j.m) / 3, ecart = Math.max(0, autres - j.m), am = 0; if (puni) g.forEach(function (q) { if (q !== j && !q.p && q.m > j.m + 1) am += Math.min(4, 0.5 * (q.m - j.m)); }); amendes += am > 0.5;
          if (j.p) { j.peur = puni ? clamp(j.peur + (am > 0.6 * 1 ? 0.28 : -0.015), 0, 1) : j.peur * 0.6; j.n = puni ? j.m + j.peur * (ecart * 0.8 + 1.2) - 0.25 : j.m * 0.62; }
          else j.n = puni ? j.m + 0.35 * (autres - j.m) + 0.9 + 0.3 * am : j.m + 0.55 * (autres - j.m) - 0.35;
        });
      }
      J0.forEach(function (j) { j.m = clamp(j.n + 0.4 * T.gauss(), 0, 20); }); per++; noter();
    }
    function dessiner() {
      G.fond(); G.aire(M.map(function (_, i) { return i; }), M, 'rgba(0,108,101,.13)'); G.serie(M, C.vert, 2.6); T.rond(Z, M.length - 1, M[M.length - 1], 5, C.vert, '#fff');
      var g = B.ctx, c = B.W / N; T.effacer(B); J0.forEach(function (j, i) { j.v += (j.m - j.v) * (T.calme ? 1 : 0.2); var h = Math.max(2, j.v / 20 * B.H); g.fillStyle = j.p ? '#C0427A' : '#3E7FAE'; g.beginPath(); g.roundRect(i * c + 1.5, B.H - h, c - 3, h, [3, 3, 0, 0]); g.fill(); });
      var m = M[M.length - 1]; info.innerHTML = fr('Manche ' + per + ', ' + (puni ? 'avec' : 'sans') + ' punition : on mise ' + nf(m, 1) + ' jetons sur 20 en moyenne. ' + (puni ? m > 17 ? 'La menace suffit : on ne punit presque plus.' : 'Les profiteurs apprennent.' : per < 4 ? 'Au début, beaucoup jouent le jeu.' : m < 4 ? 'Le pot est vide.' : 'Personne ne veut être le seul à payer.'));
    }
    var h = 0, an = T.animer(host, function (dt) { h += dt; if (h > 0.6) { h = 0; manche(); } dessiner(); }, b);
    T.suivre([Z, B], dessiner); debut();
  }

  T.poser({ 'je-ombre': Ombre, 'je-bruit': Bruit, 'je-voisins': Voisins, 'je-pot': Pot });
})();
