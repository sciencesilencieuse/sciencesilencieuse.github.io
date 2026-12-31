/* Ce que fait la matière à la lumière polarisée.
   Conteneurs :  po-ressorts  un électron lié plus raidement dans une direction que dans l'autre
                 po-tranches  l'onde traverse des plans d'atomes : chacun la retarde un peu
                 po-huygens   ondelettes sphériques et ellipsoïdales, rayon extraordinaire
                 po-calcite   l'image double, à travers un cristal et un polariseur que l'on tourne
                 po-grille    un réseau de fils : les électrons ne se déplacent que le long des fils
                 po-brewster  réflexion sur le verre selon la polarisation
   Nécessite dynsys.js et optique/commun.js. */
(function () {
  'use strict';
  var D = window.Dyn, O = window.Opt;
  if (!D || !O) return;
  var el = D.el, nf = D.nf, TAU = D.TAU, RAD = O.RAD, BL = O.BL, MA = O.MA, VE = O.VE, AM = O.AM, GR = O.GR;
  function deg(v) { return Math.round(v) + '°'; }
  function carre(host, ratio, aria) { var S = D.scene(host, ratio, null, [0, 1, 0, 1]); S.cv.setAttribute('role', 'img'); S.cv.setAttribute('aria-label', aria); return S; }
  function boule(c, x, y, r, col, bord) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); if (bord) { c.strokeStyle = bord; c.lineWidth = 1.4; c.stroke(); } }
  function trait(c, x0, y0, x1, y1, col, ep, tirets) { c.strokeStyle = col; c.lineWidth = ep || 1; c.setLineDash(tirets || []); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.setLineDash([]); }

  /* ================================================================ 1. l'électron sur ses ressorts */
  O.figure('po-ressorts', function (host) {
    var S = carre(host, 0.56, 'Un électron retenu par quatre ressorts, raides à l\'horizontale et souples à la verticale, secoué par un champ électrique de direction réglable.'), E = O.etiquettes(S), t = 0, P = { a: 45, r: 0.5 };
    function ressort(c, x0, y0, x1, y1, n, ep, col) {
      var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, k, am = 6;
      c.strokeStyle = col; c.lineWidth = ep; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x0, y0);
      for (k = 0; k <= n; k++) { var s = 0.12 + 0.76 * k / n, w = k === 0 || k === n ? 0 : (k % 2 ? am : -am); c.lineTo(x0 + dx * s - uy * w, y0 + dy * s + ux * w); }
      c.lineTo(x1, y1); c.stroke();
    }
    function dessiner(dt) {
      t += dt * 2.4;
      var c = S.ctx, W = S.W, H = S.H, cx = W * 0.5, cy = H * 0.5, R = H * 0.38, A = H * 0.2, s = Math.sin(P.a * RAD), co = Math.cos(P.a * RAD), f = Math.cos(t);
      c.clearRect(0, 0, W, H);
      var dx = A * P.r * s, dy = A * co, x = cx + dx * f, y = cy - dy * f, at = [[cx - R * 1.25, cy], [cx + R * 1.25, cy], [cx, cy - R], [cx, cy + R]];
      // directions du champ et du déplacement
      trait(c, cx - 1.02 * R * s, cy + 1.02 * R * co, cx + 1.02 * R * s, cy - 1.02 * R * co, 'rgba(11,79,124,.45)', 1.2, [5, 5]);
      var n = Math.hypot(dx, dy) || 1; trait(c, cx - R * dx / n, cy + R * dy / n, cx + R * dx / n, cy - R * dy / n, 'rgba(151,14,83,.45)', 1.2, [5, 5]);
      ressort(c, at[0][0], cy, x, y, 13, 3, '#64748B'); ressort(c, at[1][0], cy, x, y, 13, 3, '#64748B');
      ressort(c, cx, at[2][1], x, y, 9, 1.4, '#94A3B8'); ressort(c, cx, at[3][1], x, y, 9, 1.4, '#94A3B8');
      at.forEach(function (q) { boule(c, q[0], q[1], 11, '#CBD5E1', '#64748B'); });
      O.fleche(c, cx, cy, cx + R * 0.82 * s * f, cy - R * 0.82 * co * f, BL, 3, 11);
      boule(c, x, y, 13, 'rgba(151,14,83,.88)', '#fff');
      E.pose('e', cx + 1.12 * R * s + 18 * co, cy - 1.1 * R * co - (P.a > 70 ? 16 : 0), 'champ électrique', BL, { ax: 0, ay: P.a > 70 ? 1 : 0.5 });
      E.pose('r', at[0][0] - 16, cy, 'liaison<br>raide', GR, { ax: 1 });
      E.pose('s', cx - 18, at[2][1], 'liaison souple', GR, { ax: 1 });
    }
    var g = O.grille(host), info = el('p', 'fig-val dyn-info');
    D.slider(g, 'direction du champ', 0, 90, 1, P.a, deg, function (v) { P.a = v; dire(); });
    D.slider(g, 'réponse selon l\'axe raide', 0.2, 1, 0.01, P.r, function (v) { return Math.round(100 * v) + ' %'; }, function (v) { P.r = v; dire(); });
    function dire() {
      var d = Math.atan2(P.r * Math.sin(P.a * RAD), Math.cos(P.a * RAD)) / RAD, e = Math.abs(P.a - d);
      info.innerHTML = e < 0.5 ? 'L\'électron oscille <b>dans la direction du champ</b>.' : 'L\'électron oscille à ' + Math.round(d) + '° de la verticale, et non à ' + P.a + '°&nbsp;: il est dévié de <b>' + Math.round(e) + '°</b> vers la direction souple.';
      dessiner(0);
    }
    host.appendChild(info); D.reserver(info, 'L\'électron oscille à 27° de la verticale, et non à 45°&nbsp;: il est dévié de <b>18°</b> vers la direction souple.');
    var p = el('p', 'dyn-btns'); g.parentNode.appendChild(p); dire();
    O.animer(host, [S], dessiner, p);
  });

  /* ================================================================ 2. les plans d'atomes */
  O.figure('po-tranches', function (host) {
    var S = carre(host, 0.62, 'La même onde traverse le même cristal, polarisée selon la direction raide puis selon la direction souple ; chaque plan d\'atomes la retarde un peu.'), E = O.etiquettes(S), t = 0, P = { n: 26, dec: false };
    var LAM = 0.21, X0 = 0.2, PAS = 0.0185, B = [0.10, 0.16];
    function dessiner(dt) {
      t += dt * 2.6;
      var c = S.ctx, W = S.W, H = S.H, am = H * 0.105, k, x, i, x1 = X0 + PAS * (P.n - 1);
      c.clearRect(0, 0, W, H);
      [0, 1].forEach(function (r) {
        var cy = H * (r ? 0.74 : 0.27), col = r ? MA : BL, b = B[r];
        function ph(u) { return TAU * u / LAM - t; }
        function retard(u) { return P.n < 1 || u < X0 ? 0 : b * Math.min(P.n, Math.floor((u - X0) / PAS) + 1); }
        if (P.n) { c.fillStyle = 'rgba(103,190,214,.13)'; c.fillRect(W * (X0 - PAS / 2), cy - am * 1.75, W * (PAS * P.n), am * 3.5); }
        trait(c, 0, cy, W, cy, '#CBD5E1', 1);
        // les électrons de chaque plan suivent le champ qui les atteint, avec une amplitude proportionnelle à la souplesse
        for (k = 0; k < P.n; k++) {
          x = W * (X0 + PAS * k); trait(c, x, cy - am * 1.6, x, cy + am * 1.6, 'rgba(100,116,139,.22)', 1);
          var f = Math.cos(TAU * (X0 + PAS * k) / LAM - t + b * (k + 0.5));
          [-1.15, 1.15].forEach(function (d) { boule(c, x, cy + d * am - f * am * b * 2.1, 2.6, col); });
        }
        function courbe(fn, cl, ep, ti) { c.strokeStyle = cl; c.lineWidth = ep; c.setLineDash(ti || []); c.beginPath(); for (i = 0; i <= W; i += 2) { var yy = cy - am * fn(i / W); if (i) c.lineTo(i, yy); else c.moveTo(i, yy); } c.stroke(); c.setLineDash([]); }
        courbe(function (u) { return Math.cos(ph(u)); }, '#94A3B8', 1.5, [4, 4]);
        if (P.dec) courbe(function (u) { return Math.cos(ph(u) + retard(u)) - Math.cos(ph(u)); }, AM, 1.8);
        courbe(function (u) { return Math.cos(ph(u) + retard(u)); }, col, 2.6);
        // écart entre une crête de l'onde sans cristal et la même crête retardée, à la sortie
        var tot = b * P.n, xs = x1 + 0.07;
        if (P.n > 2) {
          var m = Math.ceil((TAU * xs / LAM - t + tot) / TAU), uc = LAM * (TAU * m + t) / TAU, ur = uc - LAM * tot / TAU;
          while (ur < xs) { ur += LAM; uc += LAM; }
          if (uc < 0.985) { var yb = cy - am * 1.28; trait(c, W * uc, yb + 5, W * uc, yb - 5, '#64748B', 1.4); trait(c, W * ur, yb + 5, W * ur, yb - 5, col, 1.4); O.fleche(c, W * uc, yb, W * ur, yb, col, 2, 7); E.pose('d' + r, W * (uc + ur) / 2, yb - 7, 'retard', col, { ay: 1, t: '0.8em' }); } else E.cacher('d' + r);
        } else E.cacher('d' + r);
        E.pose('n' + r, 4, cy - am * 2.15, (W < 480 ? '' : 'champ selon la ') + (r ? 'direction <b>souple</b>&nbsp;: axe lent' : 'direction <b>raide</b>&nbsp;: axe rapide'), col, { ax: 0, t: '0.9em' });
      });
    }
    var g = O.grille(host), info = el('p', 'fig-val dyn-info');
    D.slider(g, 'plans d\'atomes traversés', 0, 30, 1, P.n, function (v) { return '' + v; }, function (v) { P.n = v; dire(); });
    var p = el('p', 'dyn-btns'); g.parentNode.appendChild(p);
    var b = D.bouton(p, 'Onde réémise : non', function () { P.dec = !P.dec; b.textContent = 'Onde réémise : ' + (P.dec ? 'oui' : 'non'); dessiner(0); });
    host.appendChild(info);
    function dire() {
      var a = B[0] * P.n / TAU, d = B[1] * P.n / TAU;
      info.innerHTML = 'Retards à la sortie&nbsp;: ' + nf(a, 2) + '&nbsp;λ pour la direction raide, ' + nf(d, 2) + '&nbsp;λ pour la direction souple. Écart entre les deux&nbsp;: <b>' + nf(d - a, 2) + '&nbsp;λ</b>.';
      dessiner(0);
    }
    dire(); D.reserver(info, info.innerHTML);
    O.animer(host, [S], dessiner, p);
  });

  /* ================================================================ 3. Huygens et le rayon extraordinaire */
  var NO = 1.658, NE = 1.486;           // calcite, raie D du sodium
  O.figure('po-huygens', function (host) {
    var S = carre(host, 0.62, 'Une onde plane arrive droit sur un cristal de calcite ; les ondelettes ordinaires sont des cercles, les extraordinaires des ellipses inclinées, et le rayon extraordinaire est dévié.'), E = O.etiquettes(S), t = 0.55, P = { a: 45 };
    function contact() {                // point de l'ellipse où la tangente est parallèle à la face, pour un axe à l'angle a de la normale
      var s = Math.sin(P.a * RAD), c = Math.cos(P.a * RAD), a2 = 1 / (NO * NO), b2 = 1 / (NE * NE);
      var Mx = (a2 - b2) * s * c, My = a2 * c * c + b2 * s * s, n = Math.sqrt(My);
      return [Mx / n, My / n];          // (déplacement latéral, profondeur) à l'instant 1
    }
    function dessiner(dt) {
      t += dt * 0.28; if (t > 1.25) t = 0;
      var c = S.ctx, W = S.W, H = S.H, y0 = H * 0.2, y1 = H * 0.86, e = y1 - y0, R = Math.min(1, t) * e * NE * 1.02, k, q = contact(), s = Math.sin(P.a * RAD), co = Math.cos(P.a * RAD);
      c.clearRect(0, 0, W, H);
      c.fillStyle = 'rgba(103,190,214,.13)'; c.fillRect(0, y0, W, e); trait(c, 0, y0, W, y0, '#0E7490', 1.4); trait(c, 0, y1, W, y1, '#0E7490', 1.4);
      // axe optique
      c.save(); c.beginPath(); c.rect(0, y0, W, e); c.clip();
      for (k = -12; k < 26; k++) { var u = W * k / 14; trait(c, u - 900 * s, y0 - 900 * co, u + 900 * s, y0 + 900 * co, 'rgba(14,116,144,.13)', 1); }
      // ondelettes
      var xs = [0.14, 0.20, 0.26, 0.32], xs2 = [0.58, 0.64, 0.70, 0.76], r = R / NO, a = R / NO, b = R / NE;
      xs.forEach(function (u) { c.strokeStyle = 'rgba(11,79,124,.5)'; c.lineWidth = 1.3; c.beginPath(); c.arc(W * u, y0, r, 0, Math.PI); c.stroke(); });
      xs2.forEach(function (u) { c.strokeStyle = 'rgba(151,14,83,.5)'; c.lineWidth = 1.3; c.beginPath(); c.ellipse(W * u, y0, b, a, -P.a * RAD, 0, TAU); c.stroke(); });
      c.restore();
      var po = r, pe = R * q[1], de = R * q[0];
      trait(c, W * 0.10, y0 + Math.min(po, e), W * 0.36, y0 + Math.min(po, e), BL, 2.6);
      if (pe <= e) trait(c, W * 0.54 + de, y0 + pe, W * 0.80 + de, y0 + pe, MA, 2.6);
      // rayons
      var pente = q[0] / q[1];
      function rayon(x, col, pte, prof) {
        O.fleche(c, x, 4, x, y0 - 2, GR, 1.8, 8);
        var d = Math.min(prof, e); O.fleche(c, x, y0, x + pte * d, y0 + d, col, 2.6, 9);
        if (prof >= e) O.fleche(c, x + pte * e, y1, x + pte * e, H - 2, col, 2.2, 8);
        for (var j = 1; j <= 4; j++) { var yy = e * j / 5; if (yy < d - 8) { if (pte === null || col === BL) boule(c, x, y0 + yy, 3.2, col, '#fff'); else trait(c, x + pte * yy - 8, y0 + yy, x + pte * yy + 8, y0 + yy, col, 2); } }
      }
      rayon(W * 0.23, BL, 0, po); rayon(W * 0.67, MA, pente, pe);
      if (Math.abs(pente) > 0.004) trait(c, W * 0.67, y0, W * 0.67, y1, 'rgba(100,116,139,.6)', 1, [4, 4]);
      // repère de l'axe optique
      var ax = W * 0.455, ay = y0 + e * 0.6, l = e * 0.2; O.double(c, ax, ay, l * s, l * co, '#0E7490', 2, 8);
      E.pose('ax', ax, ay + l * co + 12, 'axe optique', '#0E7490', { ay: 0 });
      E.pose('o', W * 0.23 + 12, H * 0.1, 'champ ⟂ au plan de la figure', BL, { ax: 0, t: '0.82em' }); E.pose('e', W * 0.67 + 12, H * 0.1, 'champ dans le plan de la figure', MA, { ax: 0, t: '0.82em' });
      E.pose('o2', W * 0.23 + 10, H * 0.94, 'rayon ordinaire', BL, { ax: 0 }); E.pose('e2', W * 0.67 + 10, H * 0.94, 'rayon extraordinaire', MA, { ax: 0 });
      if (W < 480) { E.cacher('o'); E.cacher('e'); }
    }
    var g = O.grille(host), info = el('p', 'fig-val dyn-info');
    D.slider(g, 'angle entre l\'axe optique et la normale à la face', 0, 90, 1, P.a, deg, function (v) { P.a = v; dire(); });
    var p = el('p', 'dyn-btns'); g.parentNode.appendChild(p); host.appendChild(info);
    function dire() {
      var q = contact(), d = Math.atan(Math.abs(q[0]) / q[1]) / RAD, n = 1 / q[1];
      info.innerHTML = d < 0.05 ? (P.a === 0 ? 'La lumière se propage le long de l\'axe optique&nbsp;: les deux polarisations vont à la même vitesse et <b>suivent le même chemin</b>.' : 'L\'axe est dans la face&nbsp;: les deux rayons vont <b>tout droit, à des vitesses différentes</b>. C\'est la géométrie d\'une lame à retard.')
        : 'Le rayon extraordinaire est dévié de <b>' + nf(d, 1) + '°</b>, alors que la lumière arrive droit sur la face. À travers 1&nbsp;cm de cristal, il se décale de ' + nf(10 * Math.tan(d * RAD), 1) + '&nbsp;mm.';
      dessiner(0);
    }
    dire(); D.reserver(info, 'Le rayon extraordinaire est dévié de <b>6,2°</b>, alors que la lumière arrive droit sur la face. À travers 1&nbsp;cm de cristal, il se décale de 1,1&nbsp;mm.');
    O.animer(host, [S], dessiner, p);
  });

  /* ================================================================ 4. l'image double
     Rhomboèdre de clivage d'arête a, vu de dessus : ses faces sont des losanges d'angle obtus 101,9°, de demi-diagonales 0,630a et 0,777a.
     Le sommet A, où se rejoignent trois angles obtus, est en haut ; l'arête qui en descend penche vers l'extérieur de 0,327a, pour une
     hauteur de 0,945a. L'axe optique, à 45° de la face, se projette sur la petite diagonale. Le rayon extraordinaire s'écarte de
     l'axe de 6,2° : son image est décalée de tan(6,2°)·0,945a = 0,103a, à l'opposé de A. Elle est polarisée selon la petite
     diagonale, l'image ordinaire perpendiculairement. */
  O.figure('po-calcite', function (host) {
    var etroit = (host.clientWidth || 600) < 480;
    var S = carre(host, etroit ? 1 : 0.64, 'Une page imprimée, sur laquelle est posé un cristal de calcite en forme de losange : le texte est dédoublé sous le cristal. On déplace et on tourne le cristal à la main.');
    var P = { r: 28, pol: false, p: 75, x: 0.53, y: 0.5 }, page = null, M = 60, tire = null;
    S.cv.style.borderRadius = '14px'; S.cv.style.boxShadow = '0 8px 26px rgba(15,23,42,.22)';
    function imprimer() {                 // la page, avec une marge M tout autour
      var k = S.cv.width / S.W, W = S.W, H = S.H, T = W * (etroit ? 0.046 : 0.035), L = T * (etroit ? 1.62 : 1.58), i;
      page = document.createElement('canvas'); page.width = Math.round((W + 2 * M) * k); page.height = Math.round((H + 2 * M) * k);
      var c = page.getContext('2d'), g; c.scale(k, k); g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#FDFAF2'); g.addColorStop(1, '#F4ECDA'); c.fillStyle = g; c.fillRect(0, 0, W + 2 * M, H + 2 * M);
      c.translate(M, M); c.textBaseline = 'middle'; c.fillStyle = '#970E53'; c.textAlign = 'center'; c.font = 'italic 600 ' + (1.25 * T).toFixed(1) + 'px Georgia, "Times New Roman", serif';
      var lignes = ['Un rayon entre dans ce cristal, et il en sort', 'deux. L\'un suit la règle que suivent tous', 'les verres. L\'autre s\'en écarte, même', 'quand il arrive tout droit sur la face.', 'Posez la pierre sur un point : vous en', 'verrez deux. Tournez-la : l\'un reste en', 'place, l\'autre tourne autour de lui.'];
      var y = (H - (lignes.length - 1) * L - 4.6 * T) / 2 + 0.6 * T; c.fillText('Le cristal d\'Islande', W / 2, y);
      c.strokeStyle = 'rgba(151,14,83,.4)'; c.lineWidth = 1; c.beginPath(); c.moveTo(W / 2 - 3 * T, y + 1.15 * T); c.lineTo(W / 2 + 3 * T, y + 1.15 * T); c.stroke();
      c.fillStyle = '#1F2937'; c.textAlign = 'left'; c.font = T.toFixed(1) + 'px Georgia, "Times New Roman", serif';
      var larg = Math.max.apply(null, lignes.map(function (l) { return c.measureText(l).width; })), x = (W - larg) / 2; y += 2.35 * T;
      for (i = 0; i < lignes.length; i++) c.fillText(lignes[i], x, y + i * L);
      y += lignes.length * L - 0.1 * T; [-3, 0, 3].forEach(function (q) { c.beginPath(); c.arc(W / 2 + q * T, y, 0.19 * T, 0, TAU); c.fill(); });
    }
    function geo() {
      var a = S.W * (etroit ? 0.33 : 0.25), s = Math.sin(P.r * RAD), co = Math.cos(P.r * RAD), cx = P.x * S.W, cy = P.y * S.H;
      function pt(u, v) { return [cx + a * (u * co - v * s), cy + a * (u * s + v * co)]; }          // u selon la petite diagonale, v selon la grande
      return { a: a, cx: cx, cy: cy, A: pt(-0.63, 0), B: pt(0, 0.777), C: pt(0.63, 0), D: pt(0, -0.777), A1: pt(-0.957, 0), B1: pt(-0.327, 0.777), C1: pt(0.303, 0), D1: pt(-0.327, -0.777), dx: 0.103 * a * co, dy: 0.103 * a * s,
        h: [cx + (0.777 * a + 20) * s, cy - (0.777 * a + 20) * co], R: a };
    }
    function marque(G, k) { return [G.cx + k * G.R * Math.sin(P.p * RAD), G.cy - k * G.R * Math.cos(P.p * RAD)]; }
    function borner() {                   // tout reste dans la figure : le cristal, sa poignée et le polariseur
      var G = geo(), q = [G.A, G.B, G.C, G.D, G.A1, G.B1, G.D1].map(function (p) { return [p[0], p[1], 6]; }), W = S.W, H = S.H, x0 = 0, x1 = 0, y0 = 0, y1 = 0; q.push([G.h[0], G.h[1], 15]);
      if (P.pol) q.push([G.cx, G.cy, G.R + 12]);
      q.forEach(function (p) { x0 = Math.max(x0, p[2] - p[0]); x1 = Math.max(x1, p[0] + p[2] - W); y0 = Math.max(y0, p[2] - p[1]); y1 = Math.max(y1, p[1] + p[2] - H); });
      P.x += (x0 - x1) / W; P.y += (y0 - y1) / H;
    }
    function chemin(c, q) { c.beginPath(); q.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); }
    function poignee(c, p, col, sens) {
      c.save(); c.shadowColor = 'rgba(15,23,42,.4)'; c.shadowBlur = 6; c.shadowOffsetY = 1; c.fillStyle = '#fff'; c.beginPath(); c.arc(p[0], p[1], 11, 0, TAU); c.fill(); c.restore();
      c.strokeStyle = col; c.lineWidth = 1.9; c.lineCap = 'round'; c.beginPath(); c.arc(p[0], p[1], 5.2, sens - 2.2, sens + 1.7); c.stroke();
      var t = sens + 1.7, x = p[0] + 5.2 * Math.cos(t), y = p[1] + 5.2 * Math.sin(t), ux = -Math.sin(t), uy = Math.cos(t);
      c.fillStyle = col; c.beginPath(); c.moveTo(x + 4 * ux, y + 4 * uy); c.lineTo(x - 1.2 * ux - 3.2 * uy, y - 1.2 * uy + 3.2 * ux); c.lineTo(x - 1.2 * ux + 3.2 * uy, y - 1.2 * uy - 3.2 * ux); c.fill();
    }
    function dessiner() {
      if (!page) imprimer();
      borner();
      var c = S.ctx, W = S.W, H = S.H, G = geo(), a = G.a, ie = 0.5, io = 0.5, g;
      function feuille(x, y, al) { c.globalAlpha = al; c.drawImage(page, x - M, y - M, W + 2 * M, H + 2 * M); c.globalAlpha = 1; }
      if (P.pol) { ie = Math.pow(Math.sin((P.p - P.r) * RAD), 2); io = 1 - ie; }
      feuille(0, 0, 1);
      // l'ombre portée, du côté opposé à la lampe
      c.save(); c.shadowColor = 'rgba(30,41,59,.42)'; c.shadowBlur = 0.16 * a * S.cv.width / W; c.shadowOffsetX = 0.07 * a * S.cv.width / W; c.shadowOffsetY = 0.1 * a * S.cv.width / W; c.fillStyle = '#8FA3B0'; chemin(c, [G.A1, G.B1, G.B, G.C, G.D, G.D1]); c.fill(); c.restore();
      // ce que l'on voit à travers : deux images dont les lumières s'ajoutent
      c.save(); chemin(c, [G.A1, G.B1, G.B, G.C, G.D, G.D1]); c.clip(); c.fillStyle = '#000'; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'lighter'; feuille(0, 0, io); feuille(G.dx, G.dy, ie); c.restore();
      // les deux faces latérales visibles, qui partent du sommet A
      [[G.A, G.B, G.B1, G.A1], [G.A, G.D, G.D1, G.A1]].forEach(function (q) {
        var nx = q[1][1] - q[0][1], ny = q[0][0] - q[1][0], n = Math.hypot(nx, ny), mx = q[3][0] - q[0][0], my = q[3][1] - q[0][1]; if (nx * mx + ny * my < 0) n = -n;
        var l = 0.5 - 0.5 * (nx * 0.55 + ny * 0.83) / n; l = l * l * (3 - 2 * l);   // éclairage venu d'en haut à gauche : 0 à l'ombre, 1 en pleine lumière, sans saut
        var t = [150 + 105 * l, 186 + 69 * l, 202 + 53 * l].map(Math.round).join(',');
        chemin(c, q); g = c.createLinearGradient(q[0][0], q[0][1], q[0][0] + mx, q[0][1] + my); g.addColorStop(0, 'rgba(' + t + ',' + (0.44 + 0.2 * l) + ')'); g.addColorStop(1, 'rgba(150,186,202,' + (0.5 - 0.22 * l) + ')'); c.fillStyle = g; c.fill();
      });
      // les arêtes du fond, vues à travers la pierre
      c.strokeStyle = 'rgba(14,116,144,.22)'; c.lineWidth = 1; c.beginPath(); c.moveTo(G.B1[0], G.B1[1]); c.lineTo(G.C1[0], G.C1[1]); c.lineTo(G.D1[0], G.D1[1]); c.moveTo(G.C1[0], G.C1[1]); c.lineTo(G.C[0], G.C[1]); c.stroke();
      // la face du dessus : teinte légère, reflets fixes par rapport à la lampe
      c.save(); chemin(c, [G.A, G.B, G.C, G.D]); c.clip();
      c.fillStyle = 'rgba(190,226,238,.12)'; c.fillRect(0, 0, W, H);
      g = c.createLinearGradient(G.cx - 0.7 * a, G.cy - 0.7 * a, G.cx + 0.7 * a, G.cy + 0.7 * a); g.addColorStop(0, 'rgba(255,255,255,.38)'); g.addColorStop(0.22, 'rgba(255,255,255,.06)'); g.addColorStop(0.36, 'rgba(255,255,255,0)'); g.addColorStop(0.44, 'rgba(255,255,255,.13)'); g.addColorStop(0.5, 'rgba(255,255,255,.13)'); g.addColorStop(0.505, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(15,80,110,.13)');
      c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
      c.lineJoin = 'round'; c.strokeStyle = 'rgba(12,84,110,.6)'; c.lineWidth = 1.3; chemin(c, [G.A1, G.B1, G.B, G.C, G.D, G.D1]); c.stroke(); c.beginPath(); c.moveTo(G.A[0], G.A[1]); c.lineTo(G.A1[0], G.A1[1]); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 2; chemin(c, [G.A, G.B, G.C, G.D]); c.stroke(); c.strokeStyle = 'rgba(12,84,110,.5)'; c.lineWidth = 0.8; c.stroke();
      if (P.pol) {
        c.save(); c.beginPath(); c.arc(G.cx, G.cy, G.R, 0, TAU); c.clip(); c.fillStyle = 'rgba(51,58,74,.34)'; c.fillRect(0, 0, W, H);
        c.translate(G.cx, G.cy); c.rotate(P.p * RAD); c.strokeStyle = 'rgba(255,255,255,.07)'; c.lineWidth = 1; for (var i = -12; i <= 12; i++) { c.beginPath(); c.moveTo(i * G.R / 12, -G.R); c.lineTo(i * G.R / 12, G.R); c.stroke(); } c.restore();
        c.strokeStyle = MA; c.lineWidth = 3; c.beginPath(); c.arc(G.cx, G.cy, G.R, 0, TAU); c.stroke();
        [1, -1].forEach(function (k) { poignee(c, marque(G, k), MA, (P.p - 90) * RAD + (k < 0 ? Math.PI : 0)); });
      }
      poignee(c, G.h, BL, (P.r - 90) * RAD);
      info.innerHTML = P.pol ? 'Image ordinaire&nbsp;: <b>' + nf(100 * io, 0) + '&nbsp;%</b> · image extraordinaire&nbsp;: <b>' + nf(100 * ie, 0) + '&nbsp;%</b>' : 'L\'image extraordinaire est décalée selon la <b>petite diagonale</b> du losange.';
    }
    function ou(ev) { var r = S.cv.getBoundingClientRect(); return [(ev.clientX - r.left) * S.W / r.width, (ev.clientY - r.top) * S.H / r.height]; }
    function touche(q) {                  // ce qui se trouve sous le pointeur
      var G = geo(), u = [G.A1, G.B1, G.B, G.C, G.D, G.D1], d = false, i, j;
      function pres(p) { return Math.hypot(q[0] - p[0], q[1] - p[1]) < 20; }
      if (pres(G.h)) return 'tour';
      if (P.pol) { if (pres(marque(G, 1))) return 'pol1'; if (pres(marque(G, -1))) return 'pol-1'; if (Math.hypot(q[0] - G.cx, q[1] - G.cy) < G.R) return 'bouge'; }
      for (i = 0, j = 5; i < 6; j = i++) if ((u[i][1] > q[1]) !== (u[j][1] > q[1]) && q[0] < (u[j][0] - u[i][0]) * (q[1] - u[i][1]) / (u[j][1] - u[i][1]) + u[i][0]) d = !d;
      return d ? 'bouge' : '';
    }
    function curseur(t, actif) { S.cv.style.cursor = !t ? 'default' : actif ? 'grabbing' : 'grab'; }
    S.cv.style.touchAction = 'pan-y';     // hors du cristal, le doigt fait défiler la page
    S.cv.addEventListener('touchstart', function (ev) { if (ev.touches.length === 1 && touche(ou(ev.touches[0]))) ev.preventDefault(); }, { passive: false });
    S.cv.addEventListener('pointerdown', function (ev) {
      var q = ou(ev), t = touche(q); if (!t) return;
      tire = { t: t, x: P.x - q[0] / S.W, y: P.y - q[1] / S.H }; curseur(t, true);
      try { S.cv.setPointerCapture(ev.pointerId); } catch (x) { /* pointeur déjà relâché */ }
    });
    S.cv.addEventListener('pointermove', function (ev) {
      var q = ou(ev);
      if (!tire || !ev.buttons) { curseur(touche(q)); return; }
      var ang = Math.atan2(q[1] - P.y * S.H, q[0] - P.x * S.W) / RAD + 90;
      if (tire.t === 'bouge') { P.x = q[0] / S.W + tire.x; P.y = q[1] / S.H + tire.y; }
      else if (tire.t === 'tour') { P.r = (Math.round(ang) + 720) % 360; sr.set(P.r); }
      else { P.p = (Math.round(ang) + 720) % 180; sp.set(P.p); }
      dessiner();
    });
    ['pointerup', 'pointercancel'].forEach(function (n) { S.cv.addEventListener(n, function () { if (tire) curseur(tire.t); tire = null; }); });
    var g = O.grille(host), info = el('p', 'fig-val dyn-info');
    var sr = D.slider(g, 'rotation du cristal', 0, 360, 1, P.r, deg, function (v) { P.r = v; dessiner(); });
    var sp = D.slider(g, 'rotation du polariseur', 0, 180, 1, P.p, deg, function (v) { P.p = v; dessiner(); });
    function rangee() {                 // seul, le curseur du cristal est centré ; sinon, les deux sont côte à côte
      var a = sr.inp.parentNode.style;
      sp.inp.parentNode.style.display = P.pol ? '' : 'none';
      a.gridColumn = P.pol ? '' : '1 / -1'; a.justifySelf = P.pol ? '' : 'center'; a.width = P.pol ? '' : 'min(100%, max(50%, 16rem))';
    }
    rangee();
    var p = el('p', 'dyn-btns'); g.parentNode.appendChild(p); host.appendChild(info);
    var b = D.bouton(p, 'Poser un polariseur sur le cristal', function () { P.pol = !P.pol; b.textContent = P.pol ? 'Retirer le polariseur' : 'Poser un polariseur sur le cristal'; rangee(); dessiner(); });
    D.observer(host, function () { if (S.mesurer()) { page = null; dessiner(); } });
    dessiner(); D.reserver(info, 'L\'image extraordinaire est décalée selon la <b>petite diagonale</b> du losange.');
  });

  /* ================================================================ 5. la grille de fils */
  O.figure('po-grille', function (host) {
    var S = carre(host, 0.42, 'Un champ électrique oblique arrive sur une grille de fils verticaux : seule sa composante horizontale traverse.'), E = O.etiquettes(S), t = 0, P = { a: 40 };
    function dessiner(dt) {
      t += dt * 2.6;
      var c = S.ctx, W = S.W, H = S.H, f = Math.cos(t), s = Math.sin(P.a * RAD), co = Math.cos(P.a * RAD), cy = H * 0.53, R = Math.min(H * 0.36, W * 0.115), X = [W * 0.14, W * 0.5, W * 0.86], k, j;
      c.clearRect(0, 0, W, H);
      [X[0], X[2]].forEach(function (x) { c.strokeStyle = '#DDE4EC'; c.lineWidth = 1; c.beginPath(); c.arc(x, cy, R, 0, TAU); c.stroke(); });
      trait(c, X[0] - R * s, cy + R * co, X[0] + R * s, cy - R * co, 'rgba(11,79,124,.35)', 1.2, [4, 4]);
      O.fleche(c, X[0], cy, X[0] + R * s * f, cy - R * co * f, BL, 3, 10);
      for (k = -4; k <= 4; k++) {
        var x = X[1] + k * R * 0.32, h = R * 1.15; c.strokeStyle = '#C98F5A'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, cy - h); c.lineTo(x, cy + h); c.stroke();
        for (j = -2; j <= 2; j++) boule(c, x + 1.2 * s * Math.sin(t), cy + j * h * 0.42 + R * 0.2 * co * Math.sin(t), 2.7, MA, '#fff');
      }
      O.fleche(c, X[0] + R * 1.12, cy, X[1] - R * 1.55, cy, GR, 1.6, 8); O.fleche(c, X[1] + R * 1.5, cy, X[2] - R * 1.12, cy, GR, 1.6, 8);
      trait(c, X[2] - R * s, cy, X[2] + R * s, cy, 'rgba(0,108,101,.35)', 1.2, [4, 4]);
      O.fleche(c, X[2], cy, X[2] + R * s * f, cy, VE, 3, 10);
      E.pose('a', X[0], 9, 'champ incident', BL); E.pose('b', X[1], 9, 'fils métalliques', '#8A5A2B'); E.pose('c', X[2], 9, 'champ transmis', VE);
    }
    var g = O.grille(host), info = el('p', 'fig-val dyn-info');
    D.slider(g, 'angle entre le champ et les fils', 0, 90, 1, P.a, deg, function (v) { P.a = v; dire(); });
    host.appendChild(info);
    function dire() { info.innerHTML = 'La grille transmet <b>' + nf(100 * Math.pow(Math.sin(P.a * RAD), 2), 0) + '&nbsp;%</b> de l\'intensité' + (P.a === 0 ? '&nbsp;: un champ parallèle aux fils est arrêté.' : P.a === 90 ? '&nbsp;: un champ perpendiculaire aux fils passe.' : '.'); dessiner(0); }
    dire(); D.reserver(info, 'La grille transmet <b>100&nbsp;%</b> de l\'intensité&nbsp;: un champ perpendiculaire aux fils passe.');
    O.animer(host, [S], dessiner);
  });

  /* ================================================================ 6. Brewster */
  O.figure('po-brewster', function (host) {
    var duo = el('div', 'dyn-duo'), h1 = el('div'), h2 = el('div'); duo.appendChild(h1); duo.appendChild(h2); host.appendChild(duo);
    var A = carre(h1, 0.86, 'Un rayon arrive sur du verre ; les électrons du verre oscillent perpendiculairement au rayon réfracté.'), G = carre(h2, 0.86, 'Part de la lumière réfléchie en fonction de l\'angle d\'incidence, pour les deux polarisations.'), EA = O.etiquettes(A), EG = O.etiquettes(G);
    var P = { i: 40, m: 'plan', n: 1.5 }, t = 0;
    function R(i, n) { var ci = Math.cos(i), r = Math.asin(Math.sin(i) / n), cr = Math.cos(r), s = (ci - n * cr) / (ci + n * cr), p = (n * ci - cr) / (n * ci + cr); return { s: s * s, p: p * p, r: r }; }
    function dessiner(dt) {
      t += dt * 3;
      var c = A.ctx, W = A.W, H = A.H, x = W / 2, y = H * 0.52, L = H * 0.46, i = P.i * RAD, q = R(i, P.n), ref = P.m === 'plan' ? q.p : q.s, col = P.m === 'plan' ? MA : BL, k, f = Math.sin(t);
      c.clearRect(0, 0, W, H); c.fillStyle = 'rgba(103,190,214,.18)'; c.fillRect(0, y, W, H - y); trait(c, 0, y, W, y, '#0E7490', 1.5); trait(c, x, y - L, x, y + L, '#94A3B8', 1, [4, 4]);
      var I = [-Math.sin(i), -Math.cos(i)], Rf = [Math.sin(i), -Math.cos(i)], T = [Math.sin(q.r), Math.cos(q.r)];
      O.fleche(c, x + L * I[0], y + L * I[1], x, y, col, 3.4, 11);
      c.globalAlpha = Math.max(0.12, Math.min(1, Math.sqrt(ref) * 1.6)); if (ref > 2e-4) O.fleche(c, x, y, x + L * Rf[0], y + L * Rf[1], col, 0.8 + 5 * Math.sqrt(ref), 11); c.globalAlpha = 1;
      if (ref <= 2e-4) trait(c, x, y, x + L * Rf[0], y + L * Rf[1], '#94A3B8', 1.2, [3, 5]);
      O.fleche(c, x, y, x + L * T[0], y + L * T[1], col, 3.2 * Math.sqrt(1 - ref), 11);
      // électrons du verre : ils oscillent selon le champ du rayon réfracté
      for (k = 1; k <= 4; k++) {
        var u = L * k * 0.2, ex = x + u * T[0], ey = y + u * T[1], g = 9 * Math.sin(t - k * 0.8);
        if (P.m === 'plan') { trait(c, ex - 11 * T[1], ey + 11 * T[0], ex + 11 * T[1], ey - 11 * T[0], 'rgba(184,104,10,.6)', 1.4); boule(c, ex + g * T[1], ey - g * T[0], 4, AM, '#fff'); }
        else { boule(c, ex, ey, 4 + 1.4 * Math.sin(t - k * 0.8), AM, '#fff'); }
      }
      c.strokeStyle = GR; c.lineWidth = 1.2; c.beginPath(); c.arc(x, y, L * 0.36, -Math.PI / 2 - i, -Math.PI / 2); c.stroke();
      EA.pose('i', x - 0.5 * L * Math.sin(i / 2), y - 0.5 * L * Math.cos(i / 2), nf(P.i, P.i % 1 ? 1 : 0) + '°', GR, { t: '0.8em' });
      EA.pose('v', 6, H - 8, 'verre', '#0E7490', { ax: 0, ay: 1 });
      EA.pose('r', W - 4, 6, ref < 2e-4 ? 'réflexion nulle' : 'réfléchi&nbsp;: ' + nf(100 * ref, ref < 0.1 ? 1 : 0) + '&nbsp;%', col, { ax: 1, ay: 0 });
      // courbes
      c = G.ctx; W = G.W; H = G.H; var ox = 34, oy = H - 24, w = W - ox - 8, h = oy - 18; c.clearRect(0, 0, W, H);
      function X(d) { return ox + w * d / 90; } function Y(v) { return oy - h * v; }
      trait(c, ox, oy, W - 4, oy, '#94A3B8', 1.2); trait(c, ox, oy, ox, 12, '#94A3B8', 1.2);
      [['s', BL], ['p', MA]].forEach(function (z) { c.strokeStyle = z[1]; c.lineWidth = 2.4; c.beginPath(); for (var d = 0; d <= 89.9; d += 0.5) { var v = R(d * RAD, P.n)[z[0]]; if (d) c.lineTo(X(d), Y(v)); else c.moveTo(X(d), Y(v)); } c.stroke(); boule(c, X(P.i), Y(q[z[0]]), 4.5, z[1], '#fff'); });
      var ib = Math.atan(P.n) / RAD; trait(c, X(ib), oy, X(ib), Y(0.42), '#64748B', 1, [3, 4]);
      EG.pose('b', X(ib), Y(0.44), 'Brewster<br>' + nf(ib, 1) + '°', GR, { ay: 1, t: '0.8em' });
      EG.pose('y', ox + 6, 4, 'part réfléchie', GR, { ax: 0, ay: 0, t: '0.8em' }); EG.pose('x', W - 6, oy + 5, 'angle d\'incidence', GR, { ax: 1, ay: 0, t: '0.8em' });
      EG.pose('u', ox - 5, Y(1), '1', GR, { ax: 1, t: '0.8em' }); EG.pose('z', ox - 5, Y(0), '0', GR, { ax: 1, t: '0.8em' }); EG.pose('d', X(30), oy + 5, '30°', GR, { ay: 0, t: '0.8em' });
    }
    var g = O.grille(host);
    var s = D.slider(g, 'angle d\'incidence', 0, 88, 0.1, P.i, function (v) { return nf(v, 1) + '°'; }, function (v) { P.i = Math.round(v * 10) / 10; dessiner(0); });
    O.choix(g.parentNode, [['plan', 'champ dans le plan de la figure'], ['perp', 'champ perpendiculaire']], P.m, function (v) { P.m = v; dessiner(0); });
    var p = el('p', 'dyn-btns'); g.parentNode.appendChild(p); D.bouton(p, 'Angle de Brewster', function () { P.i = 56.3; s.set(56.3); dessiner(0); });
    O.animer(host, [A, G], dessiner, p);
  });
})();
