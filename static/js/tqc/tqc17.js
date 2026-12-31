/* TQC, partie 17 : constante de couplage forte (tq-couleur), corde entre quarks (tq-corde), angle de Weinberg (tq-vallee),
   neutrinos atmosphériques (tq-neutrino), lumière dans une boîte (tq-boite). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  function Couleur(host) {
    var n = 5, glu = true, S = T.cadre(host, 0.52, [-1.35, 3.1, -0.12, 1.08], 'Intensité de la force forte selon l\'énergie.', 600), info = T.infos(host, ['11 − ⅔ × 00 = <b>−0,0</b>. La force <b>faiblit de loin</b>, comme en électromagnétisme : pas de protons.', '11 − ⅔ × 0 = <b>00,0</b>. La force <b>faiblit de près</b> ; dans la zone rose, elle emprisonne les quarks.']), ctl = T.commandes(host);
    [[-1, '0,1 GeV'], [0, '1 GeV'], [1, '10 GeV'], [2, '100 GeV'], [3, '1 TeV']].forEach(function (a) { T.etq(S, a[1], a[0] > 2 ? 3.08 : a[0], -0.06, a[0] > 2 ? 'e' : 'c', C.doux); });
    T.etq(S, 'intensité <span class="sym"><i>α</i><sub><i>s</i></sub></span>', -1.28, 1.03, 's', C.doux); T.etq(S, '← de loin', -0.62, 0.93, 'c', C.gris); T.etq(S, 'de près →', 2.6, 0.93, 'c', C.gris);
    function b() { return (glu ? 11 : 0) - 2 * n / 3; }
    function al(x) { var i = 1 / 0.118 + b() / TAU * Math.LN10 * (x - Math.log(91.2) / Math.LN10); return i > 0 ? 1 / i : NaN; }
    function dessiner() {
      T.effacer(S); [0, 0.25, 0.5, 0.75, 1].forEach(function (y) { T.trait(S, -1.35, y, 3.1, y, y ? C.pale : C.gris, 1); }); [-1, 0, 1, 2, 3].forEach(function (x) { T.trait(S, x, 0, x, 1, C.pale, 1); });
      var xs = [], ys = [], B = b(), mur = null; for (var i = 0; i <= 400; i++) { var x = -1.3 + 4.4 * i / 400, a = al(x); if (a > 0 && a < 1) { xs.push(x); ys.push(a); } }
      if (B > 0 && xs.length && xs[0] > -1.29) mur = xs[0];
      if (mur !== null) { S.ctx.fillStyle = 'rgba(151,14,83,.10)'; S.ctx.fillRect(S.px(-1.35), S.py(1), S.px(mur) - S.px(-1.35), S.py(0) - S.py(1)); }
      T.courbe(S, xs, ys, B > 0 ? C.rose : C.bleu, 3); T.rond(S, Math.log(91.2) / Math.LN10, 0.118, 6, C.ocre, '#fff');
      info.innerHTML = (glu ? '11' : '0') + ' − ⅔ × ' + n + ' = <b>' + nf(B, 1) + '</b>. ' + (B > 0.01 ? 'La force <b>faiblit de près</b>' + (mur !== null ? ' ; dans la zone rose, elle emprisonne les quarks.' : '.') : B < -0.01 ? 'La force <b>faiblit de loin</b>, comme en électromagnétisme : pas de protons.' : 'Sans gluons ni quarks, rien ne bouge.');
    }
    D.slider(ctl, 'espèces de quarks', 0, 20, 1, n, function (v) { return nf(v, 0); }, function (v) { n = Math.round(v); dessiner(); });
    T.choix(T.boutons(ctl), [[true, 'Avec gluons colorés'], [false, 'Sans']], true, function (v) { glu = v; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  function Corde(host) {
    var S = T.cadre(host, 0.62, [-1.7, 1.7, -1.55, 0.56], 'Deux quarks reliés par une corde de champ.', 600), info = T.infos(host, 'La corde a cassé. L\'énergie accumulée est devenue <b>deux quarks de plus</b> : deux paires, aucun quark seul.'), ctl = T.commandes(host);
    var L = 0.3, max = 1.35, casse = 0, tire = false, prise = 0, y0 = -1.4;
    T.etq(S, 'énergie', -1.62, -0.42, 's', C.doux); T.etq(S, 'distance', 1.62, -1.48, 'e', C.doux); T.etq(S, 'une force ordinaire', 1.62, -1.08, 'e', C.gris);
    var l1 = T.etq(S, 'quark', 0, 0.42, 'c', C.bleu), l2 = T.etq(S, 'antiquark', 0, 0.42, 'c', C.rose);
    function corde(a, b, e) {
      var g = S.ctx, h = 0.13 + 0.10 * Math.exp(-3 * (b - a)), k; for (k = -3; k <= 3; k++) { g.strokeStyle = C.ocre; g.globalAlpha = 0.35 + 0.15 * (3 - Math.abs(k)); g.lineWidth = 1.6; g.beginPath(); g.moveTo(S.px(a), S.py(0.12)); g.bezierCurveTo(S.px(a + 0.1), S.py(0.12 + 1.35 * h * k / 3), S.px(b - 0.1), S.py(0.12 + 1.35 * h * k / 3), S.px(b), S.py(0.12)); g.stroke(); } g.globalAlpha = 1;
    }
    function dessiner() {
      T.effacer(S); var a = -L / 2, b = L / 2, W = 0.26;
      if (!casse) corde(a, b); else { var u = Math.min(1, casse), w = L / 2 - (L / 2 - W) * u; corde(a, a + w); corde(b - w, b); T.rond(S, a + w, 0.12, 9, C.rose, '#fff'); T.rond(S, b - w, 0.12, 9, C.bleu, '#fff'); }
      T.rond(S, a, 0.12, 9, C.bleu, '#fff'); T.rond(S, b, 0.12, 9, C.rose, '#fff'); l1.pose(a, 0.42); l2.pose(b, 0.42); l1.voir(L > 0.55); l2.voir(L > 0.55);
      var X = function (d) { return -1.62 + 1.5 * d; }, Y = function (e) { return y0 + 0.55 * e; };
      T.trait(S, -1.62, y0, 1.62, y0, C.gris, 1.2); T.trait(S, -1.62, y0, -1.62, -0.5, C.gris, 1.2);
      T.trace(S, function (x) { var d = (x + 1.62) / 1.5; return Y(0.42 - 0.06 / Math.max(d, 0.05)); }, -1.5, 1.6, 100, C.gris, 1.6, [6, 5]);
      T.trait(S, X(0.05), Y(0.05), X(Math.min(L, max)), Y(Math.min(L, max)), C.ocre, 3); if (casse) { T.trait(S, X(max), Y(max), X(L), Y(max), C.rose, 3); } T.rond(S, X(L), Y(Math.min(L, max)), 6, casse ? C.rose : C.ocre, '#fff');
      info.innerHTML = casse ? 'La corde a cassé. L\'énergie accumulée est devenue <b>deux quarks de plus</b> : deux paires, aucun quark seul.' : 'Distance : <b>' + nf(L, 2) + ' fm</b>. Énergie de la corde : <b>' + nf(L, 2) + ' GeV</b>. Tension : toujours <b>16 tonnes</b>.';
    }
    function va(d) { L = D.clamp(d, 0.3, 2.1); if (L >= max && !casse) { casse = 0.001; } dessiner(); }
    var b = T.boutons(ctl), an = T.animer(host, function (dt) { if (tire) { va(L + dt * 0.42); if (L >= 2.1) tire = false; } if (casse && casse < 1) { casse = Math.min(1, casse + dt * 2.5); dessiner(); } if (!tire && !(casse && casse < 1) && !prise) an.marche(false); }, null, false);
    D.bouton(b, 'Tirer', function () { if (casse) { casse = 0; L = 0.3; } tire = true; an.marche(true); });
    D.bouton(b, 'Recommencer', function () { casse = 0; L = 0.3; tire = false; dessiner(); });
    T.glisser(S, function (x, y) { if (y < -0.35) return false; tire = false; prise = 1; an.marche(true); }, function (x) { va(2 * Math.abs(x)); }, function () { prise = 0; });
    dessiner(); T.suivre(S, dessiner);
  }

  function Vallee(host) {
    var th = 0.35, t = 0, S = T.cadre(host, 0.86, [-1.25, 1.25, -1.075, 1.075], 'Plan des champs W3 et B, avec une vallée oblique.', 430), info = T.infos(host, 'Angle : <b>00,0°</b>. Pour un Z de 91,2 GeV, le W doit peser <b>00,0 GeV</b>. <b>C\'est la valeur mesurée.</b> Charge électrique : <span class="sym"><i>e</i></span> = 0,00 <span class="sym"><i>g</i></span>.'), ctl = T.commandes(host), im = document.createElement('canvas'); im.width = im.height = 100;
    T.etq(S, '<span class="sym"><i>W</i>³</span>', 1.17, 0.09, 'c', C.encre); T.etq(S, '<span class="sym"><i>B</i></span>', 0.08, 1.0, 'c', C.encre); var lz = T.etq(S, '<b>Z</b>', 0, 0, 'c', C.rose), la = T.etq(S, '<b>photon</b>', 0, 0, 'c', C.vert);
    function fond() { var g = im.getContext('2d'), I = g.createImageData(100, 100), i, j; for (j = 0; j < 100; j++) for (i = 0; i < 100; i++) { var x = (i / 99 * 2 - 1) * 1.25, y = (1 - j / 99 * 2) * 1.075, z = x * Math.cos(th) - y * Math.sin(th), v = Math.min(1, z * z / 1.7), k = 4 * (j * 100 + i); I.data[k] = 250 - 110 * v; I.data[k + 1] = 251 - 175 * v; I.data[k + 2] = 253 - 120 * v; I.data[k + 3] = 255; } g.putImageData(I, 0, 0); }
    function dessiner() {
      T.effacer(S); var g = S.ctx, c = Math.cos(th), s = Math.sin(th); g.imageSmoothingEnabled = true; g.drawImage(im, 0, 0, S.W, S.H); T.trait(S, -1.25, 0, 1.25, 0, C.gris, 1); T.trait(S, 0, -1.075, 0, 1.075, C.gris, 1);
      T.trait(S, -1.6 * s, -1.6 * c, 1.6 * s, 1.6 * c, C.vert, 1.4, [6, 5]); T.fleche(S, 0, 0, 0.75 * s, 0.75 * c, C.vert, 3, 11); T.fleche(S, 0, 0, 0.75 * c, -0.75 * s, C.rose, 3, 11); la.pose(0.75 * s + 0.24, 0.75 * c - 0.02); lz.pose(0.86 * c, -0.86 * s);
      var a = 0.8 * (Math.abs(((t * 0.22 + 0.5) % 2) - 1) * 2 - 1), z = 0.42 * Math.cos(5 * t); T.rond(S, a * s + z * c, a * c - z * s, 7, C.ocre, '#fff');
      var M = 91.19 * c, ok = Math.abs(M - 80.4) < 0.35; info.innerHTML = 'Angle : <b>' + nf(th * 180 / Math.PI, 1) + '°</b>. Pour un Z de 91,2 GeV, le W doit peser <b>' + nf(M, 1) + ' GeV</b>' + (ok ? '. <b>C\'est la valeur mesurée.</b>' : '.') + ' Charge électrique : <span class="sym"><i>e</i></span> = ' + nf(s, 2) + ' <span class="sym"><i>g</i></span>.';
    }
    D.slider(ctl, 'rapport des forces <span class="sym"><i>g</i>′/<i>g</i></span>', 0, 1.5, 0.005, Math.tan(th), function (v) { return nf(v, 2); }, function (v) { th = Math.atan(v); fond(); dessiner(); });
    T.animer(host, function (dt) { t += dt; dessiner(); }, T.boutons(ctl)); fond(); dessiner(); T.suivre(S, dessiner);
  }

  function Neutrino(host) {
    var R = 6371, h = 15, dm = 2.5e-3, q = T.duo(host), S = T.cadre(q[0], 1, [-1.25, 1.25, -1.25, 1.25], 'La Terre, le détecteur et des neutrinos qui arrivent de partout.', 300), P = T.cadre(q[1], 1, [-1.12, 1.12, -0.24, 1.26], 'Nombre de neutrinos selon la direction.', 300), info = T.infos(host, 'D\'en haut : <b>000 %</b>. D\'en bas : <b>000 %</b>. Personne ne manque : la Terre est trop petite pour voir l\'effet.'), ctl = T.commandes(host), N = [], acc = 0;
    T.etq(P, 'd\'en bas', -0.78, -0.1, 'c', C.doux); T.etq(P, 'de côté', 0, -0.1, 'c', C.doux); T.etq(P, 'd\'en haut', 0.78, -0.1, 'c', C.doux); T.etq(P, 'neutrinos muoniques reçus', 0, 1.19, 'c', C.doux); T.etq(P, 'attendus', -0.98, 1.05, 's', C.gris); T.etq(S, 'détecteur', 0, 1.16, 'c', C.encre);
    function Lg(c) { return Math.sqrt((R + h) * (R + h) - R * R * (1 - c * c)) - R * c; }   // c = 1 : d'en haut
    function survie(c, E) { return 1 - Math.pow(Math.sin(1.267 * dm * Lg(c) / E), 2); }
    function moy(c) { var s = 0, n = 60; for (var i = 0; i < n; i++) s += survie(c, 1.5 * Math.pow(10, (i + 0.5) / n)); return s / n; }
    function naitre() { var c = 2 * Math.random() - 1, sg = Math.random() < 0.5 ? 1 : -1, E = 1.5 * Math.pow(10, Math.random()); N.push({ c: c, s: sg, E: E, L: Lg(c), d: 0, f: null }); }
    function dessiner() {
      T.effacer(S); var g = S.ctx, k = S.px(1) - S.px(0); g.fillStyle = 'rgba(11,79,124,.10)'; g.beginPath(); g.arc(S.px(0), S.py(0), k, 0, TAU); g.fill(); g.strokeStyle = C.bleu; g.lineWidth = 1.4; g.stroke(); g.strokeStyle = C.pale; g.lineWidth = 5; g.beginPath(); g.arc(S.px(0), S.py(0), k * 1.04, 0, TAU); g.stroke();
      N.forEach(function (n) {   // le neutrino vient de la direction (sin, c) vue du détecteur, placé en (0, 1)
        var si = Math.sqrt(1 - n.c * n.c) * n.s, tot = Math.max(n.L / R, 0.06), r = tot - Math.min(n.d, tot), m = 16, i; for (i = 0; i < m; i++) { var a = tot - (tot - r) * i / m, b = tot - (tot - r) * (i + 1) / m, x = (tot - (a + b) / 2) * R, p = Math.pow(Math.sin(1.267 * dm * Math.min(x, n.L) / n.E), 2); g.globalAlpha = 0.75; T.trait(S, si * a, 1 + n.c * a, si * b, 1 + n.c * b, 'rgb(' + Math.round(11 + 173 * p) + ',' + Math.round(79 + 25 * p) + ',' + Math.round(124 - 114 * p) + ')', 1.8); g.globalAlpha = 1; } T.rond(S, si * r, 1 + n.c * r, 2.6, C.encre);
      }); T.rond(S, 0, 1, 6, C.rose, '#fff');
      T.effacer(P); T.trait(P, -1, 0, 1, 0, C.gris, 1.2); T.trait(P, -1, 1, 1, 1, C.gris, 1.4, [6, 5]); for (var j = 0; j < 10; j++) { var c = -1 + 0.2 * j + 0.1, v = (moy(c - 0.05) + moy(c + 0.05)) / 2; P.ctx.fillStyle = v < 0.7 ? C.ocre : C.bleu; P.ctx.fillRect(P.px(c - 0.09), P.py(v), P.px(0.18) - P.px(0), P.py(0) - P.py(v)); }
    }
    function dire() { var b = moy(-0.8), a = moy(0.8); info.innerHTML = 'D\'en haut : <b>' + nf(100 * a, 0) + ' %</b>. D\'en bas : <b>' + nf(100 * b, 0) + ' %</b>. ' + (b > 0.85 ? 'Personne ne manque : la Terre est trop petite pour voir l\'effet.' : a < 0.85 ? 'Il en manque aussi d\'en haut : ils changent trop vite.' : '<b>La moitié de ceux d\'en bas a changé de sorte.</b>'); }
    D.slider(ctl, 'écart <span class="sym">Δ<i>m</i>²</span> (eV²)', -5, 0, 0.02, Math.log(dm) / Math.LN10, function (v) { var e = Math.floor(v + 1e-9); return nf(Math.pow(10, v - e), 1) + '·10' + String(e).replace(/[-0-9]/g, function (c) { return c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }); }, function (v) { dm = Math.pow(10, v); dire(); dessiner(); });
    function pas(dt) { acc += dt; if (acc > 0.14) { acc = 0; naitre(); } N.forEach(function (n) { n.d += dt * 1.3; }); N = N.filter(function (n) { return n.d < n.L / R + 0.45; }); }
    T.animer(host, function (dt) { pas(dt); dessiner(); }, T.boutons(ctl)); for (var i = 0; i < 160; i++) pas(1 / 60); dire(); dessiner(); T.suivre([S, P], dessiner);
  }

  function Boite(host) {
    var v = 0, t = 0, route = 0, S = T.cadre(host, 0.34, [-1.7, 1.7, -0.6, 0.556], 'Deux paquets de lumière dans une boîte à miroirs.', 600), P = T.cadre(host, 0.3, [-1.7, 1.7, -0.52, 0.5], 'Impulsions des deux paquets et total.', 600), info = T.infos(host, 'Impulsion totale : 0,000 − 0,000 = <b>0,000</b>. Une masse <span class="sym"><i>m</i> = <i>E</i></span> lancée à cette vitesse : <span class="sym"><i>γv</i></span> = <b>0,000</b>.'), ctl = T.commandes(host);
    T.etq(P, 'vers l\'arrière', -1.62, 0.36, 's', C.doux); T.etq(P, 'vers l\'avant', 1.62, 0.36, 'e', C.doux); T.etq(P, 'total', -1.62, -0.28, 's', C.encre);
    function coul(f) { var u = D.clamp(Math.log(f) / 1.5, -1, 1); return 'hsl(' + nf(120 + (u > 0 ? 140 : 115) * u, 0) + ',70%,38%)'; }
    function onde(x, sens, f, a, b) { var g = S.ctx, n = 90, l = 0.20, i; g.save(); g.beginPath(); g.rect(S.px(a), 0, S.px(b) - S.px(a), S.H); g.clip(); g.strokeStyle = coul(f); g.lineWidth = 2.4; g.beginPath(); for (i = 0; i <= n; i++) { var s = (i / n * 2 - 1) * l, y = (sens > 0 ? 0.13 : -0.13) + 0.13 * Math.cos(Math.PI / 2 * s / l) * Math.sin(s * 34 * Math.min(f, 3.2)); if (i) g.lineTo(S.px(x + s), S.py(y)); else g.moveTo(S.px(x + s), S.py(y)); } g.stroke(); g.restore(); }
    function dessiner() {
      var ga = 1 / Math.sqrt(1 - v * v), l = 1.1 / ga, f = ga * (1 + v), b = ga * (1 - v), T0 = 2 * l * ga * ga, u = t % T0; T.effacer(S); var g = S.ctx, i;
      for (i = -5; i <= 5; i++) { var x = ((i * 0.7 - route) % 3.5 + 5.25) % 3.5 - 1.75; T.trait(S, x, -0.52, x + 0.3, -0.52, C.gris, 3); }
      // positions dans le référentiel de la boîte vue de la route : vitesses relatives 1 - v vers l'avant, 1 + v vers l'arrière
      function pos(dep, sens) { var x = 0, s = sens, r = dep, k = 0; while (k++ < 8) { var w = s > 0 ? 1 - v : 1 + v, m = (l - s * x) / w; if (r <= m) return [x + s * w * r, s]; r -= m; x = s * l; s = -s; } return [x, s]; }
      g.fillStyle = 'rgba(11,79,124,.06)'; g.fillRect(S.px(-l), S.py(0.42), S.px(l) - S.px(-l), S.py(-0.42) - S.py(0.42)); T.trait(S, -l, 0.42, l, 0.42, C.gris, 1.5); T.trait(S, -l, -0.42, l, -0.42, C.gris, 1.5); T.trait(S, -l, -0.42, -l, 0.42, C.encre, 6); T.trait(S, l, -0.42, l, 0.42, C.encre, 6);
      [pos(u, 1), pos(u, -1)].forEach(function (p) { onde(p[0], p[1], p[1] > 0 ? f : b, -l, l); }); if (v > 0.01) T.fleche(S, l + 0.08, 0, l + 0.08 + 0.5 * v, 0, C.ocre, 4, 12);
      T.effacer(P); var e = 0.62 / Math.max(1, f / 2.4); T.trait(P, 0, -0.42, 0, 0.42, C.gris, 1.2); g = P.ctx; function barre(a, y, c) { g.fillStyle = c; g.fillRect(Math.min(P.px(0), P.px(a)), P.py(y + 0.1), Math.abs(P.px(a) - P.px(0)), P.py(y - 0.1) - P.py(y + 0.1)); } barre(e * f, 0.14, coul(f)); barre(-e * b, 0.14, coul(b)); barre(e * (f - b), -0.28, C.ocre);
      info.innerHTML = v < 0.005 ? 'Boîte au repos : les deux impulsions se compensent.' : 'Impulsion totale : ' + nf(f / 2, 3) + ' − ' + nf(b / 2, 3) + ' = <b>' + nf((f - b) / 2, 3) + '</b>. Une masse <span class="sym"><i>m</i> = <i>E</i></span> lancée à cette vitesse : <span class="sym"><i>γv</i></span> = <b>' + nf(ga * v, 3) + '</b>.';
    }
    D.slider(ctl, 'vitesse de la boîte (en <span class="sym"><i>c</i></span>)', 0, 0.9, 0.01, v, function (x) { return nf(x, 2); }, function (x) { v = x; dessiner(); });
    T.animer(host, function (dt) { t += dt * 0.8; route += v * dt * 0.8; dessiner(); }, T.boutons(ctl)); dessiner(); T.suivre([S, P], dessiner);
  }
  T.poser({ 'tq-couleur': Couleur, 'tq-corde': Corde, 'tq-vallee': Vallee, 'tq-neutrino': Neutrino, 'tq-boite': Boite });
})();
