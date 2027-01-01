/* Page « Poursuites » (maths/geometrie/geo5) : les figures planes de la section « Murmurations ».
   Conteneurs (remplis par ce script) :
     mu-onde      un virage se transmet de voisin en voisin
     mu-sept      écouter un cercle, ou écouter ses sept plus proches voisins
     mu-aimant    le modèle de Vicsek : ordre, désordre, et le passage de l'un à l'autre
   Les figures en volume (mu-zones, mu-labo, mu-memoire, mu-ciel) sont dans murmurations3d.js.
   Les calculs sont dans moteur.js. Les données VICSEK ont été calculées d'avance avec ce même moteur.
   Nécessite dynsys.js, tqc/commun.js et poursuites/moteur.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, Mu = window.Murmures;
  if (!D || !T || !Mu) return;
  var C = T.C, nf = D.nf, TAU = D.TAU, clamp = D.clamp, DEG = Math.PI / 180;
  var fr = function (h) { return h.replace(/ ([:;?!%])/g, '\u00a0$1'); };
  function police(host) { return '13px ' + getComputedStyle(host).fontFamily; }

  /* un oiseau : un petit chevron tourné vers son cap ; sa couleur dit sa direction */
  function oiseau(g, x, y, a, t, coul) {
    var c = Math.cos(a), s = -Math.sin(a); g.fillStyle = coul; g.beginPath(); g.moveTo(x + t * c, y + t * s);
    g.lineTo(x - t * 0.75 * c + t * 0.62 * s, y - t * 0.75 * s - t * 0.62 * c); g.lineTo(x - t * 0.3 * c, y - t * 0.3 * s); g.lineTo(x - t * 0.75 * c - t * 0.62 * s, y - t * 0.75 * s + t * 0.62 * c); g.closePath(); g.fill();
  }
  var TEINTES = []; for (var q0 = 0; q0 < 72; q0++) TEINTES.push(T.teinte(q0 * TAU / 72 + 3.6, 42, 68));
  function teinte(a) { return TEINTES[((Math.round(a / TAU * 72) % 72) + 72) % 72]; }

  /* ---------------------------------------------------------------- un virage de proche en proche */
  function Onde(host) {
    var tau = 0.076, t = 0, debut = null, o = null, P = [], dist, S = T.cadre(host, function (w) { return w < 480 ? 0.72 : 0.46; }, [0, 30, 0, 14], 'Une volée vue de dessus : un virage se propage de voisin en voisin'), N;
    var info = T.infos(host, 'La nouvelle a parcouru 24 m en 1,05 s, soit 23 m/s. Un étourneau ne vole qu\'à 10 m/s environ (cercle en pointillé).'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'temps de réaction d\'un oiseau', 30, 200, 2, tau * 1000, function (v) { return nf(v, 0) + ' ms'; }, function (v) { tau = v / 1000; lancer(o); });
    D.bouton(b, '↺ Une alerte à gauche', function () { lancer([1, 0.5]); });
    function semer() {
      var h = 30 * S.H / S.W, x, y, r = 0; S.r[3] = h; P = [];
      for (y = 0.6; y < h; y += 1.04, r++) for (x = 0.6 + (r % 2) * 0.6; x < 30; x += 1.2) P.push([x + 0.34 * (Math.random() - 0.5), y + 0.34 * (Math.random() - 0.5)]);
      N = P.length;
    }
    /* rang de chaque oiseau : nombre de relais depuis le premier qui tourne */
    function lancer(q) {
      var h = S.r[3], i, j, l, m = 0; o = q || [1, 0.5]; var cx = o[0], cy = o[1] * h, d0 = 1e9; dist = new Int16Array(N).fill(-1);
      for (i = 0; i < N; i++) { var d = Math.hypot(P[i][0] - cx, P[i][1] - cy); if (d < d0) { d0 = d; m = i; } }
      dist[m] = 0; l = [m]; while (l.length) { i = l.shift(); for (j = 0; j < N; j++) if (dist[j] < 0 && Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]) < 2) { dist[j] = dist[i] + 1; l.push(j); } }
      debut = P[m]; t = 0; an.marche(true); dessiner();
    }
    function dessiner() {
      var g = S.ctx, e = S.W / 30, i, loin = 0, tl = 0, max = 0, dmax = 0; T.effacer(S);
      for (i = 0; i < N; i++) {
        var f = clamp((t - dist[i] * tau) / 0.35, 0, 1), a = (f * f * (3 - 2 * f)) * 1.75; max = Math.max(max, dist[i]);
        if (f > 0) { var d = Math.hypot(P[i][0] - debut[0], P[i][1] - debut[1]); if (d > loin) { loin = d; tl = dist[i] * tau; } }
        oiseau(g, S.px(P[i][0]), S.py(P[i][1]), a, Math.max(4.2, e * 0.42), f === 0 ? '#94A3B8' : f < 1 ? C.rose : C.bleu);
      }
      g.strokeStyle = C.ocre; g.lineWidth = 2; g.setLineDash([5, 5]); g.beginPath(); g.arc(S.px(debut[0]), S.py(debut[1]), 10 * t * e, 0, TAU); g.stroke(); g.setLineDash([]);
      info.innerHTML = fr((loin < 2 ? 'Un oiseau tourne. Ses voisins ne l\'ont pas encore imité.' : 'La nouvelle a parcouru ' + nf(loin, 0) + ' m en ' + nf(tl, 2) + ' s, soit <b>' + nf(loin / tl, 0) + ' m/s</b>.') + ' Un étourneau ne vole qu\'à 10 m/s environ (cercle en pointillé).');
      return max * tau + 0.8;
    }
    var an = T.animer(host, function (dt) { t += dt * 0.3; if (t > dessiner()) an.marche(false); }, null, false);
    S.cv.style.cursor = 'pointer'; S.cv.addEventListener('pointerdown', function (e) { var r = S.cv.getBoundingClientRect(); lancer([(e.clientX - r.left) / r.width * 30, 1 - (e.clientY - r.top) / r.height]); });
    T.suivre(S, function () { semer(); lancer(o); }); semer(); lancer(null); if (T.calme) { an.marche(false); t = 0.5; dessiner(); }
  }

  /* ---------------------------------------------------------------- une nuée vue de dessus : la caméra suit le plus gros groupe, et n'en change que s'il est nettement dépassé */
  function Vue(host, aspect, l0, aria) {
    var S = T.cadre(host, aspect, [-1, 1, -1, 1], aria), cam = null, suivis = null, tour = 0;
    function choisir(u) {
      var N = u.N, vu = new Uint8Array(N), avant = new Uint8Array(N), gros = [], fidele = [], f = 0; (suivis || []).forEach(function (i) { avant[i] = 1; });
      for (var i = 0; i < N; i++) {
        if (vu[i]) continue; var l = [i], c = 0; vu[i] = 1;
        for (var q = 0; q < l.length; q++) { c += avant[l[q]]; for (var j = 0; j < N; j++) if (!vu[j] && Math.hypot(u.x[j] - u.x[l[q]], u.y[j] - u.y[l[q]]) < 4) { vu[j] = 1; l.push(j); } }
        if (l.length > gros.length) gros = l; if (c > f) { f = c; fidele = l; }
      }
      suivis = gros.length < 0.15 * N ? null : fidele.length > 0.6 * gros.length ? fidele : gros;
    }
    return {
      S: S, neuf: function () { cam = suivis = null; tour = 0; },
      dessiner: function (u, lmin) {
        var W = S.W, H = S.H, m = u.mesures(), i, ds = [], g = S.ctx, x, y, cx = m.cx, cy = m.cy; if (tour++ % 10 === 0) choisir(u); if (suivis) { cx = cy = 0; suivis.forEach(function (i) { cx += u.x[i] / suivis.length; cy += u.y[i] / suivis.length; }); } for (i = 0; i < u.N; i++) ds.push(Math.max(Math.abs(u.x[i] - cx), Math.abs(u.y[i] - cy) * W / H)); ds.sort(function (a, b) { return a - b; });
        var l = clamp(ds[Math.floor(u.N * 0.96)] * 1.25, lmin || l0, 2.6 * l0); if (!cam) cam = [cx, cy, l]; cam[0] += 0.12 * (cx - cam[0]); cam[1] += 0.12 * (cy - cam[1]); cam[2] += 0.04 * (l - cam[2]);
        var k = cam[2], h = k * H / W; S.r[0] = cam[0] - k; S.r[1] = cam[0] + k; S.r[2] = cam[1] - h; S.r[3] = cam[1] + h; T.effacer(S);
        g.fillStyle = '#D5DEE8'; for (x = Math.ceil(S.r[0] / 3) * 3; x < S.r[1]; x += 3) for (y = Math.ceil(S.r[2] / 3) * 3; y < S.r[3]; y += 3) { g.beginPath(); g.arc(S.px(x), S.py(y), 1.3, 0, TAU); g.fill(); }
        var t = clamp(0.5 * W / (2 * k), 4, 8.5); for (i = 0; i < u.N; i++) oiseau(g, S.px(u.x[i]), S.py(u.y[i]), u.a[i], t, teinte(u.a[i]));
        return m;
      }
    };
  }
  function avancer(u, dt) { var n = Math.max(1, Math.ceil(dt / 0.1)); for (var i = 0; i < n; i++) u.pas(dt / n); }

  /* ---------------------------------------------------------------- un cercle, ou sept voisins */
  function Sept(host) {
    var e = 1, vol = false, t = 0, B = [], duo = T.duo(host), F = [0, 7].map(function (k, i) { return { k: k, V: Vue(duo[i], 0.92, 12, k ? 'Chaque oiseau écoute ses sept plus proches voisins' : 'Chaque oiseau écoute ceux qui sont dans son cercle'), u: null }; });
    T.sous(duo[0], 'chacun écoute <b>son cercle</b>'); T.sous(duo[1], 'chacun écoute <b>ses sept voisins</b>');
    var info = T.infos(host, 'Avec les cercles, chaque oiseau écoute en moyenne 6,2 voisins. Avec la règle des sept, toujours 7.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'étirement de la volée', 1, 2.5, 0.1, e, function (v) { return '× ' + nf(v, 1); }, function (v) { e = v; poser(); });
    D.bouton(b, '▶ Laisser voler', function () { if (vol) poser(); vol = true; t = 0; an.marche(true); }); D.bouton(b, '↺ Remettre en place', poser);
    for (var q = -5; q <= 5; q++) for (var p = -5; p <= 5; p++) if (Math.abs(p + q) <= 5) B.push([1.35 * (p + q / 2) + 0.12 * Mu.gauss(), 1.17 * q + 0.12 * Mu.gauss(), 0.25 * Mu.gauss()]);
    var centre = B.length >> 1;
    function poser() {
      F.forEach(function (f) { var u = f.u = new Mu.Nuee(B.length, { vitesse: 2, bruit: 0.1, virage: 60 * DEG, vue: TAU, k: f.k, dro: f.k ? 1 : 0.6, dra: f.k ? 1 : 0.6 }); B.forEach(function (o, i) { u.x[i] = e * o[0]; u.y[i] = e * o[1]; u.a[i] = o[2]; }); f.V.neuf(); });
      vol = false; an.marche(false); dessiner();
    }
    function dessiner() {
      var m = [0, 0], g3 = [0, 0];
      F.forEach(function (f, i) {
        var u = f.u, S = f.V.S, g = S.ctx; f.V.dessiner(u, 4.5 + 5.2 * e); g.lineWidth = 1;
        for (var j = 0; j < u.N; j++) { var l = u.voisins(j); m[i] += l.length / u.N; g.strokeStyle = j === centre ? C.rose : 'rgba(100,116,139,.28)'; g.lineWidth = j === centre ? 2.6 : 1; l.forEach(function (v) { T.trait(S, u.x[j], u.y[j], u.x[v[1]], u.y[v[1]], g.strokeStyle, g.lineWidth); }); }
        T.rond(S, u.x[centre], u.y[centre], 6, C.rose, '#fff'); g3[i] = u.groupes(2.5)[0];
        u.voisins(centre).forEach(function (v) { T.trait(S, u.x[centre], u.y[centre], u.x[v[1]], u.y[v[1]], C.rose, 2.6); });
      });
      info.innerHTML = fr(vol ? 'Le plus grand groupe réunit <b>' + nf(100 * g3[0] / B.length, 0) + ' %</b> des oiseaux avec les cercles, <b>' + nf(100 * g3[1] / B.length, 0) + ' %</b> avec les sept voisins.' : 'Avec les cercles, chaque oiseau écoute en moyenne <b>' + nf(m[0], 1) + '</b> voisin' + (m[0] >= 2 ? 's' : '') + '. Avec la règle des sept, toujours <b>7</b>.');
    }
    var an = T.animer(host, function (dt) { if (vol) { t += dt * 2.5; F.forEach(function (f) { avancer(f.u, dt * 2.5); }); if (t > 14) { an.marche(false); } } dessiner(); }, null, false);
    T.suivre([F[0].V.S, F[1].V.S], function () { if (F[0].u) dessiner(); }); poser();
  }

  /* ---------------------------------------------------------------- un aimant qui vole */
  /* ordre moyen pour une erreur de 0, 5, 10 … 100 % (400 flèches, carré de côté 12, portée 1, pas 0,05) */
  var VICSEK = [1, 0.99, 0.97, 0.94, 0.89, 0.84, 0.77, 0.68, 0.58, 0.50, 0.39, 0.25, 0.19, 0.12, 0.08, 0.06, 0.06, 0.05, 0.05, 0.04, 0.04];
  function Aimant(host) {
    var u = new Mu.Vicsek(400, 12, { eta: 0.1, v: 0.05 }), moy = 0.1, hist = [], duo = T.duo(host), S = T.cadre(duo[0], 0.92, [0, 12, 0, 11.04], 'Des flèches qui s\'alignent sur leurs voisines'), K = T.cadre(duo[1], 0.92, [-16, 106, -0.2, 1.12], 'L\'ordre selon l\'erreur');
    T.etq(K, 'ordre', 3, 1.08, 's', C.encre); T.etq(K, 'erreur', 104, -0.06, 'e', C.encre); T.etq(K, '<b>la volée</b>', 28, 0.5, 'c', C.bleu); T.etq(K, '<b>les moucherons</b>', 82, 0.3, 'c', '#8A5A06');
    var info = T.infos(host, 'Erreur de 100 %, ordre de 100 % : tout bascule au moindre écart, des bandes se forment et se défont.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    var s = D.slider(gr, 'erreur sur la direction (la « température »)', 0, 100, 1, 10, function (v) { return nf(v, 0) + ' %'; }, function (v) { u.eta = v / 100; hist = []; }); var bt = [['Froid', 10], ['Au bord du désordre', 48], ['Chaud', 85]];
    bt.forEach(function (q) { D.bouton(b, q[0], function () { u.eta = q[1] / 100; s.set(q[1]); hist = []; an.marche(true); }); });
    function dessiner() {
      var g = S.ctx, i, e = S.W / 12; T.effacer(S); S.r[3] = 12 * S.H / S.W; for (i = 0; i < u.N; i++) if (u.y[i] < S.r[3] + 0.2) oiseau(g, S.px(u.x[i]), S.py(u.y[i]), u.a[i], clamp(e * 0.2, 4.5, 7), teinte(u.a[i]));
      moy += 0.04 * (u.ordre() - moy); g = K.ctx; T.effacer(K); g.fillStyle = 'rgba(151,14,83,.08)'; g.fillRect(K.px(40), K.py(1), K.px(60) - K.px(40), K.py(0) - K.py(1)); T.trait(K, 0, 0, 103, 0, C.gris, 1.5); T.trait(K, 0, 0, 0, 1, C.gris, 1.5);
      g.fillStyle = C.doux; g.font = police(host); g.textBaseline = 'middle'; g.textAlign = 'right'; [[0, '0'], [0.5, '50\u00a0%'], [1, '100\u00a0%']].forEach(function (q) { g.fillText(q[1], K.px(-2), K.py(q[0])); }); g.textAlign = 'center'; [[50, '50\u00a0%']].forEach(function (q) { g.fillText(q[1], K.px(q[0]), K.py(-0.06)); });
      T.courbe(K, VICSEK.map(function (_, i) { return 5 * i; }), VICSEK, C.encre, 2.5); T.rond(K, 100 * u.eta, moy, 7, C.rose, '#fff');
      info.innerHTML = fr('Erreur de ' + nf(100 * u.eta, 0) + ' %, ordre de <b>' + nf(100 * moy, 0) + ' %</b> : ' + (u.eta < 0.4 ? 'tout le monde va dans le même sens.' : u.eta < 0.6 ? 'des groupes se forment, hésitent et se défont.' : 'chacun va de son côté.'));
    }
    var an = T.animer(host, function () { u.pas(); dessiner(); }, b); for (var i = 0; i < 300; i++) u.pas(); moy = u.ordre(); T.suivre([S, K], dessiner); dessiner();
  }

  T.poser({ 'mu-onde': Onde, 'mu-sept': Sept, 'mu-aimant': Aimant });
})();
