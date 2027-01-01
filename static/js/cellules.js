/* Cellules atmosphériques (physique/fluides/cellules). À charger après dynsys.js, tqc/commun.js et cellules-bandes.js.
   Conteneurs remplis par ce script :
     ca-terre      la Terre et ses trois cellules        ca-colonnes   la colonne chaude, plus haute que la froide
     ca-anneau     l'anneau d'air qui se resserre        ca-budget     pente offerte et pente exigée
     ca-compare    formule et simulations publiées       ca-rossby     la trajectoire renvoyée par la rotation
     ca-bandes     turbulence qui s'organise en bandes   ca-ferrel     la cellule inverse, en trois temps
     ca-labo       planète à régler                      ca-sahara     orbite et Soleil d'été depuis 20 000 ans
   Le texte des scènes est dessiné dans le canvas, à taille fixe, pour rester lisible sur un téléphone. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC;
  if (!D || !T) return;
  var TAU = Math.PI * 2, RAD = Math.PI / 180, nf = D.nf;
  var K = { chaud: '#FF9B5E', froid: '#6EC6FF', or: '#FFD98A', blanc: '#EEF3FC', gris: '#A9BAD6', rose: '#FF7FA3', vert: '#8FE3C0' };

  /* ------------------------------------------------------------------ physique */
  var G = 9.8, H = 15, T0 = 300, RT = 6371, ECH = 1.707;      // ECH : hauteur de la circulation, en hauteurs d'échelle RT/(Mg)
  function vRot(jourH, rayon) { return TAU * rayon * RT * 1e3 / (jourH * 3600); }
  function vGlisse(dT, masse) { return Math.sqrt(2 * ECH * 8.314 / (masse * 1e-3) * dT); }
  function bord(vg, vr) { return Math.atan(Math.sqrt(5 / 6) * vg / vr) / RAD; }        // degrés
  function rhines(vr, rayon, U, lat) { return Math.sqrt(U * rayon * RT * 1e3 / (2 * vr / (rayon * RT * 1e3) * Math.cos(lat * RAD))) / 1e3; }  // km, voir béta
  function nbBandes(vr, U, ph) { return Math.round((90 - ph) / 180 * Math.sqrt(2 * vr * Math.cos((90 + ph) / 2 * RAD) / U)); }

  /* ------------------------------------------------------------------ dessin */
  var police = '';
  function txt(g, s, x, y, o) {
    o = o || {};
    if (!police) police = getComputedStyle(document.body).fontFamily || 'sans-serif';
    g.font = (o.gras ? 'bold ' : '') + (o.t || 13) + 'px ' + police; g.textAlign = o.a || 'center'; g.textBaseline = 'middle';
    var l = ('' + s).split('\n'), h = (o.t || 13) * 1.25;
    g.save();                          // la couleur et l'épaisseur du halo ne doivent pas déteindre sur les traits suivants
    l.forEach(function (m, i) {
      var Y = y + (i - (l.length - 1) / 2) * h;
      g.lineJoin = 'round'; g.lineWidth = 3.5; g.strokeStyle = o.halo || 'rgba(10,20,48,0.75)'; g.strokeText(m, x, Y);
      g.fillStyle = o.c || K.blanc; g.fillText(m, x, Y);
    });
    g.restore();
  }
  function hasard(n) { var s = n || 7; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function nuit(S, haut, bas) {
    var g = S.ctx, W = S.W, h = S.H, d = g.createLinearGradient(0, 0, 0, h), r = hasard(11);
    d.addColorStop(0, haut || '#0A1230'); d.addColorStop(1, bas || '#1D3B66'); g.fillStyle = d; g.fillRect(0, 0, W, h);
    for (var i = 0; i < 90; i++) { g.globalAlpha = 0.15 + 0.6 * r(); g.fillStyle = '#fff'; g.beginPath(); g.arc(r() * W, r() * h, 0.4 + 0.8 * r(), 0, TAU); g.fill(); }
    g.globalAlpha = 1;
  }
  function fl(g, x1, y1, x2, y2, c, e, t) {
    var L = Math.hypot(x2 - x1, y2 - y1); if (L < 1) return;
    e = e || 2; t = Math.min(t || 8, L * 0.7); var ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    g.strokeStyle = g.fillStyle = c; g.lineWidth = e; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2 - ux * t * 0.8, y2 - uy * t * 0.8); g.stroke();
    pointe(g, x2, y2, ux, uy, t); g.lineCap = 'butt';
  }
  function pointe(g, x, y, ux, uy, t) { g.beginPath(); g.moveTo(x, y); g.lineTo(x - ux * t - uy * t * 0.5, y - uy * t + ux * t * 0.5); g.lineTo(x - ux * t + uy * t * 0.5, y - uy * t - ux * t * 0.5); g.closePath(); g.fill(); }
  function bille(g, x, y, r, c1, c2) { var d = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); d.addColorStop(0, '#fff'); d.addColorStop(0.35, c1); d.addColorStop(1, c2); g.fillStyle = d; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  /* vent perpendiculaire à la figure : vers nous (point) ou vers le fond (croix) */
  function perce(g, x, y, r, versNous, c) {
    g.fillStyle = 'rgba(10,20,48,0.8)'; g.strokeStyle = c || K.or; g.lineWidth = 1.8; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.stroke();
    if (versNous) { g.fillStyle = c || K.or; g.beginPath(); g.arc(x, y, r * 0.35, 0, TAU); g.fill(); }
    else { var d = r * 0.7; g.beginPath(); g.moveTo(x - d, y - d); g.lineTo(x + d, y + d); g.moveTo(x - d, y + d); g.lineTo(x + d, y - d); g.stroke(); }
  }
  function mel(a, b, t) { t = D.clamp(t, 0, 1); return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * t); }).join(',') + ')'; }
  var cC = [255, 155, 94], cF = [92, 176, 240];

  /* pastilles de résultats : renvoie une fonction qui prend la liste des valeurs */
  function lecture(host, noms) {
    var b = D.el('div', 'ca-lect'), vs = noms.map(function (n) { var d = D.el('div', '', '<span class="k">' + n + '</span><span class="v"></span>'); b.appendChild(d); return d.lastChild; });
    host.appendChild(b);
    return function (l) { l.forEach(function (x, i) { if (vs[i].innerHTML !== x) vs[i].innerHTML = x; }); };
  }
  function mille(x) { return ('' + Math.round(x)).replace(/\B(?=(\d{3})+$)/g, '&nbsp;'); }
  function jour(h) { return h < 47.5 ? nf(h, h < 10 ? 1 : 0) + '&nbsp;h' : nf(h / 24, h < 240 ? 1 : 0) + '&nbsp;j'; }
  function deg(p) { return nf(p, p < 10 ? 1 : 0) + '°'; }

  /* scène : aspect(largeur), dessin(g, W, H) ; renvoie S, déjà dessinée par l'appelant */
  function scene(host, aspect, aria) { host.classList.add('ca-scene'); return T.cadre(host, aspect, [0, 1, 0, 1], aria); }

  /* ------------------------------------------------------------------ planète et ses cellules */
  function planete(S, o) {
    /* o.bords = latitudes des limites de cellules, de 0 au dernier bord ; o.reste = vrai si une calotte reste sans cellule */
    var grains = [], vents = [], nuages = [], r = hasard(5), i, vus = [0, 30, 60, 90];
    for (i = 0; i < 260; i++) grains.push({ q: i % 4, f: r(), s: r(), z: r() });
    for (i = 0; i < 150; i++) vents.push({ l: (r() - 0.5) * 170, p: Math.asin(2 * r() - 1) / RAD, a: r() });
    for (i = 0; i < 80; i++) nuages.push({ l: (r() - 0.5) * 190, e: r(), d: (r() - 0.5), t: 0.5 + r(), n: r() < 0.5 ? -1 : 1 });
    function cellule(p) { var b = vus, k; for (k = 1; k < b.length; k++) if (p <= b[k]) return k - 1; return -1; }
    function bouger(dt) {
      var b = o.bords, k;
      if (vus.length !== b.length) vus = b.slice();
      else for (k = 0; k < b.length; k++) vus[k] += (b[k] - vus[k]) * Math.min(1, 6 * dt);
      grains.forEach(function (c) {
        var n = vus.length - 1, x = c.f * n, i = Math.min(n - 1, Math.floor(x)), sens = i % 2 ? -1 : 1, larg = Math.max(0.35, (vus[i + 1] - vus[i]) / 30);
        // écoulement sans divergence dans la case (s, z)
        c.s += dt * 0.34 * sens * -Math.cos(Math.PI * c.z) * Math.sin(Math.PI * c.s) / Math.sqrt(larg);
        c.z += dt * 0.34 * sens * Math.cos(Math.PI * c.s) * Math.sin(Math.PI * c.z) / Math.sqrt(larg);
        c.s = D.clamp(c.s, 0.02, 0.98); c.z = D.clamp(c.z, 0.03, 0.97);
      });
      vents.forEach(function (v) {
        var a = Math.abs(v.p), c = cellule(a), sg = v.p < 0 ? -1 : 1, i = c < 0 ? 0 : c % 2 ? 1 : -1;
        v.a += dt * 0.45; v.dl = i * 11 / Math.max(0.35, Math.cos(v.p * RAD)); v.dp = c < 0 ? 0 : i * sg * 5 * Math.min(1, (vus[c + 1] - vus[c]) / 30);
        v.l += v.dl * dt; v.p += v.dp * dt;
        if (v.a > 1 || Math.abs(v.l) > 88) { v.a = 0; v.l = (r() - 0.5) * 170; v.p = Math.asin(2 * r() - 1) / RAD; }
      });
      nuages.forEach(function (u) { u.l += dt * 2.2; if (u.l > 95) u.l = -95; });
    }
    function humide(p) {           // 1 là où l'air monte, -1 là où il descend
      var a = Math.abs(p), v = 0; for (var k = 0; k < vus.length; k++) { var w = Math.min(7, 0.32 * Math.min(k ? vus[k] - vus[k - 1] : 99, k < vus.length - 1 ? vus[k + 1] - vus[k] : 99)), d = (a - vus[k]) / w; v += (k % 2 ? -1 : 1) * Math.exp(-d * d); }
      return v;
    }
    function dessiner(cx, cy, R) {
      var g = S.ctx, e = 0.3 * R, y, k, q, i;
      function pt(lat, z, q) { var a = lat * RAD, rr = R * 1.02 + e * z; return [cx + (q & 1 ? -1 : 1) * rr * Math.cos(a), cy - (q & 2 ? -1 : 1) * rr * Math.sin(a)]; }
      var hal = g.createRadialGradient(cx, cy, R * 0.98, cx, cy, R * 1.42); hal.addColorStop(0, 'rgba(110,180,255,0.38)'); hal.addColorStop(0.75, 'rgba(110,180,255,0.10)'); hal.addColorStop(1, 'rgba(110,180,255,0)');
      g.fillStyle = hal; g.beginPath(); g.arc(cx, cy, R * 1.42, 0, TAU); g.fill();
      /* cellules sur le pourtour */
      for (q = 0; q < 4; q++) for (k = 0; k < vus.length - 1; k++) {
        var a = vus[k], b = vus[k + 1], marge = Math.min(1, (b - a) * 0.05), inv = k % 2;
        g.beginPath();
        for (i = 0; i <= 14; i++) { var p = pt(a + marge + (b - a - 2 * marge) * i / 14, 0, q); if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }
        for (i = 14; i >= 0; i--) { p = pt(a + marge + (b - a - 2 * marge) * i / 14, 1, q); g.lineTo(p[0], p[1]); }
        g.closePath(); g.fillStyle = inv ? 'rgba(92,176,240,0.26)' : 'rgba(255,155,94,0.30)'; g.fill();
        g.strokeStyle = inv ? 'rgba(130,205,255,0.55)' : 'rgba(255,186,138,0.6)'; g.lineWidth = 1; g.stroke();
        if ((b - a) * RAD * R > 34) {           // boucle et ses pointes de flèches
          var bx = [], n = 48;
          for (i = 0; i <= n; i++) { var th = TAU * i / n, cs = Math.cos(th), sn = Math.sin(th), po = function (v) { return Math.sign(v) * Math.pow(Math.abs(v), 0.55); }; bx.push(pt(a + (b - a) * (0.5 + 0.38 * po(cs)), 0.5 + 0.33 * po(sn), q)); }
          g.beginPath(); bx.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.closePath();
          g.strokeStyle = inv ? 'rgba(170,222,255,0.95)' : 'rgba(255,205,160,0.95)'; g.fillStyle = g.strokeStyle; g.lineWidth = 1.8; g.stroke();
          [n / 4, 3 * n / 4].forEach(function (m) { var A = bx[m - 1], B = bx[m + 1], L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, sg = inv ? 1 : -1, ux = sg * (B[0] - A[0]) / L, uy = sg * (B[1] - A[1]) / L; pointe(g, bx[m][0] + ux * 4, bx[m][1] + uy * 4, ux, uy, 9); });
        }
      }
      /* air qui circule */
      grains.forEach(function (c) {
        var n = vus.length - 1, i = Math.min(n - 1, Math.floor(c.f * n)), p = pt(vus[i] + (vus[i + 1] - vus[i]) * c.s, c.z, c.q);
        g.fillStyle = mel(cC, [170, 215, 255], 0.75 * c.z + 0.5 * vus[i] / 90); g.globalAlpha = 0.9; g.beginPath(); g.arc(p[0], p[1], 1.5, 0, TAU); g.fill();
      }); g.globalAlpha = 1;
      /* globe : océan, ceintures humides, ceintures sèches */
      g.save(); g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.clip();
      for (y = -Math.ceil(R); y <= R; y++) {
        var la = Math.asin(D.clamp(-y / R, -1, 1)) / RAD, h = humide(la);
        g.fillStyle = h > 0 ? mel([44, 110, 168], [92, 160, 178], h) : mel([44, 110, 168], [214, 170, 112], -h * 0.95);
        g.fillRect(cx - R, cy + y, 2 * R, 1.6);
      }
      nuages.forEach(function (u) {
        var m = [], j; for (j = 0; j < vus.length; j += 2) m.push(vus[j]);
        j = Math.min(m.length - 1, Math.floor(u.e * m.length)); var la = u.n * (m[j] + u.d * Math.min(12, 0.5 * (vus[1] - vus[0]))); if (Math.abs(la) > 88) return;
        var c = Math.cos(la * RAD), f = Math.cos(u.l * RAD); if (f <= 0) return;
        g.fillStyle = 'rgba(255,255,255,0.34)'; g.beginPath(); g.ellipse(cx + R * c * Math.sin(u.l * RAD), cy - R * Math.sin(la * RAD), Math.max(0.5, R * 0.1 * u.t * f), R * 0.03 * u.t, 0, 0, TAU); g.fill();
      });
      vents.forEach(function (v) {
        var q = function (l, p) { var c = Math.cos(p * RAD); return [cx + R * c * Math.sin(l * RAD), cy - R * Math.sin(p * RAD)]; }, A = q(v.l - (v.dl || 0) * 0.55, v.p - (v.dp || 0) * 0.55), B = q(v.l, v.p);
        g.globalAlpha = 0.95 * Math.sin(Math.PI * D.clamp(v.a, 0, 1)); g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); g.stroke();
        var L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L > 3) pointe(g, B[0], B[1], (B[0] - A[0]) / L, (B[1] - A[1]) / L, 5);
      }); g.globalAlpha = 1;
      var om = g.createRadialGradient(cx - R * 0.35, cy - R * 0.35, R * 0.2, cx, cy, R * 1.02); om.addColorStop(0, 'rgba(255,255,255,0.14)'); om.addColorStop(0.55, 'rgba(10,20,50,0.05)'); om.addColorStop(1, 'rgba(8,16,44,0.62)');
      g.fillStyle = om; g.fillRect(cx - R, cy - R, 2 * R, 2 * R); g.restore();
      /* courants-jets */
      var js = []; if (vus[1] < 86) js.push(vus[1]); for (k = 1; k < vus.length - 1; k += 2) js.push((vus[k] + vus[k + 1]) / 2 + (vus.length === 4 ? 3 : 0));
      js.forEach(function (l) { for (q = 0; q < 4; q++) { var p = pt(l, 0.98, q); perce(g, p[0], p[1], Math.max(3.2, Math.min(6.5, R * 0.04)), !!(q & 1)); } });
      return pt;
    }
    return { bouger: bouger, dessiner: dessiner, vus: function () { return vus; } };
  }
  function rotation(g, cx, y, w) {       // flèche de rotation au-dessus du pôle : vers l'est, donc vers la droite devant
    g.strokeStyle = K.blanc; g.fillStyle = K.blanc; g.lineWidth = 1.8; g.beginPath(); g.ellipse(cx, y, w, w * 0.32, 0, Math.PI * 1.15, Math.PI * 0.15, true); g.stroke(); pointe(g, cx + w * 0.93, y + w * 0.08, 0.55, -0.83, 8);
  }

  function terre(host) {
    var S = scene(host, function (w) { return w < 520 ? 1.12 : 0.66; }, 'La Terre vue de face, entourée de ses cellules de Hadley, de Ferrel et polaires, avec les vents au sol.'), P = planete(S, { bords: [0, 30, 60, 90] });
    function dessin() {
      var g = S.ctx, W = S.W, h = S.H, m = W < 520, R = m ? h * 0.345 : h * 0.335, cx = m ? W * 0.2 : W * 0.4, cy = h * 0.52, t = m ? 12.5 : 14;
      nuit(S); var pt = P.dessiner(cx, cy, R); rotation(g, cx, cy - R * 1.4, R * 0.2);
      [[0, '0°', 'pluies'], [30, '30°', 'déserts'], [60, '60°', 'pluies'], [-30, '30°', 'déserts'], [-60, '60°', 'pluies']].forEach(function (q) {
        var x = cx + R * Math.cos(q[0] * RAD) * (m ? 0.42 : 0.02), y = cy - R * Math.sin(q[0] * RAD); txt(g, q[2], x, y, { t: t - 0.5, c: q[2] === 'pluies' ? '#D8F6FF' : '#FFE3B4', gras: true });
        var p = pt(Math.abs(q[0]), Math.abs(q[0]) === 30 ? 1.45 : 1.18, q[0] < 0 ? 2 : 0); txt(g, q[1], p[0], p[1], { t: t - 1.5, c: K.gris });
      });
      [[15, 'cellule de Hadley', K.chaud, 0], [45, 'cellule de Ferrel', K.froid, 0], [74, 'cellule polaire', K.chaud, 0]].forEach(function (q) {
        var p = pt(q[0], 1.06, 0), x = p[0] + (m ? 8 : 16); txt(g, m ? q[1].replace(' de ', '\nde ').replace(' pol', '\npol') : q[1], x, p[1] - (q[0] > 70 ? 8 : 0), { a: 'left', t: t, c: q[2], gras: true });
      });
      var p = pt(39, 1, 2), x = p[0] + (m ? 12 : 22); perce(g, x, p[1] + 26, 6, false); txt(g, m ? 'courant-jet\nvers l’est' : 'courant-jet vers l’est', x + 12, p[1] + 26, { a: 'left', t: t - 0.5, c: K.or });
    }
    dessin(); T.suivre(S, dessin); T.animer(host, function (dt) { P.bouger(dt); dessin(); });
  }

  /* ------------------------------------------------------------------ colonne chaude, colonne froide */
  function colonnes(host) {
    var S = scene(host, function (w) { return w < 520 ? 0.86 : 0.52; }, 'Coupe de l’atmosphère de l’équateur au pôle : l’air chaud, dilaté, monte plus haut que l’air froid.'), dT = 40, gr = [], r = hasard(3), b = 0.03, t = 0, i;
    for (i = 0; i < 110; i++) gr.push({ s: r(), z: r() });
    function dessin() {
      var g = S.ctx, W = S.W, h = S.H, sol = h - 40, ex = (sol - 34) / 18, x0 = 0, i, k;
      function haut(s, f) { return sol - ex * H * f * (1 + dT / T0 * (0.5 - s)); }
      nuit(S);
      var d = g.createLinearGradient(0, 0, W, 0); d.addColorStop(0, 'rgba(255,140,80,0.88)'); d.addColorStop(0.5, 'rgba(188,150,170,0.8)'); d.addColorStop(1, 'rgba(82,160,232,0.88)');
      if (dT < 1) d = 'rgba(188,150,170,0.8)';
      g.fillStyle = d; g.beginPath(); g.moveTo(x0, sol); g.lineTo(x0, haut(0, 1)); g.lineTo(W, haut(1, 1)); g.lineTo(W, sol); g.closePath(); g.fill();
      for (k = 1; k <= 5; k++) { g.strokeStyle = k === 5 ? '#fff' : 'rgba(255,255,255,0.4)'; g.lineWidth = k === 5 ? 2.4 : 1; g.beginPath(); g.moveTo(0, haut(0, k / 5)); g.lineTo(W, haut(1, k / 5)); g.stroke(); }
      var v = Math.sqrt(dT / 40);
      gr.forEach(function (c) {
        var vs = -Math.cos(Math.PI * c.z) * Math.sin(Math.PI * c.s) * v, x = c.s * W, y = haut(c.s, c.z);
        g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x - vs * 11, y); g.lineTo(x, y + Math.cos(Math.PI * c.s) * Math.sin(Math.PI * c.z) * -0.1); g.stroke();
        g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 1.7, 0, TAU); g.fill();
      });
      var so = g.createLinearGradient(0, sol, 0, h); so.addColorStop(0, '#3E4F6B'); so.addColorStop(1, '#22304A'); g.fillStyle = so; g.fillRect(0, sol, W, h - sol);
      txt(g, 'équateur', 12, sol + 20, { a: 'left', c: K.chaud, gras: true, t: 14 }); txt(g, 'pôle', W - 12, sol + 20, { a: 'right', c: K.froid, gras: true, t: 14 });
      /* dénivelé et bille */
      if (dT > 6) { var xd = W * 0.93; g.setLineDash([5, 5]); g.strokeStyle = K.or; g.lineWidth = 1.3; g.beginPath(); g.moveTo(0, haut(0, 1)); g.lineTo(W, haut(0, 1)); g.stroke(); g.setLineDash([]); fl(g, xd, haut(0, 1), xd, haut(0.93, 1) - 1, K.or, 1.8, 7); }
      txt(g, 'surface de même pression', W * 0.5, haut(0.5, 1) + 23, { t: 12.5, c: K.blanc });
      bille(g, b * W, haut(b, 1) - 8, 8, K.or, '#B4561C');
    }
    var l = lecture(host, ['dénivelé Δ<i>z</i>', 'vitesse en bas de la pente']);
    function maj() { var z = H * dT / T0; l([nf(z, 1) + '&nbsp;km', mille(Math.sqrt(2 * G * z * 1e3)) + '&nbsp;m/s']); dessin(); }
    var c = T.grille(T.commandes(host)); D.slider(c, 'écart de température Δ<i>T</i>', 0, 100, 5, dT, function (v) { return v + ' °C'; }, function (v) { dT = v; maj(); });
    maj(); T.suivre(S, dessin);
    T.animer(host, function (dt) {
      var v = Math.sqrt(dT / 40); t += dt;
      gr.forEach(function (c) { var s = c.s, z = c.z; c.s = D.clamp(s - dt * 0.22 * v * Math.cos(Math.PI * z) * Math.sin(Math.PI * s), 0.01, 0.99); c.z = D.clamp(z + dt * 0.22 * v * Math.cos(Math.PI * s) * Math.sin(Math.PI * z), 0.03, 0.96); });
      b += dt * 0.55 * Math.sqrt(dT / 40 * b); if (b > 1.05) b = 0.03;
      dessin();
    });
  }

  /* ------------------------------------------------------------------ l'anneau d'air */
  function anneau(host) {
    var S = scene(host, function (w) { return w < 520 ? 1.35 : 0.52; }, 'Un anneau d’air se resserre autour de l’axe de la planète en montant en latitude et tourne plus vite que le sol.'), ph = 30, lh = Math.log10(24), sol = 0, an = 0, auto = false;
    var h = function () { return Math.pow(10, lh); }, u = function (p) { return vRot(h(), 1) * Math.pow(Math.sin(p * RAD), 2) / Math.cos(p * RAD); };
    function dessin() {
      var g = S.ctx, W = S.W, Hh = S.H, m = W < 520, R = m ? W * 0.32 : Hh * 0.36, cx = m ? W * 0.5 : W * 0.27, cy = m ? W * 0.44 : Hh * 0.53, inc = 24 * RAD, ci = Math.cos(inc), si = Math.sin(inc);
      nuit(S);
      function P(lat, lon, k) { var c = k * Math.cos(lat * RAD), s = k * Math.sin(lat * RAD); return [cx + R * c * Math.sin(lon), cy - R * (s * ci - c * Math.cos(lon) * si * 1), c * Math.cos(lon) * ci + s * si]; }
      var haut = P(90, 0, 1.3), bas = P(90, 0, 1); g.strokeStyle = K.gris; g.lineWidth = 2;
      var gl = g.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R); gl.addColorStop(0, '#6FB1DE'); gl.addColorStop(0.55, '#2C6EA8'); gl.addColorStop(1, '#0F2A55');
      function ruban(devant) {
        var i, n = 120, p, on = false;
        g.beginPath();
        for (i = 0; i <= 2 * n; i++) { p = P(ph, TAU * i / n, 1.09); if ((p[2] > 0) === devant) { if (on) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); on = true; } else { if (on && i > n) break; on = false; } }
        g.strokeStyle = devant ? '#D98F5F' : '#6B4A48'; g.lineWidth = 7; g.stroke();
        for (i = 0; i < 9; i++) { p = P(ph, an + TAU * i / 9, 1.09); if ((p[2] > 0) !== devant) continue; g.globalAlpha = devant ? 1 : 0.35; bille(g, p[0], p[1], i ? 4.2 : 7, i ? '#FFC79B' : K.or, '#B4561C'); g.globalAlpha = 1; }
      }
      ruban(false);
      g.fillStyle = gl; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill();
      for (var k = 0; k < 12; k++) { g.beginPath(); var on = false; for (var a = -90; a <= 90; a += 5) { var p = P(a, sol + k * TAU / 12, 1); if (p[2] > 0) { if (on) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); on = true; } else on = false; } g.strokeStyle = k ? 'rgba(255,255,255,0.2)' : K.rose; g.lineWidth = k ? 1 : 2.6; g.stroke(); }
      g.beginPath(); on = false; for (a = 0; a <= 360; a += 5) { p = P(0, a * RAD, 1); if (p[2] > 0) { if (on) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); on = true; } else on = false; } g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 1.2; g.stroke();
      g.strokeStyle = K.gris; g.lineWidth = 2; g.beginPath(); g.moveTo(bas[0], bas[1]); g.lineTo(haut[0], haut[1]); g.stroke();
      ruban(true);
      txt(g, 'sol', cx - R * 1.02, cy + R * 0.9, { c: K.rose, gras: true }); txt(g, 'anneau d’air', cx + R * 0.95, cy + R * 0.98, { c: K.chaud, gras: true });
      /* courbe du vent */
      var X0 = m ? 46 : W * 0.6, X1 = W - 18, Y0 = Hh - 38, Y1 = m ? W * 0.93 : 44, X = function (p) { return X0 + (X1 - X0) * p / 70; }, Y = function (v) { return Y0 - (Y0 - Y1) * v / 600; };
      g.strokeStyle = 'rgba(255,255,255,0.16)'; g.lineWidth = 1; [0, 200, 400, 600].forEach(function (v) { g.beginPath(); g.moveTo(X0, Y(v)); g.lineTo(X1, Y(v)); g.stroke(); txt(g, v, X0 - 6, Y(v), { a: 'right', t: 12, c: K.gris }); });
      [0, 30, 60].forEach(function (v) { txt(g, v + '°', X(v), Y0 + 14, { t: 12, c: K.gris }); }); txt(g, 'latitude', X1, Y0 + 28, { a: 'right', t: 12, c: K.gris }); txt(g, 'vent d’ouest en altitude (m/s)', X0, Y1 - 20, { a: 'left', t: 12.5 });
      g.save(); g.beginPath(); g.rect(X0, Y1 - 6, X1 - X0, Y0 - Y1 + 8); g.clip(); g.strokeStyle = K.chaud; g.lineWidth = 2.6; g.beginPath(); for (a = 0; a <= 70; a++) { if (a) g.lineTo(X(a), Y(u(a))); else g.moveTo(X(a), Y(u(a))); } g.stroke(); g.restore();
      if (u(ph) < 610) bille(g, X(ph), Y(u(ph)), 7, K.or, '#B4561C'); else fl(g, X(ph), Y(560), X(ph), Y(605), K.or, 2.4, 9);
    }
    var l = lecture(host, ['distance à l’axe', 'un tour de l’anneau', 'vent par rapport au sol']), sl;
    function maj() { l([mille(Math.round(RT * Math.cos(ph * RAD) / 100) * 100) + '&nbsp;km', jour(h() * Math.pow(Math.cos(ph * RAD), 2)), mille(u(ph)) + '&nbsp;m/s']); dessin(); }
    var ct = T.commandes(host), c = T.grille(ct);
    sl = D.slider(c, 'latitude atteinte', 0, 70, 1, ph, function (v) { return v + '°'; }, function (v) { ph = v; auto = false; maj(); });
    D.slider(c, 'durée du jour', Math.log10(6), Math.log10(400), 0.01, lh, function (v) { return jour(Math.pow(10, v)).replace('&nbsp;', ' '); }, function (v) { lh = v; maj(); });
    D.bouton(T.boutons(ct), '↺ Partir de l’équateur', function () { ph = 0; auto = true; });
    maj(); T.suivre(S, dessin);
    T.animer(host, function (dt) { if (auto) { ph = Math.min(45, ph + dt * 7); sl.set(Math.round(ph)); if (ph >= 45) auto = false; maj(); } sol += dt * 0.5; an += dt * 0.5 / Math.pow(Math.cos(ph * RAD), 2); dessin(); });
  }

  /* ------------------------------------------------------------------ pente offerte, pente exigée */
  function budget(host) {
    var S = scene(host, function (w) { return w < 520 ? 0.95 : 0.55; }, 'Deux pentes en fonction de la latitude : celle que le Soleil entretient et celle que la rotation exige. Elles se croisent au bord de la cellule.'), lh = Math.log10(24), dT = 100, s = 0;
    function val() { var vr = vRot(Math.pow(10, lh), 1), vg = Math.sqrt(2 * G * H * 1e3 * dT / T0); return { vr: vr, vg: vg, p: Math.atan(vg / vr) / RAD, q: bord(vg, vr) }; }
    function dessin() {
      var g = S.ctx, W = S.W, h = S.H, v = val(), x0 = 16, x1 = W - 16, yb = h - 44, y0 = 54, e = (yb - y0 - 18) / 6.2, a;
      function X(p) { return x0 + (x1 - x0) * p / 90; } function so(p) { return y0 + e * H * dT / T0 * Math.pow(Math.sin(p * RAD), 2); }
      function ro(p) { var c = Math.cos(p * RAD), z = v.vr * v.vr * Math.pow(Math.sin(p * RAD), 4) / (2 * G * 1e3 * Math.max(1e-6, c * c)); return y0 + e * z; }
      nuit(S);
      var d = g.createLinearGradient(x0, 0, x1, 0); d.addColorStop(0, 'rgba(255,140,80,0.5)'); d.addColorStop(1, 'rgba(82,160,232,0.5)'); g.fillStyle = d;
      function profil(p) { return p < v.p ? ro(p) : so(p); }
      g.beginPath(); g.moveTo(X(0), yb); for (a = 0; a <= 90; a++) g.lineTo(X(a), profil(a)); g.lineTo(X(90), yb); g.closePath(); g.fill();
      g.fillStyle = 'rgba(255,190,120,0.28)'; g.beginPath(); g.moveTo(X(0), yb); for (a = 0; a <= 40; a++) g.lineTo(X(v.p * a / 40), ro(v.p * a / 40)); g.lineTo(X(v.p), yb); g.closePath(); g.fill();
      g.save(); g.beginPath(); g.rect(0, 0, W, yb); g.clip();
      g.lineWidth = 2; g.setLineDash([6, 5]); g.strokeStyle = K.chaud; g.beginPath(); for (a = 0; a <= 90; a++) g[a ? 'lineTo' : 'moveTo'](X(a), so(a)); g.stroke();
      g.strokeStyle = K.froid; g.beginPath(); for (a = 0; a < 90; a += 0.5) g[a ? 'lineTo' : 'moveTo'](X(a), Math.min(ro(a), h * 3)); g.stroke(); g.setLineDash([]);
      g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); for (a = 0; a <= 90; a += 0.5) g[a ? 'lineTo' : 'moveTo'](X(a), profil(a)); g.stroke(); g.restore();
      g.setLineDash([3, 4]); g.strokeStyle = K.or; g.lineWidth = 1.4; g.beginPath(); g.moveTo(X(v.p), so(v.p)); g.lineTo(X(v.p), yb); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#2A3A57'; g.fillRect(0, yb, W, h - yb); [0, 30, 60, 90].forEach(function (p) { txt(g, p ? p + '°' : 'équateur', X(p), yb + 20, { t: 12.5, c: K.gris, a: p === 0 ? 'left' : p === 90 ? 'right' : 'center' }); });
      if (X(v.p) - x0 > 84) txt(g, 'cellule\nde Hadley', (x0 + X(v.p)) / 2, yb - 34, { gras: true, c: K.or, t: 13.5 });
      bille(g, X(s * v.p), ro(s * v.p) - 8, 7, K.or, '#B4561C'); bille(g, X(v.p), so(v.p), 5, '#fff', K.or);
      /* légende, au-dessus des courbes */
      var m = W < 520, L = [[K.chaud, 'pente entretenue par le Soleil'], [K.froid, 'pente exigée par la rotation']];
      L.forEach(function (q, i) { var x = m ? 14 : 16 + i * W * 0.46, y = m ? 13 + i * 18 : 20; g.strokeStyle = q[0]; g.lineWidth = 2.4; g.setLineDash([6, 4]); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 26, y); g.stroke(); g.setLineDash([]); txt(g, q[1], x + 34, y, { a: 'left', t: 12.5, c: q[0] }); });
    }
    var l = lecture(host, ['vitesse de glissade', 'vitesse de rotation', 'croisement', 'avec le facteur 0,91']);
    function maj() { var v = val(); l([mille(v.vg) + '&nbsp;m/s', mille(v.vr) + '&nbsp;m/s', deg(v.p), deg(v.q)]); dessin(); }
    var c = T.grille(T.commandes(host));
    D.slider(c, 'durée du jour', Math.log10(4), Math.log10(400), 0.01, lh, function (v) { return jour(Math.pow(10, v)).replace('&nbsp;', ' '); }, function (v) { lh = v; maj(); });
    D.slider(c, 'écart de température Δ<i>T</i>', 10, 120, 5, dT, function (v) { return v + ' °C'; }, function (v) { dT = v; maj(); });
    maj(); T.suivre(S, dessin); T.animer(host, function (dt) { s += dt * (0.08 + 0.75 * s); if (s > 1) s = 0; dessin(); });
  }

  /* ------------------------------------------------------------------ formule et simulations de Kaspi et Showman (2015), figure 6a, valeurs lues sur la figure */
  var GCM = [[0.125, 67.5], [0.167, 55], [0.25, 46.5], [0.333, 41], [0.5, 37], [0.667, 28.5], [1, 25.5], [1.333, 22.5], [2, 18.5], [3, 15], [4, 13], [6, 11], [8, 9.5], [12, 6.5]];
  function compare(host) {
    var S = scene(host, function (w) { return w < 520 ? 0.9 : 0.55; }, 'Latitude du bord de la cellule de Hadley selon la vitesse de rotation : la formule et quatorze simulations numériques publiées.');
    function dessin() {
      var g = S.ctx, W = S.W, h = S.H, x0 = 46, x1 = W - 20, y0 = h - 52, y1 = 26, vg = Math.sqrt(2 * G * H * 1e3 / 3), i;
      function X(o) { return x0 + (x1 - x0) * Math.log(o / 0.1) / Math.log(140); } function Y(p) { return y0 - (y0 - y1) * p / 90; }
      nuit(S); g.lineWidth = 1; g.strokeStyle = 'rgba(255,255,255,0.15)';
      [0, 30, 60, 90].forEach(function (p) { g.beginPath(); g.moveTo(x0, Y(p)); g.lineTo(x1, Y(p)); g.stroke(); txt(g, p + '°', x0 - 7, Y(p), { a: 'right', t: 12, c: K.gris }); });
      [[0.125, '8 j'], [0.25, '4 j'], [0.5, '2 j'], [1, '24 h'], [2, '12 h'], [4, '6 h'], [8, '3 h']].forEach(function (q) { g.beginPath(); g.moveTo(X(q[0]), y0); g.lineTo(X(q[0]), y1); g.stroke(); txt(g, q[1], X(q[0]), y0 + 15, { t: 12, c: K.gris }); });
      txt(g, 'durée du jour', (x0 + x1) / 2, y0 + 35, { t: 12.5, c: K.gris });
      g.strokeStyle = K.chaud; g.lineWidth = 3; g.beginPath(); for (i = 0; i <= 100; i++) { var o = 0.1 * Math.pow(140, i / 100); g[i ? 'lineTo' : 'moveTo'](X(o), Y(bord(vg, vRot(24 / o, 1)))); } g.stroke();
      GCM.forEach(function (q) { bille(g, X(q[0]), Y(q[1]), 5.5, '#BFE3FF', '#2F78B8'); });
      var lx = W < 520 ? W * 0.43 : W * 0.56; g.strokeStyle = K.chaud; g.beginPath(); g.moveTo(lx, y1 + 16); g.lineTo(lx + 24, y1 + 16); g.stroke(); txt(g, 'la formule', lx + 32, y1 + 16, { a: 'left', c: K.chaud }); bille(g, lx + 12, y1 + 38, 5.5, '#BFE3FF', '#2F78B8'); txt(g, 'simulations', lx + 32, y1 + 38, { a: 'left', c: '#BFE3FF' });
    }
    dessin(); T.suivre(S, dessin);
  }

  /* ------------------------------------------------------------------ une masse d'air renvoyée vers sa latitude de départ */
  function rossby(host) {
    var S = scene(host, function (w) { return w < 520 ? 0.8 : 0.5; }, 'Une masse d’air lancée vers le nord-est est renvoyée vers sa latitude de départ et serpente vers l’est.'), U = 10, lh = Math.log10(24), P, tr;
    function beta() { return 2 * TAU / (Math.pow(10, lh) * 3600) * Math.cos(45 * RAD) / (RT * 1e3); }
    function LR() { return Math.sqrt(U / beta()) / 1e3; }
    function depart() { P = { x: 0, y: 0, a: 60 * RAD }; tr = [[0, 0]]; }
    function dessin() {
      var g = S.ctx, W = S.W, h = S.H, e = W / 11000, cy = h * 0.54, L = LR(), i;
      nuit(S);
      var b = Math.PI / 2 * L * e; g.fillStyle = 'rgba(110,198,255,0.16)'; g.fillRect(0, cy - b, W, 2 * b); g.strokeStyle = 'rgba(110,198,255,0.7)'; g.lineWidth = 1.2; g.setLineDash([6, 5]); [-b, b].forEach(function (y) { g.beginPath(); g.moveTo(0, cy + y); g.lineTo(W, cy + y); g.stroke(); });
      g.strokeStyle = 'rgba(255,255,255,0.4)'; g.beginPath(); g.moveTo(0, cy); g.lineTo(W, cy); g.stroke(); g.setLineDash([]);
      g.strokeStyle = K.or; g.lineWidth = 2.6; g.beginPath(); tr.forEach(function (p, i) { g[i ? 'lineTo' : 'moveTo'](20 + p[0] * e, cy - p[1] * e); }); g.stroke();
      var x = 20 + P.x * e, y = cy - P.y * e, w = -P.y / L, r = 15;       // rotation propre par rapport au sol
      if (Math.abs(w) > 0.12) { g.strokeStyle = w < 0 ? K.chaud : K.froid; g.fillStyle = g.strokeStyle; g.lineWidth = 2.4 * Math.min(1, Math.abs(w)) + 0.6; var a0 = -0.4, a1 = a0 + 4.6; g.beginPath(); g.arc(x, y, r, a0, a1); g.stroke(); if (w < 0) pointe(g, x + r * Math.cos(a1), y + r * Math.sin(a1), -Math.sin(a1), Math.cos(a1), 8); else pointe(g, x + r * Math.cos(a0), y + r * Math.sin(a0), Math.sin(a0), -Math.cos(a0), 8); }
      bille(g, x, y, 8, K.or, '#B4561C');
      txt(g, 'nord', 12, 16, { a: 'left', c: K.gris }); txt(g, 'sud', 12, h - 16, { a: 'left', c: K.gris }); txt(g, 'est →', W - 12, h - 16, { a: 'right', c: K.gris });
      txt(g, 'latitude de départ', W - 12, cy - 11, { a: 'right', t: 12, c: K.gris });
      var xb = W * (W < 520 ? 0.5 : 0.66); if (2 * b > 30) { fl(g, xb, cy + 14, xb, cy + b, K.froid, 1.6, 7); fl(g, xb, cy - 22, xb, cy - b, K.froid, 1.6, 7); } txt(g, 'bande', xb + 8, cy + Math.min(b * 0.6, h * 0.3), { a: 'left', c: K.froid, t: 12.5 });
    }
    var l = lecture(host, ['écart maximal <i>L</i>', 'largeur d’une bande, π<i>L</i>', 'de l’équateur au pôle']);
    function maj() { var L = LR(); l([mille(Math.round(L / 10) * 10) + '&nbsp;km', mille(Math.round(L * Math.PI / 100) * 100) + '&nbsp;km', nf(Math.PI / 2 * RT / (Math.PI * L), 1) + '&nbsp;bandes']); depart(); dessin(); }
    var c = T.grille(T.commandes(host));
    D.slider(c, 'vitesse de l’air <i>U</i>', 4, 30, 1, U, function (v) { return v + ' m/s'; }, function (v) { U = v; maj(); });
    D.slider(c, 'durée du jour', Math.log10(6), Math.log10(48), 0.01, lh, function (v) { return jour(Math.pow(10, v)).replace('&nbsp;', ' '); }, function (v) { lh = v; maj(); });
    maj(); T.suivre(S, dessin);
    T.animer(host, function (dt) { var n = 12, q = dt * 2100 / n, L = LR(); for (var i = 0; i < n; i++) { P.a -= P.y / (L * L) * q; P.x += Math.cos(P.a) * q; P.y += Math.sin(P.a) * q; } tr.push([P.x, P.y]); if (P.x > 11200) depart(); dessin(); });
  }

  /* ------------------------------------------------------------------ des tourbillons aux bandes */
  function bandes(host) {
    var N = 128, S = scene(host, function (w) { return w < 520 ? 0.78 : 0.62; }, 'Simulation : des tourbillons désordonnés s’organisent en bandes de vent est-ouest quand la planète tourne.'), B = null, beta = 60, cv = document.createElement('canvas'), im, lisse = null, n = 8;
    cv.width = cv.height = N; var cx = cv.getContext('2d'); im = cx.createImageData(N, N);
    var OPT = { r: 0.01, eps: 0.03, kf: 20, dt: 0.005, amp: 0.15 };
    function dessin() {
      var g = S.ctx, W = S.W, h = S.H, m = 14, c = Math.min(h - 2 * m - 22, W * 0.68 - m), x1 = m + c + 14, x2 = W - m, y0 = m + 22, i, j;
      nuit(S); txt(g, 'vent est-ouest', m + c / 2, m + 7, { t: 12.5, c: K.gris }); txt(g, W < 520 ? 'moyenne' : 'moyenne par latitude', (x1 + x2) / 2, m + 7, { t: 12.5, c: K.gris });
      if (!B) return;
      var b = B.bilan(), v = Math.max(0.25, b.vitesse), d = im.data;
      for (j = 0; j < N; j++) for (i = 0; i < N; i++) { var q = 4 * ((N - 1 - j) * N + i), t = D.clamp(B.u[j * N + i] / (1.7 * v), -1, 1), a = Math.pow(Math.abs(t), 0.8), k = t > 0 ? [255, 176, 100] : [104, 196, 255]; d[q] = 18 + (k[0] - 18) * a; d[q + 1] = 34 + (k[1] - 34) * a; d[q + 2] = 74 + (k[2] - 74) * a; d[q + 3] = 255; }
      /* pas de temps allongé tant que les vents sont faibles : le début va plus vite, le calcul reste stable */
      var pas = D.clamp(0.005 / Math.max(0.01, b.vitesse), 0.004, 0.015); if (Math.abs(pas / B.dt - 1) > 0.15) { B.dt = pas; B.regler(beta); }
      cx.putImageData(im, 0, 0); g.save(); g.beginPath(); if (g.roundRect) g.roundRect(m, y0, c, c, 10); else g.rect(m, y0, c, c); g.clip(); g.imageSmoothingEnabled = true; g.drawImage(cv, m, y0, c, c); g.restore();
      if (!lisse) lisse = Array.prototype.slice.call(b.profil);
      var xm = (x1 + x2) / 2, l = (x2 - x1) / 2 / 1.5;
      for (j = 0; j < N; j++) { lisse[j] += (b.profil[j] - lisse[j]) * 0.08; var w = D.clamp(lisse[j] / v, -1.5, 1.5) * l; g.fillStyle = w > 0 ? K.chaud : K.froid; g.fillRect(Math.min(xm, xm + w), y0 + c * (N - 1 - j) / N, Math.abs(w), c / N + 0.6); }
      g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 1; g.beginPath(); g.moveTo(xm, y0); g.lineTo(xm, y0 + c); g.stroke();
      txt(g, '← ouest', x1 - 4, y0 + c - 8, { a: 'left', t: 11.5, c: K.froid }); txt(g, 'est →', x2 + 4, y0 + 10, { a: 'right', t: 11.5, c: K.chaud });
      l2([Math.round(100 * b.part) + '&nbsp;%', b.vitesse > 0 && beta > 0 ? nf(Math.sqrt(beta / b.vitesse), 1) : 'aucun']);
    }
    var l2 = lecture(host, ['énergie dans les bandes', 'jets prévus par la formule']);
    function neuf() { B = window.BandesBeta(N, Object.assign({ beta: beta }, OPT)); lisse = null; for (var i = 0; i < 60; i++) B.pas(); }
    var ct = T.commandes(host), c = T.grille(ct), bt = T.boutons(ct);
    D.slider(c, 'force de la rotation <i>β</i>', 0, 100, 5, beta, function (v) { return v ? '' + v : 'nulle'; }, function (v) { beta = v; if (B) B.regler(v); dessin(); });
    l2(['0&nbsp;%', '–']); neuf(); dessin(); T.suivre(S, dessin);
    T.animer(host, function () { var t = performance.now(); for (var i = 0; i < n; i++) B.pas(); t = performance.now() - t; if (t > 17 && n > 5) n--; else if (t < 12 && n < 16) n++; dessin(); }, bt);
    D.bouton(bt, '↺ Repartir du désordre', function () { neuf(); dessin(); });
  }

  /* ------------------------------------------------------------------ la cellule inverse en trois temps */
  function ferrel(host) {
    var S = scene(host, function (w) { return w < 520 ? 0.95 : 0.52; }, 'Coupe entre 15 et 75 degrés de latitude : les dépressions entraînent une cellule qui tourne à l’envers.'), et = 1, t = 0;
    var TX = ['Les dépressions se forment vers 45° et leurs ondes ramènent vers cette latitude un élan dirigé vers l’est.', 'Cet élan descend jusqu’au sol&nbsp;: un vent d’ouest y souffle en permanence, malgré le frottement.', 'Freiné au sol, le vent n’est plus assez dévié pour longer les isobares&nbsp;: l’air glisse vers le pôle, monte vers 60° et revient en altitude.'];
    function dessin() {
      var g = S.ctx, W = S.W, h = S.H, m = W < 520, sol = h - 42, ht = 44, X = function (p) { return W * (p - 15) / 60; }, xc = X(45), ym = (sol + ht) / 2, i;
      nuit(S);
      var d = g.createLinearGradient(0, 0, W, 0); d.addColorStop(0, 'rgba(255,140,80,0.55)'); d.addColorStop(1, 'rgba(82,160,232,0.55)'); g.fillStyle = d; g.beginPath(); g.moveTo(0, sol); g.lineTo(0, ht - 12); g.quadraticCurveTo(W * 0.5, ht, W, ht + (sol - ht) * 0.22); g.lineTo(W, sol); g.closePath(); g.fill();
      g.fillStyle = '#2A3A57'; g.fillRect(0, sol, W, h - sol); [30, 45, 60].forEach(function (p) { txt(g, p + '°', X(p), sol + 14, { t: 12.5, c: K.gris }); }); txt(g, 'air chaud', 10, sol + 28, { a: 'left', c: K.chaud, gras: true }); txt(g, 'air froid', W - 10, sol + 28, { a: 'right', c: K.froid, gras: true });
      var al = et === 1 ? 1 : 0.35;
      /* dépression : spirale */
      g.globalAlpha = al; for (var b = 0; b < 3; b++) { g.strokeStyle = '#fff'; g.lineWidth = 2.6; g.beginPath(); for (i = 0; i <= 40; i++) { var a = -t * 1.1 + b * TAU / 3 + i * 0.075, r = 6 + i * (m ? 0.85 : 1.05); g[i ? 'lineTo' : 'moveTo'](xc + r * Math.cos(a) * 1.25, ym - 8 + r * Math.sin(a) * 0.62); } g.stroke(); }
      for (i = 0; i < 3; i++) { var k = (t * 0.35 + i / 3) % 1, L = W * (0.33 - 0.2 * k); [-1, 1].forEach(function (s) { g.globalAlpha = al * Math.sin(Math.PI * k); fl(g, xc + s * (L + W * 0.09), ym - 8, xc + s * L, ym - 8, K.or, 3.4, 11); }); } g.globalAlpha = 1;
      if (et === 1) txt(g, 'élan vers l’est', xc, ym - (m ? 58 : 64), { c: K.or, gras: true });
      if (et >= 2) { [-0.1, 0, 0.1].forEach(function (q) { perce(g, xc + q * W, sol - 13, 7.5, true); }); perce(g, xc, ht + 16, 9, true); if (et === 2) { txt(g, 'vent d’ouest au sol', xc, sol - 34, { c: K.or, gras: true }); txt(g, 'courant-jet', xc + 16, ht + 16, { a: 'left', c: K.or, gras: true }); } }
      if (et === 3) {
        var x0 = X(31.5), x1 = X(58.5), yb = sol - 30, yh = ht + 40, A = [];
        for (i = 0; i <= 80; i++) { var th = TAU * i / 80, po = function (v) { return Math.sign(v) * Math.pow(Math.abs(v), 0.45); }; A.push([(x0 + x1) / 2 + (x1 - x0) / 2 * po(Math.cos(th)), (yb + yh) / 2 + (yb - yh) / 2 * po(Math.sin(th))]); }
        g.strokeStyle = K.froid; g.fillStyle = K.froid; g.lineWidth = 3.4; g.beginPath(); A.forEach(function (p, i) { g[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); g.closePath(); g.stroke();
        /* sens : au sol vers le pôle (droite), montée à droite, retour en altitude vers la gauche */
        var xm = (x0 + x1) / 2, yc = (yb + yh) / 2; pointe(g, xm + 8, yb, 1, 0, 15); pointe(g, x1, yc - 8, 0, -1, 15); pointe(g, xm - 8, yh, -1, 0, 15); pointe(g, x0, yc + 8, 0, 1, 15);
        for (i = 0; i < 12; i++) { var q = A[Math.floor(80 * ((i / 12 + 1 - (t * 0.07) % 1) % 1))]; bille(g, q[0], q[1], 4, '#DDF1FF', '#2F78B8'); }
        txt(g, m ? 'l’air chaud\ndescend' : 'l’air chaud descend', x0 - 10, ym + (m ? 30 : 0), { a: 'right', c: K.chaud, t: m ? 11.5 : 13 }); txt(g, m ? 'l’air froid\nmonte' : 'l’air froid monte', x1 + 10, ym + (m ? 30 : 0), { a: 'left', c: K.froid, t: m ? 11.5 : 13 });
      }
    }
    var ct = T.commandes(host), inf;
    T.choix(T.boutons(ct), [[1, '1. L’élan'], [2, '2. Le vent au sol'], [3, '3. La boucle']], 1, function (v) { et = v; inf.innerHTML = TX[v - 1]; dessin(); });
    inf = T.infos(host, TX); inf.innerHTML = TX[0]; dessin(); T.suivre(S, dessin); T.animer(host, function (dt) { t += dt; dessin(); });
  }

  /* ------------------------------------------------------------------ planète à régler */
  var MONDES = [['Terre', 24, 1, 100, 29, 10], ['Jeune Terre', 6, 1, 100, 29, 10], ['Mars', 24.6, 0.53, 60, 44, 10], ['Vénus', 5832, 0.95, 60, 44, 5], ['Titan', 382, 0.404, 4, 28, 2], ['Super-Terre', 24, 1.8, 100, 29, 10], ['Jupiter', 9.9, 10.97, 5, 2.3, 40]];
  function labo(host) {
    var S = scene(host, function (w) { return w < 520 ? 1.12 : 0.66; }, 'Une planète réglable et les cellules atmosphériques que prévoit le modèle.'), o = { bords: [0, 32, 61, 90] }, M = MONDES[0].slice(), P = planete(S, o), sl = [], res = {}, bs = [];
    function calcul() {
      var vr = vRot(M[1], M[2]), vg = vGlisse(M[3], M[4]), p = bord(vg, vr), n = p > 88 ? 0 : nbBandes(vr, M[5], p), b = [0, p], i;
      n = Math.min(n, 40); for (i = 1; i <= n; i++) b.push(p + (90 - p) * i / n);
      o.bords = b; res = { vr: vr, vg: vg, p: p, n: n + 1, L: Math.PI * rhines(vr, M[2], M[5], (90 + p) / 2) };
    }
    function dessin() {
      var g = S.ctx, W = S.W, h = S.H, m = W < 520, R = m ? h * 0.345 : h * 0.335, cx = m ? W * 0.2 : W * 0.4, cy = h * 0.52, t = m ? 12.5 : 14;
      nuit(S); var pt = P.dessiner(cx, cy, R), v = P.vus(); rotation(g, cx, cy - R * 1.4, R * 0.2); txt(g, jour(M[1]).replace('&nbsp;', ' '), cx + R * 0.3, cy - R * 1.41, { a: 'left', t: t - 0.5, c: K.blanc });
      var p = pt(v[1], 1.08, 0), px = p[0] + 10, serre = v[1] < 12; if (v[1] < 62) txt(g, deg(v[1]), px, p[1] - (serre ? 14 : 2), { a: 'left', t: t + 1, gras: true }); else txt(g, 'bord à ' + deg(v[1]), cx + R * 0.64, cy - R * 1.31, { a: 'left', t: t, gras: true });
      var q = pt(Math.max(v[1] / 2, 0), 1.08, 2); txt(g, m ? 'cellule\nde Hadley' : 'cellule de Hadley', q[0] + 10, q[1] + (serre ? (m ? 20 : 12) : 0), { a: 'left', t: t, c: K.chaud, gras: true });
      if (res.n > 1) { q = pt((v[1] + v[Math.min(2, v.length - 1)]) / 2, 1.08, 2); if (v[2] - v[1] > 14) txt(g, m ? 'cellule\ninverse' : 'cellule inverse', q[0] + 10, q[1] + 6, { a: 'left', t: t, c: K.froid, gras: true }); }
      if (res.n === 1 && v[1] < 84) { q = pt((v[1] + 90) / 2, 0.6, 0); txt(g, 'calme', q[0], q[1], { t: t - 1, c: K.gris }); }
    }
    var l = lecture(host, ['vitesse de rotation', 'vitesse de glissade', 'bord de Hadley', 'cellules par hémisphère', 'largeur d’une bande']);
    function maj(sansBouton) {
      calcul(); l([mille(res.vr) + '&nbsp;m/s', mille(res.vg) + '&nbsp;m/s', deg(res.p), '' + res.n, res.n > 1 ? mille(Math.round(res.L / 100) * 100) + '&nbsp;km' : '–']);
      if (sansBouton) bs.forEach(function (b) { b.setAttribute('aria-pressed', false); }); dessin();
    }
    var ct = T.commandes(host), bt = T.boutons(ct), c = T.grille(ct), dix = function (v) { return Math.pow(10, v); };
    bs = T.choix(bt, MONDES.map(function (q, i) { return [i, q[0]]; }), 0, function (i) { M = MONDES[i].slice(); sl[0].set(Math.log10(M[1])); sl[1].set(Math.log10(M[2])); sl[2].set(M[3]); sl[3].set(M[4]); sl[4].set(Math.log10(M[5])); maj(); });
    sl.push(D.slider(c, 'durée du jour', Math.log10(3), Math.log10(6000), 0.005, Math.log10(M[1]), function (v) { return jour(dix(v)).replace('&nbsp;', ' '); }, function (v) { M[1] = dix(v); maj(true); }));
    sl.push(D.slider(c, 'rayon (Terre = 1)', Math.log10(0.25), Math.log10(12), 0.005, 0, function (v) { return nf(dix(v), 2); }, function (v) { M[2] = dix(v); maj(true); }));
    sl.push(D.slider(c, 'écart équateur-pôle Δ<i>T</i>', 2, 150, 1, M[3], function (v) { return v + ' °C'; }, function (v) { M[3] = v; maj(true); }));
    sl.push(D.slider(c, 'masse molaire du gaz', 2, 44, 0.1, M[4], function (v) { return nf(v, v < 10 ? 1 : 0) + ' g/mol'; }, function (v) { M[4] = v; maj(true); }));
    sl.push(D.slider(c, 'vent des dépressions <i>U</i>', 0, 2, 0.01, 1, function (v) { return nf(dix(v), dix(v) < 9.95 ? 1 : 0) + ' m/s'; }, function (v) { M[5] = dix(v); maj(true); }));
    maj(); P.bouger(1); dessin(); T.suivre(S, dessin); T.animer(host, function (dt) { P.bouger(dt); dessin(); });
  }

  /* ------------------------------------------------------------------ le Sahara vert : où passe l'été du Nord sur l'orbite */
  /* Calcul de Berger (1978), tous les 1 000 ans de -20 000 à +10 000 : excentricité (x 1e5), longitude du Soleil au périhélie
     (degrés depuis l'équinoxe de mars, croissante), écart du Soleil reçu au solstice de juin à 30° nord (% d'aujourd'hui). */
  var ORB = [[1916, 310.8, 0.1], [1932, 327.2, 1.1], [1944, 343.7, 2.2], [1954, 360.1, 3.5], [1961, 376.5, 4.8], [1965, 392.9, 5.9], [1966, 409.2, 6.9], [1964, 425.6, 7.6], [1960, 442.0, 8.0], [1952, 458.3, 8.0], [1941, 474.7, 7.7], [1927, 491.1, 7.0], [1910, 507.6, 6.1], [1890, 524.1, 5.0], [1867, 540.7, 3.9], [1841, 557.4, 2.7], [1813, 574.1, 1.7], [1781, 590.9, 0.8], [1747, 607.8, 0.2], [1711, 624.8, 0.0], [1671, 641.9, 0.0], [1630, 659.1, 0.3], [1586, 676.4, 0.9], [1539, 693.8, 1.6], [1491, 711.3, 2.5], [1441, 728.8, 3.3], [1388, 746.5, 4.1], [1334, 764.2, 4.7], [1279, 782.0, 5.0], [1222, 799.9, 5.2], [1164, 817.9, 5.0]];
  function sahara(host) {
    var S = scene(host, function (w) { return w < 520 ? 1.36 : 0.52; }, 'À gauche, l\'orbite de la Terre et le point où elle est au plus près du Soleil. À droite, le Soleil d\'été à 30 degrés nord au fil des millénaires, avec la période où le Sahara était humide.');
    var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'], k = -10, lam = 0.6;
    function val(t) { var i = D.clamp(Math.floor(t + 20), 0, 29), f = t + 20 - i, a = ORB[i], b = ORB[i + 1]; return [0, 1, 2].map(function (j) { return a[j] + (b[j] - a[j]) * f; }); }
    function terre(g, x, y, r, sx, sy, a) {                    // l'axe garde toujours la même direction, penchée vers la droite
      g.globalAlpha = a; var L = Math.hypot(sx - x, sy - y), ux = (sx - x) / L, uy = (sy - y) / L, d = g.createRadialGradient(x + ux * r * 0.6, y + uy * r * 0.6, r * 0.1, x + ux * r * 0.4, y + uy * r * 0.4, r * 1.35), c = Math.sin(23.4 * RAD), s = Math.cos(23.4 * RAD);
      g.strokeStyle = K.blanc; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x - c * r * 1.55, y + s * r * 1.55); g.lineTo(x + c * r * 1.55, y - s * r * 1.55); g.stroke();
      d.addColorStop(0, '#CFEBFF'); d.addColorStop(0.45, '#4E9BD8'); d.addColorStop(1, '#123257'); g.fillStyle = d; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 1; g.beginPath(); g.ellipse(x, y, r, r * 0.28, 23.4 * RAD, 0, Math.PI); g.stroke(); g.globalAlpha = 1;
    }
    function dessin() {
      var g = S.ctx, W = S.W, h = S.H, m = W < 520, v = val(k), E = v[0] / 1e5 * 14, lp = v[1] * RAD, i, l; nuit(S);
      /* l'orbite, décalage du Soleil grossi 14 fois */
      var cx = m ? W * 0.5 : W * 0.25, cy = m ? h * 0.235 : h * 0.5, a = m ? W * 0.3 : W * 0.165, pl = 0.5;
      function P(l) { var r = a * (1 - E * E) / (1 + E * Math.cos(l - lp)), th = l + Math.PI / 2; return [cx + r * Math.cos(th), cy - pl * r * Math.sin(th)]; }
      var so = g.createRadialGradient(cx, cy, 0, cx, cy, 34); so.addColorStop(0, 'rgba(255,217,138,0.9)'); so.addColorStop(1, 'rgba(255,217,138,0)'); g.fillStyle = so; g.beginPath(); g.arc(cx, cy, 34, 0, TAU); g.fill(); bille(g, cx, cy, 11, '#FFE9A8', '#F2A93B');
      g.strokeStyle = 'rgba(169,186,214,0.75)'; g.lineWidth = 1.6; g.beginPath(); for (i = 0; i <= 120; i++) { var p = P(i * TAU / 120); g.lineTo(p[0], p[1]); } g.stroke();
      p = P(lp); g.strokeStyle = K.or; g.lineWidth = 2.4; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(cx, cy); g.lineTo(p[0], p[1]); g.stroke(); g.setLineDash([]); g.fillStyle = K.or; g.beginPath(); g.arc(p[0], p[1], 4.5, 0, TAU); g.fill();
      var j = P(Math.PI / 2), d = P(3 * Math.PI / 2); terre(g, j[0], j[1], 11, cx, cy, 0.5); terre(g, d[0], d[1], 11, cx, cy, 0.5);
      p = P(lam); terre(g, p[0], p[1], 11, cx, cy, 1);
      txt(g, 'été\ndu Nord', j[0], j[1] - 38, { c: K.chaud, gras: true }); txt(g, 'hiver\ndu Nord', d[0], d[1] + 38, { c: K.froid, gras: true });
      /* la courbe du Soleil d'été */
      var x0 = m ? 44 : W * 0.56, x1 = W - 20, y0 = h - 46, y1 = m ? h * 0.52 : 44;
      function X(t) { return x0 + (x1 - x0) * (t + 20) / 30; } function Y(q) { return y0 - (y0 - y1) * (q + 1.5) / 11; }
      g.fillStyle = 'rgba(143,227,192,0.22)'; g.fillRect(X(-14.8), y1, X(-5) - X(-14.8), y0 - y1); txt(g, 'Sahara humide', (X(-14.8) + X(-5)) / 2, y1 + 13, { c: K.vert, gras: true, t: 12.5 });
      g.lineWidth = 1; g.strokeStyle = 'rgba(255,255,255,0.15)'; [0, 4, 8].forEach(function (q) { g.beginPath(); g.moveTo(x0, Y(q)); g.lineTo(x1, Y(q)); g.stroke(); txt(g, q ? '+' + q + ' %' : '0', x0 - 6, Y(q), { a: 'right', t: 12, c: K.gris }); });
      [[-20, '−20 000'], [-10, '−10 000'], [0, 'auj.'], [10, '+10 000']].forEach(function (q) { txt(g, q[1], Math.min(X(q[0]), W - 36), y0 + 14, { t: 12, c: K.gris }); }); txt(g, 'années', (x0 + x1) / 2, y0 + 32, { t: 12, c: K.gris }); txt(g, 'Soleil d\'été à 30° nord', (x0 + x1) / 2, y1 - 14, { c: K.chaud });
      g.strokeStyle = K.chaud; g.lineWidth = 3; [[-20, 0, []], [0, 10, [6, 5]]].forEach(function (q) { g.setLineDash(q[2]); g.beginPath(); for (l = q[0]; l <= q[1] + 0.01; l += 0.25) g.lineTo(X(l), Y(val(l)[2])); g.stroke(); }); g.setLineDash([]); bille(g, X(k), Y(v[2]), 7, '#FFE3C4', '#E4672A');
    }
    var li = lecture(host, ['Terre au plus près du Soleil', 'distance au Soleil le 21 juin', 'Soleil d\'été à 30° nord']);
    function maj() {
      var v = val(k), e = v[0] / 1e5, lp = v[1] * RAD, j = (79.5 + (v[1] % 360) * 365.25 / 360 - 2 * e * Math.sin(lp) * 365.25 / TAU) % 365.25, r = 149.6 * (1 - e * e) / (1 + e * Math.cos(Math.PI / 2 - lp)), q = Math.round(v[2] * 10) / 10;
      li(['en ' + MOIS[Math.min(11, Math.floor(j / 30.44))], nf(r, 1) + '&nbsp;M&nbsp;km', Math.abs(q) < 0.05 ? 'référence' : (q > 0 ? '+' : '−') + nf(Math.abs(q), 1) + '&nbsp;%']); dessin();
    }
    function date(t) { var n = ('' + Math.round(Math.abs(t) * 1000)).replace(/\B(?=(\d{3})+$)/g, ' '); return !t ? 'aujourd\'hui' : t < 0 ? 'il y a ' + n + ' ans' : 'dans ' + n + ' ans'; }
    var ct = T.commandes(host), c = T.grille(ct), b = T.boutons(ct), cu = D.slider(c, 'date', -20, 10, 0.5, k, date, function (t) { k = t; maj(); });
    [[-10, 'Il y a 10 000 ans'], [0, 'Aujourd\'hui']].forEach(function (q) { D.bouton(b, q[1], function () { k = q[0]; cu.set(k); maj(); }); });
    maj(); T.suivre(S, dessin); T.animer(host, function (dt) { var v = val(k), f = 1 + v[0] / 1e5 * 14 * Math.cos(lam - v[1] * RAD); lam += dt * 0.75 * f * f; dessin(); }, b);
  }

  T.poser({ 'ca-terre': terre, 'ca-colonnes': colonnes, 'ca-anneau': anneau, 'ca-budget': budget, 'ca-compare': compare, 'ca-rossby': rossby, 'ca-bandes': bandes, 'ca-ferrel': ferrel, 'ca-labo': labo, 'ca-sahara': sahara });
})();
