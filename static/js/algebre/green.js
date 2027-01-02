/* Fonctions de Green et convolution (maths/algebre/green) : les figures animées.
     gr-coups       une traîne par coup, et leur somme             gr-plongeoir   réciprocité : échanger le poids et la règle
     gr-glisse      la fenêtre retournée qui glisse sur la source  gr-fantome     une corde, un mur, un coup fantôme
     gr-pinceau     flouter, c'est peindre avec une tache          gr-chaleur     des gouttes de chaleur qui s'étalent
     gr-dirac       de la poussée longue au coup de marteau        gr-eclair      pourquoi le tonnerre gronde
     gr-balancoire  huit poussées, huit réponses, une somme
   Couleurs : la source en rose, la réponse à chaque coup en ocre, la somme en bleu. Nécessite dynsys.js et tqc/commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, TAU = D.TAU, nf = D.nf, PI = Math.PI, AXE = '#B6C2D0';
  function sym(h) { return '<span class="sym">' + h + '</span>'; }
  function aire(S, xs, ys, y0, coul, a) {
    var g = S.ctx, n = xs.length; g.globalAlpha = a; g.fillStyle = coul; g.beginPath(); g.moveTo(S.px(xs[0]), S.py(y0));
    for (var i = 0; i < n; i++) g.lineTo(S.px(xs[i]), S.py(ys[i]));
    g.lineTo(S.px(xs[n - 1]), S.py(y0)); g.closePath(); g.fill(); g.globalAlpha = 1;
  }

  /* ------------------------------------------------ une traîne par coup */
  function Coups(host) {
    var GS = { exp: function (s) { return s < 0 ? 0 : Math.exp(-s / 4); }, cloche: function (s) { return s < 0 ? 0 : Math.exp(-s / 5) * Math.sin(TAU * s / 4.5); } };
    var mode = 'exp', n = 3, P = [], pris = -1, DOSE = 3, B = 2.75, H = 1.05;      // B : base de la bande du haut, H : sa hauteur
    var S = T.cadre(host, function (w) { return w < 450 ? 0.72 : 0.5; }, [0, 24, -0.45, 4.1], 'Des coups, la traîne de chacun et leur somme.');
    var e1 = T.etq(S, 'les coups ' + sym('<i>f</i>'), 23.8, B + 0.75, 'e', C.rose), e2 = T.etq(S, 'la somme ' + sym('<i>f</i> ∗ <i>G</i>'), 23.8, 1.9, 'e', C.bleu), e3 = T.etq(S, 'temps →', 23.8, 0, 'e', C.doux);
    function debit(t) { return 0.6 + 0.4 * Math.sin(0.62 * (t - 1)); }
    function semer() { var i, s = 0; P = []; for (i = 0; i < n; i++) { var t = n === 1 ? 2 : 1.5 + 11 * i / (n - 1); P.push([t, debit(t)]); s += debit(t); } P.forEach(function (p) { p[2] = p[1] * DOSE / s; }); }
    function dess() {
      var G = GS[mode], i, k, N = 480, xs = [], som = new Float64Array(N + 1), larg = Math.min(0.42, 11 / n * 0.86), g = S.ctx; T.effacer(S);
      for (i = 0; i <= N; i++) xs.push(24 * i / N);
      T.trait(S, 0, B, 24, B, AXE, 1); T.trait(S, 0, 0, 24, 0, AXE, 1);
      P.forEach(function (p, q) {
        var ys = []; for (i = 0; i <= N; i++) { var y = p[2] * G(xs[i] - p[0]); ys.push(y); som[i] += y; }
        k = Math.max(0, Math.ceil(p[0] / 24 * N)); g.globalAlpha = pris === q ? 1 : n > 12 ? 0.45 : 0.85;
        T.courbe(S, [p[0], p[0]].concat(xs.slice(k)), [0, p[2] * G(0)].concat(ys.slice(k)), C.ocre, pris === q ? 2.6 : 1.5); g.globalAlpha = 1;
        g.fillStyle = pris === q ? '#C2185B' : C.rose; g.fillRect(S.px(p[0] - larg / 2), S.py(B + H * p[1]), S.px(larg) - S.px(0), S.py(B) - S.py(B + H * p[1]));
        if (n <= 4) T.trait(S, p[0], B - 0.05, p[0], 0, C.rose, 1, [3, 4]);
      });
      T.courbe(S, xs, som, C.bleu, 3);
    }
    var ctl = T.commandes(host);
    D.slider(ctl, 'nombre de coups', 1, 50, 1, n, function (x) { return nf(x, 0); }, function (x) { n = x; semer(); dess(); });
    T.choix(T.boutons(ctl), [['exp', 'Comprimé'], ['cloche', 'Cloche']], mode, function (m) { mode = m; S.r[2] = m === 'exp' ? -0.45 : -1.6; e1.pose(23.8, B + 0.75); e2.pose(23.8, m === 'exp' ? 1.9 : 1.75); e3.pose(23.8, S.r[2] + 0.17); dess(); });
    e3.pose(23.8, -0.28);
    T.glisser(S, function (x) { var d = 1.2; pris = -1; P.forEach(function (p, k) { if (Math.abs(p[0] - x) < d) { d = Math.abs(p[0] - x); pris = k; } }); if (pris < 0) return false; dess(); }, function (x) { P[pris][0] = D.clamp(x, 0.3, 20); dess(); }, function () { pris = -1; dess(); });
    semer(); dess(); T.suivre(S, dess);
  }

  /* ------------------------------------------------ la fenêtre qui glisse */
  function Glisse(host) {
    var W = {      // réponse G(s) et sa portée
      oubli: [function (s) { return s < 0 ? 0 : Math.exp(-s / 1.6); }, 24], moy: [function (s) { return s >= 0 && s <= 3 ? 1 / 1.5 : 0; }, 3],
      echo: [function (s) { return s >= 0 && s < 0.5 ? 1 : s >= 4.5 && s < 5 ? 0.55 : 0; }, 5], cloche: [function (s) { return s < 0 ? 0 : Math.exp(-s / 3) * Math.sin(TAU * s / 3.2); }, 24]
    };
    var mode = 'oubli', t = 9, sens = 1, B = 2.6, N = 600, L = 24, h = L / N, f = [], x = [], y = [], ech = 1, tenu = false, i;
    for (i = 0; i <= N; i++) { var q = i * h; x.push(q); f.push(q > 2 && q < 7 ? 0.95 : q > 9.5 && q < 11 ? 0.55 : q > 12.5 && q < 17 ? (q - 12.5) / 4.5 : 0); }
    var S = T.cadre(host, function (w) { return w < 450 ? 0.8 : 0.52; }, [0, L, -0.5, 4.1], 'Une fenêtre glisse sur la source ; l’aire du produit donne la somme.');
    var ef = T.etq(S, 'source ' + sym('<i>f</i>'), 23.8, B + 0.8, 'e', C.rose), ew = T.etq(S, 'fenêtre', 0, B + 1.3, 'c', C.ocre), em = T.etq(S, 'maintenant', 0, B - 0.25, 'c', C.encre), es = T.etq(S, 'somme ' + sym('<i>f</i> ∗ <i>G</i>'), 23.8, 1.2, 'e', C.bleu);
    function calc() { var G = W[mode][0], m = 0; y = f.map(function (v, k) { var s = 0; for (var j = 0; j <= k; j++) s += f[j] * G((k - j + 0.5) * h) * h; m = Math.max(m, Math.abs(s)); return s; }); ech = 1.55 / m; }
    function dess() {
      var G = W[mode][0], g = S.ctx, k = Math.round(t / h), a = [], b = [], w = [], j; T.effacer(S);
      T.trait(S, 0, B, L, B, AXE, 1); T.trait(S, 0, 0, L, 0, AXE, 1);
      aire(S, x, f.map(function (v) { return B + v; }), B, C.rose, 0.16); T.courbe(S, x, f.map(function (v) { return B + v; }), C.rose, 2);
      for (j = 0; j <= k; j++) { var v = G((k - j + 0.5) * h); a.push(x[j]); w.push(B + v); b.push(B + f[j] * v); }
      if (a.length > 1) { aire(S, a, b, B, C.ocre, 0.55); T.courbe(S, a, w, C.ocre, 2.4); }
      T.trait(S, t, B + 1.15, t, S.r[2] + 0.36, C.encre, 1.2, [4, 4]);
      if (k < N) { g.globalAlpha = 0.22; T.courbe(S, x.slice(k), y.slice(k).map(function (v) { return v * ech; }), C.bleu, 2); g.globalAlpha = 1; }
      if (k > 0) T.courbe(S, x.slice(0, k + 1), y.slice(0, k + 1).map(function (v) { return v * ech; }), C.bleu, 3);
      T.rond(S, t, y[k] * ech, 5.5, C.bleu, '#fff'); ew.pose(D.clamp(t - 1, 1.8, L - 2), B + 1.3); em.pose(D.clamp(t, 2.4, L - 2.4), S.r[2] + 0.18);
    }
    function cadrer() { S.r[2] = mode === 'cloche' ? -1.95 : -0.5; ef.pose(23.8, B + 0.8); es.pose(23.8, 1.2); calc(); dess(); }
    var ctl = T.commandes(host);
    T.choix(T.boutons(ctl), [['oubli', 'Oubli'], ['moy', 'Moyenne'], ['echo', 'Écho'], ['cloche', 'Cloche']], mode, function (m) { mode = m; cadrer(); });
    var sl = D.slider(ctl, 'instant ' + sym('<i>t</i>'), 0, L, 0.1, t, function (v) { return nf(v, 1); }, function (v) { t = v; an.marche(false); dess(); });
    var an = T.animer(host, function (dt) { if (tenu) return; t += dt * 2.2; if (t > L) t = 0; sl.set(t); dess(); }, T.boutons(ctl));
    T.glisser(S, function (X) { tenu = true; t = D.clamp(X, 0, L); sl.set(t); dess(); }, function (X) { t = D.clamp(X, 0, L); sl.set(t); dess(); }, function () { tenu = false; an.marche(false); });
    cadrer(); T.suivre(S, dess);
  }

  /* ------------------------------------------------ le pinceau : des lumières dans la nuit
     Un point est [x, y, éclat, couleur]. La lumière d'un point se partage sur sa tache : plus elle est grande, plus elle est pâle. */
  function Pinceau(host) {
    var d = T.duo(host), r = [0, 10, 0, 8], A = T.cadre(d[0], 0.8, r, 'La scène : des points de lumière dans la nuit.', 420), B = T.cadre(d[1], 0.8, r, 'La photo : chaque point est remplacé par la tache.', 420);
    var COUL = ['#FFC46B', '#FF8A26', '#FF4038', '#2FE08F', '#5AA2FF', '#FF5FB4', '#EAF0FF'], tache = 'rond', R = 0.4, P = [], dern = null, teinte = 0, Kt = [], Kl = [], fond = 'ville', F = null, M = 1.7;      // M : marge du décor, qui déborde pour pouvoir être décalé
    [[A, 'la scène'], [B, 'la photo']].forEach(function (q) { var e = T.etq(q[0], q[1], 0.35, 7.55, 's', '#C7D2EE').e; e.style.textShadow = 'none'; e.style.fontSize = '0.85em'; });
    var h = 11; function hasard() { h = (h * 16807) % 2147483647; return h / 2147483647; }
    function ourse() {
      fond = 'ciel'; h = 11; P = [[1.2, 5.9], [2.7, 6.1], [3.7, 5.3], [4.9, 4.7], [5.4, 3.3], [7.8, 3.2], [7.9, 4.9]].map(function (p, k) { return [p[0], p[1], 1, k === 6 ? 1 : 6]; });
      for (var i = 0; i < 46; i++) P.push([10 * hasard(), 8 * hasard(), 0.06 + 0.12 * hasard(), hasard() < 0.3 ? 0 : 4]);
    }
    /* une ville au bord de l'eau : des fenêtres, une rangée de réverbères et leurs reflets ; un immeuble est [gauche, largeur, hauteur] */
    var IMM = [[-1.8, 1.5, 4.3], [-0.3, 1.35, 3.7], [1.1, 1.1, 5.1], [2.25, 1.2, 4.1], [3.5, 1, 6], [4.55, 1.3, 4.6], [5.9, 1.05, 5.5], [7, 1.15, 3.9], [8.2, 0.95, 6.4], [9.2, 1.4, 4.8], [10.7, 1.4, 4]];
    function ville() {
      fond = 'ville'; h = 5; P = [];
      IMM.forEach(function (b) { for (var y = 3.05; y < b[2] - 0.2; y += 0.5) for (var i = 0; i < 2; i++) { var x = b[0] + b[1] * (0.3 + 0.4 * i); if (hasard() < 0.55 && x > 0.15 && x < 9.9) P.push([x, y, 0.3 + 0.4 * hasard(), [0, 0, 0, 1, 6, 4][Math.floor(6 * hasard())]]); } });
      P.push([4, 6.75, 1, 2], [8.67, 7.05, 1, 2], [1.65, 5.25, 0.8, 5], [6.42, 5.65, 0.8, 3]);
      for (var k = 0; k < 9; k++) { var c = k === 4 ? 3 : k === 7 ? 2 : k % 3 === 1 ? 0 : 1; P.push([0.6 + 1.1 * k, 2.45, 1, c], [0.6 + 1.1 * k, 1.3, 0.34, c], [0.6 + 1.1 * k + 0.1 * (k % 3 - 1), 0.55, 0.16, c]); }
    }
    /* le décor net, avec ses marges */
    function decor() {
      var u = A.px(1) - A.px(0), W = (10 + 2 * M) * u, H = (8 + 2 * M) * u, c = document.createElement('canvas'), z = Math.min(3, Math.max(2, window.devicePixelRatio || 2)), g = c.getContext('2d'), l; c.width = W * z; c.height = H * z; g.scale(z * u, z * u); g.translate(M, M + 8); g.scale(1, -1);
      l = g.createLinearGradient(0, 8, 0, 2); (fond === 'ville' ? [[0, '#080D26'], [0.35, '#161A48'], [0.68, '#41306B'], [0.88, '#7C4472'], [1, '#A8596B']] : [[0, '#060A1C'], [0.6, '#101A42'], [1, '#1C2A5C']]).forEach(function (q) { l.addColorStop(q[0], q[1]); }); g.fillStyle = l; g.fillRect(-M, -M, 10 + 2 * M, 8 + 2 * M);
      if (fond === 'ville') {
        g.fillStyle = '#0B1030'; IMM.forEach(function (b) { g.fillRect(b[0], 2, b[1], b[2] - 2); }); g.fillRect(3.97, 6, 0.06, 0.7); g.fillRect(8.64, 6.4, 0.06, 0.6); g.fillRect(-M, 1.75, 10 + 2 * M, 0.95);
        l = g.createLinearGradient(0, 1.75, 0, 0); l.addColorStop(0, '#3A2C5E'); l.addColorStop(0.5, '#181B45'); l.addColorStop(1, '#0A0F2A'); g.fillStyle = l; g.fillRect(-M, -M, 10 + 2 * M, 1.75 + M);
      }
      F = { c: c, W: W, H: H, u: u };
    }
    function toile(n, f) { var c = document.createElement('canvas'), z = Math.min(3, Math.max(2, window.devicePixelRatio || 2)), g; c.width = c.height = Math.ceil(n * z); g = c.getContext('2d'); g.scale(z, z); g.translate(n / 2, n / 2); f(g); return { c: c, n: n }; }
    /* la tache et le point net, dessinés une fois par couleur dans de petits canevas */
    function timbres() {
      decor();
      var u = (B.px(1) - B.px(0)) * R, e = Math.max(1.5, u * 0.15);
      Kt = COUL.map(function (c) {
        return toile(u * 3.4 + 8, function (g) {
          var l; g.fillStyle = g.strokeStyle = c; g.lineJoin = g.lineCap = 'round';
          if (tache === 'rond') { l = g.createRadialGradient(0, 0, 0, 0, 0, u); l.addColorStop(0, c + 'A8'); l.addColorStop(0.78, c + 'C0'); l.addColorStop(0.93, c); l.addColorStop(1, c + '00'); g.fillStyle = l; g.beginPath(); g.arc(0, 0, u, 0, TAU); g.fill(); }
          if (tache === 'coeur') { var w = u * 1.15; g.beginPath(); g.moveTo(0, w * 0.9); g.bezierCurveTo(-w * 1.75, -w * 0.25, -w * 0.75, -w * 1.25, 0, -w * 0.45); g.bezierCurveTo(w * 0.75, -w * 1.25, w * 1.75, -w * 0.25, 0, w * 0.9); g.closePath(); g.globalAlpha = 0.68; g.fill(); g.globalAlpha = 0.55; g.lineWidth = Math.max(1, u * 0.09); g.stroke(); }
          if (tache === 'file') { var q = [-u * 1.15, u * 0.55, u * 1.15, -u * 0.55]; l = g.createLinearGradient(q[0], q[1], q[2], q[3]); l.addColorStop(0, c + '30'); l.addColorStop(0.25, c); l.addColorStop(0.8, c); l.addColorStop(1, c + '30'); g.strokeStyle = l; g.lineWidth = e; g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(q[2], q[3]); g.stroke(); }
          if (tache === 'double') [[-u * 0.6, u * 0.15, 1], [u * 0.6, -u * 0.2, 0.5]].forEach(function (q) { l = g.createRadialGradient(q[0], q[1], 0, q[0], q[1], e * 3); l.addColorStop(0, '#FFFFFF'); l.addColorStop(0.25, c); l.addColorStop(0.4, c + '55'); l.addColorStop(1, c + '00'); g.globalAlpha = q[2]; g.fillStyle = l; g.beginPath(); g.arc(q[0], q[1], e * 3, 0, TAU); g.fill(); });
        });
      });
      Kl = COUL.map(function (c) { return toile(22, function (g) { var l = g.createRadialGradient(0, 0, 0, 0, 0, 11); l.addColorStop(0, '#FFFFFF'); l.addColorStop(0.13, '#FFFFFF'); l.addColorStop(0.24, c); l.addColorStop(0.4, c + '44'); l.addColorStop(1, c + '00'); g.fillStyle = l; g.fillRect(-11, -11, 22, 22); }); });
    }
    /* décalages par lesquels la tache recopie le décor : [dx, dy, poids], en unités de la tache */
    function copies() {
      var L = [], i; if (tache === 'double') return [[-0.6, 0.15, 1], [0.6, -0.2, 0.5]];
      if (tache === 'file') { for (i = 0; i < 24; i++) L.push([1.15 * (2 * i / 23 - 1), -0.55 * (2 * i / 23 - 1), 1]); return L; }
      for (i = 0; i < 44; i++) { var q = Math.sqrt((i + 0.5) / 44); L.push([q * Math.cos(i * 2.39996), q * Math.sin(i * 2.39996), 1]); } return L;
    }
    function nuit(S, L) {
      var g = S.ctx, t = 0; T.effacer(S); g.save(); g.beginPath(); if (g.roundRect) g.roundRect(0, 0, S.W, S.H, 12); else g.rect(0, 0, S.W, S.H); g.clip();
      L.forEach(function (q) { t += q[2]; g.globalAlpha = q[2] / t; g.drawImage(F.c, (q[0] * R - M) * F.u, (q[1] * R - M) * F.u, F.W, F.H); }); g.globalAlpha = 1; g.globalCompositeOperation = 'lighter';
    }
    function pose(S, K, p, a) { S.ctx.globalAlpha = Math.min(1, a); S.ctx.drawImage(K.c, S.px(p[0]) - K.n / 2, S.py(p[1]) - K.n / 2, K.n, K.n); }
    function dess() {
      var k = tache === 'rond' || tache === 'coeur' ? Math.min(1, 0.9 * Math.pow(0.4 / R, 0.9)) : 1; nuit(A, [[0, 0, 1]]); nuit(B, copies());
      P.forEach(function (p) { pose(A, Kl[p[3]], p, p[4] ? 0.35 : 0.25 + 0.75 * p[2]); pose(B, Kt[p[3]], p, p[2] * k); }); A.ctx.restore(); B.ctx.restore();
    }
    function pt(x, y) { P.push([D.clamp(x, 0, 10), D.clamp(y, 0, 8), 0.06, teinte, 1]); dern = [x, y]; }
    T.glisser(A, function (x, y) { teinte = (teinte + 1) % 6; P.push([x, y, 0.8, teinte]); dern = [x, y]; dess(); }, function (x, y) {
      var l = Math.hypot(x - dern[0], y - dern[1]), n = Math.floor(l / 0.055), a = dern; for (var k = 1; k <= n; k++) pt(a[0] + (x - a[0]) * k / n, a[1] + (y - a[1]) * k / n); if (P.length > 3000) P.splice(0, P.length - 3000); dess();
    });
    A.cv.addEventListener('touchstart', function (e) { e.preventDefault(); }, { passive: false }); A.cv.style.cursor = 'crosshair';
    var ctl = T.commandes(host);
    T.choix(T.boutons(ctl), [['rond', 'Disque'], ['coeur', 'Cœur'], ['file', 'Bougé'], ['double', 'Double']], tache, function (v) { tache = v; timbres(); dess(); });
    D.slider(ctl, 'taille de la tache', 0.1, 1.3, 0.05, R, function (v) { return nf(v, 2); }, function (v) { R = v; timbres(); dess(); });
    var b2 = T.boutons(ctl); [['Ville', ville], ['Grande Ourse', ourse], ['Un point', function () { fond = 'ciel'; P = [[5, 4, 1, 0]]; }], ['Effacer', function () { fond = 'ciel'; P = []; }]].forEach(function (q) { D.bouton(b2, q[0], function () { q[1](); decor(); dess(); }); });
    ville(); timbres(); dess(); T.suivre([A, B], function () { timbres(); dess(); });
  }

  /* ------------------------------------------------ de la poussée au coup */
  function Dirac(host) {
    var w = 1, B = 1.75, GA = 0.35, FIN = 4.2;      // w : durée de la poussée, en périodes ; la force vaut 1/w
    var S = T.cadre(host, function (x) { return x < 450 ? 0.74 : 0.52; }, [-0.4, FIN, -1.05, 3.4], 'Une force d’aire constante, de plus en plus brève, et le mouvement qu’elle provoque.');
    T.etq(S, 'force', -0.35, 3.2, 's', C.rose); T.etq(S, 'mouvement', -0.35, 1.3, 's', C.bleu); T.etq(S, 'temps (en périodes) →', FIN - 0.05, -0.97, 'e', C.doux); var ea = T.etq(S, 'aire 1', 0, 0, 's', C.rose);
    function G(s) { return s < 0 ? 0 : Math.exp(-GA * s) * Math.sin(TAU * s); }
    /* intégrale de G : réponse à une force constante */
    function I(s) { if (s <= 0) return 0; var q = GA * GA + TAU * TAU; return (TAU - Math.exp(-GA * s) * (GA * Math.sin(TAU * s) + TAU * Math.cos(TAU * s))) / q; }
    function dess() {
      var g = S.ctx, h = 0.096 / w; T.effacer(S); for (var k = 1; k <= 4; k++) T.trait(S, k, -0.8, k, B, C.pale, 1); T.trait(S, -0.4, B, FIN, B, AXE, 1); T.trait(S, -0.4, 0, FIN, 0, AXE, 1);      // à la durée la plus courte, 0,06, la force monte à 1,6
      g.fillStyle = C.rose; g.globalAlpha = 0.25; g.fillRect(S.px(0), S.py(B + h), S.px(w) - S.px(0), S.py(B) - S.py(B + h)); g.globalAlpha = 1;
      T.courbe(S, [-0.4, 0, 0, w, w, FIN], [B, B, B + h, B + h, B, B], C.rose, 2.2);
      T.trace(S, G, 0, FIN, 400, C.gris, 1.8, [5, 5]); T.trace(S, function (s) { return (I(s) - I(s - w)) / w; }, -0.4, FIN, 500, C.bleu, 3); ea.pose(w + 0.08, B + Math.max(0.22, Math.min(h * 0.6, 1.4)));
    }
    var ctl = T.commandes(host);
    D.slider(ctl, 'durée de la poussée', 0.06, 1.5, 0.01, w, function (v) { return nf(v, 2); }, function (v) { w = v; dess(); });
    dess(); T.suivre(S, dess);
  }

  /* ------------------------------------------------ la balançoire : huit poussées */
  function Balancoire(host) {
    var N = 8, GA = 0.1, p = 0.8, FIN = 16, PAS = 1.05, BAS = -6.2, H = 0.9;
    var S = T.cadre(host, function (w) { return w < 450 ? 1.15 : 0.66; }, [-0.3, FIN, BAS - 6.2, N * PAS + 0.2], 'Huit réponses décalées, et leur somme.');
    T.etq(S, 'somme', -0.2, BAS + 5.2, 's', C.bleu); T.etq(S, 'temps (en périodes) →', FIN - 0.1, BAS - 5.8, 'e', C.doux);
    function G(s) { return s < 0 ? 0 : Math.exp(-GA * s) * Math.sin(TAU * s); }
    var info = T.infos(host, 'Plus grande amplitude : <b>0,0</b> fois celle d’une seule poussée.'), ctl = T.commandes(host);
    function dess() {
      var g = S.ctx, k, i, M = 900, xs = [], som = new Float64Array(M + 1), m = 0, un = 0; T.effacer(S);
      for (i = 0; i <= M; i++) { xs.push(FIN * i / M); un = Math.max(un, G(xs[i])); }
      for (k = 0; k < N; k++) {
        var y0 = (N - k - 0.5) * PAS, ys = xs.map(function (t) { return y0 + 0.48 * H * G(t - k * p); });
        T.trait(S, 0, y0, FIN, y0, C.pale, 1); T.courbe(S, xs, ys, C.ocre, 1.6); for (i = 0; i <= M; i++) som[i] += G(xs[i] - k * p);
        T.fleche(S, k * p, y0 - 0.5, k * p, y0 - 0.02, C.rose, 2, 6);
      }
      T.trait(S, 0, BAS, FIN, BAS, AXE, 1); for (i = 0; i <= M; i++) m = Math.max(m, Math.abs(som[i]));
      T.courbe(S, xs, Array.prototype.map.call(som, function (v) { return BAS + v * 0.95; }), C.bleu, 2.8);
      info.innerHTML = 'Plus grande amplitude : <b>' + nf(m / un, 1) + '</b> fois celle d’une seule poussée.';
    }
    var sl = D.slider(ctl, 'intervalle entre deux poussées', 0.3, 2, 0.01, p, function (v) { return nf(v, 2); }, function (v) { p = v; dess(); }), b = T.boutons(ctl);
    [['une demi-période', 0.5], ['une période', 1], ['deux périodes', 2]].forEach(function (q) { D.bouton(b, q[0], function () { p = q[1]; sl.set(p); dess(); }); });
    dess(); T.suivre(S, dess);
  }

  /* ------------------------------------------------ le plongeoir : G(x, a) d'une poutre encastrée à gauche (EI = 1) */
  function Plongeoir(host) {
    var a = 0.95, b = 0.45, pris = null, an, ech = null, EAU = -0.43;
    var S = T.cadre(host, function (w) { return w < 450 ? 0.78 : 0.52; }, [-0.15, 1.1, -0.56, 0.22], 'Un plongeoir au-dessus d’une piscine, chargé d’un poids, et une règle graduée qui mesure de combien il descend.', 700);
    function G(x, a) { return x < a ? x * x * (3 * a - x) / 6 : a * a * (3 * x - a) / 6; }
    var el = T.etq(S, '', 0, 0, 'c', C.vert), info = T.infos(host, 'Poids à 0,00 m de la tour, règle à 0,00 m. La planche descend de <b>000,0 mm</b> sous la règle.');
    el.e.style.fontWeight = '700'; el.e.style.whiteSpace = 'nowrap';
    function deg(x0, y0, x1, y1, L) { var l = S.ctx.createLinearGradient(x0, y0, x1, y1); L.forEach(function (q) { l.addColorStop(q[0], q[1]); }); return l; }
    function rr(x, y, w, h, r) { var g = S.ctx; g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); }
    function decor() {
      var g = S.ctx, W = S.W, H = S.H, y = S.py(EAU), k, i;
      g.fillStyle = deg(0, 0, 0, y, [[0, '#BFE0F5'], [0.7, '#E8F5FC'], [1, '#F7FCFE']]); g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(255,255,255,.75)'; [[0.3, 0.155, 0.05], [0.36, 0.172, 0.06], [0.42, 0.152, 0.045], [0.8, 0.07, 0.035], [0.845, 0.08, 0.045], [0.89, 0.068, 0.03]].forEach(function (c) { g.beginPath(); g.ellipse(S.px(c[0]), S.py(c[1]), S.px(c[2]) - S.px(0), (S.px(c[2]) - S.px(0)) * 0.42, 0, 0, TAU); g.fill(); });
      g.fillStyle = deg(0, y, 0, H, [[0, '#8ED6EA'], [0.35, '#4FB3D3'], [1, '#1E7DA6']]); g.fillRect(0, y, W, H - y); g.lineCap = 'round';
      for (k = 0; k < 4; k++) { var Y = y + (H - y) * (0.06 + 0.25 * k); g.strokeStyle = 'rgba(255,255,255,' + (k ? 0.34 - 0.06 * k : 0.85) + ')'; g.lineWidth = k ? 1.6 : 2; g.beginPath(); for (i = 0; i <= 90; i++) { var X = W * i / 90, Z = Y + H * 0.006 * Math.sin(i * 0.55 + k * 2.1); if (!k || Math.sin(i * 0.21 + k * 1.9) > -0.25) g.lineTo(X, Z); else g.moveTo(X, Z); } g.stroke(); }
    }
    function tour(ep) {
      var g = S.ctx, x0 = S.px(-0.125), x1 = S.px(0), y = S.py(0) + ep, H = S.H, u = x1 - x0, k;
      g.strokeStyle = '#E2E8F0'; g.lineWidth = Math.max(3, u * 0.06); g.lineCap = 'round'; g.lineJoin = 'round';      // la rampe
      g.strokeStyle = deg(x0, 0, x1, 0, [[0, '#94A3B8'], [0.5, '#F1F5F9'], [1, '#94A3B8']]); g.beginPath(); g.moveTo(x0 + u * 0.14, y); g.lineTo(x0 + u * 0.14, S.py(0.12)); g.quadraticCurveTo(x0 + u * 0.14, S.py(0.15), x0 + u * 0.34, S.py(0.15)); g.lineTo(x1 - u * 0.3, S.py(0.15)); g.quadraticCurveTo(x1 - u * 0.1, S.py(0.15), x1 - u * 0.1, S.py(0.12)); g.lineTo(x1 - u * 0.1, y); g.stroke();
      g.fillStyle = deg(x0, 0, x1, 0, [[0, '#F8FAFC'], [0.55, '#DCE4EC'], [1, '#AEBCCB']]); g.fillRect(x0 + u * 0.06, y, u * 0.88, H - y);
      g.strokeStyle = 'rgba(71,85,105,.45)'; g.lineWidth = Math.max(2, u * 0.035); for (k = 1; k < 7; k++) { var Y = y + ep * 2 + (H - y) * k / 7.4; g.beginPath(); g.moveTo(x0 + u * 0.28, Y); g.lineTo(x0 + u * 0.72, Y); g.stroke(); }
      g.fillStyle = 'rgba(30,125,166,.35)'; g.fillRect(x0 + u * 0.06, S.py(EAU) + 2, u * 0.88, H);
      g.fillStyle = deg(0, y - 1, 0, y + ep * 1.1, [[0, '#FFFFFF'], [1, '#B6C3D1']]); rr(x0, y, u, ep * 1.1, 3); g.fill();
    }
    function regle(v) {
      var g = S.ctx, w = Math.max(15, S.W * 0.027), X = S.px(b) - w / 2, y0 = S.py(0.075), y1 = S.py(EAU - 0.05), k;
      g.fillStyle = 'rgba(30,60,90,.13)'; rr(X + 3, y0 + 3, w, y1 - y0, 4); g.fill(); g.fillStyle = deg(X, 0, X + w, 0, [[0, '#FFFFFF'], [1, '#E6F2EF']]); rr(X, y0, w, y1 - y0, 4); g.fill();
      g.fillStyle = 'rgba(0,108,101,.28)'; g.fillRect(X, S.py(0), w, S.py(-v) - S.py(0)); g.strokeStyle = C.vert; g.lineWidth = 1.4; rr(X, y0, w, y1 - y0, 4); g.stroke();
      g.lineWidth = 1; g.lineCap = 'butt'; for (k = 0; k <= 24; k++) { var Y = S.py(-k / 60); g.beginPath(); g.moveTo(X, Y); g.lineTo(X + w * (k % 10 === 0 ? 0.72 : k % 2 === 0 ? 0.45 : 0.25), Y); g.stroke(); }      // un trait tous les 5 mm
      g.fillStyle = 'rgba(79,179,211,.55)'; g.fillRect(X - 1, S.py(EAU), w + 2, y1 - S.py(EAU) + 1);
    }
    function planche(ep, dx, dy) {
      var g = S.ctx, n = 120, i, X, Y, H = [], x0 = S.px(-0.1), x1 = S.px(1); H.push([x0, S.py(0)]); for (i = 0; i <= n; i++) H.push([S.px(i / n), S.py(-G(i / n, a))]);
      function face(f, h, k) { g.fillStyle = f; g.beginPath(); H.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); for (i = H.length - 1; i >= 0; i--) g.lineTo(H[i][0] + k, H[i][1] + h); g.closePath(); g.fill(); }
      face(deg(x0, 0, x1, 0, [[0, '#7FB6D8'], [0.6, '#A9D2EA'], [1, '#CDE7F5']]), -dy, dx);      // dessus
      g.strokeStyle = 'rgba(11,79,124,.22)'; g.lineWidth = 1; for (i = 62; i < H.length; i += 5) { g.beginPath(); g.moveTo(H[i][0], H[i][1]); g.lineTo(H[i][0] + dx, H[i][1] - dy); g.stroke(); }
      face(deg(x0, 0, x1, 0, [[0, '#0A3F63'], [1, '#1670A8']]), ep, 0);      // tranche
      g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1; g.beginPath(); H.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1] + 0.5); else g.moveTo(p[0], p[1] + 0.5); }); g.stroke();
      X = H[H.length - 1]; g.fillStyle = '#0E5A8A'; g.beginPath(); g.moveTo(X[0], X[1]); g.lineTo(X[0] + dx, X[1] - dy); g.lineTo(X[0] + dx, X[1] - dy + ep); g.lineTo(X[0], X[1] + ep); g.closePath(); g.fill();
    }
    /* un poids de balance : un corps, un col, un bouton ; il penche avec la planche */
    function poids(dx, dy) {
      var g = S.ctx, c = Math.max(24, S.W * 0.058), t = Math.atan2(a * a / 2 * (S.py(0) - S.py(1)), S.px(1) - S.px(0)), L = [[0, '#6E0A3C'], [0.28, '#D05A8D'], [0.5, '#A81E5E'], [1, '#56062E']];
      g.save(); g.translate(S.px(a) + dx / 2, S.py(-G(a, a)) - dy / 2); g.rotate(t);
      g.fillStyle = 'rgba(10,40,65,.28)'; g.beginPath(); g.ellipse(c * 0.12, 0, c * 0.66, c * 0.12, 0, 0, TAU); g.fill();
      g.fillStyle = deg(-c * 0.16, 0, c * 0.16, 0, L); g.fillRect(-c * 0.13, -c * 1.12, c * 0.26, c * 0.3);
      g.fillStyle = deg(-c * 0.28, 0, c * 0.28, 0, L); g.beginPath(); g.ellipse(0, -c * 1.2, c * 0.28, c * 0.16, 0, 0, TAU); g.fill();
      g.fillStyle = deg(-c / 2, 0, c / 2, 0, L); g.beginPath(); g.moveTo(-c / 2, -c * 0.76); g.lineTo(-c / 2, 0); g.ellipse(0, 0, c / 2, c * 0.1, 0, PI, 0, true); g.lineTo(c / 2, -c * 0.76); g.closePath(); g.fill();
      g.fillStyle = deg(-c / 2, 0, c / 2, 0, [[0, '#B23A70'], [0.35, '#EDA0C0'], [1, '#9A2159']]); g.beginPath(); g.ellipse(0, -c * 0.76, c / 2, c * 0.11, 0, 0, TAU); g.fill();
      g.fillStyle = deg(-c * 0.16, 0, c * 0.16, 0, L); g.fillRect(-c * 0.13, -c * 1.08, c * 0.26, c * 0.32); g.fillStyle = deg(-c * 0.28, 0, c * 0.28, 0, [[0, '#8C1B50'], [0.35, '#E58BB0'], [1, '#6E0A3C']]); g.beginPath(); g.ellipse(0, -c * 1.16, c * 0.28, c * 0.15, 0, 0, TAU); g.fill();
      g.restore();
    }
    function dess() {
      var g = S.ctx, ep = Math.max(6, S.H * 0.026), dx = S.W * 0.012, dy = S.H * 0.024, v = G(b, a), w = Math.max(15, S.W * 0.027); T.effacer(S); g.save(); rr(0, 0, S.W, S.H, 12); g.clip();
      decor(); regle(v); T.trait(S, 0, 0, 1.06, 0, 'rgba(71,85,105,.6)', 1.2, [5, 5]); tour(ep); planche(ep, dx, dy);
      g.fillStyle = '#64748B'; [-0.085, -0.03].forEach(function (x) { g.beginPath(); g.arc(S.px(x), S.py(0) + ep / 2, Math.max(1.8, ep * 0.24), 0, TAU); g.fill(); });
      var X = S.px(b), Y = S.py(-v); g.fillStyle = C.vert; g.strokeStyle = '#fff'; g.lineWidth = 1.2; [-1, 1].forEach(function (s) { g.beginPath(); g.moveTo(X + s * w * 0.42, Y); g.lineTo(X + s * (w * 0.5 + 9), Y - 6); g.lineTo(X + s * (w * 0.5 + 9), Y + 6); g.closePath(); g.fill(); g.stroke(); });      // le repère de lecture
      poids(dx, dy); g.restore();
      el.texte(nf(300 * v, 1) + ' mm'); el.pose(D.clamp(b, 0.07, 1), 0.115);
      info.innerHTML = 'Poids à ' + nf(2 * a, 2) + ' m de la tour, règle à ' + nf(2 * b, 2) + ' m. La planche descend de <b>' + nf(300 * v, 1) + ' mm</b> sous la règle.';
    }
    T.glisser(S, function (x, y) { if (ech) return false; var da = Math.abs(x - a), db = Math.abs(x - b); if (Math.min(da, db) > 0.12) return false; pris = Math.abs(da - db) < 0.02 ? (y > 0.06 ? 'b' : 'a') : da < db ? 'a' : 'b'; }, function (x) { x = D.clamp(x, 0.1, 1); if (pris === 'a') a = x; else b = x; dess(); });
    var ctl = T.commandes(host), bt = T.boutons(ctl); D.bouton(bt, '⇄ Échanger', function () { if (ech) return; ech = { a: a, b: b, t: 0 }; an.marche(true); });
    an = T.animer(host, function (dt) { if (!ech) { an.marche(false); return; } ech.t = Math.min(1, ech.t + dt / 1.1); var u = ech.t * ech.t * (3 - 2 * ech.t); a = ech.a + (ech.b - ech.a) * u; b = ech.b + (ech.a - ech.b) * u; if (ech.t >= 1) { a = ech.b; b = ech.a; ech = null; } dess(); }, null, false);
    dess(); T.suivre(S, dess);
  }

  /* ------------------------------------------------ la bosse et son fantôme */
  function Fantome(host) {
    var s = -3, sg = -1, t = 0, L = 7, tenu = false;
    var S = T.cadre(host, function (w) { return w < 450 ? 0.6 : 0.4; }, [-L, L, -1.35, 1.6], 'Une corde attachée à un mur, et la corde fantôme de l’autre côté.');
    T.etq(S, 'la vraie corde', -L + 0.2, 1.42, 's', C.bleu); T.etq(S, 'le monde fantôme', L - 0.2, 1.42, 'e', C.doux);
    function g0(x) { return Math.exp(-x * x / 0.18); }
    function onde(x, c) { return 0.5 * (g0(x - c - t) + g0(x - c + t)); }
    function dess() {
      var g = S.ctx, l = S.W * 0.014, i, xs = [], r = [], v = [], f = [], n = 420; T.effacer(S); g.fillStyle = 'rgba(100,116,139,.09)'; g.fillRect(S.px(0), 0, S.W - S.px(0), S.H);
      T.trait(S, -L, 0, L, 0, C.pale, 1);
      for (i = 0; i <= n; i++) { var x = -L + 2 * L * i / n; xs.push(x); v.push(onde(x, s)); f.push(sg * onde(x, -s)); r.push(v[i] + f[i]); }
      T.courbe(S, xs, v, C.ocre, 1.8, [6, 4]); T.courbe(S, xs, f, C.ocre, 1.8, [2, 4]);
      var k = n / 2; T.courbe(S, xs.slice(0, k + 1), r.slice(0, k + 1), C.bleu, 3.2);
      var d = g.createLinearGradient(S.px(0), 0, S.px(0) + l, 0); d.addColorStop(0, '#94A3B8'); d.addColorStop(1, '#475569'); g.fillStyle = d; g.fillRect(S.px(0), S.py(1.2), l, S.py(-1.3) - S.py(1.2));
      if (sg < 0) T.rond(S, 0, 0, 5, C.encre); else { g.strokeStyle = C.encre; g.lineWidth = 2; g.beginPath(); g.arc(S.px(0), S.py(r[k]), 6, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.stroke(); }
      var o = Math.max(0, 1 - t / 1.2); if (o) { g.globalAlpha = o; T.fleche(S, s, -0.75, s, -0.08, C.rose, 3, 9); T.fleche(S, -s, -0.75 * sg, -s, sg < 0 ? 0.08 : -0.08, C.rose, 2, 8); g.globalAlpha = 1; }
    }
    var ctl = T.commandes(host);
    T.choix(T.boutons(ctl), [[-1, 'Bout attaché'], [1, 'Bout libre']], sg, function (v) { sg = v; t = 0; dess(); });
    var sl = D.slider(ctl, 'distance du coup au mur', 0.5, 6, 0.1, -s, function (v) { return nf(v, 1); }, function (v) { s = -v; t = 0; dess(); });
    T.animer(host, function (dt) { if (!tenu) t += dt * 1.7; if (t > 7 - s + 1.5) t = 0; dess(); }, T.boutons(ctl));
    T.glisser(S, function (x) { if (x > -0.3) return false; tenu = true; s = D.clamp(x, -6, -0.5); t = 0; sl.set(-s); dess(); }, function (x) { s = D.clamp(x, -6, -0.5); t = 0; sl.set(-s); dess(); }, function () { tenu = false; });
    dess(); T.suivre(S, dess);
  }

  /* ------------------------------------------------ des gouttes de chaleur ; 2D = 1 */
  function erf(x) { var s = x < 0 ? -1 : 1, t; x = Math.abs(x); t = 1 / (1 + 0.3275911 * x); return s * (1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x)); }
  function Chaleur(host) {
    var F = { goutte: [[-0.25, 1]], deux: [[-3, 1], [-2.5, 1], [2, 0.6], [2.5, 0.6], [3, 0.6]], ville: [] }, mode = 'ville', l = 0.02, LG = 0.5;      // l : largeur de la cloche, racine de 2Dt
    [0.5, 0.5, 0.9, 0.9, 0.2, 0.2, 0.7, 0.7, 0.7, 0.1, 1, 1, 0.3, 0.3, 0.3, 0.6].forEach(function (h, k) { F.ville.push([-4 + k * LG, h]); });
    var S = T.cadre(host, function (w) { return w < 450 ? 0.62 : 0.42; }, [-8, 8, -0.07, 1.16], 'Une répartition de chaleur qui s’étale avec le temps.');
    T.etq(S, 'au départ', -7.8, 1.08, 's', C.rose); T.etq(S, 'maintenant', -7.8, 0.95, 's', C.bleu);
    function part(q, x) { var r = l * Math.SQRT2; return q[1] * 0.5 * (erf((x - q[0]) / r) - erf((x - q[0] - LG) / r)); }
    function dess() {
      var P = F[mode], g = S.ctx, n = 480, xs = [], i, som = new Float64Array(n + 1); T.effacer(S); for (i = 0; i <= n; i++) xs.push(-8 + 16 * i / n);
      g.fillStyle = C.rose; g.globalAlpha = 0.17; P.forEach(function (q) { g.fillRect(S.px(q[0]), S.py(q[1]), S.px(LG) - S.px(0) + 0.3, S.py(0) - S.py(q[1])); }); g.globalAlpha = 1;
      T.trait(S, -8, 0, 8, 0, AXE, 1);
      P.forEach(function (q) { var ys = xs.map(function (x, k) { var v = part(q, x); som[k] += v; return v; }); g.globalAlpha = 0.75; T.courbe(S, xs, ys, C.ocre, 1.2); g.globalAlpha = 1; });
      T.courbe(S, xs, som, C.bleu, 3);
    }
    function aff(v) { return nf(v, 2); }
    var ctl = T.commandes(host); T.choix(T.boutons(ctl), [['goutte', 'Une goutte'], ['deux', 'Deux taches'], ['ville', 'Des créneaux']], mode, function (m) { mode = m; l = 0.02; sl.set(0); dess(); });
    var sl = D.slider(ctl, 'temps écoulé', 0, 4, 0.01, 0, aff, function (t) { l = Math.max(0.02, Math.sqrt(t)); an.marche(false); dess(); }), t = 0;
    var an = T.animer(host, function (dt) { t = +sl.inp.value; t += dt * (0.05 + 0.35 * t); if (t >= 4) t = 0; sl.inp.step = 'any'; sl.set(t); l = Math.max(0.02, Math.sqrt(t)); dess(); }, T.boutons(ctl));
    dess(); T.suivre(S, dess);
  }

  /* ------------------------------------------------ l'éclair et le micro ; distances en km, temps en s */
  function Eclair(host) {
    var V = 0.34, LX = 9, E = { sol: [[6.1, 3], [5.7, 2.5], [6.1, 2], [5.8, 1.45], [6.15, 1], [5.9, 0.5], [6, 0]], nuage: [[1.2, 2.5], [2, 2.75], [2.9, 2.4], [3.8, 2.7], [4.9, 2.35], [5.7, 2.65], [6.7, 2.4], [7.6, 2.6]] };
    var mode = 'sol', m = 3.5, t = 0, Q = [], sig = [], TM = 27, tenu = false, t1 = 0, t2 = 0;
    var S = T.cadre(host, function (w) { return w < 450 ? 0.62 : 0.42; }, [0, LX, -0.3, 3.4], 'Un éclair dans le ciel, et un micro au sol.');
    var R = T.cadre(host, function (w) { return w < 450 ? 0.4 : 0.2; }, [0, TM, -0.28, 1.15], 'Le bruit reçu par le micro au cours du temps.'), en = T.etq(R, 'bruit reçu', 0.2, 1, 's', C.bleu); R.wrap.style.marginTop = '0.5em';
    for (var k = 5; k < TM; k += 5) T.etq(R, k + ' s', k, -0.17, 'c', C.doux).e.style.fontSize = '0.8em';
    var info = T.infos(host, 'Premier bruit après <b>00,0 s</b>, dernier après <b>00,0 s</b>. Le tonnerre dure <b>00,0 s</b>.'), ctl = T.commandes(host);
    /* le tracé est brisé cinq fois de suite, toujours de la même façon */
    Object.keys(E).forEach(function (k) {
      var g = k === 'sol' ? 7 : 3, P = E[k]; function h() { g = (g * 16807) % 2147483647; return g / 2147483647 - 0.5; } h(); h();
      for (var n = 0; n < 4; n++) { var R2 = [P[0]]; for (var i = 1; i < P.length; i++) { var a = P[i - 1], b = P[i], e = h() * 0.42; R2.push([(a[0] + b[0]) / 2 - (b[1] - a[1]) * e, (a[1] + b[1]) / 2 + (b[0] - a[0]) * e], b); } P = R2; } E[k] = P;
    });
    function calc() {
      var P = E[mode], i, j, N = 540, max = 0; Q = []; sig = new Float64Array(N + 1); t1 = 99; t2 = 0;
      for (i = 1; i < P.length; i++) { var a = P[i - 1], b = P[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(L / 0.01); for (j = 0; j < n; j++) Q.push([a[0] + (b[0] - a[0]) * (j + 0.5) / n, a[1] + (b[1] - a[1]) * (j + 0.5) / n, L / n]); }
      Q.forEach(function (q) { var r = Math.hypot(q[0] - m, q[1]), u = r / V; t1 = Math.min(t1, u); t2 = Math.max(t2, u); for (var c = Math.round(u / TM * N), d = -9; d <= 9; d++) if (c + d >= 0 && c + d <= N) { var z = ((c + d) * TM / N - u) / 0.16; sig[c + d] += q[2] / Math.max(r, 0.25) * Math.exp(-z * z); } });
      for (i = 0; i <= N; i++) max = Math.max(max, sig[i]); for (i = 0; i <= N; i++) sig[i] *= 0.88 / max;
      info.innerHTML = 'Premier bruit après <b>' + nf(t1, 1) + ' s</b>, dernier après <b>' + nf(t2, 1) + ' s</b>. Le tonnerre dure <b>' + nf(t2 - t1, 1) + ' s</b>.'; dess();
    }
    function dess() {
      var g = S.ctx, w = S.W, h = S.H, l = g.createLinearGradient(0, 0, 0, h), i, N = sig.length - 1; l.addColorStop(0, '#16213F'); l.addColorStop(0.65, '#3A4B7A'); l.addColorStop(1, '#8D8FB5');
      g.save(); g.clearRect(0, 0, w, h); g.beginPath(); if (g.roundRect) g.roundRect(0, 0, w, h, 12); else g.rect(0, 0, w, h); g.clip(); g.fillStyle = l; g.fillRect(0, 0, w, h);
      var u = S.px(1) - S.px(0); [[1, 3.2, 1.9], [3.2, 3.4, 2.2], [5.6, 3.2, 2], [7.8, 3.3, 2.2]].forEach(function (c) { var R3 = c[2] * u, n = g.createRadialGradient(0, 0, 0, 0, 0, R3); n.addColorStop(0, 'rgba(203,213,225,.34)'); n.addColorStop(1, 'rgba(203,213,225,0)'); g.save(); g.translate(S.px(c[0]), S.py(c[1])); g.scale(1, 0.5); g.fillStyle = n; g.beginPath(); g.arc(0, 0, R3, 0, TAU); g.fill(); g.restore(); });
      for (i = 0; i < Q.length; i += Math.ceil(Q.length / 26)) { var r = V * t; if (t > 0) { g.strokeStyle = 'rgba(255,233,184,' + 0.5 / (1 + r * 0.35) + ')'; g.lineWidth = 1; g.beginPath(); g.arc(S.px(Q[i][0]), S.py(Q[i][1]), r * u, 0, TAU); g.stroke(); } }
      var f = Math.exp(-t * 1.2), P = E[mode]; g.lineJoin = 'round'; [[9, 'rgba(255,255,255,' + (0.08 + 0.3 * f) + ')'], [2.6, 'rgba(255,' + Math.round(225 + 30 * f) + ',' + Math.round(150 + 105 * f) + ',' + (0.75 + 0.25 * f) + ')']].forEach(function (s) { g.lineWidth = s[0]; g.strokeStyle = s[1]; g.beginPath(); P.forEach(function (p, k) { if (k) g.lineTo(S.px(p[0]), S.py(p[1])); else g.moveTo(S.px(p[0]), S.py(p[1])); }); g.stroke(); });
      g.fillStyle = '#2C3A33'; g.fillRect(0, S.py(0), w, h - S.py(0));
      var X = S.px(m), Y = S.py(0), c = Math.max(7, w * 0.012), vib = t > t1 && t < t2; g.strokeStyle = '#CBD5E1'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(X - c, Y); g.lineTo(X + c, Y); g.moveTo(X, Y); g.lineTo(X, Y - c * 1.5); g.stroke(); g.beginPath(); g.arc(X, Y - c * 2.3, c * 0.85, 0.12 * PI, 0.88 * PI); g.stroke();      // un micro sur son pied
      g.fillStyle = vib ? '#FFC857' : '#F1F5F9'; g.beginPath(); if (g.roundRect) g.roundRect(X - c * 0.45, Y - c * 3.9, c * 0.9, c * 2, c * 0.45); else g.rect(X - c * 0.45, Y - c * 3.9, c * 0.9, c * 2); g.fill();
      g.strokeStyle = '#64748B'; g.lineWidth = 1; g.beginPath(); for (i = 0; i < 3; i++) { g.moveTo(X - c * 0.45, Y - c * (3.45 - 0.35 * i)); g.lineTo(X + c * 0.45, Y - c * (3.45 - 0.35 * i)); } g.stroke(); g.restore();
      T.effacer(R); T.trait(R, 0, 0, TM, 0, AXE, 1); for (i = 5; i < TM; i += 5) T.trait(R, i, 0, i, -0.05, AXE, 1);
      var xs = [], k = Math.min(N, Math.round(t / TM * N)); for (i = 0; i <= N; i++) xs.push(i * TM / N); var ys = Array.prototype.slice.call(sig);
      R.ctx.globalAlpha = 0.25; T.courbe(R, xs, ys, C.bleu, 1.6); R.ctx.globalAlpha = 1; if (k > 1) { aire(R, xs.slice(0, k + 1), ys.slice(0, k + 1), 0, C.bleu, 0.22); T.courbe(R, xs.slice(0, k + 1), ys.slice(0, k + 1), C.bleu, 2.4); }
      if (k < N) T.trait(R, t, 0, t, 0.95, C.encre, 1, [3, 3]);
    }
    T.choix(T.boutons(ctl), [['sol', 'Vers le sol'], ['nuage', 'De nuage à nuage']], mode, function (v) { mode = v; t = 0; calc(); });
    var sl = D.slider(ctl, 'position du micro', 0.3, 8.7, 0.1, m, function (v) { return nf(v, 1) + ' km'; }, function (v) { m = v; t = 0; calc(); });
    var an = T.animer(host, function (dt) { if (tenu) return; t += dt * 3.5; if (t > t2 + 4) t = 0; dess(); }, T.boutons(ctl)); if (!an.anime) t = TM;
    function place(x) { m = D.clamp(x, 0.3, 8.7); sl.set(m); t = 0; calc(); }
    T.glisser(S, function (x, y) { if (y > 1.2) return false; tenu = true; place(x); }, place, function () { tenu = false; });
    calc(); T.suivre([S, R], dess);
  }

  T.poser({ 'gr-coups': Coups, 'gr-glisse': Glisse, 'gr-pinceau': Pinceau, 'gr-dirac': Dirac, 'gr-balancoire': Balancoire, 'gr-plongeoir': Plongeoir, 'gr-fantome': Fantome, 'gr-chaleur': Chaleur, 'gr-eclair': Eclair });
})();
