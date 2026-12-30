/* TQC, partie 5 : phases sur un réseau et champ de jauge (tq-jauge), tour de quatre villes (tq-tour). Nécessite dynsys.js et commun.js.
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
    var info = T.infos(host, 'Énergie, somme de tous les désaccords : <b>00,00</b> (avant brouillage : 00,00).<br>Lien à la loupe : A = <b>−000°</b>, désaccord <b>000°</b>, énergie <b>0,00</b>.'), ctl = T.commandes(host);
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
      info.innerHTML = 'Énergie, somme de tous les désaccords : <b style="color:' + (E > E0 + 0.5 ? C.rose : C.vert) + '">' + nf(E, 2) + '</b> (avant brouillage : ' + nf(E0, 2) + ').<br>Lien à la loupe : ' + (part > 0 ? 'A = <b>' + nf(A * deg, 0).replace('-', '−') + '°</b>, ' : '') + 'désaccord <b>' + nf(Math.abs(e) * deg, 0) + '°</b>, énergie <b>' + nf(1 - Math.cos(e), 2) + '</b>.';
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
    T.choix(b1, [[false, 'Sans champ A'], [true, 'A s\'ajuste']], false, function (v) { file = null; but = v ? 1 : 0; if (T.calme) part = but; dessiner(); });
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
        (vides === 4 ? 'Plus aucune route ne tourne rien&nbsp;: <b>A a disparu</b>.' : vides === 3 && F ? 'Trois routes ne tournent plus rien, la quatrième garde les <b>' + F + '°</b>.' :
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
  T.poser({ 'tq-jauge': Jauge, 'tq-tour': Tour });
})();
