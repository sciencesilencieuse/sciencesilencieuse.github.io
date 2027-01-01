/* Inférence bayésienne, page « Changer d'avis ».
     by-poulet   le poulet de Russell et la règle de succession de Laplace
     by-boite    deviner le contenu d'une boîte fermée, cinq hypothèses à la fois
     by-steve    bibliothécaire ou agriculteur : 210 personnes en jetons
     by-carre    le carré des possibles, à poignées
     by-de       un dé pipé ou équilibré, lancer après lancer
   Nécessite dynsys.js, tqc/commun.js, bayes/outils.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, B = window.By;
  if (!D || !T || !B) return;
  var C = T.C, H = B.H, N = B.N, fr = B.fr, pc = B.pc, nb = B.nb, clamp = D.clamp, R = Math.random, TAU = Math.PI * 2;

  /* ---------------------------------------------------------------- le poulet */
  function poule(g, x, y, e, bec) {
    g.save(); g.translate(x, y); g.scale(e, e); g.lineJoin = 'round';
    B.trait(g, -8, 40, -12, 80, '#D98A1E', 5); B.trait(g, 18, 40, 22, 80, '#D98A1E', 5);
    var d = g.createLinearGradient(0, -50, 0, 50); d.addColorStop(0, '#fff'); d.addColorStop(1, '#DCD3C6');
    g.beginPath(); g.moveTo(-66, -38); g.quadraticCurveTo(-62, 50, 2, 47); g.quadraticCurveTo(62, 40, 56, -14); g.lineTo(38, -52); g.quadraticCurveTo(10, -6, -66, -38); g.fillStyle = d; g.fill(); g.lineWidth = 2; g.strokeStyle = '#8A8073'; g.stroke();
    g.beginPath(); g.moveTo(-38, 0); g.quadraticCurveTo(-10, 40, 24, 6); g.stroke();
    g.save(); g.translate(44, -40); g.rotate(bec * 0.8); [-10, 2, 14].forEach(function (u, i) { B.disque(g, u, -25 - (i === 1 ? 4 : 0), 9, '#C8342B'); }); B.disque(g, 2, 0, 24, d, '#8A8073', 2);
    g.beginPath(); g.moveTo(24, -5); g.lineTo(44, 4); g.lineTo(23, 11); g.closePath(); g.fillStyle = '#EFA02E'; g.fill(); B.disque(g, 10, -5, 3.8, '#26314D'); g.restore(); g.restore();
  }
  function Poulet(host) {
    var n, fin, mort, P, file = 0, h = 0, tN = 9, duo = T.duo(host);
    var A = B.zone(duo[0], 0.72, 'Une basse-cour'), Z = B.zone(duo[1], 0.72, 'Confiance du poulet au fil des jours'); A.wrap.classList.add('by-rond');
    var info = T.infos(host, fr('Jour 268 : ce n\'était pas du grain. Jamais le poulet n\'avait été aussi confiant que la veille : 99,63 %.')), b = T.boutons(T.commandes(host));
    var b1 = D.bouton(b, 'Un jour de plus', function () { file = 1; m(); }), b2 = D.bouton(b, 'Cinquante jours', function () { file = 50; m(); }); D.bouton(b, '↺ Un autre poulet', function () { zero(); m(); });
    function zero() { n = 0; file = 0; fin = 160 + Math.floor(R() * 130); mort = false; P = [0.5]; tN = 9; dire(); }
    function jour() { n++; tN = 0; if (n >= fin) { mort = true; file = 0; } else P.push((n + 1) / (n + 2)); dire(); }
    function dire() {
      B.eteindre(b1, mort); B.eteindre(b2, mort);
      info.innerHTML = fr(mort ? 'Jour ' + n + ' : ce n\'était pas du grain. Jamais le poulet n\'avait été aussi confiant que la veille : <b>' + pc(P[P.length - 1]) + '</b>.' : n ? n + (n > 1 ? ' jours' : ' jour') + ', ' + n + ' repas. « Demain aussi, on me nourrira » : confiance <b>' + pc(P[n]) + '</b>.' : 'Un poulet voit arriver un seau. Que contient-il ?');
    }
    function dessiner(dt) {
      if (file > 0) { h += dt; B.bouge(); if (T.calme) while (file > 0) { file--; jour(); } else if (h > 0.045 || file === 1) { h = 0; file--; jour(); } }
      tN += dt; if (tN < 1.6) B.bouge();
      var g = A.ctx, W = A.W, Hh = A.H, e = W / 340, sol = Hh * 0.84, c = g.createLinearGradient(0, 0, 0, sol); c.addColorStop(0, mort ? '#4A4664' : '#9CC7E6'); c.addColorStop(1, mort ? '#D9907A' : '#F3EFDD'); g.fillStyle = c; g.fillRect(0, 0, W, Hh);
      g.fillStyle = mort ? '#5E6A52' : '#93B985'; g.fillRect(0, sol, W, Hh); for (var i = 0; i < 9; i++) B.rect(g, (i * 42 + 4) * e, sol - 74 * e, 12 * e, 78 * e, 3, mort ? '#8E7B6C' : '#E7D8BE'); B.rect(g, 0, sol - 52 * e, W, 8 * e, 0, mort ? '#8E7B6C' : '#DCCBAC');
      if (!mort) {
        poule(g, 118 * e, sol - 80 * e, e, tN < 1.6 ? Math.abs(Math.sin(tN * 9)) : 0);
        var u = clamp(tN / 0.4, 0, 1) * (tN < 1.6 ? 1 : 0); g.save(); g.translate(276 * e, 52 * e); g.rotate(-1.9 * u); g.beginPath(); g.moveTo(-24 * e, -20 * e); g.lineTo(24 * e, -20 * e); g.lineTo(17 * e, 24 * e); g.lineTo(-17 * e, 24 * e); g.closePath(); var s = g.createLinearGradient(-24 * e, 0, 24 * e, 0); s.addColorStop(0, '#6F8CA8'); s.addColorStop(0.4, '#C9D8E6'); s.addColorStop(1, '#5B7690'); g.fillStyle = s; g.fill(); g.strokeStyle = '#4A5F74'; g.lineWidth = 1.5; g.stroke(); g.beginPath(); g.arc(0, -20 * e, 22 * e, Math.PI, 0); g.stroke(); g.restore();
        if (n && tN < 1.6) for (i = 0; i < 14; i++) { var f = clamp(tN * 2.4 - 0.35 - i * 0.05, 0, 1); if (f > 0) B.disque(g, (238 + 22 * Math.sin(i * 9)) * e, (60 + f * f * (sol / e - 66)) * e, 2.6 * e, '#D99A2B'); }
      } else {
        var x = 170 * e, y = sol - 34 * e; B.rect(g, x - 74 * e, y - 40 * e, 148 * e, 72 * e, [4, 4, 26 * e, 26 * e], '#2E3B55'); B.rect(g, x - 82 * e, y - 50 * e, 164 * e, 14 * e, 7, '#3E4E6E'); B.disque(g, x, y - 58 * e, 8 * e, '#C9D2E0');
        B.rect(g, x - 96 * e, y - 24 * e, 22 * e, 10 * e, 4, '#2E3B55'); B.rect(g, x + 74 * e, y - 24 * e, 22 * e, 10 * e, 4, '#2E3B55');
        for (i = 0; i < 3; i++) { g.beginPath(); for (var k = 0; k <= 20; k++) { var v = y - 72 * e - k * 3.4 * e; if (k) g.lineTo(x + (i - 1) * 34 * e + 7 * e * Math.sin(k * 0.55 + i), v); else g.moveTo(x + (i - 1) * 34 * e + 7 * e * Math.sin(i), v); } g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 4 * e; g.lineCap = 'round'; g.stroke(); g.lineCap = 'butt'; }
      }
      var X1 = Math.max(20, Math.ceil(P.length / 50) * 50 * (P.length > 20 ? 1 : 0)), q = B.repere(Z, { m: [54, 12, 40, 28], x: [0, X1], y: [0, 1], tx: [[0, '0'], [X1 / 2, '' + X1 / 2], [X1, '' + X1]], ty: [[0, '0'], [0.5, '50\u00a0%'], [1, '100\u00a0%']], nx: 'jours', ny: 'confiance du poulet' });
      var L = P.map(function (p, i) { return [q.X(i), q.Y(p)]; }); if (mort) L.push([q.X(n), q.Y(0)]); B.ligne(Z.ctx, L, H, 2.6); var z = L[L.length - 1]; B.disque(Z.ctx, z[0], z[1], 5, H, '#fff');
    }
    zero(); var m = B.boucle(host, [A, Z], dessiner);
  }

  /* ---------------------------------------------------------------- la boîte fermée */
  function Boite(host) {
    var HY = [0, 0.25, 0.5, 0.75, 1], p, vis = [0.2, 0.2, 0.2, 0.2, 0.2], vraie, L, ouverte, file = 0, h = 0;
    var Z = B.zone(host, function (l) { return l < 480 ? 1.0 : 0.56; }, 'Une boîte fermée, les boules tirées et la plausibilité de cinq contenus possibles', 680);
    var info = T.infos(host, fr('4 prunes et 6 blanches. Le contenu le plus plausible est « moitié-moitié », à 58 %. Deux contenus sont exclus à coup sûr.')), b = T.boutons(T.commandes(host));
    var b1 = D.bouton(b, 'Tirer une boule', function () { file += 1; m(); }), b2 = D.bouton(b, 'Dix boules', function () { file += 10; m(); }), b3 = D.bouton(b, 'Ouvrir la boîte', function () { ouverte = true; dire(); m(); }); D.bouton(b, '↺ Autre boîte', function () { zero(); m(); });
    function zero() { p = [0.2, 0.2, 0.2, 0.2, 0.2]; vraie = Math.floor(R() * 5); L = []; ouverte = false; file = 0; dire(); }
    function tirer() { var r = R() < HY[vraie], s = 0; L.push(r); p = p.map(function (x, i) { x *= r ? HY[i] : 1 - HY[i]; s += x; return x; }).map(function (x) { return x / s; }); dire(); }
    var NOM = ['que des blanches', 'une prune sur quatre', 'moitié-moitié', 'trois prunes sur quatre', 'que des prunes'];
    function dire() {
      var n = L.length, r = L.filter(Boolean).length, i = p.indexOf(Math.max.apply(null, p)), z = p.filter(function (x) { return x === 0; }).length; [b1, b2].forEach(function (q) { B.eteindre(q, ouverte); }); B.eteindre(b3, !n || ouverte);
      info.innerHTML = fr(ouverte ? 'Il y avait : <b>' + NOM[vraie] + '</b>. ' + (i === vraie ? 'C\'était bien le contenu le plus plausible, à ' + pc(p[i]) + '.' : 'Le tirage nous a trompés : il fallait d\'autres boules.') : !n ? 'La boîte est fermée. Au départ, les cinq contenus sont aussi plausibles.' : r + (r > 1 ? ' prunes et ' : ' prune et ') + (n - r) + (n - r > 1 ? ' blanches' : ' blanche') + '. Le plus plausible : <b>' + NOM[i] + '</b>, à ' + pc(p[i]) + '.' + (z ? ' ' + (z > 1 ? 'Deux contenus sont exclus' : 'Un contenu est exclu') + ' à coup sûr.' : ''));
    }
    function boule(g, x, y, r, c) { B.jeton(g, x, y, r, c ? H : '#F4F6F9'); B.disque(g, x, y, r, null, c ? '#6E0C3D' : '#A3B1C2', 1); }
    function dessiner(dt) {
      if (file > 0) { h += dt; B.bouge(); if (T.calme) while (file > 0) { file--; tirer(); } else if (h > 0.12 || file === 1) { h = 0; file--; tirer(); } }
      var g = Z.ctx, W = Z.W, et = W < 480, bw = et ? 110 : 150, bh = et ? 84 : 104, x0 = 6, y0 = 10, i, j;
      var c = g.createLinearGradient(0, y0, 0, y0 + bh); c.addColorStop(0, '#C99A62'); c.addColorStop(1, '#96683A'); B.rect(g, x0, y0, bw, bh, 12, ouverte ? '#FBF6EE' : c, '#7A5430', 2);
      if (ouverte) for (i = 0; i < 24; i++) boule(g, x0 + bw * (0.12 + 0.152 * (i % 6)), y0 + bh * (0.17 + 0.22 * Math.floor(i / 6)), bw * 0.058, ((i * 7) % 24) < 24 * HY[vraie]); else B.txt(g, '?', x0 + bw / 2, y0 + bh / 2 + 3, { a: 'center', s: 52, w: 600, c: '#FFF3DF' });
      var col = et ? 8 : 15, r = Math.min(13, (W - bw - 34) / col / 2 - 1.5), li = 3, V = L.slice(-col * li); B.txt(g, L.length ? (L.length > V.length ? 'dernières boules tirées' : 'boules tirées') : 'aucune boule tirée', x0 + bw + 20, y0 + 8, { s: 14, c: C.doux });
      V.forEach(function (q, i) { boule(g, x0 + bw + 20 + r + (i % col) * (2 * r + 3), y0 + 34 + Math.floor(i / col) * (2 * r + 3), r, q); });
      var bas = Z.H - 8, k = W / 5, mb = Math.min(k * 0.72, 84), mh = mb * 0.62, y1 = bas - mh - 26, ht = y1 - (y0 + bh) - 34; B.trait(g, 0, y1, W, y1, '#94A3B8', 1.2);
      HY.forEach(function (q, i) {
        vis[i] = B.vers(vis[i], p[i], dt, 8); var x = k * (i + 0.5), hh = ht * vis[i]; B.rect(g, x - mb / 2, y1 - hh, mb, hh, [6, 6, 0, 0], ouverte && i === vraie ? C.vert : '#7C6BB0'); B.txt(g, pc(vis[i] < 5e-5 ? 0 : vis[i]), x, y1 - hh - 12, { a: 'center', s: et ? 13 : 15, w: 600 });
        B.rect(g, x - mb / 2, y1 + 12, mb, mh, 6, '#FBF6EE', ouverte && i === vraie ? C.vert : '#C3A47F', ouverte && i === vraie ? 3 : 1.4); for (j = 0; j < 8; j++) boule(g, x - mb / 2 + mb * (0.16 + 0.227 * (j % 4)), y1 + 12 + mh * (0.3 + 0.42 * Math.floor(j / 4)), mb * 0.085, ((j * 3) % 8) < 8 * q);
      });
    }
    zero(); var m = B.boucle(host, Z, dessiner);
  }

  /* ---------------------------------------------------------------- Steve */
  function Steve(host) {
    var et = 0, a = 4, b = 10, NB = 210, r = B.alea(3), P = [], i, ordre = [];
    for (i = 0; i < NB; i++) { P.push({ h: i < 10, a: 1, c: 0 }); ordre.push(i); } ordre.map(function (x) { return [r(), x]; }).sort(function (u, v) { return u[0] - v[0]; }).forEach(function (q, k) { ordre[q[1]] = k; });
    var Z = B.zone(host, function (l) { return l < 480 ? 1.05 : 0.42; }, '210 personnes : 10 bibliothécaires et 200 agriculteurs', 720);
    var info = T.infos(host, [fr('Le portrait convient à 10 bibliothécaires sur 10 et à 100 agriculteurs sur 200.'), fr('Steve est l\'un de ces 14 : il est bibliothécaire avec une probabilité de 4/14 = 29 %.')]), ctl = T.commandes(host), gr = T.grille(ctl), bt = T.boutons(ctl);
    var s1 = D.slider(gr, 'bibliothécaires qui ressemblent au portrait', 0, 100, 10, 40, function (v) { return v + '\u00a0%'; }, function (v) { a = Math.round(v / 10); if (et < 2) et = 2; maj(); m(); }), s2 = D.slider(gr, 'agriculteurs qui ressemblent au portrait', 0, 50, 1, 5, function (v) { return v + '\u00a0%'; }, function (v) { b = Math.round(2 * v); if (et < 2) et = 2; maj(); m(); });
    var bs = T.choix(bt, [[0, 'Tout le monde'], [1, 'Les métiers'], [2, 'Le portrait'], [3, 'Ne garder qu\'eux']], 0, function (v) { et = v; maj(); m(); });
    function maj() {
      bs.forEach(function (q, k) { q.setAttribute('aria-pressed', k === et); });
      info.innerHTML = fr(['210 personnes, dans les mêmes proportions qu\'aux États-Unis. Steve est l\'une d\'elles.', '<b class="by-h">10 bibliothécaires</b> pour <b class="by-n">200 agriculteurs</b>.', 'Le portrait convient à <b class="by-h">' + a + '</b> bibliothécaire' + (a > 1 ? 's' : '') + ' sur 10 et à <b class="by-n">' + b + '</b> agriculteur' + (b > 1 ? 's' : '') + ' sur 200.', a + b ? 'Steve est l\'un de ces ' + (a + b) + ' : il est bibliothécaire avec une probabilité de ' + a + '/' + (a + b) + ' = <b>' + pc(a / (a + b)) + '</b>.' : 'Le portrait ne convient à personne !'][et]);
    }
    function dessiner(dt) {
      var g = Z.ctx, W = Z.W, Hh = Z.H, tel = W < 480, t = a + b, cn = tel ? 13 : 25, cm = tel ? 15 : 30, lm = Math.ceil(NB / cm), p1 = W / (cn + 3.2), ln = Math.ceil(200 / cn), q1 = Math.min(p1, (Hh - 40) / ln), ka = 0, kb = 0, cs = Math.max(1, Math.min(tel ? 9 : 16, Math.ceil(Math.sqrt(t * 2.2)))), ls = Math.ceil(t / cs), ps = Math.min(58, (W - 20) / cs, (Hh - 20) / Math.max(1, ls));
      P.forEach(function (q, i) {
        var ok = q.h ? i < a : i - 10 < b, X, Y, A = 1, r = Math.min(p1, q1) * 0.4;
        if (et === 0) { X = (ordre[i] % cm + 0.5) * W / cm; Y = (Math.floor(ordre[i] / cm) + 0.5) * Hh / lm; } else { X = q.h ? (i % 2 + 0.5) * p1 : ((i - 10) % cn + 3.7) * p1; Y = 36 + (q.h ? Math.floor(i / 2) + 0.5 : Math.floor((i - 10) / cn) + 0.5) * q1; }
        if (et >= 2 && !ok) A = 0.14; if (et === 3) { if (ok) { var k = q.h ? ka++ : a + kb++; X = W / 2 + (k % cs - (Math.min(cs, t) - 1) / 2) * ps; Y = Hh / 2 + (Math.floor(k / cs) - (ls - 1) / 2) * ps; r = ps * 0.42; } else A = 0; }
        if (q.x === undefined || q.W !== W) { q.x = X; q.y = Y; q.r = r; q.W = W; } q.x = B.vers(q.x, X, dt); q.y = B.vers(q.y, Y, dt); q.r = B.vers(q.r, r, dt); q.a = B.vers(q.a, A, dt, 7); q.c = B.vers(q.c, et ? 1 : 0, dt);
        if (q.a < 0.01) return; g.globalAlpha = q.a; B.jeton(g, q.x, q.y, q.r, q.c < 0.5 ? '#A9B4C2' : q.h ? H : N); g.globalAlpha = 1;
      });
      if (et === 1 || et === 2) { B.txt(g, tel ? 'biblio.' : 'bibliothécaires', 2, 16, { s: 14, w: 600, c: H }); B.txt(g, 'agriculteurs', W, 16, { s: 14, w: 600, c: N, a: 'right' }); }
    }
    maj(); var m = B.boucle(host, Z, dessiner);
  }

  /* ---------------------------------------------------------------- le carré des possibles */
  function Carre(host) {
    var V = [0.5, 0.8, 0.2], u = V.slice(), but = 0, k = 0, pris = -1, duo = T.duo(host);
    var Z = B.zone(duo[0], 1, 'Le carré des possibles', 340), Q = B.zone(duo[1], function (l) { return l < 330 ? 0.95 : 0.86; }, 'La croyance avant et après l\'indice', 400);
    var info = T.infos(host, fr('L\'indice s\'explique mieux si H est fausse : la croyance baisse de 50 % à 20 %.')), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl), b2 = T.boutons(ctl);
    function f(v) { return Math.round(100 * v) + '\u00a0%'; }
    var sl = [D.slider(gr, 'avis de départ sur H', 0.01, 0.99, 0.01, V[0], f, function (v) { V[0] = v; m(); }), D.slider(gr, 'indice attendu si H est vraie', 0, 1, 0.01, V[1], f, function (v) { V[1] = v; m(); }), D.slider(gr, 'indice attendu si H est fausse', 0, 1, 0.01, V[2], f, function (v) { V[2] = v; m(); })];
    var bo = D.bouton(b, 'On reçoit l\'indice', function () { but = 1 - but; bo.textContent = but ? 'Oublier l\'indice' : 'On reçoit l\'indice'; m(); });
    [['Steve', [1 / 21, 0.4, 0.05]], ['Indice inutile', [0.3, 0.6, 0.6]], ['Preuve', [0.3, 0.5, 0]], ['Certitude', [0.99, 0.05, 0.9]]].forEach(function (q) { D.bouton(b2, q[0], function () { V = q[1].slice(); sl.forEach(function (s, i) { s.set(V[i]); }); m(); }); });
    T.glisser(Z, function (x, y) { pris = Math.abs(x - V[0]) < 0.06 ? 0 : x < V[0] ? 1 : 2; if (pris && Math.abs(y - V[pris]) > 0.14) { pris = -1; return false; } }, function (x, y) { V[pris] = pris ? clamp(y, 0, 1) : clamp(x, 0.01, 0.99); sl[pris].set(V[pris]); m(); }, function () { pris = -1; });
    function poignee(g, x, y, v) { B.rect(g, x - (v ? 6 : 16), y - (v ? 16 : 6), v ? 12 : 32, v ? 32 : 12, 6, '#fff', '#64748B', 1.6); }
    function dessiner(dt) {
      for (var i = 0; i < 3; i++) u[i] = pris >= 0 ? V[i] : B.vers(u[i], V[i], dt, 8); k = B.vers(k, but, dt, 5);
      var g = Z.ctx, L = Z.W, x = u[0] * L, a = u[0] * u[1], b = (1 - u[0]) * u[2], p = a + b > 0 ? a / (a + b) : NaN, al = 1 - 0.86 * k;
      g.globalAlpha = al; g.fillStyle = B.Hp; g.fillRect(0, 0, x, L); g.fillStyle = B.Np; g.fillRect(x, 0, L - x, L); g.globalAlpha = 1; g.fillStyle = H; g.fillRect(0, L * (1 - u[1]), x, L * u[1]); g.fillStyle = N; g.fillRect(x, L * (1 - u[2]), L - x, L * u[2]);
      B.trait(g, x, 0, x, L, '#fff', 3); if (x > 70) B.txt(g, 'H vraie', x / 2, 14, { a: 'center', w: 600, c: u[1] > 0.93 ? '#fff' : H }); if (L - x > 80) B.txt(g, 'H fausse', (x + L) / 2, 14, { a: 'center', w: 600, c: u[2] > 0.93 ? '#fff' : N });
      poignee(g, clamp(x, 7, L - 7), L / 2, true); if (x > 40) poignee(g, x / 2, clamp(L * (1 - u[1]), 7, L - 7)); if (L - x > 40) poignee(g, (x + L) / 2, clamp(L * (1 - u[2]), 7, L - 7));
      g = Q.ctx; var w = Q.W, y = Q.H; B.txt(g, 'Avant l\'indice', 0, y * 0.08, { w: 600 }); B.barre(g, 0, y * 0.14, w, 38, u[0], pc(u[0]), pc(1 - u[0]));
      B.txt(g, 'L\'indice arrive', 0, y * 0.36, { w: 600 }); B.txt(g, pc(u[1]) + ' du temps si H est vraie', 0, y * 0.36 + 22, { s: 14, c: H }); B.txt(g, pc(u[2]) + ' du temps si H est fausse', 0, y * 0.36 + 42, { s: 14, c: N });
      if (k > 0.02) { g.globalAlpha = k; B.txt(g, 'Après l\'indice', 0, y * 0.68, { w: 600 }); if (isNaN(p)) B.txt(g, 'il n\'arrive jamais !', 0, y * 0.68 + 26); else B.barre(g, 0, y * 0.74, w, 48, p, pc(p), pc(1 - p)); g.globalAlpha = 1; } else B.rect(g, 0, y * 0.74, w, 48, 8, null, '#CBD5E1', 1.5);
      var a0 = V[0] * V[1], b0 = (1 - V[0]) * V[2], p0 = a0 / (a0 + b0);
      info.innerHTML = fr(!but ? 'Le carré contient tous les cas possibles. Tirez sur ses poignées, puis donnez l\'indice.' : a0 + b0 === 0 ? 'Cet indice n\'arrive jamais.' : Math.abs(V[1] - V[2]) < 0.005 ? 'L\'indice arrive autant dans les deux cas : <b>il n\'apprend rien</b>.' : V[1] > V[2] ? 'L\'indice s\'explique mieux si H est vraie : la croyance <b class="by-h">monte</b> de ' + pc(V[0]) + ' à <b>' + pc(p0) + '</b>.' : 'L\'indice s\'explique mieux si H est fausse : la croyance <b class="by-n">baisse</b> de ' + pc(V[0]) + ' à <b>' + pc(p0) + '</b>.');
    }
    var m = B.boucle(host, [Z, Q], dessiner);
  }

  /* ---------------------------------------------------------------- le dé */
  function De(host) {
    var pipe, L, P, vu, file = 0, h = 0, tL = 9, Z = B.zone(host, function (l) { return l < 480 ? 1.0 : 0.46; }, 'Un dé et la probabilité qu\'il soit pipé, lancer après lancer', 700);
    var info = T.infos(host, fr('Le dé était équilibré. Le hasard nous a trompés : il fallait d\'autres lancers.')), b = T.boutons(T.commandes(host));
    var b1 = D.bouton(b, 'Lancer', function () { file += 1; m(); }), b2 = D.bouton(b, 'Dix fois', function () { file += 10; m(); }), b3 = D.bouton(b, 'Révéler', function () { vu = true; dire(); m(); }); D.bouton(b, '↺ Un autre dé', function () { zero(); m(); });
    function zero() { pipe = R() < 0.5; L = []; P = [0.5]; vu = false; file = 0; dire(); }
    function lancer() { var n = pipe && R() < 0.4 ? 6 : 1 + Math.floor(R() * 6), p = P[P.length - 1], o = p / (1 - p) * (n === 6 ? 3 : 0.6); L.push(n); P.push(o / (1 + o)); tL = 0; dire(); }   // 0,4 + 0,6/6 = 1/2
    function dire() {
      var n = L.length, d = L[n - 1], p = P[n]; B.eteindre(b3, !n || vu); B.eteindre(b1, vu); B.eteindre(b2, vu);
      info.innerHTML = fr(vu ? 'Le dé était <b>' + (pipe ? 'pipé' : 'équilibré') + '</b>. ' + ((p > 0.5) === pipe ? 'Bien parié !' : 'Le hasard nous a trompés : il fallait d\'autres lancers.') : !n ? 'Équilibré, ou pipé pour donner 6 une fois sur deux ? À vous de deviner.' : d === 6 ? 'Un 6 : trois fois plus fréquent avec le dé pipé. La cote est multipliée par <b>3</b>.' : 'Un ' + d + ' : plus rare avec le dé pipé. La cote est multipliée par <b>0,6</b>.');
    }
    function dessiner(dt) {
      if (file > 0) { h += dt; B.bouge(); if (T.calme) while (file > 0) { file--; lancer(); } else if (h > 0.16 || file === 1) { h = 0; file--; lancer(); } } tL += dt; if (tL < 0.4) B.bouge();
      var g = Z.ctx, W = Z.W, tel = W < 480, n = L.length, c = tel ? 70 : 92, cx = tel ? 50 : 76, cy = tel ? 50 : 72, t = clamp(tL / 0.4, 0, 1), ox = tel ? 0 : 170, col = vu ? (pipe ? H : N) : null;
      g.save(); g.translate(cx, cy); g.rotate((1 - t) * 2.2); B.de(g, 0, 0, c * (0.8 + 0.2 * t), n ? L[n - 1] : 1, col, col); g.restore(); if (!n && !vu) { B.rect(g, cx - c / 2, cy - c / 2, c, c, c * 0.2, '#E8EDF3', '#8493A6', 2); B.txt(g, '?', cx, cy + 2, { s: 44, w: 600, a: 'center' }); }
      var pet = 20, cl = tel ? Math.floor((W - 104) / (pet + 4)) : 6; L.slice(-cl * 3).forEach(function (d, i) { B.de(g, (tel ? 108 : 16) + pet / 2 + (i % cl) * (pet + 4), (tel ? 26 : 150) + Math.floor(i / cl) * (pet + 5), pet, d, d === 6 ? H : null, d === 6 ? H : null); });
      var X1 = Math.max(20, Math.ceil(n / 20) * 20), q = B.repere(Z, { ox: ox, w: W - ox, m: [54, 12, 40, tel ? 126 : 28], x: [0, X1], y: [0, 1], tx: [[0, '0'], [X1 / 2, '' + X1 / 2], [X1, '' + X1]], ty: [[0, '0'], [0.5, '50\u00a0%'], [1, '100\u00a0%']], nx: 'lancers', ny: tel ? '' : 'probabilité que le dé soit pipé' });
      if (tel) B.txt(g, 'probabilité que le dé soit pipé', 2, 106, { s: 13.5 });
      var K = P.map(function (p, i) { return [q.X(i), q.Y(p)]; }), z = K[K.length - 1]; B.ligne(g, K, '#7C6BB0', 2.6); B.disque(g, z[0], z[1], 5.5, P[n] > 0.5 ? H : N, '#fff');
    }
    zero(); var m = B.boucle(host, Z, dessiner);
  }

  T.poser({ 'by-poulet': Poulet, 'by-boite': Boite, 'by-steve': Steve, 'by-carre': Carre, 'by-de': De });
})();
