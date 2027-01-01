/* Facteur de Boltzmann (physique/phistat/boltzmann) : les animations en deux dimensions.
     bz-atmosphere   une atmosphère à température uniforme : agitation contre pesanteur
     bz-tranche      l'équilibre d'une tranche de gaz dans un champ de force
     bz-droite       en échelle logarithmique, seule la droite équilibre les chocs aller et retour
     bz-evasion      planètes et gaz : vitesse de libération et agitation de la haute atmosphère
     bz-echelons     les marches d'énergie d'une molécule à l'échelle de k_B T, et sa capacité thermique
   La figure en 3D est dans boltzmann3d.js. Nécessite phistat/outils.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, G = window.RG, P = window.PS, R = window.Rel;
  if (!P) return;
  var C = T.C, nf = D.nf, TAU = D.TAU, clamp = D.clamp, b = G.b, dire = P.dire, ROSE = '#BE548A', BLEU = '#2B7CBE';
  function sy(h) { return '<span class="sym">' + h + '</span>'; }

  /* ================================================================ L'ATMOSPHÈRE ; hauteurs en kilomètres */
  function Atmosphere(host) {
    var GAZ = { He: [4, 'hélium'], air: [29, 'air'], Xe: [131, 'xénon'] }, gaz = 'air', temp = 288, coupe = false, Q = [], N = 520, g0 = 3.2, bins = [], NBI = 20, HM = 30, XM = 8.3, an, k;
    var S = G.cadre(host, function (w) { return w < 480 ? 0.95 : 0.66; }, [0, 12, -1.6, HM], 'Des molécules dans une colonne d\'air, serrées près du sol, rares en altitude. À droite, leur nombre à chaque étage.', 680);
    var ez = [5, 10, 20].map(function (z) { return T.etq(S, z + ' km', 0.15, z, 's', '#33506E'); }), eE = T.etq(S, 'Everest', 2.95, 8.7, 's', '#33506E'), em = ['½', '¼', '⅛'].map(function (h) { return T.etq(S, h, XM + 0.35, 0, 'c', C.rose); });
    T.etq(S, 'nombre', 11.7, HM - 1.3, 'e', '#33506E');
    function H() { return P.k * temp / (GAZ[gaz][0] * P.u * 9.81) / 1000; }
    function neuve(q, sol) { var s = Math.sqrt(g0 * H()); if (coupe) { q.vx *= 0.3; q.vy = Math.abs(q.vy) * 0.15; return; } q.vx = 0.4 * T.gauss() * s; q.vy = sol ? s * Math.sqrt(-2 * Math.log(1 - Math.random())) : s * T.gauss(); }
    for (k = 0; k < N; k++) { var q0 = { x: Math.random() * XM, y: -H() * Math.log(1 - Math.random()), c: Math.random() * 0.45 }; neuve(q0); Q.push(q0); }
    for (k = 0; k < NBI; k++) bins[k] = N * (HM / NBI) / H() * Math.exp(-(k + 0.5) * HM / NBI / H());
    function pas(dt) {
      var n = 2, d = dt / n; while (n--) Q.forEach(function (q) { q.x += q.vx * d * 0.35; q.y += q.vy * d - g0 * d * d / 2; q.vy -= g0 * d; if (q.x < 0) { q.x = 0; q.vx = Math.abs(q.vx); } if (q.x > XM) { q.x = XM; q.vx = -Math.abs(q.vx); } if (q.y < (coupe ? q.c : 0)) { q.y = coupe ? q.c : 0; neuve(q, true); } else if (!coupe && Math.random() < 0.7 * d) neuve(q); });
      var c = new Array(NBI).fill(0); Q.forEach(function (q) { var i = Math.floor(q.y / HM * NBI); if (i < NBI) c[i]++; }); for (var i = 0; i < NBI; i++) bins[i] += (c[i] - bins[i]) * Math.min(1, 1.6 * dt);
    }
    function dessiner() {
      var g = S.ctx, h = H(), i, dz = HM / NBI, mx = Math.max(70, 1.02 * bins[0], N * dz / h * Math.exp(-dz / 2 / h)), e = 2.7 / mx; G.plein(S, ['#5E8FC4', '#A9CDEA', '#E6F2FA']);
      g.fillStyle = 'rgba(255,255,255,.55)'; G.boite(g, S.px(XM + 0.1), S.py(HM - 0.3), S.px(11.9) - S.px(XM + 0.1), S.py(0) - S.py(HM - 0.3), 8); g.fill();
      g.fillStyle = 'rgba(92,110,132,.55)'; g.beginPath(); g.moveTo(S.px(1), S.py(0)); g.lineTo(S.px(1.9), S.py(5.2)); g.lineTo(S.px(2.25), S.py(6.1)); g.lineTo(S.px(2.6), S.py(8.85)); g.lineTo(S.px(3.0), S.py(6.4)); g.lineTo(S.px(3.5), S.py(5)); g.lineTo(S.px(4.5), S.py(0)); g.fill();
      g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.moveTo(S.px(2.25), S.py(6.1)); g.lineTo(S.px(2.6), S.py(8.85)); g.lineTo(S.px(3.0), S.py(6.4)); g.lineTo(S.px(2.75), S.py(6.9)); g.lineTo(S.px(2.55), S.py(6.2)); g.fill();
      g.fillStyle = '#7FA36B'; g.fillRect(0, S.py(0), S.W, S.H); g.fillStyle = '#69905A'; g.fillRect(0, S.py(0), S.W, 2);
      Q.forEach(function (q) { if (q.y < HM) P.grain(S, q.x, q.y + 0.12, 0.055, '#123C63', 0.85); });
      for (i = 0; i < NBI - 2; i++) { g.fillStyle = 'rgba(43,124,190,.75)'; g.fillRect(S.px(XM + 0.75), S.py((i + 1) * dz) + 1, e * bins[i] * (S.px(1) - S.px(0)), S.py(0) - S.py(dz) - 2); }
      if (!coupe) { var xs = [], ys = [], z; for (z = 0; z <= HM - 3; z += 0.5) { ys.push(z); xs.push(XM + 0.75 + e * N * dz / h * Math.exp(-z / h)); } T.courbe(S, xs, ys, C.rose, 2.2); }
      em.forEach(function (o, n) { var y = (n + 1) * h * Math.LN2, ok = !coupe && y < HM - 2.5; o.voir(ok); if (ok) { o.pose(XM + 0.42, y, 'c'); T.trait(S, XM + 0.75, y, XM + 0.75 + e * N * dz / h * Math.pow(0.5, n + 1), y, C.rose, 1, [3, 3]); } });
      dire(info, coupe ? 'Tout tombe. L\'atmosphère entière ferait ' + b('une dizaine de mètres') + ' d\'air liquide.<br>Seule la température la tient debout.' : 'Tous les ' + b(nf(h * Math.LN2, 1) + ' km') + ', il reste moitié moins de molécules (' + GAZ[gaz][1] + ').<br>Au sommet de l\'Everest, il en reste ' + b(Math.round(100 * Math.exp(-8.85 / h)) + ' %') + '.');
    }
    var info = T.infos(host, 'Tout tombe. L\'atmosphère entière ferait <b>une dizaine de mètres</b> d\'air liquide.<br>Seule la température la tient debout.'), ctl = T.commandes(host), bg = T.boutons(ctl), bs, bc;
    T.choix(bg, [['He', 'hélium'], ['air', 'air'], ['Xe', 'xénon']], gaz, function (v) { gaz = v; dessiner(); });
    D.slider(ctl, 'température', 100, 600, 4, temp, function (v) { return v + ' K'; }, function (v) { temp = v; dessiner(); }); bs = T.boutons(ctl);
    bc = D.bouton(bs, 'Couper l\'agitation', function () { coupe = !coupe; bc.textContent = coupe ? 'Rétablir l\'agitation' : 'Couper l\'agitation'; if (!coupe) Q.forEach(function (q) { neuve(q, true); }); an.marche(true); });
    an = T.animer(host, function (dt) { pas(1.6 * dt); dessiner(); }, bs); dessiner(); T.suivre(S, dessiner);
  }

  /* ================================================================ LA TRANCHE */
  function Tranche(host) {
    var f = 0.5, N = 84, S = T.cadre(host, function (w) { return w < 480 ? 0.62 : 0.42; }, [0, 12, -0.9, 4.4], 'Une tranche de gaz dans un champ de force dirigé vers la droite. La pression est plus forte à droite qu\'à gauche.', 660);
    T.etq(S, sy('d<i>x</i>'), 6, -0.55, 'c', C.doux); var eP = T.etq(S, sy('<i>P</i>'), 2, 3.2, 'c', '#B3261E'), eQ = T.etq(S, sy('<i>P</i> + d<i>P</i>'), 10, 3.2, 'c', '#B3261E'); T.etq(S, 'force', 0.3, 4.1, 's', C.ocre);
    function n(x) { return Math.exp(0.32 * f * (x - 6)); }
    function dessiner() {
      T.effacer(S); var g = S.ctx, l = g.createLinearGradient(0, 0, S.W, 0); l.addColorStop(0, 'rgba(210,69,47,.16)'); l.addColorStop(1, 'rgba(43,124,190,.2)'); g.fillStyle = l; G.boite(g, S.px(0.05), S.py(3.75), S.px(11.95) - S.px(0.05), S.py(0) - S.py(3.75), 8); g.fill();
      if (f > 0) T.fleche(S, 2, 4.1, 2 + 2.6 * f, 4.1, C.ocre, 3, 9);
      var a = 0.32 * f, k, m = 0; for (k = 0; k < N; k++) {
        var u = (k + 0.5) / N, x = a < 1e-3 ? 0.3 + 11.4 * u : Math.log(Math.exp(a * 0.3) + u * (Math.exp(a * 11.7) - Math.exp(a * 0.3))) / a, y = 0.25 + 3.25 * ((k * 0.618034 + 0.3) % 1), in_ = x > 4 && x < 8; if (in_) m++;
        if (in_ && f > 0) T.fleche(S, x, y, x + 0.2 + 0.75 * f, y, C.ocre, 1.4, 5); P.grain(S, x, y, 0.085, in_ ? '#3F8F3A' : '#94A3B8');
      }
      g.strokeStyle = C.bleu; g.setLineDash([4, 4]); g.lineWidth = 1.2; g.strokeRect(S.px(4), S.py(3.5), S.px(8) - S.px(4), S.py(0.12) - S.py(3.5)); g.setLineDash([]); T.trait(S, 4, 0.12, 4, 3.5, C.bleu, 3.5); T.trait(S, 8, 0.12, 8, 3.5, C.bleu, 3.5); T.trait(S, 4, -0.25, 8, -0.25, C.gris, 1);
      var p1 = 1.25 * n(4), p2 = 1.25 * n(8); T.fleche(S, 4 - p1 - 0.1, 1.8, 3.9, 1.8, '#B3261E', 6, 15); T.fleche(S, 8.1 + p2, 1.8, 8.1, 1.8, '#B3261E', 6, 15); eP.pose(4 - p1 / 2 - 0.1, 2.45, 'c'); eQ.pose(8.1 + Math.max(0.8, p2 / 2), 2.45, 'c');
      dire(info, f > 0 ? 'La tranche contient ' + b(m + ' molécules') + ', toutes poussées vers la droite.<br>Pour la retenir, la pression doit être ' + b(Math.round(100 * (n(8) / n(4) - 1)) + ' % plus forte') + ' à droite.' : 'Sans force, les deux pressions sont égales.<br>Le gaz est réparti partout de la même façon.');
    }
    var info = T.infos(host, 'La tranche contient <b>00 molécules</b>, toutes poussées vers la droite.<br>Pour la retenir, la pression doit être <b>000 % plus forte</b> à droite.'), ctl = T.commandes(host);
    D.slider(ctl, 'force sur chaque molécule', 0, 1, 0.05, f, function (v) { return nf(v, 2); }, function (v) { f = v; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  /* ================================================================ POURQUOI UNE EXPONENTIELLE : p[i], grains d'énergie i */
  function Droite(host) {
    var M = 70, A = 4, Z = 14, de = 3, p = [], marche = false, an;
    var S = T.cadre(host, function (w) { return w < 480 ? 0.8 : 0.52; }, [-1.2, 20.6, -10.7, 0.5], 'Logarithme de la proportion d\'atomes en fonction de leur énergie.', 620);
    T.etq(S, 'proportion d\'atomes (échelle logarithmique)', -0.1, 0.15, 's', C.doux); T.etq(S, 'énergie', 20.4, -9.95, 'e', C.doux); var e1 = T.etq(S, '', 0, 0, 'c', BLEU), e2 = T.etq(S, '', 0, 0, 'c', BLEU), e3 = T.etq(S, '', 0, 0, 'c', ROSE), e4 = T.etq(S, '', 0, 0, 'c', ROSE);
    e1.texte(sy('<i>E</i><sub>1</sub>')); e2.texte(sy('<i>E</i><sub>2</sub>')); e3.texte(sy('<i>E</i>′<sub>1</sub>')); e4.texte(sy('<i>E</i>′<sub>2</sub>'));
    var F = T.cadre(host, function (w) { return w < 480 ? 0.26 : 0.16; }, [0, 12, 0, 2.2], 'Deux flèches, l\'une pour les chocs dans un sens, l\'autre pour les chocs inverses.', 560); T.etq(F, 'aller', 1.5, 1.6, 'e', BLEU); T.etq(F, 'retour', 1.5, 0.6, 'e', ROSE);
    var FORMES = { droite: function (i) { return Math.pow(0.8, i); }, bosse: function (i) { return Math.exp(-(i - 5) * (i - 5) / 26); }, creuse: function (i) { return Math.exp(-i / 1.5) + 0.05 * Math.exp(-i / 11); } };
    function forme(n) { var s = 0, i; for (i = 0; i < M; i++) s += (p[i] = FORMES[n](i) + 1e-9); for (i = 0; i < M; i++) p[i] /= s; }
    function choquer(dt) { var a = 1 - p[0], q = [], i; for (i = 0; i < M; i++) q[i] = p[i] + dt * ((i ? a * p[i - 1] : 0) + (i < M - 1 ? p[i + 1] : 0) - (i < M - 1 ? a * p[i] : 0) - (i ? p[i] : 0)); p = q; }
    function L(i) { return Math.max(-9.4, Math.log(p[i])); }
    function dessiner() {
      T.effacer(S); P.axe(S, -0.5, 20.4, -9, 0); var xs = [], ys = [], i; for (i = 0; i <= 20; i++) { xs.push(i); ys.push(Math.max(-9, L(i))); } for (i = 0; i <= 20; i++) T.trait(S, i, -9, i, ys[i], '#E3EAF1', 5); T.courbe(S, xs, ys, C.encre, 2); for (i = 0; i <= 20; i++) T.rond(S, i, ys[i], 2.6, C.encre);
      var B1 = A + de, B2 = Z - de; T.trait(S, A, L(A), Z, L(Z), BLEU, 1.6, [6, 4]); T.trait(S, B1, L(B1), B2, L(B2), ROSE, 1.6, [6, 4]);
      var m1 = (L(A) + L(Z)) / 2, m2 = (L(B1) + L(B2)) / 2; T.rond(S, 9, m1, 5, '#fff', BLEU); T.rond(S, 9, m2, 5, '#fff', ROSE);
      [[A, BLEU, e1], [Z, BLEU, e2], [B1, ROSE, e3], [B2, ROSE, e4]].forEach(function (q) { T.rond(S, q[0], L(q[0]), 5.5, q[1]); q[2].pose(q[0], L(q[0]) + 0.75, 'c'); });
      var a = p[A] * p[Z], r = p[B1] * p[B2], mx = Math.max(a, r); T.effacer(F); [[1.6, a, BLEU, 1], [0.6, r, ROSE, -1]].forEach(function (q) { var l = 0.4 + 9 * q[1] / mx, x0 = q[3] > 0 ? 1.9 : 1.9 + l, x1 = q[3] > 0 ? 1.9 + l : 1.9; T.fleche(F, x0, q[0], x1, q[0], q[2], 9, 20); });
      var d = a / r; dire(info, Math.abs(d - 1) < 0.03 ? b('Les deux sens se compensent.') + ' La répartition ne bouge plus.<br>C\'est vrai pour tous les écarts : essayez le curseur.' : 'Pour ' + (d > 1 ? 'un retour, il y a ' + b(nf(d, d > 10 ? 0 : 1) + ' allers') : 'un aller, il y a ' + b(nf(1 / d, 1 / d > 10 ? 0 : 1) + ' retours')) + '.<br>La courbe ne peut pas rester ainsi : les chocs la déforment.');
    }
    var info = T.infos(host, 'Pour un aller, il y a <b>000 retours</b>.<br>La courbe ne peut pas rester ainsi : les chocs la déforment.'), ctl = T.commandes(host), bf = T.boutons(ctl), bs;
    T.choix(bf, [['bosse', 'courbe bombée'], ['creuse', 'courbe creuse'], ['droite', 'droite']], 'bosse', function (n) { forme(n); an.marche(false); dessiner(); });
    D.slider(ctl, 'énergie échangée', 1, 5, 1, de, function (v) { return v + ' grain' + (v > 1 ? 's' : ''); }, function (v) { de = v; dessiner(); }); bs = T.boutons(ctl);
    an = T.animer(host, function (dt) { for (var k = 0; k < 40; k++) choquer(0.55 * dt); dessiner(); }, bs, false); an.bt.textContent = '▶ Laisser faire les chocs'; var m0 = an.marche; an.marche = function (v) { m0(v); an.bt.textContent = v ? '❚❚ Pause' : '▶ Laisser faire les chocs'; };
    forme('bosse'); dessiner(); T.suivre([S, F], dessiner);
  }

  /* ================================================================ QUI GARDE SON AIR ? températures de la haute atmosphère, vitesses de libération en km/s */
  function Evasion(host) {
    var AS = [['Lune', 390, 2.38, 's'], ['Mercure', 700, 4.25, 's'], ['Vénus', 290, 10.36, 's'], ['Terre', 1000, 11.19, 'e'], ['Mars', 210, 5.03, 's'], ['Jupiter', 900, 59.5, 'e'], ['Saturne', 420, 35.5, 's'], ['Uranus', 800, 21.3, 's'], ['Titan', 180, 2.64, 's'], ['Pluton', 70, 1.21, 's']];
    var GZ = [['hydrogène', 2.016, 'H<sub>2</sub>', 'L\''], ['hélium', 4.003, 'He', 'L\''], ['eau', 18.02, 'H<sub>2</sub>O', 'L\''], ['azote', 28.01, 'N<sub>2</sub>', 'L\''], ['gaz carbonique', 44.01, 'CO<sub>2</sub>', 'Le '], ['xénon', 131.3, 'Xe', 'Le ']], g = 1;
    var lx = function (t) { return Math.log10(t); }, S = T.cadre(host, function (w) { return w < 480 ? 1.02 : 0.65; }, [1.66, 3.2, -0.3, 2.02], 'Vitesse de libération de dix astres en fonction de la température de leur haute atmosphère.', 640);
    T.etq(S, 'vitesse de libération (km/s)', 1.73, 1.95, 's', C.doux); T.etq(S, 'température en altitude', 2.45, -0.23, 'c', C.doux); [1, 3, 10, 30].forEach(function (v) { T.etq(S, v, 1.7, Math.log10(v) + 0.0001 + (v === 1 ? 0.03 : 0), 'c', C.doux); }); [100, 300].forEach(function (t) { T.etq(S, t + ' K', lx(t), -0.09, 'c', C.doux); });
    var pts = AS.map(function (a) { return T.etq(S, a[0], lx(a[1]) + (a[3] === 'e' ? -0.035 : 0.035), Math.log10(a[2]) + 0.005, a[3], C.encre); }), eG = T.etq(S, '', 0, 0, 'c', ROSE);
    function seuil(t) { return 6 * Math.sqrt(3 * P.k * t / (GZ[g][1] * P.u)) / 1000; }
    function dessiner() {
      T.effacer(S); var a = 1.74, c = 3.18, ya = Math.log10(seuil(Math.pow(10, a))), yc = Math.log10(seuil(Math.pow(10, c))); S.ctx.save(); S.ctx.beginPath(); S.ctx.rect(S.px(a), 0, S.px(c) - S.px(a), S.py(0)); S.ctx.clip(); R.poly(S, [[a, ya], [c, yc], [c, -1], [a, -1]], 'rgba(190,84,138,.14)'); T.trait(S, a, ya, c, yc, ROSE, 2.2); S.ctx.restore(); P.axe(S, 1.74, 3.18, 0, 1.9);
      eG.texte(GZ[g][2] + ' s\'échappe'); eG.pose(2.95, 0.13, 'c');
      var per = [], gar = []; AS.forEach(function (o, k) { var perd = o[2] < seuil(o[1]); (perd ? per : gar).push(o[0]); T.rond(S, lx(o[1]), Math.log10(o[2]), 5.5, perd ? '#fff' : C.vert, perd ? ROSE : C.vert); pts[k].e.style.color = perd ? ROSE : C.vert; });
      dire(info, GZ[g][3] + GZ[g][0] + ' quitte : ' + (per.length ? b(per.join(', ')) : 'personne') + '.<br>Il reste sur : ' + (gar.length ? b(gar.join(', ')) : 'aucun astre') + '.');
      if (GZ[g][0] === 'eau') dire(info, info.innerHTML.replace('Il reste', 'Elle reste'));
    }
    var info = T.infos(host, 'L\'hydrogène quitte : <b>Lune, Mercure, Vénus, Terre, Mars, Titan, Pluton</b>.<br>Il reste sur : <b>Vénus, Jupiter, Saturne, Uranus</b>.'), ctl = T.commandes(host), bs = T.boutons(ctl);
    T.choix(bs, GZ.map(function (q, k) { return [k, q[0]]; }), g, function (k) { g = k; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  /* ================================================================ LES MARCHES ; énergies divisées par k_B, en kelvins */
  function Echelons(host) {
    var GZ = { H2: { r: 87.6, v: 6332, nom: 'dihydrogène' }, N2: { r: 2.88, v: 3374, nom: 'diazote' } }, g = 'H2', temp = 295, ND = 46, dots = [[], [], []], HY = 5.2, an;
    function niveauxR(par) { var o = [], J; for (J = 0; J < 160; J++) if (par === undefined || J % 2 === par) o.push([GZ[g].r * J * (J + 1), 2 * J + 1]); return o; }
    function crot(t) { function c(L) { var z = 0, e = 0, e2 = 0; L.forEach(function (q) { var w = q[1] * Math.exp(-(q[0] - L[0][0]) / t); z += w; e += w * q[0]; e2 += w * q[0] * q[0]; }); e /= z; return (e2 / z - e * e) / t / t; } return g === 'H2' ? 0.25 * c(niveauxR(0)) + 0.75 * c(niveauxR(1)) : c(niveauxR()); }   // mélange ordinaire, 3/4 d'ortho
    function cvib(t) { var x = GZ[g].v / t; return x > 80 ? 0 : x * x * Math.exp(-x) / Math.pow(1 - Math.exp(-x), 2); }
    var courbe = {}; ['H2', 'N2'].forEach(function (n) { g = n; var xs = [], ys = []; for (var l = 1.3; l <= 3.85; l += 0.025) { var t = Math.pow(10, l); xs.push(l); ys.push(1.5 + crot(t) + cvib(t)); } courbe[n] = [xs, ys]; }); g = 'H2';
    var S = T.cadre(host, function (w) { return w < 480 ? 0.85 : 0.55; }, [-0.7, 9.6, -0.55, 5.9], 'Trois échelles d\'énergie : avancer, tourner, vibrer. Les molécules occupent les marches accessibles.', 620);
    ['avancer', 'tourner', 'vibrer'].forEach(function (n, k) { T.etq(S, n, 1.5 + 3.2 * k, -0.35, 'c', [C.bleu, C.vert, C.ocre][k]); }); T.etq(S, 'énergie', 0.12, 5.6, 's', C.doux); T.etq(S, sy('<i>k<sub>B</sub>T</i>'), -0.32, 1, 'c', C.rose); var gel = [1, 2].map(function (k) { return T.etq(S, 'gelé', 1.5 + 3.2 * k, 4.3, 'c', '#5B8DB8'); });
    var B = T.cadre(host, function (w) { return w < 480 ? 0.5 : 0.3; }, [1.02, 3.95, 0.45, 4.1], 'Capacité thermique en fonction de la température : des plateaux successifs.', 620); T.etq(B, 'capacité thermique', 1.33, 3.95, 's', C.doux); T.etq(B, 'température', 3.9, 0.66, 'e', C.doux); [['<sup>3</sup>⁄<sub>2</sub> <i>R</i>', 1.5], ['<sup>5</sup>⁄<sub>2</sub> <i>R</i>', 2.5], ['<sup>7</sup>⁄<sub>2</sub> <i>R</i>', 3.5]].forEach(function (q) { T.etq(B, sy(q[0]), 1.15, q[1], 'c', C.encre); });
    for (var k = 0; k < 3; k++) for (var i = 0; i < ND; i++) dots[k].push({ u: Math.random(), v: Math.random(), y: 0 });
    function niveau(L, u) { var z = 0, s = 0, j; for (j = 0; j < L.length; j++) z += L[j][1] * Math.exp(-L[j][0] / temp); for (j = 0; j < L.length; j++) { s += L[j][1] * Math.exp(-L[j][0] / temp) / z; if (u <= s) return L[j][0] / temp; } return 0; }
    function niveauxV() { var o = [], n; for (n = 0; n < 60; n++) o.push([GZ[g].v * n, 1]); return o; }
    function dessiner(f) {
      T.effacer(S); var LR = niveauxR(), LV = niveauxV(), y; T.fleche(S, -0.02, 0, -0.02, 5.75, C.gris, 1.3, 7); T.trait(S, -0.02, 1, 9.3, 1, C.rose, 1, [3, 5]);
      var gr = S.ctx.createLinearGradient(0, S.py(HY), 0, S.py(0)); gr.addColorStop(0, 'rgba(0,77,128,.05)'); gr.addColorStop(1, 'rgba(0,77,128,.2)'); S.ctx.fillStyle = gr; S.ctx.fillRect(S.px(0.25), S.py(HY), S.px(2.75) - S.px(0.25), S.py(0) - S.py(HY));
      [[LR, 3.45, C.vert], [LV, 6.65, C.ocre]].forEach(function (q) { var av = -9; q[0].forEach(function (n) { y = n[0] / temp; if (y <= HY && (y - av > 0.03)) { T.trait(S, q[1], y, q[1] + 2.5, y, q[2], 1.6); av = y; } }); }); T.trait(S, 0.25, 0, 2.75, 0, C.bleu, 1.6);
      dots.forEach(function (Q, c) { Q.forEach(function (q, n) { var but = c === 0 ? q.e : niveau(c === 1 ? LR : LV, q.u); q.y += (but - q.y) * (f || 1); if (q.y < HY) P.grain(S, 0.38 + 3.2 * c + 2.25 * ((n * 0.618034) % 1), q.y + 0.07, 0.07, [BLEU, C.vert, C.ocre][c], 0.9); }); });
      gel[0].voir(crot(temp) < 0.12); gel[1].voir(cvib(temp) < 0.12);
      T.effacer(B); P.axe(B, 1.3, 3.9, 1, 3.95); [1.5, 2.5, 3.5].forEach(function (v) { T.trait(B, 1.3, v, 3.85, v, '#DCE4EC', 1, [3, 4]); }); T.courbe(B, courbe[g][0], courbe[g][1], C.encre, 2.6); var c = 1.5 + crot(temp) + cvib(temp); T.trait(B, lT(), 1, lT(), c, C.rose, 1, [3, 3]); T.rond(B, lT(), c, 6, C.rose, '#fff');
      var mar = GZ[g].v / temp; dire(info, 'Pour vibrer, il faut ' + b(nf(mar, mar < 10 ? 1 : 0) + '\u00a0<i>k<sub>B</sub>T</i>') + ' : ' + (mar > 20.8 ? 'moins d\'une molécule sur ' + b('un milliard') : 'une molécule sur ' + b(P.milliers(Math.max(1, Math.exp(mar))))) + ' les a.<br>Capacité thermique du ' + GZ[g].nom + ' : ' + b(nf(c, 2) + ' <i>R</i>') + '.');
    }
    function lT() { return Math.log10(temp); }
    function energie(q) { q.e = 0; for (var n = 0; n < 3; n++) { var x = T.gauss(); q.e += x * x / 2; } }
    dots[0].forEach(energie);
    var info = T.infos(host, 'Pour vibrer, il faut <b>00 <i>k<sub>B</sub>T</i></b> : moins d\'une molécule sur <b>un milliard</b> les a.<br>Capacité thermique du dihydrogène : <b>0,00 <i>R</i></b>.'), ctl = T.commandes(host), bg = T.boutons(ctl);
    T.choix(bg, [['H2', 'dihydrogène'], ['N2', 'diazote (l\'air)']], g, function (v) { g = v; dessiner(); });
    D.slider(ctl, 'température', 1.3, 3.8, 0.01, lT(), function (v) { return P.milliers(Math.pow(10, v)) + ' K'; }, function (v) { temp = Math.round(Math.pow(10, v)); dessiner(0.3); });
    an = T.animer(host, function (dt) { dots.forEach(function (Q, c) { Q.forEach(function (q) { if (Math.random() < 0.8 * dt) { q.u = Math.random(); if (!c) energie(q); } }); }); dessiner(0.18); }, T.boutons(ctl)); dessiner(); T.suivre([S, B], dessiner);
  }

  T.poser({ 'bz-atmosphere': Atmosphere, 'bz-tranche': Tranche, 'bz-droite': Droite, 'bz-evasion': Evasion, 'bz-echelons': Echelons });
})();
