/* TQC, partie 12 : Ising vu de loin (tq-ising), flot du ferromagnétique (tq-flotferro). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  function Ising(host) {
    var L = 256, V = 64, s = new Int8Array(L * L), pile = new Int32Array(L * L), Tc = 2.269185, tr = 0, cv = [], info, i;
    var ligne = host.appendChild(D.el('div')); ligne.style.cssText = 'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.6em;text-align:center;font-size:.85em';
    ['de près', 'deux fois plus loin', 'quatre fois plus loin'].forEach(function (t) { var b = ligne.appendChild(D.el('div')), c = document.createElement('canvas'); c.width = c.height = V; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Aimants vus ' + t); c.style.cssText = 'width:100%;image-rendering:pixelated;border:1px solid #d5dbe4;border-radius:6px;display:block'; b.appendChild(c); b.appendChild(D.el('div', '', t)); cv.push(c); });
    info = T.infos(host); var ctl = T.commandes(host);
    function amas() { // amas de Wolff
      var p = 1 - Math.exp(-2 / (Tc * (1 + tr))), k = (Math.random() * L * L) | 0, v = s[k], n = 0, taille = 0; s[k] = -v; pile[n++] = k;
      while (n) { k = pile[--n]; taille++; var x = k % L, y = (k / L) | 0, q = [y * L + (x + 1) % L, y * L + (x + L - 1) % L, ((y + 1) % L) * L + x, ((y + L - 1) % L) * L + x]; for (var j = 0; j < 4; j++) if (s[q[j]] === v && Math.random() < p) { s[q[j]] = -v; pile[n++] = q[j]; } }
      return taille;
    }
    function metro(n) { var b = 1 / (Tc * (1 + tr)); while (n--) { var k = (Math.random() * L * L) | 0, x = k % L, y = (k / L) | 0, h = s[y * L + (x + 1) % L] + s[y * L + (x + L - 1) % L] + s[((y + 1) % L) * L + x] + s[((y + L - 1) % L) * L + x], d = 2 * s[k] * h; if (d <= 0 || Math.random() < Math.exp(-d * b)) s[k] = -s[k]; } }
    function equilibre(n) { while (n-- > 0) { var t = 0, k = 0; while (t < L * L * 0.6 && k++ < 400) t += amas(); metro(20000); } }
    function bloc(a, l) { var m = l / 2, r = new Int8Array(m * m), x, y; for (y = 0; y < m; y++) for (x = 0; x < m; x++) { var t = a[2 * y * l + 2 * x] + a[2 * y * l + 2 * x + 1] + a[(2 * y + 1) * l + 2 * x] + a[(2 * y + 1) * l + 2 * x + 1]; r[y * m + x] = t > 0 ? 1 : t < 0 ? -1 : a[(2 * y + (x & 1)) * l + 2 * x + (y & 1)]; } return r; }
    function peindre(c, a, l) { var g = c.getContext('2d'), d = g.createImageData(V, V), o = (l - V) / 2, x, y; for (y = 0; y < V; y++) for (x = 0; x < V; x++) { var u = a[(y + o) * l + x + o] > 0, k = 4 * (y * V + x); d.data[k] = u ? 250 : 11; d.data[k + 1] = u ? 251 : 79; d.data[k + 2] = u ? 253 : 124; d.data[k + 3] = 255; } g.putImageData(d, 0, 0); }
    function dessiner() { var a = bloc(s, L), b = bloc(a, L / 2), m = 0; peindre(cv[0], s, L); peindre(cv[1], a, L / 2); peindre(cv[2], b, L / 4); for (var i = 0; i < s.length; i++) m += s[i]; info.innerHTML = 'Aimantation moyenne : <b>' + nf(Math.abs(m) / s.length, 2) + '</b>.'; }
    var pret = false, an, b1 = T.boutons(ctl);
    var sl = D.slider(ctl, 'écart à <span class="sym"><i>T</i><sub><i>c</i></sub></span>', -0.2, 0.4, 0.005, 0, function (v) { return (v > 0 ? '+' : '') + nf(100 * v, 1) + ' %'; }, function (v) { tr = v; if (pret) { equilibre(2); dessiner(); } });
    D.bouton(b1, 'Un peu trop froid', function () { sl.set(-0.03); }); D.bouton(b1, 'Exactement critique', function () { sl.set(0); equilibre(6); dessiner(); }); D.bouton(b1, 'Un peu trop chaud', function () { sl.set(0.15); });
    for (i = 0; i < s.length; i++) s[i] = Math.random() < 0.5 ? 1 : -1; equilibre(14); pret = true; dessiner();
    var att = 0; an = T.animer(host, function (dt) { att += dt; if (att < 0.12) return; att = 0; metro(26000); amas(); dessiner(); }, T.boutons(ctl));
  }

  function Flot(host) {
    var eps = 1, S = T.cadre(host, 0.62, [-0.62, 0.62, -0.1, 0.62], 'Flot dans le plan de la masse au carré et du couplage.', 600), info = T.infos(host, 'Dimension : <b>0,00</b>. Le couplage s\'efface : la théorie sans fluctuations est exacte, <span class="sym"><i>ν</i></span> = <b>0,5</b>.'), ctl = T.commandes(host), B = [], sep = [];
    T.etq(S, '<span class="sym"><i>m</i>²</span>', 0.6, 0.03, 'e', C.doux); T.etq(S, '<span class="sym"><i>λ</i>/16<i>π</i>²</span>', 0.012, 0.59, 's', C.doux); T.etq(S, 'aimanté', -0.6, 0.02, 's', C.vert); T.etq(S, 'désordonné', 0.6, 0.59, 'e', C.vert); var w = T.etq(S, 'Wilson–Fisher', 0, 0, 's', C.ocre);
    function f(p) { return [2 * p[0] + p[1] * (1 - p[0]), eps * p[1] - 3 * p[1] * p[1]]; }
    function pas(p, h) { var k = f(p), q = [p[0] + h / 2 * k[0], p[1] + h / 2 * k[1]], m = f(q); return [p[0] + h * m[0], p[1] + h * m[1]]; }
    // séparatrice : u(v) avec du/dv = f/g, construite en remontant le temps depuis le col
    function separatrice() {
      sep = []; var v0 = Math.max(eps, 0) / 3, u0 = -v0 / (2 - v0), pt; if (eps <= 0) v0 = u0 = 0;
      var a = eps > 0 ? -eps : eps, pente = -(1 - u0) / (2 - v0 - a); // direction attractive
      [-1, 1].forEach(function (s) { var p = [u0 + s * 0.004 * pente, v0 + s * 0.004], l = [], i; if (p[1] < 0 && eps <= 0) return; for (i = 0; i < 4000; i++) { l.push(p.slice()); p = pas(p, -0.004); if (p[1] > 0.7 || p[1] < 0.0005 || Math.abs(p[0]) > 0.7) break; } if (s < 0) sep = l.reverse().concat([[u0, v0]]); else sep = (sep.length ? sep : [[u0, v0]]).concat(l); });
    }
    function dessiner() {
      T.effacer(S); var x, y, g = S.ctx; T.trait(S, -0.62, 0, 0.62, 0, C.gris, 1.2); T.trait(S, 0, 0, 0, 0.62, C.gris, 1.2);
      for (x = -0.57; x < 0.6; x += 0.076) for (y = 0.035; y < 0.6; y += 0.062) { var k = f([x, y]), n = Math.hypot(k[0], k[1]), l = 0.013 + 0.02 * Math.min(1, n); if (n > 0.004) T.fleche(S, x - k[0] / n * l, y - k[1] / n * l, x + k[0] / n * l, y + k[1] / n * l, 'rgba(110,122,142,.5)', 1.2, 4.5); }
      T.courbe(S, sep.map(function (p) { return p[0]; }), sep.map(function (p) { return p[1]; }), C.ocre, 2.6);
      B.forEach(function (b) { T.courbe(S, b.t.map(function (p) { return p[0]; }), b.t.map(function (p) { return p[1]; }), b.c, 1.8); var p = b.t[b.t.length - 1]; if (Math.abs(p[0]) < 0.62) T.rond(S, p[0], p[1], 5, b.c, '#fff'); });
      T.rond(S, 0, 0, 7, '#fff', C.ocre); var v = eps / 3, u = -v / (2 - v); w.voir(v > 0.03); if (v > -0.03) { T.rond(S, u, v, 7, C.ocre, '#fff'); w.pose(u + 0.025, v + 0.03); }
      info.innerHTML = eps > 0.004 ? 'Dimension : <b>' + nf(4 - eps, 2) + '</b>. <span class="sym"><i>ν</i></span> ≈ <b>' + nf(0.5 + eps / 12, 3) + '</b> au point de Wilson–Fisher.' : 'Dimension : <b>' + nf(4 - eps, 2) + '</b>. Le couplage s\'efface : la théorie sans fluctuations est exacte, <span class="sym"><i>ν</i></span> = <b>0,5</b>.';
    }
    function lacher(x, y) { var c = [C.bleu, C.rose, C.violet, C.vert][B.length % 4]; B.push({ t: [[x, Math.max(0.002, y)]], c: c }); if (B.length > 12) B.shift(); if (an) an.marche(true); }
    function avance(dt) { B.forEach(function (b) { var p = b.t[b.t.length - 1], k; if (Math.abs(p[0]) > 0.75 || b.t.length > 5000) return; for (k = 0; k < 4; k++) p = pas(p, dt * 0.2); b.t.push(p); }); dessiner(); }
    D.slider(ctl, '<span class="sym"><i>ε</i> = 4 − <i>d</i></span>', -0.6, 1.5, 0.01, eps, function (v) { return nf(v, 2); }, function (v) { eps = v; B = []; separatrice(); dessiner(); });
    var an, b = T.boutons(ctl); D.bouton(b, 'Lâcher une rangée', function () { for (var i = 0; i < 9; i++) { var v = 0.55 - (i % 3) * 0.02; lacher(-0.42 + i * 0.05, v); } }); D.bouton(b, 'Effacer', function () { B = []; dessiner(); });
    T.glisser(S, function (x, y) { lacher(x, y); return false; }, function () {}); separatrice(); lacher(-0.1, 0.03); lacher(-0.02, 0.03); lacher(-0.3, 0.5); lacher(-0.2, 0.5); an = T.animer(host, avance, b); dessiner(); T.suivre(S, dessiner);
  }
  T.poser({ 'tq-ising': Ising, 'tq-flotferro': Flot });
})();
