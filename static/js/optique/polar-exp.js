/* Expériences de polarisation à refaire.
   Conteneurs :  po-scotch   bandes de scotch entre deux polariseurs, couleurs calculées
                 po-miroir   ce que l'on voit dans un miroir, un œil fermé, avec des lunettes polarisées
                 po-cinema   deux images superposées, séparées par les lunettes, tête penchée ou non
                 po-sucre    rotation de la polarisation dans une solution de glucose, vue de côté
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
     pour chaque combinaison, on propage la polarisation à travers les bandes, dans l'ordre, pour 46 longueurs d'onde.
     Une bande : centre x, y (en parts de la largeur et de la hauteur), direction a (degrés, depuis la verticale, vers la droite),
     largeur l et longueur g (en parts de la largeur de la figure). */
  O.figure('po-scotch', function (host) {
    var etroit = (host.clientWidth || 600) < 480, MAX = 16;
    var S = toile(host, 0.6, 'Des bandes de scotch superposées entre deux polariseurs : chaque épaisseur et chaque orientation prend une couleur différente.');
    var S2 = toile(host, etroit ? 0.56 : 0.2, 'Directions du polariseur et de l\'analyseur, et spectre de la lumière transmise au point visé.'), E2 = O.etiquettes(S2);
    S.cv.style.borderRadius = '14px'; S.cv.style.boxShadow = '0 8px 26px rgba(15,23,42,.28)'; S2.wrap.style.marginTop = '0.9em';
    var depart = [], film = [[0.5, 0.5, 45, 3, 3], [0.5, 0.5, 45, 3, 3], [0.18, 0.18, 75, 0.62, 3], [0.18, 0.18, 75, 0.62, 3], [0.62, 0.56, -30, 0.05, 3], [0.4, 0.5, 9, 0.018, 3], [0.5, 0.34, 76, 0.018, 3]];
    // quatre bandes en moulinet, chacune faite de trois couches de plus en plus petites : beige, bleu, puis rose
    [30, 60, 120, 150].forEach(function (a) {
      var d = 0.055, x = 0.5 + d * Math.cos(a * RAD), y = 0.437 + d * Math.sin(a * RAD) / 0.6;
      depart.push([x, y, a, 0.165, 0.55], [x, y, a, 0.112, 0.44], [x, y, a, 0.058, 0.32]);
    });
    var P = { b: 90, g: 330, L: null, disque: false }, w = 0, h = 0, masque = null, champs = {}, presents = [], vise = [0.645, 0.2], tire = null, sel = -1;
    var table = new Uint32Array(1 << MAX), tmp = document.createElement('canvas'), im = null, pix = null;
    function copie(m) { return m.map(function (q) { return { x: q[0], y: q[1], a: q[2], l: q[3], g: q[4] }; }); }
    P.L = copie(depart);
    function poser(k) {                 // pixels couverts par la bande k ; les bouts sont dentelés, comme au sortir du dévidoir
      var q = P.L[k], bit = 1 << k, non = ~bit, s = Math.sin(q.a * RAD), c = Math.cos(q.a * RAD), r = h / w, dl = q.l / 2, dg = q.g / 2, o = 0, i, j, y0 = q.y * r;
      for (j = 0; j < h; j++) {
        var dy = j / w - y0, u = -q.x * c + dy * s, v = -q.x * s - dy * c, du = c / w, dv = s / w;
        for (i = 0; i < w; i++, o++, u += du, v += dv) {
          var dedans = u < dl && u > -dl && v < dg && v > -dg;
          if (dedans && (v > dg - 0.007 || v < 0.007 - dg)) { var z = (u + 1) / 0.014; z -= Math.floor(z); dedans = dg - Math.abs(v) > 0.014 * Math.abs(z - 0.5); }
          if (dedans) masque[o] |= bit; else masque[o] &= non;
        }
      }
    }
    function recenser() { var vu = new Uint8Array(1 << MAX), o; presents = []; for (o = 0; o < masque.length; o++) if (!vu[masque[o]]) { vu[masque[o]] = 1; presents.push(masque[o]); } champs = {}; }
    function masquer(k) {
      if (k === undefined || !masque) {
        w = Math.min(1200, Math.round(S.W * 2)); h = Math.round(w * S.H / S.W); masque = new Uint16Array(w * h);
        tmp.width = w; tmp.height = h; im = tmp.getContext('2d').createImageData(w, h); pix = new Uint32Array(im.data.buffer);
        P.L.forEach(function (q, i) { poser(i); });
      } else poser(k);
      recenser();
    }
    function champ(m) {                 // la lumière qui sort des bandes, avant l'analyseur
      if (champs[m]) return champs[m];
      var F = [], k, n;
      for (n = 0; n < O.L.length; n++) { var v = J.lineaire(0), d = TAU * P.g / O.L[n]; for (k = 0; k < P.L.length; k++) if (m & (1 << k)) v = J.lame(v, P.L[k].a, d); F.push(v); }
      return (champs[m] = F);
    }
    function spectre(m) { return champ(m).map(function (v) { var u = J.comp(v, P.b); return u[0] * u[0] + u[1] * u[1]; }); }
    function couleur(m) { return O.versRGB(O.somme(spectre(m))); }
    function cadre(c, q) { c.translate(q.x * S.W, q.y * S.H); c.rotate(q.a * RAD); return [q.l * S.W, q.g * S.W]; }
    function poignee(q) {               // point de l'axe de la bande, dans la figure, par lequel on la tourne
      var W = S.W, H = S.H, s = Math.sin(q.a * RAD), co = -Math.cos(q.a * RAD), d = Math.min(q.g * W / 2 - 14, H * 0.4), r = null;
      [1, -1].forEach(function (z) { var x = q.x * W + z * d * s, y = q.y * H + z * d * co; if (!r && x > 14 && x < W - 14 && y > 14 && y < H - 14) r = { x: x, y: y, z: z }; });
      return r || { x: D.clamp(q.x * W + d * s, 14, W - 14), y: D.clamp(q.y * H + d * co, 14, H - 14), z: 1 };
    }
    function dessiner() {
      if (!masque) masquer();
      var c = S.ctx, W = S.W, H = S.H, o, g;
      presents.forEach(function (m) { var q = couleur(m); table[m] = (255 << 24 | q[2] << 16 | q[1] << 8 | q[0]) >>> 0; });
      for (o = 0; o < masque.length; o++) pix[o] = table[masque[o]];
      tmp.getContext('2d').putImageData(im, 0, 0);
      c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(tmp, 0, 0, W, H);
      // le plastique : un reflet en travers de chaque bande, des stries d'étirement et deux bords
      P.L.forEach(function (q, k) {
        c.save(); var t = cadre(c, q), l = t[0], n = Math.round(l / 9), i; g = c.createLinearGradient(-l / 2, 0, l / 2, 0);
        g.addColorStop(0, 'rgba(255,255,255,.10)'); g.addColorStop(0.35, 'rgba(255,255,255,.015)'); g.addColorStop(0.75, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.10)');
        if (l < W) { c.fillStyle = g; c.fillRect(-l / 2, -t[1] / 2, l, t[1]); }
        c.lineWidth = 0.7;
        for (i = 1; i < n && l < W; i++) { c.strokeStyle = (i * 7 + k) % 3 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.05)'; var x = -l / 2 + l * (i + 0.35 * Math.sin(9 * i + k)) / n; c.beginPath(); c.moveTo(x, -t[1] / 2 + 5); c.lineTo(x, t[1] / 2 - 5); c.stroke(); }
        [[-1, 'rgba(255,255,255,.34)'], [1, 'rgba(0,0,0,.30)']].forEach(function (z) { c.strokeStyle = z[1]; c.lineWidth = 0.9; c.beginPath(); c.moveTo(z[0] * l / 2, -t[1] / 2); c.lineTo(z[0] * l / 2, t[1] / 2); c.stroke(); });
        c.restore();
      });
      if (P.disque) {                   // projection : un disque de lumière dans une salle obscure
        var R = H * 0.47; g = c.createRadialGradient(W / 2, H / 2, R * 0.55, W / 2, H / 2, R); g.addColorStop(0, 'rgba(20,6,10,0)'); g.addColorStop(0.86, 'rgba(20,6,10,.22)'); g.addColorStop(1, 'rgba(20,6,10,.55)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
        g = c.createRadialGradient(W / 2, H / 2, R, W / 2, H / 2, W * 0.62); g.addColorStop(0, '#3B0E18'); g.addColorStop(0.25, '#26090F'); g.addColorStop(1, '#0E0406');
        c.fillStyle = g; c.beginPath(); c.rect(0, 0, W, H); c.arc(W / 2, H / 2, R, 0, TAU, true); c.fill();
      } else { g = c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.64); g.addColorStop(0, 'rgba(8,10,20,0)'); g.addColorStop(1, 'rgba(8,10,20,.38)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
      if (sel >= 0 && P.L[sel]) {
        var q = P.L[sel], p = poignee(q); c.save(); var t = cadre(c, q); c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 1.4; c.setLineDash([6, 5]); c.strokeRect(-t[0] / 2, -t[1] / 2, t[0], t[1]); c.restore();
        c.fillStyle = '#fff'; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 6; c.beginPath(); c.arc(p.x, p.y, 10, 0, TAU); c.fill(); c.shadowBlur = 0;
        c.strokeStyle = BL; c.lineWidth = 1.8; c.beginPath(); c.arc(p.x, p.y, 5, -2.4, 1.6); c.stroke(); O.fleche(c, p.x + 1.5, p.y + 5, p.x - 3.5, p.y + 4.4, BL, 1.6, 5);
      }
      var vx = vise[0] * W, vy = vise[1] * H; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 5; c.strokeStyle = '#fff'; c.lineWidth = 2.4; c.beginPath(); c.arc(vx, vy, 8, 0, TAU); c.stroke(); c.shadowBlur = 0;
      mesure();
    }
    function filtre(c, x, y, r, a, col) {   // un polariseur : disque gris et direction transmise
      var g = c.createLinearGradient(x - r, y - r, x + r, y + r); g.addColorStop(0, '#F1F5F9'); g.addColorStop(1, '#CBD5E1');
      c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
      c.save(); c.clip(); c.translate(x, y); c.rotate(a * RAD); c.strokeStyle = 'rgba(71,85,105,.22)'; c.lineWidth = 1; for (var i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(i * r / 4.5, -r); c.lineTo(i * r / 4.5, r); c.stroke(); } c.restore();
      c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
      O.double(c, x, y, 0.78 * r * Math.sin(a * RAD), -0.78 * r * Math.cos(a * RAD), col, 2.6, 9);
    }
    function mesure() {
      var i = D.clamp(Math.floor(vise[0] * w), 0, w - 1), j = D.clamp(Math.floor(vise[1] * h), 0, h - 1), m = masque[j * w + i], I = spectre(m), q = O.css(couleur(m)), c = S2.ctx, W = S2.W, H = S2.H, n, N = 0, T = { t: '0.84em', ay: 0 };
      for (n = 0; n < P.L.length; n++) if (m & (1 << n)) N++;
      c.clearRect(0, 0, W, H);
      var bas = etroit ? H * 0.46 : H, r = Math.min(etroit ? W * 0.1 : W * 0.052, (bas - 24) / 2), X = etroit ? [W / 6, W / 2, 5 * W / 6] : [W * 0.075, W * 0.215, W * 0.355], y = (bas - 22) / 2, yn = y + r + 5;
      filtre(c, X[0], y, r, 0, BL); filtre(c, X[1], y, r, P.b, MA);
      c.fillStyle = q; c.strokeStyle = 'rgba(51,65,85,.45)'; c.lineWidth = 1.2; c.beginPath(); c.roundRect(X[2] - r, y - r, 2 * r, 2 * r, r * 0.35); c.fill(); c.stroke();
      E2.pose('a', X[0], yn, 'polariseur', BL, T); E2.pose('b', X[1], yn, 'analyseur', MA, T);
      E2.pose('n', X[2], yn, N ? N + ' couche' + (N > 1 ? 's' : '') : 'sans scotch', '#334155', T);
      var x0 = etroit ? 8 : W * 0.46, pw = W - x0 - 8, y1 = H - 20, haut = (etroit ? bas + 16 : 16), ph = y1 - haut, g = c.createLinearGradient(x0, 0, x0 + pw, 0);
      for (n = 0; n < I.length; n += 3) g.addColorStop(n / (I.length - 1), O.css(O.mono(O.L[n])));
      function courbe() { for (n = 0; n < I.length; n++) c.lineTo(x0 + pw * n / (I.length - 1), y1 - ph * I[n]); }
      c.globalAlpha = 0.13; c.fillStyle = g; c.beginPath(); c.roundRect(x0, haut, pw, ph, 6); c.fill(); c.globalAlpha = 1;
      c.beginPath(); c.moveTo(x0, y1); courbe(); c.lineTo(x0 + pw, y1); c.closePath(); c.fill();
      c.strokeStyle = '#1E293B'; c.lineWidth = 2; c.lineJoin = 'round'; c.beginPath(); courbe(); c.stroke();
      [400, 500, 600, 700].forEach(function (l) { E2.pose('l' + l, x0 + pw * (l - 400) / 300, y1 + 3, l === 700 ? '700 nm' : '' + l, GR, { ay: 0, ax: l === 700 ? 1 : l === 400 ? 0 : 0.5, t: '0.78em' }); });
      E2.pose('t', x0, haut - 2, 'lumière transmise au point visé', GR, { ax: 0, ay: 1, t: '0.78em' });
    }
    function sous(ev) { var r = S.cv.getBoundingClientRect(); return [D.clamp((ev.clientX - r.left) / r.width, 0, 0.999), D.clamp((ev.clientY - r.top) / r.height, 0, 0.999)]; }
    S.cv.style.touchAction = 'pan-y'; S.cv.style.cursor = 'grab';
    S.cv.addEventListener('pointerdown', function (ev) {
      var q = sous(ev), m = masque[Math.floor(q[1] * h) * w + Math.floor(q[0] * w)] || 0, k = -1, n, p;
      if (sel >= 0 && P.L[sel]) { p = poignee(P.L[sel]); if (Math.hypot(q[0] * S.W - p.x, q[1] * S.H - p.y) < 20) { tire = { k: sel, tourne: p.z }; S.cv.style.touchAction = 'none'; } }
      if (!tire) {
        for (n = P.L.length - 1; n >= 0; n--) if ((m & (1 << n)) && (k < 0 || P.L[n].l < P.L[k].l)) k = n;   // la plus étroite des bandes touchées
        vise = q; sel = k; tire = k >= 0 ? { k: k, x: P.L[k].x - q[0], y: P.L[k].y - q[1] } : null;
      }
      if (tire) try { S.cv.setPointerCapture(ev.pointerId); } catch (x) { /* pointeur déjà relâché */ }
      dessiner();
    });
    S.cv.addEventListener('pointermove', function (ev) {
      if (!tire || !ev.buttons) return;
      var q = sous(ev), b = P.L[tire.k];
      if (tire.tourne) { var a = Math.atan2(tire.tourne * (q[0] - b.x) * S.W, -tire.tourne * (q[1] - b.y) * S.H) / RAD; b.a = Math.round(a); }
      else { vise = q; b.x = q[0] + tire.x; b.y = q[1] + tire.y; }
      masquer(tire.k); dessiner();
    });
    ['pointerup', 'pointercancel'].forEach(function (n) { S.cv.addEventListener(n, function () { tire = null; S.cv.style.touchAction = 'pan-y'; }); });
    var g = O.grille(host);
    var sb = D.slider(g, 'direction de l\'analyseur', 0, 180, 1, P.b, deg, function (v) { tourner(false); P.b = v; dessiner(); });
    D.slider(g, 'retard produit par une couche', 100, 600, 5, P.g, function (v) { return Math.round(v) + ' nm'; }, function (v) { P.g = v; champs = {}; dessiner(); });
    var p = el('p', 'dyn-btns'); g.parentNode.appendChild(p);
    var avant = 0, self = { surveille: host, visible: true, anime: false, pas: function () { var t = performance.now(), dt = Math.min(0.5, (t - avant) / 1000); avant = t; P.b = (P.b + 11 * dt) % 180; sb.set(P.b); dessiner(); } };
    function tourner(oui) { self.anime = oui; bt.textContent = oui ? 'Arrêter l\'analyseur' : 'Tourner l\'analyseur'; if (oui) { avant = performance.now(); D.lancer(); } }
    function disposer(m, disque, v) { P.L = copie(m); P.disque = disque; vise = v; sel = -1; masquer(); dessiner(); }
    var bt = D.bouton(p, 'Tourner l\'analyseur', function () { tourner(!self.anime); });
    D.bouton(p, 'Comme dans le film', function () { disposer(film, true, [0.42, 0.3]); tourner(true); });
    D.bouton(p, 'Polariseurs croisés', function () { tourner(false); P.b = 90; sb.set(90); dessiner(); });
    D.bouton(p, 'Parallèles', function () { tourner(false); P.b = 0; sb.set(0); dessiner(); });
    D.bouton(p, '+ Une bande', function () { if (P.L.length >= MAX) return; P.L.push({ x: 0.3 + 0.4 * Math.random(), y: 0.3 + 0.4 * Math.random(), a: Math.round(180 * Math.random()), l: 0.06 + 0.1 * Math.random(), g: 0.4 + 0.4 * Math.random() }); sel = P.L.length - 1; masquer(sel); dessiner(); });
    D.bouton(p, '− Une bande', function () { if (!P.L.length) return; if (sel < 0) sel = P.L.length - 1; P.L.splice(sel, 1); sel = -1; masquer(); dessiner(); });
    D.bouton(p, '↺ Revenir au départ', function () { tourner(false); P.b = 90; sb.set(90); disposer(depart, false, [0.645, 0.2]); });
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

  /* ================================================================ 3. le cinéma
     Les lunettes sont vues du côté de celui qui les porte : l'œil gauche est à gauche. */
  O.figure('po-cinema', function (host) {
    var etroit = (host.clientWidth || 600) < 480;
    var S = toile(host, etroit ? 1.2 : 0.66, 'L\'écran vu sans lunettes, puis par chaque œil à travers les lunettes, tête droite ou penchée.'), E = O.etiquettes(S), P = { m: 'lin', t: 0 }, vues = null;
    function peindre(w, h, d) {          // la vue de l'œil gauche (d = −1) ou droit (d = +1) : les objets proches se décalent à l'envers des lointains
      var t = document.createElement('canvas'), k = 3, g, i; t.width = Math.ceil(w * k); t.height = Math.ceil(h * k); var c = t.getContext('2d'); c.scale(t.width / 100, t.height / 66);
      g = c.createLinearGradient(0, 0, 0, 44); g.addColorStop(0, '#27407A'); g.addColorStop(0.45, '#8C6BA8'); g.addColorStop(0.75, '#F09A7E'); g.addColorStop(1, '#FBD79A'); c.fillStyle = g; c.fillRect(0, 0, 100, 66);
      var sx = 74 + 1.4 * d; g = c.createRadialGradient(sx, 34, 0, sx, 34, 22); g.addColorStop(0, 'rgba(255,240,190,.95)'); g.addColorStop(0.2, 'rgba(255,226,160,.55)'); g.addColorStop(1, 'rgba(255,210,150,0)'); c.fillStyle = g; c.fillRect(0, 0, 100, 66);
      c.fillStyle = '#FFF6D8'; c.beginPath(); c.arc(sx, 34, 3.6, 0, TAU); c.fill();
      function crete(pts, col, dec) { c.fillStyle = col; c.beginPath(); c.moveTo(-6, 66); pts.forEach(function (q) { c.lineTo(q[0] + dec, q[1]); }); c.lineTo(106, 66); c.fill(); }
      crete([[-6, 38], [8, 30], [17, 34], [30, 23], [41, 33], [52, 28], [63, 37], [78, 31], [90, 37], [106, 32]], '#7A6A9E', 1.2 * d);
      crete([[-6, 41], [10, 36], [22, 41], [38, 35], [56, 42], [72, 38], [86, 42], [106, 37]], '#4F4C82', 0.7 * d);
      g = c.createLinearGradient(0, 44, 0, 66); g.addColorStop(0, '#E9A98C'); g.addColorStop(0.35, '#8F6F9E'); g.addColorStop(1, '#2C3F70'); c.fillStyle = g; c.fillRect(-6, 44, 112, 22);
      c.fillStyle = 'rgba(255,240,200,.5)'; for (i = 0; i < 7; i++) c.fillRect(sx - 5 + i * 0.5, 45.5 + 2.1 * i, 10 - i, 0.7);
      crete([[-6, 56], [8, 54], [20, 58], [34, 62], [48, 66]], '#1E2A4D', -0.8 * d);
      [[4, 9], [10, 12], [16, 8]].forEach(function (a) { var x = a[0] - 0.8 * d; c.beginPath(); c.moveTo(x, 57 - a[1]); c.lineTo(x + 2.4, 58); c.lineTo(x - 2.4, 58); c.fill(); });
      // la montgolfière, devant l'écran
      var bx = 43 - 4.6 * d, by = 22, R = 13; function bord(f) { c.beginPath(); c.moveTo(bx - f * 2.4, by + 19); c.bezierCurveTo(bx - f * 5, by + 13, bx - f * R, by + 9, bx - f * R, by); c.bezierCurveTo(bx - f * R, by - 17.5, bx + f * R, by - 17.5, bx + f * R, by); c.bezierCurveTo(bx + f * R, by + 9, bx + f * 5, by + 13, bx + f * 2.4, by + 19); c.closePath(); c.fill(); }
      [[1, '#C22F3A'], [0.74, '#F6C445'], [0.46, '#C22F3A'], [0.17, '#F6C445']].forEach(function (z) { c.fillStyle = z[1]; bord(z[0]); });
      g = c.createRadialGradient(bx + 5, by - 5, 1, bx, by, 17); g.addColorStop(0, 'rgba(255,255,255,.42)'); g.addColorStop(0.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(50,10,50,.42)'); c.fillStyle = g; bord(1);
      c.strokeStyle = '#4A2A22'; c.lineWidth = 0.45; c.beginPath(); c.moveTo(bx - 2.2, by + 19); c.lineTo(bx - 1.8, by + 23); c.moveTo(bx + 2.2, by + 19); c.lineTo(bx + 1.8, by + 23); c.stroke(); c.fillStyle = '#7A4A2C'; c.beginPath(); c.roundRect(bx - 2.3, by + 22.6, 4.6, 3.6, 0.8); c.fill();
      return t;
    }
    function signe(c, x, y, r, s, col, a, ep) {   // la polarisation : une direction (a, en degrés) ou un sens de rotation
      if (P.m === 'lin') { O.double(c, x, y, r * Math.sin(a * RAD), -r * Math.cos(a * RAD), col, ep, 3.6 * ep); return; }
      var z = s < 0 ? 1 : -1, a0 = (a - s * 45) * RAD - Math.PI / 2 - z * 2.35, a1 = a0 + z * 4.7, q = r * 0.76; c.strokeStyle = col; c.lineWidth = ep; c.lineCap = 'round'; c.beginPath(); c.arc(x, y, q, a0, a1, z < 0); c.stroke();
      var ex = x + q * Math.cos(a1), ey = y + q * Math.sin(a1), tx = -z * Math.sin(a1), ty = z * Math.cos(a1), n = 2.6 * ep;   // la pointe, dans le sens de rotation
      c.fillStyle = col; c.beginPath(); c.moveTo(ex + 1.5 * n * tx, ey + 1.5 * n * ty); c.lineTo(ex - 0.3 * n * tx - n * ty, ey - 0.3 * n * ty + n * tx); c.lineTo(ex - 0.3 * n * tx + n * ty, ey - 0.3 * n * ty - n * tx); c.closePath(); c.fill();
    }
    function lunettes(c, cx, cy, u) {
      c.save(); c.translate(cx, cy); c.rotate(P.t * RAD);
      function verre(s, e) { c.beginPath(); c.roundRect(s * 1.5 * u - (1.22 + e) * u, -(0.86 + e) * u, 2 * (1.22 + e) * u, 2 * (0.86 + e) * u, [(0.42 + e) * u, (0.42 + e) * u, (0.62 + e) * u, (0.62 + e) * u]); }
      c.shadowColor = 'rgba(15,23,42,.35)'; c.shadowBlur = 0.35 * u; c.shadowOffsetY = 0.12 * u;
      var g = c.createLinearGradient(0, -u, 0, u); g.addColorStop(0, '#3B4658'); g.addColorStop(0.5, '#1B2331'); g.addColorStop(1, '#0F1520'); c.fillStyle = g;
      c.beginPath(); c.roundRect(-0.5 * u, -0.72 * u, u, 0.5 * u, 0.2 * u); c.fill();
      [-1, 1].forEach(function (s) { verre(s, 0.2); c.fill(); c.beginPath(); c.roundRect(s * 2.98 * u - 0.24 * u, -0.72 * u, 0.48 * u, 0.62 * u, 0.14 * u); c.fill(); });
      c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetY = 0;
      [-1, 1].forEach(function (s) {
        g = c.createLinearGradient(s * 1.5 * u - u, -u, s * 1.5 * u + u, u); g.addColorStop(0, '#DCE3EA'); g.addColorStop(0.5, '#B4BFCB'); g.addColorStop(1, '#94A2B2'); verre(s, 0); c.fillStyle = g; c.fill();
        c.save(); c.clip(); c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.moveTo(s * 1.5 * u - 0.75 * u, -u); c.lineTo(s * 1.5 * u - 0.15 * u, -u); c.lineTo(s * 1.5 * u - 0.95 * u, u); c.lineTo(s * 1.5 * u - 1.55 * u, u); c.fill(); c.restore();
        signe(c, s * 1.5 * u, 0, 0.66 * u, s, s < 0 ? BL : MA, s * 45, Math.max(2, 0.075 * u));
      });
      c.restore();
    }
    function dessiner() {
      var c = S.ctx, W = S.W, H = S.H, m = etroit ? 6 : 14, w = (W - 2 * m - 4) / 3, h = w * 0.66, y = 24, f = P.m === 'lin' ? Math.pow(Math.sin(P.t * RAD), 2) : 0;
      if (!vues) vues = [peindre(w, h, -1), peindre(w, h, 1)];
      c.clearRect(0, 0, W, H);
      [[0.5, 0.5], [1 - f, f], [f, 1 - f]].forEach(function (z, i) {
        var x = 2 + i * (w + m), col = i === 1 ? BL : i === 2 ? MA : '#94A3B8';
        c.save(); c.shadowColor = 'rgba(15,23,42,.35)'; c.shadowBlur = 12; c.shadowOffsetY = 4; c.fillStyle = '#05070C'; c.beginPath(); c.roundRect(x, y, w, h, 7); c.fill(); c.restore();
        c.save(); c.beginPath(); c.roundRect(x, y, w, h, 7); c.clip(); c.globalCompositeOperation = 'lighter'; [0, 1].forEach(function (k) { if (z[k] > 0.001) { c.globalAlpha = z[k]; c.drawImage(vues[k], x, y, w, h); } }); c.restore();
        c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.roundRect(x, y, w, h, 7); c.stroke();
        E.pose('n' + i, x + w / 2, 10, ['sans lunettes', 'œil gauche', 'œil droit'][i], i ? col : GR, { t: '0.9em' });
      });
      // les lunettes ; leur place est prévue pour toutes les inclinaisons
      var y1 = y + h + 12, bas = etroit ? H - 86 : H, cx = W / 2, cy = (y1 + bas) / 2, u = Math.min((bas - y1) / 2 / 3.15, W * (etroit ? 0.086 : 0.066)), r = 3.7 * u;
      c.strokeStyle = 'rgba(100,116,139,.45)'; c.lineWidth = 1.2; c.setLineDash([4, 5]); c.beginPath(); c.moveTo(cx - r, cy); c.lineTo(cx + r, cy); c.stroke(); c.setLineDash([]);
      if (P.t > 3) { c.strokeStyle = '#B8680A'; c.lineWidth = 1.8; c.beginPath(); c.arc(cx, cy, r * 0.97, 0, P.t * RAD); c.stroke(); E.pose('t', cx + r * 0.97 * Math.cos(P.t * RAD / 2) + 5, cy + r * 0.97 * Math.sin(P.t * RAD / 2), P.t + '°', '#B8680A', { ax: 0 }); } else E.cacher('t');
      lunettes(c, cx, cy, u);
      // à gauche ce que l'écran envoie, à droite ce que chaque œil reçoit
      var gx = etroit ? W * 0.22 : W * 0.125, dx = etroit ? W * 0.75 : W * 0.875, ty = etroit ? H - 78 : cy - 58, py = etroit ? H - 34 : cy + 4, rr = etroit ? 17 : 23;
      E.pose('g', gx, ty, 'l\'écran envoie', GR, { t: '0.86em' }); E.pose('d', dx, ty, 'l\'œil reçoit', GR, { t: '0.86em' });
      [-1, 1].forEach(function (s) {
        var x = gx + s * rr * 1.3, col = s < 0 ? BL : MA; c.fillStyle = s < 0 ? 'rgba(11,79,124,.08)' : 'rgba(151,14,83,.08)'; c.beginPath(); c.arc(x, py, rr, 0, TAU); c.fill(); signe(c, x, py, rr * 0.72, s, col, s * 45, 2.2);
        E.pose('i' + s, x, py + rr + 3, s < 0 ? 'gauche' : 'droite', col, { ay: 0, t: '0.78em' });
        var bw = etroit ? 82 : Math.min(118, W * 0.18), bx = dx - bw / 2, by = py + (s < 0 ? -16 : 16), bh = 13;
        c.save(); c.beginPath(); c.roundRect(bx, by - bh / 2, bw, bh, bh / 2); c.clip(); c.fillStyle = s < 0 ? BL : MA; c.fillRect(bx, by - bh, bw, 2 * bh); c.fillStyle = s < 0 ? MA : BL; c.fillRect(bx + bw * (1 - f), by - bh, bw * f, 2 * bh); c.restore();
        E.pose('b' + s, bx - 6, by, s < 0 ? 'G' : 'D', col, { ax: 1, t: '0.86em' });
      });
      info.innerHTML = f < 0.005 ? (P.m === 'circ' && P.t ? 'Le sens de rotation du champ ne dépend pas de l\'inclinaison de la tête&nbsp;: <b>chaque œil ne reçoit que son image</b>.' : 'Chaque œil ne reçoit que son image&nbsp;: le cerveau voit du <b>relief</b>.')
        : 'Chaque œil reçoit <b>' + nf(100 * f, 0) + '&nbsp;%</b> de l\'image destinée à l\'autre&nbsp;: l\'image se dédouble.';
    }
    var g = O.grille(host), info = el('p', 'fig-val dyn-info');
    D.slider(g, 'inclinaison de la tête', 0, 45, 1, P.t, deg, function (v) { P.t = v; dessiner(); });
    O.choix(g.parentNode, [['lin', 'polarisation rectiligne'], ['circ', 'polarisation circulaire']], P.m, function (v) { P.m = v; dessiner(); });
    host.appendChild(info);
    D.observer(host, function () { if (S.mesurer()) { vues = null; dessiner(); } });
    dessiner(); D.reserver(info, 'Le sens de rotation du champ ne dépend pas de l\'inclinaison de la tête&nbsp;: <b>chaque œil ne reçoit que son image</b>.');
  });

  /* ================================================================ 4. le sucre
     Une solution de glucose fait tourner la polarisation de [α](λ)·z·c. On suppose la dispersion [α] ∝ 1/(λ² − λ0²), λ0 = 146 nm,
     et [α] = 52,7° par dm et par g/cm³ dans le jaune. Le liquide diffuse un peu de lumière sur le côté : un électron n'émet pas
     le long de son oscillation, la part diffusée vers l'observateur est donc cos²(θ − ε), où θ est l'angle du champ avec la verticale et
     ε l'inclinaison du regard dans le liquide, après réfraction à l'entrée du tube (rayon arrivant à la hauteur y : ε = i − r). */
  O.figure('po-sucre', function (host) {
    var etroit = (host.clientWidth || 600) < 480, LONG = 10, NZ = 420, NY = 56, N = etroit ? 5 : 8;   // tube de 10 dm
    var S = toile(host, etroit ? 0.56 : 0.27, 'Un tube d\'eau sucrée traversé par une lumière blanche polarisée, vu de côté : des bandes colorées obliques le parcourent.'), E = O.etiquettes(S);
    var S2 = toile(host, etroit ? 0.23 : 0.115, 'Direction de vibration du rouge, du vert et du bleu en plusieurs points du tube.'), E2 = O.etiquettes(S2);
    S.cv.style.borderRadius = '14px'; S.cv.style.boxShadow = '0 8px 26px rgba(15,23,42,.28)'; S2.wrap.style.marginTop = '0.7em';
    var P = { a: 0, c: 70, b: 90 }, tmp = document.createElement('canvas'), im, C = null, eps = [], ROSE = '#E0559B', CIEL = '#8EC5EE', TROIS = [[650, '#D92B2B'], [540, '#12924A'], [450, '#2456D6']], j;
    tmp.width = NZ; tmp.height = NY; im = tmp.getContext('2d').createImageData(NZ, NY);
    for (j = 0; j < NY; j++) { var q = 1 - 2 * (j + 0.5) / NY; eps.push(Math.asin(q) - Math.asin(q / 1.45)); }
    function tour(l) { var u = l * l / 1e6; return 52.7 * (0.34744 - 0.0213) / (u - 0.0213) * P.c / 100; }   // degrés par dm
    function calculer() {
      C = []; var rho = O.L.map(function (l) { return 2 * RAD * tour(l) * LONG; });
      for (var i = 0; i < NZ; i++) { var s = [0, 0, 0, 0, 0, 0]; for (var k = 0; k < rho.length; k++) { var co = Math.cos(rho[k] * i / NZ), si = Math.sin(rho[k] * i / NZ), p = O.P[k]; for (var n = 0; n < 3; n++) { s[n] += p[n] * co; s[n + 3] += p[n] * si; } } C.push(s); }
    }
    function filtre(c, x, y, r, a, col, fond) {
      c.fillStyle = fond; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.strokeStyle = col; c.lineWidth = 2.2; c.stroke();
      O.double(c, x, y, 0.8 * r * Math.sin(a * RAD), -0.8 * r * Math.cos(a * RAD), col, 2.4, 9);
    }
    function dessiner() {
      if (!C) calculer();
      var c = S.ctx, W = S.W, H = S.H, d = im.data, o = 0, i, n, g;
      for (var y = 0; y < NY; y++) {
        var ph = 2 * (P.a * RAD - eps[y]), cp = Math.cos(ph), sp = Math.sin(ph), v = 1 - 2 * (y + 0.5) / NY, f = 0.25 + 0.75 * Math.sqrt(1 - v * v);
        for (i = 0; i < NZ; i++, o += 4) {
          var s = C[i], u = O.versRGB([0, 1, 2].map(function (n) { return f * (0.5 + 0.5 * (s[n] * cp - s[n + 3] * sp)); })); d[o] = u[0]; d[o + 1] = u[1]; d[o + 2] = u[2]; d[o + 3] = 255;
        }
      }
      tmp.getContext('2d').putImageData(im, 0, 0);
      g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0A0F1C'); g.addColorStop(1, '#141B2D'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      var ym = etroit ? H * 0.38 : H * 0.47, r = etroit ? W * 0.07 : W * 0.045, x0 = etroit ? W * 0.2 : W * 0.17, x1 = etroit ? W * 0.8 : W * 0.83, R = etroit ? W * 0.075 : W * 0.05, xp = x0 - r - (etroit ? 10 : 22), xa = x1 + r + (etroit ? 10 : 22);
      // le faisceau, puis le tube
      c.fillStyle = 'rgba(255,250,225,.55)'; c.fillRect(0, ym - 3, x0, 6);
      c.save(); c.shadowColor = 'rgba(160,190,255,.35)'; c.shadowBlur = 18; c.fillStyle = '#000'; c.beginPath(); c.roundRect(x0, ym - R, x1 - x0, 2 * R, 7); c.fill(); c.restore();
      c.save(); c.beginPath(); c.roundRect(x0, ym - R, x1 - x0, 2 * R, 7); c.clip(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(tmp, x0, ym - R, x1 - x0, 2 * R);
      g = c.createLinearGradient(0, ym - R, 0, ym + R); g.addColorStop(0.06, 'rgba(255,255,255,0)'); g.addColorStop(0.17, 'rgba(255,255,255,.34)'); g.addColorStop(0.27, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(x0, ym - R, x1 - x0, 2 * R); c.restore();
      c.strokeStyle = 'rgba(203,213,225,.75)'; c.lineWidth = 1.5; c.beginPath(); c.roundRect(x0, ym - R, x1 - x0, 2 * R, 7); c.stroke();
      // les deux polariseurs ; celui de sortie prend la couleur transmise
      var I = O.L.map(function (l) { return Math.pow(Math.cos((P.a + tour(l) * LONG - P.b) * RAD), 2); }), u = O.versRGB(O.somme(I));
      c.fillStyle = O.css(u, 0.75); c.fillRect(xa, ym - 3, W - xa, 6);
      filtre(c, xp, ym, r, P.a, CIEL, '#1E2A40'); filtre(c, xa, ym, r, P.b, '#fff', O.css(u)); c.strokeStyle = ROSE; c.lineWidth = 2.6; c.beginPath(); c.arc(xa, ym, r, 0, TAU); c.stroke();
      var T = { t: '0.82em', ay: 0, ombre: false }, yl = ym + Math.max(r, R) + 8;
      E.pose('p', xp, yl, 'polariseur', CIEL, T); E.pose('a', xa, yl, 'analyseur', '#F08DB9', T); E.pose('t', (x0 + x1) / 2, etroit ? H - 30 : yl, 'solution de glucose, 1 m, vue de côté', '#CBD5E1', T);
      // les cadrans
      c = S2.ctx; W = S2.W; H = S2.H; c.clearRect(0, 0, W, H); var rr = Math.max(2, Math.min((H - 26) / 2, (x1 - x0) / N * 0.42)), yy = rr + 4;
      for (i = 0; i < N; i++) {
        var z = i / (N - 1), x = x0 + rr * 0.4 + (x1 - x0 - rr * 0.8) * z; c.fillStyle = '#F8FAFC'; c.strokeStyle = '#CBD5E1'; c.lineWidth = 1.2; c.beginPath(); c.arc(x, yy, rr, 0, TAU); c.fill(); c.stroke();
        TROIS.forEach(function (q) { var a = (P.a + tour(q[0]) * LONG * z) * RAD; O.double(c, x, yy, 0.86 * rr * Math.sin(a), -0.86 * rr * Math.cos(a), q[1], 2, 6); });
        E2.pose('z' + i, x, yy + rr + 4, i === N - 1 ? '100 cm' : Math.round(100 * z) + '', GR, { t: '0.78em', ay: 0 });
      }
      info.innerHTML = P.c ? 'Au bout, le <b style="color:#D92B2B">rouge</b> a tourné de ' + Math.round(tour(650) * LONG) + '°, le <b style="color:#12924A">vert</b> de ' + Math.round(tour(540) * LONG) + '° et le <b style="color:#2456D6">bleu</b> de ' + Math.round(tour(450) * LONG) + '°.' : 'Dans l\'eau pure, la polarisation ne tourne pas&nbsp;: pas de couleurs.';
    }
    var g = O.grille(host), info = el('p', 'fig-val dyn-info');
    var sa = D.slider(g, 'direction du polariseur', 0, 180, 1, P.a, deg, function (v) { tourner(false); P.a = v; dessiner(); });
    var sc = D.slider(g, 'glucose dissous', 0, 80, 1, P.c, function (v) { return Math.round(v) + ' g pour 100 mL'; }, function (v) { P.c = v; C = null; dessiner(); });
    D.slider(g, 'direction de l\'analyseur', 0, 180, 1, P.b, deg, function (v) { P.b = v; dessiner(); });
    var p = el('p', 'dyn-btns'); g.parentNode.appendChild(p); host.appendChild(info);
    var avant = 0, self = { surveille: host, visible: true, anime: false, pas: function () { var t = performance.now(), dt = Math.min(0.5, (t - avant) / 1000); avant = t; P.a = (P.a + 24 * dt) % 180; sa.set(P.a); dessiner(); } };
    function tourner(oui) { self.anime = oui; bt.textContent = oui ? 'Arrêter le polariseur' : 'Tourner le polariseur'; if (oui) { avant = performance.now(); D.lancer(); } }
    var bt = D.bouton(p, 'Tourner le polariseur', function () { tourner(!self.anime); });
    D.bouton(p, 'Eau pure', function () { P.c = 0; sc.set(0); C = null; dessiner(); });
    D.bouton(p, 'Sirop', function () { P.c = 70; sc.set(70); C = null; dessiner(); });
    D.enregistrer(self);
    D.observer(host, function () { var a = S.mesurer(), b = S2.mesurer(); if (a || b) dessiner(); });
    dessiner(); D.reserver(info, 'Au bout, le rouge a tourné de 1000°, le vert de 1000° et le bleu de 1000°.');
  });
})();
