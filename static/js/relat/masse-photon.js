/* Relativité restreinte, la masse du photon (physique/relatres/masse-photon). Nécessite outils.js.
   ph-proton, ph-balance, ph-suivre, ph-triangle, ph-boite */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, R = window.Rel;
  if (!R) return;
  var C = T.C, nf = D.nf, LUM = R.LUM, TAU = D.TAU;
  function b(x) { return '<b>' + x + '</b>'; }
  function rect(S, x0, y0, x1, y1, fond, bord, ep) { R.poly(S, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], fond, bord, ep); }

  /* ---------- petits outils de dessin ; u = une unité de la scène, en pixels ---------- */
  function unite(S) { return S.W / (S.r[1] - S.r[0]); }
  function vert(S, y0, y1, c0, c1) { var g = S.ctx.createLinearGradient(0, S.py(y1), 0, S.py(y0)); g.addColorStop(0, c0); g.addColorStop(1, c1); return g; }   // c0 en haut
  function chemin(S, x0, y0, x1, y1, r) {      // rectangle arrondi, r en pixels
    var g = S.ctx, a = S.px(x0), b = S.py(y1), c = S.px(x1), d = S.py(y0); r = Math.max(0, Math.min(r, (c - a) / 2, (d - b) / 2));
    g.beginPath(); g.moveTo(a + r, b); g.arcTo(c, b, c, d, r); g.arcTo(c, d, a, d, r); g.arcTo(a, d, a, b, r); g.arcTo(a, b, c, b, r); g.closePath();
  }
  function bloc(S, x0, y0, x1, y1, r, fond, bord, ep) { var g = S.ctx; chemin(S, x0, y0, x1, y1, r); if (fond) { g.fillStyle = fond; g.fill(); } if (bord) { g.strokeStyle = bord; g.lineWidth = ep || 1; g.stroke(); } }
  function ovale(S, x, y, rx, ry, fond, bord, ep) { var g = S.ctx, u = unite(S); g.beginPath(); g.ellipse(S.px(x), S.py(y), rx * u, ry * u, 0, 0, TAU); if (fond) { g.fillStyle = fond; g.fill(); } if (bord) { g.strokeStyle = bord; g.lineWidth = ep || 1; g.stroke(); } }
  /* train d'ondes de longueur L, qui file dans la direction ang */
  function paquet(S, x, y, ang, L, lam, amp, coul, ep, ph) {
    var xs = [], ys = [], k, n = 90, c = Math.cos(ang), d = Math.sin(ang);
    for (k = 0; k <= n; k++) { var a = L * (k / n - 0.5), h = amp * Math.pow(Math.sin(Math.PI * k / n), 2) * Math.sin(TAU * a / lam + (ph || 0)); xs.push(x + a * c - h * d); ys.push(y + a * d + h * c); }
    S.ctx.lineCap = 'round'; T.courbe(S, xs, ys, coul, ep); S.ctx.lineCap = 'butt';
  }
  /* arbre de fond, en aplats clairs opaques : les feuillages ne se superposent pas */
  function arbre(S, x, y, h) {
    var g = S.ctx, X = S.px(x), Y = S.py(y); h *= unite(S); g.fillStyle = '#E6DCD2'; g.fillRect(X - h * 0.045, Y - h * 0.5, h * 0.09, h * 0.5); g.fillStyle = '#DCE6CF';
    [[0, 0.72, 0.25], [-0.19, 0.57, 0.19], [0.19, 0.57, 0.19]].forEach(function (q) { g.beginPath(); g.arc(X + q[0] * h, Y - q[1] * h, q[2] * h, 0, TAU); g.fill(); });
  }
  /* le décor s'efface vers les deux bords */
  function fondu(S, part) {
    var g = S.ctx, l = S.W * part; g.save(); g.globalCompositeOperation = 'destination-out';
    [[0, l], [S.W, S.W - l]].forEach(function (q) { var d = g.createLinearGradient(q[0], 0, q[1], 0); d.addColorStop(0, '#000'); d.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = d; g.fillRect(Math.min(q[0], q[1]), 0, l, S.H); }); g.restore();
  }
  function balle(S, x, y, r, rot) {            // balle de tennis, r en unités
    var g = S.ctx, R0 = r * unite(S), d; g.save(); g.translate(S.px(x), S.py(y));
    d = g.createRadialGradient(-0.35 * R0, -0.4 * R0, 0.1 * R0, 0, 0, R0); d.addColorStop(0, '#EDF59A'); d.addColorStop(1, '#BBCB3F');
    g.beginPath(); g.arc(0, 0, R0, 0, TAU); g.fillStyle = d; g.fill(); g.save(); g.clip(); g.rotate(rot || 0); g.strokeStyle = '#fff'; g.lineWidth = Math.max(1.3, R0 * 0.1);
    [-1, 1].forEach(function (k) { g.beginPath(); g.arc(k * 1.3 * R0, 0, 0.95 * R0, 0, TAU); g.stroke(); }); g.restore();
    g.beginPath(); g.arc(0, 0, R0, 0, TAU); g.strokeStyle = '#8A9A1E'; g.lineWidth = 1.2; g.stroke(); g.restore();
  }
  function roue(S, x, y, r, rot) {
    var g = S.ctx, R0 = r * unite(S), k; g.save(); g.translate(S.px(x), S.py(y)); g.rotate(rot); g.beginPath(); g.arc(0, 0, R0, 0, TAU); g.fillStyle = '#F8FAFC'; g.fill(); g.strokeStyle = '#334155'; g.lineWidth = Math.max(2, R0 * 0.3); g.stroke();
    g.lineWidth = 1.2; for (k = 0; k < 3; k++) { g.rotate(TAU / 6); g.beginPath(); g.moveTo(-R0, 0); g.lineTo(R0, 0); g.stroke(); } g.restore();
  }

  /* ---------- ce qui pèse dans un proton ---------- */
  function Proton(host) {
    var t = 0, S = R.cad(host, [-5, 5, -1.9, 1.9], 'Un proton : trois quarks légers, agités, tenus par le champ fort.', 560), S2 = T.cadre(host, 0.13, [0, 100, 0, 13], 'Répartition de la masse du proton.', 560), ctl = T.commandes(host);
    T.etq(S2, 'masse des trois quarks : <b>1 %</b>', 0, 2.2, 's', C.rose); T.etq(S2, 'énergie des quarks et de leurs liens : <b>99 %</b>', 100, 2.2, 'e', '#8A5A00');
    function pos(k) { var a = k * TAU / 3 + 0.9 * t; return [0.95 * Math.cos(a) + 0.33 * Math.sin(5.1 * t + 2 * k), 0.95 * Math.sin(a) + 0.33 * Math.cos(6.3 * t + 1.3 * k)]; }
    function dessiner() {
      T.effacer(S); T.effacer(S2); var P = [pos(0), pos(1), pos(2)], k, j, m = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3], r = S.W / 10;
      for (k = 4; k > 0; k--) T.rond(S, 0, 0, r * (1.05 + 0.18 * k), 'rgba(224,161,27,' + (0.05 + 0.03 * (4 - k)) + ')');
      P.forEach(function (p, i) { var xs = [], ys = [], dx = m[0] - p[0], dy = m[1] - p[1], l = Math.hypot(dx, dy) || 1; for (j = 0; j <= 40; j++) { var s = j / 40, h = 0.1 * Math.sin(Math.PI * s) * Math.sin(TAU * 4 * s + 9 * t + i); xs.push(p[0] + dx * s - dy / l * h); ys.push(p[1] + dy * s + dx / l * h); } T.courbe(S, xs, ys, LUM, 2.6); });
      P.forEach(function (p, i) { T.rond(S, p[0], p[1], 7, [C.rose, C.rose, C.bleu][i], '#fff'); });
      rect(S2, 0, 6, 1, 12, C.rose); rect(S2, 1, 6, 100, 12, R.PALE, LUM, 1);
    }
    T.animer(host, function (dt) { t += 0.8 * dt; dessiner(); }, T.boutons(ctl)); dessiner(); T.suivre([S, S2], dessiner);
  }

  /* ---------- la balance ---------- */
  function Balance(host) {
    var q = 0, e = 0.6, t = 0, dist = 0, S = R.cad(host, [-4.6, 4.6, -0.3, 5], 'Une balance et l\'objet posé dessus.', 520), aff = T.etq(S, '', 0, 0.8, null, '#FFE3A3'), info = T.infos(host, 'Énergie de mouvement ajoutée : <b>00 J</b>. La balance roule <b>avec la balle</b> et affiche la même valeur : la masse n\'a pas changé.'), ctl = T.commandes(host), mol = [], ph = [], k, P = 1.6;   // P : hauteur du plateau
    aff.e.style.textShadow = 'none';
    for (k = 1; k < 31; k++) mol.push([(k * 0.7549) % 1, (k * 0.5698) % 1, (k * 2.4) % TAU, (k * 4.1) % TAU]); for (k = 1; k < 10; k++) ph.push([(k * 0.7549) % 1, (k * 0.5698) % 1, 0.5 + 2.4 * k]);   // semis régulier
    function masse(E) { var m = E / 8.98755e16 * 1e15; return m < 1000 ? nf(m, m < 10 ? 2 : 0) + ' pg' : nf(m / 1000, 1) + ' ng'; }   // picogrammes : 1 pg = 1e-15 kg

    function ressort() {      // deux tiges filetées et leurs écrous tiennent le ressort comprimé
      var h = 2.75 - 1.35 * e, N = 6, n = 40, i, j, b = P + 0.18, passe;
      [-0.98, 0.98].forEach(function (x) { T.trait(S, x, P + 0.1, x, P + 3.2, '#B6C2D1', 3); });
      for (passe = 0; passe < 2; passe++) for (i = 0; i < 2 * N; i++) {      // les brins de derrière, puis ceux de devant
        if (i % 2 !== passe) continue; var xs = [], ys = [];
        for (j = 0; j <= n; j++) { var a = Math.PI * (i + j / n); xs.push(0.68 * Math.cos(a)); ys.push(b + 0.1 + (h - 0.2) * (i + j / n) / (2 * N) + 0.1 * Math.sin(a)); }
        S.ctx.lineCap = 'round'; T.courbe(S, xs, ys, passe ? C.violet : '#C3B5E0', passe ? 4 : 3); S.ctx.lineCap = 'butt';
      }
      [[P, P + 0.18], [b + h, b + h + 0.18]].forEach(function (y) { bloc(S, -1.25, y[0], 1.25, y[1], 3, vert(S, y[0], y[1], '#7C8BA1', '#526178')); });
      [-0.98, 0.98].forEach(function (x) { bloc(S, x - 0.14, b + h + 0.18, x + 0.14, b + h + 0.36, 2, '#94A3B8'); });
    }
    function cafe() {
      var g = S.ctx, u = unite(S), haut = P + 2.35, cafeY = P + 1.95, j, h, c = 'rgb(' + Math.round(120 + 42 * e) + ',' + Math.round(80 - 12 * e) + ',' + Math.round(52 - 8 * e) + ')';
      g.beginPath(); g.ellipse(S.px(1.1), S.py(P + 1.25), 0.56 * u, 0.62 * u, 0, -TAU / 4, TAU / 4); g.strokeStyle = '#CBD5E1'; g.lineWidth = 0.2 * u; g.stroke();
      bloc(S, -1.15, P, 1.15, haut, 0.32 * u, '#F1F5F9', '#B6C2D1', 1.6);
      g.save(); chemin(S, -1.03, P + 0.12, 1.03, haut, 0.24 * u); g.clip(); rect(S, -1.1, P, 1.1, cafeY, c);
      mol.forEach(function (o) { var a = 0.025 + 0.13 * e; T.rond(S, -0.88 + 1.76 * o[0] + a * Math.sin(13 * t + o[2]), P + 0.3 + 1.4 * o[1] + a * Math.cos(11 * t + o[3]), 0.05 * u, 'rgba(255,240,220,.85)'); }); g.restore();
      ovale(S, 0, cafeY, 1.03, 0.13, '#5E3A26'); ovale(S, 0, haut, 1.15, 0.17, 'rgba(255,255,255,.35)', '#B6C2D1', 1.6);
      if (e > 0.05) { g.lineCap = 'round'; for (j = -1; j <= 1; j++) { var xs = [], ys = [], l = 0.35 + 0.6 * e; for (h = 0; h <= 24; h++) { xs.push(j * 0.42 + 0.1 * (0.4 + h / 24) * Math.sin(h * 0.36 - 2.6 * t + 1.3 * j)); ys.push(haut + 0.2 + l * h / 24); } T.courbe(S, xs, ys, vert(S, haut + 0.2, haut + 0.2 + l, 'rgba(148,163,184,0)', 'rgba(148,163,184,' + (0.25 + 0.5 * e) + ')'), 3); } g.lineCap = 'butt'; }
    }
    function boite() {
      var g = S.ctx, u = unite(S), H = 3; bloc(S, -1.75, P, 1.75, P + H, 0.16 * u, vert(S, P, P + H, '#A9B6C6', '#66758B'));
      bloc(S, -1.6, P + 0.15, 1.6, P + H - 0.15, 0.07 * u, '#fff'); g.save(); chemin(S, -1.6, P + 0.15, 1.6, P + H - 0.15, 0.07 * u); g.clip(); rect(S, -1.7, P, 1.7, P + H, 'rgba(224,161,27,' + (0.05 + 0.27 * e) + ')');
      ph.slice(0, Math.round(9 * e)).forEach(function (o) {
        function tri(z) { z = ((z % 2) + 2) % 2; return z < 1 ? [z, 1] : [2 - z, -1]; }      // rebond sur les miroirs : position et sens
        var a = tri(o[0] + 0.8 * t * Math.cos(o[2])), c = tri(o[1] + 0.8 * t * Math.sin(o[2]));
        paquet(S, -1.25 + 2.5 * a[0], P + 0.5 + 2 * c[0], Math.atan2(2 * c[1] * Math.sin(o[2]), 2.5 * a[1] * Math.cos(o[2])), 0.85, 0.2, 0.13, '#B8680A', 2, -6 * t);
      }); g.restore();
    }
    function lancee() { balle(S, 0, P + 0.62, 0.6); if (e > 0.05) T.fleche(S, 0.85, P + 0.62, 0.85 + 2.7 * e, P + 0.62, C.rose, 3, 11); }

    function dessiner() {
      T.effacer(S); var j, E, m, bal = q === 3, u = unite(S);
      if (bal) for (j = 0; j < 6; j++) arbre(S, (((j * 2.5 - dist) % 15) + 15) % 15 - 7.5, 0, 2.7);
      T.trait(S, -4.6, 0, 4.6, 0, '#B6C2D1', 1.5); fondu(S, 0.14);
      ovale(S, 0, -0.02, 2.5, 0.1, 'rgba(51,65,85,.14)');
      if (!bal) [-1.55, 1.55].forEach(function (x) { bloc(S, x - 0.24, 0, x + 0.24, 0.3, 3, '#334155'); });
      bloc(S, -0.32, 1.2, 0.32, 1.5, 0, '#64748B'); bloc(S, -2.05, 0.24, 2.05, 1.33, 0.2 * u, vert(S, 0.24, 1.33, '#5A6B84', '#334155'));
      bloc(S, -1.55, 0.47, 1.55, 1.1, 0.12 * u, '#111E2E', '#7C8BA1', 1.2);
      if (bal) [-1.8, 1.8].forEach(function (x) { roue(S, x, 0.27, 0.27, dist / 0.27); });
      bloc(S, -2.6, P - 0.16, 2.6, P, 0.08 * u, vert(S, P - 0.16, P, '#E2E8F0', '#94A3B8'));
      if (q === 0) { ressort(); E = 100 * e * e; m = 'Énergie mise dans le ressort : ' + b(nf(E, 0) + ' J') + '. Masse en plus : ' + b(masse(E)) + '.'; }
      else if (q === 1) { cafe(); E = 62800 * e; m = 'Le café passe de 20 à ' + nf(20 + 60 * e, 0) + ' °C, soit ' + b(nf(E / 1000, 0) + ' kJ') + '. Masse en plus : ' + b(masse(E)) + '.'; }
      else if (q === 2) { boite(); E = 1e6 * e; m = 'Énergie de la lumière enfermée : ' + b(nf(E / 1000, 0) + ' kJ') + '. Masse en plus : ' + b(masse(E)) + '.'; }
      else { lancee(); E = 0.5 * 0.058 * Math.pow(50 * e, 2); m = 'Énergie de mouvement ajoutée : ' + b(nf(E, 0) + ' J') + '. La balance roule ' + b('avec la balle') + ' et affiche la même valeur : la masse n\'a pas changé.'; }
      aff.texte('<b>' + (q === 3 || E < 0.5 ? 'm' : 'm + ' + masse(E)) + '</b>'); info.innerHTML = m;
    }
    var bs = T.boutons(ctl); T.choix(bs, [[0, 'Un ressort'], [1, 'Un café'], [2, 'Une boîte de lumière'], [3, 'Une balle lancée']], 0, function (x) { q = x; dessiner(); });
    D.slider(ctl, 'énergie ajoutée', 0, 1, 0.01, e, function (x) { return nf(100 * x, 0) + ' %'; }, function (x) { e = x; dessiner(); });
    T.animer(host, function (dt) { t += dt; dist += 5 * e * dt; dessiner(); }, bs); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- courir après une balle, courir après un photon ---------- */
  function Suivre(host) {
    var q = 0, v = 0, dist = 0, x = 1.2, U = 0.6, S = R.cad(host, [0, 12, 0, 3], 'Vous roulez vers la droite, l\'objet est devant vous.', 620), G = T.cadre(host, function (w) { return w < 430 ? 0.66 : 0.42; }, [-0.09, 1.05, -0.46, 2], 'L\'énergie mesurée en fonction de votre vitesse.', 620), info = T.infos(host, ['La balle vous fuit à <b>−0,00 c</b>. Énergie mesurée : <b>0,00</b> <i>mc</i>². Vous l\'avez rattrapée : ce qui reste est son énergie au repos.', 'Le photon vous fuit toujours à <b>1,00 <i>c</i></b>. Énergie mesurée : <b>00 %</b> de sa valeur sur la route. Elle baisse sans fin, sans jamais buter sur un minimum.']), ctl = T.commandes(host);
    function petit(h) { return '<span style="font-size:.82em">' + h + '</span>'; }
    [0, 0.2, 0.4, 0.6, 0.8, 1].forEach(function (k) { T.etq(G, petit(k === 1 ? '<i>c</i>' : k ? nf(k, 1) + ' <i>c</i>' : '0'), k, -0.14, null, k === 1 ? '#8A5A00' : C.doux); });
    T.etq(G, 'énergie mesurée', 0.015, 1.88, 's', C.encre); T.etq(G, 'votre vitesse', 0.5, -0.37, null, C.encre);
    var eR = T.etq(G, '<i>mc</i>²', -0.015, 1, 'e', C.vert), eA = T.etq(G, petit('énergie au repos'), 0.03, 0.5, 's', C.vert), eK = T.etq(G, petit('énergie de mouvement'), 0.03, 1.45, 's', '#8A5A00'), eV = T.etq(S, '', 0, 0, null, C.rose);
    function En(w) { return q ? Math.sqrt((1 - w) / (1 + w)) : R.gam(U) * R.gam(w) * (1 - U * w); }
    function aire(bas, fin, fond) { var P = [[0, bas]], k; for (k = 0; k <= 90; k++) P.push([fin * k / 90, Math.max(bas, En(fin * k / 90))]); P.push([fin, bas]); R.poly(G, P, fond); }
    function route() {
      var j, k, L = [], u = unite(S); L.push([0, 0.6]); for (k = 0; k <= 60; k++) { var X = k / 5, z = X + 0.2 * dist; L.push([X, 1.25 + 0.28 * Math.sin(0.75 * z) + 0.16 * Math.sin(1.7 * z + 1)]); } L.push([12, 0.6]); R.poly(S, L, '#F1F5F9');      // collines lointaines, plus lentes
      for (j = 0; j < 6; j++) arbre(S, (((j * 2.7 - dist) % 16.2) + 16.2) % 16.2 - 2, 0.6, 1.75);
      rect(S, 0, 0.06, 12, 0.62, '#DDE4EC'); for (j = 0; j < 11; j++) { var a = (((j * 1.3 - dist) % 14.3) + 14.3) % 14.3 - 1.2; bloc(S, a, 0.31, a + 0.6, 0.31 + 2.5 / u, 1, '#fff'); }
      fondu(S, 0.1);
    }
    function dessiner() {
      T.effacer(S); T.effacer(G); var E = En(v), rel = q ? 1 : (U - v) / (1 - U * v), z = ((x % 8) + 8) % 8, X = 3.6 + z, al = Math.min(1, z / 0.7, (8 - z) / 0.7), Y = q ? 2.1 : 1.45, u = unite(S), fuit = Math.abs(rel) > 0.015;
      route(); ovale(S, 1.75, 0.27, 0.72, 0.07, 'rgba(51,65,85,.18)'); R.voiture(S, 1.75, 0.25, 1.15 * u, C.bleu, 1, 1);
      S.ctx.globalAlpha = al;
      if (q) paquet(S, X, 1.25, 0, 2.4, 0.34 / E, 0.44, R.decale(1 / E), 2.8, 0); else { ovale(S, X, 0.27, 0.3, 0.05, 'rgba(51,65,85,.18)'); balle(S, X, 0.58, 0.3, x / 0.3); }
      if (fuit) T.fleche(S, X - 0.8 * rel, Y, X + 0.8 * rel, Y, C.rose, 2.6, 9);
      S.ctx.globalAlpha = 1; eV.texte(petit(fuit ? nf(Math.abs(rel), 2) + ' <i>c</i>' : 'immobile')); eV.pose(X, fuit ? Y + Math.max(0.36, 14 / u) : 1.3); eV.e.style.opacity = al.toFixed(2);

      var fin = q ? 1 : 0.945; if (q) aire(0, fin, 'rgba(224,161,27,.16)'); else { rect(G, 0, 0, 1, 1, 'rgba(0,108,101,.09)'); aire(1, fin, 'rgba(224,161,27,.28)'); T.trait(G, 0, 1, 1, 1, C.vert, 1.4, [5, 4]); }
      [0.2, 0.4, 0.6, 0.8].forEach(function (k) { T.trait(G, k, 0, k, -0.04, C.gris, 1.2); }); T.trait(G, 1, 0, 1, 1.95, LUM, 1.6, [5, 4]); T.trait(G, 0, 0, 1.04, 0, C.gris, 1.4); T.trait(G, 0, 0, 0, 1.98, C.gris, 1.4);
      T.trace(G, En, 0, q ? 0.99995 : fin, 200, C.rose, 2.6);
      if (!q) T.trait(G, v, 0, v, 1, C.vert, 3); T.trait(G, v, q ? 0 : 1, v, E, '#C98A1B', 3); T.rond(G, v, E, 6.5, C.rose, '#fff');
      eR.voir(!q); eA.voir(!q); eK.pose(q ? 0.03 : 0.12, q ? 0.32 : 1.42);
      info.innerHTML = q ? 'Le photon vous fuit toujours à ' + b('1,00 <i>c</i>') + '. Énergie mesurée : ' + b(nf(100 * E, 0) + ' %') + ' de sa valeur sur la route. ' + (v > 0.9 ? 'Elle baisse sans fin, sans jamais buter sur un minimum.' : '') : (rel < -0.005 ? 'Vous avez dépassé la balle, elle recule à ' : 'La balle vous fuit à ') + b(nf(Math.abs(rel), 2) + ' <i>c</i>') + '. Énergie mesurée : ' + b(nf(E, 2)) + ' <i>mc</i>². ' + (Math.abs(rel) < 0.015 ? 'Vous l\'avez rattrapée : ce qui reste est son énergie au repos.' : '');
    }
    var bs = T.boutons(ctl); T.choix(bs, [[0, 'Une balle à 0,6 <i>c</i>'], [1, 'Un photon']], 0, function (y) { q = y; x = 1.2; dessiner(); });
    D.slider(ctl, 'votre vitesse', 0, 0.94, 0.01, v, R.txt, function (y) { v = y; dessiner(); });
    T.animer(host, function (dt) { dist += 2.6 * v * dt; x += 2.6 * dt * (q ? 1 : (U - v) / (1 - U * v)); dessiner(); }, bs); dessiner(); T.suivre([S, G], dessiner);
  }

  /* ---------- le triangle de l'énergie ---------- */
  function Triangle(host) {
    var m = 1.5, p = 2, S = R.cad(host, [-0.5, 5.4, -0.6, 3.35], 'Un triangle rectangle : quantité de mouvement à la base, masse en hauteur, énergie en hypoténuse.', 500), info = T.infos(host, 'Vitesse = base ÷ hypoténuse = <b>0,00 c</b>. Pas de masse : le triangle est plat, <b>la vitesse est <i>c</i></b>, quelle que soit l\'énergie.'), ctl = T.commandes(host);
    var eP = T.etq(S, '', 0, 0, null, C.bleu), eM = T.etq(S, '', 0, 0, 's', C.rose), eE = T.etq(S, '', 0, 0, 'e', C.encre);
    function dessiner() {
      T.effacer(S); var E = Math.hypot(p, m), v = E > 0 ? p / E : 0, g = S.ctx, d = 0.17; R.quadrillage(S, 0, 5, 0, 3, '#EEF2F7'); T.trait(S, 0, 0, 5.2, 0, '#B6C2D1', 1.2);
      R.poly(S, [[0, 0], [p, 0], [p, m]], 'rgba(224,161,27,.10)');
      if (p > 0.45 && m > 0.45) R.poly(S, [[p, 0], [p - d, 0], [p - d, d], [p, d]], null, C.gris, 1.1);
      g.lineCap = 'round'; T.trait(S, 0, 0, p, m, m < 0.01 ? '#C98A1B' : C.encre, m < 0.01 ? 7 : 2.4); T.trait(S, 0, 0, p, 0, C.bleu, 3); T.trait(S, p, 0, p, m, C.rose, 3); g.lineCap = 'butt';
      T.rond(S, p, m, 13, 'rgba(51,65,85,.12)'); T.rond(S, p, m, 5.5, C.encre, '#fff');
      eP.texte('<i>pc</i> = ' + nf(p, 1)); eP.pose(p / 2, -0.3); eP.voir(p > 0.25); eM.texte('<i>mc</i>² = ' + nf(m, 1)); eM.pose(p + 0.22, m / 2); eM.voir(m > 0.25);
      eE.texte('<i>E</i> = ' + nf(E, 2)); eE.voir(E > 0.3); if (E > 0) { eE.pose(p / 2 - 0.2 * m / E, m / 2 + 0.24 * p / E); eE.e.style.transform = 'translate(' + (-50 - 50 * Math.min(1, 1.5 * m / E)).toFixed(1) + '%,-50%)'; }   // toujours contre l'hypoténuse
      info.innerHTML = E < 0.05 ? 'Ni masse, ni mouvement : il n\'y a <b>rien</b>.' : 'Vitesse = base ÷ hypoténuse = ' + b(nf(v, 2) + ' <i>c</i>') + '. ' + (m < 0.01 ? 'Pas de masse : le triangle est plat, <b>la vitesse est <i>c</i></b>, quelle que soit l\'énergie.' : p < 0.01 ? 'Au repos, il reste <b><i>E</i> = <i>mc</i>²</b>.' : '');
    }
    var g = T.grille(ctl), s1 = D.slider(g, 'masse', 0, 3, 0.1, m, function (x) { return nf(x, 1); }, function (x) { m = x; dessiner(); }), s2 = D.slider(g, 'quantité de mouvement', 0, 4, 0.1, p, function (x) { return nf(x, 1); }, function (x) { p = x; dessiner(); });
    function vers(X, Y) { p = Math.round(10 * D.clamp(X, 0, 4)) / 10; m = Math.round(10 * D.clamp(Y, 0, 3)) / 10; s1.set(m); s2.set(p); dessiner(); }
    T.glisser(S, function (X, Y) { vers(X, Y); }, vers); S.cv.style.touchAction = 'none'; dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- deux photons : une masse sans rien de massif ---------- */
  function Boite(host) {
    var a = 120, t = 0.4, HB = 28, S = R.cad(host, [-2.9, 2.9, -1.9, 1.9], 'Deux photons de même énergie, qui partent en faisant un angle.', 520), S2 = T.cadre(host, function (w) { return (2 * HB + 8) / w; }, [0, 2, 0, 2 * HB + 8], 'Énergie et masse de la paire : deux barres à comparer.', 440), info = T.infos(host, 'Énergie totale : <b>2</b>. Quantité de mouvement totale : <b>0,00</b>. Masse de la paire : <b>0,00</b>.'), ctl = T.commandes(host), eS = T.etq(S, 'la paire', 0, 0, null, C.vert), eA = T.etq(S, '', 0, 0, null, C.doux);
    var e1 = T.etq(S2, 'énergie', 0, HB * 1.5 + 8, 's', '#6B4500'), e2 = T.etq(S2, 'masse', 0, HB / 2, 's', '#fff'); e1.e.style.textShadow = e2.e.style.textShadow = 'none'; S2.wrap.style.marginBottom = '0.8em';
    function dessiner() {
      T.effacer(S); T.effacer(S2); var h = a * TAU / 720, c = Math.cos(h), s = Math.sin(h), g = S.ctx, x0 = -c, k, n = 1.88, u = 1.22 + (t * 0.4) % 0.42, U = unite(S), al = Math.min(1, (u - 1.22) / 0.1, (1.64 - u) / 0.14), pair = c > 0.02;      // x0 : le losange reste au centre
      if (pair) R.poly(S, [[x0, 0], [x0 + c, s], [x0 + 2 * c, 0], [x0 + c, -s]], 'rgba(0,108,101,.06)');
      [1, -1].forEach(function (k) {
        T.trait(S, x0 + c, s * k, x0 + n * c, n * s * k, '#EAD9AC', 1.4, [4, 5]); if (pair) T.trait(S, x0 + c, s * k, x0 + 2 * c, 0, '#A9CBC8', 1.3, [4, 4]);
        T.fleche(S, x0, 0, x0 + c, s * k, '#B8680A', 2.8, 11);
      });
      if (a > 20) { var xs = [], ys = [], r = 0.27; for (k = 0; k <= 40; k++) { var w = h * (k / 20 - 1); xs.push(x0 + r * Math.cos(w)); ys.push(r * Math.sin(w)); } T.courbe(S, xs, ys, C.gris, 1.3); }
      if (pair) T.fleche(S, x0, 0, x0 + 2 * c, 0, C.vert, 3.4, 12); T.rond(S, x0, 0, 4.5, pair ? C.encre : C.vert, '#fff');
      g.globalAlpha = Math.max(0, al); [1, -1].forEach(function (k) { paquet(S, x0 + u * c, u * s * k, h * k, 0.5, 0.125, 0.12, LUM, 2.2, 0); }); g.globalAlpha = 1;
      eA.texte('<span style="font-size:.85em">' + nf(a, 0) + '°</span>'); eA.voir(a > 20); eA.pose(x0 - 12 / U, 0, 'e');
      eS.pose(x0 + Math.max(2 * c, 0.27) + 11 / U, 0, 's'); eS.voir(a > 25);
      var y = HB + 8, lg = 2 * s, court = lg / 2 * S2.W < 70;
      bloc(S2, 0.004, y + 0.7, 1.996, y + HB - 0.7, 6, R.PALE, LUM, 1.2); bloc(S2, 0.004, 0.7, 1.996, HB - 0.7, 6, '#FAF3F6', '#E3C6D3', 1.2); if (lg > 0.01) bloc(S2, 0, 0, lg, HB, 6, C.rose);
      e1.pose(20 / S2.W, y + HB / 2); e2.pose((court ? lg : 0) + 20 / S2.W, HB / 2); e2.e.style.color = court ? C.rose : '#fff';
      info.innerHTML = 'Énergie totale : ' + b('2') + '. Quantité de mouvement totale : ' + b(nf(2 * c, 2)) + '. Masse de la paire : ' + b(nf(2 * s, 2)) + '.';
    }
    D.slider(ctl, 'angle entre les deux photons', 0, 180, 1, a, function (x) { return nf(x, 0) + '°'; }, function (x) { a = x; dessiner(); });
    T.animer(host, function (dt) { t += dt; dessiner(); }, T.boutons(ctl)); dessiner(); T.suivre([S, S2], dessiner);
  }

  T.poser({ 'ph-proton': Proton, 'ph-balance': Balance, 'ph-suivre': Suivre, 'ph-triangle': Triangle, 'ph-boite': Boite });
})();
