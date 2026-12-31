/* Force de Coriolis (physique/meca/coriolis) : les figures à plat. À charger après dynsys.js et tqc/commun.js.
   Les figures en 3D sont dans coriolis3d.js. Conteneurs remplis par ce script :
     co-aplati    palet posé sur une Terre plus ou moins aplatie
     co-virage    palet lancé vers l'est ou l'ouest : force centrifuge contre inclinaison du sol
     co-pole      palet lancé vers le nord ou le sud, vu du dessus du pôle
     co-carte     carte météo : isobares, vent, équilibre des forces au point choisi
     co-troyens   troyens autour de L4 et L5 */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC;
  if (!D || !T) return;
  var TAU = 2 * Math.PI, RAD = Math.PI / 180, nf = D.nf;
  var COR = '#7A4FC0', CEN = '#C08F00', GRA = '#0B4F7C', SOL = '#64748B', VIT = '#D6335A', PRE = '#D9660F';
  var police = '';
  function txt(g, s, x, y, c, t, halo, a) {
    if (!police) police = getComputedStyle(document.body).fontFamily || 'sans-serif';
    g.save(); g.font = 'bold ' + (t || 14) + 'px ' + police; g.textAlign = a || 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    var l = g.measureText(s).width, bord = g.canvas.clientWidth - 4; if (a === 'left' && x + l > bord) x = bord - l;      // jamais hors du cadre
    g.lineWidth = 4; g.strokeStyle = halo || '#fff'; g.strokeText(s, x, y); g.fillStyle = c; g.fillText(s, x, y); g.restore();
  }
  function fl(g, x1, y1, x2, y2, c, e, t) {
    var L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return;
    e = e || 3; t = Math.min(t || 11, L * 0.7); var ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    g.strokeStyle = g.fillStyle = c; g.lineWidth = e; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2 - ux * t * 0.8, y2 - uy * t * 0.8); g.stroke(); g.lineCap = 'butt';
    g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - ux * t - uy * t * 0.5, y2 - uy * t + ux * t * 0.5); g.lineTo(x2 - ux * t + uy * t * 0.5, y2 - uy * t - ux * t * 0.5); g.closePath(); g.fill();
  }
  function lecture(host, noms) {
    var b = D.el('div', 'ca-lect'), vs = noms.map(function (n) { var d = D.el('div', '', '<span class="k">' + n + '</span><span class="v"></span>'); b.appendChild(d); return d.lastChild; });
    host.appendChild(b); return function (l) { l.forEach(function (x, i) { if (vs[i].innerHTML !== x) vs[i].innerHTML = x; }); };
  }

  /* ---------------------------------------------------------------- la Terre aplatie */
  function aplati(host) {
    var S = T.cadre(host, 0.86, [-1.25, 1.85, -1.2, 1.466], 'Coupe de la Terre : gravitation, force centrifuge et force du sol sur un palet, selon l\'aplatissement.', 560);
    var A0 = 0.72, q = 0, be = 48 * RAD, vb = 0, fin = 0;       // q : part de l'aplatissement d'équilibre ; be : angle excentrique
    function forme() { var e = 1 - 0.2 * q, a = Math.pow(e, -1 / 3); return [a, a * e]; }
    var cEq = A0 * (1 - 0.64);                                  // force centrifuge par unité de distance à l'axe : équilibre exact pour b/a = 0,8
    function forces(b) {
      var f = forme(), x = f[0] * Math.cos(b), y = f[1] * Math.sin(b), r = Math.hypot(x, y), n = [x / (f[0] * f[0]), y / (f[1] * f[1])], N = Math.hypot(n[0], n[1]);
      n = [n[0] / N, n[1] / N]; var G = [-A0 * x / r, -A0 * y / r], C = [cEq / r * x, 0], P = [G[0] + C[0], G[1]], pn = P[0] * n[0] + P[1] * n[1];
      return { x: x, y: y, n: n, G: G, C: C, R: [-pn * n[0], -pn * n[1]], T: [P[0] - pn * n[0], P[1] - pn * n[1]] };
    }
    function dessin() {
      T.effacer(S); var g = S.ctx, f = forme(), X = S.px, Y = S.py, k = X(1) - X(0), d = g.createRadialGradient(X(-0.35), Y(0.4), 0.1 * k, X(0), Y(0), 1.15 * k);
      d.addColorStop(0, '#D8EBF8'); d.addColorStop(0.7, '#9CC7E4'); d.addColorStop(1, '#6FA6CC');
      g.fillStyle = d; g.beginPath(); g.ellipse(X(0), Y(0), f[0] * k, f[1] * k, 0, 0, TAU); g.fill();
      g.setLineDash([5, 5]); g.strokeStyle = '#8794A8'; g.lineWidth = 1.2; g.beginPath(); g.arc(X(0), Y(0), k, 0, TAU); g.stroke(); g.setLineDash([]);
      T.trait(S, 0, -1.14, 0, 1.2, '#475569', 1.5, [9, 4, 2, 4]); T.trait(S, -f[0], 0, f[0], 0, 'rgba(71,85,105,0.45)', 1, [4, 4]);
      txt(g, 'axe', X(0) - 20, Y(1.19), '#475569', 13); txt(g, 'équateur', X(-0.62), Y(0) - 11, '#475569', 13, 'rgba(180,212,234,0.8)');
      [15, 32, 64, 80, -15, -32, -48, -64].forEach(function (a) { var F = forces(a * RAD); g.globalAlpha = 0.5; fl(g, X(F.x), Y(F.y), X(F.x + F.C[0]), Y(F.y), CEN, 2, 7); g.globalAlpha = 1; });
      var F = forces(be), x = X(F.x), y = Y(F.y); function v(V, c, e) { fl(g, x, y, X(F.x + V[0]), Y(F.y + V[1]), c, e, 11); }
      v(F.G, GRA, 3.2); v(F.R, SOL, 3.2); v(F.C, CEN, 3.2);
      var tl = Math.hypot(F.T[0], F.T[1]); if (tl > 0.012) { v([F.T[0] * 1.6, F.T[1] * 1.6], VIT, 4); }
      g.fillStyle = '#2B2F6B'; g.beginPath(); g.arc(x, y, 7, 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke();
      txt(g, 'gravitation', X(F.x + F.G[0]) - 6, Y(F.y + F.G[1]) + (F.G[1] < -0.12 ? 15 : -14), GRA, 13, 'rgba(200,225,241,0.9)');
      txt(g, 'sol', X(F.x + F.R[0]) + 4, Y(F.y + F.R[1]) - 11, SOL, 13);
      txt(g, 'centrifuge', X(F.x + F.C[0]) + 6, y, '#8A6700', 13, '#fff', 'left');
      if (tl > 0.03) txt(g, 'non compensée', X(F.x + F.T[0] * 1.6) + 8, Y(F.y + F.T[1] * 1.6) + 9, VIT, 13, '#fff', 'left');
      lire([nf(21.4 * q, 0) + '&nbsp;km', nf(16.9 * (1 - q), 1) + '&nbsp;mm/s²', nf(110 * (1 - q), 0) + '&nbsp;km']);
    }
    function reposer() { be = 48 * RAD; vb = 0; fin = 0; dessin(); }
    var lire = lecture(host, ['bourrelet de l\'équateur', 'accélération à 46°', 'glissade en une heure']), ctl = T.commandes(host), gr = T.grille(ctl), box = T.boutons(ctl);
    D.slider(gr, 'aplatissement, comparé au réel', 0, 100, 5, 0, function (v) { return v + ' %'; }, function (v) { q = v / 100; if (be < 0.06) be = 48 * RAD; vb = 0; dessin(); });
    var an = T.animer(host, function (dt) {
      var F = forces(be), f = forme(), tx = -f[0] * Math.sin(be), ty = f[1] * Math.cos(be), L = Math.hypot(tx, ty), a = (F.T[0] * tx + F.T[1] * ty) / L;
      if (Math.abs(a) < 1e-4 && Math.abs(vb) < 1e-3) return;
      if (be < 0.02) { if ((fin += dt) > 1.5) reposer(); return; }
      vb += a * dt * 1.3; be = Math.max(0.01, be + vb * dt / L); dessin();
    }, box);
    D.bouton(box, '↺ Reposer le palet', function () { reposer(); an.marche(true); });
    T.suivre(S, dessin); dessin();
  }

  /* ---------------------------------------------------------------- le virage réglé pour une seule vitesse */
  function virage(host) {
    var S = T.cadre(host, 0.66, [-0.42, 1.98, -0.24, 1.344], 'Coupe de la Terre : le long du sol, la force centrifuge d\'un palet en mouvement s\'oppose à l\'inclinaison du sol.', 600);
    var a = Math.pow(0.8, -1 / 3), b = 0.8 * a, be = 48 * RAD, v = 50, D0 = 4410, SOLV = 321.6, SIN = Math.sin(46.2 * RAD), ECH = 0.027;      // D0 : km jusqu'à l'axe ; ECH : longueur par mm/s²
    function poussee(u) { return u * u / D0 * SIN; }             // m²/s² par km : des mm/s²
    var P0 = poussee(SOLV);
    function dessin() {
      T.effacer(S); var g = S.ctx, X = S.px, Y = S.py, k = X(1) - X(0), d = g.createRadialGradient(X(-0.35), Y(0.4), 0.1 * k, X(0), Y(0), 1.15 * k);
      d.addColorStop(0, '#D8EBF8'); d.addColorStop(0.7, '#9CC7E4'); d.addColorStop(1, '#6FA6CC');
      g.fillStyle = d; g.beginPath(); g.ellipse(X(0), Y(0), a * k, b * k, 0, 0, TAU); g.fill();
      g.save(); g.globalCompositeOperation = 'destination-out';                         // la coupe s'estompe vers la gauche et vers le bas
      [[X(-0.42), 0, X(-0.1), 0], [0, Y(-0.24), 0, Y(-0.04)]].forEach(function (q) { var e = g.createLinearGradient(q[0], q[1], q[2], q[3]); e.addColorStop(0, '#000'); e.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = e; g.fillRect(0, 0, S.W, S.H); });
      g.restore();
      T.trait(S, 0, -0.3, 0, 1.22, '#475569', 1.5, [9, 4, 2, 4]); T.trait(S, -0.5, 0, a, 0, 'rgba(71,85,105,0.45)', 1, [4, 4]);
      txt(g, 'axe', X(0), Y(1.285), '#475569', 13); txt(g, 'équateur', X(0.62), Y(0) - 11, '#475569', 13, 'rgba(180,212,234,0.8)');
      var x = a * Math.cos(be), y = b * Math.sin(be), nx = x / a / a, ny = y / b / b, N = Math.hypot(nx, ny); nx /= N; ny /= N;
      var tx = ny, ty = -nx, P = poussee(SOLV + v), h = 0.075, o = [x + nx * h, y + ny * h];                                                  // t : le long du sol, vers l'équateur
      T.trait(S, 0, y, x, y, 'rgba(71,85,105,0.7)', 1.2, [3, 4]); txt(g, S.W < 450 ? 'rayon' : 'rayon du virage', X(x / 2), Y(y) - 11, '#475569', 13, 'rgba(190,218,238,0.8)');
      T.trait(S, x - tx * 0.5, y - ty * 0.5, x + tx * 1.05, y + ty * 1.05, '#94A3B8', 1.4);
      function f(L, c, e, dec) { var q = [o[0] + nx * dec, o[1] + ny * dec]; fl(g, X(q[0]), Y(q[1]), X(q[0] + tx * L), Y(q[1] + ty * L), c, e, 12); return [q[0] + tx * L, q[1] + ty * L]; }
      var eS = f(-P0 * ECH, GRA, 4, 0), eC = f(P * ECH, CEN, 4, 0), m = [o[0] + tx * P0 * ECH, o[1] + ty * P0 * ECH];
      T.trait(S, m[0] - nx * 0.06, m[1] - ny * 0.06, m[0] + nx * 0.07, m[1] + ny * 0.07, '#475569', 1.8, [3, 3]);
      var R = P - P0; if (Math.abs(R) > 0.3) { var eR = f(R * ECH, COR, 5, 0.15); txt(g, 'reste', X(eR[0] + nx * 0.03 + tx * 0.03 * Math.sign(R)) + 8, Y(eR[1] + ny * 0.03) - 9, COR, 14, '#fff', 'left'); }
      g.fillStyle = '#2B2F6B'; g.beginPath(); g.arc(X(o[0]), Y(o[1]), 7, 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke();
      txt(g, 'inclinaison du sol', X(eS[0]) + 2, Y(eS[1]) - 14, GRA, 13);
      txt(g, 'centrifuge', X(eC[0] + tx * 0.03) + 8, Y(eC[1] + ty * 0.03) + 4, '#8A6700', 13, '#fff', 'left');
      lire([nf(SOLV + v, 0) + '&nbsp;m/s', nf(P, 1) + '&nbsp;mm/s²', nf(P0, 1) + '&nbsp;mm/s²', (R > 0.05 ? '+' : '') + nf(R, 1).replace('-', '−') + '&nbsp;mm/s²']);
      var i = v > 0 ? TX[0] : v < 0 ? TX[1] : TX[2]; if (info.innerHTML !== i) info.innerHTML = i;
    }
    var TX = ['Le palet prend le virage <b>trop vite</b>&nbsp;: il est emporté vers l\'équateur, donc vers le <b>sud</b>.', 'Le palet prend le virage <b>trop lentement</b>&nbsp;: il glisse vers le pôle, donc vers le <b>nord</b>.', 'Immobile sur le sol, le palet prend le virage à la <b>bonne vitesse</b>&nbsp;: les deux poussées se compensent.'];
    var lire = lecture(host, ['vitesse autour de l\'axe', 'poussée centrifuge', 'inclinaison du sol', 'reste']), info = T.infos(host, TX), ctl = T.commandes(host), gr = T.grille(ctl);
    D.slider(gr, 'vitesse vers l\'est', -100, 100, 10, v, function (x) { return (x < 0 ? '−' : '') + Math.abs(x) + ' m/s'; }, function (x) { v = x; dessin(); });
    T.suivre(S, dessin); dessin();
  }

  /* ---------------------------------------------------------------- la Terre vue du dessus du pôle
     Longueurs en milliers de km. Le long du sol, la norme de la vitesse se conserve (la force centrifuge est compensée) ;
     le moment cinétique aussi, d'où la vitesse vers l'est par rapport au sol u = Ω (d0² − d²) / d. */
  function pole(host) {
    var etroit = host.clientWidth < 520, xm = etroit ? 3.42 : 4.6, S = T.cadre(host, 6.15 / (2 * xm), [-xm, xm, -5.75, 0.4], 'La Terre vue du dessus du pôle Nord : un palet lancé vers le nord prend de l\'avance sur le sol.', 640);
    var R = 6.371, OM = 7.292e-5, V = 400, DEMI = 36 * RAD, DMAX = R * Math.cos(27.5 * RAD), CLAIR = '#B79AE6', nord = true, espace = true, la, la0, d0, l1, l2, t, u, uh, hist, fin;
    function relancer() { la0 = la = (nord ? 35 : 57) * RAD; d0 = R * Math.cos(la); l1 = l2 = t = u = uh = fin = 0; hist = [[la, 0, 0]]; }
    function dist() { return R * Math.cos(la); }
    function avance(dt) {
      var d = dist(); u = OM * (d0 * d0 - d * d) / d * 1e6; uh = OM * (d0 - d) * 1e6;
      la += (nord ? 1 : -1) * Math.sqrt(Math.max(0, V * V - u * u)) / R / 1e6 * dt; l1 += u / d / 1e6 * dt; l2 += uh / d / 1e6 * dt; t += dt;
    }
    function arrive() { return nord ? la >= 57 * RAD : la <= 35 * RAD; }
    function ang(lon, tt) { return -Math.PI / 2 + (espace ? OM * tt - (nord ? 19 : 11) * RAD : 0) + lon; }
    function dessin() {
      T.effacer(S); var g = S.ctx, X = S.px, Y = S.py, k = X(1) - X(0), i, d = dist(), gr = g.createRadialGradient(X(0), Y(0), 0, X(0), Y(0), DMAX * k);
      function pt(D, a) { return [X(D * Math.cos(a)), Y(D * Math.sin(a))]; }
      function arc(D, a1, a2) { g.beginPath(); g.arc(X(0), Y(0), D * k, -a1, -a2, true); }
      gr.addColorStop(0, '#F3F9FD'); gr.addColorStop(0.6, '#CFE4F3'); gr.addColorStop(1, '#9CC7E4');
      g.save(); g.beginPath(); g.moveTo(X(0), Y(0)); g.arc(X(0), Y(0), DMAX * k, Math.PI / 2 + DEMI, Math.PI / 2 - DEMI, true); g.closePath(); g.fillStyle = gr; g.fill(); g.clip();
      g.strokeStyle = 'rgba(71,85,105,0.35)'; g.lineWidth = 1;
      for (i = 30; i <= 80; i += 10) { arc(R * Math.cos(i * RAD), 0, TAU - 1e-6); g.stroke(); }
      for (i = -90; i <= 90; i += 10) { var q = pt(DMAX, ang(i * RAD, t)); g.beginPath(); g.moveTo(X(0), Y(0)); g.lineTo(q[0], q[1]); g.stroke(); }
      q = pt(DMAX, ang(0, t)); g.strokeStyle = '#0B8F6A'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(X(0), Y(0)); g.lineTo(q[0], q[1]); g.stroke(); g.restore();
      for (i = 30; i <= 60; i += 10) { q = pt(R * Math.cos(i * RAD), -Math.PI / 2 + DEMI - 0.075); txt(g, i + '°', q[0], q[1], '#475569', 12, 'rgba(220,236,247,0.9)'); }
      function chemin(j, c, e, tirets) { g.beginPath(); hist.concat([[la, l1, l2, t]]).forEach(function (h, n) { var p = pt(R * Math.cos(h[0]), ang(h[j], h[3] || 0)); n ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); g.setLineDash(tirets || []); g.strokeStyle = c; g.lineWidth = e; g.stroke(); g.setLineDash([]); }
      chemin(2, CLAIR, 2, [5, 4]); chemin(1, '#2B2F6B', 2.5);
      var a0 = ang(0, t), a1 = ang(l1, t), a2 = ang(l2, t); g.lineWidth = 6;
      g.strokeStyle = CLAIR; arc(d, Math.min(a0, a2), Math.max(a0, a2)); g.stroke(); g.strokeStyle = COR; arc(d, Math.min(a2, a1), Math.max(a2, a1)); g.stroke();
      [[a0, '#0B8F6A', 6], [a2, CLAIR, 6], [a1, '#2B2F6B', 7]].forEach(function (z) { var p = pt(d, z[0]); g.fillStyle = z[1]; g.beginPath(); g.arc(p[0], p[1], z[2], 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke(); });
      g.fillStyle = '#475569'; g.beginPath(); g.arc(X(0), Y(0), 5, 0, TAU); g.fill(); txt(g, 'pôle Nord', X(0) + 12, Y(0) - 8, '#475569', 13, '#fff', 'left');
      var sol = OM * d * 1e6; lire([nf(sol, 0) + '&nbsp;m/s', nf(sol + uh, 0) + '&nbsp;m/s', nf(sol + u, 0) + '&nbsp;m/s']);
    }
    var lire = lecture(host, ['vitesse du sol', 'vitesse gardée du départ', 'vitesse du palet vers l\'est']);
    var leg = D.el('div', 'co-leg', '<span><i style="background:' + CLAIR + '"></i>écart dû au sol</span><span><i style="background:' + COR + '"></i>écart dû au palet</span>'); host.appendChild(leg);
    var TX = ['Vers le <b>nord</b>, le sol ralentit et le palet accélère&nbsp;: le palet prend de l\'avance, il dévie vers l\'<b>est</b>.', 'Vers le <b>sud</b>, le sol accélère et le palet ralentit&nbsp;: le palet prend du retard, il dévie vers l\'<b>ouest</b>.'];
    var info = T.infos(host, TX), ctl = T.commandes(host), b1 = T.boutons(ctl), b2 = T.boutons(ctl); info.innerHTML = TX[0]; relancer();
    T.choix(b1, [['N', 'Vers le nord'], ['S', 'Vers le sud']], 'N', function (x) { nord = x === 'N'; info.innerHTML = TX[nord ? 0 : 1]; relancer(); if (T.calme) while (!arrive()) avance(20); dessin(); });
    T.choix(b1, [['e', 'Vu de l\'espace'], ['s', 'Vu du sol']], 'e', function (x) { espace = x === 'e'; dessin(); });
    var an = T.animer(host, function (dt) {
      if (arrive()) { if ((fin += dt) > 3) relancer(); else return; }
      for (var i = 0, h = dt * 900 / 4; i < 4 && !arrive(); i++) avance(h);
      if (t - (hist[hist.length - 1][3] || 0) > 60) hist.push([la, l1, l2, t]);
      dessin();
    }, b2);
    D.bouton(b2, '↺ Relancer', function () { relancer(); an.marche(true); dessin(); });
    if (T.calme) while (!arrive()) avance(20);
    T.suivre(S, dessin); dessin();
  }

  /* ---------------------------------------------------------------- carte météo */
  function carte(host) {
    host.classList.add('ca-scene');
    var LX = 3200, S = T.cadre(host, function (w) { return w < 520 ? 0.86 : 0.6; }, [0, 1, 0, 1], 'Carte météo : une dépression, un anticyclone, les isobares et le vent.');
    var OM = 7.292e-5, RHO = 1.25, dp = 32, lat = 46, fr = 0, son = [0.5, 0.5], grains = [], fond = document.createElement('canvas'), iso = [], NG = 90;
    var N = window.innerWidth < 600 ? 420 : 900; for (var i = 0; i < N; i++) grains.push({ x: Math.random(), y: Math.random(), a: Math.random(), q: [] });
    function haut() { return S.H / S.W; }
    /* x, y dans [0, 1] × [0, H/W] ; pression en hPa */
    function P(x, y) {
      var h = haut(), a = (x - 0.28) / 0.17, b = (y - 0.56 * h) / 0.16, c = (x - 0.78) / 0.24, d = (y - 0.45 * h) / 0.21, e = a * 0.9 + b * 0.35, k = b - a * 0.25;
      return 1014 - 0.72 * dp * Math.exp(-(e * e + k * k)) + 0.36 * dp * Math.exp(-(c * c + d * d)) + 0.05 * dp * Math.sin(7 * x + 2) * Math.cos(6 * y);
    }
    function grad(x, y) { var e = 1e-3, m = LX * 1e3; return [(P(x + e, y) - P(x - e, y)) * 100 / (2 * e * m), (P(x, y + e) - P(x, y - e)) * 100 / (2 * e * m)]; }
    function vent(x, y) { var g = grad(x, y), f = 2 * OM * Math.sin(lat * RAD), k = fr * Math.abs(f), a = [-g[0] / RHO, -g[1] / RHO], d = k * k + f * f; return [(k * a[0] + f * a[1]) / d, (k * a[1] - f * a[0]) / d]; }
    var ECH = [[0, 38, 74, 138], [6, 47, 122, 168], [12, 62, 150, 112], [18, 172, 172, 72], [25, 206, 122, 66], [33, 184, 66, 118], [45, 132, 62, 160], [60, 236, 224, 246]];
    function teinte(v) { for (var i = 1; i < ECH.length; i++) if (v <= ECH[i][0]) { var a = ECH[i - 1], b = ECH[i], t = (v - a[0]) / (b[0] - a[0]); return [1, 2, 3].map(function (j) { return a[j] + (b[j] - a[j]) * t; }); } return ECH[ECH.length - 1].slice(1); }
    function preparer() {
      var h = haut(), ny = Math.round(NG * h), x, y, im, g; fond.width = NG; fond.height = ny; g = fond.getContext('2d'); im = g.createImageData(NG, ny);
      for (y = 0; y < ny; y++) for (x = 0; x < NG; x++) { var v = vent((x + 0.5) / NG, (ny - y - 0.5) / ny * h), c = teinte(Math.hypot(v[0], v[1])), i = 4 * (y * NG + x); im.data[i] = c[0]; im.data[i + 1] = c[1]; im.data[i + 2] = c[2]; im.data[i + 3] = 255; }
      g.putImageData(im, 0, 0);
      /* isobares tous les 4 hPa : segments par la méthode des carrés */
      iso = []; var n = 70, my = Math.round(n * h), V = []; for (y = 0; y <= my; y++) { V.push([]); for (x = 0; x <= n; x++) V[y].push(P(x / n, y / my * h)); }
      for (y = 0; y < my; y++) for (x = 0; x < n; x++) {
        var a = V[y][x], b = V[y][x + 1], c2 = V[y + 1][x + 1], d = V[y + 1][x], mn = Math.min(a, b, c2, d), mx = Math.max(a, b, c2, d);
        for (var L = Math.ceil(mn / 4) * 4; L <= mx; L += 4) {
          var p = []; function co(u, w, x1, y1, x2, y2) { if ((u < L) !== (w < L)) { var t = (L - u) / (w - u); p.push([(x + x1 + (x2 - x1) * t) / n, (y + y1 + (y2 - y1) * t) / my * h]); } }
          co(a, b, 0, 0, 1, 0); co(b, c2, 1, 0, 1, 1); co(c2, d, 1, 1, 0, 1); co(d, a, 0, 1, 0, 0); for (var s = 0; s + 1 < p.length; s += 2) iso.push([p[s], p[s + 1], L]);
        }
      }
    }
    function dessin() {
      var g = S.ctx, W = S.W, H = S.H, h = haut(), Y = function (y) { return H - y * W; };
      g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(fond, 0, 0, W, H);
      g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 1.1;
      grains.forEach(function (q) { if (q.q.length < 2) return; g.globalAlpha = Math.min(1, 4 * q.a, 4 * (1 - q.a)) * 0.8; g.beginPath(); q.q.forEach(function (p, i) { if (i) g.lineTo(p[0] * W, Y(p[1])); else g.moveTo(p[0] * W, Y(p[1])); }); g.stroke(); });
      g.globalAlpha = 1; g.strokeStyle = 'rgba(12,20,44,0.75)'; g.lineWidth = 1.3; g.beginPath(); iso.forEach(function (s) { g.moveTo(s[0][0] * W, Y(s[0][1])); g.lineTo(s[1][0] * W, Y(s[1][1])); }); g.stroke();
      var ha = 'rgba(12,20,44,0.8)'; txt(g, 'D', 0.28 * W, Y(0.56 * h), '#fff', 26, ha); txt(g, 'A', 0.78 * W, Y(0.45 * h), '#fff', 26, ha);
      var x = son[0], y = son[1] * h, gr = grad(x, y), v = vent(x, y), G = Math.hypot(gr[0], gr[1]) || 1e-9, V = Math.hypot(v[0], v[1]), cx = x * W, cy = Y(y), e = Math.min(90, W * 0.19) / 0.0032;
      var cap = Math.min(e, Math.min(96, W * 0.22) / G), f = 2 * OM * Math.sin(lat * RAD) * RHO, cv = Math.min(96, W * 0.22) * Math.min(1, V / 28) / (V || 1);
      fl(g, cx, cy, cx - gr[0] * cap, cy + gr[1] * cap, '#FFB04D', 4, 13); fl(g, cx, cy, cx + f * v[1] * cap, cy + f * v[0] * cap, '#D3B8FF', 4, 13); fl(g, cx, cy, cx + v[0] * cv, cy - v[1] * cv, '#FF7D9D', 4, 13);
      g.fillStyle = '#fff'; g.beginPath(); g.arc(cx, cy, 5.5, 0, TAU); g.fill();
      lire([nf(800 / G / 1e3, 0) + '&nbsp;km', nf(V, 0) + '&nbsp;m/s', nf(V * 3.6, 0) + '&nbsp;km/h']);
    }
    function pas(dt) {
      var h = haut(), k = dt * 7000 / (LX * 1e3);                  // 1 s d'écran : environ 2 h de vent
      grains.forEach(function (q) {
        q.a += dt * 0.28; if (q.a > 1 || q.x < -0.02 || q.x > 1.02 || q.y < -0.02 || q.y > h + 0.02) { q.x = Math.random(); q.y = Math.random() * h; q.a = 0; q.q = []; }
        var v = vent(q.x, q.y); q.x += v[0] * k; q.y += v[1] * k; q.q.push([q.x, q.y]); if (q.q.length > 14) q.q.shift();
      }); dessin();
    }
    host.appendChild(D.el('p', 'co-leg', '<span><i style="background:#F09A2E"></i>pression</span><span><i style="background:#9B7BE0"></i>Coriolis</span><span><i style="background:#F05C80"></i>vent</span>'));
    var lire = lecture(host, ['distance pour 8&nbsp;hPa', 'vent au point choisi', 'soit']), ctl = T.commandes(host), gr = T.grille(ctl), b1 = T.boutons(ctl), b2 = T.boutons(ctl);
    D.slider(gr, 'écart de pression', 8, 60, 2, dp, function (v) { return v + ' hPa'; }, function (v) { dp = v; preparer(); dessin(); });
    D.slider(gr, 'latitude', 25, 75, 1, lat, function (v) { return v + '° N'; }, function (v) { lat = v; preparer(); dessin(); });
    T.choix(b1, [[0, 'En altitude'], [0.27, 'Sur la mer'], [0.7, 'Sur la terre']], fr, function (v) { fr = v; preparer(); dessin(); });
    T.glisser(S, function (x, y) { son = [x, y]; dessin(); }, function (x, y) { son = [D.clamp(x, 0.02, 0.98), D.clamp(y, 0.02, 0.98)]; dessin(); });
    T.animer(host, pas, b2); T.suivre(S, function () { preparer(); dessin(); }); preparer(); for (i = 0; i < 90; i++) pas(1 / 60);
  }

  /* ---------------------------------------------------------------- troyens */
  function troyens(host) {
    host.classList.add('ca-scene');
    var S = T.cadre(host, 0.86, [-1.62, 1.62, -1.393, 1.393], 'Deux astres en orbite et deux nuages de satellites qui oscillent autour de L4 et L5.');
    var q = 1047, mu, tourne = false, P = [], t = 0, NB = 80, suivi = [], cache = null;
    function lacher() {
      mu = 1 / (1 + q); P = []; t = 0; suivi = []; cache = null;
      for (var i = 0; i < 2 * NB; i++) { var s = i < NB ? 1 : -1, a = s * (44 + 44 * Math.random()) * RAD, r = 1 + (Math.random() - 0.5) * 0.35 * Math.sqrt(mu); if (i % NB === 0) { a = s * 42 * RAD; r = 1; } P.push([r * Math.cos(a) - mu, r * Math.sin(a), 0, 0, true, s]); }
    }
    function ax(x, y, vx, vy) { var a = (1 - mu) / Math.pow((x + mu) * (x + mu) + y * y, 1.5), b = mu / Math.pow((x - 1 + mu) * (x - 1 + mu) + y * y + 1e-6, 1.5); return [x - a * (x + mu) - b * (x - 1 + mu) + 2 * vy, y - (a + b) * y - 2 * vx]; }
    function rk(p, h) {
      var x = p[0], y = p[1], u = p[2], v = p[3], a = ax(x, y, u, v), u2 = u + h / 2 * a[0], v2 = v + h / 2 * a[1], b = ax(x + h / 2 * u, y + h / 2 * v, u2, v2), u3 = u + h / 2 * b[0], v3 = v + h / 2 * b[1], c = ax(x + h / 2 * u2, y + h / 2 * v2, u3, v3), u4 = u + h * c[0], v4 = v + h * c[1], d = ax(x + h * u3, y + h * v3, u4, v4);
      p[0] = x + h / 6 * (u + 2 * u2 + 2 * u3 + u4); p[1] = y + h / 6 * (v + 2 * v2 + 2 * v3 + v4); p[2] = u + h / 6 * (a[0] + 2 * b[0] + 2 * c[0] + d[0]); p[3] = v + h / 6 * (a[1] + 2 * b[1] + 2 * c[1] + d[1]);
      var r = Math.hypot(p[0], p[1]); if (r > 2.4 || r < 0.12 || Math.hypot(p[0] - 1 + mu, p[1]) < 0.012) p[4] = false;
    }
    /* ciel et halo du potentiel, calculés une fois par taille et par rapport de masses */
    function fond() {
      var c = document.createElement('canvas'), n = 240, m = Math.round(n * S.H / S.W), g, im, x, y; c.width = n; c.height = m; g = c.getContext('2d'); im = g.createImageData(n, m);
      function phi(X, Y) { return -(1 - mu) / (Math.hypot(X + mu, Y) + 1e-3) - mu / (Math.hypot(X - 1 + mu, Y) + 1e-3) - (X * X + Y * Y) / 2; }
      var top = phi(0.5 - mu, Math.sqrt(3) / 2), ech = 1.05 * mu;
      for (y = 0; y < m; y++) for (x = 0; x < n; x++) { var X = S.r[0] + (x + 0.5) / n * (S.r[1] - S.r[0]), Yy = S.r[3] - (y + 0.5) / m * (S.r[3] - S.r[2]), d = (top - phi(X, Yy)) / ech, k = Math.max(0, 1 - d), i = 4 * (y * n + x); im.data[i] = 250; im.data[i + 1] = 214 - 60 * (1 - k); im.data[i + 2] = 90 + 80 * (1 - k); im.data[i + 3] = 105 * Math.pow(k, 0.8); }
      g.putImageData(im, 0, 0); return c;
    }
    var et = []; for (var i = 0; i < 130; i++) et.push([Math.random() * 2 - 1, Math.random() * 2 - 1, 0.4 + 0.8 * Math.random(), 0.2 + 0.6 * Math.random()]);
    function dessin() {
      var g = S.ctx, W = S.W, H = S.H, k = W / (S.r[1] - S.r[0]), a = tourne ? t : 0, c = Math.cos(a), s = Math.sin(a), d = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W * 0.75);
      function X(x, y) { return [W / 2 + k * (c * x - s * y), H / 2 - k * (s * x + c * y)]; }
      d.addColorStop(0, '#14264F'); d.addColorStop(1, '#070E22'); g.fillStyle = d; g.fillRect(0, 0, W, H);
      et.forEach(function (e) { var z = tourne ? 0 : -t, x = e[0] * W * 0.75, y = e[1] * W * 0.75, C = Math.cos(z), Z = Math.sin(z); g.globalAlpha = e[3]; g.fillStyle = '#fff'; g.beginPath(); g.arc(W / 2 + C * x - Z * y, H / 2 - Z * x - C * y, e[2], 0, TAU); g.fill(); }); g.globalAlpha = 1;
      if (!cache) cache = fond(); g.save(); g.translate(W / 2, H / 2); g.rotate(-a); g.drawImage(cache, -W / 2, -H / 2, W, H); g.restore();
      var o = X(-mu, 0), j = X(1 - mu, 0); g.strokeStyle = 'rgba(190,210,245,0.35)'; g.lineWidth = 1; g.beginPath(); g.arc(o[0], o[1], k, 0, TAU); g.stroke();
      if (!tourne) suivi.forEach(function (l, i) { g.strokeStyle = i ? 'rgba(255,200,130,0.85)' : 'rgba(150,240,200,0.85)'; g.lineWidth = 1.4; g.beginPath(); l.forEach(function (p, n) { var z = X(p[0], p[1]); if (n) g.lineTo(z[0], z[1]); else g.moveTo(z[0], z[1]); }); g.stroke(); });
      P.forEach(function (p) { if (!p[4]) return; var z = X(p[0], p[1]); g.fillStyle = p[5] > 0 ? '#8FF0C4' : '#FFC27A'; g.beginPath(); g.arc(z[0], z[1], 2, 0, TAU); g.fill(); });
      function astre(z, r, c1, c2) { var h = g.createRadialGradient(z[0], z[1], r * 0.6, z[0], z[1], r * 2.6); h.addColorStop(0, c2 + '99'); h.addColorStop(1, c2 + '00'); g.fillStyle = h; g.beginPath(); g.arc(z[0], z[1], r * 2.6, 0, TAU); g.fill(); h = g.createRadialGradient(z[0] - r * 0.3, z[1] - r * 0.3, r * 0.1, z[0], z[1], r); h.addColorStop(0, '#fff'); h.addColorStop(0.5, c1); h.addColorStop(1, c2); g.fillStyle = h; g.beginPath(); g.arc(z[0], z[1], r, 0, TAU); g.fill(); }
      astre(o, 0.1 * k, '#FFE9A8', '#F4B73A'); astre(j, k * Math.max(0.035, 0.1 * Math.cbrt(1 / q)), '#BFE6FF', '#5AA9E0');
      [[0.5 - mu, 0.866, 'L4'], [0.5 - mu, -0.866, 'L5']].forEach(function (l) { var z = X(l[0], l[1]), y = X(l[0] * 1.32, l[1] * 1.32); g.strokeStyle = '#fff'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(z[0] - 5, z[1]); g.lineTo(z[0] + 5, z[1]); g.moveTo(z[0], z[1] - 5); g.lineTo(z[0], z[1] + 5); g.stroke(); txt(g, l[2], y[0], y[1], '#fff', 15, '#0A1430'); });
      var reste = P.filter(function (p) { var r = Math.hypot(p[0] + mu, p[1]); return p[4] && p[5] * p[1] > -0.2 && r > 0.6 && r < 1.45; }).length, di = 1 - 27 * mu * (1 - mu);
      lire([nf(t / TAU, 1), Math.round(100 * reste / P.length) + '&nbsp;%', di > 0 ? nf(1 / Math.sqrt((1 - Math.sqrt(di)) / 2), 1) + '&nbsp;tours' : 'aucun']);
    }
    function pas(dt) {
      var H = dt * TAU / 2.6, n = Math.max(1, Math.ceil(H / 0.012)); for (var k = 0; k < n; k++) P.forEach(function (p) { if (p[4]) rk(p, H / n); }); t += H;
      [0, NB].forEach(function (i, m) { suivi[m] = suivi[m] || []; if (P[i][4]) suivi[m].push([P[i][0], P[i][1]]); if (suivi[m].length > 1500) suivi[m].shift(); }); dessin();
    }
    var lire = lecture(host, ['tours écoulés', 'encore près de L4 ou L5', 'balancement prévu']), ctl = T.commandes(host), b1 = T.boutons(ctl), b2 = T.boutons(ctl), b3 = T.boutons(ctl);
    T.choix(b1, [[1047, 'Soleil et Jupiter'], [200, 'Rapport 200'], [81.3, 'Terre et Lune'], [15, 'Rapport 15']], q, function (v) { q = v; lacher(); dessin(); });
    T.choix(b2, [[false, 'Référentiel tournant'], [true, 'Vu des étoiles']], tourne, function (v) { tourne = v; dessin(); });
    var an = T.animer(host, pas, b3); D.bouton(b3, '↺ Relancer', function () { lacher(); an.marche(true); });
    T.suivre(S, function () { cache = null; dessin(); }); lacher(); dessin(); if (T.calme) for (i = 0; i < 300; i++) pas(1 / 60);
  }
  T.poser({ 'co-aplati': aplati, 'co-virage': virage, 'co-pole': pole, 'co-carte': carte, 'co-troyens': troyens });
})();
