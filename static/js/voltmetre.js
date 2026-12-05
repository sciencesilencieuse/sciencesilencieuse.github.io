/* Que mesure un voltmètre en présence d'induction ?  (montage de Romer, 1982 ; « paradoxe de Lewin »)
   Conteneur :  <div class="vm-fig"></div>
   Nécessite dynsys.js (utilitaires communs). Tout le texte écrit ici est en HTML, à la taille du texte de la page.

   Modèle (en unités de α = vitesse de variation du flux dans le solénoïde)
   - champ électrique induit, azimutal : E·dl = α/(2π) · f(r) · (x dy − y dx)/r²,  f(r) = min(1, (r/Rs)²)
     (en dehors du solénoïde, rot E = 0 mais la circulation autour de lui vaut α)
   - le circuit est un anneau de rayon RING avec deux résistances R1 (à gauche) et R2 (à droite), entre A (haut) et B (bas)
   - courant I = α/(R1+R2) dans le sens trigonométrique
   - lecture d'un voltmètre = intégrale de E le long de son chemin (borne rouge en A, borne noire en B)
     V = ∫_chemin E_induit·dl + Δ,  avec Δ = I·R1 − α/2 fixé par la branche de gauche (le reste du champ dérive d'un potentiel) */
(function () {
  'use strict';
  var D = window.Dyn;
  if (!D) return;
  var el = D.el, nf = D.nf, TAU = D.TAU, clamp = D.clamp;
  var RS = 0.34, RING = 0.9;

  function emf(pts) {            // ∫ E_induit·dl le long d'une polyligne, en unités de α
    var tot = 0, i, k, n = 60;
    for (i = 0; i < pts.length - 1; i++) {
      var a = pts[i], b = pts[i + 1];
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

  function Voltmetre(host) {
    var R1 = 1, R2 = 2, sgn = 1, t = 0, sel = 0, drag = -1;
    var meters = [
      { x: -1.75, y: 0.0, n: 0, col: '#0B4F7C', fond: 'rgba(11,79,124,.10)', nom: 'V<sub>1</sub>', rr: 0.62 },
      { x: 1.75, y: 0.0, n: 0, col: '#970E53', fond: 'rgba(151,14,83,.10)', nom: 'V<sub>2</sub>', rr: 0.74 }
    ];
    var S = D.scene(host, 0.66, null, [-2.3, 2.3, -1.52, 1.52]);
    S.cv.setAttribute('aria-label', 'Un solénoïde entouré d\'un anneau avec deux résistances ; deux voltmètres branchés aux mêmes points A et B, que l\'on peut déplacer à la souris ou au doigt.');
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
    function plab(id, html, col) {
      if (!plabs[id]) { var e = el('span', 'sch-l dyn-etq', html); e.style.color = col || '#475569'; e.style.fontSize = '0.88em'; P.wrap.appendChild(e); plabs[id] = e; }
      return plabs[id];
    }
    function pposeP(e, x, y, ancre) {
      e.style.left = P.px(x).toFixed(1) + 'px'; e.style.top = P.py(y).toFixed(1) + 'px'; e.style.right = 'auto'; e.style.bottom = 'auto';
      e.style.transform = ancre === 'e' ? 'translate(-100%, -50%)' : ancre === 's' ? 'translate(0, -50%)' : 'translate(-50%, -50%)';
    }
    var self = { surveille: S.wrap, visible: true, anime: true };

    function chemin(m, xm, ym) {
      var pts = [[0, RING]], i;
      if (m.n !== 0) {
        pts.push([0, m.rr]);
        for (i = 1; i <= Math.abs(m.n) * 72; i++) { var th = Math.PI / 2 + (m.n > 0 ? 1 : -1) * TAU * i / 72; pts.push([m.rr * Math.cos(th), m.rr * Math.sin(th)]); }
      }
      pts.push([xm === undefined ? m.x : xm, ym === undefined ? m.y : ym]);
      pts.push([0, -RING]);
      return pts;
    }
    function lecture(m, xm, ym) {   // en unités de α, avec le signe de dΦ/dt
      var I = 1 / (R1 + R2), w = emf(chemin(m, xm, ym)) - 0.5;
      return { w: w, v: sgn * (I * R1 + w), I: I };
    }
    function arcGauche() {
      var pts = [], k; for (k = 0; k <= 60; k++) { var th = 1.5 * Math.PI - Math.PI * k / 60; pts.push([RING * Math.cos(th), RING * Math.sin(th)]); }
      return pts;
    }
    function trace(g, pts) { pts.forEach(function (q, i) { var x = S.px(q[0]), y = S.py(q[1]); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); }
    function fleche(g, x, y, ang, col, L) {
      g.fillStyle = col; g.beginPath(); g.moveTo(x + L * Math.cos(ang), y + L * Math.sin(ang));
      g.lineTo(x + L * 0.6 * Math.cos(ang + 2.5), y + L * 0.6 * Math.sin(ang + 2.5)); g.lineTo(x + L * 0.6 * Math.cos(ang - 2.5), y + L * 0.6 * Math.sin(ang - 2.5)); g.closePath(); g.fill();
    }

    function dessiner() {
      var g = S.ctx, W = S.W, H = S.H, k, i, u = S.px(1) - S.px(0);
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      // champ électrique induit : il tourne autour du solénoïde, et il existe même là où B = 0
      [1.3, 1.65, 2.0].forEach(function (r, j) {
        g.strokeStyle = 'rgba(100,116,139,' + (0.30 - 0.07 * j).toFixed(2) + ')'; g.lineWidth = 1.4; g.setLineDash([2, 5]);
        g.beginPath(); g.arc(S.px(0), S.py(0), r * u, 0, TAU); g.stroke(); g.setLineDash([]);
        for (i = 0; i < 4; i++) { var th = Math.PI / 4 + i * Math.PI / 2 + j * 0.3, x = S.px(r * Math.cos(th)), y = S.py(r * Math.sin(th)); fleche(g, x, y, sgn > 0 ? -th + Math.PI / 2 : -th - Math.PI / 2, 'rgba(100,116,139,' + (0.55 - 0.12 * j).toFixed(2) + ')', 7); }
      });
      // boucles formées par chaque voltmètre avec la branche R1
      var arc = arcGauche();
      meters.forEach(function (m) {
        g.fillStyle = m.fond; g.beginPath(); trace(g, chemin(m).concat(arc)); g.closePath(); g.fill('evenodd');
      });
      // solénoïde
      g.fillStyle = 'rgba(0,108,101,.13)'; g.strokeStyle = '#006C65'; g.lineWidth = 2.6;
      g.beginPath(); g.arc(S.px(0), S.py(0), RS * u, 0, TAU); g.fill(); g.stroke();
      g.strokeStyle = 'rgba(0,108,101,.75)'; g.lineWidth = 1.6;
      for (i = -2; i <= 2; i++) for (k = -2; k <= 2; k++) {
        var cx = S.px(0) + i * 0.15 * u, cy = S.py(0) + k * 0.15 * u;
        if (Math.hypot(i, k) * 0.15 > RS - 0.07) continue;
        g.beginPath(); g.moveTo(cx - 3.5, cy - 3.5); g.lineTo(cx + 3.5, cy + 3.5); g.moveTo(cx + 3.5, cy - 3.5); g.lineTo(cx - 3.5, cy + 3.5); g.stroke();
      }
      // anneau, avec les deux résistances
      g.strokeStyle = '#64748B'; g.lineWidth = 3; g.beginPath(); g.arc(S.px(0), S.py(0), RING * u, 0, TAU); g.stroke();
      var I = 1 / (R1 + R2), om = 0.5 + 2.2 * I * 3 * 0.33;
      g.fillStyle = '#B8680A';
      for (i = 0; i < 16; i++) { var ang = (sgn > 0 ? 1 : -1) * om * t * 0.6 + i * TAU / 16; g.beginPath(); g.arc(S.px(RING * Math.cos(ang)), S.py(RING * Math.sin(ang)), 2.6, 0, TAU); g.fill(); }
      [[-RING, 0, '#B8680A', R1], [RING, 0, '#6B4FA0', R2]].forEach(function (q) {
        var hw = 0.11, hh = 0.07 + 0.045 * Math.sqrt(q[3]);
        g.fillStyle = '#fff'; g.strokeStyle = q[2]; g.lineWidth = 2.6;
        g.beginPath(); g.rect(S.px(q[0]) - hw * u, S.py(q[1]) - hh * u, 2 * hw * u, 2 * hh * u); g.fill(); g.stroke();
      });
      // fils des voltmètres
      meters.forEach(function (m) {
        var c = chemin(m), k2, pr = c.slice(0, c.length - 2), pm = [c[c.length - 2], c[c.length - 1]];
        g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = 2.4;
        g.strokeStyle = '#C62828'; g.beginPath(); trace(g, c.slice(0, c.length - 1)); g.stroke();
        g.strokeStyle = '#111827'; g.beginPath(); trace(g, pm); g.stroke();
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
      pose(lab('sol', 'solénoïde', '#006C65', '0.82em'), 0, -RS - 0.15);
      pose(lab('A', '<i>A</i>', '#C62828'), 0.16, RING + 0.14);
      pose(lab('B', '<i>B</i>', '#111827'), 0.16, -RING - 0.14);
      pose(lab('R1', '<i>R</i><sub>1</sub>', '#B8680A'), -RING - 0.30, 0.0);
      pose(lab('R2', '<i>R</i><sub>2</sub>', '#6B4FA0'), RING + 0.30, 0.0);
      meters.forEach(function (m, j) {
        var L = lecture(m);
        pose(lab('m' + j, m.nom, m.col), m.x, m.y);
        lab('m' + j).style.fontWeight = 'bold';
        pose(lab('v' + j, (L.v >= 0 ? '+' : '−') + nf(Math.abs(L.v), 2) + '&nbsp;α', m.col, '0.9em'), m.x, m.y + (m.y > 0.7 ? -0.34 : 0.34));
      });
      majInfo(); dessinerCourbe();
    }

    function majInfo() {
      var html = '';
      meters.forEach(function (m, j) {
        var L = lecture(m), s = sgn;
        function val(x) { if (Math.abs(x) < 0.005) x = 0; return (x >= 0 ? '+' : '−') + nf(Math.abs(x), 2) + ' α'; }
        html += '<div class="vm-carte" style="border-color:' + m.col + '">' +
          '<div class="vm-tete" style="color:' + m.col + '">' + m.nom + ' = ' + val(L.v) + '</div>' +
          '<div><span class="k">par <i>R</i><sub>1</sub>&nbsp;:</span> <i>I R</i><sub>1</sub> + f.é.m. de la maille {' + m.nom + ', <i>R</i><sub>1</sub>}<br>= (' + val(s * L.I * R1) + ') + (' + val(s * L.w) + ')</div>' +
          '<div><span class="k">par <i>R</i><sub>2</sub>&nbsp;:</span> −<i>I R</i><sub>2</sub> + f.é.m. de la maille {' + m.nom + ', <i>R</i><sub>2</sub>}<br>= (' + val(-s * L.I * R2) + ') + (' + val(s * (L.w + 1)) + ')</div>' +
          '</div>';
      });
      var I = 1 / (R1 + R2);
      html += '<div class="vm-pied">Courant dans l\'anneau&nbsp;: <i>I</i> = α/(<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>). Chaque ligne est la même lecture écrite deux fois&nbsp;: les deux sommes sont égales.</div>';
      if (infoBox.getAttribute('data-h') !== html) { infoBox.innerHTML = html; infoBox.setAttribute('data-h', html); }
    }

    function dessinerCourbe() {
      var g = P.ctx, W = P.W, H = P.H, m = meters[sel], I = 1 / (R1 + R2), v1 = sgn * I * R1, v2 = -sgn * I * R2, i;
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(0,108,101,.10)'; g.fillRect(P.px(-RS), 0, P.px(RS) - P.px(-RS), H);
      g.strokeStyle = '#E2E8F0'; g.lineWidth = 1; [-1, -0.5, 0.5, 1].forEach(function (y) { g.beginPath(); g.moveTo(0, P.py(y)); g.lineTo(W, P.py(y)); g.stroke(); });
      g.strokeStyle = '#64748B'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(0, P.py(0)); g.lineTo(W, P.py(0)); g.stroke();
      g.setLineDash([5, 4]); g.lineWidth = 1.4;
      [[v1, '#0B4F7C'], [v2, '#970E53']].forEach(function (q) { g.strokeStyle = q[1]; g.beginPath(); g.moveTo(0, P.py(q[0])); g.lineTo(W, P.py(q[0])); g.stroke(); });
      g.setLineDash([]);
      g.strokeStyle = m.col; g.lineWidth = 2.8; g.lineJoin = 'round'; g.beginPath();
      for (i = 0; i <= 230; i++) { var x = -2.3 + 4.6 * i / 230, L = lecture(m, x, m.y), px = P.px(x), py = P.py(clamp(L.v, -1.2, 1.2)); if (i) g.lineTo(px, py); else g.moveTo(px, py); }
      g.stroke();
      var Lc = lecture(m);
      g.fillStyle = m.col; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(P.px(clamp(m.x, -2.3, 2.3)), P.py(clamp(Lc.v, -1.2, 1.2)), 6, 0, TAU); g.fill(); g.stroke();
      pposeP(plab('p1', '<i>V</i><sub>1</sub> = ' + (v1 >= 0 ? '' : '−') + nf(Math.abs(v1), 2) + '&nbsp;α', '#0B4F7C'), 2.25, v1 + (v1 > 0 ? 0.13 : 0.13), 'e');
      pposeP(plab('p2', '<i>V</i><sub>2</sub> = ' + (v2 >= 0 ? '' : '−') + nf(Math.abs(v2), 2) + '&nbsp;α', '#970E53'), -2.25, v2 - 0.13, 's');
      pposeP(plab('pz', 'zone où <i>B</i> varie', '#006C65'), 0, 1.07, 'c');
      pposeP(plab('px', 'abscisse de ' + m.nom.replace('<sub>', '').replace('</sub>', ''), '#94A3B8'), 2.25, -1.08, 'e');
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
    var b1 = el('p', 'dyn-btns'); ctl.appendChild(b1);
    D.bouton(b1, 'Disposition de Romer', function () { meters[0].x = -1.75; meters[0].y = 0; meters[1].x = 1.75; meters[1].y = 0; meters[0].n = meters[1].n = 0; maj(); });
    D.bouton(b1, 'Les deux à gauche', function () { meters[0].x = -1.75; meters[0].y = 0.5; meters[1].x = -1.75; meters[1].y = -0.5; meters[0].n = meters[1].n = 0; maj(); });
    D.bouton(b1, 'Les deux à droite', function () { meters[0].x = 1.75; meters[0].y = 0.5; meters[1].x = 1.75; meters[1].y = -0.5; meters[0].n = meters[1].n = 0; maj(); });
    var b2 = el('p', 'dyn-btns'); ctl.appendChild(b2);
    var tours = [];
    meters.forEach(function (m, j) {
      var bm = D.bouton(b2, '', function () { m.n = m.n >= 2 ? -2 : m.n + 1; maj(); });
      tours.push(bm);
    });
    var bs = D.bouton(b2, 'Inverser dΦ/dt', function () { sgn = -sgn; maj(); });
    function maj() {
      meters.forEach(function (m, j) { tours[j].innerHTML = 'Tours du fil rouge de ' + m.nom + '&nbsp;: <b>' + (m.n > 0 ? '+' : m.n < 0 ? '−' : '') + Math.abs(m.n) + '</b>'; });
      bs.innerHTML = 'Flux ' + (sgn > 0 ? 'croissant' : 'décroissant') + ' (inverser)';
    }
    maj();
    D.observer(S.wrap, function () { if (S.mesurer()) dessiner(); });
    D.observer(P.wrap, function () { if (P.mesurer()) dessiner(); });
    dessiner(); D.enregistrer(self);
  }

  function init() {
    [].forEach.call(document.querySelectorAll('.vm-fig'), function (h) { if (!h.getAttribute('data-ok')) { h.setAttribute('data-ok', '1'); Voltmetre(h); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
