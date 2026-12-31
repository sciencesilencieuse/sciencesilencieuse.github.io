/* TQC, monopôles : charge autour d'un pôle (tq-cone), deux calottes (tq-boucle), hérisson à peigner (tq-herisson), anneau supraconducteur (tq-saut). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  /* petite caméra : renvoie [x, y, profondeur] ; on tourne en glissant */
  function camera(S, az, el, redessine) {
    var o = { az: az, el: el, p: function (v) { var c = Math.cos(o.az), s = Math.sin(o.az), x = c * v[0] - s * v[1], y = s * v[0] + c * v[1], ce = Math.cos(o.el), se = Math.sin(o.el); return [x, ce * v[2] + se * y, ce * y - se * v[2]]; } }, x0, y0;
    T.glisser(S, function (x, y) { x0 = x; y0 = y; }, function (x, y) { var l = S.r[1] - S.r[0]; o.az += 4 * (x - x0) / l; o.el = D.clamp(o.el - 3 * (y - y0) / l, -1.3, 1.3); x0 = x; y0 = y; redessine(); });
    S.cv.style.cursor = 'grab'; return o;
  }
  function vect(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norme(a) { return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]); }

  /* ---------- charge et pôle : r'' = k v × r / r³, vitesse 1 ; J = r × v − k r̂ est constant ---------- */
  function Cone(host) {
    var k = 1.5, b = 0.6, L = 6, r, v, tr, J, S = T.cadre(host, 0.62, [-6, 6, -3.72, 3.72], 'Trajectoire d\'une charge autour d\'un pôle magnétique, enroulée sur un cône.', 620), info = T.infos(host, 'Ouverture du cône : <b>000°</b>. Distance au pôle : <b>00,0</b>, au plus près <b>0,0</b>.'), ctl = T.commandes(host), cam = camera(S, 0.35, 0.35, dessiner);
    function acc(r, v) { var c = vect(v, r), q = k / Math.pow(norme(r), 3); return [q * c[0], q * c[1], q * c[2]]; }
    function plus(a, d, h) { return [a[0] + h * d[0], a[1] + h * d[1], a[2] + h * d[2]]; }
    function avance(h) { var a1 = acc(r, v), r2 = plus(r, v, h / 2), v2 = plus(v, a1, h / 2), a2 = acc(r2, v2), r3 = plus(r, v2, h / 2), v3 = plus(v, a2, h / 2), a3 = acc(r3, v3), r4 = plus(r, v3, h), v4 = plus(v, a3, h), a4 = acc(r4, v4), i; for (i = 0; i < 3; i++) { r[i] += h / 6 * (v[i] + 2 * v2[i] + 2 * v3[i] + v4[i]); v[i] += h / 6 * (a1[i] + 2 * a2[i] + 2 * a3[i] + a4[i]); } }
    function depart() { r = [-L, b, 0]; v = [1, 0, 0]; tr = [r.slice()]; var l = vect(r, v), n = norme(r); J = [l[0] - k * r[0] / n, l[1] - k * r[1] / n, l[2] - k * r[2] / n]; }
    function dessiner() {
      T.effacer(S); var g = S.ctx, n = norme(J), i, q, o = cam.p([0, 0, 0]);
      if (k > 0.02) { // le cône : axe opposé à J, demi-angle atan(b/k)
        var u = [-J[0] / n, -J[1] / n, -J[2] / n], c = k / n, s = b / n, e = Math.abs(u[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], e1 = vect(u, e), m = norme(e1); e1 = [e1[0] / m, e1[1] / m, e1[2] / m]; var e2 = vect(u, e1);
        for (i = 0; i < 40; i++) { var a = TAU * i / 40, w = [0, 1, 2].map(function (j) { return 6 * (c * u[j] + s * (Math.cos(a) * e1[j] + Math.sin(a) * e2[j])); }); q = cam.p(w); T.trait(S, o[0], o[1], q[0], q[1], 'rgba(107,79,160,.18)', 1.3); }
      }
      var P = tr.map(cam.p); T.courbe(S, P.map(function (p) { return p[0]; }), P.map(function (p) { return p[1]; }), C.ocre, 2.8);
      T.rond(S, o[0], o[1], 11, C.rose, '#fff'); g.fillStyle = '#fff'; g.font = '600 12px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('N', S.px(o[0]), S.py(o[1]) + 0.5);
      q = P[P.length - 1]; T.rond(S, q[0], q[1], 7, C.ocre, '#fff');
      info.innerHTML = k < 0.02 ? 'Pas de pôle : la charge va tout droit.' : 'Ouverture du cône : <b>' + nf(2 * Math.atan2(b, k) * 360 / TAU, 0) + '°</b>. Distance au pôle : <b>' + nf(norme(r), 1) + '</b>, au plus près <b>' + nf(b, 1) + '</b>.';
    }
    function pas(dt) { var n = 10, i; for (i = 0; i < n; i++) avance(dt * 2 / n); tr.push(r.slice()); if (r[0] * v[0] + r[1] * v[1] + r[2] * v[2] > 0 && norme(r) > 8) depart(); dessiner(); }
    function neuf() { depart(); if (!an.anime) for (var i = 0; i < 1100; i++) { avance(0.01); if (i % 4 === 0) tr.push(r.slice()); } dessiner(); }
    var gr = T.grille(ctl); D.slider(gr, 'charge du pôle', 0, 4, 0.1, k, function (x) { return nf(x, 1); }, function (x) { k = x; neuf(); });
    D.slider(gr, 'distance de passage', 0.2, 2, 0.05, b, function (x) { return nf(x, 2); }, function (x) { b = x; neuf(); });
    var bt = T.boutons(ctl); D.bouton(bt, 'Relancer', function () { neuf(); }); depart(); var an = T.animer(host, pas, bt); neuf(); T.suivre(S, dessiner);
  }

  /* ---------- deux calottes : phases 2πN(1 − cos θ)/2 et −2πN(1 + cos θ)/2 ---------- */
  function Boucle(host) {
    var N = 1, th = 1, t = 0, d = T.duo(host), S = T.cadre(d[0], 1, [-1.35, 1.35, -1.35, 1.35], 'Sphère autour d\'un pôle, avec un parallèle parcouru par un électron.', 320), P = T.cadre(d[1], 1, [-2.1, 2.1, -2.1, 2.1], 'Angle de la flèche calculé avec chaque calotte.', 320), info = T.infos(host, 'Flux par le haut : <b>000 %</b>, par le bas : <b>00 %</b>. Écart entre les deux flèches : <b>0,00</b> tours.'), ctl = T.commandes(host), cam = camera(S, 0.4, 0.42, dessiner);
    T.etq(P, 'calotte du haut', -1, 1.45, 'c', C.bleu); T.etq(P, 'calotte du bas', 1, 1.45, 'c', C.ocre);
    function pt(a, f) { return cam.p([Math.sin(a) * Math.cos(f), Math.sin(a) * Math.sin(f), Math.cos(a)]); }
    function dessiner() {
      T.effacer(S); var g = S.ctx, i, j, F = [];
      for (i = 0; i < 24; i++) for (j = 0; j < 36; j++) { var a = Math.PI * i / 24, a2 = Math.PI * (i + 1) / 24, f = TAU * j / 36, f2 = TAU * (j + 1) / 36, m = pt((a + a2) / 2, (f + f2) / 2); F.push([m[2], (a + a2) / 2 < th, [pt(a, f), pt(a, f2), pt(a2, f2), pt(a2, f)]]); }
      F.sort(function (x, y) { return y[0] - x[0]; });
      var pose = false; F.forEach(function (q) { if (!pose && q[0] < 0) { pose = true; pole(); } g.fillStyle = q[1] ? (q[0] < 0 ? 'rgba(11,79,124,.30)' : 'rgba(11,79,124,.16)') : (q[0] < 0 ? 'rgba(184,104,10,.30)' : 'rgba(184,104,10,.16)'); g.beginPath(); q[2].forEach(function (p) { g.lineTo(S.px(p[0]), S.py(p[1])); }); g.closePath(); g.fill(); });
      function pole() { for (var n = 0; n < 14; n++) { var z = 1 - 2 * (n + 0.5) / 14, f = 2.4 * n, w = Math.sqrt(1 - z * z), q = cam.p([0.55 * w * Math.cos(f), 0.55 * w * Math.sin(f), 0.55 * z]); T.fleche(S, 0, 0, q[0], q[1], '#C98BA8', 1.4, 5); } T.rond(S, 0, 0, 7, C.rose, '#fff'); }
      for (i = 0; i < 72; i++) { var u = pt(th, TAU * i / 72), v = pt(th, TAU * (i + 1) / 72); T.trait(S, u[0], u[1], v[0], v[1], u[2] < 0 ? C.encre : '#A9B4C2', u[2] < 0 ? 2.6 : 1.5); }
      var e = pt(th, t); T.rond(S, e[0], e[1], e[2] < 0 ? 7 : 5, C.vert, '#fff');
      var h = Math.PI * N * (1 - Math.cos(th)), b = -Math.PI * N * (1 + Math.cos(th)); T.effacer(P);
      [[-1, h, C.bleu], [1, b, C.ocre]].forEach(function (q) { g = P.ctx; g.beginPath(); g.arc(P.px(q[0]), P.py(0.3), 0.85 * P.W / 4.2, 0, TAU); g.fillStyle = '#F8FAFC'; g.fill(); g.strokeStyle = C.gris; g.lineWidth = 1.2; g.stroke(); T.fleche(P, q[0], 0.3, q[0] + 0.76 * Math.sin(q[1]), 0.3 + 0.76 * Math.cos(q[1]), q[2], 3.4, 11); });
      var ec = Math.abs(N - Math.round(N)) < 0.001; verdict.texte(ec ? '<b>d\'accord</b>' : '<b>impossible</b>'); verdict.e.style.color = ec ? C.vert : C.rouge;
      info.innerHTML = 'Flux par le haut : <b>' + nf(100 * (1 - Math.cos(th)) / 2, 0) + ' %</b>, par le bas : <b>' + nf(100 * (1 + Math.cos(th)) / 2, 0) + ' %</b>. Écart entre les deux flèches : <b>' + nf(N, 2) + '</b> tour' + (N >= 2 ? 's' : '') + '.';
    }
    var verdict = T.etq(P, '', 0, -1.35, 'c', C.vert), g2 = T.grille(ctl);
    D.slider(g2, '<span class="sym"><i>qg</i>/<i>h</i></span>', 0.5, 3, 0.05, N, function (x) { return nf(x, 2); }, function (x) { N = x; dessiner(); });
    D.slider(g2, 'position du parallèle (°)', 5, 175, 1, 57, function (x) { return nf(x, 0); }, function (x) { th = x * TAU / 360; dessiner(); });
    T.animer(host, function (dt) { t += 1.5 * dt; dessiner(); }, T.boutons(ctl)); dessiner(); T.suivre([S, P], dessiner);
  }

  /* ---------- hérisson : n = r̂ (tours = 1), ou deux fois enroulé, ou vide ordinaire ; peigner = ajouter s ẑ puis normaliser ---------- */
  function Herisson(host) {
    var type = 1, s = 0, S = T.cadre(host, 0.8, [-2, 2, -1.6, 1.6], 'Flèches du champ sur une sphère.', 460), info = T.infos(host, 'Les flèches couvrent la sphère <b>−0,00</b> fois. Tournez l\'image : <b>une flèche résiste</b>, tout en bas.'), ctl = T.commandes(host), cam = camera(S, 0.5, -0.4, dessiner), pts = [], i;
    for (i = 0; i < 150; i++) { var z = 1 - 2 * (i + 0.5) / 150, f = i * Math.PI * (3 - Math.sqrt(5)); pts.push([Math.acos(z), f]); }
    pts.push([Math.PI, 0]);
    function champ(a, f) {
      var v = type === 0 ? [Math.sin(0.9 * Math.sin(a)) * Math.cos(f), Math.sin(0.9 * Math.sin(a)) * Math.sin(f), Math.cos(0.9 * Math.sin(a))] : [Math.sin(a) * Math.cos(type * f), Math.sin(a) * Math.sin(type * f), Math.cos(a)];
      // chaque flèche tourne vers le haut ; l'angle s'approche de 0 partout, sauf au pôle Sud s'il pointe vers le bas
      var b = Math.acos(D.clamp(v[2], -1, 1)), c = Math.atan2(v[1], v[0]), k = Math.pow(1 - s, 2.2) + 1e-3; b = 2 * Math.atan2(k * Math.sin(b / 2), Math.cos(b / 2));
      return [Math.sin(b) * Math.cos(c), Math.sin(b) * Math.sin(c), Math.cos(b)];
    }
    /* nombre de fois où les flèches couvrent la sphère : somme d'angles solides orientés */
    function solide(a, b, c) { var n = a[0] * (b[1] * c[2] - b[2] * c[1]) + a[1] * (b[2] * c[0] - b[0] * c[2]) + a[2] * (b[0] * c[1] - b[1] * c[0]), q = 1 + a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + b[0] * c[0] + b[1] * c[1] + b[2] * c[2] + c[0] * a[0] + c[1] * a[1] + c[2] * a[2]; return 2 * Math.atan2(n, q); }
    function compter() { var A = 0, i, j, na = 60, nf_ = 48; function an(i) { var x = i / na; return Math.PI * (1 - Math.pow(1 - x, 4)); } for (i = 0; i < na; i++) for (j = 0; j < nf_; j++) { var a = an(i), a2 = an(i + 1), f = TAU * j / nf_, f2 = TAU * (j + 1) / nf_, p = champ(a, f), q = champ(a2, f), r = champ(a2, f2), u = champ(a, f2); A += solide(p, q, r) + solide(p, r, u); } return A / (2 * TAU); }
    function dessiner() {
      T.effacer(S); var g = S.ctx; g.beginPath(); g.arc(S.px(0), S.py(0), 0.97 * S.W / 4, 0, TAU); g.fillStyle = '#F1F5F9'; g.fill();
      pts.map(function (q) { var p = [Math.sin(q[0]) * Math.cos(q[1]), Math.sin(q[0]) * Math.sin(q[1]), Math.cos(q[0])], n = champ(q[0], q[1]), a = cam.p(p), b = cam.p([p[0] + 0.3 * n[0], p[1] + 0.3 * n[1], p[2] + 0.3 * n[2]]); return [a, b, n[2]]; }).sort(function (x, y) { return y[0][2] - x[0][2]; }).forEach(function (q) { g.globalAlpha = q[0][2] < 0 ? 1 : 0.22; T.fleche(S, q[0][0], q[0][1], q[1][0], q[1][1], T.teinte(3.6 + 2.2 * (1 - q[2]) / 2, 40, 65), 2, 6); }); g.globalAlpha = 1;
    }
    function dire() { var n = Math.round(compter() * 100) / 100; info.innerHTML = 'Les flèches couvrent la sphère <b>' + nf(Math.abs(n) < 0.005 ? 0 : n, 2) + '</b> fois.' + (s > 0.97 ? (type ? ' Tournez l\'image : <b>une flèche résiste</b>, tout en bas.' : ' Tout est coiffé : ce n\'était pas un nœud.') : ''); }
    T.choix(T.boutons(ctl), [[1, 'Hérisson'], [2, 'Enroulé deux fois'], [0, 'Simple épi']], 1, function (v) { type = v; dire(); dessiner(); });
    D.slider(ctl, 'peigner vers le haut', 0, 1, 0.01, s, function (x) { return nf(100 * x, 0) + ' %'; }, function (x) { s = x; dire(); dessiner(); });
    dire(); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- anneau supraconducteur (rayon 1) traversé par un aimant ou un pôle ; courant en quanta h/2e ---------- */
  function Saut(host) {
    var pole = true, v = 1, z = -5, tr = [], t = 0, d = T.duo(host), S = T.cadre(d[0], 1, [-3, 3, -3, 3], 'Un objet traverse un anneau.', 320), P = T.cadre(d[1], 1, [-0.8, 10.4, -0.9, 2.7], 'Courant dans l\'anneau au cours du temps.', 320), info = T.infos(host), ctl = T.commandes(host);
    T.etq(P, 'courant (quanta)', 0.2, 2.5, 's', C.doux); T.etq(P, 'temps', 10.3, -0.2, 'e', C.doux); T.etq(P, '2', -0.4, 2, 'c', C.doux); T.etq(P, '1', -0.4, 1, 'c', C.doux);
    function marche(u) { return 1 + u / Math.sqrt(1 + u * u); } // flux accumulé par un pôle de deux quanta
    function courant() { return pole ? marche(z) : marche(z + 0.8) - marche(z - 0.8); }
    function lettre(y, h, c) { T.rond(S, 0, y, 11, c, '#fff'); var g = S.ctx; g.fillStyle = '#fff'; g.font = '600 12px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(h, S.px(0), S.py(y) + 0.5); }
    function arc(a, b) { var g = S.ctx, i; g.beginPath(); for (i = 0; i <= 40; i++) { var f = a + (b - a) * i / 40; g.lineTo(S.px(1.55 * Math.cos(f)), S.py(0.45 * Math.sin(f))); } g.stroke(); }
    function dessiner() {
      T.effacer(S); var g = S.ctx, I = courant(), i; g.lineCap = 'round'; g.strokeStyle = '#8FB3CC'; g.lineWidth = 7; arc(0, Math.PI);
      var y = 1.0 * z, k; if (pole) for (k = 0; k < 10; k++) { var a = TAU * k / 10; T.fleche(S, 0.32 * Math.cos(a), y + 0.32 * Math.sin(a), 0.85 * Math.cos(a), y + 0.85 * Math.sin(a), '#D9A6BE', 1.6, 6); }
      if (pole) lettre(y, 'N', C.rose); else { g.fillStyle = '#94A3B8'; g.fillRect(S.px(-0.16), S.py(y + 0.8), S.px(0.16) - S.px(-0.16), S.py(y - 0.8) - S.py(y + 0.8)); lettre(y + 0.8, 'N', C.rose); lettre(y - 0.8, 'S', C.bleu); }
      g.strokeStyle = C.bleu; g.lineWidth = 7; g.lineCap = 'round'; arc(Math.PI, TAU); g.lineCap = 'butt';
      var n = Math.round(9 * Math.min(1, Math.abs(I) / 1.2)); for (i = 0; i < n; i++) { var f = Math.PI + ((i / n * Math.PI + 1.5 * t) % Math.PI); T.rond(S, 1.55 * Math.cos(f), 0.45 * Math.sin(f), 2.6, '#FDE68A'); }
      T.effacer(P); T.trait(P, 0, 0, 10.4, 0, C.gris, 1); T.trait(P, 0, -0.9, 0, 2.7, C.gris, 1); T.trait(P, 0, 1, 10.4, 1, C.pale, 1, [4, 4]); T.trait(P, 0, 2, 10.4, 2, C.pale, 1, [4, 4]);
      if (tr.length > 1) T.courbe(P, tr.map(function (q) { return q[0]; }), tr.map(function (q) { return q[1]; }), C.rose, 2.8);
      info.innerHTML = z < 3.4 ? 'Courant : <b>' + nf(I, 1) + '</b> quantum' + (I >= 2 ? 's' : '') + ' de flux.' : pole ? 'Le pôle est loin. <b>Le courant reste.</b>' : 'L\'aimant est loin. <b>Plus aucun courant.</b>';
    }
    function debut() { z = -5; t = 0; tr = []; }
    function pas(dt) { t += dt; z += 1.7 * v * dt; if (t < 10.4) tr.push([t, courant()]); if (t > 11.6) debut(); dessiner(); }
    function neuf() { debut(); if (!an.anime) while (t < 10.3) { t += 0.05; z += 0.085 * v; tr.push([t, courant()]); } dessiner(); }
    T.choix(T.boutons(ctl), [[true, 'Un pôle'], [false, 'Un aimant']], true, function (b) { pole = b; neuf(); });
    D.slider(ctl, 'vitesse', 0.6, 3, 0.1, v, function (x) { return nf(x, 1); }, function (x) { v = x; neuf(); });
    var an = T.animer(host, pas, T.boutons(ctl)); neuf(); T.suivre([S, P], dessiner);
  }

  T.poser({ 'tq-cone': Cone, 'tq-boucle': Boucle, 'tq-herisson': Herisson, 'tq-saut': Saut });
})();
