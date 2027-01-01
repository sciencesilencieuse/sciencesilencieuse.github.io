/* Inférence bayésienne, page « Diagnostiquer ».
     by-depistage    mille femmes passent une mammographie
     by-moustiques   dengue, chikungunya ou zika
     by-spam         un filtre antispam, mot après mot
     by-epave        chercher une épave : ne rien trouver est une information
   Nécessite dynsys.js, tqc/commun.js, bayes/outils.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, B = window.By;
  if (!D || !T || !B) return;
  var C = T.C, el = D.el, H = B.H, N = B.N, fr = B.fr, pc = B.pc, nb = B.nb, clamp = D.clamp, R = Math.random;

  /* ---------------------------------------------------------------- le dépistage */
  function Depistage(host) {
    var NB = 1000, r = B.alea(12), P = [], i, et = 0, pr = 1, se = 90, sp = 91, M, VP, FN, FP, VN; for (i = 0; i < NB; i++) P.push({ o: i, u: r() }); P.map(function (q) { return [r(), q]; }).sort(function (a, b) { return a[0] - b[0]; }).forEach(function (z, k) { z[1].o = k; });
    var Z = B.zone(host, function (l) { return l < 480 ? 1.15 : 0.44; }, 'Mille femmes, malades en prune et bien portantes en bleu, triées par le test', 740);
    var info = T.infos(host, fr('Test positif : 9 malades et 89 bien portantes, donc malade à 9,2 %. Test négatif : bien portante à 99,89 %.')), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl), b2 = T.boutons(ctl);
    function f(v) { return nb(v) + '\u00a0%'; }
    var s = [D.slider(gr, 'part de malades', 0.1, 20, 0.1, pr, f, function (v) { pr = v; maj(); m(); }), D.slider(gr, 'sensibilité', 50, 100, 1, se, f, function (v) { se = v; maj(); m(); }), D.slider(gr, 'spécificité', 50, 100, 1, sp, f, function (v) { sp = v; maj(); m(); })];
    var bs = T.choix(b, [[0, 'Avant le test'], [1, 'Après le test']], 0, function (v) { et = v; maj(); m(); });
    [['Mammographie', 1, 90, 91], ['Dix fois plus de malades', 10, 90, 91], ['Dix fois moins', 0.1, 90, 91], ['Test plus spécifique', 1, 90, 99]].forEach(function (q) { D.bouton(b2, q[0], function () { pr = q[1]; se = q[2]; sp = q[3]; s[0].set(pr); s[1].set(se); s[2].set(sp); et = 1; maj(); m(); }); });
    function en(x) { return nb(x > 9.5 ? Math.round(x) : x); }
    function maj() { bs.forEach(function (q, k) { q.setAttribute('aria-pressed', k === et); }); M = NB * pr / 100; VP = M * se / 100; FN = M - VP; VN = (NB - M) * sp / 100; FP = NB - M - VN; info.innerHTML = fr(!et ? '1 000 femmes sans symptôme, dont <b class="by-h">' + nb(M) + '</b> malade' + (M >= 2 ? 's' : '') + '.' : 'Test positif : ' + en(VP) + ' malade' + (VP >= 2 ? 's' : '') + ' et ' + en(FP) + ' bien portantes, donc malade à <b class="by-h">' + pc(VP / (VP + FP)) + '</b>. Test négatif : bien portante à <b class="by-n">' + pc(VN / (VN + FN)) + '</b>.'); }
    function dessiner(dt) {
      var g = Z.ctx, W = Z.W, Hh = Z.H, tel = W < 480, nm = Math.round(M), vp = Math.round(VP), vn = Math.round(VN), K = [0, 0], npos = vp + NB - nm - vn, w1 = tel ? W : W * 0.36, h1 = tel ? Hh * 0.42 : Hh, x2 = tel ? 0 : w1 + 14, y2 = tel ? h1 + 12 : 0, w2 = W - x2, h2 = Hh - y2;
      if (et) { B.rect(g, 1, 1, w1 - 2, h1 - 2, 12, '#FDF6EC', B.OR, 2); B.rect(g, x2 + 1, y2 + 1, w2 - 2, h2 - 2, 12, '#F5F8FB', '#CBD5E1', 2); B.txt(g, 'test positif : ' + npos, 14, 19, { w: 600 }); B.txt(g, 'test négatif : ' + (NB - npos), x2 + 14, y2 + 19, { w: 600 }); }
      function pave(n, w, h) { var p = Math.min(16, Math.sqrt(w * h / Math.max(1, n))); while (Math.ceil(n / Math.floor(w / p)) * p > h) p *= 0.98; return p; }
      var pp = pave(npos, w1 - 28, h1 - 46), pn = pave(NB - npos, w2 - 28, h2 - 46), c0 = tel ? 25 : 50, dessin = [[], []];
      P.forEach(function (q, i) {
        var ma = i < nm, pos = ma ? i < vp : i - nm >= vn, X, Y, rr, k;
        if (!et) { X = (q.o % c0 + 0.5) * W / c0; Y = (Math.floor(q.o / c0) + 0.5) * Hh / (NB / c0); rr = Math.min(W / c0, Hh * c0 / NB) * (ma ? 0.42 : 0.32); }
        else { k = K[pos ? 0 : 1]++; var p = pos ? pp : pn, co = Math.floor(((pos ? w1 : w2) - 28) / p); X = (pos ? 14 : x2 + 14) + (k % co + 0.5) * p; Y = (pos ? 36 : y2 + 36) + (Math.floor(k / co) + 0.5) * p; rr = p * (ma ? 0.46 : 0.38); }
        if (q.x === undefined || q.W !== W) { q.x = X; q.y = Y; q.r = rr; q.W = W; } var vv = 4 + q.u * 4; q.x = B.vers(q.x, X, dt, vv); q.y = B.vers(q.y, Y, dt, vv); q.r = B.vers(q.r, rr, dt, 6); dessin[ma ? 1 : 0].push(q);
      });
      dessin[0].forEach(function (q) { B.disque(g, q.x, q.y, q.r, '#7FA6C6'); }); dessin[1].forEach(function (q) { B.disque(g, q.x, q.y, q.r, H, '#fff', 1); });
    }
    maj(); var m = B.boucle(host, Z, dessiner);
  }

  /* ---------------------------------------------------------------- les moustiques */
  function Moustiques(host) {
    var MA = ['Dengue', 'Chikungunya', 'Zika'], SY = [['Fièvre', 95, 75, 75], ['Courbatures', 75, 95, 50], ['Douleurs aux yeux', 50, 25, 50], ['Peu de globules blancs', 50, 50, 25], ['Hémorragie', 25, 5, 5]], ABS = ['Pas de fièvre', 'Pas de courbatures', 'Aucune douleur aux yeux', 'Globules blancs normaux', 'Pas d\'hémorragie'], tit = [], rep = [0, 0, 0, 0, 0], PRI = { non: [1 / 3, 1 / 3, 1 / 3], oui: [0.05, 0.9, 0.05] }, pri = 'non', p = PRI.non, v = p.slice(), cel = [], bs = [];
    var bx = el('div', 'tableau-large'), tb = el('table', 'by-sympt'), h = '<tr><th></th>' + MA.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '<th>ce patient</th></tr>'; tb.innerHTML = h; bx.appendChild(tb); host.appendChild(bx);
    SY.forEach(function (s, i) { var tr = el('tr', '', '<th>' + s[0] + '</th>'); tit[i] = tr.firstChild; cel[i] = [1, 2, 3].map(function (k) { var c = el('td', '', ''); tr.appendChild(c); return c; }); var c = el('td'), b = el('button', 'by-rep', '?'); b.type = 'button'; b.setAttribute('aria-label', s[0]); b.addEventListener('click', function () { rep[i] = (rep[i] + 1) % 3; maj(); m(); }); c.appendChild(b); tr.appendChild(c); bs[i] = b; tb.appendChild(tr); });
    var Z = B.zone(host, function (l) { return 126 / l; }, 'Probabilité de chaque maladie', 620), info = T.infos(host, fr('Le plus plausible : chikungunya, à 35 %, mais le zika et la dengue restent possibles.')), ctl = T.commandes(host), b0 = T.boutons(ctl), b1 = T.boutons(ctl);
    T.choix(b0, [['non', 'Aucune épidémie'], ['oui', 'Épidémie de chikungunya']], 'non', function (x) { pri = x; maj(); m(); });
    D.bouton(b1, 'Fièvre, mal aux yeux, pas de courbatures', function () { rep = [1, 2, 1, 0, 0]; maj(); m(); }); D.bouton(b1, '↺', function () { rep = [0, 0, 0, 0, 0]; maj(); m(); });
    function maj() {
      var q = PRI[pri].map(function (x, k) { return SY.reduce(function (s, y, i) { return s * (rep[i] === 1 ? y[k + 1] / 100 : rep[i] === 2 ? 1 - y[k + 1] / 100 : 1); }, x); }), t = q[0] + q[1] + q[2]; p = q.map(function (x) { return x / t; });
      SY.forEach(function (s, i) { tit[i].textContent = rep[i] === 2 ? ABS[i] : s[0]; bs[i].textContent = ['?', 'oui', 'non'][rep[i]]; bs[i].className = 'by-rep' + ['', ' oui', ' non'][rep[i]]; cel[i].forEach(function (c, k) { c.textContent = (rep[i] === 2 ? 100 - s[k + 1] : s[k + 1]) + '\u00a0%'; c.className = rep[i] ? 'lu' : ''; }); });
      var i = p.indexOf(Math.max.apply(null, p)); info.innerHTML = fr(p[i] - Math.min.apply(null, p) < 0.001 ? 'Rien ne départage les trois maladies. Touchez la dernière colonne.' : 'Le plus plausible : <b>' + MA[i].toLowerCase() + '</b>, à ' + pc(p[i]) + (p[i] < 0.6 ? ', mais les deux autres restent possibles.' : '.'));
    }
    function dessiner(dt) { var g = Z.ctx, W = Z.W, x0 = 104, w = W - x0 - 56, mx = Math.max.apply(null, p); MA.forEach(function (x, k) { v[k] = B.vers(v[k], p[k], dt, 7); var y = 4 + k * 41; B.txt(g, x, x0 - 10, y + 17, { a: 'right', w: 600, s: 14 }); B.rect(g, x0, y, w, 33, 7, B.SABLE); if (v[k] > 0.004) B.rect(g, x0, y, w * v[k], 33, 7, p[k] === mx ? H : '#C58AA8'); B.txt(g, pc(v[k]), x0 + w + 8, y + 17, { w: 600 }); }); }
    maj(); var m = B.boucle(host, Z, dessiner);
  }

  /* ---------------------------------------------------------------- le filtre antispam */
  function Spam(host) {
    /* sur 100 messages : combien contiennent le mot, parmi les indésirables puis parmi les autres (nombres inventés) */
    var MOT = { 'félicitations': [12, 2], 'gagné': [20, 1], 'gratuit': [25, 2], 'cliquez': [30, 3], 'vite': [15, 5], 'téléphone': [8, 4], 'bonjour': [40, 70], 'lycée': [1, 10], 'réunion': [1, 12], 'lundi': [3, 15], 'joyeux': [1, 6], 'anniversaire': [2, 6], 'cadeau': [15, 4], 'voyage': [10, 5], 'bises': [1, 12] };
    var MSG = ['Félicitations ! Vous avez gagné un téléphone gratuit, cliquez vite.', 'Bonjour, la réunion de lundi au lycée est annulée.', 'Joyeux anniversaire ! Ton cadeau : un voyage gratuit. Bises'], id = 0, o = 1, v = 0.5, seuil = 0.9;
    T.choix(T.boutons(host), [[0, 'Message 1'], [1, 'Message 2'], [2, 'Message 3']], 0, function (x) { id = x; zero(); m(); });
    var bx = el('div', 'by-msg'); host.appendChild(bx); var Z = B.zone(host, function (l) { return 92 / l; }, 'Probabilité que le message soit indésirable', 640), info = T.infos(host, fr('« anniversaire » : dans 2 indésirables sur 100 et 6 messages ordinaires sur 100. La cote est multipliée par 0,33.')), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'seuil pour classer en indésirable', 0.5, 0.99, 0.01, seuil, function (x) { return Math.round(100 * x) + '\u00a0%'; }, function (x) { seuil = x; m(); }); D.bouton(b, 'Lire tout le message', function () { [].forEach.call(bx.querySelectorAll('button'), lire); m(); }); D.bouton(b, '↺ Oublier', function () { zero(); m(); });
    function cle(w) { return w.toLowerCase().replace(/[^a-zà-ÿœ]/g, ''); }
    function lire(q) { if (q.disabled) return; q.disabled = true; var w = cle(q.textContent), z = MOT[w]; if (!z) { q.className = 'nul'; info.innerHTML = fr('« ' + w + ' » : un mot aussi banal partout n\'apprend rien.'); return; } var f = z[0] / z[1]; o *= f; q.className = f > 1 ? 'oui' : 'non'; info.innerHTML = fr('« ' + w + ' » : dans ' + z[0] + (z[0] > 1 ? ' indésirables' : ' indésirable') + ' sur 100 et ' + z[1] + (z[1] > 1 ? ' messages ordinaires' : ' message ordinaire') + ' sur 100. La cote est multipliée par <b>' + nb(f, f < 0.95 ? 2 : f % 1 ? 1 : 0) + '</b>.'); }
    function zero() { o = 1; bx.innerHTML = ''; MSG[id].replace(/ ([!:])/g, '\u00a0$1').split(' ').forEach(function (w) { var q = el('button', '', w); q.type = 'button'; q.addEventListener('click', function () { lire(q); m(); }); bx.appendChild(q); }); info.innerHTML = fr('Au départ, un message sur deux est indésirable. <b>Touchez les mots</b>, un par un.'); }
    function dessiner(dt) { var g = Z.ctx, W = Z.W, p = o / (1 + o), x = W * seuil, d = p >= seuil; v = B.vers(v, p, dt); B.barre(g, 0, 26, W, 36, v, 'indésirable ' + pc(v), 'ordinaire ' + pc(1 - v)); B.trait(g, x, 18, x, 68, C.encre, 3); B.txt(g, 'seuil', x, 9, { a: 'center', s: 13, w: 600 }); B.txt(g, d ? '→ dossier des indésirables' : '→ boîte de réception', 0, 80, { w: 600, c: d ? H : N }); }
    zero(); var m = B.boucle(host, Z, dessiner);
  }

  /* ---------------------------------------------------------------- l'épave */
  function Epave(host) {
    var n = 26, l = 15, P, V, F, vrai, trouve, k, qual = 0.8, file = 0, h = 0, der = null, clic = 0, Z = B.zone(host, l / n, 'Carte de la mer : probabilité de présence de l\'épave', 700), info; Z.wrap.classList.add('by-rond');
    info = T.infos(host, fr('Trouvée à la 12e plongée, dans une zone à 34 % ! Au départ, on ne lui donnait que 2,1 % de chances.')); var ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'chance de voir l\'épave quand on passe dessus', 0.3, 1, 0.05, qual, function (v) { return Math.round(100 * v) + '\u00a0%'; }, function (v) { qual = v; }); var b1 = D.bouton(b, 'Plonger au meilleur endroit', function () { meilleur(); m(); }), b2 = D.bouton(b, 'Dix plongées', function () { file = 10; m(); }); D.bouton(b, '↺ Un autre naufrage', function () { zero(); m(); });
    function zero() {
      var i, s = 0, x, y, u; P = []; for (i = 0; i < n * l; i++) { x = i % n + 0.5; y = Math.floor(i / n) + 0.5; u = Math.exp(-(Math.pow(x - 8, 2) + Math.pow(y - 9, 2)) / 14) + 0.9 * Math.exp(-Math.pow(y - 9 + 0.42 * (x - 8), 2) / 5 - Math.pow(x - 15, 2) / 34) + 0.012; P.push(u); s += u; }
      P = P.map(function (q) { return q / s; }); V = P.slice(); F = []; k = 0; trouve = false; file = 0; der = null; u = R(); for (vrai = 0; vrai < n * l - 1 && (u -= P[vrai]) > 0; vrai++) { } dire();
    }
    function cases(x, y) { var L = [], i, j; for (j = -1; j <= 1; j++) for (i = -1; i <= 1; i++) if (x + i >= 0 && x + i < n && y + j >= 0 && y + j < l) L.push((y + j) * n + x + i); return L; }
    function poids(x, y) { return cases(x, y).reduce(function (s, i) { return s + P[i]; }, 0); }
    function plonger(x, y) { if (trouve) return; var L = cases(x, y), p0 = poids(x, y), s = 0; k++; der = { x: x, y: y, p: p0 }; F.push([x, y]); if (L.indexOf(vrai) >= 0 && R() < qual) { trouve = true; file = 0; dire(); return; } L.forEach(function (i) { P[i] *= 1 - qual; }); P.forEach(function (q) { s += q; }); P = P.map(function (q) { return q / s; }); der.q = poids(x, y); dire(); }
    function meilleur() { var x, y, a = [0, 0, -1], p; for (y = 1; y < l - 1; y++) for (x = 1; x < n - 1; x++) { p = poids(x, y); if (p > a[2]) a = [x, y, p]; } plonger(a[0], a[1]); }
    function dire() { B.eteindre(b1, trouve); B.eteindre(b2, trouve); info.innerHTML = fr(!k ? 'Rouge : probable. Bleu : improbable. Choisissez où plonger, ou laissez faire le calcul.' : trouve ? '<b>Trouvée</b> à la plongée n° ' + k + ', dans une zone à ' + pc(der.p) + '.' : 'Plongée n° ' + k + ' : rien. La zone passe de ' + pc(der.p) + ' à <b>' + pc(der.q) + '</b>, et toutes les autres montent un peu.'); }
    var PAL = [[12, 44, 84], [28, 92, 140], [60, 150, 170], [240, 200, 110], [214, 72, 62]]; function coul(u) { u = clamp(u, 0, 1) * 4; var i = Math.min(3, Math.floor(u)), f = u - i; return 'rgb(' + PAL[i].map(function (a, j) { return Math.round(a + (PAL[i + 1][j] - a) * f); }).join(',') + ')'; }
    function dessiner(dt) {
      if (file > 0) { h += dt; B.bouge(); if (T.calme) while (file > 0) { file--; meilleur(); } else if (h > 0.28) { h = 0; file--; meilleur(); } }
      var g = Z.ctx, c = Z.W / n, mx = Math.max.apply(null, P), i; Z.mx = B.vers(Z.mx || mx, mx, dt, 5);
      for (i = 0; i < n * l; i++) { V[i] = B.vers(V[i], P[i], dt, 6); g.fillStyle = coul(Math.pow(V[i] / Z.mx, 0.62)); g.fillRect((i % n) * c, Math.floor(i / n) * c, c + 0.6, c + 0.6); }
      F.forEach(function (q, j) { var d = j === F.length - 1; B.rect(g, (q[0] - 1) * c + 1, (q[1] - 1) * c + 1, 3 * c - 2, 3 * c - 2, 4, null, d ? '#fff' : 'rgba(255,255,255,.28)', d ? 2.5 : 1); });
      if (trouve) { var x = (vrai % n + 0.5) * c, y = (Math.floor(vrai / n) + 0.5) * c, e = Math.max(1, c / 17); g.save(); g.translate(x, y); g.rotate(-0.25); g.scale(e, e); g.beginPath(); g.moveTo(-22, 0); g.lineTo(22, 0); g.lineTo(15, 12); g.lineTo(-16, 12); g.closePath(); g.fillStyle = '#F6E7C8'; g.fill(); g.strokeStyle = '#26314D'; g.lineWidth = 1.6; g.stroke(); B.rect(g, -8, -9, 14, 9, 1, '#F6E7C8', '#26314D', 1.6); B.trait(g, 9, 0, 13, -18, '#26314D', 2); g.restore(); }
      var X = 8 * c, Y = 9 * c; B.trait(g, X - 7, Y, X + 7, Y, '#fff', 2.5); B.trait(g, X, Y - 7, X, Y + 7, '#fff', 2.5); if (Z.W > 480) B.txt(g, 'dernier signal', X + 12, Y + 16, { s: 13, w: 600, c: '#fff', h: 'rgba(12,44,84,.7)' });
    }
    Z.cv.style.cursor = 'crosshair'; Z.cv.addEventListener('click', function (e) { var r = Z.cv.getBoundingClientRect(), c = Z.W / n; plonger(clamp(Math.floor((e.clientX - r.left) / c), 1, n - 2), clamp(Math.floor((e.clientY - r.top) / c), 1, l - 2)); m(); });
    zero(); var m = B.boucle(host, Z, dessiner);
  }

  T.poser({ 'by-depistage': Depistage, 'by-moustiques': Moustiques, 'by-spam': Spam, 'by-epave': Epave });
})();
