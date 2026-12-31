/* Turbulence à deux dimensions sur une planète en rotation (page physique/fluides/cellules) : le calcul, sans dessin.
   Équation de la vorticité z dans un carré périodique de côté 2π, avec un paramètre de Coriolis qui croît vers le nord :
       dz/dt + u dz/dx + v dz/dy + b v = agitation − r z − (viscosité des petites échelles)
   Méthode spectrale : transformées de Fourier rapides, partie linéaire (ondes de Rossby, frottement) intégrée exactement,
   reste avancé par Adams-Bashforth d'ordre 2. window.BandesBeta(n, options) renvoie l'objet de calcul. */
(function (racine) {
  'use strict';
  function FFT(n) {
    var bits = Math.round(Math.log(n) / Math.LN2), rev = new Uint16Array(n), co = new Float64Array(n / 2), si = new Float64Array(n / 2), i, j;
    for (i = 0; i < n; i++) { var r = 0; for (j = 0; j < bits; j++) if (i & (1 << j)) r |= 1 << (bits - 1 - j); rev[i] = r; }
    for (i = 0; i < n / 2; i++) { co[i] = Math.cos(2 * Math.PI * i / n); si[i] = Math.sin(2 * Math.PI * i / n); }
    var tr = new Float64Array(n), ti = new Float64Array(n);
    function ligne(re, im, o, pas, s) {      // une transformée à une dimension ; s = -1 directe, +1 inverse
      var i, k, m, h, q, a, b, c, d, wr, wi, xr, xi;
      for (i = 0; i < n; i++) { k = o + rev[i] * pas; tr[i] = re[k]; ti[i] = im[k]; }
      for (m = 2; m <= n; m <<= 1) {
        h = m >> 1; q = n / m;
        for (k = 0; k < h; k++) {
          wr = co[k * q]; wi = s * si[k * q];
          for (a = k; a < n; a += m) {
            b = a + h; xr = tr[b] * wr - ti[b] * wi; xi = tr[b] * wi + ti[b] * wr;
            c = tr[a]; d = ti[a]; tr[b] = c - xr; ti[b] = d - xi; tr[a] = c + xr; ti[a] = d + xi;
          }
        }
      }
      for (i = 0; i < n; i++) { k = o + i * pas; re[k] = tr[i]; im[k] = ti[i]; }
    }
    return function (re, im, s) {
      var i; for (i = 0; i < n; i++) ligne(re, im, i * n, 1, s);
      for (i = 0; i < n; i++) ligne(re, im, i, n, s);
      if (s < 0) { var f = 1 / (n * n); for (i = 0; i < n * n; i++) { re[i] *= f; im[i] *= f; } }
    };
  }

  function BandesBeta(n, o) {
    var N = n * n, fft = FFT(n), F = function () { return new Float64Array(N); };
    var zr = F(), zi = F(), ar = F(), ai = F(), br = F(), bi = F(), pr = F(), pi = F(), er = F(), ei = F(), kx = F(), ky = F(), k2 = F(), garde = new Uint8Array(N), anneau = [], prem = true;
    var P = { beta: o.beta || 0, r: o.r, eps: o.eps, kf: o.kf, dt: o.dt, u: F(), v: F(), z: F(), t: 0 }, i, j, K = n / 3;
    for (j = 0; j < n; j++) for (i = 0; i < n; i++) {
      var q = j * n + i; kx[q] = i < n / 2 ? i : i - n; ky[q] = j < n / 2 ? j : j - n; k2[q] = kx[q] * kx[q] + ky[q] * ky[q];
      garde[q] = q > 0 && Math.abs(kx[q]) < K && Math.abs(ky[q]) < K ? 1 : 0;
      if (Math.abs(Math.sqrt(k2[q]) - P.kf) < 1 && (kx[q] > 0 || (kx[q] === 0 && ky[q] > 0))) anneau.push(q);
    }
    function sym(q) { var a = (n - q % n) % n, b = (n - Math.floor(q / n)) % n; return b * n + a; }
    P.regler = function (b) {
      P.beta = b;
      for (var q = 0; q < N; q++) {
        if (!garde[q]) { er[q] = ei[q] = 0; continue; }
        var d = Math.exp(-(P.r + 40 * Math.pow(k2[q] / (K * K), 4)) * P.dt), w = b * kx[q] / k2[q] * P.dt;
        er[q] = d * Math.cos(w); ei[q] = d * Math.sin(w);
      }
      prem = true;
    };
    P.semer = function (amp) {
      zr.fill(0); zi.fill(0); P.t = 0; prem = true;
      anneau.forEach(function (q) { var a = 2 * Math.PI * Math.random(), s = sym(q); zr[q] = amp * Math.cos(a); zi[q] = amp * Math.sin(a); zr[s] = zr[q]; zi[s] = -zi[q]; });
    };
    function terme() {                       // −(u dz/dx + v dz/dy), dans pr, pi
      var q, x, y;
      for (q = 0; q < N; q++) {
        if (!garde[q]) { ar[q] = ai[q] = br[q] = bi[q] = 0; continue; }
        x = zr[q]; y = zi[q]; var c = 1 / k2[q], X = kx[q], Y = ky[q];
        // u = i ky z/k², v = −i kx z/k² : on range u + i v dans une seule transformée, puis dz/dx + i dz/dy
        ar[q] = c * (-Y * y + X * x); ai[q] = c * (Y * x + X * y);
        br[q] = -X * y - Y * x; bi[q] = X * x - Y * y;
      }
      fft(ar, ai, 1); fft(br, bi, 1);
      for (q = 0; q < N; q++) { P.u[q] = ar[q]; P.v[q] = ai[q]; ar[q] = -(ar[q] * br[q] + ai[q] * bi[q]); ai[q] = 0; }
      fft(ar, ai, -1);
    }
    P.pas = function () {
      terme();
      var q, c1 = prem ? 1 : 1.5, c2 = prem ? 0 : -0.5, dt = P.dt, x, y, a, b;
      for (q = 0; q < N; q++) {
        if (!garde[q]) { zr[q] = zi[q] = 0; continue; }
        x = zr[q] + dt * c1 * ar[q]; y = zi[q] + dt * c1 * ai[q];
        a = er[q] * x - ei[q] * y; b = er[q] * y + ei[q] * x;
        if (c2) { x = dt * c2 * pr[q]; y = dt * c2 * pi[q]; var e2r = er[q] * er[q] - ei[q] * ei[q], e2i = 2 * er[q] * ei[q]; a += e2r * x - e2i * y; b += e2r * y + e2i * x; }
        zr[q] = a; zi[q] = b; pr[q] = ar[q]; pi[q] = ai[q];
      }
      if (P.eps) {
        var A = P.kf * Math.sqrt(P.eps * dt / anneau.length);
        anneau.forEach(function (q) { var f = 2 * Math.PI * Math.random(), s = sym(q); zr[q] += A * Math.cos(f); zi[q] += A * Math.sin(f); zr[s] = zr[q]; zi[s] = -zi[q]; });
      }
      prem = false; P.t += dt;
    };
    /* vent moyen vers l'est à chaque latitude, vitesse quadratique moyenne et part de l'énergie contenue dans les bandes */
    P.bilan = function () {
      var m = new Float64Array(n), e = 0, ez = 0;
      for (var j = 0; j < n; j++) { var s = 0; for (var i = 0; i < n; i++) { var q = j * n + i; s += P.u[q]; e += P.u[q] * P.u[q] + P.v[q] * P.v[q]; } m[j] = s / n; ez += m[j] * m[j] * n; }
      return { profil: m, vitesse: Math.sqrt(e / N), part: e ? ez / e : 0 };
    };
    P.regler(P.beta); P.semer(o.amp || 0.1);
    return P;
  }
  racine.BandesBeta = BandesBeta;
})(typeof window === 'undefined' ? globalThis : window);
