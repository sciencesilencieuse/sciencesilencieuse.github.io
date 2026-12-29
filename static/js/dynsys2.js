/* Systèmes dynamiques (suite) : bifurcations, application logistique, attracteur de Lorenz.
   Conteneurs :  <div class="dyn-bif"></div>   <div class="dyn-logi"></div>   <div class="dyn-lorenz"></div>
   Nécessite dynsys.js. Tout le texte écrit ici est en HTML. */
(function () {
  'use strict';
  var D = window.Dyn;
  if (!D) return;
  var el = D.el, nf = D.nf, TAU = D.TAU, clamp = D.clamp;

  /* ---------------------------------------------------------------- bifurcations en dimension 1 */
  var TYPES = {
    nc: { nom: 'nœud-col', eq: 'ẋ = r − x²', f: function (x, r) { return r - x * x; }, df: function (x, r) { return -2 * x; }, r: [-1.2, 1.2], x0: 0.3 },
    tc: { nom: 'transcritique', eq: 'ẋ = r x − x²', f: function (x, r) { return r * x - x * x; }, df: function (x, r) { return r - 2 * x; }, r: [-1.2, 1.2], x0: 0.4 },
    fs: { nom: 'fourche (supercritique)', eq: 'ẋ = r x − x³', f: function (x, r) { return r * x - x * x * x; }, df: function (x, r) { return r - 3 * x * x; }, r: [-1.2, 1.2], x0: 0.05 },
    fc: { nom: 'fourche sous-critique, avec hystérésis', eq: 'ẋ = r x + x³ − x⁵', f: function (x, r) { var x2 = x * x; return r * x + x * x2 - x * x2 * x2; }, df: function (x, r) { var x2 = x * x; return r + 3 * x2 - 5 * x2 * x2; }, r: [-0.6, 0.6], x0: 0.05 }
  };
  var XR = 1.7;

  function Bif(host) {
    var type = 'nc', T = TYPES[type], r = -0.8, xp = T.x0, branches = [];
    var box = el('div', 'dyn-duo'); host.appendChild(box);
    var gA = el('div'), gB = el('div'); box.appendChild(gA); box.appendChild(gB);
    var A = D.scene(gA, 1.0, ['ẋ', 'x'], [-1, 1, -XR, XR]), B = D.scene(gB, 1.0, ['r', 'x'], [-1.2, 1.2, -XR, XR]);
    var self = { surveille: host, visible: true, anime: true, balayage: false };
    function racines(rr) {
      var out = [], n = 400, xa = -XR, fa = T.f(xa, rr);
      for (var i = 1; i <= n; i++) {
        var xb = -XR + 2 * XR * i / n, fb = T.f(xb, rr);
        if (fa === 0 || fa * fb < 0) {
          var lo = xa, hi = xb, flo = fa;
          for (var k = 0; k < 40; k++) { var m = (lo + hi) / 2, fm = T.f(m, rr); if (fm * flo > 0) { lo = m; flo = fm; } else hi = m; }
          var x = (lo + hi) / 2; out.push([x, T.df(x, rr) < 0]);
        }
        xa = xb; fa = fb;
      }
      return out;
    }
    function calcBranches() {
      branches = [];
      var n = 360;
      for (var i = 0; i <= n; i++) { var rr = B.r[0] + (B.r[1] - B.r[0]) * i / n; racines(rr).forEach(function (q) { branches.push([rr, q[0], q[1]]); }); }
    }
    function majPlages() { var a = T.r[0], b = T.r[1]; B.r = [a, b, -XR, XR]; }
    function fleche(g, x, y, dir, col) {
      g.fillStyle = col; g.beginPath(); g.moveTo(x, y + dir * 6); g.lineTo(x - 4.5, y - dir * 3); g.lineTo(x + 4.5, y - dir * 3); g.closePath(); g.fill();
    }
    function dessiner() {
      var g = A.ctx, W = A.W, H = A.H, i;
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      // panneau A : droite des phases verticale et courbe de ẋ
      var ax = W / 2, k = W * 0.44 / 3.2;
      g.strokeStyle = '#E2E8F0'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, A.py(0)); g.lineTo(W, A.py(0)); g.stroke();
      g.strokeStyle = '#475569'; g.lineWidth = 2; g.beginPath(); g.moveTo(ax, 0); g.lineTo(ax, H); g.stroke();
      g.strokeStyle = '#B8680A'; g.lineWidth = 2.4; g.beginPath();
      for (i = 0; i <= 200; i++) { var x = -XR + 2 * XR * i / 200, v = clamp(T.f(x, r) * k, -W * 0.48, W * 0.48), px = ax + v, py = A.py(x); if (i) g.lineTo(px, py); else g.moveTo(px, py); }
      g.stroke();
      // flèches le long de l'axe
      for (i = -7; i <= 7; i++) {
        var xx = i * XR / 7.4, ff = T.f(xx, r);
        if (Math.abs(ff) > 1e-3) fleche(g, ax + 16, A.py(xx), ff > 0 ? -1 : 1, ff > 0 ? 'rgba(11,79,124,.55)' : 'rgba(151,14,83,.55)');
      }
      racines(r).forEach(function (q) {
        g.fillStyle = q[1] ? '#0B4F7C' : '#fff'; g.strokeStyle = q[1] ? '#fff' : '#970E53'; g.lineWidth = 2;
        g.beginPath(); g.arc(ax, A.py(q[0]), 6, 0, TAU); g.fill(); g.stroke();
      });
      g.fillStyle = '#334155'; g.beginPath(); g.arc(ax, A.py(clamp(xp, -XR, XR)), 5, 0, TAU); g.fill();
      // panneau B : diagramme de bifurcation
      g = B.ctx; W = B.W; H = B.H;
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#E2E8F0'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, B.py(0)); g.lineTo(W, B.py(0)); g.moveTo(B.px(0), 0); g.lineTo(B.px(0), H); g.stroke();
      branches.forEach(function (q) {
        if (q[2]) { g.fillStyle = '#0B4F7C'; g.fillRect(B.px(q[0]) - 1.2, B.py(q[1]) - 1.2, 2.4, 2.4); }
        else { g.fillStyle = '#970E53'; g.fillRect(B.px(q[0]) - 0.7, B.py(q[1]) - 0.7, 1.4, 1.4); }
      });
      var cx = B.px(r);
      g.strokeStyle = 'rgba(184,104,10,.8)'; g.lineWidth = 1.6; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(cx, 0); g.lineTo(cx, H); g.stroke(); g.setLineDash([]);
      racines(r).forEach(function (q) {
        g.fillStyle = q[1] ? '#0B4F7C' : '#fff'; g.strokeStyle = q[1] ? '#fff' : '#970E53'; g.lineWidth = 2;
        g.beginPath(); g.arc(cx, B.py(q[0]), 5.5, 0, TAU); g.fill(); g.stroke();
      });
      g.fillStyle = '#334155'; g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, B.py(clamp(xp, -XR, XR)), 4.5, 0, TAU); g.fill(); g.stroke();
    }
    self.pas = function () {
      if (self.balayage) { r += (self.sens || 1) * (T.r[1] - T.r[0]) / 520; if (r >= T.r[1]) { r = T.r[1]; self.sens = -1; } else if (r <= T.r[0]) { r = T.r[0]; self.sens = 1; } sr.set(r); maj(); }
      for (var s = 0; s < 6; s++) { var dt = 0.02, k1 = T.f(xp, r), k2 = T.f(xp + dt / 2 * k1, r), k3 = T.f(xp + dt / 2 * k2, r), k4 = T.f(xp + dt * k3, r); xp += dt / 6 * (k1 + 2 * k2 + 2 * k3 + k4); if (Math.abs(xp) > 3) xp = Math.sign(xp) * 3; }
      dessiner();
    };
    var ctl = el('div', 'dyn-ctl'); host.appendChild(ctl);
    var sel = el('p', 'fig-ctl'); var s = el('select', 'sel-seul'); sel.appendChild(s); ctl.appendChild(sel);
    Object.keys(TYPES).forEach(function (k) { var o = el('option', '', TYPES[k].nom + '   (' + TYPES[k].eq + ')'); o.value = k; s.appendChild(o); });
    var grid = el('div', 'ctl-grid2'); ctl.appendChild(grid);
    var sr = D.slider(grid, 'paramètre <i>r</i>', -1.2, 1.2, 0.01, r, function (v) { return nf(v, 2); }, function (v) { r = v; self.balayage = false; bb.textContent = '▶ Balayer r'; maj(); });
    var btns = el('p', 'dyn-btns'); ctl.appendChild(btns);
    var bb = D.bouton(btns, '▶ Balayer r', function () { self.balayage = !self.balayage; bb.textContent = self.balayage ? '❚❚ Pause' : '▶ Balayer r'; });
    D.bouton(btns, '↺ Remettre la particule', function () { xp = T.x0; maj(); });
    var info = el('p', 'fig-val dyn-info'); host.appendChild(info);
    function maj() {
      info.innerHTML = '<span style="color:#0B4F7C">●</span> équilibre stable &nbsp; <span style="color:#970E53">○</span> équilibre instable &nbsp; <span style="color:#334155">●</span> état du système (suit le flot)';
      dessiner();
    }
    s.addEventListener('change', function () {
      type = s.value; T = TYPES[type]; majPlages(); sr.inp.min = T.r[0]; sr.inp.max = T.r[1]; r = T.r[0] + (T.r[1] - T.r[0]) * 0.1; sr.set(r); xp = T.x0; self.balayage = false; bb.textContent = '▶ Balayer r'; calcBranches(); maj();
    });
    D.observer(host, function () { var a = A.mesurer(), b = B.mesurer(); if (a || b) { majPlages(); dessiner(); } });
    majPlages(); calcBranches(); maj(); D.enregistrer(self);
  }

  /* ---------------------------------------------------------------- application logistique */
  function Logi(host) {
    var r = 3.2, f = function (x, rr) { return rr * x * (1 - x); }, RMIN = 2.4, RMAX = 4;
    var box = el('div', 'dyn-duo'); host.appendChild(box);
    var gA = el('div'), gB = el('div'); box.appendChild(gA); box.appendChild(gB);
    var A = D.scene(gA, 1.0, ['xₙ', 'xₙ₊₁'], [0, 1, 0, 1]), B = D.scene(gB, 1.0, ['r', 'x'], [RMIN, RMAX, 0, 1]);
    var self = { surveille: host, visible: true, anime: false, balayage: false };
    var diag = null;
    function calculerDiagramme() {
      var W = B.W, H = B.H, c = document.createElement('canvas'), d = Math.min(2, window.devicePixelRatio || 1);
      c.width = Math.round(W * d); c.height = Math.round(H * d);
      var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.fillStyle = 'rgba(11,79,124,.55)';
      for (var i = 0; i < W * 1.5; i++) {
        var rr = RMIN + (RMAX - RMIN) * i / (W * 1.5 - 1), x = 0.4;
        for (var n = 0; n < 500; n++) x = f(x, rr);
        for (n = 0; n < 160; n++) { x = f(x, rr); g.fillRect(B.px(rr), B.py(x), 1.2, 1.2); }
      }
      diag = c;
    }
    function periode(rr) {
      var x = 0.4, n;
      for (n = 0; n < 4000; n++) x = f(x, rr);
      var x0 = x;
      for (n = 1; n <= 64; n++) { x = f(x, rr); if (Math.abs(x - x0) < 1e-7) return n; }
      return 0;
    }
    function dessiner() {
      var g = A.ctx, W = A.W, H = A.H, i;
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#94A3B8'; g.lineWidth = 1.4; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(A.px(0), A.py(0)); g.lineTo(A.px(1), A.py(1)); g.stroke(); g.setLineDash([]);
      g.strokeStyle = '#0B4F7C'; g.lineWidth = 2.4; g.beginPath();
      for (i = 0; i <= 120; i++) { var x = i / 120, px = A.px(x), py = A.py(f(x, r)); if (i) g.lineTo(px, py); else g.moveTo(px, py); }
      g.stroke();
      var xx = 0.31, n; for (n = 0; n < 600; n++) xx = f(xx, r);
      g.strokeStyle = '#970E53'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(A.px(xx), A.py(0));
      for (n = 0; n < 70; n++) { var y = f(xx, r); g.lineTo(A.px(xx), A.py(y)); g.lineTo(A.px(y), A.py(y)); xx = y; }
      g.stroke();
      g = B.ctx; W = B.W; H = B.H;
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      if (diag) g.drawImage(diag, 0, 0, W, H);
      var cx = B.px(r);
      g.strokeStyle = 'rgba(184,104,10,.9)'; g.lineWidth = 1.6; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(cx, 0); g.lineTo(cx, H); g.stroke(); g.setLineDash([]);
    }
    function texte() {
      var p = periode(r);
      info.innerHTML = 'r = <b>' + nf(r, 3) + '</b> &nbsp;→&nbsp; ' + (p === 1 ? 'point fixe attractif' : p ? 'cycle attractif de période <b>' + p + '</b>' : '<b>comportement apériodique</b> (chaos ou cycle de très longue période)');
    }
    self.pas = function () {
      if (!self.balayage) { self.anime = false; return; }
      r += 0.004; if (r >= RMAX) { r = RMAX; self.balayage = false; bb.textContent = '▶ Faire croître r'; }
      sr.set(r); dessiner(); texte();
    };
    var ctl = el('div', 'dyn-ctl'); host.appendChild(ctl);
    var grid = el('div', 'ctl-grid2'); ctl.appendChild(grid);
    var sr = D.slider(grid, 'paramètre <i>r</i>', RMIN, RMAX, 0.005, r, function (v) { return nf(v, 3); }, function (v) { r = v; self.balayage = false; bb.textContent = '▶ Faire croître r'; dessiner(); texte(); });
    var btns = el('p', 'dyn-btns'); ctl.appendChild(btns);
    var bb = D.bouton(btns, '▶ Faire croître r', function () { if (r >= RMAX - 0.01) r = RMIN; self.balayage = !self.balayage; bb.textContent = self.balayage ? '❚❚ Pause' : '▶ Faire croître r'; self.anime = self.balayage; D.lancer(); });
    D.bouton(btns, 'Fenêtre de période 3 (r = 3,83)', function () { r = 3.83; self.balayage = false; bb.textContent = '▶ Faire croître r'; sr.set(r); dessiner(); texte(); });
    var info = el('p', 'fig-val dyn-info'); host.appendChild(info); D.reserver(info, 'r = <b>0,000</b> &nbsp;→&nbsp; <b>comportement apériodique</b> (chaos ou cycle de très longue période)');
    D.observer(host, function () { var a = A.mesurer(), b = B.mesurer(); if (a || b) { calculerDiagramme(); dessiner(); } });
    calculerDiagramme(); dessiner(); texte(); D.enregistrer(self);
  }

  /* ---------------------------------------------------------------- attracteur de Lorenz */
  function lor(s) { var x = s[0], y = s[1], z = s[2]; return [10 * (y - x), x * (28 - z) - y, x * y - 8 / 3 * z]; }
  function rkL(s, dt) {
    var k1 = lor(s), s2 = [s[0] + dt / 2 * k1[0], s[1] + dt / 2 * k1[1], s[2] + dt / 2 * k1[2]], k2 = lor(s2),
      s3 = [s[0] + dt / 2 * k2[0], s[1] + dt / 2 * k2[1], s[2] + dt / 2 * k2[2]], k3 = lor(s3),
      s4 = [s[0] + dt * k3[0], s[1] + dt * k3[1], s[2] + dt * k3[2]], k4 = lor(s4);
    return [s[0] + dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), s[1] + dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]), s[2] + dt / 6 * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2])];
  }
  function Lorenz(host) {
    var eps = 1e-5, T = 45, dt = 0.005, QUEUE = 6000, a, b, t, trA, trB, dist, maxZ, fini = false, fond = null, fondW = 0, fondH = 0, nstep = 0;
    var top = el('div'); host.appendChild(top);
    var A = D.scene(top, 0.62, ['x', 'z'], [-24, 24, 0, 52], 700);
    var bas = el('div', 'dyn-duo'); host.appendChild(bas);
    var gC = el('div'), gD = el('div'); bas.appendChild(gC); bas.appendChild(gD);
    var C = D.scene(gC, 0.8, ['t', ''], [0, T, -9.5, 2.3]), E = D.scene(gD, 0.8, ['zₙ', 'zₙ₊₁'], [28, 50, 28, 50]);
    var self = { surveille: host, visible: true, anime: true };
    var LAM = 0.9056, ELL = (function () {
      // taille typique de l'attracteur : distance moyenne entre deux de ses points
      var q = [1.0, 1.0, 20.0], pts = [], n;
      for (n = 0; n < 4000; n++) q = rkL(q, 0.01);
      for (n = 0; n < 12000; n++) { q = rkL(q, 0.01); if (n % 6 === 0) pts.push(q); }
      var tot = 0, c = 0;
      for (n = 0; n < pts.length - 40; n++) { var p2 = pts[(n * 37 + 11) % pts.length]; tot += Math.hypot(pts[n][0] - p2[0], pts[n][1] - p2[1], pts[n][2] - p2[2]); c++; }
      return tot / c;
    })();
    var etqs = {};
    function etq(id, html, col) {
      if (!etqs[id]) { var e = el('span', 'sch-l dyn-etq', html); e.style.color = col; e.style.fontSize = '0.88em'; C.wrap.appendChild(e); etqs[id] = e; }
      if (etqs[id].innerHTML !== html) etqs[id].innerHTML = html;
      return etqs[id];
    }
    function pose(e, x, y, ancre) {
      e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.right = 'auto'; e.style.bottom = 'auto';
      e.style.transform = ancre === 'e' ? 'translate(-100%, -50%)' : ancre === 's' ? 'translate(0, -50%)' : 'translate(-50%, -50%)';
    }
    function init() {
      a = [1.0, 1.0, 20.0]; for (var n = 0; n < 8000; n++) a = rkL(a, dt);   // on part de l'attracteur
      b = [a[0] + eps, a[1], a[2]]; t = 0; nstep = 0; trA = [a[0], a[2]]; trB = [b[0], b[2]]; dist = [[0, Math.log10(eps)]]; maxZ = []; fini = false; self.anime = true; D.lancer();
      self.zp = a[2]; self.zpp = null;
    }
    // l'attracteur complet, en filigrane : calculé une fois par taille d'écran, à la résolution réelle
    function construireFond() {
      var d = Math.min(3, Math.max(2, window.devicePixelRatio || 1)), c = document.createElement('canvas');
      c.width = Math.round(A.W * d); c.height = Math.round(A.H * d);
      var g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0);
      var s = [1.0, 1.0, 20.0], n;
      for (n = 0; n < 4000; n++) s = rkL(s, 0.005);
      g.strokeStyle = 'rgba(100,116,139,.22)'; g.lineWidth = 0.8; g.lineJoin = 'round'; g.beginPath(); g.moveTo(A.px(s[0]), A.py(s[2]));
      for (n = 0; n < 90000; n++) { s = rkL(s, 0.005); g.lineTo(A.px(s[0]), A.py(s[2])); }
      g.stroke();
      fond = c; fondW = A.W; fondH = A.H;
    }
    function trace(g, tr, col) {
      var N = tr.length / 2, m = Math.min(N, QUEUE), i0 = N - m, bandes = 30, per = Math.ceil(m / bandes), k, i;
      g.strokeStyle = col; g.lineWidth = 1.9; g.lineJoin = 'round'; g.lineCap = 'round';
      for (k = 0; k < bandes; k++) {
        var s0 = i0 + k * per, s1 = Math.min(N - 1, s0 + per);
        if (s0 >= s1) break;
        g.globalAlpha = 0.12 + 0.88 * Math.pow((k + 1) / bandes, 1.4);
        g.beginPath(); g.moveTo(A.px(tr[2 * s0]), A.py(tr[2 * s0 + 1]));
        for (i = s0 + 1; i <= s1; i++) g.lineTo(A.px(tr[2 * i]), A.py(tr[2 * i + 1]));
        g.stroke();
      }
      g.globalAlpha = 1;
    }
    function dessiner() {
      var g = A.ctx, i, W = A.W, H = A.H;
      if (!fond || fondW !== W || fondH !== H) construireFond();
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      g.drawImage(fond, 0, 0, W, H);
      trace(g, trA, '#0B4F7C'); trace(g, trB, '#970E53');
      g.fillStyle = '#0B4F7C'; g.strokeStyle = '#fff'; g.lineWidth = 1.8; g.beginPath(); g.arc(A.px(a[0]), A.py(a[2]), 5.5, 0, TAU); g.fill(); g.stroke();
      g.fillStyle = '#970E53'; g.beginPath(); g.arc(A.px(b[0]), A.py(b[2]), 3.8, 0, TAU); g.fill(); g.stroke();
      // distance entre les deux trajectoires
      g = C.ctx; g.fillStyle = '#fff'; g.fillRect(0, 0, C.W, C.H);
      var l0 = Math.log10(eps), lE = Math.log10(ELL), tSat = (Math.log(ELL) - Math.log(eps)) / LAM, pente = LAM * Math.LOG10E;
      g.fillStyle = 'rgba(0,108,101,.07)'; g.fillRect(0, 0, C.W, C.py(lE));
      g.strokeStyle = '#EEF2F7'; g.lineWidth = 1; for (i = -8; i <= 2; i += 2) { g.beginPath(); g.moveTo(0, C.py(i)); g.lineTo(C.W, C.py(i)); g.stroke(); }
      g.strokeStyle = '#006C65'; g.lineWidth = 1.5; g.setLineDash([2, 4]); g.beginPath(); g.moveTo(0, C.py(lE)); g.lineTo(C.W, C.py(lE)); g.stroke(); g.setLineDash([]);
      var tFin = Math.min(T, tSat);
      g.strokeStyle = '#64748B'; g.lineWidth = 1.8; g.setLineDash([6, 4]); g.beginPath(); g.moveTo(C.px(0), C.py(l0)); g.lineTo(C.px(tFin), C.py(l0 + pente * tFin)); g.stroke(); g.setLineDash([]);
      if (tSat <= T) { g.strokeStyle = 'rgba(100,116,139,.55)'; g.lineWidth = 1.2; g.setLineDash([2, 3]); g.beginPath(); g.moveTo(C.px(tSat), C.py(lE)); g.lineTo(C.px(tSat), C.H); g.stroke(); g.setLineDash([]); }
      g.strokeStyle = '#970E53'; g.lineWidth = 2.4; g.lineJoin = 'round'; g.beginPath(); dist.forEach(function (q, k) { var x = C.px(q[0]), y = C.py(q[1]); if (k) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke();
      if (dist.length) { var last = dist[dist.length - 1]; g.fillStyle = '#970E53'; g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.arc(C.px(last[0]), C.py(last[1]), 4, 0, TAU); g.fill(); g.stroke(); }
      pose(etq('ell', '<i>ℓ</i> : taille de l\'attracteur', '#006C65'), C.W - 6, C.py(lE) + 30, 'e');
      pose(etq('pente', '<span style="display:inline-block;width:26px;border-top:2px dashed #64748B;vertical-align:middle;margin-right:6px"></span><i>d</i>₀e<sup><i>λt</i></sup>, <i>λ</i> = 0,906', '#475569'), C.W - 6, C.py(-6.5), 'e');
      if (tSat <= T) pose(etq('sat', '<i>t</i>* = ' + nf(tSat, 1), '#475569'), Math.min(C.px(tSat) + 5, C.W - 46), C.H - 12, 's'); else pose(etq('sat', '', '#475569'), 0, -50, 's');
      for (i = -8; i <= 0; i += 4) pose(etq('y' + i, '10<sup>' + i + '</sup>', '#94A3B8'), 3, C.py(i) - 9, 's');
      // application de Lorenz
      g = E.ctx; g.fillStyle = '#fff'; g.fillRect(0, 0, E.W, E.H);
      g.strokeStyle = '#94A3B8'; g.lineWidth = 1.4; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(E.px(28), E.py(28)); g.lineTo(E.px(50), E.py(50)); g.stroke(); g.setLineDash([]);
      g.fillStyle = 'rgba(11,79,124,.8)'; for (i = 1; i < maxZ.length; i++) { g.beginPath(); g.arc(E.px(maxZ[i - 1]), E.py(maxZ[i]), 2.6, 0, TAU); g.fill(); }
    }
    self.pas = function () {
      if (fini) { self.anime = false; return; }
      for (var s = 0; s < 12; s++) {
        a = rkL(a, dt); b = rkL(b, dt); t += dt;
        if (self.zpp !== null && self.zp > self.zpp && self.zp > a[2]) maxZ.push(self.zp);
        self.zpp = self.zp; self.zp = a[2];
        nstep++; trA.push(a[0], a[2]); trB.push(b[0], b[2]);
        if (nstep % 10 === 0) { var d = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); dist.push([t, Math.log10(Math.max(d, 1e-12))]); }
      }
      if (t >= T) { fini = true; }
      dessiner();
    };
    var ctl = el('div', 'dyn-ctl'); host.appendChild(ctl);
    var grid = el('div', 'ctl-grid2'); ctl.appendChild(grid);
    D.slider(grid, 'écart initial <i>d</i>₀ = 10<sup>−<i>k</i></sup>, <i>k</i>', 2, 9, 1, 5, function (v) { return nf(v, 0); }, function (v) { eps = Math.pow(10, -v); init(); });
    var btns = el('p', 'dyn-btns'); ctl.appendChild(btns);
    D.bouton(btns, '↺ Relancer', init);
    D.observer(host, function () { var x = A.mesurer(), y = C.mesurer(), z = E.mesurer(); if (x || y || z) dessiner(); });
    init(); dessiner(); D.enregistrer(self);
  }

  function init() {
    [['.dyn-bif', Bif], ['.dyn-logi', Logi], ['.dyn-lorenz', Lorenz]].forEach(function (c) {
      [].forEach.call(document.querySelectorAll(c[0]), function (h) { if (!h.getAttribute('data-ok')) { h.setAttribute('data-ok', '1'); c[1](h); } });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
