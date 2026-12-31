/* Curiosités en mécanique terrestre (physique/meca/curiosites) : les figures à plat.
   À charger après dynsys.js, tqc/commun.js et meca/outils.js. Les figures en 3D sont dans curiosites3d.js.
   Conteneurs remplis par ce script :
     cu-bilan        énergie d'un satellite qui descend : la moitié en vitesse, la moitié en chaleur
     cu-rattrape     rendez-vous en orbite, dans le repère de la station (équations de Hill)
     cu-bourrelets   attraction de la Lune, moins l'attraction subie par le centre de la Terre
     cu-cone         astres de même taille apparente : la marée ne dépend que de la masse volumique
     cu-lune         bourrelet en avance (la Lune) ou en retard (Phobos) */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, M = window.Meca;
  if (!D || !T || !M) return;
  var TAU = 2 * Math.PI, RAD = Math.PI / 180, nf = D.nf, txt = M.txt, fl = M.fl, lecture = M.lecture;
  var ROSE = '#D6335A', BLEU = '#0B4F7C', OR = '#D9A400', ENC = '#334155', DOUX = '#64748B', VIOLET = '#7A4FC0';

  function signe(x, d) { return (x <= -0.05 ? '−' : x >= 0.05 ? '+' : '') + nf(Math.abs(x), d); }
  function disque(g, x, y, r, c1, c2, c3) {
    var d = g.createRadialGradient(x - 0.35 * r, y - 0.4 * r, 0.1 * r, x, y, r); d.addColorStop(0, c1); d.addColorStop(0.65, c2); d.addColorStop(1, c3);
    g.fillStyle = d; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
  }
  function terre(g, x, y, r) { disque(g, x, y, r, '#D8EBF8', '#8FBEDF', '#4F8DBB'); }
  function lune(g, x, y, r) { disque(g, x, y, r, '#F8FAFC', '#CBD5E1', '#8A97AA'); }
  function barre(g, x, y, l, h, c) { if (l < 0.5) return; g.fillStyle = c; g.beginPath(); if (g.roundRect) g.roundRect(x, y, l, h, Math.min(7, l / 2)); else g.rect(x, y, l, h); g.fill(); }

  /* ---------------------------------------------------------------- bilan d'énergie */
  function bilan(host) {
    var S = T.cadre(host, host.clientWidth < 480 ? 0.42 : 0.24, [0, 1, 0, 1], 'Énergie libérée par la descente : une moitié devient de la vitesse, l\'autre de la chaleur.', 620);
    var GM = 3.986e14, RT = 6.371e6, r0 = RT + 4e5, z = 250;
    function dessin() {
      T.effacer(S); var g = S.ctx, r = RT + z * 1e3, P = GM * (1 / r - 1 / r0) / 1e6, PM = GM * (1 / (RT + 1e5) - 1 / r0) / 1e6, L = (S.W - 8) * P / PM, h = S.H * 0.22, y1 = S.H * 0.22, y2 = S.H * 0.66;
      g.fillStyle = '#EEF2F7'; barre(g, 4, y1, S.W - 8, h, '#EEF2F7'); barre(g, 4, y2, S.W - 8, h, '#EEF2F7');
      barre(g, 4, y1, L, h, BLEU); barre(g, 4, y2, L / 2 - 1, h, ROSE); barre(g, 4 + L / 2 + 1, y2, L / 2 - 1, h, OR);
      txt(g, 'énergie de hauteur perdue', 6, y1 - 11, BLEU, 13, '#fff', 'left');
      txt(g, 'gagnée en vitesse', 6, y2 - 11, ROSE, 13, '#fff', 'left');
      txt(g, 'partie en chaleur', Math.max(4 + L / 2 + 3, 150), y2 - 11, '#8A6700', 13, '#fff', 'left');
      lire([nf(Math.sqrt(GM / r), 0) + '&nbsp;m/s', '+' + nf(Math.sqrt(GM / r) - Math.sqrt(GM / r0), 0) + '&nbsp;m/s', nf(P, 2) + '&nbsp;MJ', nf(P / 2, 2) + '&nbsp;MJ']);
    }
    var lire = lecture(host, ['vitesse', 'gain de vitesse', 'hauteur perdue', 'chaleur']), gr = T.grille(T.commandes(host));
    D.slider(gr, 'altitude atteinte', 100, 400, 10, z, function (v) { return v + ' km'; }, function (v) { z = v; dessin(); });
    T.suivre(S, dessin); dessin();
  }

  /* ---------------------------------------------------------------- rendez-vous : x vers l'avant, y vers le haut, en km */
  function rattrape(host) {
    var S = T.cadre(host, host.clientWidth < 480 ? 0.42 : 0.29, host.clientWidth < 480 ? [-33, 13, -11.5, 7.82] : [-36, 14, -9, 5.5], 'Rendez-vous en orbite, vu depuis la station : pour la rattraper, la capsule doit freiner.', 680);
    var TOUR = 92.4 * 60, n = TAU / TOUR, u = 0.6, t = 0, avance = false, arr = 0, sens = 1;     // sens : 1 vers l'avant
    function pos(s) { var v = sens * u / 1000; return [-10 + 4 * v / n * Math.sin(n * s) - 3 * v * s, 2 * v / n * (1 - Math.cos(n * s))]; }
    function dessin() {
      T.effacer(S); var g = S.ctx, X = S.px, Y = S.py, k = X(1) - X(0), p, s, etroit = S.W < 480;
      var R = 95 * k, yb = Y(S.r[2] + 3.4), cx = X((S.r[0] + S.r[1]) / 2), d = g.createLinearGradient(0, yb, 0, S.H);
      d.addColorStop(0, 'rgba(143,190,223,0.75)'); d.addColorStop(1, 'rgba(143,190,223,0.25)'); g.fillStyle = d; g.beginPath(); g.arc(cx, yb + R, R, 0, TAU); g.fill();
      txt(g, 'vers la Terre', cx, S.H - 11, BLEU, 12, 'rgba(220,236,247,0.9)');
      T.trait(S, S.r[0], 0, S.r[1], 0, '#94A3B8', 1.2, [5, 5]); fl(g, X(S.r[1] - 6), Y(S.r[3] - 1.6), X(S.r[1] - 0.6), Y(S.r[3] - 1.6), DOUX, 2, 9); txt(g, 'sens du mouvement', X(S.r[1] - 6.6), Y(S.r[3] - 1.6), DOUX, 12, '#fff', 'right');
      g.strokeStyle = 'rgba(214,51,90,0.3)'; g.lineWidth = 1.6; g.setLineDash([3, 4]); g.beginPath(); for (s = 0; s <= 1.5 * TOUR; s += 40) { p = pos(s); if (s) g.lineTo(X(p[0]), Y(p[1])); else g.moveTo(X(p[0]), Y(p[1])); if (atteint(s)) break; } g.stroke(); g.setLineDash([]);
      g.strokeStyle = ROSE; g.lineWidth = 2.6; g.beginPath(); for (s = 0; s <= t; s += 20) { p = pos(s); if (s) g.lineTo(X(p[0]), Y(p[1])); else g.moveTo(X(p[0]), Y(p[1])); } g.stroke();
      /* la station : deux panneaux et un corps */
      var a = X(0), b = Y(0); g.fillStyle = '#3B6EA8'; g.fillRect(a - 17, b - 4, 11, 8); g.fillRect(a + 6, b - 4, 11, 8); g.fillStyle = '#64748B'; g.fillRect(a - 7, b - 1, 14, 2); g.fillStyle = '#E2E8F0'; g.strokeStyle = '#475569'; g.lineWidth = 1.2; g.beginPath(); g.arc(a, b, 5.5, 0, TAU); g.fill(); g.stroke();
      txt(g, 'station', a, b - 17, ENC, 13);
      p = pos(t); a = X(p[0]); b = Y(p[1]);
      if (t < 260) { g.fillStyle = OR; g.beginPath(); g.moveTo(a - sens * 7, b - 4); g.lineTo(a - sens * 20, b); g.lineTo(a - sens * 7, b + 4); g.fill(); }
      g.fillStyle = ROSE; g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(a + 9, b); g.lineTo(a - 7, b - 6.5); g.lineTo(a - 7, b + 6.5); g.closePath(); g.fill(); g.stroke();
      if (Math.hypot(p[0], p[1]) > (etroit ? 6 : 3.6)) txt(g, 'capsule', a, b + (p[1] > 0.4 ? -17 : 18), ROSE, 13);
      lire([nf(t / 60, 0) + '&nbsp;min', signe(p[1], 1) + '&nbsp;km', nf(Math.abs(p[0]), 1) + '&nbsp;km ' + (p[0] > 0.05 ? 'devant' : 'derrière')]);
      var i = atteint(t) ? TX[2] : TX[sens > 0 ? 0 : 1]; if (info.innerHTML !== i) info.innerHTML = i;
    }
    function atteint(s) { if (sens > 0) return false; var p = pos(s); return s > 0.3 * TOUR && Math.hypot(p[0], p[1]) < 0.12; }
    var TX = ['Poussée vers l\'<b>avant</b>&nbsp;: la capsule monte, tourne moins vite et prend du <b>retard</b>.', 'Poussée vers l\'<b>arrière</b>&nbsp;: la capsule descend, tourne plus vite et prend de l\'<b>avance</b>.', 'La capsule est arrivée sur la <b>station</b>, au bout d\'un tour exactement.'];
    var lire = lecture(host, ['temps écoulé', 'hauteur relative', 'écart avec la station']), info = T.infos(host, TX), ctl = T.commandes(host), gr = T.grille(ctl), b1 = T.boutons(ctl), b2 = T.boutons(ctl);
    D.slider(gr, 'force de la pichenette', 0.2, 1, 0.1, u, function (v) { return nf(v, 1) + ' m/s'; }, function (v) { u = v; lancer(); });
    T.choix(b1, [[1, 'Accélérer vers la station'], [-1, 'Freiner']], 1, function (x) { sens = x; lancer(); });
    function lancer() { t = 0; arr = 0; if (T.calme) t = TOUR; dessin(); }
    var an = T.animer(host, function (dt) {
      if (atteint(t) || t >= 1.5 * TOUR || pos(t)[0] < S.r[0] + 1 || pos(t)[0] > S.r[1] - 1) { if ((arr += dt) > 4) lancer(); return; }
      for (var i = 0; i < 6 && !atteint(t); i++) t += dt * TOUR / 7 / 6;
      if (atteint(t)) t = TOUR;
      dessin();
    }, b2);
    D.bouton(b2, '↺ Relancer', function () { lancer(); an.marche(true); });
    T.suivre(S, dessin); lancer();
  }

  /* ---------------------------------------------------------------- pourquoi deux bourrelets */
  function bourrelets(host) {
    var S = T.cadre(host, host.clientWidth < 480 ? 0.6 : 0.52, host.clientWidth < 480 ? [-1.62, 3.75, -1.62, 1.604] : [-2.1, 4.1, -1.62, 1.604], 'Attraction de la Lune en différents points de la Terre, puis écart avec le centre.', 640);
    var DL = 3.2, s = 0;
    function tire(x, y) { var dx = DL - x, dy = -y, r = Math.hypot(dx, dy), f = DL * DL / r / r / r; return [dx * f, dy * f]; }
    function dessin() {
      T.effacer(S); var g = S.ctx, X = S.px, Y = S.py, k = X(1) - X(0), i, a, r;
      g.beginPath(); for (i = 0; i <= 120; i++) { a = i / 120 * TAU; r = 1.1 + s * 0.13 * (3 * Math.cos(a) * Math.cos(a) - 1) / 2 * 1.4; if (i) g.lineTo(X(r * Math.cos(a)), Y(r * Math.sin(a))); else g.moveTo(X(r), Y(0)); }
      g.fillStyle = 'rgba(79,150,214,0.38)'; g.fill(); g.strokeStyle = '#4F96D6'; g.lineWidth = 1.5; g.stroke();
      disque(g, X(0), Y(0), k * 0.98, '#F1E7D3', '#DCC9A3', '#BFA777');
      lune(g, X(DL), Y(0), k * 0.3); txt(g, 'Lune', X(DL), Y(-0.48), DOUX, 13);
      var c = tire(0, 0), q = 0.44 + 0.2 * s;
      for (i = 0; i < 12; i++) { a = i / 12 * TAU; var x = Math.cos(a) * 0.98, y = Math.sin(a) * 0.98, f = tire(x, y), vx = (f[0] - s * c[0]) * q, vy = (f[1] - s * c[1]) * q; fl(g, X(x), Y(y), X(x + vx), Y(y + vy), ROSE, 2.8, 10); g.fillStyle = ENC; g.beginPath(); g.arc(X(x), Y(y), 2.6, 0, TAU); g.fill(); }
      fl(g, X(0), Y(0), X(c[0] * (1 - s) * q), Y(0), BLEU, 3.4, 11); g.fillStyle = BLEU; g.beginPath(); g.arc(X(0), Y(0), 4, 0, TAU); g.fill(); txt(g, 'centre', X(0), Y(0) + 17, BLEU, 13, 'rgba(240,230,208,0.9)');
      var n = s < 0.02 ? TX[0] : s > 0.98 ? TX[2] : TX[1]; if (info.innerHTML !== n) info.innerHTML = n;
    }
    var TX = ['Tout est attiré vers la Lune, mais le côté proche l\'est <b>plus</b>, et le côté opposé l\'est <b>moins</b>.', 'On retire à chaque point l\'attraction subie par le <b>centre</b>, commune à toute la Terre qui tombe.', 'Ce qui reste <b>étire</b> la Terre des deux côtés, et la pince en haut et en bas&nbsp;: c\'est la force de marée.'];
    var info = T.infos(host, TX), gr = T.grille(T.commandes(host));
    D.slider(gr, 'part commune retirée', 0, 100, 1, 0, function (v) { return v + ' %'; }, function (v) { s = v / 100; dessin(); });
    T.suivre(S, dessin); dessin();
  }

  /* ---------------------------------------------------------------- même taille apparente */
  function cone(host) {
    var etroit = host.clientWidth < 480, S = T.cadre(host, etroit ? 0.6 : 0.4, etroit ? [-0.9, 10.6, -3.45, 3.45] : [-1, 11, -2.4, 2.4], 'Une boule qui s\'éloigne en gardant la même taille apparente : son attraction augmente, sa force de marée reste la même.', 660);
    var D0 = 2.1, TG = etroit ? 0.3 : 0.24, k = 1, ro = 3.34;
    function dessin() {
      T.effacer(S); var g = S.ctx, X = S.px, Y = S.py, u = X(1) - X(0), d = D0 * k, SN = Math.sin(Math.atan(TG)), r = d * SN, L = 10.4;
      var b = g.createLinearGradient(X(0), 0, X(L), 0); b.addColorStop(0, 'rgba(214,51,90,0.16)'); b.addColorStop(1, 'rgba(214,51,90,0.02)'); g.fillStyle = b; g.beginPath(); g.moveTo(X(0), Y(0)); g.lineTo(X(L), Y(L * TG)); g.lineTo(X(L), Y(-L * TG)); g.closePath(); g.fill();
      T.trait(S, 0, 0, L, L * TG, ROSE, 1.3, [6, 5]); T.trait(S, 0, 0, L, -L * TG, ROSE, 1.3, [6, 5]);
      terre(g, X(-0.42), Y(0), 0.42 * u); txt(g, 'Terre', X(-0.42) + (etroit ? 6 : 0), Y(-0.42) + 13, BLEU, 13);
      g.strokeStyle = '#94A3B8'; g.lineWidth = 1.2; g.setLineDash([4, 4]); g.beginPath(); g.arc(X(D0), Y(0), D0 * SN * u, 0, TAU); g.stroke(); g.setLineDash([]);
      if (ro > 2) lune(g, X(d), Y(0), r * u); else disque(g, X(d), Y(0), r * u, '#FFF6CF', '#FFD65C', '#F0A12B');
      var q = ro / 3.34; lire(['× ' + nf(k * k * k * q, k * k * k * q < 10 ? 1 : 0), '× ' + nf(k * q, 1), '× ' + nf(q, 2)]);
    }
    var lire = lecture(host, ['masse', 'attraction', 'force de marée']), ctl = T.commandes(host), gr = T.grille(ctl), b1 = T.boutons(ctl);
    D.slider(gr, 'distance, comparée à la Lune', 1, 4, 0.1, 1, function (v) { return '× ' + nf(v, 1); }, function (v) { k = v; dessin(); });
    T.choix(b1, [['l', 'Matière de la Lune : 3,3 g/cm³'], ['s', 'Matière du Soleil : 1,4 g/cm³']], 'l', function (x) { ro = x === 'l' ? 3.34 : 1.41; dessin(); });
    T.suivre(S, dessin); dessin();
  }

  /* ---------------------------------------------------------------- le bourrelet en avance ou en retard */
  function luneFig(host) {
    var S = T.cadre(host, host.clientWidth < 480 ? 0.92 : 0.62, host.clientWidth < 480 ? [-3.3, 3.3, -3.036, 3.036] : [-4.6, 4.6, -2.85, 2.854], 'Le bourrelet de marée, entraîné par la rotation de la planète, tire le satellite vers l\'avant ou le retient.', 620);
    var mars = false, th, ro, r, tr, fin;
    function lancer() { th = -0.5; ro = 0; r = mars ? 2.6 : 2.1; tr = []; fin = 0; if (T.calme) avance(1.5); dessin(); }
    function avance(dt) {                                       // la planète tourne plus vite que la Lune, moins vite que Phobos
      th += (mars ? 0.62 : 0.3) * Math.pow((mars ? 2.6 : 2.1) / r, 1.5) * dt; ro += (mars ? 0.2 : 1.5) * dt; r += (mars ? -0.02 : 0.018) * dt; tr.push([r * Math.cos(th), r * Math.sin(th)]);
    }
    function dessin() {
      T.effacer(S); var g = S.ctx, X = S.px, Y = S.py, k = X(1) - X(0), i, dec = (mars ? -24 : 24) * RAD, al = th + dec;
      g.strokeStyle = 'rgba(100,116,139,0.35)'; g.lineWidth = 1.2; g.setLineDash([4, 5]); g.beginPath(); g.arc(X(0), Y(0), (mars ? 2.6 : 2.1) * k, 0, TAU); g.stroke(); g.setLineDash([]);
      if (tr.length > 1) { g.strokeStyle = 'rgba(122,79,192,0.6)'; g.lineWidth = 2; g.beginPath(); tr.forEach(function (p, j) { if (j) g.lineTo(X(p[0]), Y(p[1])); else g.moveTo(X(p[0]), Y(p[1])); }); g.stroke(); }
      T.trait(S, 0, 0, r * Math.cos(th), r * Math.sin(th), '#94A3B8', 1.2, [3, 4]);
      T.trait(S, -1.5 * Math.cos(al), -1.5 * Math.sin(al), 1.5 * Math.cos(al), 1.5 * Math.sin(al), mars ? '#B4532A' : '#2F7FC2', 1.6, [3, 3]);
      g.save(); g.translate(X(0), Y(0)); g.rotate(-al); g.fillStyle = mars ? 'rgba(226,140,96,0.6)' : 'rgba(79,150,214,0.5)'; g.beginPath(); g.ellipse(0, 0, 1.22 * k, 0.93 * k, 0, 0, TAU); g.fill(); g.restore();
      if (mars) disque(g, X(0), Y(0), 0.9 * k, '#F6CDB2', '#D9835A', '#A44E2B'); else terre(g, X(0), Y(0), 0.9 * k);
      for (i = 0; i < 3; i++) { var a = ro + i * TAU / 3; g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 2; g.beginPath(); g.moveTo(X(0.3 * Math.cos(a)), Y(0.3 * Math.sin(a))); g.lineTo(X(0.82 * Math.cos(a)), Y(0.82 * Math.sin(a))); g.stroke(); }
      var x = r * Math.cos(th), y = r * Math.sin(th), s = mars ? -1 : 1, F = 0.75; lune(g, X(x), Y(y), (mars ? 0.13 : 0.24) * k);
      fl(g, X(x), Y(y), X(x - s * F * Math.sin(th)), Y(y + s * F * Math.cos(th)), ROSE, 3.6, 12);
      txt(g, mars ? 'Phobos' : 'Lune', X(x + 0.5 * Math.cos(th)), Y(y + 0.5 * Math.sin(th)), ENC, 13); txt(g, mars ? 'Mars' : 'Terre', X(0), Y(0), '#fff', 13, 'rgba(30,50,80,0.45)');
    }
    var TX = ['Le bourrelet est <b>en avance</b>&nbsp;: il tire la Lune vers l\'avant. Elle <b>s\'éloigne et ralentit</b>.', 'Le bourrelet est <b>en retard</b>&nbsp;: il retient Phobos. Elle <b>descend et accélère</b>.'];
    var info = T.infos(host, TX), ctl = T.commandes(host), b1 = T.boutons(ctl), b2 = T.boutons(ctl); info.innerHTML = TX[0];
    T.choix(b1, [['l', 'La Terre et la Lune'], ['p', 'Mars et Phobos']], 'l', function (x) { mars = x === 'p'; info.innerHTML = TX[mars ? 1 : 0]; lancer(); });
    var an = T.animer(host, function (dt) { if (mars ? r < 2.2 : r > 2.5) { if ((fin += dt) > 1.5) lancer(); return; } avance(dt); dessin(); }, b2);
    D.bouton(b2, '↺ Relancer', function () { lancer(); an.marche(true); });
    lancer(); T.suivre(S, dessin);
  }

  T.poser({ 'cu-bilan': bilan, 'cu-rattrape': rattrape, 'cu-bourrelets': bourrelets, 'cu-cone': cone, 'cu-lune': luneFig });
})();
