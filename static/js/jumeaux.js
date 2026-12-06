/* Paradoxe des jumeaux avec un demi-tour progressif d'Alice.
   Conteneur :  <div class="jm-fig"></div>        Nécessite dynsys.js (utilitaires communs).
   Le texte écrit ici est en HTML (pas de LaTeX), à la taille du texte de la page ; les canvas ne portent que les traits.

   Modèle (c = 1) : Bob reste en x = 0 ; son temps t va de 0 à T = 10.
   Alice part avec la vitesse v0 et revient ; sa vitesse varie de façon continue :
       v(t) = v0 · tanh((T/2 − t)/w) / tanh(T/(2w)),   durée du demi-tour ≈ 2w.
   - position x(t) = ∫ v dt,  âge d'Alice (temps propre) τ(t) = ∫ √(1 − v²) dt
   - « âge d'Alice pour Bob »  : τ(t), lu sur la droite de simultanéité de Bob (t = const.)
   - « âge de Bob pour Alice » : événement où la droite de simultanéité d'Alice, t' − t = v (x' − x),
     coupe la ligne d'univers de Bob (x' = 0), soit t − v x.
   - signaux lumineux : la lumière reçue par Bob à l'instant t a quitté Alice en t_e tel que t − t_e = x(t_e) ;
     celle reçue par Alice à l'instant t a quitté Bob en t − x(t).

   Disposition : chaque cadre a une taille fixe. Dans le diagramme d'espace-temps, la ligne d'univers de Bob et l'origine
   des temps restent à la même place ; seule l'échelle (identique sur les deux axes, pour garder les signaux lumineux à 45°)
   s'adapte à l'amplitude du voyage d'Alice. */
(function () {
  'use strict';
  var D = window.Dyn;
  if (!D) return;
  var el = D.el, nf = D.nf, clamp = D.clamp, TAU = D.TAU;
  var T = 10, N = 2000;
  var BOB = '#970E53', ALI = '#0B4F7C', LUM = '#B8680A', GRIS = '#64748B', AXE = '#94A3B8';

  function Jumeaux(host) {
    var v0 = 0.6, dur = 4, t = 0, joue = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var signaux = true, glisse = null, attente = 0, dernier = 0, xm = 0;
    var X = new Float64Array(N + 1), V = new Float64Array(N + 1), A = new Float64Array(N + 1);

    function calcul() {
      var w = Math.max(dur / 2, 1e-3), norm = Math.tanh(T / (2 * w)), h = T / N, k;
      for (k = 0; k <= N; k++) V[k] = v0 * Math.tanh((T / 2 - k * h) / w) / norm;
      X[0] = 0; A[0] = 0; xm = 0;
      for (k = 1; k <= N; k++) {
        X[k] = X[k - 1] + (V[k] + V[k - 1]) / 2 * h;
        A[k] = A[k - 1] + (Math.sqrt(1 - V[k] * V[k]) + Math.sqrt(1 - V[k - 1] * V[k - 1])) / 2 * h;
        if (X[k] > xm) xm = X[k];
      }
    }
    function en(arr, tt) { var u = clamp(tt, 0, T) / T * N, i = Math.min(N - 1, Math.floor(u)), f = u - i; return arr[i] * (1 - f) + arr[i + 1] * f; }
    function dateAge(tau) {         // temps de Bob où Alice a l'âge tau
      var lo = 0, hi = T, m, k;
      for (k = 0; k < 40; k++) { m = (lo + hi) / 2; if (en(A, m) < tau) lo = m; else hi = m; }
      return (lo + hi) / 2;
    }
    function emission(tt) {         // instant d'émission, par Alice, de la lumière reçue par Bob en tt
      var lo = 0, hi = tt, m, k;
      for (k = 0; k < 40; k++) { m = (lo + hi) / 2; if (m + en(X, m) < tt) lo = m; else hi = m; }
      return (lo + hi) / 2;
    }

    /* ---------------------------------------------------------------- structure de la figure */
    var grille = el('div', 'jm-grid'), gauche = el('div', 'jm-gauche'), droite = el('div', 'jm-droite');
    grille.appendChild(gauche); grille.appendChild(droite); host.appendChild(grille);

    function cote() { return droite.offsetLeft > gauche.offsetLeft + 20; }   // diagramme et graphes côte à côte ?

    function scene(parent, hauteur) {
      var S = D.scene(parent, 1, null, [0, 1, 0, 1]);
      S.labs = {};
      S.mesurer = function () {
        var w = Math.max(160, S.wrap.clientWidth || 300), h = hauteur(w), d = Math.min(3, Math.max(2, window.devicePixelRatio || 1));
        if (w === S.W && h === S.H) return false;
        S.W = w; S.H = h; S.cv.width = Math.round(w * d); S.cv.height = Math.round(h * d); S.cv.style.width = w + 'px'; S.cv.style.height = h + 'px';
        S.ctx.setTransform(d, 0, 0, d, 0, 0);
        return true;
      };
      S.W = 0; S.H = 0;
      return S;
    }
    function etiquette(S, id, col, taille) {
      if (!S.labs[id]) {
        var e = el('span', 'sch-l dyn-etq', ''); e.style.color = col || GRIS; if (taille) e.style.fontSize = taille;
        S.wrap.appendChild(e); S.labs[id] = e;
      }
      return S.labs[id];
    }
    function poser(e, left, top, ax, ay, html) {    // (left, top) en pixels du canvas ; (ax, ay) : ancre du texte (0, 0.5 ou 1)
      e.style.left = left.toFixed(1) + 'px'; e.style.top = top.toFixed(1) + 'px'; e.style.right = 'auto'; e.style.bottom = 'auto';
      e.style.transform = 'translate(' + (-100 * ax) + '%, ' + (-100 * ay) + '%)';
      if (html !== undefined && e.innerHTML !== html) e.innerHTML = html;
    }

    // diagramme d'espace-temps : Bob est fixé à ox pixels du bord gauche, t = 0 à 30 pixels du bord bas
    var S = scene(gauche, function (w) { return cote() ? Math.max(420, droite.offsetHeight) : clamp(Math.round(w * 1.8), 430, 620); });
    S.cv.setAttribute('aria-label', 'Diagramme d\'espace-temps : la ligne d\'univers de Bob, verticale, et celle d\'Alice, qui part, fait demi-tour et revient. Faites glisser verticalement pour changer le temps de Bob.');
    function geoS() {
      S.ox = 50; S.oy = S.H - 32;
      S.s = Math.max(6, Math.min((S.W - S.ox - 18) / (xm + 0.5), (S.oy - 18) / (T + 0.7)));
    }
    S.px = function (x) { return S.ox + x * S.s; };
    S.py = function (y) { return S.oy - y * S.s; };
    S.ix = function (p) { return (p - S.ox) / S.s; };
    S.iy = function (p) { return (S.oy - p) / S.s; };

    // graphes : mêmes marges pour les deux, de quoi loger les graduations et le nom de chaque axe
    function geoG(G) {
      G.ml = 36; G.mr = 16; G.mt = 14; G.mb = 46;
      G.ox = G.ml; G.oy = G.H - G.mb; G.sx = (G.W - G.ml - G.mr) / 10.6; G.sy = (G.H - G.mt - G.mb) / 10.6;
    }
    function graphe(parent, nomX, nomY, couleur, aria) {
      var bloc = el('div', 'jm-graphe'), tt = el('p', 'jm-titre');
      bloc.appendChild(tt); parent.appendChild(bloc);
      var G = scene(bloc, function (w) { return Math.round(w * 0.82); });
      G.titre = tt; G.nomX = nomX; G.nomY = nomY; G.col = couleur;
      G.px = function (x) { return G.ox + x * G.sx; };
      G.py = function (y) { return G.oy - y * G.sy; };
      G.ix = function (p) { return (p - G.ox) / G.sx; };
      G.cv.setAttribute('aria-label', aria);
      return G;
    }
    var GA = graphe(droite, 'âge de Bob', 'âge d\'Alice', ALI, 'Âge d\'Alice déterminé par Bob, en fonction du temps de Bob. Faites glisser horizontalement pour changer le temps de Bob.');
    var GB = graphe(droite, 'âge d\'Alice', 'âge de Bob', BOB, 'Âge de Bob déterminé par Alice, en fonction de l\'âge d\'Alice. Faites glisser horizontalement pour changer le temps de Bob.');

    // légende
    var leg = el('div', 'jm-leg');
    leg.innerHTML = '<span><i class="jm-pt" style="background:' + BOB + '"></i>anniversaires de Bob</span>'
      + '<span><i class="jm-pt" style="background:#fff;border:2px solid ' + ALI + '"></i>anniversaires d\'Alice</span>'
      + '<span><i class="jm-tr" style="border-color:' + BOB + '"></i>«&nbsp;maintenant&nbsp;» de Bob</span>'
      + '<span><i class="jm-tr" style="border-color:' + ALI + '"></i>«&nbsp;maintenant&nbsp;» d\'Alice</span>'
      + '<span><i class="jm-tr jm-plein" style="border-color:' + LUM + '"></i>signaux lumineux</span>';
    host.appendChild(leg);

    // lectures : deux cartes de taille fixe
    var lect = el('div', 'jm-lect'), cartes = {};
    [['x', 'Position d\'Alice'], ['v', 'Vitesse d\'Alice']].forEach(function (c) {
      var d = el('div', 'jm-carte'), k = el('span', 'jm-k', c[1]), v = el('span', 'jm-v');
      d.appendChild(k); d.appendChild(v); lect.appendChild(d); cartes[c[0]] = v;
    });
    host.appendChild(lect);

    // curseurs alignés : nom à gauche, valeur à droite, glissière dessous
    var curs = el('div', 'jm-curs'), btns = el('p', 'dyn-btns jm-btns');
    host.appendChild(curs); host.appendChild(btns);
    function curseur(nom, min, max, step, val, fmt, cb) {
      var lb = el('label', 'jm-cur'), n = el('span', 'jm-nom', nom), o = el('output', 'jm-val'), inp = el('input');
      inp.type = 'range'; inp.min = min; inp.max = max; inp.step = step; inp.value = val;
      function maj() { o.textContent = fmt(+inp.value); }
      inp.addEventListener('input', function () { maj(); cb(+inp.value); });
      lb.appendChild(n); lb.appendChild(o); lb.appendChild(inp); curs.appendChild(lb); maj();
      return { set: function (v) { inp.value = v; maj(); } };
    }
    var sT = curseur('temps de Bob <i>t</i>', 0, T, 0.01, 0, function (v) { return nf(v, 1); }, function (v) { t = v; pause(); dessiner(); });
    var sV = curseur('vitesse de départ <i>v</i><sub>0</sub>', 0.1, 0.9, 0.01, v0, function (v) { return nf(v, 2) + ' c'; }, function (v) { v0 = v; recalcul(); });
    var sD = curseur('durée du demi-tour', 0.05, 8, 0.05, dur, function (v) { return nf(v, 2); }, function (v) { dur = v; recalcul(); });
    var bJoue = D.bouton(btns, '', function () { if (joue) pause(); else { if (t >= T) t = 0; reprise(); } dessiner(); });
    bJoue.className = 'jm-large';
    D.bouton(btns, '↺ Début', function () { t = 0; reprise(); dessiner(); });
    D.bouton(btns, 'Demi-tour brutal', function () { dur = 0.05; sD.set(dur); recalcul(); });
    D.bouton(btns, 'Demi-tour doux', function () { dur = 4; sD.set(dur); recalcul(); });
    var bS = D.bouton(btns, '', function () { signaux = !signaux; dessiner(); });
    bS.className = 'jm-large';

    var self = { surveille: host, visible: true, anime: joue };
    function pause() { joue = false; self.anime = false; }
    function reprise() { joue = true; self.anime = true; attente = 0; dernier = 0; D.lancer(); }
    function ajuster() {
      var a = GA.mesurer(), b = GB.mesurer(), c = S.mesurer();
      return a || b || c;
    }
    function recalcul() { calcul(); ajuster(); dessiner(); }

    /* ---------------------------------------------------------------- dessin */
    function trace(g, S2, pts) { pts.forEach(function (q, i) { var x = S2.px(q[0]), y = S2.py(q[1]); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); }
    function point(g, S2, x, y, r, rempl, trait, lw) {
      g.beginPath(); g.arc(S2.px(x), S2.py(y), r, 0, TAU);
      if (rempl) { g.fillStyle = rempl; g.fill(); }
      if (trait) { g.strokeStyle = trait; g.lineWidth = lw || 1.6; g.stroke(); }
    }
    function fleche(g, x, y, ang, col, L) {
      g.fillStyle = col; g.beginPath(); g.moveTo(x + L * Math.cos(ang), y + L * Math.sin(ang));
      g.lineTo(x + L * 0.6 * Math.cos(ang + 2.5), y + L * 0.6 * Math.sin(ang + 2.5)); g.lineTo(x + L * 0.6 * Math.cos(ang - 2.5), y + L * 0.6 * Math.sin(ang - 2.5)); g.closePath(); g.fill();
    }

    function dessinerGraphe(G, f) {   // f(tt) renvoie [abscisse, ordonnée]
      geoG(G);
      var g = G.ctx, k, n = 200, pts = [], pass = [], W = G.W, H = G.H, v;
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      // graduations et axes
      g.strokeStyle = '#EEF2F6'; g.lineWidth = 1;
      [5, 10].forEach(function (u) {
        g.beginPath(); g.moveTo(G.px(u), G.py(0)); g.lineTo(G.px(u), G.py(10.4)); g.stroke();
        g.beginPath(); g.moveTo(G.px(0), G.py(u)); g.lineTo(G.px(10.4), G.py(u)); g.stroke();
      });
      g.strokeStyle = AXE; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(G.px(0), G.py(10.5)); g.lineTo(G.px(0), G.py(0)); g.lineTo(G.px(10.5), G.py(0)); g.stroke();
      fleche(g, G.px(0), G.py(10.55), -Math.PI / 2, AXE, 7); fleche(g, G.px(10.55), G.py(0), 0, AXE, 7);
      [5, 10].forEach(function (u) {
        g.beginPath(); g.moveTo(G.px(u), G.py(0)); g.lineTo(G.px(u), G.py(0) + 4); g.stroke();
        g.beginPath(); g.moveTo(G.px(0), G.py(u)); g.lineTo(G.px(0) - 4, G.py(u)); g.stroke();
      });
      g.setLineDash([2, 5]); g.strokeStyle = AXE; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(G.px(0), G.py(0)); g.lineTo(G.px(10), G.py(10)); g.stroke(); g.setLineDash([]);
      // courbe : tout le trajet en pâle, la partie déjà parcourue en trait plein
      for (k = 0; k <= n; k++) { var tt = T * k / n; pts.push(f(tt)); if (tt <= t) pass.push(pts[k]); }
      pass.push(f(t));
      g.lineJoin = 'round'; g.lineCap = 'round';
      g.strokeStyle = G.col; g.globalAlpha = 0.22; g.lineWidth = 2.4; g.beginPath(); trace(g, G, pts); g.stroke(); g.globalAlpha = 1;
      g.strokeStyle = G.col; g.lineWidth = 3.4; g.beginPath(); trace(g, G, pass); g.stroke();
      var q = f(t); point(g, G, q[0], q[1], 5.2, G.col, '#fff', 1.8);
      // textes (HTML)
      var y0 = G.py(0);
      poser(etiquette(G, 'o', GRIS, '0.85em'), G.px(0) - 7, y0 + 5, 1, 0, '0');
      [5, 10].forEach(function (u) {
        poser(etiquette(G, 'x' + u, GRIS, '0.85em'), G.px(u), y0 + 6, 0.5, 0, String(u));
        poser(etiquette(G, 'y' + u, GRIS, '0.85em'), G.px(0) - 8, G.py(u), 1, 0.5, String(u));
      });
      poser(etiquette(G, 'nx', GRIS), W - 6, H - 5, 1, 1, '<i>' + G.nomX + '</i>');
      poser(etiquette(G, 'ny', GRIS), G.px(0) + 9, 3, 0, 0, '<i>' + G.nomY + '</i>');
    }

    function dessiner() {
      if (!S.W || !GA.W) return;
      geoS();
      var g = S.ctx, k, W = S.W, H = S.H;
      var x = en(X, t), v = en(V, t), tau = en(A, t), tB = t - v * x;
      var xg = S.px(0), ymin = S.py(T + 0.7);
      // --- espace-temps
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#EEF2F6'; g.lineWidth = 1;
      for (k = 1; k <= T; k++) { g.beginPath(); g.moveTo(8, S.py(k)); g.lineTo(W - 8, S.py(k)); g.stroke(); }
      g.strokeStyle = AXE; g.lineWidth = 1.4;                                    // axe de l'espace, à t = 0
      g.beginPath(); g.moveTo(8, S.py(0)); g.lineTo(W - 10, S.py(0)); g.stroke(); fleche(g, W - 8, S.py(0), 0, AXE, 7);
      // droites de simultanéité
      g.setLineDash([6, 5]); g.lineWidth = 1.6;
      g.strokeStyle = BOB; g.beginPath(); g.moveTo(8, S.py(t)); g.lineTo(W - 8, S.py(t)); g.stroke();
      g.strokeStyle = ALI; g.beginPath(); g.moveTo(8, S.py(t + v * (S.ix(8) - x))); g.lineTo(W - 8, S.py(t + v * (S.ix(W - 8) - x))); g.stroke();
      g.setLineDash([]);
      // ligne d'univers de Bob
      g.lineCap = 'round'; g.strokeStyle = 'rgba(151,14,83,.22)'; g.lineWidth = 9; g.beginPath(); g.moveTo(xg, S.py(0)); g.lineTo(xg, S.py(T)); g.stroke();
      g.strokeStyle = BOB; g.lineWidth = 1.6; g.beginPath(); g.moveTo(xg, S.py(0)); g.lineTo(xg, S.py(T + 0.5)); g.stroke(); fleche(g, xg, S.py(T + 0.6), -Math.PI / 2, BOB, 7);
      for (k = 0; k <= T; k++) point(g, S, 0, k, 3.2, BOB);
      // ligne d'univers d'Alice : le trajet total en pâle, le trajet parcouru en trait plein
      var pts = [], pass = [], n = 240;
      for (k = 0; k <= n; k++) { var tt = T * k / n, q = [en(X, tt), tt]; pts.push(q); if (tt <= t) pass.push(q); }
      pass.push([x, t]);
      g.lineJoin = 'round'; g.strokeStyle = 'rgba(11,79,124,.28)'; g.lineWidth = 2.2; g.beginPath(); trace(g, S, pts); g.stroke();
      g.strokeStyle = ALI; g.lineWidth = 3; g.beginPath(); trace(g, S, pass); g.stroke();
      var kmax = Math.floor(A[N] + 1e-9);
      for (k = 0; k <= kmax; k++) { var tk = dateAge(k); point(g, S, en(X, tk), tk, 3.4, tk <= t ? ALI : '#fff', ALI, 1.4); }
      // signaux lumineux
      var te = emission(t), xe = en(X, te), tb = t - x, ae = en(A, te);
      if (signaux) {
        g.strokeStyle = LUM; g.lineWidth = 1.8;
        g.beginPath(); g.moveTo(S.px(x), S.py(t)); g.lineTo(xg, S.py(tb)); g.stroke();
        g.beginPath(); g.moveTo(xg, S.py(t)); g.lineTo(S.px(xe), S.py(te)); g.stroke();
        point(g, S, 0, tb, 4.2, LUM, '#fff', 1.4); point(g, S, xe, te, 4.2, LUM, '#fff', 1.4);
      }
      // âge de Bob pour Alice : intersection de la droite de simultanéité d'Alice avec la ligne d'univers de Bob
      point(g, S, 0, tB, 5.4, '#fff', ALI, 2);
      point(g, S, 0, t, 7.2, BOB, '#fff', 2.2);
      point(g, S, x, t, 6.6, ALI, '#fff', 2.2);
      // textes (HTML)
      poser(etiquette(S, 'bob', BOB), xg - 12, S.py(t) - 10, 1, 1, 'Bob');
      var ax = S.px(x);
      if (ax + 12 + 46 > W) poser(etiquette(S, 'ali', ALI), ax - 12, S.py(t) - 10, 1, 1, 'Alice');
      else poser(etiquette(S, 'ali', ALI), ax + 12, S.py(t) - 10, 0, 1, 'Alice');
      var eb = etiquette(S, 'lb', LUM, '0.85em'), ea = etiquette(S, 'la', LUM, '0.85em');
      eb.style.display = ea.style.display = signaux ? '' : 'none';
      if (signaux) { poser(eb, xg - 10, S.py(tb), 1, 0.5, nf(tb, 1)); poser(ea, S.px(xe) + 8, S.py(te), 0, 0.5, nf(ae, 1)); }
      poser(etiquette(S, 'x', GRIS), W - 8, S.py(0) + 7, 1, 0, '<i>espace</i>');
      poser(etiquette(S, 'tps', GRIS), xg + 10, Math.max(2, ymin - 2), 0, 0, '<i>temps</i>');
      // --- graphes
      dessinerGraphe(GA, function (u) { return [u, en(A, u)]; });
      dessinerGraphe(GB, function (u) { return [en(A, u), u - en(V, u) * en(X, u)]; });
      GA.titre.innerHTML = 'Âge d\'Alice pour Bob&nbsp;: <b style="color:' + ALI + '">' + nf(tau, 1) + '</b>';
      GB.titre.innerHTML = 'Âge de Bob pour Alice&nbsp;: <b style="color:' + BOB + '">' + nf(tB, 1) + '</b>';
      // --- lectures
      cartes.x.innerHTML = '<i>x</i>&nbsp;=&nbsp;<b>' + nf(x, 2) + '</b>';
      cartes.v.innerHTML = '<i>v</i>&nbsp;=&nbsp;<b>' + (v >= 0.005 ? '+' : v <= -0.005 ? '−' : '') + nf(Math.abs(v), 2) + '</b>&nbsp;<i>c</i>';
      sT.set(t);
      bJoue.textContent = joue ? '⏸ Pause' : '▶ Lecture';
      bS.textContent = 'Signaux : ' + (signaux ? 'oui' : 'non');
    }

    self.pas = function () {
      var now = performance.now();
      if (!dernier) dernier = now;
      var dt = Math.min(0.1, (now - dernier) / 1000); dernier = now;
      if (attente) { if (now < attente) return; attente = 0; t = 0; }
      t += 0.8 * dt;
      if (t >= T) { t = T; attente = now + 1400; }
      dessiner();
    };

    /* ---------------------------------------------------------------- interaction */
    // diagramme : glissement vertical ; graphes : glissement horizontal (l'abscisse du graphe du bas est l'âge d'Alice)
    function brancher(C, depuis, axe) {
      C.cv.style.cursor = axe === 'y' ? 'ns-resize' : 'ew-resize'; C.cv.style.touchAction = axe === 'y' ? 'pan-y' : 'pan-x';
      C.cv.addEventListener('pointerdown', function (e) {
        glisse = C; try { C.cv.setPointerCapture(e.pointerId); } catch (err) { /* sans effet */ }
        pause(); t = depuis(e); dessiner();
      });
      C.cv.addEventListener('pointermove', function (e) { if (glisse === C) { t = depuis(e); dessiner(); } });
      var fin = function () { if (glisse === C) glisse = null; };
      C.cv.addEventListener('pointerup', fin); C.cv.addEventListener('pointercancel', fin);
    }
    function rel(C, e) { var r = C.cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    brancher(S, function (e) { return clamp(S.iy(rel(S, e)[1]), 0, T); }, 'y');
    brancher(GA, function (e) { return clamp(GA.ix(rel(GA, e)[0]), 0, T); }, 'x');
    brancher(GB, function (e) { return dateAge(clamp(GB.ix(rel(GB, e)[0]), 0, A[N])); }, 'x');

    D.observer(droite, function () { if (ajuster()) dessiner(); });
    D.observer(gauche, function () { if (ajuster()) dessiner(); });
    calcul(); ajuster(); dessiner();
    D.enregistrer(self);
    if (joue) D.lancer();
  }

  function init() {
    [].forEach.call(document.querySelectorAll('.jm-fig'), function (h) { if (!h.getAttribute('data-ok')) { h.setAttribute('data-ok', '1'); Jumeaux(h); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
