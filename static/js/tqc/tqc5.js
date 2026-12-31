/* TQC, partie 5 : phases sur un réseau et champ de jauge (tq-jauge), tour de quatre villes (tq-tour), solénoïde contourné (tq-solenoide). Nécessite dynsys.js et commun.js.
   Lien rose = désaccord entre deux flèches voisines, donc énergie ; pastille violette = taux de change A porté par le lien. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU, NX = 5, NY = 4;

  function Jauge(host) {
    var th, be, part = 0, but = 0, E0, sel = [1, 1, 0], file = null, d = T.duo(host);
    d[0].style.flex = '2 1 18rem'; d[1].style.flex = '1 1 11rem'; d[1].style.alignSelf = 'center';
    var S = T.cadre(d[0], 3.8 / 4.8, [-0.4, NX - 0.6, -0.4, NY - 0.6], 'Réseau de flèches de phase ; les liens deviennent roses quand deux voisines sont en désaccord.', 460);
    var L = T.cadre(d[1], 1, [-1.06, 1.06, -1.06, 1.06], 'Le lien choisi, à la loupe : deux flèches voisines et leur désaccord.', 200);
    var info = T.infos(host, 'Énergie, somme de tous les désaccords : <b>00,00</b> (avant brouillage : 00,00).<br>Lien à la loupe : <span class="sym"><i>A</i></span> = <b>−000°</b>, désaccord <b>000°</b>, énergie <b>0,00</b>.'), ctl = T.commandes(host);
    function id(i, j) { return j * NX + i; }
    function r(a) { return a - TAU * Math.round(a / TAU); }
    function init() {
      th = []; be = []; file = null;
      for (var j = 0; j < NY; j++) for (var i = 0; i < NX; i++) { th[id(i, j)] = 0.7 + 0.25 * i + 0.15 * j; be[id(i, j)] = 0; }
      E0 = energie();
    }
    function liens(f) { for (var j = 0; j < NY; j++) for (var i = 0; i < NX; i++) { if (i < NX - 1) f(i, j, 0); if (j < NY - 1) f(i, j, 1); } }
    // be = angle dont chaque flèche a été tournée ; A le compense, en entier (part = 1), pas du tout (0) ou en train de s'installer
    function taux(i, j, v) { return part * part * (3 - 2 * part) * r(be[id(i, j)] - be[v ? id(i, j + 1) : id(i + 1, j)]); }
    // désaccord d'un lien : la seconde flèche, convertie par A, moins la première
    function ecart(i, j, v) { return r(th[v ? id(i, j + 1) : id(i + 1, j)] + taux(i, j, v) - th[id(i, j)]); }
    function energie() { var e = 0; liens(function (i, j, v) { e += 1 - Math.cos(ecart(i, j, v)); }); return e; }
    function tourner(i, j, al) { th[id(i, j)] += al; be[id(i, j)] += al; }
    function secteur(S, x, y, R, a, da, coul) { var g = S.ctx; g.fillStyle = coul; g.beginPath(); g.moveTo(S.px(x), S.py(y)); g.arc(S.px(x), S.py(y), R, -a, -(a + da), da > 0); g.closePath(); g.fill(); }
    function dessiner() {
      T.effacer(S); var g = S.ctx, i, j, u = Math.abs(S.px(1) - S.px(0));
      liens(function (i, j, v) {
        var k = Math.sqrt((1 - Math.cos(ecart(i, j, v))) / 2), x = i + (v ? 0 : 1), y = j + (v ? 1 : 0);
        T.trait(S, i, j, x, y, C.pale, 2); if (k > 0.01) T.trait(S, i, j, x, y, 'rgba(151,14,83,' + Math.min(1, 0.2 + 1.2 * k).toFixed(2) + ')', 2 + 9 * k);
      });
      for (j = 0; j < NY; j++) for (i = 0; i < NX; i++) {
        T.rond(S, i, j, 0.27 * u, '#fff', C.pale);
        var a = th[id(i, j)]; T.fleche(S, i - 0.22 * Math.cos(a), j - 0.22 * Math.sin(a), i + 0.25 * Math.cos(a), j + 0.25 * Math.sin(a), C.bleu, 2.2, 7);
      }
      liens(function (i, j, v) {
        var x = i + (v ? 0.17 : 0.5), y = j + (v ? 0.5 : 0.17), A = r(taux(i, j, v)), ici = sel[0] === i && sel[1] === j && sel[2] === v, dec = 0.09 * Math.min(1, 4 * part);
        if (part > 0) { g.globalAlpha = Math.min(1, 4 * part); T.rond(S, x, y, 0.105 * u, '#fff', C.gris); if (Math.abs(A) > 0.01) secteur(S, x, y, 0.105 * u - 1, Math.PI / 2, A, C.violet); g.globalAlpha = 1; }
        if (ici) { g.strokeStyle = C.encre; g.lineWidth = 2; g.beginPath(); g.arc(S.px(i + (v ? dec : 0.5)), S.py(j + (v ? 0.5 : dec)), 0.215 * u, 0, TAU); g.stroke(); }
      });
      loupe();
    }
    function loupe() {
      var i = sel[0], j = sel[1], v = sel[2], a1 = th[id(i, j)], a2 = th[v ? id(i, j + 1) : id(i + 1, j)], A = r(taux(i, j, v)), e = ecart(i, j, v), u = Math.abs(L.px(1) - L.px(0));
      T.effacer(L); T.rond(L, 0, 0, u, '#fff', C.gris); secteur(L, 0, 0, 0.96 * u, a1, e, 'rgba(151,14,83,.28)');
      if (Math.abs(A) > 0.01) {
        T.fleche(L, 0, 0, 0.85 * Math.cos(a2), 0.85 * Math.sin(a2), C.gris, 2, 9);
        var g = L.ctx; g.strokeStyle = C.violet; g.lineWidth = 2; g.setLineDash([4, 4]); g.beginPath(); g.arc(L.px(0), L.py(0), 0.5 * u, -a2, -(a2 + A), A > 0); g.stroke(); g.setLineDash([]);
      }
      T.fleche(L, 0, 0, 0.92 * Math.cos(a2 + A), 0.92 * Math.sin(a2 + A), part > 0 ? C.violet : C.gris, 2.8, 11); T.fleche(L, 0, 0, 0.92 * Math.cos(a1), 0.92 * Math.sin(a1), C.bleu, 2.8, 11);
      var E = energie(), deg = 180 / Math.PI;
      info.innerHTML = 'Énergie, somme de tous les désaccords : <b style="color:' + (E > E0 + 0.5 ? C.rose : C.vert) + '">' + nf(E, 2) + '</b> (avant brouillage : ' + nf(E0, 2) + ').<br>Lien à la loupe : ' + (part > 0 ? '<span class="sym"><i>A</i></span> = <b>' + nf(A * deg, 0).replace('-', '−') + '°</b>, ' : '') + 'désaccord <b>' + nf(Math.abs(e) * deg, 0) + '°</b>, énergie <b>' + nf(1 - Math.cos(e), 2) + '</b>.';
    }
    // chaque flèche i tourne de als[i] en une seconde
    function lancer(als) {
      file = { als: als, reste: 1 }; if (T.calme) { part = but; avancer(1); }
    }
    function avancer(q) {
      q = Math.min(q, file.reste); for (var j = 0; j < NY; j++) for (var i = 0; i < NX; i++) tourner(i, j, q * file.als[id(i, j)]);
      file.reste -= q; if (file.reste < 1e-6) file = null; dessiner();
    }
    var b1 = T.boutons(ctl), b2 = T.boutons(ctl);
    T.choix(b1, [[false, 'Sans champ <span class="sym"><i>A</i></span>'], [true, '<span class="sym"><i>A</i></span> s\'ajuste']], false, function (v) { file = null; but = v ? 1 : 0; if (T.calme) part = but; dessiner(); });
    D.bouton(b2, 'Tout tourner', function () { lancer(th.map(function () { return 0.9; })); });
    D.bouton(b2, 'Brouiller', function () { lancer(th.map(function () { return (Math.random() - 0.5) * TAU; })); });
    D.bouton(b2, '↺', function () { init(); dessiner(); });
    var der = null;
    T.glisser(S, function (x, y) {
      var i = Math.round(x), j = Math.round(y);
      if (i >= 0 && j >= 0 && i < NX && j < NY && Math.hypot(x - i, y - j) < 0.3) { der = [i, j, Math.atan2(y - j, x - i)]; tourner(i, j, 0.5); dessiner(); return true; }
      var m = 0.4; liens(function (i, j, v) { var q = Math.hypot(x - i - (v ? 0 : 0.5), y - j - (v ? 0.5 : 0)); if (q < m) { m = q; sel = [i, j, v]; } }); dessiner(); return false;
    }, function (x, y) { var a = Math.atan2(y - der[1], x - der[0]); tourner(der[0], der[1], r(a - der[2])); der[2] = a; dessiner(); });
    init(); dessiner(); T.suivre([S, L], dessiner);
    T.animer(host, function (dt) {
      if (part !== but) { part = but > part ? Math.min(1, part + dt / 2.2) : Math.max(0, part - dt / 2.2); dessiner(); } else if (file) avancer(dt);
    }, null, true);
  }
  /* Quatre villes en carré : une flèche fait le tour, chaque route la tourne de son taux a[k].
     Changer l'origine de la ville k (angle al[k]) ajoute à la route qui y arrive ce qu'il retire à celle qui en part. */
  function Tour(host) {
    var V = [[0, 0], [1, 0], [1, 1], [0, 1]], P = [[0.5, -0.2], [1.2, 0.5], [0.5, 1.2], [-0.2, 0.5]], RAD = Math.PI / 180;
    var al = [0, 0.95, -0.35, 0.6], flux = 60 * RAD, p = 0, enTour = true, file = [], a, d = T.duo(host);
    var S = T.cadre(d[0], 1, [-0.42, 1.42, -0.42, 1.42], 'Quatre villes en carré ; une flèche en fait le tour et tourne sur chaque route.', 300);
    var L = T.cadre(d[1], 1, [-1.1, 1.1, -1.1, 1.1], 'La flèche voyageuse, en grand : les rotations de chaque route mises bout à bout.', 260);
    var info = T.infos(host, 'Les quatre routes : −000° + 000° − 000° + 000° = <b>000°</b>.<br>Trois routes ne tournent plus rien, la quatrième garde les <b>000°</b>.'), ctl = T.commandes(host);
    T.etq(S, 'départ', 0, -0.33, 'c', C.bleu);
    function r(x) { return x - TAU * Math.round(x / TAU); }
    // les taux, ramenés à moins d'un demi-tour sans changer leur somme
    function taux() {
      a = []; var k, t = -flux;
      for (k = 0; k < 4; k++) { a[k] = r(al[(k + 1) % 4] - al[k] + (k === 3 ? flux : 0)); t += a[k]; }
      for (var n = Math.round(t / TAU); n; n -= Math.sign(n)) { var m = 0; for (k = 1; k < 4; k++) if (a[k] * n > a[m] * n) m = k; a[m] -= TAU * Math.sign(n); }
    }
    function secteur(S, x, y, R, a0, da, coul) { var g = S.ctx; g.fillStyle = coul; g.beginPath(); g.moveTo(S.px(x), S.py(y)); g.arc(S.px(x), S.py(y), R, -a0, -(a0 + da), da > 0); g.closePath(); g.fill(); }
    function aig(x, y, R, t, coul, ep) { T.fleche(S, x - 0.8 * R * Math.cos(t), y - 0.8 * R * Math.sin(t), x + R * Math.cos(t), y + R * Math.sin(t), coul, ep || 2.4, 8); }
    function dessiner() {
      taux(); T.effacer(S); var g = S.ctx, u = Math.abs(S.px(1) - S.px(0)), k, c = [1.1 + al[0]], fini = p >= 4;
      for (k = 0; k < 4; k++) c.push(c[k] + a[k]);
      g.fillStyle = 'rgba(224,161,27,' + (0.5 * Math.min(1, flux / 2.1)).toFixed(3) + ')'; g.fillRect(S.px(0), S.py(1), u, u);
      for (k = 0; k < 4; k++) {
        var v = V[k], w = V[(k + 1) % 4], q = Math.max(0, Math.min(1, p - k));
        T.trait(S, v[0], v[1], w[0], w[1], C.pale, 4); if (q > 0) T.trait(S, v[0], v[1], v[0] + q * (w[0] - v[0]), v[1] + q * (w[1] - v[1]), C.violet, 2.5);
        T.rond(S, P[k][0], P[k][1], 0.1 * u, '#fff', C.gris); if (Math.abs(a[k]) > 0.01) secteur(S, P[k][0], P[k][1], 0.1 * u - 1, Math.PI / 2, a[k], C.violet);
      }
      for (k = 0; k < 4; k++) {
        T.rond(S, V[k][0], V[k][1], 0.19 * u, '#fff', k ? C.gris : C.bleu);
        if (!k && fini) secteur(S, 0, 0, 0.17 * u, c[0], c[4] - c[0] - TAU * Math.round((c[4] - c[0] - flux) / TAU), 'rgba(151,14,83,.28)');
        if (!k && fini) aig(0, 0, 0.16, c[4], C.rose);
        if (p >= k) aig(V[k][0], V[k][1], 0.16, c[k], k ? C.violet : C.bleu);
      }
      k = Math.min(3, Math.floor(p)); var f = Math.min(1, p - k), t = c[k] + f * a[k];
      if (!fini && f > 0) { var X = V[k][0] + f * (V[(k + 1) % 4][0] - V[k][0]), Y = V[k][1] + f * (V[(k + 1) % 4][1] - V[k][1]); T.rond(S, X, Y, 0.19 * u, 'rgba(255,255,255,.9)', C.violet); aig(X, Y, 0.16, t, C.violet, 3); }
      loupe(c, k, f, t, fini);
    }
    function loupe(c, k, f, t, fini) {
      T.effacer(L); var g = L.ctx, u = Math.abs(L.px(1) - L.px(0)), i;
      T.rond(L, 0, 0, u, '#fff', C.gris); if (fini) secteur(L, 0, 0, 0.42 * u, c[0], flux, 'rgba(151,14,83,.32)');
      // une route = un arc ; le rayon grandit d'une route à l'autre, un petit cran les relie
      for (i = 0; i <= k; i++) {
        var R = (0.52 + 0.12 * i) * u, fin = i < k ? c[i + 1] : t; g.strokeStyle = C.violet; g.lineWidth = 4; g.globalAlpha = i % 2 ? 0.55 : 1;
        g.beginPath(); g.arc(L.px(0), L.py(0), R, -c[i], -fin, fin > c[i]); g.stroke(); g.globalAlpha = 1;
        if (i < k) T.trait(L, (0.52 + 0.12 * i) * Math.cos(fin), (0.52 + 0.12 * i) * Math.sin(fin), (0.64 + 0.12 * i) * Math.cos(fin), (0.64 + 0.12 * i) * Math.sin(fin), C.violet, 1.5);
      }
      T.fleche(L, 0, 0, 0.97 * Math.cos(t), 0.97 * Math.sin(t), fini ? C.rose : C.violet, 3, 12); T.fleche(L, 0, 0, 0.97 * Math.cos(c[0]), 0.97 * Math.sin(c[0]), C.bleu, 3, 12);
      ecrire(c, fini);
    }
    function ecrire(c, fini) {
      var F = Math.round(flux / RAD), txt = '', av = 0, vides = 0, k;
      for (k = 0; k < 4; k++) { var x = Math.round((c[k + 1] - c[0]) / RAD), n = x - av; av = x; if (!n) vides++; txt += (k ? (n < 0 ? ' − ' : ' + ') : (n < 0 ? '−' : '')) + Math.abs(n) + '°'; }
      info.innerHTML = 'Les quatre routes : ' + txt + ' = <b style="color:' + (F ? C.rose : C.vert) + '">' + F + '°</b>.<br>' +
        (vides === 4 ? 'Plus aucune route ne tourne rien&nbsp;: <b><span class="sym"><i>A</i></span> a disparu</b>.' : vides === 3 && F ? 'Trois routes ne tournent plus rien, la quatrième garde les <b>' + F + '°</b>.' :
          !fini ? 'La flèche est en voyage…' : F ? 'La flèche revient tournée de <b>' + F + '°</b>.' : 'La flèche revient <b>comme elle était partie</b>.');
    }
    // file d'attente de rotations : [ville, angle ou fonction donnant l'angle, durée]
    function pas(dt) {
      var bouge = false;
      if (enTour) { p = Math.min(4, p + dt / 0.9); if (p >= 4) enTour = false; bouge = true; }
      if (file.length) {
        var o = file[0]; if (!o.de) { o.de = al.slice(); o.t = 0; o.vers = o.but(); }
        o.t = Math.min(1, o.t + dt / o.duree); var e = o.t * o.t * (3 - 2 * o.t);
        for (var k = 0; k < 4; k++) al[k] = o.de[k] + e * (o.vers[k] - o.de[k]);
        if (o.t >= 1) file.shift(); bouge = true;
      }
      if (bouge) dessiner();
    }
    function finir() { while (enTour || file.length) pas(10); }
    function demarrer() { if (T.calme) finir(); }
    D.slider(T.grille(ctl), 'rotation au bout du tour', 0, 120, 5, 60, function (v) { return v + '°'; }, function (v) { flux = v * RAD; dessiner(); });
    var b = T.boutons(ctl);
    D.bouton(b, 'Faire le tour', function () { file = []; p = 0; enTour = true; demarrer(); });
    D.bouton(b, 'Brouiller les origines', function () {
      file = [{ duree: 1, but: function () { return al.map(function (x, k) { return (k % 2 ? 1 : -1) * (Math.random() < 0.7 ? 1 : -1) * (0.3 + 0.8 * Math.random()); }); } }]; demarrer();
    });
    D.bouton(b, 'Vider les pastilles', function () {
      file = [1, 2, 3].map(function (k) { return { duree: 0.9, but: function () { taux(); var v = al.slice(); v[k] -= a[k - 1]; return v; } }; }); demarrer();
    });
    var der = null;
    T.glisser(S, function (x, y) {
      for (var k = 0; k < 4; k++) if (Math.hypot(x - V[k][0], y - V[k][1]) < 0.26) { file = []; der = [k, Math.atan2(y - V[k][1], x - V[k][0])]; return true; }
      return false;
    }, function (x, y) { var v = V[der[0]], t = Math.atan2(y - v[1], x - v[0]); al[der[0]] += r(t - der[1]); der[1] = t; dessiner(); });
    dessiner(); if (T.calme) finir(); T.suivre([S, L], dessiner);
    T.animer(host, pas, null, true);
  }
  /* Un électron contourne un solénoïde des deux côtés à la fois. Hors du solénoïde, A = Φ f(angle)/r, perpendiculaire au rayon :
     B y est nul quelle que soit f, et f d'intégrale 1 sur un tour. Choisir f, c'est choisir les origines.
     cote : 0 = A tout autour (f constante), 1 = A au-dessus seulement, -1 = au-dessous seulement. */
  function Solenoide(host) {
    var RAD = Math.PI / 180, PI = Math.PI, H = 0.66, KAP = TAU / 0.46, flux = 120 * RAD, cote = 0, but = 0, p = 0, enRoute = true, d = T.duo(host);
    d[0].style.flex = '2.3 1 19rem'; d[1].style.flex = '1 1 10rem'; d[1].style.alignSelf = 'center';
    var S = T.cadre(d[0], 1.9 / 2.95, [-0.18, 2.77, -0.95, 0.95], 'Un solénoïde vu par le bout ; deux chemins le contournent et se rejoignent sur un écran rayé de franges.', 480);
    var L = T.cadre(d[1], 1, [-1.1, 1.1, -1.1, 1.1], 'Les deux flèches à leur arrivée, et l\'écart entre elles.', 190);
    var info = T.infos(host, 'Par le haut : <b>−000°</b>. Par le bas : <b>+000°</b>. Écart : <b>000°</b>.<br>Au centre de l\'écran, les deux flèches s\'annulent.'), ctl = T.commandes(host);
    T.etq(S, '<span class="sym"><b><i>B</i></b></span>', 1, 0, 'c', '#8A4B00');
    function f(t) { var m = Math.abs(cote), haut = Math.sin(t) > 0, b = Math.sin(t) * Math.sin(t) * 2 / PI; return (1 - m) / TAU + m * ((cote > 0) === haut ? b : 0); }
    // rotation reçue par la voyageuse, partie de la gauche (angle PI), quand elle est arrivée à l'angle u du départ (0 à PI)
    function rot(haut, u) { var m = Math.abs(cote); return (haut ? -1 : 1) * flux * ((1 - m) * u / TAU + m * ((cote > 0) === haut ? (u - Math.sin(2 * u) / 2) / PI : 0)); }
    function lieu(haut, q) { var x = 2 * q, y = H * Math.sin(PI * q); return [x, haut ? y : -y, Math.atan2(y, 1 - x)]; }
    function eclat(y) { var c = Math.cos((KAP * y + flux) / 2); return c * c; }
    function env(y) { return Math.exp(-y * y / 0.42); }
    function secteur(S, x, y, R, a0, da, coul) { var g = S.ctx; g.fillStyle = coul; g.beginPath(); g.moveTo(S.px(x), S.py(y)); g.arc(S.px(x), S.py(y), R, -a0, -(a0 + da), da > 0); g.closePath(); g.fill(); }
    function dessiner() {
      T.effacer(S); var g = S.ctx, u = Math.abs(S.px(1) - S.px(0)), i, j, q, y;
      // écran : bande de franges, puis courbe sous son enveloppe
      for (i = 0; i < S.H; i++) { y = S.iy(i + 0.5); g.globalAlpha = eclat(y) * env(y); g.fillStyle = C.encre; g.fillRect(S.px(2.12), i, 0.14 * u, 1.2); } g.globalAlpha = 1;
      g.strokeStyle = C.gris; g.lineWidth = 1; g.strokeRect(S.px(2.12), S.py(0.93), 0.14 * u, 1.86 * u);
      var xs = [], xe = [], ys = []; for (i = 0; i <= 200; i++) { y = -0.93 + 1.86 * i / 200; ys.push(y); xs.push(2.31 + 0.4 * eclat(y) * env(y)); xe.push(2.31 + 0.4 * env(y)); }
      T.courbe(S, xe, ys, C.gris, 1.2, [4, 4]); T.courbe(S, xs, ys, C.encre, 2);
      T.trait(S, 2, 0, 2.75, 0, C.gris, 1, [2, 3]);
      y = -flux / KAP; T.rond(S, 2.31 + 0.4 * env(y), y, 4.5, C.rose);
      // le champ A : petites flèches autour du solénoïde
      for (j = 0; j < 2; j++) for (i = 0; i < 12; i++) {
        var R = j ? 0.47 : 0.31, t = (i + 0.5) * TAU / 12, l = Math.min(0.13 * flux * f(t) / R, 0.47 * R);
        if (l > 0.006) T.fleche(S, 1 + R * Math.cos(t) + l / 2 * Math.sin(t), R * Math.sin(t) - l / 2 * Math.cos(t), 1 + R * Math.cos(t) - l / 2 * Math.sin(t), R * Math.sin(t) + l / 2 * Math.cos(t), C.violet, 1.8, 6);
      }
      T.rond(S, 1, 0, 0.17 * u, '#fff', C.ocre); g.globalAlpha = 0.55 * flux / TAU + 0.05; T.rond(S, 1, 0, 0.17 * u, '#E0A21B'); g.globalAlpha = 1;
      // les deux chemins et leurs flèches
      [true, false].forEach(function (haut) {
        var col = haut ? C.bleu : C.vert, X = [], Y = [], Xp = [], Yp = [], k, w;
        for (k = 0; k <= 60; k++) { w = lieu(haut, k / 60); X.push(w[0]); Y.push(w[1]); if (k / 60 <= p) { Xp.push(w[0]); Yp.push(w[1]); } }
        T.courbe(S, X, Y, C.pale, 2.5); if (Xp.length > 1) T.courbe(S, Xp, Yp, col, 2);
        function poser(q, gros) {
          w = lieu(haut, q); var a = PI / 2 + rot(haut, w[2]), c = gros ? 0.105 : 0.09;
          T.rond(S, w[0], w[1], c * u, '#fff', gros ? col : C.gris); T.fleche(S, w[0] - 0.75 * c * Math.cos(a), w[1] - 0.75 * c * Math.sin(a), w[0] + 0.85 * c * Math.cos(a), w[1] + 0.85 * c * Math.sin(a), col, gros ? 2.4 : 1.8, 7);
        }
        [0.17, 0.34, 0.5, 0.66, 0.83].forEach(function (q) { if (q <= p) poser(q, false); });
        if (p > 0 && p < 1) poser(p, true);
      });
      T.rond(S, 0, 0, 0.1 * u, '#fff', C.encre); T.fleche(S, 0, -0.07, 0, 0.08, C.encre, 2.2, 7); T.rond(S, 2, 0, 4, p >= 1 ? C.rose : C.gris);
      arrivee();
    }
    function arrivee() {
      var w = lieu(true, p), v = p >= 1 ? PI : p <= 0 ? 0 : w[2], h = rot(true, v), b = rot(false, v), u = Math.abs(L.px(1) - L.px(0)), g = L.ctx;
      T.effacer(L); T.rond(L, 0, 0, u, '#fff', C.gris); secteur(L, 0, 0, 0.5 * u, PI / 2 + h, b - h, 'rgba(151,14,83,.3)');
      T.trait(L, 0, 0, 0, 0.97, C.gris, 1.2, [3, 4]);
      T.fleche(L, 0, 0, 0.95 * Math.cos(PI / 2 + b), 0.95 * Math.sin(PI / 2 + b), C.vert, 3, 12); T.fleche(L, 0, 0, 0.95 * Math.cos(PI / 2 + h), 0.95 * Math.sin(PI / 2 + h), C.bleu, 3, 12);
      function deg(x) { var n = Math.round(x / RAD); return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n) + '°'; }
      var B = Math.round(rot(false, PI) / RAD), F = Math.round(flux / RAD), e = eclat(0), H1 = B - F, fini = p >= 1;
      info.innerHTML = 'Par le haut : <b style="color:' + C.bleu + '">' + deg(fini ? H1 * RAD : h) + '</b>. Par le bas : <b style="color:' + C.vert + '">' + deg(fini ? B * RAD : b) + '</b>. Écart : <b style="color:' + C.rose + '">' + Math.round((b - h) / RAD) + '°</b>.<br>' +
        (!fini ? 'L\'électron est en route, des deux côtés.' : 'Au centre de l\'écran, les deux flèches ' + (e > 0.995 ? '<b>s\'ajoutent</b>.' : e < 0.005 ? '<b>s\'annulent</b>.' : e > 0.5 ? 's\'aident encore un peu.' : 'se contrarient.'));
    }
    D.slider(T.grille(ctl), 'flux enfermé <span class="sym"><i>q</i>Φ</span>', 0, 360, 5, 120, function (v) { return v + '°'; }, function (v) { flux = v * RAD; dessiner(); });
    var b1 = T.boutons(ctl), b2 = T.boutons(ctl);
    T.choix(b1, [[0, '<span class="sym"><b><i>A</i></b></span> tout autour'], [1, '<span class="sym"><b><i>A</i></b></span> en haut seulement'], [-1, '<span class="sym"><b><i>A</i></b></span> en bas seulement']], 0, function (v) { but = v; if (T.calme) cote = v; dessiner(); });
    D.bouton(b2, 'Envoyer un électron', function () { p = 0; enRoute = true; if (T.calme) { p = 1; enRoute = false; } dessiner(); });
    if (T.calme) { p = 1; enRoute = false; }
    dessiner(); T.suivre([S, L], dessiner);
    T.animer(host, function (dt) {
      var bouge = false;
      if (enRoute) { p = Math.min(1, p + dt / 3.5); if (p >= 1) enRoute = false; bouge = true; }
      if (cote !== but) { cote = but > cote ? Math.min(but, cote + dt / 1.2) : Math.max(but, cote - dt / 1.2); bouge = true; }
      if (bouge) dessiner();
    }, null, true);
  }
  /* Interféromètre à neutrons : le même neutron prend les deux chemins, celui du haut fait tourner son spin d'un angle al.
     Le spineur tourne de al/2 : les deux moitiés se retrouvent avec les flèches [0, 1] et [sin(al/2), cos(al/2)] ;
     la part qui sort en haut est |(a + b)/2|² = (1 + cos(al/2))/2, quel que soit le spin de départ. */
  function Neutrons(host) {
    var RAD = Math.PI / 180, PI = Math.PI, al = 0, but = null, p = 0, sortie = 0, eclair = [0, 0], d = T.duo(host);
    var X1 = 0.5, X2 = 1.5, X3 = 2.5, H = 0.6, Z1 = 1.58, Z2 = 2.08;
    d[0].style.flex = '2.3 1 19rem'; d[1].style.flex = '1 1 10rem'; d[1].style.alignSelf = 'center';
    var S = T.cadre(d[0], 1.8 / 3.57, [-0.12, 3.45, -0.92, 0.88], 'Trois lames de silicium séparent un neutron en deux moitiés, puis les réunissent. Sur le chemin du haut, un champ magnétique fait tourner le spin. Deux détecteurs attendent à la sortie.', 500);
    var L = T.cadre(d[1], 1, [-1.1, 1.1, -1.1, 1.1], 'Les flèches des deux moitiés du neutron à leurs retrouvailles : celle du chemin du haut a tourné moitié moins que le spin.', 180);
    var K = T.cadre(host, 0.27, [-34, 748, -0.3, 1.12], 'Part des neutrons reçus en haut selon la rotation du spin : maximale à 0°, nulle à 360°, de nouveau maximale à 720°.', 560);
    var info = T.infos(host, 'Spin tourné de <b>000°</b>, flèche du neutron tournée de <b>000°</b>.<br>En haut : <b>000 %</b> des neutrons. En bas : <b>000 %</b>.'), ctl = T.commandes(host);
    T.etq(S, '<span class="sym"><b><i>B</i></b></span>', (Z1 + Z2) / 2, 0.76, 'c', '#8A4B00');
    T.etq(S, 'haut', 3.2, 0.72, 'c', C.rose); T.etq(S, 'bas', 3.2, -0.78, 'c', C.encre);
    [0, 360, 720].forEach(function (v) { T.etq(K, v + '°', v, -0.17, v === 720 ? 'e' : v ? 'c' : 's', C.doux); });
    function part() { return (1 + Math.cos(al / 2)) / 2; }
    // hauteur du chemin du haut à l'abscisse x ; celui du bas est son symétrique
    function haut(x) { return x < X1 ? H * (x - X1) : x < X2 ? H * (x - X1) : H * (X3 - x); }
    function tourne(x) { return al * Math.max(0, Math.min(1, (x - Z1) / (Z2 - Z1))); }
    function spin(x, y, a, coul, c, plein) {
      var u = Math.abs(S.px(1) - S.px(0)), t = PI / 2 - a; T.rond(S, x, y, c * u, plein || '#fff', coul);
      T.fleche(S, x - 0.75 * c * Math.cos(t), y - 0.75 * c * Math.sin(t), x + 0.85 * c * Math.cos(t), y + 0.85 * c * Math.sin(t), coul, 2.2, 7);
    }
    function dessiner() {
      T.effacer(S); var g = S.ctx, u = Math.abs(S.px(1) - S.px(0)), P = part(), i, x, y;
      // zone de champ
      g.fillStyle = 'rgba(224,161,27,' + (0.12 + 0.3 * al / (4 * PI)).toFixed(3) + ')'; g.strokeStyle = C.ocre; g.lineWidth = 1.2;
      g.beginPath(); g.rect(S.px(Z1), S.py(0.66), (Z2 - Z1) * u, 0.52 * u); g.fill(); g.stroke();
      // chemins et lames
      T.trait(S, 0, haut(0), X1, 0, C.gris, 2); T.trait(S, X1, 0, X2, H, C.bleu, 2); T.trait(S, X2, H, X3, 0, C.bleu, 2);
      T.trait(S, X1, 0, X2, -H, C.vert, 2); T.trait(S, X2, -H, X3, 0, C.vert, 2);
      g.globalAlpha = 0.12 + 0.88 * P; T.trait(S, X3, 0, 3.12, 0.62 * H, C.rose, 2.5); g.globalAlpha = 0.12 + 0.88 * (1 - P); T.trait(S, X3, 0, 3.12, -0.62 * H, C.encre, 2.5); g.globalAlpha = 1;
      [X1, X2, X3].forEach(function (x) { g.fillStyle = '#CBD5E1'; g.fillRect(S.px(x) - 0.035 * u, S.py(0.82), 0.07 * u, 1.64 * u); });
      // détecteurs : une jauge remplie selon la part reçue
      [[0.37, P, C.rose], [-0.37, 1 - P, C.encre]].forEach(function (q, k) {
        var h = 0.44, x0 = S.px(3.12), y0 = S.py(q[0] - h / 2); g.fillStyle = '#fff'; g.fillRect(x0, y0 - h * u, 0.16 * u, h * u);
        g.fillStyle = q[2]; g.globalAlpha = 0.75; g.fillRect(x0, y0 - q[1] * h * u, 0.16 * u, q[1] * h * u); g.globalAlpha = 1;
        g.strokeStyle = q[2]; g.lineWidth = 1.4; g.strokeRect(x0, y0 - h * u, 0.16 * u, h * u);
        if (eclair[k] > 0) { g.globalAlpha = eclair[k]; g.strokeStyle = '#E0A21B'; g.lineWidth = 5; g.strokeRect(x0 - 2, y0 - h * u - 2, 0.16 * u + 4, h * u + 4); g.globalAlpha = 1; }
      });
      // spins posés le long des chemins
      [0.95, 1.72, 1.94, 2.27].forEach(function (x) { spin(x, haut(x), tourne(x), C.bleu, 0.078); });
      [0.95, 2.05].forEach(function (x) { spin(x, -haut(x), 0, C.vert, 0.078); });
      // le neutron en route
      if (!T.calme) {
        x = 3.12 * p;
        if (x < X1) spin(x, haut(x), 0, C.encre, 0.1, '#FFF6DD');
        else if (x < X3) { spin(x, haut(x), tourne(x), C.bleu, 0.1, '#FFF6DD'); spin(x, -haut(x), 0, C.vert, 0.1, '#FFF6DD'); }
        else { y = 0.62 * H * (x - X3) / 0.62; T.rond(S, x, sortie ? -y : y, 0.06 * u, '#E0A21B', sortie ? C.encre : C.rose); }
      }
      cadran(); graphe(P);
      info.innerHTML = 'Spin tourné de <b>' + Math.round(al / RAD) + '°</b>, flèche du neutron tournée de <b style="color:' + C.bleu + '">' + Math.round(al / RAD / 2) + '°</b>.<br>En haut : <b style="color:' + C.rose + '">' + Math.round(100 * P) + ' %</b> des neutrons. En bas : <b>' + (100 - Math.round(100 * P)) + ' %</b>.';
    }
    function cadran() {
      var u = Math.abs(L.px(1) - L.px(0)), g = L.ctx, t = PI / 2 - al / 2;
      T.effacer(L); T.rond(L, 0, 0, u, '#fff', C.gris);
      if (al > 0.01) { g.fillStyle = 'rgba(11,79,124,.13)'; g.beginPath(); g.moveTo(L.px(0), L.py(0)); g.arc(L.px(0), L.py(0), 0.45 * u, -PI / 2, -PI / 2 + al / 2); g.closePath(); g.fill(); }
      T.fleche(L, 0, 0, 0.47 * Math.cos(t), 0.47 * (1 + Math.sin(t)), C.rose, 4.5, 13);
      T.fleche(L, 0, 0, 0, 0.94, C.vert, 3, 12); T.fleche(L, 0, 0, 0.94 * Math.cos(t), 0.94 * Math.sin(t), C.bleu, 3, 12);
    }
    function graphe(P) {
      T.effacer(K); var a = al / RAD;
      T.trait(K, 0, 0, 720, 0, C.gris, 1.2); [0, 360, 720].forEach(function (v) { T.trait(K, v, 0, v, 1, C.pale, 1.2); });
      T.trace(K, function (x) { return (1 + Math.cos(x * RAD)) / 2; }, 0, 720, 160, C.gris, 1.6, [5, 5]);
      T.trace(K, function (x) { return (1 + Math.cos(x * RAD / 2)) / 2; }, 0, 720, 160, C.rose, 2.4);
      T.rond(K, a, P, 5.5, C.rose, '#fff');
    }
    var cur = D.slider(T.grille(ctl), 'rotation du spin <span class="sym"><i>θ</i></span>', 0, 720, 10, 0, function (v) { return v + '°'; }, function (v) { but = null; al = v * RAD; dessiner(); });
    var b = T.boutons(ctl);
    [[0, 'Aucun tour'], [360, 'Un tour'], [720, 'Deux tours']].forEach(function (q) {
      D.bouton(b, q[1], function () { but = q[0] * RAD; if (!anim.anime) { al = but; but = null; cur.set(q[0]); dessiner(); } });
    });
    dessiner(); T.suivre([S, L, K], dessiner);
    var anim = T.animer(host, function (dt) {
      if (but !== null) { al = but > al ? Math.min(but, al + 2.2 * dt) : Math.max(but, al - 2.2 * dt); if (al === but) but = null; cur.set(Math.round(al / RAD / 10) * 10); }
      var x = 3.12 * p; p += dt / 3.4;
      if (x < X3 && 3.12 * p >= X3) sortie = Math.random() < part() ? 0 : 1;
      if (p >= 1) { p = 0; eclair[sortie] = 1; }
      eclair = eclair.map(function (e) { return Math.max(0, e - 1.6 * dt); });
      dessiner();
    }, b);
  }
  T.poser({ 'tq-jauge': Jauge, 'tq-tour': Tour, 'tq-solenoide': Solenoide, 'tq-neutrons': Neutrons });
})();
