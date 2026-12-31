/* Théorie des jeux, page « Équilibres et dilemmes ».
     je-fleches   un jeu 2 × 2 : chaque flèche est une envie de changer, un équilibre est une case d'où rien ne part
     je-braess    un raccourci qui ralentit tout le monde
     je-ressort   la même chose avec deux ressorts : couper une ficelle fait monter le poids
     je-tiers     deviner les deux tiers de la moyenne
     je-plage     les glaciers sur la plage
   Nécessite dynsys.js, tqc/commun.js, jeux/outils.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, J = window.Jx;
  if (!D || !T || !J) return;
  var C = T.C, fr = J.fr, pc = J.pc, clamp = D.clamp, nf = D.nf;

  /* ---------------------------------------------------------------- suivre les flèches */
  /* g[i][j] = [gain de Bleu, gain de Rouge], Bleu choisit la ligne i, Rouge la colonne j */
  var JEUX = {
    dilemme: { n: 'Dilemme du prisonnier', l: ['coopérer', 'trahir'], g: [[[3, 3], [0, 5]], [[5, 0], [1, 1]]], t: 'Un seul équilibre, et c\'est une mauvaise case : chacun y gagne 1, alors que 3 chacun était possible.' },
    cerf: { n: 'Chasse au cerf', l: ['cerf', 'lièvre'], g: [[[4, 4], [0, 3]], [[3, 0], [3, 3]]], t: 'Deux équilibres. Le cerf rapporte plus à tous, mais personne n\'ose le chasser s\'il doute de l\'autre.' },
    route: { n: 'Rouler à droite ou à gauche', l: ['droite', 'gauche'], g: [[[1, 1], [-9, -9]], [[-9, -9], [1, 1]]], t: 'Deux équilibres aussi bons l\'un que l\'autre. Il faut seulement tomber d\'accord.' },
    defi: { n: 'Qui cédera ?', l: ['céder', 'foncer'], g: [[[2, 2], [1, 4]], [[4, 1], [-9, -9]]], t: 'Deux équilibres, où l\'un fonce et l\'autre cède. Chacun préfère le sien.' },
    tir: { n: 'Tir au but', l: ['gauche', 'droite'], g: [[[0, 1], [1, 0]], [[1, 0], [0, 1]]], t: 'Aucune case stable : la bille tourne sans fin. L\'équilibre existe, mais il est dans le hasard.' }
  };
  function Fleches(host) {
    var cle = 'dilemme', pos = [0, 0], de = null, u = 0, att = 0, b0 = T.boutons(host), ctl;
    T.choix(b0, Object.keys(JEUX).map(function (k) { return [k, fr(JEUX[k].n)]; }), cle, function (k) { cle = k; textes(); pos = [0, 0]; de = null; att = 0; if (!an.anime) an.marche(true); dessiner(); });
    var Z = T.cadre(host, function (w) { return w < 480 ? 0.92 : 0.66; }, [-0.52, 2.08, -0.05, 2.38], 'Les quatre cases d\'un jeu à deux joueurs, avec les flèches qui les relient', 560), e = {}, i, j;
    e.b = [T.etq(Z, '', -0.05, 1.5, 'e', C.bleu), T.etq(Z, '', -0.05, 0.5, 'e', C.bleu)]; e.r = [T.etq(Z, '', 0.5, 2.1, 'c', C.rose), T.etq(Z, '', 1.5, 2.1, 'c', C.rose)];
    T.etq(Z, '<b>Rouge</b>', 1, 2.29, 'c', C.rose); T.etq(Z, '<b>Bleu</b>', -0.05, 2.1, 'e', C.bleu); e.g = [[0, 0], [0, 0]];
    for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) e.g[i][j] = T.etq(Z, '', j + 0.5, 1.5 - i, 'c');
    var info = T.infos(host, fr(JEUX.cerf.t)); ctl = T.commandes(host); var b = T.boutons(ctl);
    function envies(p) { var g = JEUX[cle].g, o = [], i = p[0], j = p[1]; if (g[1 - i][j][0] > g[i][j][0]) o.push([1 - i, j]); if (g[i][1 - j][1] > g[i][j][1]) o.push([i, 1 - j]); return o; }
    function textes() { var q = JEUX[cle]; [0, 1].forEach(function (i) { e.b[i].texte(q.l[i]); e.r[i].texte(q.l[i]); [0, 1].forEach(function (j) { var g = q.g[i][j]; e.g[i][j].texte('<span style="font-size:1.35em"><b style="color:' + C.bleu + '">' + ('' + g[0]).replace('-', '−') + '</b><span style="color:#94A3B8"> ; </span><b style="color:' + C.rose + '">' + ('' + g[1]).replace('-', '−') + '</b></span>'); }); }); info.innerHTML = fr(q.t); }
    function centre(p) { return [p[1] + 0.5, 1.5 - p[0]]; }
    T.glisser(Z, function (x, y) { if (x < 0 || y < 0 || y > 2 || x > 2) return false; pos = [y > 1 ? 0 : 1, x < 1 ? 0 : 1]; de = null; att = 0.4; an.anime = true; if (an.bt) an.bt.textContent = '❚❚ Pause'; D.lancer(); return false; }, function () { });
    function dessiner() {
      var g = Z.ctx, i, j; T.effacer(Z);
      for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) {
        var st = !envies([i, j]).length, x = Z.px(j + 0.03), y = Z.py(2 - i - 0.03), w = Z.px(j + 0.97) - x, h = Z.py(1 - i + 0.03) - y;
        g.fillStyle = st ? '#E0F1EC' : '#F6F8FB'; g.strokeStyle = st ? C.vert : '#D5DEE8'; g.lineWidth = st ? 2.5 : 1.2; g.beginPath(); g.roundRect(x, y, w, h, 12); g.fill(); g.stroke();
      }
      for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) envies([i, j]).forEach(function (q) {
        var a = centre([i, j]), z = centre(q), v = q[0] !== i, c = v ? C.bleu : C.rose, d = 0.3;
        if (v) T.fleche(Z, a[0] + d, a[1] + (z[1] - a[1]) * 0.24, a[0] + d, a[1] + (z[1] - a[1]) * 0.78, c, 3.4, 13); else T.fleche(Z, a[0] + (z[0] - a[0]) * 0.24, a[1] - d, a[0] + (z[0] - a[0]) * 0.78, a[1] - d, c, 3.4, 13);
      });
      var p = centre(pos), k = u * u * (3 - 2 * u); if (de) { var o = centre(de); p = [o[0] + (p[0] - o[0]) * k, o[1] + (p[1] - o[1]) * k]; }
      var X = Z.px(p[0] - 0.33), Y = Z.py(p[1] + 0.3) - (de ? 14 * Math.sin(Math.PI * u) : 0), R = 9, q = g.createRadialGradient(X - 3, Y - 3, 1, X, Y, R); q.addColorStop(0, '#FCE1B0'); q.addColorStop(1, '#B8680A'); g.fillStyle = q; g.beginPath(); g.arc(X, Y, R, 0, D.TAU); g.fill();
    }
    var an = T.animer(host, function (dt) {
      if (de) { u += dt * 1.7; if (u >= 1) { de = null; u = 0; att = 0.5; } }
      else if ((att -= dt) < 0) { var o = envies(pos); if (o.length) { de = pos; pos = o[Math.floor(Math.random() * o.length)]; u = 0; } else if (att < -2.6) { pos = [Math.floor(Math.random() * 2), Math.floor(Math.random() * 2)]; att = 0.7; } }
      dessiner();
    }, b);
    T.suivre(Z, dessiner); textes(); dessiner();
  }

  /* ---------------------------------------------------------------- le paradoxe de Braess */
  function Braess(host) {
    var N = 4000, ouvert = false, f = [0.5, 0.5, 0], autos = [], i, t = 0;
    var noms = [['A', 0], ['B', 1], ['C', 2], ['D', 3]], P = [[0.06, 0.5], [0.42, 0.86], [0.58, 0.14], [0.94, 0.5]];      // départ, haut, bas, arrivée
    var Z = T.cadre(host, function (w) { return w < 480 ? 0.62 : 0.42; }, [0, 1, 0, 1], 'Un réseau de quatre routes entre un départ et une arrivée, avec un raccourci au milieu', 660);
    [['départ', 0.005, 0.35, 's'], ['arrivée', 0.995, 0.35, 'e']].forEach(function (q) { T.etq(Z, q[0], q[1], q[2], q[3], C.encre); });
    var er = [T.etq(Z, '', 0.17, 0.8, 'e', C.rose), T.etq(Z, '45 min', 0.75, 0.8, 's', C.doux), T.etq(Z, '45 min', 0.25, 0.2, 'e', C.doux), T.etq(Z, '', 0.83, 0.2, 's', C.rose), T.etq(Z, 'raccourci', 0.53, 0.55, 's', C.vert)];
    var info = T.infos(host, fr('Avec le raccourci, chacun met 80 minutes. Personne ne gagne à changer de route, et pourtant tous roulaient plus vite avant : 65 minutes.'));
    var G = J.graphe(host, function (w) { return w < 480 ? 0.62 : 0.34; }, [0, 10, 0, 100], { aria: 'Durée du trajet selon le nombre de voitures, avec et sans raccourci', max: 660, tx: [[0, '0'], [3, '3000'], [6, '6000'], [9, '9000']], ty: [[0, '0'], [45, '45'], [90, '90']], nx: 'nombre de voitures', ny: 'durée du trajet (min)' });
    var es = G.et('sans raccourci', C.bleu, 6.2, 66, 's', 0, 0), ea = G.et('avec', C.vert, 4.4, 97, 'e', 0, 0);
    var ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'nombre de voitures', 1000, 10000, 500, N, function (v) { return '' + Math.round(v); }, function (v) { N = v; dire(); });
    var bo = D.bouton(b, 'Ouvrir le raccourci', function () { ouvert = !ouvert; bo.textContent = ouvert ? 'Fermer le raccourci' : 'Ouvrir le raccourci'; dire(); });
    for (i = 0; i < 90; i++) autos.push({ r: i % 2, s: Math.random() * 2, v: 0.92 + 0.16 * Math.random() });
    function couts() { var a = (f[0] + f[2]) * N / 100, z = (f[1] + f[2]) * N / 100; return [a + 45, z + 45, a + z, a, z]; }
    function regler(dt) {                                   // chaque jour, quelques conducteurs passent à une route plus rapide
      var c = couts(), i, j; if (!ouvert) { var q = Math.min(f[2], dt * 0.8); f[2] -= q; f[0] += q / 2; f[1] += q / 2; }
      for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) if (c[i] > c[j] && (j < 2 || ouvert) && (i < 2 || ouvert)) { var m = Math.min(f[i], dt * 0.05 * (c[i] - c[j]) * (f[i] + 0.02) * (4000 / N)); f[i] -= m; f[j] += m; }
    }
    function eq(n, o) { var s = n / 200 + 45; if (!o) return s; return n <= 4500 ? n / 50 : n <= 9000 ? 90 : s; }
    function dire() {
      var s = eq(N, false), a = eq(N, true);
      info.innerHTML = fr(!ouvert ? 'Sans raccourci, les voitures se partagent les deux routes et chacun met ' + nf(s, 0) + ' minutes.' : a < s - 0.1 ? 'Peu de voitures : le raccourci fait gagner du temps, ' + nf(a, 0) + ' minutes au lieu de ' + nf(s, 0) + '.' : a > s + 0.1 ? 'Avec le raccourci, chacun met ' + nf(a, 0) + ' minutes. Personne ne gagne à changer de route, et pourtant tous roulaient plus vite avant : ' + nf(s, 0) + ' minutes.' : 'Ici, le raccourci ne change rien : ' + nf(a, 0) + ' minutes dans les deux cas.');
    }
    var R = [[0, 1, 3], [0, 2, 3], [0, 1, 2, 3]];
    function lieu(a) {                                      // position d'une voiture : s = avancement le long de sa route, une unité par tronçon
      var r = R[a.r], k = Math.min(r.length - 2, Math.floor(a.s)), u = a.s - k, p = P[r[k]], q = P[r[k + 1]]; return [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u];
    }
    function duree(a) { var c = couts(), r = R[a.r], k = Math.min(r.length - 2, Math.floor(a.s)), x = r[k], y = r[k + 1]; return x === 0 && y === 1 ? c[3] : x === 2 && y === 3 ? c[4] : x === 1 && y === 2 ? 4 : 45; }
    function route(i, j, coul, ep) { var g = Z.ctx; g.lineCap = 'round'; T.trait(Z, P[i][0], P[i][1], P[j][0], P[j][1], coul, ep); g.lineCap = 'butt'; }
    function dessiner() {
      var c = couts(), chaud = function (x) { return J.melange('#B9C6D4', '#C2410C', clamp((x - 10) / 50, 0, 1)); }; T.effacer(Z);
      route(1, 3, '#B9C6D4', 15); route(0, 2, '#B9C6D4', 15); route(0, 1, chaud(c[3]), 11); route(2, 3, chaud(c[4]), 11);
      if (ouvert) route(1, 2, '#7DB8AC', 11); else T.trait(Z, P[1][0], P[1][1], P[2][0], P[2][1], '#B9C6D4', 1.5, [4, 6]);
      autos.forEach(function (a) { var p = lieu(a); T.rond(Z, p[0], p[1], 3.6, a.r === 2 ? C.vert : C.bleu, '#fff'); });
      P.forEach(function (p, i) { T.rond(Z, p[0], p[1], i % 3 ? 7 : 10, '#fff', C.encre); });
      er[0].texte(nf(c[3], 0) + ' min'); er[3].texte(nf(c[4], 0) + ' min'); er[4].voir(ouvert);
      G.fond(); var z = G.Z, xs = [], s = [], a = [], k; for (k = 0; k <= 100; k++) { xs.push(k / 10); s.push(eq(k * 100, false)); a.push(eq(k * 100, true)); }
      z.ctx.fillStyle = 'rgba(179,38,30,.10)'; z.ctx.beginPath(); for (k = 30; k <= 90; k++) z.ctx.lineTo(z.px(xs[k]), z.py(a[k])); for (k = 90; k >= 30; k--) z.ctx.lineTo(z.px(xs[k]), z.py(s[k])); z.ctx.fill();
      T.courbe(z, xs, s, C.bleu, 2.6); T.courbe(z, xs, a, C.vert, 2.6); T.trait(z, N / 1000, 0, N / 1000, 100, C.gris, 1.2, [4, 4]);
      T.rond(z, N / 1000, f[0] * c[0] + f[1] * c[1] + f[2] * c[2], 6, C.rouge, '#fff');
    }
    var an = T.animer(host, function (dt) {
      for (var k = 0; k < 3; k++) regler(dt / 3);
      autos.forEach(function (a) { a.s += dt * a.v * 16 / Math.max(5, duree(a)); if (a.s >= R[a.r].length - 1) { a.s = 0; var x = Math.random(); a.r = x < f[0] ? 0 : x < f[0] + f[1] ? 1 : 2; } }); dessiner();
    }, b);
    T.suivre([Z, G.Z], dessiner); dire(); dessiner();
  }

  /* ---------------------------------------------------------------- les deux ressorts */
  function Ressort(host) {
    var coupe = false, y = 0, v = 0, L0 = 0.8, E = 1.4, ec = 0.35, lg = L0 + E + ec + 0.08, bas0 = 2 * (L0 + E) + ec, bas1 = L0 + E / 2 + lg;       // E : allongement d'un ressort sous le poids entier
    var Z = T.cadre(host, function (w) { return w < 480 ? 1.05 : 0.62; }, [-2.9, 2.9, -5.6, 0.25], 'Un poids suspendu à deux ressorts reliés par une ficelle', 520);
    var e1 = T.etq(Z, 'départ', 2.85, -bas0 - 0.2, 'e', C.doux), info = T.infos(host, fr('La ficelle est coupée, et le poids est monté. Les deux ressorts tirent maintenant côte à côte : chacun ne porte plus que la moitié du poids.')), b = T.boutons(T.commandes(host));
    var bo = D.bouton(b, '✂ Couper la ficelle rouge', function () { coupe = !coupe; bo.textContent = coupe ? 'Rattacher la ficelle' : '✂ Couper la ficelle rouge'; dire(); if (T.calme) { y = cible(); dessiner(); } else { an.anime = true; D.lancer(); } });
    function cible() { return coupe ? bas1 : bas0; }
    function dire() { info.innerHTML = fr(coupe ? 'La ficelle est coupée, et le poids est monté. Les deux ressorts tirent maintenant côte à côte : chacun ne porte plus que la moitié du poids.' : 'Le ressort du haut, la ficelle rouge et le ressort du bas se suivent : chaque ressort porte tout le poids. Les deux cordes grises sont détendues.'); }
    function ressort(x, a, c, coul) { var g = Z.ctx, n = 9, i; g.strokeStyle = coul; g.lineWidth = 3; g.lineJoin = 'round'; g.beginPath(); g.moveTo(Z.px(x), Z.py(-a)); var p = 0.12, d = c - a - 2 * p; g.lineTo(Z.px(x), Z.py(-a - p)); for (i = 0; i < 2 * n; i++) g.lineTo(Z.px(x + (i % 2 ? 0.19 : -0.19)), Z.py(-a - p - d * (i + 0.5) / (2 * n))); g.lineTo(Z.px(x), Z.py(-c + p)); g.lineTo(Z.px(x), Z.py(-c)); g.stroke(); }
    function corde(x0, a, x1, c, lon, coul, cote) { var g = Z.ctx, d = Math.hypot(x1 - x0, c - a), m = Math.sqrt(Math.max(0, lon * lon - d * d)) * 0.75; g.strokeStyle = coul; g.lineWidth = 2.4; g.beginPath(); g.moveTo(Z.px(x0), Z.py(-a)); g.quadraticCurveTo(Z.px((x0 + x1) / 2 + cote * m), Z.py(-(a + c) / 2), Z.px(x1), Z.py(-c)); g.stroke(); }
    function dessiner() {
      var g = Z.ctx, i, h = y; T.effacer(Z); g.fillStyle = '#64748B'; g.beginPath(); g.roundRect(Z.px(-1.5), Z.py(0.2), Z.px(1.5) - Z.px(-1.5), Z.py(0) - Z.py(0.2), 4); g.fill();
      T.trait(Z, -2.85, -bas0, 2.85, -bas0, C.gris, 1.4, [6, 5]);
      var a, c, k = Z.W < 420 ? 0.5 : 0.42;
      if (!coupe) { a = L0 + E + (h - bas0) / 2; c = a + ec; ressort(0, 0, a, C.bleu); g.setLineDash([]); T.trait(Z, 0, -a, 0, -c, C.rouge, 3.4); ressort(0, c, h, C.bleu); corde(-0.75, 0, -0.06, c, Math.hypot(0.69, c) + 0.14, '#94A3B8', -1); corde(0.06, a, 0.75, h, Math.hypot(0.69, h - a) + 0.14, '#94A3B8', 1); }
      else { a = h - lg; c = lg; ressort(0.42, 0, a, C.bleu); corde(0.42, a, 0.42, h, lg, '#64748B', 1); corde(-0.42, 0, -0.42, c, lg, '#64748B', -1); ressort(-0.42, c, h, C.bleu); T.trait(Z, 0.42, -a, 0.47, -a - 0.17, C.rouge, 3.4); T.trait(Z, -0.42, -c, -0.36, -c + 0.17, C.rouge, 3.4); }
      var X = Z.px(-0.95), W = Z.px(0.95) - X, Y = Z.py(-h), H = Z.py(-h - 0.62) - Y, q = g.createLinearGradient(X, 0, X + W, 0); q.addColorStop(0, '#94A3B8'); q.addColorStop(0.35, '#E2E8F0'); q.addColorStop(1, '#475569'); g.fillStyle = q; g.beginPath(); g.roundRect(X, Y, W, H, 9); g.fill();
      if (coupe && Math.abs(h - bas1) < 0.05) T.fleche(Z, 1.35, -bas0, 1.35, -h, C.vert, 3.4, 13);
    }
    var an = T.animer(host, function (dt) { for (var i = 0; i < 4; i++) { v += dt / 4 * (55 * (cible() - y) - 5.5 * v); y += v * dt / 4; } dessiner(); if (Math.abs(v) < 0.002 && Math.abs(y - cible()) < 0.002) { y = cible(); an.anime = false; dessiner(); } }, null, false);
    y = cible(); T.suivre(Z, dessiner); dire(); dessiner();
  }

  /* ---------------------------------------------------------------- les deux tiers de la moyenne */
  function Tiers(host) {
    var N = 1000, moi = 33, H = null, aff = null, moy = null, manche = 0, u = 0, hist = [], i;
    var G = J.graphe(host, function (w) { return w < 480 ? 0.72 : 0.42; }, [0, 100, 0, 130], { aria: 'Histogramme des nombres proposés par mille joueurs', max: 640, tx: [[0, '0'], [25, '25'], [50, '50'], [75, '75'], [100, '100']], nx: 'nombre proposé', m: [14, 14, 46, 40] }), Z = G.Z;
    var ec = G.et('', C.vert, 0, 130, 's', 0, 26), em = G.et('', C.ocre, 0, 130, 's', 0, 7), info = T.infos(host, fr('Manche 1 : la moyenne est de 35,2 et il fallait viser 23,5. Vous avez fait mieux que 100 % des joueurs. Une autre manche, maintenant que chacun a vu le résultat ?'));
    var ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl); D.slider(gr, 'votre nombre', 0, 100, 1, moi, function (v) { return '' + Math.round(v); }, function (v) { moi = v; dessiner(); });
    var bj = D.bouton(b, 'Jouer', jouer); D.bouton(b, '↺ Avec mille nouveaux joueurs', function () { manche = 0; moy = null; H = aff = null; ec.voir(false); em.voir(false); bj.textContent = 'Jouer'; info.innerHTML = fr('Mille joueurs attendent. Choisissez votre nombre, puis jouez.'); dessiner(); });
    function jouer() {
      var X = [], k, ref = moy, s = 0;
      for (k = 0; k < N; k++) {
        var z = Math.random(), x, n;
        if (!manche) x = z < 0.42 ? 100 * Math.random() : (n = z < 0.7 ? 1 : z < 0.9 ? 2 : z < 0.95 ? 3 : 9, 50 * Math.pow(2 / 3, n) + 2.2 * T.gauss());
        else { n = z < 0.12 ? 0 : z < 0.55 ? 1 : z < 0.86 ? 2 : 3; x = ref * Math.pow(2 / 3, n) * (1 + 0.13 * T.gauss()); if (Math.random() < 0.025) x = 100 * Math.random(); }
        x = clamp(Math.round(x), 0, 100); X.push(x); s += x;
      }
      moy = (s + moi) / (N + 1); manche++; H = []; for (k = 0; k < 50; k++) H.push(0); X.forEach(function (x) { H[Math.min(49, Math.floor(x / 2))]++; }); aff = H.map(function () { return 0; }); u = 0;
      var but = moy * 2 / 3, mieux = X.filter(function (x) { return Math.abs(x - but) > Math.abs(moi - but); }).length / N;
      info.innerHTML = fr('Manche ' + manche + ' : la moyenne est de ' + nf(moy, 1) + ' et il fallait viser ' + nf(but, 1) + '. Vous avez fait mieux que ' + pc(mieux) + ' des joueurs. ' + (manche < 2 ? 'Une autre manche, maintenant que chacun a vu le résultat ?' : manche > 5 ? 'La foule glisse vers l\'équilibre, zéro, sans jamais l\'atteindre tout à fait.' : ''));
      em.voir(true); ec.voir(true); em.texte('moyenne ' + nf(moy, 1)); ec.texte('à viser ' + nf(but, 1)); em.pose(moy, 130, 's', 5, 7); ec.pose(but, 130, 's', 5, 26); bj.textContent = 'Manche suivante'; if (T.calme) { u = 1; dessiner(); } else { an.anime = true; D.lancer(); }
    }
    function dessiner() {
      G.fond(); var g = Z.ctx, k, e = 1 - Math.pow(1 - u, 3); if (H) for (k = 0; k < 50; k++) { var h = Math.min(130, H[k]) * e, x = Z.px(2 * k), w = Z.px(2 * k + 2) - x - 1.2; if (!h) continue; g.fillStyle = 'rgba(11,79,124,.62)'; g.fillRect(x, Z.py(h), w, Z.py(0) - Z.py(h)); }
      if (H) { T.trait(Z, moy, 0, moy, 130 + G.v(14), C.ocre, 2.2); T.trait(Z, moy * 2 / 3, 0, moy * 2 / 3, 130 + G.v(33), C.vert, 2.6); }
      T.rond(Z, moi, 0, 7, C.rose, '#fff');
    }
    var an = T.animer(host, function (dt) { u = Math.min(1, u + dt * 1.6); dessiner(); if (u === 1) an.anime = false; }, null, false);
    T.suivre(Z, dessiner); ec.voir(false); em.voir(false); info.innerHTML = fr('Mille joueurs attendent. Choisissez votre nombre, puis jouez.'); dessiner();
  }

  /* ---------------------------------------------------------------- les glaciers sur la plage */
  function Plage(host) {
    var CO = [C.bleu, C.rose, C.vert, C.violet], n = 2, x = [0.25, 0.75], cib = x.slice(), tour = 0, att = 1, bi = [], i;
    for (i = 0; i < 90; i++) bi.push([(i * 0.61803) % 1, (i * 0.7549) % 1]);
    var b0 = T.boutons(host); T.choix(b0, [[2, '2 glaciers'], [3, '3 glaciers'], [4, '4 glaciers']], 2, function (v) { n = v; placer(); });
    var Z = T.cadre(host, function (w) { return w < 480 ? 0.5 : 0.32; }, [0, 1, 0, 1], 'Une plage vue de dessus, ses baigneurs et ses marchands de glaces', 660); Z.wrap.classList.add('je-rond');
    var info = T.infos(host, fr('Distance moyenne à parcourir pour une glace : 25,0 % de la plage. Bien répartis, les marchands la réduiraient à 12,5 %. Plus personne ne bouge : c\'est un équilibre.')), b = T.boutons(T.commandes(host));
    D.bouton(b, 'Bien les répartir', placer);
    function placer() { x = []; for (var i = 0; i < n; i++) x.push((2 * i + 1) / (2 * n)); cib = x.slice(); tour = 0; att = 1.2; calmes = 0; if (!an.anime) an.marche(true); }
    function part(k, y) { var g = 0, d = 1, eg = 1, i; for (i = 0; i < n; i++) if (i !== k) { if (Math.abs(cib[i] - y) < 1e-6) eg++; else if (cib[i] < y) g = Math.max(g, cib[i]); else d = Math.min(d, cib[i]); } var G0 = g > 0 || cib.some(function (c, i) { return i !== k && c < y - 1e-6; }) ? (y + g) / 2 : 0, D0 = cib.some(function (c, i) { return i !== k && c > y + 1e-6; }) ? (y + d) / 2 : 1; return (D0 - G0) / eg; }
    function jouer() {                                      // le marchand « tour » cherche la meilleure place, à petits pas s'il le peut
      var k = tour % n, y0 = cib[k], s0 = part(k, y0), best = y0, sb = s0 + 0.004, q, y, s; tour++;
      var nq = n === 4 ? 40 : 200; for (q = 0; q <= nq; q++) { y = q / nq; s = part(k, y); if (s > sb + 1e-9) { sb = s; best = y; } }
      if (best === y0) { calmes++; return; } calmes = 0;
      cib[k] = n === 3 ? best : y0 + clamp(best - y0, -0.05, 0.05); if (n !== 3 && part(k, cib[k]) < s0) cib[k] = best;
    }
    var calmes = 0;
    function dist() { var s = 0, k; for (k = 0; k <= 400; k++) { var y = k / 400, m = 1; for (var i = 0; i < n; i++) m = Math.min(m, Math.abs(x[i] - y)); s += m; } return s / 401; }
    function dessiner() {
      var g = Z.ctx, W = Z.W, H = Z.H, q = g.createLinearGradient(0, 0, 0, H), i, k; q.addColorStop(0, '#3F9CC0'); q.addColorStop(0.2, '#8CCBD8'); q.addColorStop(0.25, '#F4F1E2'); q.addColorStop(0.3, '#F2DFB4'); q.addColorStop(1, '#E9CE95'); g.fillStyle = q; g.fillRect(0, 0, W, H);
      g.fillStyle = '#8CCBD8'; g.beginPath(); g.moveTo(0, H * 0.18); for (k = 0; k <= 40; k++) g.lineTo(W * k / 40, H * (0.235 + 0.018 * Math.sin(k * 0.9 + 1.4 * temps))); g.lineTo(W, H * 0.18); g.fill();
      function proche(y) { var m = 9, r = 0; for (var i = 0; i < n; i++) { var d = Math.abs(x[i] - y); if (d < m - 1e-9) { m = d; r = i; } } return r; }
      var pas = 240; for (k = 0; k < pas; k++) { g.fillStyle = CO[proche((k + 0.5) / pas)]; g.fillRect(W * k / pas, H * 0.95, W / pas + 0.6, H * 0.05); }
      bi.forEach(function (p) { var c = CO[proche(p[0])], X = W * (0.02 + 0.96 * p[0]), Y = H * (0.36 + 0.52 * p[1]), r = W < 480 ? 3.6 : 5; g.fillStyle = 'rgba(120,80,20,.2)'; g.beginPath(); g.ellipse(X + 1.5, Y + 2, r, r * 0.8, 0, 0, D.TAU); g.fill(); g.fillStyle = c; g.globalAlpha = 0.75; g.beginPath(); g.arc(X, Y, r, 0, D.TAU); g.fill(); g.globalAlpha = 1; });
      var vus = {}; for (i = 0; i < n; i++) { var c = Math.round(x[i] * 60), h = vus[c] || 0; vus[c] = h + 1; parasol(g, W * clamp(x[i], 0.03, 0.97) + (h ? (h % 2 ? 1 : -1) * W * 0.022 : 0), H * (0.62 - 0.02 * h), W < 480 ? 17 : 24, CO[i]); }
      var opt = 1 / (4 * n), dm = dist(); info.innerHTML = fr('Distance moyenne à parcourir pour une glace : ' + pc(dm, 1) + ' de la plage. ' + (dm > opt + 0.003 ? 'Bien répartis, les marchands la réduiraient à ' + pc(opt, 1) + '. ' : 'C\'est le mieux possible. ') + (calmes >= n ? 'Plus personne ne bouge : c\'est un équilibre.' : n === 3 && tour > 9 ? 'À trois, aucun équilibre : ils ne s\'arrêtent jamais.' : ''));
    }
    function parasol(g, X, Y, r, c) {
      g.fillStyle = 'rgba(90,60,10,.28)'; g.beginPath(); g.ellipse(X + r * 0.3, Y + r * 0.42, r, r * 0.8, 0, 0, D.TAU); g.fill();
      for (var k = 0; k < 8; k++) { g.fillStyle = k % 2 ? '#fff' : c; g.beginPath(); g.moveTo(X, Y); g.arc(X, Y, r, k * D.TAU / 8, (k + 1) * D.TAU / 8); g.closePath(); g.fill(); }
      g.strokeStyle = c; g.lineWidth = 1.6; g.beginPath(); g.arc(X, Y, r, 0, D.TAU); g.stroke(); g.fillStyle = c; g.beginPath(); g.arc(X, Y, r * 0.14, 0, D.TAU); g.fill();
    }
    var temps = 0, an = T.animer(host, function (dt) { temps += dt; att -= dt; if (att < 0) { jouer(); att = n === 3 ? 0.55 : 0.16; } for (var i = 0; i < n; i++) x[i] += (cib[i] - x[i]) * Math.min(1, dt * 7); dessiner(); }, b);
    T.suivre(Z, dessiner); dessiner();
  }

  T.poser({ 'je-fleches': Fleches, 'je-braess': Braess, 'je-ressort': Ressort, 'je-tiers': Tiers, 'je-plage': Plage });
})();
