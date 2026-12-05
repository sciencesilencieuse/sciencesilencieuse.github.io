/* Que mesure un voltmètre en présence d'induction ?  (montage de Romer, 1982)
   Conteneur :  <div class="vm-fig"></div>
   Nécessite dynsys.js (utilitaires communs). Le texte écrit ici est en HTML à la taille du texte de la page ; la lettre α est
   rendue par MathJax (LaTeX) quand il est prêt, avec un repli en italique avant.

   Modèle (unités : α = vitesse de variation du flux total dans la zone où B varie)
   - champ électrique induit, azimutal : E·dl = α/(2π) · f(r) · (x dy − y dx)/r²,  f(r) = min(1, (r/RS)²)
     (hors de la zone, rot E = 0 mais la circulation autour d'elle vaut α)
   - anneau de rayon RING avec deux résistances R1 (à gauche) et R2 (à droite), entre A (haut) et B (bas)
   - f.é.m. de l'anneau e = ∮ E_induit·dl ; courant I = e/(R1+R2), sens trigonométrique
   - lecture d'un voltmètre = intégrale de E le long de son chemin (borne rouge en A, borne noire en B)
     V = ∫_chemin E_induit·dl + Δ, avec Δ = I·R1 − ∫_{A→B par la gauche} E_induit·dl : la partie électrostatique de E
     (qui dérive d'un potentiel) est fixée par la branche de gauche. */
(function () {
  'use strict';
  var D = window.Dyn;
  if (!D) return;
  var el = D.el, nf = D.nf, TAU = D.TAU, clamp = D.clamp;
  var RING = 0.9, RS = 0.34;

  var alphaHTML = null;
  function AL() {   // α rendu par MathJax (LaTeX), mis en cache ; repli en italique tant que MathJax n'est pas prêt
    if (alphaHTML) return alphaHTML;
    if (window.MathJax && window.MathJax.tex2chtml) {
      try { alphaHTML = window.MathJax.tex2chtml('\\alpha', { display: false }).outerHTML; return alphaHTML; } catch (e) { /* pas encore prêt */ }
    }
    return '<i>α</i>';
  }

  function emf(pts) {            // ∫ E_induit·dl le long d'une polyligne, en unités de α
    var tot = 0, i, k;
    for (i = 0; i < pts.length - 1; i++) {
      var a = pts[i], b = pts[i + 1], n = clamp(Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.03), 2, 300);
      for (k = 0; k < n; k++) {
        var x0 = a[0] + (b[0] - a[0]) * k / n, y0 = a[1] + (b[1] - a[1]) * k / n;
        var x1 = a[0] + (b[0] - a[0]) * (k + 1) / n, y1 = a[1] + (b[1] - a[1]) * (k + 1) / n;
        var xm = (x0 + x1) / 2, ym = (y0 + y1) / 2, r2 = xm * xm + ym * ym;
        if (r2 < 1e-12) continue;
        tot += Math.min(1, r2 / (RS * RS)) * (xm * (y1 - y0) - ym * (x1 - x0)) / r2;
      }
    }
    return tot / TAU;
  }

  function fil(P, Q) {           // fil lâche : arc de Bézier qui pend du côté opposé au centre
    var dx = Q[0] - P[0], dy = Q[1] - P[1], L = Math.hypot(dx, dy) || 1e-9, nx = dy / L, ny = -dx / L;
    var mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2, s = nx * mx + ny * my, amp = 0.26 * L * Math.tanh(s / 0.15);
    var cx = mx + nx * amp, cy = my + ny * amp, pts = [], k, N = 26;
    for (k = 0; k <= N; k++) { var u = k / N, a = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u; pts.push([a * P[0] + b * cx + c * Q[0], a * P[1] + b * cy + c * Q[1]]); }
    return pts;
  }

  function Voltmetre(host) {
    var R1 = 1, R2 = 2, sgn = 1, t = 0, sel = 0, drag = -1, ringEmf = 1, leftAB = 0.5;
    var meters = [
      { x: -1.75, y: 0.0, n: 0, col: '#0B4F7C', fond: 'rgba(11,79,124,.10)', nom: 'V<sub>1</sub>', rr: 0.62 },
      { x: 1.75, y: 0.0, n: 0, col: '#970E53', fond: 'rgba(151,14,83,.10)', nom: 'V<sub>2</sub>', rr: 0.74 }
    ];
    var S = D.scene(host, 0.66, null, [-2.3, 2.3, -1.52, 1.52]);
    S.cv.setAttribute('aria-label', 'Une zone de champ magnétique variable entourée d\'un anneau avec deux résistances ; deux voltmètres branchés aux mêmes points A et B, que l\'on peut déplacer à la souris ou au doigt.');
    var labs = {};
    function lab(id, html, col, taille) {
      if (!labs[id]) { var e = el('span', 'sch-l dyn-etq', html); e.style.color = col || '#334155'; if (taille) e.style.fontSize = taille; S.wrap.appendChild(e); labs[id] = e; }
      return labs[id];
    }
    function pose(e, x, y, html) {
      e.style.left = S.px(x).toFixed(1) + 'px'; e.style.top = S.py(y).toFixed(1) + 'px'; e.style.right = 'auto'; e.style.bottom = 'auto';
      if (html !== undefined && e.innerHTML !== html) e.innerHTML = html;
    }
    var infoBox = el('div', 'vm-info'); host.appendChild(infoBox);
    var P = D.scene(host, 0.52, null, [-2.3, 2.3, -1.25, 1.25]);
    P.cv.setAttribute('aria-label', 'Lecture du voltmètre sélectionné en fonction de son abscisse.');
    var plabs = {};
    function plab(id, col) {
      if (!plabs[id]) { var e = el('span', 'sch-l dyn-etq', ''); e.style.color = col || '#475569'; e.style.fontSize = '0.88em'; P.wrap.appendChild(e); plabs[id] = e; }
      return plabs[id];
    }
    function pposeP(e, x, y, ancre, html) {
      e.style.left = P.px(x).toFixed(1) + 'px'; e.style.top = P.py(y).toFixed(1) + 'px'; e.style.right = 'auto'; e.style.bottom = 'auto';
      e.style.transform = ancre === 'e' ? 'translate(-100%, -50%)' : ancre === 's' ? 'translate(0, -50%)' : 'translate(-50%, -50%)';
      if (html !== undefined && e.innerHTML !== html) e.innerHTML = html;
    }
    var self = { surveille: host, visible: true, anime: true };

    function recalc() {            // f.é.m. de l'anneau et circulation sur sa moitié gauche, selon la taille de la zone
      var pts = [], k;
      for (k = 0; k <= 160; k++) { var th = Math.PI / 2 + TAU * k / 160; pts.push([RING * Math.cos(th), RING * Math.sin(th)]); }
      ringEmf = emf(pts);
      var g = [];
      for (k = 0; k <= 80; k++) { var th2 = Math.PI / 2 + Math.PI * k / 80; g.push([RING * Math.cos(th2), RING * Math.sin(th2)]); }
      leftAB = emf(g);
    }
    function chemin(m, xm, ym) {   // chemin A → M → B du voltmètre, avec des fils lâches ; m.n = tours supplémentaires du fil rouge
      var A = [0, RING], B = [0, -RING], M = [xm === undefined ? m.x : xm, ym === undefined ? m.y : ym], rouge = [A], i;
      var depart = A;
      if (m.n !== 0) {
        var P0 = [0, m.rr]; rouge.push(P0); depart = P0;
        for (i = 1; i <= Math.abs(m.n) * 72; i++) { var th = Math.PI / 2 + (m.n > 0 ? 1 : -1) * TAU * i / 72; rouge.push([m.rr * Math.cos(th), m.rr * Math.sin(th)]); }
      }
      rouge = rouge.concat(fil(depart, M).slice(1));
      var noir = fil(M, B);
      return { rouge: rouge, noir: noir, tout: rouge.concat(noir.slice(1)) };
    }
    function lecture(m, xm, ym) {   // en unités de α, avec le signe de dΦ/dt
      var I = ringEmf / (R1 + R2), w = emf(chemin(m, xm, ym).tout) - leftAB;
      return { w: w, v: sgn * (I * R1 + w), I: I };
    }
    function arcGauche() {          // de B vers A par la gauche
      var pts = [], k; for (k = 0; k <= 60; k++) { var th = 1.5 * Math.PI - Math.PI * k / 60; pts.push([RING * Math.cos(th), RING * Math.sin(th)]); }
      return pts;
    }
    function trace(g, pts) { pts.forEach(function (q, i) { var x = S.px(q[0]), y = S.py(q[1]); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); }
    function fleche(g, x, y, ang, col, L) {
      g.fillStyle = col; g.beginPath(); g.moveTo(x + L * Math.cos(ang), y + L * Math.sin(ang));
      g.lineTo(x + L * 0.6 * Math.cos(ang + 2.5), y + L * 0.6 * Math.sin(ang + 2.5)); g.lineTo(x + L * 0.6 * Math.cos(ang - 2.5), y + L * 0.6 * Math.sin(ang - 2.5)); g.closePath(); g.fill();
    }
    function signe(x) { if (Math.abs(x) < 0.005) x = 0; return (x >= 0 ? '+' : '−') + nf(Math.abs(x), 2) + ' ' + AL(); }

    function dessiner() {
      var g = S.ctx, W = S.W, H = S.H, k, i, u = S.px(1) - S.px(0);
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      // champ électrique induit : il tourne autour de la zone, et il existe même là où B = 0
      [1.3, 1.65, 2.0].forEach(function (r, j) {
        g.strokeStyle = 'rgba(100,116,139,' + (0.30 - 0.07 * j).toFixed(2) + ')'; g.lineWidth = 1.4; g.setLineDash([2, 5]);
        g.beginPath(); g.arc(S.px(0), S.py(0), r * u, 0, TAU); g.stroke(); g.setLineDash([]);
        for (i = 0; i < 4; i++) { var th = Math.PI / 4 + i * Math.PI / 2 + j * 0.3, x = S.px(r * Math.cos(th)), y = S.py(r * Math.sin(th)); fleche(g, x, y, sgn > 0 ? -th + Math.PI / 2 : -th - Math.PI / 2, 'rgba(100,116,139,' + (0.55 - 0.12 * j).toFixed(2) + ')', 7); }
      });
      // boucles formées par chaque voltmètre avec la branche R1
      var arc = arcGauche();
      meters.forEach(function (m) {
        g.fillStyle = m.fond; g.beginPath(); trace(g, chemin(m).tout.concat(arc)); g.closePath(); g.fill('evenodd');
      });
      // zone où B varie (solénoïde), avec des croix : champ dirigé vers l'arrière
      g.fillStyle = 'rgba(0,108,101,.11)'; g.strokeStyle = '#006C65'; g.lineWidth = 2.6;
      g.beginPath(); g.arc(S.px(0), S.py(0), RS * u, 0, TAU); g.fill(); g.stroke();
      g.strokeStyle = 'rgba(0,108,101,.6)'; g.lineWidth = 1.5;
      var nn = Math.ceil(RS / 0.15);
      for (i = -nn; i <= nn; i++) for (k = -nn; k <= nn; k++) {
        if (Math.hypot(i, k) * 0.15 > RS - 0.07) continue;
        var cx = S.px(0) + i * 0.15 * u, cy = S.py(0) + k * 0.15 * u;
        if (cx < -5 || cx > W + 5 || cy < -5 || cy > H + 5) continue;
        g.beginPath(); g.moveTo(cx - 3.5, cy - 3.5); g.lineTo(cx + 3.5, cy + 3.5); g.moveTo(cx + 3.5, cy - 3.5); g.lineTo(cx - 3.5, cy + 3.5); g.stroke();
      }
      // anneau, avec les deux résistances
      g.strokeStyle = '#64748B'; g.lineWidth = 3; g.beginPath(); g.arc(S.px(0), S.py(0), RING * u, 0, TAU); g.stroke();
      var I = ringEmf / (R1 + R2), om = 0.5 + 2.2 * Math.min(1, I * 3) * 0.33;
      g.fillStyle = '#B8680A';
      for (i = 0; i < 16; i++) { var ang = (sgn > 0 ? 1 : -1) * om * t * 0.6 + i * TAU / 16; g.beginPath(); g.arc(S.px(RING * Math.cos(ang)), S.py(RING * Math.sin(ang)), 2.6, 0, TAU); g.fill(); }
      [[-RING, 0, '#B8680A', R1], [RING, 0, '#6B4FA0', R2]].forEach(function (q) {
        var hw = 0.11, hh = 0.07 + 0.045 * Math.sqrt(q[3]);
        g.fillStyle = '#fff'; g.strokeStyle = q[2]; g.lineWidth = 2.6;
        g.beginPath(); g.rect(S.px(q[0]) - hw * u, S.py(q[1]) - hh * u, 2 * hw * u, 2 * hh * u); g.fill(); g.stroke();
      });
      // fils des voltmètres (lâches)
      meters.forEach(function (m) {
        var c = chemin(m);
        g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = 2.4;
        g.strokeStyle = '#C62828'; g.beginPath(); trace(g, c.rouge); g.stroke();
        g.strokeStyle = '#111827'; g.beginPath(); trace(g, c.noir); g.stroke();
      });
      // bornes A (rouge) et B (noire)
      [[0, RING, '#C62828'], [0, -RING, '#111827']].forEach(function (q) {
        g.fillStyle = q[2]; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(S.px(q[0]), S.py(q[1]), 6, 0, TAU); g.fill(); g.stroke();
      });
      // voltmètres
      meters.forEach(function (m, j) {
        g.fillStyle = '#fff'; g.strokeStyle = m.col; g.lineWidth = j === sel ? 4 : 2.6;
        g.beginPath(); g.arc(S.px(m.x), S.py(m.y), 0.17 * u, 0, TAU); g.fill(); g.stroke();
      });
      // étiquettes
      if (RS <= 0.5) pose(lab('sol', 'solénoïde', '#006C65', '0.82em'), 0, -RS - 0.15, 'solénoïde');
      else pose(lab('sol', 'zone où <i>B</i> varie', '#006C65', '0.82em'), 0, -0.5, 'zone où <i>B</i> varie');
      pose(lab('A', '<i>A</i>', '#C62828'), 0.16, RING + 0.14);
      pose(lab('B', '<i>B</i>', '#111827'), 0.16, -RING - 0.14);
      pose(lab('R1', '<i>R</i><sub>1</sub>', '#B8680A'), -RING - 0.30, 0.0);
      pose(lab('R2', '<i>R</i><sub>2</sub>', '#6B4FA0'), RING + 0.30, 0.0);
      meters.forEach(function (m, j) {
        var L = lecture(m);
        pose(lab('m' + j, m.nom, m.col), m.x, m.y);
        lab('m' + j).style.fontWeight = 'bold';
        pose(lab('v' + j, '', m.col, '0.9em'), m.x, m.y + (m.y > 0.7 ? -0.34 : 0.34), signe(L.v));
      });
      majInfo(); dessinerCourbe();
    }

    function majInfo() {
      var html = '';
      meters.forEach(function (m) {
        var L = lecture(m), s = sgn;
        html += '<div class="vm-carte" style="border-color:' + m.col + '">' +
          '<div class="vm-tete" style="color:' + m.col + '">' + m.nom + ' = ' + signe(L.v) + '</div>' +
          '<div><span class="k">par <i>R</i><sub>1</sub>&nbsp;:</span> <i>I R</i><sub>1</sub> + f.é.m. de la maille {' + m.nom + ', <i>R</i><sub>1</sub>}<br>= (' + signe(s * L.I * R1) + ') + (' + signe(s * L.w) + ')</div>' +
          '<div><span class="k">par <i>R</i><sub>2</sub>&nbsp;:</span> −<i>I R</i><sub>2</sub> + f.é.m. de la maille {' + m.nom + ', <i>R</i><sub>2</sub>}<br>= (' + signe(-s * L.I * R2) + ') + (' + signe(s * (L.w + ringEmf)) + ')</div>' +
          '</div>';
      });
      html += '<div class="vm-pied">Courant dans le circuit&nbsp;: <i>I</i> = <i>e</i>/(<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>), où <i>e</i> = ' + nf(ringEmf, 2) + '&nbsp;' + AL() + ' est la f.é.m. induite dans le circuit. Chaque ligne est la même lecture écrite deux fois&nbsp;: les deux sommes sont égales.</div>';
      if (infoBox.getAttribute('data-h') !== html) { infoBox.innerHTML = html; infoBox.setAttribute('data-h', html); }
    }

    function dessinerCourbe() {
      var g = P.ctx, W = P.W, H = P.H, m = meters[sel], i;
      var vg = lecture({ n: 0, rr: 0 }, -2.12, 0).v, vd = lecture({ n: 0, rr: 0 }, 2.12, 0).v;
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      var zx0 = P.px(Math.max(-RS, -2.3)), zx1 = P.px(Math.min(RS, 2.3));
      g.fillStyle = 'rgba(0,108,101,.10)'; g.fillRect(zx0, 0, zx1 - zx0, H);
      g.strokeStyle = '#E2E8F0'; g.lineWidth = 1; [-1, -0.5, 0.5, 1].forEach(function (y) { g.beginPath(); g.moveTo(0, P.py(y)); g.lineTo(W, P.py(y)); g.stroke(); });
      g.strokeStyle = '#64748B'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(0, P.py(0)); g.lineTo(W, P.py(0)); g.stroke();
      g.setLineDash([5, 4]); g.lineWidth = 1.4;
      [[vg, '#0B4F7C'], [vd, '#970E53']].forEach(function (q) { g.strokeStyle = q[1]; g.beginPath(); g.moveTo(0, P.py(q[0])); g.lineTo(W, P.py(q[0])); g.stroke(); });
      g.setLineDash([]);
      g.strokeStyle = m.col; g.lineWidth = 2.8; g.lineJoin = 'round'; g.beginPath();
      for (i = 0; i <= 130; i++) { var x = -2.3 + 4.6 * i / 130, L = lecture(m, x, m.y), px = P.px(x), py = P.py(clamp(L.v, -1.2, 1.2)); if (i) g.lineTo(px, py); else g.moveTo(px, py); }
      g.stroke();
      var Lc = lecture(m);
      g.fillStyle = m.col; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(P.px(clamp(m.x, -2.3, 2.3)), P.py(clamp(Lc.v, -1.2, 1.2)), 6, 0, TAU); g.fill(); g.stroke();
      var txt = function (nom, v) { return '<i>' + nom + '</i> (à gauche) = ' + (v >= 0 ? '' : '−') + nf(Math.abs(v), 2) + ' ' + AL(); };
      pposeP(plab('p1', '#0B4F7C'), 2.25, vg + 0.13, 'e', '<i>V</i> loin à gauche = ' + (vg >= 0 ? '' : '−') + nf(Math.abs(vg), 2) + ' ' + AL());
      pposeP(plab('p2', '#970E53'), -2.25, vd - 0.13, 's', '<i>V</i> loin à droite = ' + (vd >= 0 ? '' : '−') + nf(Math.abs(vd), 2) + ' ' + AL());
      pposeP(plab('pz', '#006C65'), 0, 1.07, 'c', RS <= 0.5 ? 'zone où <i>B</i> varie' : '');
      pposeP(plab('px', '#94A3B8'), 2.25, -1.08, 'e', 'abscisse de ' + m.nom);
    }

    self.pas = function () { t += 0.03; dessiner(); };

    // glisser-déposer
    function pos(e) { var r = S.cv.getBoundingClientRect(); return [S.ix(e.clientX - r.left), S.iy(e.clientY - r.top)]; }
    S.cv.style.cursor = 'grab'; S.cv.style.touchAction = 'none';
    S.cv.addEventListener('pointerdown', function (e) {
      var p = pos(e), best = -1, bd = 0.45;
      meters.forEach(function (m, j) { var d = Math.hypot(m.x - p[0], m.y - p[1]); if (d < bd) { bd = d; best = j; } });
      if (best >= 0) { drag = best; sel = best; S.cv.setPointerCapture(e.pointerId); S.cv.style.cursor = 'grabbing'; }
    });
    S.cv.addEventListener('pointermove', function (e) {
      if (drag < 0) return;
      var p = pos(e), m = meters[drag];
      m.x = clamp(p[0], -2.12, 2.12); m.y = clamp(p[1], -1.36, 1.36);
    });
    function fin() { drag = -1; S.cv.style.cursor = 'grab'; }
    S.cv.addEventListener('pointerup', fin); S.cv.addEventListener('pointercancel', fin);

    // commandes
    var ctl = el('div', 'dyn-ctl'); host.appendChild(ctl);
    var grid = el('div', 'ctl-grid2'); ctl.appendChild(grid);
    D.slider(grid, 'résistance <i>R</i><sub>1</sub> (kΩ)', 0.2, 5, 0.1, R1, function (v) { return nf(v, 1); }, function (v) { R1 = v; });
    D.slider(grid, 'résistance <i>R</i><sub>2</sub> (kΩ)', 0.2, 5, 0.1, R2, function (v) { return nf(v, 1); }, function (v) { R2 = v; });
    D.slider(grid, 'rayon de la zone où <i>B</i> varie', 0.34, 1.6, 0.02, RS, function (v) { return nf(v, 2); }, function (v) { RS = v; recalc(); });
    var b1 = el('p', 'dyn-btns'); ctl.appendChild(b1);
    D.bouton(b1, 'Disposition de Romer', function () { meters[0].x = -1.75; meters[0].y = 0; meters[1].x = 1.75; meters[1].y = 0; meters[0].n = meters[1].n = 0; maj(); });
    D.bouton(b1, 'Les deux à gauche', function () { meters[0].x = -1.75; meters[0].y = 0.5; meters[1].x = -1.75; meters[1].y = -0.5; meters[0].n = meters[1].n = 0; maj(); });
    D.bouton(b1, 'Les deux à droite', function () { meters[0].x = 1.75; meters[0].y = 0.5; meters[1].x = 1.75; meters[1].y = -0.5; meters[0].n = meters[1].n = 0; maj(); });
    var b2 = el('p', 'dyn-btns'); ctl.appendChild(b2);
    var tours = [];
    meters.forEach(function (m) {
      var bm = D.bouton(b2, '', function () { m.n = m.n >= 2 ? -2 : m.n + 1; maj(); });
      tours.push(bm);
    });
    var bs = D.bouton(b2, 'Inverser dΦ/dt', function () { sgn = -sgn; maj(); });
    function maj() {
      meters.forEach(function (m, j) { tours[j].innerHTML = 'Tours du fil rouge de ' + m.nom + '&nbsp;: <b>' + (m.n > 0 ? '+' : m.n < 0 ? '−' : '') + Math.abs(m.n) + '</b>'; });
      bs.innerHTML = 'Flux ' + (sgn > 0 ? 'croissant' : 'décroissant') + ' (inverser)';
      dessiner();
    }
    recalc(); maj();
    D.observer(S.wrap, function () { if (S.mesurer()) dessiner(); });
    D.observer(P.wrap, function () { if (P.mesurer()) dessiner(); });
    dessiner(); D.enregistrer(self);
  }

  function init() {
    [].forEach.call(document.querySelectorAll('.vm-fig'), function (h) { if (!h.getAttribute('data-ok')) { h.setAttribute('data-ok', '1'); Voltmetre(h); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
