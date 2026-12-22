/* Tuyères : les figures animées de la page physique/fluides/tuyeres.
   Conteneurs (remplis par ce script) :
     <div class="tu-piston"></div>  piston qui pousse ou fait vibrer l'air d'un tube : le front de compression avance à la vitesse du son
     <div class="tu-etat"></div>    température, masse volumique et pression en fonction du nombre de Mach, fenêtres de gaz, partage de l'énergie
     <div class="tu-flux"></div>    masse volumique, vitesse et flux ρv en fonction du nombre de Mach, et le canal qui s'en déduit
     <div class="tu-conv"></div>    tuyère convergente branchée sur un réservoir : réglage de la pression extérieure, blocage
     <div class="tu-laval"></div>   tuyère de Laval : régimes selon la pression extérieure, choc droit, jet
   Modèle : écoulement quasi unidimensionnel, permanent, isentropique (sauf à la traversée d'un choc droit), gaz parfait γ = 1,4.
   Le canal est plan : sa hauteur est proportionnelle à la section A, si bien que la densité apparente des particules
   est proportionnelle à la masse volumique.
   Nécessite dynsys.js (utilitaires communs). Tout le texte écrit ici est en HTML, à la taille du texte de la page. */
(function () {
  'use strict';
  var D = window.Dyn;
  if (!D) return;
  var el = D.el, nf = D.nf, clamp = D.clamp;
  var G = 1.4, ENCRE = '#334155', GRIS = '#94A3B8', BLEU = '#0B4F7C', MAG = '#970E53', ORANGE = '#B8680A', VERT = '#006C65';
  var calme = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- relations isentropiques (T0, P0, ρ0 : réservoir) */
  function tT(M) { return 1 / (1 + (G - 1) / 2 * M * M); }                 // T/T0
  function pP(M) { return Math.pow(tT(M), G / (G - 1)); }                  // P/P0
  function rR(M) { return Math.pow(tT(M), 1 / (G - 1)); }                  // ρ/ρ0
  function vC(M) { return M * Math.sqrt(tT(M)); }                          // v/c0
  function AR(M) { return Math.pow(2 / (G + 1) / tT(M), (G + 1) / (2 * (G - 1))) / M; }   // A/A*
  var VMAX = Math.sqrt(2 / (G - 1)), XS = pP(1);                           // v_max/c0 ; P*/P0 = 0,528
  function bis(f, a, b) { var fa = f(a); for (var i = 0; i < 64; i++) { var m = (a + b) / 2, fm = f(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; }
  function Msub(a) { return a <= 1 ? 1 : bis(function (M) { return AR(M) - a; }, 1e-6, 1); }
  function Msup(a) { return a <= 1 ? 1 : bis(function (M) { return AR(M) - a; }, 1, 50); }
  function Mdep(x) { return x >= 1 ? 0 : x <= XS ? 1 : bis(function (M) { return pP(M) - x; }, 0, 1); }   // Mach subsonique de pression x·P0
  function choc(M1) {                                                      // choc droit : Mach aval, rapport des pressions d'arrêt
    var m = M1 * M1, M2 = Math.sqrt((1 + (G - 1) / 2 * m) / (G * m - (G - 1) / 2));
    var r = Math.pow((G + 1) * m / ((G - 1) * m + 2), G / (G - 1)) * Math.pow((G + 1) / (2 * G * m - (G - 1)), 1 / (G - 1));
    return { M2: M2, r: r, p21: 1 + 2 * G / (G + 1) * (m - 1) };
  }
  function psi(x) { return Math.pow(x, 1 / G) * Math.sqrt(Math.max(0, 1 - Math.pow(x, (G - 1) / G))); }   // débit ∝ ψ(P/P0)

  /* ---------------------------------------------------------------- utilitaires d'affichage */
  function etiquette(S, html, couleur, taille) {
    var e = el('span', 'sch-l dyn-etq', html);
    e.style.color = couleur || ENCRE;
    if (taille) e.style.fontSize = taille;
    S.wrap.appendChild(e);
    return {
      e: e,
      pose: function (fx, fy, ancre) {
        e.style.left = (100 * fx).toFixed(2) + '%'; e.style.top = (100 * fy).toFixed(2) + '%';
        e.style.transform = ancre === 'e' ? 'translate(-100%, -50%)' : ancre === 's' ? 'translate(0, -50%)' : ancre === 'n' ? 'translate(-50%, 0)' : 'translate(-50%, -50%)';
      },
      texte: function (h) { if (e.innerHTML !== h) e.innerHTML = h; },
      voir: function (b) { e.style.display = b ? '' : 'none'; }
    };
  }
  function fx(S, x) { return (x - S.r[0]) / (S.r[1] - S.r[0]); }
  function fy(S, y) { return 1 - (y - S.r[2]) / (S.r[3] - S.r[2]); }
  function horloge() { var t0 = null; return function () { var t = performance.now(), d = t0 === null ? 1 / 60 : (t - t0) / 1000; t0 = t; return clamp(d, 0, 0.05); }; }
  function melange(c1, c2, t) { t = clamp(t, 0, 1); return 'rgb(' + Math.round(c1[0] + (c2[0] - c1[0]) * t) + ',' + Math.round(c1[1] + (c2[1] - c1[1]) * t) + ',' + Math.round(c1[2] + (c2[2] - c1[2]) * t) + ')'; }
  var CHAUD = [244, 170, 132], FROID = [196, 222, 242];
  function couleurT(T) { return melange(FROID, CHAUD, (T - 0.42) / 0.58); }   // T/T0 → teinte (1 : chaud)
  function cadre(host, aspect, aria, maxW, range) {
    var S = D.scene(host, aspect, null, range, maxW);
    S.cv.setAttribute('role', 'img'); S.cv.setAttribute('aria-label', aria);
    return S;
  }
  function boutonPause(bt, self) {
    var b = D.bouton(bt, calme ? '▶ Lancer' : '❚❚ Pause', function () {
      self.anime = !self.anime; b.textContent = self.anime ? '❚❚ Pause' : '▶ Reprendre'; D.lancer();
    });
    if (calme) self.anime = false;
    return b;
  }
  function axes(g, S, x0, x1) {
    g.strokeStyle = GRIS; g.lineWidth = 1;
    g.beginPath(); g.moveTo(S.px(x0), S.py(0)); g.lineTo(S.px(x1), S.py(0)); g.stroke();
    g.beginPath(); g.moveTo(S.px(x0), S.py(0)); g.lineTo(S.px(x0), S.py(S.r[3] - 0.02)); g.stroke();
  }
  function courbe(g, S, xs, ys, couleur, ep, tirets) {
    g.strokeStyle = couleur; g.lineWidth = ep; g.setLineDash(tirets || []);
    g.beginPath();
    for (var i = 0; i < xs.length; i++) { var X = S.px(xs[i]), Y = S.py(ys[i]); if (i) g.lineTo(X, Y); else g.moveTo(X, Y); }
    g.stroke(); g.setLineDash([]);
  }

  /* ================================================================ FLUX
     En haut : ρ/ρ0, v/v_max et ρv/(ρv)* en fonction de M. En bas : le canal qui fait passer le gaz par ces
     nombres de Mach, l'abscisse étant le nombre de Mach lui-même ; sa hauteur est A/A⋆ = (ρv)⋆/(ρv). */
  function Flux(host) {
    var M = 0.5, MMIN = 0.25, MMAX = 3, parts = [], acc = 0, clk = horloge();
    var R = [0, 3.3, -0.17, 1.12];
    var S = cadre(host, 0.56, 'Courbes de la masse volumique, de la vitesse et de leur produit en fonction du nombre de Mach ; le produit est maximal pour M = 1.', 620, R);
    var T = cadre(host, 0.3, 'Canal dont la hauteur est l\'inverse du produit ρv : il se resserre jusqu\'à M = 1, puis s\'évase.', 620, [R[0], R[1], -1, 1]);
    var eRho = etiquette(S, '<i>ρ</i>/<i>ρ</i><sub>0</sub>', BLEU, '0.9em'), eV = etiquette(S, '<i>v</i>/<i>v</i><sub>max</sub>', ORANGE, '0.9em'), eJ = etiquette(S, '<i>ρv</i>', MAG, '0.9em');
    eRho.pose(fx(S, 2.95), fy(S, rR(2.95)) - 0.075, 'e'); eV.pose(fx(S, 2.95), fy(S, vC(2.95) / VMAX) + 0.12, 'e'); eJ.pose(fx(S, 2.95), fy(S, 1 / AR(2.95)) - 0.08, 'e');
    etiquette(S, '<i>M</i>', ENCRE, '0.9em').pose(fx(S, 3.27), fy(S, 0) + 0.06, 'e');
    [0, 1, 2, 3].forEach(function (k) { etiquette(S, String(k), '#64748B', '0.8em').pose(fx(S, k), fy(S, 0) + 0.065); });
    etiquette(S, 'subsonique', '#64748B', '0.8em').pose(fx(S, 0.5), fy(S, 1.08));
    etiquette(S, 'supersonique', '#64748B', '0.8em').pose(fx(S, 2), fy(S, 1.08));
    var eCol = etiquette(T, 'col', '#64748B', '0.8em'); eCol.pose(fx(T, 1), fy(T, -0.2) + 0.13);

    var ctl = el('div', 'dyn-ctl'); host.appendChild(ctl);
    var sl = D.slider(ctl, 'nombre de Mach <i>M</i>', MMIN, MMAX, 0.01, M, function (v) { return nf(v, 2); }, function (v) { M = v; texte(); dessinerS(); });
    var bt = el('p', 'dyn-btns'); ctl.appendChild(bt);
    var self = { surveille: host, visible: true, anime: true };
    boutonPause(bt, self);
    D.bouton(bt, 'Aller au col', function () { M = 1; sl.set(1); texte(); dessinerS(); });
    var info = el('p', 'fig-val dyn-info'); host.appendChild(info);

    function texte() {
      var m2 = M * M, j = 1 / AR(M), h = '<i>M</i>&nbsp;=&nbsp;' + nf(M, 2) + '&nbsp;: <i>ρ</i>/<i>ρ</i><sub>0</sub>&nbsp;=&nbsp;' + nf(rR(M), 2) + ', <i>v</i>/<i>v</i><sub>max</sub>&nbsp;=&nbsp;' + nf(vC(M) / VMAX, 2) + ', section nécessaire <i>A</i>/<i>A</i>*&nbsp;=&nbsp;' + nf(1 / j, 2) + '. ';
      if (Math.abs(M - 1) < 0.015) h += 'Au col, 1&nbsp;% de vitesse en plus coûte 1&nbsp;% de masse volumique&nbsp;: le produit <i>ρv</i> est à son maximum.';
      else h += '1&nbsp;% de vitesse en plus s\'accompagne de ' + nf(m2, m2 < 1 ? 2 : 1).replace(/,0$/, '') + '&nbsp;% de masse volumique en moins&nbsp;: <i>ρv</i> ' + (M < 1 ? 'augmente, le canal doit se <b>resserrer</b>.' : 'diminue, le canal doit s\'<b>évaser</b>.');
      info.innerHTML = h;
    }
    function dessinerS() {
      var g = S.ctx; g.clearRect(0, 0, S.W, S.H);
      axes(g, S, 0, 3.05);
      g.strokeStyle = '#CBD5E1'; g.setLineDash([4, 4]); g.lineWidth = 1;
      g.beginPath(); g.moveTo(S.px(1), S.py(0)); g.lineTo(S.px(1), S.py(1.03)); g.stroke();
      g.beginPath(); g.moveTo(S.px(0), S.py(1)); g.lineTo(S.px(3.05), S.py(1)); g.stroke(); g.setLineDash([]);
      var xs = [], a = [], b = [], c = [], i;
      for (i = 0; i <= 300; i++) { var m = 0.002 + i / 300 * 2.998; xs.push(m); a.push(rR(m)); b.push(vC(m) / VMAX); c.push(1 / AR(m)); }
      courbe(g, S, xs, a, BLEU, 2); courbe(g, S, xs, b, ORANGE, 2); courbe(g, S, xs, c, MAG, 3);
      g.strokeStyle = ENCRE; g.lineWidth = 1; g.beginPath(); g.moveTo(S.px(M), S.py(0)); g.lineTo(S.px(M), S.py(1.03)); g.stroke();
      [[rR(M), BLEU], [vC(M) / VMAX, ORANGE], [1 / AR(M), MAG]].forEach(function (p) { g.fillStyle = p[1]; g.beginPath(); g.arc(S.px(M), S.py(p[0]), 4.5, 0, D.TAU); g.fill(); });
    }
    function hT(m) { return 0.2 * AR(m); }
    function dessinerT() {
      var g = T.ctx, W = T.W, i, N = 160; g.clearRect(0, 0, W, T.H);
      g.save(); g.beginPath();
      for (i = 0; i <= N; i++) { var m = MMIN + i / N * (MMAX - MMIN); g[i ? 'lineTo' : 'moveTo'](T.px(m), T.py(hT(m))); }
      for (i = N; i >= 0; i--) { m = MMIN + i / N * (MMAX - MMIN); g.lineTo(T.px(m), T.py(-hT(m))); }
      g.closePath(); g.clip();
      var gr = g.createLinearGradient(T.px(MMIN), 0, T.px(MMAX), 0);
      for (i = 0; i <= 20; i++) { m = MMIN + i / 20 * (MMAX - MMIN); gr.addColorStop(i / 20, 'rgba(11,79,124,' + (0.04 + 0.22 * rR(m)).toFixed(3) + ')'); }
      g.fillStyle = gr; g.fillRect(0, 0, W, T.H);
      g.fillStyle = BLEU;
      parts.forEach(function (p) { g.beginPath(); g.arc(T.px(p.m), T.py(p.e * hT(p.m)), 1.7, 0, D.TAU); g.fill(); });
      g.restore();
      g.strokeStyle = ENCRE; g.lineWidth = 2;
      [1, -1].forEach(function (s) { g.beginPath(); for (var k = 0; k <= N; k++) { var mm = MMIN + k / N * (MMAX - MMIN); g[k ? 'lineTo' : 'moveTo'](T.px(mm), T.py(s * hT(mm))); } g.stroke(); });
      g.strokeStyle = MAG; g.lineWidth = 1.2; g.beginPath(); g.moveTo(T.px(M), T.py(hT(M))); g.lineTo(T.px(M), T.py(-hT(M))); g.stroke();
    }
    self.pas = function () {
      var dt = clk();
      acc += dt * 90; while (acc >= 1) { acc -= 1; parts.push({ m: MMIN, e: Math.random() * 1.84 - 0.92 }); }
      parts.forEach(function (p) { p.m += 0.5 * vC(p.m) * dt; });
      parts = parts.filter(function (p) { return p.m < MMAX; });
      dessinerT();
    };
    // amorçage : particules déjà réparties sur tout le canal
    for (var k = 0; k < 900; k++) { var p = { m: MMIN, e: Math.random() * 1.84 - 0.92 }, age = Math.random() * 10; while (age > 0 && p.m < MMAX) { p.m += 0.5 * vC(p.m) * 0.02; age -= 0.02; } if (p.m < MMAX) parts.push(p); }
    D.observer(host, function () { var a = S.mesurer(), b = T.mesurer(); if (a) dessinerS(); if (b) dessinerT(); });
    texte(); dessinerS(); dessinerT(); D.enregistrer(self);
  }

  /* ================================================================ TUYÈRE (convergente ou de Laval)
     Abscisses : réservoir pour x < 0, tuyère pour 0 ≤ x ≤ 1, extérieur au-delà. Section A(x), col de section 1. */
  function Tuyere(host, laval) {
    var AE = laval ? 2.5 : 1, AIN = 3, XT = laval ? 0.32 : 1, K = 0.36, HK = 0.27;
    var X0 = -0.2, X1 = 1.36, N = 240, HR = 0.9;
    var x1 = laval ? pP(Msub(AE)) : XS, MD = laval ? Msup(AE) : 1, x3 = pP(MD), x2 = laval ? x3 * choc(MD).p21 : XS;
    var xs = laval ? 0.6 : 0.8, etat = {}, parts = [], ondes = [], acc = 0, tOnde = 0, montrerOndes = true, clk = horloge();
    function A(x) {
      if (x <= 0) return AIN;
      if (x < XT) { var s = 1 - x / XT; return 1 + (AIN - 1) * s * s; }
      if (x >= 1) return AE;
      var u = (x - XT) / (1 - XT); return 1 + (AE - 1) * u * u * (3 - 2 * u);
    }
    var S = cadre(host, laval ? 0.5 : 0.48, laval ? 'Tuyère de Laval vue en coupe, entre un réservoir à gauche et l\'extérieur à droite, traversée par des particules de gaz.' : 'Tuyère convergente vue en coupe, entre un réservoir à gauche et l\'extérieur à droite, traversée par des particules de gaz.', 640, [X0, X1, -1.26, 1.1]);
    var P = cadre(host, 0.36, 'Pression du gaz le long de la tuyère, rapportée à celle du réservoir.', 640, [X0, X1, -0.22, 1.3]);
    var Q = laval ? null : cadre(host, 0.5, 'Débit en fonction de la pression extérieure : il croît quand cette pression baisse, puis reste constant en dessous de 0,528 fois la pression du réservoir.', 380, [-0.06, 1.06, -0.24, 1.36]);
    etiquette(S, 'réservoir', '#64748B', '0.8em').pose(fx(S, -0.1), fy(S, -1.12));
    etiquette(S, 'extérieur', '#64748B', '0.8em').pose(fx(S, 1.18), fy(S, -1.12));
    if (laval) etiquette(S, 'col', '#64748B', '0.8em').pose(fx(S, XT), fy(S, HK + 0.14));
    var eChoc = etiquette(S, 'choc', MAG, '0.85em');
    etiquette(P, '<i>P</i>/<i>P</i><sub>0</sub>', ENCRE, '0.9em').pose(fx(P, X0) + 0.015, fy(P, 1.17), 's');
    var eExt = etiquette(P, '<i>P</i><sub>ext</sub>', MAG, '0.85em');
    etiquette(P, laval ? 'col' : 'sortie = col', '#64748B', '0.8em').pose(fx(P, XT), fy(P, -0.11));
    if (laval) etiquette(P, 'sortie', '#64748B', '0.8em').pose(fx(P, 1), fy(P, -0.11));
    var eXsP = etiquette(P, '<i>P</i>*', '#64748B', '0.8em'); eXsP.pose(fx(P, laval ? 0.04 : 0.02), fy(P, XS) - 0.07, 's');
    if (Q) {
      etiquette(Q, 'débit', ENCRE, '0.85em').pose(fx(Q, 0) + 0.02, fy(Q, 1.28), 's');
      etiquette(Q, '<i>P</i><sub>ext</sub>/<i>P</i><sub>0</sub>', ENCRE, '0.85em').pose(fx(Q, 0.76), fy(Q, -0.14));
      etiquette(Q, '0,528', '#64748B', '0.75em').pose(fx(Q, XS), fy(Q, -0.12));
      etiquette(Q, '0', '#64748B', '0.75em').pose(fx(Q, 0), fy(Q, -0.12));
      etiquette(Q, '1', '#64748B', '0.75em').pose(fx(Q, 1), fy(Q, -0.12));
      etiquette(Q, 'maximal', '#64748B', '0.75em').pose(fx(Q, 0.26), fy(Q, 1.1));
    }

    var ctl = el('div', 'dyn-ctl'); host.appendChild(ctl);
    var sl;
    if (laval) sl = D.slider(ctl, 'pression extérieure <i>P</i><sub>ext</sub>/<i>P</i><sub>0</sub>', -2, 0, 0.002, Math.log10(xs), function (l) { var v = Math.pow(10, l); return nf(v, v < 0.1 ? 3 : 2); }, function (l) { xs = Math.pow(10, l); calculer(); });
    else sl = D.slider(ctl, 'pression extérieure <i>P</i><sub>ext</sub>/<i>P</i><sub>0</sub>', 0.1, 1, 0.005, xs, function (v) { return nf(v, 3); }, function (v) { xs = v; calculer(); });
    var bt = el('p', 'dyn-btns'); ctl.appendChild(bt);
    var self = { surveille: host, visible: true, anime: true };
    boutonPause(bt, self);
    var bO = D.bouton(bt, 'Ondes de pression', function () { montrerOndes = !montrerOndes; bO.setAttribute('aria-pressed', montrerOndes); if (!montrerOndes) ondes = []; dessinerS(); });
    bO.setAttribute('aria-pressed', 'true');
    var bR = [];
    if (laval) {
      var btR = el('p', 'dyn-btns'); ctl.insertBefore(btR, bt);
      [['Venturi', 0.98, 'sub'], ['Choc', 0.6, 'choc'], ['Surdétendu', 0.2, 'surdetendu'], ['Adaptée', x3, 'adapte'], ['Sous-détendu', 0.025, 'sousdetendu']].forEach(function (r) {
        var b = D.bouton(btR, r[0], function () { xs = r[1]; sl.set(Math.log10(xs)); calculer(); });
        b.setAttribute('aria-pressed', 'false'); bR.push([b, r[2]]);
      });
    }
    else D.bouton(bt, 'Pression critique', function () { xs = XS; sl.set(XS); calculer(); });
    var info = el('p', 'fig-val dyn-info'); host.appendChild(info);

    /* ------------------------------------------------ état de l'écoulement pour la pression extérieure xs */
    function calculer() {
      var e = { x: new Float64Array(N + 1), M: new Float64Array(N + 1), p: new Float64Array(N + 1), T: new Float64Array(N + 1), v: new Float64Array(N + 1), c: new Float64Array(N + 1), xc: null }, i;
      for (i = 0; i <= N; i++) e.x[i] = i / N;
      if (xs >= 0.9995) { e.regime = 'repos'; e.q = 0; for (i = 0; i <= N; i++) { e.M[i] = 0; e.p[i] = 1; } e.pe = 1; }
      else if (xs >= x1) {                                   // subsonique partout (Venturi), col non sonique
        var Me = Mdep(xs), As = AE / AR(Me);                  // section critique fictive (< 1)
        for (i = 0; i <= N; i++) { e.M[i] = Msub(A(e.x[i]) / As); e.p[i] = pP(e.M[i]); }
        e.regime = 'sub'; e.q = As; e.pe = xs; e.Me = Me;
      } else if (laval && xs >= x2) {                         // choc droit dans le divergent
        var f = function (As) { var r = choc(Msup(As)).r; return r * pP(Msub(AE * r)) - xs; };
        var Ach = bis(f, 1.000001, AE), r = choc(Msup(Ach)).r;
        var xc = XT + (1 - XT) * bis(function (u) { return A(XT + (1 - XT) * u) - Ach; }, 0, 1);
        for (i = 0; i <= N; i++) {
          var x = e.x[i], a = A(x);
          if (x <= XT) { e.M[i] = Msub(a); e.p[i] = pP(e.M[i]); }
          else if (x < xc) { e.M[i] = Msup(a); e.p[i] = pP(e.M[i]); }
          else { e.M[i] = Msub(a * r); e.p[i] = r * pP(e.M[i]); }
        }
        e.regime = 'choc'; e.q = 1; e.xc = xc; e.pe = xs; e.Me = e.M[N]; e.M1 = Msup(Ach);
      } else {                                               // col sonique, divergent entièrement supersonique
        for (i = 0; i <= N; i++) { var xx = e.x[i]; e.M[i] = xx <= XT ? Msub(A(xx)) : Msup(A(xx)); e.p[i] = pP(e.M[i]); }
        e.q = 1; e.pe = x3; e.Me = MD;
        var l = Math.log(x3 / xs);
        e.regime = !laval ? 'bloque' : Math.abs(l) < 0.05 ? 'adapte' : l < 0 ? 'surdetendu' : 'sousdetendu';
      }
      for (i = 0; i <= N; i++) { e.T[i] = tT(e.M[i]); e.c[i] = Math.sqrt(e.T[i]); e.v[i] = e.M[i] * e.c[i]; }
      e.ve = e.v[N]; e.Te = e.T[N];
      etat = e; bR.forEach(function (r) { r[0].setAttribute('aria-pressed', r[1] === e.regime); }); texte(); dessinerP(); if (Q) dessinerQ(); dessinerS();
    }
    function interp(arr, x) { var u = clamp(x, 0, 1) * N, i = Math.min(N - 1, Math.floor(u)), t = u - i; return arr[i] * (1 - t) + arr[i + 1] * t; }
    function vitesse(x) {                                    // v/c0 en x (réservoir : raccord progressif ; extérieur : vitesse de sortie)
      if (x < 0) return Math.max(0.03, interp(etat.v, 0) * (1 + x / 0.2 * 0.85));
      if (x > 1) return etat.ve;
      return interp(etat.v, x);
    }
    /* hauteur du jet hors de la tuyère, en unités de A */
    function jet(x) {
      var s = x - 1;
      if (s <= 0) return A(x);
      if (etat.regime === 'repos' || etat.regime === 'sub' || etat.regime === 'choc' || etat.regime === 'adapte') return AE;
      var l = Math.log(etat.pe / xs), a = clamp(0.16 * Math.abs(l), 0, laval ? 0.35 : 0.5), lam = 0.17 * (laval ? 1.2 : 1), w = Math.sin(Math.PI * s / lam);
      return AE * (1 + (l > 0 ? 1 : -1) * a * w * w);
    }
    function demi(x) { return HK * (x <= 0 ? 0 : x >= 1 ? jet(x) : A(x)); }

    function texte() {
      var e = etat, h;
      var pc = function (q) { return Math.round(100 * q) + '&nbsp;%'; };
      if (e.regime === 'repos') h = '<b>Pas d\'écart de pression</b>&nbsp;: rien ne pousse le gaz, rien ne s\'écoule.';
      else if (e.regime === 'sub') h = laval ? '<b>Venturi</b>&nbsp;: l\'écoulement reste subsonique partout. Le gaz accélère dans le convergent, ralentit dans le divergent, et sa pression remonte jusqu\'à la pression extérieure. Débit&nbsp;: ' + pc(e.q) + ' du maximum.'
        : '<b>Écoulement subsonique</b>&nbsp;: le gaz sort à la pression extérieure, avec un nombre de Mach de ' + nf(e.Me, 2) + '. Débit&nbsp;: ' + pc(e.q) + ' du maximum. Baisser la pression extérieure augmente le débit.';
      else if (e.regime === 'bloque') h = '<b>Tuyère bloquée</b>&nbsp;: le gaz atteint la vitesse du son au col, le débit est maximal et ne dépend plus de la pression extérieure. La pression en sortie reste égale à 0,528&nbsp;<i>P</i><sub>0</sub>&nbsp;: le reste de la détente se fait dehors, dans le jet. Les ondes de pression venues de l\'aval s\'arrêtent au col.';
      else if (e.regime === 'choc') h = '<b>Choc droit dans le divergent</b>&nbsp;: le col est sonique et le débit maximal. Le gaz devient supersonique après le col (Mach ' + nf(e.M1, 2) + ' juste avant le choc), puis le choc le ramène brutalement en subsonique&nbsp;; il ralentit ensuite jusqu\'à la sortie. Plus la pression extérieure baisse, plus le choc recule vers la sortie.';
      else if (e.regime === 'surdetendu') h = '<b>Jet surdétendu</b>&nbsp;: le gaz sort à Mach ' + nf(MD, 2) + ', à une pression (' + nf(x3, 3) + '&nbsp;<i>P</i><sub>0</sub>) plus basse que la pression extérieure. Des chocs obliques, hors de la tuyère, le recompriment et pincent le jet. L\'écoulement dans la tuyère ne dépend plus de la pression extérieure.';
      else if (e.regime === 'adapte') h = '<b>Tuyère adaptée</b>&nbsp;: le gaz sort à Mach ' + nf(MD, 2) + ' exactement à la pression extérieure (' + nf(x3, 3) + '&nbsp;<i>P</i><sub>0</sub>)&nbsp;; le jet reste parallèle. C\'est le régime de poussée maximale.';
      else h = '<b>Jet sous-détendu</b>&nbsp;: le gaz sort à Mach ' + nf(MD, 2) + ', à une pression (' + nf(x3, 3) + '&nbsp;<i>P</i><sub>0</sub>) plus haute que la pression extérieure, et termine sa détente dehors en s\'évasant.';
      info.innerHTML = h;
    }

    /* ------------------------------------------------ dessins */
    function contour(g, sgn) {
      for (var i = 0; i <= 160; i++) { var x = i / 160; g[i ? 'lineTo' : 'moveTo'](S.px(x), S.py(sgn * HK * A(x))); }
    }
    function dessinerS() {
      var g = S.ctx, W = S.W, H = S.H, e = etat, i;
      g.clearRect(0, 0, W, H);
      // extérieur
      g.fillStyle = '#F1F5F9'; g.fillRect(S.px(1), S.py(0.97), W - S.px(1), S.py(-0.97) - S.py(0.97));
      // jet
      if (e.regime !== 'repos') {
        g.beginPath();
        for (i = 0; i <= 80; i++) { var xj = 1 + i / 80 * (X1 - 1); g[i ? 'lineTo' : 'moveTo'](S.px(xj), S.py(demi(xj))); }
        for (i = 80; i >= 0; i--) { xj = 1 + i / 80 * (X1 - 1); g.lineTo(S.px(xj), S.py(-demi(xj))); }
        g.closePath(); g.fillStyle = couleurT(e.Te); g.globalAlpha = 0.55; g.fill(); g.globalAlpha = 1;
        if (e.regime === 'surdetendu' || e.regime === 'sousdetendu' || e.regime === 'bloque') {   // cellules de choc schématiques
          var lam = 0.17 * (laval ? 1.2 : 1);
          g.strokeStyle = 'rgba(151,14,83,0.45)'; g.lineWidth = 1;
          for (var s0 = 0; 1 + s0 < X1; s0 += lam) {
            var xa = 1 + s0, xb = Math.min(X1, xa + lam / 2), xc2 = Math.min(X1, xa + lam);
            g.beginPath(); g.moveTo(S.px(xa), S.py(demi(xa))); g.lineTo(S.px(xb), S.py(0)); g.lineTo(S.px(xc2), S.py(demi(xc2)));
            g.moveTo(S.px(xa), S.py(-demi(xa))); g.lineTo(S.px(xb), S.py(0)); g.lineTo(S.px(xc2), S.py(-demi(xc2))); g.stroke();
          }
        }
      }
      // réservoir
      g.fillStyle = couleurT(1); g.fillRect(S.px(X0), S.py(HR), S.px(0) - S.px(X0) + 1, S.py(-HR) - S.py(HR));
      // gaz dans la tuyère, teinté par la température
      g.save(); g.beginPath(); contour(g, 1); for (i = 160; i >= 0; i--) { var x = i / 160; g.lineTo(S.px(x), S.py(-HK * A(x))); } g.closePath(); g.clip();
      for (i = 0; i < N; i++) { g.fillStyle = couleurT(e.T[i]); g.fillRect(S.px(i / N), 0, S.px((i + 1) / N) - S.px(i / N) + 1, H); }
      g.restore();
      // particules
      g.fillStyle = 'rgba(30,41,59,0.75)';
      parts.forEach(function (p) {
        var hh = p.x < 0 ? HR : demi(p.x);
        g.beginPath(); g.arc(S.px(p.x), S.py(p.e * hh), 1.6, 0, D.TAU); g.fill();
      });
      // ondes de pression
      if (montrerOndes) ondes.forEach(function (o) {
        var hh = o.x < 0 ? HR : demi(o.x), al = clamp(1 - o.age / 3.2, 0, 1);
        g.strokeStyle = 'rgba(11,79,124,' + (0.85 * al).toFixed(3) + ')'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(S.px(o.x), S.py(hh * 0.96)); g.quadraticCurveTo(S.px(o.x) - 6, S.py(0), S.px(o.x), S.py(-hh * 0.96)); g.stroke();
      });
      // choc
      if (e.xc !== null && e.xc !== undefined) {
        var hc = HK * A(e.xc);
        g.strokeStyle = MAG; g.lineWidth = 3; g.beginPath(); g.moveTo(S.px(e.xc), S.py(hc)); g.lineTo(S.px(e.xc), S.py(-hc)); g.stroke();
        eChoc.voir(true); eChoc.pose(fx(S, e.xc), fy(S, hc) - 0.07);
      } else eChoc.voir(false);
      // parois
      g.strokeStyle = ENCRE; g.lineWidth = 2.4;
      g.beginPath(); g.moveTo(S.px(X0), S.py(HR)); g.lineTo(S.px(0), S.py(HR)); g.lineTo(S.px(0), S.py(HK * AIN)); contour(g, 1); g.stroke();
      g.beginPath(); g.moveTo(S.px(X0), S.py(-HR)); g.lineTo(S.px(0), S.py(-HR)); g.lineTo(S.px(0), S.py(-HK * AIN)); g.lineTo(S.px(0), S.py(-HK * AIN)); contour(g, -1); g.stroke();
      g.strokeStyle = '#CBD5E1'; g.lineWidth = 1; g.setLineDash([3, 4]);
      g.beginPath(); g.moveTo(S.px(XT), S.py(HK + 0.06)); g.lineTo(S.px(XT), S.py(-HK - 0.06)); g.stroke(); g.setLineDash([]);
    }
    function dessinerP() {
      var g = P.ctx, e = etat, i, xs2 = [], ys = [];
      g.clearRect(0, 0, P.W, P.H);
      axes(g, P, X0, X1 - 0.01);
      g.strokeStyle = '#E2E8F0'; g.lineWidth = 1; g.beginPath(); g.moveTo(P.px(X0), P.py(1)); g.lineTo(P.px(X1), P.py(1)); g.stroke();
      g.setLineDash([2, 4]); g.beginPath(); g.moveTo(P.px(X0), P.py(XS)); g.lineTo(P.px(X1), P.py(XS)); g.stroke(); g.setLineDash([]);
      [XT, 1].forEach(function (x) { g.strokeStyle = '#E2E8F0'; g.beginPath(); g.moveTo(P.px(x), P.py(0)); g.lineTo(P.px(x), P.py(1.05)); g.stroke(); });
      // branches de référence : subsonique critique, supersonique
      if (laval) {
        var a = [], b = [], c = [];
        for (i = 0; i <= N; i++) { var x = i / N; a.push(x); b.push(pP(Msub(A(x)))); c.push(pP(x <= XT ? Msub(A(x)) : Msup(A(x)))); }
        courbe(g, P, a, b, '#CBD5E1', 1.4, [5, 4]); courbe(g, P, a, c, '#CBD5E1', 1.4, [5, 4]);
      }
      xs2.push(X0); ys.push(1);
      for (i = 0; i <= N; i++) { xs2.push(e.x[i]); ys.push(e.p[i]); if (e.xc && i < N && e.x[i] < e.xc && e.x[i + 1] >= e.xc) { var r = choc(e.M1); xs2.push(e.xc); ys.push(pP(e.M1)); xs2.push(e.xc); ys.push(pP(e.M1) * r.p21); } }
      courbe(g, P, xs2, ys, BLEU, 2.6);
      // pression extérieure
      g.strokeStyle = MAG; g.lineWidth = 2; g.setLineDash([6, 4]); g.beginPath(); g.moveTo(P.px(1), P.py(xs)); g.lineTo(P.px(X1 - 0.01), P.py(xs)); g.stroke(); g.setLineDash([]);
      if (Math.abs(e.pe - xs) > 1e-3 && e.regime !== 'repos') { g.strokeStyle = 'rgba(151,14,83,0.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(P.px(1), P.py(e.pe)); g.lineTo(P.px(1), P.py(xs)); g.stroke(); }
      eExt.pose(fx(P, 1.03), fy(P, xs) + (xs > 0.85 ? 0.09 : -0.12), 's');
    }
    function dessinerQ() {
      var g = Q.ctx, i, a = [], b = [], c = [], d = [];
      g.clearRect(0, 0, Q.W, Q.H);
      axes(g, Q, 0, 1.04);
      g.strokeStyle = '#E2E8F0'; g.lineWidth = 1; g.beginPath(); g.moveTo(Q.px(0), Q.py(1)); g.lineTo(Q.px(1.04), Q.py(1)); g.stroke();
      var ps = psi(XS);
      for (i = 0; i <= 200; i++) { var x = i / 200; if (x >= XS) { a.push(x); b.push(psi(x) / ps); } else { c.push(x); d.push(psi(x) / ps); } }
      courbe(g, Q, c, d, '#CBD5E1', 1.6, [5, 4]);
      courbe(g, Q, [0, XS], [1, 1], MAG, 2.6); courbe(g, Q, a, b, MAG, 2.6);
      g.strokeStyle = '#CBD5E1'; g.setLineDash([2, 4]); g.beginPath(); g.moveTo(Q.px(XS), Q.py(0)); g.lineTo(Q.px(XS), Q.py(1)); g.stroke(); g.setLineDash([]);
      g.fillStyle = MAG; g.beginPath(); g.arc(Q.px(xs), Q.py(etat.q), 5, 0, D.TAU); g.fill();
    }

    /* ------------------------------------------------ animation */
    self.pas = function () {
      var dt = clk(), e = etat;
      acc += dt * 110 * e.q;
      while (acc >= 1) { acc -= 1; parts.push({ x: X0, e: Math.random() * 1.84 - 0.92 }); }
      parts.forEach(function (p) { p.x += K * vitesse(p.x) * dt; if (p.x < 0) p.x += 0; });
      parts = parts.filter(function (p) { return p.x < X1; });
      if (montrerOndes && e.regime !== 'repos') {
        tOnde += dt; if (tOnde > 0.7) { tOnde = 0; ondes.push({ x: 1, age: 0 }); }
        ondes.forEach(function (o) {
          o.age += dt;
          var w = o.x < 0 ? -1 : (o.x > 1 ? e.ve - Math.sqrt(e.Te) : interp(e.v, o.x) - interp(e.c, o.x));
          if (w > -0.015 && w < 0.015) w = 0;
          if (w > 0) o.age += 3 * dt;                      // emportée vers l'aval par un gaz supersonique : elle s'efface
          o.x += K * w * dt;
        });
        ondes = ondes.filter(function (o) { return o.age < 3.2 && o.x > X0 && o.x < X1; });
      }
      dessinerS();
    };
    // amorçage : particules réparties à leur densité d'équilibre
    calculer();
    for (var k = 0; k < 1400; k++) { var p = { x: X0, e: Math.random() * 1.84 - 0.92 }, age = Math.random() * 14; while (age > 0 && p.x < X1) { p.x += K * vitesse(p.x) * 0.02; age -= 0.02; } if (p.x < X1 && Math.random() < etat.q) parts.push(p); }
    D.observer(host, function () { var a = S.mesurer(), b = P.mesurer(), c = Q ? Q.mesurer() : false; if (b) dessinerP(); if (c) dessinerQ(); if (a) dessinerS(); });
    dessinerS(); D.enregistrer(self);
  }

  /* ================================================================ PISTON
     Un piston pousse (ou fait vibrer) l'air d'un tube de 1 m. Calcul au premier ordre en u/c :
     la tranche de gaz d'abscisse initiale x0 est déplacée de ξ = F(t − x0/c), où F est le déplacement du piston ;
     elle reste immobile tant que le front ne l'a pas atteinte. Surpression ΔP = ρ c u_loc = γ P0 u_loc / c. */
  function Piston(host) {
    var R = 287, LENT = 1000, FREQ = 500, W = 2 * Math.PI * FREQ;
    var u = 30, TC = 20, vibre = false, newton = false, t = 0, clk = horloge();
    var X0 = -0.12, X1 = 1.03, HW = 0.78, NL = 40;
    var S = cadre(host, 0.34, 'Tube rempli d\'air poussé par un piston : une zone comprimée se forme devant lui, et sa frontière avance bien plus vite que le piston.', 640, [X0, X1, -1.32, 1.32]);
    var Pg = cadre(host, 0.34, 'Surpression le long du tube : un palier qui s\'étend à la vitesse du son.', 640, [X0, X1, -0.4, 0.4]);
    var eFront = etiquette(S, 'front', MAG, '0.85em'), eNewton = etiquette(S, 'Newton', '#64748B', '0.85em');
    etiquette(S, 'piston', '#64748B', '0.8em').pose(fx(S, -0.06), fy(S, -1.08));
    etiquette(Pg, '<i>ΔP</i>/<i>P</i><sub>0</sub>', ENCRE, '0.85em').pose(fx(Pg, 0) + 0.015, fy(Pg, 0.31), 's');
    etiquette(Pg, '0', '#64748B', '0.75em').pose(fx(Pg, 0), fy(Pg, -0.31));
    etiquette(Pg, '1 m', '#64748B', '0.75em').pose(fx(Pg, 1) - 0.01, fy(Pg, -0.31), 'e');
    etiquette(Pg, '+10 %', '#64748B', '0.75em').pose(fx(Pg, 0) - 0.015, fy(Pg, 0.1), 'e');
    var gaz = [];
    for (var k = 0; k < 380; k++) gaz.push({ x0: 0.004 + Math.random() * 1.04, y: (Math.random() * 2 - 1) * (HW - 0.07) });

    var ctl = el('div', 'dyn-ctl'); host.appendChild(ctl);
    D.slider(ctl, 'vitesse du piston <i>u</i>', 5, 60, 1, u, function (v) { return v + ' m/s'; }, function (v) { u = v; t = 0; texte(); });
    D.slider(ctl, 'température de l\'air', -50, 300, 5, TC, function (v) { return v + ' °C'; }, function (v) { TC = v; t = 0; texte(); });
    var bt = el('p', 'dyn-btns'); ctl.appendChild(bt);
    var self = { surveille: host, visible: true, anime: true };
    boutonPause(bt, self);
    var bV = D.bouton(bt, 'Piston qui vibre', function () { vibre = !vibre; bV.textContent = vibre ? 'Piston qui pousse' : 'Piston qui vibre'; t = 0; texte(); dessiner(); });
    var bN = D.bouton(bt, 'Calcul de Newton', function () { newton = !newton; bN.setAttribute('aria-pressed', newton); texte(); dessiner(); });
    bN.setAttribute('aria-pressed', 'false');
    D.bouton(bt, 'Relancer', function () { t = 0; dessiner(); });
    var info = el('p', 'fig-val dyn-info'); host.appendChild(info);

    function cs() { return Math.sqrt(G * R * (TC + 273.15)); }
    function F(s) { return s <= 0 ? 0 : vibre ? u / W * Math.sin(W * s) : u * s; }       // déplacement (m)
    function Fp(s) { return s <= 0 ? 0 : vibre ? u * Math.cos(W * s) : u; }              // vitesse (m/s)
    function n0(x, d) { return nf(x, d).replace(/^(\d)(\d{3}),/, '$1&nbsp;$2,'); }

    function texte() {
      var c = cs(), h;
      if (!vibre) {
        h = 'Le front avance à <span style="white-space:nowrap"><i>c</i>&nbsp;=&nbsp;√(<i>γrT</i>)</span>&nbsp;=&nbsp;' + Math.round(c) + '&nbsp;m/s, quelle que soit la vitesse du piston&nbsp;: il parcourt le tube de 1&nbsp;m en ' + nf(1000 / c, 1) + '&nbsp;ms (ici ralenti 1&nbsp;000&nbsp;fois), pendant que le piston avance de ' + Math.round(100 * u / c) + '&nbsp;cm. Dans la zone comprimée, <span style="white-space:nowrap"><i>Δρ</i>/<i>ρ</i>&nbsp;=&nbsp;<i>u</i>/<i>c</i></span>&nbsp;=&nbsp;' + nf(100 * u / c, 1) + '&nbsp;% et <i>ΔP</i>&nbsp;=&nbsp;<i>ρcu</i>&nbsp;=&nbsp;' + Math.round(G * 100 * u / c) + '&nbsp;kPa.';
      } else {
        h = 'Le piston vibre à 500&nbsp;Hz (ici ralenti 1&nbsp;000&nbsp;fois), avec une vitesse maximale de ' + u + '&nbsp;m/s. Chaque compression et chaque détente avance à <i>c</i>&nbsp;=&nbsp;' + Math.round(c) + '&nbsp;m/s&nbsp;: c\'est une onde sonore, de longueur d\'onde <i>λ</i>&nbsp;=&nbsp;<i>c</i>/<i>f</i>&nbsp;=&nbsp;' + Math.round(100 * c / FREQ) + '&nbsp;cm. Une conversation fait osciller l\'air à moins d\'un dixième de millimètre par seconde, et le son va à la même vitesse.';
      }
      if (newton) h += ' Avec une compression à température constante, Newton trouvait <span style="white-space:nowrap"><i>c</i>/√<i>γ</i>&nbsp;=&nbsp;' + Math.round(c / Math.sqrt(G)) + '&nbsp;m/s</span>.';
      info.innerHTML = h;
    }
    function dessiner() {
      var g = S.ctx, c = cs(), i, N = 220, xp = F(t), gain = 2.2;
      g.clearRect(0, 0, S.W, S.H);
      // teinte : surpression (rose) ou dépression (bleu)
      var gr = g.createLinearGradient(S.px(X0), 0, S.px(X1), 0), last = 0;
      for (i = 0; i <= N; i++) {
        var x0 = i / N * (X1 + 0.02), s = t - x0 / c, pos = x0 + F(s), dp = G * Fp(s) / c, o = clamp((S.px(pos) - S.px(X0)) / S.W, last, 1);
        last = o;
        gr.addColorStop(o, dp >= 0 ? 'rgba(151,14,83,' + Math.min(0.5, dp * gain).toFixed(3) + ')' : 'rgba(11,79,124,' + Math.min(0.5, -dp * gain).toFixed(3) + ')');
      }
      g.fillStyle = gr; g.fillRect(S.px(xp), S.py(HW), S.px(X1) - S.px(xp), S.py(-HW) - S.py(HW));
      // tranches de gaz et molécules
      g.strokeStyle = 'rgba(11,79,124,0.28)'; g.lineWidth = 1;
      for (i = 1; i <= NL; i++) { var xl = i / NL * 1.0, pl = xl + F(t - xl / c); if (pl > X1) continue; g.beginPath(); g.moveTo(S.px(pl), S.py(HW)); g.lineTo(S.px(pl), S.py(-HW)); g.stroke(); }
      g.fillStyle = BLEU;
      gaz.forEach(function (p) { var X = p.x0 + F(t - p.x0 / c); if (X < X1) { g.beginPath(); g.arc(S.px(X), S.py(p.y), 1.5, 0, D.TAU); g.fill(); } });
      // piston et tige
      g.fillStyle = '#4B5563';
      g.fillRect(S.px(xp - 0.03), S.py(HW - 0.03), S.px(xp) - S.px(xp - 0.03), S.py(-HW + 0.03) - S.py(HW - 0.03));
      g.fillRect(S.px(X0), S.py(0.07), S.px(xp - 0.03) - S.px(X0), S.py(-0.07) - S.py(0.07));
      // parois
      g.strokeStyle = ENCRE; g.lineWidth = 2.4;
      [HW, -HW].forEach(function (y) { g.beginPath(); g.moveTo(S.px(X0), S.py(y)); g.lineTo(S.px(X1), S.py(y)); g.stroke(); });
      // front (c) et front de Newton (c/√γ)
      var xf = c * t, xn = c / Math.sqrt(G) * t;
      g.setLineDash([5, 4]); g.lineWidth = 1.8;
      if (xf < X1 - 0.005) { g.strokeStyle = MAG; g.beginPath(); g.moveTo(S.px(xf), S.py(HW + 0.12)); g.lineTo(S.px(xf), S.py(-HW)); g.stroke(); eFront.voir(true); eFront.pose(fx(S, xf) + (xf > 0.88 ? 0.008 : 0), fy(S, 1.1), xf > 0.88 ? 'e' : 'c'); } else eFront.voir(false);
      if (newton && xn < X1 - 0.005) { g.strokeStyle = '#334155'; g.lineWidth = 2; g.beginPath(); g.moveTo(S.px(xn), S.py(HW)); g.lineTo(S.px(xn), S.py(-HW - 0.12)); g.stroke(); eNewton.voir(true); eNewton.pose(fx(S, xn) + (xn > 0.88 ? 0.008 : 0), fy(S, -1.1), xn > 0.88 ? 'e' : 'c'); } else eNewton.voir(false);
      g.setLineDash([]);
      // surpression le long du tube
      var h = Pg.ctx; h.clearRect(0, 0, Pg.W, Pg.H);
      h.strokeStyle = '#E2E8F0'; h.lineWidth = 1; h.setLineDash([3, 4]);
      [0.1, -0.1].forEach(function (y) { h.beginPath(); h.moveTo(Pg.px(0), Pg.py(y)); h.lineTo(Pg.px(1), Pg.py(y)); h.stroke(); });
      h.setLineDash([]); h.strokeStyle = GRIS;
      h.beginPath(); h.moveTo(Pg.px(X0), Pg.py(0)); h.lineTo(Pg.px(X1), Pg.py(0)); h.stroke();
      h.beginPath(); h.moveTo(Pg.px(0), Pg.py(-0.22)); h.lineTo(Pg.px(0), Pg.py(0.36)); h.stroke();
      var xs = [], ys = [];
      for (i = 0; i <= 500; i++) { x0 = i / 500 * X1; s = t - x0 / c; pos = x0 + F(s); if (pos > X1) break; xs.push(pos); ys.push(G * Fp(s) / c); }
      [[0, 'rgba(151,14,83,0.14)'], [Pg.py(0), 'rgba(11,79,124,0.14)']].forEach(function (z) {
        h.save(); h.beginPath(); h.rect(0, z[0], Pg.W, z[0] ? Pg.H - z[0] : Pg.py(0)); h.clip();
        h.fillStyle = z[1]; h.beginPath(); h.moveTo(Pg.px(xs[0]), Pg.py(0));
        for (i = 0; i < xs.length; i++) h.lineTo(Pg.px(xs[i]), Pg.py(ys[i]));
        h.lineTo(Pg.px(xs[xs.length - 1]), Pg.py(0)); h.closePath(); h.fill(); h.restore();
      });
      courbe(h, Pg, xs, ys, MAG, 2.4);
    }
    self.pas = function () {
      var dt = clk(), c = cs();
      t += dt / LENT;
      if (!vibre && c / (newton ? Math.sqrt(G) : 1) * t > X1 + 0.45) t = 0;
      dessiner();
    };
    t = 0.55 / cs();
    D.observer(host, function () { var a = S.mesurer(), b = Pg.mesurer(); if (a || b) dessiner(); });
    texte(); dessiner(); D.enregistrer(self);
  }

  /* ================================================================ ÉTAT DU GAZ
     T/T0, ρ/ρ0 et P/P0 en fonction de M ; deux fenêtres de même volume (réservoir, gaz à Mach M) où le nombre de
     molécules est proportionnel à ρ et leur vitesse d'agitation à √T ; partage de l'énergie c_p T0 = c_p T + v²/2. */
  function Etat(host) {
    var MMAX = 3, NM = 170, M = 1, clk = horloge();
    var GAZ = [{ nom: 'Air', g: 1.4, r: 287, T0: 293, txt: 'air, réservoir à 20&nbsp;°C' }, { nom: 'Gaz de combustion', g: 1.2, r: 616, T0: 3500, txt: 'gaz de combustion, chambre à 3&nbsp;500&nbsp;K' }, { nom: 'Hélium', g: 5 / 3, r: 2077, T0: 293, txt: 'hélium, réservoir à 20&nbsp;°C' }], z = GAZ[0];
    function fT(m) { return 1 / (1 + (z.g - 1) / 2 * m * m); }
    function fR(m) { return Math.pow(fT(m), 1 / (z.g - 1)); }
    function fP(m) { return Math.pow(fT(m), z.g / (z.g - 1)); }
    var S = cadre(host, 0.52, 'Température, masse volumique et pression du gaz, rapportées à celles du réservoir, en fonction du nombre de Mach : toutes trois diminuent, la pression le plus vite.', 620, [-0.06, 3.15, -0.17, 1.12]);
    var B = cadre(host, 0.36, 'Deux fenêtres de même volume : à gauche le gaz du réservoir, à droite le gaz au nombre de Mach choisi, moins dense et moins agité.', 620, [0, 1, 0, 0.36]);
    var eT = etiquette(S, '<i>T</i>/<i>T</i><sub>0</sub>', ORANGE, '0.9em'), eR = etiquette(S, '<i>ρ</i>/<i>ρ</i><sub>0</sub>', BLEU, '0.9em'), eP = etiquette(S, '<i>P</i>/<i>P</i><sub>0</sub>', MAG, '0.9em');
    etiquette(S, '<i>M</i>', ENCRE, '0.9em').pose(fx(S, 3.12), fy(S, 0) + 0.065, 'e');
    [0, 1, 2].forEach(function (k) { etiquette(S, String(k), '#64748B', '0.8em').pose(fx(S, k), fy(S, 0) + 0.07); });
    etiquette(B, 'réservoir', '#64748B', '0.85em').pose(0.245, 0.91);
    var eM = etiquette(B, '', '#64748B', '0.85em'); eM.pose(0.755, 0.91);
    var BX = [0.02, 0.53], BW = 0.45, BY = 0.065, BH = 0.28, mol = [];
    for (var k = 0; k < 2 * NM; k++) { var a = Math.random() * D.TAU, q = 0.09 * (0.5 + Math.random()); mol.push({ x: Math.random() * BW, y: Math.random() * BH, vx: q * Math.cos(a), vy: q * Math.sin(a) }); }

    var leg = el('p', 'dyn-cap'), barre = el('div'), bT = el('div'), bV = el('div');
    leg.style.margin = '0.6em auto 0.3em'; leg.style.textAlign = 'center'; host.appendChild(leg);
    barre.style.cssText = 'display:flex;height:16px;max-width:620px;margin:0 auto 0.8em;border:1px solid #CBD5E1;border-radius:8px;overflow:hidden';
    bT.style.background = 'rgb(' + CHAUD.join(',') + ')'; bV.style.background = BLEU; bV.style.flex = '1';
    barre.setAttribute('aria-hidden', 'true'); barre.appendChild(bT); barre.appendChild(bV); host.appendChild(barre);

    var ctl = el('div', 'dyn-ctl'); host.appendChild(ctl);
    D.slider(ctl, 'nombre de Mach <i>M</i>', 0, MMAX, 0.01, M, function (v) { return nf(v, 2); }, function (v) { M = v; maj(); });
    var bg = el('p', 'dyn-btns'), bt = el('p', 'dyn-btns'); ctl.appendChild(bg); ctl.appendChild(bt);
    var bG = GAZ.map(function (h) { return D.bouton(bg, h.nom, function () { z = h; maj(); }); });
    var self = { surveille: host, visible: true, anime: true };
    boutonPause(bt, self);
    var info = el('p', 'fig-val dyn-info'); host.appendChild(info);

    function sig(x) { return nf(x, x < 0.0995 ? 3 : 2); }
    function mille(x) { return String(Math.round(x)).replace(/(\d)(\d{3})$/, '$1&nbsp;$2'); }
    function maj() {
      var T = fT(M), pc = Math.round(100 * T), c = Math.sqrt(z.g * z.r * z.T0 * T), nw = '<span style="white-space:nowrap">';
      bG.forEach(function (b, i) { b.setAttribute('aria-pressed', GAZ[i] === z); });
      eT.pose(fx(S, 1.9), fy(S, fT(1.9)) - 0.075, 's'); eR.pose(fx(S, 1.45), fy(S, fR(1.45)) - 0.085, 's'); eP.pose(fx(S, 0.86), fy(S, fP(0.86)) + 0.04, 'e');
      eM.texte('gaz à <i>M</i>&nbsp;=&nbsp;' + nf(M, 2));
      bT.style.width = (100 * T).toFixed(1) + '%';
      leg.innerHTML = 'Énergie d\'un kilogramme de gaz&nbsp;: ' + nw + '<b style="color:' + ORANGE + '">' + pc + '&nbsp;% thermique</b> (<i>c<sub>p</sub>T</i>)</span>, ' + nw + '<b style="color:' + BLEU + '">' + (100 - pc) + '&nbsp;% cinétique</b> (<i>v</i>²/2)</span>';
      info.innerHTML = nw + '<i>T</i>/<i>T</i><sub>0</sub>&nbsp;=&nbsp;' + sig(T) + '</span>, ' + nw + '<i>ρ</i>/<i>ρ</i><sub>0</sub>&nbsp;=&nbsp;' + sig(fR(M)) + '</span>, ' + nw + '<i>P</i>/<i>P</i><sub>0</sub>&nbsp;=&nbsp;' + sig(fP(M)) + '</span>.<br>Exemple (' + z.txt + ')&nbsp;: ' + nw + '<i>T</i>&nbsp;=&nbsp;' + mille(z.T0 * T) + '&nbsp;K</span>, ' + nw + '<i>c</i>&nbsp;=&nbsp;' + mille(c) + '&nbsp;m/s</span>, ' + nw + '<i>v</i>&nbsp;=&nbsp;<i>Mc</i>&nbsp;=&nbsp;' + mille(M * c) + '&nbsp;m/s</span>.';
      dessinerS(); dessinerB();
    }
    function dessinerS() {
      var g = S.ctx, xs = [], t = [], r = [], p = [], i; g.clearRect(0, 0, S.W, S.H);
      axes(g, S, 0, 3.05);
      g.strokeStyle = '#CBD5E1'; g.lineWidth = 1; g.setLineDash([4, 4]);
      g.beginPath(); g.moveTo(S.px(1), S.py(0)); g.lineTo(S.px(1), S.py(1.03)); g.moveTo(S.px(0), S.py(1)); g.lineTo(S.px(3.05), S.py(1)); g.stroke(); g.setLineDash([]);
      for (i = 0; i <= 200; i++) { var m = i / 200 * MMAX; xs.push(m); t.push(fT(m)); r.push(fR(m)); p.push(fP(m)); }
      courbe(g, S, xs, t, ORANGE, 2.4); courbe(g, S, xs, r, BLEU, 2.4); courbe(g, S, xs, p, MAG, 2.4);
      g.strokeStyle = ENCRE; g.lineWidth = 1; g.beginPath(); g.moveTo(S.px(M), S.py(0)); g.lineTo(S.px(M), S.py(1.03)); g.stroke();
      [[fT(M), ORANGE], [fR(M), BLEU], [fP(M), MAG]].forEach(function (q) { g.fillStyle = q[1]; g.beginPath(); g.arc(S.px(M), S.py(q[0]), 4.5, 0, D.TAU); g.fill(); });
    }
    function dessinerB() {
      var g = B.ctx; g.clearRect(0, 0, B.W, B.H);
      [0, 1].forEach(function (j) {
        var T = j ? fT(M) : 1, n = Math.round(NM * (j ? fR(M) : 1)), x = B.px(BX[j]), y = B.py(BY + BH), w = B.px(BW), h = B.py(BY) - y;
        g.fillStyle = melange(FROID, CHAUD, (T - 0.3) / 0.7); g.fillRect(x, y, w, h);
        g.strokeStyle = ENCRE; g.lineWidth = 1.2; g.setLineDash([5, 4]); g.strokeRect(x, y, w, h); g.setLineDash([]);
        g.fillStyle = '#1E293B';
        for (var i = 0; i < n; i++) { var p = mol[j * NM + i]; g.beginPath(); g.arc(B.px(BX[j] + 0.008 + p.x * (1 - 0.016 / BW)), B.py(BY + 0.008 + p.y * (1 - 0.016 / BH)), 1.8, 0, D.TAU); g.fill(); }
      });
    }
    self.pas = function () {
      var dt = clk(), s = Math.sqrt(fT(M));
      mol.forEach(function (p, i) {
        var f = (i < NM ? 1 : s) * dt; p.x += p.vx * f; p.y += p.vy * f;
        if (p.x < 0 || p.x > BW) { p.vx = -p.vx; p.x = clamp(p.x, 0, BW); }
        if (p.y < 0 || p.y > BH) { p.vy = -p.vy; p.y = clamp(p.y, 0, BH); }
      });
      dessinerB();
    };
    D.observer(host, function () { var a = S.mesurer(), b = B.mesurer(); if (a) dessinerS(); if (b) dessinerB(); });
    maj(); D.enregistrer(self);
  }

  function init() {
    [].forEach.call(document.querySelectorAll('.tu-piston'), function (h) { if (!h.getAttribute('data-ok')) { h.setAttribute('data-ok', '1'); Piston(h); } });
    [].forEach.call(document.querySelectorAll('.tu-etat'), function (h) { if (!h.getAttribute('data-ok')) { h.setAttribute('data-ok', '1'); Etat(h); } });
    [].forEach.call(document.querySelectorAll('.tu-flux'), function (h) { if (!h.getAttribute('data-ok')) { h.setAttribute('data-ok', '1'); Flux(h); } });
    [].forEach.call(document.querySelectorAll('.tu-conv'), function (h) { if (!h.getAttribute('data-ok')) { h.setAttribute('data-ok', '1'); Tuyere(h, false); } });
    [].forEach.call(document.querySelectorAll('.tu-laval'), function (h) { if (!h.getAttribute('data-ok')) { h.setAttribute('data-ok', '1'); Tuyere(h, true); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
