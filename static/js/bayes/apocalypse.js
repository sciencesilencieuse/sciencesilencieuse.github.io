/* Inférence bayésienne, page « L'argument de l'Apocalypse ».
     by-chars       estimer une production d'après quelques numéros de série
     by-maisons     un dieu bizarre crée dix ou cent habitants
     by-humanite    la fin du monde, chiffrée
   Nécessite dynsys.js, tqc/commun.js, bayes/outils.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, B = window.By;
  if (!D || !T || !B) return;
  var C = T.C, H = B.H, N = B.N, fr = B.fr, pc = B.pc, nb = B.nb, clamp = D.clamp, R = Math.random, VIO = '#6B4FA0';

  function Chars(host) {
    var V, L, vu, MX = 1000, Z = B.zone(host, function (l) { return l < 480 ? 1.06 : 0.6; }, 'Numéros des chars capturés et plausibilité du nombre total de chars', 700);
    var info = T.infos(host, fr('12 chars, le plus grand numéro est 312. Estimation : 337. Il y en a entre 312 et 412, à 95 %. En réalité, il y en avait 327.')), b = T.boutons(T.commandes(host));
    var b1 = D.bouton(b, 'Capturer un char', function () { prendre(); m(); }), b2 = D.bouton(b, 'Révéler la production', function () { vu = true; dire(); m(); }); D.bouton(b, '↺ Une autre usine', function () { zero(); m(); });
    function zero() { V = 90 + Math.floor(R() * 420); L = []; vu = false; dire(); }
    function prendre() { var x; do { x = 1 + Math.floor(R() * V); } while (L.indexOf(x) >= 0); L.push(x); dire(); }
    function loi() { var k = L.length, M = Math.max.apply(null, L.concat([k, 1])), w = [], s = 0, n, i, x; for (n = 0; n <= MX; n++) { x = 0; if (n >= M) { x = 1; for (i = 0; i < k; i++) x *= M / (n - i); } w.push(x); s += x; } return { w: w.map(function (x) { return x / s; }), M: M }; }
    function dire() {
      var k = L.length, q = loi(), s = 0, n = 0; while (s < 0.95 && n <= MX) s += q.w[n++]; B.eteindre(b1, vu || k >= 14); B.eteindre(b2, vu || !k);
      info.innerHTML = fr(!k ? 'Les chars sont numérotés dans l\'ordre de fabrication : 1, 2, 3… Combien l\'usine en a-t-elle produit ?' : (k > 1 ? k + ' chars, le plus grand numéro est ' + q.M + '. ' : 'Un char, numéro ' + q.M + '. ') + 'Estimation : <b>' + nb(q.M * (1 + 1 / k) - 1, 0) + '</b>. À 95 %, il y en a entre ' + q.M + ' et ' + (n - 1) + '.' + (vu ? ' En réalité : <b>' + V + '</b>.' : ''));
    }
    function char(g, x, y, e, n) { g.save(); g.translate(x, y); g.scale(e, e); var c = g.createLinearGradient(0, -16, 0, 14); c.addColorStop(0, '#93A06F'); c.addColorStop(1, '#5D6943'); B.trait(g, 8, -11, 38, -14, '#5D6943', 4); B.rect(g, -13, -19, 25, 14, 5, c, '#424B2F', 1.2); B.rect(g, -29, -7, 58, 12, 4, c, '#424B2F', 1.2); B.rect(g, -31, 3, 62, 13, 7, '#3A4230'); for (var i = -2; i < 3; i++) B.disque(g, i * 11, 9.5, 4, '#8C9484'); g.restore(); B.txt(g, '' + n, x, y + 28 * e, { a: 'center', w: 600, s: 14 }); }
    function dessiner(dt) {
      var g = Z.ctx, W = Z.W, tel = W < 480, co = 7, k = W / co, e = Math.min(0.9, k / 78), li = 54 * e + 8, haut = 2 * li + 8; L.forEach(function (x, i) { char(g, (i % co + 0.5) * k, 24 * e + Math.floor(i / co) * li, e, x); }); if (!L.length) B.txt(g, 'aucun char capturé', W / 2, haut / 2, { a: 'center', c: C.doux });
      var z = loi(), mx = Math.max.apply(null, z.w), q = B.repere(Z, { m: [12, 22, 42, haut + 26], x: [0, MX], y: [0, 1], tx: [[0, '0'], [250, '250'], [500, '500'], [750, '750'], [1000, '1\u00a0000']], nx: 'nombre total de chars' }), P = [], i; B.txt(g, 'plausibilité', 2, haut + 12, { s: 13.5 });
      Z.v = Z.v || z.w.slice(); Z.mx = B.vers(Z.mx || mx, mx, dt, 6); for (i = 0; i <= MX; i += 2) { P.push([q.X(i), q.Y(0.96 * z.w[i] / Z.mx)]); if (i + 2 > z.M && i < z.M) P.push([q.X(z.M), q.Y(0)]); } B.aire(g, P, q.Y(0), 'rgba(107,79,160,.18)'); B.ligne(g, P, VIO, 2.6);
      L.forEach(function (x) { B.trait(g, q.X(x), q.Y(0) - 12, q.X(x), q.Y(0), '#5D6943', 2.5); }); if (vu) { B.trait(g, q.X(V), q.Y(0), q.X(V), q.Y(1), H, 2.4, [6, 4]); B.txt(g, 'la vérité : ' + V, q.X(V) + (V > 480 && tel ? -8 : 8), q.Y(0.97), { w: 600, c: H, h: '#fff', a: V > 480 && tel ? 'right' : 'left' }); }
    }
    zero(); var m = B.boucle(host, Z, dessiner);
  }

  function Maisons(host) {
    var pile = null, moi = -1, tP = 9, S = { a: [0, 0], b: [0, 0] }, tot = 0, md = 'a', v = 0.5, Z = B.zone(host, function (l) { return l < 480 ? 1.24 : 0.52; }, 'Cent maisons numérotées, habitées ou vides', 720);
    var info = T.infos(host, fr('100 000 univers. Un habitant tiré au sort dans chacun : quand il habite au numéro 7, son univers est de type « pile » dans 90,9 % des cas.')), ctl = T.commandes(host), b0 = T.boutons(ctl), b = T.boutons(ctl);
    T.choix(b0, [['a', 'Un habitant tiré au sort par univers'], ['b', 'Tous les habitants comptent']], 'a', function (x) { md = x; dire(); m(); }); D.bouton(b, 'Créer un univers', function () { un(); tP = 0; dire(); m(); }); D.bouton(b, 'Dix mille univers', function () { for (var i = 0; i < 10000; i++) un(); tP = 9; dire(); m(); }); D.bouton(b, '↺', function () { pile = null; S = { a: [0, 0], b: [0, 0] }; tot = 0; dire(); m(); });
    function un() { pile = R() < 0.5; moi = Math.floor(R() * (pile ? 10 : 100)); tot++; var j = pile ? 0 : 1; S.b[j]++; if (moi === 6) S.a[j]++; }
    function dire() { var z = S[md], s = z[0] + z[1]; info.innerHTML = fr(!tot ? 'Pile : dix habitants, aux numéros 1 à 10. Face : cent habitants, un par maison.' : !s ? nb(tot) + (tot > 1 ? ' univers' : ' univers') + ', et le sort n\'est pas encore tombé sur le numéro 7.' : nb(tot) + ' univers. ' + (md === 'a' ? 'Un habitant tiré au sort dans chacun : quand il' : 'Parmi tous ceux qui habitent au numéro 7 : chacun') + (md === 'a' ? ' habite au numéro 7, son univers est de type « pile » dans <b>' : ' compte, et leur univers est de type « pile » dans <b>') + nb(100 * z[0] / s, 1) + ' %</b> des cas.'); }
    function dessiner(dt) {
      tP += dt; if (tP < 0.8) B.bouge(); var g = Z.ctx, W = Z.W, tel = W < 480, f = clamp(tP / 0.7, 0, 1), ex = f < 1 ? Math.abs(Math.cos(f * Math.PI * 6)) : 1, px = tel ? 34 : 50, py = tel ? 36 : Z.H * 0.33, r = tel ? 28 : 40; g.save(); g.translate(px, py); g.scale(Math.max(0.06, ex), 1); B.jeton(g, 0, 0, r, pile === null ? '#D5C08D' : f < 1 ? B.OR : pile ? H : N); if (f >= 1) B.txt(g, pile === null ? '?' : pile ? 'pile' : 'face', 0, 1, { a: 'center', w: 600, s: tel ? 15 : 19, c: '#fff' }); g.restore();
      if (tel) B.txt(g, pile === null ? 'la pièce du dieu bizarre' : f < 1 ? '' : pile ? 'dix habitants' : 'cent habitants', 76, py, { w: 600 });
      var co = tel ? 10 : 20, x0 = tel ? 0 : 108, y0 = tel ? 76 : 4, k = (W - x0) / co, li = tel ? (Z.H - 76 - 74) / 10 : (Z.H - 84) / 5, u = Math.min(k * 0.8, li * 0.84);
      for (var i = 0; i < 100; i++) { var x = x0 + (i % co + 0.5) * k, y = y0 + (Math.floor(i / co) + 0.5) * li, hab = pile !== null && f >= 1 && (!pile || i < 10), el = md === 'a' && hab && i === moi; g.beginPath(); g.moveTo(x - u / 2, y - u * 0.08); g.lineTo(x, y - u / 2); g.lineTo(x + u / 2, y - u * 0.08); g.lineTo(x + u * 0.4, y - u * 0.08); g.lineTo(x + u * 0.4, y + u / 2); g.lineTo(x - u * 0.4, y + u / 2); g.lineTo(x - u * 0.4, y - u * 0.08); g.closePath(); g.fillStyle = hab ? (el ? '#F0A92E' : '#FCE4A8') : '#E4E9EF'; g.fill(); g.lineWidth = i === 6 ? 2.6 : 1; g.strokeStyle = i === 6 ? C.encre : hab ? '#A98B45' : '#C3CEDA'; g.stroke(); B.txt(g, '' + (i + 1), x, y + u * 0.2, { a: 'center', s: Math.max(10, u * 0.38), w: i === 6 ? 700 : 500, c: i === 6 ? C.encre : hab ? '#6B5420' : '#94A3B8' }); }
      var z = S[md], s = z[0] + z[1], yb = Z.H - 40; B.txt(g, 'Au numéro 7, de quel univers vient-on ?', 0, yb - 14, { w: 600, s: tel ? 14 : 15 }); if (s) { v = B.vers(v, z[0] / s, dt, 6); B.barre(g, 0, yb, W, 38, v, (tel ? 'pile ' : 'pile, dix habitants : ') + nb(100 * v, 0) + '\u00a0%', (tel ? 'face ' : 'face, cent habitants : ') + nb(100 - 100 * v, 0) + '\u00a0%'); } else B.rect(g, 0, yb, W, 38, 8, B.SABLE);
    }
    dire(); var m = B.boucle(host, Z, dessiner);
  }

  function Humanite(host) {
    var L = [0.0001, 0.001, 0.01, 0.05, 0.1, 0.25, 0.5, 0.75, 0.9], i0 = 2, md = 'a', v = 0.01, w = 0.9, Z = B.zone(host, function (l) { return (l < 480 ? 330 : 300) / l; }, 'Deux avenirs de l\'humanité, avant et après avoir appris notre rang de naissance', 700);
    var info = T.infos(host, fr('Exister était mille fois plus probable avec mille fois plus d\'humains : les deux effets se compensent, et l\'on revient à 0,01 %.')), ctl = T.commandes(host); D.slider(T.grille(ctl), 'fin proche : votre avis de départ', 0, 8, 1, i0, function (i) { return pc(L[Math.round(i)]); }, function (x) { i0 = Math.round(x); dire(); m(); });
    T.choix(T.boutons(ctl), [['a', 'Je suis un humain tiré au hasard'], ['b', 'Être né plaide pour un monde peuplé']], 'a', function (x) { md = x; dire(); m(); });
    function post() { var p = L[i0], o = p / (1 - p) * (md === 'a' ? 1000 : 1); return o / (1 + o); }
    function dire() { info.innerHTML = fr(md === 'a' ? 'Notre rang est mille fois plus attendu si la fin est proche. La cote est multipliée par 1 000 : de ' + pc(L[i0]) + ' à <b class="by-h">' + pc(post()) + '</b>.' : 'Exister était mille fois plus probable avec mille fois plus d\'humains : les deux effets <b>se compensent</b>, et l\'on revient à ' + pc(L[i0]) + '.'); }
    function dessiner(dt) {
      var g = Z.ctx, W = Z.W, tel = W < 480, y; [['Fin proche : 200 milliards d\'humains en tout', H, 0.5], ['Galaxie : 200 000 milliards d\'humains en tout', N, 0.0005]].forEach(function (q, i) { y = 10 + i * 74; B.txt(g, q[0], 0, y, { w: 600, c: q[1], s: tel ? 13.5 : 15 }); var c = g.createLinearGradient(0, 0, W, 0); c.addColorStop(0, q[1]); c.addColorStop(1, i ? '#8FB4D0' : '#D79AB7'); B.rect(g, 0, y + 14, W, 20, 10, c); var x = Math.max(11, W * q[2]); B.disque(g, x, y + 24, 9, B.OR, '#fff', 2.5); B.txt(g, i ? 'nous, tout au début' : 'nous, à mi-chemin', i ? 0 : x, y + 46, { s: 13.5, a: i ? 'left' : 'center', c: '#8A5A10', w: 600 }); });
      v = B.vers(v, L[i0], dt, 7); w = B.vers(w, post(), dt, 7); y = tel ? 172 : 164; [['Avant de penser à notre rang', v], ['Après', w]].forEach(function (q, i) { var Y = y + i * (tel ? 76 : 68); B.txt(g, q[0], 0, Y, { w: 600 }); B.barre(g, 0, Y + 14, W, 34, q[1], 'fin proche ' + pc(q[1]), 'galaxie ' + pc(1 - q[1])); });
    }
    dire(); var m = B.boucle(host, Z, dessiner);
  }

  T.poser({ 'by-chars': Chars, 'by-maisons': Maisons, 'by-humanite': Humanite });
})();
