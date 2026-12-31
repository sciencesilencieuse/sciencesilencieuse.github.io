/* Relativité générale, page 7 : derrière l'horizon.
   ge-kruskal, ge-pont, ge-penrose, ge-formation, ge-zoo. Le rayon de l'horizon vaut 1. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, R = window.Rel, G = window.RG;
  if (!G) return;
  var C = T.C, TAU = D.TAU, nf = D.nf, b = G.b, LUM = R.LUM;
  function rayon(w) { var a = 0, c = 6, k, m; if (w <= -1) return 0; for (k = 0; k < 44; k++) { m = (a + c) / 2; if ((m - 1) * Math.exp(m) < w) a = m; else c = m; } return (a + c) / 2; }      // (r − 1) e^r = X² − T²
  function fondKruskal(S, M) {
    var k, i, xs, ys, P; G.papier(S); R.poly(S, [[0, 0], [M, M], [-M, M]], 'rgba(179,38,30,.11)'); R.poly(S, [[0, 0], [M, -M], [-M, -M]], 'rgba(107,79,160,.12)'); [1, -1].forEach(function (e) { R.poly(S, [[0, 0], [e * M, M], [e * M, -M]], 'rgba(11,79,124,.07)'); });
    [1, -1].forEach(function (e) { P = [[-M, e * M]]; for (k = 0; k <= 60; k++) { var x = -M + 2 * M * k / 60; P.push([x, e * Math.min(M, Math.sqrt(1 + x * x))]); } P.push([M, e * M]); R.poly(S, P, G.rampe(S, 0, S.py(e), 0, S.py(e * M), ['#8E9BAD', '#CBD3DD'])); xs = P.slice(1, -1).map(function (p) { return p[0]; }); ys = xs.map(function (x) { return e * Math.sqrt(1 + x * x); }); T.courbe(S, xs, ys, C.encre, 4); });
    [0.75, 1.3, 1.6].forEach(function (r) { var w = (r - 1) * Math.exp(r);[1, -1].forEach(function (e) { xs = []; ys = []; for (k = 0; k <= 60; k++) { var q = -M + 2 * M * k / 60, o = e * Math.sqrt(Math.abs(w) + q * q); xs.push(w > 0 ? o : q); ys.push(w > 0 ? q : o); } T.courbe(S, xs, ys, '#A9BACB', 1.2); }); });
    T.trait(S, -M, -M, M, M, C.rouge, 2.6); T.trait(S, -M, M, M, -M, C.rouge, 2.6);
  }

  function Kruskal(host) {
    var X = 0.9, Y = 0.3, M = 2, S = G.cad(host, [-M, M, -M, M], 'La carte complète du trou noir éternel, avec ses quatre régions.', 420), info = T.infos(host, 'Région II, à <b>0,00</b> du centre. L\'avenir du voyageur, en jaune, bute de toute part sur la singularité. <b>Il ne ressortira pas.</b>'), ctl = T.commandes(host);
    [['I', 1.75, 0], ['II', 0, 0.55], ['III', -1.75, 0], ['IV', 0, -0.55]].forEach(function (q) { T.etq(S, b(q[0]), q[1], q[2], null, C.bleu); }); T.etq(S, 'singularité', 0, 1.55, null, C.encre); T.etq(S, 'singularité du passé', 0, -1.55, null, C.encre);
    function dessiner() {
      fondKruskal(S, M); var P = [[X, Y]], k, g = S.ctx, L = [], Rr = []; for (k = 0; k <= 60; k++) { var x = X - (Y + 3) * 0 + (-1 + 2 * k / 60) * 4, y = Math.min(M, Math.sqrt(1 + x * x)); if (y >= Y + Math.abs(x - X) - 1e-6) L.push([x, y]); }
      /* le futur : au-dessus des deux diagonales issues du point, sous la singularité */
      g.save(); g.beginPath(); g.moveTo(S.px(X), S.py(Y)); g.lineTo(S.px(X + 5), S.py(Y + 5)); g.lineTo(S.px(X - 5), S.py(Y + 5)); g.closePath(); g.clip(); g.beginPath(); g.moveTo(S.px(-M), S.py(-M)); for (k = 0; k <= 60; k++) { var q = -M + 2 * M * k / 60; g.lineTo(S.px(q), S.py(Math.min(M, Math.sqrt(1 + q * q)))); } g.lineTo(S.px(M), S.py(-M)); g.closePath(); g.fillStyle = G.rampe(S, 0, S.py(Y), 0, S.py(Y + 1.6), ['rgba(255,196,60,.65)', 'rgba(255,214,110,.35)']); g.fill(); g.restore();
      [1, -1].forEach(function (e) { var s = e > 0 ? Y - X : Y + X, xe = s === 0 ? 9 : (1 - s * s) / (2 * s), l = 5; if (s > 0) l = Math.max(0, xe - e * X); T.trait(S, X, Y, X + e * Math.min(l, 5), Y + Math.min(l, 5), LUM, 3); }); G.perle(S, X, Y, 8.5, 'rose', '#fff');
      var w = X * X - Y * Y, r = rayon(w), z = w >= 0 ? (X >= 0 ? 0 : 2) : (Y > 0 ? 1 : 3); info.innerHTML = 'Région ' + ['I', 'II', 'III', 'IV'][z] + ', à ' + b(nf(r, 2)) + ' du centre. ' + ['Une partie de l\'avenir, en jaune, file au loin. <b>Le voyageur peut encore s\'en aller.</b>', 'L\'avenir du voyageur, en jaune, bute de toute part sur la singularité. <b>Il ne ressortira pas.</b>', 'Un autre univers, qui ressemble au nôtre. <b>Aucun signal ne va de l\'un à l\'autre.</b>', 'C\'est le trou blanc. On peut en sortir, <b>jamais y entrer</b>.'][z];
    }
    function vers(x, y) { X = D.clamp(x, -1.7, 1.7); Y = D.clamp(y, -0.96 * Math.sqrt(1 + X * X), 0.96 * Math.sqrt(1 + X * X)); Y = D.clamp(Y, -1.9, 1.9); s1.set(X); s2.set(Y); dessiner(); }
    var g = T.grille(ctl), s1 = D.slider(g, 'gauche, droite', -1.7, 1.7, 0.05, X, function (x) { return G.signe(x, 2); }, function (x) { vers(x, Y); }), s2 = D.slider(g, 'passé, futur', -1.9, 1.9, 0.05, Y, function (x) { return G.signe(x, 2); }, function (y) { vers(X, y); });
    T.glisser(S, function (x, y) { vers(x, y); }, vers); S.cv.style.touchAction = 'none'; dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- le pont qui s'ouvre et se referme ----------
     Tranche T constante : (dz/dr)² = (e^r − T²) / (T² + (r − 1) e^r). */
  function Pont(host) {
    var M = 2, z = T.duo(host), A = G.cad(z[0], [-M, M, -M, M], 'La carte, et la tranche de temps choisie.', 280), B = G.cad(z[1], [-3.1, 3.1, -3.1, 3.1], 'Deux univers reliés par un col.', 300), info = T.infos(host, 'Le col a un rayon de <b>0,00</b>. Le pont est ouvert, <b>mais il se refermera avant qu\'on l\'ait traversé</b>.'), ctl = T.commandes(host); T.sous(z[0], 'la tranche'); T.sous(z[1], 'l\'espace de cette tranche'); G.noir(B); T.etq(B, 'univers I', -2.9, 2.8, 's', G.N.bleu); T.etq(B, 'univers III', -2.9, -2.8, 's', G.N.bleu); T.etq(A, 'I', 1.7, 0.2, null, C.bleu); T.etq(A, 'III', -1.7, 0.2, null, C.bleu);
    function dessiner(t) {
      var te = -1.3 + 2.6 * Math.min(1, t), t2 = te * te, ou = t2 < 1, r = ou ? rayon(-t2) : Math.log(t2), rm = r, W = [[r, 0]], zz = 0, h, m, k, i; fondKruskal(A, M); T.trait(A, -M, te, M, te, C.vert, 4);
      if (!ou) W = [[0, 0], [r, 0]]; while (r < 2.9) { h = 0.004 + 0.02 * Math.min(1, (r - rm) * 3); m = r + h / 2; var e = Math.exp(m), n2 = t2 + (m - 1) * e; zz += h * Math.sqrt(Math.max(0, (e - t2) / Math.max(1e-6, n2))); r += h; W.push([r, zz]); }
      G.nuit(B); var ec = ou ? 0.05 : 0.05 + 0.9 * (Math.abs(te) - 1); function pt(e, w, f) { return [w[0] * Math.cos(f), e * (w[1] * 0.62 + ec) + 0.3 * w[0] * Math.sin(f)]; }
      var Q = [], nr = 12, nf0 = 40; function an(q) { return W[Math.round((W.length - 1) * Math.pow(q / nr, 0.8))]; }
      [-1, 1].forEach(function (e) { for (k = 0; k < nr; k++) for (i = 0; i < nf0; i++) { var w0 = an(k), w1 = an(k + 1), f0 = TAU * i / nf0, f1 = TAU * (i + 1) / nf0, fm = (f0 + f1) / 2, avant = -Math.sin(fm); Q.push([avant * (w0[0] + w1[0]), [pt(e, w0, f0), pt(e, w1, f0), pt(e, w1, f1), pt(e, w0, f1)], D.clamp(0.52 - 0.34 * Math.cos(fm) + 0.2 * e * (avant < 0 ? 1 : -0.4), 0, 1), k]); } }); Q.sort(function (x, y) { return x[0] - y[0]; });
      Q.forEach(function (q) { var c = 'rgb(' + [[46, 156], [92, 208], [150, 246]].map(function (m) { return Math.round(m[0] + (m[1] - m[0]) * q[2]); }).join() + ')'; R.poly(B, q[1], c, 'rgba(225,240,255,.28)', 0.8); });
      [-1, 1].forEach(function (e) { var xs = [], ys = [], o; for (i = 0; i <= 60; i++) { o = pt(e, W[0], TAU * i / 60); xs.push(o[0]); ys.push(o[1]); } if (ou) T.courbe(B, xs, ys, '#FF9D8F', 2.4); else T.rond(B, xs[0], ys[0], 3.5, '#FF9D8F'); });
      info.innerHTML = ou ? 'Le col a un rayon de ' + b(nf(rm, 2)) + '. Le pont est ouvert, <b>mais il se refermera avant qu\'on l\'ait traversé</b>.' : te < 0 ? 'Les deux univers sont encore <b>séparés</b>, chacun avec sa singularité.' : 'Le col s\'est pincé. Les deux univers sont de nouveau <b>séparés</b>.';
    }
    G.film(host, T.boutons(ctl), [A, B], dessiner, 1.2, 0.13, 0.5);
  }

  /* ---------- faire tenir l'infini sur une feuille ---------- */
  function Penrose(host) {
    var k0 = 0.45, S = G.cad(host, [-0.25, 4.25, -3.35, 3.35], 'Le quadrillage de l\'espace-temps, comprimé dans un triangle.', 330), info = T.infos(host, 'L\'infini tient dans le triangle, et la lumière est <b>toujours à 45°</b>.'), ctl = T.commandes(host), ET = [T.etq(S, 'fin des temps', 0.15, 3.2, 's', C.bleu), T.etq(S, 'espace<br>lointain', 3.27, 0, 's', C.doux), T.etq(S, 'où finit la lumière', 1.75, 1.95, 's', C.ocre), T.etq(S, 'd\'où vient la lumière', 1.75, -1.95, 's', C.ocre)];
    function dessiner() {
      G.papier(S); var k = Math.max(0.001, k0 * k0 * k0), Z = 0.8 + 1.2 * k0, lim = 400; function F(w) { return Math.atan(k * w) / k; } function p(r, t) { return [Z * (F(t + r) - F(t - r)) / 2, Z * (F(t + r) + F(t - r)) / 2]; }
      function ligne(f, coul, ep, ti) { var i, xs = [], ys = [], q; for (i = 0; i <= 160; i++) { q = f(i / 160); xs.push(q[0]); ys.push(q[1]); } T.courbe(S, xs, ys, coul, ep, ti); } function et(w) { return Math.tan((2 * w - 1) * 1.5685); } function e0(w) { return Math.tan(w * 1.5685); }
      for (var n = -8; n <= 8; n++) (function (n) { ligne(function (w) { return p(e0(w), n); }, n ? '#A9C6DB' : '#6F9DBC', 1.2); if (n >= 0) ligne(function (w) { return p(n, et(w)); }, n ? '#DDB3C7' : C.encre, n ? 1.3 : 3); })(n);
      ligne(function (w) { return p(0.5 * Math.abs(et(w)) * 0 + 1.2, et(w)); }, C.bleu, 3); ligne(function (w) { var t = et(w); return t < 0 ? p(-t, t) : p(t, t); }, LUM, 4); var B = Z * Math.PI / (2 * k); if (B < 6) { S.ctx.globalAlpha = 0.16; R.poly(S, [[0, B], [B, 0], [0, -B]], '#F5B942'); S.ctx.globalAlpha = 1; T.trait(S, 0, B, B, 0, C.ocre, 2.6); T.trait(S, 0, -B, B, 0, C.ocre, 2.6); T.rond(S, 0, B, 5, C.bleu, '#fff'); T.rond(S, 0, -B, 5, C.bleu, '#fff'); T.rond(S, B, 0, 5, C.encre, '#fff'); }
      ET.forEach(function (e) { e.voir(k0 > 0.97); }); info.innerHTML = k0 > 0.97 ? 'L\'infini tient dans le triangle, et la lumière est <b>toujours à 45°</b>.' : 'Le quadrillage se resserre au loin, mais la lumière reste <b>à 45°</b>.';
    }
    D.slider(ctl, 'compression', 0, 1, 0.01, k0, function (x) { return nf(100 * x, 0) + ' %'; }, function (x) { k0 = x; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- la naissance de l'horizon ----------
     Une coquille de lumière converge : r = −t. Dedans, l'espace est plat. Dehors, dr/dv = (1 − 1/r)/2 avec v = t + r. */
  function Formation(host) {
    var td = -2.5, S = G.cad(host, [-3.3, 3.3, -4.2, 2.6], 'Une coquille de lumière s\'effondre et l\'horizon naît au centre avant son arrivée.', 420), info = T.infos(host, 'L\'éclair part <b>avant</b> que la coquille n\'arrive, dans un espace vide et plat. Pourtant, <b>il est déjà trop tard</b>&nbsp;: il ne sortira jamais.'), ctl = T.commandes(host);
    T.etq(S, 'coquille de lumière', 0.35, -3.75, 's', C.ocre); T.etq(S, 'horizon', 1.1, 0.6, 's', C.rouge); T.etq(S, 'singularité', 1.35, 1.9, 's', C.encre); T.etq(S, 'temps ↑', -3.2, 2.4, 's', C.doux);
    function rayonL(t0) { var P = [[0, t0]], r = -t0 / 2, v = 0, h = 0.01, n; P.push([r, t0 / 2]); for (n = 0; n < 1600; n++) { r += h * (1 - 1 / Math.max(r, 0.02)) / 2; v += h; if (r < 0.02) { P.push([0, v]); break; } P.push([r, v - r]); if (v - r > 2.7 || r > 4) break; } return P; }
    function trace(P, u, coul, ep) { [-1, 1].forEach(function (e) { var xs = [], ys = []; P.forEach(function (p) { if (p[1] <= u) { xs.push(e * p[0]); ys.push(p[1]); } }); if (P.length > 1 && u < P[1][1] && u > P[0][1]) { xs.push(e * (u - P[0][1])); ys.push(u); } T.courbe(S, xs, ys, coul, ep); }); }
    function dessiner(t) {
      var u = -4.2 + t, k, H = [[0, -2], [1, -1], [1, 2.6]]; G.papier(S); R.poly(S, [[-1, 2.6], [-1, -1], [0, -2], [1, -1], [1, 2.6]], G.rampe(S, S.px(-1), 0, S.px(1), 0, ['#FBE6E3', '#E9B5AE', '#FBE6E3'])); T.trait(S, 0, -4.2, 0, 0, '#CBD5E1', 1.4, [3, 5]);
      [-3.6, -3, -2.5, -2.2, -1.8, -1.4, -0.8].forEach(function (q) { trace(rayonL(q), 9, '#D9CDA4', 1.3); }); G.lueur(S, [-3.3, 0, 3.3], [-3.3, 0, -3.3], '255,196,60', LUM, 4);
      [-1, 1].forEach(function (e) { T.trait(S, 0, -2, e, -1, C.rouge, 3); T.trait(S, e, -1, e, 2.6, C.rouge, 3); }); G.onde(S, 0, 0, 0, 2.6, 0.05, 12, C.encre, 3.4); T.trait(S, 0.15, 1.9, 1.3, 1.9, C.encre, 1.2); trace(rayonL(td), u, C.vert, 3.6); if (u >= td) T.rond(S, 0, td, 5.5, C.vert, '#fff'); T.trait(S, -3.3, u, 3.3, u, '#94A3B8', 1.2, [2, 4]);
      info.innerHTML = td < -2.02 ? 'L\'éclair part assez tôt. Il croise la coquille loin du centre, <b>et il s\'échappe</b>.' : td < -1.98 ? 'L\'éclair est posé exactement sur l\'horizon. <b>Il restera là pour toujours.</b>' : 'L\'éclair part <b>avant</b> que la coquille n\'arrive, dans un espace vide et plat. Pourtant, <b>il est déjà trop tard</b>&nbsp;: il ne sortira jamais.';
    }
    D.slider(ctl, 'départ de l\'éclair', -3.6, -0.6, 0.1, td, function (x) { return G.signe(x, 1); }, function (x) { td = Math.round(10 * x) / 10; F.maj(); }); var F = G.film(host, T.boutons(ctl), S, dessiner, 8, 1.2, 6.7);
  }

  /* ---------- à toute densité son trou noir ---------- */
  function Zoo(host) {
    var d = 3, S = G.cadre(host, function (w) { return w < 420 ? 0.95 : 0.6; }, [17, 47, -9.5, 19.5], 'Le rayon selon la masse, en échelle logarithmique.', 560), info = T.infos(host, 'À la densité de l\'eau, il faut réunir <b>000 millions de soleils</b> pour faire un trou noir.'), ctl = T.commandes(host), K = Math.log10(2 * 6.674e-11 / (2.998e8 * 2.998e8)), ob = [['Terre', 24.78, 6.8], ['Soleil', 30.3, 8.84], ['étoile à neutrons', 30.45, 4.08], ['Sagittarius A*', 36.93, 10.1], ['M87*', 40.11, 13.28]];
    [[-0.5, 0.9, 'e'], [-0.5, 0.9, 'e'], [-0.5, 0.9, 'e'], [0.7, -0.9, 's'], [-0.7, 1.1, 'e']].forEach(function (q, k) { var o = ob[k]; T.etq(S, o[0], o[1] + q[0], o[2] + q[1], q[2], C.encre); }); T.etq(S, 'trous noirs', 41, 2.5, null, C.rouge); T.etq(S, 'masse →', 46.2, -8.1, 'e', C.doux); T.etq(S, 'rayon ↑', 17.6, 18.2, 's', C.doux);
    var NOM = [[-26, 'du gaz le plus ténu'], [-15, 'd\'une nébuleuse dense'], [-6, 'd\'un excellent vide'], [0, 'de l\'air'], [3, 'de l\'eau'], [9, 'd\'une naine blanche'], [17.5, 'd\'un noyau d\'atome']];
    function masse(lm) { var s = lm - 30.3; if (s < 3) return nf(Math.pow(10, s), s < 1 ? 1 : 0) + ' soleils'; if (s < 6) return nf(Math.pow(10, s - 3), s < 4 ? 1 : 0) + ' mille soleils'; if (s < 9) return nf(Math.pow(10, s - 6), s < 7 ? 1 : 0) + ' millions de soleils'; if (s < 12) return nf(Math.pow(10, s - 9), s < 10 ? 1 : 0) + ' milliards de soleils'; return nf(Math.pow(10, s - 12), 0).replace(/(\d)(?=(\d{3})+$)/g, '$1 ') + ' mille milliards de soleils'; }
    function dessiner() {
      G.papier(S); var k; for (k = 20; k <= 45; k += 5) T.trait(S, k, -9.5, k, 19.5, '#D9E3ED', 1); for (k = -5; k <= 15; k += 5) T.trait(S, 17, k, 47, k, '#D9E3ED', 1); R.poly(S, [[17, 17 + K], [47, 47 + K], [47, -9.5], [17, -9.5]], G.rampe(S, S.W * 0.55, S.H * 0.4, S.W, S.H, ['#FCE9E6', '#E7AFA8'])); T.trait(S, 17, 17 + K, 47, 47 + K, C.rouge, 3.2);
      var c = Math.log10(3 / (4 * Math.PI)) - d; T.trait(S, 17, (17 + c) / 3, 47, (47 + c) / 3, C.bleu, 3.2); var m = (c / 3 - K) * 1.5; G.terre(S, ob[0][1], ob[0][2], 0.42); G.soleil(S, ob[1][1], ob[1][2], 0.42); G.bille(S, ob[2][1], ob[2][2], 5.5, '#FFFFFF', '#6E9FD0'); G.trounoir(S, ob[3][1], ob[3][2], 0.36); G.trounoir(S, ob[4][1], ob[4][2], 0.42); T.trait(S, m, m + K, m, -9.5, C.gris, 1.4, [3, 4]); G.perle(S, m, m + K, 9, 'rose', '#fff');
      var n = NOM.reduce(function (a, q) { return Math.abs(q[0] - d) < Math.abs(a[0] - d) ? q : a; }), pr = Math.abs(n[0] - d) < 0.3; info.innerHTML = 'À la densité ' + (pr ? n[1] : 'choisie') + ', il faut réunir ' + b(masse(m)) + ' pour faire un trou noir.';
    }
    D.slider(ctl, 'densité (kg/m³, puissance de dix)', -15, 17.5, 0.5, d, function (x) { return G.signe(x, 1).replace(',0', ''); }, function (x) { d = x; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }
  T.poser({ 'ge-kruskal': Kruskal, 'ge-pont': Pont, 'ge-penrose': Penrose, 'ge-formation': Formation, 'ge-zoo': Zoo });
})();
