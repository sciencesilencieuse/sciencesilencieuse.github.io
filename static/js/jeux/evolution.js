/* Théorie des jeux, page « Des jeux sans joueurs » : la théorie des jeux de l'évolution.
     je-faucons   faucons et colombes (Maynard Smith et Price), avec les nombres du Gène égoïste
     je-sexe      pourquoi autant de mâles que de femelles (Fisher)
     je-lezards   pierre-feuille-ciseaux dans le désert, avec ou sans voisinage
     je-parente   la règle de Hamilton
   Nécessite dynsys.js, tqc/commun.js, jeux/outils.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, J = window.Jx;
  if (!D || !T || !J) return;
  var C = T.C, S = J.S, fr = J.fr, pc = J.pc, clamp = D.clamp, nf = D.nf, R = Math.random;

  /* ---------------------------------------------------------------- faucons et colombes */
  function oiseau(g, x, y, e, bat, faucon) {
    var f = Math.sin(bat); g.save(); g.translate(x, y); g.scale(e, e);
    if (faucon) { g.fillStyle = '#7A2E1E'; g.beginPath(); g.moveTo(0, -4.4); g.quadraticCurveTo(7, -5 - 3 * f, 15, -1 - 7 * f); g.quadraticCurveTo(8, 0 - 2 * f, 2.6, 2.6); g.lineTo(3, 8.4); g.lineTo(0, 7); g.lineTo(-3, 8.4); g.lineTo(-2.6, 2.6); g.quadraticCurveTo(-8, 0 - 2 * f, -15, -1 - 7 * f); g.quadraticCurveTo(-7, -5 - 3 * f, 0, -4.4); g.fill(); g.beginPath(); g.arc(0, -5, 2.3, 0, D.TAU); g.fill(); g.fillStyle = '#F2B134'; g.beginPath(); g.moveTo(-1, -6.8); g.lineTo(0, -9.2); g.lineTo(1, -6.8); g.fill(); }
    else { g.fillStyle = '#FFFFFF'; g.strokeStyle = '#5B7C99'; g.lineWidth = 1; g.beginPath(); g.moveTo(1.5, -3); g.bezierCurveTo(5, -8 - 3 * f, 11, -6 - 5 * f, 11, -1 - 5 * f); g.bezierCurveTo(8, 2 - f, 4, 3, 2, 3); g.lineTo(3.2, 7.5); g.lineTo(-3.2, 7.5); g.lineTo(-2, 3); g.bezierCurveTo(-4, 3, -8, 2 - f, -11, -1 - 5 * f); g.bezierCurveTo(-11, -6 - 5 * f, -5, -8 - 3 * f, -1.5, -3); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.arc(0, -4.4, 2.2, 0, D.TAU); g.fill(); g.stroke(); }
    g.restore();
  }
  function Faucons(host) {
    var V = 50, B = 100, N = 600, p = 0.02, H = [], t = 0, NB = 44, O = [], i;
    for (i = 0; i < NB; i++) O.push({ x: R(), y: 0.12 + 0.68 * R(), a: R() * 6.28, b: R() * 6.28, s: 0.7 + 0.5 * R(), q: (i + 0.5) / NB });
    O.sort(function () { return R() - 0.5; });
    var E = T.cadre(host, function (l) { return l < 480 ? 0.5 : 0.3; }, [0, 1, 0, 1], 'Un ciel où volent des faucons et des colombes', 680); E.wrap.classList.add('je-rond');
    var d = T.duo(host), G = J.graphe(d[0], 0.72, [0, 120, 0, 1], { aria: 'Part des faucons au fil des générations', ty: [[0, '0'], [0.5, '50\u00a0%'], [1, '100\u00a0%']], tx: [[0, '0'], [60, '60'], [120, '120']], nx: 'générations', ny: 'part des faucons' });
    var K = J.graphe(d[1], 0.72, [0, 1, -25, 50], { aria: 'Gain moyen des faucons, des colombes et de tous selon la part de faucons', ty: [[-25, '−25'], [0, '0'], [25, '25'], [50, '50']], tx: [[0, '0'], [0.5, '50\u00a0%'], [1, '100\u00a0%']], nx: 'part des faucons', ny: 'gain moyen' });
    var kf = K.et('faucon', '#9A3B26', 0.1, 46, 's', 6, 0), kc = K.et('colombe', '#4C7A9C', 0.03, 10, 's', 0, -14);
    var info = T.infos(host, fr('Part de faucons : 58 % (équilibre : 58 %). Gain moyen : 6,3. Dans un monde de colombes, chacun gagnerait 15,0 : tout le monde y perd, et pourtant personne ne peut revenir en arrière.')), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'valeur du butin', 10, 120, 5, V, function (v) { return '' + Math.round(v); }, function (v) { V = v; echelle(); }); D.slider(gr, 'coût d\'une blessure', 20, 300, 10, B, function (v) { return '' + Math.round(v); }, function (v) { B = v; echelle(); });
    D.bouton(b, 'Un faucon chez les colombes', function () { p = 1 / N * 6; raz(); }); D.bouton(b, 'Une colombe chez les faucons', function () { p = 1 - 6 / N; raz(); });
    function raz() { H = [p]; t = 0; if (T.calme) for (var i = 0; i < 100; i++) gen(); else if (!an.anime) an.marche(true); }
    function ff() { return (V - B) / 2; } function cc() { return V / 2 - 10; }                                   // deux colombes : le butin une fois sur deux, moins le temps perdu
    function gf(x) { return x * ff() + (1 - x) * V; } function gc(x) { return (1 - x) * cc(); }
    function eq() { return V >= B ? 1 : (V / 2 + 10) / (B / 2 + 10); }
    function echelle() { dessiner(); }
    function gen() {                                                                                            // tirage de la génération suivante, à proportion des gains
      var base = Math.max(60, B / 2 + 30), a = p * (base + 0.5 * gf(p)), c = (1 - p) * (base + 0.5 * gc(p)), q = a / (a + c), k = 0; for (var i = 0; i < N; i++) k += R() < q; p = clamp(k / N, 1 / N, 1 - 1 / N); H.push(p); if (H.length > 121) H.shift(); t++;
    }
    function dessiner() {
      var g = E.ctx, W = E.W, h = E.H, c = g.createLinearGradient(0, 0, 0, h), i; c.addColorStop(0, '#9CC7E6'); c.addColorStop(0.75, '#E8F1F3'); c.addColorStop(1, '#F6EAD2'); g.fillStyle = c; g.fillRect(0, 0, W, h);
      g.fillStyle = '#8FB58A'; g.beginPath(); g.moveTo(0, h); for (i = 0; i <= 40; i++) g.lineTo(W * i / 40, h * (0.9 - 0.05 * Math.sin(i * 0.5) - 0.03 * Math.sin(i * 1.3))); g.lineTo(W, h); g.fill();
      O.forEach(function (o) { oiseau(g, ((o.x + 0.012 * Math.sin(tp * 0.7 + o.a)) % 1) * W, (o.y + 0.03 * Math.sin(tp * o.s + o.a)) * h, (W < 480 ? 0.85 : 1.15) * (0.85 + 0.3 * o.s), tp * (o.q < p ? 5 : 8) * o.s + o.b, o.q < p); });
      G.fond(); T.trait(G.Z, 0, eq(), 120, eq(), C.vert, 1.6, [6, 4]); G.serie(H, '#9A3B26', 2.4); if (H.length) T.rond(G.Z, H.length - 1, H[H.length - 1], 4.5, '#9A3B26', '#fff');
      K.fond(); var z = K.Z; z.ctx.save(); z.ctx.beginPath(); z.ctx.rect(z.px(0), z.py(50), z.px(1) - z.px(0), z.py(-25) - z.py(50)); z.ctx.clip(); T.trait(z, 0, 0, 1, 0, '#94A3B8', 1.2); T.trait(z, 0, gf(0), 1, gf(1), '#9A3B26', 2.4); T.trait(z, 0, gc(0), 1, gc(1), '#4C7A9C', 2.4); T.trace(z, function (x) { return x * gf(x) + (1 - x) * gc(x); }, 0, 1, 40, C.gris, 2, [5, 4]);
      T.trait(z, eq(), -25, eq(), 50, C.vert, 1.4, [6, 4]); var m = p * gf(p) + (1 - p) * gc(p); T.rond(z, p, m, 6, C.encre, '#fff'); z.ctx.restore(); kc.pose(0.03, clamp(gc(0.03), -20, 40), 's', 0, -14); kf.pose(0.12, clamp(gf(0.12), -20, 46), 's', 8, 6);
      info.innerHTML = fr('Part de faucons : ' + pc(p) + ' (équilibre : ' + pc(eq()) + '). Gain moyen : ' + nf(m, 1).replace('-', '−') + '. Dans un monde de colombes, chacun gagnerait ' + nf(cc(), 1).replace('-', '−') + (m < cc() - 1 && p > 0.2 ? ' : tout le monde y perd, et pourtant personne ne peut revenir en arrière.' : '.'));
    }
    var tp = 0, h = 0, an = T.animer(host, function (dt) { tp += dt; h += dt; if (h > 0.12) { h = 0; gen(); } dessiner(); }, b);
    T.suivre([E, G.Z, K.Z], dessiner); raz(); dessiner();
  }

  /* ---------------------------------------------------------------- autant de mâles que de femelles */
  function Sexe(host) {
    var N = 1200, harem = false, P = [], HM = [], HG = [], NB = 150, i, vis = [];
    var Z = T.cadre(host, function (l) { return l < 480 ? 0.3 : 0.17; }, [0, 1, 0, 1], 'Un troupeau : mâles en bleu, femelles en orange', 660), G = J.graphe(host, function (l) { return l < 480 ? 0.66 : 0.4; }, [0, 150, 0, 1], { aria: 'Part des mâles au fil des générations', max: 660, ty: [[0, '0'], [0.5, '50\u00a0%'], [1, '100\u00a0%']], tx: [[0, '0'], [50, '50'], [100, '100'], [150, '150']], nx: 'générations', ny: 'part des mâles' });
    var info = T.infos(host, fr('Génération 100, 14 % de mâles. En moyenne, un fils donne 12,3 fois plus de petits-enfants qu\'une fille : les parents de fils sont avantagés.')), b = T.boutons(T.commandes(host)), b2;
    T.choix(b, [[0, 'Chaque mâle a sa chance'], [1, 'Un mâle sur dix prend tout']], 0, function (v) { harem = !!v; });
    b2 = T.boutons(host.lastChild); D.bouton(b2, 'Départ : 10 % de mâles', function () { debut(0.1); }); D.bouton(b2, 'Départ : 90 % de mâles', function () { debut(0.9); });
    /* un individu = [sexe, gène] ; le gène de la mère fixe la part de fils dans sa portée */
    function debut(s) { P = []; for (var i = 0; i < N; i++) P.push([R() < s ? 1 : 0, clamp(s + 0.07 * T.gauss(), 0.01, 0.99)]); HM = []; t = 0; noter(); if (T.calme) for (i = 0; i < 150; i++) gen(); else if (an && !an.anime) an.marche(true); dessiner(); }
    function noter() { var m = 0; P.forEach(function (q) { m += q[0]; }); HM.push(m / N); if (HM.length > 151) HM.shift(); vis = P.slice(0, NB); }
    function gen() {
      var M = P.filter(function (q) { return q[0]; }), F = P.filter(function (q) { return !q[0]; }), Q = [], i; if (!M.length || !F.length) return; if (harem) M = M.slice(0, Math.max(1, Math.round(M.length / 10)));
      for (i = 0; i < N; i++) { var f = F[Math.floor(R() * F.length)], m = M[Math.floor(R() * M.length)], g = clamp((R() < 0.5 ? f[1] : m[1]) + 0.025 * T.gauss(), 0.01, 0.99); Q.push([R() < f[1] ? 1 : 0, g]); }
      P = Q; t++; noter();
    }
    function dessiner() {
      var g = Z.ctx, col = Z.W < 480 ? 30 : 50, l = NB / col, c = Z.W / col, h = Z.H / l; T.effacer(Z);
      vis.forEach(function (q, i) { var x = (i % col + 0.5) * c, y = (Math.floor(i / col) + 0.5) * h, r = Math.min(c, h) * 0.34; g.fillStyle = q[0] ? '#2C6E9E' : '#E39A3B'; g.beginPath(); if (q[0]) g.roundRect(x - r, y - r, 2 * r, 2 * r, r * 0.35); else g.arc(x, y, r * 1.08, 0, D.TAU); g.fill(); });
      G.fond(); T.trait(G.Z, 0, 0.5, 150, 0.5, C.vert, 1.6, [6, 4]); G.serie(HM, '#2C6E9E', 2.6); var m = HM[HM.length - 1], q = (1 - m) / Math.max(m, 1e-3); T.rond(G.Z, HM.length - 1, m, 5, '#2C6E9E', '#fff');
      info.innerHTML = fr('Génération ' + t + ', ' + pc(m) + ' de mâles. ' + (Math.abs(m - 0.5) < 0.05 ? 'En moyenne, un fils et une fille donnent autant de petits-enfants : plus rien ne pousse à changer.' : q > 1 ? 'En moyenne, un fils donne ' + nf(q, 1) + ' fois plus de petits-enfants qu\'une fille : les parents de fils sont avantagés.' : 'En moyenne, une fille donne ' + nf(1 / q, 1) + ' fois plus de petits-enfants qu\'un fils : les parents de filles sont avantagés.'));
    }
    var t = 0, h = 0, an = T.animer(host, function (dt) { h += dt; if (h > 0.1) { h = 0; gen(); dessiner(); } }, b2);
    T.suivre([Z, G.Z], dessiner); debut(0.1);
  }

  /* ---------------------------------------------------------------- les lézards */
  function Lezards(host) {
    var n = 110, m = 90, a = new Uint8Array(n * m), mix = false, t = 0, H = [], CO = ['#E07A1F', '#2B6CB0', '#E8C62E'].map(J.hex), NM = ['l\'orange', 'le bleu', 'le jaune'], fini = false, i;       // a bat b si (a + 1) % 3 = b
    T.choix(T.boutons(host), [[0, 'Entre voisins'], [1, 'Tous mélangés']], 0, function (v) { mix = !!v; semer(); });
    var d = T.duo(host), Z = J.damier(d[0], n, m, 'Damier de lézards orange, bleus et jaunes'), G = J.graphe(d[1], 0.82, [0, 200, 0, 1], { aria: 'Part de chaque couleur au fil des générations', tx: [[0, '0'], [100, '100'], [200, '200']], ty: [[0, '0'], [0.5, '50\u00a0%'], [1, '100\u00a0%']], nx: 'générations', ny: 'part de chaque couleur' });
    var info = T.infos(host, fr('Génération 40, tous mélangés : les cycles s\'emballent, et une seule couleur survit : le jaune.')), b = T.boutons(T.commandes(host));
    D.bouton(b, '↺ Ressemer', semer);
    function semer() { for (var i = 0; i < n * m; i++) a[i] = Math.floor(R() * 3); t = 0; H = []; fini = false; noter(); if (T.calme) for (i = 0; i < 100; i++) pas(); else if (an && !an.anime) an.marche(true); dessiner(); }
    function noter() { var k = [0, 0, 0], i; for (i = 0; i < n * m; i++) k[a[i]]++; H.push(k.map(function (x) { return x / n / m; })); if (H.length > 201) H.shift(); if (k.some(function (x) { return x === n * m; })) fini = true; }
    function pas() {
      if (fini) return; var c = a.slice(), x, y, i, j;
      for (y = 0; y < m; y++) for (x = 0; x < n; x++) { i = y * n + x; if (mix) j = Math.floor(R() * n * m); else { var q = Math.floor(R() * 4); j = ((y + (q === 2 ? 1 : q === 3 ? m - 1 : 0)) % m) * n + (x + (q === 0 ? 1 : q === 1 ? n - 1 : 0)) % n; } if ((a[j] + 1) % 3 === a[i]) c[i] = a[j]; }
      a = c; t++; noter();
    }
    function dessiner() {
      Z.peindre(a, CO); G.fond(); [0, 1, 2].forEach(function (k) { G.serie(H.map(function (q) { return q[k]; }), ['#D06A12', '#2B6CB0', '#C9A40F'][k], 2.4); });
      var h = H[H.length - 1]; info.innerHTML = fr('Génération ' + t + ', ' + (mix ? 'tous mélangés : ' + (fini ? 'une seule couleur survit : ' + NM[h.indexOf(1)] + '.' : 'les cycles s\'emballent.') : 'entre voisins : les trois couleurs se poursuivent en vagues, et aucune ne disparaît.'));
    }
    var h = 0, an = T.animer(host, function (dt) { h += dt; if (h > 0.07) { h = 0; pas(); dessiner(); } }, b);
    T.suivre([Z, G.Z], dessiner); semer();
  }

  /* ---------------------------------------------------------------- la règle de Hamilton */
  function Parente(host) {
    var r = 0.5, B = 3, N = 1600, p = 0.2, H = [], t = 0, n = 40, m = 16, vis = new Uint8Array(n * m), i;
    T.choix(T.boutons(host), [[1, 'jumeau vrai'], [0.5, 'frère, sœur'], [0.25, 'neveu, nièce'], [0.125, 'cousin'], [0, 'inconnu']], 0.5, function (v) { r = v; relancer(); });
    var Z = J.damier(host, n, m, 'Porteurs et non-porteurs du gène d\'entraide', 640), G = J.graphe(host, function (l) { return l < 480 ? 0.6 : 0.32; }, [0, 120, 0, 1], { aria: 'Part des porteurs du gène d\'entraide', max: 640, tx: [[0, '0'], [60, '60'], [120, '120']], ty: [[0, '0'], [0.5, '50\u00a0%'], [1, '100\u00a0%']], nx: 'générations', ny: 'part du gène d\'entraide' });
    var info = T.infos(host, fr('Parenté × bénéfice = 0,125 × 3,0 = 0,38, moins que le coût, 1 : le gène d\'entraide disparaît.')), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'bénéfice pour l\'autre (coût pour soi : 1)', 1, 10, 0.5, B, function (v) { return nf(v, 1); }, function (v) { B = v; relancer(); }); D.bouton(b, '↺ Recommencer', relancer);
    function relancer() { p = 0.2; H = [p]; t = 0; semis(); if (T.calme) for (var i = 0; i < 120; i++) gen(); else if (!an.anime) an.marche(true); dessiner(); }
    function semis() { for (var i = 0; i < n * m; i++) vis[i] = +((i * 0.61803398875 + 0.13 * t) % 1 < p); }
    function gen() {                                       // chacun aide un partenaire qui, avec la probabilité r, a reçu le même gène que lui
      var pa = r + (1 - r) * p, pb = (1 - r) * p, s = 0.06, wa = 1 + s * (B * pa - 1), wb = 1 + s * B * pb, q = p * wa / (p * wa + (1 - p) * wb), k = 0; for (var i = 0; i < N; i++) k += R() < q; p = k / N; H.push(p); if (H.length > 121) H.shift(); t++; semis();
    }
    function dessiner() {
      Z.peindre(vis, [J.hex('#DCE3EA'), J.hex('#2E8B7A')]); G.fond(); G.aire(H.map(function (_, i) { return i; }), H, 'rgba(0,108,101,.14)'); G.serie(H, C.vert, 2.6); T.rond(G.Z, H.length - 1, H[H.length - 1], 5, C.vert, '#fff');
      var x = r * B; info.innerHTML = fr('Parenté × bénéfice = ' + ('' + r).replace('.', ',') + ' × ' + nf(B, 1) + ' = ' + nf(x, 2) + ', ' + (x > 1 ? 'plus que le coût, 1 : le gène d\'entraide se répand.' : x < 1 ? 'moins que le coût, 1 : le gène d\'entraide disparaît.' : 'juste le coût, 1 : seul le hasard décide.'));
    }
    var h = 0, an = T.animer(host, function (dt) { h += dt; if (h > 0.08) { h = 0; gen(); dessiner(); } }, b);
    T.suivre([Z, G.Z], dessiner); relancer();
  }

  T.poser({ 'je-faucons': Faucons, 'je-sexe': Sexe, 'je-lezards': Lezards, 'je-parente': Parente });
})();
