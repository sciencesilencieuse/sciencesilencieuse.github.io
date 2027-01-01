/* Poursuites, section « Murmurations » : les calculs, sans aucun dessin (utilisables hors du navigateur pour les essais).
   Nuee   : des oiseaux dans un plan sans bord, d'après Couzin et al. (2002). Chacun tourne, à vitesse constante et de façon
            limitée, vers la direction que lui dictent ses voisins : s'écarter, s'aligner, se rapprocher.
            Deux façons de choisir ses voisins : tous ceux des cercles (k = 0), ou les k plus proches, sans limite de distance.
   Vicsek : des flèches dans un carré sans bord (ce qui sort d'un côté rentre de l'autre), qui s'alignent sur leurs voisines
            avec une erreur (Vicsek et al., 1995). */
(function (racine) {
  'use strict';
  var TAU = 2 * Math.PI;
  function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); }
  function plier(a) { a = (a + Math.PI) % TAU; return (a < 0 ? a + TAU : a) - Math.PI; }

  function Nuee(N, o) {
    this.N = N;
    this.rr = 1; this.dro = 2; this.dra = 12;          // rayon de répulsion, largeurs des couronnes d'alignement et d'attraction
    this.vue = 270 * Math.PI / 180;                      // champ de vision : l'angle mort est derrière
    this.virage = 40 * Math.PI / 180; this.vitesse = 3; this.bruit = 0.05;
    this.ecart = 4;                                      // force de la répulsion, d'autant plus grande que le voisin est près
    this.k = 0;                                          // 0 : cercles ; sinon nombre de voisins écoutés
    this.faucon = null;                                  // { x, y, r }
    for (var c in o) this[c] = o[c];
    this.x = new Float64Array(N); this.y = new Float64Array(N); this.a = new Float64Array(N); this.b = new Float64Array(N);
    this.peur = new Float64Array(N);
    this.semer();
  }
  /* positions au hasard dans un disque ; cap : direction commune, ou rien pour des directions au hasard */
  Nuee.prototype.semer = function (cap, R) {
    R = R || 0.62 * Math.sqrt(this.N);
    for (var i = 0; i < this.N; i++) {
      var r = R * Math.sqrt(Math.random()), t = TAU * Math.random();
      this.x[i] = r * Math.cos(t); this.y[i] = r * Math.sin(t); this.a[i] = cap === undefined ? TAU * Math.random() : cap + 0.2 * gauss(); this.peur[i] = 0;
    }
  };
  /* les voisins écoutés par i, du plus proche au plus lointain quand k > 0 */
  Nuee.prototype.voisins = function (i) {
    var N = this.N, l = [], j, dx, dy, ra = this.rr + this.dro + this.dra, cv = Math.cos(this.vue / 2), ux = Math.cos(this.a[i]), uy = Math.sin(this.a[i]);
    for (j = 0; j < N; j++) {
      if (j === i) continue;
      dx = this.x[j] - this.x[i]; dy = this.y[j] - this.y[i];
      var d = Math.sqrt(dx * dx + dy * dy);
      if (this.k) { l.push([d, j]); continue; }
      if (d < ra && dx * ux + dy * uy >= d * cv) l.push([d, j]);
    }
    if (this.k) { l.sort(function (p, q) { return p[0] - q[0]; }); l.length = Math.min(l.length, this.k); }
    return l;
  };
  Nuee.prototype.pas = function (dt) {
    var N = this.N, X = this.x, Y = this.y, A = this.a, B = this.b, rr = this.rr, ro = rr + this.dro, ra = ro + this.dra,
      cv = Math.cos(this.vue / 2), tmax = this.virage * dt, br = this.bruit * Math.sqrt(dt / 0.1), F = this.faucon, K = this.k, i, j, m;
    var pd = new Float64Array(K + 1), pj = new Int32Array(K + 1);
    for (i = 0; i < N; i++) {
      var ux = Math.cos(A[i]), uy = Math.sin(A[i]), nr = 0, no = 0, na = 0, rx = 0, ry = 0, ox = 0, oy = 0, ax = 0, ay = 0, n = 0, dx, dy, d2, d;
      for (j = 0; j < N; j++) {
        if (j === i) continue;
        dx = X[j] - X[i]; dy = Y[j] - Y[i]; d2 = dx * dx + dy * dy;
        if (K) {                                         // tri par insertion des k plus proches
          if (n === K && d2 >= pd[K - 1]) continue;
          m = n < K ? n++ : K - 1;
          while (m > 0 && pd[m - 1] > d2) { pd[m] = pd[m - 1]; pj[m] = pj[m - 1]; m--; }
          pd[m] = d2; pj[m] = j; continue;
        }
        if (d2 > ra * ra || d2 === 0) continue;
        d = Math.sqrt(d2);
        if (dx * ux + dy * uy < d * cv) continue;
        if (d < rr) { nr++; var w = this.ecart * (1 - d / rr) / d; rx -= dx * w; ry -= dy * w; }
        else if (d < ro) { no++; ox += Math.cos(A[j]); oy += Math.sin(A[j]); }
        else { na++; ax += dx / d; ay += dy / d; }
      }
      for (m = 0; m < n; m++) {
        j = pj[m]; d = Math.sqrt(pd[m]) || 1e-9; dx = X[j] - X[i]; dy = Y[j] - Y[i];
        if (d < rr) { nr++; var w = this.ecart * (1 - d / rr) / d; rx -= dx * w; ry -= dy * w; }
        else if (d < ro) { no++; ox += Math.cos(A[j]); oy += Math.sin(A[j]); }
        else { na++; ax += dx / d; ay += dy / d; }
      }
      var gx, gy, lim = tmax;
      var ho = Math.sqrt(ox * ox + oy * oy) || 1, ha = Math.sqrt(ax * ax + ay * ay) || 1;
      gx = rx + ox / ho + ax / ha; gy = ry + oy / ho + ay / ha;
      this.peur[i] = Math.max(0, this.peur[i] - dt);
      if (F) {
        dx = X[i] - F.x; dy = Y[i] - F.y; d = Math.sqrt(dx * dx + dy * dy);
        if (d < F.r) { gx = dx; gy = dy; lim = 4 * tmax; this.peur[i] = 1; }
      }
      var t = gx * gx + gy * gy < 1e-12 ? 0 : plier(Math.atan2(gy, gx) + br * gauss() - A[i]);
      if (gx * gx + gy * gy < 1e-12) t = br * gauss();
      B[i] = A[i] + Math.max(-lim, Math.min(lim, t));
    }
    for (i = 0; i < N; i++) {
      A[i] = plier(B[i]);
      var v = this.vitesse * dt * (1 + 0.6 * this.peur[i]);
      X[i] += v * Math.cos(A[i]); Y[i] += v * Math.sin(A[i]);
    }
  };
  /* alignement (0 : toutes les directions, 1 : une seule), rotation autour du centre, centre et étendue */
  Nuee.prototype.mesures = function () {
    var N = this.N, i, cx = 0, cy = 0, px = 0, py = 0, L = 0, R = 0;
    for (i = 0; i < N; i++) { cx += this.x[i] / N; cy += this.y[i] / N; px += Math.cos(this.a[i]) / N; py += Math.sin(this.a[i]) / N; }
    for (i = 0; i < N; i++) {
      var dx = this.x[i] - cx, dy = this.y[i] - cy, d = Math.sqrt(dx * dx + dy * dy) || 1;
      L += (dx * Math.sin(this.a[i]) - dy * Math.cos(this.a[i])) / d / N; R += d * d / N;
    }
    return { P: Math.sqrt(px * px + py * py), M: Math.abs(L), cx: cx, cy: cy, R: Math.sqrt(R) };
  };
  /* groupes séparés : deux oiseaux à moins de d l'un de l'autre sont dans le même ; rend les tailles, de la plus grande à la plus petite */
  Nuee.prototype.groupes = function (d) {
    var N = this.N, vu = new Uint8Array(N), t = [], i, j, pile, n, k;
    for (i = 0; i < N; i++) {
      if (vu[i]) continue;
      pile = [i]; vu[i] = 1; n = 0;
      while (pile.length) { k = pile.pop(); n++; for (j = 0; j < N; j++) if (!vu[j] && Math.hypot(this.x[j] - this.x[k], this.y[j] - this.y[k]) < d) { vu[j] = 1; pile.push(j); } }
      t.push(n);
    }
    return t.sort(function (a, b) { return b - a; });
  };

  function Vicsek(N, L, o) {
    this.N = N; this.L = L; this.r = 1; this.v = 0.05; this.eta = 1; for (var c in o) this[c] = o[c];
    this.x = new Float64Array(N); this.y = new Float64Array(N); this.a = new Float64Array(N); this.b = new Float64Array(N);
    for (var i = 0; i < N; i++) { this.x[i] = L * Math.random(); this.y[i] = L * Math.random(); this.a[i] = TAU * Math.random(); }
  }
  /* eta : amplitude de l'erreur, entre 0 (aucune) et 1 (direction entièrement au hasard) */
  Vicsek.prototype.pas = function () {
    var N = this.N, L = this.L, r = this.r, m = Math.max(3, Math.floor(L / r)), tete = new Int32Array(m * m).fill(-1), suiv = new Int32Array(N), i, j, p, q, c;
    for (i = 0; i < N; i++) { c = Math.min(m - 1, Math.floor(this.x[i] / L * m)) + m * Math.min(m - 1, Math.floor(this.y[i] / L * m)); suiv[i] = tete[c]; tete[c] = i; }
    for (i = 0; i < N; i++) {
      var sx = 0, sy = 0, cx = Math.min(m - 1, Math.floor(this.x[i] / L * m)), cy = Math.min(m - 1, Math.floor(this.y[i] / L * m));
      for (p = -1; p <= 1; p++) for (q = -1; q <= 1; q++) for (j = tete[(cx + p + m) % m + m * ((cy + q + m) % m)]; j >= 0; j = suiv[j]) {
        var dx = this.x[j] - this.x[i], dy = this.y[j] - this.y[i]; dx -= L * Math.round(dx / L); dy -= L * Math.round(dy / L);
        if (dx * dx + dy * dy < r * r) { sx += Math.cos(this.a[j]); sy += Math.sin(this.a[j]); }
      }
      this.b[i] = Math.atan2(sy, sx) + this.eta * TAU * (Math.random() - 0.5);
    }
    for (i = 0; i < N; i++) { this.a[i] = this.b[i]; this.x[i] = (this.x[i] + this.v * Math.cos(this.a[i]) + L) % L; this.y[i] = (this.y[i] + this.v * Math.sin(this.a[i]) + L) % L; }
  };
  Vicsek.prototype.ordre = function () { var c = 0, s = 0; for (var i = 0; i < this.N; i++) { c += Math.cos(this.a[i]); s += Math.sin(this.a[i]); } return Math.sqrt(c * c + s * s) / this.N; };

  racine.Murmures = { Nuee: Nuee, Vicsek: Vicsek, gauss: gauss, plier: plier };
})(typeof window !== 'undefined' ? window : globalThis);
