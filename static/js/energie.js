/* Énergie cinétique et travail (physique/meca/energie) : les figures à plat.
   À charger après dynsys.js, tqc/commun.js et meca/outils.js. Les figures en 3D sont dans energie3d.js ;
   l'expérience de Galilée et la preuve de Bernoulli dans galilee.js et bernoulli.js.
   Conteneurs remplis par ce script :
     en-chocs      deux boules : quantité de mouvement et énergie avant et après       en-boites    n boîtes à 1 m, ou une boîte à n mètres
     en-chariots   même force : sur la même distance, ou pendant la même durée         en-train     deux boules de pâte, vues du train et du quai
     en-triangles  la distance d'élan se compte en triangles : v² et le facteur 1/2     en-luge      part utile d'une force
     en-muscle     tenir une charge : le muscle glisse et rattrape, le crochet non      en-rebonds   balle qui rebondit, ses quatre énergies
     en-voiture    puissance perdue dans l'air et dans les pneus */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, M = window.Meca;
  if (!D || !T || !M) return;
  var TAU = 2 * Math.PI, RAD = Math.PI / 180, nf = D.nf, txt = M.txt, fl = M.fl, lecture = M.lecture, disque = M.disque, barre = M.barre;
  var ROSE = '#D6335A', BLEU = '#2F7FC2', NUIT = '#0B4F7C', OR = '#D9A400', FEU = '#E8703A', ENC = '#334155', DOUX = '#64748B', VERT = '#0B8F6A', FOND = '#EEF2F7';
  function boule(g, x, y, r, c) { var q = c === ROSE ? ['#FFD3DE', '#E8597C', '#B32048'] : c === FEU ? ['#FFE3B0', '#F2934E', '#C2481C'] : ['#D3E8F8', '#5FA3D8', '#22669F']; disque(g, x, y, r, q[0], q[1], q[2]); }
  function petit(host) { return host.clientWidth < 480; }
  function info(p, h) { if (p.innerHTML !== h) p.innerHTML = h; }

  /* ---------------------------------------------------------------- les chocs */
  function chocs(host) {
    var S = M.repere(host, petit(host) ? 0.86 : 0.5, -4.6, 4.6, 0, 'Deux boules se heurtent : la quantité de mouvement totale ne change jamais, l\'énergie se conserve si elles rebondissent.', 680);
    var mB = 1, vA = 2, vB = -2, colle = false, t = 0, TC = 1.5, FIN = 3.4, arret = 0;
    function etat() {
      var ap = t >= TC, V = (vA + mB * vB) / (1 + mB), a = vA, b = vB; if (ap) { a = colle ? V : 2 * V - vA; b = colle ? V : 2 * V - vB; }
      var E0 = (vA * vA + mB * vB * vB) / 2, ea = a * a / 2, eb = mB * b * b / 2; return { a: a, b: b, pa: a, pb: mB * b, ea: ea, eb: eb, q: Math.max(0, E0 - ea - eb), E0: E0 };
    }
    function dessin() {
      T.effacer(S); var g = S.ctx, X = S.px, Y = S.py, k = X(1) - X(0), W = S.W, H = S.H, e = etat(), rA = 0.42, rB = 0.42 * Math.cbrt(mB), hs = H - 150, ys = hs - 14;
      var c = -(rB - rA) / 2, d = t - TC, xa = c - rA + e.a * d, xb = c + rB + e.b * d, r1 = rA * k, r2 = rB * k;
      g.fillStyle = '#CBD5E1'; g.fillRect(0, ys, W, 3);
      boule(g, X(xa), ys - r1, r1, ROSE); boule(g, X(xb), ys - r2, r2, BLEU); if (colle && d >= 0 && e.q > 0.01) { g.fillStyle = 'rgba(255,170,60,0.55)'; g.beginPath(); g.arc(X((xa + xb) / 2 + (rA - rB) / 2), ys - r1, 0.32 * k * Math.min(1, e.q / 2), 0, TAU); g.fill(); }
      fl(g, X(xa), ys - 2 * r1 - 12, X(xa) + e.a * 0.42 * k, ys - 2 * r1 - 12, ROSE, 3.4, 11); fl(g, X(xb), ys - 2 * r2 - 12, X(xb) + e.b * 0.42 * k, ys - 2 * r2 - 12, BLEU, 3.4, 11);
      /* flèches de quantité de mouvement, mises bout à bout */
      var x0 = W * 0.4, u = W * 0.052, y = hs + 34; txt(g, 'quantité de mouvement', 4, hs + 14, ENC, 13, '#fff', 'left');
      g.fillStyle = '#94A3B8'; g.fillRect(x0 - 0.75, y - 10, 1.5, 46);
      fl(g, x0, y, x0 + e.pa * u, y, ROSE, 5, 13); fl(g, x0 + e.pa * u, y + 11, x0 + (e.pa + e.pb) * u, y + 11, BLEU, 5, 13);
      var P = e.pa + e.pb; if (Math.abs(P) < 0.02) { g.fillStyle = ENC; g.beginPath(); g.arc(x0, y + 25, 4.5, 0, TAU); g.fill(); } else fl(g, x0, y + 25, x0 + P * u, y + 25, ENC, 5, 13);
      txt(g, 'total', x0 + (P >= -0.02 ? -10 : 10), y + 25, ENC, 12, '#fff', P >= -0.02 ? 'right' : 'left');
      /* énergie : barre empilée */
      var L = (W - 8) / 10, y2 = hs + 104; txt(g, 'énergie', 4, y2 - 13, ENC, 13, '#fff', 'left'); barre(g, 4, y2, W - 8, 26, FOND);
      barre(g, 4, y2, e.ea * L, 26, ROSE, 4); barre(g, 4 + e.ea * L, y2, e.eb * L, 26, BLEU, 4); barre(g, 4 + (e.ea + e.eb) * L, y2, e.q * L, 26, FEU, 4);
      if (e.q * L > 60) txt(g, 'chaleur', 4 + (e.ea + e.eb + e.q / 2) * L, y2 + 13, '#fff', 12, 'rgba(160,70,20,0.6)');
      lire([sg(P) + '&nbsp;kg·m/s', nf(e.ea + e.eb, 2) + '&nbsp;J', nf(e.q, 2) + '&nbsp;J']);
    }
    function sg(x) { return (x < -0.005 ? '−' : '') + nf(Math.abs(x), 1); }
    var lire = lecture(host, ['mouvement total', 'énergie des boules', 'chaleur']), ctl = T.commandes(host), gr = T.grille(ctl), b1 = T.boutons(ctl), b2 = T.boutons(ctl);
    D.slider(gr, 'masse de la bleue', 1, 4, 0.5, mB, function (v) { return nf(v, 1) + ' kg'; }, function (v) { mB = v; lancer(); });
    D.slider(gr, 'vitesse de la bleue', 0, 2, 0.5, 2, function (v) { return nf(v, 1) + ' m/s'; }, function (v) { vB = -v; lancer(); });
    T.choix(b1, [['r', 'Elles rebondissent'], ['c', 'Elles se collent']], 'r', function (v) { colle = v === 'c'; lancer(); });
    function lancer() { t = T.calme ? 2.4 : 0; arret = 0; dessin(); }
    var an = T.animer(host, function (dt) { if (t >= FIN) { if ((arret += dt) > 1.2) lancer(); return; } t += dt * 0.8; dessin(); }, b2);
    D.bouton(b2, '↺ Relancer', function () { lancer(); an.marche(true); }); T.suivre(S, dessin); lancer();
  }

  /* ---------------------------------------------------------------- les boîtes de Leibniz */
  function boites(host) {
    var S = M.repere(host, petit(host) ? 0.66 : 0.6, 0, 8.6, -1.35, 'Des boîtes lâchées de 1 mètre et une boîte lâchée de plus haut : même énergie de chaque côté.', 600), n = 4, t = 0, G = 9.8, arret = 0;
    function dessin() {
      T.effacer(S); var g = S.ctx, X = S.px, Y = S.py, k = X(1) - X(0), c = 0.62, i, s = 0.86, h1 = Math.max(0, 1 - G * t * t / 2), h2 = Math.max(0, n - G * t * t / 2), v1 = G * Math.min(t, Math.sqrt(2 / G)), v2 = G * Math.min(t, Math.sqrt(2 * n / G)), x1 = 0.6, x2 = 6.6;
      if (S.r[3] < 4.6) s = 0.8;
      function yy(h) { return Y(h * s); }
      g.fillStyle = '#C7DDDC'; g.fillRect(0, Y(0), S.W, 5);
      g.strokeStyle = '#94A3B8'; g.lineWidth = 1.2; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(X(0.2), yy(1)); g.lineTo(X(4), yy(1)); g.moveTo(X(5.6), yy(n)); g.lineTo(X(8), yy(n)); g.stroke(); g.setLineDash([]);
      txt(g, '1 m', X(4.05), yy(1), DOUX, 13, '#fff', 'left'); txt(g, n + ' m', X(5.5), yy(n), DOUX, 13, '#fff', 'right');
      function bo(x, h, col) { var a = X(x), b = yy(h) - c * k; g.fillStyle = col; g.strokeStyle = 'rgba(51,65,85,0.55)'; g.lineWidth = 1.2; g.beginPath(); if (g.roundRect) g.roundRect(a, b, c * k, c * k, 4); else g.rect(a, b, c * k, c * k); g.fill(); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.moveTo(a + 0.12 * k, b + c * k / 2); g.lineTo(a + (c - 0.12) * k, b + c * k / 2); g.stroke(); }
      for (i = 0; i < n; i++) bo(x1 + i * 0.76, h1, '#5FA3D8'); bo(x2, h2, '#E8597C');
      /* énergie de mouvement : un pavé vaut l'énergie d'une boîte tombée de 1 m */
      var e1 = 1 - h1, e2 = n - h2, p = 0.66 * k, y0 = Y(-0.42), h = 0.5 * k;
      for (i = 0; i < n; i++) { barre(g, X(x1 + i * 0.76 - 0.02), y0, p, h, FOND, 4); barre(g, X(x1 + i * 0.76 - 0.02), y0, p * e1, h, BLEU, 4); var xi = X(8.35) - (n - i) * 0.76 * k; barre(g, xi, y0, p, h, FOND, 4); barre(g, xi, y0, p * Math.max(0, Math.min(1, e2 - i)), h, ROSE, 4); }
      txt(g, 'énergie de mouvement', X(4.3), y0 + h + 13, DOUX, 12);
      lire([nf(v1, 1) + '&nbsp;m/s', nf(v2, 1) + '&nbsp;m/s', nf(n * G * e1, 1) + '&nbsp;J', nf(G * e2, 1) + '&nbsp;J']);
    }
    var lire = lecture(host, ['vitesse à gauche', 'vitesse à droite', 'énergie à gauche', 'énergie à droite']), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'nombre de boîtes, et hauteur de la boîte seule', 1, 4, 1, n, function (v) { return v; }, function (v) { n = v; lancer(); });
    function lancer() { t = T.calme ? 2 : 0; arret = 0; dessin(); }
    var an = T.animer(host, function (dt) { if (arret < 0.6 && t === 0) { arret += dt; return; } if (t * t * G / 2 >= n) { if ((arret += dt) > 4) lancer(); return; } t += dt * 0.4; dessin(); }, b);
    D.bouton(b, '↺ Lâcher', function () { lancer(); an.marche(true); }); T.suivre(S, dessin); lancer();
  }

  /* ---------------------------------------------------------------- deux chariots, une même poussée (F = 1 N) */
  function chariots(host) {
    var S = M.repere(host, petit(host) ? 0.8 : 0.46, -0.9, 7.2, 0, 'Deux chariots, un léger et un lourd, poussés par la même force sur la même distance ou pendant la même durée.', 680), duree = false, t = 0, arret = 0, DI = 3, TP = Math.sqrt(6), MA = [1, 4];
    function mv(m) { var tp = duree ? TP : Math.sqrt(2 * DI * m), a = 1 / m, q = Math.min(t, tp); return { x: a * q * q / 2 + a * q * Math.max(0, t - tp), v: a * q, pousse: t < tp, tp: tp, d: a * tp * tp / 2 }; }
    function dessin() {
      T.effacer(S); var g = S.ctx, X = S.px, k = X(1) - X(0), H = S.H, hb = 74, pas = (H - hb) / 2, u = Math.min(k, pas / 1.25);
      MA.forEach(function (m, i) {
        var q = mv(m), y = pas * (i + 1) - 8, x = X(q.x), c = i ? BLEU : ROSE, l = 0.8 * u, h = (i ? 0.5 : 0.18) * u;
        g.fillStyle = i ? 'rgba(47,127,194,0.13)' : 'rgba(214,51,90,0.12)'; g.fillRect(X(0), y - 0.95 * u, X(q.d) - X(0), 0.95 * u); g.fillStyle = '#CBD5E1'; g.fillRect(0, y, S.W, 3);
        T.trait(S, q.d, S.iy(y), q.d, S.iy(y - 0.95 * u), c, 1.5, [4, 4]);
        g.fillStyle = '#64748B'; g.fillRect(x - l, y - 0.24 * u, l, 0.09 * u); [0.18, 0.62].forEach(function (a) { g.fillStyle = '#334155'; g.beginPath(); g.arc(x - l + a * u, y - 0.09 * u, 0.09 * u, 0, TAU); g.fill(); });
        barre(g, x - 0.68 * u, y - 0.24 * u - h, 0.56 * u, h, c, 4); if (i) txt(g, '4 kg', x - 0.4 * u, y - 0.24 * u - h / 2, '#fff', 12, 'rgba(20,60,100,0.5)'); else txt(g, '1 kg', x - 0.4 * u, y - 0.62 * u, ROSE, 12);
        if (q.pousse) fl(g, x - l - 0.62 * u, y - 0.2 * u, x - l - 2, y - 0.2 * u, OR, 5, 13);
      });
      /* bilan */
      var a = mv(1), b = mv(4), y0 = H - hb + 24, w = S.W, L = w * 0.4, x2 = w * 0.54;
      txt(g, 'énergie', 4, y0 - 13, ENC, 13, '#fff', 'left'); txt(g, 'quantité de mouvement', x2, y0 - 13, ENC, 13, '#fff', 'left');
      [[a, 1, ROSE], [b, 4, BLEU]].forEach(function (z, i) { barre(g, 4, y0 + i * 22, L, 17, FOND, 4); barre(g, 4, y0 + i * 22, L * z[1] * z[0].v * z[0].v / 2 / 3.2, 17, z[2], 4); barre(g, x2, y0 + i * 22, L, 17, FOND, 4); barre(g, x2, y0 + i * 22, L * z[1] * z[0].v / 5.2, 17, z[2], 4); });
      lire([nf(a.v, 2) + '&nbsp;m/s', nf(b.v, 2) + '&nbsp;m/s', nf(Math.min(t, a.tp), 1) + '&nbsp;s', nf(Math.min(t, b.tp), 1) + '&nbsp;s']); info(p, TX[duree ? 1 : 0]);
    }
    var TX = ['Même <b>distance</b> de poussée&nbsp;: les deux chariots reçoivent la même <b>énergie</b>.', 'Même <b>durée</b> de poussée&nbsp;: les deux chariots reçoivent la même <b>quantité de mouvement</b>.'];
    var lire = lecture(host, ['vitesse du léger', 'vitesse du lourd', 'poussée du léger', 'poussée du lourd']), p = T.infos(host, TX), ctl = T.commandes(host), b1 = T.boutons(ctl), b2 = T.boutons(ctl);
    T.choix(b1, [['d', 'Même distance'], ['t', 'Même durée']], 'd', function (v) { duree = v === 't'; lancer(); });
    function lancer() { t = T.calme ? 5 : 0; arret = 0; dessin(); }
    var an = T.animer(host, function (dt) { if (t > (duree ? 5.5 : 6)) { if ((arret += dt) > 2) lancer(); return; } t += dt; dessin(); }, b2);
    D.bouton(b2, '↺ Relancer', function () { lancer(); an.marche(true); }); T.suivre(S, dessin); lancer();
  }

  /* ---------------------------------------------------------------- deux boules de pâte dans un train */
  function train(host) {
    var S = M.repere(host, petit(host) ? 0.78 : 0.46, -5, 5, 0, 'Deux boules de pâte à modeler se heurtent dans un train, vues du train puis vues du quai.', 680), quai = false, t = 0, TC = 1.9, FIN = 3.7, arret = 0;
    function dessin() {
      T.effacer(S); var g = S.ctx, X = S.px, k = X(1) - X(0), W = S.W, H = S.H, hb = 104, sol = H - hb - 16, d = t - TC, xw = quai ? d * 1.0 : 0, L = 2.55, hw = Math.min(1.55 * k, sol - 40), y1 = sol - 0.2 * k - 4, i, ap = d >= 0, r = 0.3 * k, yb = y1 - 6 - r;
      /* les poteaux sont fixes au sol */
      for (i = -4; i <= 4; i++) { var xp = X(((i * 2.4 - (quai ? 0 : d * 1.0) + 60) % 21.6 + 21.6) % 21.6 - 10.8); g.fillStyle = '#CBD5E1'; g.fillRect(xp - 2, sol - hw - 0.75 * k, 4, hw + 0.75 * k); g.fillRect(xp - 13, sol - hw - 0.6 * k, 26, 3); }
      g.fillStyle = '#94A3B8'; g.fillRect(0, sol, W, 3);
      [-1.7, -1.15, 1.15, 1.7].forEach(function (a) { var x = X(xw + a), w = 0.2 * k, ro = d / 0.2; g.fillStyle = '#334155'; g.beginPath(); g.arc(x, sol - w, w, 0, TAU); g.fill(); g.strokeStyle = '#CBD5E1'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - w * 0.7 * Math.cos(ro), sol - w - w * 0.7 * Math.sin(ro)); g.lineTo(x + w * 0.7 * Math.cos(ro), sol - w + w * 0.7 * Math.sin(ro)); g.stroke(); });
      g.fillStyle = '#F8FAFC'; g.strokeStyle = NUIT; g.lineWidth = 3; g.beginPath(); if (g.roundRect) g.roundRect(X(xw - L), y1 - hw, 2 * L * k, hw, 14); else g.rect(X(xw - L), y1 - hw, 2 * L * k, hw); g.fill(); g.stroke();
      g.fillStyle = 'rgba(47,127,194,0.13)'; [-1.75, -0.6, 0.6, 1.75].forEach(function (a) { g.beginPath(); if (g.roundRect) g.roundRect(X(xw + a - 0.42), y1 - hw + 10, 0.84 * k, hw * 0.34, 6); else g.rect(X(xw + a - 0.42), y1 - hw + 10, 0.84 * k, hw * 0.34); g.fill(); });
      var vt = quai ? 1 : 0, f = 0.75 * k;
      if (!ap) {
        var xa = xw + d - 0.3, xb = xw - d + 0.3; boule(g, X(xa), yb, r, ROSE); boule(g, X(xb), yb, r, BLEU);
        fl(g, X(xa), yb - r - 9, X(xa) + (1 + vt) * f, yb - r - 9, ROSE, 4, 12); if (quai) txt(g, 'immobile', X(xb), yb - r - 11, BLEU, 12); else fl(g, X(xb), yb - r - 9, X(xb) - f, yb - r - 9, BLEU, 4, 12);
      } else {
        var h = Math.exp(-d * 0.5); g.fillStyle = 'rgba(255,160,60,' + (0.45 * h).toFixed(2) + ')'; g.beginPath(); g.arc(X(xw), yb, r * 2.1, 0, TAU); g.fill();
        g.save(); g.translate(X(xw), yb + 2); g.scale(1.25, 0.95); boule(g, 0, 0, r * 1.1, FEU); g.restore(); if (quai) fl(g, X(xw), yb - r - 11, X(xw) + f, yb - r - 11, ENC, 4, 12);
      }
      /* bilan, en unités de l'énergie d'une boule à la vitesse v */
      var u = (W - 74) / 4.15, x0 = 70, ya = H - hb + 16, yc = ya + 44, b = 30; txt(g, 'avant', 4, ya + b / 2, ENC, 13, '#fff', 'left'); txt(g, 'après', 4, yc + b / 2, ENC, 13, '#fff', 'left');
      barre(g, x0, ya, 4 * u, b, FOND); barre(g, x0, yc, 4 * u, b, FOND);
      if (quai) { barre(g, x0, ya, 4 * u, b, ap ? ROSE : 'rgba(214,51,90,0.35)'); txt(g, ap ? 'une boule à 2v : 4 parts' : 'une boule à 2v : combien ?', x0 + 2 * u, ya + b / 2, '#fff', 13, 'rgba(140,20,55,0.6)'); }
      else { barre(g, x0, ya, u - 1, b, ROSE); barre(g, x0 + u + 1, ya, u - 1, b, BLEU); txt(g, '1 part', x0 + u / 2, ya + b / 2, '#fff', 13, 'rgba(140,20,55,0.6)'); txt(g, '1 part', x0 + 1.5 * u, ya + b / 2, '#fff', 13, 'rgba(20,60,110,0.6)'); }
      if (ap) { barre(g, x0, yc, 2 * u - 1, b, FEU); txt(g, 'chaleur : 2 parts', x0 + u, yc + b / 2, '#fff', 13, 'rgba(160,70,20,0.6)'); if (quai) { barre(g, x0 + 2 * u + 1, yc, u - 2, b, ROSE); barre(g, x0 + 3 * u + 1, yc, u - 2, b, BLEU); txt(g, u < 90 ? '1 + 1' : 'deux boules à v : 2 parts', x0 + 3 * u, yc + b / 2, '#fff', u < 90 ? 13 : 12, 'rgba(60,40,80,0.6)'); } }
      info(p, TX[(quai ? 2 : 0) + (ap ? 1 : 0)]); 
    }
    var TX = ['Dans le train, les deux boules arrivent à la même vitesse <i>v</i>.', 'Elles s\'arrêtent net&nbsp;: toute leur énergie est devenue de la <b>chaleur</b>, 2 parts.', 'Du quai, la boule bleue est <b>immobile</b>, et la rose va à la vitesse 2<i>v</i>.', 'La pâte chauffe autant&nbsp;: 2 parts. Et elle continue avec le train&nbsp;: 2 parts de plus. <b>Total&nbsp;: 4.</b>'];
    var p = T.infos(host, TX), ctl = T.commandes(host), b1 = T.boutons(ctl), b2 = T.boutons(ctl);
    T.choix(b1, [['t', 'Vu du train'], ['q', 'Vu du quai']], 't', function (v) { quai = v === 'q'; lancer(); });
    function lancer() { t = T.calme ? 2.6 : 0; arret = 0; dessin(); }
    var an = T.animer(host, function (dt) { if (t >= FIN) { if ((arret += dt) > 2.4) lancer(); return; } t += dt * 0.75; dessin(); }, b2);
    D.bouton(b2, '↺ Relancer', function () { lancer(); an.marche(true); }); T.suivre(S, dessin); lancer();
  }

  /* ---------------------------------------------------------------- la distance d'élan, en triangles */
  function triangles(host) {
    var S = T.cadre(host, petit(host) ? 0.86 : 0.58, [-0.55, 5.1, -0.75, 4.7], 'Vitesse en fonction du temps pendant l\'élan : la distance est l\'aire du triangle, qui grandit comme le carré de la vitesse.', 560), n = 2;
    function dessin() {
      T.effacer(S); var g = S.ctx, X = S.px, Y = S.py, i, j;
      function tri(a, b, c, col) { g.fillStyle = col; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(X(a[0]), Y(a[1])); g.lineTo(X(b[0]), Y(b[1])); g.lineTo(X(c[0]), Y(c[1])); g.closePath(); g.fill(); g.stroke(); }
      for (i = 0; i < n; i++) for (j = 0; j <= i; j++) { tri([i, j], [i + 1, j], [i + 1, j + 1], '#5FA3D8'); if (j < i) tri([i, j], [i, j + 1], [i + 1, j + 1], '#E8597C'); }
      T.trait(S, 0, 0, 4.4, 4.4, '#94A3B8', 1.3, [5, 5]); T.trait(S, 0, 0, n, n, NUIT, 3.4);
      if (n > 1) { g.strokeStyle = '#94A3B8'; g.lineWidth = 1.3; g.setLineDash([4, 4]); g.strokeRect(X(0), Y(n), X(n) - X(0), Y(0) - Y(n)); g.setLineDash([]); }
      fl(g, X(0), Y(0), X(4.85), Y(0), ENC, 2, 10); fl(g, X(0), Y(0), X(0), Y(4.6), ENC, 2, 10); txt(g, 'temps', X(4.85), Y(-0.42), ENC, 13, '#fff', 'left'); txt(g, 'vitesse', X(0) + 9, Y(4.55), ENC, 13, '#fff', 'left');
      for (i = 1; i <= 4; i++) { txt(g, i, X(i), Y(-0.36), DOUX, 13); txt(g, i, X(-0.28), Y(i), DOUX, 13); }
      lire(['× ' + n, nf(n / 2, 1), n * n + '&nbsp;triangle' + (n > 1 ? 's' : '')]);
    }
    var lire = lecture(host, ['durée de l\'élan', 'vitesse moyenne', 'distance']), gr = T.grille(T.commandes(host));
    D.slider(gr, 'vitesse à atteindre', 1, 4, 1, n, function (v) { return v; }, function (v) { n = v; dessin(); }); T.suivre(S, dessin); dessin();
  }

  /* ---------------------------------------------------------------- la part utile d'une force */
  function luge(host) {
    var S = M.repere(host, petit(host) ? 0.72 : 0.44, -3.9, 5.1, -1.7, 'Une force tire une luge de biais : seule compte sa part dans le sens du trajet.', 640), al = 40;
    function dessin() {
      T.effacer(S); var g = S.ctx, X = S.px, Y = S.py, k = X(1) - X(0), a = al * RAD, F = 2.2, x0 = 0, y0 = 0.5, c = Math.cos(a), s = Math.sin(a), w = 10 * 3 * c;
      g.fillStyle = '#E3EEF6'; g.fillRect(0, Y(0), S.W, 0.34 * k); g.fillStyle = '#BCD3E4'; g.fillRect(0, Y(0), S.W, 2);
      function traineau(x, o) { g.globalAlpha = o; g.strokeStyle = '#7A4A25'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(X(x - 0.62), Y(0.06)); g.lineTo(X(x + 0.5), Y(0.06)); g.quadraticCurveTo(X(x + 0.78), Y(0.08), X(x + 0.72), Y(0.38)); g.stroke(); g.lineCap = 'butt'; g.fillStyle = '#A9713F'; g.fillRect(X(x - 0.45), Y(0.38), 0.1 * k, 0.3 * k); g.fillRect(X(x + 0.3), Y(0.38), 0.1 * k, 0.3 * k); barre(g, X(x - 0.68), Y(0.5), 1.32 * k, 0.13 * k, '#C58A54', 4); g.globalAlpha = 1; }
      traineau(-0.05, 1); traineau(2.95, 0.3); fl(g, X(-0.05), Y(-0.62), X(2.95), Y(-0.62), ENC, 2.4, 11); txt(g, 'trajet : 3 m', X(1.45), Y(-0.86), ENC, 13);
      T.trait(S, x0 + F * c, y0 + F * s, x0 + F * c, y0, '#94A3B8', 1.3, [4, 4]);
      fl(g, X(x0), Y(y0), X(x0 + F * c), Y(y0 + F * s), NUIT, 4.5, 14); fl(g, X(x0), Y(y0), X(x0 + F * c), Y(y0), c > 0 ? VERT : ROSE, 6, 14);
      txt(g, 'force : 10 N', X(x0 + (F + 0.3) * c), Y(y0 + Math.max(0.55, (F + 0.3) * s)), NUIT, 13); if (Math.abs(c) > 0.32) txt(g, 'part utile', X(x0 + F * c) + (c > 0 ? 8 : -8), Y(y0), c > 0 ? VERT : ROSE, 13, '#fff', c > 0 ? 'left' : 'right');
      var yb = Y(-1.18), h = 0.32 * k, L = 3.6 * k, xm = X(0.6); barre(g, xm - L, yb, 2 * L, h, FOND); if (c > 0) barre(g, xm, yb, L * c, h, VERT, 4); else barre(g, xm + L * c, yb, -L * c, h, ROSE, 4); g.fillStyle = ENC; g.fillRect(xm - 1, yb - 4, 2, h + 8);
      if (Math.abs(w) < 0.05) w = 0; lire([(c < -0.001 ? '−' : '') + nf(Math.abs(10 * c), 1) + '&nbsp;N', (w < 0 ? '−' : '') + nf(Math.abs(w), 1) + '&nbsp;J', w > 0 ? 'moteur' : w < 0 ? 'résistant' : 'nul']);
    }
    var lire = lecture(host, ['part utile', 'travail', 'il est']), gr = T.grille(T.commandes(host));
    D.slider(gr, 'angle entre la force et le trajet', 0, 180, 5, al, function (v) { return v + '°'; }, function (v) { al = v; dessin(); }); T.suivre(S, dessin); dessin();
  }

  /* ---------------------------------------------------------------- tenir une charge */
  function muscle(host) {
    var S = M.repere(host, petit(host) ? 0.52 : 0.42, 0, 10, 0, 'Les filaments d\'un muscle qui tient une charge glissent puis rattrapent sans cesse, en dépensant de l\'énergie. Un crochet ne bouge pas.', 640), croc = false, t = 0, CY = 0.75;
    function dessin() {
      T.effacer(S); var g = S.ctx, X = S.px, Y = S.py, k = X(1) - X(0), H = S.H, ph = t % CY / CY, s = croc ? 0 : ph < 0.8 ? 0.42 * ph / 0.8 : 0.42 * (1 - (ph - 0.8) / 0.2), top = Y(S.r[3] - 0.45), e = 0.34 * k, i, yc = top + 3 * e, xb = X(3.5 - s);
      /* poulie et charge */
      var px = X(1.35), pr = 0.42 * k; g.strokeStyle = '#64748B'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(xb, yc); g.lineTo(px, yc); g.arc(px, yc + pr, pr, -Math.PI / 2, Math.PI, true); g.lineTo(px - pr, yc + pr + (0.75 + s) * k); g.stroke();
      g.fillStyle = '#E2E8F0'; g.strokeStyle = '#475569'; g.beginPath(); g.arc(px, yc + pr, pr * 0.72, 0, TAU); g.fill(); g.stroke(); g.fillStyle = '#475569'; g.beginPath(); g.arc(px, yc + pr, 3, 0, TAU); g.fill();
      var yw = yc + pr + (0.75 + s) * k; g.fillStyle = '#475569'; g.beginPath(); g.moveTo(px - pr - 0.24 * k, yw); g.lineTo(px - pr + 0.24 * k, yw); g.lineTo(px - pr + 0.44 * k, yw + 0.8 * k); g.lineTo(px - pr - 0.44 * k, yw + 0.8 * k); g.closePath(); g.fill(); txt(g, '5 kg', px - pr, yw + 0.46 * k, '#fff', 12, '#475569');
      if (croc) { g.strokeStyle = '#475569'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(X(9.6), yc); g.lineTo(X(6.2), yc); g.stroke(); g.lineWidth = 3; g.beginPath(); g.moveTo(xb, yc); g.lineTo(X(5.4), yc); g.stroke(); g.lineWidth = 5; g.beginPath(); g.arc(X(5.8), yc, 0.4 * k, 0, 1.5 * Math.PI, true); g.stroke(); g.lineCap = 'butt'; barre(g, X(9.55), top - 4, 0.4 * k, 6 * e + 8, '#94A3B8', 3); txt(g, 'crochet', X(7.8), yc - 18, ENC, 13); }
      else {
        barre(g, xb - 5, top - 4, 9, 6 * e + 8, '#5B86AD', 4); barre(g, X(9.6), top - 4, 9, 6 * e + 8, '#B0486A', 4);
        for (i = 0; i < 4; i++) barre(g, xb, top + 2 * i * e - 4, 3.6 * k, 8, '#5FA3D8', 4);
        for (i = 0; i < 3; i++) { var y = top + (2 * i + 1) * e; barre(g, X(5.0), y - 4, 4.65 * k, 8, '#E8597C', 4); for (var j = 0; j < 4; j++) { var x = X(5.35 + j * 0.45), saut = ph >= 0.8, inc = (saut ? 0.12 : 0.02 - s * 0.5) * k; g.strokeStyle = saut ? OR : '#B32048'; g.lineWidth = saut ? 3 : 2; [-1, 1].forEach(function (q) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + inc, y + q * (e - 5)); g.stroke(); }); } }
        if (ph >= 0.8) { g.fillStyle = OR; for (i = 0; i < 9; i++) { var a = i * 0.7 * TAU; g.beginPath(); g.arc(X(6.1) + Math.cos(a) * (1.1 + 0.1 * (i % 3)) * k, yc + Math.sin(a) * 2.4 * e, 3.2, 0, TAU); g.fill(); } }
        txt(g, ph >= 0.8 ? 'un petit saut : énergie dépensée' : 'le poids tire : les filaments glissent', X(6.4), top + 6 * e + 22, ph >= 0.8 ? '#8A6700' : DOUX, 13);
      }
      lire([nf(t, 0) + '&nbsp;s', '0&nbsp;J', croc ? '0' : nf(Math.floor(t / CY + 0.2), 0)]);
    }
    var lire = lecture(host, ['durée', 'travail reçu par la charge', 'sauts à payer']), ctl = T.commandes(host), b1 = T.boutons(ctl), b2 = T.boutons(ctl);
    T.choix(b1, [['m', 'Tenue par un muscle'], ['c', 'Tenue par un crochet']], 'm', function (v) { croc = v === 'c'; t = 0; dessin(); });
    T.animer(host, function (dt) { t += dt * 0.5; dessin(); }, b2); if (T.calme) t = 3; T.suivre(S, dessin); dessin();
  }

  /* ---------------------------------------------------------------- les rebonds */
  function rebonds(host) {
    var S = T.cadre(host, petit(host) ? 0.8 : 0.5, [0, 10, 0, 1], 'Une balle rebondit. Son énergie passe de la hauteur au mouvement, puis à la déformation, et finit en chaleur.', 680);
    var G = 9.8, K = 900, am = 9, y, v, q, t, ech, arret, E0, H0 = 1.8, B = G / 2 / K, FIN = 7.5, col = [NUIT, ROSE, VERT, FEU], noms = ['hauteur', 'mouvement', 'déformation', 'chaleur'];
    function lancer() { y = H0; v = 0; q = 0; t = 0; arret = 0; E0 = G * (H0 + B); ech = []; if (T.calme) while (t < 5) pas(1 / 60); dessin(); }
    function parts() { return [y < 0 ? 0 : G * (y + B), v * v / 2, y < 0 ? K * y * y / 2 + G * (y + B) : 0, q]; }
    function pas(dt) { for (var i = 0; i < 40; i++) { var h = dt / 40, a = -G; if (y < 0) { a += -K * y - am * v; q += am * v * v * h; } v += a * h; y += v * h; } var e = parts(), s = e[0] + e[1] + e[2]; q = Math.max(0, E0 - s); t += dt; ech.push([t].concat(parts())); }
    function dessin() {
      T.effacer(S); var g = S.ctx, W = S.W, H = S.H, sol = H - 26, w = W * 0.24, k = (sol - 40) / (H0 + 0.3), r = 0.17 * k, a = Math.min(0, y), cx = w / 2, ec = 1 + a / 0.34, i, j;
      g.fillStyle = '#C7DDDC'; g.fillRect(2, sol, w - 4, 5); g.save(); g.translate(cx, sol - Math.max(0, y) * k - r * ec); g.scale(1 / Math.sqrt(ec), ec); var th = Math.min(1, q / E0); boule(g, 0, 0, r, th > 0.55 ? FEU : ROSE); g.restore();
      var x0 = w + 14, L = W - x0 - 4, y0 = 8, h = sol - y0; barre(g, x0, y0, L, h, '#F3F6FA', 8);
      if (ech.length > 1) for (i = 3; i >= 0; i--) { g.fillStyle = col[i]; g.beginPath(); g.moveTo(x0, sol); ech.forEach(function (e) { var s = 0; for (j = 0; j <= i; j++) s += e[j + 1]; g.lineTo(x0 + L * e[0] / FIN, sol - h * s / E0); }); g.lineTo(x0 + L * ech[ech.length - 1][0] / FIN, sol); g.closePath(); g.fill(); }
      txt(g, 'temps', W - 8, H - 10, DOUX, 12, '#fff', 'right'); txt(g, 'énergie totale : constante', x0 + 10, y0 + 15, '#fff', 12, 'rgba(60,60,80,0.55)', 'left');
      lire(parts().map(function (e) { return nf(100 * e / E0, 0) + '&nbsp;%'; }));
    }
    var lire = lecture(host, noms.map(function (n, i) { return '<i style="display:inline-block;width:0.8em;height:0.8em;border-radius:3px;margin-right:0.35em;background:' + col[i] + '"></i>' + n; })), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'mollesse de la balle', 2, 24, 1, am, function (z) { return z < 6 ? 'très vive' : z < 14 ? 'ordinaire' : 'molle'; }, function (z) { am = z; lancer(); });
    var an = T.animer(host, function (dt) { if (t >= FIN) { if ((arret += dt) > 2.5) lancer(); return; } pas(dt * 0.7); dessin(); }, b);
    D.bouton(b, '↺ Lâcher', function () { lancer(); an.marche(true); }); T.suivre(S, dessin); lancer();
  }

  /* ---------------------------------------------------------------- la voiture : air 1,2 kg/m³, S = 1,8 m², Cx = 0,30 ; pneus 1,5 % de 1 020 kg */
  function voiture(host) {
    var S = T.cadre(host, petit(host) ? 0.95 : 0.6, [0, 1, 0, 1], 'Une voiture pousse l\'air devant elle. Puissance perdue dans l\'air et dans les pneus selon la vitesse.', 680), V = 120, ph = 0;
    function air(u) { return 0.5 * 1.2 * 1.8 * 0.3 * u * u * u; } function pneu(u) { return 0.015 * 1020 * 9.81 * u; }
    function hasard(i) { var s = Math.sin(i * 127.1 + 3.7) * 43758.5; return s - Math.floor(s); }
    function dessin() {
      T.effacer(S); var g = S.ctx, W = S.W, H = S.H, u = V / 3.6, r = H * 0.36, k = Math.min(W / 13, r / 1.75), xc = 0.4 * k, i;
      /* la colonne d'air rencontrée en un dixième de seconde */
      var xa = xc + 4.05 * k, la = u * 0.1 * k * 1.55; g.fillStyle = 'rgba(95,163,216,0.22)'; barre(g, xa, r - 1.62 * k, la, 1.4 * k, 'rgba(95,163,216,0.25)', 6); g.strokeStyle = '#5FA3D8'; g.lineWidth = 1.6; g.setLineDash([5, 4]); g.strokeRect(xa, r - 1.62 * k, la, 1.4 * k); g.setLineDash([]);
      g.fillStyle = '#5FA3D8'; for (i = 0; i < 34; i++) { var fx = ((hasard(i) - ph) % 1 + 1) % 1; g.beginPath(); g.arc(xa + 4 + fx * (la - 8), r - 1.55 * k + hasard(i + 50) * 1.26 * k, 2, 0, TAU); g.fill(); }
      txt(g, 'air à bousculer', xa + la / 2, r - 1.62 * k - 12, NUIT, 12);
      g.fillStyle = '#94A3B8'; g.fillRect(0, r, W, 3); for (i = 0; i < 9; i++) { g.fillStyle = '#CBD5E1'; g.fillRect((((i / 8 - ph) % 1.125 + 1.125) % 1.125) * W - 20, r + 8, 26, 3); }
      /* la voiture, tournée vers la droite */
      function P(x, y) { return [xc + x * k, r - y * k]; } var c = [[0.05, 0.35], [0.02, 0.8], [0.2, 0.98], [0.62, 1.45], [2.15, 1.5], [2.95, 0.98], [3.75, 0.85], [3.98, 0.6], [3.95, 0.32]], q; g.fillStyle = ROSE; g.beginPath(); c.forEach(function (z, j) { q = P(z[0], z[1]); if (j) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.closePath(); g.lineJoin = 'round'; g.lineWidth = 6; g.strokeStyle = ROSE; g.stroke(); g.fill();
      g.fillStyle = '#DCEBF7'; [[[0.55, 1.0], [0.8, 1.36], [1.38, 1.38], [1.38, 1.0]], [[1.52, 1.0], [1.52, 1.38], [2.08, 1.38], [2.66, 1.0]]].forEach(function (f) { g.beginPath(); f.forEach(function (z, j) { q = P(z[0], z[1]); if (j) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.closePath(); g.fill(); });
      [0.85, 3.12].forEach(function (x) { q = P(x, 0.33); g.fillStyle = '#1F2937'; g.beginPath(); g.arc(q[0], q[1], 0.35 * k, 0, TAU); g.fill(); g.fillStyle = '#CBD5E1'; g.beginPath(); g.arc(q[0], q[1], 0.17 * k, 0, TAU); g.fill(); g.strokeStyle = '#64748B'; g.lineWidth = 2; var a = ph * 14; g.beginPath(); g.moveTo(q[0] - 0.16 * k * Math.cos(a), q[1] - 0.16 * k * Math.sin(a)); g.lineTo(q[0] + 0.16 * k * Math.cos(a), q[1] + 0.16 * k * Math.sin(a)); g.stroke(); });
      /* le graphique */
      var x0 = 40, y0 = r + 34, y1 = H - 26, L = W - x0 - 12, h = y1 - y0, PM = 30e3, X = function (z) { return x0 + L * z / 150; }, Y = function (p) { return y1 - h * p / PM; }, z;
      g.fillStyle = 'rgba(217,164,0,0.5)'; g.beginPath(); g.moveTo(X(0), y1); for (z = 0; z <= 150; z += 3) g.lineTo(X(z), Y(pneu(z / 3.6))); g.lineTo(X(150), y1); g.fill();
      g.fillStyle = 'rgba(95,163,216,0.6)'; g.beginPath(); for (z = 0; z <= 150; z += 3) { if (z) g.lineTo(X(z), Y(pneu(z / 3.6))); else g.moveTo(X(0), y1); } for (z = 150; z >= 0; z -= 3) g.lineTo(X(z), Y(pneu(z / 3.6) + air(z / 3.6))); g.fill();
      txt(g, 'pneus', X(136), Y(2500), '#7A5B00', 13, 'rgba(255,245,210,0.8)'); txt(g, 'air', X(141), Y(13500), NUIT, 13, 'rgba(225,238,248,0.85)');
      g.strokeStyle = ENC; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, y0 - 6); g.lineTo(x0, y1); g.lineTo(W - 8, y1); g.stroke(); [10, 20, 30].forEach(function (p) { txt(g, p, x0 - 6, Y(p * 1e3), DOUX, 12, '#fff', 'right'); }); txt(g, 'kW', x0 + 8, y0 - 2, DOUX, 12, '#fff', 'left'); [50, 100, 150].forEach(function (p) { txt(g, p + (p === 150 ? ' km/h' : ''), p === 150 ? W - 4 : X(p), y1 + 14, DOUX, 12, '#fff', p === 150 ? 'right' : 'center'); });
      var pt = air(u) + pneu(u); g.strokeStyle = ROSE; g.lineWidth = 2; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(X(V), y1); g.lineTo(X(V), Y(pt)); g.stroke(); g.setLineDash([]); g.fillStyle = ROSE; g.beginPath(); g.arc(X(V), Y(pt), 5.5, 0, TAU); g.fill();
      lire([nf(1.2 * 1.8 * u, 0) + '&nbsp;kg/s', nf(air(u) / 1e3, 1) + '&nbsp;kW', nf(pneu(u) / 1e3, 1) + '&nbsp;kW', nf(pt / u * 1e5 / 0.28 / 33.6e6, 1) + '&nbsp;L/100&nbsp;km']);
    }
    var lire = lecture(host, ['air rencontré', 'perdu dans l\'air', 'perdu dans les pneus', 'essence']), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'vitesse', 30, 150, 10, V, function (v) { return v + ' km/h'; }, function (v) { V = v; dessin(); });
    T.animer(host, function (dt) { ph += dt * V / 3.6 * 0.022; dessin(); }, b); T.suivre(S, dessin); dessin();
  }

  T.poser({ 'en-chocs': chocs, 'en-boites': boites, 'en-chariots': chariots, 'en-train': train, 'en-triangles': triangles, 'en-luge': luge, 'en-muscle': muscle, 'en-rebonds': rebonds, 'en-voiture': voiture });
})();
