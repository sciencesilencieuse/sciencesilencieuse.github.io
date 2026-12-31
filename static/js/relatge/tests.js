/* Relativité générale, page 5 : les trois tests.
   ge-regles, ge-orbites, ge-eclipse, ge-anneau, ge-pound, ge-avions */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, R = window.Rel, G = window.RG;
  if (!G) return;
  var C = T.C, TAU = D.TAU, nf = D.nf, b = G.b, LUM = R.LUM, N = G.N;

  /* ---------- montres et mètres autour d'un astre très compact ---------- */
  function Regles(host) {
    var S = G.cadre(host, function (w) { return w < 420 ? 0.72 : 0.46; }, [0.1, 6.9, -1.35, 1.85], 'Des montres immobiles à diverses distances d\'un trou noir, et un ruban gradué.', 600), RS = [1.06, 2.32, 3.4, 4.6, 5.9], info = T.infos(host, 'Quand la montre de droite a fait <b>0,0</b> tours, celle qui frôle le rayon <i>R</i><sub>S</sub> en a fait <b>0,0</b>.'), ctl = T.commandes(host), tk = [], ds = 0, r = 1.0005, COUL = ['#C2342B', '#B8680A', '#4C7A3E', '#0B6FA4', '#0B4F7C'];
    G.noir(S); T.etq(S, R.s('<i>R</i><sub>S</sub>'), 0.9, -0.34, 'e', N.rouge); T.etq(S, 'des mètres mis bout à bout', 3.95, -0.98, null, N.or);
    var ET = RS.map(function (x) { return T.etq(S, '0,0', Math.max(x, 1.42), 0.05, null, N.clair); });
    tk.push(1); var s0 = 2 * Math.sqrt(0.0005); while (r < 7) { var h = 0.002; ds = h / Math.sqrt(1 - 1 / (r + h / 2)); r += h; s0 += ds; if (s0 >= 0.42) { tk.push(r); s0 -= 0.42; } }
    G.film(host, T.boutons(ctl), S, function (t) {
      G.nuit(S); var g = S.ctx, X = S.px(1), u = X - S.px(0), q = 3.1 * u, X0 = X - q, Y0 = S.py(-0.4), k, a, L, ray = Math.min(30, S.W * 0.05), y0 = S.py(-0.24), y1 = S.py(-0.56);
      // le trou noir : lueur du gaz, anneau de lumière, disque noir
      [[1.75, 'rgba(255,120,50,.34)'], [1.32, 'rgba(255,160,80,.5)'], [1.1, 'rgba(255,214,150,.75)']].forEach(function (c) { g.fillStyle = G.halo(S, X0, Y0, 0.97 * q, c[0] * q, c[1], 'rgba(255,120,50,0)'); g.beginPath(); g.arc(X0, Y0, c[0] * q, 0, TAU); g.fill(); });
      g.fillStyle = G.halo(S, X0, Y0, 0.6 * q, q, '#000000', '#0A0709'); g.beginPath(); g.arc(X0, Y0, q, 0, TAU); g.fill(); g.strokeStyle = '#FFE9CC'; g.lineWidth = 2; g.stroke();
      // le ruban : une case sur deux est plus foncée, toutes ont la même longueur vraie
      g.fillStyle = 'rgba(2,6,18,.4)'; g.fillRect(X, y0 + 4, S.W - X, y1 - y0); for (k = 0; k < tk.length; k++) { a = S.px(tk[k]); L = (k + 1 < tk.length ? S.px(tk[k + 1]) : S.W) - a; g.fillStyle = k % 2 ? '#F0B941' : '#FFE29A'; g.fillRect(a, y0, L + 0.5, y1 - y0); }
      g.fillStyle = G.rampe(S, 0, y0, 0, y1, ['rgba(255,255,255,.45)', 'rgba(255,255,255,0)', 'rgba(120,70,0,.3)']); g.fillRect(X, y0, S.W - X, y1 - y0); g.fillStyle = '#6B4A12'; tk.forEach(function (x) { g.fillRect(S.px(x) - 0.7, y0, 1.4, 0.55 * (y1 - y0)); });
      g.fillStyle = G.rampe(S, X, 0, X + 0.9 * u, 0, ['rgba(190,40,10,.65)', 'rgba(190,40,10,0)']); g.fillRect(X, y0, 0.9 * u, y1 - y0);
      RS.forEach(function (x, n) {
        var f = Math.sqrt(1 - 1 / x), xm = Math.max(x, 1.42), ym = 0.86, d = ray * (0.4 + Math.min(0.7, 0.9 / (x * x * f))) * (1 + 0.12 * Math.sin(17 * t + 3 * n)), Xm = S.px(xm) - 1.02 * ray, Ym = S.py(ym);
        T.trait(S, x, -0.24, xm, 0.28, 'rgba(220,231,245,.4)', 1.1, [2, 3]); T.rond(S, x, -0.24, 2.6, COUL[n], '#fff');
        // la fusée qui la retient pousse d'autant plus fort que l'astre est proche
        g.fillStyle = G.rampe(S, Xm, 0, Xm - d, 0, ['#FFF6D8', 'rgba(255,170,60,.85)', 'rgba(255,90,30,0)']); g.beginPath(); g.moveTo(Xm, Ym - 0.26 * ray); g.quadraticCurveTo(Xm - 0.6 * d, Ym - 0.24 * ray, Xm - d, Ym); g.quadraticCurveTo(Xm - 0.6 * d, Ym + 0.24 * ray, Xm, Ym + 0.26 * ray); g.fill();
        G.montre(S, xm, ym, ray, t * f, COUL[n]); ET[n].texte(nf(t * f, 1));
      });
      info.innerHTML = 'Quand la montre de droite a fait ' + b(nf(t * Math.sqrt(1 - 1 / 5.9), 1)) + ' tours, celle qui frôle le rayon <i>R</i><sub>S</sub> en a fait ' + b(nf(t * Math.sqrt(1 - 1 / 1.06), 1)) + '.';
    }, 9, 0.35, 4.3);
  }

  /* ---------- le potentiel et l'orbite (GM = c = 1) ---------- */
  function Orbites(host) {
    var ein = true, L = 4.4, r0 = 28, z = T.duo(host), A = G.cadre(z[0], 0.95, [-1.2, 43, -0.066, 0.052], 'La courbe d\'énergie, avec un creux et parfois un sommet.', 320), B = G.cad(z[1], [-31, 31, -31, 31], 'L\'orbite correspondante.', 320), info = T.infos(host, 'L\'orbite est une rosace. À chaque tour, le point le plus proche avance de <b>000°</b>.'), ctl = T.commandes(host), q, tr, per, av, fini, ec;
    T.sous(z[0], 'la bille et la courbe d\'énergie'); T.sous(z[1], 'l\'orbite'); T.etq(A, 'distance', 41.5, -0.0585, 'e', C.doux); T.etq(A, 'Newton', 13, 0.042, 's', C.gris); T.etq(A, 'Einstein', 13, 0.034, 's', C.rose);
    function V(r, e) { return -1 / r + L * L / (2 * r * r) - (e ? L * L / (r * r * r) : 0); }
    function acc(r) { return -1 / (r * r) + L * L / (r * r * r) - (ein ? 3 * L * L / (r * r * r * r) : 0); }
    function init() { q = [r0, 0, 0]; tr = [[r0, 0]]; per = []; av = null; fini = false; ec = 0; }
    function avance(dt) { var n = Math.max(1, Math.round(dt * 10)), h = dt / n, k, v0; for (k = 0; k < n && !fini; k++) { v0 = q[1]; q[1] += 0.5 * h * acc(q[0]); q[0] += h * q[1]; if (q[0] < 2) { fini = true; q[0] = 2; } q[1] += 0.5 * h * acc(q[0]); q[2] += h * L / (q[0] * q[0]); if (v0 < 0 && q[1] >= 0) { per.push([q[0], q[2]]); if (per.length > 1) av = (per[per.length - 1][1] - per[per.length - 2][1] - TAU) * 360 / TAU; } } tr.push([q[0], q[2]]); if (tr.length > 1500) tr.shift(); }
    function dessiner() {
      var k, xs, ys, E = V(r0, ein), X, Y; G.papier(A); G.nuit(B); T.trait(A, 0, 0, 42, 0, C.gris, 1.2); T.trait(A, 0, E, r0, E, '#CBD5E1', 1.6, [4, 4]);
      [[false, '#AEB9C6', 2], [true, C.rose, 3]].forEach(function (c) { xs = []; ys = []; for (k = 0; k <= 200; k++) { var r = 1.9 + 40 * Math.pow(k / 200, 1.6); xs.push(r); ys.push(D.clamp(V(r, c[0]), -0.08, 0.08)); } T.courbe(A, xs, ys, c[1], c[2]); }); G.perle(A, q[0], fini ? V(q[0], ein) : E, 7.5, 'bleu', '#fff');
      if (ein) { G.trounoir(B, 0, 0, 2); } else G.soleil(B, 0, 0, 1.5);
      var g = B.ctx, n = tr.length; for (k = 1; k < n; k++) { var o = tr[k - 1], p = tr[k]; g.globalAlpha = 0.12 + 0.88 * Math.pow(k / n, 2); T.trait(B, o[0] * Math.cos(o[1]), o[0] * Math.sin(o[1]), p[0] * Math.cos(p[1]), p[0] * Math.sin(p[1]), N.rose, 2); } g.globalAlpha = 1;
      per.slice(-6).forEach(function (p) { T.rond(B, p[0] * Math.cos(p[1]), p[0] * Math.sin(p[1]), 3.6, '#fff', N.violet); }); G.bille(B, q[0] * Math.cos(q[2]), q[0] * Math.sin(q[2]), 6.5, '#D6ECFF', '#3E8CCB');
      info.innerHTML = fini ? 'La bille est passée par-dessus le sommet&nbsp;: <b>elle tombe dans l\'astre</b>. Chez Newton, le mur l\'aurait arrêtée.' : !ein ? 'Le mur de gauche est infranchissable, et l\'orbite <b>se referme</b> exactement sur elle-même.' : av === null ? 'La bille oscille dans le creux, pendant que l\'astre tourne autour du centre.' : 'L\'orbite est une rosace. À chaque tour, le point le plus proche avance de ' + b(nf(av, 0) + '°') + '.';
    }
    function refaire() { init(); if (!an.anime) for (var k = 0; k < 900 && !fini; k++) avance(2); dessiner(); }
    T.choix(T.boutons(ctl), [[true, 'Einstein'], [false, 'Newton']], true, function (x) { ein = x; refaire(); });
    var g = T.grille(ctl); D.slider(g, 'élan de rotation', 3.5, 5.2, 0.05, L, function (x) { return nf(x, 2); }, function (x) { L = x; refaire(); }); D.slider(g, 'distance de départ', 12, 30, 1, r0, function (x) { return nf(x, 0); }, function (x) { r0 = x; refaire(); }); init();
    var an = T.animer(host, function (dt) { if (fini) { ec += dt; if (ec > 2.5) init(); } else avance(110 * dt); dessiner(); }, T.boutons(ctl)); refaire(); T.suivre([A, B], dessiner);
  }

  /* ---------- l'éclipse de 1919 ---------- */
  function Eclipse(host) {
    var ein = true, q = 1, S = G.cadre(host, function (w) { return w < 420 ? 0.76 : 0.48; }, [-5.6, 5.7, -2.1, 3.2], 'La lumière d\'une étoile, pliée en frôlant le Soleil, et la direction où nous croyons voir l\'étoile.', 600), info = T.infos(host, 'Déviation prévue par Einstein, à <b>0,0</b> rayon du centre du Soleil : <b>0,00 seconde d\'arc</b>.'), ctl = T.commandes(host);
    G.noir(S); T.etq(S, 'Terre', -4.9, -0.8, null, N.clair); T.etq(S, 'Soleil éclipsé', 0, -1.72, null, N.clair); var ev = T.etq(S, 'étoile', 5.3, 0, 'e', N.clair), ea = T.etq(S, 'là où on la voit', 5.3, 0, 'e', N.or);
    /* étoile à quatre branches */
    function etoile(x, y, al, c, h) { var g = S.ctx, X = S.px(x), Y = S.py(y), q = 15, k; G.eclat(S, x, y, 20, 'rgba(' + h + ',' + 0.7 * al + ')', 'rgba(' + h + ',0)'); g.fillStyle = 'rgba(' + c + ',' + (0.35 + 0.65 * al).toFixed(2) + ')'; for (k = 0; k < 2; k++) { g.beginPath(); g.ellipse(X, Y, k ? q : 1.3, k ? 1.3 : q, 0, 0, TAU); g.fill(); } g.beginPath(); g.arc(X, Y, 4.2, 0, TAU); g.fill(); }
    function dessiner(t) {
      G.nuit(S); var al = (ein ? 0.24 : 0.12) / q, y0 = q * 1.0, xT = -4.9, g = S.ctx, k, xs = [], ys = [], m = y0 / 4.9;      // la lumière arrive à la Terre en montant vers le Soleil
      function y(x) { return m * (x - xT) - al * 0.5 * (x + Math.sqrt(x * x + 0.5)); }
      var u0 = S.px(1) - S.px(0), X0 = S.px(0), Y0 = S.py(0), R0 = 0.8 * u0, a, L, l, u, w;
      // la couronne : un halo, puis des filets de lumière plus longs vers l'équateur
      G.eclat(S, 0, 0, 3.1 * u0, 'rgba(150,185,255,.38)', 'rgba(150,185,255,0)'); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = G.halo(S, X0, Y0, 0.95 * R0, 1.7 * R0, 'rgba(255,240,214,.62)', 'rgba(255,225,180,0)'); g.beginPath(); g.arc(X0, Y0, 2.05 * R0, 0, TAU); g.fill();
      for (k = 0; k < 90; k++) { a = TAU * (k + 0.8 * G.hasard(k + 5)) / 90; L = R0 * (1.45 + (0.5 + 1.15 * Math.pow(Math.abs(Math.cos(a - 0.25)), 2.5)) * (0.45 + G.hasard(k + 40))); l = 0.02 + 0.05 * G.hasard(k + 90); g.fillStyle = G.halo(S, X0, Y0, 0.9 * R0, L, 'rgba(255,238,212,.2)', 'rgba(170,200,255,0)'); g.beginPath(); g.moveTo(X0 + 0.95 * R0 * Math.cos(a - l), Y0 - 0.95 * R0 * Math.sin(a - l)); g.quadraticCurveTo(X0 + 0.6 * L * Math.cos(a - 0.3 * l), Y0 - 0.6 * L * Math.sin(a - 0.3 * l), X0 + L * Math.cos(a + 0.05 * (G.hasard(k) - 0.5)), Y0 - L * Math.sin(a + 0.05 * (G.hasard(k) - 0.5))); g.quadraticCurveTo(X0 + 0.6 * L * Math.cos(a + 0.3 * l), Y0 - 0.6 * L * Math.sin(a + 0.3 * l), X0 + 0.95 * R0 * Math.cos(a + l), Y0 - 0.95 * R0 * Math.sin(a + l)); g.fill(); }
      g.restore(); g.lineCap = 'round'; [[2.5, 0.09], [3.75, 0.06], [5.5, 0.08], [0.35, 0.05]].forEach(function (c) { g.strokeStyle = '#FF7FA0'; g.lineWidth = 0.05 * R0; g.beginPath(); g.arc(X0 + R0 * Math.cos(c[0]), Y0 - R0 * Math.sin(c[0]), c[1] * R0, 0, TAU); g.stroke(); }); g.lineCap = 'butt';
      // la Lune, à peine éclairée par la Terre
      g.fillStyle = G.halo(S, X0 - 0.3 * R0, Y0 + 0.2 * R0, 0, 1.3 * R0, '#1B2438', '#05070E'); g.beginPath(); g.arc(X0, Y0, R0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,250,238,.9)'; g.lineWidth = 1.6; g.stroke(); [[-0.35, 0.25, 0.2], [0.2, -0.3, 0.26], [0.35, 0.35, 0.13], [-0.25, -0.45, 0.11]].forEach(function (c) { G.ovale(S, X0 + c[0] * R0, Y0 + c[1] * R0, c[2] * R0, 0.85 * c[2] * R0, 'rgba(110,130,170,.13)'); });
      for (k = 0; k <= 80; k++) { xs.push(xT + 9.9 * k / 80); ys.push(y(xs[k])); } T.trait(S, xT, 0, 5, m * 9.9, 'rgba(255,217,138,.85)', 1.7, [3, 6]); G.lueur(S, xs, ys, '255,205,110', '#FFF0C2', 1.8);
      // quelques grains de lumière en route vers la Terre
      for (k = 0; k < 3; k++) { u = 5 - ((t * 1.7 + 3.3 * k) % 9.9); for (w = 0; w < 9; w++) if (u + 0.07 * w < 5) T.rond(S, u + 0.07 * w, y(u + 0.07 * w), 4.2 - 0.4 * w, 'rgba(255,255,255,' + (0.9 - 0.1 * w).toFixed(2) + ')'); }
      G.terre(S, xT, 0, 0.42); etoile(5, y(5), 1, '255,255,255', '190,215,255'); etoile(5, m * 9.9, 0.55, '255,226,160', '255,205,110'); ev.pose(5.42, y(5) - 0.42); ea.pose(5.42, m * 9.9 + 0.42);
      info.innerHTML = 'Déviation prévue par ' + (ein ? 'Einstein' : 'Newton') + ', à ' + b(nf(q, 1)) + ' rayon' + (q >= 2 ? 's' : '') + ' du centre du Soleil : ' + b(nf((ein ? 1.75 : 0.875) / q, 2) + ' seconde d\'arc') + '.';
    }
    T.choix(T.boutons(ctl), [[true, 'Einstein'], [false, 'Newton']], true, function (x) { ein = x; F.maj(); }); D.slider(ctl, 'distance de passage', 1, 1.6, 0.1, q, function (x) { return nf(x, 1); }, function (x) { q = x; F.maj(); });
    var F = G.film(host, T.boutons(ctl), S, dessiner, 1e6, 1, 1.4);
  }

  /* ---------- la lentille : chaque direction du ciel est renvoyée vers la source ---------- */
  function Anneau(host) {
    var N = 260, sx = 0.35, sy = 0.1, te = 1, S = G.cad(host, [-2.4, 2.4, -2.4, 2.4], 'Une galaxie bleue vue à travers une galaxie jaune, en arcs ou en anneau.', 340), info = T.infos(host, 'La galaxie bleue est presque alignée. Son image est <b>coupée en deux arcs</b>, un de chaque côté.'), ctl = T.commandes(host), cv = document.createElement('canvas'), im; cv.width = cv.height = N; var g2 = cv.getContext('2d'); im = g2.createImageData(N, N); var ET = []; for (var k = 0; k < 40; k++) ET.push([6 * G.hasard(k + 11) - 3, 6 * G.hasard(k + 77) - 3, 0.4 + 0.6 * G.hasard(k + 33)]);
    function dessiner() {
      var i, j, n = 0, a = im.data; for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
        var x = -2.4 + 4.8 * (i + 0.5) / N, y = 2.4 - 4.8 * (j + 0.5) / N, r2 = x * x + y * y + 1e-6, f = 1 - te * te / r2, X = x * f, Y = y * f, u = X - sx, v = Y - sy, p = 0.8 * u + 0.6 * v, q = -0.6 * u + 0.8 * v, d = Math.sqrt(p * p + 3 * q * q), s = Math.exp(-d * d / 0.03) + 0.45 * Math.exp(-d / 0.13) * (0.75 + 0.25 * Math.cos(2 * Math.atan2(q * 1.7, p) + 14 * d)), l = Math.exp(-Math.sqrt(r2) / 0.2) * 1.3, e = 0;
        for (var m = 0; m < 40; m++) { var h = X - ET[m][0], w = Y - ET[m][1]; h = h * h + w * w; if (h < 0.004) e += ET[m][2] * Math.exp(-h / 0.0009); }
        a[n++] = Math.min(255, 10 + 110 * s + 255 * l + 200 * e); a[n++] = Math.min(255, 14 + 165 * s + 205 * l + 200 * e); a[n++] = Math.min(255, 30 + 255 * s + 120 * l + 210 * e); a[n++] = 255;
      }
      g2.putImageData(im, 0, 0); S.ctx.imageSmoothingEnabled = true; S.ctx.drawImage(cv, 0, 0, S.W, S.H); var d0 = Math.hypot(sx, sy);
      info.innerHTML = te < 0.03 ? 'Sans masse au milieu, on voit la galaxie bleue <b>telle qu\'elle est</b>.' : d0 < 0.06 ? 'L\'alignement est parfait&nbsp;: la lumière arrive de tous les côtés à la fois. <b>C\'est l\'anneau d\'Einstein.</b>' : d0 < 0.6 * te ? 'La galaxie bleue est presque alignée. Son image est <b>coupée en deux arcs</b>, un de chaque côté.' : 'La galaxie bleue est loin de l\'axe. Son image principale est <b>repoussée vers l\'extérieur</b>.';
    }
    var g = T.grille(ctl), c1 = D.slider(g, 'décalage de la galaxie bleue', 0, 1.6, 0.02, 0.36, function (x) { return x < 0.01 ? 'aucun' : nf(x, 2); }, function (x) { sx = 0.96 * x; sy = 0.28 * x; dessiner(); }); D.slider(g, 'masse de la galaxie jaune', 0, 1.4, 0.05, 1, function (x) { return x < 0.03 ? 'aucune' : nf(x * x, 2); }, function (x) { te = x; dessiner(); });
    function vers(x, y) { var r = Math.hypot(x, y); if (r > 1.6) { x *= 1.6 / r; y *= 1.6 / r; r = 1.6; } if (r < 0.05) x = y = 0; sx = x; sy = y; c1.set(Math.hypot(x, y)); dessiner(); } T.glisser(S, function (x, y) { vers(x, y); }, vers); S.cv.style.touchAction = 'none';
    sx = 0.96 * 0.36; sy = 0.28 * 0.36; dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- Pound et Rebka ---------- */
  function Pound(host) {
    var v = 0, G0 = 0.55, VM = 0.8, z = T.duo(host), A = G.cadre(z[0], 1.1, [-2.55, 2.15, -0.62, 4.45], 'Une tour : la source sur un haut-parleur en haut, le compteur en bas.', 240), B = G.cadre(z[1], 0.75, [-2.65, 3.05, -0.3, 1.38], 'Le comptage selon la vitesse de la source.', 390), info = T.infos(host, 'Comptages aux deux extrémités : <b>00</b> et <b>00</b>. Déséquilibre : <b>il faut encore ajuster la vitesse</b>.'), ctl = T.commandes(host);
    T.sous(z[0], 'la tour de Harvard'); T.sous(z[1], 'le comptage'); T.etq(A, 'source', 0.82, 3.72, 's', C.violet); T.etq(A, 'fer et compteur', -0.15, -0.32, null, C.encre); T.etq(A, '22,5 m', -1.24, 2.6, 'e', C.encre); T.etq(B, 'vitesse de la source', 2.85, -0.16, 'e', C.doux);
    function Nc(x) { return 1 - 0.75 / (1 + (x - G0) * (x - G0) / 0.35); }
    function dessiner(t) {
      var s = Math.sin(4 * t), y = 3.72 + 0.09 * s + 0.12 * v, k, xs = [], ys = []; G.plein(A, ['#A9D0EE', '#E6F2FA']); G.papier(B); var g = A.ctx, ka = G.ech(A) * 1.3; G.nuage(A, 1.25, 1.9, 13, 0.85); G.nuage(A, -1.6, 0.95, 10, 0.75); g.fillStyle = G.rampe(A, 0, A.py(0), 0, A.H, ['#97C383', '#6E9F5C']); g.fillRect(0, A.py(0.02), A.W, A.H);
      G.rect(A, -0.97, 0, 0.67, 4.28, G.rampe(A, A.px(-0.97), 0, A.px(0.67), 0, ['#B9735A', '#D79A80', '#A8614A'])); for (k = 1; k < 18; k++) T.trait(A, -0.97, 0.24 * k, 0.67, 0.24 * k, 'rgba(255,240,230,.35)', 1); G.rect(A, -1.05, 4.2, 0.75, 4.34, '#8A4A36'); G.rect(A, -0.68, 0.05, 0.38, 4.12, G.rampe(A, 0, 0, 0, A.H, ['#FFFDF8', '#EFE4D8']), '#8A4A36', 1.2); T.trait(A, -1.14, 0.3, -1.14, 3.7, '#5B6B80', 1.4); [0.3, 3.7].forEach(function (h) { T.trait(A, -1.22, h, -1.06, h, '#5B6B80', 1.4); });
      R.poly(A, [[-0.5, 4.08], [0.2, 4.08], [0.02, y + 0.1], [-0.32, y + 0.1]], G.rampe(A, A.px(-0.5), 0, A.px(0.2), 0, ['#8C9DB2', '#E3EAF2', '#8C9DB2'])); G.rect(A, -0.32, y, 0.02, y + 0.1, C.violet); for (k = 0; k < 4; k++) { var q = 3.5 - ((t * 0.9 + k * 0.85) % 3.1); if (q > 0.55) G.onde(A, -0.15, q, -0.15, q - 0.32 + 0.05 * q / 3.5, 0.07, 3, C.violet, 2); } G.rect(A, -0.55, 0.12, 0.25, 0.32, G.rampe(A, 0, A.py(0.32), 0, A.py(0.12), ['#94A5BA', '#334155']));
      T.trait(B, -2.5, 0, 2.9, 0, C.gris, 1.2); T.trait(B, 0, 0, 0, 1.25, '#CBD5E1', 1.3, [3, 4]); for (k = 0; k <= 100; k++) { xs.push(-2.5 + 5.4 * k / 100); ys.push(Nc(xs[k] + G0)); } T.courbe(B, xs, ys, '#CBD5E1', 2); ys = xs.map(Nc); R.poly(B, xs.map(function (x, q) { return [x, ys[q]]; }).concat([[2.9, 0], [-2.5, 0]]), 'rgba(151,14,83,.09)'); T.courbe(B, xs, ys, C.rose, 3.2); T.trait(B, G0, 0, G0, Nc(G0), C.rose, 1.4, [3, 4]);
      var a = v - VM, c = v + VM, x = v + VM * s; [[a, C.bleu], [c, C.ocre]].forEach(function (o) { T.trait(B, o[0], 0, o[0], Nc(o[0]), o[1], 5); T.rond(B, o[0], Nc(o[0]), 6, o[1], '#fff'); }); T.trait(B, v, -0.03, v, 0.07, C.vert, 4); T.rond(B, x, Nc(x), 4.5, C.encre, '#fff');
      var n1 = Math.round(100 * Nc(a)), n2 = Math.round(100 * Nc(c)); info.innerHTML = 'Comptages aux deux extrémités : ' + b(n1) + ' et ' + b(n2) + '. ' + (Math.abs(n1 - n2) < 3 ? 'Équilibre&nbsp;: <b>la vitesse ajoutée mesure le décalage</b>.' : 'Déséquilibre : <b>il faut encore ajuster la vitesse</b>.');
    }
    D.slider(ctl, 'vitesse ajoutée à la source', -0.4, 1.2, 0.05, v, function (x) { return G.signe(x / G0 * 0.74, 2) + ' µm/s'; }, function (x) { v = x; F.maj(); });
    var F = G.film(host, T.boutons(ctl), [A, B], dessiner, 1e6, 1, 0.4);
  }

  /* ---------- trois horloges autour du monde ---------- */
  /* côtes de l'hémisphère Nord, simplifiées : longitude, latitude */
  var COTES = [
    [-168,66,-156,71,-130,70,-115,68,-95,69,-82,68,-84,64,-94,60,-92,57,-82,55,-80,51,-77,56,-77,62,-70,61,-64,59,-56,52,-65,49,-61,46,-70,43,-74,40,-76,35,-81,31,-80,25,-83,29,-90,30,-97,27,-97,20,-91,19,-87,21,-88,16,-83,14,-83,10,-78,8,-85,10,-92,15,-105,20,-110,24,-115,31,-120,34,-124,40,-124,48,-133,56,-145,60,-152,59,-162,55,-158,59,-165,62],
    [-78,8,-72,12,-62,10,-52,5,-50,0,-60,0,-70,0,-80,0], [-73,78,-60,82,-32,83,-18,79,-22,71,-40,65,-44,60,-52,65,-55,70,-68,76], [-90,72,-80,74,-62,66,-70,63,-78,68], [-120,72,-105,73,-102,69,-116,69], [-95,80,-80,83,-65,82,-78,77],
    [-9,43,-9,37,-5,36,0,39,4,43,9,44,16,38,18,40,13,45,19,42,23,37,26,40,29,41,36,37,35,31,34,28,43,13,52,17,59,22,51,25,48,30,57,26,67,25,73,19,77,8,80,15,88,22,94,16,98,8,103,2,100,13,106,10,109,14,106,20,113,22,121,28,119,35,122,39,126,34,129,37,128,41,135,44,141,53,137,54,143,59,155,59,156,51,163,58,170,60,179,63,180,68,160,70,140,73,113,74,104,78,80,73,70,73,67,69,55,69,43,67,40,65,33,67,41,67,30,70,25,71,14,67,5,61,7,58,11,59,13,55,18,60,17,62,22,66,25,65,21,61,30,60,23,59,21,55,10,54,8,57,4,52,-2,48,-1,44],
    [-6,35,10,37,11,33,20,31,32,31,35,24,43,12,51,12,42,0,32,0,20,0,9,0,9,4,-8,4,-17,14,-17,21,-10,30], [-5,50,1,51,0,53,-2,57,-5,58,-6,56,-3,54,-5,52], [-24,65,-14,65,-18,63.5], [130,32,136,34,141,36,142,43,145,43,141,45,140,40,135,35], [53,71,60,76,68,77,57,72]
  ];
  function Avions(host) {
    var z = T.duo(host), A = G.cad(z[0], [-1.72, 1.72, -1.72, 1.72], 'La Terre vue de dessus le pôle Nord, et deux avions qui en font le tour en sens contraires.', 330), B = G.cadre(z[1], 0.88, [-395, 372, -0.1, 7.3], 'Les gains et les pertes de chaque horloge.', 350), info = T.infos(host, 'Après un tour du monde, l\'horloge partie vers l\'est a <b>perdu 00 ns</b>, celle partie vers l\'ouest en a <b>gagné 000</b>.'), ctl = T.commandes(host), CO = ['#970E53', '#0B4F7C'];
    T.sous(z[0], 'vu des étoiles, au-dessus du pôle Nord'); T.sous(z[1], 'écart avec l\'horloge restée au sol, en nanosecondes');
    // chaque ligne : départ et arrivée de la barre, hauteur, nom, couleurs. L'altitude part d'où la vitesse s'arrête.
    var L = [[0, -184, 5.75, 'vitesse', '#CDBFEA', '#8E78C4'], [-184, -40, 5.0, 'altitude', '#FAD79B', '#DE9A3C'], [0, -40, 4.25, 'total', '#D9508C', '#970E53'], [0, 96, 2.15, 'vitesse', '#CDBFEA', '#8E78C4'], [96, 275, 1.4, 'altitude', '#FAD79B', '#DE9A3C'], [0, 275, 0.65, 'total', '#3F8FC4', '#0B4F7C']];
    [['vers l\'est', 6.65], ['vers l\'ouest', 3.05]].forEach(function (q, n) { T.etq(B, b(q[0]), -385, q[1], 's', CO[n]); }); L.forEach(function (l) { T.etq(B, l[3] === 'total' ? b('total') : l[3], -385, l[2], 's', C.encre); l.push(T.etq(B, '', 0, l[2], 's', C.encre)); });
    /* avion vu de dessus, nez dans la direction an, à la position (X, Y) en pixels */
    function avion(g, X, Y, an, h, c0, c1) {
      g.save(); g.translate(X, Y); g.rotate(-an); var w = g.createLinearGradient(0, -h, 0, h); w.addColorStop(0, c0); w.addColorStop(0.5, '#FFFFFF'); w.addColorStop(1, c1); g.fillStyle = w; g.strokeStyle = 'rgba(10,20,45,.45)'; g.lineWidth = 0.7; g.lineJoin = 'round';
      [-1, 1].forEach(function (e) { g.beginPath(); g.moveTo(0.34 * h, 0.08 * e * h); g.lineTo(-0.3 * h, 1.02 * e * h); g.lineTo(-0.48 * h, 1.02 * e * h); g.lineTo(-0.16 * h, 0.08 * e * h); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-0.68 * h, 0.05 * e * h); g.lineTo(-0.98 * h, 0.4 * e * h); g.lineTo(-1.1 * h, 0.4 * e * h); g.lineTo(-0.95 * h, 0.05 * e * h); g.closePath(); g.fill(); g.stroke(); });
      g.beginPath(); g.moveTo(1.05 * h, 0); g.quadraticCurveTo(0.95 * h, -0.14 * h, 0.6 * h, -0.14 * h); g.lineTo(-0.7 * h, -0.11 * h); g.lineTo(-1.08 * h, 0); g.lineTo(-0.7 * h, 0.11 * h); g.lineTo(0.6 * h, 0.14 * h); g.quadraticCurveTo(0.95 * h, 0.14 * h, 1.05 * h, 0); g.fill(); g.stroke(); g.restore();
    }
    function planete(g, X, Y, q, rot) {
      G.eclat(A, 0, 0, 1.3 * q, 'rgba(130,190,255,.95)', 'rgba(130,190,255,0)'); g.save(); g.beginPath(); g.arc(X, Y, q, 0, TAU); g.clip(); g.fillStyle = G.halo(A, X, Y, 0, q, '#5FAEE3', '#1F5E9C'); g.fillRect(X - q, Y - q, 2 * q, 2 * q);
      function pt(lon, lat) { var a = lon * TAU / 360 + rot, r = q * Math.cos(lat * TAU / 360); return [X + r * Math.cos(a), Y - r * Math.sin(a)]; }
      g.strokeStyle = 'rgba(255,255,255,.17)'; g.lineWidth = 1; [30, 60].forEach(function (l) { g.beginPath(); g.arc(X, Y, q * Math.cos(l * TAU / 360), 0, TAU); g.stroke(); }); for (var k = 0; k < 12; k++) { var p = pt(30 * k, 0); g.beginPath(); g.moveTo(X, Y); g.lineTo(p[0], p[1]); g.stroke(); }
      g.lineJoin = 'round'; COTES.forEach(function (c, n) { g.beginPath(); for (var i = 0; i < c.length; i += 2) { var p = pt(c[i], c[i + 1]); if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); } g.closePath(); g.fillStyle = n === 2 || n === 5 ? '#F1F7FC' : n === 7 ? '#D9C383' : '#86B870'; g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1.2; g.stroke(); g.fill(); });
      g.beginPath(); for (k = 0; k <= 48; k++) { var i = pt(7.5 * k, 80 + 1.3 * Math.sin(3 * TAU * k / 48) + 0.8 * Math.sin(7 * TAU * k / 48 + 1)); if (k) g.lineTo(i[0], i[1]); else g.moveTo(i[0], i[1]); } g.fillStyle = 'rgba(248,252,255,.95)'; g.fill();
      // nuages, puis l'ombre de la nuit
      g.lineCap = 'round'; for (k = 0; k < 16; k++) { var lo = 360 * G.hasard(k + 300), la = 15 + 50 * G.hasard(k + 330); g.strokeStyle = 'rgba(255,255,255,.34)'; g.lineWidth = q * (0.02 + 0.035 * G.hasard(k + 360)); g.beginPath(); g.arc(X, Y, q * Math.cos(la * TAU / 360), -(lo * TAU / 360 + rot), -(lo * TAU / 360 + rot) + 0.2 + 0.35 * G.hasard(k + 390)); g.stroke(); } g.lineCap = 'butt';
      g.fillStyle = G.halo(A, X - 0.45 * q, Y - 0.5 * q, 0.7 * q, 1.75 * q, 'rgba(6,14,40,0)', 'rgba(6,14,40,.72)'); g.fillRect(X - q, Y - q, 2 * q, 2 * q); g.restore(); g.strokeStyle = 'rgba(190,225,255,.6)'; g.lineWidth = 1.2; g.beginPath(); g.arc(X, Y, q, 0, TAU); g.stroke(); return pt;
    }
    G.film(host, T.boutons(ctl), [A, B], function (t) {
      var u = Math.min(1, t), d0 = 0.35, rot = TAU * 1.6 * u, k, g = A.ctx, X = A.px(0), Y = A.py(0), q0 = A.px(1) - X; G.nuit(A); G.papier(B);
      var pt = planete(g, X, Y, q0, rot + d0 + 77 * TAU / 360), sol = pt(-77, 39);
      [[rot + TAU * u, 1.27, '247,168,201', '#F7A8C9', '#C2447F', 1], [rot - TAU * u, 1.45, '156,203,242', '#A9D4F7', '#3B82B8', -1]].forEach(function (q) {
        var a1 = q[0], n = 70, r = q[1] * q0, c; g.lineCap = 'round'; for (k = 0; k < n; k++) { c = [d0 + a1 * k / n, d0 + a1 * (k + 1) / n]; g.strokeStyle = 'rgba(' + q[2] + ',' + (0.12 + 0.6 * k / n).toFixed(2) + ')'; g.lineWidth = 2.6; g.beginPath(); g.arc(X, Y, r, -c[0], -c[1], c[1] > c[0]); g.stroke(); } g.lineCap = 'butt';
        avion(g, X + r * Math.cos(d0 + a1), Y - r * Math.sin(d0 + a1), d0 + a1 + q[5] * TAU / 4, 0.125 * q0, q[3], q[4]);
      });
      G.montre(A, A.ix(sol[0]), A.iy(sol[1]), 0.1 * q0, 3 * u, '#334155');
      [[3.8, 6.2, 'rgba(151,14,83,.05)'], [0.2, 2.6, 'rgba(11,79,124,.055)']].forEach(function (f) { B.ctx.fillStyle = f[2]; G.boite(B.ctx, 1, B.py(f[1]), B.W - 2, B.py(f[0]) - B.py(f[1]), 10); B.ctx.fill(); T.trait(B, 0, f[0] + 0.05, 0, f[1] - 0.05, '#94A5BA', 1.4); });
      // les barres se posent l'une après l'autre : vitesse, altitude, total
      L.forEach(function (l, n) {
        var v = D.clamp(3 * u - n % 3, 0, 1), x = l[0] + (l[1] - l[0]) * v, g = B.ctx, X0 = Math.min(B.px(l[0]), B.px(x)), w = Math.abs(B.px(x) - B.px(l[0])), h = 0.27, Yh = B.py(l[2] + h), H = B.py(l[2] - h) - Yh, val = Math.round((l[1] - l[0]) * v);
        if (n % 3 === 1 && v > 0) T.trait(B, l[0], l[2] + 0.75, l[0], l[2], '#94A5BA', 1.2, [2, 3]); if (w > 0.6) { g.fillStyle = G.rampe(B, 0, Yh, 0, Yh + H, [l[4], l[5]]); G.boite(g, X0, Yh, w, H, Math.min(4, w / 2)); g.fill(); }
        l[6].texte(v ? (n % 3 === 2 ? '<b>' : '') + (val < 0 ? '−' : '+') + nf(Math.abs(val), 0) + (n % 3 === 2 ? '</b>' : '') : ''); l[6].pose(Math.max(0, l[0], x) + 9, l[2], 's');
      });
      info.innerHTML = u < 1 ? 'L\'avion parti vers l\'est ajoute sa vitesse à celle du sol. L\'autre la retranche.' : 'Après un tour du monde, l\'horloge partie vers l\'est a ' + b('perdu 40 ns') + ', celle partie vers l\'ouest en a ' + b('gagné 275') + '.';
    }, 1.35, 0.11, 1);
  }
  T.poser({ 'ge-regles': Regles, 'ge-orbites': Orbites, 'ge-eclipse': Eclipse, 'ge-anneau': Anneau, 'ge-pound': Pound, 'ge-avions': Avions });
})();
