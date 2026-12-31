/* TQC, instantons : radioactivité alpha (tq-gamow), paysage renversé (tq-renverse), foule d'atomes (tq-foule), bulle de vide (tq-bulle). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf;
  function exposant(n) { return String(n).replace('-', '−'); }

  /* ---------- Gamow : énergies en MeV, longueurs en fm ---------- */
  // nom, charge et masse du noyau restant, énergie mesurée, durée de vie mesurée (s), texte
  var NOY = [['Thorium 232', 88, 228, 4.08, 4.4e17, '14 milliards d\'années'], ['Uranium 238', 90, 234, 4.27, 1.41e17, '4,5 milliards d\'années'], ['Radium 226', 86, 222, 4.87, 5.05e10, '1600 ans'], ['Radon 222', 84, 218, 5.59, 3.3e5, '3,8 jours'], ['Polonium 218', 82, 214, 6.11, 186, '3,1 minutes'], ['Polonium 214', 82, 210, 7.83, 1.64e-4, '0,16 milliseconde'], ['Polonium 212', 82, 208, 8.95, 3e-7, '0,3 microseconde']];
  var HB = 197.327, E2 = 1.44, MA = 3727.4;
  function gamow(Z, A, Q) {
    var mu = MA * 931.494 * A / (MA + 931.494 * A), R = 1.2 * (Math.cbrt(A) + Math.cbrt(4)), b = 2 * Z * E2 / Q, x = R / b;
    var S = Math.sqrt(2 * mu * Q) / HB * b * (Math.acos(Math.sqrt(x)) - Math.sqrt(x * (1 - x))), v = Math.sqrt(2 * (Q + 30) / mu) * 3e23;
    return { R: R, b: b, deuxS: 2 * S, lg: Math.log(Math.LN2 * 2 * R / v) / Math.LN10 + 2 * S / Math.LN10 };
  }
  function duree(lg) {
    var s = Math.pow(10, lg), an = 3.156e7;
    function a(x) { return x >= 100 ? nf(Number(x.toPrecision(2)), 0) : nf(Number(x.toPrecision(2)), x < 10 ? 1 : 0); }
    if (s > 1e9 * an) return a(s / an / 1e9) + ' milliards d\'années'; if (s > 1e6 * an) return a(s / an / 1e6) + ' millions d\'années'; if (s > an) return a(s / an) + ' ans';
    if (s > 86400) return a(s / 86400) + ' jours'; if (s > 3600) return a(s / 3600) + ' heures'; if (s > 60) return a(s / 60) + ' minutes'; if (s > 1) return a(s) + ' secondes';
    return s > 1e-3 ? a(s * 1e3) + ' millisecondes' : s > 1e-6 ? a(s * 1e6) + ' microsecondes' : a(s * 1e9) + ' nanosecondes';
  }
  function Gamow(host) {
    var n = 1, x = 0, sens = 1, petit = host.clientWidth < 480;
    var S = T.cadre(host, petit ? 0.6 : 0.42, [-3, 80, -11, 34], 'Barrière électrique autour d\'un noyau.', 620), P = T.cadre(host, petit ? 0.85 : 0.5, [3.2, 9.6, -9, 20], 'Durée de vie selon l\'énergie de la particule alpha.', 620), info = T.infos(host, '<b>Polonium 000</b>. À traverser : 00 fm. Probabilité à chaque essai : 10<sup>−00</sup>.<br>Durée de vie calculée : <b>000 milliards d\'années</b>. Mesurée : <b>0,16 milliseconde</b>.'), ctl = T.commandes(host);
    T.etq(S, 'énergie (MeV)', 14, 31, 's', C.doux); T.etq(S, 'distance au centre', 79, -2.6, 'e', C.doux); T.etq(P, 'énergie de l\'alpha (MeV)', 9.5, 18.6, 'e', C.doux);
    [[-5, '10 µs'], [0, '1 s'], [5, '1 jour'], [10, '300 ans'], [15, '30 millions d\'années']].forEach(function (q) { T.etq(P, q[1], 3.25, q[0] + 0.9, 's', C.doux); });
    [4, 5, 6, 7, 8, 9].forEach(function (e) { T.etq(P, e, e, -7.9 + (petit ? 1.6 : 0), 'c', C.doux); });
    var lab = T.etq(S, '', 0, 0, 's', C.ocre), G;
    function bas() {
      T.effacer(P); [-5, 0, 5, 10, 15].forEach(function (y) { T.trait(P, 3.2, y, 9.6, y, C.pale, 1); });
      var N = NOY[n]; T.trace(P, function (e) { return gamow(N[1], N[2], e).lg; }, 3.7, 9.4, 120, C.bleu, 2.4);
      NOY.forEach(function (q, i) { T.rond(P, q[3], Math.log(q[4]) / Math.LN10, i === n ? 7 : 5, i === n ? C.rose : '#D9A6BE', '#fff'); });
    }
    function haut() {
      var N = NOY[n], Q = N[3], g = S.ctx, r, V = function (r) { return 2 * N[1] * E2 / r; }; T.effacer(S);
      T.trait(S, 0, 0, 80, 0, C.gris, 1); T.trait(S, 0, -11, 0, 34, C.gris, 1);
      g.fillStyle = 'rgba(151,14,83,.16)'; g.beginPath(); g.moveTo(S.px(G.R), S.py(Q)); for (r = G.R; r <= G.b; r += 0.25) g.lineTo(S.px(r), S.py(V(r))); g.lineTo(S.px(G.b), S.py(Q)); g.fill();
      T.trait(S, 0, -9, G.R, -9, C.bleu, 2.6); T.trait(S, G.R, -9, G.R, V(G.R), C.bleu, 2.6); T.trace(S, V, G.R, 80, 160, C.bleu, 2.6);
      T.trait(S, 0, Q, G.R, Q, C.ocre, 2.4); T.trait(S, G.R, Q, G.b, Q, C.ocre, 1.6, [4, 4]); T.trait(S, G.b, Q, 80, Q, C.ocre, 2.4);
      T.rond(S, 1 + x * (G.R - 2), Q, 6, C.ocre, '#fff');
    }
    function maj() {
      var N = NOY[n]; G = gamow(N[1], N[2], N[3]); lab.pose(Math.min(G.b + 1, petit ? 48 : 62), N[3] + 2.4); lab.texte(nf(N[3], 2) + ' MeV');
      info.innerHTML = '<b>' + N[0] + '</b>. À traverser : ' + nf(G.b - G.R, 0) + ' fm. Probabilité à chaque essai : 10<sup>' + exposant(-Math.round(G.deuxS / Math.LN10)) + '</sup>.<br>Durée de vie calculée : <b>' + duree(G.lg) + '</b>. Mesurée : <b>' + N[5] + '</b>.';
      haut(); bas();
    }
    T.choix(T.boutons(ctl), NOY.map(function (q, i) { return [i, q[0]]; }), n, function (i) { n = i; maj(); });
    maj(); T.animer(host, function (dt) { x += sens * dt * 2.6; if (x > 1) { x = 1; sens = -1; } if (x < 0) { x = 0; sens = 1; } haut(); }, T.boutons(ctl)); T.suivre([S, P], maj);
  }

  /* ---------- double puits V = h (1 − q²/a²)², m = ħ = 1 ; instanton q = a tanh(√(2h) τ / a) ---------- */
  function Renverse(host) {
    var h = 2, a = 1.2, but = 1, s = 1, t = 0, d = T.duo(host);
    var S = T.cadre(d[0], 0.95, [-3.4, 3.4, -7.2, 7.2], 'Paysage à deux vallées, à l\'endroit ou renversé.', 340), P = T.cadre(d[1], 0.95, [-4.4, 4.4, -3.1, 3.1], 'Position de la bille au cours du temps.', 340), info = T.infos(host, 'La bille n\'a pas l\'énergie de passer. <span class="sym"><i>S</i>₀</span> = <b>00,0 <span class="sym"><i>ħ</i></span></b>, soit environ une chance sur <b>000 000</b>.'), ctl = T.commandes(host);
    var nom = T.etq(S, '', -3.25, 6.5, 's', C.bleu), tps = T.etq(P, '', 4.3, -2.75, 'e', C.doux); T.etq(P, 'position', -4.25, 2.75, 's', C.doux);
    function V(q) { var u = 1 - q * q / (a * a); return h * u * u; }
    function pos(u) { return but > 0 ? -a + 0.12 * a * Math.sin(5 * u) : a * Math.tanh(Math.sqrt(2 * h) * u / a); }
    function dessiner() {
      T.effacer(S); T.trait(S, -3.4, 0, 3.4, 0, C.pale, 1); T.trace(S, function (q) { return s * Math.min(V(q), 9); }, -3.4, 3.4, 200, C.bleu, 2.8);
      var u = t - 4, q = pos(u); T.rond(S, q, s * V(q) + 0.42, 8, C.ocre, '#fff');
      T.effacer(P); T.trait(P, -4.4, a, 4.4, a, C.pale, 1.5, [5, 5]); T.trait(P, -4.4, -a, 4.4, -a, C.pale, 1.5, [5, 5]);
      if (Math.abs(s - but) < 0.05) { T.trace(P, pos, -4, Math.max(-3.98, Math.min(4, u)), 160, C.ocre, 2.6); T.rond(P, Math.min(4, u), q, 5, C.ocre, '#fff'); }
    }
    function dire() {
      var S0 = 4 / 3 * a * Math.sqrt(2 * h), k = Math.exp(2 * S0); nom.texte(but > 0 ? 'à l\'endroit' : 'renversé'); tps.texte(but > 0 ? 'temps ordinaire' : 'temps imaginaire <span class="sym"><i>τ</i></span>');
      info.innerHTML = (but > 0 ? 'La bille n\'a pas l\'énergie de passer. ' : 'La bille roule d\'un sommet à l\'autre. ') + '<span class="sym"><i>S</i>₀</span> = <b>' + nf(S0, 1) + ' <span class="sym"><i>ħ</i></span></b>, soit environ une chance sur <b>' + (k < 1e6 ? String(Number(k.toPrecision(2))).replace(/\B(?=(\d{3})+$)/g, '\u202f').replace('.', ',') : '10<sup>' + Math.round(Math.log(k) / Math.LN10) + '</sup>') + '</b>.';
    }
    function pas(dt) { if (Math.abs(s - but) > 0.004) { s += (but - s) * Math.min(1, 5 * dt); t = 0; } else { s = but; t += dt * 1.7; if (t > 9.5) t = 0; } dessiner(); }
    T.choix(T.boutons(ctl), [[1, 'À l\'endroit'], [-1, 'Renverser']], 1, function (v) { but = v; t = 0; if (!an.anime) { s = v; t = 8; } dire(); dessiner(); });
    var g = T.grille(ctl);
    D.slider(g, 'hauteur de la montagne', 0.5, 6, 0.1, h, function (v) { return nf(v, 1); }, function (v) { h = v; dire(); dessiner(); });
    D.slider(g, 'largeur', 0.5, 2.3, 0.05, a, function (v) { return nf(v, 2); }, function (v) { a = v; dire(); dessiner(); });
    var an = T.animer(host, pas, T.boutons(ctl)); dire(); dessiner(); T.suivre([S, P], dessiner);
  }

  /* ---------- foule : N rangées d'atomes à deux états, en temps imaginaire (Metropolis) ---------- */
  function Foule(host) {
    var N = 1, L = 240, KT = 0.9, KX = 0.4, A = [], age = 0, S = T.cadre(host, 0.34, [0, 1, 0, 1], 'Histoires d\'atomes qui choisissent entre deux états.', 640), info, ctl, im = document.createElement('canvas');
    T.sous(host, 'temps imaginaire →'); info = T.infos(host, '<b>00</b> atomes attachés : <b>aucune</b> traversée. Le choix est fait.'); ctl = T.commandes(host);
    function champ(i, j) { return KT * ((j ? A[i][j - 1] : 0) + (j < L - 1 ? A[i][j + 1] : 0)) + KX * ((i ? A[i - 1][j] : 0) + (i < N - 1 ? A[i + 1][j] : 0)); }
    function balayer() { for (var k = N * L; k--;) { var i = Math.random() * N | 0, j = Math.random() * L | 0; if (Math.random() < Math.exp(-2 * A[i][j] * champ(i, j))) A[i][j] = -A[i][j]; } }
    // bascule de tout ce qui suit une colonne : sert seulement à préparer une histoire typique
    function basculer() { var c = 1 + (Math.random() * (L - 1) | 0), e = 0, i, j; for (i = 0; i < N; i++) e += A[i][c - 1] * A[i][c]; if (Math.random() < Math.exp(-2 * KT * e)) for (i = 0; i < N; i++) for (j = c; j < L; j++) A[i][j] = -A[i][j]; }
    function preparer() { var s = Math.random() < 0.5 ? 1 : -1, i, j, k; A = []; for (i = 0; i < N; i++) { A.push([]); for (j = 0; j < L; j++) A[i].push(s); } for (k = 0; k < 150; k++) { balayer(); for (j = 0; j < 60; j++) basculer(); } dessiner(); }
    function traversees() { var n = 0, der = 0, i, j; for (j = 0; j < L; j++) { var m = 0; for (i = 0; i < N; i++) m += A[i][j]; m /= N; if (Math.abs(m) > 0.6) { var q = m > 0 ? 1 : -1; if (der && q !== der) n++; der = q; } } return n; }
    function dessiner() {
      im.width = L; im.height = N; var g = im.getContext('2d'), d = g.createImageData(L, N), i, j, k = 0;
      for (i = 0; i < N; i++) for (j = 0; j < L; j++, k += 4) { var h = A[i][j] > 0; d.data[k] = h ? 62 : 226; d.data[k + 1] = h ? 122 : 160; d.data[k + 2] = h ? 168 : 74; d.data[k + 3] = 255; }
      g.putImageData(d, 0, 0); T.effacer(S); g = S.ctx; g.imageSmoothingEnabled = false; var H = N === 1 ? 0.16 * S.H : N < 10 ? 0.5 * S.H : S.H; g.drawImage(im, 0, (S.H - H) / 2, S.W, H);
      if (N < 10) { g.strokeStyle = '#fff'; g.lineWidth = 1.5; for (i = 1; i < N; i++) { var y = (S.H - H) / 2 + H * i / N; g.beginPath(); g.moveTo(0, y); g.lineTo(S.W, y); g.stroke(); } }
      var n = traversees(); info.innerHTML = (N === 1 ? '<b>Un</b> atome seul' : '<b>' + N + '</b> atomes attachés') + ' : ' + (n ? '<b>' + n + '</b> traversée' + (n > 1 ? 's' : '') + '.' : '<b>aucune</b> traversée. Le choix est fait.');
    }
    T.choix(T.boutons(ctl), [[1, '1 atome'], [3, '3 atomes'], [6, '6 atomes'], [30, '30 atomes']], 1, function (v) { N = v; preparer(); });
    var b = T.boutons(ctl); D.bouton(b, 'Autre histoire', preparer);
    preparer(); T.animer(host, function (dt) { age += dt; if (age > 0.16) { age = 0; balayer(); dessiner(); } }, b); T.suivre(S, dessiner);
  }

  /* ---------- bulle de vide : tension 1, gain e, rayon R = 3/e ; r² + τ² = R² puis r² − t² = R² ---------- */
  function Bulle(host) {
    var e = 1.2, R = 3 / e, y = -3.4, d = T.duo(host);
    var S = T.cadre(d[0], 1.15, [-6, 6, -4.2, 9.6], 'Bulle dans l\'espace-temps : une demi-sphère, puis une hyperbole.', 380), P = T.cadre(d[1], 1.15, [-0.35, 5.2, -20, 26], 'Énergie d\'une bulle selon son rayon.', 380), info = T.infos(host, 'La paroi va à <b>00 %</b> de la vitesse de la lumière.<br>Rayon à la naissance : <b>00,0</b>. Probabilité : 10<sup>−000</sup>.'), ctl = T.commandes(host);
    T.etq(S, 'vrai temps ↑', -5.85, 9.1, 's', C.encre); T.etq(S, 'temps imaginaire', -5.85, -3.7, 's', C.encre); T.etq(S, 'nouveau vide', 0, 7.2, 'c', '#7A4406'); T.etq(P, 'énergie', 0.1, 24, 's', C.doux); T.etq(P, 'rayon de la bulle', 5.1, -18.3, 'e', C.doux); var lr = T.etq(P, '<span class="sym"><i>R</i></span>', 1, -4, 'c', C.rose);
    function rayon(t) { return t < 0 ? (t > -R ? Math.sqrt(R * R - t * t) : 0) : Math.sqrt(R * R + t * t); }
    function E(r) { return 4 * Math.PI * r * r * (1 - r * e / 3); }
    function dessiner() {
      var g = S.ctx, k, r = rayon(y), n = 160, haut = Math.min(y, 9.6); T.effacer(S); g.fillStyle = '#E3EEF6'; g.fillRect(0, 0, S.W, S.H);
      function forme(jusque) { g.beginPath(); for (k = 0; k <= n; k++) { var u = -R + (jusque + R) * k / n; g.lineTo(S.px(rayon(u)), S.py(u)); } for (k = n; k >= 0; k--) { u = -R + (jusque + R) * k / n; g.lineTo(S.px(-rayon(u)), S.py(u)); } g.closePath(); }
      forme(9.6); g.fillStyle = 'rgba(184,104,10,.13)'; g.fill();
      if (haut > -R) { forme(haut); g.fillStyle = 'rgba(184,104,10,.5)'; g.fill(); g.strokeStyle = C.ocre; g.lineWidth = 2.4; g.stroke(); }
      T.trait(S, -6, 0, 6, 0, C.encre, 1.4); T.trait(S, R, 0, 6, 6 - R, C.bleu, 1.8, [5, 5]); T.trait(S, -R, 0, -6, 6 - R, C.bleu, 1.8, [5, 5]);
      T.trait(S, -6, haut, 6, haut, C.rose, 1.5); if (r) T.trait(S, -r, haut, r, haut, C.rose, 4);
      T.effacer(P); T.trait(P, 0, 0, 5.2, 0, C.gris, 1); T.trait(P, 0, -20, 0, 26, C.gris, 1);
      g = P.ctx; g.fillStyle = 'rgba(151,14,83,.14)'; g.beginPath(); for (k = 0; k <= 80; k++) g.lineTo(P.px(R * k / 80), P.py(Math.min(26, E(R * k / 80)))); g.fill();
      T.trace(P, function (x) { return D.clamp(E(x), -40, 60); }, 0, 5.2, 200, C.bleu, 2.6); T.trait(P, 0, 0, R, 0, C.rose, 2.4, [4, 4]); if (r && r < 5.2) T.rond(P, r, 0, 7, C.ocre, '#fff');
      lr.pose(R - 0.12, -2.6);
    }
    function dire() {
      var v = y > 0 ? y / rayon(y) : 0, S0 = 13.5 * Math.PI * Math.PI / (e * e * e);
      info.innerHTML = (y < 0 ? 'La bulle se prépare <b>sous la montagne</b>.' : 'La paroi va à <b>' + nf(100 * v, 0) + ' %</b> de la vitesse de la lumière.') + '<br>Rayon à la naissance : <b>' + nf(R, 1) + '</b>. Probabilité : 10<sup>' + exposant(-Math.round(S0 / Math.LN10)) + '</sup>.';
    }
    function pas(dt) { y += dt * (y < 0 ? 1.1 : 1.8); if (y > 11.5) y = -R - 0.4; dire(); dessiner(); }
    D.slider(ctl, 'gain <span class="sym"><i>ε</i></span> du nouveau vide', 0.9, 2.2, 0.05, e, function (v) { return nf(v, 2); }, function (v) { e = v; R = 3 / e; y = an.anime ? -R - 0.2 : Math.max(y, 0); dire(); dessiner(); });
    var b = T.boutons(ctl); D.bouton(b, 'Recommencer', function () { y = -R - 0.2; dire(); dessiner(); }); var an = T.animer(host, pas, b); if (!an.anime) y = 5; dire(); dessiner(); T.suivre([S, P], dessiner);
  }

  T.poser({ 'tq-gamow': Gamow, 'tq-renverse': Renverse, 'tq-foule': Foule, 'tq-bulle': Bulle });
})();
