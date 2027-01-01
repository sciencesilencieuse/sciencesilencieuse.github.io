/* Physique statistique : outils communs à physique/phistat/phistat, boltzmann et planck. Expose window.PS.
     dire(p, html)        écrit une ligne de résultat (espaces insécables)        tiede(u)   bleu froid, mauve, rouge, jaune (u de 0 à 1)
     Disques({…})         disques durs dans une boîte : chocs élastiques exacts    gamma(k)   énergie tirée au sort (loi exponentielle)
     noir(T)              couleur d'un corps à la température T (calcul CIE)       arcenciel(nm)  couleur d'une radiation
     axe(S, …)            axes d'une courbe                                        sci(x)     écriture scientifique en HTML
   Nécessite dynsys.js, tqc/commun.js, relat/outils.js et relatge/outils.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, G = window.RG;
  if (!T || !G) return;
  var TAU = D.TAU, clamp = D.clamp, nf = D.nf, NB = '\u00a0';
  function dire(p, h) { h = h.replace(/ ([:;?!%»])/g, NB + '$1').replace(/« /g, '«' + NB); if (p.innerHTML !== h) p.innerHTML = h; }
  function mel(P, u) { u = clamp(u, 0, 1) * (P.length - 1); var k = Math.min(P.length - 2, Math.floor(u)), f = u - k; return [0, 1, 2].map(function (i) { return Math.round(P[k][i] + (P[k + 1][i] - P[k][i]) * f); }); }
  function rgb(c, a) { return a === undefined ? 'rgb(' + c.join(',') + ')' : 'rgba(' + c.join(',') + ',' + a + ')'; }
  var TIEDE = [[43, 124, 190], [120, 130, 196], [190, 84, 138], [214, 70, 52], [255, 182, 72]];
  function tiede(u) { return rgb(mel(TIEDE, u)); }
  function exposant(n) { return '10<sup>' + (n < 0 ? '−' : '') + Math.abs(n) + '</sup>'; }
  function sci(x, d) { if (!(x > 0)) return '0'; var n = Math.floor(Math.log10(x) + 1e-9), m = x / Math.pow(10, n); if (nf(m, d) === nf(10, d)) { m = 1; n++; } return nf(m, d) + NB + '×' + NB + exposant(n); }
  function milliers(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f'); }

  /* ---------- disques durs ----------
     o = { L, H, especes: [{ n, m, r, x0, x1 }], cloison } ; énergies fixées ensuite par chauffer() */
  function Disques(o) {
    var P = [], self = { P: P, L: o.L, H: o.H, cloison: o.cloison === undefined ? null : o.cloison };
    o.especes.forEach(function (s, e) {
      for (var n = 0; n < s.n; n++) {
        var x, y, essais = 0, libre;
        do {
          x = s.x0 + s.r + Math.random() * (s.x1 - s.x0 - 2 * s.r); y = s.r + Math.random() * (o.H - 2 * s.r);
          libre = P.every(function (q) { return Math.hypot(q.x - x, q.y - y) > q.r + s.r; });
        } while (!libre && ++essais < 900);
        P.push({ x: x, y: y, vx: 0, vy: 0, m: s.m, r: s.r, e: e, moy: 0 });
      }
    });
    self.E = function (p) { return 0.5 * p.m * (p.vx * p.vx + p.vy * p.vy); };
    /* donne à l'espèce e l'énergie moyenne k par particule */
    self.chauffer = function (e, k) {
      var Q = P.filter(function (p) { return p.e === e; }), s = 0;
      Q.forEach(function (p) { p.vx = T.gauss() * Math.sqrt(k / p.m); p.vy = T.gauss() * Math.sqrt(k / p.m); s += self.E(p); });
      var f = Math.sqrt(k * Q.length / (s || 1)); Q.forEach(function (p) { p.vx *= f; p.vy *= f; p.moy = self.E(p); });
    };
    self.moyenne = function (e) { var s = 0, n = 0; P.forEach(function (p) { if (p.e === e) { s += self.E(p); n++; } }); return s / n; };
    self.pas = function (dt) {
      var i, j, n = P.length, c = self.cloison, vmax = 0;
      P.forEach(function (p) { vmax = Math.max(vmax, Math.abs(p.vx) + Math.abs(p.vy)); });
      var k = Math.max(1, Math.ceil(vmax * dt / 0.05)); dt /= k;
      while (k--) {
        for (i = 0; i < n; i++) {
          var p = P[i]; p.x += p.vx * dt; p.y += p.vy * dt;
          if (p.x < p.r) { p.x = p.r; p.vx = Math.abs(p.vx); } else if (p.x > self.L - p.r) { p.x = self.L - p.r; p.vx = -Math.abs(p.vx); }
          if (p.y < p.r) { p.y = p.r; p.vy = Math.abs(p.vy); } else if (p.y > self.H - p.r) { p.y = self.H - p.r; p.vy = -Math.abs(p.vy); }
          if (c !== null) { if (p.cote === undefined) p.cote = p.x < c ? -1 : 1; if (p.cote < 0 && p.x > c - p.r) { p.x = c - p.r; p.vx = -Math.abs(p.vx); } if (p.cote > 0 && p.x < c + p.r) { p.x = c + p.r; p.vx = Math.abs(p.vx); } }
        }
        for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) {
          var a = P[i], b = P[j], dx = b.x - a.x, R = a.r + b.r; if (dx > R || dx < -R) continue;
          var dy = b.y - a.y, d2 = dx * dx + dy * dy; if (d2 > R * R || d2 === 0) continue;
          var d = Math.sqrt(d2), nx = dx / d, ny = dy / d, w = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny, M = a.m + b.m, q = (R - d) / M;
          a.x -= nx * q * b.m; a.y -= ny * q * b.m; b.x += nx * q * a.m; b.y += ny * q * a.m;
          if (w > 0) { var J = 2 * w / M; a.vx -= J * b.m * nx; a.vy -= J * b.m * ny; b.vx += J * a.m * nx; b.vy += J * a.m * ny; }
        }
      }
    };
    return self;
  }
  /* boîte de verre posée sur la page, coins ronds, marge m en unités de la scène */
  function boite(S, x0, y0, x1, y1, fond) { var g = S.ctx; G.boite(g, S.px(x0), S.py(y1), S.px(x1) - S.px(x0), S.py(y0) - S.py(y1), 8); if (fond) { g.fillStyle = fond; g.fill(); } g.strokeStyle = '#7C93A8'; g.lineWidth = 2; g.stroke(); }
  /* bille légèrement en volume, r en unités de la scène */
  function grain(S, x, y, r, coul, a) {
    var g = S.ctx, X = S.px(x), Y = S.py(y), q = Math.max(1.4, Math.abs(S.px(r) - S.px(0)));
    g.globalAlpha = a === undefined ? 1 : a; g.fillStyle = coul; g.beginPath(); g.arc(X, Y, q, 0, TAU); g.fill();
    if (q > 3) { g.fillStyle = 'rgba(255,255,255,.38)'; g.beginPath(); g.arc(X - 0.32 * q, Y - 0.36 * q, 0.3 * q, 0, TAU); g.fill(); } g.globalAlpha = 1;
  }
  /* axes d'une courbe : x de x0 à x1, y de y0 à y1, petites flèches */
  function axe(S, x0, x1, y0, y1) { T.fleche(S, x0, y0, x1, y0, T.C.gris, 1.3, 7); T.fleche(S, x0, y0, x0, y1, T.C.gris, 1.3, 7); }

  /* ---------- couleurs de la lumière ---------- */
  function lobe(x, m, a, b) { var t = (x - m) / (x < m ? a : b); return Math.exp(-0.5 * t * t); }
  function cie(l) {                                                       // ajustements de Wyman, Sloan et Shirley (2013)
    return [1.056 * lobe(l, 599.8, 37.9, 31.0) + 0.362 * lobe(l, 442.0, 16.0, 26.7) - 0.065 * lobe(l, 501.1, 20.4, 26.2),
      0.821 * lobe(l, 568.8, 46.9, 40.5) + 0.286 * lobe(l, 530.9, 16.3, 31.1), 1.217 * lobe(l, 437.0, 11.8, 36.0) + 0.681 * lobe(l, 459.0, 26.0, 13.8)];
  }
  function ecran(c) {                                                     // XYZ vers sRGB, sans valeurs négatives, normalisé
    var R = [3.2406 * c[0] - 1.5372 * c[1] - 0.4986 * c[2], -0.9689 * c[0] + 1.8758 * c[1] + 0.0415 * c[2], 0.0557 * c[0] - 0.2040 * c[1] + 1.0570 * c[2]].map(function (x) { return Math.max(0, x); }), m = Math.max(R[0], R[1], R[2]) || 1;
    return R.map(function (x) { x /= m; return Math.round(255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055)); });
  }
  var memo = {};
  function noir(t) { t = Math.round(t / 10) * 10; if (memo[t]) return memo[t]; var s = [0, 0, 0]; for (var l = 380; l <= 780; l += 5) { var e = Math.pow(l / 560, -5) * Math.exp(-14387769 / t * (1 / l - 1 / 560)) / (1 - Math.exp(-14387769 / (l * t))), c = cie(l); for (var i = 0; i < 3; i++) s[i] += e * c[i]; } return (memo[t] = ecran(s)); }
  function arcenciel(l) { var f = l < 420 ? 0.35 + 0.65 * (l - 380) / 40 : l > 680 ? 0.35 + 0.65 * (760 - l) / 80 : 1, c = ecran(cie(clamp(l, 400, 690))); return [c[0], c[1], c[2], clamp(f, 0, 1)]; }
  /* bande visible peinte entre les ordonnées y0 et y1 ; X(nm) donne l'abscisse de la scène */
  function visible(S, X, y0, y1, al) { var g = S.ctx, a = S.px(X(380)), b = S.px(X(750)), q = g.createLinearGradient(a, 0, b, 0); for (var k = 0; k <= 24; k++) { var c = arcenciel(380 + 370 * k / 24); q.addColorStop(k / 24, 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (al * c[3] * Math.min(1, k / 3, (24 - k) / 3)).toFixed(3) + ')'); } g.fillStyle = q; g.fillRect(a, S.py(y1), b - a, S.py(y0) - S.py(y1)); }

  window.PS = { dire: dire, mel: mel, rgb: rgb, tiede: tiede, sci: sci, exposant: exposant, milliers: milliers, Disques: Disques, boite: boite, grain: grain, axe: axe, noir: noir, arcenciel: arcenciel, visible: visible,
    k: 1.380649e-23, h: 6.62607015e-34, c: 299792458, u: 1.66053907e-27 };
})();
