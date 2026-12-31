/* Chute libre et paraboles (physique/meca/paraboles) : les figures à plat.
   À charger après dynsys.js, tqc/commun.js et meca/outils.js. La gerbe en 3D est dans paraboles3d.js.
   Conteneurs remplis par ce script :
     pa-cible    viser une pomme qui se décroche au moment du tir       pa-cercle   un cercle qui grandit et qui tombe
     pa-roue     gouttes lâchées par une roue qui tourne                pa-foyer    foyers, directrice commune et parabole de sûreté
     pa-pli      la parabole par pliage                                 pa-viser    deux tirs pour une même cible (à déplacer)
     pa-portee   portée depuis une hauteur, et triangle des vitesses
   Unités : mètres et secondes, g = 9,81 m/s². Partout, h = v0²/2g est la hauteur d'un tir vertical. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, M = window.Meca;
  if (!D || !T || !M) return;
  var TAU = 2 * Math.PI, RAD = Math.PI / 180, G = 9.81, nf = D.nf, txt = M.txt, fl = M.fl, lecture = M.lecture, disque = M.disque, repere = M.repere;
  var ROSE = '#D6335A', BLEU = '#2F7FC2', NUIT = '#0B4F7C', OR = '#D9A400', VERT = '#0B8F6A', ENC = '#334155', DOUX = '#64748B', VIOLET = '#7A4FC0', GRIS = '#94A3B8';
  function petit(host) { return host.clientWidth < 480; }
  function info(p, h) { if (p.innerHTML !== h) p.innerHTML = h; }
  function sol(S, y) { var g = S.ctx; g.fillStyle = '#C7DDDC'; g.fillRect(0, S.py(y || 0), S.W, 4); }
  function point(S, x, y, r, c) { var g = S.ctx; g.fillStyle = c; g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.arc(S.px(x), S.py(y), r, 0, TAU); g.fill(); g.stroke(); }
  function bille(S, x, y, r, c) { var q = c === ROSE ? ['#FFD3DE', '#E8597C', '#B32048'] : ['#D3E8F8', '#5FA3D8', '#22669F']; disque(S.ctx, S.px(x), S.py(y), r, q[0], q[1], q[2]); }
  /* trajectoire partie de (x0, y0) avec la vitesse (a, b), de t0 à t1 */
  function vol(S, x0, y0, a, b, t0, t1, c, e, tir) { var g = S.ctx, n = 60, i, t; g.strokeStyle = c; g.lineWidth = e; g.setLineDash(tir || []); g.beginPath(); for (i = 0; i <= n; i++) { t = t0 + (t1 - t0) * i / n; var X = S.px(x0 + a * t), Y = S.py(y0 + b * t - G * t * t / 2); if (i) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke(); g.setLineDash([]); }
  function cercle(S, x, y, r, c, e, tir) { var g = S.ctx; g.strokeStyle = c; g.lineWidth = e; g.setLineDash(tir || []); g.beginPath(); g.arc(S.px(x), S.py(y), Math.max(0, r * (S.px(1) - S.px(0))), 0, TAU); g.stroke(); g.setLineDash([]); }

  /* ---------------------------------------------------------------- la pomme et la flèche */
  function cible(host) {
    var S = repere(host, petit(host) ? 0.82 : 0.56, -0.7, 10.6, -0.5, 'Une balle tirée droit vers une pomme qui se décroche au même instant : elle la touche toujours.', 680), v = 13, t = 0, PX = 8.6, PY = 4.9, arret = 0, suit = false;
    function dessin() {
      T.effacer(S); var g = S.ctx, X = S.px, Y = S.py, k = X(1) - X(0), L = Math.hypot(PX, PY), a = v * PX / L, b = v * PY / L, tc = PX / a, q = Math.min(t, tc), ch = G * q * q / 2, i, d = suit ? ch : 0;
      sol(S, d);
      /* l'arbre : une branche et des feuilles */
      var y0 = suit ? d : 0; g.strokeStyle = '#8B6B4A'; g.lineCap = 'round'; g.lineWidth = 0.32 * k; g.beginPath(); g.moveTo(X(10), Y(y0)); g.quadraticCurveTo(X(9.75), Y(3 + y0), X(9.95), Y(5.6 + y0)); g.stroke(); g.lineWidth = 0.13 * k; g.beginPath(); g.moveTo(X(9.85), Y(4.9 + y0)); g.quadraticCurveTo(X(9.2), Y(5.6 + y0), X(PX), Y(PY + 0.42 + y0)); g.stroke(); g.lineCap = 'butt';
      g.fillStyle = '#7DB59C'; [[10, 5.7, 0.75], [9.35, 5.75, 0.55], [8.75, 5.6, 0.36], [10.4, 5.1, 0.5]].forEach(function (c) { g.beginPath(); g.arc(X(c[0]), Y(c[1] + y0), c[2] * k, 0, TAU); g.fill(); });
      T.trait(S, 0, 0, PX, PY, GRIS, 1.5, [6, 5]);
      if (!suit) { vol(S, 0, 0, a, b, 0, q, ROSE, 2.6); for (i = 1; i <= 4; i++) { var ti = i * tc / 5; if (ti < q) { fl(g, X(a * ti), Y(b * ti), X(a * ti), Y(b * ti - G * ti * ti / 2), BLEU, 2, 8); fl(g, X(PX), Y(PY), X(PX), Y(PY - G * ti * ti / 2), BLEU, 2, 8); } } }
      else T.trait(S, 0, 0, a * q, b * q, ROSE, 2.6);
      var yb = b * q - (suit ? 0 : ch), yp = PY - (suit ? 0 : ch), r = 0.21 * k;
      disque(g, X(PX), Y(yp), r * 1.15, '#FFD9C2', '#E0573E', '#A52A1C'); g.strokeStyle = '#6B4A2B'; g.lineWidth = 2; g.beginPath(); g.moveTo(X(PX), Y(yp) - r); g.lineTo(X(PX) + 3, Y(yp) - r * 1.8); g.stroke();
      bille(S, a * q, yb, r * 0.85, BLEU); if (t >= tc) { g.strokeStyle = OR; g.lineWidth = 3; for (i = 0; i < 8; i++) { var w = i * TAU / 8 + 0.3; g.beginPath(); g.moveTo(X(PX) + Math.cos(w) * r * 1.6, Y(yp) + Math.sin(w) * r * 1.6); g.lineTo(X(PX) + Math.cos(w) * r * 2.4, Y(yp) + Math.sin(w) * r * 2.4); g.stroke(); } }
      if (t === 0 || q < 0.12) { fl(g, X(0), Y(0), X(PX / L * 1.6), Y(PY / L * 1.6), NUIT, 4, 13); }
      lire([nf(q, 2) + '&nbsp;s', nf(ch, 2) + '&nbsp;m', nf(ch, 2) + '&nbsp;m']); info(p, TX[suit ? 1 : 0]);
    }
    var TX = ['Sans pesanteur, la balle suivrait la ligne en tirets. Elle tombe sous cette ligne d\'<b>autant que la pomme</b>.', 'Vus par un observateur qui <b>tombe avec eux</b>&nbsp;: la pomme ne bouge plus, et la balle va tout droit.'];
    var lire = lecture(host, ['temps', 'chute de la balle', 'chute de la pomme']), p = T.infos(host, TX), ctl = T.commandes(host), gr = T.grille(ctl), b1 = T.boutons(ctl), b2 = T.boutons(ctl);
    D.slider(gr, 'vitesse de la balle', 10, 20, 1, v, function (z) { return z + ' m/s'; }, function (z) { v = z; lancer(); });
    T.choix(b1, [['s', 'Vu du sol'], ['c', 'Vu en tombant']], 's', function (z) { suit = z === 'c'; lancer(); });
    function lancer() { t = T.calme ? 0.55 : 0; arret = 0; dessin(); }
    var an = T.animer(host, function (dt) { var tc = Math.hypot(PX, PY) / v; if (t === 0 && arret < 0.7) { arret += dt; dessin(); return; } if (t >= tc) { if ((arret += dt) > 2.7) lancer(); else dessin(); return; } t += dt * 0.32; dessin(); }, b2);
    D.bouton(b2, '↺ Tirer', function () { lancer(); an.marche(true); }); T.suivre(S, dessin); lancer();
  }

  /* ---------------------------------------------------------------- un cercle qui grandit et qui tombe */
  function cercleFig(host) {
    var S = repere(host, petit(host) ? 1 : 0.68, -5.6, 5.6, -4.9, 'Tous les projectiles sont à chaque instant sur un cercle qui grandit en tombant. Ces cercles restent sous la parabole de sûreté.', 620), V = 7, h = V * V / 2 / G, t = 0, suit = false, arret = 0, FIN = 1.35;
    function dessin() {
      T.effacer(S); var g = S.ctx, i, n = 28, yc = -G * t * t / 2, d = suit ? -yc : 0, s, x;
      if (!suit) { var g1 = g.createLinearGradient(0, S.py(h), 0, S.H); g1.addColorStop(0, 'rgba(214,51,90,0.10)'); g1.addColorStop(1, 'rgba(214,51,90,0.02)'); g.fillStyle = g1; g.beginPath(); for (i = 0; i <= 60; i++) { x = -5.6 + 11.2 * i / 60; g.lineTo(S.px(x), S.py(h - x * x / 4 / h)); } g.lineTo(S.W, S.H); g.lineTo(0, S.H); g.fill();
        T.trace(S, function (z) { return h - z * z / 4 / h; }, -5.6, 5.6, 80, ROSE, 2.6); for (s = 0.1; s < t; s += 0.1) cercle(S, 0, -G * s * s / 2, V * s, 'rgba(47,127,194,0.35)', 1.2); }
      T.trait(S, -5.6, d, 5.6, d, '#A9C4C2', 3); cercle(S, 0, yc + d, V * t, BLEU, 2.4);
      for (i = 0; i < n; i++) { var a = i * TAU / n, X = V * t * Math.cos(a), Y = V * t * Math.sin(a) + yc + d; T.trait(S, 0, yc + d, X, Y, 'rgba(217,164,0,0.45)', 1); if (!suit) vol(S, 0, 0, V * Math.cos(a), V * Math.sin(a), 0, t, 'rgba(100,116,139,0.28)', 1); }
      for (i = 0; i < n; i++) { a = i * TAU / n; bille(S, V * t * Math.cos(a), V * t * Math.sin(a) + yc + d, 5, BLEU); }
      point(S, 0, yc + d, 6, OR); if (!suit) txt(g, 'parabole de sûreté', S.px(petit(host) ? 3.4 : 3.6), S.py(h + 0.05), ROSE, 13);
      lire([nf(t, 2) + '&nbsp;s', nf(V * t, 1) + '&nbsp;m', nf(-yc, 1) + '&nbsp;m']); info(p, TX[suit ? 1 : 0]);
    }
    var TX = ['Le centre doré <b>tombe</b> comme une pierre, pendant que le cercle <b>grandit</b>.', 'En tombant avec le centre, on ne voit plus qu\'une chose&nbsp;: un cercle qui <b>grandit</b> à vitesse constante.'];
    var lire = lecture(host, ['temps', 'rayon du cercle', 'chute du centre']), p = T.infos(host, TX), ctl = T.commandes(host), b1 = T.boutons(ctl), b2 = T.boutons(ctl);
    T.choix(b1, [['s', 'Vu du sol'], ['c', 'Vu en tombant']], 's', function (z) { suit = z === 'c'; lancer(); });
    function lancer() { t = T.calme ? 0.7 : 0; arret = 0; dessin(); }
    var an = T.animer(host, function (dt) { if (t >= (suit ? 0.62 : FIN)) { if ((arret += dt) > 2) lancer(); else dessin(); return; } t += dt * 0.28; dessin(); }, b2);
    D.bouton(b2, '↺ Relancer', function () { lancer(); an.marche(true); }); T.suivre(S, dessin); lancer();
  }

  /* ---------------------------------------------------------------- la roue mouillée : r² = R² + V²t² */
  function roue(host) {
    var S = repere(host, petit(host) ? 0.96 : 0.66, -2, 2, -1.62, 'Une roue mouillée tourne et projette des gouttes dans toutes les directions. Les gouttes forment un cercle qui grandit en tombant.', 600), R = 0.33, V = 3.6, t = 0, arret = 0, N = 60, FIN = 0.75;
    function dessin() {
      T.effacer(S); var g = S.ctx, k = S.px(1) - S.px(0), i, y0 = V * V / 2 / G + G * R * R / 2 / V / V, yc = -G * t * t / 2, a;
      T.trace(S, function (x) { return y0 - G * x * x / 2 / V / V; }, -2, 2, 80, ROSE, 2.6);
      for (i = 0; i < N; i++) { a = i * TAU / N; vol(S, R * Math.cos(a), R * Math.sin(a), -V * Math.sin(a), V * Math.cos(a), 0, t, 'rgba(47,127,194,0.28)', 1); }
      if (t > 0) cercle(S, 0, yc, Math.hypot(R, V * t), 'rgba(217,164,0,0.8)', 1.6, [5, 4]);
      g.lineWidth = 0.055 * k; g.strokeStyle = '#475569'; g.beginPath(); g.arc(S.px(0), S.py(0), R * k - 0.03 * k, 0, TAU); g.stroke(); g.lineWidth = 1.6; g.strokeStyle = GRIS; for (i = 0; i < 12; i++) { a = i * TAU / 12 + V / R * t; g.beginPath(); g.moveTo(S.px(0), S.py(0)); g.lineTo(S.px(0.29 * Math.cos(a)), S.py(0.29 * Math.sin(a))); g.stroke(); } point(S, 0, 0, 5, '#475569');
      for (i = 0; i < N; i++) { a = i * TAU / N; g.fillStyle = BLEU; g.beginPath(); g.arc(S.px(R * Math.cos(a) - V * Math.sin(a) * t), S.py(R * Math.sin(a) + V * Math.cos(a) * t + yc), 3.4, 0, TAU); g.fill(); }
      if (t > 0.02) point(S, 0, yc, 5, OR);
      lire([nf(y0, 2) + '&nbsp;m', nf(V / R / TAU, 1) + '&nbsp;tour' + (V / R / TAU >= 2 ? 's' : '') + '/s', nf(Math.hypot(R, V * t), 2) + '&nbsp;m']);
    }
    var lire = lecture(host, ['hauteur maximale', 'la roue fait', 'rayon du cercle']), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'vitesse du bord de la roue', 2.4, 4.4, 0.2, V, function (z) { return nf(z, 1) + ' m/s'; }, function (z) { V = z; lancer(); });
    function lancer() { t = T.calme ? 0.35 : 0; arret = 0; dessin(); }
    var an = T.animer(host, function (dt) { if (t === 0 && arret < 0.6) { arret += dt; dessin(); return; } if (t >= FIN) { if ((arret += dt) > 2.4) lancer(); else dessin(); return; } t += dt * 0.17; dessin(); }, b);
    D.bouton(b, '↺ Relancer', function () { lancer(); an.marche(true); }); T.suivre(S, dessin); lancer();
  }

  /* ---------------------------------------------------------------- foyers et directrice ; unité : h */
  function foyer(host) {
    var S = repere(host, petit(host) ? 1.12 : 0.74, petit(host) ? -1.35 : -1.6, petit(host) ? 2.35 : 2.75, petit(host) ? -1.35 : -0.75, 'Toutes les trajectoires ont la même directrice, et leurs foyers sont sur un cercle. La somme de deux longueurs ne dépasse jamais celle de la parabole de sûreté.', 640), al = 60, u = 0.35;
    function dessin() {
      T.effacer(S); var g = S.ctx, X = S.px, Y = S.py, a = al * RAD, k, x0 = S.r[0], x1 = S.r[1];
      var fx = Math.sin(2 * a), fy = -Math.cos(2 * a), xm = 2 * Math.sin(2 * a), xs = Math.tan(a) > 1e-6 ? 2 / Math.tan(a) : 9;   // foyer ; xs : contact avec l'enveloppe
      function y(x) { return -x * x / (4 * Math.cos(a) * Math.cos(a)) + Math.tan(a) * x; }
      [15, 30, 45, 60, 75].forEach(function (b) { b *= RAD; T.trace(S, function (x) { return -x * x / (4 * Math.cos(b) * Math.cos(b)) + Math.tan(b) * x; }, 0, Math.min(x1, 2 * Math.sin(2 * b) + 0.5), 60, 'rgba(100,116,139,0.25)', 1.2); });
      T.trace(S, function (x) { return 1 - x * x / 4; }, x0, x1, 80, ROSE, 2.4); cercle(S, 0, 0, 1, 'rgba(217,164,0,0.9)', 1.5, [4, 4]);
      T.trait(S, x0, 1, x1, 1, VERT, 1.8); T.trait(S, x0, 2, x1, 2, VERT, 1.2, [6, 5]);
      var xM = Math.min(x1 - 0.12, xs * u / 0.8, 40), yM = y(xM); if (yM < S.r[2] + 0.1) { xM = Math.min(xM, xm + 0.25); yM = y(xM); }
      T.trace(S, y, 0, Math.min(x1, Math.max(xM, xm) + 0.4), 80, BLEU, 2.8);
      T.trait(S, 0, 0, fx, fy, OR, 3); T.trait(S, fx, fy, xM, yM, VIOLET, 3); T.trait(S, xM, yM, xM, 1, VIOLET, 3, [2, 3]); T.trait(S, xM, 1, xM, 2, OR, 3, [2, 3]); T.trait(S, 0, 0, xM, yM, ENC, 1.6);
      point(S, 0, 0, 5, ENC); point(S, fx, fy, 6, OR); point(S, xM, yM, 6, BLEU); point(S, xM, 1, 4, VERT); point(S, xM, 2, 4, VERT);
      txt(g, 'O', X(0) - 13, Y(0) + 8, ENC, 14); txt(g, 'F', X(fx) + (fx > 0.9 ? 14 : -2), Y(fy) + (fy < 0 ? 17 : -14), '#8A6700', 14); txt(g, 'M', X(xM) + 14, Y(yM) + 11, BLEU, 14); txt(g, 'H', X(xM) + 13, Y(1) - 11, VERT, 14); txt(g, 'K', X(xM) + 13, Y(2) + 12, VERT, 14);
      var MO = Math.hypot(xM, yM), LL = 2 - yM; lire([nf(MO, 2) + '&nbsp;<i>h</i>', nf(LL, 2) + '&nbsp;<i>h</i>', LL - MO < 0.004 ? 'M la touche' : 'M est en dessous']);
    }
    var lire = lecture(host, ['longueur OM', 'détour OF + FM', 'parabole de sûreté']), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'angle du tir', 25, 80, 1, al, function (z) { return z + '°'; }, function (z) { al = z; dessin(); });
    var cu = D.slider(gr, 'position de M', 0.05, 1, 0.01, u, function (z) { return nf(100 * z, 0) + ' %'; }, function (z) { u = z; dessin(); });
    D.bouton(b, 'Aligner O, F et M', function () { if (al < 48) { al = 60; ca.set(60); } u = 0.8; cu.set(0.8); dessin(); });
    var ca = { set: function (z) { var i = gr.querySelector('input'); i.value = z; i.dispatchEvent(new Event('input', { bubbles: true })); } };
    T.suivre(S, dessin); dessin();
  }

  /* ---------------------------------------------------------------- le pliage : foyer (0, 1), bord de la feuille y = 0 */
  function pli(host) {
    var S = repere(host, petit(host) ? 0.88 : 0.6, -3.6, 3.6, -0.5, 'Chaque pli qui amène le bord de la feuille sur le foyer est une tangente à la parabole.', 600), x = 1.6, plis = [], auto = true, t = 0;
    function ligne(a) { return function (z) { return (a * z - (a * a - 1) / 2); }; }                                       // médiatrice de (0, 1) et (a, 0)
    function dessin() {
      T.effacer(S); var g = S.ctx, X = S.px, Y = S.py, top = S.r[3] - 0.12, i, a = x, f = ligne(a);
      g.fillStyle = '#FFF9EA'; g.strokeStyle = '#E2D3A8'; g.lineWidth = 1.5; g.shadowColor = 'rgba(80,60,10,0.18)'; g.shadowBlur = 12; g.shadowOffsetY = 4; g.fillRect(X(-3.4), Y(top), X(3.4) - X(-3.4), Y(0) - Y(top)); g.shadowColor = 'transparent'; g.shadowBlur = 0; g.shadowOffsetY = 0; g.strokeRect(X(-3.4), Y(top), X(3.4) - X(-3.4), Y(0) - Y(top));
      g.save(); g.beginPath(); g.rect(X(-3.4), Y(top), X(3.4) - X(-3.4), Y(0) - Y(top)); g.clip();
      plis.forEach(function (p) { var q = ligne(p); T.trait(S, -4, q(-4), 4, q(4), 'rgba(122,79,192,0.33)', 1.2); });
      /* le rabat : la partie de la feuille sous le pli, repliée */
      var coin = [[-3.4, 0], [3.4, 0], [3.4, top], [-3.4, top]], poly = [], n = 4; for (i = 0; i < n; i++) { var A = coin[i], B = coin[(i + 1) % n], da = A[1] - f(A[0]), db = B[1] - f(B[0]); if (da < 0) poly.push(A); if (da * db < 0) { var s = da / (da - db); poly.push([A[0] + s * (B[0] - A[0]), A[1] + s * (B[1] - A[1])]); } }
      var N = 1 + a * a; poly = poly.map(function (P) { var d = (P[1] - f(P[0])) / N; return [P[0] + 2 * a * d, P[1] - 2 * d]; }); if (poly.length > 2) { g.fillStyle = 'rgba(244,222,160,0.72)'; g.strokeStyle = '#CFB66E'; g.beginPath(); poly.forEach(function (P, j) { if (j) g.lineTo(X(P[0]), Y(P[1])); else g.moveTo(X(P[0]), Y(P[1])); }); g.closePath(); g.fill(); g.stroke(); }
      T.trait(S, -4, f(-4), 4, f(4), VIOLET, 2.6); if (plis.length > 8) T.trace(S, function (z) { return (z * z + 1) / 2; }, -3.4, 3.4, 80, ROSE, 2.6);
      g.restore(); var m = (a * a + 1) / 2; if (m < top) { T.trait(S, a, 0, a, m, BLEU, 1.6, [4, 4]); T.trait(S, 0, 1, a, m, BLEU, 1.6, [4, 4]); point(S, a, m, 5.5, ROSE); txt(g, 'M', X(a) + (a > 0 ? 15 : -15), Y(m), ROSE, 14); }
      point(S, 0, 1, 6, OR); txt(g, 'F', X(0) + (a > 0 ? -14 : 14), Y(1), '#8A6700', 14); point(S, a, 0, 5.5, VERT); txt(g, 'H', X(a) + (a > 0 ? 14 : -14), Y(0) + 9, VERT, 14);
    }
    function noter() { if (plis.every(function (p) { return Math.abs(p - x) > 0.12; })) plis.push(x); }
    var ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl), cu = D.slider(gr, 'point H du bord amené sur F', -2.4, 2.4, 0.05, x, function (z) { return nf(z, 1); }, function (z) { x = z; an.marche(false); noter(); dessin(); });
    var an = T.animer(host, function (dt) { t += dt; x = 2.4 * Math.sin(t * 0.55); noter(); cu.set(Math.round(x * 20) / 20); dessin(); }, b); D.bouton(b, 'Feuille neuve', function () { plis = []; dessin(); });
    if (T.calme) for (var i = -12; i <= 12; i++) plis.push(i / 5); T.suivre(S, dessin); dessin();
  }

  /* ---------------------------------------------------------------- deux tirs pour une cible ; v0 = 14 m/s, h = 10 m */
  function viser(host) {
    var S = repere(host, petit(host) ? 0.76 : 0.52, -2.4, 23.4, -1.3, 'Une cible à déplacer : deux tirs l\'atteignent si elle est sous la parabole de sûreté, un seul si elle est dessus, aucun au-delà.', 700), V2 = 2 * G * 10, V = Math.sqrt(V2), c = [12, 3.5], t = 0;
    function dessin() {
      T.effacer(S); var g = S.ctx, X = S.px, Y = S.py, x = c[0], y = c[1], A = G * x * x / 2 / V2, d = x * x - 4 * A * (A + y), bi = (Math.atan2(y, x) + Math.PI / 2) / 2, i, tirs = [];
      g.fillStyle = 'rgba(214,51,90,0.06)'; g.beginPath(); for (i = 0; i <= 60; i++) { var z = -2.4 + 25.8 * i / 60; g.lineTo(X(z), Y(10 - z * z / 40)); } g.lineTo(S.W, S.H); g.lineTo(0, S.H); g.fill(); T.trace(S, function (q) { return 10 - q * q / 40; }, -2.4, 23.4, 80, ROSE, 2.4); g.fillStyle = '#fff'; g.fillRect(0, Y(0) + 3, S.W, S.H); sol(S, 0);
      if (Math.abs(d) < 0.02 * x * x) tirs = [Math.atan(V2 / G / x)]; else if (d > 0) tirs = [Math.atan((x + Math.sqrt(d)) / 2 / A), Math.atan((x - Math.sqrt(d)) / 2 / A)];
      var l = 6.4; T.trait(S, 0, 0, l * Math.cos(bi), l * Math.sin(bi), VIOLET, 1.8, [6, 5]); T.trait(S, 0, 0, x, y, GRIS, 1.4, [3, 4]); T.trait(S, 0, 0, 0, 6, GRIS, 1.4, [3, 4]);
      tirs.forEach(function (a, j) { var co = tirs.length === 1 ? VERT : j ? BLEU : OR, T1 = x / V / Math.cos(a), vx = V * Math.cos(a), vy = V * Math.sin(a), q = (t % 1.25) / 1.25 * T1; vol(S, 0, 0, vx, vy, 0, T1, co, 2.8); fl(g, X(0), Y(0), X(4.2 * Math.cos(a)), Y(4.2 * Math.sin(a)), co, 4, 12); point(S, vx * q, vy * q - G * q * q / 2, 6, co); });
      point(S, 0, 0, 5, ENC); g.strokeStyle = ROSE; g.lineWidth = 2.5; [5, 10].forEach(function (r) { g.beginPath(); g.arc(X(x), Y(y), r, 0, TAU); g.stroke(); }); txt(g, 'cible', X(x), Y(y) - 21, ROSE, 13);
      lire([tirs.length ? (tirs.length === 1 ? nf(tirs[0] / RAD, 0) + '°' : nf(tirs[1] / RAD, 0) + '° ou ' + nf(tirs[0] / RAD, 0) + '°') : 'hors d\'atteinte', nf(bi / RAD, 0) + '°', nf(V, 0) + '&nbsp;m/s']);
      info(p, TX[tirs.length === 2 ? 0 : tirs.length ? 1 : 2]);
    }
    var TX = ['Deux tirs possibles, l\'un tendu, l\'autre en cloche, à <b>égale distance</b> de la bissectrice violette.', 'Sur la parabole de sûreté, les deux tirs n\'en font plus qu\'<b>un</b>&nbsp;: il suit la bissectrice.', 'La cible est <b>au-dessus</b> de la parabole de sûreté&nbsp;: aucun angle ne convient.'];
    var lire = lecture(host, ['angle du tir', 'bissectrice', 'vitesse du tir']), p = T.infos(host, TX), ctl = T.commandes(host), b = T.boutons(ctl);
    function va(x, y) { c = [D.clamp(x, 1.5, 22.5), D.clamp(y, 0, S.r[3] - 1.4)]; dessin(); }
    T.glisser(S, function (x, y) { va(x, y); }, va);
    D.bouton(b, 'Cible au sol', function () { va(15, 0); }); D.bouton(b, 'Cible en limite', function () { va(14, 10 - 196 / 40); }); D.bouton(b, 'Cible trop loin', function () { va(19, 5); });
    T.animer(host, function (dt) { t += dt * 0.8; dessin(); }, b); T.suivre(S, dessin); dessin();
  }

  /* ---------------------------------------------------------------- la portée et le triangle des vitesses */
  function portee(host) {
    var et = petit(host), S = T.cadre(host, et ? 1.3 : 0.52, [0, 1, 0, 1], 'Tir depuis une hauteur : la trajectoire, et le triangle formé par la vitesse de départ, la vitesse d\'arrivée et la vitesse prise en tombant.', 720), V = 10, H = 2, al = 60;
    function calc(a) { var vx = V * Math.cos(a), vy = V * Math.sin(a), tv = (vy + Math.sqrt(vy * vy + 2 * G * H)) / G; return { vx: vx, vy: vy, t: tv, x: vx * tv, wy: vy - G * tv }; }
    function dessin() {
      T.effacer(S); var g = S.ctx, W = S.W, HH = S.H, q = calc(al * RAD), VP = Math.sqrt(V * V + 2 * G * H), am = Math.atan(V / VP), best = calc(am), i, t;
      /* à gauche (ou en haut) : la trajectoire */
      var w1 = et ? W : W * 0.6, h1 = et ? HH * 0.44 : HH, xm = Math.max(best.x * 1.06, 4), k = Math.min((w1 - 50) / (xm + 1), (h1 - 34) / (H + V * V / 2 / G + 0.4)), X = function (x) { return 26 + x * k; }, Y = function (y) { return h1 - 24 - y * k; };
      g.fillStyle = '#C7DDDC'; g.fillRect(0, Y(0), w1 - 10, 4); g.fillStyle = '#E2D3A8'; g.fillRect(0, Y(H), 32, H * k); g.fillStyle = '#C2AD74'; g.fillRect(0, Y(H), 32, 3);
      function traj(r, c, e, tir) { g.strokeStyle = c; g.lineWidth = e; g.setLineDash(tir || []); g.beginPath(); for (i = 0; i <= 60; i++) { t = r.t * i / 60; g.lineTo(X(r.vx * t), Y(H + r.vy * t - G * t * t / 2)); } g.stroke(); g.setLineDash([]); }
      traj(best, 'rgba(11,143,106,0.55)', 2, [6, 5]); traj(q, ENC, 2.8); var e = 5;
      fl(g, X(0), Y(H), X(0) + q.vx * e, Y(H) - q.vy * e, BLEU, 4, 12); fl(g, X(q.x) - q.vx * e, Y(0) + q.wy * e, X(q.x), Y(0), ROSE, 4, 12);
      g.fillStyle = ENC; g.beginPath(); g.arc(X(0), Y(H), 6, 0, TAU); g.fill(); txt(g, nf(q.x, 1) + ' m', X(q.x / 2), Y(0) + 14, ENC, 13);
      /* à droite (ou en bas) : le triangle */
      var bx = et ? W * 0.24 : W * 0.68, bw = (et ? W * 0.6 : W * 0.3), y0 = et ? HH * 0.48 : 14, bh = HH - y0 - 14, u = Math.min(bw / (V * 1.02), bh / (V + VP)), oy = y0 + V * u + 4;
      var P = [bx, oy], A = [bx + q.vx * u, oy - q.vy * u], B = [bx + q.vx * u, oy - q.wy * u]; g.strokeStyle = 'rgba(47,127,194,0.3)'; g.lineWidth = 1.2; g.setLineDash([3, 4]); g.beginPath(); g.arc(bx, oy, V * u, -Math.PI / 2, 0); g.stroke(); g.strokeStyle = 'rgba(214,51,90,0.3)'; g.beginPath(); g.arc(bx, oy, VP * u, 0, Math.PI / 2); g.stroke(); g.setLineDash([]);
      g.fillStyle = 'rgba(217,164,0,0.28)'; g.beginPath(); g.moveTo(P[0], P[1]); g.lineTo(A[0], A[1]); g.lineTo(B[0], B[1]); g.closePath(); g.fill();
      fl(g, A[0], A[1], B[0], B[1], OR, 3.4, 12); fl(g, P[0], P[1], A[0], A[1], BLEU, 4, 12); fl(g, P[0], P[1], B[0], B[1], ROSE, 4, 12);
      var a1 = al * RAD, a2 = Math.atan2(q.wy, q.vx), ph = (a1 - a2) / RAD, dr = Math.abs(ph - 90) < 1.2, r = 20; g.strokeStyle = dr ? VERT : ENC; g.lineWidth = 2; g.beginPath(); if (dr) { g.moveTo(P[0] + r * Math.cos(a1), P[1] - r * Math.sin(a1)); g.lineTo(P[0] + r * (Math.cos(a1) + Math.cos(a2)), P[1] - r * (Math.sin(a1) + Math.sin(a2))); g.lineTo(P[0] + r * Math.cos(a2), P[1] - r * Math.sin(a2)); } else g.arc(P[0], P[1], r, -a1, -a2); g.stroke();
      txt(g, 'départ', P[0] + (A[0] - P[0]) * 0.5 - 12, P[1] + (A[1] - P[1]) * 0.55 - 6, BLEU, 13, '#fff', 'right'); txt(g, 'arrivée', P[0] + (B[0] - P[0]) * 0.5 - 12, P[1] + (B[1] - P[1]) * 0.55 + 6, ROSE, 13, '#fff', 'right'); txt(g, 'chute', B[0] + 8, (A[1] + B[1]) / 2, '#8A6700', 13, '#fff', 'left');
      lire([nf(q.x, 2) + '&nbsp;m', nf(best.x, 2) + '&nbsp;m', nf(ph, 0) + '°', nf(q.t, 2) + '&nbsp;s']);
    }
    var lire = lecture(host, ['portée', 'portée maximale', 'angle départ-arrivée', 'durée du vol']), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    var cu = D.slider(gr, 'angle du tir', 0, 85, 1, al, function (z) { return nf(z, 0) + '°'; }, function (z) { al = z; dessin(); });
    D.slider(gr, 'hauteur de départ', 0, 10, 0.5, H, function (z) { return nf(z, 1) + ' m'; }, function (z) { H = z; dessin(); });
    D.bouton(b, 'Meilleur angle', function () { al = Math.atan(V / Math.sqrt(V * V + 2 * G * H)) / RAD; cu.set(Math.round(al)); al = Math.atan(V / Math.sqrt(V * V + 2 * G * H)) / RAD; dessin(); });
    T.suivre(S, dessin); dessin();
  }

  T.poser({ 'pa-cible': cible, 'pa-cercle': cercleFig, 'pa-roue': roue, 'pa-foyer': foyer, 'pa-pli': pli, 'pa-viser': viser, 'pa-portee': portee });
})();
