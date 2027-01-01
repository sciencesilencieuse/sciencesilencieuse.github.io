/* Inférence bayésienne, page « Le robot de Jaynes ».
     by-monde     « s'il a plu, le sol est mouillé » : apprendre, c'est rétrécir le monde
     by-db        le policier et le bijoutier : les indices s'additionnent en décibels
     by-truc      une série de piles trop belle : l'hypothèse endormie qui se réveille
     by-journal   les mêmes articles éloignent des lecteurs raisonnables
     by-entropie  le dé dont on ne connaît que la moyenne : entropie maximale
   Nécessite dynsys.js, tqc/commun.js, bayes/outils.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, B = window.By;
  if (!D || !T || !B) return;
  var C = T.C, H = B.H, N = B.N, fr = B.fr, pc = B.pc, nb = B.nb, clamp = D.clamp, R = Math.random, EAU = '#2C7FB8', PLUIE = '#6B4FA0';

  /* ---------------------------------------------------------------- le monde qui rétrécit */
  function Monde(host) {
    var U = 24, V = 13, P = [], i, j, su = 'rien', n = { t: 0, a: 0, b: 0 };
    for (j = 0; j < V; j++) for (i = 0; i < U; i++) { var x = i + 0.5, y = j + 0.5, a = Math.hypot(x - 8.6, y - 6.9) < 3.7, b = a || Math.hypot(x - 10.4, y - 6.5) < 5.9; P.push({ x: x, y: y, a: a, b: b, o: 1 }); n.t++; n.a += a; n.b += b; }
    var Z = B.zone(host, V / U, 'Des jours : ceux où il a plu, ceux où le sol est mouillé', 640), Q = B.zone(host, function (l) { return l < 480 ? 0.26 : 0.13; }, 'Part des jours de pluie et des jours de sol mouillé', 640);
    var info = T.infos(host, fr('Il n\'a pas plu. Le sol peut être mouillé pour une autre raison, mais c\'est devenu moins plausible : de 35 % à 22 %.')), bt = T.boutons(T.commandes(host));
    T.choix(bt, [['rien', 'Je ne sais rien'], ['a', 'Il a plu'], ['nb', 'Le sol est sec'], ['b', 'Le sol est mouillé'], ['na', 'Il n\'a pas plu']], 'rien', function (v) { su = v; dire(); m(); });
    var pa = n.a / n.t, pb = n.b / n.t, va = pa, vb = pb, ETAT = { rien: [pa, pb], a: [1, 1], nb: [0, 0], b: [n.a / n.b, 1], na: [0, (n.b - n.a) / (n.t - n.a)] };
    function dire() {
      info.innerHTML = fr({ rien: 'Chaque point est un jour. S\'il a plu, le sol est mouillé : le petit disque est dans le grand.', a: 'Il a plu, donc <b>le sol est mouillé</b>. C\'est une déduction, elle est certaine.', nb: 'Le sol est sec, donc <b>il n\'a pas plu</b>. Une déduction encore : la contraposée.',
        b: 'Le sol est mouillé. Ce n\'est pas une preuve, mais la pluie est devenue <b>plus plausible</b> : de ' + pc(pa) + ' à ' + pc(n.a / n.b) + '.', na: 'Il n\'a pas plu. Le sol peut être mouillé pour une autre raison, mais c\'est devenu <b>moins plausible</b> : de ' + pc(pb) + ' à ' + pc((n.b - n.a) / (n.t - n.a)) + '.' }[su]);
    }
    function dessiner(dt) {
      var g = Z.ctx, e = Z.W / U, r = e * 0.27; B.disque(g, 10.4 * e, 6.5 * e, 5.9 * e, 'rgba(44,127,184,.10)', EAU, 2); B.disque(g, 8.6 * e, 6.9 * e, 3.7 * e, 'rgba(107,79,160,.13)', PLUIE, 2);
      P.forEach(function (q) { var ok = su === 'rien' || (su === 'a' && q.a) || (su === 'b' && q.b) || (su === 'na' && !q.a) || (su === 'nb' && !q.b); q.o = B.vers(q.o, ok ? 1 : 0.1, dt, 6); g.globalAlpha = q.o; B.disque(g, q.x * e, q.y * e, r, q.a ? PLUIE : q.b ? EAU : '#E2B45C'); }); g.globalAlpha = 1;
      var t = Z.W < 480 ? 13.5 : 16; B.txt(g, 'il a plu', 8.6 * e, 6.9 * e, { a: 'center', s: t, w: 600, c: PLUIE, f: 'rgba(255,255,255,.88)' }); B.txt(g, 'sol mouillé', 10.8 * e, 1.75 * e, { a: 'center', s: t, w: 600, c: EAU, f: 'rgba(255,255,255,.88)' }); B.txt(g, 'sol sec', 20.3 * e, 6.5 * e, { a: 'center', s: t, w: 600, c: '#8A5A10', f: 'rgba(255,255,255,.88)' });
      va = B.vers(va, ETAT[su][0], dt); vb = B.vers(vb, ETAT[su][1], dt); g = Q.ctx; var w = Q.W, h = Q.H / 2 - 6, x0 = 96; [['pluie', va, PLUIE, pa], ['sol mouillé', vb, EAU, pb]].forEach(function (q, i) { var y = 4 + i * (h + 6); B.txt(g, q[0], x0 - 10, y + h / 2, { a: 'right', w: 600, c: q[2] }); B.rect(g, x0, y, w - x0, h, 7, B.SABLE); if (q[1] > 0.005) B.rect(g, x0, y, (w - x0) * q[1], h, 7, q[2]); B.trait(g, x0 + (w - x0) * q[3], y, x0 + (w - x0) * q[3], y + h, '#334155', 1.6, [4, 3]); var s = pc(q[1]), dd = q[1] > 0.7; B.txt(g, s, x0 + (w - x0) * q[1] + (dd ? -10 : 10), y + h / 2 + 1, { w: 600, a: dd ? 'right' : 'left', c: dd ? '#fff' : C.encre, h: dd ? null : B.SABLE }); });
    }
    dire(); var m = B.boucle(host, [Z, Q], dessiner);
  }

  /* ---------------------------------------------------------------- les décibels */
  function Decibels(host) {
    var L = [['L\'alarme sonne', 20, 1], ['La vitrine est brisée', 15, 1], ['Il est masqué', 20, 1], ['Il porte un sac de bijoux', 20, 1], ['Un camion vient de projeter un caillou', -15, 0], ['Il rentre d\'un bal costumé', -15, 0], ['Il ouvre la porte avec sa clé', -25, 0]], P0 = -50, vis = L.map(function () { return 0; });
    var bt = T.boutons(host), bs = L.map(function (q) { var b = D.bouton(bt, q[0], function () { q[2] = 1 - q[2]; b.setAttribute('aria-pressed', !!q[2]); dire(); m(); }); b.setAttribute('aria-pressed', !!q[2]); return b; });
    var Z = B.zone(host, function (l) { return (l < 480 ? 330 : 330) / l; }, 'Règle graduée en décibels : chaque indice déplace le curseur', 740);
    var info = T.infos(host, fr('−50 dB au départ, +75 dB d\'indices : on arrive à +25 dB, soit une probabilité de 99,68 %.'));
    function prob(d) { return 1 / (1 + Math.pow(10, -d / 10)); }
    function som() { return L.reduce(function (s, q) { return s + q[1] * q[2]; }, P0); }
    function dB(x) { return (x > 0 ? '+' : '') + nb(x, 0) + '\u00a0dB'; }
    function dire() { var s = som(); info.innerHTML = fr('Départ ' + dB(P0) + ', indices ' + dB(s - P0) + ' : on arrive à <b>' + dB(s) + '</b>. C\'est un cambrioleur, avec une probabilité de <b>' + pc(prob(s)) + '</b>.'); }
    function dessiner(dt) {
      var g = Z.ctx, W = Z.W, tel = W < 480, m0 = 26, X = function (d) { return m0 + (W - 2 * m0) * (d + 60) / 120; }, y0 = Z.H - 62, i, c = g.createLinearGradient(X(-60), 0, X(60), 0); c.addColorStop(0, N); c.addColorStop(0.42, '#9FC0DA'); c.addColorStop(0.5, '#EEF1F5'); c.addColorStop(0.58, '#E3A9C2'); c.addColorStop(1, H);
      for (i = -60; i <= 60; i += 20) B.trait(g, X(i), 8, X(i), y0, i ? '#E8EDF3' : '#94A3B8', i ? 1 : 1.4, i ? null : [5, 4]);
      B.rect(g, X(-60), y0, X(60) - X(-60), 14, 7, c); for (i = -60; i <= 60; i += tel ? 20 : 10) B.txt(g, (i > 0 ? '+' : '') + nb(i, 0), X(i), y0 + 27, { a: 'center', s: 13, c: C.doux });
      (tel ? [[-60, '1 / million'], [-20, '1\u00a0%'], [0, '50\u00a0%'], [20, '99\u00a0%'], [60, '']] : [[-60, 'un sur un million'], [-30, 'un sur mille'], [-10, '9\u00a0%'], [0, '50\u00a0%'], [10, '91\u00a0%'], [30, '999 sur mille'], [60, 'quasi certain']]).forEach(function (q, i, a) { B.txt(g, q[1], i === 0 ? 2 : i === a.length - 1 ? W - 2 : X(q[0]), y0 + 47, { a: i === 0 ? 'left' : i === a.length - 1 ? 'right' : 'center', s: 13, w: 600, c: q[0] < 0 ? N : q[0] > 0 ? H : C.encre }); });
      var x = P0, dy = (y0 - 34) / 8, y = 16; B.disque(g, X(x), y, 5, C.encre); B.txt(g, 'avant tout indice', X(x) + 12, y, { s: 14, c: C.doux });
      L.forEach(function (q, k) {
        vis[k] = B.vers(vis[k], q[2], dt, 7); if (vis[k] < 0.02) return; var u = q[1] * vis[k], co = q[1] > 0 ? H : N, yy = y + dy * vis[k], a = X(x), b = X(x + u); g.globalAlpha = vis[k]; B.trait(g, a, y, a, yy, '#B6C2D0', 1, [2, 3]); B.trait(g, a, yy, b - (q[1] > 0 ? 6 : -6), yy, co, 5); g.fillStyle = co; g.beginPath(); g.moveTo(b, yy); g.lineTo(b - (q[1] > 0 ? 10 : -10), yy - 7); g.lineTo(b - (q[1] > 0 ? 10 : -10), yy + 7); g.fill();
        var tt = dB(q[1]), dr = Math.max(a, b) + 8, ga = Math.min(a, b) - 8, s = (tel ? '' : ['alarme', 'vitrine', 'masque', 'bijoux', 'camion', 'bal', 'clé'][k] + '  ') + tt; if (dr + B.large(g, s, 14, 600) < W) B.txt(g, s, dr, yy, { s: 14, w: 600, c: co, h: '#fff' }); else B.txt(g, s, ga, yy, { s: 14, w: 600, c: co, a: 'right', h: '#fff' }); g.globalAlpha = 1; x += u; y = yy;
      });
      B.trait(g, X(clamp(x, -60, 60)), y, X(clamp(x, -60, 60)), y0 - 2, C.encre, 1.4, [3, 3]); var xx = X(clamp(x, -60, 60)); B.disque(g, xx, y0 + 7, 11, '#fff', C.encre, 2.5); B.disque(g, xx, y0 + 7, 5, x > 0 ? H : N);
    }
    dire(); var m = B.boucle(host, Z, dessiner);
  }

  /* ---------------------------------------------------------------- l'hypothèse endormie */
  function Truc(host) {
    var don = -100, truc = -40, n = 0, file = 0, h = 0, NM = 40, PAS = 10 * Math.log(2) / Math.LN10, sommeil = true;
    var Z = B.zone(host, function (l) { return l < 480 ? 1.05 : 0.56; }, 'Plausibilité, en décibels, de trois explications selon le nombre de piles annoncés sans erreur', 700);
    var info = T.infos(host, fr('40 annonces justes de suite. Vous croyez au truc à 99,9999 %, et au don à 0,0001 %. Ajouter des succès n\'y changera plus rien.')), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    function f(v) { return nb(v, 0) + '\u00a0dB'; }
    D.slider(gr, 'avant l\'expérience, un don', -120, -10, 5, don, f, function (v) { don = v; dire(); m(); }); D.slider(gr, 'avant l\'expérience, un truc', -120, -10, 5, truc, f, function (v) { truc = v; dire(); m(); });
    D.bouton(b, 'Une annonce juste', function () { file += 1; m(); }); D.bouton(b, 'Dix de plus', function () { file += 10; m(); }); var bs = D.bouton(b, 'J\'avais oublié le truc', function () { sommeil = !sommeil; bs.setAttribute('aria-pressed', !sommeil); dire(); m(); }); bs.setAttribute('aria-pressed', false); D.bouton(b, '↺', function () { n = 0; file = 0; dire(); m(); });
    function P(k) { var w = [Math.pow(2, -k), Math.pow(10, don / 10), sommeil ? Math.pow(10, truc / 10) : 0], s = w[0] + w[1] + w[2]; return w.map(function (x) { return x / s; }); }
    function dire() { var p = P(n); info.innerHTML = fr((n ? n + (n > 1 ? ' annonces justes de suite. ' : ' annonce juste. ') : 'Rien n\'a encore été annoncé. ') + 'Chance : <b>' + pc(p[0]) + '</b>. ' + (sommeil ? 'Truc : <b>' + pc(p[2]) + '</b>. ' : '') + 'Don : <b>' + pc(p[1]) + '</b>.'); }
    function dessiner(dt) {
      if (file > 0) { h += dt; B.bouge(); if (T.calme) { n = Math.min(NM, n + file); file = 0; } else if (h > 0.07) { h = 0; file--; n = Math.min(NM, n + 1); } if (n >= NM) file = 0; dire(); }
      var g = Z.ctx, tel = Z.W < 480, q = B.repere(Z, { m: [tel ? 42 : 52, tel ? 14 : 88, 40, 28], x: [0, NM], y: [-125, 65], tx: [[0, '0'], [10, '10'], [20, '20'], [30, '30'], [40, '40']], ty: [[-120, '−120'], [-80, '−80'], [-40, '−40'], [0, '0'], [40, '+40']], nx: 'annonces justes à la suite', ny: 'plausibilité (dB)' });
      B.trait(g, q.X(0), q.Y(0), q.X(NM), q.Y(0), '#94A3B8', 1.2, [5, 4]); B.txt(g, tel ? 'le plus plausible' : 'plus plausible que tout le reste', sommeil ? q.X(NM) : q.X(1), q.Y(tel ? 12 : 9), { s: 13, a: sommeil ? 'right' : 'left', c: C.doux, h: '#fff' });
      [[0, C.gris, 'la chance'], [1, C.ocre, 'un don'], [2, PLUIE, 'un truc']].forEach(function (c) {
        if (c[0] === 2 && !sommeil) return; var L = [], k, z; function d(k) { var p = P(k)[c[0]], r = 1 - p; if (r < 1e-13) r = P(k).reduce(function (s, x, i) { return i === c[0] ? s : s + x; }, 0); return clamp(10 * Math.log(p / r) / Math.LN10, -125, 200); }
        for (k = 0; k <= n; k += 0.25) L.push([q.X(k), q.Y(d(k))]); g.save(); g.beginPath(); g.rect(0, q.Y(65), Z.W, Z.H); g.clip(); B.ligne(g, L, c[1], 3); g.restore(); z = L[L.length - 1]; z[1] = Math.max(z[1], q.Y(65)); B.disque(g, z[0], z[1], 5, c[1], '#fff'); if (n < NM - 6 || !tel) B.txt(g, c[2], z[0] + 10, z[1] + (c[0] === 1 && Math.abs(don - truc) < 8 ? 12 : 0), { s: 14, w: 600, c: c[0] ? c[1] : C.doux, h: '#fff' }); else B.txt(g, c[2], z[0] - 6, z[1] - 13, { s: 14, w: 600, a: 'right', c: c[0] ? c[1] : C.doux, h: '#fff' });
      });
    }
    dire(); var m = B.boucle(host, Z, dessiner);
  }

  /* ---------------------------------------------------------------- les mêmes articles pour tous */
  function Journal(host) {
    var G = [], n = 0, cas = 'confiance', DEP = { confiance: [[0.5, 0.9], [0.5, 0.5], [0.5, 0.1]], avis: [[0.9, 0.5], [0.5, 0.5], [0.1, 0.5]] }, CO = [H, C.vert, N, C.ocre, C.violet, '#475569'];
    var Z = B.zone(host, function (l) { return l < 480 ? 1.06 : 0.86; }, 'Des lecteurs placés selon leur confiance dans le journal et leur avis sur le médicament', 480);
    var info = T.infos(host, fr('6 articles lus par tous. Tous sur la diagonale : le même article effraie les uns et rassure les autres.')), ctl = T.commandes(host), bt = T.boutons(ctl), b = T.boutons(ctl);
    T.choix(bt, [['confiance', 'Même avis, confiance différente'], ['avis', 'Même confiance, avis différents'], ['foule', 'Une foule au hasard']], 'confiance', function (v) { cas = v; zero(); m(); });
    var ba = D.bouton(b, 'Un article : « ce médicament est dangereux »', function () { lire(); m(); }); D.bouton(b, '↺', function () { zero(); m(); });
    function zero() { n = 0; var d = DEP[cas]; if (!d) { d = []; for (var i = 0; i < 60; i++) d.push([0.04 + 0.92 * R(), 0.04 + 0.92 * R()]); } G = d.map(function (q, i) { var a = q[0], c = q[1]; return { w: [a * c, (1 - a) * c, a * (1 - c), (1 - a) * (1 - c)], x: c, y: a, tr: [[c, a]], c: CO[i % 6] }; }); dire(); }
    function lire() { n++; G.forEach(function (q) { var s = 0; q.w = q.w.map(function (x, i) { x *= [0.9, 0.1, 0.1, 0.9][i]; s += x; return x; }).map(function (x) { return x / s; }); q.tr.push([q.w[0] + q.w[1], q.w[0] + q.w[2]]); }); dire(); }
    function dire() {
      B.eteindre(ba, n >= 6); var a = n === 1 ? 'Un article lu par tous. ' : n + ' articles, les mêmes pour tous. ';
      info.innerHTML = fr(!n ? { confiance: 'Trois lecteurs hésitent sur le médicament. Ils ne font pas confiance au journal de la même façon.', avis: 'Trois lecteurs jugent le journal de la même façon. Ils n\'ont pas le même avis sur le médicament.', foule: 'Soixante lecteurs, avec des avis et des confiances au hasard.' }[cas] : a + { confiance: 'Celui qui y croyait a peur, celui qui s\'en méfiait est <b>rassuré</b>.', avis: 'Aucun n\'a changé d\'avis sur le médicament : c\'est <b>le journal</b> qu\'ils ont jugé.', foule: n < 3 ? 'Les lecteurs glissent vers la diagonale.' : 'Tous sur la <b>diagonale</b> : le même article effraie les uns et rassure les autres.' }[cas]);
    }
    function dessiner(dt) {
      var g = Z.ctx, q = B.repere(Z, { m: [54, 26, 42, 28], x: [0, 1], y: [0, 1], tx: [[0, '0'], [0.5, '50\u00a0%'], [1, '100\u00a0%']], ty: [[0, '0'], [0.5, '50\u00a0%'], [1, '100\u00a0%']], nx: 'confiance dans le journal', ny: '« ce médicament est dangereux »' }), f = cas === 'foule';
      B.trait(g, q.X(0), q.Y(0), q.X(1), q.Y(1), '#CBD5E1', 1.4, [5, 5]);
      G.forEach(function (p) { var z = p.tr[p.tr.length - 1]; p.x = B.vers(p.x, z[0], dt, 4); p.y = B.vers(p.y, z[1], dt, 4); var L = p.tr.slice(0, -1).map(function (t) { return [q.X(t[0]), q.Y(t[1])]; }).concat([[q.X(p.x), q.Y(p.y)]]); if (!f) { B.ligne(g, L, p.c, 2, [2, 4]); B.disque(g, L[0][0], L[0][1], 5, '#fff', p.c, 2); } });
      G.forEach(function (p) { B.jeton(g, q.X(p.x), q.Y(p.y), f ? 5.5 : 9.5, f ? (p.y > 0.5 ? H : N) : p.c); });
    }
    zero(); var m = B.boucle(host, Z, dessiner);
  }

  /* ---------------------------------------------------------------- le dé de moyenne connue */
  function Entropie(host) {
    var mu = 4.5, p, v = [0, 0, 0, 0, 0, 0], alt = null, Z = B.zone(host, function (l) { return l < 480 ? 0.78 : 0.46; }, 'La loi la plus étalée pour un dé de moyenne donnée', 640);
    var info = T.infos(host, fr('Entropie : 2,37 bits. L\'autre dé a la même moyenne, mais une entropie de 1,85 bit : il suppose quelque chose que l\'on ne sait pas.')), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'moyenne observée des lancers', 1.5, 5.5, 0.1, mu, function (x) { return nb(x, 1); }, function (x) { mu = x; alt = null; calc(); m(); }); D.bouton(b, 'Un autre dé de même moyenne', function () { autre(); dire(); m(); });
    function loi(l) { var s = 0, w = [1, 2, 3, 4, 5, 6].map(function (k) { var x = Math.exp(l * (k - 3.5)); s += x; return x; }); return w.map(function (x) { return x / s; }); }
    function moy(q) { return q.reduce(function (s, x, i) { return s + x * (i + 1); }, 0); } function ent(q) { return q.reduce(function (s, x) { return x > 1e-12 ? s - x * Math.log2(x) : s; }, 0); }
    function calc() { var a = -12, c = 12, i, l; for (i = 0; i < 60; i++) { l = (a + c) / 2; if (moy(loi(l)) < mu) a = l; else c = l; } p = loi(l); dire(); }
    function autre() {                                    // un écart qui ne change ni la somme ni la moyenne
      var d = [0, 0, 0, 0, 0, 0], i, k; for (k = 0; k < 5; k++) { i = 1 + Math.floor(R() * 4); var s = R() < 0.5 ? -1 : 1, u = 1 + Math.floor(R() * Math.min(i, 5 - i)); d[i - u] += s; d[i + u] += s; d[i] -= 2 * s; }
      var t = 1e9; d.forEach(function (x, i) { if (x < 0) t = Math.min(t, -p[i] / x); }); if (t > 1e8) return autre(); alt = p.map(function (x, i) { return Math.max(0, x + 0.92 * t * d[i]); });
    }
    function dire() { info.innerHTML = fr(alt ? 'Même moyenne, mais une entropie de ' + nb(ent(alt), 2) + ' bits au lieu de ' + nb(ent(p), 2) + ' : ce dé suppose <b>quelque chose que l\'on ne sait pas</b>.' : Math.abs(mu - 3.5) < 0.04 ? 'Moyenne ordinaire : aucune raison de préférer une face, elles sont <b>toutes à égalité</b>.' : 'Moyenne ' + nb(mu, 1) + ', et rien d\'autre : on penche vers les ' + (mu > 3.5 ? 'grandes' : 'petites') + ' faces, <b>le moins possible</b>. Entropie : ' + nb(ent(p), 2) + ' bits.'); }
    function dessiner(dt) {
      var g = Z.ctx, W = Z.W, k = W / 6, y1 = Z.H - 50, mx = Math.max(0.36, Math.max.apply(null, p), alt ? Math.max.apply(null, alt) : 0), l = Math.min(k * 0.62, 66); B.trait(g, 0, y1, W, y1, '#94A3B8', 1.2);
      p.forEach(function (x, i) { v[i] = B.vers(v[i], x, dt, 9); var X = k * (i + 0.5), h = (y1 - 26) * v[i] / mx; B.rect(g, X - l / 2, y1 - h, l, h, [6, 6, 0, 0], '#7C6BB0'); if (alt) { var a = (y1 - 26) * alt[i] / mx; B.rect(g, X - l / 2 - 4, y1 - a, l + 8, a, [6, 6, 0, 0], null, C.ocre, 2.4); } B.txt(g, nb(100 * v[i], v[i] < 0.0995 ? 1 : 0) + '\u00a0%', X, y1 - h + (h > 34 && alt ? 15 : -13), { a: 'center', s: 14, w: 600, c: h > 34 && alt ? '#fff' : C.encre, h: h > 34 && alt ? null : '#fff' }); B.de(g, X, y1 + 27, 34, i + 1); });
    }
    calc(); v = p.slice(); var m = B.boucle(host, Z, dessiner);
  }

  T.poser({ 'by-monde': Monde, 'by-db': Decibels, 'by-truc': Truc, 'by-journal': Journal, 'by-entropie': Entropie });
})();
