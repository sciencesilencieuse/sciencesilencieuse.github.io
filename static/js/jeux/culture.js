/* Théorie des jeux, page « La culture entre en jeu » (d'après Joseph Henrich).
     je-rogers     imiter ou chercher soi-même (paradoxe de Rogers)
     je-tasmanie   la taille du groupe et la perte des techniques (modèle de Henrich, 2004)
     je-villages   le conformisme garde les villages différents
     je-ultimatum  le jeu de l'ultimatum dans quinze sociétés (Henrich et coll., 2005, tableau 2)
     je-caribou    chasser là où l'on a réussi, ou là où l'os le dit
   Nécessite dynsys.js, tqc/commun.js, jeux/outils.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, J = window.Jx;
  if (!D || !T || !J) return;
  var C = T.C, fr = J.fr, pc = J.pc, clamp = D.clamp, nf = D.nf, R = Math.random;

  /* ---------------------------------------------------------------- le paradoxe de Rogers */
  function Rogers(host) {
    var u = 0.1, c = 0.4, crit = false, I, X, K, A, HX, HK, HF, CH, t, moy, L = 200;
    var G = J.graphe(host, function (l) { return l < 480 ? 0.55 : 0.3; }, [0, L, 0, 1], { aria: 'Part des imitateurs au fil des générations', max: 660, ty: [[0, '0'], [0.5, '50\u00a0%'], [1, '100\u00a0%']], ny: 'part de chaque façon d\'apprendre', m: [46, 14, 10, 30] });
    var K2 = J.graphe(host, function (l) { return l < 480 ? 0.58 : 0.3; }, [0, L, 0.9, 2], { aria: 'Réussite moyenne de la population', max: 660, ty: [[1, '1'], [1.6, '1,6'], [2, '2']], nx: 'générations', tx: [[0, '0'], [100, '100'], [200, '200']], ny: 'réussite moyenne' });
    T.sous(host, '<b style="color:' + C.bleu + '">chercheurs</b>, <b style="color:' + C.rose + '">imitateurs</b>, <b style="color:' + C.vert + '">imitateurs critiques</b>. Traits verticaux&nbsp;: le monde change.');
    var info = T.infos(host, fr('Imitateurs critiques : 98 %. Réussite moyenne depuis l\'équilibre : 1,95. Sans aucun imitateur, elle serait de 1,60. Cette fois, imiter profite à tous.')), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'chance que le monde change', 0.05, 0.3, 0.01, u, function (v) { return pc(v); }, function (v) { u = v; moy = []; });
    var bc = D.bouton(b, 'Ajouter des imitateurs critiques', function () { crit = !crit; bc.textContent = crit ? 'Retirer les imitateurs critiques' : 'Ajouter des imitateurs critiques'; if (!crit) K = 0; else { K = 0.01; } moy = []; att = t + 60; if (!an.anime) an.marche(true); });
    D.bouton(b, '↺ Recommencer', raz); var att = 60;
    function raz() { I = 0.99; X = 0.01; K = 0; A = 1; HX = []; HK = []; HF = []; CH = []; t = 0; moy = []; att = 60; crit = false; bc.textContent = 'Ajouter des imitateurs critiques'; if (T.calme) for (var i = 0; i < L; i++) gen(); else if (!an.anime) an.marche(true); dessiner(); }
    function gen() {
      var ch = R() < u, q = ch ? 0 : A, fi = 2 - c, fx = 1 + q, fk = 2 - (1 - q) * c, m, z; A = I + X * q + K; m = I * fi + X * fx + K * fk;
      HX.push(X); HK.push(K); HF.push(m); CH.push(ch); if (t >= att) moy.push(m); if (HX.length > L + 1) { HX.shift(); HK.shift(); HF.shift(); CH.shift(); }
      I *= 1 + 0.5 * (fi - m); X *= 1 + 0.5 * (fx - m); K *= 1 + 0.5 * (fk - m); I = Math.max(I, 0.005); X = Math.max(X, 0.005); if (crit) K = Math.max(K, 0.01); z = I + X + K; I /= z; X /= z; K /= z; t++;
    }
    function dessiner() {
      G.fond(); K2.fond(); CH.forEach(function (x, i) { if (x) { T.trait(G.Z, i, 0, i, 1, '#E3D3B8', 1); T.trait(K2.Z, i, 0.9, i, 2, '#E3D3B8', 1); } });
      G.serie(HX.map(function (x, i) { return 1 - x - HK[i]; }), C.bleu, 2); G.serie(HX, C.rose, 2.4); if (crit) G.serie(HK, C.vert, 2.6);
      T.trait(K2.Z, 0, 2 - c, L, 2 - c, C.bleu, 1.8, [6, 4]); T.courbe(K2.Z, HF.map(function (_, i) { return i; }), HF, C.encre, 1.8);
      var m = moy.length ? moy.reduce(function (a, x) { return a + x; }, 0) / moy.length : 0, moy2 = moy.length > 40;
      info.innerHTML = fr((crit ? 'Imitateurs critiques : ' + pc(K) : 'Imitateurs : ' + pc(X)) + '. ' + (moy2 ? 'Réussite moyenne depuis l\'équilibre : ' + nf(m, 2) + '. Sans aucun imitateur, elle serait de ' + nf(2 - c, 2) + '. ' + (crit ? 'Cette fois, imiter profite à tous.' : 'Imiter n\'a rien apporté.') : 'La population cherche son équilibre.'));
    }
    var h = 0, an = T.animer(host, function (dt) { h += dt; if (h > 0.045) { h = 0; gen(); dessiner(); } }, b);
    T.suivre([G.Z, K2.Z], dessiner); raz();
  }

  /* ---------------------------------------------------------------- la Tasmanie */
  /* À chaque génération, N élèves copient le meilleur : en moyenne moins bien (−α), parfois mieux (loi de Gumbel d'échelle β).
     Le niveau moyen varie de −α + β (γ + ln N) : il monte si N dépasse exp(α/β − γ). */
  var GAM = 0.5772, TECH = [['harpon', 8.2, 0.9, C.rose], ['massue', 6, 0.2, C.bleu]];
  function Tasmanie(host) {
    var N0 = 4000, N = 1000, Y = [], t = 0, L = 160, mer = 45, i;
    var E = T.cadre(host, function (l) { return l < 480 ? 0.42 : 0.24; }, [0, 1, 0, 1], 'Un continent et une île, reliés par une bande de terre que la mer recouvre', 660); E.wrap.classList.add('je-rond');
    var ec = T.etq(E, '', 0.2, 0.62, 'c', '#4A4126'), ei = T.etq(E, '', 0.78, 0.4, 'c', '#4A4126');
    var G = J.graphe(host, function (l) { return l < 480 ? 0.72 : 0.42; }, [0, L, 0, 60], { aria: 'Savoir-faire moyen sur l\'île au fil des générations', max: 660, tx: [[0, '0'], [50, '50'], [100, '100'], [150, '150']], nx: 'générations', ny: 'savoir-faire moyen sur l\'île', m: [16, 14, 46, 30] }), Z = G.Z, em = G.et('la mer monte', '#2F7FA3', mer, 60, 's', 6, -8);
    var e = [G.et(TECH[0][0], TECH[0][3], 3, 0, 's'), G.et(TECH[1][0], TECH[1][3], 3, 0, 's')];
    var info = T.infos(host, fr('Avec 1000 élèves, l\'île garde la massue mais perd peu à peu le harpon : il faudrait au moins 2044 élèves pour ne pas l\'oublier.')), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'élèves sur l\'île, une fois isolée', 1.5, 3.8, 0.05, 3, function (v) { return '' + rond(v); }, function (v) { N = rond(v); if (t > mer) raz(mer); else dire(); });
    D.bouton(b, '↺ Recommencer', function () { raz(0); });
    function rond(v) { var x = Math.pow(10, v), p = Math.pow(10, Math.floor(v) - 1); return Math.round(x / p) * p; }
    function raz(k) { if (!k) { Y = [[20], [12]]; t = 0; } else { Y = Y.map(function (y) { return y.slice(0, k + 1); }); t = k; } if (T.calme) while (t < L) gen(); else if (!an.anime) an.marche(true); dire(); dessiner(); }
    function gen() { if (t >= L) return; var n = t < mer ? N0 : N; TECH.forEach(function (q, k) { var y = Y[k], G1 = -Math.log(-Math.log(1 - R() * 0.999999)); y.push(clamp(y[y.length - 1] + q[2] * (-q[1] + GAM + Math.log(n) + (G1 - GAM) * 0.7), 0, 59)); }); t++; }
    function seuil(k) { return Math.exp(TECH[k][1] - GAM); }
    function dire() { var a = N > seuil(0), z = N > seuil(1); info.innerHTML = fr('Avec ' + N + ' élèves, l\'île ' + (a ? 'garde les deux techniques, et continue même de les améliorer.' : z ? 'garde la massue mais perd peu à peu le harpon : il faudrait au moins ' + Math.ceil(seuil(0)) + ' élèves pour ne pas l\'oublier.' : 'perd les deux techniques, l\'une après l\'autre. La massue demanderait ' + Math.ceil(seuil(1)) + ' élèves, le harpon ' + Math.ceil(seuil(0)) + '.')); }
    function terre(g, W, H, pts, coul) { g.fillStyle = coul; g.beginPath(); pts.forEach(function (p, i) { var q = pts[(i + 1) % pts.length], x = (p[0] + q[0]) / 2 * W, y = (p[1] + q[1]) / 2 * H; if (!i) { var o = pts[pts.length - 1]; g.moveTo((o[0] + p[0]) / 2 * W, (o[1] + p[1]) / 2 * H); } g.quadraticCurveTo(p[0] * W, p[1] * H, x, y); }); g.fill(); }
    var CONT = [[-0.1, -0.2], [0.42, -0.2], [0.47, 0.15], [0.4, 0.4], [0.44, 0.62], [0.36, 0.86], [0.2, 0.8], [0.05, 0.95], [-0.1, 0.9]], ILE = [[0.66, 0.3], [0.78, 0.2], [0.92, 0.32], [0.93, 0.62], [0.82, 0.88], [0.7, 0.78], [0.64, 0.55]], PONT = [[0.3, 0.3], [0.55, 0.36], [0.76, 0.34], [0.78, 0.66], [0.55, 0.62], [0.3, 0.7]];
    function dessiner() {
      var g = E.ctx, W = E.W, H = E.H, k = clamp((t - mer + 8) / 12, 0, 1), c = g.createLinearGradient(0, 0, W, H); c.addColorStop(0, '#6DB3CF'); c.addColorStop(1, '#2F7FA3'); g.fillStyle = c; g.fillRect(0, 0, W, H);
      g.globalAlpha = 1 - k; terre(g, W, H, PONT, '#D9C48C'); g.globalAlpha = 1;
      [[CONT, 0.02], [ILE, 0.02]].forEach(function (q) { g.save(); g.translate(0, H * q[1]); terre(g, W, H, q[0], 'rgba(20,60,80,.25)'); g.restore(); terre(g, W, H, q[0], '#D9C48C'); });
      for (var i = 0; i < 60; i++) { var x = 0.03 + 0.34 * ((i * 0.618) % 1), y = 0.06 + 0.66 * ((i * 0.755) % 1); g.fillStyle = 'rgba(80,60,20,.5)'; g.beginPath(); g.arc(x * W, y * H, 2, 0, D.TAU); g.fill(); }
      var n = t < mer ? 34 : Math.round(clamp(N / 50, 1, 34)); for (i = 0; i < n; i++) { x = 0.7 + 0.2 * ((i * 0.618) % 1); y = 0.34 + 0.4 * ((i * 0.755 + 0.2) % 1); g.fillStyle = 'rgba(80,60,20,.65)'; g.beginPath(); g.arc(x * W, y * H, 2, 0, D.TAU); g.fill(); }
      ec.texte('<b>continent</b>'); ei.texte('<b>île</b>'); G.fond(); T.trait(Z, mer, 0, mer, 60, '#2F7FA3', 1.6, [6, 4]);
      Y.forEach(function (y, k) { G.serie(y, TECH[k][3], 2.8); T.rond(Z, y.length - 1, y[y.length - 1], 5, TECH[k][3], '#fff'); });
      e[0].pose(3, 50, 's', 0, 0); e[1].pose(3, Y[1][0], 's', 0, -18);
    }
    var h = 0, an = T.animer(host, function (dt) { h += dt; if (h > 0.06) { h = 0; if (t < L) { gen(); dessiner(); } } }, b);
    T.suivre([E, Z], dessiner); raz(0);
  }

  /* ---------------------------------------------------------------- les villages et le conformisme */
  function Villages(host) {
    var NV = 12, NP = 60, dc = 0, mig = 0.05, V = [], t = 0, i, k;
    var Z = T.cadre(host, function (l) { return l < 480 ? 1.02 : 0.42; }, [0, 1, 0, 1], 'Douze villages, dont les habitants suivent la coutume bleue ou la coutume orange', 660);
    var info = T.infos(host, fr('Génération 200 : les villages restent différents. Écart entre villages : 100 % du maximum. Des étrangers arrivent sans cesse, mais leurs enfants font comme tout le monde.')), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'conformisme', 0, 1, 0.05, dc, function (v) { return pc(v); }, function (v) { dc = v; if (!an.anime) an.marche(true); }); D.slider(gr, 'migrants à chaque génération', 0, 0.3, 0.01, mig, function (v) { return pc(v); }, function (v) { mig = v; if (!an.anime) an.marche(true); });
    D.bouton(b, '↺ Recommencer', raz);
    function raz() { V = []; for (var i = 0; i < NV; i++) { var p = i % 2 ? 0.15 + 0.2 * R() : 0.65 + 0.2 * R(), q = []; for (var k = 0; k < NP; k++) q.push(k < p * NP ? 1 : 0); q.sort(function () { return R() - 0.5; }); V.push(q); } t = 0; if (T.calme) for (i = 0; i < 80; i++) gen(); else if (!an.anime) an.marche(true); dessiner(); }
    function moy(q) { return q.reduce(function (a, x) { return a + x; }, 0) / NP; }
    function gen() {                                       // chaque enfant suit la coutume de son village, avec un excès de confiance dans la majorité
      var P = V.map(moy), g = P.reduce(function (a, x) { return a + x; }, 0) / NV;
      V.forEach(function (q, i) { var p = P[i], z = p + dc * p * (1 - p) * (2 * p - 1) * 2; z = z * (1 - mig) + g * mig; for (var k = 0; k < NP; k++) if (R() < 0.35) q[k] = +(R() < z); }); t++;
    }
    function dessiner() {
      var g = Z.ctx, col = Z.W < 480 ? 3 : 6, l = NV / col, w = Z.W / col, h = Z.H / l, r = Math.min(w, h) * 0.45, d = r / 9; T.effacer(Z); var P = V.map(moy), m = P.reduce(function (a, x) { return a + x; }, 0) / NV, va = P.reduce(function (a, x) { return a + (x - m) * (x - m); }, 0) / NV / Math.max(1e-6, m * (1 - m));
      V.forEach(function (q, i) {
        var X = (i % col + 0.5) * w, Y = (Math.floor(i / col) + 0.5) * h; g.fillStyle = J.melange('#FBEBD3', '#D9E8F4', P[i]); g.strokeStyle = J.melange('#D07F1E', '#1F5F93', P[i]); g.lineWidth = 2; g.beginPath(); g.arc(X, Y, r, 0, D.TAU); g.fill(); g.stroke();
        for (var k = 0; k < NP; k++) { var a = k * 2.39996, ro = r * 0.88 * Math.sqrt((k + 0.5) / NP); g.fillStyle = q[k] ? '#1F5F93' : '#E08A24'; g.beginPath(); g.arc(X + ro * Math.cos(a), Y + ro * Math.sin(a), d, 0, D.TAU); g.fill(); }
      });
      info.innerHTML = fr('Génération ' + t + '. Écart entre villages : ' + pc(clamp(va, 0, 1)) + ' du maximum. ' + (m < 0.01 || m > 0.99 ? 'Une seule coutume a tout emporté.' : t < 25 ? '' : va < 0.2 ? 'Les migrants ont tout mélangé : les villages se ressemblent.' : va > 0.55 ? 'Les villages restent différents, malgré les étrangers qui arrivent sans cesse.' : 'Les différences s\'estompent.'));
    }
    var h = 0, an = T.animer(host, function (dt) { h += dt; if (h > 0.12) { h = 0; gen(); dessiner(); } }, b);
    T.suivre(Z, dessiner); raz();
  }

  /* ---------------------------------------------------------------- l'ultimatum dans quinze sociétés */
  /* offre moyenne, offres refusées, offres faites (Henrich et coll., Behavioral and Brain Sciences, 2005, tableau 2) */
  var SOC = [
    ['Lamalera', 0.57, 'Indonésie', 'Des chasseurs de baleines. Personne ne prend une baleine seul, et chaque prise est partagée selon des règles minutieuses.'],
    ['Aché', 0.48, 'Paraguay', 'Le gibier est partagé dans tout le campement. Aucune offre n\'a été refusée, sur 51.'],
    ['Orma', 0.44, 'Kenya', 'Des éleveurs. Quand le village veut une école, chaque famille cotise : ils ont tout de suite rapproché un jeu voisin de cette coutume.'],
    ['Shona', 0.44, 'Zimbabwe', 'Des agriculteurs. Le partage en deux moitiés est l\'offre la plus fréquente.'],
    ['Au', 0.43, 'Nouvelle-Guinée', 'Ils refusent aussi les offres de plus de la moitié : un gros cadeau crée une dette, et place celui qui l\'accepte au-dessous.'],
    ['Achuar', 0.43, 'Équateur', 'Presque aucune offre refusée : 2 sur 15.'],
    ['Sangu', 0.41, 'Tanzanie', 'Des éleveurs et des agriculteurs. Le partage en deux moitiés est l\'offre la plus fréquente.'],
    ['Gnau', 0.38, 'Nouvelle-Guinée', 'Dix offres refusées sur 25, les trop basses comme les trop généreuses.'],
    ['Tsimane', 0.37, 'Bolivie', 'Aucune offre refusée, sur 70.'],
    ['Kazakhs', 0.36, 'Mongolie', 'Des éleveurs nomades. Aucune offre refusée, sur 10.'],
    ['Torguud', 0.35, 'Mongolie', 'Des éleveurs nomades. Une offre refusée, sur 10.'],
    ['Mapuche', 0.34, 'Chili', 'De petites fermes indépendantes. Sur 12 offres très basses, 2 seulement ont été refusées.'],
    ['Hadza', 0.33, 'Tanzanie', 'Des chasseurs-cueilleurs. Beaucoup d\'offres basses, et beaucoup de refus : 9 sur les 21 plus basses.'],
    ['Machiguenga', 0.26, 'Pérou', 'Chaque famille vit presque seule. Un inconnu ne leur doit rien : sur 10 offres très basses, une seule a été refusée.'],
    ['Quichua', 0.25, 'Équateur', 'L\'offre moyenne la plus basse. Aucune n\'a été refusée, sur 14.']
  ];
  function Ultimatum(host) {
    var s = 0, NL = SOC.length, Z = T.cadre(host, function (l) { return (NL * 27 + 62) / l; }, [0, 1, 0, 1], 'Offre moyenne dans quinze petites sociétés, de 25 à 57 pour cent', 640), W = 0, e = [], hx = 0;
    SOC.forEach(function (q, i) { e.push(T.etq(Z, q[0], 0, 0, 'e', C.encre)); }); var ax = [[0, '0'], [0.25, '25\u00a0%'], [0.5, '50\u00a0%']].map(function (q) { return [q[0], T.etq(Z, q[1], 0, 0, 'c', C.doux)]; }), eh = T.etq(Z, 'l\'égoïste parfait', 0, 0, 's', C.rouge), et = T.etq(Z, 'moitié', 0, 0, 'c', C.vert);
    var info = T.infos(host, SOC.map(function (q) { return dire(q); })); function dire(q) { return fr('<b>' + q[0] + '</b> (' + q[2] + '), ' + pc(q[1]) + ' en moyenne. ' + q[3]); }
    function X(v) { return (hx + v / 0.62 * (Z.W - hx - 14)) / Z.W; } function Y(i) { return 1 - (31 + (i + 0.5) * 27) / Z.H; }
    T.glisser(Z, choisir, choisir); function choisir(x, y) { s = clamp(Math.floor(((1 - y) * Z.H - 31) / 27), 0, NL - 1); dessiner(); }
    Z.cv.tabIndex = 0; Z.cv.addEventListener('keydown', function (k) { if (k.key === 'ArrowDown' || k.key === 'ArrowUp') { s = clamp(s + (k.key === 'ArrowDown' ? 1 : -1), 0, NL - 1); dessiner(); k.preventDefault(); } });
    function dessiner() {
      var g = Z.ctx; T.effacer(Z); if (W !== Z.W) { W = Z.W; hx = W < 480 ? 116 : 150; e.forEach(function (q, i) { q.pose((hx - 12) / W, Y(i), 'e'); }); ax.forEach(function (q) { q[1].pose(X(q[0]), 13 / Z.H, 'c'); }); eh.pose(X(0) + 6 / W, 1 - 13 / Z.H, 's'); et.pose(X(0.5), 1 - 13 / Z.H, 'c'); }
      g.fillStyle = '#EEF4FA'; g.beginPath(); g.roundRect(0, 31 + s * 27, W, 27, 8); g.fill();
      ax.forEach(function (q) { T.trait(Z, X(q[0]), 28 / Z.H, X(q[0]), 1 - 26 / Z.H, '#E2E8F0', 1); }); T.trait(Z, X(0.01), 28 / Z.H, X(0.01), 1 - 26 / Z.H, C.rouge, 2, [5, 4]); T.trait(Z, X(0.5), 28 / Z.H, X(0.5), 1 - 26 / Z.H, C.vert, 1.6, [5, 4]);
      SOC.forEach(function (q, i) { var c = i === s ? C.rose : C.bleu; T.trait(Z, X(0.01), Y(i), X(q[1]), Y(i), i === s ? '#DDA3BD' : '#C4D4E2', 3); T.rond(Z, X(q[1]), Y(i), i === s ? 8 : 6, c, '#fff'); e[i].e.style.fontWeight = i === s ? '700' : ''; }); info.innerHTML = dire(SOC[s]);
    }
    T.suivre(Z, dessiner); dessiner();
  }

  /* ---------------------------------------------------------------- l'os et les caribous */
  function Caribou(host) {
    var NZ = 6, Pq = [[0.12, 0.34], [0.31, 0.71], [0.45, 0.28], [0.66, 0.68], [0.78, 0.29], [0.92, 0.7]], CH = [cree('l\'habitude', C.rose, 0), cree('l\'os', C.vert, 1)], n = 0, L = 240, bete = [], i, vue = 1;
    function cree(nom, coul, os) { return { nom: nom, c: coul, os: os, m: [0, 0, 0, 0, 0, 0], z: 0, ok: 0, rat: 0, prise: 0, H: [], fut: false }; }
    for (i = 0; i < 90; i++) bete.push({ x: 0, y: 0, z: i % NZ, a: R() * 6.28, r: Math.sqrt(R()), q: (i + 0.5) / 90 });
    T.choix(T.boutons(host), [[0, 'Regarder le chasseur d\'habitude'], [1, 'Regarder le chasseur à l\'os']], 1, function (v) { vue = v; });
    var Z = T.cadre(host, function (l) { return l < 480 ? 0.56 : 0.34; }, [0, 1, 0, 1], 'Six vallées où se déplacent des caribous, et l\'endroit choisi par le chasseur', 660); Z.wrap.classList.add('je-rond');
    var G = J.graphe(host, function (l) { return l < 480 ? 0.56 : 0.32; }, [0, L, 0, 1], { aria: 'Part des chasses réussies pour les deux chasseurs', max: 660, tx: [[0, '0'], [120, '120'], [240, '240']], ty: [[0, '0'], [0.5, '50\u00a0%'], [1, '100\u00a0%']], nx: 'nombre de chasses', ny: 'chasses réussies' });
    var info = T.infos(host, fr('Après 240 chasses : 25 % de réussite pour l\'habitude, 45 % pour l\'os. Les caribous fuient les vallées où l\'on revient trop souvent.')), b = T.boutons(T.commandes(host)); D.bouton(b, '↺ Recommencer', raz);
    function raz() { CH.forEach(function (h) { h.m = [0, 0, 0, 0, 0, 0]; h.z = Math.floor(R() * NZ); h.ok = h.rat = h.prise = 0; h.H = []; }); n = 0; if (T.calme) while (n < L) jour(); else if (an && !an.anime) an.marche(true); dessiner(); }
    function poids(h) { var w = h.m.map(function (x) { return Math.exp(-1.1 * x); }), s = w.reduce(function (a, x) { return a + x; }, 0); return w.map(function (x) { return x / s; }); }      // les caribous évitent les vallées souvent visitées
    function jour() {
      if (n >= L) return; n++; CH.forEach(function (h) {
        if (h.os) h.z = Math.floor(R() * NZ); else if (!h.ok && ++h.rat > 1) { h.rat = 0; h.z = Math.floor(R() * NZ); }       // l'habitude : revenir là où l'on a réussi, changer après deux échecs
        var p = clamp(0.45 * NZ * poids(h)[h.z], 0, 0.9); h.ok = R() < p; if (h.ok) { h.prise++; h.rat = 0; } h.m = h.m.map(function (x, k) { return 0.86 * x + (k === h.z ? 1 : 0); }); h.H.push(h.prise / n);
      });
    }
    function dessiner() {
      var g = Z.ctx, W = Z.W, H = Z.H, h = CH[vue], w = poids(h), c = g.createLinearGradient(0, 0, 0, H), cum = 0, k; c.addColorStop(0, '#E7EFE6'); c.addColorStop(1, '#C9DBC3'); g.fillStyle = c; g.fillRect(0, 0, W, H);
      g.strokeStyle = 'rgba(90,130,90,.35)'; g.lineWidth = 1.2; for (k = 0; k < 7; k++) { g.beginPath(); for (var x = 0; x <= 40; x++) g.lineTo(W * x / 40, H * (0.08 + k * 0.15 + 0.04 * Math.sin(x * 0.35 + k * 1.7))); g.stroke(); }
      var ry = Math.min(H * 0.25, W * 0.1), rx = ry * 1.15; Pq.forEach(function (p, k) { g.fillStyle = 'rgba(255,255,255,.55)'; g.strokeStyle = k === h.z ? (h.ok ? C.vert : C.rouge) : 'rgba(90,120,90,.5)'; g.lineWidth = k === h.z ? 4 : 1.4; g.beginPath(); g.ellipse(p[0] * W * 0.94 + W * 0.02, p[1] * H, rx, ry, 0, 0, D.TAU); g.fill(); g.stroke(); });
      bete.forEach(function (q) { cum = 0; for (k = 0; k < NZ - 1 && q.q > (cum += w[k]); k++); var p = Pq[k], X = p[0] * W * 0.94 + W * 0.02 + rx * 0.8 * q.r * Math.cos(q.a), Y = p[1] * H + ry * 0.78 * q.r * Math.sin(q.a); if (!q.x) { q.x = X / W; q.y = Y / H; } q.x += (X / W - q.x) * 0.09; q.y += (Y / H - q.y) * 0.09; bois(g, q.x * W, q.y * H, W < 480 ? 0.7 : 1); });
      G.fond(); CH.forEach(function (h) { G.serie(h.H, h.c, 2.6); if (h.H.length) T.rond(G.Z, h.H.length - 1, h.H[h.H.length - 1], 5, h.c, '#fff'); });
      info.innerHTML = fr('Après ' + n + ' chasses : ' + pc(n ? CH[0].prise / n : 0) + ' de réussite pour <b style="color:' + C.rose + '">l\'habitude</b>, ' + pc(n ? CH[1].prise / n : 0) + ' pour <b style="color:' + C.vert + '">l\'os</b>. Les caribous fuient les vallées où l\'on revient trop souvent.');
    }
    function bois(g, x, y, e) { g.fillStyle = '#6B4A2B'; g.beginPath(); g.ellipse(x, y, 3.6 * e, 2.1 * e, 0, 0, D.TAU); g.fill(); g.strokeStyle = '#6B4A2B'; g.lineWidth = 1 * e; g.beginPath(); g.moveTo(x + 3 * e, y - 1 * e); g.lineTo(x + 4.6 * e, y - 5 * e); g.moveTo(x + 3 * e, y - 1 * e); g.lineTo(x + 6.6 * e, y - 3.6 * e); g.stroke(); }
    var hh = 0, an = T.animer(host, function (dt) { hh += dt; if (hh > (n < 30 ? 0.5 : 0.12)) { hh = 0; jour(); } dessiner(); }, b);
    T.suivre([Z, G.Z], dessiner); raz();
  }

  T.poser({ 'je-rogers': Rogers, 'je-tasmanie': Tasmanie, 'je-villages': Villages, 'je-ultimatum': Ultimatum, 'je-caribou': Caribou });
})();
