/* Simulation électromagnétique (FDTD) du montage « pile, ampoule, fils » : carte de la densité d'énergie et du vecteur de Poynting,
   zoom sur la pile et l'ampoule, mise en mouvement des électrons du filament, bilan de la localisation de l'énergie, courant dans l'ampoule.
   Conteneur :  <div class="fd-fig" data-cas="epingle_R12,epingle_R03,epingle_R5"></div>   (le premier cas est affiché au départ)
   Les données sont dans /data/ampoule/<cas>.json et <cas>.bin (calculées hors ligne ; voir la page).
   Nécessite dynsys.js. */
(function () {
  'use strict';
  var D = window.Dyn;
  if (!D) return;
  var el = D.el, nf = D.nf, clamp = D.clamp, TAU = D.TAU;
  var BL = '#0B4F7C', OR = '#B8680A', PK = '#970E53', GR = '#006C65', GRIS = '#64748B', AXE = '#94A3B8', COND = '#475569';
  var CACHE = {};

  function pct(x) { var p = 100 * x; return nf(p, Math.abs(p) < 1 ? 2 : Math.abs(p) < 10 ? 1 : 0) + ' %'; }
  function reduit() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  /* palette de la carte d'énergie : blanc -> bleu -> violet -> orangé */
  var STOPS = [[0, [248, 250, 252]], [0.22, [214, 230, 244]], [0.45, [112, 168, 213]], [0.65, [24, 100, 160]], [0.82, [138, 52, 150]], [1, [232, 98, 40]]];
  var LUT = (function () {
    var l = new Uint8ClampedArray(256 * 4), i, k;
    for (i = 0; i < 256; i++) {
      var x = i / 255;
      for (k = 1; k < STOPS.length - 1 && x > STOPS[k][0]; k++);
      var a = STOPS[k - 1], b = STOPS[k], f = (x - a[0]) / (b[0] - a[0]);
      for (var c = 0; c < 3; c++) l[4 * i + c] = a[1][c] + f * (b[1][c] - a[1][c]);
      l[4 * i + 3] = 255;
    }
    return l;
  })();

  function charger(nom) {
    if (CACHE[nom]) return CACHE[nom];
    var base = '/data/ampoule/' + nom;
    CACHE[nom] = fetch(base + '.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (m) {
      return fetch(base + '.bin').then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(function (b) {
        var nfm = m.nf, w = m.w, h = m.h, hs = Math.floor(h / m.stride), ws = Math.floor(w / m.stride);
        m.hs = hs; m.ws = ws;
        m.U8 = new Uint8Array(b, m.offsets.u, nfm * h * w);
        m.MAG = new Uint8Array(b, m.offsets.mag, nfm * hs * ws);
        m.ANG = new Uint8Array(b, m.offsets.ang, nfm * hs * ws);
        return m;
      });
    });
    return CACHE[nom];
  }

  function stage(host, hauteur) {
    var wrap = el('div', 'dyn-stage'), cv = el('canvas');
    wrap.appendChild(cv); host.appendChild(wrap);
    var S = { wrap: wrap, cv: cv, ctx: cv.getContext('2d'), W: 0, H: 0, labs: {} };
    S.mesurer = function () {
      var w = Math.max(160, wrap.clientWidth || 300), h = hauteur(w), d = Math.min(3, Math.max(2, window.devicePixelRatio || 1));
      if (w === S.W && h === S.H) return false;
      S.W = w; S.H = h; cv.width = Math.round(w * d); cv.height = Math.round(h * d); cv.style.width = w + 'px'; cv.style.height = h + 'px';
      S.ctx.setTransform(d, 0, 0, d, 0, 0);
      return true;
    };
    S.etq = function (id, col, left, top, ax, ay, html) {
      var e = S.labs[id];
      if (!e) { e = el('span', 'sch-l dyn-etq', ''); e.style.textShadow = '0 0 2px #fff, 0 0 2px #fff, 0 0 4px #fff, 0 0 4px #fff, 0 0 6px #fff'; e.style.fontWeight = S.gras ? '600' : ''; wrap.appendChild(e); S.labs[id] = e; }
      e.style.color = col; e.style.left = left.toFixed(1) + 'px'; e.style.top = top.toFixed(1) + 'px'; e.style.right = 'auto'; e.style.bottom = 'auto';
      e.style.transform = 'translate(' + (-100 * ax) + '%,' + (-100 * ay) + '%)';
      if (e.innerHTML !== html) e.innerHTML = html;
      e.style.display = html ? '' : 'none';
      if (html && S.W) {
        var lw = e.offsetWidth, g = left - ax * lw, dx = 0;
        if (g < 2) dx = 2 - g; else if (g + lw > S.W - 2) dx = S.W - 2 - g - lw;
        if (dx) e.style.left = (left + dx).toFixed(1) + 'px';
      }
    };
    S.mesurer();
    return S;
  }

  function fleche(g, x1, y1, x2, y2, col, lw, h) {
    var L = Math.hypot(x2 - x1, y2 - y1); if (L < 1.5) return;
    var a = Math.atan2(y2 - y1, x2 - x1); h = Math.min(h, L * 0.8);
    g.strokeStyle = col; g.fillStyle = col; g.lineWidth = lw; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2 - 0.6 * h * Math.cos(a), y2 - 0.6 * h * Math.sin(a)); g.stroke();
    g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - h * Math.cos(a - 0.42), y2 - h * Math.sin(a - 0.42)); g.lineTo(x2 - h * Math.cos(a + 0.42), y2 - h * Math.sin(a + 0.42)); g.closePath(); g.fill();
  }

  function Fig(host) {
    var noms = (host.dataset.cas || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    var M = null, pos = 0, joue = !reduit(), vit = 1, dernier = 0, off = null, offc = null, centre = null;
    var titre = el('div', 'fd-choix'); host.appendChild(titre);
    var msg = el('p', 'dyn-cap', 'Chargement de la simulation…'); host.appendChild(msg);
    var boite = el('div', 'fd-boite'); host.appendChild(boite);
    boite.style.display = 'none';

    var A = stage(boite, function (w) { return M ? clamp(Math.round(w * M.h / M.w), 90, 520) : 100; });
    A.gras = true;
    A.cv.setAttribute('aria-label', 'Carte de la densité d\'énergie électromagnétique et du vecteur de Poynting dans le plan du circuit.');
    var rang = el('div', 'fd-rang'); boite.appendChild(rang);
    var gz = el('div', 'fd-col'), gf = el('div', 'fd-col'); rang.appendChild(gz); rang.appendChild(gf);
    var Z = stage(gz, function (w) { return Math.round(w * 0.9); });
    Z.gras = true;
    Z.cv.setAttribute('aria-label', 'Zoom sur la pile et l\'ampoule.');
    var F = stage(gf, function (w) { return Math.round(w * 0.9); });
    F.cv.setAttribute('aria-label', 'Électrons de conduction dans le filament de l\'ampoule.');

    var leg = el('div', 'jm-leg');
    leg.innerHTML = '<span><i class="fd-degrade"></i><span>densité d\'énergie électromagnétique (échelle logarithmique, faible → forte)</span></span>'
      + '<span><i class="jm-pt" style="background:' + PK + '"></i><span>vecteur de Poynting <span style="white-space:nowrap">(flèche en rose)</span></span></span>';
    boite.appendChild(leg);

    // où est l'énergie fournie par la pile
    var bil = el('div', 'fd-bil'), segs = {};
    var BAR = [['amp', 'Ampoule', PK], ['ctr', 'Champs près du centre', OR], ['fil', 'Champs le long des fils', BL], ['ray', 'Rayonnée vers l\'extérieur', '#94A3B8']];
    var barre = el('div', 'fd-pile');
    BAR.forEach(function (c) { var s = el('i', ''); s.style.background = c[2]; barre.appendChild(s); segs[c[0]] = s; });
    var lg2 = el('div', 'fd-lg2'), vals = {};
    BAR.forEach(function (c) { var s = el('span', '', '<i style="background:' + c[2] + '"></i>' + c[1] + ' : <b></b>'); lg2.appendChild(s); vals[c[0]] = s.querySelector('b'); });
    var ttl = el('p', 'fd-sous', ''); bil.appendChild(ttl); bil.appendChild(barre); bil.appendChild(lg2); boite.appendChild(bil);

    var G = stage(boite, function (w) { return clamp(Math.round(w * 0.5), 230, 300); });
    G.cv.setAttribute('aria-label', 'Courant dans l\'ampoule en fonction du temps.');
    var btns = el('p', 'dyn-btns jm-btns'); boite.appendChild(btns);
    var bJoue = D.bouton(btns, '', function () { joue = !joue; self.anime = joue; if (joue) { dernier = 0; if (M && pos >= M.nf - 1.01) pos = 0; D.lancer(); } maj(); dessiner(); });
    bJoue.className = 'jm-large';
    D.bouton(btns, '↺ Depuis le début', function () { pos = 0; joue = true; self.anime = true; dernier = 0; D.lancer(); maj(); });
    var cur = el('label', 'fd-cur', '<span>temps</span>'), rg = el('input'); rg.type = 'range'; rg.min = 0; rg.max = 1000; rg.value = 0; cur.appendChild(rg); boite.appendChild(cur);
    rg.addEventListener('input', function () { if (!M) return; pos = +rg.value / 1000 * (M.nf - 1); joue = false; self.anime = false; maj(); dessiner(); });
    var lv = el('label', 'fd-cur', '<span>vitesse</span>'), rv = el('input'); rv.type = 'range'; rv.min = -1; rv.max = 1; rv.step = 0.01; rv.value = 0; lv.appendChild(rv); boite.appendChild(lv);
    rv.addEventListener('input', function () { vit = Math.pow(10, +rv.value); });
    var lect = el('div', 'jm-lect'), cT = el('div', 'jm-carte'), cI = el('div', 'jm-carte'), cP = el('div', 'jm-carte');
    [[cT, 'Temps écoulé'], [cI, 'Courant dans l\'ampoule'], [cP, 'Puissance reçue']].forEach(function (c) { c[0].appendChild(el('span', 'jm-k', c[1])); c[0].appendChild(el('span', 'jm-v')); lect.appendChild(c[0]); });
    boite.appendChild(lect);
    function maj() { bJoue.textContent = joue ? '⏸ Pause' : '▶ Lecture'; }
    maj();

    var self = { surveille: host, visible: true, anime: false };
    // électrons du filament
    var elec = [], i;
    for (i = 0; i < 26; i++) elec.push({ x: Math.random(), y: Math.random() });

    function choisir(nom) {
      msg.style.display = ''; msg.textContent = 'Chargement de la simulation…'; boite.style.display = 'none';
      charger(nom).then(function (m) {
        M = m; pos = 0; msg.style.display = 'none'; boite.style.display = '';
        off = document.createElement('canvas'); off.width = M.w; off.height = M.h;
        A.mesurer(); Z.mesurer(); F.mesurer(); G.mesurer();
        ttl.innerHTML = 'Où se trouve l\'énergie fournie par la pile depuis la fermeture de l\'interrupteur ?';
        joue = !reduit(); self.anime = joue; maj(); dernier = 0; D.lancer();
        marquer(nom); dessiner();
      }).catch(function () { msg.textContent = 'Les données de la simulation sont introuvables.'; });
    }
    function marquer(nom) { Array.prototype.forEach.call(titre.children, function (b) { b.className = b.dataset.cas === nom ? 'fd-on' : ''; }); }
    if (noms.length > 1) {
      var lab = { epingle_R03: 'Ampoule de faible résistance', epingle_R12: 'Ampoule adaptée', epingle_R5: 'Ampoule de grande résistance', ligne_adaptee: 'Ampoule adaptée', ligne_R4: 'Ampoule de grande résistance' };
      noms.forEach(function (n) { var b = D.bouton(titre, lab[n] || n, function () { choisir(n); }); b.dataset.cas = n; });
    }

    function interp(arr, t) { var ts = M.t, lo = 0, hi = ts.length - 1; if (t <= ts[0]) return arr[0]; if (t >= ts[hi]) return arr[hi]; while (hi - lo > 1) { var m = (lo + hi) >> 1; if (ts[m] <= t) lo = m; else hi = m; } var f = (t - ts[lo]) / (ts[hi] - ts[lo]); return arr[lo] + f * (arr[hi] - arr[lo]); }

    self.pas = function () {
      if (!M) return;
      var t = performance.now(); if (!dernier) dernier = t;
      var dt = Math.min(0.05, (t - dernier) / 1000); dernier = t;
      pos = posDe(tempsDe(pos) + dt * vit * vitesseLecture(tempsDe(pos)));
      if (pos >= M.nf - 1) { pos = M.nf - 1; joue = false; self.anime = false; maj(); }
      dessiner();
    };

    // Lecture à vitesse continue. Les images de la simulation sont enregistrées à intervalles de temps croissants
    // (serrés au début, plus espacés quand le champ a atteint les bords du domaine) : avancer d'un nombre constant d'images
    // par seconde accélérerait brutalement. On avance donc en temps physique, avec une vitesse qui croît de façon continue,
    // et on mélange les deux images voisines (énergie et vecteur de Poynting).
    function tempsDe(p) { var ft = M.frames_t, k = Math.min(Math.floor(p), M.nf - 2); if (k < 0) k = 0; return ft[k] + (p - k) * (ft[k + 1] - ft[k]); }
    function posDe(t) {
      var ft = M.frames_t, lo = 0, hi = M.nf - 1;
      if (t >= ft[hi]) return hi;
      while (hi - lo > 1) { var m = (lo + hi) >> 1; if (ft[m] <= t) lo = m; else hi = m; }
      return lo + (t - ft[lo]) / (ft[hi] - ft[lo]);
    }
    function vitesseLecture(t) {      // en d/c par seconde
      var ft = M.frames_t, d0 = ft[1] - ft[0], t1 = ft[M.nf - 1], k;
      for (k = 1; k < M.nf - 1; k++) if (ft[k + 1] - ft[k] > 1.5 * d0) { t1 = ft[k]; break; }
      return 14 * d0 * (1 + Math.max(0, t - t1) / 12);
    }
    var CM = null, CA = null;
    function melange(k0, k1, f) {
      var n = M.hs * M.ws, b0 = k0 * n, b1 = k1 * n, i;
      if (!CM || CM.length !== n) { CM = new Uint8Array(n); CA = new Uint8Array(n); }
      for (i = 0; i < n; i++) {
        var m0 = M.MAG[b0 + i], m1 = M.MAG[b1 + i];
        if (f < 1e-3 || k0 === k1) { CM[i] = m0; CA[i] = M.ANG[b0 + i]; continue; }
        var a0 = M.ANG[b0 + i] / 255 * TAU - Math.PI, a1 = M.ANG[b1 + i] / 255 * TAU - Math.PI, w0 = (1 - f) * m0, w1 = f * m1;
        var vx = w0 * Math.cos(a0) + w1 * Math.cos(a1), vy = w0 * Math.sin(a0) + w1 * Math.sin(a1);
        CM[i] = Math.round(w0 + w1);
        CA[i] = (w0 + w1 < 1e-6 || (vx === 0 && vy === 0)) ? M.ANG[b0 + i] : Math.round((Math.atan2(vy, vx) + Math.PI) / TAU * 255);
      }
    }

    // Symbole d'un dipôle (pile ou ampoule) placé sur la carte : conducteur prolongé à travers l'élément, puis plaques ou lampe.
    // Renvoie le centre et les ordonnées au-dessus et au-dessous du symbole, pour y poser l'étiquette.
    function dipole(S, T, e, type, taille, x) {
      var g = S.ctx, sc = T.sc, horiz = e.o === 'x', x0, y0, x1, y1, cx, cy, i;
      if (horiz) { x0 = T.X(e.x0); x1 = T.X(e.x1); y0 = y1 = T.Y(e.y); } else { x0 = x1 = T.X(e.x); y0 = T.Y(e.y0); y1 = T.Y(e.y1); }
      cx = (x0 + x1) / 2; cy = (y0 + y1) / 2;
      var L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux;
      g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = COND; g.lineWidth = Math.max(1.6, sc * 0.5);
      function trait(a, b, wcol, lw, demi) { g.strokeStyle = wcol; g.lineWidth = lw; g.beginPath(); g.moveTo(a[0] - nx * demi, a[1] - ny * demi); g.lineTo(a[0] + nx * demi, a[1] + ny * demi); g.stroke(); }
      var ext;
      if (type === 'lampe') {
        var r = clamp(L * 0.5, 6, taille), al = 0.12 + 0.88 * Math.min(1, x * x);
        g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
        g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.fillStyle = 'rgba(251,191,36,' + al.toFixed(2) + ')'; g.fill();
        g.strokeStyle = OR; g.lineWidth = 2; g.stroke();
        var d = r * 0.68; g.lineWidth = 1.6; g.beginPath(); g.moveTo(cx - d, cy - d); g.lineTo(cx + d, cy + d); g.moveTo(cx - d, cy + d); g.lineTo(cx + d, cy - d); g.stroke();
        ext = r;
      } else {
        var ec = clamp(L * 0.3, 3.5, taille * 0.45), pa = [cx - ux * ec, cy - uy * ec], pb = [cx + ux * ec, cy + uy * ec];
        // borne + : plaque longue, du côté de x1 pour un élément horizontal, du côté du haut de la carte pour un élément vertical
        var longA = !horiz, dA = longA ? taille : taille * 0.55, dB = longA ? taille * 0.55 : taille;
        g.strokeStyle = COND; g.lineWidth = Math.max(1.6, sc * 0.5);
        g.beginPath(); g.moveTo(x0, y0); g.lineTo(pa[0], pa[1]); g.moveTo(pb[0], pb[1]); g.lineTo(x1, y1); g.stroke();
        trait(pa, null, BL, 2.6, dA); trait(pb, null, BL, 2.6, dB);
        ext = taille;
      }
      return { cx: cx, haut: Math.min(y0, y1) - (horiz ? ext : 0) - 4, bas: Math.max(y0, y1) + (horiz ? ext : 0) + 4 };
    }

    function cartePlan(S, sx, sy, sw, sh, k, contenir) {
      // dessine la fenêtre (sx, sy, sw, sh) de la carte (en cellules), centrée dans le canvas, à échelle isotrope :
      // « contenir » montre toute la fenêtre, sinon elle remplit le canvas. Renvoie la transformation cellule -> pixel.
      var g = S.ctx, W = S.W, H = S.H;
      var sc = contenir ? Math.min(W / sw, H / sh) : Math.max(W / sw, H / sh);
      var vx = sx + sw / 2 - W / (2 * sc), vy = sy + sh / 2 - H / (2 * sc);
      if (!contenir) {      // la fenêtre reste dans le domaine simulé : pas de bande blanche au bord de la carte
        vx = clamp(vx, 0, Math.max(0, M.w - W / sc));
        vy = clamp(vy, 0, Math.max(0, M.h - H / sc));
      }
      var T = { sc: sc, vx: vx, vy: vy, X: function (x) { return (x - vx) * sc; }, Y: function (y) { return (y - vy) * sc; } };
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      var a0 = Math.max(vx, 0), a1 = Math.min(vx + W / sc, M.w), b0 = Math.max(vy, 0), b1 = Math.min(vy + H / sc, M.h);
      g.imageSmoothingEnabled = true;
      g.drawImage(off, a0, b0, a1 - a0, b1 - b0, T.X(a0), T.Y(b0), (a1 - a0) * sc, (b1 - b0) * sc);
      // conducteurs
      g.strokeStyle = COND; g.lineWidth = Math.max(1.6, sc * 0.5); g.lineJoin = 'round'; g.lineCap = 'round';
      M.paths.forEach(function (p) { g.beginPath(); p.forEach(function (q, j) { var x = T.X(q[0]), y = T.Y(q[1]); if (j) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke(); });
      // flèches de Poynting (échantillon tous les st cellules : la flèche (ix, iy) est au centre de la cellule d'indices ix*st, iy*st)
      var espace = clamp(S.W / 18, 18, 30), st = M.stride, nx = Math.max(1, Math.round(espace / (st * sc))), ix, iy;
      var i0 = Math.max(0, Math.floor(vx / st)), i1 = Math.min(M.ws, Math.ceil((vx + W / sc) / st)), j0 = Math.max(0, Math.floor(vy / st)), j1 = Math.min(M.hs, Math.ceil((vy + H / sc) / st));
      for (iy = j0; iy < j1; iy += nx) for (ix = i0; ix < i1; ix += nx) {
        var q = CM[iy * M.ws + ix]; if (q < 70) continue;
        var an = CA[iy * M.ws + ix] / 255 * TAU - Math.PI, L = (0.3 + 0.7 * (q - 70) / 185) * espace * 0.95;
        var cx = T.X(ix * st + 0.5), cy = T.Y(iy * st + st - 0.5), dx = Math.cos(an) * L / 2, dy = -Math.sin(an) * L / 2;
        fleche(g, cx - dx, cy - dy, cx + dx, cy + dy, 'rgba(255,255,255,.9)', 3.6, 7.5);
        fleche(g, cx - dx, cy - dy, cx + dx, cy + dy, PK, 1.7, 7);
      }
      return T;
    }

    function dessiner() {
      if (!M) return;
      var ps = clamp(pos, 0, M.nf - 1), k = Math.min(Math.floor(ps), M.nf - 2), fr = ps - k, t = tempsDe(ps);
      var u = M.U8, n = M.w * M.h, p = k * n, p1 = p + n, im = off.getContext('2d').createImageData(M.w, M.h), j;
      for (j = 0; j < n; j++) { var c = Math.round(u[p + j] + fr * (u[p1 + j] - u[p + j])) * 4; im.data[4 * j] = LUT[c]; im.data[4 * j + 1] = LUT[c + 1]; im.data[4 * j + 2] = LUT[c + 2]; im.data[4 * j + 3] = 255; }
      melange(k, k + 1, fr);
      off.getContext('2d').putImageData(im, 0, 0);
      var lp = M.lamp, pl = M.pile, cxm = lp.o === 'x' ? (lp.x0 + lp.x1) / 2 : lp.x, cym = lp.o === 'x' ? (lp.y + (pl.o === 'x' ? pl.y : (pl.y0 + pl.y1) / 2)) / 2 : (lp.y0 + lp.y1) / 2;
      var If = 1 / M.R, I = interp(M.Il, t), x = I / If;
      // --- vue d'ensemble : toute la carte, avec les symboles de la pile et de l'ampoule
      A.mesurer(); var TA = cartePlan(A, 0, 0, M.w, M.h, k, true);
      var dpA = dipole(A, TA, pl, 'pile', 9, x), dlA = dipole(A, TA, lp, 'lampe', 11, x);
      A.etq('pile', BL, dpA.cx, dpA.haut, 0.5, 1, 'pile');
      A.etq('amp', PK, dlA.cx, dlA.bas, 0.5, 0, 'ampoule');
      // --- zoom au centre
      Z.mesurer(); var half = 22;
      var TZ = cartePlan(Z, cxm - half, cym - half, 2 * half, 2 * half, k, false);
      var dpZ = dipole(Z, TZ, pl, 'pile', 15, x), dlZ = dipole(Z, TZ, lp, 'lampe', 15, x);
      Z.etq('pile', BL, dpZ.cx, dpZ.haut, 0.5, 1, 'pile');
      Z.etq('amp', PK, dlZ.cx, dlZ.bas, 0.5, 0, 'ampoule');
      // --- filament : électrons de conduction
      F.mesurer(); var g = F.ctx, W = F.W, H = F.H;
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      var fy = H * 0.5, fx0 = W * 0.1, fx1 = W * 0.9, fh = H * 0.15;
      g.fillStyle = 'rgba(251,191,36,' + (0.1 + 0.9 * Math.min(1, x * x)).toFixed(2) + ')'; g.fillRect(fx0, fy - fh, fx1 - fx0, 2 * fh);
      g.strokeStyle = OR; g.lineWidth = 2; g.strokeRect(fx0, fy - fh, fx1 - fx0, 2 * fh);
      g.strokeStyle = COND; g.lineWidth = 3; g.beginPath(); g.moveTo(0, fy); g.lineTo(fx0, fy); g.moveTo(fx1, fy); g.lineTo(W, fy); g.stroke();
      // champ électrique dans le filament (vers la gauche : sens du courant conventionnel dans l'ampoule)
      var vd = x * 0.9;
      var dtp = 0.016 * vit;
      elec.forEach(function (e) {
        if (joue) e.x += dtp * vd * 2.2;   // les électrons vont dans le sens opposé au courant
        e.x = ((e.x % 1) + 1) % 1;
        var ex = fx0 + e.x * (fx1 - fx0), ey = fy - fh * 0.8 + e.y * fh * 1.6;
        g.beginPath(); g.arc(ex, ey, 3.4, 0, TAU); g.fillStyle = BL; g.fill(); g.fillStyle = '#fff'; g.fillRect(ex - 1.8, ey - 0.5, 3.6, 1);
      });
      if (x > 0.02) { fleche(g, fx1 - 6, fy - fh - 14, fx0 + 6, fy - fh - 14, GRIS, 2, 8); }
      F.etq('i', GRIS, W / 2, fy - fh - 18, 0.5, 1, x > 0.02 ? 'courant <i>i</i>' : '');
      F.etq('e', BL, W / 2, fy + fh + 14, 0.5, 0, 'électrons de conduction');
      F.etq('f', OR, W / 2, 6, 0.5, 0, 'filament de l\'ampoule');
      // --- bilan d'énergie
      var Ep = interp(M.Ep, t), El = interp(M.El, t), Ea = interp(M.Ea, t), Wc = interp(M.Wc, t), Wl = interp(M.Wl, t);
      var tot = Math.max(Ep, 1e-12), f = { amp: El / tot, ctr: Wc / tot, fil: Wl / tot };
      f.ray = Math.max(0, 1 - f.amp - f.ctr - f.fil);
      var ok = Ep > 1e-3;
      BAR.forEach(function (c) { var v = ok ? Math.max(0, f[c[0]]) : 0; segs[c[0]].style.width = (v * 100).toFixed(2) + '%'; vals[c[0]].textContent = ok ? pct(v) : '—'; });
      // --- courbe
      dessinerCourbe(t, x);
      cT.querySelector('.jm-v').textContent = nf(t, 1) + ' d/c';
      cI.querySelector('.jm-v').textContent = pct(x) + ' du final';
      cP.querySelector('.jm-v').textContent = pct(x * x) + ' du nominal';
      if (document.activeElement !== rg) rg.value = Math.round(pos / (M.nf - 1) * 1000);
    }

    function dessinerCourbe(tc, xc) {
      var q = G.ctx, w = G.W, h = G.H, ff = getComputedStyle(boite).fontFamily || 'sans-serif';
      var ml = 40, mr = 12, mb = 38, ox = ml, oy = h - mb, If = 1 / M.R;
      // en-tête : titre, puis légende des deux courbes (sur la même ligne si la place suffit)
      var titreTxt = 'courant dans l\'ampoule (% du courant final)';
      q.font = '13px ' + ff;
      if (q.measureText(titreTxt).width > w - 8) titreTxt = 'courant (% du courant final)';
      if (q.measureText(titreTxt).width > w - 8) titreTxt = 'courant (% du final)';
      var items = [['simulation', BL, null]]; if (M.theorie) items.push(['modèle de ligne', GRIS, [5, 4]]);
      var wt = q.measureText(titreTxt).width, wl = 0; items.forEach(function (it) { it.w = q.measureText(it[0]).width + 34; wl += it.w; });
      var mt = (wt + wl + 24 <= w - 8) ? 28 : 46, ly = 10, lx = 4;
      q.fillStyle = '#fff'; q.fillRect(0, 0, w, h);
      q.textAlign = 'left'; q.textBaseline = 'middle'; q.fillStyle = GRIS; q.fillText(titreTxt, 4, ly);
      if (mt === 28) lx = w - 4 - wl; else ly = 30;
      items.forEach(function (it) {
        q.strokeStyle = it[1]; q.lineWidth = it[2] ? 1.8 : 2.6; q.setLineDash(it[2] || []); q.beginPath(); q.moveTo(lx, ly); q.lineTo(lx + 22, ly); q.stroke(); q.setLineDash([]);
        q.fillStyle = it[1]; q.fillText(it[0], lx + 28, ly); lx += it.w;
      });
      if (M.ymax === undefined) {          // le courant peut dépasser sa valeur finale (ampoule plus résistante que la ligne)
        var pic = 1; M.Il.forEach(function (v) { pic = Math.max(pic, v / If); }); (M.theorie || []).forEach(function (pt) { pic = Math.max(pic, pt[1]); });
        M.ymax = Math.max(1.2, pic * 1.08); M.pasY = M.ymax > 1.7 ? 0.5 : 0.25;
      }
      var t0 = 0.5, t1 = M.tend, lx0 = Math.log10(t0), lx1 = Math.log10(t1), ymax = M.ymax;
      function X(t) { return ox + (Math.log10(Math.max(t, t0)) - lx0) / (lx1 - lx0) * (w - ml - mr); }
      function Y(v) { return mt + (1 - v / ymax) * (oy - mt); }
      // grille : horizontales tous les 25 %, verticales à chaque décade, graduations intermédiaires
      q.font = '12px ' + ff; q.textBaseline = 'middle'; q.textAlign = 'right'; q.lineWidth = 1;
      var v;
      for (v = 0; v <= ymax + 1e-6; v += M.pasY) { q.strokeStyle = v === 0 ? AXE : '#E6ECF2'; q.beginPath(); q.moveTo(ox, Y(v)); q.lineTo(w - mr, Y(v)); q.stroke(); q.fillStyle = GRIS; q.fillText(Math.round(v * 100) + '', ox - 6, Y(v)); }
      var dec, m;
      for (dec = Math.floor(lx0); dec <= Math.ceil(lx1); dec++) for (m = 1; m < 10; m++) {
        var tt = m * Math.pow(10, dec); if (tt < t0 - 1e-9 || tt > t1 + 1e-9) continue;
        if (m === 1) { q.strokeStyle = '#E6ECF2'; q.beginPath(); q.moveTo(X(tt), mt); q.lineTo(X(tt), oy); q.stroke(); q.textAlign = 'center'; q.textBaseline = 'top'; q.fillStyle = GRIS; q.fillText(tt >= 1 ? String(tt) : nf(tt, 1), X(tt), oy + 6); }
        q.strokeStyle = AXE; q.beginPath(); q.moveTo(X(tt), oy); q.lineTo(X(tt), oy + (m === 1 ? 4 : 2.5)); q.stroke();
      }
      q.strokeStyle = AXE; q.lineWidth = 1.2; q.beginPath(); q.moveTo(ox, mt); q.lineTo(ox, oy); q.lineTo(w - mr, oy); q.stroke();
      // niveau final
      q.strokeStyle = GRIS; q.lineWidth = 1; q.setLineDash([2, 3]); q.beginPath(); q.moveTo(ox, Y(1)); q.lineTo(w - mr, Y(1)); q.stroke(); q.setLineDash([]);
      // repères de durée : trait vertical, étiquette en haut à droite du trait
      (M.marques || []).forEach(function (mq) {
        var xm = X(mq.t); q.strokeStyle = GR; q.setLineDash([4, 3]); q.lineWidth = 1.2; q.beginPath(); q.moveTo(xm, mt); q.lineTo(xm, oy); q.stroke(); q.setLineDash([]);
        q.font = 'italic 12.5px ' + ff; q.textAlign = 'left'; q.textBaseline = 'top'; q.lineJoin = 'round'; q.lineWidth = 3.5; q.strokeStyle = '#fff'; q.strokeText(mq.txt, xm + 4, mt + 3); q.fillStyle = GR; q.fillText(mq.txt, xm + 4, mt + 3);
      });
      // modèle de ligne (pointillés)
      if (M.theorie) {
        q.strokeStyle = GRIS; q.lineWidth = 1.8; q.setLineDash([5, 4]); q.beginPath();
        M.theorie.forEach(function (pt, j) { var xx = X(pt[0]), yy = Y(pt[1]); if (j) q.lineTo(xx, yy); else q.moveTo(xx, yy); }); q.stroke(); q.setLineDash([]);
      }
      // courant dans l'ampoule (simulation), jusqu'au temps courant
      var pts = [], j; for (j = 0; j < M.t.length && M.t[j] <= tc; j++) pts.push([X(M.t[j]), Y(M.Il[j] / If)]);
      pts.push([X(tc), Y(xc)]);
      q.beginPath(); pts.forEach(function (pt, i) { if (i) q.lineTo(pt[0], pt[1]); else q.moveTo(pt[0], pt[1]); });
      q.lineTo(pts[pts.length - 1][0], Y(0)); q.lineTo(pts[0][0], Y(0)); q.closePath(); q.fillStyle = 'rgba(11,79,124,.09)'; q.fill();
      q.strokeStyle = BL; q.lineWidth = 2.6; q.lineJoin = 'round'; q.beginPath(); pts.forEach(function (pt, i) { if (i) q.lineTo(pt[0], pt[1]); else q.moveTo(pt[0], pt[1]); }); q.stroke();
      q.fillStyle = '#fff'; q.beginPath(); q.arc(X(tc), Y(xc), 5.5, 0, TAU); q.fill();
      q.fillStyle = BL; q.beginPath(); q.arc(X(tc), Y(xc), 3.8, 0, TAU); q.fill();
      G.etq('x', GRIS, (ox + w - mr) / 2, h - 1, 0.5, 1, (w < 400 ? 'temps (<i>d</i>/<i>c</i>, échelle log.)' : 'temps (<i>d</i>/<i>c</i>, échelle logarithmique)'));
      G.etq('y', GRIS, 0, 0, 0, 0, '');
      G.etq('lt', GRIS, 0, 0, 0, 0, '');
    }

    D.observer(boite, function () { if (!M) return; var a = A.mesurer(), b = Z.mesurer(), c = F.mesurer(), d = G.mesurer(); if (a || b || c || d) dessiner(); });
    D.enregistrer(self);
    if (noms.length) choisir(noms[0]);
    return self;
  }

  function init() {
    var h = document.querySelectorAll('.fd-fig'), i;
    for (i = 0; i < h.length; i++) if (!h[i].dataset.pret) { h[i].dataset.pret = '1'; Fig(h[i]); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
