/* Inférence bayésienne, page « Deux enfants, trois portes ».
     by-enfants   quatre-vingt-seize familles, triées de deux façons
     by-monty     Monty Hall : trois ou dix portes, un présentateur qui sait ou qui trébuche
   Nécessite dynsys.js, tqc/commun.js, bayes/outils.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, B = window.By;
  if (!D || !T || !B) return;
  var C = T.C, H = B.H, N = B.N, fr = B.fr, pc = B.pc, nb = B.nb, clamp = D.clamp, R = Math.random;

  function Enfants(host) {
    var F = [], mode = 'tout', tot = { tout: [0, 0], une: [0, 0], jardin: [0, 0] }, Z = B.zone(host, function (l) { return l < 480 ? 1.3 : 0.44; }, 'Quatre-vingt-seize familles de deux enfants', 720);
    var info = T.infos(host, fr('On écarte les familles dont l\'enfant au jardin est un garçon. Sur 96 000 familles, il en reste 48 000, dont 24 000 avec deux filles : 50,0 %.')), ctl = T.commandes(host), bt = T.boutons(ctl), b = T.boutons(ctl);
    T.choix(bt, [['tout', 'Toutes les familles'], ['une', '« Au moins une fille »'], ['jardin', '« Une fille est au jardin »']], 'tout', function (v) { mode = v; dire(); m(); });
    D.bouton(b, 'D\'autres familles', function () { naitre(1); m(); }); D.bouton(b, 'Mille fois de suite', function () { naitre(1000); m(); });
    function garde(f, k) { return k === 'tout' || (k === 'une' ? f.e[0] || f.e[1] : f.e[f.j]); }
    function naitre(n) { while (n--) { var G = []; for (var i = 0; i < 96; i++) { var f = { e: [R() < 0.5 ? 1 : 0, R() < 0.5 ? 1 : 0], j: R() < 0.5 ? 0 : 1, a: F[i] ? F[i].a : 1 }; G.push(f); Object.keys(tot).forEach(function (k) { if (garde(f, k)) { tot[k][1]++; if (f.e[0] && f.e[1]) tot[k][0]++; } }); } F = G; } dire(); }
    function dire() { var z = tot[mode]; info.innerHTML = fr({ tout: 'Un carré vert marque l\'enfant qui joue au jardin. ', une: 'On écarte les familles de deux garçons. ', jardin: 'On écarte les familles dont l\'enfant au jardin est un garçon. ' }[mode] + 'Sur les ' + nb(z[1]) + ' familles ' + (mode === 'tout' ? 'vues' : 'qui restent') + ', ' + nb(z[0]) + ' ont deux filles : <b>' + nb(100 * z[0] / z[1], 1) + ' %</b>.'); }
    function dessiner(dt) {
      var g = Z.ctx, W = Z.W, co = W < 480 ? 8 : 16, li = 96 / co, w = W / co, h = Z.H / li, r = Math.min(w * 0.19, h * 0.3);
      F.forEach(function (f, i) {
        f.a = B.vers(f.a, garde(f, mode) ? 1 : 0.1, dt, 7); var x = (i % co + 0.5) * w, y = (Math.floor(i / co) + 0.5) * h, deux = f.e[0] && f.e[1]; g.globalAlpha = f.a; B.rect(g, x - w * 0.45, y - h * 0.42, w * 0.9, h * 0.84, 8, deux ? '#F9E9F0' : '#F3F6F9', deux ? H : '#CBD5E1', deux ? 2 : 1);
        [0, 1].forEach(function (k) { var X = x + (k ? 1 : -1) * w * 0.21; if (f.j === k) B.rect(g, X - r * 1.32, y - r * 1.32, r * 2.64, r * 2.64, 5, '#A9D18E'); B.jeton(g, X, y, r, f.e[k] ? H : N); if (r > 7) B.txt(g, f.e[k] ? 'F' : 'G', X, y + 1, { a: 'center', s: r * 1.15, w: 600, c: '#fff' }); });
      }); g.globalAlpha = 1;
    }
    naitre(1); var m = B.boucle(host, Z, dessiner);
  }

  function Monty(host) {
    var n = 3, sait = true, auto, choix, ouv, fini, garde, ang, NB, dernier = null, Z = B.zone(host, function (l) { return n === 3 ? (l < 480 ? 0.62 : 0.36) : (l < 480 ? 0.94 : 0.4); }, 'Des portes : une voiture, des chèvres', 700), Q = B.zone(host, function (l) { return l < 480 ? 0.3 : 0.15; }, 'Part de parties gagnées en gardant sa porte et en changeant', 700);
    var info = T.infos(host, fr('Monty ouvre une porte au hasard et tombe sur la voiture ! La partie est annulée. Recommençons.')), ctl = T.commandes(host), b = T.boutons(ctl), b0 = T.boutons(ctl), b1 = T.boutons(ctl);
    var bg = D.bouton(b, 'Je garde ma porte', function () { finir(true); }), bc = D.bouton(b, 'Je change', function () { finir(false); }); D.bouton(b, '↺ Rejouer', function () { neuf(); m(); }); D.bouton(b, '1 000 parties', mille);
    T.choix(b0, [[3, 'Trois portes'], [10, 'Dix portes']], 3, function (v) { n = v; remise(); Z.W = 0; Z.mesurer(); m(); }); T.choix(b1, [[true, 'Monty sait où est la voiture'], [false, 'Monty ouvre au hasard']], true, function (v) { sait = v; remise(); m(); });
    function remise() { NB = { g: [0, 0], c: [0, 0] }; neuf(); }
    function neuf() { auto = Math.floor(R() * n); choix = -1; ouv = []; fini = false; ang = []; for (var i = 0; i < n; i++) ang.push(0); maj(); info.innerHTML = fr('Une voiture, ' + (n - 1) + ' chèvres. <b>Touchez une porte.</b>'); }
    function maj() { B.eteindre(bg, choix < 0 || fini); B.eteindre(bc, choix < 0 || fini); }
    function reste() { for (var i = 0; i < n; i++) if (i !== choix && ouv.indexOf(i) < 0) return i; }
    function ouvrir() { var L = [], i; for (i = 0; i < n; i++) if (i !== choix) L.push(i); var g = sait ? (choix === auto ? L[Math.floor(R() * L.length)] : auto) : L[Math.floor(R() * L.length)]; ouv = L.filter(function (x) { return x !== g; }); }
    function choisir(i) {
      choix = i; ouvrir(); if (ouv.indexOf(auto) >= 0) { fini = true; info.innerHTML = fr('Monty ouvre au hasard et <b>tombe sur la voiture</b> ! La partie est annulée. Rejouez.'); }
      else info.innerHTML = fr((n === 3 ? 'Monty ouvre une porte : une chèvre. ' : 'Monty ouvre huit portes : huit chèvres. ') + 'Gardez-vous la porte ' + (choix + 1) + ', ou prenez-vous la <b>' + (reste() + 1) + '</b> ?'); maj(); m();
    }
    function finir(k) { garde = k; fini = true; var f = k ? choix : reste(), g = f === auto; NB[k ? 'g' : 'c'][1]++; if (g) NB[k ? 'g' : 'c'][0]++; info.innerHTML = fr((g ? '<b>La voiture !</b> ' : '<b>Une chèvre…</b> ') + (k === g ? 'Elle était derrière votre premier choix.' : 'Votre premier choix cachait une chèvre.').replace('Elle', g ? 'Elle' : 'La voiture')); maj(); m(); }
    function mille() {
      var i, v = 0, s = [auto, choix, ouv, fini]; for (i = 0; i < 1000; i++) { auto = Math.floor(R() * n); choix = Math.floor(R() * n); ouvrir(); if (ouv.indexOf(auto) >= 0) { v++; continue; } NB.g[1]++; NB.c[1]++; if (choix === auto) NB.g[0]++; else NB.c[0]++; } auto = s[0]; choix = s[1]; ouv = s[2]; fini = s[3];
      info.innerHTML = fr('1 000 parties, jouées des deux façons.' + (sait ? ' Changer gagne <b>' + (n === 3 ? 'deux fois sur trois' : 'neuf fois sur dix') + '</b>.' : ' ' + nb(v) + ' sont annulées. Dans les autres, <b>changer ou garder revient au même</b>.')); m();
    }
    function porte(g, x, y, w, h, i) {
      var a = ang[i], gagne = i === auto, sel = i === choix, e = w * (1 - 0.84 * a); B.rect(g, x - 5, y - 5, w + 10, h + 5, [8, 8, 0, 0], sel ? B.OR : '#8C7A66'); B.rect(g, x, y, w, h, [4, 4, 0, 0], '#2B3550');
      if (a > 0.05) { g.globalAlpha = a; g.font = Math.round(w * 0.58) + 'px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000'; g.fillText(gagne ? '🚗' : '🐐', x + w * 0.55, y + h * 0.66); g.globalAlpha = 1; }
      var c = g.createLinearGradient(x, 0, x + e, 0); c.addColorStop(0, '#A9324F'); c.addColorStop(1, a > 0.1 ? '#6B1730' : '#8E2140'); g.fillStyle = c; g.beginPath(); g.moveTo(x, y); g.lineTo(x + e, y + 9 * a); g.lineTo(x + e, y + h + 7 * a); g.lineTo(x, y + h); g.closePath(); g.fill();
      if (a < 0.5) { B.txt(g, '' + (i + 1), x + e / 2, y + h * 0.38, { a: 'center', s: Math.min(34, w * 0.42), w: 600, c: '#fff' }); B.disque(g, x + e * 0.86, y + h * 0.56, Math.max(2.5, w * 0.04), '#F2D27A'); }
    }
    function geo() { var W = Z.W, co = n === 3 ? 3 : W < 480 ? 5 : 10, li = n / co, pw = Math.min(W / co * 0.72, 120), ph = (Z.H / li) - 34; ph = Math.min(ph, pw * 1.75); return { co: co, li: li, w: pw, h: ph, k: Z.H / li }; }
    function dessiner(dt) {
      var q = geo(), g = Z.ctx, i; for (i = 0; i < q.li; i++) { var ys = i * q.k + 16 + q.h; B.rect(g, 0, ys, Z.W, 8, 4, '#D9CBB4'); }
      for (i = 0; i < n; i++) { ang[i] = B.vers(ang[i], ouv.indexOf(i) >= 0 || fini ? 1 : 0, dt, 5); porte(g, (i % q.co + 0.5) * Z.W / q.co - q.w / 2, Math.floor(i / q.co) * q.k + 16, q.w, q.h, i); }
      g = Q.ctx; var x0 = 104, w = Q.W - x0, h = Q.H / 2 - 6; [['en gardant', NB.g, '#64748B'], ['en changeant', NB.c, C.vert]].forEach(function (z, i) { var p = z[1][1] ? z[1][0] / z[1][1] : 0, y = 3 + i * (h + 6), k = i ? 'vc' : 'vg'; Q[k] = B.vers(Q[k] || 0, p, dt, 7); B.txt(g, z[0], 0, y + h / 2, { s: 14, w: 600, c: z[2] }); B.rect(g, x0, y, w, h, 7, B.SABLE); if (Q[k] > 0.01) B.rect(g, x0, y, w * Q[k], h, 7, z[2]); if (z[1][1]) { var s = nb(z[1][0]) + ' sur ' + nb(z[1][1]), d = Q[k] > 0.6; B.txt(g, s, x0 + w * Q[k] + (d ? -10 : 10), y + h / 2 + 1, { s: 14, w: 600, a: d ? 'right' : 'left', c: d ? '#fff' : C.encre }); } });
    }
    Z.cv.style.cursor = 'pointer'; Z.cv.addEventListener('click', function (e) { if (choix >= 0) return; var r = Z.cv.getBoundingClientRect(), q = geo(), i = Math.floor((e.clientX - r.left) / Z.W * q.co) + q.co * Math.floor((e.clientY - r.top) / q.k); if (i >= 0 && i < n) choisir(i); });
    remise(); var m = B.boucle(host, [Z, Q], dessiner);
  }

  T.poser({ 'by-enfants': Enfants, 'by-monty': Monty });
})();
