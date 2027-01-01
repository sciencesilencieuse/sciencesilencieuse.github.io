/* Analyse en composantes principales : les figures du cours, d'après la vidéo.
   Conteneurs : <div class="acp-ombre"></div>      la banane et son ombre (choisir la bonne projection)
                <div class="acp-axe"></div>        l'axe que l'on tourne dans un nuage de 200 points
                <div class="acp-matrice"></div>    corrélations entre les épreuves du décathlon
                <div class="acp-decathlon"></div>  épreuves et athlètes dans le plan de deux composantes
   À charger après outils.js. */
(function () {
  'use strict';
  var A = window.ACP, D = window.Dyn, T = window.TQC;
  if (!A) return;
  var el = D.el, nb = A.nb, VERT = '#006C65', OCRE = '#B8680A', BLEU = '#004D80', PRUNE = '#970E53';

  /* ------------------------------------------------------------------ la banane et son ombre */
  function rot(ax, t) { var c = Math.cos(t), s = Math.sin(t), d = 1 - c, x = ax[0], y = ax[1], z = ax[2]; return [[c + x * x * d, x * y * d - z * s, x * z * d + y * s], [y * x * d + z * s, c + y * y * d, y * z * d - x * s], [z * x * d - y * s, z * y * d + x * s, c + z * z * d]]; }
  function mul(a, b) { return a.map(function (l) { return [0, 1, 2].map(function (j) { return l[0] * b[0][j] + l[1] * b[1][j] + l[2] * b[2][j]; }); }); }
  function app(m, p) { return [m[0][0] * p[0] + m[0][1] * p[1] + m[0][2] * p[2], m[1][0] * p[0] + m[1][1] * p[1] + m[1][2] * p[2], m[2][0] * p[0] + m[2][1] * p[1] + m[2][2] * p[2]]; }
  function tr(m) { return [0, 1, 2].map(function (i) { return [m[0][i], m[1][i], m[2][i]]; }); }
  function vec(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function unit(a) { var n = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / n, a[1] / n, a[2] / n]; }
  function ombre(host) {
    var NU = 36, NV = 12, P = [], i, j;
    for (i = 0; i <= NU; i++) for (j = 0; j < NV; j++) {
      var t = i / NU, a = (t - 0.5) * 2.1, r = t < 0.07 ? 0.05 + 0.3 * t : t > 0.95 ? 0.06 + 0.9 * (1 - t) : 0.07 + 0.19 * Math.pow(Math.sin(Math.PI * (t - 0.03) / 0.97), 0.55), b = j / NV * D.TAU, q = 1.05 + r * Math.cos(b) * (1 + 0.06 * Math.cos(5 * b));
      P.push([q * Math.sin(a) * 1.08, q * Math.cos(a), r * Math.sin(b)]);
    }
    var m = [0, 1, 2].map(function (c) { return P.reduce(function (s, p) { return s + p[c]; }, 0) / P.length; }), M = new Float64Array(9);
    P = P.map(function (p) { return [p[0] - m[0], p[1] - m[1], p[2] - m[2]]; });
    P.forEach(function (p) { for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) M[3 * i + j] += p[i] * p[j] / P.length; });
    var E = A.propres(M, 3), tot = E.l[0] + E.l[1] + E.l[2], e = E.v.map(function (v) { return Array.from(v); }), F = [];
    for (i = 0; i < NU; i++) for (j = 0; j < NV; j++) F.push([i * NV + j, i * NV + (j + 1) % NV, (i + 1) * NV + (j + 1) % NV, (i + 1) * NV + j, i]);
    /* la lumière va selon +x ; orientation où l'axe u de l'objet est dans la lumière et l'axe h vertical */
    function pose(u, h) { var x = unit(u), y = unit(h), z = vec(x, y); return [x, y, z]; }
    var R = mul(rot([0, 1, 0], 0.18), pose(e[0], e[1])), vise = null, t0 = 0, R0;
    var S = T.cadre(host, function (w) { return w < 500 ? 0.66 : 0.5; }, [-3.55, 3.35, -1.72, 1.72], 'Une banane éclairée par une lampe projette son ombre sur un écran');
    var VUE = mul(rot([1, 0, 0], 0.2), rot([0, 1, 0], 0.62)), MUR = 2.45, L0 = -3.1;
    function pr(p) { var q = app(VUE, p), k = S.W / 6.9; return [S.W * 0.515 + q[0] * k, S.H * 0.5 - q[1] * k, q[2]]; }
    function poly(g, pts, c) { g.beginPath(); pts.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.closePath(); g.fillStyle = c; g.fill(); }
    function dessin() {
      T.effacer(S); var g = S.ctx, Q = P.map(function (p) { return app(R, p); }), k = 1.5, mur = [[MUR, -k, -k], [MUR, k, -k], [MUR, k, k], [MUR, -k, k]].map(pr), c, i;
      g.shadowColor = 'rgba(15,23,42,.22)'; g.shadowBlur = 14; g.shadowOffsetX = 5; g.shadowOffsetY = 6; poly(g, mur, '#F4F1E8'); g.shadowColor = 'transparent';
      var tache = [], n = 48; for (i = 0; i < n; i++) tache.push(pr([MUR - 0.005, 1.38 * Math.sin(i / n * D.TAU), 1.38 * Math.cos(i / n * D.TAU)])); poly(g, tache, '#FFF6CF');
      var mn = tache[0], mx = tache[0], lam = pr([L0, 0, 0]), ang = tache.map(function (p) { return Math.atan2(p[1] - lam[1], p[0] - lam[0]); });
      ang.forEach(function (a, i) { if (a < Math.atan2(mn[1] - lam[1], mn[0] - lam[0])) mn = tache[i]; if (a > Math.atan2(mx[1] - lam[1], mx[0] - lam[0])) mx = tache[i]; });
      F.forEach(function (f) { var q = [0, 1, 2, 3].map(function (i) { return pr([MUR - 0.01, Q[f[i]][1], Q[f[i]][2]]); }); poly(g, q, '#4B5563'); g.strokeStyle = '#4B5563'; g.lineWidth = 0.8; g.stroke(); });
      c = g.createLinearGradient(lam[0], 0, mx[0], 0); c.addColorStop(0, 'rgba(250,204,21,.42)'); c.addColorStop(1, 'rgba(250,204,21,.06)'); poly(g, [lam, mn, mx], c);
      F.map(function (f) { var q = [0, 1, 2, 3].map(function (i) { return Q[f[i]]; }), N = unit(vec([q[1][0] - q[0][0], q[1][1] - q[0][1], q[1][2] - q[0][2]], [q[3][0] - q[0][0], q[3][1] - q[0][1], q[3][2] - q[0][2]])), s = q.map(pr); return { s: s, z: s[0][2] + s[2][2], N: N, v: app(VUE, N)[2], f: f }; })
        .sort(function (a, b) { return a.z - b.z; }).forEach(function (o) {
          var N = o.v < 0 ? o.N.map(function (x) { return -x; }) : o.N, l = D.clamp(0.5 - 0.42 * N[0] + 0.28 * N[1], 0.05, 1), bout = o.f[4] < 2 || o.f[4] > NU - 2;
          poly(g, o.s, bout ? A.melange('#3B2A12', '#8A6A34', l) : A.melange('#B8860B', '#FFE45C', l)); g.strokeStyle = g.fillStyle; g.lineWidth = 0.7; g.stroke();
        });
      var a = pr([L0 - 0.38, 0, 0]), u = S.W / 6.9, dx = lam[0] - a[0], dy = lam[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d;
      poly(g, [[lam[0] + nx * 0.24 * u, lam[1] + ny * 0.24 * u], [lam[0] - nx * 0.24 * u, lam[1] - ny * 0.24 * u], [a[0] - nx * 0.11 * u, a[1] - ny * 0.11 * u], [a[0] + nx * 0.11 * u, a[1] + ny * 0.11 * u]], '#1F2937');
      g.beginPath(); g.ellipse(lam[0], lam[1], 0.09 * u, 0.24 * u, Math.atan2(dy, dx), 0, D.TAU); g.fillStyle = '#FFF3B0'; g.fill();
      var x = tr(R), w = [0, 1, 2].map(function (i) { return R[0][i]; }), perdu = 0; for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) perdu += w[i] * w[j] * M[3 * i + j];
      var part = 1 - perdu / tot, best = 1 - E.l[2] / tot; jauge.style.width = 100 * part + '%'; rep.style.left = 100 * best + '%';
      inf.innerHTML = 'L\'ombre garde <b>' + nb(100 * part, 0) + '&nbsp;%</b> de l\'étalement de la banane. ' + (part > best - 0.012 ? 'C\'est la meilleure&nbsp;!' : part < 0.35 ? 'Mais qu\'est-ce que c\'est&nbsp;?' : 'Le maximum est de ' + nb(100 * best, 0) + '&nbsp;%.');
    }
    var j0 = el('div', 'acp-jauge', '<i></i><u></u>'), jauge = j0.querySelector('i'), rep = j0.querySelector('u'); host.appendChild(j0);
    var inf = T.infos(host, ['L\'ombre garde 95 % de l\'étalement de la banane. Mais qu\'est-ce que c\'est ?']);
    var box = T.boutons(host), an = T.animer(host, function (dt) {
      if (!vise) { an.marche(false); return; }
      t0 = Math.min(1, t0 + dt / 1.3); var s = t0 * t0 * (3 - 2 * t0); R = mul(rot(vise.ax, vise.t * s), R0); dessin(); if (t0 >= 1) { vise = null; an.marche(false); }
    }, null, false);
    function aller(C) { var B = mul(C, tr(R)), c = D.clamp((B[0][0] + B[1][1] + B[2][2] - 1) / 2, -1, 1), t = Math.acos(c), ax = [B[2][1] - B[1][2], B[0][2] - B[2][0], B[1][0] - B[0][1]]; if (t < 0.02) return; if (Math.hypot(ax[0], ax[1], ax[2]) < 1e-3) ax = [0, 1, 0]; R0 = R; vise = { ax: unit(ax), t: t }; t0 = 0; if (T.calme) { R = C; vise = null; dessin(); } else an.marche(true); }
    function neg(v) { return [-v[0], -v[1], -v[2]]; }
    D.bouton(box, 'La meilleure ombre', function () { var o = [pose(e[2], e[1]), pose(neg(e[2]), e[1]), pose(e[2], neg(e[1])), pose(neg(e[2]), neg(e[1]))]; o.sort(function (a, b) { return ecart(a) - ecart(b); }); aller(o[0]); });
    D.bouton(box, 'La pire', function () { var o = [pose(e[0], e[1]), pose(neg(e[0]), e[1])]; o.sort(function (a, b) { return ecart(a) - ecart(b); }); aller(o[0]); });
    D.bouton(box, 'Au hasard', function () { aller(mul(rot(unit([T.gauss(), T.gauss(), T.gauss()]), 1 + 2 * Math.random()), R)); });
    function ecart(C) { var B = mul(C, tr(R)); return -(B[0][0] + B[1][1] + B[2][2]); }
    var der = null;
    S.cv.addEventListener('pointerdown', function (ev) { der = [ev.clientX, ev.clientY]; vise = null; S.cv.setPointerCapture(ev.pointerId); });
    S.cv.addEventListener('pointermove', function (ev) { if (!der) return; var dx = ev.clientX - der[0], dy = ev.clientY - der[1]; der = [ev.clientX, ev.clientY]; var V = tr(VUE); R = mul(rot(unit(app(V, [0, 1, 0])), dx * 0.011), mul(rot(unit(app(V, [1, 0, 0])), dy * 0.011), R)); dessin(); });
    ['pointerup', 'pointercancel'].forEach(function (n) { S.cv.addEventListener(n, function () { der = null; }); });
    S.cv.style.cursor = 'grab'; S.cv.style.touchAction = 'pan-y'; T.suivre(S, dessin); dessin();
  }

  /* ------------------------------------------------------------------ l'axe que l'on tourne */
  function axe(host) {
    var g0 = 12345; function al() { g0 = (g0 * 1103515245 + 12345) % 2147483648; return g0 / 2147483648; } function ga() { return Math.sqrt(-2 * Math.log(1 - al())) * Math.cos(D.TAU * al()); }
    var N = 200, P = [], i, mx = 0, my = 0, inc = 27 * Math.PI / 180;
    for (i = 0; i < N; i++) { var a = 1.35 * ga(), b = 0.38 * ga(); P.push([a * Math.cos(inc) - b * Math.sin(inc), a * Math.sin(inc) + b * Math.cos(inc)]); mx += P[i][0] / N; my += P[i][1] / N; }
    var X = 0, Y = 0, Z = 0; P.forEach(function (p) { p[0] -= mx; p[1] -= my; X += p[0] * p[0] / N; Y += p[1] * p[1] / N; Z += p[0] * p[1] / N; });
    var tm = 0.5 * Math.atan2(2 * Z, X - Y), tot = X + Y, t = -0.25, plat = 0, but = null, deux = false, pl = 0;
    function cap(a) { var c = Math.cos(a), s = Math.sin(a); return (c * c * X + s * s * Y + 2 * c * s * Z) / tot; }
    var S = T.cadre(host, function (w) { return w < 500 ? 0.85 : 0.56; }, [-3.6, 3.6, -2, 2], 'Nuage de 200 points et axe de projection à tourner');
    var C = T.cadre(host, function (w) { return w < 500 ? 0.42 : 0.24; }, [-8, 188, -0.18, 1.12], 'Part d\'inertie gardée selon l\'inclinaison de l\'axe');
    var e1 = T.etq(S, '', 0, 0, 'c', BLEU), e2 = T.etq(S, 'composante 2', 0, 0, 'c', PRUNE);
    function dessin() {
      var c = Math.cos(t), s = Math.sin(t), a = S.H / S.W, h = 3.5; S.r = [-h, h, -h * a, h * a]; T.effacer(S);
      T.trait(S, -h, 0, h, 0, '#CBD5E1', 1); T.trait(S, 0, -h, 0, h, '#CBD5E1', 1);
      T.trait(S, -6 * c, -6 * s, 6 * c, 6 * s, BLEU, 2.5); if (deux) T.trait(S, 6 * s, -6 * c, -6 * s, 6 * c, PRUNE, 2, [7, 5]);
      P.forEach(function (p) { var u = p[0] * c + p[1] * s, x = p[0] + plat * (u * c - p[0]), y = p[1] + plat * (u * s - p[1]); if (plat < 1) T.trait(S, x, y, u * c, u * s, 'rgba(217,119,6,.5)', 1); });
      P.forEach(function (p) { var u = p[0] * c + p[1] * s; T.rond(S, u * c, u * s, 2, VERT); });
      P.forEach(function (p) { var u = p[0] * c + p[1] * s; T.rond(S, p[0] + plat * (u * c - p[0]), p[1] + plat * (u * s - p[1]), 3.3, '#3B82B8', '#fff'); });
      var opt = Math.abs(Math.sin(t - tm)) < 0.012, R = Math.min(S.W < 500 ? 2.3 : 2.9, (h * a - 0.28) / Math.max(0.05, Math.abs(s)));
      e1.texte(opt ? '<b>composante 1</b>' : 'axe à tourner'); var sg = c >= 0 ? 1 : -1; e1.pose(sg * R * c, sg * R * s + (s * sg >= 0 ? -0.3 : 0.3) * (S.W < 500 ? 1.3 : 1)); e2.voir(deux); if (deux) { var r2 = h * a * 0.86; e2.pose(-s * r2 * sg + (S.W < 500 ? 0.95 : 0.62), c * r2 * sg); }
      T.effacer(C); T.trait(C, 0, 0, 180, 0, '#CBD5E1', 1); T.trait(C, 0, 1, 180, 1, '#CBD5E1', 1, [4, 4]);
      T.trace(C, function (d) { return cap(d * Math.PI / 180); }, 0, 180, 120, VERT, 2.5);
      var d = ((t * 180 / Math.PI) % 180 + 180) % 180, v = cap(t); T.trait(C, d, 0, d, v, VERT, 3); T.trait(C, d, v, d, 1, '#D97706', 3); T.rond(C, d, v, 5.5, BLEU, '#fff');
      var g = C.ctx; g.font = '12px system-ui, sans-serif'; g.fillStyle = '#64748B'; g.textBaseline = 'middle'; [0, 45, 90, 135, 180].forEach(function (q) { g.textAlign = 'center'; g.fillText(q + '°', C.px(q), C.py(-0.1)); }); g.textAlign = 'left';
      inf.innerHTML = '<span style="color:' + VERT + '">Inertie gardée&nbsp;: <b>' + nb(100 * v, 0) + '&nbsp;%</b></span>. <span style="color:#B45309">Inertie perdue&nbsp;: <b>' + nb(100 - Math.round(100 * v), 0) + '&nbsp;%</b></span>.';
    }
    var inf = T.infos(host, ['Inertie gardée : 92 %. Inertie perdue : 8 %.']), box = T.boutons(host);
    var an = T.animer(host, function (dt) {
      var fini = true; if (but !== null) { var q = but - t; if (Math.abs(q) < 0.003) { t = but; but = null; } else { t += q * Math.min(1, dt * 4) + Math.sign(q) * 0.0015; fini = false; } }
      if (plat !== pl) { plat = pl > plat ? Math.min(pl, plat + dt * 1.1) : Math.max(pl, plat - dt * 1.1); fini = false; }
      dessin(); if (fini && but === null && plat === pl) an.marche(false);
    }, null, false);
    function partir() { if (T.calme) { if (but !== null) t = but; but = null; plat = pl; dessin(); } else an.marche(true); }
    D.bouton(box, 'Trouver le meilleur axe', function () { var q = tm; while (q - t > Math.PI / 2) q -= Math.PI; while (q - t < -Math.PI / 2) q += Math.PI; but = q; partir(); });
    var bp = D.bouton(box, 'Écraser le nuage sur l\'axe', function () { pl = pl ? 0 : 1; bp.setAttribute('aria-pressed', !!pl); partir(); }); bp.setAttribute('aria-pressed', false);
    var bd = D.bouton(box, 'Deuxième composante', function () { deux = !deux; bd.setAttribute('aria-pressed', deux); dessin(); }); bd.setAttribute('aria-pressed', false);
    var pa = null; function angle(x, y) { return Math.atan2(y, x); }
    T.glisser(S, function (x, y) { but = null; pa = angle(x, y); }, function (x, y) { var q = angle(x, y), d = q - pa; while (d > Math.PI / 2) d -= Math.PI; while (d < -Math.PI / 2) d += Math.PI; t += d; pa = q; dessin(); });
    T.glisser(C, function (x) { but = null; t = D.clamp(x, 0, 180) * Math.PI / 180; dessin(); }, function (x) { t = D.clamp(x, 0, 180) * Math.PI / 180; dessin(); });
    T.suivre([S, C], dessin); dessin();
  }

  /* ------------------------------------------------------------------ décathlon */
  var FAM = { vitesse: [0, 1, 4, 5], lancers: [2, 6, 8] };
  function couleur(j) { return FAM.vitesse.indexOf(j) >= 0 ? VERT : FAM.lancers.indexOf(j) >= 0 ? PRUNE : '#475569'; }
  function colonnes(L) { return L[0].x.map(function (_, j) { return L.map(function (a) { return a.x[j]; }); }); }
  function matrice(host) {
    A.approche(host, function () {
      A.charger('decathlon.json').then(function (d) {
        var L = d.ed['2004'], c = colonnes(L), R = A.calculer(c, 2), n = 10, m = el('div', 'acp-mat'), cel = [], i, j, no = [];
        host.appendChild(m);
        var ang = c.map(function (_, j) { var a = Math.atan2(R.v[1][j] * Math.sqrt(R.l[1]), R.v[0][j] * Math.sqrt(R.l[0])); return ((a - 0.72) % Math.PI + 2 * Math.PI) % Math.PI; }), ordre = ang.map(function (_, j) { return j; });
        var acp = ordre.slice().sort(function (a, b) { return ang[a] - ang[b]; });
        for (i = 0; i < n; i++) { no.push([el('span', 'acp-ml', d.epreuves[i]), el('span', 'acp-mc', '<b>' + d.epreuves[i] + '</b>')]); m.appendChild(no[i][0]); m.appendChild(no[i][1]); for (j = 0; j < n; j++) (function (i, j) { var r = A.correlation(c[i], c[j]), b = el('i', ''); b.style.background = i === j ? '#E2E8F0' : A.teinte(r / 0.8); b.addEventListener('pointerenter', function () { dire(i, j, r); }); b.addEventListener('click', function () { dire(i, j, r); }); m.appendChild(b); cel.push([b, i, j]); })(i, j); }
        function placer(o) { var p = []; o.forEach(function (j, k) { p[j] = k; }); cel.forEach(function (q) { q[0].style.top = 10 * p[q[1]] + '%'; q[0].style.left = 10 * p[q[2]] + '%'; }); no.forEach(function (q, j) { q[0].style.top = 10 * p[j] + '%'; q[1].style.left = 10 * p[j] + '%'; }); }
        var box = T.boutons(host); T.choix(box, [[0, 'Ordre du programme'], [1, 'Ordre trouvé par l\'ACP']], 0, function (v) { placer(v ? acp : ordre); });
        var inf = T.infos(host, ['Lancer du disque et 110 m haies : corrélation −0,55 et une autre phrase']);
        function dire(i, j, r) { inf.innerHTML = i === j ? '<b>' + d.epreuves[i] + '</b>&nbsp;: toujours corrélé à lui-même, 1' : '<b>' + d.epreuves[i] + '</b> et <b>' + d.epreuves[j] + '</b>&nbsp;: corrélation ' + nb(r, 2); }
        inf.textContent = 'Survolez ou touchez une case.'; placer(ordre);
      }).catch(A.panne(host));
    });
  }
  function decathlon(host) {
    A.approche(host, function () {
      A.charger('decathlon.json').then(function (d) {
        var ed = '2004', k = 0, vu = { ep: true, at: false, pt: false }, R, L, c, box = T.boutons(host);
        T.choix(box, [['2004', 'Athènes 2004'], ['2020', 'Tokyo 2020'], ['2024', 'Paris 2024']], ed, function (v) { ed = v; k = 0; calcul(); });
        var eb = A.eboulis(host, 9, function (n) { k = Math.min(n, 8); dessin(); }), ti = el('p', 'acp-titre'); host.appendChild(ti);
        var P = A.plan(host, { aspect: function (w) { return w < 500 ? 1 : 0.74; }, aria: 'Épreuves et athlètes dans le plan de deux composantes', max: 640 });
        host.appendChild(el('p', 'acp-cles', '<span><i style="background:' + VERT + '"></i>vitesse</span><span><i style="background:' + PRUNE + '"></i>lancers</span><span><i style="background:#475569"></i>autres épreuves</span><span><i style="background:' + OCRE + '"></i>points et rang</span>'));
        var b2 = T.boutons(host); [['ep', 'Épreuves'], ['at', 'Athlètes'], ['pt', 'Points et rang']].forEach(function (q) { var b = D.bouton(b2, q[1], function () { vu[q[0]] = !vu[q[0]]; b.setAttribute('aria-pressed', vu[q[0]]); dessin(); }); b.setAttribute('aria-pressed', vu[q[0]]); });
        var inf = T.infos(host, ['Zsivoczky : 6e avec 8287 points. Corrélations 0,97 et 0,00 et encore']);
        function calcul() { L = d.ed[ed]; c = colonnes(L); R = A.calculer(c, 10); if (R.v[0][1] < 0) A.retourner(R, 0); if (R.v[1][2] < 0) A.retourner(R, 1); eb.poser(R.r); dessin(); }
        function dessin() {
          eb.choisir(k); var a = k, b = k + 1, e = R.l.map(Math.sqrt), mx = 0, pts = [], fl = [], i; if (b >= R.K) { a = R.K - 2; b = R.K - 1; }
          for (i = 0; i < R.n; i++) mx = Math.max(mx, Math.abs(R.s[a][i]), Math.abs(R.s[b][i]));
          if (vu.at) pts = L.map(function (q, i) { return { x: R.s[a][i] / mx, y: R.s[b][i] / mx, t: q.n.split(' ').length > 1 ? q.n.replace(/^\S+ /, '') : q.n, r: 5, c: A.melange('#F59E0B', '#1E3A5F', i / (L.length - 1)), ct: '#334155', i: i }; });
          if (vu.ep) fl = d.epreuves.map(function (n, j) { return { x: R.v[a][j] * e[a], y: R.v[b][j] * e[b], t: n, c: couleur(j), j: j }; });
          if (vu.pt) { var p = L.map(function (q) { return q.p; }), g = L.map(function (_, i) { return i + 1; }); [[p, 'points'], [g, 'rang']].forEach(function (q) { fl.push({ x: A.correlation(q[0], Array.from(R.s[a])), y: A.correlation(q[0], Array.from(R.s[b])), t: q[1], c: OCRE, e: 3.2 }); }); }
          P.poser({ pts: pts, fl: fl, u: 1.08, cercle: true, ax: ['composante ' + (a + 1), 'composante ' + (b + 1)] });
          ti.innerHTML = '<b>Composantes ' + (a + 1) + ' et ' + (b + 1) + '</b><span>' + nb(100 * (R.r[a] + R.r[b]), 0) + '&nbsp;% de l\'inertie, ' + L.length + ' athlètes classés avec dix épreuves</span>'; dire();
        }
        function dire(q) {
          if (!q) inf.textContent = 'Survolez ou touchez une flèche ou un point.';
          else if (q.i !== undefined) inf.innerHTML = '<b>' + L[q.i].n + '</b>&nbsp;: ' + (q.i + 1) + (q.i ? '<sup>e</sup>' : '<sup>er</sup>') + ' avec ' + nb(L[q.i].p, 0) + ' points';
          else inf.innerHTML = '<b>' + q.t + '</b>&nbsp;: corrélations ' + nb(q.x, 2) + ' (horizontale) et ' + nb(q.y, 2) + ' (verticale)';
        }
        P.survol = dire; calcul();
      }).catch(A.panne(host));
    });
  }
  T.poser({ 'acp-ombre': ombre, 'acp-axe': axe, 'acp-matrice': matrice, 'acp-decathlon': decathlon });
})();
