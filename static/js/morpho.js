/* Morphogenèse : diffusion, gradients de morphogène, instabilité de Turing, réaction-diffusion.
   Conteneurs :  <div class="mo-diffusion"></div>  <div class="mo-gradient"></div>
                 <div class="mo-turing"></div>     <div class="mo-gs"></div>
   Nécessite dynsys.js (utilitaires communs). Tout le texte écrit ici est en HTML. */
(function () {
  'use strict';
  var D = window.Dyn;
  if (!D) return;
  var el = D.el, nf = D.nf, TAU = D.TAU, clamp = D.clamp;

  function gauss() { var u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); }
  function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function hex(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
  function dureeTxt(s) { var h = Math.floor(s / 3600), m = Math.round((s - 3600 * h) / 60); if (m === 60) { h++; m = 0; } return h + ' h ' + (m < 10 ? '0' : '') + m + ' min'; }

  /* ---------------------------------------------------------------- diffusion : marches aléatoires */
  function Diffusion(host) {
    var Dc = 1, t = 0, N = 1500, xs = new Float32Array(N), dt = 0.02, TMAX = 40, nb = 64, XR = 9;
    var S = D.scene(host, 0.55, ['x', 'nombre de molécules'], [-XR, XR, 0, 1]);
    var self = { surveille: S.wrap, visible: true, anime: true };
    function init() { xs.fill(0); t = 0; self.anime = true; D.lancer(); }
    function dessiner() {
      var g = S.ctx, W = S.W, H = S.H, i, haut = H * 0.2, base = H - 6;
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      // bande des molécules
      g.fillStyle = 'rgba(11,79,124,.55)';
      for (i = 0; i < 150; i++) { var x = S.px(xs[i]), y = 22 + (i * 37 % 100) / 100 * (haut - 30); g.beginPath(); g.arc(x, y, 2.4, 0, TAU); g.fill(); }
      g.strokeStyle = '#E2E8F0'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, haut); g.lineTo(W, haut); g.stroke();
      // histogramme
      var cnt = new Array(nb).fill(0), bw = 2 * XR / nb;
      for (i = 0; i < N; i++) { var b = Math.floor((xs[i] + XR) / bw); if (b >= 0 && b < nb) cnt[b]++; }
      var scale = (base - haut - 14) / 0.3; // pixels par unité de densité
      g.fillStyle = 'rgba(11,79,124,.35)';
      for (i = 0; i < nb; i++) { var h = Math.min(cnt[i] / N / bw * scale, base - haut + 20); g.fillRect(S.px(-XR + i * bw) + 0.5, base - h, S.W / nb - 1, h); }
      // loi théorique
      if (t > 0) {
        var v = 2 * Dc * t; g.strokeStyle = '#970E53'; g.lineWidth = 2.2; g.beginPath();
        for (i = 0; i <= 200; i++) { var xx = -XR + 2 * XR * i / 200, d = Math.exp(-xx * xx / (2 * v)) / Math.sqrt(TAU * v), px = S.px(xx), py = base - d * scale; if (i) g.lineTo(px, py); else g.moveTo(px, py); }
        g.stroke();
      }
      g.strokeStyle = '#94A3B8'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, base); g.lineTo(W, base); g.stroke();
      info.innerHTML = 't = <b>' + nf(t, 1) + '</b> &nbsp;·&nbsp; largeur typique √(2<i>Dt</i>) = <b>' + nf(Math.sqrt(2 * Dc * t), 2) + '</b>';
    }
    self.pas = function () {
      if (t >= TMAX / Math.max(Dc, 0.3)) { self.anime = false; return; }
      for (var s = 0; s < 2; s++) { var st = Math.sqrt(2 * Dc * dt); for (var i = 0; i < N; i++) xs[i] += st * gauss(); t += dt; }
      dessiner();
    };
    var ctl = el('div', 'dyn-ctl'); host.appendChild(ctl);
    var grid = el('div', 'ctl-grid2'); ctl.appendChild(grid);
    D.slider(grid, 'coefficient de diffusion <i>D</i>', 0.2, 3, 0.1, 1, function (v) { return nf(v, 1); }, function (v) { Dc = v; init(); });
    var btns = el('p', 'dyn-btns'); ctl.appendChild(btns);
    D.bouton(btns, '↺ Relâcher les molécules', init);
    var info = el('p', 'fig-val dyn-info'); host.appendChild(info);
    D.observer(S.wrap, function () { if (S.mesurer()) dessiner(); });
    init(); dessiner(); D.enregistrer(self);
  }

  /* ---------------------------------------------------------------- gradient de morphogène et drapeau français */
  function Gradient(host) {
    var Dd = 5, tau = 30, L = 500, N = 100, c = new Float64Array(N), t = 0, TMAX = 3 * 3600, TH = [0.5, 0.2], PAS = 90;
    var S = D.scene(host, 0.62, ['x (µm)', 'concentration'], [0, 1, 0, 1]);
    var self = { surveille: S.wrap, visible: true, anime: true };
    function init() { c.fill(0); t = 0; self.anime = true; D.lancer(); }
    function lambda() { return Math.sqrt(Dd / (1 / (tau * 60))); }
    function pos(th) { var l = lambda(), a = th * Math.cosh(L / l); return a < 1 ? L : Math.max(0, L - l * Math.acosh(a)); }
    function dessiner() {
      var g = S.ctx, W = S.W, H = S.H, i, hp = H * 0.72, cy = function (v) { return 8 + (hp - 16) * (1 - clamp(v, 0, 1.02)); }, cx = function (x) { return 6 + (W - 12) * x / L; };
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      // seuils
      g.strokeStyle = '#CBD5E1'; g.lineWidth = 1.2; g.setLineDash([4, 4]);
      TH.forEach(function (th) { g.beginPath(); g.moveTo(0, cy(th)); g.lineTo(W, cy(th)); g.stroke(); });
      g.setLineDash([]);
      // profil stationnaire
      var l = lambda(); g.strokeStyle = 'rgba(151,14,83,.55)'; g.lineWidth = 1.8; g.setLineDash([6, 4]); g.beginPath();
      for (i = 0; i <= 120; i++) { var x = L * i / 120, v = Math.cosh((L - x) / l) / Math.cosh(L / l); var px = cx(x), py = cy(v); if (i) g.lineTo(px, py); else g.moveTo(px, py); }
      g.stroke(); g.setLineDash([]);
      // profil courant
      g.strokeStyle = '#0B4F7C'; g.lineWidth = 2.6; g.beginPath();
      for (i = 0; i < N; i++) { var px2 = cx(L * (i + 0.5) / N), py2 = cy(c[i]); if (i) g.lineTo(px2, py2); else g.moveTo(px2, py2); }
      g.stroke();
      // drapeau : une rangée de cellules
      var nc = 40, y0 = hp + 12, hh = H - y0 - 26, cw = (W - 12) / nc;
      for (i = 0; i < nc; i++) {
        var u = c[Math.min(N - 1, Math.floor((i + 0.5) / nc * N))];
        g.fillStyle = u > TH[0] ? '#2B5FA8' : u > TH[1] ? '#FFFFFF' : '#C8372D';
        g.fillRect(6 + i * cw, y0, cw - 1, hh);
        g.strokeStyle = '#94A3B8'; g.lineWidth = 1; g.strokeRect(6 + i * cw + 0.5, y0 + 0.5, cw - 2, hh - 1);
      }
      // source
      g.fillStyle = '#B8680A'; g.fillRect(0, cy(1) - 3, 5, 6);
      var x1 = pos(TH[0]), x2 = pos(TH[1]);
      info.innerHTML = 't = <b>' + dureeTxt(t) + '</b> &nbsp;·&nbsp; longueur de décroissance <i>λ</i> = √(<i>D</i>/<i>k</i>) = <b>' + nf(l, 0) + '</b> µm<br>' +
        'état stationnaire&nbsp;: <span style="color:#2B5FA8"><b>bleu</b></span> ' + nf(100 * x1 / L, 0) + ' % de l\'embryon, blanc ' + nf(100 * (x2 - x1) / L, 0) + ' %, <span style="color:#C8372D"><b>rouge</b></span> ' + nf(100 * (L - x2) / L, 0) + ' %';
    }
    self.pas = function () {
      if (t >= TMAX) { self.anime = false; return; }
      var dx = L / N, k = 1 / (tau * 60), dts = Math.min(0.4 * dx * dx / Dd, 20), n = Math.max(1, Math.ceil(PAS / dts)), h = PAS / n, i, s, nw = new Float64Array(N);
      for (s = 0; s < n; s++) {
        for (i = 0; i < N; i++) {
          var l = i === 0 ? 1 : c[i - 1], r = i === N - 1 ? c[i] : c[i + 1];
          nw[i] = c[i] + h * (Dd * (l - 2 * c[i] + r) / (dx * dx) - k * c[i]);
        }
        // source en x = 0 : concentration imposée à 1 dans la première maille (moitié de maille)
        for (i = 0; i < N; i++) c[i] = nw[i];
      }
      t += PAS; dessiner();
    };
    var ctl = el('div', 'dyn-ctl'); host.appendChild(ctl);
    var grid = el('div', 'ctl-grid2'); ctl.appendChild(grid);
    D.slider(grid, 'diffusion <i>D</i> (µm²/s)', 1, 60, 1, Dd, function (v) { return nf(v, 0); }, function (v) { Dd = v; init(); });
    D.slider(grid, 'durée de vie 1/<i>k</i> (min)', 5, 120, 5, tau, function (v) { return nf(v, 0); }, function (v) { tau = v; init(); });
    D.slider(grid, 'taille de l\'embryon <i>L</i> (µm)', 200, 800, 50, L, function (v) { return nf(v, 0); }, function (v) { L = v; init(); });
    var btns = el('p', 'dyn-btns'); ctl.appendChild(btns);
    D.bouton(btns, '↺ Rallumer la source', init);
    var info = el('p', 'fig-val dyn-info'); host.appendChild(info);
    D.observer(S.wrap, function () { if (S.mesurer()) dessiner(); });
    init(); dessiner(); D.enregistrer(self);
  }

  /* ---------------------------------------------------------------- instabilité de Turing : relation de dispersion et simulation 1D */
  var A_ = 0.1, GAM = 4;
  function jacobienne() {
    var u = 1 + A_, v = u * u;
    return { fu: GAM * (-1 + 2 / u), fv: -GAM / (u * u), gu: GAM * 2 * u, gv: -GAM, u: u, v: v };
  }
  function sigma(k, d) {
    var J = jacobienne(), a = J.fu - k * k, b = J.fv, c = J.gu, e = J.gv - d * k * k, tr = a + e, det = a * e - b * c, disc = tr * tr - 4 * det;
    return disc >= 0 ? (tr + Math.sqrt(disc)) / 2 : tr / 2;
  }
  function Turing(host) {
    var d = 12, L = 30, N = 150, u, v, t = 0, TMAX = 110, rows = [], RM = 0.5, nextRow = 0;
    var box = el('div', 'dyn-duo'); host.appendChild(box);
    var g1 = el('div'), g2 = el('div'); box.appendChild(g1); box.appendChild(g2);
    var A = D.scene(g1, 0.95, ['k', 'σ'], [0, 3, -0.8, 1.1]), B = D.scene(g2, 0.95, ['x', 't'], [0, 1, 0, 1]);
    var self = { surveille: host, visible: true, anime: true };
    function init() {
      var J = jacobienne(); u = new Float64Array(N); v = new Float64Array(N);
      for (var i = 0; i < N; i++) { u[i] = J.u + 0.02 * (Math.random() - 0.5); v[i] = J.v + 0.02 * (Math.random() - 0.5); }
      t = 0; rows = []; nextRow = 0; self.anime = true; D.lancer(); texte(); dessiner();
    }
    function kStar() { var best = -9, bk = 0; for (var k = 0.01; k < 3; k += 0.005) { var s = sigma(k, d); if (s > best) { best = s; bk = k; } } return best > 0 ? bk : 0; }
    function instable() {
      for (var k = 0.01; k < 3; k += 0.01) if (sigma(k, d) > 1e-4) return true;
      return false;
    }
    function dessiner() {
      var g = A.ctx, W = A.W, H = A.H, i;
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#94A3B8'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, A.py(0)); g.lineTo(W, A.py(0)); g.stroke();
      // bande instable
      g.fillStyle = 'rgba(151,14,83,.10)'; var on = false, k0 = 0;
      for (var k = 0; k <= 3.001; k += 0.01) { var s = sigma(k, d) > 0; if (s && !on) { on = true; k0 = k; } if ((!s || k > 2.99) && on) { on = false; g.fillRect(A.px(k0), 0, A.px(k) - A.px(k0), H); } }
      g.strokeStyle = '#0B4F7C'; g.lineWidth = 2.6; g.beginPath();
      for (i = 0; i <= 300; i++) { var kk = 3 * i / 300, px = A.px(kk), py = A.py(clamp(sigma(kk, d), -0.8, 1.1)); if (i) g.lineTo(px, py); else g.moveTo(px, py); }
      g.stroke();
      // modes permis dans un domaine périodique de longueur L : k = 2πn/L
      for (var n = 0; 2 * Math.PI * n / L < 3; n++) { var km = 2 * Math.PI * n / L; g.fillStyle = sigma(km, d) > 0 ? '#970E53' : '#fff'; g.strokeStyle = '#970E53'; g.lineWidth = 1.6; g.beginPath(); g.arc(A.px(km), A.py(clamp(sigma(km, d), -0.8, 1.1)), 4.2, 0, TAU); g.fill(); g.stroke(); }
      // cinétique : kymographe
      g = B.ctx; W = B.W; H = B.H; g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      var nr = Math.floor(TMAX / RM);
      for (var r = 0; r < rows.length; r++) {
        var y0 = H * r / nr, hh = H / nr + 0.6, row = rows[r];
        for (i = 0; i < N; i++) { var q = clamp((row[i] - 0.25) / 1.7, 0, 1), cc = mix(hex('#F4F8FC'), hex('#0B4F7C'), q); g.fillStyle = 'rgb(' + (cc[0] | 0) + ',' + (cc[1] | 0) + ',' + (cc[2] | 0) + ')'; g.fillRect(W * i / N, y0, W / N + 0.6, hh); }
      }
    }
    function texte() {
      var ks = kStar();
      info.innerHTML = instable() ? 'État uniforme <b>instable</b> : le mode le plus amplifié a <i>k</i>* = ' + nf(ks, 2) + ', soit une longueur d\'onde 2π/<i>k</i>* = <b>' + nf(2 * Math.PI / ks, 1) + '</b>. Le domaine contient environ <b>' + nf(L * ks / (2 * Math.PI), 1) + '</b> motifs.' : 'État uniforme <b>stable</b> pour ce rapport des diffusions&nbsp;: tout écart s\'efface, aucun motif n\'apparaît.';
    }
    self.pas = function () {
      if (t >= TMAX) { self.anime = false; return; }
      var dx = L / N, dt = 0.2 * dx * dx / Math.max(1, d), nu = new Float64Array(N), nv = new Float64Array(N), i, s, per = 700;
      for (s = 0; s < per; s++) {
        for (i = 0; i < N; i++) {
          var l = i === 0 ? N - 1 : i - 1, r = i === N - 1 ? 0 : i + 1, uu = u[i], vv = Math.max(v[i], 1e-3);
          nu[i] = uu + dt * ((u[l] - 2 * uu + u[r]) / (dx * dx) + GAM * (A_ - uu + uu * uu / vv));
          nv[i] = vv + dt * (d * (v[l] - 2 * vv + v[r]) / (dx * dx) + GAM * (uu * uu - vv));
        }
        var tu = u; u = nu; nu = tu; var tv = v; v = nv; nv = tv;
        t += dt;
        if (t >= nextRow * RM) { rows.push(Float64Array.from(u)); nextRow++; }
        if (t >= TMAX) break;
      }
      dessiner();
    };
    var ctl = el('div', 'dyn-ctl'); host.appendChild(ctl);
    var grid = el('div', 'ctl-grid2'); ctl.appendChild(grid);
    D.slider(grid, 'rapport des diffusions <i>d</i> = <i>D<sub>v</sub></i>/<i>D<sub>u</sub></i>', 1, 20, 0.5, d, function (x) { return nf(x, 1); }, function (x) { d = x; init(); });
    D.slider(grid, 'taille du domaine <i>L</i>', 10, 60, 2, L, function (x) { return nf(x, 0); }, function (x) { L = x; init(); });
    var btns = el('p', 'dyn-btns'); ctl.appendChild(btns);
    D.bouton(btns, '↺ Nouveau bruit', init);
    var info = el('p', 'fig-val dyn-info'); host.appendChild(info);
    D.observer(host, function () { var a = A.mesurer(), b = B.mesurer(); if (a || b) dessiner(); });
    init(); D.enregistrer(self);
  }

  /* ---------------------------------------------------------------- Gray-Scott en deux dimensions */
  function GS(host) {
    var N = 128, f = 0.04, k = 0.0645, U = new Float32Array(N * N), V = new Float32Array(N * N), U2 = new Float32Array(N * N), V2 = new Float32Array(N * N), pause = false, vitesse = 16;
    var S = D.scene(host, 1, null, [0, 1, 0, 1], 440);
    var off = document.createElement('canvas'); off.width = N; off.height = N;
    var og = off.getContext('2d'), img = og.createImageData(N, N);
    var self = { surveille: S.wrap, visible: true, anime: true };
    var PRE = [['Points', 0.04, 0.0645], ['Rayures', 0.03, 0.057], ['Vers et points', 0.035, 0.0625], ['Labyrinthe', 0.0545, 0.062], ['Taches inversées', 0.039, 0.058]];
    function graine(cx, cy, r) {
      for (var i = -r; i <= r; i++) for (var j = -r; j <= r; j++) {
        if (i * i + j * j > r * r) continue;
        var x = (cx + i + N) % N, y = (cy + j + N) % N; U[y * N + x] = 0.5; V[y * N + x] = 0.25;
      }
    }
    function reinit() {
      U.fill(1); V.fill(0);
      graine(N >> 1, N >> 1, 9);
      for (var i = 0; i < N * N; i++) { U[i] += 0.02 * Math.random(); V[i] += 0.02 * Math.random() * (V[i] > 0 ? 1 : 0.2); }
      self.anime = true; D.lancer();
    }
    function dessiner() {
      var d = img.data, i;
      for (i = 0; i < N * N; i++) {
        var q = clamp(V[i] / 0.38, 0, 1), c = q < 0.5 ? mix(hex('#F6F9FC'), hex('#0B4F7C'), q * 2) : mix(hex('#0B4F7C'), hex('#970E53'), (q - 0.5) * 2);
        d[4 * i] = c[0]; d[4 * i + 1] = c[1]; d[4 * i + 2] = c[2]; d[4 * i + 3] = 255;
      }
      og.putImageData(img, 0, 0);
      var g = S.ctx; g.imageSmoothingEnabled = true; g.drawImage(off, 0, 0, S.W, S.H);
    }
    self.pas = function () {
      if (pause) return;
      for (var s = 0; s < vitesse; s++) {
        for (var y = 0; y < N; y++) {
          var ym = ((y + N - 1) % N) * N, y0 = y * N, yp = ((y + 1) % N) * N;
          for (var x = 0; x < N; x++) {
            var xm = (x + N - 1) % N, xp = (x + 1) % N, i = y0 + x;
            var lu = -U[i] + 0.2 * (U[y0 + xm] + U[y0 + xp] + U[ym + x] + U[yp + x]) + 0.05 * (U[ym + xm] + U[ym + xp] + U[yp + xm] + U[yp + xp]);
            var lv = -V[i] + 0.2 * (V[y0 + xm] + V[y0 + xp] + V[ym + x] + V[yp + x]) + 0.05 * (V[ym + xm] + V[ym + xp] + V[yp + xm] + V[yp + xp]);
            var uvv = U[i] * V[i] * V[i];
            U2[i] = U[i] + lu - uvv + f * (1 - U[i]);
            V2[i] = V[i] + 0.5 * lv + uvv - (f + k) * V[i];
          }
        }
        var a = U; U = U2; U2 = a; a = V; V = V2; V2 = a;
      }
      dessiner();
    };
    var ctl = el('div', 'dyn-ctl'); host.appendChild(ctl);
    var btns = el('p', 'dyn-btns'); ctl.appendChild(btns);
    var grid = el('div', 'ctl-grid2');
    var sf, sk;
    PRE.forEach(function (p) { D.bouton(btns, p[0], function () { f = p[1]; k = p[2]; sf.set(f); sk.set(k); reinit(); }); });
    ctl.appendChild(grid);
    sf = D.slider(grid, 'alimentation <i>f</i>', 0.01, 0.08, 0.0005, f, function (v) { return nf(v, 4); }, function (v) { f = v; });
    sk = D.slider(grid, 'retrait <i>k</i>', 0.045, 0.07, 0.0005, k, function (v) { return nf(v, 4); }, function (v) { k = v; });
    var b2 = el('p', 'dyn-btns'); ctl.appendChild(b2);
    D.bouton(b2, '↺ Réinitialiser', reinit);
    var bp = D.bouton(b2, '❚❚ Pause', function () { pause = !pause; bp.textContent = pause ? '▶ Reprendre' : '❚❚ Pause'; });
    var drag = false;
    function pose(e) { var r = S.cv.getBoundingClientRect(); graine(Math.floor((e.clientX - r.left) / r.width * N), Math.floor((e.clientY - r.top) / r.height * N), 3); }
    S.cv.style.cursor = 'crosshair'; S.cv.style.touchAction = 'manipulation';
    S.cv.addEventListener('pointerdown', function (e) { drag = e.pointerType === 'mouse'; if (drag) S.cv.setPointerCapture(e.pointerId); pose(e); });
    S.cv.addEventListener('pointermove', function (e) { if (drag) pose(e); });
    S.cv.addEventListener('pointerup', function () { drag = false; });
    S.cv.addEventListener('pointercancel', function () { drag = false; });
    D.observer(S.wrap, function () { if (S.mesurer()) dessiner(); });
    reinit(); dessiner(); D.enregistrer(self);
  }

  function init() {
    [['.mo-diffusion', Diffusion], ['.mo-gradient', Gradient], ['.mo-turing', Turing], ['.mo-gs', GS]].forEach(function (c) {
      [].forEach.call(document.querySelectorAll(c[0]), function (h) { if (!h.getAttribute('data-ok')) { h.setAttribute('data-ok', '1'); c[1](h); } });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
