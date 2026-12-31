/* Animations de la page maths/algebre/groupes : gg-reseau, gg-trois, gg-pas.
   S'appuie sur dynsys.js (window.Dyn) et tqc/commun.js (window.TQC). */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC;
  if (!D || !T) return;
  var C = T.C, TAU = D.TAU;
  function nf(x, n) { return x.toFixed(n).replace('.', ',').replace('-', '−'); }

  /* Restriction cristallographique : A et B sont les deux nœuds les plus proches. On tourne B autour de A, et A autour
     de B dans l'autre sens. Les nœuds obtenus sont à la distance |1 − 2 cos θ| (AB = 1). */
  function Reseau(host) {
    var n = 5, t = T.calme ? 1 : 0;
    var S = T.cadre(host, 1.75 / 3.9, [-1.45, 2.45, -0.4, 1.35], 'Deux nœuds voisins A et B, et les nœuds A prime et B prime obtenus en faisant tourner chacun autour de l\'autre.', 560);
    var info = T.infos(host, ['Ordre 0, angle 000° : <span class="sym"><i>A</i>′<i>B</i>′</span> = <b>0,00</b> × <span class="sym"><i>AB</i></span>.<br><b>Deux nœuds trop proches : impossible.</b>']), b = T.boutons(T.commandes(host));
    var a1 = T.etq(S, '<span class="sym"><i>A</i></span>', 0, -0.2, 'c', C.bleu), b1 = T.etq(S, '<span class="sym"><i>B</i></span>', 1, -0.2, 'c', C.vert);
    var a2 = T.etq(S, '<span class="sym"><i>A</i>′</span>', 0, 0, 'c', C.bleu), b2 = T.etq(S, '<span class="sym"><i>B</i>′</span>', 0, 0, 'c', C.vert);
    function arc(cx, de, vers, coul) {
      var xs = [], ys = []; for (var i = 0; i <= 40; i++) { var u = de + (vers - de) * i / 40; xs.push(cx + Math.cos(u)); ys.push(Math.sin(u)); }
      T.courbe(S, xs, ys, coul, 1.4, [4, 4]);
    }
    function dessiner() {
      var th = TAU / n, u = th * t, B = [Math.cos(u), Math.sin(u)], A = [1 - Math.cos(u), Math.sin(u)], L = Math.abs(1 - 2 * Math.cos(th)), bon = L < 1e-6 || L > 1 - 1e-6, fini = t >= 1, col = bon ? C.vert : C.rouge;
      T.effacer(S);
      arc(0, 0, u, C.vert); arc(1, Math.PI, Math.PI - u, C.bleu);
      T.trait(S, 0, 0, 1, 0, C.encre, 3); T.trait(S, 0, 0, B[0], B[1], C.vert, 1.6); T.trait(S, 1, 0, A[0], A[1], C.bleu, 1.6);
      if (fini && L > 1e-6) T.trait(S, A[0], A[1], B[0], B[1], col, 5);
      T.rond(S, 0, 0, 7, C.bleu, '#fff'); T.rond(S, 1, 0, 7, C.vert, '#fff');
      T.rond(S, A[0], A[1], 7, C.bleu, '#fff'); T.rond(S, B[0], B[1], L < 1e-6 && fini ? 4 : 7, C.vert, '#fff');
      // étiquettes de part et d'autre, du côté extérieur
      var g = B[0] < A[0] - 1e-9 ? -1 : 1, bas = t < 0.12, h = n === 2 ? 0.2 : 0, d = Math.max(0.17, 17 / Math.abs(S.px(1) - S.px(0)));
      a2.voir(!bas); b2.voir(!bas); a2.pose(A[0] - g * (h ? 0 : d), A[1] + (h || 0.1)); b2.pose(B[0] + g * (h ? 0 : d), B[1] + (h || 0.1));
      info.innerHTML = 'Ordre ' + n + ', angle ' + Math.round(360 / n) + '° : ' + (fini ? '<span class="sym"><i>A</i>′<i>B</i>′</span> = <b style="color:' + col + '">' + (bon ? Math.round(L) : nf(L, 2)) + '</b> × <span class="sym"><i>AB</i></span>.<br>' +
        (bon ? (L < 1e-6 ? 'Un seul et même nœud : aucun problème.' : 'Une distance permise : aucun problème.') : '<b style="color:' + C.rouge + '">Deux nœuds trop proches : impossible.</b>') : 'on tourne…');
    }
    T.choix(b, [2, 3, 4, 5, 6, 7, 8].map(function (k) { return [k, 'ordre ' + k]; }), n, function (k) { n = k; t = T.calme ? 1 : 0; dessiner(); });
    dessiner(); T.suivre(S, dessiner);
    T.animer(host, function (dt) { if (t < 1) { t = Math.min(1, t + dt / 1.4); dessiner(); } }, null, true);
  }

  /* Trois nombres sur les sommets d'un triangle = leur moyenne partout + une flèche v du plan :
     chaque écart à la moyenne est la projection de v sur la direction du sommet. */
  function Trois(host) {
    var a = [1.2, -0.7, 0.4], op = null, X = [1.5, 5, 8.5], R = 0.95, E = [0, 1, 2].map(function (k) { var t = TAU / 4 + k * TAU / 3; return [Math.cos(t), Math.sin(t)]; });
    var S = T.cadre(host, 3.3 / 10, [0, 10, -1.45, 1.85], 'À gauche, trois nombres posés sur les sommets d\'un triangle ; au milieu, leur moyenne sur chaque sommet ; à droite, les écarts à la moyenne et la flèche qui les résume.', 660);
    var info = T.infos(host, 'Sur les sommets : <b>−0,00</b> ; <b>−0,00</b> ; <b>−0,00</b>.<br>Moyenne : <b>−0,00</b>. Écarts : <b>−0,00</b> ; <b>−0,00</b> ; <b>−0,00</b>.'), b = T.boutons(T.commandes(host));
    T.etq(S, '=', 3.25, 0, 'c', C.encre); T.etq(S, '+', 6.75, 0, 'c', C.encre);
    function place(k) {   // position du sommet k pendant une opération
      if (!op) return E[k];
      var q = op.t * op.t * (3 - 2 * op.t), c, s;
      if (op.s) return [E[k][0] * Math.cos(Math.PI * q), E[k][1]];
      c = Math.cos(q * TAU / 3); s = Math.sin(q * TAU / 3); return [E[k][0] * c - E[k][1] * s, E[k][0] * s + E[k][1] * c];
    }
    function triangle(x0, v) {
      var u = Math.abs(S.px(1) - S.px(0)), k, p = [0, 1, 2].map(place);
      for (k = 0; k < 3; k++) T.trait(S, x0 + R * p[k][0], R * p[k][1], x0 + R * p[(k + 1) % 3][0], R * p[(k + 1) % 3][1], C.pale, 2);
      for (k = 0; k < 3; k++) {
        T.rond(S, x0 + R * p[k][0], R * p[k][1], 0.46 * u, 'rgba(255,255,255,.85)', C.pale);
        T.rond(S, x0 + R * p[k][0], R * p[k][1], 0.46 * u * Math.sqrt(Math.min(1, Math.abs(v[k]) / 2)), v[k] < 0 ? C.rose : C.bleu);
      }
      return p;
    }
    function dessiner() {
      T.effacer(S); var m = (a[0] + a[1] + a[2]) / 3, e = a.map(function (x) { return x - m; }), p;
      triangle(X[0], a); triangle(X[1], [m, m, m]); p = triangle(X[2], e);
      var vx = 0, vy = 0; for (var k = 0; k < 3; k++) { vx += 2 / 3 * e[k] * p[k][0]; vy += 2 / 3 * e[k] * p[k][1]; }
      var l = 0.42; T.fleche(S, X[2] - l * vx, -l * vy, X[2] + l * vx, l * vy, C.ocre, 3.5, 11);
      function s(x) { return '<b>' + nf(Math.abs(x) < 0.005 ? 0 : x, 2) + '</b>'; }
      info.innerHTML = 'Sur les sommets : ' + a.map(s).join(' ; ') + '.<br>Moyenne : ' + s(m) + '. Écarts : ' + e.map(s).join(' ; ') + '.';
    }
    function finir() { a = op.s ? [a[0], a[2], a[1]] : [a[2], a[0], a[1]]; op = null; dessiner(); }
    function agir(s) { if (op) finir(); op = { s: s, t: 0 }; if (T.calme) finir(); }
    D.bouton(b, 'Tourner : <span class="sym"><i>r</i></span>', function () { agir(false); });
    D.bouton(b, 'Refléter : <span class="sym"><i>σ</i><sub>1</sub></span>', function () { agir(true); });
    D.bouton(b, 'Au hasard', function () { op = null; a = a.map(function () { return Math.round((Math.random() * 3 - 1.5) * 10) / 10; }); dessiner(); });
    D.bouton(b, 'Moyenne nulle', function () { if (op) finir(); var m = (a[0] + a[1] + a[2]) / 3; a = a.map(function (x) { return x - m; }); dessiner(); });
    var der = null;
    T.glisser(S, function (x, y) {
      if (op) return false;
      for (var k = 0; k < 3; k++) if (Math.hypot(x - X[0] - R * E[k][0], y - R * E[k][1]) < 0.6) { der = [k, y, a[k]]; return true; }
      return false;
    }, function (x, y) { a[der[0]] = Math.max(-2, Math.min(2, der[2] + 1.4 * (y - der[1]))); dessiner(); });
    dessiner(); T.suivre(S, dessiner);
    T.animer(host, function (dt) { if (op) { op.t = Math.min(1, op.t + dt / 1.1); if (op.t >= 1) finir(); else dessiner(); } }, null, true);
  }

  /* (1 + iθ/N)^N : N petits pas perpendiculaires au rayon, qui épousent le cercle quand N grandit */
  function Pas(host) {
    var N = 3, th = TAU / 3, deg = 360 / TAU;
    var S = T.cadre(host, 3.45 / 3.5, [-1.65, 1.85, -1.15, 2.3], 'Le cercle U(1), sa tangente en 1, et une ligne brisée de N pas qui s\'enroule sur le cercle.', 380);
    var info = T.infos(host, 'Arrivée : angle <b>000,0°</b> au lieu de 120°,<br>à la distance <b>0,000</b> du centre au lieu de 1.');
    T.etq(S, '<span class="sym">1</span>', 1.12, -0.13, 's', C.encre); T.etq(S, '<span class="sym">1 + i<i>θ</i></span>', 1.08, 2.13, 's', C.rose);
    T.etq(S, '<span class="sym">e<sup>i<i>θ</i></sup></span>', 0.72 * Math.cos(th), 0.72 * Math.sin(th), 'c', C.vert); T.etq(S, '<span class="sym">U(1)</span>', 0, -0.5, 'c', C.bleu);
    function dessiner() {
      T.effacer(S); var g = S.ctx, u = Math.abs(S.px(1) - S.px(0)), xs = [1], ys = [0], k;
      T.rond(S, 0, 0, u, '#F4F8FC', C.bleu); T.trait(S, 1, -1.1, 1, 2.27, C.rose, 1.5);
      g.strokeStyle = C.vert; g.globalAlpha = 0.35; g.lineWidth = 7; g.beginPath(); g.arc(S.px(0), S.py(0), u, 0, -th, true); g.stroke(); g.globalAlpha = 1;
      for (k = 0; k < N; k++) { var x = xs[k], y = ys[k]; xs.push(x - y * th / N); ys.push(y + x * th / N); }
      for (k = 0; k <= N; k++) if (N <= 12) T.trait(S, 0, 0, xs[k], ys[k], C.pale, 1);
      T.courbe(S, xs, ys, C.ocre, 2.4); if (N <= 30) for (k = 1; k < N; k++) T.rond(S, xs[k], ys[k], 3, C.ocre);
      T.rond(S, 1, th, 4.5, C.rose, '#fff'); T.rond(S, 1, 0, 5, C.encre, '#fff'); T.rond(S, Math.cos(th), Math.sin(th), 5.5, C.vert, '#fff'); T.rond(S, xs[N], ys[N], 5, C.ocre, '#fff');
      info.innerHTML = 'Arrivée : angle <b>' + nf(N * Math.atan(th / N) * deg, 1) + '°</b> au lieu de 120°,<br>à la distance <b>' + nf(Math.pow(1 + th * th / N / N, N / 2), 3) + '</b> du centre au lieu de 1.';
    }
    D.slider(T.grille(T.commandes(host)), 'nombre de pas <span class="sym"><i>N</i></span>', 1, 60, 1, N, function (v) { return '' + v; }, function (v) { N = v; dessiner(); });
    dessiner(); T.suivre(S, dessiner);
  }
  T.poser({ 'gg-reseau': Reseau, 'gg-trois': Trois, 'gg-pas': Pas });
})();
