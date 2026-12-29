/* Information et thermodynamique : les trois animations de la page « Démon de Maxwell et principe de Landauer ».
   Conteneurs (remplis par ce script) :
     <div class="la-demon"></div>      le démon de Maxwell trie les molécules rapides et lentes
     <div class="la-efface"></div>     effacement d'un bit dans un potentiel à deux puits (expérience de Lyon)
     <div class="la-escalier"></div>   bille brownienne sur un escalier d'énergie, avec ou sans démon (expérience de Tokyo)
   Nécessite dynsys.js (utilitaires communs). Tout le texte écrit ici est en HTML, à la taille du texte de la page. */
(function () {
  'use strict';
  var D = window.Dyn;
  if (!D) return;
  var el = D.el, nf = D.nf, clamp = D.clamp, TAU = D.TAU;
  var BLEU = '#004D80', MAG = '#970E53', OCRE = '#C2770B', ENCRE = '#334155', VERT = '#006C65';
  var calme = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); }
  function etiquette(S, html, couleur) {
    var e = el('span', 'sch-l dyn-etq', html);
    if (couleur) e.style.color = couleur;
    S.wrap.appendChild(e);
    return {
      e: e,
      pose: function (fx, fy, ancre) {
        e.style.left = (100 * fx).toFixed(2) + '%'; e.style.top = (100 * fy).toFixed(2) + '%';
        e.style.transform = ancre === 'e' ? 'translate(-100%, -50%)' : ancre === 's' ? 'translate(0, -50%)' : 'translate(-50%, -50%)';
      },
      texte: function (h) { if (e.innerHTML !== h) e.innerHTML = h; },
      voir: function (b) { e.style.display = b ? '' : 'none'; }
    };
  }
  function cadre(host, aspect, aria, maxW) {
    var S = D.scene(host, aspect, null, [0, 1, 0, 1], maxW);
    S.cv.setAttribute('role', 'img'); S.cv.setAttribute('aria-label', aria);
    return S;
  }
  function boutons(host) { var c = el('div', 'dyn-ctl'), p = el('p', 'dyn-btns'); c.appendChild(p); host.appendChild(c); return p; }
  function infos(host, textes) { var p = el('p', 'fig-val dyn-info'); host.appendChild(p); return D.reserver(p, textes); }
  function signe(v, d) { return (v > 0 ? '+' : v < 0 ? '−' : '') + nf(Math.abs(v), d); }

  /* ================================================================ LE DÉMON DE MAXWELL
     Gaz bidimensionnel de disques sans interaction ; rebonds diffus sur les parois (la norme de la vitesse est
     conservée, la direction brouillée). Le démon ouvre la porte aux rapides venant de gauche, aux lentes venant
     de droite. Repère logique 600 × 250 (boîte 20..580 × 10..240). */
  function Demon(host) {
    var LW = 600, LH = 250, X0 = 20, X1 = 580, Y0 = 26, Y1 = 236, XM = 300, DY0 = 96, DY1 = 166, R = 5;
    var N = 56, P = [], vmed = 1, T0 = 1, demon = true, obs = 0, flash = 0;
    var S = cadre(host, LH / LW, 'Deux compartiments remplis de molécules, rapides en magenta et lentes en bleu, séparés par une paroi percée d\'une porte que surveille le démon.');
    var etL = etiquette(S, '', BLEU), etR = etiquette(S, '', MAG), nL = etiquette(S, '', '#64748B'), nR = etiquette(S, '', '#64748B');
    etL.pose(0.25, 0.05); etR.pose(0.75, 0.05); nL.pose(X0 / LW + 0.01, 0.975, 's'); nR.pose(X1 / LW - 0.01, 0.975, 'e');
    [nL, nR].forEach(function (x) { x.e.style.fontSize = '0.85em'; });
    function melanger() {
      P = []; obs = 0;
      for (var i = 0; i < N; i++) {
        var x;
        do { x = X0 + R + Math.random() * (X1 - X0 - 2 * R); } while (Math.abs(x - XM) < 2 * R);
        P.push({ x: x, y: Y0 + R + Math.random() * (Y1 - Y0 - 2 * R), vx: 1.5 * gauss(), vy: 1.5 * gauss() });
      }
      var sp = P.map(function (p) { return p.vx * p.vx + p.vy * p.vy; }).sort(function (a, b) { return a - b; });
      vmed = (sp[N / 2 - 1] + sp[N / 2]) / 2;
      T0 = sp.reduce(function (a, b) { return a + b; }, 0) / N;
      P.forEach(function (p) { p.rapide = p.vx * p.vx + p.vy * p.vy > vmed; });
    }
    function rebond(p, nx, ny) {
      var v = Math.hypot(p.vx, p.vy), a = Math.atan2(ny, nx) + (Math.random() - 0.5) * 2.2;
      p.vx = v * Math.cos(a); p.vy = v * Math.sin(a);
    }
    function avancer() {
      for (var i = 0; i < N; i++) {
        var p = P[i], ox = p.x;
        p.x += p.vx; p.y += p.vy;
        if (p.x < X0 + R) { p.x = X0 + R; rebond(p, 1, 0); }
        if (p.x > X1 - R) { p.x = X1 - R; rebond(p, -1, 0); }
        if (p.y < Y0 + R) { p.y = Y0 + R; rebond(p, 0, 1); }
        if (p.y > Y1 - R) { p.y = Y1 - R; rebond(p, 0, -1); }
        var gauche = ox < XM;
        if ((gauche && p.x > XM - R) || (!gauche && p.x < XM + R)) {
          var passe = false;
          if (p.y > DY0 + R && p.y < DY1 - R) {
            if (demon) { obs++; passe = gauche ? p.rapide : !p.rapide; if (passe) flash = 10; }
            else passe = true;
          }
          if (passe) p.x = gauche ? XM + R + 0.5 : XM - R - 0.5;
          else { p.x = gauche ? XM - R : XM + R; rebond(p, gauche ? -1 : 1, 0); }
        }
      }
    }
    function dessiner() {
      var g = S.ctx, k = S.W / LW;
      g.save(); g.clearRect(0, 0, S.W, S.H); g.scale(k, k);
      var nG = 0, nD = 0, eG = 0, eD = 0;
      P.forEach(function (p) { var e = p.vx * p.vx + p.vy * p.vy; if (p.x < XM) { nG++; eG += e; } else { nD++; eD += e; } });
      var tG = nG ? 300 * eG / nG / T0 : 0, tD = nD ? 300 * eD / nD / T0 : 0;
      function teinte(t) { var c = clamp((t - 300) / 250, -1, 1); return c >= 0 ? 'rgba(151,14,83,' + (0.03 + 0.10 * c) + ')' : 'rgba(0,77,128,' + (0.03 - 0.10 * c) + ')'; }
      g.fillStyle = teinte(tG); g.fillRect(X0, Y0, XM - X0, Y1 - Y0);
      g.fillStyle = teinte(tD); g.fillRect(XM, Y0, X1 - XM, Y1 - Y0);
      g.strokeStyle = ENCRE; g.lineWidth = 2; g.strokeRect(X0, Y0, X1 - X0, Y1 - Y0);
      g.lineWidth = 4; g.beginPath(); g.moveTo(XM, Y0); g.lineTo(XM, DY0); g.moveTo(XM, DY1); g.lineTo(XM, Y1); g.stroke();
      var ouverte = !demon || flash > 0;
      g.strokeStyle = OCRE; g.lineWidth = 3; g.beginPath(); g.moveTo(XM, DY0);
      if (ouverte) g.lineTo(XM + 26, DY0 + 14); else g.lineTo(XM, DY1);
      g.stroke();
      if (flash > 0) flash--;
      P.forEach(function (p) { g.fillStyle = p.rapide ? MAG : BLEU; g.beginPath(); g.arc(p.x, p.y, R, 0, TAU); g.fill(); });
      if (demon) {
        g.fillStyle = '#fff'; g.strokeStyle = OCRE; g.lineWidth = 2;
        g.beginPath(); g.ellipse(XM, 12, 15, 8.5, 0, 0, TAU); g.fill(); g.stroke();
        g.fillStyle = OCRE; g.beginPath(); g.arc(XM, 12, 4.2, 0, TAU); g.fill();
      }
      g.restore();
      etL.texte('<i>T</i>&nbsp;=&nbsp;' + Math.round(tG) + '&nbsp;K'); etL.e.style.color = tG < 300 ? BLEU : MAG;
      etR.texte('<i>T</i>&nbsp;=&nbsp;' + Math.round(tD) + '&nbsp;K'); etR.e.style.color = tD < 300 ? BLEU : MAG;
      nL.texte(nG + '&nbsp;molécules'); nR.texte(nD + '&nbsp;molécules');
    }
    var bt = boutons(host), info = infos(host, '<b>Le démon trie</b>&nbsp;: il laisse passer les rapides vers la droite et les lentes vers la gauche.<br>Molécules examinées par le démon&nbsp;: <b>000</b>');
    var bMode = D.bouton(bt, 'Congédier le démon (porte ouverte)', function () { demon = !demon; bMode.textContent = demon ? 'Congédier le démon (porte ouverte)' : 'Rappeler le démon'; texte(); dessiner(); });
    D.bouton(bt, '↺ Remélanger', function () { melanger(); texte(); dessiner(); });
    var bPause = D.bouton(bt, calme ? '▶ Lancer' : '❚❚ Pause', function () { self.anime = !self.anime; bPause.textContent = self.anime ? '❚❚ Pause' : '▶ Reprendre'; D.lancer(); });
    function texte() {
      info.innerHTML = (demon ? '<b>Le démon trie</b>&nbsp;: il laisse passer les rapides vers la droite et les lentes vers la gauche.' : '<b>Porte ouverte</b>&nbsp;: les molécules passent librement et les températures s\'égalisent.')
        + '<br>Molécules examinées par le démon&nbsp;: <b>' + obs + '</b>';
    }
    var self = { surveille: host, visible: true, anime: !calme, n: 0 };
    self.pas = function () { avancer(); avancer(); dessiner(); if (++self.n % 10 === 0) texte(); };
    melanger();
    D.observer(S.wrap, function () { if (S.mesurer()) dessiner(); });
    texte(); dessiner(); D.enregistrer(self);
  }

  /* ================================================================ EFFACER UN BIT (EXPÉRIENCE DE LYON)
     Dynamique de Langevin suramortie dans U(x) = a x⁴ − c x² − f x + c²/(4a), unités où kT = 1.
     Protocole de durée τ : abaisser la barrière (c → 0), incliner (f → FM), relever la barrière (c → C), redresser (f → 0).
     Travail fourni à chaque particule : somme de ∂U/∂c dc + ∂U/∂f df ; sur un cycle complet il est égal à la chaleur cédée. */
  function Efface(host) {
    var a = 10, C = 20, FM = 6, N = 400, DT = 0.002, VITESSE = 10, XR = 1.75, UMIN = -9, UMAX = 16;
    var X = new Float64Array(N), Wt = new Float64Array(N), tau = 20, enCours = false, k = 0, nPas = 0, cf = [C, 0], t0 = null, points = [];
    var duo = el('div', 'dyn-duo'), gA = el('div'), gB = el('div'); gA.style.flex = gB.style.flex = '1 1 17rem'; duo.appendChild(gA); duo.appendChild(gB); host.appendChild(duo);
    var S = cadre(gA, 0.8, 'Un potentiel à deux puits et un ensemble de billes, qui suit le protocole d\'effacement : abaisser la barrière, incliner, relever la barrière, redresser.');
    var G = cadre(gB, 0.8, 'La chaleur dissipée par bit en fonction de la durée du protocole, comparée à la limite de Landauer.');
    var etEtape = etiquette(S, '', ENCRE), et0 = etiquette(S, 'gauche&nbsp;=&nbsp;0', BLEU), et1 = etiquette(S, 'droite&nbsp;=&nbsp;1', MAG);
    etEtape.pose(0.5, 0.07); et0.pose(0.04, 0.93, 's'); et1.pose(0.96, 0.93, 'e');
    [et0, et1].forEach(function (x) { x.e.style.fontSize = '0.85em'; });
    // graphe : marges en fractions
    var GX0 = 0.15, GX1 = 0.96, GY0 = 0.77, GY1 = 0.14, QMAX = 2.4, TMIN = 3, TMAX = 300;
    function gx(t) { return GX0 + (GX1 - GX0) * Math.log(t / TMIN) / Math.log(TMAX / TMIN); }
    function gy(q) { return GY0 + (GY1 - GY0) * Math.min(QMAX, q) / QMAX; }
    var etQ = etiquette(G, 'chaleur dissipée (en&nbsp;<i>kT</i>)', ENCRE); etQ.pose(0.02, 0.05, 's'); etQ.e.style.fontSize = '0.85em';
    var etT = etiquette(G, 'durée du protocole', ENCRE); etT.pose((GX0 + GX1) / 2, 0.94); etT.e.style.fontSize = '0.85em';
    var etL = etiquette(G, 'limite de Landauer&nbsp;: ln&nbsp;2', VERT); etL.pose((GX0 + GX1) / 2, gy(Math.LN2) + 0.07); etL.e.style.fontSize = '0.85em';
    [0, 1, 2].forEach(function (q) { var e = etiquette(G, String(q), '#64748B'); e.pose(GX0 - 0.025, gy(q), 'e'); e.e.style.fontSize = '0.85em'; });
    [5, 20, 60, 200].forEach(function (t) { var e = etiquette(G, String(t), '#64748B'); e.pose(gx(t), GY0 + 0.07); e.e.style.fontSize = '0.85em'; });

    function lisse(z) { z = clamp(z, 0, 1); return z * z * (3 - 2 * z); }
    function protocole(u) {
      var c = u < 0.3 ? C * (1 - lisse(u / 0.3)) : (u >= 0.45 ? C * lisse((u - 0.45) / 0.3) : 0), f;
      if (u < 0.3) f = 0; else if (u < 0.45) f = FM * lisse((u - 0.3) / 0.15); else if (u < 0.75) f = FM; else f = FM * (1 - lisse((u - 0.75) / 0.25));
      return [c, f];
    }
    function U(x, c, f) { return a * x * x * x * x - c * x * x - f * x + c * c / (4 * a); }
    function init() { for (var i = 0; i < N; i++) { X[i] = (i % 2 ? 1 : -1) + 0.11 * gauss(); Wt[i] = 0; } }
    function etape(u) { return u < 0.3 ? '1. on abaisse la barrière' : u < 0.45 ? '2. on incline vers la droite' : u < 0.75 ? '3. on relève la barrière' : u < 1 ? '4. on redresse' : 'fin du protocole'; }
    function dessinerPotentiel() {
      var g = S.ctx, W = S.W, H = S.H, c = cf[0], f = cf[1];
      function sx(x) { return W * (0.05 + 0.9 * (x + XR) / (2 * XR)); }
      function sy(u) { return H * (0.84 - 0.66 * (clamp(u, UMIN, UMAX) - UMIN) / (UMAX - UMIN)); }
      g.clearRect(0, 0, W, H);
      g.strokeStyle = '#94A3B8'; g.lineWidth = 1; g.beginPath(); g.moveTo(W * 0.04, H * 0.86); g.lineTo(W * 0.96, H * 0.86); g.stroke();
      g.strokeStyle = ENCRE; g.lineWidth = 2.2; g.lineJoin = 'round'; g.beginPath();
      for (var j = 0; j <= 120; j++) { var x = -XR + 2 * XR * j / 120, px = sx(x), py = sy(U(x, c, f)); if (j) g.lineTo(px, py); else g.moveTo(px, py); }
      g.stroke();
      var r = Math.max(2.5, W / 90);
      for (var i = 0; i < 90; i++) {
        var xi = clamp(X[i], -XR, XR);
        g.fillStyle = i % 2 ? 'rgba(151,14,83,.75)' : 'rgba(0,77,128,.75)';
        g.beginPath(); g.arc(sx(xi), sy(U(xi, c, f)) - r - 1 - 0.6 * r * (i % 3), r, 0, TAU); g.fill();
      }
      etEtape.texte(enCours ? etape(k / nPas) : (points.length ? 'fin du protocole' : 'un bit inconnu'));
    }
    function dessinerGraphe() {
      var g = G.ctx, W = G.W, H = G.H;
      g.clearRect(0, 0, W, H);
      g.fillStyle = 'rgba(0,108,101,.08)'; g.fillRect(GX0 * W, gy(Math.LN2) * H, (GX1 - GX0) * W, (GY0 - gy(Math.LN2)) * H);
      g.strokeStyle = '#94A3B8'; g.lineWidth = 1; g.beginPath(); g.moveTo(GX0 * W, GY1 * H); g.lineTo(GX0 * W, GY0 * H); g.lineTo(GX1 * W, GY0 * H); g.stroke();
      g.strokeStyle = '#CBD5E1'; g.setLineDash([3, 4]); g.beginPath();
      [1, 2].forEach(function (q) { g.moveTo(GX0 * W, gy(q) * H); g.lineTo(GX1 * W, gy(q) * H); });
      g.stroke(); g.setLineDash([]);
      [5, 20, 60, 200].forEach(function (t) { g.beginPath(); g.moveTo(gx(t) * W, GY0 * H); g.lineTo(gx(t) * W, GY0 * H + 4); g.stroke(); });
      g.strokeStyle = VERT; g.lineWidth = 2; g.beginPath(); g.moveTo(GX0 * W, gy(Math.LN2) * H); g.lineTo(GX1 * W, gy(Math.LN2) * H); g.stroke();
      points.forEach(function (p) { g.fillStyle = 'rgba(151,14,83,.8)'; g.beginPath(); g.arc(gx(p[0]) * W, gy(p[1]) * H, 4.5, 0, TAU); g.fill(); });
    }
    var bt = boutons(host), choix = [];
    [[5, '5 (brutal)'], [20, '20'], [60, '60'], [200, '200 (très lent)']].forEach(function (c) {
      var b = D.bouton(bt, 'durée ' + c[1], function () { if (enCours) return; tau = c[0]; marquer(); lancer(); });
      b.dataset.tau = c[0]; choix.push(b);
    });
    function marquer() { choix.forEach(function (b) { var on = +b.dataset.tau === tau; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.style.fontWeight = on ? 'bold' : ''; }); }
    var bGo = D.bouton(bt, '▶ Lancer', function () { lancer(); });
    var info = infos(host), bilan = 'Choisissez une durée, puis lancez l\'effacement.';
    function texte() { info.innerHTML = bilan; }
    function lancer() {
      if (enCours) return;
      init(); enCours = true; k = 0; nPas = Math.round(tau / DT); cf = protocole(0); t0 = null; bGo.disabled = true;
      bilan = 'Effacement en cours (durée ' + tau + ')…'; texte();
      self.anime = true; D.lancer();
    }
    function avancer() {
      var now = performance.now();
      if (t0 === null) t0 = now;
      var cible = Math.min(nPas, Math.round(nPas * (now - t0) / 1000 * VITESSE / tau)), s = Math.sqrt(2 * DT);
      if (cible - k > 20000) cible = k + 20000;
      for (; k < cible; k++) {
        var n2 = protocole((k + 1) / nPas), dc = n2[0] - cf[0], df = n2[1] - cf[1];
        for (var i = 0; i < N; i++) {
          var x = X[i];
          Wt[i] += -dc * x * x - df * x;
          X[i] = x - (4 * a * x * x * x - 2 * n2[0] * x - n2[1]) * DT + s * gauss();
        }
        cf = n2;
      }
      if (k >= nPas) {
        var w = 0, ok = 0;
        for (var j = 0; j < N; j++) { w += Wt[j]; if (X[j] > 0) ok++; }
        w /= N; points.push([tau, w]); enCours = false; self.anime = false; bGo.disabled = false;
        bilan = 'Durée ' + tau + '&nbsp;: chaleur dissipée par bit <b>' + nf(w, 2) + '&nbsp;<i>kT</i></b> (limite de Landauer&nbsp;: 0,69&nbsp;<i>kT</i>)&nbsp;; '
          + (ok === N ? 'toutes les billes sont à droite.' : 'bits correctement effacés&nbsp;: <b>' + nf(100 * ok / N, 1) + '&nbsp;%</b> (' + (N - ok) + (N - ok > 1 ? ' billes retombées' : ' bille retombée') + ' à gauche sur ' + N + ').');
        texte(); dessinerGraphe();
      }
    }
    var self = { surveille: host, visible: true, anime: false };
    self.pas = function () { avancer(); dessinerPotentiel(); };
    init(); marquer();
    D.observer(S.wrap, function () { if (S.mesurer()) dessinerPotentiel(); });
    D.observer(G.wrap, function () { if (G.mesurer()) dessinerGraphe(); });
    texte(); dessinerPotentiel(); dessinerGraphe(); D.enregistrer(self);
  }

  /* ================================================================ L'ESCALIER D'ÉNERGIE (EXPÉRIENCE DE TOKYO)
     Bille brownienne suramortie dans U(z) = F z − A cos(2π z) (unités kT = 1) : chaque marche vaut F, chaque bosse ≈ 2A.
     Avec le démon : dès que la bille a franchi une crête vers le haut, une cloison est posée juste derrière elle. */
  function Escalier(host) {
    var A = 1.5, F = 0.8, DT = 0.001, LW = 600, LH = 270;
    var x = 0, mur = -1e9, demon = false, cam = 0, x0 = 0;
    var S = cadre(host, LH / LW, 'Une bille brownienne sur un escalier d\'énergie incliné. Sans intervention, elle descend en moyenne. Lorsque le démon pose une cloison derrière elle après chaque saut vers le haut, elle grimpe.');
    var etH = etiquette(S, 'vers le haut&nbsp;→', '#64748B'); etH.pose(0.98, 0.94, 'e'); etH.e.style.fontSize = '0.85em';
    function U(z) { return F * z - A * Math.cos(TAU * z); }
    function dU(z) { return F + A * TAU * Math.sin(TAU * z); }
    function simuler(n) {
      var s = Math.sqrt(2 * DT);
      for (var j = 0; j < n; j++) {
        x += -dU(x) * DT + s * gauss();
        if (demon) {
          var crete = Math.floor(x - 0.5) + 0.5;
          if (x > crete + 0.12 && crete > mur) mur = crete;
          if (x < mur) x = 2 * mur - x;
        }
      }
    }
    function dessiner() {
      var g = S.ctx, k = S.W / LW, CX = 300, CY = 150, SX = 86, SY = 21;
      function px(z) { return CX + SX * (z - cam); }
      function py(z) { return CY - SY * (U(z) - F * cam); }
      cam += 0.08 * (x - cam);
      g.save(); g.clearRect(0, 0, S.W, S.H); g.scale(k, k);
      g.beginPath();
      for (var i = 0; i <= 140; i++) { var z = cam - 3.5 + 7 * i / 140; if (i) g.lineTo(px(z), py(z)); else g.moveTo(px(z), py(z)); }
      g.lineTo(LW, LH); g.lineTo(0, LH); g.closePath(); g.fillStyle = 'rgba(0,77,128,.07)'; g.fill();
      g.beginPath();
      for (i = 0; i <= 140; i++) { z = cam - 3.5 + 7 * i / 140; if (i) g.lineTo(px(z), py(z)); else g.moveTo(px(z), py(z)); }
      g.strokeStyle = BLEU; g.lineWidth = 2.4; g.lineJoin = 'round'; g.stroke();
      if (demon && mur > -1e8) { g.strokeStyle = OCRE; g.lineWidth = 5; g.beginPath(); g.moveTo(px(mur), py(mur) - 46); g.lineTo(px(mur), py(mur) + 4); g.stroke(); }
      g.fillStyle = MAG; g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.arc(px(x), py(x) - 9, 8, 0, TAU); g.fill(); g.stroke();
      g.globalAlpha = demon ? 1 : 0.15;
      g.fillStyle = '#fff'; g.strokeStyle = OCRE; g.lineWidth = 2; g.beginPath(); g.ellipse(LW - 40, 26, 20, 11, 0, 0, TAU); g.fill(); g.stroke();
      g.fillStyle = OCRE; g.beginPath(); g.arc(LW - 40, 26, 5.5, 0, TAU); g.fill();
      g.restore();
    }
    var bt = boutons(host), info = infos(host, '<b>Sans démon</b>&nbsp;: la bille dévale la pente par à-coups. Marches gravies&nbsp;: <b>−000</b>, énergie gagnée&nbsp;: <b>−000,0&nbsp;<i>kT</i></b>.');
    var bMode = D.bouton(bt, 'Faire intervenir le démon', function () {
      demon = !demon; mur = -1e9; x0 = Math.round(x);
      bMode.textContent = demon ? 'Congédier le démon' : 'Faire intervenir le démon'; texte(); dessiner();
    });
    var bPause = D.bouton(bt, calme ? '▶ Lancer' : '❚❚ Pause', function () { self.anime = !self.anime; bPause.textContent = self.anime ? '❚❚ Pause' : '▶ Reprendre'; D.lancer(); });
    function texte() {
      var n = Math.round(x) - x0;
      info.innerHTML = (demon ? '<b>Avec le démon</b>&nbsp;: la bille grimpe.' : '<b>Sans démon</b>&nbsp;: la bille dévale la pente par à-coups.')
        + ' Marches gravies&nbsp;: <b>' + signe(n, 0) + '</b>, énergie gagnée&nbsp;: <b>' + signe(n * F, 1) + '&nbsp;<i>kT</i></b>.';
    }
    var self = { surveille: host, visible: true, anime: !calme, n: 0 };
    self.pas = function () { simuler(45); dessiner(); if (++self.n % 6 === 0) texte(); };
    cam = x;
    D.observer(S.wrap, function () { if (S.mesurer()) dessiner(); });
    texte(); dessiner(); D.enregistrer(self);
  }

  /* ---------------------------------------------------------------- initialisation */
  var TYPES = { 'la-demon': Demon, 'la-efface': Efface, 'la-escalier': Escalier };
  function init() {
    Object.keys(TYPES).forEach(function (c) {
      [].forEach.call(document.querySelectorAll('.' + c), function (h) { if (!h.getAttribute('data-ok')) { h.setAttribute('data-ok', '1'); TYPES[c](h); } });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
