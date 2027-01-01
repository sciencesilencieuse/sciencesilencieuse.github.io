/* Page « Poursuites » (maths/geometrie/geo5) : les figures des cinq premières sections.
   Conteneurs (remplis par ce script) :
     pu-zenon     Achille et la tortue, au rythme d'Achille ou au rythme de Zénon
     pu-chasse    un avion en chasse un autre : vue du dessus, et vue par la vitre de l'avion chassé
     pu-apollo    le cercle d'Apollonius : tous les points de rencontre possibles
     pu-virage    le virage d'évitement du B-29
     pu-tortues   n tortues qui se poursuivent, et le pavage qu'on en tire
   Nécessite dynsys.js et tqc/commun.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC;
  if (!D || !T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU, clamp = D.clamp;
  var fr = function (h) { return h.replace(/ ([:;?!%])/g, '\u00a0$1'); };

  /* avion vu de dessus, nez dans la direction a (en radians, sens trigonométrique), de demi-longueur t pixels */
  function avion(g, x, y, a, t, coul) {
    g.save(); g.translate(x, y); g.rotate(-a); g.scale(t, t); g.fillStyle = coul; g.strokeStyle = '#fff'; g.lineWidth = 1.2 / t; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(1, 0); g.quadraticCurveTo(0.8, -0.14, 0.4, -0.14); g.lineTo(-0.05, -0.95); g.lineTo(-0.3, -0.95); g.lineTo(-0.12, -0.13); g.lineTo(-0.68, -0.09); g.lineTo(-0.88, -0.38); g.lineTo(-1.02, -0.38); g.lineTo(-0.93, 0);
    g.lineTo(-1.02, 0.38); g.lineTo(-0.88, 0.38); g.lineTo(-0.68, 0.09); g.lineTo(-0.12, 0.13); g.lineTo(-0.3, 0.95); g.lineTo(-0.05, 0.95); g.lineTo(0.4, 0.14); g.quadraticCurveTo(0.8, 0.14, 1, 0); g.closePath(); g.stroke(); g.fill(); g.restore();
  }
  /* tortue vue de dessus */
  function tortue(g, x, y, a, t, coul) {
    g.save(); g.translate(x, y); g.rotate(-a); g.scale(t, t); g.fillStyle = '#8FAE6B';
    [[0.62, 0.62], [0.62, -0.62], [-0.55, 0.6], [-0.55, -0.6]].forEach(function (p) { g.beginPath(); g.ellipse(p[0], p[1], 0.34, 0.19, p[1] > 0 ? 0.7 : -0.7, 0, TAU); g.fill(); });
    g.beginPath(); g.ellipse(1.06, 0, 0.32, 0.23, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(0, 0, 0.86, 0.68, 0, 0, TAU); g.fillStyle = coul; g.fill();
    g.strokeStyle = 'rgba(255,255,255,.65)'; g.lineWidth = 0.09; g.beginPath(); for (var i = 0; i < 6; i++) { var q = i * TAU / 6; g[i ? 'lineTo' : 'moveTo'](0.4 * Math.cos(q), 0.31 * Math.sin(q)); } g.closePath();
    for (i = 0; i < 6; i++) { q = i * TAU / 6; g.moveTo(0.4 * Math.cos(q), 0.31 * Math.sin(q)); g.lineTo(0.84 * Math.cos(q), 0.66 * Math.sin(q)); } g.stroke(); g.restore();
  }

  /* ---------------------------------------------------------------- Achille et la tortue */
  function Zenon(host) {
    var r = 0.5, zeno = false, t = 0, S = T.cadre(host, function (w) { return w < 480 ? 0.56 : 0.34; }, [0, 1, 0, 1], 'Achille, une flèche, rattrape une tortue ; au-dessous, les durées des étapes mises bout à bout'),
      info = T.infos(host, 'Étape 12 : il reste 0,05 % de la course, mais l\'image est toujours la même. Zénon n\'a pas fini de compter.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'vitesse de la tortue, comparée à celle d\'Achille', 0.2, 0.8, 0.05, r, function (v) { return '× ' + nf(v, 2); }, function (v) { r = v; neuf(); });
    T.choix(b, [[false, 'Au rythme d\'Achille'], [true, 'Au rythme de Zénon']], false, function (v) { zeno = v; neuf(); });
    D.bouton(b, '↺ Rejouer', neuf);
    function neuf() { t = 0; an.marche(true); dessiner(); }
    function dessiner() {
      var g = S.ctx, W = S.W, H = S.H, fin = 1 / (1 - r), k, q, temps, x0, l, i; T.effacer(S);
      if (zeno) { q = t / 1.5; k = Math.floor(q); q -= k; temps = (1 - Math.pow(r, k)) * fin + Math.pow(r, k) * Math.min(1, q / 0.75); var z = Math.pow(r, k + Math.max(0, (q - 0.75) / 0.25)); x0 = fin - fin * z; l = fin * z * 1.12; }
      else { temps = Math.min(t * fin / 6, fin * 1.12); k = temps < fin ? Math.floor(Math.log(Math.max(1e-9, 1 - temps / fin)) / Math.log(r) + 1e-9) : 1e9; x0 = 0; l = fin * 1.12; }
      var X = function (x) { return W * 0.05 + (x - x0) / l * W * 0.9; }, yp = H * 0.4, yb = H * 0.72, hb = Math.max(18, H * 0.13);
      g.strokeStyle = '#CBD5E1'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, yp); g.lineTo(W, yp); g.stroke();
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '13px ' + getComputedStyle(host).fontFamily;
      for (i = 0; i < 60; i++) {                                  // étape i : de (1 - r^i) fin à (1 - r^(i+1)) fin ; les durées et les distances sont dans le même rapport
        var a = (1 - Math.pow(r, i)) * fin, c = (1 - Math.pow(r, i + 1)) * fin; if (X(c) < -5) continue; if (X(c) - X(a) < 0.4) break;
        g.fillStyle = C.doux; g.fillRect(X(a) - 1, yp - 5, 2, 10);
        var p = clamp((temps - a) / (c - a), 0, 1), xa = Math.max(0, X(a)), xc = X(c);
        g.fillStyle = C.pale; g.fillRect(xa, yb, xc - xa, hb); g.fillStyle = i % 2 ? '#5B8FB5' : C.bleu; g.fillRect(xa, yb, Math.max(0, X(a + p * (c - a)) - xa), hb);
        if (xc - xa > 24 && p === 1) { g.fillStyle = '#fff'; g.fillText('' + (i + 1), (xa + xc) / 2, yb + hb / 2); }
      }
      g.setLineDash([4, 4]); g.strokeStyle = C.vert; g.lineWidth = 2; g.beginPath(); g.moveTo(X(fin), yp - H * 0.2); g.lineTo(X(fin), yb + hb + 6); g.stroke(); g.setLineDash([]);
      tortue(g, X(1 + r * temps), yp - 17, 0, 13, C.vert);
      g.strokeStyle = g.fillStyle = C.rose; g.lineWidth = 3; g.beginPath(); g.moveTo(X(temps) - 44, yp + 15); g.lineTo(X(temps) - 9, yp + 15); g.stroke(); g.beginPath(); g.moveTo(X(temps), yp + 15); g.lineTo(X(temps) - 14, yp + 9); g.lineTo(X(temps) - 14, yp + 21); g.fill();
      [0, 6, 12].forEach(function (d) { g.lineWidth = 2; g.beginPath(); g.moveTo(X(temps) - 50 + d, yp + 9); g.lineTo(X(temps) - 44 + d, yp + 15); g.lineTo(X(temps) - 50 + d, yp + 21); g.stroke(); });
      var reste = 100 * Math.max(0, 1 - temps / fin);
      info.innerHTML = fr(zeno ? 'Étape ' + (k + 1) + ' : il reste ' + (reste > 1 ? nf(reste, 0) : reste > 0.01 ? nf(reste, 2) : 'moins de 0,01') + ' % de la course, mais l\'image est toujours la même. Zénon n\'a pas fini de compter.' :
        temps < fin ? 'Chaque étape dure ' + nf(r, 2) + ' fois la précédente.' : 'Rattrapée ! Une infinité d\'étapes, et pourtant ' + nf(fin, 2) + ' fois la durée de la première, pas davantage.');
    }
    var an = T.animer(host, function (dt) { t += dt; if (!zeno && t > 7 || zeno && t > 24) an.marche(false); dessiner(); }, null, !T.calme);
    T.suivre(S, dessiner); if (T.calme) t = 3; dessiner();
  }

  /* ---------------------------------------------------------------- un avion en chasse un autre */
  function Chasse(host) {
    var n = 1.35, mode = 'suivre', H0 = [-6, 0.6], t = 0, h, c, tr, ombres, fini, lon;
    var d2 = T.duo(host), A = T.cadre(d2[0], 1.02, [-7, 2.2, -1.2, 8.2], 'Vue du dessus : la trajectoire du chasseur et celle de sa cible'), B = T.cadre(d2[1], 1.02, [0, 180, 0, 1], 'Vue par la vitre de la cible : le chasseur grossit, en glissant ou non dans le ciel');
    T.sous(d2[0], 'vu du dessus'); T.sous(d2[1], 'vu par la vitre de l\'avion bleu'); B.cv.style.borderRadius = '18px';
    var info = T.infos(host, 'Viser le point de rencontre : interception après 2,45 fois la distance de départ, au lieu de 3,45. Le chasseur grossit sans bouger.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'vitesse du chasseur, comparée à celle de sa cible', 1.1, 2.5, 0.05, n, function (v) { return '× ' + nf(v, 2); }, function (v) { n = v; neuf(); });
    T.choix(b, [['suivre', 'Viser la cible'], ['couper', 'Viser le point de rencontre']], mode, function (v) { mode = v; neuf(); });
    D.bouton(b, '↺ Rejouer', neuf);
    function cap(h, c, m) { var dx = c[0] - h[0], dy = c[1] - h[1], a = Math.atan2(dy, dx); return m === 'suivre' ? a : a + Math.asin(Math.sin(Math.PI / 2 - a) / n); }
    function avance(h, c, m, dt) { var k = 12; dt /= k; for (var i = 0; i < k; i++) { var a = cap(h, c, m); h[0] += n * dt * Math.cos(a); h[1] += n * dt * Math.sin(a); c[1] += dt; if (Math.hypot(h[0] - c[0], h[1] - c[1]) < 0.05) return true; } return false; }
    function duree(m) { var a = H0.slice(), q = [0, 0], s = 0; while (s < 200 && !avance(a, q, m, 0.03)) s += 0.03; return s * n / Math.hypot(H0[0], H0[1]); }
    function neuf() { h = H0.slice(); c = [0, 0]; tr = [h.slice()]; ombres = []; t = 0; fini = false; lon = { suivre: duree('suivre'), couper: duree('couper') }; vue(); an.marche(true); dessiner(); }
    /* le cadre contient toute la poursuite : on la calcule d'avance */
    function vue() { var D0 = Math.hypot(H0[0], H0[1]), y = Math.max(lon.suivre, mode === 'couper' ? lon.couper : 0) * D0 / n, bas = Math.min(0, H0[1]) - 1.1, haut = Math.max(y, H0[1]) + 0.9, l = Math.max((haut - bas) / 1.02, -H0[0] + 2.1), m = (H0[0] - 0.9 + 1.2) / 2; A.r[0] = m - l / 2; A.r[1] = m + l / 2; A.r[2] = bas; A.r[3] = bas + 1.02 * l; }
    function azimut() { var a = Math.atan2(h[1] - c[1], h[0] - c[0]) * 180 / Math.PI - 90; return Math.abs(((a + 540) % 360) - 180); }
    function face(g, x, y, t, al) {                               // le chasseur vu de face
      g.save(); g.translate(x, y); g.globalAlpha = al; g.fillStyle = C.rose; g.beginPath(); g.ellipse(0, 0, t, t * 0.075, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(0, -t * 0.2, t * 0.38, t * 0.04, 0, 0, TAU); g.fill(); g.fillRect(-t * 0.03, -t * 0.36, t * 0.06, t * 0.36);
      g.beginPath(); g.arc(0, 0, t * 0.19, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(0, -t * 0.07, t * 0.075, 0, TAU); g.fill(); g.restore();
    }
    function dessiner() {
      var g = A.ctx, i, D0 = Math.hypot(H0[0], H0[1]); T.effacer(A);
      T.trait(A, 0, A.r[2], 0, A.r[3], C.pale, 2); for (i = 0; i < tr.length; i += 9) T.trait(A, tr[i][0], tr[i][1], 0, tr[i][2] || 0, 'rgba(148,163,184,.45)', 1);
      T.trait(A, 0, 0, 0, c[1], C.bleu, 2.5); T.courbe(A, tr.map(function (p) { return p[0]; }), tr.map(function (p) { return p[1]; }), C.rose, 2.5);
      if (!fini) T.trait(A, h[0], h[1], c[0], c[1], C.rose, 1.2, [5, 4]);
      avion(g, A.px(c[0]), A.py(c[1]), Math.PI / 2, 15, C.bleu); avion(g, A.px(h[0]), A.py(h[1]), cap(h, c, mode), 15, C.rose);
      if (t === 0) { g.strokeStyle = C.rose; g.globalAlpha = 0.35; g.lineWidth = 2; g.beginPath(); g.arc(A.px(h[0]), A.py(h[1]), 22, 0, TAU); g.stroke(); g.globalAlpha = 1; }
      g = B.ctx; var W = B.W, H = B.H, q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#6FA8D6'); q.addColorStop(0.72, '#D6E8F4'); q.addColorStop(1, '#F3EEE2'); g.fillStyle = q; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(255,255,255,.7)';[[0.16, 0.26, 1], [0.62, 0.17, 0.8], [0.86, 0.36, 1.15], [0.36, 0.8, 1.3], [0.78, 0.83, 1]].forEach(function (k) { [[-0.07, 0, 0.05], [0, -0.02, 0.065], [0.07, 0.003, 0.045]].forEach(function (o) { g.beginPath(); g.ellipse(W * (k[0] + o[0] * k[2]), H * (k[1] + o[1] * k[2]), W * o[2] * k[2] * 1.2, W * o[2] * k[2] * 0.55, 0, 0, TAU); g.fill(); }); });
      var d = Math.max(0.05, Math.hypot(h[0] - c[0], h[1] - c[1])), T1 = function (d) { return Math.min(W * 0.46, W * 0.045 * D0 / d); };
      ombres.forEach(function (o) { face(g, W * (0.06 + 0.88 * o[0] / 180), H * 0.52, T1(o[1]), 0.16); }); face(g, W * (0.06 + 0.88 * azimut() / 180), H * 0.52, T1(d), 1);
      g.fillStyle = '#334155'; g.font = '13px ' + getComputedStyle(host).fontFamily; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.fillText('◂ l\'avant', 12, H - 12); g.textAlign = 'right'; g.fillText('l\'arrière ▸', W - 12, H - 12);
      info.innerHTML = fr(mode === 'suivre' ? 'Viser la cible : interception après ' + nf(lon.suivre, 2) + ' fois la distance de départ. Le chasseur glisse vers l\'arrière, et grossit.' : 'Viser le point de rencontre : interception après ' + nf(lon.couper, 2) + ' fois la distance de départ, au lieu de ' + nf(lon.suivre, 2) + '. Le chasseur grossit sans bouger.');
    }
    var an = T.animer(host, function (dt) {
      if (!fini) { dt *= lon[mode] * Math.hypot(H0[0], H0[1]) / n / 6; t += dt; fini = avance(h, c, mode, dt); tr.push([h[0], h[1], c[1]]); if (tr.length % 26 === 2) ombres.push([azimut(), Math.hypot(h[0] - c[0], h[1] - c[1])]); } else an.marche(false);
      dessiner();
    }, null, false);
    T.glisser(A, function (x, y) { if (Math.hypot(x - H0[0], y - H0[1]) > 1.4) return false; }, function (x, y) { H0 = [clamp(x, -7, -2), clamp(y, -3, 5)]; h = H0.slice(); c = [0, 0]; tr = [h.slice()]; ombres = []; t = 0; fini = false; an.marche(false); dessiner(); }, neuf);
    T.suivre([A, B], dessiner); neuf(); if (T.calme) an.marche(false);
  }

  /* ---------------------------------------------------------------- le cercle d'Apollonius */
  function Apollo(host) {
    var A = [-1.6, 0], B = [3, 0], th = 2.2, n = 0.6, s = 0, prise = null;
    var S = T.cadre(host, function (w) { return w < 480 ? 1 : 0.66; }, [-8, 8, -5.3, 5.3], 'Le chasseur A, la cible B, et le cercle des points où ils peuvent arriver en même temps');
    var eA = T.etq(S, '<b>A</b> chasseur', 0, 0, 'c', C.rose), eB = T.etq(S, '<b>B</b> cible', 0, 0, 'c', C.bleu), eI = [0, 1].map(function () { return T.etq(S, '<b>I</b>', 0, 0, 'c', '#8A4D05'); });
    var info = T.infos(host, 'La cible va plus vite, mais elle passe assez près : deux rencontres possibles. Il faut que sa direction s\'écarte de (BA) de moins de 41,8°.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    var cur = D.slider(gr, 'vitesse de la cible, comparée à celle du chasseur', 0.3, 2, 0.05, n, function (v) { return '× ' + nf(v, 2); }, function (v) { n = v; s = 0; dessiner(); });
    D.bouton(b, '▶ Lancer les deux', function () { s = 0; an.marche(true); });
    D.bouton(b, 'Une cible plus rapide', function () { n = 1.5; cur.set(n); A = [-1, 0]; B = [2.7, 0]; th = Math.PI - 0.5; s = 0; an.marche(true); });
    function echelle() { var h = S.H / S.W * 8; S.r[2] = -h; S.r[3] = h; }
    /* distances BI des rencontres, pour une cible partie de B dans la direction th : |BI| = n |AI| */
    function rencontres() {
      var ux = Math.cos(th), uy = Math.sin(th), dx = B[0] - A[0], dy = B[1] - A[1], a = 1 - 1 / n / n, p = ux * dx + uy * dy, c = dx * dx + dy * dy, q = p * p - a * c;
      if (Math.abs(a) < 1e-9) return p < 0 ? [-c / 2 / p] : [];
      if (q < 0) return [];
      q = Math.sqrt(q); return [(-p - q) / a, (-p + q) / a].filter(function (x) { return x > 1e-9; }).sort(function (x, y) { return x - y; });
    }
    function dessiner() {
      echelle(); T.effacer(S); var g = S.ctx, e = S.W / 16, ux = Math.cos(th), uy = Math.sin(th), dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), I = rencontres(), ab = Math.atan2(-dy, -dx), lim = n > 1 ? Math.asin(1 / n) : Math.PI;
      if (n > 1.001) { g.fillStyle = 'rgba(11,79,124,.08)'; g.beginPath(); g.moveTo(S.px(B[0]), S.py(B[1])); g.arc(S.px(B[0]), S.py(B[1]), 40 * e, -ab - lim, -ab + lim); g.closePath(); g.fill(); }
      T.trait(S, A[0], A[1], B[0], B[1], C.gris, 1.2, [3, 4]);
      if (Math.abs(n - 1) > 0.001) { var k = n * n - 1, cx = (n * n * A[0] - B[0]) / k, cy = (n * n * A[1] - B[1]) / k, R = n * L / Math.abs(k); g.beginPath(); g.arc(S.px(cx), S.py(cy), R * e, 0, TAU); g.fillStyle = 'rgba(184,104,10,.07)'; g.fill(); g.strokeStyle = C.ocre; g.lineWidth = 2.5; g.stroke(); }
      else { var mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2; T.trait(S, mx - dy * 9, my + dx * 9, mx + dy * 9, my - dx * 9, C.ocre, 2.5); }
      T.trait(S, B[0], B[1], B[0] + 30 * ux, B[1] + 30 * uy, 'rgba(11,79,124,.35)', 1.5, [6, 5]);
      var vc = 1.5, vh = vc / n; if (vh > 3) { vc *= 3 / vh; vh = 3; }
      eI.forEach(function (o, i) { o.voir(i < I.length); });
      I.forEach(function (q, i) {
        var x = B[0] + q * ux, y = B[1] + q * uy, l = Math.hypot(x - A[0], y - A[1]), ax = (x - A[0]) / l, ay = (y - A[1]) / l; T.trait(S, A[0], A[1], x, y, i ? 'rgba(151,14,83,.4)' : C.rose, 1.5, [6, 5]);
        if (!s) T.fleche(S, A[0], A[1], A[0] + vh * ax, A[1] + vh * ay, C.rose, 3, 11);
        T.rond(S, x, y, 6, C.ocre, '#fff'); eI[i].voir(Math.abs(x) < 7.9 && y > S.r[2] && y < S.r[3]); eI[i].pose(clamp(x + 0.5 * (ax || 0) + 0.2, -7.5, 7.5), clamp(y + 0.45 * (uy < 0 ? -1 : 1), S.r[2] + 0.4, S.r[3] - 0.4));
        if (s) { var f = Math.min(1, s / q); avion(g, S.px(A[0] + f * (x - A[0])), S.py(A[1] + f * (y - A[1])), Math.atan2(ay, ax), 12, C.rose); }
      });
      if (s) { var m = I.length ? Math.min(s, I[I.length - 1]) : s; avion(g, S.px(B[0] + m * ux), S.py(B[1] + m * uy), th, 12, C.bleu); }
      else T.fleche(S, B[0], B[1], B[0] + vc * ux, B[1] + vc * uy, C.bleu, 3, 11);
      if (!s) { g.beginPath(); g.arc(S.px(B[0] + vc * ux), S.py(B[1] + vc * uy), 13, 0, TAU); g.strokeStyle = 'rgba(11,79,124,.3)'; g.lineWidth = 2; g.stroke(); }
      T.rond(S, A[0], A[1], 8, C.rose, '#fff'); T.rond(S, B[0], B[1], 8, C.bleu, '#fff'); eA.pose(A[0], A[1] - 0.62); eB.pose(B[0], B[1] - 0.62);
      var deg = '<b>' + nf(lim * 180 / Math.PI, 1) + '°</b>';
      info.innerHTML = fr(n < 0.999 ? 'La cible est la plus lente : où qu\'elle aille, elle coupe le cercle une fois. Elle est toujours rattrapable.' : n < 1.001 ? (I.length ? 'À vitesses égales, le cercle devient une droite, la médiatrice de [AB]. La cible la traverse : rencontre possible.' : 'À vitesses égales, le cercle devient une droite, la médiatrice de [AB]. La cible s\'en éloigne : aucune rencontre.') :
        I.length ? 'La cible va plus vite, mais elle passe assez près : deux rencontres possibles. Il faut que sa direction s\'écarte de (BA) de moins de ' + deg + '.' : 'La cible va plus vite et sa route évite le cercle : aucune rencontre. Il faudrait que sa direction s\'écarte de (BA) de moins de ' + deg + '.');
    }
    var an = T.animer(host, function (dt) { var I = rencontres(), m = I.length ? I[I.length - 1] : 12; s += dt * Math.max(2, m / 4); if (s > m * 1.06) { an.marche(false); } dessiner(); }, null, false);
    T.glisser(S, function (x, y) {
      var vc = Math.min(1.5, 3 * n), l = [['A', A[0], A[1]], ['B', B[0], B[1]], ['d', B[0] + vc * Math.cos(th), B[1] + vc * Math.sin(th)]].map(function (q) { return [Math.hypot(q[1] - x, q[2] - y), q[0]]; }).sort(function (p, q) { return p[0] - q[0]; });
      if (l[0][0] > 0.9) return false; prise = l[0][1]; s = 0; an.marche(false); dessiner();
    }, function (x, y) {
      x = clamp(x, -7.4, 7.4); y = clamp(y, S.r[2] + 0.9, S.r[3] - 0.5);
      if (prise === 'd') th = Math.atan2(y - B[1], x - B[0]); else { var o = prise === 'A' ? B : A; if (Math.hypot(x - o[0], y - o[1]) > 1) { if (prise === 'A') A = [x, y]; else B = [x, y]; } }
      dessiner();
    });
    T.suivre(S, dessiner); dessiner();
  }

  /* ---------------------------------------------------------------- le virage d'évitement (distances en km, temps en s) */
  function Virage(host) {
    var dev = 152, inc = 60, t = 0, V = 545 / 3600, Vc = 1300 / 3600, H = 9.1, X0 = -5.6, tx = 43, ti, tr;
    var S = T.cadre(host, function (w) { return w < 480 ? 0.9 : 0.6; }, [-17, 13, -7, 11], 'Vue du dessus : la route du bombardier, la bombe et l\'onde de choc'), eb = T.etq(S, 'point visé', X0, -1, 'c', C.ocre);
    var info = T.infos(host, 'À l\'explosion, l\'avion est à 14,3 km du point visé. L\'onde le rattrape 100 s plus tard, à 28,8 km de l\'explosion.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'changement de cap', 0, 200, 1, dev, function (v) { return nf(v, 0) + '°'; }, function (v) { dev = v; neuf(); });
    D.slider(gr, 'inclinaison des ailes', 30, 70, 5, inc, function (v) { return nf(v, 0) + '°'; }, function (v) { inc = v; neuf(); });
    D.bouton(b, '↺ Rejouer', neuf);
    function rayon() { var v = 563 / 3.6; return v * v / 9.81 / Math.tan(inc * Math.PI / 180) / 1000; }
    /* l'avion arrive de la droite et tourne à droite, c'est-à-dire vers le haut de la figure */
    function pos(t) { var R = rayon(), A = dev * Math.PI / 180, a = Math.min(A, V * t / R), l = Math.max(0, V * t - R * A); return [-R * Math.sin(a) - l * Math.cos(a), R - R * Math.cos(a) + l * Math.sin(a), Math.PI - a]; }
    function loin(t) { var p = pos(t); return Math.hypot(p[0] - X0, p[1]); }
    function neuf() { ti = tx; while (Vc * (ti - tx) < Math.hypot(loin(ti), H) && ti < 400) ti += 0.05; t = 0; an.marche(true); dessiner(); }
    function dessiner() {
      var l = S.r[1] - S.r[0]; S.r[2] = -(l * S.H / S.W) * 0.42; S.r[3] = S.r[2] + l * S.H / S.W; T.effacer(S); var g = S.ctx, e = S.W / l, i, xs = [], ys = [], p;
      for (i = 0; i <= 200; i++) { p = pos(ti * i / 200); xs.push(p[0]); ys.push(p[1]); } T.trait(S, 13, 0, 0, 0, C.pale, 2); T.courbe(S, xs, ys, '#CBD5E1', 1.5, [5, 5]);
      xs = []; ys = []; for (i = 0; i <= 200; i++) { p = pos(t * i / 200); xs.push(p[0]); ys.push(p[1]); } T.courbe(S, xs, ys, C.bleu, 3);
      T.trait(S, 0, 0, X0 * Math.min(1, t / tx), 0, C.ocre, 2, [3, 4]);
      if (t < tx) T.rond(S, X0 * t / tx, 0, 4.5, C.ocre, '#fff'); g.strokeStyle = C.ocre; g.lineWidth = 2; [5, 10].forEach(function (r) { g.beginPath(); g.arc(S.px(X0), S.py(0), r, 0, TAU); g.stroke(); });
      if (t > tx) { var d = Vc * (t - tx), r = d > H ? Math.sqrt(d * d - H * H) : 0; g.beginPath(); g.arc(S.px(X0), S.py(0), d * e, 0, TAU); g.strokeStyle = 'rgba(184,104,10,.35)'; g.lineWidth = 1.5; g.setLineDash([4, 4]); g.stroke(); g.setLineDash([]); if (r) { g.beginPath(); g.arc(S.px(X0), S.py(0), r * e, 0, TAU); g.fillStyle = 'rgba(184,104,10,.1)'; g.fill(); g.strokeStyle = C.ocre; g.lineWidth = 3; g.stroke(); } }
      p = pos(t); T.trait(S, X0, 0, p[0], p[1], C.gris, 1, [2, 4]); avion(g, S.px(p[0]), S.py(p[1]), p[2], 15, C.bleu);
      info.innerHTML = fr('À l\'explosion, l\'avion est à <b>' + nf(loin(tx), 1) + ' km</b> du point visé. L\'onde le rattrape <b>' + nf(ti - tx, 0) + ' s</b> plus tard, à ' + nf(Vc * (ti - tx), 1) + ' km de l\'explosion.').replace(/ (km|s)\b/g, '\u00a0$1');
    }
    var an = T.animer(host, function (dt) { t += dt * 14; if (t >= ti) { t = ti; an.marche(false); } dessiner(); }, null, false);
    T.suivre(S, dessiner); neuf(); if (T.calme) { an.marche(false); t = ti; dessiner(); }
  }

  /* ---------------------------------------------------------------- poursuite cyclique */
  function Tortues(host) {
    var n = 4, mode = 'une', p = 0, S = T.cadre(host, 1, [-1.12, 1.12, -1.12, 1.12], 'Des tortues parties des sommets d\'un polygone régulier se poursuivent en spirale jusqu\'au centre', 440);
    var info = T.infos(host, 'Chaque tortue parcourt 7,46 fois le côté du polygone, en tournant autour du centre une infinité de fois.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'nombre de tortues', 3, 12, 1, n, function (v) { return nf(v, 0); }, function (v) { n = v; mode = 'une'; bs.forEach(function (o, i) { o.setAttribute('aria-pressed', i === 0); }); neuf(); });
    var bs = T.choix(b, [['une', 'Une poursuite'], ['pavage', 'Six triangles assemblés']], 'une', function (v) { mode = v; neuf(); });
    D.bouton(b, '↺ Rejouer', neuf);
    var PAL = [[38, 20, 82], [28, 72, 128], [20, 128, 138], [92, 186, 108], [246, 222, 70]];
    function coul(x) { x = clamp(x, 0, 0.9999) * (PAL.length - 1); var i = Math.floor(x), f = x - i; return 'rgb(' + [0, 1, 2].map(function (k) { return Math.round(PAL[i][k] + f * (PAL[i + 1][k] - PAL[i][k])); }) + ')'; }
    function neuf() { p = 0; an.marche(true); dessiner(); }
    /* à l'instant p (fraction de la durée totale), le polygone est réduit de 1 - p et tourné de -ln(1 - p) / tan(pi/n), dans le sens s */
    function poursuite(N, cx, cy, R, a0, s, p) {
      var g = S.ctx, tan = Math.tan(Math.PI / N), q = 1, i, k, a; g.lineWidth = 1;
      while (q > Math.max(1 - p, 0.004)) { a = a0 - s * Math.log(q) / tan; g.beginPath(); for (k = 0; k < N; k++) { var z = a + k * TAU / N; g[k ? 'lineTo' : 'moveTo'](S.px(cx + R * q * Math.cos(z)), S.py(cy + R * q * Math.sin(z))); } g.closePath(); g.strokeStyle = coul(Math.pow(1 - q, 0.9)); g.stroke(); q *= N > 6 ? 0.985 : 0.965; }
      for (k = 0; k < N; k++) { g.beginPath(); for (i = 0; i <= 260; i++) { q = Math.pow(Math.max(1 - p, 0.001), i / 260); a = a0 - s * Math.log(q) / tan + k * TAU / N; g[i ? 'lineTo' : 'moveTo'](S.px(cx + R * q * Math.cos(a)), S.py(cy + R * q * Math.sin(a))); } g.strokeStyle = C.rose; g.lineWidth = mode === 'une' ? 2.4 : 1.4; g.stroke(); }
    }
    function dessiner() {
      T.effacer(S); var k, e = Math.min(p, 0.999);
      if (mode === 'pavage') {
        for (k = 0; k < 6; k++) { var z = k * TAU / 6 + TAU / 12, d = 1.06 / Math.sqrt(3); poursuite(3, d * Math.cos(z), d * Math.sin(z), d, z + Math.PI, k % 2 ? 1 : -1, e); }
        info.innerHTML = 'Dans deux triangles voisins, les tortues tournent en sens contraires.';
      } else {
        poursuite(n, 0, 0, 1, Math.PI / 2 - (n % 2 ? 0 : Math.PI / n), 1, e); var t = Math.tan(Math.PI / n), q = 1 - e;
        if (q > 0.02) for (k = 0; k < n; k++) { var a = Math.PI / 2 - (n % 2 ? 0 : Math.PI / n) + k * TAU / n - Math.log(q) / t; tortue(S.ctx, S.px(q * Math.cos(a)), S.py(q * Math.sin(a)), a + Math.PI / 2 + Math.PI / n, 11 * Math.min(1, 0.45 + q), C.rose); }
        var l = 1 / (2 * Math.pow(Math.sin(Math.PI / n), 2)); info.innerHTML = 'Chaque tortue parcourt ' + (Math.abs(l - 1) < 1e-9 ? '<b>exactement</b> le côté du carré' : '<b>' + nf(l, 2) + '</b> fois le côté du polygone') + ', en tournant autour du centre une infinité de fois.';
      }
    }
    var an = T.animer(host, function (dt) { p += dt / 7; if (p >= 1) { p = 1; an.marche(false); } dessiner(); }, null, false);
    T.suivre(S, dessiner); neuf(); if (T.calme) { an.marche(false); p = 0.8; dessiner(); }
  }

  T.poser({ 'pu-zenon': Zenon, 'pu-chasse': Chasse, 'pu-apollo': Apollo, 'pu-virage': Virage, 'pu-tortues': Tortues });
})();
