/* TQC, partie 15 : Rutherford (tq-rutherford), courbes d'angles (tq-forme), Compton (tq-compton), plan de Mandelstam (tq-mandelstam). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  function lignes(S, X, Y, x0, x1, y0, y1) { X.forEach(function (x) { T.trait(S, x, y0, x, y1, C.pale, 1); }); Y.forEach(function (y) { T.trait(S, x0, y, x1, y, C.pale, 1); }); }

  function Rutherford(host) {
    // unités : énergie cinétique = 1, distance minimale d'approche frontale = d
    var d = 0.12, R = 1, S = T.cadre(host, 0.6, [-1.8, 1.8, -1.08, 1.08], 'Trajectoires de particules alpha près d\'un atome.', 600), P = T.cadre(host, 0.3, [0, 180, -0.4, 5], 'Histogramme des angles.', 600), info = T.infos(host, 'Lancées : <b>00000</b>. Revenues en arrière : <b>0000</b>.'), ctl = T.commandes(host);
    var tr = [], H = new Float64Array(18), tot = 0, rev = 0, prochain = 0;
    T.etq(P, 'angle de déviation', 178, 4.7, 'e', C.doux); T.etq(P, 'nombre (échelle log)', 3, 4.7, 's', C.doux);
    function acc(x, y) { var r2 = x * x + y * y, r = Math.sqrt(r2), k = d / 2; return r > R ? [k * x / (r2 * r), k * y / (r2 * r)] : [k * x / (R * R * R), k * y / (R * R * R)]; }
    function lancer(b, garde, biais) {
      var x = -1.8, y = b, vx = 1, vy = 0, pts = [[x, y]], a = acc(x, y), n = 0, h, r;
      while (n++ < 4000) { r = Math.hypot(x, y); h = Math.min(0.03, Math.max(0.0006, 0.06 * r)); vx += a[0] * h / 2; vy += a[1] * h / 2; x += vx * h; y += vy * h; a = acc(x, y); vx += a[0] * h / 2; vy += a[1] * h / 2; if (garde) pts.push([x, y]); if (x * x + y * y > 4.4) break; }
      var th = Math.abs(Math.atan2(vy, vx)) * 180 / Math.PI; if (!biais) { H[Math.min(17, (th / 10) | 0)]++; tot++; if (th > 90) rev++; } return { p: pts, i: 0, th: th };
    }
    function reset() { H.fill(0); tot = 0; rev = 0; tr = []; }
    function dessiner() {
      T.effacer(S); var g = S.ctx, rr = Math.max(3, S.px(R) - S.px(0)), al = Math.min(0.9, 0.10 + 0.02 / (R * R)); g.fillStyle = 'rgba(178,58,102,' + al + ')'; g.beginPath(); g.arc(S.px(0), S.py(0), rr, 0, TAU); g.fill(); g.strokeStyle = C.gris; g.lineWidth = 1; g.beginPath(); g.arc(S.px(0), S.py(0), S.px(1) - S.px(0), 0, TAU); g.stroke();
      tr.forEach(function (q) { var m = Math.min(q.p.length - 1, q.i | 0), c = q.th > 90 ? C.rose : q.th > 15 ? C.ocre : C.bleu; g.strokeStyle = c; g.lineWidth = q.th > 90 ? 2.4 : 1.3; g.globalAlpha = q.th > 15 ? 0.95 : 0.5; g.beginPath(); for (var i = 0; i <= m; i += 1) { var X = S.px(q.p[i][0]), Y = S.py(q.p[i][1]); if (i) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke(); T.rond(S, q.p[m][0], q.p[m][1], 2.6, c); g.globalAlpha = 1; });
      T.effacer(P); T.trait(P, 0, 0, 180, 0, C.gris, 1.2); var c = P.ctx; for (var k = 0; k < 18; k++) { if (!H[k]) continue; var v = 0.25 + Math.log(H[k]) / Math.LN10; c.fillStyle = k >= 9 ? C.rose : k > 0 ? C.ocre : C.bleu; c.fillRect(P.px(10 * k) + 1, P.py(v), P.px(10) - P.px(0) - 2, P.py(0) - P.py(v)); }
      info.innerHTML = 'Lancées : <b>' + tot + '</b>. Revenues en arrière : <b>' + rev + '</b>.';
    }
    D.slider(ctl, 'charge positive', -2.2, 0, 0.02, 0, function (v) { return v > -0.01 ? 'tout l\'atome' : nf(100 * Math.pow(10, v), v < -1 ? 1 : 0) + ' % de l\'atome'; }, function (v) { R = Math.pow(10, v); reset(); dessiner(); });
    var b = T.boutons(ctl); D.bouton(b, 'Lancer 2000 particules', function () { for (var i = 0; i < 2000; i++) lancer((Math.random() * 2 - 1), false); dessiner(); });
    T.animer(host, function (dt) { prochain -= dt; if (prochain < 0) { prochain = 0.16; var bi = Math.random() < 0.35, y = (Math.random() * 2 - 1) * (bi ? 0.12 : 1); tr.push(lancer(y, true, bi)); if (tr.length > 26) tr.shift(); } tr.forEach(function (q) { q.i += q.p.length * dt / 1.6; }); dessiner(); }, b);
    for (var i = 0; i < 14; i++) { var q = lancer(-0.95 + i * 0.146, true, true); q.i = 1e6; tr.push(q); } dessiner(); T.suivre([S, P], dessiner);
  }

  function Forme(host) {
    var v = 0.2, qR = 0, S = T.cadre(host, 0.5, [0, 180, -5.6, 4.6], 'Section efficace en fonction de l\'angle.', 600), info = T.infos(host, 'Demi-tour : <b>00,00 %</b> de ce que prévoit Rutherford.'), ctl = T.commandes(host);
    [30, 60, 90, 120, 150].forEach(function (a) { T.etq(S, a + '°', a, -5.2, 'c', C.doux); }); T.etq(S, 'probabilité (échelle log)', 176, 4.1, 'e', C.doux); T.etq(S, 'Rutherford, charge ponctuelle', 176, 3.3, 'e', C.gris);
    function F(x) { return x < 0.02 ? 1 : 3 * (Math.sin(x) - x * Math.cos(x)) / (x * x * x); }
    function l(x) { return Math.log(Math.max(x, 1e-12)) / Math.LN10; }
    function dessiner() {
      T.effacer(S); lignes(S, [30, 60, 90, 120, 150], [-4, -2, 0, 2, 4], 0, 180, -5.6, 4.6);
      T.trace(S, function (a) { return -4 * l(Math.sin(a * Math.PI / 360)); }, 8, 180, 200, C.gris, 1.8, [6, 5]);
      T.trace(S, function (a) { var s = Math.sin(a * Math.PI / 360), f = F(qR * s); return Math.max(-6, -4 * l(s) + l(1 - v * v * s * s) + 2 * l(Math.abs(f))); }, 8, 179.5, 700, C.rose, 2.6);
      info.innerHTML = 'Demi-tour : <b>' + nf(100 * (1 - v * v) * Math.pow(F(qR), 2), 2) + ' %</b> de ce que prévoit Rutherford.';
    }
    D.slider(ctl, 'vitesse (en <span class="sym"><i>c</i></span>)', 0.01, 1, 0.01, v, function (x) { return nf(x, 2); }, function (x) { v = Math.min(x, 0.99999); dessiner(); }); D.slider(ctl, 'taille du noyau (2pR)', 0, 14, 0.1, qR, function (x) { return nf(x, 1); }, function (x) { qR = x; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  function Compton(host) {
    var e = 1, S = T.cadre(host, 0.56, [-3.4, 3.4, -1.9, 1.9], 'Un photon rebondit sur un électron.', 600), info = T.infos(host, 'Angle : <b>000°</b>. Le photon garde <b>000 %</b> de son énergie.'), ctl = T.commandes(host), t = 0, th = 1, fini = [];
    function rap(c) { return 1 / (1 + e * (1 - c)); } function kn(c) { var P = rap(c); return P * P * (P + 1 / P - 1 + c * c) / 2; }
    function tirer() { var c, k = 0; do { c = 2 * Math.random() - 1; } while (Math.random() > kn(c) && k++ < 500); th = Math.acos(c) * (Math.random() < 0.5 ? 1 : -1); }
    function coul(r) { return 'hsl(' + nf(260 - 260 * Math.pow(1 - r, 0.7), 0).replace(',', '.') + ',70%,42%)'; }
    function onde(x, y, a, r, L) { var g = S.ctx, n = 80; g.strokeStyle = coul(r); g.lineWidth = 2.4; g.beginPath(); for (var i = 0; i <= n; i++) { var s = (i / n - 1) * L, env = Math.sin(Math.PI * i / n), h = 0.16 * env * Math.sin(s * 26 * Math.max(0.12, r)), X = x + s * Math.cos(a) - h * Math.sin(a), Y = y + s * Math.sin(a) + h * Math.cos(a); if (i) g.lineTo(S.px(X), S.py(Y)); else g.moveTo(S.px(X), S.py(Y)); } g.stroke(); }
    function dessiner() {
      T.effacer(S); var g = S.ctx, i, c; g.fillStyle = 'rgba(47,93,138,.10)'; g.strokeStyle = C.gris; g.lineWidth = 1.4; g.beginPath(); for (i = 0; i <= 180; i++) { c = i / 180 * TAU; var r = 1.7 * kn(Math.cos(c)); g.lineTo(S.px(r * Math.cos(c)), S.py(r * Math.sin(c))); } g.closePath(); g.fill(); g.stroke();
      fini.forEach(function (q) { T.trait(S, 1.72 * Math.cos(q[0]), 1.72 * Math.sin(q[0]), 1.82 * Math.cos(q[0]), 1.82 * Math.sin(q[0]), coul(q[1]), 3); });
      T.trait(S, -3.4, 0, 3.4, 0, C.pale, 1, [5, 5]); var R = rap(Math.cos(th));
      if (t < 1) { onde(-3.4 + 3.4 * t, 0, 0, 1, 1); T.rond(S, 0, 0, 8, C.encre); }
      else { var s = (t - 1) * 3, pe = [e - e * R * Math.cos(th), -e * R * Math.sin(th)], E = 1 + e - e * R, ve = Math.hypot(pe[0], pe[1]) / E, ae = Math.atan2(pe[1], pe[0]); onde(s * Math.cos(th) + 0.9 * Math.cos(th), s * Math.sin(th) + 0.9 * Math.sin(th), th, R, 0.9); T.rond(S, s * ve * Math.cos(ae), s * ve * Math.sin(ae), 8, C.encre); }
      info.innerHTML = 'Angle : <b>' + nf(Math.abs(th) * 180 / Math.PI, 0) + '°</b>. Le photon garde <b>' + nf(100 * R, 0) + ' %</b> de son énergie.';
    }
    D.slider(ctl, 'énergie du photon', -2, 1.3, 0.02, 0, function (v) { var k = 511 * Math.pow(10, v); return (k < 100 ? nf(k, 0) + ' keV' : k < 1000 ? nf(k, 0) + ' keV' : nf(k / 1000, 1) + ' MeV'); }, function (v) { e = Math.pow(10, v); fini = []; tirer(); t = 0; dessiner(); });
    T.animer(host, function (dt) { t += dt * 1.1; if (t > 2.05) { fini.push([th, rap(Math.cos(th))]); if (fini.length > 80) fini.shift(); t = 0; tirer(); } dessiner(); }, T.boutons(ctl)); tirer(); t = 1.5; for (var i = 0; i < 25; i++) { fini.push([th, rap(Math.cos(th))]); tirer(); } dessiner(); T.suivre(S, dessiner);
  }

  function Mandelstam(host) {
    var d = document.createElement('div'); d.style.cssText = 'display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:.6em;align-items:center'; host.appendChild(d); var h1 = d.appendChild(D.el('div')), h2 = d.appendChild(D.el('div'));
    var S = T.cadre(h1, 0.94, [-1, 1, -0.94, 0.94], 'Plan de Mandelstam.', 380), P = T.cadre(h2, 1.1, [-1.2, 1.2, -1.32, 1.32], 'Le phénomène correspondant.', 260), info = T.infos(host, '<span class="sym"><i>s</i></span> = <b>−0,00</b>, <span class="sym"><i>t</i></span> = <b>−0,00</b>, <span class="sym"><i>u</i></span> = <b>−0,00</b>. La formule vaut 000,0, mais aucun angle ne correspond.'), pt = [0.45, -0.42];
    // s, t, u : distances signées à trois droites concourantes
    var ns = [Math.cos(-Math.PI / 6), Math.sin(-Math.PI / 6)], nt = [0, 1], nu = [-Math.cos(Math.PI / 6), -0.5]; function dot(a, b) { return a[0] * b[0] + a[1] * b[1]; }
    var im = document.createElement('canvas'); im.width = im.height = 120; (function () { var g = im.getContext('2d'), I = g.createImageData(120, 120), i, j; for (j = 0; j < 120; j++) for (i = 0; i < 120; i++) { var p = [(i + 0.5) / 60 - 1, (1 - (j + 0.5) / 60) * 0.94], s = dot(p, ns), t = dot(p, nt), u = dot(p, nu), f = 2 * (t * t + u * u) / Math.max(1e-5, s * s), v = Math.min(1, Math.max(0, Math.log(f) / Math.LN10 / 2.4)), phy = (s > 0 && t < 0 && u < 0) || (t > 0 && s < 0 && u < 0) || (u > 0 && s < 0 && t < 0), k = 4 * (j * 120 + i), a = phy ? 1 : 0.28, w = 255; I.data[k] = w + a * (238 - 90 * v - w) ; I.data[k + 1] = w + a * (242 - 205 * v - w); I.data[k + 2] = w + a * (250 - 160 * v - w); I.data[k + 3] = 255; } g.putImageData(I, 0, 0); })();
    T.etq(S, '<span class="sym"><i>s</i></span> > 0', 0.72, -0.36, 'c', C.encre); T.etq(S, '<span class="sym"><i>t</i></span> > 0', 0, 0.82, 'c', C.encre); T.etq(S, '<span class="sym"><i>u</i></span> > 0', -0.72, -0.36, 'c', C.encre);
    var L = [T.etq(P, '', 0, -1.18, 'c', C.bleu), T.etq(P, '', 0, 1.18, 'c', C.rose)];
    function dessiner() {
      T.effacer(S); var g = S.ctx; g.imageSmoothingEnabled = true; g.drawImage(im, S.px(-1), S.py(0.94), S.px(1) - S.px(-1), S.py(-0.94) - S.py(0.94)); [ns, nt, nu].forEach(function (n) { T.trait(S, -1.4 * n[1], 1.4 * n[0], 1.4 * n[1], -1.4 * n[0], C.bleu, 1.4); }); T.rond(S, pt[0], pt[1], 8, C.ocre, '#fff');
      var s = dot(pt, ns), t = dot(pt, nt), u = dot(pt, nu), k = s > 0 && t < 0 && u < 0 ? 0 : t > 0 && s < 0 && u < 0 ? 1 : u > 0 && s < 0 && t < 0 ? 2 : -1, f = 2 * (t * t + u * u) / (s * s);
      T.effacer(P); if (k < 0) { L[0].texte('aucune expérience'); L[1].texte(''); info.innerHTML = '<span class="sym"><i>s</i></span> = <b>' + nf(s, 2) + '</b>, <span class="sym"><i>t</i></span> = <b>' + nf(t, 2) + '</b>, <span class="sym"><i>u</i></span> = <b>' + nf(u, 2) + '</b>. La formule vaut ' + nf(f, 1) + ', mais aucun angle ne correspond.'; return; }
      var E = [s, t, u][k], tr = [t, s, s][k], c = 1 + 2 * tr / E, si = Math.sqrt(Math.max(0, 1 - c * c)), n = [['<span class="sym"><i>e</i>⁻</span> + <span class="sym"><i>e</i>⁺</span>', '<span class="sym"><i>μ</i>⁻</span> + <span class="sym"><i>μ</i>⁺</span>'], ['<span class="sym"><i>e</i>⁻</span> + <span class="sym"><i>μ</i>⁻</span>', '<span class="sym"><i>e</i>⁻</span> + <span class="sym"><i>μ</i>⁻</span>'], ['<span class="sym"><i>e</i>⁻</span> + <span class="sym"><i>μ</i>⁺</span>', '<span class="sym"><i>e</i>⁻</span> + <span class="sym"><i>μ</i>⁺</span>']][k]; L[0].texte(n[0] + ' →'); L[1].texte('→ ' + n[1]);
      T.fleche(P, -1.1, 0, -0.12, 0, C.bleu, 3, 10); T.fleche(P, 1.1, 0, 0.12, 0, C.bleu, 3, 10); T.fleche(P, 0, 0, 0.95 * c, 0.95 * si, C.rose, 3, 10); T.fleche(P, 0, 0, -0.95 * c, -0.95 * si, C.rose, 3, 10); T.rond(P, 0, 0, 5, C.encre);
      info.innerHTML = (k ? 'Une <b>collision</b>' : 'Une <b>annihilation</b>') + ', angle <b>' + nf(Math.acos(D.clamp(c, -1, 1)) * 180 / Math.PI, 0) + '°</b>. La formule vaut <b>' + (f > 9999 ? 'plus de 10 000' : nf(f, f < 10 ? 2 : 0)) + '</b>.';
    }
    T.glisser(S, function () { return true; }, function (x, y) { pt = [D.clamp(x, -0.96, 0.96), D.clamp(y, -0.9, 0.9)]; dessiner(); }); dessiner(); T.suivre([S, P], dessiner);
  }
  T.poser({ 'tq-rutherford': Rutherford, 'tq-forme': Forme, 'tq-compton': Compton, 'tq-mandelstam': Mandelstam });
})();
