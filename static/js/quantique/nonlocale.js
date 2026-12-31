/* Limites de la non-localité (physique/quantique/nonlocale). Nécessite outils.js.
   nl-chsh, nl-disque, nl-corr, nl-losange, nl-pr, nl-devine, nl-ci */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, Q = window.Qu;
  if (!Q) return;
  var C = T.C, nf = D.nf, b = Q.b, TAU = D.TAU, R2 = Math.SQRT2;
  function sg(x) { return x < 0 ? '−' + nf(-x, 2) : nf(x, 2); }
  function pm(x) { return x > 0 ? '+1' : '−1'; }

  /* tirage d'une paire : m = 0 disques, 1 photons, 2 boîte PR ; x, y = réglages (0 ou 1), t = angle entre les réglages */
  function tirer(m, x, y, a, be) {
    var A = Math.random() < 0.5 ? 1 : -1, th = a - be;
    if (m === 0) { var l = TAU * Math.random(); return [Math.cos(l - a) >= 0 ? 1 : -1, Math.cos(l - be) >= 0 ? -1 : 1]; }
    if (m === 1) return [A, Math.random() < (1 - Math.cos(th)) / 2 ? A : -A];
    return [A, x && y ? A : -A];
  }

  /* ---------- l'expérience CHSH ---------- */
  function Chsh(host) {
    var m = 1, a = [0, Math.PI / 2], be = [Math.PI / 4, -Math.PI / 4], n, som, der = null, vol = 1, acc = 0;
    var S = T.cadre(host, 0.36, [-3.2, 3.2, -1.15, 1.15], 'Une source envoie une paire de particules à Alice et à Bob, qui choisissent chacun un réglage au hasard.', 640), tab = D.el('div'), S2 = T.cadre(host, 0.15, [-0.12, 4.12, -0.5, 0.72], 'La valeur de S mesurée, comparée aux trois plafonds 2, 2,83 et 4.', 560), info = T.infos(host, 'Après 00000 paires, |<i>S</i>| = <b>0,00</b>. Les photons dépassent le plafond classique.'), ctl = T.commandes(host);
    host.insertBefore(tab, S2.wrap); T.etq(S, 'Alice', -2.25, 1, null, C.rose); T.etq(S, 'Bob', 2.25, 1, null, C.bleu); var eA = T.etq(S, '', -1.15, -0.75, null, C.rose), eB = T.etq(S, '', 1.15, -0.75, null, C.bleu);
    T.etq(S2, '2', 2, -0.32, null, C.encre); T.etq(S2, '2√2', 2 * R2, -0.32, null, C.violet); T.etq(S2, '4', 4, -0.32, null, C.rouge);
    function raz() { n = [0, 0, 0, 0]; som = [0, 0, 0, 0]; der = null; vol = 1; }
    function un() { var x = Math.random() < 0.5 ? 0 : 1, y = Math.random() < 0.5 ? 0 : 1, r = tirer(m, x, y, a[x], be[y]); n[2 * x + y]++; som[2 * x + y] += r[0] * r[1]; der = [x, y, r[0], r[1]]; }
    function E(k) { return n[k] ? som[k] / n[k] : 0; }
    function cadran(X, ang, coul, res, i) {
      Q.cercle(S, X, 0, 0.72, '#fff', '#CBD5E1', 1.6); ang.forEach(function (t, k) { var on = der && i === k, c = Math.cos(t), s = Math.sin(t); T.trait(S, X - 0.72 * c, -0.72 * s, X + 0.72 * c, 0.72 * s, on ? coul : '#DCE4EC', on ? 4 : 2); });
      if (der && vol >= 1) { Q.cercle(S, X, 0, 0.27, res > 0 ? coul : '#fff', coul, 2); Q.mot(S, pm(res), X, -0.01, S.W * 0.024, res > 0 ? '#fff' : coul, true); }
    }
    function dessiner() {
      T.effacer(S); T.effacer(S2); cadran(-2.25, a, C.rose, der && der[2], der && der[0]); cadran(2.25, be, C.bleu, der && der[3], der && der[1]);
      T.trait(S, -1.45, 0, 1.45, 0, '#E2E8F0', 1.4, [3, 5]); Q.boite(S, -0.3, -0.22, 0.3, 0.22, 6, '#F1F5F9', '#94A3B8', 1.5); Q.mot(S, 'source', 0, 0, S.W * 0.02, C.encre);
      if (der && vol < 1) { T.rond(S, -0.3 - 1.15 * vol, 0, 6, C.violet, '#fff'); T.rond(S, 0.3 + 1.15 * vol, 0, 6, C.violet, '#fff'); }
      eA.texte(der ? 'réglage ' + Q.s('<i>a</i>' + (der[0] ? '′' : '')) : ''); eB.texte(der ? 'réglage ' + Q.s('<i>b</i>' + (der[1] ? '′' : '')) : '');
      var s = E(0) + E(1) + E(2) - E(3), N = n[0] + n[1] + n[2] + n[3], q = Math.abs(s), nom = ['(<i>a</i>, <i>b</i>)', '(<i>a</i>, <i>b</i>′)', '(<i>a</i>′, <i>b</i>)', '(<i>a</i>′, <i>b</i>′)'];
      tab.innerHTML = '<table class="q-tab"><tr>' + nom.map(function (x) { return '<th>' + Q.s(x) + '</th>'; }).join('') + '</tr><tr>' + nom.map(function (x, k) { return '<td>' + (n[k] ? sg(E(k)) : '…') + '</td>'; }).join('') + '</tr></table>';
      Q.rect(S2, 0, 0, 4, 0.34, '#EEF2F6'); Q.rect(S2, 0, 0, Math.min(4, q), 0.34, q > 2.02 ? C.violet : C.vert); [[2, C.encre], [2 * R2, C.violet], [4, C.rouge]].forEach(function (o) { T.trait(S2, o[0], -0.1, o[0], 0.5, o[1], 2); });
      info.innerHTML = 'Après ' + N + ' paires, |<i>S</i>| = ' + b(nf(q, 2)) + '. ' + (N < 400 ? 'Il en faut davantage pour conclure.' : m === 0 ? 'Les disques butent sur 2.' : m === 1 ? 'Les photons dépassent le plafond classique.' : 'La boîte imaginaire atteint le maximum.');
    }
    T.choix(T.boutons(ctl), [[0, 'Disques bicolores'], [1, 'Particules intriquées'], [2, 'Boîte PR (imaginaire)']], m, function (x) { m = x; raz(); dessiner(); });
    var bs = T.boutons(ctl); D.bouton(bs, 'Une paire', function () { an.marche(false); un(); vol = T.calme ? 1 : 0; an2.marche(true); dessiner(); });
    D.bouton(bs, '+ 1 000 paires', function () { for (var k = 0; k < 1000; k++) un(); vol = 1; dessiner(); });
    var an = T.animer(host, function (dt) { acc += dt * 60; while (acc > 1) { un(); acc--; } vol = 1; dessiner(); if (n[0] + n[1] + n[2] + n[3] > 20000) raz(); }, bs, false), an2 = T.animer(host, function (dt) { vol += 1.4 * dt; if (vol >= 1) { vol = 1; an2.marche(false); } dessiner(); }, null, false);
    raz(); dessiner(); T.suivre([S, S2], dessiner);
  }

  /* ---------- deux disques bicolores ---------- */
  function Disque(host) {
    var th = 60 * Math.PI / 180, l = 0.6, S = T.cadre(host, 0.4, [-3.3, 3.3, -1.32, 1.32], 'Deux disques peints en deux couleurs opposées, vus à travers un petit trou. À droite, le cercle de toutes les orientations possibles.', 640), info = T.infos(host, 'Alice voit <b>rouge</b>, Bob voit <b>rouge</b>. Les couleurs sont identiques pour <b>00 %</b> des orientations, d\'où <i>E</i> = <b>−0,00</b>.'), ctl = T.commandes(host), RO = '#D1495B', VE = '#3A9A6B';
    T.etq(S, 'Alice', -2.2, 1.2, null, C.rose); T.etq(S, 'Bob', 0, 1.2, null, C.bleu); T.etq(S, 'orientations', 2.2, 1.2, null, C.doux);
    function demi(x, r, t, c) { var g = S.ctx, X = S.px(x), Y = S.py(0), P = Math.abs(S.px(x + r) - X); g.beginPath(); g.arc(X, Y, P, -t - TAU / 4, -t + TAU / 4); g.closePath(); g.fillStyle = c; g.fill(); }
    function vu(x, ori, trou) { demi(x, 0.86, ori, RO); demi(x, 0.86, ori + Math.PI, VE); Q.cercle(S, x, 0, 0.92, 'rgba(255,255,255,.72)', '#94A3B8', 2); var px = x + 0.6 * Math.cos(trou), py = 0.6 * Math.sin(trou), r = Math.cos(ori - trou) >= 0; Q.cercle(S, px, py, 0.17, r ? RO : VE, C.encre, 2); return r; }
    function arc(x, r, t0, t1, c, ep) { var g = S.ctx; g.beginPath(); g.arc(S.px(x), S.py(0), Math.abs(S.px(x + r) - S.px(x)), -t1, -t0); g.strokeStyle = c; g.lineWidth = ep; g.stroke(); }
    function dessiner() {
      T.effacer(S); var A = vu(-2.2, l, Math.PI / 2), B = vu(0, l + Math.PI, Math.PI / 2 - th), e = S.W * 0.032;
      arc(2.2, 0.8, 0, TAU, '#E2E8F0', e); if (th > 0.005) { arc(2.2, 0.8, -th, 0, C.violet, e); arc(2.2, 0.8, Math.PI - th, Math.PI, C.violet, e); }
      T.fleche(S, 2.2, 0, 2.2 + 0.62 * Math.cos(l), 0.62 * Math.sin(l), C.encre, 2.4); Q.mot(S, 'identiques', 2.2, -1.14, S.W * 0.021, C.violet, true);
      function c(r) { return '<b style="color:' + (r ? RO : VE) + '">' + (r ? 'rouge' : 'vert') + '</b>'; } var f = th / Math.PI;
      info.innerHTML = 'Alice voit ' + c(A) + ', Bob voit ' + c(B) + '. Les couleurs sont identiques pour ' + b(Q.pct(f)) + ' des orientations, d\'où <i>E</i> = ' + b(sg(-1 + 2 * f)) + '.';
    }
    D.slider(ctl, 'angle entre les deux trous', 0, 180, 5, 60, function (x) { return x + '°'; }, function (x) { th = x * Math.PI / 180; dessiner(); });
    var bs = T.boutons(ctl); D.bouton(bs, 'Une nouvelle paire', function () { l = TAU * Math.random(); dessiner(); }); T.animer(host, function (dt) { l = (l + 0.8 * dt) % TAU; dessiner(); }, bs, false); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- corrélations et |S| en fonction de l'angle ---------- */
  function Corr(host) {
    var th = 45, d = T.duo(host), S = T.cadre(d[0], 0.78, [-24, 188, -1.38, 1.3], 'La corrélation en fonction de l\'angle : une droite pour les disques, un cosinus pour les particules intriquées.'), S2 = T.cadre(d[1], 0.78, [-24, 188, -0.42, 3.3], 'La valeur absolue de S en fonction de l\'angle, avec le plafond classique 2.'), info = T.infos(host, 'À 180°, disques : <i>E</i> = <b>−0,00</b> et |<i>S</i>| = <b>0,00</b>. Particules : <i>E</i> = <b>−0,00</b> et |<i>S</i>| = <b>0,00</b>.'), ctl = T.commandes(host);
    function Ec(t) { t = ((t % 360) + 360) % 360; if (t > 180) t = 360 - t; return -1 + t / 90; } function Eq(t) { return -Math.cos(t * Math.PI / 180); }
    function s(E, t) { return Math.abs(3 * E(t) - E(3 * t)); }
    T.etq(S, 'corrélation ' + Q.s('<i>E</i>'), 6, 1.2, 's', C.encre); T.etq(S2, '|' + Q.s('<i>S</i>') + '|', 6, 3.15, 's', C.encre); T.etq(S, 'disques', 128, 0.12, null, C.vert); T.etq(S, 'particules', 74, 0.62, null, C.violet); [[S, 0], [S2, 0]].forEach(function (o) { [90, 180].forEach(function (x) { T.etq(o[0], x + '°', x, o[0] === S ? -1.27 : -0.2, null, C.doux); }); });
    [1, -1].forEach(function (y) { T.etq(S, y > 0 ? '+1' : '−1', -5, y, 'e', C.doux); }); T.etq(S2, '2', -5, 2, 'e', C.rouge);
    function dessiner() {
      T.effacer(S); T.effacer(S2); T.trait(S, 0, 0, 180, 0, '#CBD5E1', 1.2); T.trait(S, 0, -1.05, 0, 1.05, '#94A3B8', 1.3); T.trait(S, 90, -1.05, 90, 1.05, '#EEF2F6', 1.2); T.trace(S, Ec, 0, 180, 2, C.vert, 2.6); T.trace(S, Eq, 0, 180, 90, C.violet, 2.6);
      Q.rect(S2, 0, 2, 180, 3, '#F7F4FB'); T.trait(S2, 0, 0, 180, 0, '#94A3B8', 1.3); T.trait(S2, 0, 0, 0, 3, '#94A3B8', 1.3); T.trait(S2, 0, 2, 180, 2, C.rouge, 1.6, [6, 4]); T.trace(S2, function (t) { return s(Ec, t); }, 0, 180, 180, C.vert, 2.6); T.trace(S2, function (t) { return s(Eq, t); }, 0, 180, 180, C.violet, 2.6);
      [[S, Ec(th), C.vert], [S, Eq(th), C.violet], [S2, s(Ec, th), C.vert], [S2, s(Eq, th), C.violet]].forEach(function (o, k) { if (!(k % 2)) T.trait(o[0], th, k ? 0 : -1.05, th, k ? 3 : 1.05, 'rgba(71,85,105,.35)', 1.2); }); [[S, Ec(th), C.vert], [S, Eq(th), C.violet], [S2, s(Ec, th), C.vert], [S2, s(Eq, th), C.violet]].forEach(function (o) { T.rond(o[0], th, o[1], 5.5, o[2], '#fff'); });
      info.innerHTML = 'À ' + th + '°, disques : <i>E</i> = ' + b(sg(Ec(th))) + ' et |<i>S</i>| = ' + b(nf(s(Ec, th), 2)) + '. Particules : <i>E</i> = ' + b(sg(Eq(th))) + ' et |<i>S</i>| = ' + b(nf(s(Eq, th), 2)) + '.';
    }
    var sl = D.slider(ctl, 'angle ' + Q.s('<i>θ</i>'), 0, 180, 1, th, function (x) { return x + '°'; }, function (x) { th = x; dessiner(); }); [S, S2].forEach(function (Z) { function f(x) { th = Math.round(D.clamp(x, 0, 180)); sl.set(th); dessiner(); } T.glisser(Z, f, f); }); dessiner(); T.suivre([S, S2], dessiner);
  }

  /* ---------- le losange de Tsirelson ---------- */
  function Losange(host) {
    var be = 40, S = T.cadre(host, 0.62, [-2.9, 2.9, -1.35, 2.25], 'Les deux réglages de Bob, leur somme et leur différence, qui sont les diagonales d\'un losange.', 560), S2 = T.cadre(host, 0.15, [-0.12, 4.12, -0.5, 0.72], 'La somme des deux diagonales, comparée aux plafonds 2 et 2,83.', 520), info = T.infos(host, 'Somme : <b>0,00</b>. Différence : <b>0,00</b>. Total : |<i>S</i>| = <b>0,00</b>, le maximum. Les deux diagonales sont égales.'), ctl = T.commandes(host);
    var e1 = T.etq(S, Q.s('<i>b</i>'), 0, 0, null, C.bleu), e2 = T.etq(S, Q.s('<i>b</i>′'), 0, 0, null, C.bleu), e3 = T.etq(S, Q.s('<i>b</i> + <i>b</i>′'), 0, 0, null, C.violet), e4 = T.etq(S, Q.s('<i>b</i> − <i>b</i>′'), 0, 0, null, C.ocre);
    T.etq(S2, '2', 2, -0.32, null, C.encre); T.etq(S2, '2√2', 2 * R2, -0.32, null, C.violet);
    function dessiner() {
      T.effacer(S); T.effacer(S2); var h = be * Math.PI / 360, x = Math.sin(h), y = Math.cos(h), p = 2 * y, q = 2 * x; Q.cercle(S, 0, 0, 1, '#F8FAFC', '#CBD5E1', 1.4);
      T.trait(S, -x, y, 0, 2 * y, '#9DB7CC', 1.4, [4, 4]); T.trait(S, x, y, 0, 2 * y, '#9DB7CC', 1.4, [4, 4]);
      if (p > 0.02) T.fleche(S, 0, 0, 0, p, C.violet, 4, 12); if (q > 0.02) T.fleche(S, -x, y, x, y, C.ocre, 4, 12); T.fleche(S, 0, 0, x, y, C.bleu, 3, 10); T.fleche(S, 0, 0, -x, y, C.bleu, 3, 10);
      e1.pose(x + 0.2, y + 0.02); e2.pose(-x - 0.2, y + 0.02); e3.pose(0.42, p + 0.06); e4.pose(x + 0.72, y - 0.24); e4.voir(q > 0.25); e3.voir(p > 0.25);
      Q.rect(S2, 0, 0, 4, 0.34, '#EEF2F6'); Q.rect(S2, 0, 0, p, 0.34, C.violet); Q.rect(S2, p, 0, p + q, 0.34, C.ocre); T.trait(S2, 2, -0.1, 2, 0.5, C.encre, 2); T.trait(S2, 2 * R2, -0.1, 2 * R2, 0.5, C.violet, 2);
      info.innerHTML = 'Somme : ' + b(nf(p, 2)) + '. Différence : ' + b(nf(q, 2)) + '. Total : |<i>S</i>| = ' + b(nf(p + q, 2)) + (be === 90 ? ', le maximum. Les deux diagonales sont égales.' : be === 0 || be === 180 ? ', comme en classique.' : '.');
    }
    D.slider(ctl, 'angle entre les deux réglages de Bob', 0, 180, 1, be, function (x) { return x + '°'; }, function (x) { be = x; dessiner(); }); dessiner(); T.suivre([S, S2], dessiner);
  }

  /* ---------- la boîte PR ---------- */
  function Pr(host) {
    var x = 0, y = 0, r = null, n = [0, 0, 0, 0], un = [0, 0, 0, 0], S = T.cadre(host, 0.38, [-3.2, 3.2, -1.22, 1.22], 'Une boîte à deux entrées et deux sorties. Les sorties diffèrent seulement si les deux entrées valent 1.', 620), info = T.infos(host, 'Entrées 1 et 1 : les sorties sont toujours <b>différentes</b>.<br>Alice a reçu un « 1 » dans <b>00 %</b> des cas quand Bob entre 0, <b>00 %</b> quand il entre 1.'), ctl = T.commandes(host);
    T.etq(S, 'Alice', -2.75, 0, null, C.rose); T.etq(S, 'Bob', 2.75, 0, null, C.bleu); T.etq(S, 'entrée ' + Q.s('<i>x</i>'), -1.9, 1.05, null, C.doux); T.etq(S, 'entrée ' + Q.s('<i>y</i>'), 1.9, 1.05, null, C.doux); T.etq(S, 'sortie ' + Q.s('<i>a</i>'), -1.9, -1.08, null, C.doux); T.etq(S, 'sortie ' + Q.s('<i>b</i>'), 1.9, -1.08, null, C.doux);
    function tir(X, Y) { var a = Math.random() < 0.5 ? 0 : 1; n[2 * X + Y]++; un[2 * X + Y] += a; return [a, a ^ (X & Y)]; }
    function dessiner() {
      T.effacer(S); Q.boite(S, -1.15, -0.62, 1.15, 0.62, 12, '#F1ECF8', C.violet, 2); Q.mot(S, r ? (r[0] === r[1] ? 'sorties égales' : 'sorties différentes') : 'a ⊕ b = x · y', 0, 0, S.W * 0.03, C.violet, true); var t = S.W * 0.045;
      [[-1.9, 0.55, x, C.rose], [1.9, 0.55, y, C.bleu]].forEach(function (o) { Q.cercle(S, o[0], o[1], 0.3, '#fff', o[3], 2.4); Q.mot(S, o[2], o[0], o[1], t, o[3], true); T.fleche(S, o[0] < 0 ? -1.6 : 1.6, o[1] - 0.12, o[0] < 0 ? -1.18 : 1.18, 0.3, o[3], 2, 8); });
      [[-1.9, 0, C.rose], [1.9, 1, C.bleu]].forEach(function (o) { Q.cercle(S, o[0], -0.55, 0.3, r ? o[2] : '#F8FAFC', o[2], 2.4); Q.mot(S, r ? r[o[1]] : '?', o[0], -0.55, t, r ? '#fff' : o[2], true); T.fleche(S, o[0] < 0 ? -1.18 : 1.18, -0.3, o[0] < 0 ? -1.58 : 1.58, -0.44, o[2], 2, 8); });
      function f(Y) { var N = n[Y] + n[2 + Y]; return N ? b(Q.pct((un[Y] + un[2 + Y]) / N)) : b('…'); }
      info.innerHTML = 'Entrées ' + x + ' et ' + y + ' : les sorties sont toujours ' + b(x && y ? 'différentes' : 'identiques') + '.<br>Alice a reçu un « 1 » dans ' + f(0) + ' des cas quand Bob entre 0, ' + f(1) + ' quand il entre 1.';
    }
    var g = T.boutons(ctl); D.bouton(g, 'Changer l\'entrée d\'Alice', function () { x = 1 - x; r = null; dessiner(); }); D.bouton(g, 'Changer l\'entrée de Bob', function () { y = 1 - y; r = null; dessiner(); });
    var h = T.boutons(ctl); D.bouton(h, 'Appuyer', function () { r = tir(x, y); dessiner(); }); D.bouton(h, '1 000 essais, entrées au hasard', function () { for (var k = 0; k < 1000; k++) { x = Math.random() < 0.5 ? 0 : 1; y = Math.random() < 0.5 ? 0 : 1; r = tir(x, y); } dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- deux bits dans un seul ---------- */
  function Devine(host) {
    var m = 1, st, tot, der, S = T.cadre(host, 0.5, [-3.3, 3.3, -1.65, 1.65], 'Alice a deux bits et n\'en envoie qu\'un. Bob choisit lequel il veut connaître et donne sa réponse.', 640), info = T.infos(host, 'Quand Bob veut ' + Q.s('<i>x</i><sub>0</sub>') + ' : <b>100 %</b> de réussite. Quand il veut ' + Q.s('<i>x</i><sub>1</sub>') + ' : <b>100 %</b>. En moyenne : <b>100 %</b>.'), ctl = T.commandes(host);
    var x = function (k) { return Q.s('<i>x</i><sub>' + k + '</sub>'); }; T.etq(S, 'Alice', -2.3, 1.5, null, C.rose); T.etq(S, 'Bob', 2.3, 1.5, null, C.bleu); T.etq(S, x(0), -2.7, 1.12, null, C.rose); T.etq(S, x(1), -1.9, 1.12, null, C.rose); T.etq(S, 'un seul bit envoyé', 0, 0.98, null, C.encre); T.etq(S, 'boîte partagée', 0, -1.4, null, C.violet); var eq = T.etq(S, '', 2.3, 1.05, null, C.bleu), er = T.etq(S, '', 2.3, 0, null, C.bleu);
    function raz() { st = [0, 0]; tot = [0, 0]; der = null; }
    function un() { var X0 = Math.random() < 0.5 ? 0 : 1, X1 = Math.random() < 0.5 ? 0 : 1, k = Math.random() < 0.5 ? 0 : 1, X = X0 ^ X1, w = X & k, p = m === 0 ? (w ? 0 : 1) : m === 1 ? (1 + 1 / R2) / 2 : 1, a = m === 0 ? 0 : Math.random() < 0.5 ? 0 : 1, B = Math.random() < p ? a ^ w : a ^ w ^ 1, M = X0 ^ a, g = M ^ B; tot[k]++; if (g === (k ? X1 : X0)) st[k]++; der = [X0, X1, k, X, a, M, B, g]; }
    function bit(X, Y, v, coul, plein, r) { Q.boite(S, X - (r || 0.28), Y - (r || 0.28), X + (r || 0.28), Y + (r || 0.28), 6, plein ? coul : '#fff', coul, 2.2); Q.mot(S, v, X, Y - 0.01, S.W * 0.04 * (r ? r / 0.28 : 1), plein ? '#fff' : coul, true); }
    function dessiner() {
      T.effacer(S); var d = der || ['?', '?', 0, '', '', '?', '', '?'], ok = der && d[7] === d[d[2]]; bit(-2.7, 0.7, d[0], C.rose, der && d[2] === 0); bit(-1.9, 0.7, d[1], C.rose, der && d[2] === 1);
      T.fleche(S, -1.45, 0.6, 1.45, 0.6, C.encre, 2.4, 10); bit(0, 0.6, d[5], C.encre, true, 0.24); Q.boite(S, -1.5, -1.2, 1.5, -0.62, 10, '#F1ECF8', C.violet, 1.8);
      if (der) { Q.mot(S, (S.W < 440 ? d[3] + ' → ' + d[4] : 'entrée ' + d[3] + ', sortie ' + d[4]), -0.78, -0.91, S.W * 0.0215, C.rose); Q.mot(S, (S.W < 440 ? d[2] + ' → ' + d[6] : 'entrée ' + d[2] + ', sortie ' + d[6]), 0.78, -0.91, S.W * 0.0215, C.bleu); } T.trait(S, 0, -1.2, 0, -0.62, '#C9BEDF', 1.4); T.trait(S, -2.3, 0.36, -1.5, -0.8, '#E3C3D3', 1.6, [4, 4]); T.trait(S, 2.3, -0.75, 1.5, -0.85, '#BCD0DF', 1.6, [4, 4]);
      bit(2.3, -0.5, d[7], der ? (ok ? C.vert : C.rouge) : C.bleu, !!der); if (der) Q.mot(S, ok ? '✓' : '✗', 2.85, -0.5, S.W * 0.045, ok ? C.vert : C.rouge, true); eq.texte(der ? 'je veux ' + x(d[2]) : 'lequel ?'); er.texte('sa réponse');
      function f(k) { return tot[k] ? b(Q.pct(st[k] / tot[k])) : b('…'); } var N = tot[0] + tot[1];
      info.innerHTML = 'Quand Bob veut ' + x(0) + ' : ' + f(0) + ' de réussite. Quand il veut ' + x(1) + ' : ' + f(1) + '. En moyenne : ' + (N ? b(Q.pct((st[0] + st[1]) / N)) : b('…')) + '.';
    }
    T.choix(T.boutons(ctl), [[0, 'Sans rien de quantique'], [1, 'Avec une paire intriquée'], [2, 'Avec une boîte PR']], m, function (v) { m = v; raz(); dessiner(); });
    var g = T.boutons(ctl); D.bouton(g, 'Jouer une fois', function () { un(); dessiner(); }); D.bouton(g, 'Jouer 1 000 fois', function () { for (var k = 0; k < 1000; k++) un(); dessiner(); }); raz(); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- information totale en fonction du nombre d'étages ---------- */
  function Ci(host) {
    var s = 2 * R2, N = 24, S = T.cadre(host, 0.52, [-2.4, 25, -0.32, 3.42], 'L\'information totale que Bob peut extraire, en fonction du nombre d\'étages de la pyramide.', 600), info = T.infos(host, 'Pour <i>S</i> = 0,00, l\'information totale <b>dépasse 1 bit</b> à partir de 00 étages, soit 00 000 000 bits chez Alice.'), ctl = T.commandes(host);
    T.etq(S, 'bits que Bob peut apprendre', 0, 3.24, 's', C.encre); T.etq(S, 'étages de la pyramide', 24.6, -0.2, 'e', C.doux); T.etq(S, 'le bit envoyé', 24.4, 1.13, 'e', C.rouge); [1, 2, 3].forEach(function (y) { T.etq(S, y, -0.6, y, 'e', C.doux); });
    function I(n) { var e = Math.pow(s / 4, n), z; if (e > 1 - 1e-12) return Math.pow(2, n); if (e < 1e-3) z = e * e / (2 * Math.LN2); else { var p = (1 + e) / 2; z = 1 + p * Math.log2(p) + (1 - p) * Math.log2(1 - p); } return Math.pow(2, n) * z; }
    function dessiner() {
      T.effacer(S); Q.rect(S, 0, 1, 24.6, 3, '#FDF4F3'); T.trait(S, 0, 0, 24.6, 0, '#94A3B8', 1.3); T.trait(S, 0, 0, 0, 3, '#94A3B8', 1.3); T.trait(S, 0, 1, 24.6, 1, C.rouge, 1.8, [6, 4]); var k, pr = 0; for (k = 1; k <= N; k++) { var v = I(k), c = v > 1.0000001 ? C.rouge : C.vert; if (!pr && v > 1.0000001) pr = k; Q.rect(S, k - 0.34, 0, k + 0.34, Math.min(v, 3), c); }
      var c = Math.abs(s - 2 * R2) < 0.006; info.innerHTML = 'Pour <i>S</i> = ' + nf(s, 2) + ', ' + (pr ? 'l\'information totale ' + b('dépasse 1 bit') + ' à partir de ' + pr + ' étage' + (pr > 1 ? 's' : '') + ', soit ' + Math.pow(2, pr).toLocaleString('fr-FR') + ' bits chez Alice.' : c ? 'elle reste ' + b('juste stable') + ', à 0,72 bit, quel que soit le nombre d\'étages.' : s > 2 * R2 ? 'il faudrait plus de 24 étages, mais elle ' + b('finira par dépasser 1 bit') + '.' : 'elle ' + b('s\'effondre') + ' : le bit envoyé se dilue.');
    }
    var sl = D.slider(ctl, 'force des corrélations ' + Q.s('<i>S</i>'), 2, 4, 0.01, 2.83, function (x) { return nf(x, 2); }, function (x) { s = Math.abs(x - 2.83) < 0.004 ? 2 * R2 : x; dessiner(); }), bs = T.boutons(ctl);
    [['Classique', 2], ['Quantique', 2 * R2], ['Un peu plus', 3], ['Boîte PR', 4]].forEach(function (o) { D.bouton(bs, o[0], function () { s = o[1]; sl.set(s); dessiner(); }); }); dessiner(); T.suivre(S, dessiner);
  }
  T.poser({ 'nl-chsh': Chsh, 'nl-disque': Disque, 'nl-corr': Corr, 'nl-losange': Losange, 'nl-pr': Pr, 'nl-devine': Devine, 'nl-ci': Ci });
})();
