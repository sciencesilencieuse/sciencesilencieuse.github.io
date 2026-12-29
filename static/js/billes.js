/* Un gaz de billes : simulation par chocs, sans aucune équation d'écoulement (page physique/fluides/tuyeres).
   Conteneurs (remplis par ce script) :
     <div class="bi-venturi"></div>  tube que l'on pince : vitesse d'ensemble et pression mesurées
     <div class="bi-laval"></div>    tuyère de Laval débouchant dans le vide : vitesse d'ensemble et vitesse du son mesurées
   Méthode : Monte-Carlo direct (Bird). Les billes volent en ligne droite, rebondissent sur les parois fixes sans perdre
   d'énergie, et dans chaque petite case des paires tirées au sort se heurtent en conservant énergie et quantité de mouvement.
   Gaz plan de billes sans rotation : γ = 2. Unités : vitesse d'agitation selon un axe a = 1 à l'entrée, longueurs arbitraires.
   Nécessite dynsys.js pour l'affichage. */
(function (racine) {
  'use strict';
  var LX = 100, H = 16, CASE = 2, NX = LX / CASE, NY = 2 * H / CASE, N0 = 3, KN = 1, GMAX = 6, NB = 50, NMAX = 24000;
  function gauss() { return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random()); }
  function lisse(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }

  /* o.laval : tuyère de Laval et vide à droite ; sinon tube pincé entre deux bains animés de la vitesse d'ensemble o.u */
  function Gaz(o) {
    var x = new Float32Array(NMAX), y = new Float32Array(NMAX), vx = new Float32Array(NMAX), vy = new Float32Array(NMAX), tag = new Float32Array(NMAX), id = new Int32Array(NMAX), n = 0;
    var tete = new Int32Array(NX * NY + 1), ordre = new Int32Array(NMAX), caseDe = new Int32Array(NMAX), vol = new Float32Array(NX * NY);
    var hh = new Float32Array(LX * 4 + 2), dh = new Float32Array(LX * 4 + 2);
    var m = { n: new Float64Array(NB), vx: new Float64Array(NB), e: new Float64Array(NB), r: new Float64Array(NB), p: new Float64Array(NB), t: 0 };
    var G = { x: x, y: y, vx: vx, vy: vy, tag: tag, id: id, m: m, LX: LX, H: H, NB: NB, col: o.col || 1, u: o.u || 0, memoire: 0.996 };
    function forme(X) {
      if (o.laval) return X < 12 ? H : X < 38 ? H * (1 - (1 - G.col) * lisse((X - 12) / 26)) : H * (G.col + (0.95 - G.col) * lisse((X - 38) / 72) / lisse(62 / 72));
      var d = Math.abs(X - 50); return H * (1 - (1 - G.col) * (1 - lisse((d - 8) / 24)));
    }
    G.h = function (X) { var i = Math.max(0, Math.min(LX * 4, X * 4)), k = i | 0; return hh[k] + (hh[k + 1] - hh[k]) * (i - k); };
    G.regler = function (col) {
      G.col = col; var i, j, a, b;
      for (i = 0; i < hh.length; i++) hh[i] = forme(i / 4);
      for (i = 0; i < hh.length - 1; i++) dh[i] = (hh[i + 1] - hh[i]) * 4;
      for (i = 0; i < NX; i++) for (j = 0; j < NY; j++) { var c = 0; for (a = 0; a < 4; a++) for (b = 0; b < 4; b++) if (Math.abs(-H + (j + (b + 0.5) / 4) * CASE) < G.h((i + (a + 0.5) / 4) * CASE)) c++; vol[i * NY + j] = Math.max(0.12, c / 16) * CASE * CASE; }
    };
    G.vider = function () { m.n.fill(0); m.vx.fill(0); m.e.fill(0); m.r.fill(0); m.p.fill(0); m.t = 0; };
    function ajouter(X, Y, a, b) { if (n < NMAX) { x[n] = X; y[n] = Y; vx[n] = a; vy[n] = b; tag[n] = Math.random(); id[n] = 0; n++; } }
    function bain(gauche, dt) {
      var L = dt * 6, hb = gauche ? hh[0] : G.h(LX), q = N0 * L * 2 * hb, k = Math.floor(q) + (Math.random() < q % 1 ? 1 : 0);
      while (k--) { var a = G.u + gauss(), X = (gauche ? -Math.random() * L : LX + Math.random() * L) + a * dt; if (X > 0 && X < LX) ajouter(X, (Math.random() * 2 - 1) * hb * 0.999, a, gauss()); }
    }
    G.remplir = function () {
      n = 0; var k = Math.round(N0 * LX * 2 * H);
      while (k--) { var X = Math.random() * LX, Y = (Math.random() * 2 - 1) * H; if (Math.abs(Y) < G.h(X) && !(o.laval && X > 38)) ajouter(X, Y, G.u + gauss(), gauss()); }
    };
    G.pas = function (dt) {
      var i, k, c, f = G.memoire, nb = NB / LX;
      for (i = 0; i < NB; i++) { m.n[i] *= f; m.vx[i] *= f; m.e[i] *= f; m.r[i] *= f; m.p[i] *= f; } m.t = m.t * f + dt;
      for (i = 0; i < n; i++) {
        x[i] += vx[i] * dt; y[i] += vy[i] * dt;
        if (x[i] <= 0 || x[i] >= LX) { n--; x[i] = x[n]; y[i] = y[n]; vx[i] = vx[n]; vy[i] = vy[n]; tag[i] = tag[n]; id[i] = id[n]; i--; continue; }
        k = (x[i] * 4) | 0; var hx = hh[k] + (hh[k + 1] - hh[k]) * (x[i] * 4 - k), s = y[i] > 0 ? 1 : -1;
        if (y[i] * s > hx) {                                    // rebond sur la paroi : la vitesse change de direction, pas de grandeur
          var nl = 1 / Math.sqrt(1 + dh[k] * dh[k]), nx = -dh[k] * nl, ny = s * nl, vn = vx[i] * nx + vy[i] * ny;
          if (vn > 0) { vx[i] -= 2 * vn * nx; vy[i] -= 2 * vn * ny; m.p[(x[i] * nb) | 0] += 2 * vn * nl; }
          y[i] = s * Math.max(0, Math.min(hx * 0.9999, 2 * hx - y[i] * s));
        }
      }
      bain(true, dt); if (!o.laval) bain(false, dt);
      tete.fill(0);
      for (i = 0; i < n; i++) {
        c = Math.min(NX - 1, (x[i] / CASE) | 0) * NY + Math.max(0, Math.min(NY - 1, ((y[i] + H) / CASE) | 0)); caseDe[i] = c; tete[c + 1]++;
        k = Math.min(NB - 1, (x[i] * nb) | 0); m.n[k] += dt; m.vx[k] += vx[i] * dt; if (vx[i] < 0) m.r[k] += dt; m.e[k] += (vx[i] * vx[i] + vy[i] * vy[i]) * dt;
      }
      for (c = 0; c < NX * NY; c++) tete[c + 1] += tete[c];
      for (i = n - 1; i >= 0; i--) ordre[--tete[caseDe[i] + 1]] = i;   // après cette boucle, tete[c+1] est le début de la case c
      for (c = 0; c < NX * NY; c++) {
        var d = tete[c + 1], fin = c + 2 <= NX * NY ? tete[c + 2] : n, q = fin - d; if (q < 2) continue;
        var t = 0.5 * q * (q - 1) / (vol[c] * N0) * KN * GMAX * dt, nt = Math.floor(t) + (Math.random() < t % 1 ? 1 : 0);
        while (nt--) {
          var a = ordre[d + (Math.random() * q | 0)], b = ordre[d + (Math.random() * q | 0)]; if (a === b) continue;
          var gx = vx[a] - vx[b], gy = vy[a] - vy[b], g = Math.sqrt(gx * gx + gy * gy); if (g < Math.random() * GMAX) continue;
          var th = 6.283185307 * Math.random(), cx = (vx[a] + vx[b]) / 2, cy = (vy[a] + vy[b]) / 2, ux = g / 2 * Math.cos(th), uy = g / 2 * Math.sin(th);
          vx[a] = cx + ux; vy[a] = cy + uy; vx[b] = cx - ux; vy[b] = cy - uy;
        }
      }
      G.n = n;
    };
    /* mesures : rho/rho_entrée, vitesse d'ensemble v, a² (agitation selon un axe), pression = chocs sur les parois */
    G.mesures = function () {
      var r = { x: [], rho: [], v: [], a2: [], r: [], p: [] }, L = LX / NB;
      for (var i = 0; i < NB; i++) { var X = (i + 0.5) * L, q = Math.max(1e-9, m.n[i]), v = m.vx[i] / q; r.x.push(X); r.rho.push(q / Math.max(1e-9, m.t) / (2 * G.h(X) * L * N0)); r.v.push(v); r.r.push(m.r[i] / q); r.a2.push(Math.max(0, (m.e[i] / q - v * v) / 2)); r.p.push(m.p[i] / Math.max(1e-9, m.t) / (2 * L * N0)); }
      return r;
    };
    G.nb = function () { return n; };
    G.regler(G.col); G.remplir(); G.n = n;
    return G;
  }
  racine.GazBilles = Gaz;
  if (typeof module !== 'undefined') module.exports = Gaz;

  /* ---------------------------------------------------------------- affichage */
  var D = racine.Dyn;
  if (!D || typeof document === 'undefined') return;
  var el = D.el, nf = D.nf, ENCRE = '#334155', GRIS = '#94A3B8', BLEU = '#0B4F7C', ORANGE = '#C2410C', MAG = '#970E53', VERT = '#006C65';
  var calme = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function etq(S, html, coul, X, Y, ancre, taille) {
    var e = el('span', 'sch-l dyn-etq', html); e.style.color = coul; e.style.fontSize = taille || '0.85em';
    e.style.left = (100 * (X - S.r[0]) / (S.r[1] - S.r[0])) + '%'; e.style.top = (100 * (1 - (Y - S.r[2]) / (S.r[3] - S.r[2]))) + '%';
    e.style.transform = ancre === 's' ? 'translate(0,-50%)' : ancre === 'e' ? 'translate(-100%,-50%)' : 'translate(-50%,-50%)'; S.wrap.appendChild(e);
  }
  function moyenne(t) { return t.map(function (_, i) { var s = 0, k = 0; for (var j = Math.max(0, i - 2); j <= Math.min(t.length - 1, i + 2); j++) { s += t[j]; k++; } return s / k; }); }

  function Vue(host, laval) {
    var XC = laval ? 38 : 50, COL0 = laval ? 0.35 : 0.5, YM = laval ? 2.1 : 1.5;
    var S = D.scene(host, 0.36, null, [0, LX, -18, 18], 640), P = D.scene(host, 0.36, null, [0, LX, -0.22, YM], 640);
    S.cv.setAttribute('role', 'img'); P.cv.setAttribute('role', 'img');
    S.cv.setAttribute('aria-label', 'Des milliers de billes traversent un tube resserré ; en bleu celles qui vont vers la droite, en orange celles qui vont vers la gauche.');
    P.cv.setAttribute('aria-label', laval ? 'La vitesse d\'ensemble dépasse la vitesse du son juste au col.' : 'La vitesse d\'ensemble augmente dans le col, la pression y diminue.');
    if (laval) { etq(P, 'vitesse d\'ensemble <i>v</i>', BLEU, 99, 1.88, 'e'); etq(P, 'vitesse du son <i>c</i>', VERT, 99, 0.36, 'e'); }
    else { etq(P, 'pression', MAG, 2, 1.32, 's'); etq(P, 'vitesse d\'ensemble', BLEU, 2, 0.17, 's'); }
    etq(P, 'col', '#64748B', XC, -0.11, '', '0.8em');
    var ctl = el('div', 'dyn-ctl'); host.appendChild(ctl);
    var G = null, traces = [], cpt = 0, retard = 0, t0 = null, col = COL0, bt = el('p', 'dyn-btns');
    if (!laval) D.slider(ctl, 'largeur du col', 40, 100, 1, 100 * COL0, function (v) { return v + ' %'; }, function (v) { col = v / 100; if (!self.anime) { G.regler(col); for (var i = 0; i < 250; i++) G.pas(0.4); G.vider(); for (i = 0; i < 300; i++) G.pas(0.4); dessiner(); } });
    ctl.appendChild(bt);
    var self = { surveille: host, visible: false, anime: !calme };
    var b = D.bouton(bt, calme ? '▶ Lancer' : '❚❚ Pause', function () { self.anime = !self.anime; b.textContent = self.anime ? '❚❚ Pause' : '▶ Reprendre'; t0 = null; D.lancer(); });
    var info = el('p', 'fig-val dyn-info', '&nbsp;'); host.appendChild(info); D.reserver(info, laval ? 'Part des billes qui vont vers l\'arrière&nbsp;: 00&nbsp;% dans le réservoir, 00&nbsp;% au col, moins de 1&nbsp;% à la sortie.' : 'Avant le col&nbsp;: 00&nbsp;% des billes vont vers l\'arrière. Dans le col&nbsp;: 00&nbsp;%, et la pression est plus basse de 00&nbsp;% qu\'avant le col.');

    function creer() { G = Gaz({ laval: laval, col: COL0, u: laval ? 0 : 0.4 }); G.memoire = 0.997; for (var i = 0; i < 450; i++) G.pas(0.4); }
    function suivre() {                                        // quelques trajectoires tracées
      var vus = {}, i, n = G.nb();
      for (i = 0; i < n; i++) if (G.id[i]) vus[G.id[i]] = i;
      traces = traces.filter(function (t) { if (vus[t.id] === undefined || t.age > 420) { if (vus[t.id] !== undefined) G.id[vus[t.id]] = 0; return false; } t.p.push(G.x[vus[t.id]], G.y[vus[t.id]]); if (t.p.length > 140) t.p.splice(0, 2); t.age++; return true; });
      if (traces.length < 5 && Math.random() < 0.1) for (i = 0; i < 60; i++) { var k = Math.random() * n | 0; if (!G.id[k] && G.x[k] > 8 && G.x[k] < XC - 6) { G.id[k] = ++cpt; traces.push({ id: cpt, p: [], age: 0 }); break; } }
    }
    function dessinerS() {
      var g = S.ctx, i, n = G.nb(), W = S.W, kx = W / LX, H2 = S.H / 2, ky = S.H / 36, r = W < 420 ? 1.5 : 1.9, part = Math.min(1, 0.13 * W * S.H / (r * r) / 9600);
      g.clearRect(0, 0, W, S.H); g.fillStyle = '#F8FAFC'; g.beginPath();
      for (i = 0; i <= 100; i++) g.lineTo(i * kx, H2 - G.h(i) * ky); for (i = 100; i >= 0; i--) g.lineTo(i * kx, H2 + G.h(i) * ky); g.closePath(); g.fill();
      [1, -1].forEach(function (s) { g.fillStyle = s > 0 ? BLEU : ORANGE; for (i = 0; i < n; i++) if (G.tag[i] < part && G.vx[i] * s >= 0) g.fillRect(G.x[i] * kx - r / 2, H2 - G.y[i] * ky - r / 2, r, r); });
      g.strokeStyle = '#0F172A'; g.lineWidth = 1.3; g.fillStyle = '#0F172A';
      traces.forEach(function (t) { if (t.p.length < 4) return; g.beginPath(); for (var j = 0; j < t.p.length; j += 2) g.lineTo(t.p[j] * kx, H2 - t.p[j + 1] * ky); g.stroke(); g.beginPath(); g.arc(t.p[t.p.length - 2] * kx, H2 - t.p[t.p.length - 1] * ky, 3, 0, 7); g.fill(); });
      g.strokeStyle = ENCRE; g.lineWidth = 2.2; [1, -1].forEach(function (s) { g.beginPath(); for (i = 0; i <= 100; i++) g.lineTo(i * kx, H2 - s * G.h(i) * ky); g.stroke(); });
    }
    function ligne(g, xs, ys, c) { g.strokeStyle = c; g.lineWidth = 2.4; g.beginPath(); for (var i = 0; i < xs.length; i++) g.lineTo(P.px(xs[i]), P.py(ys[i])); g.stroke(); }
    function dessinerP() {
      var g = P.ctx, m = G.mesures(), v = moyenne(m.v);
      g.clearRect(0, 0, P.W, P.H); g.lineWidth = 1; g.strokeStyle = GRIS; g.beginPath(); g.moveTo(0, P.py(0)); g.lineTo(P.W, P.py(0)); g.stroke();
      g.strokeStyle = '#CBD5E1'; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(P.px(XC), P.py(0)); g.lineTo(P.px(XC), 0); if (!laval) [1, 0.4].forEach(function (y) { g.moveTo(0, P.py(y)); g.lineTo(P.W, P.py(y)); }); g.stroke(); g.setLineDash([]);
      ligne(g, m.x, v, BLEU); if (laval) ligne(g, m.x, moyenne(m.a2).map(function (a) { return Math.sqrt(2 * a); }), VERT); else ligne(g, m.x, moyenne(m.p), MAG);
      function moy(t, a, z) { var s = 0, k = 0; m.x.forEach(function (x, i) { if (x >= a && x <= z) { s += t[i]; k++; } }); return s / k; }
      function pc(x) { return x < 0.005 ? 'moins de 1&nbsp;%' : Math.round(100 * x) + '&nbsp;%'; }
      if (laval) info.innerHTML = 'Part des billes qui vont vers l\'arrière&nbsp;: ' + pc(moy(m.r, 2, 12)) + ' dans le réservoir, ' + pc(moy(m.r, 36, 40)) + ' au col, ' + pc(moy(m.r, 85, 98)) + ' à la sortie.';
      else info.innerHTML = 'Avant le col&nbsp;: ' + pc(moy(m.r, 5, 18)) + ' des billes vont vers l\'arrière. Dans le col&nbsp;: ' + pc(moy(m.r, 44, 56)) + ', et la pression est plus basse de ' + Math.max(0, Math.round(100 * (1 - moy(m.p, 44, 56) / moy(m.p, 5, 18)))) + '&nbsp;% qu\'avant le col.';
    }
    function dessiner() { dessinerS(); dessinerP(); }
    self.pas = function () {
      if (!G) { creer(); dessiner(); }
      var t = performance.now(), d = t0 === null ? 16.7 : Math.min(50, t - t0), k = 0; t0 = t; retard += d;
      while (retard >= 16 && k < 3) { retard -= 16; k++; if (Math.abs(col - G.col) > 1e-4) G.regler(G.col + Math.max(-0.006, Math.min(0.006, col - G.col))); G.pas(0.4); suivre(); }
      if (k) { dessinerS(); if (++self.im % 12 === 1) dessinerP(); }
    };
    self.im = 0;
    D.observer(host, function () { var a = S.mesurer(), c = P.mesurer(); if (G && (a || c)) dessiner(); });
    if (calme) { creer(); dessiner(); }
    D.enregistrer(self);
  }
  function init() { [['.bi-venturi', false], ['.bi-laval', true]].forEach(function (q) { [].forEach.call(document.querySelectorAll(q[0]), function (h) { if (!h.getAttribute('data-ok')) { h.setAttribute('data-ok', '1'); Vue(h, q[1]); } }); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(typeof window !== 'undefined' ? window : globalThis);
