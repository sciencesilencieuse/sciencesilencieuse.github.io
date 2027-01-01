/* Loi de Planck (physique/phistat/planck) : les animations en deux dimensions.
     pl-forge     un objet chauffé : sa couleur et son spectre
     pl-four      un rayon pris au piège dans une cavité percée d'un petit trou
     pl-corde     les ondes qui tiennent entre deux murs, et leurs fréquences
     pl-vases     partager une énergie entre des vases de plus en plus nombreux, sans puis avec des marches
     pl-marches   l'énergie moyenne d'un mode quand l'énergie vient par paquets
     pl-produit   nombre de modes × énergie moyenne, avec un quantum h réglable
     pl-univers   la même courbe du fond de l'Univers aux étoiles bleues
   Les figures en 3D sont dans planck3d.js. Nécessite phistat/outils.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, G = window.RG, P = window.PS, R = window.Rel;
  if (!P) return;
  var C = T.C, nf = D.nf, TAU = D.TAU, clamp = D.clamp, b = G.b, dire = P.dire, ROSE = '#BE548A', BLEU = '#2B7CBE', HCK = 14387.77;   // hc/k en µm.K
  function sy(h) { return '<span class="sym">' + h + '</span>'; }
  function Bl(l, t) { return Math.pow(l, -5) / Math.expm1(HCK / (l * t)); }                  // luminance spectrale, l en µm, à une constante près
  function part(t, l0, l1) { function F(l) { var x = HCK / (l * t), s = 0; for (var n = 1; n < 60; n++) s += Math.exp(-n * x) * (x * x * x / n + 3 * x * x / (n * n) + 6 * x / (n * n * n) + 6 / (n * n * n * n)); return 15 / Math.pow(Math.PI, 4) * s; } return F(l1) - F(l0); }
  function pc(x) { x *= 100; return x < 1e-4 ? 'rien' : x < 0.1 ? 'moins de 0,1 %' : nf(x, x < 10 ? 1 : 0) + ' %'; }
  function longueur(l) { return l < 1 ? nf(1000 * l, 0) + ' nm' : l < 1000 ? nf(l, l < 10 ? 2 : 0) + ' µm' : nf(l / 1000, 1) + ' mm'; }

  /* ================================================================ LA FORGE */
  function Forge(host) {
    var temp = 1300, LM = 3, X0 = 4.9, X1 = 11.6, Y0 = 0.95, Y1 = 5.7, S = G.noir(G.cadre(host, function (w) { return w < 480 ? 0.74 : 0.57; }, [0, 12, -0.5, 6.48], 'Une boule chauffée qui rougit, puis blanchit, et le spectre de la lumière qu\'elle émet.', 680)), cur;
    function X(l) { return X0 + (X1 - X0) * l / LM; }
    T.etq(S, 'longueur d\'onde', (X0 + X1) / 2, -0.1, 'c', G.N.clair); [1, 2].forEach(function (l) { T.etq(S, l + ' µm', X(l), 0.42, 'c', G.N.clair); }); T.etq(S, 'visible', X(0.56), 6.1, 'c', G.N.clair); T.etq(S, 'infrarouge', X(1.6), 6.1, 'c', G.N.rouge);
    function dessiner() {
      var g = S.ctx, c = P.noir(Math.max(temp, 800)), f = clamp((temp - 680) / 900, 0, 1), cx = S.px(2.35), cy = S.py(3.24), q = S.px(1.25) - S.px(0), k, l, xs = [], ys = [], lm = 2897.8 / temp, mx = Bl(lm, temp); G.plein(S, ['#0B1020', '#151D33']);
      function m(al, w) { return 'rgba(' + c.map(function (v) { return Math.round(v + (255 - v) * (w || 0)); }).join(',') + ',' + al + ')'; }
      if (f > 0) { g.fillStyle = G.halo(S, cx, cy, 0.8 * q, 1.9 * q, m(0.6 * f), m(0)); g.fillRect(0, 0, S.px(4.75), S.H); }
      g.fillStyle = G.halo(S, cx - 0.35 * q, cy - 0.4 * q, 0, 1.5 * q, '#59637A', '#1C2336'); g.beginPath(); g.arc(cx, cy, q, 0, TAU); g.fill();
      if (f > 0) { g.fillStyle = G.halo(S, cx, cy, 0, q, m(f, 0.45 * f), m(f)); g.beginPath(); g.arc(cx, cy, q, 0, TAU); g.fill(); }
      P.visible(S, function (nm) { return X(nm / 1000); }, Y0, Y1, 0.75);
      for (k = 0; k <= 200; k++) { l = 0.02 + (LM - 0.02) * k / 200; xs.push(X(l)); ys.push(Y0 + (Y1 - Y0 - 0.25) * Math.min(1, Bl(l, temp) / mx)); }
      R.poly(S, [[X(0.02), Y0]].concat(xs.map(function (x, n) { return [x, ys[n]]; })).concat([[X(LM), Y0]]), 'rgba(255,255,255,.13)'); T.courbe(S, xs, ys, '#FFFFFF', 2.4); T.trait(S, X0, Y0, X1, Y0, 'rgba(220,231,245,.6)', 1.2);
      if (lm < LM) { T.trait(S, X(lm), Y0, X(lm), Y1 - 0.25, G.N.or, 1.2, [4, 4]); T.rond(S, X(lm), Y1 - 0.25, 4.5, G.N.or); }
      var W = 5.670374e-12 * Math.pow(temp, 4);
      dire(info, 'Maximum à ' + b(longueur(lm)) + (lm > 0.75 ? ', dans l\'infrarouge' : lm < 0.38 ? ', dans l\'ultraviolet' : ', dans le visible') + '. Part visible : ' + b(pc(part(temp, 0.38, 0.75))) + '.<br>Chaque centimètre carré rayonne ' + b(W > 5000 ? nf(W / 1000, 0) + ' kW' : nf(W, W < 10 ? 1 : 0) + ' W') + '.');
    }
    var info = T.infos(host, 'Maximum à <b>0,00 µm</b>, dans l\'infrarouge. Part visible : <b>moins de 0,1 %</b>.<br>Chaque centimètre carré rayonne <b>0000 W</b>.'), ctl = T.commandes(host), bs = T.boutons(ctl);
    [['braise', 1000], ['ampoule', 2700], ['Soleil', 5772], ['Sirius', 9940]].forEach(function (q) { D.bouton(bs, q[0], function () { temp = q[1]; cur.value = Math.log10(temp); cur.dispatchEvent(new Event('input')); temp = q[1]; dessiner(); }); });
    D.slider(ctl, 'température', Math.log10(500), 4.05, 0.0005, Math.log10(temp), function (v) { return P.milliers(Math.round(Math.pow(10, v) / 10) * 10) + ' K'; }, function (v) { temp = Math.round(Math.pow(10, v) / 10) * 10; dessiner(); }); cur = ctl.querySelector('input[type=range]');
    dessiner(); T.suivre(S, dessiner);
  }

  /* ================================================================ LE FOUR */
  function Four(host) {
    var abs = 0.3, trou = 0.16, RA = 2.2, ch = [], t = 0, tir = 0, an;                         // trou : demi-angle de l'ouverture, en radians
    var S = T.cadre(host, 0.5, [-3.6, 8.4, -3, 3], 'Un rayon entre par un petit trou et rebondit sur les parois d\'une cavité en s\'affaiblissant.', 620); T.etq(S, 'vu de face', 6.05, -2.3, 'c', C.doux);
    function lancer() {
      var a = 0, e = 1, n = 0, x = 4.1, y = 0.5 + 0.7 * Math.random(), yc = (Math.random() - 0.5) * RA * Math.sin(trou); ch = [[x, y, 1], [RA * Math.cos(trou), yc, 1]]; var dx = ch[1][0] - x, dy = yc - y, L = Math.hypot(dx, dy); dx /= L; dy /= L; x = ch[1][0]; y = yc; t = 0; tir = 0;
      while (e > 0.01 && n++ < 60) {
        var B = x * dx + y * dy, s = -B + Math.sqrt(Math.max(0, B * B - (x * x + y * y - RA * RA))); x += s * dx; y += s * dy; a = Math.atan2(y, x); if (Math.abs(a) < trou && n > 1) { ch.push([x + 1.9 * dx, y + 1.9 * dy, e]); tir = e; break; }
        ch.push([x, y, e]); e *= 1 - abs; var u = Math.asin(2 * Math.random() - 1), nx = -x / RA, ny = -y / RA; dx = nx * Math.cos(u) - ny * Math.sin(u); dy = ny * Math.cos(u) + nx * Math.sin(u); x *= 0.9999; y *= 0.9999;
      }
    }
    function refl() { var f = (1 - Math.cos(trou)) / 2; return (1 - abs) * f / (1 - (1 - abs) * (1 - f)); }
    function dessiner() {
      T.effacer(S); var g = S.ctx, q = S.px(1) - S.px(0), X = S.px(0), Y = S.py(0), k, l = 0, gris = Math.round(255 * Math.pow(1 - abs, 0.6)); g.fillStyle = '#C5CFDA'; G.boite(g, S.px(-2.75), S.py(2.75), 5.5 * q, 5.5 * q, 12); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(X, Y, RA * q, 0, TAU); g.fill(); var h = RA * Math.sin(trou); g.clearRect(S.px(RA * Math.cos(trou)) - 1, S.py(h), S.px(2.9) - S.px(RA * Math.cos(trou)), 2 * h * q);
      g.strokeStyle = 'rgb(' + gris + ',' + gris + ',' + gris + ')'; g.lineWidth = 5; g.beginPath(); g.arc(X, Y, RA * q, trou, TAU - trou); g.stroke(); g.strokeStyle = '#8495A8'; g.lineWidth = 1; g.beginPath(); g.arc(X, Y, RA * q + 3, trou, TAU - trou); g.stroke();
      for (k = 1; k < ch.length && l < t; k++) { var p = ch[k - 1], c = ch[k], L = Math.hypot(c[0] - p[0], c[1] - p[1]), f = Math.min(1, (t - l) / L), al = (0.12 + 0.88 * Math.sqrt(c[2])).toFixed(2); T.trait(S, p[0], p[1], p[0] + f * (c[0] - p[0]), p[1] + f * (c[1] - p[1]), 'rgba(224,138,20,' + al + ')', 1 + 2.4 * Math.sqrt(c[2])); if (f < 1) T.rond(S, p[0] + f * (c[0] - p[0]), p[1] + f * (c[1] - p[1]), 3.5, 'rgba(224,138,20,' + al + ')'); l += L; }
      var v = Math.round(255 * Math.pow(refl(), 1 / 2.2)), m = Math.round(255 * Math.pow(1 - abs, 1 / 2.2)); g.fillStyle = 'rgb(' + m + ',' + m + ',' + m + ')'; G.boite(g, S.px(4.55), S.py(1.5), 3 * q, 3 * q, 10); g.fill(); g.strokeStyle = '#8495A8'; g.stroke(); g.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; g.beginPath(); g.arc(S.px(6.05), Y, Math.max(3, 2.2 * Math.sin(trou) * q), 0, TAU); g.fill();
      dire(info, 'La paroi renvoie ' + b(Math.round(100 * (1 - abs)) + ' %') + ' de la lumière.<br>Le trou n\'en rend que ' + b(nf(100 * refl(), 1) + ' %') + '.');
    }
    var info = T.infos(host, 'La paroi renvoie <b>00 %</b> de la lumière.<br>Le trou n\'en rend que <b>00,0 %</b>.'), ctl = T.commandes(host), gr = T.grille(ctl);
    D.slider(gr, 'lumière absorbée par la paroi', 0.05, 0.95, 0.05, abs, function (v) { return Math.round(100 * v) + ' %'; }, function (v) { abs = v; lancer(); dessiner(); }); D.slider(gr, 'paroi occupée par le trou', 0.06, 0.6, 0.02, trou, function (v) { return nf(50 * (1 - Math.cos(v)), 1) + ' %'; }, function (v) { trou = v; lancer(); dessiner(); });
    var bs = T.boutons(ctl); D.bouton(bs, 'Un autre rayon', function () { lancer(); an.marche(true); }); lancer();
    an = T.animer(host, function (dt) { t += 9 * dt; var L = 0; for (var k = 1; k < ch.length; k++) L += Math.hypot(ch[k][0] - ch[k - 1][0], ch[k][1] - ch[k - 1][1]); if (t > L + 14) lancer(); dessiner(); }, bs); if (!an.anime) t = 999; dessiner(); T.suivre(S, dessiner);
  }

  /* ================================================================ LA CORDE */
  function Corde(host) {
    var n = 3, t = 0, S = T.cadre(host, function (w) { return w < 480 ? 0.56 : 0.4; }, [-0.6, 10.6, -2.55, 1.75], 'Une onde stationnaire entre deux murs, et la liste de ses fréquences possibles sur un axe.', 620); T.etq(S, sy('<i>L</i>'), 5, 1.55, 'c', C.doux); T.etq(S, 'fréquence', 10.5, -1.45, 'e', C.doux); for (var j = 1; j <= 10; j++) T.etq(S, j, 0.9 * j, -2.35, 'c', C.doux);
    function f(x) { return Math.sin(Math.PI * n * x / 10); }
    function dessiner() {
      T.effacer(S); var a = Math.cos(t * (1.2 + 0.9 * n)), k; G.rect(S, -0.35, -1.15, 0, 1.25, '#94A3B8'); G.rect(S, 10, -1.15, 10.35, 1.25, '#94A3B8'); T.trait(S, 0, 1.4, 4.6, 1.4, C.gris, 1); T.trait(S, 5.4, 1.4, 10, 1.4, C.gris, 1);
      T.trace(S, f, 0, 10, 160, '#C9DCEC', 1.3); T.trace(S, function (x) { return -f(x); }, 0, 10, 160, '#C9DCEC', 1.3); T.trace(S, function (x) { return a * f(x); }, 0, 10, 160, BLEU, 2.8); for (k = 0; k <= n; k++) T.rond(S, 10 * k / n, 0, 4, '#fff', C.rose);
      T.fleche(S, 0, -2, 10.5, -2, C.gris, 1.3, 7); for (k = 1; k <= 10; k++) T.trait(S, 0.9 * k, -2.1, 0.9 * k, -1.75, k === n ? C.rose : C.bleu, k === n ? 4 : 1.6);
      dire(info, b(n + (n > 1 ? ' demi-ondes' : ' demi-onde')) + ' entre les murs, et une fréquence ' + (n > 1 ? b(n + ' fois') + ' plus grande que la plus basse' : 'qui est ' + b('la plus basse')) + '.');
    }
    var info = T.infos(host, '<b>10 demi-ondes</b> entre les murs, et une fréquence <b>10 fois</b> plus grande que la plus basse.'), ctl = T.commandes(host);
    D.slider(ctl, 'nombre de demi-ondes', 1, 10, 1, n, function (v) { return v; }, function (v) { n = v; dessiner(); }); T.animer(host, function (dt) { t += dt; dessiner(); }, T.boutons(ctl)); dessiner(); T.suivre(S, dessiner);
  }

  /* ================================================================ LES VASES SANS FIN ; énergie totale fixée, première marche = 1 */
  function Vases(host) {
    var E = 14, n = 8, marches = false, niv = [], k; for (k = 0; k < 80; k++) niv.push(0);
    var S = T.cadre(host, function (w) { return w < 480 ? 0.62 : 0.4; }, [-0.4, 12.5, -0.75, 4.5], 'Une rangée de vases qui se partagent la même quantité d\'eau.', 640); T.etq(S, 'fréquence de plus en plus haute', 11.9, -0.5, 'e', C.doux); var eT = T.etq(S, sy('<i>k<sub>B</sub>T</i>'), 11.6, 3, 'c', '#D2452F');
    function moy(i, t) { var x = i / t; return x > 60 ? 0 : i / Math.expm1(x); }
    function but() { if (!marches) return { t: E / n, f: function () { return E / n; } }; var a = 0.01, z = 40, i, s, m; for (var q = 0; q < 50; q++) { m = (a + z) / 2; for (s = 0, i = 1; i <= n; i++) s += moy(i, m); if (s > E) z = m; else a = m; } return { t: m, f: function (i) { return moy(i, m); } }; }
    function dessiner(f) {
      T.effacer(S); var o = but(), g = S.ctx, L = 11 / n, e = Math.min(0.12, 0.16 * L), i, x, y; for (i = 0; i < n; i++) {
        niv[i] += (o.f(i + 1) - niv[i]) * (f || 1); x = 0.1 + i * L; y = Math.min(4.15, niv[i]); g.fillStyle = BLEU; g.globalAlpha = 0.7; g.fillRect(S.px(x), S.py(y), S.px(L - e) - S.px(0), S.py(0) - S.py(y)); g.globalAlpha = 1;
        g.strokeStyle = '#7C93A8'; g.lineWidth = n > 40 ? 0.8 : 1.5; g.beginPath(); g.moveTo(S.px(x), S.py(4.2)); g.lineTo(S.px(x), S.py(0)); g.lineTo(S.px(x + L - e), S.py(0)); g.lineTo(S.px(x + L - e), S.py(4.2)); g.stroke(); if (marches) for (var j = 1; j * (i + 1) <= 4.2 && j < 30; j++) T.trait(S, x, j * (i + 1), x + L - e, j * (i + 1), C.ocre, n > 40 ? 1 : 1.8); }
      var h = Math.min(4.15, o.t); T.trait(S, 0, h, 11.15, h, '#D2452F', 1.3, [5, 4]); eT.pose(11.8, h, 'c');
      dire(info, marches && o.f(n) > 0.25 ? 'Plus la marche est haute, moins le vase se remplit.<br>Ouvrez d\'autres vases pour voir ' + b('la suite') + '.' : marches ? 'Avec des marches, les vases de droite restent vides.<br>Le partage s\'arrête tout seul : ' + b('ouvrir d\'autres vases ne change plus rien') + '.' : n + ' vases, et un niveau de ' + b(nf(E / n, 1)) + '.<br>Sans marches, ' + b('chaque vase ajouté fait baisser tous les autres') + '.');
    }
    var info = T.infos(host, 'Avec des marches, les vases de droite restent vides.<br>Le partage s\'arrête tout seul : <b>ouvrir d\'autres vases ne change plus rien</b>.'), ctl = T.commandes(host), bs = T.boutons(ctl);
    T.choix(bs, [[false, 'sans marches'], [true, 'avec des marches']], marches, function (v) { marches = v; }); D.slider(ctl, 'nombre de vases', 6, 80, 1, n, function (v) { return v; }, function (v) { n = v; dessiner(1); });
    T.animer(host, function () { dessiner(0.12); }); dessiner(1); T.suivre(S, function () { dessiner(1); });
  }

  /* ================================================================ LES MARCHES ; énergies en unités de k_B T */
  function Marches(host) {
    var x = 0.5, S = T.cadre(host, function (w) { return w < 480 ? 0.72 : 0.46; }, [-0.5, 8.6, -0.075, 0.47], 'Une courbe en bosse, et des rectangles de largeur réglable qui tentent de remplir son aire.', 600); T.etq(S, 'énergie', 8.5, -0.045, 'e', C.doux); T.etq(S, sy('<i>E</i> × <i>p</i>(<i>E</i>)'), 0.15, 0.45, 's', C.doux); [1, 2, 4].forEach(function (k) { T.etq(S, sy((k > 1 ? k + ' ' : '') + '<i>k<sub>B</sub>T</i>'), k, -0.045, 'c', C.doux); });
    function f(u) { return u * Math.exp(-u); }
    function dessiner() {
      T.effacer(S); var pts = [[0, 0]], k, n; for (k = 0; k <= 160; k++) pts.push([8.4 * k / 160, f(8.4 * k / 160)]); pts.push([8.4, 0]); R.poly(S, pts, 'rgba(43,124,190,.13)');
      for (n = 1; (n - 0.5) * x < 8.4; n++) { var h = -n * Math.expm1(-x) * Math.exp(-n * x); G.rect(S, (n - 0.5) * x, 0, Math.min(8.4, (n + 0.5) * x), h, 'rgba(190,84,138,.38)', ROSE, 1.2); }
      T.trace(S, f, 0, 8.4, 160, BLEU, 2.4); P.axe(S, 0, 8.5, 0, 0.44); var m = x / Math.expm1(x); dire(info, 'Paquets de ' + b(nf(x, x < 1 ? 2 : 1) + '\u00a0<i>k<sub>B</sub>T</i>') + ' : l\'énergie moyenne vaut ' + b(nf(m, m < 0.1 ? 3 : 2) + '\u00a0<i>k<sub>B</sub>T</i>') + '.<br>' + (x < 0.35 ? 'Les rectangles remplissent toute la bosse.' : x < 2 ? 'Les rectangles commencent à manquer.' : 'Le premier paquet est presque inabordable.'));
    }
    var info = T.infos(host, 'Paquets de <b>0,00 <i>k<sub>B</sub>T</i></b> : l\'énergie moyenne vaut <b>0,000 <i>k<sub>B</sub>T</i></b>.<br>Le premier paquet est presque inabordable.'), ctl = T.commandes(host);
    D.slider(ctl, 'taille d\'un paquet', -1, 0.9, 0.02, Math.log10(x), function (v) { v = Math.pow(10, v); return nf(v, v < 1 ? 2 : 1) + ' kT'; }, function (v) { x = Math.pow(10, v); dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  /* ================================================================ LE PRODUIT ; fréquences en 10^14 Hz */
  function Produit(host) {
    var temp = 5750, q = 1, NM = 15, KT = P.k / P.h / 1e14, PK = 2.8214 * KT * 7000, mx0 = PK * PK * KT * 7000 * 2.8214 / Math.expm1(2.8214), mx = mx0;
    var S = T.cadre(host, function (w) { return w < 480 ? 0.8 : 0.52; }, [-0.5, 15.8, -0.12, 1.36], 'Le nombre de modes monte, l\'énergie moyenne descend, et leur produit dessine une bosse.', 640); T.etq(S, 'fréquence (10<sup>14</sup> Hz)', 15.7, -0.065, 'e', C.doux); [2, 4, 6, 8].forEach(function (v) { T.etq(S, v, v, -0.065, 'c', C.doux); });
    var eM = T.etq(S, 'nombre de modes', 14.9, 1.08, 'e', C.vert), eE = T.etq(S, 'énergie par mode', 0, 0, 's', C.bleu), eP = T.etq(S, 'rayonnement', 0, 0, 's', ROSE), eC = T.etq(S, 'sans quanta', 0, 1.3, 'c', C.doux);
    function dessiner() {
      T.effacer(S); P.visible(S, function (nm) { return 2997.92458 / nm; }, 0, 1.2, 0.17); var a = KT * temp, e = function (v) { var x = q * v / a; return a * (x < 1e-6 ? 1 : x / Math.expm1(x)); }, vm = Math.min(NM, 2.8214 * a / q), p = function (v) { return v * v * e(v) / mx; }, c = function (v) { return v * v * a / mx; }, k, pts = [[0, 0]], vc; mx = Math.max(mx0, vm * vm * e(vm)); vc = Math.min(NM, Math.sqrt(1.26 * mx / a));
      for (k = 0; k <= 200; k++) pts.push([NM * k / 200, Math.min(1.25, p(NM * k / 200))]); pts.push([NM, 0]); R.poly(S, pts, 'rgba(190,84,138,.2)'); T.trace(S, c, 0, vc, 60, '#8495A8', 1.8, [5, 4]); eC.pose(vc, 1.31, 'c');
      T.trace(S, function (v) { return v * v / NM / NM; }, 0, NM, 80, C.vert, 1.8, [7, 4]); var ke = 0.9 / (KT * 7000); T.trace(S, function (v) { return ke * e(v); }, 0, NM, 160, C.bleu, 1.8, [7, 4]); var vp = Math.min(NM, Math.sqrt(1.24 * mx / a)), i, xs = [], ys = []; for (i = 0; i <= 220; i++) { var v = NM * i / 220; if (p(v) > 1.25) break; xs.push(v); ys.push(p(v)); } T.courbe(S, xs, ys, ROSE, 3); P.axe(S, 0, 15.7, 0, 1.28);
      eE.pose(2.4, ke * a + 0.02, 's'); var pic = 2.8214 * a / q, vis = p(pic) < 1.2 && pic < 11; eP.voir(vis); if (vis) eP.pose(pic * 1.42, p(pic * 1.42) + 0.06, 's');
      dire(info, q > 0.97 ? 'Le rayonnement est maximal à ' + b(nf(pic, 1) + ' × 10<sup>14</sup> Hz') + ', puis retombe.<br>À droite, les modes sont nombreux mais vides.' : 'Avec un quantum ' + b(nf(1 / q, 1) + ' fois') + ' plus petit, la bosse est ' + b(nf(1 / q / q, 1) + ' fois') + ' plus haute, et plus loin.<br>À ' + sy('<i>h</i> = 0') + ', il n\'y aurait plus de bosse du tout.');
    }
    var info = T.infos(host, 'Avec un quantum <b>10,0 fois</b> plus petit, la bosse est <b>100,0 fois</b> plus haute, et plus loin.<br>À <i>h</i> = 0, il n\'y aurait plus de bosse du tout.'), ctl = T.commandes(host), gr = T.grille(ctl);
    D.slider(gr, 'température', 3000, 7000, 50, temp, function (v) { return P.milliers(v) + ' K'; }, function (v) { temp = v; dessiner(); }); D.slider(gr, 'taille du quantum', 0.1, 1, 0.01, q, function (v) { return v > 0.995 ? 'h' : nf(v, 2) + ' h'; }, function (v) { q = v; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  /* ================================================================ PARTOUT LA MÊME COURBE ; échelles logarithmiques, x = log10(λ en µm), y = log10(W/m²/µm) */
  function Univers(host) {
    var L = [[2.725, 'le fond de l\'Univers', '#6B4FA0'], [310, 'vous', '#B3261E'], [1000, 'une braise', '#D9622B'], [2700, 'une ampoule', '#C98A12'], [5772, 'le Soleil', '#B8980A'], [30000, 'une étoile bleue', BLEU]], i0 = 0;
    var TXT = ['La lumière la plus vieille du monde, refroidie par l\'expansion.', 'Vous brillez, en infrarouge. Une caméra thermique vous voit dans le noir.', 'Le rouge n\'est que le bord d\'une bosse cachée dans l\'infrarouge.', 'Presque toute l\'électricité part en chaleur invisible.', 'Le maximum est dans le visible : nos yeux ont poussé sous cette lumière.', 'L\'essentiel est ultraviolet. Le bleu est ce qui nous en reste.'];
    var S = T.cadre(host, function (w) { return w < 480 ? 0.95 : 0.58; }, [-2.5, 4.6, -14.6, 15], 'Six courbes de même forme, de plus en plus hautes et décalées vers les courtes longueurs d\'onde quand la température monte.', 640), K = 3.741772e8;   // 2πhc² en W µm⁴/m²
    function M(l, t) { return Math.log10(K * Math.pow(l, -5)) - (function (x) { return x > 30 ? x / Math.LN10 : Math.log10(Math.expm1(x)); })(HCK / (l * t)); }
    T.etq(S, 'longueur d\'onde', 1, -13.8, 'c', C.doux); [['0,1 µm', -1], ['10 µm', 1], ['1 mm', 3]].forEach(function (q) { T.etq(S, q[0], q[1], -11.9, 'c', C.doux); }); T.etq(S, 'puissance', -2.45, 14.2, 's', C.doux); T.etq(S, 'visible', -0.27, 12, 'c', C.doux); var e = T.etq(S, '', 0, 0, 'c', C.encre);
    function dessiner() {
      T.effacer(S); P.visible(S, function (nm) { return Math.log10(nm / 1000); }, -11, 11.2, 0.4); P.axe(S, -2.35, 4.5, -11, 11.6);
      L.forEach(function (q, i) { var xs = [], ys = [], x, y; for (x = -2.35; x <= 4.4; x += 0.02) { y = M(Math.pow(10, x), q[0]); if (y > -11) { xs.push(x); ys.push(y); } } S.ctx.globalAlpha = i === i0 ? 1 : 0.35; T.courbe(S, xs, ys, q[2], i === i0 ? 3.6 : 1.8); S.ctx.globalAlpha = 1; });
      var q = L[i0], lm = 2897.77 / q[0], x = Math.log10(lm), y = M(lm, q[0]); T.rond(S, x, y, 5.5, q[2], '#fff'); e.texte(longueur(lm)); e.e.style.color = q[2]; e.pose(x + (i0 === 5 ? -0.1 : 0.12), y + 1.05, i0 === 5 ? 'e' : 's');
      dire(info, 'À ' + b((q[0] < 10 ? nf(q[0], 1) : P.milliers(q[0])) + ' K') + ', maximum à ' + b(longueur(lm)) + '. Un carré de 1 m rayonne ' + b(puissance(5.670374e-8 * Math.pow(q[0], 4))) + '.<br>' + TXT[i0]);
    }
    function puissance(w) { return w < 1e-3 ? nf(w * 1e6, 1) + ' µW' : w < 1e4 ? nf(w, 0) + ' W' : w < 1e6 ? nf(w / 1000, 0) + ' kW' : w < 1e9 ? nf(w / 1e6, w < 1e7 ? 1 : 0) + ' MW' : nf(w / 1e9, 0) + ' GW'; }
    var info = T.infos(host, 'À <b>30 000 K</b>, maximum à <b>00,00 µm</b>. Un carré de 1 m rayonne <b>00,0 MW</b>.<br>Vous brillez, en infrarouge. Une caméra thermique vous voit dans le noir.'), bs = T.boutons(T.commandes(host));
    T.choix(bs, L.map(function (q, i) { return [i, q[1]]; }), i0, function (i) { i0 = i; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  T.poser({ 'pl-forge': Forge, 'pl-four': Four, 'pl-corde': Corde, 'pl-vases': Vases, 'pl-marches': Marches, 'pl-produit': Produit, 'pl-univers': Univers });
})();
