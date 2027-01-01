/* Inférence bayésienne, page « Un cerveau bayésien ? ».
     by-bosses    creux ou bosses : la lumière vient d'en haut
     by-vitesse   deux réseaux à la même vitesse, l'un pâle ; l'a priori de lenteur
     by-gps       suivre une voiture : prédire, mesurer, corriger (filtre de Kalman)
   Nécessite dynsys.js, tqc/commun.js, bayes/outils.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, B = window.By;
  if (!D || !T || !B) return;
  var C = T.C, H = B.H, N = B.N, fr = B.fr, nb = B.nb, clamp = D.clamp, VIO = '#6B4FA0';

  function Bosses(host) {
    var but = 0, a = 0, vu = 0, CR = [2, 9, 10, 13, 19, 21], Z = B.zone(host, 0.5, 'Vingt-quatre disques ombrés : des creux et des bosses', 640), info = T.infos(host, fr('Les creux sont devenus des bosses, et les bosses des creux. L\'image n\'a pourtant aucun relief.'));
    D.bouton(T.boutons(T.commandes(host)), 'Tourner l\'image d\'un demi-tour', function () { but += Math.PI; vu++; dire(); m(); });
    function dire() { info.innerHTML = fr(!vu ? 'Combien de <b>creux</b> ? Combien de bosses ?' : vu % 2 ? 'Les creux sont devenus des bosses, et les bosses des creux. L\'image n\'a pourtant <b>aucun relief</b>.' : 'De nouveau six creux. Rien n\'a changé, sauf l\'orientation.'); }
    function dessiner(dt) { a = B.vers(a, but, dt, 2.8); var g = Z.ctx, w = Z.W * 0.94, h = w * 0.43, k = w / 8.4; g.save(); g.translate(Z.W / 2, Z.H / 2); g.rotate(a); B.rect(g, -w / 2, -h / 2, w, h, 14, '#9A958D'); for (var i = 0; i < 24; i++) { var x = (i % 8 - 3.5) * k, y = (Math.floor(i / 8) - 1) * k * 1.12, r = k * 0.36, d = CR.indexOf(i) >= 0 ? -1 : 1, c = g.createLinearGradient(0, y - d * r, 0, y + d * r); c.addColorStop(0, '#F4F0E8'); c.addColorStop(1, '#454038'); B.disque(g, x, y, r, c); } g.restore(); }
    dire(); var m = B.boucle(host, Z, dessiner);
  }

  function Vitesse(host) {
    var co = 0.12, ph = 0, VR = 8, S0 = 6, Z = B.zone(host, function (l) { return l < 480 ? 0.5 : 0.32; }, 'Deux réseaux de bandes qui défilent à la même vitesse, l\'un net et l\'autre pâle', 640), Q = B.zone(host, function (l) { return l < 480 ? 0.72 : 0.42; }, 'Trois courbes : ce que l\'on suppose, ce que l\'œil mesure, ce que l\'on perçoit', 640);
    var info = T.infos(host, fr('Image pâle : l\'œil hésite, l\'a priori tire fort. Vitesse perçue : 10,0 au lieu de 10,0.')), ctl = T.commandes(host), an; D.slider(T.grille(ctl), 'contraste de l\'image de droite', 0.05, 1, 0.01, co, function (v) { return Math.round(100 * v) + '\u00a0%'; }, function (v) { co = v; dessiner(0); }); var b = T.boutons(ctl);
    function sig(c) { return 0.2 + 1.1 / Math.sqrt(c); } function perc(c) { var s = sig(c); return VR * S0 * S0 / (S0 * S0 + s * s); }
    function reseau(x, y, r, c) { var g = Z.ctx, l = r / 2.2, i, d; g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); g.fillStyle = '#808080'; g.fillRect(x - r, y - r, 2 * r, 2 * r); for (i = -4; i < 5; i++) { var X = x + i * l + (ph % 1) * l, u = Math.round(127 * c); d = g.createLinearGradient(X, 0, X + l, 0); for (var k = 0; k <= 8; k++) { var v = Math.round(128 + u * Math.sin(k / 8 * Math.PI * 2)); d.addColorStop(k / 8, 'rgb(' + v + ',' + v + ',' + v + ')'); } g.fillStyle = d; g.fillRect(X, y - r, l + 0.7, 2 * r); } g.restore(); }
    function dessiner(dt) {
      ph += dt * 1.1; T.effacer(Z); T.effacer(Q); var g = Z.ctx, r = Math.min(Z.H * 0.46, Z.W * 0.21), i; reseau(Z.W * 0.27, Z.H / 2, r, 1); reseau(Z.W * 0.73, Z.H / 2, r, co); B.disque(g, Z.W / 2, Z.H / 2, 4, H);
      g = Q.ctx; var s = sig(co), p = perc(co), sp = Math.sqrt(1 / (1 / (S0 * S0) + 1 / (s * s))), q = B.repere(Q, { m: [10, 10, 40, 30], x: [-4, 18], y: [0, 0.46], tx: [[0, 'immobile'], [VR, 'vitesse réelle']], nx: '' });
      B.trait(g, q.X(VR), q.Y(0), q.X(VR), q.Y(0.42), '#94A3B8', 1.2, [5, 4]); [[0, S0, C.ocre, 'supposé'], [VR, s, N, 'mesuré'], [p, sp, VIO, 'perçu']].forEach(function (z, k) { var L = []; for (i = 0; i <= 160; i++) { var x = -4 + 22 * i / 160; L.push([q.X(x), q.Y(0.3989 / z[1] * Math.exp(-Math.pow((x - z[0]) / z[1], 2) / 2))]); } if (k === 2) B.aire(g, L, q.Y(0), 'rgba(107,79,160,.16)'); B.ligne(g, L, z[2], k === 2 ? 3 : 2.2, k === 2 ? null : [6, 4]); });
      [['ce que l\'on suppose', C.ocre, 0, 'supposé'], ['ce que l\'œil mesure', N, 0, 'mesuré'], ['ce que l\'on perçoit', VIO, 0, 'perçu']].forEach(function (z, k) { B.txt(g, Q.W < 420 ? z[3] : z[0], Q.W * (0.5 + (k - 1) * 0.34), 12, { a: 'center', s: 14, w: 600, c: z[1] }); });
      info.innerHTML = fr((co < 0.2 ? 'Image pâle : l\'œil hésite, l\'a priori tire fort. ' : co < 0.5 ? 'Image moyenne : l\'a priori tire encore un peu. ' : 'Image nette : l\'œil l\'emporte. ') + 'Vitesse perçue : <b>' + nb(100 * p / VR, 0) + ' %</b> de la vraie.');
    }
    an = T.animer(host, dessiner, b); T.suivre([Z, Q], function () { dessiner(0); }); dessiner(0);
  }

  function Gps(host) {
    var br = 26, tun = true, t = 0, dt0 = 0.1, E, ME, TR, h = 0, Z = B.zone(host, function (l) { return l < 480 ? 0.8 : 0.5; }, 'Vue du dessus : une voiture, des mesures imprécises et la position estimée', 700); Z.wrap.classList.add('by-rond');
    var info = T.infos(host, fr('Mesures : 25 m d\'erreur en moyenne. Estimation : 25 m. Dans le tunnel, l\'incertitude grandit : on ne fait que prédire.')), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl), em = 0, ee = 0;
    D.slider(gr, 'imprécision des mesures', 5, 50, 1, br, function (v) { return Math.round(v) + '\u00a0m'; }, function (v) { br = v; }); var an, bt = D.bouton(b, 'Tunnel', function () { tun = !tun; bt.setAttribute('aria-pressed', tun); dessiner(0); }); bt.setAttribute('aria-pressed', true);
    /* piste fermée dans un pays de 700 m sur 350 m */
    function lieu(s) { return [350 + 255 * Math.cos(s) + 32 * Math.cos(3 * s), 175 + 112 * Math.sin(s) + 26 * Math.sin(2 * s)]; } var V0 = 0.2;
    function dansT(x) { return tun && x[1] < 110 && x[0] > 230 && x[0] < 470; }
    function zero() { var p = lieu(0), q = lieu(0.01); E = [0, 1].map(function (i) { return { x: p[i], v: (q[i] - p[i]) / 0.01 * V0, a: 400, b: 0, c: 400 }; }); ME = []; TR = []; t = 0; }
    function pas() {
      t += dt0; var p = lieu(t * V0), voit = !dansT(p), z = p.map(function (x) { return x + br * T.gauss(); }), q = 90;
      E.forEach(function (e, i) { e.x += e.v * dt0; var a = e.a + 2 * dt0 * e.b + dt0 * dt0 * e.c + q * dt0 * dt0 * dt0 / 3, bb = e.b + dt0 * e.c + q * dt0 * dt0 / 2, c = e.c + q * dt0; if (voit) { var s = a + br * br, k = a / s, l = bb / s, d = z[i] - e.x; e.x += k * d; e.v += l * d; e.c = c - l * bb; e.b = (1 - k) * bb; e.a = (1 - k) * a; } else { e.a = a; e.b = bb; e.c = c; } });
      if (voit) { ME.push(z); if (ME.length > 28) ME.shift(); em = em * 0.97 + 0.03 * Math.hypot(z[0] - p[0], z[1] - p[1]); } TR.push([E[0].x, E[1].x]); if (TR.length > 60) TR.shift(); ee = ee * 0.97 + 0.03 * Math.hypot(E[0].x - p[0], E[1].x - p[1]); return voit;
    }
    function dessiner(dt) {
      h += dt; var voit = !dansT(lieu(t * V0)); while (h > dt0) { h -= dt0; voit = pas(); } var g = Z.ctx, W = Z.W, k = Math.min(W / 700, Z.H / 350), ox = (W - 700 * k) / 2, oy = (Z.H - 350 * k) / 2, i, L = [], X = function (p) { return [ox + p[0] * k, oy + p[1] * k]; };
      g.fillStyle = '#DCEBD2'; g.fillRect(0, 0, W, Z.H); var al = B.alea(5); for (i = 0; i < 34; i++) { var q = X([al() * 760 - 30, al() * 420 - 35]), d = 1e9; for (var s = 0; s < 6.3; s += 0.2) { var z = X(lieu(s)); d = Math.min(d, Math.hypot(z[0] - q[0], z[1] - q[1])); } if (d > 30 * k + 8) { B.disque(g, q[0] + 2, q[1] + 3, 9 * k + 3, 'rgba(40,70,40,.18)'); B.jeton(g, q[0], q[1], 9 * k + 3, '#8DBB7C'); } }
      for (i = 0; i <= 122; i++) L.push(X(lieu(i / 120 * Math.PI * 2))); B.ligne(g, L, '#8A94A3', 24 * k + 4); B.ligne(g, L.slice(0, 121), '#fff', 1.4, [8, 8]);
      ME.forEach(function (p, i) { var q = X(p); g.globalAlpha = 0.25 + 0.75 * i / ME.length; B.trait(g, q[0] - 4, q[1] - 4, q[0] + 4, q[1] + 4, '#C2570B', 2.2); B.trait(g, q[0] - 4, q[1] + 4, q[0] + 4, q[1] - 4, '#C2570B', 2.2); }); g.globalAlpha = 1;
      if (TR.length) B.ligne(g, TR.map(X), VIO, 2.6); var p = lieu(t * V0), a = lieu(t * V0 + 0.02), c = X(p), e = X([E[0].x, E[1].x]), rr = 2 * Math.sqrt((E[0].a + E[1].a) / 2) * k; g.save(); g.translate(c[0], c[1]); g.rotate(Math.atan2(a[1] - p[1], a[0] - p[0])); var u = Math.max(0.75, k * 1.25); B.rect(g, -13 * u, -7 * u, 26 * u, 14 * u, 4 * u, '#C8342B', '#7A1B16', 1.2); B.rect(g, -5 * u, -5.5 * u, 11 * u, 11 * u, 2.5 * u, '#CFE3F1'); g.restore();
      if (tun) { var T1 = X([230, 14]), T2 = X([470, 104]); B.rect(g, T1[0], T1[1], T2[0] - T1[0], T2[1] - T1[1], 12, '#8FA57F', '#6F8562', 2); B.txt(g, 'tunnel', (T1[0] + T2[0]) / 2, (T1[1] + T2[1]) / 2, { a: 'center', w: 600, c: '#fff', s: 14 }); }
      B.disque(g, e[0], e[1], rr, 'rgba(107,79,160,.20)', VIO, 2); B.disque(g, e[0], e[1], 4, VIO, '#fff');
      info.innerHTML = fr(voit ? 'Mesures : <b>' + nb(em, 0) + ' m</b> d\'erreur en moyenne. Estimation : <b>' + nb(ee, 0) + ' m</b>.' : 'Dans le tunnel, plus de mesure : on ne fait que prédire, et <b>l\'incertitude grandit</b>.');
    }
    zero(); em = ee = 0; for (var i = 0; i < 40; i++) { pas(); if (i === 0) em = 1.25 * br; } an = T.animer(host, dessiner, b); T.suivre(Z, function () { dessiner(0); }); dessiner(0);
  }

  T.poser({ 'by-bosses': Bosses, 'by-vitesse': Vitesse, 'by-gps': Gps });
})();
