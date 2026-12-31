/* Relativité restreinte, le champ magnétique (physique/relatres/champ-magnetique). Nécessite outils.js.
   cm-condensateur, cm-charge, cm-fil, cm-direction, cm-biais, cm-fils
   Convention : fil horizontal, ions fixes, électrons vers la gauche à la vitesse u, donc courant vers la droite. c = 1. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn, R = window.Rel;
  if (!R) return;
  var C = T.C, nf = D.nf, TAU = D.TAU, gam = R.gam, POS = '#B3261E', NEG = '#0B4F7C';
  function b(x) { return '<b>' + x + '</b>'; }
  function signe(S, x, y, r, pos, a) {      // charge ponctuelle, r en pixels
    var g = S.ctx, X = S.px(x), Y = S.py(y), h = r * 0.55; g.save(); g.globalAlpha = a === undefined ? 1 : a; g.fillStyle = pos ? POS : NEG; g.beginPath(); g.arc(X, Y, r, 0, TAU); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = Math.max(1.4, r / 5); g.beginPath(); g.moveTo(X - h, Y); g.lineTo(X + h, Y); if (pos) { g.moveTo(X, Y - h); g.lineTo(X, Y + h); } g.stroke(); g.restore();
  }
  function mod(x, m) { return ((x % m) + m) % m; }
  function rangee(S, y, l, off, pos, r, x0, x1) { var x, n; for (n = Math.ceil((x0 - off) / l); (x = off + n * l) <= x1; n++) signe(S, x, y, r, pos); }

  /* ---------- un condensateur qui passe ---------- */
  function Condensateur(host) {
    var v = 0.8, q = 0, x = 0, S = R.cad(host, [-6, 6, -2.4, 2.4], 'Deux plaques chargées et les lignes de champ entre elles.', 540), info = T.infos(host, 'Les plaques sont <b>0,00</b> fois plus courtes, les charges plus serrées. Champ : <b>× 0,00</b>.'), ctl = T.commandes(host);
    function dessiner() {
      T.effacer(S); var g = gam(v), L = q ? 2.6 : 3.4 / g, H = 1.3, n = 9, k, r = Math.max(5, S.W * 0.014), X = mod(x + 6, 12) - 6;
      [X - 12, X, X + 12].forEach(function (c) {
        if (q === 0) { for (k = 0; k < n; k++) { var p = c - L + 2 * L * (k + 0.5) / n; T.fleche(S, p, H - 0.2, p, -H + 0.28, C.ocre, 1.8, 7); } T.trait(S, c - L, H, c + L, H, '#64748B', 5); T.trait(S, c - L, -H, c + L, -H, '#64748B', 5); for (k = 0; k < n; k++) { p = c - L + 2 * L * (k + 0.5) / n; signe(S, p, H, r, true); signe(S, p, -H, r, false); } }
        else { var e = L / g; for (k = 0; k < 7; k++) { p = -1.75 + 3.5 * (k + 0.5) / 7; T.fleche(S, c - e / 2 + 0.1, p, c + e / 2 - 0.12, p, C.ocre, 1.8, 7); } T.trait(S, c - e / 2, -1.75, c - e / 2, 1.75, '#64748B', 5); T.trait(S, c + e / 2, -1.75, c + e / 2, 1.75, '#64748B', 5); for (k = 0; k < 7; k++) { p = -1.75 + 3.5 * (k + 0.5) / 7; signe(S, c - e / 2, p, r, true); signe(S, c + e / 2, p, r, false); } }
      });
      if (v > 0.03) T.fleche(S, -1.1 * v, 2.12, 1.1 * v, 2.12, C.encre, 3, 9);
      info.innerHTML = q ? 'Les plaques sont ' + b(nf(g, 2)) + ' fois plus proches, mais aussi chargées. Champ : ' + b('inchangé') + '.' : 'Les plaques sont ' + b(nf(g, 2)) + ' fois plus courtes, les charges plus serrées. Champ : ' + b('× ' + nf(g, 2)) + '.';
    }
    var bs = T.boutons(ctl); T.choix(bs, [[0, 'Le long des plaques'], [1, 'À travers les plaques']], 0, function (y) { q = y; dessiner(); });
    D.slider(ctl, 'vitesse du condensateur', 0, 0.95, 0.01, v, R.txt, function (y) { v = y; dessiner(); });
    T.animer(host, function (dt) { x += 1.6 * v * dt; dessiner(); }, bs); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- le champ d'une charge en mouvement ---------- */
  function Charge(host) {
    var v = 0.8, x = 0, S = R.cad(host, [-5, 5, -3, 3], 'Lignes de champ d\'une charge : elles se resserrent autour du plan perpendiculaire au mouvement.', 480), info = T.infos(host, 'Sur les côtés, le champ est multiplié par <b>0,00</b>. Devant et derrière, par <b>0,00</b>.'), ctl = T.commandes(host);
    function dessiner() {
      T.effacer(S); var g = gam(v), k, a, X = mod(x + 7, 14) - 7; for (k = 0; k < 24; k++) { a = TAU * (k + 0.5) / 24; var cx = Math.cos(a) / g, cy = Math.sin(a), l = Math.hypot(cx, cy); cx /= l; cy /= l; T.trait(S, X + 0.3 * cx, 0.3 * cy, X + 11 * cx, 11 * cy, C.ocre, 1.7); T.fleche(S, X + 1.5 * cx, 1.5 * cy, X + 1.75 * cx, 1.75 * cy, C.ocre, 1.7, 7); }
      if (v > 0.03) T.fleche(S, X + 0.45, 0, X + 0.45 + 1.7 * v, 0, C.encre, 3, 10); signe(S, X, 0, S.W * 0.024, true);
      info.innerHTML = 'Sur les côtés, le champ est multiplié par ' + b(nf(g, 2)) + '. Devant et derrière, par ' + b(nf(1 - v * v, 2)) + '.';
    }
    D.slider(ctl, 'vitesse de la charge', 0, 0.97, 0.01, v, R.txt, function (y) { v = y; dessiner(); });
    T.animer(host, function (dt) { x += 1.5 * v * dt; dessiner(); }, T.boutons(ctl)); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- un fil neutre, sauf pour celui qui bouge ---------- */
  function Fil(host) {
    var U = 0.6, w = -0.6, q = 1, t = 0, S = R.cad(host, [-6, 6, -3.1, 1.5], 'Un fil parcouru par un courant et une charge d\'essai positive.', 600), info = T.infos(host, 'Espacement des ions : <b>0,00</b>. Espacement des électrons : <b>0,00</b>.<br>Pour la charge, le fil est <b>chargé positivement</b> : elle est <b>repoussée</b>.'), ctl = T.commandes(host), e1 = T.etq(S, 'ions', -5.9, 1.22, 's', POS), e2 = T.etq(S, 'électrons', -5.9, -0.95, 's', NEG), eF = T.etq(S, 'force', 0, 0, 's', C.vert);
    function dessiner() {
      T.effacer(S); var g = gam(w), li = q ? 1 / g : 1, le = q ? 1 / (g * (1 + U * w)) : 1, vi = q ? -w : 0, ve = q ? -(U + w) / (1 + U * w) : -U, r = Math.max(6, S.W * 0.0165), s = -g * U * w, X = q ? 0 : mod(2 * w * t + 6, 12) - 6, Y = -2;
      R.poly(S, [[-6, 0.72], [6, 0.72], [6, -0.55], [-6, -0.55]], '#F1E3D3', '#C9A27A', 1.5); rangee(S, 0.38, li, mod(2 * vi * t, li), true, r, -5.95, 5.95); rangee(S, -0.2, le, mod(2 * ve * t + 0.5, le), false, r, -5.95, 5.95);
      if (Math.abs(vi) > 0.02) T.fleche(S, 0, 1.12, 1.6 * vi, 1.12, POS, 2.6, 8); if (Math.abs(ve) > 0.02) T.fleche(S, 0, -0.85, 1.6 * ve, -0.85, NEG, 2.6, 8);
      if (!q && Math.abs(w) > 0.02) T.fleche(S, X, Y - 0.62, X + 1.6 * w, Y - 0.62, C.encre, 2.6, 8);
      var F = D.clamp(-s * (q ? 1 : 1 / g) * 2.1, -0.95, 0.95); if (Math.abs(F) > 0.03) T.fleche(S, X + 0.0, Y, X, Y + (F > 0 ? 0.3 + F : -0.3 + F * 0.75), C.vert, 4.5, 12); eF.pose(X + 0.45, Y + (F > 0 ? 0.55 : -0.62)); eF.voir(Math.abs(F) > 0.03); signe(S, X, Y, r * 1.45, true);
      e1.voir(true); e2.voir(true);
      info.innerHTML = 'Espacement des ions : ' + b(nf(li, 2)) + '. Espacement des électrons : ' + b(nf(le, 2)) + '.<br>' + (Math.abs(w) < 0.005 ? 'La charge est immobile : le fil est <b>neutre</b>, il ne se passe <b>rien</b>.' : q ? 'Pour la charge, le fil est <b>chargé ' + (s > 0 ? 'positivement' : 'négativement') + '</b> : elle est <b>' + (s > 0 ? 'repoussée' : 'attirée') + '</b>.' : 'Pour nous, le fil est <b>neutre</b>. Et pourtant la charge est <b>' + (s > 0 ? 'repoussée' : 'attirée') + '</b>.');
    }
    var bs = T.boutons(ctl); T.choix(bs, [[0, 'Vu par nous'], [1, 'Vu par la charge']], q, function (y) { q = y; dessiner(); });
    D.slider(ctl, 'vitesse de la charge', -0.8, 0.8, 0.01, w, function (y) { return (y < -0.004 ? '−' : '') + nf(Math.abs(y), 2) + ' c'; }, function (y) { w = y; dessiner(); });
    T.animer(host, function (dt) { t += 0.55 * dt; dessiner(); }, bs); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- la force tourne avec la vitesse ---------- */
  function Direction(host) {
    var a = 0, w = 1.5, S = R.cad(host, [-5, 5, -4.4, 1.3], 'Une charge sous un fil : la force est toujours à un quart de tour de la vitesse.', 500), info = T.infos(host, 'La charge s\'éloigne du fil : la force la pousse <b>vers la droite, le long du courant</b>.'), ctl = T.commandes(host), eV = T.etq(S, 'vitesse', 0, 0, null, C.encre), eF = T.etq(S, 'force', 0, 0, null, C.vert), Y = -1.9;
    T.etq(S, 'courant', -4.9, 1.05, 's', C.ocre);
    function dessiner() {
      T.effacer(S); var i, j, g = S.ctx, d = S.W * 0.008, vx = w * Math.cos(a), vy = w * Math.sin(a), n = mod(Math.round(a * 8 / TAU), 8);
      for (i = -4; i <= 4; i++) for (j = -4; j <= -1; j++) { var X = S.px(i * 1.1), Z = S.py(j * 0.95 - 0.1), o = d * (1.35 + 0.8 / Math.abs(j)); g.strokeStyle = 'rgba(107,79,160,' + (0.2 + 0.5 / Math.abs(j)) + ')'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(X - o, Z - o); g.lineTo(X + o, Z + o); g.moveTo(X + o, Z - o); g.lineTo(X - o, Z + o); g.stroke(); }
      R.poly(S, [[-5, 0.35], [5, 0.35], [5, -0.15], [-5, -0.15]], '#F1E3D3', '#C9A27A', 1.5); T.fleche(S, -3.2, 0.8, -1.2, 0.8, C.ocre, 3.4, 10); T.fleche(S, -0.8, 0.1, 0.8, 0.1, C.ocre, 3, 9);
      T.courbe(S, Array.from({ length: 41 }, function (_, k) { return w * Math.cos(k * TAU / 40); }), Array.from({ length: 41 }, function (_, k) { return Y + w * Math.sin(k * TAU / 40); }), '#CBD5E1', 1.2, [4, 4]);
      T.fleche(S, 0, Y, vx, Y + vy, C.encre, 4, 12); T.fleche(S, 0, Y, -vy * 0.85, Y + vx * 0.85, C.vert, 5, 13); signe(S, 0, Y, S.W * 0.022, true);
      eV.pose(vx * 1.38, Y + vy * 1.22); eF.pose(-vy * 0.75 - vx * 0.36, Y + vx * 0.75 - vy * 0.26);
      info.innerHTML = ['La charge suit le courant : elle est ' + b('attirée') + ' par le fil.', 'La charge avance en biais : la force reste à un quart de tour de sa vitesse.', 'La charge s\'approche du fil : la force la pousse ' + b('vers la gauche, le long du fil') + '.', 'La charge avance en biais : la force reste à un quart de tour de sa vitesse.', 'La charge remonte le courant : elle est ' + b('repoussée') + ' par le fil.', 'La charge avance en biais : la force reste à un quart de tour de sa vitesse.', 'La charge s\'éloigne du fil : la force la pousse ' + b('vers la droite, le long du fil') + '.', 'La charge avance en biais : la force reste à un quart de tour de sa vitesse.'][n];
    }
    var sl = D.slider(ctl, 'direction de la vitesse', 0, 360, 1, 0, function (x) { return nf(x, 0) + '°'; }, function (x) { a = x * TAU / 360; dessiner(); });
    function vers(X, Z) { a = mod(Math.atan2(Z - Y, X), TAU); sl.set(Math.round(a * 360 / TAU)); dessiner(); }
    T.glisser(S, function (X, Z) { vers(X, Z); }, vers); S.cv.style.touchAction = 'none'; dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- approcher du fil : le champ des électrons est de travers ---------- */
  function Biais(host) {
    var w = 0.5, U = 0.6, S = R.cad(host, [-5, 5, -3.9, 2.4], 'Vu par la charge, deux électrons symétriques du fil et leurs champs aplatis.', 520), info = T.infos(host, 'L\'électron de gauche tire <b>0,00</b> fois plus fort que celui de droite : la charge est poussée <b>vers la gauche</b>.'), ctl = T.commandes(host), Y = -2.6, A = 2.4, eF = T.etq(S, 'somme', 0, 0, 'e', C.vert), K = 8.5;
    function champ(dx, dy, vx, vy) { var r = Math.hypot(dx, dy), v2 = vx * vx + vy * vy, m = v2 > 0 ? (dx * vy - dy * vx) / r : 0; return (1 - v2) / Math.pow(1 - m * m, 1.5) / (r * r); }   // intensité du champ d'une charge en mouvement
    function dessiner() {
      T.effacer(S); var vx = -U * Math.sqrt(1 - w * w), vy = -w, k, a; R.poly(S, [[-5, 0.3], [5, 0.3], [5, -0.3], [-5, -0.3]], '#F1E3D3', '#C9A27A', 1.5);
      [-A, A].forEach(function (x) { var P = []; for (k = 0; k < 60; k++) { a = TAU * k / 60; var f = Math.min(2.4, 0.95 * champ(Math.cos(a), Math.sin(a), vx, vy)); P.push([x + f * Math.cos(a), f * Math.sin(a)]); } R.poly(S, P, 'rgba(11,79,124,.13)', 'rgba(11,79,124,.55)', 1.5); T.trait(S, x, 0, 0, Y, C.gris, 1.2, [4, 4]); T.fleche(S, x, 0, x + 1.5 * vx, 1.5 * vy, NEG, 3, 9); signe(S, x, 0, S.W * 0.02, false); });
      var fg = champ(A, Y, vx, vy) * K, fd = champ(-A, Y, vx, vy) * K, r = Math.hypot(A, Y), G = [-A / r * fg, -Y / r * fg], E = [A / r * fd, -Y / r * fd];
      T.fleche(S, 0, Y, G[0], Y + G[1], NEG, 3.4, 10); T.fleche(S, 0, Y, E[0], Y + E[1], NEG, 3.4, 10); var hx = (G[0] + E[0]) * 1.6; if (Math.abs(hx) > 0.06) T.fleche(S, 0, Y - 0.62, hx, Y - 0.62, C.vert, 5, 13); eF.pose(hx - 0.15, Y - 0.62); eF.voir(Math.abs(hx) > 0.06); signe(S, 0, Y, S.W * 0.026, true);
      info.innerHTML = w < 0.005 ? 'La charge est immobile. Les deux électrons tirent <b>autant</b> l\'un que l\'autre.' : 'L\'électron de gauche tire ' + b(nf(fg / fd, 2)) + ' fois plus fort que celui de droite : la charge est poussée ' + b('vers la gauche') + '.';
    }
    D.slider(ctl, 'vitesse d\'approche de la charge', 0, 0.7, 0.01, w, R.txt, function (y) { w = y; dessiner(); }); dessiner(); T.suivre(S, dessiner);
  }

  /* ---------- deux fils parallèles ---------- */
  function Fils(host) {
    var U = 0.6, m = 1, q = 1, t = 0, p = 0, S = R.cad(host, [-6, 6, -3, 3], 'Deux fils parallèles parcourus par des courants.', 580), info = T.infos(host, 'Pour les électrons du fil du bas, le fil du haut est <b>chargé positivement</b> : il les <b>attire</b>. Les fils se rapprochent.'), ctl = T.commandes(host);
    function dessiner() {
      T.effacer(S); var w = -U * m, g = gam(w), li = q ? 1 / g : 1, le = q ? 1 / (g * (1 + U * w)) : 1, vi = q ? -w : 0, ve = q ? -(U + w) / (1 + U * w) : -U, r = Math.max(6, S.W * 0.0155), h = 1.35 - 0.3 * m * p;
      [h, -h].forEach(function (y) { R.poly(S, [[-6, y + 0.62], [6, y + 0.62], [6, y - 0.62], [-6, y - 0.62]], '#F1E3D3', '#C9A27A', 1.5); });
      rangee(S, h + 0.29, li, mod(2 * vi * t, li), true, r, -5.95, 5.95); rangee(S, h - 0.29, le, mod(2 * ve * t + 0.5, le), false, r, -5.95, 5.95);
      rangee(S, -h - 0.29, li, mod(2 * vi * t, li), true, r, -5.95, 5.95); var l2 = q ? gam(U) : 1; rangee(S, -h + 0.29, l2, mod((q ? 0 : 2 * w * t) + 0.5, l2), false, r, -5.95, 5.95);
      [-4, 4].forEach(function (x) { T.fleche(S, x, h + 0.62 + (m > 0 ? 0.85 : 0.05), x, h + 0.62 + (m > 0 ? 0.1 : 0.8), C.vert, 4.5, 12); T.fleche(S, x, -h - 0.62 - (m > 0 ? 0.85 : 0.05), x, -h - 0.62 - (m > 0 ? 0.1 : 0.8), C.vert, 4.5, 12); });
      T.fleche(S, -0.9, h + 0.98, 0.9, h + 0.98, C.ocre, 3.4, 10); T.fleche(S, -0.9 * m, -h - 0.98, 0.9 * m, -h - 0.98, C.ocre, 3.4, 10);
      info.innerHTML = !q ? 'Pour nous, les deux fils sont <b>neutres</b>. Et pourtant ils <b>' + (m > 0 ? 's\'attirent' : 'se repoussent') + '</b>.' : 'Pour les électrons du fil du bas, le fil du haut est <b>chargé ' + (m > 0 ? 'positivement' : 'négativement') + '</b> : il les <b>' + (m > 0 ? 'attire' : 'repousse') + '</b>. Les fils ' + (m > 0 ? 'se rapprochent' : 's\'écartent') + '.';
    }
    var bs = T.boutons(ctl); T.choix(bs, [[1, 'Courants de même sens'], [-1, 'De sens contraires']], 1, function (y) { m = y; p = 0; dessiner(); });
    var b2 = T.boutons(ctl); T.choix(b2, [[0, 'Vu par nous'], [1, 'Vu par les électrons du bas']], 1, function (y) { q = y; dessiner(); });
    T.animer(host, function (dt) { t += 0.55 * dt; p += (1 - p) * Math.min(1, 1.2 * dt); dessiner(); }, b2); dessiner(); T.suivre(S, dessiner);
  }

  T.poser({ 'cm-condensateur': Condensateur, 'cm-charge': Charge, 'cm-fil': Fil, 'cm-direction': Direction, 'cm-biais': Biais, 'cm-fils': Fils });
})();
