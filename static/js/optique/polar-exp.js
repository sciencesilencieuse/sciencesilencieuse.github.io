/* Expériences de polarisation à refaire.
   Conteneurs :  po-scotch   bandes de scotch entre deux polariseurs, couleurs calculées
                 po-miroir   ce que l'on voit dans un miroir, un œil fermé, avec des lunettes polarisées
                 po-cinema   deux images superposées, séparées par les lunettes, tête penchée ou non
   Nécessite dynsys.js et optique/commun.js. */
(function () {
  'use strict';
  var D = window.Dyn, O = window.Opt;
  if (!D || !O) return;
  var el = D.el, nf = D.nf, TAU = D.TAU, RAD = O.RAD, J = O.J, BL = O.BL, MA = O.MA, VE = O.VE, GR = O.GR;
  function deg(v) { return Math.round(v) + '°'; }
  function toile(host, ratio, aria) { var S = D.scene(host, ratio, null, [0, 1, 0, 1]); S.cv.setAttribute('role', 'img'); S.cv.setAttribute('aria-label', aria); return S; }

  /* ================================================================ 1. les scotchs
     Chaque bande est une lame à retard dont les axes suivent sa longueur et sa largeur ; le retard Γ (nm) est le même pour
     toutes les longueurs d'onde, le déphasage vaut 2πΓ/λ. Chaque pixel connaît les bandes qui le couvrent (un bit par bande) ;
     pour chaque combinaison, on propage la polarisation à travers les bandes, dans l'ordre, pour 46 longueurs d'onde. */
  O.figure('po-scotch', function (host) {
    var S = toile(host, 0.56, 'Des bandes de scotch superposées entre deux polariseurs : chaque épaisseur et chaque orientation prend une couleur différente.');
    var depart = [[0.5, 0.5, 52, 0.9], [0.32, 0.26, 52, 0.36], [0.63, 0.5, -30, 0.055], [0.47, 0.6, -30, 0.03], [0.46, 0.5, 9, 0.02], [0.5, 0.36, 76, 0.02], [0.62, 0.66, 66, 0.024]];
    // comme dans le film : deux couches à 45° partout, et deux autres à 75° sur une moitié seulement
    var film = [[0.5, 0.5, 45, 3], [0.5, 0.5, 45, 3], [0.18, 0.18, 75, 0.62], [0.18, 0.18, 75, 0.62], [0.62, 0.56, -30, 0.05], [0.4, 0.5, 9, 0.018], [0.5, 0.34, 76, 0.018]];
    var P = { b: 90, g: 330, L: null }, masque = null, w = 0, h = 0, cache = {}, vise = [0.42, 0.38], tire = null;
    function copie(modele) { return (modele || depart).map(function (q) { return { x: q[0], y: q[1], a: q[2], l: q[3] }; }); }
    P.L = copie();
    function masquer() {
      w = Math.min(760, Math.round(S.W * 1.4)); h = Math.round(w * S.H / S.W); masque = new Uint16Array(w * h);
      var r = h / w;
      P.L.forEach(function (q, k) {
        var s = Math.sin(q.a * RAD), c = Math.cos(q.a * RAD), bit = 1 << k, i, j, o = 0, dl = q.l / 2;
        for (j = 0; j < h; j++) for (i = 0; i < w; i++, o++) {
          var dx = i / w - q.x, dy = (j / w - q.y * r);
          if (Math.abs(dx * c + dy * s) < dl) masque[o] |= bit;     // distance à la ligne médiane, de direction (sin a, −cos a) à l'écran
        }
      });
    }
    function spectre(m) {
      var I = [], k, n;
      for (n = 0; n < O.L.length; n++) {
        var v = J.lineaire(0), d = TAU * P.g / O.L[n];
        for (k = 0; k < P.L.length; k++) if (m & (1 << k)) v = J.lame(v, P.L[k].a, d);
        var u = J.comp(v, P.b); I.push(u[0] * u[0] + u[1] * u[1]);
      }
      return I;
    }
    function couleur(m) { if (!cache[m]) cache[m] = O.versRGB(O.somme(spectre(m))); return cache[m]; }
    var tmp = document.createElement('canvas');
    function dessiner() {
      if (!masque) masquer();
      cache = {};
      var c = S.ctx, W = S.W, H = S.H, o, im, g = tmp.getContext('2d'), R = Math.min(W, H) * 0.485;
      tmp.width = w; tmp.height = h; im = g.createImageData(w, h);
      for (o = 0; o < masque.length; o++) { var q = couleur(masque[o]); im.data[4 * o] = q[0]; im.data[4 * o + 1] = q[1]; im.data[4 * o + 2] = q[2]; im.data[4 * o + 3] = 255; }
      g.putImageData(im, 0, 0);
      c.fillStyle = '#17090C'; c.fillRect(0, 0, W, H); c.imageSmoothingEnabled = true;
      c.save(); c.beginPath(); c.arc(W / 2, H / 2, R, 0, TAU); c.clip(); c.drawImage(tmp, 0, 0, W, H);
      c.lineWidth = 0.8; c.strokeStyle = 'rgba(255,255,255,.16)';
      P.L.forEach(function (b) { var s = Math.sin(b.a * RAD), co = Math.cos(b.a * RAD), x = b.x * W, y = b.y * H; [-1, 1].forEach(function (k) { var ex = x + k * b.l / 2 * W * co, ey = y + k * b.l / 2 * W * s; c.beginPath(); c.moveTo(ex - 2000 * s, ey + 2000 * co); c.lineTo(ex + 2000 * s, ey - 2000 * co); c.stroke(); }); });
      c.restore();
      // directions des deux polariseurs
      [[0, '#8EC5EE', 'polariseur'], [P.b, '#F08DB9', 'analyseur']].forEach(function (z, i) {
        var x = i ? W - 34 : 34, y = 34, s = 20 * Math.sin(z[0] * RAD), co = 20 * Math.cos(z[0] * RAD);
        c.strokeStyle = z[1]; c.lineWidth = 1.4; c.beginPath(); c.arc(x, y, 22, 0, TAU); c.stroke(); O.double(c, x, y, s, -co, z[1], 2, 7);
      });
      var vx = vise[0] * W, vy = vise[1] * H; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(vx, vy, 7, 0, TAU); c.stroke(); c.strokeStyle = '#1E293B'; c.lineWidth = 1; c.beginPath(); c.arc(vx, vy, 8.5, 0, TAU); c.stroke();
      spectreVise();
    }
    var S2 = toile(host, 0.2, 'Spectre de la lumière transmise au point visé.'), E2 = O.etiquettes(S2);
    function spectreVise() {
      var i = D.clamp(Math.floor(vise[0] * w), 0, w - 1), j = D.clamp(Math.floor(vise[1] * h), 0, h - 1), m = masque[j * w + i], I = spectre(m), q = O.css(couleur(m)), c = S2.ctx, W = S2.W, H = S2.H, n, N = 0;
      for (n = 0; n < P.L.length; n++) if (m & (1 << n)) N++;
      var x0 = Math.max(118, W * 0.22), pw = W - x0 - 10, y0 = H - 20, ph = y0 - 12;
      c.clearRect(0, 0, W, H);
      c.fillStyle = q; c.strokeStyle = '#64748B'; c.lineWidth = 1; c.beginPath(); c.arc(x0 / 2 - 8, H * 0.38, H * 0.25, 0, TAU); c.fill(); c.stroke();
      E2.pose('n', x0 / 2 - 8, H - 2, N ? N + ' couche' + (N > 1 ? 's' : '') + (W < 430 ? '' : ' de scotch') : 'sans scotch', '#334155', { ay: 1, t: '0.82em' });
      for (n = 0; n < I.length; n++) { c.fillStyle = O.css(O.mono(O.L[n])); c.fillRect(x0 + pw * n / I.length, y0 - ph * I[n], pw / I.length + 0.6, ph * I[n]); }
      c.strokeStyle = '#334155'; c.lineWidth = 1.6; c.beginPath(); for (n = 0; n < I.length; n++) { var x = x0 + pw * (n + 0.5) / I.length, y = y0 - ph * I[n]; if (n) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke();
      c.strokeStyle = '#94A3B8'; c.lineWidth = 1; c.beginPath(); c.moveTo(x0, 8); c.lineTo(x0, y0); c.lineTo(x0 + pw, y0); c.stroke();
      [400, 500, 600, 700].forEach(function (l) { E2.pose('l' + l, x0 + pw * (l - 400) / 300, y0 + 3, l === 700 ? '700 nm' : '' + l, GR, { ay: 0, ax: l === 700 ? 1 : 0.5, t: '0.78em' }); });
      E2.pose('t', x0 + 6, 2, 'part transmise', GR, { ax: 0, ay: 0, t: '0.78em' });
    }
    function sous(ev) { var r = S.cv.getBoundingClientRect(); return [(ev.clientX - r.left) / r.width, (ev.clientY - r.top) / r.height]; }
    S.cv.style.touchAction = 'pan-y'; S.cv.style.cursor = 'crosshair';
    S.cv.addEventListener('pointerdown', function (ev) {
      var q = sous(ev), i = Math.floor(q[0] * w), j = Math.floor(q[1] * h), m = masque[j * w + i] || 0, k = -1, n;
      for (n = 0; n < P.L.length; n++) if ((m & (1 << n)) && (k < 0 || P.L[n].l < P.L[k].l)) k = n;   // la plus étroite des bandes touchées
      vise = q; tire = k >= 0 ? { k: k, x: P.L[k].x - q[0], y: P.L[k].y - q[1] } : null; if (tire) try { S.cv.setPointerCapture(ev.pointerId); } catch (x) { /* pointeur déjà relâché */ }
      dessiner();
    });
    S.cv.addEventListener('pointermove', function (ev) { if (!tire || !ev.buttons) return; var q = sous(ev); vise = q = [D.clamp(q[0], 0, 0.999), D.clamp(q[1], 0, 0.999)]; P.L[tire.k].x = q[0] + tire.x; P.L[tire.k].y = q[1] + tire.y; masquer(); dessiner(); });
    ['pointerup', 'pointercancel'].forEach(function (n) { S.cv.addEventListener(n, function () { tire = null; }); });
    var g = O.grille(host);
    var sb = D.slider(g, 'direction de l\'analyseur', 0, 180, 1, P.b, deg, function (v) { tourner(false); P.b = v; dessiner(); });
    D.slider(g, 'retard produit par une couche', 100, 600, 5, P.g, function (v) { return Math.round(v) + ' nm'; }, function (v) { P.g = v; dessiner(); });
    var p = el('p', 'dyn-btns'); g.parentNode.appendChild(p);
    var avant = 0, self = { surveille: host, visible: true, anime: false, pas: function () { var t = performance.now(), dt = Math.min(0.5, (t - avant) / 1000); avant = t; P.b = (P.b + 11 * dt) % 180; sb.set(P.b); dessiner(); } };
    function tourner(oui) { self.anime = oui; bt.textContent = oui ? 'Arrêter l\'analyseur' : 'Tourner l\'analyseur'; if (oui) { avant = performance.now(); D.lancer(); } }
    var bt = D.bouton(p, 'Tourner l\'analyseur', function () { tourner(!self.anime); });
    D.bouton(p, 'Comme dans le film', function () { P.L = copie(film); vise = [0.4, 0.3]; masquer(); dessiner(); tourner(true); });
    D.bouton(p, 'Polariseurs croisés', function () { tourner(false); P.b = 90; sb.set(90); dessiner(); });
    D.bouton(p, 'Parallèles', function () { tourner(false); P.b = 0; sb.set(0); dessiner(); });
    D.bouton(p, '+ Une bande', function () { if (P.L.length >= 10) return; P.L.push({ x: 0.35 + 0.3 * Math.random(), y: 0.3 + 0.4 * Math.random(), a: Math.round(180 * Math.random()), l: 0.06 + 0.16 * Math.random() }); masquer(); dessiner(); });
    D.bouton(p, '− Une bande', function () { P.L.pop(); masquer(); dessiner(); });
    D.bouton(p, '↺ Revenir au départ', function () { tourner(false); P.b = 90; sb.set(90); P.L = copie(); vise = [0.42, 0.38]; masquer(); dessiner(); });
    D.enregistrer(self);
    D.observer(host, function () { var a = S.mesurer(), b = S2.mesurer(); if (a) masquer(); if (a || b) dessiner(); });
    dessiner();
  });

  /* ================================================================ 2. le miroir */
  O.figure('po-miroir', function (host) {
    var S = toile(host, 0.52, 'Votre visage dans le miroir, un œil fermé : selon les lunettes, le verre de l\'œil ouvert ou celui de l\'œil fermé paraît noir.'), E = O.etiquettes(S), P = { v: 'circ', f: 'g' };
    var S2 = toile(host, 0.34, 'Le trajet de la lumière, du verre au miroir puis au verre de l\'œil ouvert.'), E2 = O.etiquettes(S2);
    function passe(meme) { return P.v === 'circ' ? !meme : P.v === 'lin' ? meme : true; }     // la lumière du verre (le même que celui de l'œil ouvert, ou l'autre) revient-elle ?
    function visage() {
      var c = S.ctx, W = S.W, H = S.H, cx = W / 2, cy = H * 0.54, u = H * 0.0092, k;
      c.clearRect(0, 0, W, H);
      var mg = c.createLinearGradient(0, 0, W, H); mg.addColorStop(0, '#E8F0F5'); mg.addColorStop(0.5, '#F7FAFC'); mg.addColorStop(1, '#DCE7EE');
      c.fillStyle = mg; c.strokeStyle = '#94A3B8'; c.lineWidth = 5; c.beginPath(); c.roundRect(cx - 62 * u, 4, 124 * u, H - 8, 10); c.fill(); c.stroke();
      c.save(); c.clip();
      c.fillStyle = '#5B7A94'; c.beginPath(); c.ellipse(cx, cy + 62 * u, 46 * u, 24 * u, 0, 0, TAU); c.fill();
      c.fillStyle = '#E3B795'; c.fillRect(cx - 9 * u, cy + 24 * u, 18 * u, 20 * u);
      c.fillStyle = '#4A3428'; c.beginPath(); c.ellipse(cx, cy - 12 * u, 31 * u, 32 * u, 0, 0, TAU); c.fill();
      c.fillStyle = '#F0C8A6'; c.beginPath(); c.ellipse(cx, cy, 27 * u, 34 * u, 0, 0, TAU); c.fill();
      c.fillStyle = '#4A3428'; c.beginPath(); c.ellipse(cx, cy - 27 * u, 25 * u, 11 * u, 0, Math.PI, TAU); c.fill();
      c.strokeStyle = '#C08B69'; c.lineWidth = 1.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx, cy + 2 * u); c.quadraticCurveTo(cx + 5 * u, cy + 10 * u, cx - 1 * u, cy + 10 * u); c.stroke();
      c.strokeStyle = '#A8504A'; c.lineWidth = 2.4; c.beginPath(); c.arc(cx, cy + 13 * u, 8 * u, 0.25 * Math.PI, 0.75 * Math.PI); c.stroke();
      c.restore();
      for (k = 0; k < 2; k++) {          // k = 0 : à gauche dans le miroir, donc l'œil gauche
        var x = cx + (k ? 13 : -13) * u, y = cy - 5 * u, ferme = (k === 0) === (P.f === 'g'), noir = P.v !== 'rien' && !passe(!ferme);
        c.fillStyle = '#fff'; c.strokeStyle = '#5A4334'; c.lineWidth = 1.6;
        if (ferme) { c.beginPath(); c.arc(x, y - 2 * u, 6 * u, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); for (var j = -1; j <= 1; j++) { c.beginPath(); c.moveTo(x + j * 3.4 * u, y + 3.6 * u - Math.abs(j) * 0.9 * u); c.lineTo(x + j * 4.4 * u, y + 6.4 * u - Math.abs(j) * 1.4 * u); c.stroke(); } }
        else { c.beginPath(); c.ellipse(x, y, 6.6 * u, 4 * u, 0, 0, TAU); c.fill(); c.stroke(); c.fillStyle = '#3D6B57'; c.beginPath(); c.arc(x, y, 3.2 * u, 0, TAU); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(x, y, 1.5 * u, 0, TAU); c.fill(); }
        if (P.v !== 'rien') {
          c.beginPath(); c.roundRect(x - 11.4 * u, y - 8 * u, 22.8 * u, 17 * u, 6 * u); c.fillStyle = noir ? 'rgba(8,8,12,.97)' : 'rgba(70,80,95,.30)'; c.fill(); c.strokeStyle = '#1F2937'; c.lineWidth = 3; c.stroke();
        }
      }
      if (P.v !== 'rien') { c.strokeStyle = '#1F2937'; c.lineWidth = 3; c.beginPath(); c.moveTo(cx - 1.6 * u, cy - 6 * u); c.lineTo(cx + 1.6 * u, cy - 6 * u); c.moveTo(cx - 24.4 * u, cy - 7 * u); c.lineTo(cx - 28 * u, cy - 8.5 * u); c.moveTo(cx + 24.4 * u, cy - 7 * u); c.lineTo(cx + 28 * u, cy - 8.5 * u); c.stroke(); }
      var gch = P.f === 'g';
      if (W > 430) { E.pose('g', cx - 66 * u, cy - 5 * u, 'œil gauche,<br>' + (gch ? 'fermé' : 'ouvert'), GR, { ax: 1 }); E.pose('d', cx + 66 * u, cy - 5 * u, 'œil droit,<br>' + (gch ? 'ouvert' : 'fermé'), GR, { ax: 0 }); } else { E.cacher('g'); E.cacher('d'); }
    }
    function icone(c, x, y, r, st, col) {
      c.strokeStyle = '#DDE4EC'; c.lineWidth = 1; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
      if (st === 'h' || st === 'a') {
        var s = st === 'h' ? 1 : -1, a0 = -Math.PI / 2 - s * 2.3, a1 = -Math.PI / 2 + s * 2.3, q = r * 0.66; c.strokeStyle = col; c.lineWidth = 2.4; c.beginPath(); c.arc(x, y, q, a0, a1, s < 0); c.stroke();
        var ex = x + q * Math.cos(a1), ey = y + q * Math.sin(a1), tx = -s * Math.sin(a1), ty = s * Math.cos(a1); O.fleche(c, ex - 2 * tx, ey - 2 * ty, ex + 8 * tx, ey + 8 * ty, col, 2.4, 9);
      } else O.double(c, x, y, r * 0.8 * Math.sin(st * RAD), -r * 0.8 * Math.cos(st * RAD), col, 2.4, 7);
    }
    function trajet() {
      var c = S2.ctx, W = S2.W, H = S2.H, r = Math.min(H * 0.13, W * 0.045); c.clearRect(0, 0, W, H);
      ['a', 'v', 'm', 'o', 'f'].forEach(function (z) { [0, 1].forEach(function (i) { E2.cacher(z + i); }); }); E2.cacher('t1'); E2.cacher('t2'); E2.cacher('t3');
      if (P.v === 'rien') return;
      var X = [W * 0.17, W * 0.36, W * 0.53, W * 0.70, W * 0.87];
      E2.pose('t1', X[1], 8, 'à l\'aller', GR, { t: '0.8em' }); E2.pose('t2', X[2], 8, 'miroir', '#0E7490', { t: '0.8em' }); E2.pose('t3', X[3], 8, 'au retour', GR, { t: '0.8em' });
      c.fillStyle = 'rgba(103,190,214,.35)'; c.fillRect(X[2] - 5, 20, 10, H - 24); c.strokeStyle = '#0E7490'; c.lineWidth = 1.6; c.strokeRect(X[2] - 5, 20, 10, H - 24);
      [true, false].forEach(function (meme, i) {
        var y = H * (i ? 0.77 : 0.36), ok = passe(meme), col = meme ? BL : MA, al, re;
        if (P.v === 'circ') { al = meme ? 'h' : 'a'; re = meme ? 'a' : 'h'; } else if (P.v === 'lin') al = re = meme ? 45 : -45; else al = re = 0;
        E2.pose('v' + i, X[0], y, meme ? 'verre de l\'œil<br>ouvert' : 'verre de l\'œil<br>fermé', col, { t: '0.84em' });
        icone(c, X[1], y, r, al, col); icone(c, X[3], y, r, re, col);
        if (W > 430) O.fleche(c, X[1] - r - (X[1] - r - X[0]) * 0.32, y, X[1] - r - 3, y, GR, 1.4, 6); O.fleche(c, X[1] + r + 3, y, X[2] - 9, y, GR, 1.4, 6); O.fleche(c, X[2] + 9, y, X[3] - r - 3, y, GR, 1.4, 6);
        E2.pose('o' + i, X[4], y, ok ? '<b>passe</b><br>vu clair' : '<b>arrêtée</b><br>vu noir', ok ? VE : '#334155', { t: '0.84em' });
      });
    }
    function tout() {
      visage(); trajet();
      info.innerHTML = { circ: 'Lunettes circulaires&nbsp;: l\'œil ouvert <b>ne se voit pas lui-même</b>. Son verre est noir, et c\'est l\'œil fermé qui apparaît.', lin: 'Lunettes linéaires croisées&nbsp;: c\'est l\'inverse, l\'œil ouvert <b>se voit</b>, et le verre de l\'œil fermé est noir.', sol: 'Lunettes de soleil polarisées&nbsp;: les deux verres laissent passer la même direction, et <b>les deux yeux sont visibles</b>.' }[P.v];
    }
    var ctl = el('div', 'dyn-ctl'); host.appendChild(ctl);
    O.choix(ctl, [['circ', 'cinéma 3D, circulaires'], ['lin', 'cinéma 3D, linéaires'], ['sol', 'soleil, polarisées']], P.v, function (v) { P.v = v; tout(); });
    O.choix(ctl, [['g', 'fermer l\'œil gauche'], ['d', 'fermer l\'œil droit']], P.f, function (v) { P.f = v; tout(); });
    var info = el('p', 'fig-val dyn-info'); host.appendChild(info);
    D.observer(host, function () { var a = S.mesurer(), b = S2.mesurer(); if (a || b) tout(); });
    tout(); D.reserver(info, 'Lunettes de soleil polarisées&nbsp;: les deux verres laissent passer la même direction, et <b>les deux yeux sont visibles</b>.');
  });

  /* ================================================================ 3. le cinéma en relief */
  O.figure('po-cinema', function (host) {
    var S = toile(host, 0.46, 'L\'écran vu sans lunettes, puis par chaque œil à travers les lunettes, tête droite ou penchée.'), E = O.etiquettes(S), P = { m: 'lin', t: 0 };
    function scene(c, x, y, w, h, d, al) {  // d : décalage du premier plan (−1 pour l'œil gauche, +1 pour l'œil droit)
      c.globalAlpha = al; c.globalCompositeOperation = 'lighter';
      var t = document.createElement('canvas'), k = 2; t.width = Math.ceil(w * k); t.height = Math.ceil(h * k); var g = t.getContext('2d'); g.scale(k, k);
      g.fillStyle = '#86B7DB'; g.fillRect(0, 0, w, h); g.fillStyle = '#F4E3A1'; g.beginPath(); g.arc(w * 0.76 - d * w * 0.016, h * 0.24, h * 0.09, 0, TAU); g.fill();
      g.fillStyle = '#5E7F8E'; g.beginPath(); g.moveTo(0, h * 0.72); g.lineTo(w * 0.22, h * 0.34); g.lineTo(w * 0.42, h * 0.62); g.lineTo(w * 0.62, h * 0.42); g.lineTo(w, h * 0.72); g.lineTo(w, h); g.lineTo(0, h); g.fill();
      g.fillStyle = '#4E8A57'; g.fillRect(0, h * 0.7, w, h * 0.3);
      var bx = w * 0.45 - d * w * 0.055, by = h * 0.68, r = h * 0.2; g.fillStyle = '#C8372D'; g.beginPath(); g.arc(bx, by, r, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(bx - r * 0.35, by - r * 0.4, r * 0.22, 0, TAU); g.fill();
      c.drawImage(t, x, y, w, h); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    }
    function dessiner() {
      var c = S.ctx, W = S.W, H = S.H, m = 8, w = (W - 4 * m) / 3, h = Math.min(w * 0.72, H * 0.6), y = 24, f = P.m === 'lin' ? Math.pow(Math.sin(P.t * RAD), 2) : 0, k;
      c.clearRect(0, 0, W, H);
      [[0.5, 0.5], [1 - f, f], [f, 1 - f]].forEach(function (z, i) {
        var x = m + i * (w + m); c.fillStyle = '#000'; c.fillRect(x, y, w, h); scene(c, x, y, w, h, -1, z[0]); scene(c, x, y, w, h, 1, z[1]);
        E.pose('n' + i, x + w / 2, 10, ['sans lunettes', 'œil gauche', 'œil droit'][i], i === 1 ? BL : i === 2 ? MA : GR, { t: '0.86em' });
      });
      // lunettes penchées
      var cx = m + 1.5 * (w + m) + w / 2, cy = y + h + (H - y - h) * 0.52, u = Math.min((H - y - h) * 0.3, W * 0.05);
      c.save(); c.translate(cx, cy); c.rotate(P.t * RAD);
      [-1, 1].forEach(function (s) {
        c.fillStyle = 'rgba(70,80,95,.16)'; c.strokeStyle = '#1F2937'; c.lineWidth = 2.4; c.beginPath(); c.roundRect(s * 1.45 * u - 1.2 * u, -0.85 * u, 2.4 * u, 1.7 * u, 0.5 * u); c.fill(); c.stroke();
        var col = s < 0 ? BL : MA, x = s * 1.45 * u;
        if (P.m === 'lin') O.double(c, x, 0, 0.6 * u * (s < 0 ? -1 : 1) * 0.8, -0.6 * u, col, 2, 6);
        else { var a0 = s < 0 ? -2.6 : -0.5, a1 = s < 0 ? 1.6 : 2.0 + Math.PI / 6 - 0.0; c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.arc(x, 0, 0.5 * u, a0, a0 + (s < 0 ? 4.4 : -4.4), s > 0); c.stroke(); var e = a0 + (s < 0 ? 4.4 : -4.4), q = s < 0 ? 1 : -1, ex = x + 0.5 * u * Math.cos(e), ey = 0.5 * u * Math.sin(e); O.fleche(c, ex, ey, ex - q * 7 * Math.sin(e), ey + q * 7 * Math.cos(e), col, 2, 7); }
      });
      c.restore();
      E.pose('p', m + w / 2, cy, 'deux images<br>superposées', GR, { t: '0.86em' });
      info.innerHTML = f < 0.005 ? (P.m === 'circ' && P.t ? 'Le sens de rotation du champ ne dépend pas de l\'inclinaison de la tête&nbsp;: <b>chaque œil ne reçoit que son image</b>.' : 'Chaque œil ne reçoit que son image&nbsp;: le cerveau voit du <b>relief</b>.')
        : 'Chaque œil reçoit <b>' + nf(100 * f, 0) + '&nbsp;%</b> de l\'image destinée à l\'autre&nbsp;: l\'image se dédouble.';
    }
    var g = O.grille(host), info = el('p', 'fig-val dyn-info');
    D.slider(g, 'inclinaison de la tête', 0, 45, 1, P.t, deg, function (v) { P.t = v; dessiner(); });
    O.choix(g.parentNode, [['lin', 'polarisation rectiligne'], ['circ', 'polarisation circulaire']], P.m, function (v) { P.m = v; dessiner(); });
    host.appendChild(info);
    D.observer(host, function () { if (S.mesurer()) dessiner(); });
    dessiner(); D.reserver(info, 'Le sens de rotation du champ ne dépend pas de l\'inclinaison de la tête&nbsp;: <b>chaque œil ne reçoit que son image</b>.');
  });
})();
