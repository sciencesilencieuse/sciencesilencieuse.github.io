/* Paradoxe des jumeaux avec un demi-tour progressif d'Alice.
   Conteneur :  <div class="jm-fig"></div>        Nécessite dynsys.js (utilitaires communs).
   Le texte écrit ici est en HTML (pas de LaTeX), à la taille du texte de la page ; le canvas ne porte que les traits.

   Modèle (c = 1) : Bob reste en x = 0 ; son temps t va de 0 à T = 10.
   Alice part avec la vitesse v0 et revient ; sa vitesse varie de façon continue :
       v(t) = v0 · tanh((T/2 − t)/w) / tanh(T/(2w)),   durée du demi-tour ≈ 2w.
   - position x(t) = ∫ v dt,  âge d'Alice (temps propre) τ(t) = ∫ √(1 − v²) dt
   - « âge d'Alice pour Bob »  : τ(t), lu sur la droite de simultanéité de Bob (t = const.)
   - « âge de Bob pour Alice » : événement où la droite de simultanéité d'Alice, t' − t = v (x' − x),
     coupe la ligne d'univers de Bob (x' = 0), soit t − v x.
   - signaux lumineux : la lumière reçue par Bob à l'instant t a quitté Alice en t_e tel que t − t_e = x(t_e) ;
     celle reçue par Alice à l'instant t a quitté Bob en t − x(t). */
(function () {
  'use strict';
  var D = window.Dyn;
  if (!D) return;
  var el = D.el, nf = D.nf, clamp = D.clamp, TAU = D.TAU;
  var T = 10, N = 2000;
  var BOB = '#970E53', ALI = '#0B4F7C', LUM = '#B8680A', GRIS = '#64748B';

  function Jumeaux(host) {
    var v0 = 0.6, dur = 4, t = 0, joue = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var signaux = true, glisse = false, attente = 0, dernier = 0, xm = 0;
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

    /* ---- mise en place ---- */
    var grille = el('div', 'jm-grid'), gauche = el('div', 'jm-gauche'), droite = el('div', 'jm-droite');
    grille.appendChild(gauche); grille.appendChild(droite); host.appendChild(grille);
    var S = D.scene(gauche, 2.7, null, [-1, 3, -0.6, 10.6]);
    S.asp = 2.7;
    S.mesurer = function () {
      var w = Math.max(160, S.wrap.clientWidth || 300), h = Math.round(w * S.asp), d = Math.min(3, Math.max(2, window.devicePixelRatio || 1));
      if (w === S.W && h === S.H) return false;
      S.W = w; S.H = h; S.cv.width = Math.round(w * d); S.cv.height = Math.round(h * d); S.cv.style.width = w + 'px'; S.cv.style.height = h + 'px';
      S.ctx.setTransform(d, 0, 0, d, 0, 0);
      return true;
    };
    S.cv.setAttribute('aria-label', 'Diagramme d\'espace-temps : la ligne d\'univers de Bob, verticale, et celle d\'Alice, qui part, fait demi-tour et revient. Faites glisser verticalement pour changer le temps de Bob.');
    var titreA = el('p', 'jm-titre'), titreB = el('p', 'jm-titre');
    var cA, cB;
    cA = el('div', 'jm-graphe'); cB = el('div', 'jm-graphe');
    droite.appendChild(cA); droite.appendChild(cB);
    cA.appendChild(titreA); cB.appendChild(titreB);
    var GA = D.scene(cA, 0.85, ['âge de Bob', 'âge d\'Alice'], [-0.9, 10.6, -0.9, 10.6]);
    var GB = D.scene(cB, 0.85, ['âge d\'Alice', 'âge de Bob'], [-0.9, 10.6, -0.9, 10.6]);
    GA.cv.setAttribute('aria-label', 'Âge d\'Alice déterminé par Bob en fonction du temps de Bob.');
    GB.cv.setAttribute('aria-label', 'Âge de Bob déterminé par Alice en fonction de l\'âge d\'Alice.');

    var labs = {};
    function lab(id, col) {
      if (!labs[id]) { var e = el('span', 'sch-l dyn-etq', ''); e.style.color = col; S.wrap.appendChild(e); labs[id] = e; }
      return labs[id];
    }
    function pose(e, x, y, ancre, html) {
      e.style.left = S.px(x).toFixed(1) + 'px'; e.style.top = S.py(y).toFixed(1) + 'px'; e.style.right = 'auto'; e.style.bottom = 'auto';
      e.style.transform = ancre === 'e' ? 'translate(-100%, -50%)' : ancre === 'o' ? 'translate(0, -50%)' : 'translate(-50%, -50%)';
      if (html !== undefined && e.innerHTML !== html) e.innerHTML = html;
    }

    var self = { surveille: host, visible: true, anime: joue };
    var ctl = el('div', 'dyn-ctl'), grid = el('div', 'ctl-grid2'), btns = el('p', 'dyn-btns'), info = el('p', 'fig-val dyn-info');
    host.appendChild(info); host.appendChild(ctl); ctl.appendChild(grid); ctl.appendChild(btns);
    var sT = D.slider(grid, 'temps de Bob <i>t</i>', 0, T, 0.01, 0, function (v) { return nf(v, 1); }, function (v) { t = v; pause(); dessiner(); });
    var sV = D.slider(grid, 'vitesse de départ <i>v</i><sub>0</sub> (en unités de <i>c</i>)', 0.1, 0.9, 0.01, v0, function (v) { return nf(v, 2); }, function (v) { v0 = v; recalcul(); });
    var sD = D.slider(grid, 'durée du demi-tour (temps de Bob)', 0.05, 8, 0.05, dur, function (v) { return nf(v, 2); }, function (v) { dur = v; recalcul(); });
    var bJoue = D.bouton(btns, '', function () { if (joue) pause(); else { if (t >= T) t = 0; reprise(); } dessiner(); });
    D.bouton(btns, '↺ Depuis le début', function () { t = 0; reprise(); dessiner(); });
    D.bouton(btns, 'Demi-tour brutal', function () { dur = 0.05; sD.set(dur); recalcul(); });
    D.bouton(btns, 'Demi-tour doux', function () { dur = 4; sD.set(dur); recalcul(); });
    var bS = D.bouton(btns, '', function () { signaux = !signaux; dessiner(); });

    function pause() { joue = false; self.anime = false; }
    function reprise() { joue = true; self.anime = true; attente = 0; dernier = 0; D.lancer(); }
    function recalcul() {
      calcul();
      var xr = Math.max(xm, 2.2) + 0.8;
      S.r = [-1, xr, -0.6, 10.6]; S.asp = 11.2 / (xr + 1); S.mesurer();
      dessiner();
    }

    /* ---- dessin ---- */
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
    function axes(g, S2) {
      var x0 = S2.px(0), y0 = S2.py(0);
      g.strokeStyle = '#94A3B8'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x0, S2.py(10.4)); g.lineTo(x0, y0); g.lineTo(S2.px(10.4), y0); g.stroke();
      fleche(g, x0, S2.py(10.4), -Math.PI / 2, '#94A3B8', 7); fleche(g, S2.px(10.4), y0, 0, '#94A3B8', 7);
    }
    function graphe(S2, f, col) {   // f(tt) renvoie [abscisse, ordonnée]
      var g = S2.ctx, k, n = 200, pts = [], pass = [];
      g.fillStyle = '#fff'; g.fillRect(0, 0, S2.W, S2.H);
      axes(g, S2);
      g.setLineDash([2, 5]); g.strokeStyle = '#94A3B8'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(S2.px(0), S2.py(0)); g.lineTo(S2.px(10), S2.py(10)); g.stroke(); g.setLineDash([]);
      for (k = 0; k <= n; k++) { var tt = T * k / n; pts.push(f(tt)); if (tt <= t) pass.push(pts[k]); }
      pass.push(f(t));
      g.lineJoin = 'round'; g.lineCap = 'round';
      g.strokeStyle = col; g.globalAlpha = 0.22; g.lineWidth = 2.4; g.beginPath(); trace(g, S2, pts); g.stroke(); g.globalAlpha = 1;
      g.strokeStyle = col; g.lineWidth = 3.4; g.beginPath(); trace(g, S2, pass); g.stroke();
      var q = f(t); point(g, S2, q[0], q[1], 5.2, col, '#fff', 1.8);
    }

    function dessiner() {
      var g = S.ctx, k, W = S.W, H = S.H;
      var x = en(X, t), v = en(V, t), tau = en(A, t), tB = t - v * x;
      // --- espace-temps
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#E2E8F0'; g.lineWidth = 1;
      for (k = 0; k <= T; k++) { g.beginPath(); g.moveTo(0, S.py(k)); g.lineTo(W, S.py(k)); g.stroke(); }
      // droites de simultanéité
      g.setLineDash([6, 5]); g.lineWidth = 1.6;
      g.strokeStyle = BOB; g.beginPath(); g.moveTo(0, S.py(t)); g.lineTo(W, S.py(t)); g.stroke();
      g.strokeStyle = ALI; g.beginPath(); g.moveTo(S.px(S.r[0]), S.py(t + v * (S.r[0] - x))); g.lineTo(S.px(S.r[1]), S.py(t + v * (S.r[1] - x))); g.stroke();
      g.setLineDash([]);
      // ligne d'univers de Bob
      g.lineCap = 'round'; g.strokeStyle = 'rgba(151,14,83,.22)'; g.lineWidth = 9; g.beginPath(); g.moveTo(S.px(0), S.py(0)); g.lineTo(S.px(0), S.py(T)); g.stroke();
      g.strokeStyle = BOB; g.lineWidth = 1.6; g.beginPath(); g.moveTo(S.px(0), S.py(0)); g.lineTo(S.px(0), S.py(T)); g.stroke();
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
        g.beginPath(); g.moveTo(S.px(x), S.py(t)); g.lineTo(S.px(0), S.py(tb)); g.stroke();
        g.beginPath(); g.moveTo(S.px(0), S.py(t)); g.lineTo(S.px(xe), S.py(te)); g.stroke();
        point(g, S, 0, tb, 4.2, LUM, '#fff', 1.4); point(g, S, xe, te, 4.2, LUM, '#fff', 1.4);
      }
      // âge de Bob pour Alice : intersection de la droite de simultanéité d'Alice avec la ligne d'univers de Bob
      point(g, S, 0, tB, 5.4, '#fff', ALI, 2);
      point(g, S, 0, t, 7.2, BOB, '#fff', 2.2);
      point(g, S, x, t, 6.6, ALI, '#fff', 2.2);
      pose(lab('bob', BOB), 0, t + 0.42, 'e', 'Bob&nbsp;&nbsp;');
      pose(lab('ali', ALI), x, t + 0.42, 'o', '&nbsp;&nbsp;Alice');
      pose(lab('tps', GRIS), S.r[1], S.r[3], 'e', '<i>t</i>&nbsp;');
      pose(lab('esp', GRIS), S.r[1], -0.3, 'e', '<i>x</i>&nbsp;');
      // --- graphes
      graphe(GA, function (u) { return [u, en(A, u)]; }, ALI);
      graphe(GB, function (u) { return [en(A, u), u - en(V, u) * en(X, u)]; }, BOB);
      titreA.innerHTML = 'Âge d\'Alice pour Bob&nbsp;: <b style="color:' + ALI + '">' + nf(tau, 1) + '</b>';
      titreB.innerHTML = 'Âge de Bob pour Alice&nbsp;: <b style="color:' + BOB + '">' + nf(tB, 1) + '</b>';
      info.innerHTML = 'Quand Bob a l\'âge <b>' + nf(t, 1) + '</b>, Alice est en <i>x</i>&nbsp;=&nbsp;' + nf(x, 2) + ' avec la vitesse <i>v</i>&nbsp;=&nbsp;' + (v >= 0 ? '+' : '−') + nf(Math.abs(v), 2) + '<i>c</i> (' + (v > 0.005 ? 'elle s\'éloigne' : v < -0.005 ? 'elle revient' : 'elle fait demi-tour') + ').'
        + (signaux ? '<br><span style="color:' + LUM + '">La lumière que Bob reçoit en ce moment a quitté Alice quand elle avait l\'âge ' + nf(ae, 1) + '&nbsp;; celle qu\'Alice reçoit a quitté Bob quand il avait l\'âge ' + nf(tb, 1) + '.</span>' : '');
      sT.set(t);
      bJoue.textContent = joue ? '⏸ Pause' : '▶ Lecture';
      bS.textContent = 'Signaux lumineux : ' + (signaux ? 'oui' : 'non');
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

    /* ---- interaction : on fait glisser verticalement dans le diagramme d'espace-temps ---- */
    function depuis(e) { var r = S.cv.getBoundingClientRect(); t = clamp(S.iy(e.clientY - r.top), 0, T); }
    S.cv.style.cursor = 'ns-resize'; S.cv.style.touchAction = 'pan-y';
    S.cv.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'touch') { var r0 = S.cv.getBoundingClientRect(), tx = S.ix(e.clientX - r0.left); if (Math.abs(tx - en(X, t)) > 1.2 && Math.abs(tx) > 1.2) return; }
      glisse = true; try { S.cv.setPointerCapture(e.pointerId); } catch (x) { /* sans effet */ }
      S.cv.style.touchAction = 'none'; pause(); depuis(e); dessiner(); e.preventDefault();
    });
    S.cv.addEventListener('pointermove', function (e) { if (glisse) { depuis(e); dessiner(); } });
    function fin() { glisse = false; S.cv.style.touchAction = 'pan-y'; }
    S.cv.addEventListener('pointerup', fin); S.cv.addEventListener('pointercancel', fin);

    D.observer(S.wrap, function () { if (S.mesurer()) dessiner(); });
    D.observer(GA.wrap, function () { var a = GA.mesurer(), b = GB.mesurer(); if (a || b) dessiner(); });
    recalcul();
    D.enregistrer(self);
    if (joue) D.lancer();
  }

  function init() {
    [].forEach.call(document.querySelectorAll('.jm-fig'), function (h) { if (!h.getAttribute('data-ok')) { h.setAttribute('data-ok', '1'); Jumeaux(h); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
