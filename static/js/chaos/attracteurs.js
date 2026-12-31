/* Chaos, page « Attracteurs étranges » : les figures planes, et la loi du rebond partagée avec attracteurs3d.js (window.Chaos).
   Conteneurs (remplis par ce script) :
     at-rebonds    le figuier de la balle, et son attracteur (instant et vitesse du rebond)
     at-henon      l'application de Hénon : courber, écraser, retourner ; puis l'agrandissement du résultat
     at-cantor     l'ensemble de Cantor et son arbre
   Nécessite dynsys.js et tqc/commun.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC;
  if (!D || !T) return;
  var C = T.C, nf = D.nf, clamp = D.clamp, TAU = D.TAU, OR = '#B8680A', S = function (h) { return '<span class="sym">' + h + '</span>'; };
  var fr = function (h) { return h.replace(/ ([:;?!%])/g, '\u00a0$1'); };

  /* ---------------------------------------------------------------- la balle
     Unités : amplitude et pulsation de la table égales à 1, pesanteur 1/gam, restitution REST.
     rebond(ph, v, gam) : la balle part de la table à la phase ph avec la vitesse v ; renvoie [phase, vitesse après, vitesse d'impact] et .duree */
  var REST = 0.3;
  function rebond(ph, v, gam) {
    var g = 1 / gam, y0 = Math.sin(ph), h = function (u) { return y0 + v * u - g * u * u / 2 - Math.sin(ph + u); }, u = 1e-3, k, a, b, m;
    if (h(u) < 0) return null; while (h(u + 0.05) > 0) u += 0.05;
    a = u; b = u + 0.05; for (k = 0; k < 32; k++) { m = (a + b) / 2; if (h(m) > 0) a = m; else b = m; }
    var w = Math.cos(ph + a), r = w - (v - g * a), p = (ph + a) % TAU, o = [p > Math.PI ? p - TAU : p, w + REST * r, r]; o.duree = a; return o;
  }
  function depart(gam) { return [Math.acos(Math.min(1, Math.PI * (1 - REST) / (1 + REST) / gam)) + 0.01, Math.PI / gam]; }
  function relance(gam) { var p = Math.asin(1 / gam); return [p, Math.cos(p) + 0.02]; }

  /* diagramme calculé colonne par colonne : col(p) renvoie les valeurs visitées pour le paramètre p */
  function colonnes(Z, col, coul) {
    var cv = document.createElement('canvas'), g = cv.getContext('2d'), W, d, i, saut, fini, O = {
      raz: function () { d = Math.min(2, window.devicePixelRatio || 1); W = Math.round(Z.W * d); cv.width = W; cv.height = Math.round(Z.H * d); g.fillStyle = 'rgba(' + coul.join(',') + ',.4)'; i = 0; saut = 8; fini = false; },
      avancer: function (ms) {
        if (fini) return false; var t = performance.now();
        while (performance.now() - t < ms) { if (i >= W) { saut /= 2; i = saut; if (saut < 1) { fini = true; break; } } var p = Z.r[0] + (i + 0.5) / W * (Z.r[1] - Z.r[0]); col(p).forEach(function (v) { g.fillRect(i, cv.height * (Z.r[3] - v) / (Z.r[3] - Z.r[2]) - 0.6, 1, 1.3); }); i += saut === 8 ? 8 : 2 * saut; }
        return !fini;
      },
      poser: function () { Z.ctx.drawImage(cv, 0, 0, Z.W, Z.H); }
    };
    O.raz(); return O;
  }
  window.Chaos = { rebond: rebond, depart: depart, relance: relance, colonnes: colonnes };

  function Rebonds(host) {
    var gam = 2.44, retour = 0, duo = T.duo(host), A = T.cadre(duo[0], 0.84, [1.75, 2.5, 1.2, 2.8], 'Vitesse des rebonds selon la force des secousses'), B = T.cadre(duo[1], 0.84, [-1.05, 1.8, 1.2, 2.4], 'Attracteur de la balle'); duo[1].classList.add('filet');
    T.sous(duo[0], 'vitesses de rebond, selon la force des secousses'); var sb = T.sous(duo[1], 'vitesse du rebond, selon son instant'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl), P = [];
    var O = colonnes(A, function (g) { var e = depart(g), o = []; for (var n = 0; n < 420; n++) { e = rebond(e[0], e[1], g) || relance(g); if (n > 260 && e[2]) o.push(e[2]); } return o; }, [11, 79, 124]);
    D.slider(gr, 'force des secousses', 1.75, 2.5, 0.005, gam, function (v) { return nf(v, 3); }, function (v) { gam = v; neuf(); });
    T.choix(b, [[0, 'L\'attracteur'], [1, 'Chaque vitesse face à la suivante']], 0, function (v) { retour = v; sb.innerHTML = v ? 'vitesse suivante, selon la vitesse' : 'vitesse du rebond, selon son instant'; dessiner(); });
    function neuf() { var e = depart(gam), n; P = []; for (n = 0; n < 3600; n++) { e = rebond(e[0], e[1], gam) || relance(gam); if (n > 600) P.push(e[2] ? [e[0], e[2]] : null); } dessiner(); }
    function dessiner() {
      T.effacer(A); O.poser(); T.trait(A, gam, 1.2, gam, 2.8, 'rgba(184,104,10,.9)', 1.6, [5, 4]); T.effacer(B); B.r = retour ? [1.2, 2.4, 1.2, 2.4] : [-1.05, 1.8, 1.2, 2.4]; if (retour) T.trait(B, 1.2, 1.2, 2.4, 2.4, C.gris, 1.3, [5, 4]);
      var g = B.ctx, u = P.length > 40 && P.slice(0, 16).every(function (p, i) { return p && P[i + 16] && Math.abs(p[1] - P[i + 16][1]) < 1e-3; }); g.fillStyle = C.rose;
      if (u) P.slice(0, 16).forEach(function (p, i) { T.rond(B, retour ? p[1] : p[0], retour ? P[i + 1][1] : p[1], 5, C.rose, '#fff'); }); else for (var i = 0; i + 1 < P.length; i++) if (P[i] && P[i + 1]) g.fillRect(B.px(retour ? P[i][1] : P[i][0]) - 0.8, B.py(retour ? P[i + 1][1] : P[i][1]) - 0.8, 1.6, 1.6);
    }
    var an = T.animer(host, function () { if (!O.avancer(12)) an.anime = false; dessiner(); }, null, true);
    T.suivre([A, B], function () { O.raz(); an.anime = true; D.lancer(); }); neuf();
  }

  /* ---------------------------------------------------------------- Hénon */
  function Henon(host) {
    var a = 1.4, b_ = 0.3, V = [[-1.5, 1.5, -1.7, 1.5], [-1.4, 1.4, -0.42, 0.42], [0.45, 0.8, 0.137, 0.242], [0.6, 0.66, 0.1804, 0.1984], [0.627, 0.6352, 0.18838, 0.19084]], niv = 0, pas = 0, u = 1, P = [], duo = T.duo(host);
    var A = T.cadre(duo[0], 0.9, V[0], 'Une nappe de points que l\'on courbe, écrase et retourne'), Z = T.cadre(duo[1], 0.9, V[1].slice(), 'Attracteur de Hénon agrandi'); duo[1].classList.add('filet');
    var sa = T.sous(duo[0], ''), sz = T.sous(duo[1], ''), b = T.boutons(T.commandes(host)), NOM = ['on courbe', 'on écrase', 'on retourne'], phase = 3;
    var ETAPES = [function (p) { return [p[0], 1 - a * p[0] * p[0] + p[1]]; }, function (p) { return [b_ * p[0], p[1]]; }, function (p) { return [p[1], p[0]]; }], Q;
    var bt = D.bouton(b, 'Courber, écraser, retourner', function () { if (phase < 3) return; phase = 0; u = 0; Q = P.map(ETAPES[0]); an.anime = true; D.lancer(); });
    D.bouton(b, '↺ Nouvelle nappe', neuf); var bz = D.bouton(b, 'Agrandir l\'attracteur', function () { niv = (niv + 1) % 4; zoom(); });
    function neuf() { P = []; pas = 0; phase = 3; u = 1; var q = [[-1.33, 0.42], [1.32, 0.133], [1.245, -0.14], [-1.06, -0.5]], N = 150, M = 34; for (var i = 0; i <= N; i++) for (var j = 0; j <= M; j++) { var s = i / N, t = j / M; P.push([0, 1].map(function (e) { return (1 - t) * ((1 - s) * q[0][e] + s * q[1][e]) + t * ((1 - s) * q[3][e] + s * q[2][e]); })); } dA(); }
    function dA() {
      T.effacer(A); T.trait(A, A.r[0], 0, A.r[1], 0, '#E2E8F0', 1); T.trait(A, 0, A.r[2], 0, A.r[3], '#E2E8F0', 1); var g = A.ctx, e = u * u * (3 - 2 * u), n = P.length;
      for (var i = 0; i < n; i++) { var p = P[i], x = p[0], y = p[1]; if (phase < 3) { if (phase === 2) { var c = (x + y) / 2, d = (x - y) / 2 * Math.cos(Math.PI * e); x = c + d; y = c - d; } else { x += (Q[i][0] - x) * e; y += (Q[i][1] - y) * e; } } g.fillStyle = 'hsl(' + (205 + 130 * i / n) + ',62%,42%)'; g.fillRect(A.px(x) - 0.8, A.py(y) - 0.8, 1.6, 1.6); }
      sa.innerHTML = phase < 3 ? NOM[phase] : pas ? pas + (pas > 1 ? ' tours' : ' tour') : 'la nappe de départ'; bt.style.opacity = phase < 3 ? 0.45 : 1;
    }
    /* attracteur : points ajoutés peu à peu, davantage quand on agrandit */
    var hx = 0.1, hy = 0.1, faits = 0, BUT = [6e4, 9e5, 6e6, 4e7]; for (var i = 0; i < 100; i++) hen();
    function hen() { var x = 1 - a * hx * hx + hy; hy = b_ * hx; hx = x; }
    function zoom() { Z.r = V[niv + 1].slice(); faits = 0; T.effacer(Z); sz.innerHTML = niv ? 'le petit carré, agrandi ' + ['', '8', '47', '340'][niv] + ' fois en tout' : 'l\'attracteur'; bz.textContent = niv === 3 ? 'Revenir au début' : 'Agrandir encore'; if (!niv) bz.textContent = 'Agrandir l\'attracteur'; an.anime = true; D.lancer(); }
    function dZ(ms) {
      if (faits >= BUT[niv]) return false; var t = performance.now(), g = Z.ctx, r = Z.r; g.fillStyle = 'rgba(11,79,124,.55)';
      while (performance.now() - t < ms && faits < BUT[niv]) for (var k = 0; k < 3000; k++, faits++) { hen(); if (hx > r[0] && hx < r[1] && hy > r[2] && hy < r[3]) g.fillRect(Z.px(hx) - 0.5, Z.py(hy) - 0.5, 1, 1); }
      if (niv < 3) { var v = V[niv + 2]; g.strokeStyle = OR; g.lineWidth = 2; g.strokeRect(Z.px(v[0]), Z.py(v[3]), Math.max(6, Z.px(v[1]) - Z.px(v[0])), Math.max(6, Z.py(v[2]) - Z.py(v[3]))); }
      return faits < BUT[niv];
    }
    var an = T.animer(host, function (dt) {
      if (phase < 3) { u += dt / (T.calme ? 0.02 : 0.9); if (u >= 1) { P = P.map(ETAPES[phase]); phase++; u = phase < 3 ? 0 : 1; if (phase < 3) Q = P.map(ETAPES[phase]); else pas++; } dA(); }
      var s = dZ(10); if (phase === 3 && !s) an.anime = false;
    }, null, true);
    T.suivre(A, dA); T.suivre(Z, zoom); neuf(); zoom();
  }

  /* ---------------------------------------------------------------- Cantor */
  function Cantor(host) {
    var n = 4, Z = T.cadre(host, function (w) { return w < 480 ? 0.7 : 0.4; }, [-0.02, 1.02, -6.7, 0.7], 'Ensemble de Cantor : à chaque étape, on enlève le tiers central de chaque segment', 640), ctl = T.commandes(host), gr = T.grille(ctl), info = T.infos(host, 'Étape 6&nbsp;: 64 segments, longueur totale 0,088.');
    D.slider(gr, 'étape', 0, 6, 1, n, function (v) { return nf(v, 0); }, function (v) { n = v; dessiner(); });
    function dessiner() {
      T.effacer(Z); var g = Z.ctx, L = [[0, 1]], k;
      for (k = 0; k <= n; k++) {
        var y = Z.py(-k) - 7, S2 = []; L.forEach(function (s, i) { g.fillStyle = i % 2 ? C.rose : C.bleu; g.fillRect(Z.px(s[0]), y, Math.max(1, Z.px(s[1]) - Z.px(s[0])), 14); var t = (s[1] - s[0]) / 3; S2.push([s[0], s[0] + t], [s[1] - t, s[1]]); });
        if (k < n) L.forEach(function (s, i) { var x = Z.px((s[0] + s[1]) / 2), y0 = Z.py(-k) + 7, y1 = Z.py(-k - 1) - 8; g.strokeStyle = OR; g.lineWidth = 1.5; [2 * i, 2 * i + 1].forEach(function (j) { var X = Z.px((S2[j][0] + S2[j][1]) / 2); g.beginPath(); g.moveTo(x, y0); g.bezierCurveTo(X, y0, X, y0 + 4, X, y1); g.stroke(); }); });
        L = S2;
      }
      info.innerHTML = fr('Étape ' + n + ' : ' + (1 << n) + ' segment' + (n ? 's' : '') + ', longueur totale ' + nf(Math.pow(2 / 3, n), n ? 3 : 0) + '.');
    }
    T.suivre(Z, dessiner); dessiner();
  }

  T.poser({ 'at-rebonds': Rebonds, 'at-henon': Henon, 'at-cantor': Cantor });
})();
