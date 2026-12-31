/* La calcite vue à l'échelle de ses ions.
   Conteneur :  <div class="po-ions"></div>
   Nécessite dynsys.js et optique/commun.js.
   Structure réelle (groupe R-3c, a = 4,990 Å, c = 17,061 Å, oxygène en x = 0,2568). Le bloc dessiné est le rhomboèdre de
   clivage : du sel de cuisine (calcium aux sommets et au centre des faces, carbonate au milieu des arêtes et au centre)
   écrasé selon une grande diagonale, qui est l'axe optique. Ses arêtes font 6,43 Å et ses faces ont un angle de 101,9°.
   L'axe reste vertical à l'écran : la polarisation extraordinaire est donc toujours verticale, l'ordinaire horizontale. */
(function () {
  'use strict';
  var D = window.Dyn, O = window.Opt;
  if (!D || !O) return;
  var el = D.el, nf = D.nf, TAU = D.TAU, RAD = O.RAD, BL = O.BL, MA = O.MA, AX = '#0E7490';
  var NO = 1.658, NE = 1.486, FACE = 44.6;
  var RL = 5.762, HL = 2.8435, CO = 1.2814, HAUT = 1.5 * HL;      // en Å : rayon latéral et hauteur d'une arête, liaison C–O, demi-diagonale

  /* ------------------------------------------------ les ions */
  var ca = [], co3 = [], aretes = [], plans = [];
  function noeud(i, j, k) {             // coordonnées en demi-arêtes, origine au centre du bloc
    var x = 0, y = 0; [i, j, k].forEach(function (n, q) { x += n / 2 * RL * Math.cos((90 + 120 * q) * RAD); y += n / 2 * RL * Math.sin((90 + 120 * q) * RAD); });
    return [x, y, (i + j + k) / 2 * HL - HAUT];
  }
  (function () {
    var i, j, k, q;
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) for (k = 0; k < 3; k++) {
      var p = noeud(i, j, k), s = i + j + k;
      if (s % 2 === 0) ca.push(p);
      else {                            // d'une couche à la suivante, les triangles pointent à l'opposé
        var ox = []; for (q = 0; q < 3; q++) { var t = (180 * (s - 1) / 2 + 120 * q) * RAD; ox.push([p[0] + CO * Math.cos(t), p[1] + CO * Math.sin(t), p[2]]); }
        co3.push({ c: p, o: ox });
      }
    }
    [0, 2].forEach(function (u) { [0, 2].forEach(function (v) { aretes.push([noeud(0, u, v), noeud(2, u, v)], [noeud(u, 0, v), noeud(u, 2, v)], [noeud(u, v, 0), noeud(u, v, 2)]); }); });
    [1, 3, 5].forEach(function (s) {    // le plan de chaque couche de carbonates, limité au bloc
      var L = co3.filter(function (m) { return Math.abs(m.c[2] - (s / 2 * HL - HAUT)) < 1e-6 && Math.hypot(m.c[0], m.c[1]) > 0.1; }).map(function (m) { return m.c; });
      plans.push(L.sort(function (a, b) { return Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0]); }));
    });
  })();
  function indice(t) { var c = Math.cos(t * RAD), s = Math.sin(t * RAD); return 1 / Math.sqrt(c * c / (NO * NO) + s * s / (NE * NE)); }

  O.figure('po-ions', function (host) {
    var S = D.scene(host, function (w) { return w < 480 ? 1.3 : 0.63; }, null, [0, 1, 0, 1]), E = O.etiquettes(S);
    S.cv.setAttribute('role', 'img');
    S.cv.setAttribute('aria-label', 'Un bloc de calcite à l\'échelle des atomes : des ions calcium sphériques et des ions carbonate plats, triangulaires, tous perpendiculaires à l\'axe optique. On le fait tourner.');
    var P = { t: 78, a: 168 }, vol = 0;
    function dessiner() {
      var c = S.ctx, W = S.W, H = S.H, etroit = W < 480, cx = etroit ? W / 2 : W * 0.39, cy = etroit ? W * 0.5 : H / 2;
      var s = Math.min(etroit ? W * 0.49 : W * 0.37, cy - 4) / 6.85, e = (90 - P.t) * RAD, ca_ = Math.cos(P.a * RAD), sa = Math.sin(P.a * RAD), ce = Math.cos(e), se = Math.sin(e), L = [];
      function V(p) { var y = p[0] * sa + p[1] * ca_; return [cx + s * (p[0] * ca_ - p[1] * sa), cy - s * (p[2] * ce + y * se), p[2] * se - y * ce]; }   // la troisième coordonnée grandit vers nous
      function flou(z) { return D.clamp(0.72 + z / 22, 0.45, 1); }
      function boule(p, r, clair, base, bord) {
        var q = V(p); L.push({ z: q[2], f: function () {
          var R = r * s, g = c.createRadialGradient(q[0] - R * 0.35, q[1] - R * 0.4, R * 0.08, q[0], q[1], R);
          g.addColorStop(0, '#fff'); g.addColorStop(0.28, clair); g.addColorStop(1, base);
          c.beginPath(); c.arc(q[0], q[1], R, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.globalAlpha = flou(q[2]); c.fillStyle = g; c.fill(); c.strokeStyle = bord; c.lineWidth = 0.8; c.stroke(); c.globalAlpha = 1;
        } });
      }
      function ligne(p, q, n, col, ep) {  // découpée, pour passer derrière ou devant les ions
        for (var k = 0; k < n; k++) (function (u, v) {
          var A = V(p.map(function (x, i) { return x + (q[i] - x) * u; })), B = V(p.map(function (x, i) { return x + (q[i] - x) * v; }));
          L.push({ z: (A[2] + B[2]) / 2, f: function () { c.globalAlpha = flou(A[2]); c.strokeStyle = col; c.lineWidth = ep; c.lineCap = 'round'; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke(); c.globalAlpha = 1; } });
        })(k / n, (k + 1) / n);
      }
      c.clearRect(0, 0, W, H);
      plans.forEach(function (q) { c.beginPath(); q.forEach(function (p, i) { var v = V(p); if (i) c.lineTo(v[0], v[1]); else c.moveTo(v[0], v[1]); }); c.closePath(); c.fillStyle = 'rgba(14,116,144,.07)'; c.fill(); c.strokeStyle = 'rgba(14,116,144,.28)'; c.lineWidth = 1; c.setLineDash([4, 4]); c.stroke(); c.setLineDash([]); });
      aretes.forEach(function (q) { ligne(q[0], q[1], 12, 'rgba(14,116,144,.75)', 1.3); });
      var B = 6.5; ligne([0, 0, -B], [0, 0, B], 26, AX, 2.4);
      ca.forEach(function (p) { boule(p, 0.78, '#C3D3E0', '#6F8BA3', '#56708A'); });
      co3.forEach(function (m) {
        var C = V(m.c), T = m.o.map(V);
        L.push({ z: C[2] - 0.05, f: function () {
          c.globalAlpha = flou(C[2]); c.beginPath(); T.forEach(function (q, i) { if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); c.closePath(); c.fillStyle = 'rgba(217,83,60,.32)'; c.fill();
          c.strokeStyle = '#8C3A2B'; c.lineWidth = 0.16 * s; c.lineCap = 'round'; T.forEach(function (q) { c.beginPath(); c.moveTo(C[0], C[1]); c.lineTo(q[0], q[1]); c.stroke(); }); c.globalAlpha = 1;
        } });
        m.o.forEach(function (p) { boule(p, 0.46, '#F2A08F', '#C8452E', '#9B3321'); });
        boule(m.c, 0.3, '#7B8794', '#27313D', '#1B232C');
      });
      L.sort(function (a, b) { return a.z - b.z; }).forEach(function (q) { q.f(); });
      // les deux bouts de l'axe optique
      var h = V([0, 0, B]), b = V([0, 0, -B]), l = Math.hypot(h[0] - b[0], h[1] - b[1]);
      if (l > 3 * s) { O.fleche(c, h[0], h[1] + 9, h[0], h[1] - 2, AX, 2.4, 10); O.fleche(c, b[0], b[1] - 9, b[0], b[1] + 2, AX, 2.4, 10); }
      else { c.fillStyle = '#fff'; c.beginPath(); c.arc(h[0], h[1], 7, 0, TAU); c.fill(); c.strokeStyle = AX; c.lineWidth = 2; c.stroke(); c.fillStyle = AX; c.beginPath(); c.arc(h[0], h[1], 2.6, 0, TAU); c.fill(); }
      if (P.t > 70) E.pose('ax', h[0] + 11, h[1] + 5, 'axe optique', AX, { ax: 0, t: '0.85em' });
      else E.pose('ax', 2, 4, l > 3 * s ? '↕ axe<br>optique' : '⊙ axe<br>optique', AX, { ax: 0, ay: 0, t: '0.85em' });   // dans le coin, pour ne pas couvrir les ions
      // la croix des deux champs possibles, pour la lumière qui vient vers nous
      var gx = etroit ? W * 0.5 : W * 0.86, gy = etroit ? H - W * 0.145 : H * 0.5, G = etroit ? W * 0.115 : W * 0.085, n = indice(P.t), v = G * (1 - 0.6 * (NO - n) / (NO - NE));
      c.fillStyle = 'rgba(184,104,10,.10)'; c.strokeStyle = 'rgba(184,104,10,.55)'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(gx, gy, G, v, 0, 0, TAU); c.fill(); c.stroke();
      O.double(c, gx, gy, G, 0, BL, 2.6, 9); O.double(c, gx, gy, 0, v, MA, 2.6, 9);
      if (etroit) {
        E.pose('gv', gx, gy - G - 5, 'indice ' + nf(n, 3), MA, { ay: 1, t: '0.85em' }); E.pose('gh', gx + G + 8, gy, 'indice ' + nf(NO, 3), BL, { ax: 0, t: '0.85em' });
        E.pose('g', gx - G - 10, gy, 'pour un rayon<br>qui vient vers nous', '#475569', { ax: 1, t: '0.8em' }).style.textAlign = 'right';
      } else {
        E.pose('gv', gx, gy - G - 8, 'indice ' + nf(n, 3), MA, { ay: 1, t: '0.85em' }); E.pose('gh', gx, gy + G + 8, 'indice ' + nf(NO, 3), BL, { ay: 0, t: '0.85em' });
        E.pose('g', gx, gy - G - 42, 'pour un rayon<br>qui vient vers nous', '#475569', { ay: 1, t: '0.8em' }).style.textAlign = 'center';
      }
    }
    function dire() {
      var n = '<b>' + nf(indice(P.t), 3) + '</b>';
      info.innerHTML = P.t < 1.5 ? 'Les ions sont vus <b>de face</b>. Leur forme se répète tous les 120°&nbsp;: aucune direction du champ n\'est privilégiée, et il n\'y a qu\'un indice, 1,658.'
        : P.t > 88.5 ? 'Les ions sont vus <b>par la tranche</b>. Un champ horizontal est dans leur plan, un champ vertical lui est perpendiculaire&nbsp;: l\'écart des indices est maximal.'
        : Math.abs(P.t - FACE) < 1 ? 'Le rayon arrive droit sur une face du losange, et les ions sont vus <b>en biais</b>&nbsp;: c\'est le cristal posé sur la page. Les indices sont 1,658 et ' + n + '.'
        : 'Le rayon fait ' + Math.round(P.t) + '° avec l\'axe optique. Les indices sont 1,658 et ' + n + '.';
    }
    function maj(pres) { dire(); dessiner(); if (!pres) vues.set(''); }

    var leg = el('p', 'dyn-cap po-legende', [['#6F8BA3', 'calcium Ca<sup>2+</sup>'], ['#27313D', 'carbone'], ['#C8452E', 'oxygène']].map(function (q) { return '<span style="white-space:nowrap;margin:0 .6em"><span style="display:inline-block;width:.75em;height:.75em;border-radius:50%;background:' + q[0] + ';margin-right:.35em;vertical-align:-.05em"></span>' + q[1] + '</span>'; }).join(' '));
    leg.style.cssText = 'text-align:center;font-size:0.88em;margin:0.2em 0 0.5em';
    host.appendChild(leg);
    var g = O.grille(host), info = el('p', 'fig-val dyn-info');
    var st = D.slider(g, 'angle entre le rayon et l\'axe optique', 0, 90, 1, P.t, function (v) { return Math.round(v) + '°'; }, function (v) { vol++; P.t = v; maj(); });
    st.inp.parentNode.style.cssText = 'grid-column:1/-1;justify-self:center;width:min(100%,24rem)';
    var CIBLES = { cote: [90, 168], axe: [0, 180], face: [FACE, 180] };
    var vues = O.choix(g.parentNode, [['cote', 'De côté'], ['axe', 'Dans l\'axe'], ['face', 'Droit sur une face']], '', function (v) { aller(CIBLES[v]); });
    function aller(q) {                 // la vue tourne jusqu'à sa cible
      var t0 = performance.now(), T = P.t, A = P.a, dA = ((q[1] - A) % 360 + 540) % 360 - 180, moi = ++vol, calme = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      (function pas() {
        if (moi !== vol) return;
        var u = calme ? 1 : D.clamp((performance.now() - t0) / 900, 0, 1), w = u * u * (3 - 2 * u);
        P.t = T + (q[0] - T) * w; P.a = A + dA * w; st.set(P.t); maj(true);
        if (u < 1) requestAnimationFrame(pas);
      })();
    }
    host.appendChild(info);
    var g0 = null; S.cv.style.touchAction = 'pan-y'; S.cv.style.cursor = 'grab';
    S.cv.addEventListener('pointerdown', function (ev) { vol++; g0 = [ev.clientX, ev.clientY, P.a, P.t]; try { S.cv.setPointerCapture(ev.pointerId); } catch (x) { /* pointeur déjà relâché */ } S.cv.style.cursor = 'grabbing'; });
    S.cv.addEventListener('pointermove', function (ev) { if (!g0) return; P.a = g0[2] + (ev.clientX - g0[0]) * 360 / Math.max(S.W, 420); P.t = D.clamp(g0[3] - (ev.clientY - g0[1]) * 0.4, 0, 90); st.set(P.t); maj(); });
    ['pointerup', 'pointercancel'].forEach(function (n) { S.cv.addEventListener(n, function () { g0 = null; S.cv.style.cursor = 'grab'; }); });
    D.reserver(info, ['Le rayon arrive droit sur une face du losange, et les ions sont vus <b>en biais</b>&nbsp;: c\'est le cristal posé sur la page. Les indices sont 1,658 et 1,566.', 'Les ions sont vus <b>par la tranche</b>. Un champ horizontal est dans leur plan, un champ vertical lui est perpendiculaire&nbsp;: l\'écart des indices est maximal.']);
    D.observer(host, function () { if (S.mesurer()) dessiner(); });
    maj();
  });
})();
