/* TQC, effet Hall fractionnaire : rangées de sièges et escalier (tq-hall), tirage de l'état de Laughlin (tq-danse), chaises en anneau (tq-chaises), franges qui sautent (tq-franges). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  /* ---------- douze électrons, un siège par quantum de flux ; marches en B = 12/ν (largeurs schématiques) ---------- */
  function Hall(host) {
    var N = 12, B = 6, d = T.duo(host), S = T.cadre(d[0], 1, [0, 1, 0, 1], 'Rangées de sièges occupées par douze électrons.', 330), P = T.cadre(d[1], 1, [-5, 42, -0.35, 3.75], 'Résistance de Hall en fonction du champ magnétique.', 330), info = T.infos(host, '00 sièges par rangée. Remplissage <span class="sym"><i>ν</i></span> = <b>0,00</b>, résistance <b>0,00</b> <span class="sym"><i>h</i>/<i>e</i>²</span>.<br>Un siège sur trois est occupé. <b>Rien, dans ce dessin, n\'explique la marche.</b>'), ctl = T.commandes(host);
    var M = [[3, 0.35, 1 / 4], [4, 0.45, 1 / 3], [6, 0.95, 1 / 2], [12, 3, 1], [18, 1, 1.5], [30, 0.9, 2.5], [36, 3, 3]];
    T.etq(P, 'résistance (<span class="sym"><i>h</i>/<i>e</i>²</span>)', 0.8, 3.55, 's', C.doux); T.etq(P, 'champ →', 41.5, -0.18, 'e', C.doux); [1, 2, 3].forEach(function (q) { T.etq(P, String(q), -1, q, 'e', C.doux); });
    T.etq(P, '<span class="sym"><i>ν</i></span> = 1', 13.2, 0.78, 'c', C.bleu); T.etq(P, '<span class="sym"><i>ν</i></span> = ⅓', 37.4, 2.76, 'c', C.rose); T.etq(P, '<span class="sym"><i>ν</i></span> = 2', 8, 0.36, 's', C.bleu); T.etq(S, 'énergie ↑', 0.03, 0.96, 's', C.doux);
    function R(b) { var i, a, c; for (i = 0; i < M.length; i++) { a = M[i]; if (Math.abs(b - a[0]) <= a[1]) return a[2]; if (b < a[0]) { if (!i) return b / N; c = M[i - 1]; var x0 = c[0] + c[1], x1 = a[0] - a[1], u = (b - x0) / (x1 - x0); u = u * u * (3 - 2 * u); return c[2] + u * (a[2] - c[2]); } } return b / N; }
    function dessiner() {
      T.effacer(S); T.effacer(P); var k = Math.round(B), i, j, reste = N, pas = Math.min(0.075, 0.94 / k), r = Math.min(7, 0.4 * pas * S.W);
      for (j = 0; j < 4; j++) { var y = 0.12 + 0.23 * j, x0 = 0.5 - pas * (k - 1) / 2; T.trait(S, x0 - pas / 2, y - 0.035, x0 + pas * (k - 0.5), y - 0.035, C.pale, 2); for (i = 0; i < k; i++) { var occ; if (k > N && j === 0) occ = Math.floor((i + 1) * N / k + 1e-9) > Math.floor(i * N / k + 1e-9); else occ = reste > 0; if (occ) reste--; T.rond(S, x0 + pas * i, y, r, occ ? C.bleu : '#fff', occ ? C.bleu : '#B6C2D0'); } if (k > N) reste = 0; }
      T.trait(P, 0, 0, 42, 0, C.gris, 1); T.trait(P, 0, -0.35, 0, 3.75, C.gris, 1); [1, 2, 3].forEach(function (q) { T.trait(P, 0, q, 42, q, C.pale, 1, [4, 4]); });
      T.trait(P, 0, 0, 42, 3.5, C.gris, 1.4, [5, 5]); T.trace(P, R, 0, 39, 500, C.encre, 2.6); T.trait(P, 33, 3, 39, 3, C.rose, 4); T.trait(P, 9, 1, 15, 1, C.bleu, 4);
      T.rond(P, B, R(B), 7, C.ocre, '#fff');
      var nu = N / B, m = '', e = Math.abs(nu - Math.round(nu)) < 0.02;
      if (e) m = Math.round(nu) === 1 ? 'Une rangée pleine, exactement.' : Math.round(nu) + ' rangées pleines, exactement.'; else if (Math.abs(nu - 1 / 3) < 0.005) m = 'Un siège sur trois est occupé. <b>Rien, dans ce dessin, n\'explique la marche.</b>'; else m = nu < 1 ? 'La première rangée n\'est même pas pleine.' : 'Une rangée est en partie vide.';
      info.innerHTML = k + ' sièges par rangée. Remplissage <span class="sym"><i>ν</i></span> = <b>' + nf(nu, 2) + '</b>, résistance <b>' + nf(R(B), 2) + '</b> <span class="sym"><i>h</i>/<i>e</i>²</span>.<br>' + m;
    }
    var sl = D.slider(ctl, 'champ magnétique (quanta de flux)', 3, 39, 1, B, function (x) { return nf(x, 0); }, function (x) { B = x; dessiner(); }), bt = T.boutons(ctl), inp = ctl.querySelector('input');
    [[6, '<span class="sym"><i>ν</i></span> = 2'], [12, '<span class="sym"><i>ν</i></span> = 1'], [36, '<span class="sym"><i>ν</i></span> = ⅓']].forEach(function (q) { D.bouton(bt, q[1], function () { inp.value = q[0]; inp.dispatchEvent(new Event('input', { bubbles: true })); }); });
    dessiner(); T.suivre([S, P], dessiner);
  }

  /* ---------- tirage de Metropolis de |Ψ|² = Π r_ij^{2m} e^{−Σ r²/2} (× Π r_i² si trou) ; charge manquante = R_c²/2m − ⟨compte⟩, moyennée sur cinq cercles ---------- */
  function Danse(host) {
    var N = 40, m = 3, trou = false, X = [], Y = [], R, H, nH, man, nM, K = 24, d = T.duo(host), S = T.cadre(d[0], 1, [-1.18, 1.18, -1.18, 1.18], 'Positions de quarante électrons dans le liquide.', 330), P = T.cadre(d[1], 1, [-0.32, 2.7, -0.28, 2.1], 'Fréquence des distances entre deux électrons.', 330), info = T.infos(host, ['Électrons manquants autour du trou : <b>0,33</b> (moyenne de 00 000 tirages)', 'Trois tours de flèche. Les électrons s\'évitent <b>beaucoup</b>.']), ctl = T.commandes(host);
    T.etq(P, 'distance →', 2.66, -0.14, 'e', C.doux); T.etq(P, 'fréquence', 0.06, 1.98, 's', C.doux); T.etq(P, '1', -0.08, 1, 'e', C.doux); var eT = T.etq(S, 'trou', 0, 0.14, 'c', C.rose);
    function zero() { H = []; for (var k = 0; k < K; k++) H.push(0); nH = 0; man = 0; nM = 0; }
    function depart() { R = Math.sqrt(2 * Math.max(1, m) * N); for (var i = 0; i < N; i++) { var r = R * Math.sqrt((i + 0.5) / N), f = 2.39996 * i; X[i] = r * Math.cos(f); Y[i] = r * Math.sin(f); } for (i = 0; i < 150; i++) balaie(); zero(); }
    function balaie() {
      var i, j, x, y, l, a, b, e, g, st = 1.45 * Math.sqrt(Math.max(1, m));
      for (i = 0; i < N; i++) {
        if (!m) { var r = R * Math.sqrt(Math.random()), f = TAU * Math.random(); X[i] = r * Math.cos(f); Y[i] = r * Math.sin(f); continue; }
        x = X[i] + st * (2 * Math.random() - 1); y = Y[i] + st * (2 * Math.random() - 1); l = 1;
        for (j = 0; j < N; j++) if (j !== i) { a = x - X[j]; b = y - Y[j]; e = X[i] - X[j]; g = Y[i] - Y[j]; l *= (a * a + b * b) / (e * e + g * g); }
        l = Math.pow(l, m) * Math.exp(-(x * x + y * y - X[i] * X[i] - Y[i] * Y[i]) / 2); if (trou) l *= (x * x + y * y) / (X[i] * X[i] + Y[i] * Y[i]);
        if (Math.random() < l) { X[i] = x; Y[i] = y; }
      }
    }
    function mesure() {
      var i, j, k, c = 0, u = R * Math.sqrt(Math.PI / N); // u : distance moyenne entre voisins
      for (k = 0; k < 5; k++) { var q = (0.35 + 0.05 * k) * R; for (i = 0; i < N; i++) if (X[i] * X[i] + Y[i] * Y[i] < q * q) c++; c -= q * q / (R * R) * N; } man -= c / 5; nM++;
      for (i = 0; i < N; i++) if (X[i] * X[i] + Y[i] * Y[i] < 0.2 * R * R) { nH++; for (j = 0; j < N; j++) if (j !== i) { k = Math.floor(Math.hypot(X[i] - X[j], Y[i] - Y[j]) / u / 2.6 * K); if (k < K) H[k]++; } }
    }
    function dessiner() {
      T.effacer(S); T.effacer(P); var g = S.ctx, i, k, w = 2.6 / K;
      g.beginPath(); g.arc(S.px(0), S.py(0), S.W / 2.36, 0, TAU); g.fillStyle = '#EEF4F8'; g.fill();
      if (trou) { g.beginPath(); g.arc(S.px(0), S.py(0), 7, 0, TAU); g.strokeStyle = C.rose; g.lineWidth = 2.5; g.stroke(); } eT.voir(trou);
      for (i = 0; i < N; i++) T.rond(S, X[i] / R, Y[i] / R, 5, C.bleu, '#fff');
      g = P.ctx; for (k = 0; k < K; k++) { var v = nH ? H[k] / nH / (Math.PI * w * w * (2 * k + 1)) : 0; v = Math.min(v, 2); g.fillStyle = 'rgba(11,79,124,.55)'; g.fillRect(P.px(k * w) + 0.5, P.py(v), P.px(w) - P.px(0) - 1, P.py(0) - P.py(v)); }
      T.trait(P, 0, 0, 2.7, 0, C.gris, 1); T.trait(P, 0, 0, 0, 2.1, C.gris, 1); T.trait(P, 0, 1, 2.65, 1, C.ocre, 1.6, [5, 4]);
      info.innerHTML = trou ? 'Électrons manquants autour du trou : <b>' + (nM < 500 ? '…' : nf(man / nM, 2)) + '</b> <span style="color:#64748B">(' + (nM < 500 ? 'patience' : 'moyenne de ' + (100 * Math.floor(nM / 100)).toLocaleString('fr-FR') + ' tirages') + ')</span>' : m === 0 ? 'Une foule sans règle : toutes les distances sont permises.' : m === 1 ? 'La rangée pleine : un tour de flèche. Les électrons s\'évitent.' : 'Trois tours de flèche. Les électrons s\'évitent <b>beaucoup</b>.';
    }
    T.choix(T.boutons(ctl), [[0, 'Foule sans règle'], [1, '<span class="sym"><i>m</i></span> = 1'], [3, '<span class="sym"><i>m</i></span> = 3']], 3, function (x) { m = x; if (!m) trou = false; bT.disabled = !m; bT.textContent = trou ? 'Reboucher' : 'Percer un trou'; depart(); dessiner(); });
    var bt = T.boutons(ctl), bT = D.bouton(bt, 'Percer un trou', function () { trou = !trou; bT.textContent = trou ? 'Reboucher' : 'Percer un trou'; depart(); if (!an.anime) avance(); dessiner(); });
    function avance() { for (var i = 0; i < 3000; i++) { balaie(); mesure(); } }
    var vus = 0, an = T.animer(host, function () { var t = performance.now(), n = 0; while (n < 400 && performance.now() - t < 7) { balaie(); mesure(); n++; } if (++vus % 5 === 0) dessiner(); }, bt);
    depart(); if (!an.anime) avance(); dessiner(); T.suivre([S, P], dessiner);
  }

  /* ---------- chaises en anneau : un électron saute d'un siège si l'énergie de répulsion (en 1/distance) ne monte presque pas ---------- */
  function Chaises(host) {
    var L, E, A, hor = 0, S = T.cadre(host, 0.86, [-1.55, 1.55, -1.333, 1.333], 'Anneau de sièges, un sur trois occupé par un électron.', 430), info = T.infos(host, 'Un siège sur trois est occupé. Tout est régulier. <b>Cliquez sur un électron</b> pour le retirer.'), ctl = T.commandes(host);
    function neuf() { L = 33; E = []; A = []; for (var i = 0; i < 11; i++) { E.push(3 * i); A.push(3 * i); } }
    function vide(i) { var n = E.length; return ((E[(i + 1) % n] - E[i] + L) % L || L) - 3; } // sièges vides en trop après l'électron i
    function U(i, x) { var u = 0, j, h; for (j = 0; j < E.length; j++) if (j !== i) { h = Math.abs(E[j] - x) % L; h = Math.min(h, L - h); u += h ? 1 / h : 1e3; } return u; } // répulsion en 1/distance
    function saute() { var i = Math.floor(E.length * Math.random()), x = (E[i] + (Math.random() < 0.5 ? 1 : L - 1)) % L, d = U(i, x) - U(i, E[i]); if (d <= 0 || Math.random() < Math.exp(-d / 0.005)) E[i] = x; }
    function pt(s, r) { var a = Math.PI / 2 - TAU * s / L; return [r * Math.cos(a), r * Math.sin(a)]; }
    function dessiner() {
      T.effacer(S); var i, j, p, q, n = E.length, tot = 0, g = S.ctx, r = Math.min(9, 0.034 * S.W);
      for (i = 0; i < L; i++) { p = pt(i, 1); T.rond(S, p[0], p[1], r, '#fff', '#B6C2D0'); }
      for (i = 0; i < n; i++) { var v = vide(i); if (v > 0) { tot += v; for (j = 0; j < v; j++) { var s = E[i] + (v + 3) / 2 + (j - (v - 1) / 2) * 1.0; p = pt(s, 1.17); q = pt(s, 1.07); T.fleche(S, p[0], p[1], q[0], q[1], C.rose, 3, 9); p = pt(s, 1.29); g.fillStyle = C.rose; g.font = '600 15px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('⅓', S.px(p[0]), S.py(p[1])); } } p = pt(A[i], 1); T.rond(S, p[0], p[1], r * 1.02, C.bleu, '#fff'); }
      eC.texte('<b>' + n + '</b> électrons<br><b>' + L + '</b> sièges');
      info.innerHTML = tot ? '<b>' + tot + '</b> défaut' + (tot > 1 ? 's' : '') + '. Charge manquante : ' + tot + ' × ⅓ = <b>' + (tot % 3 ? tot + '/3' : tot / 3) + '</b> électron' + (tot > 5 ? 's' : '') + '.' : 'Un siège sur trois est occupé. Tout est régulier. <b>Cliquez sur un électron</b> pour le retirer.';
    }
    var eC = T.etq(S, '', 0, 0, 'c', C.encre); eC.e.style.textAlign = 'center';
    function pas(dt) { hor += dt; while (hor > 0.012) { hor -= 0.012; saute(); } for (var i = 0; i < E.length; i++) { var e = ((E[i] - A[i]) % L + 1.5 * L) % L - L / 2; A[i] += e * Math.min(1, 12 * dt); } dessiner(); }
    function retire(k) { if (E.length < 9) neuf(); else { E.splice(k, 1); A.splice(k, 1); } fige(); }
    function fige() { if (!an.anime) { for (var i = 0; i < 4000; i++) saute(); A = E.slice(); } dessiner(); }
    S.cv.style.cursor = 'pointer'; S.cv.addEventListener('click', function (ev) { var b = S.cv.getBoundingClientRect(), x = S.ix(ev.clientX - b.left), y = S.iy(ev.clientY - b.top), k = -1, m = 0.16; for (var i = 0; i < E.length; i++) { var p = pt(A[i], 1), h = Math.hypot(x - p[0], y - p[1]); if (h < m) { m = h; k = i; } } if (k >= 0) retire(k); });
    var bt = T.boutons(ctl); D.bouton(bt, 'Retirer un électron', function () { retire(Math.floor(E.length * Math.random())); });
    D.bouton(bt, 'Ajouter un siège', function () { if (L > 41) neuf(); else { var c = Math.floor(L * Math.random()); for (var i = 0; i < E.length; i++) if (E[i] >= c) { E[i]++; A[i]++; } L++; } fige(); });
    var bt2 = T.boutons(ctl); D.bouton(bt2, 'Recommencer', function () { neuf(); dessiner(); }); neuf(); var an = T.animer(host, pas, bt2); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- interféromètre : intensité 1 + cos(2π(φ − n/3)) ; n trous dans l'îlot ---------- */
  function Franges(host) {
    var n = 0, t = 0, tr = [], ph = 0, V = 0.32, d = T.duo(host), S = T.cadre(d[0], 1, [-1.3, 1.3, -1.3, 1.3], 'Un courant fait le tour d\'un îlot de liquide.', 330), P = T.cadre(d[1], 1, [-0.5, 10.3, -0.45, 2.7], 'Courant transmis au cours du temps.', 330), info = T.infos(host, 'Trois trous valent un électron : l\'îlot en compte un de moins, et les franges <b>sont revenues</b>.'), ctl = T.commandes(host), POS = [[-0.3, 0.12], [0.32, 0.28], [0.05, -0.36]];
    T.etq(P, 'courant transmis', 0.2, 2.52, 's', C.doux); T.etq(P, 'champ →', 10.2, -0.22, 'e', C.doux);
    function I(x, k) { return 1 + Math.cos(TAU * (V * x - k / 3)); }
    function dessiner() {
      T.effacer(S); T.effacer(P); var g = S.ctx, i, a; g.beginPath(); g.arc(S.px(0), S.py(0), 0.85 * S.W / 2.6, 0, TAU); g.fillStyle = '#E3EEF4'; g.fill(); g.strokeStyle = C.bleu; g.lineWidth = 3; g.stroke();
      for (i = 0; i < 3; i++) { a = -(1.6 * t + i * TAU / 3); T.fleche(S, 0.85 * Math.cos(a + 0.18), 0.85 * Math.sin(a + 0.18), 0.85 * Math.cos(a), 0.85 * Math.sin(a), C.bleu, 4, 12); }
      for (i = 0; i < n; i++) { T.rond(S, POS[i][0], POS[i][1], 9, '#fff', C.rose); }
      a = -TAU * n / 3; T.trait(S, 0.98, -1.02, 0.98, -0.78, '#D5DCE5', 2); T.fleche(S, 0.98, -1.02, 0.98 + 0.24 * Math.sin(-a), -1.02 + 0.24 * Math.cos(a), C.rose, 3.4, 9);
      T.trait(P, 0, 0, 10.2, 0, C.gris, 1); T.trait(P, 0, 0, 0, 2.6, C.gris, 1); T.trace(P, function (x) { return I(x, 0); }, 0, 10, 200, '#CBD5E1', 1.5, [4, 4]);
      if (tr.length > 1) T.courbe(P, tr.map(function (q) { return q[0]; }), tr.map(function (q) { return q[1]; }), C.bleu, 2.6);
      info.innerHTML = n === 0 ? (vu ? 'Trois trous valent un électron : l\'îlot en compte un de moins, et les franges <b>sont revenues</b>.' : 'Aucun trou dans l\'îlot. Les franges défilent régulièrement.') : '<b>' + n + '</b> trou' + (n > 1 ? 's' : '') + ' dans l\'îlot : la flèche a <b>' + n + '/3</b> de tour de retard.';
    }
    var vu = false; function pas(dt) { t += dt; var x = tr.length ? tr[tr.length - 1][0] + 0.75 * dt : 0; if (x > 10) { tr = []; x = 0; } tr.push([x, I(x, n)]); dessiner(); }
    var bt = T.boutons(ctl); D.bouton(bt, 'Faire entrer un trou', function () { n = (n + 1) % 3; vu = vu || n === 0; if (!an.anime) fige(); dessiner(); });
    function fige() { tr = []; for (var x = 0; x <= 10; x += 0.05) tr.push([x, I(x, n)]); }
    var an = T.animer(host, pas, bt); if (!an.anime) fige(); dessiner(); T.suivre([S, P], dessiner);
  }

  T.poser({ 'tq-hall': Hall, 'tq-danse': Danse, 'tq-chaises': Chaises, 'tq-franges': Franges });
})();
