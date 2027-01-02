/* Intégrales de contour (maths/complexes/contours) : les figures à plat.
     ct-marche    une boucle et son image par f, pas à pas        ct-pole      un pôle que l'on déplace et que l'on écoute
     ct-champ     flux et circulation autour de trois points      ct-tourner   la spirale de Cornu que l'on déroule
     ct-retour    la route, le détour et leur somme               ct-aile      la portance mesurée de loin
   Nécessite dynsys.js et tqc/commun.js. Les complexes sont des tableaux [re, im]. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, TAU = D.TAU, nf = D.nf, PI = Math.PI;
  function sym(h) { return '<span class="sym">' + h + '</span>'; }
  function sg(x, n) { return (x < 0 && Math.abs(x) >= 0.5 * Math.pow(10, -n) ? '−' : '') + nf(Math.abs(x), n); }
  function cplx(a, b, n) { var neg = b < 0 && Math.abs(b) >= 0.5 * Math.pow(10, -n); return sg(a, n) + (neg ? ' − ' : ' + ') + nf(Math.abs(b), n) + ' i'; }
  function mul(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
  function inv(a) { var d = a[0] * a[0] + a[1] * a[1] || 1e-12; return [a[0] / d, -a[1] / d]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function ex(t, r) { r = r === undefined ? 1 : r; return [r * Math.cos(t), r * Math.sin(t)]; }
  function axes(S) { T.trait(S, S.r[0], 0, S.r[1], 0, '#B6C2D0', 1); T.trait(S, 0, S.r[2], 0, S.r[3], '#B6C2D0', 1); }
  function ligne(S, P, coul, ep, tirets, ferme, fond) {
    var g = S.ctx; g.beginPath(); P.forEach(function (p, k) { if (k) g.lineTo(S.px(p[0]), S.py(p[1])); else g.moveTo(S.px(p[0]), S.py(p[1])); });
    if (ferme) g.closePath(); if (fond) { g.fillStyle = fond; g.fill(); }
    if (coul) { g.strokeStyle = coul; g.lineWidth = ep; g.lineJoin = 'round'; g.setLineDash(tirets || []); g.stroke(); g.setLineDash([]); }
  }
  /* pointe de flèche posée en p, dans la direction d (coordonnées de la scène) */
  function pointe(S, p, d, coul, t) { var L = Math.hypot(d[0], d[1]) || 1, u = (S.r[1] - S.r[0]) / S.W, q = [p[0] + d[0] / L * t * u / 2, p[1] + d[1] / L * t * u / 2]; T.fleche(S, q[0] - d[0] / L * t * u * 1.2, q[1] - d[1] / L * t * u * 1.2, q[0], q[1], coul, 1, t); }
  /* bille en volume */
  function bille(S, x, y, r, coul) { var g = S.ctx, X = S.px(x), Y = S.py(y), l = g.createRadialGradient(X - r * 0.35, Y - r * 0.4, r * 0.1, X, Y, r); l.addColorStop(0, '#fff'); l.addColorStop(0.35, coul); l.addColorStop(1, coul); g.beginPath(); g.arc(X, Y, r, 0, TAU); g.fillStyle = l; g.fill(); }
  function volcan(S, x, y) { var g = S.ctx, X = S.px(x), Y = S.py(y), l = g.createRadialGradient(X, Y, 1, X, Y, 24); l.addColorStop(0, 'rgba(194,112,10,.55)'); l.addColorStop(1, 'rgba(194,112,10,0)'); g.fillStyle = l; g.beginPath(); g.arc(X, Y, 24, 0, TAU); g.fill(); bille(S, x, y, 6, '#C2700A'); }

  /* ------------------------------------------------ une promenade et son image */
  function Marche(host) {
    var F = {
      '1': { n: '1', f: function () { return [1, 0]; } }, z: { n: '<i>z</i>', f: function (z) { return z; } }, z2: { n: '<i>z</i>²', f: function (z) { return mul(z, z); } },
      inv: { n: '1/<i>z</i>', f: inv, p: 1 }, inv2: { n: '1/<i>z</i>²', f: function (z) { var i = inv(z); return mul(i, i); }, p: 1 }, conj: { n: '<i>z̄</i>', f: function (z) { return [z[0], -z[1]]; } }
    };
    var ch = 'z', forme = 'rond', R = 1, c = [0.35, 0.25], t = 0, N = 72, M = 12, d = T.duo(host);
    var A = T.cadre(d[0], 1, [-2.3, 2.3, -2.3, 2.3], 'Une boucle dans le plan complexe, découpée en petits pas colorés.'), B = T.cadre(d[1], 1, [-3, 3, -3, 3], 'Les mêmes pas, multipliés par f et mis bout à bout.');
    T.etq(A, '0', -0.14, -0.17, 'c', C.doux); T.etq(A, 'pas ' + sym('d<i>z</i>'), -2.2, 2.12, 's', C.doux); var eb = T.etq(B, '', -2.8, 2.75, 's', C.doux);
    var info = T.infos(host, 'Arrivée − départ = <b>−00,00 − 00,00 i</b>. La boucle passe trop près du point interdit.'), ctl = T.commandes(host), b0 = T.boutons(ctl), b1 = T.boutons(ctl), P, I, bb;
    T.choix(b0, Object.keys(F).map(function (k) { return [k, sym(F[k].n)]; }), ch, function (k) { ch = k; calc(); });
    T.choix(b1, [['rond', 'cercle'], ['carre', 'carré'], ['patate', 'patate']], forme, function (k) { forme = k; calc(); });
    D.slider(ctl, 'taille de la boucle', 0.3, 1.9, 0.02, R, function (v) { return nf(v, 2); }, function (v) { R = v; calc(); });
    function pt(a) {
      var r = R; if (forme === 'patate') r = R * (1 + 0.24 * Math.cos(2 * a) + 0.16 * Math.sin(3 * a)); if (forme === 'carre') r = 0.9 * R / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)));
      return add(c, ex(a, r));
    }
    function calc() {
      var k, s = [0, 0], z = pt(0), q, m, f = F[ch], pres = 9; P = [z]; I = [[0, 0]];
      for (k = 1; k <= N * M; k++) { q = pt(TAU * k / (N * M)); m = [(z[0] + q[0]) / 2, (z[1] + q[1]) / 2]; pres = Math.min(pres, Math.hypot(m[0], m[1])); s = add(s, mul(f.f(m), sub(q, z))); z = q; if (k % M === 0) { P.push(q); I.push(s); } }
      bb = [9e9, -9e9, 9e9, -9e9]; I.forEach(function (p) { bb[0] = Math.min(bb[0], p[0]); bb[1] = Math.max(bb[1], p[0]); bb[2] = Math.min(bb[2], p[1]); bb[3] = Math.max(bb[3], p[1]); });
      var h = Math.max(1.6, bb[1] - bb[0], bb[3] - bb[2]) * 0.62, x = (bb[0] + bb[1]) / 2, y = (bb[2] + bb[3]) / 2; B.r = [x - h, x + h, y - h * 1.02, y + h * 0.98];
      eb.texte('pas ' + sym((ch === '1' ? '' : F[ch].n + '&thinsp;') + 'd<i>z</i>')); eb.pose(x - h * 0.94, y + h * 0.9);
      var trop = f.p && pres < 0.06;
      info.innerHTML = trop ? 'La boucle passe trop près du point interdit.' : 'Arrivée − départ = <b>' + cplx(s[0], s[1], 2) + '</b>' + (Math.hypot(s[0], s[1]) < 0.005 ? '. La promenade se referme.' : ch === 'inv' ? ', soit ' + sym('2<i>π</i>') + ' i.' : ', soit 2 i fois l’aire.');
      dess();
    }
    function suite(S, Q, n, fin) {
      var k, g = S.ctx;
      for (k = 0; k < N; k++) { g.globalAlpha = k < n ? 1 : 0.28; var a = Q[k], b = Q[k + 1]; if (Math.hypot(S.px(b[0]) - S.px(a[0]), S.py(b[1]) - S.py(a[1])) > 7) T.fleche(S, a[0], a[1], b[0], b[1], T.teinte(TAU * k / N, 44), 2.2, 6); else T.trait(S, a[0], a[1], b[0], b[1], T.teinte(TAU * k / N, 44), 2.6); }
      g.globalAlpha = 1; if (fin) fin();
    }
    function dess() {
      var n = Math.min(N, Math.floor(t * N)), Z = I[N];
      T.effacer(A); axes(A); if (F[ch].p) volcan(A, 0, 0); ligne(A, P, null, 0, null, true, 'rgba(11,79,124,.05)'); suite(A, P, n); bille(A, P[n][0], P[n][1], 6, C.encre);
      T.effacer(B); T.trait(B, B.r[0], 0, B.r[1], 0, '#DCE3EB', 1); T.trait(B, 0, B.r[2], 0, B.r[3], '#DCE3EB', 1);
      suite(B, I, n, function () { if (Math.hypot(Z[0], Z[1]) > 0.01) { B.ctx.globalAlpha = n >= N ? 1 : 0.25; T.fleche(B, 0, 0, Z[0], Z[1], C.rose, 3.4, 12); B.ctx.globalAlpha = 1; } });
      T.rond(B, 0, 0, 4.5, '#fff', C.encre); bille(B, I[n][0], I[n][1], 6, C.encre);
    }
    T.glisser(A, function (x, y) { return Math.hypot(x - c[0], y - c[1]) < R * 1.5 ? (A.o = [x - c[0], y - c[1]], true) : false; }, function (x, y) { c = [D.clamp(x - A.o[0], -1.8, 1.8), D.clamp(y - A.o[1], -1.8, 1.8)]; calc(); });
    var an = T.animer(host, function (dt) { t += dt / 5; if (t > 1.35) t = 0; dess(); }, T.boutons(ctl)); if (!an.anime) t = 1;
    calc(); T.suivre([A, B], dess);
  }

  /* ------------------------------------------------ un champ, des sources, un tourbillon */
  function Champ(host) {
    var K = [{ z: [-1.75, 0.55], q: [1, 0], c: C.rose, n: '+' }, { z: [1.7, 0.75], q: [-1, 0], c: C.bleu, n: '−' }, { z: [0.15, -0.95], q: [0, -1], c: C.vert, n: '↺' }], c = [-1.3, 0.2], R = 0.95, pris = null, W = [];
    var S = T.cadre(host, 0.56, [-3.4, 3.4, -1.9, 1.9], 'Les flèches d’un champ créé par une source, un puits et un tourbillon, et une boucle que l’on déplace.', 660);
    var info = T.infos(host, 'Flux sortant : <b>−0,00</b> &nbsp;·&nbsp; circulation : <b>−0,00</b><br>La boucle entoure la source, le puits et le tourbillon.'), ctl = T.commandes(host);
    D.slider(ctl, 'taille de la boucle', 0.3, 1.8, 0.02, R, function (v) { return nf(v, 2); }, function (v) { R = v; dess(); });
    var E = K.map(function (k) { return T.etq(S, k.n, 0, 0, 'c', '#fff'); }); E.forEach(function (e) { e.e.style.textShadow = 'none'; e.e.style.fontWeight = '700'; });
    function f(z) { var s = [0, 0]; K.forEach(function (k) { s = add(s, mul(k.q, inv(sub(z, k.z)))); }); return s; }
    function ne(w) { w.x = -3.4 + 6.8 * Math.random(); w.y = -1.9 + 3.8 * Math.random(); w.v = 0.6 + 2.4 * Math.random(); w.h = []; return w; }
    for (var i = 0; i < 260; i++) W.push(ne({}));
    function pas(dt) {
      W.forEach(function (w) {
        var v = f([w.x, w.y]), n = Math.hypot(v[0], v[1]), k = Math.min(1, 2.2 / (n || 1)) * 0.55; w.v -= dt; w.h.push([w.x, w.y]); if (w.h.length > 9) w.h.shift();
        w.x += v[0] * k * dt; w.y -= v[1] * k * dt;
        if (w.v < 0 || Math.abs(w.x) > 3.5 || Math.abs(w.y) > 2 || K.some(function (q) { return Math.hypot(w.x - q.z[0], w.y - q.z[1]) < 0.1; })) ne(w);
      }); dess();
    }
    function dess() {
      var g = S.ctx, x, y, k, n = 720, s = [0, 0], a, b; T.effacer(S);
      for (x = -3.2; x < 3.4; x += 0.4) for (y = -1.8; y < 1.9; y += 0.4) { var v = f([x, y]), m = Math.hypot(v[0], v[1]), l = 0.15; if (m > 1e-3 && m < 8) { g.globalAlpha = Math.min(0.5, 0.1 + 0.22 * m); T.fleche(S, x - l * v[0] / m, y + l * v[1] / m, x + l * v[0] / m, y - l * v[1] / m, '#64748B', 1.2, 5); } }
      g.globalAlpha = 0.6; W.forEach(function (w) { if (w.h.length > 1) ligne(S, w.h, '#2C7FB0', 1.6); }); g.globalAlpha = 1;
      for (k = 0; k < n; k++) { a = add(c, ex(TAU * k / n, R)); b = add(c, ex(TAU * (k + 1) / n, R)); s = add(s, mul(f([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]), sub(b, a))); }
      var P = []; for (k = 0; k < 90; k++) P.push(add(c, ex(TAU * k / 90, R))); ligne(S, P, '#C2700A', 3.4, null, true, 'rgba(194,112,10,.10)'); pointe(S, add(c, ex(0.6, R)), ex(0.6 + PI / 2), '#C2700A', 13);
      var dedans = [], bord = false; K.forEach(function (q, j) { var h = Math.hypot(q.z[0] - c[0], q.z[1] - c[1]), on = h < R; if (Math.abs(h - R) < 0.05) bord = true; if (on) dedans.push(['la source', 'le puits', 'le tourbillon'][j]); if (on) T.rond(S, q.z[0], q.z[1], 17, 'rgba(194,112,10,.28)'); T.rond(S, q.z[0], q.z[1], 12, q.c, '#fff'); E[j].pose(q.z[0], q.z[1]); });
      info.innerHTML = bord ? 'La boucle touche un point : l’intégrale n’a pas de sens ici.<br>&nbsp;' : 'Flux sortant : <b>' + sg(s[1], 2) + '</b> &nbsp;·&nbsp; circulation : <b>' + sg(s[0], 2) + '</b><br>La boucle ' + (dedans.length ? 'entoure ' + dedans.join(', ').replace(/, ([^,]*)$/, ' et $1') : 'n’entoure rien') + '.';
    }
    T.glisser(S, function (x, y) {
      pris = null; K.forEach(function (q) { if (Math.hypot(x - q.z[0], y - q.z[1]) < 0.22) pris = q.z; }); if (!pris && Math.hypot(x - c[0], y - c[1]) < R + 0.15) pris = c;
      if (!pris) return false; S.o = [x - pris[0], y - pris[1]];
    }, function (x, y) { pris[0] = D.clamp(x - S.o[0], -3.1, 3.1); pris[1] = D.clamp(y - S.o[1], -1.65, 1.65); dess(); });
    T.animer(host, pas, T.boutons(ctl)); dess(); T.suivre(S, dess);
  }

  /* ------------------------------------------------ la route et le détour */
  function Retour(host) {
    var u = Math.log(0.55), d = T.duo(host), R, OC = '#C2700A';
    var A = T.cadre(d[0], 0.86, [-1, 1, -0.5, 1.22], 'La route, le demi-cercle qui la referme, et le pôle en i.'), B = T.cadre(d[1], 0.86, [-0.25, 8.3, -2.1, 3.75], 'La part de la route, celle du détour et leur somme, selon la taille de la boucle.');
    var ei = T.etq(A, sym('i'), 0, 0, 's', OC), er = T.etq(A, sym('<i>R</i>'), 0, 0, 'c', C.bleu), em = T.etq(A, sym('−<i>R</i>'), 0, 0, 'c', C.bleu);
    T.etq(B, 'taille ' + sym('<i>R</i>'), 8.2, -0.32, 'e', C.doux); T.etq(B, 'somme', 8.1, 3.48, 'e', C.rose); T.etq(B, 'route', 8.1, 2.5, 'e', C.bleu); T.etq(B, 'détour', 8.1, 0.72, 'e', OC); T.etq(B, sym('<i>π</i>'), -0.05, PI, 'e', C.rose); T.etq(B, '1', 1.14, -0.32, 's', C.doux);
    var info = T.infos(host, '<span>route 0,00</span> + détour −0,00 = <b>0,00</b>. Le volcan est dehors.'), ctl = T.commandes(host);
    var cur = D.slider(ctl, 'taille de la boucle ' + sym('<i>R</i>'), Math.log(0.25), Math.log(8), 0.01, u, function (v) { return nf(Math.exp(v), 2); }, function (v) { u = v; if (an) an.marche(false); dess(); });
    function route(r) { return 2 * Math.atan(r); } function det(r) { return (r > 1 ? PI : 0) - 2 * Math.atan(r); }
    function dess() {
      R = Math.exp(u); var h = 1.28 * Math.max(R, 1.15), k, P = [], i; A.r = [-h, h, -0.42 * h, 1.3 * h]; T.effacer(A);
      for (k = 0; k <= 60; k++) P.push(ex(PI * k / 60, R)); ligne(A, P, null, 0, null, true, R > 1 ? 'rgba(151,14,83,.08)' : 'rgba(11,79,124,.05)'); axes(A);
      ligne(A, P, OC, 3.2); ligne(A, [[-R, 0], [R, 0]], C.bleu, 3.6); pointe(A, [R * 0.5, 0], [1, 0], C.bleu, 12); pointe(A, ex(PI * 0.3, R), ex(PI * 0.8), OC, 12); pointe(A, ex(PI * 0.72, R), ex(PI * 1.22), OC, 12);
      volcan(A, 0, 1); ei.pose(0.1 * h, 1); er.pose(R, -0.12 * h); em.pose(-R, -0.12 * h);
      T.effacer(B); T.trait(B, 0, 0, 8.3, 0, '#B6C2D0', 1); T.trait(B, 0, -2, 0, 3.6, '#B6C2D0', 1); T.trait(B, 1, -2, 1, 3.6, '#CBD5E1', 1, [4, 4]); T.trait(B, 0, PI, 1, PI, '#E7C6D7', 1, [3, 4]);
      T.trace(B, route, 0, 8.2, 90, C.bleu, 2.2); T.trace(B, det, 0, 0.999, 30, OC, 2.2); T.trace(B, det, 1.001, 8.2, 80, OC, 2.2); T.trait(B, 0, 0, 1, 0, C.rose, 3); T.trait(B, 1, PI, 8.2, PI, C.rose, 3);
      T.trait(B, R, -2, R, 3.6, '#64748B', 1); [[route(R), C.bleu], [det(R), OC], [R > 1 ? PI : 0, C.rose]].forEach(function (q) { T.rond(B, R, q[0], 5, q[1], '#fff'); });
      info.innerHTML = '<span style="color:' + C.bleu + '">route ' + nf(route(R), 2) + '</span> <span style="color:' + OC + '">' + (det(R) < 0 ? '− détour ' : '+ détour ') + nf(Math.abs(det(R)), 2) + '</span> = <b style="color:' + C.rose + '">' + (R > 1 ? '3,14' : '0,00') + '</b>. Le volcan est ' + (R > 1 ? 'dedans' : 'dehors') + '.';
    }
    var sens = 1, an = null; an = T.animer(host, function (dt) { u += sens * dt * 0.42; if (u > Math.log(8)) { u = Math.log(8); sens = -1; } if (u < Math.log(0.3)) { u = Math.log(0.3); sens = 1; } cur.set(u); dess(); }, T.boutons(ctl));
    dess(); T.suivre([A, B], dess);
  }

  /* ------------------------------------------------ un pôle que l'on écoute */
  function Pole(host) {
    var p = [3.2, -0.25], OC = '#C2700A', S = T.cadre(host, host.clientWidth < 480 ? 0.56 : 0.34, [-6.6, 6.6, -1.75, 0.95], 'Le plan des fréquences complexes, avec deux pôles symétriques sous l’axe réel.', 700), d = T.duo(host), ac = null, lect = -1;
    var A = T.cadre(d[0], 0.55, [0, 6.6, -0.16, 1.15], 'La résonance, taille de la réponse selon la fréquence.'), B = T.cadre(d[1], 0.55, [-3.5, 20, -1.2, 1.2], 'La réponse au cours du temps.');
    T.etq(S, 'la route : fréquences réelles', -6.5, 0.24, 's', C.bleu); T.etq(S, 'rien au-dessus : silence avant le coup', 6.5, 0.72, 'e', C.doux); var ep = T.etq(S, sym('<i>γ</i>/2'), 0, 0, 's', OC), ew = T.etq(S, sym('<i>ω</i><sub>1</sub>'), 0, 0.24, 'c', C.encre);
    T.etq(A, 'résonance', 0.12, 1.05, 's', C.bleu); T.etq(A, sym('<i>ω</i>'), 6.5, -0.09, 'e', C.doux); var el = T.etq(A, sym('<i>γ</i>'), 0, 0, 's', OC);
    T.etq(B, 'le coup', -0.25, 1.05, 'e', C.doux); T.etq(B, sym('<i>t</i>'), 19.7, -0.2, 'e', C.doux);
    var info = T.infos(host, 'Note : <b>0000 Hz</b>, éteinte en <b>0,0 s</b> environ. Entre le bois et le cristal.'), ctl = T.commandes(host), bt = T.boutons(ctl);
    D.bouton(bt, '♪ Écouter', jouer); [['cristal', 4.6, -0.05], ['cloche', 2.2, -0.09], ['guitare', 1.6, -0.3], ['bois', 3.6, -1.3]].forEach(function (q) { D.bouton(bt, q[0], function () { p = [q[1], q[2]]; dess(); jouer(); }); });
    function hz() { return 190 * p[0]; } function duree() { return 1.3 / -p[1] * 0.18; }
    function jouer() {
      try {
        ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
        var t = ac.currentTime + 0.03, o = ac.createOscillator(), g = ac.createGain(), tau = -0.13 / p[1]; o.frequency.value = hz(); o.type = 'sine';
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.28, t + 0.003); g.gain.setTargetAtTime(0, t + 0.003, tau); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 7 * tau + 0.1);
      } catch (x) { }
      lect = 0; an.marche(true);
    }
    function X(w) { var a = sub([w, 0], p), b = sub([w, 0], [-p[0], p[1]]); return 1 / (Math.hypot(a[0], a[1]) * Math.hypot(b[0], b[1])); }
    function dess() {
      var g = S.ctx, k, w, m = 0, xs = [], ys = [], gr; T.effacer(S);
      gr = g.createLinearGradient(0, S.py(0), 0, S.H); gr.addColorStop(0, 'rgba(194,112,10,.13)'); gr.addColorStop(1, 'rgba(194,112,10,.02)'); g.fillStyle = gr; g.fillRect(0, S.py(0), S.W, S.H - S.py(0));
      T.trait(S, 0, -1.7, 0, 0.9, '#B6C2D0', 1); T.trait(S, -6.6, 0, 6.6, 0, C.bleu, 3.2);
      [p[0], -p[0]].forEach(function (x) { T.trait(S, x, 0, x, p[1], OC, 1.6, [4, 3]); volcan(S, x, p[1]); }); g.beginPath(); g.arc(S.px(p[0]), S.py(p[1]), 13, 0, TAU); g.strokeStyle = OC; g.lineWidth = 1.4; g.stroke();
      k = 13.2 / S.W; ep.pose(p[0] + (p[0] > 5 ? -44 : 18) * k, Math.min(-0.32, p[1])); ew.pose(p[0], 0.24);
      for (k = 0; k <= 400; k++) { w = 6.6 * k / 400; xs.push(w); ys.push(X(w)); m = Math.max(m, ys[k]); } ys = ys.map(function (y) { return y / m; });
      T.effacer(A); ligne(A, [[0, 0]].concat(xs.map(function (x, i) { return [x, ys[i]]; }), [[6.6, 0]]), null, 0, null, true, 'rgba(11,79,124,.10)'); T.trait(A, 0, 0, 6.6, 0, '#B6C2D0', 1); T.courbe(A, xs, ys, C.bleu, 2.4); T.trait(A, p[0], 0, p[0], 1, OC, 1.2, [4, 3]);
      var l = -p[1], h = 0.7071; if (p[0] - l > 0.1) { T.trait(A, p[0] - l, h, p[0] + l, h, OC, 2.4); el.pose(Math.min(6.1, p[0] + l + 0.14), h); } el.voir(p[0] - l > 0.1);
      T.effacer(B); T.trait(B, -3.5, 0, 20, 0, '#B6C2D0', 1); T.trait(B, 0, -1.1, 0, 1.1, '#CBD5E1', 1, [4, 4]);
      T.trace(B, function (t) { return Math.exp(p[1] * t); }, 0, 20, 80, '#E3B77F', 1.3, [4, 3]); T.trace(B, function (t) { return -Math.exp(p[1] * t); }, 0, 20, 80, '#E3B77F', 1.3, [4, 3]);
      T.trait(B, -3.5, 0, 0, 0, C.rose, 2.6); T.trace(B, function (t) { return Math.exp(p[1] * t) * Math.sin(p[0] * t); }, 0, 20, 900, C.rose, 2);
      if (lect >= 0) bille(B, lect, Math.exp(p[1] * lect) * Math.sin(p[0] * lect), 6, C.rose);
      info.innerHTML = 'Note : <b>' + Math.round(hz()) + ' Hz</b>, éteinte en <b>' + nf(duree() * 1.7, 1) + ' s</b> environ. ' + (l < 0.12 ? 'Du cristal.' : l > 0.8 ? 'Du bois.' : 'Entre le bois et le cristal.');
    }
    var an = { marche: function () { } };
    T.glisser(S, function (x, y) { return Math.hypot(x - p[0], (y - p[1]) * 1.6) < 1.1 ? (S.o = [x - p[0], y - p[1]], true) : false; }, function (x, y) { p = [D.clamp(x - S.o[0], 0.6, 6), D.clamp(y - S.o[1], -1.5, -0.04)]; lect = -1; dess(); }, jouer);
    an = T.animer(host, function (dt) { if (lect < 0) { an.anime = false; return; } lect += dt * 7.5; if (lect > 20) lect = -1; dess(); }, null, false);
    dess(); T.suivre([S, A, B], dess);
  }

  /* ------------------------------------------------ dérouler la spirale */
  function Tourner(host) {
    var phi = 0, d = T.duo(host), L = 7.5, N = 5000, fond = null, Z = Math.sqrt(PI / 2);
    var A = T.cadre(d[0], 1, [-2.6, 2.6, -2.6, 2.6], 'Le plan complexe, ses vallées et ses hauteurs, et la route que l’on fait pivoter.'), B = T.cadre(d[1], 1, [-0.55, 1.8, -0.55, 1.8], 'La promenade : une spirale à deux yeux qui se déroule en segment.');
    var G = T.cadre(host, 0.22, [-5, 5, -1.2, 1.75], 'La partie réelle de la fonction le long de la route.', 700); G.wrap.style.marginTop = '.8em';
    T.etq(B, 'départ', 0, -0.4, 'c', C.doux); T.etq(B, 'arrivée', Z, Z + 0.4, 'c', C.rose); [[-2, 0.42], [2, -0.42]].forEach(function (q) { T.etq(A, 'hauteurs', -q[0] * 0.72, q[0] * 0.9, 'c', C.rose); T.etq(A, 'vallée', q[0] * 0.38, q[0] * 1.02, 'c', C.bleu); }); var ef = T.etq(A, sym('<i>φ</i>'), 0, 0, 'c', C.encre);
    T.etq(G, 'le long de la route', -4.95, 1.5, 's', C.doux);
    var info = T.infos(host, 'Route inclinée de <b>00°</b>. Départ et arrivée : <b>inchangés</b>.'), ctl = T.commandes(host), vise = null;
    var cur = D.slider(ctl, 'inclinaison ' + sym('<i>φ</i>'), 0, 45, 0.5, 0, function (v) { return nf(v, 0) + '°'; }, function (v) { phi = v * PI / 180; vise = null; dess(); });
    D.bouton(T.boutons(ctl), 'Tourner la route', function () { vise = phi > PI / 8 ? 0 : PI / 4; an.marche(true); });
    function paysage() {
      var n = 130, c = document.createElement('canvas'), g = c.getContext('2d'), im, i, j; c.width = c.height = n; im = g.createImageData(n, n);
      for (i = 0; i < n; i++) for (j = 0; j < n; j++) { var x = -2.6 + 5.2 * (i + 0.5) / n, y = 2.6 - 5.2 * (j + 0.5) / n, v = Math.tanh(-2 * x * y / 2.4), k = 4 * (j * n + i), q = v > 0 ? [151, 14, 83] : [11, 79, 124]; im.data[k] = q[0]; im.data[k + 1] = q[1]; im.data[k + 2] = q[2]; im.data[k + 3] = 105 * Math.abs(v); }
      g.putImageData(im, 0, 0); fond = c;
    }
    function f(r) { var a = r * r * Math.cos(2 * phi), e = Math.exp(-r * r * Math.sin(2 * phi)); return [e * Math.cos(a), e * Math.sin(a)]; }
    function dess() {
      var g = A.ctx, u = ex(phi), k, s = [0, 0], h = L / N, P = [], Q; T.effacer(A); g.save(); g.beginPath(); g.arc(A.W / 2, A.H / 2, A.W / 2 - 1, 0, TAU); g.clip(); g.imageSmoothingEnabled = true; g.drawImage(fond, 0, 0, A.W, A.H); axes(A); g.restore();
      ligne(A, [[-2.5, 0], [2.5, 0]], '#8AA4B8', 2, [6, 5]); T.fleche(A, -2.5 * u[0], -2.5 * u[1], 2.5 * u[0], 2.5 * u[1], C.encre, 4, 15);
      if (phi > 0.12) { Q = []; for (k = 0; k <= 20; k++) Q.push(ex(phi * k / 20, 1)); ligne(A, Q, C.encre, 1.6); ef.pose(1.25 * Math.cos(phi / 2), 1.25 * Math.sin(phi / 2)); } ef.voir(phi > 0.12);
      for (k = 0; k < N; k++) { P.push(s); s = add(s, mul(f((k + 0.5) * h), [u[0] * h, u[1] * h])); } P.push(s);
      T.effacer(B); T.trait(B, B.r[0], 0, B.r[1], 0, '#DCE3EB', 1); T.trait(B, 0, B.r[2], 0, B.r[3], '#DCE3EB', 1); var m = Z / 2; P = P.map(function (q) { return [m + q[0], m + q[1]]; });
      var I = P.slice().reverse().map(function (q) { return [2 * m - q[0], 2 * m - q[1]]; }); ligne(B, I.concat(P), C.bleu, 1.7);
      if (phi < 0.6) T.fleche(B, 0, 0, Z, Z, 'rgba(151,14,83,.55)', 2.4, 11); T.rond(B, 0, 0, 5, '#fff', C.encre); T.rond(B, Z, Z, 5, C.rose, '#fff');
      T.effacer(G); T.trait(G, -5, 0, 5, 0, '#B6C2D0', 1); T.trace(G, function (r) { return f(r)[0]; }, -5, 5, 1000, C.encre, 1.7);
      info.innerHTML = 'Route inclinée de <b>' + nf(phi * 180 / PI, 0) + '°</b>. Départ et arrivée : <b>inchangés</b>.';
    }
    var an = T.animer(host, function (dt) { if (vise === null) { an.anime = false; return; } phi += (vise > phi ? 1 : -1) * dt * 0.22; if (Math.abs(vise - phi) < 0.006) { phi = vise; vise = null; } cur.set(phi * 180 / PI); dess(); }, null, false);
    paysage(); dess(); T.suivre([A, B, G], dess);
  }

  /* ------------------------------------------------ l'aile : un cercle centré en c, passant par 1, déguisé par z + 1/z */
  function Aile(host) {
    var c = [-0.11, 0.12], a = Math.hypot(1 - c[0], c[1]), be = Math.asin(c[1] / a), al = 6, gon = 0.12, LV = [], W = [], G = 0, A0, tour = [1, 0], U = 1;
    var S = T.cadre(host, 0.56, [-4.6, 4.6, -2.576, 2.576], 'L’écoulement de l’air autour d’une aile, et une boucle que l’on gonfle.', 700); S.wrap.parentNode.classList.add('filet');
    var info = T.infos(host, 'Longueur de la boucle : 00,0. Portance : <b>0,00</b>. Traînée : <b>0,00</b>.<br>' + 'Formule ' + sym('<i>ρUΓ</i>') + ' : 0,00.'), ctl = T.commandes(host), gr = T.grille(ctl), ey = T.etq(S, 'portance', 0, 0, 's', '#8A4B00');
    D.slider(gr, 'inclinaison de l’aile', -4, 14, 0.5, al, function (v) { return sg(v, 1) + '°'; }, function (v) { al = v; calc(); }); D.slider(gr, 'taille de la boucle', 0, 1, 0.01, gon, function (v) { return Math.round(100 * v) + ' %'; }, function (v) { gon = v; dess(); });
    function plan(s) { return mul(add(s, inv(s)), tour); }                                   // du cercle à l'aile, puis on incline
    function pt(r, t) { return add(c, ex(t, r)); }
    function psi(r, t) { var x = t - A0; return U * (r - a * a / r) * Math.sin(x) + G / TAU * Math.log(r / a); }
    function wz(s) {                                                                          // dW/ds, puis vitesse conjuguée dans le plan incliné
      var e = sub(s, c), i = inv(e), w = add(add(ex(-A0, U), mul(ex(A0, -U * a * a), mul(i, i))), mul([0, G / TAU], i)), dz = mul(sub([1, 0], inv(mul(s, s))), tour); return [mul(w, inv(dz)), dz];
    }
    function calc() {
      A0 = al * PI / 180; tour = ex(-A0); G = 2 * TAU * a * U * Math.sin(A0 + be); LV = [];
      var nr = 64, nt = 180, V = [], Z = [], i, j, r, k; for (i = 0; i <= nr; i++) { r = a * (1 + 5.2 * Math.pow(i / nr, 1.6)); V.push([]); Z.push([]); for (j = 0; j <= nt; j++) { V[i].push(psi(r, TAU * j / nt)); Z[i].push(plan(pt(r, TAU * j / nt))); } }
      function coupe(l, A, B, C1, a1, b1, c1) { var q = []; [[A, B, a1, b1], [B, C1, b1, c1], [C1, A, c1, a1]].forEach(function (e) { if ((e[0] < l) !== (e[1] < l)) { var t = (l - e[0]) / (e[1] - e[0]); q.push([e[2][0] + t * (e[3][0] - e[2][0]), e[2][1] + t * (e[3][1] - e[2][1])]); } }); if (q.length === 2) LV.push(q); }
      for (k = -14; k <= 14; k++) for (i = 0; i < nr; i++) for (j = 0; j < nt; j++) { var l = 0.24 * k + 1e-4, p = V[i][j], q = V[i + 1][j], s = V[i + 1][j + 1], t = V[i][j + 1]; if (l < Math.min(p, q, s, t) || l > Math.max(p, q, s, t)) continue; coupe(l, p, q, s, Z[i][j], Z[i + 1][j], Z[i + 1][j + 1]); coupe(l, p, s, t, Z[i][j], Z[i + 1][j + 1], Z[i][j + 1]); }
      W = []; dess();
    }
    function ne(w, ou) { w.s = pt(a * 3.1, PI + A0 + (Math.random() - 0.5) * 2.4); if (ou) w.s = pt(a * (1.1 + 2.4 * Math.random()), TAU * Math.random()); w.h = []; return w; }
    function pas(dt) {
      if (!W.length) for (var i = 0; i < 110; i++) W.push(ne({}, true));
      W.forEach(function (w) { for (var k = 0; k < 2; k++) { var q = wz(w.s), v = [q[0][0], -q[0][1]], m = Math.hypot(v[0], v[1]); if (m > 3) v = [v[0] * 3 / m, v[1] * 3 / m]; w.s = add(w.s, mul([v[0] * dt * 0.55, v[1] * dt * 0.55], inv(q[1]))); } w.h.push(plan(w.s)); if (w.h.length > 7) w.h.shift(); var e = sub(w.s, c), n = Math.hypot(e[0], e[1]), z = w.h[w.h.length - 1]; if (n < a * 1.002 || z[0] > 4.9 || n > a * 4.6) ne(w); });
      dess();
    }
    function dess() {
      var g = S.ctx, k, n = 1440, r = a * (1.03 + 1.05 * gon), P = [], s = [0, 0], L = 0, z0, z1, q; T.effacer(S); g.fillStyle = '#F2F8FC'; g.fillRect(0, 0, S.W, S.H);
      g.strokeStyle = '#A9C4D8'; g.lineWidth = 1.1; g.beginPath(); LV.forEach(function (e) { g.moveTo(S.px(e[0][0]), S.py(e[0][1])); g.lineTo(S.px(e[1][0]), S.py(e[1][1])); }); g.stroke();
      W.forEach(function (w) { if (w.h.length > 1) ligne(S, w.h, '#2C7FB0', 2); });
      for (k = 0; k <= 200; k++) P.push(plan(pt(a, TAU * k / 200))); var gl = g.createLinearGradient(0, S.py(0.5), 0, S.py(-0.4)); gl.addColorStop(0, '#8FA3B8'); gl.addColorStop(1, '#3F5166'); ligne(S, P, '#334155', 1.2, null, true, gl);
      P = []; z0 = plan(pt(r, 0)); for (k = 1; k <= n; k++) { z1 = plan(pt(r, TAU * k / n)); q = wz(pt(r, TAU * (k - 0.5) / n))[0]; s = add(s, mul(mul(q, q), sub(z1, z0))); L += Math.hypot(z1[0] - z0[0], z1[1] - z0[1]); if (k % 8 === 0) P.push(z1); z0 = z1; }
      ligne(S, P, C.rose, 3, null, true, 'rgba(151,14,83,.06)'); pointe(S, P[22], sub(P[23], P[21]), C.rose, 13); pointe(S, P[112], sub(P[113], P[111]), C.rose, 13);
      var F = mul([0, 0.5], s), fy = -F[1], fx = F[0], x0 = -0.35, h = 0.42 * fy; if (Math.abs(h) > 0.08) T.fleche(S, x0, 0.1, x0, 0.1 + h, '#C2700A', 6, 18); ey.pose(x0 + 0.22, D.clamp(0.1 + h, -2.2, 2.3)); ey.voir(Math.abs(h) > 0.3);
      info.innerHTML = 'Longueur de la boucle : ' + nf(L, 1) + '. Portance : <b>' + sg(fy, 2) + '</b>. Traînée : <b>' + nf(Math.abs(fx), 2) + '</b>.<br>Formule ' + sym('<i>ρUΓ</i>') + ' : ' + sg(G * U, 2) + '.';
    }
    T.animer(host, pas, T.boutons(ctl)); calc(); T.suivre(S, dess);
  }

  T.poser({ 'ct-marche': Marche, 'ct-champ': Champ, 'ct-retour': Retour, 'ct-pole': Pole, 'ct-tourner': Tourner, 'ct-aile': Aile });
})();
