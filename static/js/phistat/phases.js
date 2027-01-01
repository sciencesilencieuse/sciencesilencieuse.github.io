/* Physique statistique, page « Phase et transition » : les figures planes.
   Conteneurs (remplis par ce script) :
     ph-trois       dynamique moléculaire : cristal, flaque ou gaz selon la température
     ph-chauffe     de la glace à la vapeur à puissance constante, et ses paliers
     ph-carte       diagrammes de phases de l'eau et du CO2, où l'on déplace un point
     ph-tube        un tube scellé de CO2 que l'on fait passer par son point critique
     ph-duel        quatre molécules sur vingt-cinq cases : énergie contre nombre de façons
     ph-paquets     deux blocs qui s'échangent des paquets d'énergie
     ph-goutte      le fluide en pixels, à nombre de molécules fixé
     ph-reservoir   le fluide en pixels relié à un réservoir, et sa carte ; c'est aussi un aimant
     ph-germe       juste après la ligne : une goutte trop petite fond, une grosse envahit tout
     ph-zoom        trois températures, vues de plus en plus loin
     ph-ordre       densité selon la pression (data-t : température, 1 = critique)
     ph-paysage     énergie libre du modèle où tout le monde est voisin, et l'hystérésis
     ph-domes       neuf corps, une seule courbe (données du NIST)
   Nécessite dynsys.js et tqc/commun.js. Le texte écrit ici est du HTML.
   Modèle en pixels : énergie −1 par paire de molécules voisines, k = 1 ; T critique = 1 / (2 ln(1 + √2)), μ critique = −2. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC;
  if (!D || !T) return;
  var C = T.C, nf = D.nf, el = D.el, clamp = D.clamp, TC = 0.5 / Math.log(1 + Math.SQRT2);
  var S = function (h) { return '<span class="sym">' + h + '</span>'; };
  var fr = function (h) { return h.replace(/ ([:;?!%])/g, '\u00a0$1'); };
  var moins = function (x, d) { return nf(x, d).replace('-', '−'); };
  var rgb = function (h) { var q = parseInt(h.slice(1), 16); return [q >> 16, q >> 8 & 255, q & 255]; };
  var mele = function (a, b, u) { return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; };
  var css = function (c, a) { return 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + (a === undefined ? 1 : a) + ')'; };
  var VIDE = rgb('#F1F6FB'), EAU = rgb('#1C6BA3'), GAZ = rgb('#FCEFD0'), LIQ = rgb('#86BEE3'), SOL = rgb('#D5DCEA');

  function boite(g, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function grosPoint(g, x, y, r, c) {
    var d = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r), b = rgb(c);
    d.addColorStop(0, css(mele(b, [255, 255, 255], 0.55))); d.addColorStop(1, c); g.fillStyle = d; g.beginPath(); g.arc(x, y, r, 0, D.TAU); g.fill();
  }

  /* image de nx × ny cases, agrandie sans lissage dans une scène */
  function Pixels(Z, nx, ny) {
    var cv = document.createElement('canvas'), g = cv.getContext('2d'), im = g.createImageData(nx, ny); cv.width = nx; cv.height = ny;
    return {
      peindre: function (s, c0, c1) { var a = im.data, i, c; for (i = 0; i < nx * ny; i++) { c = s[i] ? c1 : c0; a[4 * i] = c[0]; a[4 * i + 1] = c[1]; a[4 * i + 2] = c[2]; a[4 * i + 3] = 255; } this.poser(); },
      point: function (i, c, o) { var a = im.data; a[4 * i] = c[0]; a[4 * i + 1] = c[1]; a[4 * i + 2] = c[2]; a[4 * i + 3] = o === undefined ? 255 : o; },
      poser: function (lisse, x, y, w, h) { g.putImageData(im, 0, 0); Z.ctx.imageSmoothingEnabled = !!lisse; if (w) Z.ctx.drawImage(cv, x, y, w, h); else Z.ctx.drawImage(cv, 0, 0, Z.W, Z.H); }
    };
  }

  /* le fluide en pixels, relié à un réservoir (T, μ) ; grille refermée sur elle-même, mise à jour en damier */
  function Fluide(nx, ny) {
    var s = new Uint8Array(nx * ny), F = { s: s, nx: nx, ny: ny, n: 0 };
    F.remplir = function (d) { F.n = 0; for (var i = 0; i < nx * ny; i++) F.n += s[i] = Math.random() < d ? 1 : 0; };
    F.balayer = function (t, mu, fois) {
      var p = [], k, c, x, y, i, v, u, b; for (k = 0; k < 5; k++) p.push(1 / (1 + Math.exp(-(k + mu) / t)));
      for (b = 0; b < fois; b++) for (c = 0; c < 2; c++) for (y = 0; y < ny; y++) {
        var h = (y ? y - 1 : ny - 1) * nx, m = y * nx, q = (y < ny - 1 ? y + 1 : 0) * nx;
        for (x = (y + c) & 1; x < nx; x += 2) { i = m + x; v = s[h + x] + s[q + x] + s[x ? i - 1 : m + nx - 1] + s[x < nx - 1 ? i + 1 : m]; u = Math.random() < p[v] ? 1 : 0; F.n += u - s[i]; s[i] = u; }
      }
    };
    F.disque = function (cx, cy, r) { for (var y = 0; y < ny; y++) for (var x = 0; x < nx; x++) { var dx = Math.abs(x - cx), dy = Math.abs(y - cy); dx = Math.min(dx, nx - dx); dy = Math.min(dy, ny - dy); if (dx * dx + dy * dy <= r * r) { F.n += 1 - s[y * nx + x]; s[y * nx + x] = 1; } } };
    F.densite = function () { return F.n / (nx * ny); };
    return F;
  }

  /* ---------------------------------------------------------------- trois façons de vivre : dynamique moléculaire (Lennard-Jones, deux dimensions) */
  function Trois(host) {
    var N = 125, LX = 30, LY = 17, x = [], y = [], vx = [], vy = [], fx = [], fy = [], nb = [], dt = 0.008, t = 0.12, g0 = 0.05, piste = [], suivi = 59, i;
    var Z = T.cadre(host, LY / LX, [0, LX, 0, LY], 'Molécules qui s\'attirent de près : cristal, liquide ou gaz selon la température'); Z.wrap.classList.add('ph-rond');
    var info = T.infos(host, fr('Liquide : les molécules restent collées, mais changent sans cesse de voisines. La flaque coule et garde une surface.')), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    var st = D.slider(gr, 'température', 0.05, 1, 0.01, t, function (v) { return Math.round(100 * v) + ''; }, function (v) { t = v; dire(); });
    [['Solide', 0.12], ['Liquide', 0.42], ['Gaz', 0.95]].forEach(function (q) { D.bouton(b, q[0], function () { t = q[1]; st.set(t); dire(); }); });
    function dire() {
      info.innerHTML = fr(t < 0.36 ? 'Solide : chaque molécule vibre sur place, prisonnière de ses six voisines.' : t < 0.52 ? 'Liquide : les molécules restent collées, mais changent sans cesse de voisines. La flaque coule et garde une surface.' : 'Gaz : l\'agitation l\'emporte. Les molécules se croisent, rebondissent et s\'oublient.');
    }
    (function () { var a = 1.12, k = 0, r, c; for (r = 0; k < N; r++) for (c = 0; c < 17 && k < N; c++, k++) { x[k] = 5.6 + a * (c + (r % 2) / 2); y[k] = 0.95 + a * 0.866 * r; vx[k] = 0.3 * T.gauss(); vy[k] = 0.3 * T.gauss(); fx[k] = fy[k] = 0; } })();
    function forces() {
      var i, j; for (i = 0; i < N; i++) { fx[i] = 0; fy[i] = -g0; nb[i] = 0; var m = 1.0; if (y[i] < m) fy[i] += 60 * (m - y[i]); if (y[i] > LY - m) fy[i] -= 60 * (y[i] - LY + m); if (x[i] < m) fx[i] += 60 * (m - x[i]); if (x[i] > LX - m) fx[i] -= 60 * (x[i] - LX + m); }
      for (i = 0; i < N; i++) for (j = 0; j < i; j++) {
        var dx = x[i] - x[j]; if (dx > 2.5 || dx < -2.5) continue; var dy = y[i] - y[j], r2 = dx * dx + dy * dy; if (r2 > 6.25) continue; if (r2 < 0.6) r2 = 0.6;
        var u = 1 / r2, s6 = u * u * u, f = 24 * s6 * (2 * s6 - 1) * u; fx[i] += f * dx; fy[i] += f * dy; fx[j] -= f * dx; fy[j] -= f * dy; if (r2 < 2.1) { nb[i]++; nb[j]++; }
      }
    }
    function pas() {
      var a = Math.exp(-0.6 * dt), s = Math.sqrt(t * (1 - a * a)), i;
      for (i = 0; i < N; i++) { vx[i] += fx[i] * dt / 2; vy[i] += fy[i] * dt / 2; x[i] += vx[i] * dt / 2; y[i] += vy[i] * dt / 2; vx[i] = a * vx[i] + s * T.gauss(); vy[i] = a * vy[i] + s * T.gauss(); x[i] += vx[i] * dt / 2; y[i] += vy[i] * dt / 2; }
      forces(); for (i = 0; i < N; i++) { vx[i] += fx[i] * dt / 2; vy[i] += fy[i] * dt / 2; }
    }
    function dessiner() {
      var g = Z.ctx, i, j, r = 0.5 * Z.W / LX, f = g.createLinearGradient(0, 0, 0, Z.H), chaud = clamp(t, 0, 1); T.effacer(Z);
      f.addColorStop(0, css(mele([236, 243, 250], [253, 238, 226], chaud))); f.addColorStop(1, css(mele([214, 228, 241], [250, 218, 200], chaud))); g.fillStyle = f; g.fillRect(0, 0, Z.W, Z.H);
      g.strokeStyle = 'rgba(11,79,124,.32)'; g.lineWidth = 1.3; g.beginPath();
      for (i = 0; i < N; i++) for (j = 0; j < i; j++) { var dx = x[i] - x[j], dy = y[i] - y[j]; if (dx * dx + dy * dy < 2.1) { g.moveTo(Z.px(x[i]), Z.py(y[i])); g.lineTo(Z.px(x[j]), Z.py(y[j])); } } g.stroke();
      T.courbe(Z, piste.map(function (p) { return p[0]; }), piste.map(function (p) { return p[1]; }), 'rgba(184,104,10,.65)', 2);
      for (i = 0; i < N; i++) grosPoint(g, Z.px(x[i]), Z.py(y[i]), r * 0.92, i === suivi ? C.ocre : nb[i] >= 5 ? '#0B4F7C' : nb[i] >= 3 ? '#3B86B5' : '#86B4D0');
    }
    forces(); for (i = 0; i < 300; i++) pas();
    T.animer(host, function () { for (var k = 0; k < 14; k++) pas(); piste.push([x[suivi], y[suivi]]); if (piste.length > 420) piste.shift(); dessiner(); }, b);
    T.suivre(Z, dessiner); dire(); dessiner();
  }

  /* ---------------------------------------------------------------- chauffer de la glace : des paliers */
  function Chauffe(host) {
    /* un kilogramme, plaque de 2 kW ; étapes : [énergie en kJ, température au début, à la fin] */
    var ET = [[42, -20, 0], [334, 0, 0], [419, 0, 100], [2257, 100, 100], [60, 100, 130]], TOT = 3112, PUIS = 2, e = 0, temps = 0;
    var duo = T.duo(host), A = T.cadre(duo[0], 0.92, [0, 1, 0, 0.92], 'Un récipient d\'eau sur une plaque chauffante'), B = T.cadre(duo[1], 0.92, [-330, 3260, -42, 150], 'Température selon l\'énergie fournie');
    T.etq(B, 'température (°C)', -270, 142, 's', C.doux); T.etq(B, 'énergie fournie', 3240, -33, 'e', C.doux); T.etq(B, '0', -60, 0, 'e', C.doux); T.etq(B, '100', -60, 100, 'e', C.doux);
    T.etq(B, 'fonte', 95, -14, 's', C.bleu); T.etq(B, 'ébullition', 1920, 112, 'c', C.rose);
    var info = T.infos(host, fr('La glace fond : toute l\'énergie sert à défaire le cristal. La température ne bouge pas, pas du tout. 26 min, 100 °C')), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    var se = D.slider(gr, 'énergie fournie', 0, TOT, 4, 0, function (v) { return Math.round(v) + '\u00a0kJ'; }, function (v) { e = v; an.marche(false); dessiner(); });
    function etat(q) { for (var k = 0; k < 5; k++) { if (q <= ET[k][0] || k === 4) { var u = clamp(q / ET[k][0], 0, 1); return [k, u, ET[k][1] + (ET[k][2] - ET[k][1]) * u]; } q -= ET[k][0]; } }
    function dessiner() {
      var q = etat(e), k = q[0], u = q[1], g = A.ctx, W = A.W, H = A.H, glace = k === 0 ? 1 : k === 1 ? 1 - u : 0, eau = k === 0 ? 0 : k === 1 ? u : k === 2 ? 1 : k === 3 ? 1 - u : 0, i;
      T.effacer(A); var x0 = W * 0.2, w = W * 0.6, sol = H * 0.84, haut = H * 0.3, niv = sol - (sol - haut) * 0.78 * eau;
      /* plaque */
      var pl = g.createLinearGradient(0, sol, 0, sol + H * 0.07); pl.addColorStop(0, '#E4572E'); pl.addColorStop(0.35, '#7A2E22'); pl.addColorStop(1, '#3B2A2E'); g.fillStyle = pl; boite(g, W * 0.12, sol + 3, W * 0.76, H * 0.07, 6); g.fill();
      /* eau */
      if (eau > 0.004) { var l = g.createLinearGradient(0, niv, 0, sol); l.addColorStop(0, 'rgba(120,186,224,.75)'); l.addColorStop(1, 'rgba(44,122,176,.85)'); g.fillStyle = l; boite(g, x0 + 3, niv, w - 6, sol - niv, 7); g.fill(); }
      /* glaçons : ils fondent et flottent */
      if (glace > 0.01) for (i = 0; i < 9; i++) {
        /* trois piles ; l'étage du haut fond le premier, et la pile s'enfonce aux neuf dixièmes */
        var c0 = w * 0.285, taille = function (r) { return c0 * Math.cbrt(clamp(3 * glace - r, 0, 1)); }, ran = (i / 3) | 0, c = taille(ran), pile = taille(0) + taille(1) + taille(2); if (c < 2) continue;
        var bas = eau > 0.02 ? Math.min(sol, niv + 0.9 * pile + 2 * Math.sin(temps * 1.6 + 2 * (i % 3))) : sol, gx = x0 + w * (0.19 + 0.31 * (i % 3)), gy = bas - c / 2 - (ran > 0 ? taille(0) : 0) - (ran > 1 ? taille(1) : 0);
        g.save(); g.translate(gx, gy); g.rotate(0.07 * Math.sin(i * 2.4) + (eau > 0.1 ? 0.06 * Math.sin(temps * 1.4 + i) : 0)); var d = g.createLinearGradient(-c / 2, -c / 2, c / 2, c / 2); d.addColorStop(0, 'rgba(255,255,255,.95)'); d.addColorStop(1, 'rgba(178,212,234,.92)'); g.fillStyle = d; g.strokeStyle = 'rgba(94,142,176,.8)'; g.lineWidth = 1.3; boite(g, -c / 2, -c / 2, c, c, c * 0.18); g.fill(); g.stroke(); g.restore();
      }
      /* bulles et vapeur */
      var vif = k === 3 ? 1 : k === 2 ? Math.max(0, u - 0.75) * 1.6 : 0;
      if (vif && eau > 0.02) for (i = 0; i < 26 * vif; i++) { var p = (temps * (0.5 + 0.35 * ((i * 0.37) % 1)) + i * 0.7549) % 1, r = (1.5 + 5 * p) * W / 330; g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.arc(x0 + 12 + (w - 24) * ((i * 0.5698) % 1) + 3 * Math.sin(temps * 5 + i), sol - 4 - p * (sol - niv - 6), r, 0, D.TAU); g.fill(); }
      var vap = k === 3 ? 1 : k === 4 ? 0.8 : 0;
      if (vap) for (i = 0; i < 22; i++) { var s = (temps * 0.3 + i * 0.7549) % 1, yy = (k === 4 ? sol : niv) - s * ((k === 4 ? sol : niv) - 4); g.fillStyle = 'rgba(148,163,184,' + (0.3 * vap * Math.sin(Math.PI * s)).toFixed(3) + ')'; g.beginPath(); g.arc(x0 + w * (0.12 + 0.76 * ((i * 0.5698) % 1)) + 9 * Math.sin(temps + i * 2), yy, W * (0.025 + 0.035 * s), 0, D.TAU); g.fill(); }
      /* récipient */
      g.strokeStyle = '#64748B'; g.lineWidth = 2.5; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x0 - 5, haut - 8); g.lineTo(x0, haut); g.lineTo(x0, sol - 8); g.quadraticCurveTo(x0, sol, x0 + 8, sol); g.lineTo(x0 + w - 8, sol); g.quadraticCurveTo(x0 + w, sol, x0 + w, sol - 8); g.lineTo(x0 + w, haut); g.lineTo(x0 + w + 5, haut - 8); g.stroke();
      /* graphique */
      T.effacer(B); T.trait(B, 0, -25, 0, 134, '#CBD5E1', 1.3); T.trait(B, 0, -25, 3250, -25, '#CBD5E1', 1.3); T.trait(B, 0, 0, 3200, 0, '#E2E8F0', 1, [4, 4]); T.trait(B, 0, 100, 3200, 100, '#E2E8F0', 1, [4, 4]);
      var X = [0], Y = [-20], a = 0; ET.forEach(function (z) { a += z[0]; X.push(a); Y.push(z[2]); }); T.courbe(B, X, Y, '#B9CCDB', 2.5);
      var X2 = [0], Y2 = [-20]; for (i = 1; i < X.length && X[i] < e; i++) { X2.push(X[i]); Y2.push(Y[i]); } X2.push(e); Y2.push(q[2]); T.courbe(B, X2, Y2, C.rose, 3); T.rond(B, e, q[2], 6, C.rose, '#fff');
      var mn = e / PUIS / 60;
      info.innerHTML = fr(['La glace se réchauffe.', 'La glace fond : toute l\'énergie sert à défaire le cristal. La température ne bouge pas.', 'L\'eau se réchauffe.', 'L\'eau bout : toute l\'énergie sert à séparer les molécules. La température ne bouge pas.', 'Il ne reste que de la vapeur, et elle se réchauffe.'][k] + ' ' + (mn < 1 ? Math.round(mn * 60) + ' s' : nf(mn, 0) + ' min') + ', ' + moins(q[2], 0) + ' °C');
    }
    var an = T.animer(host, function (dt) { temps += dt; e += dt * 135; if (e > TOT + 200) e = 0; se.set(Math.min(e, TOT)); var v = e; e = Math.min(e, TOT); dessiner(); e = v; }, b);
    T.suivre([A, B], dessiner); dessiner();
  }

  /* ---------------------------------------------------------------- la carte des états : eau et CO2 */
  var CORPS = {
    eau: {
      serre: true, tt: 0.01, pt: 0.006117, tc: 373.95, pc: 220.6, lsub: 51060, fus: function (p) { return 0.01 - 0.0074 * p - 1.6e-6 * p * p; },
      sat: [[0.01, 0.006117], [28.8, 0.0397], [56.8, 0.1718], [84.8, 0.574], [100, 1.0142], [112.8, 1.573], [140.8, 3.693], [168.7, 7.683], [196.7, 14.51], [224.7, 25.35], [252.7, 41.59], [280.7, 64.81], [308.6, 96.83], [336.6, 139.9], [364.6, 197.3], [373.95, 220.6]],
      r: [-178, 560, -4.1, 3.35], x0: -85, y0: -3.6, tx: [0, 100, 200, 300, 400, 500], ty: [[-3, '0,001'], [-2, '0,01'], [-1, '0,1'], [0, '1'], [1, '10'], [2, '100']],
      noms: [['solide', -42, 0.6], ['liquide', 130, 2.05], ['gaz', 290, -1.4], ['fluide supercritique', 466, 2.86]],
      chemins: [
        ['Faire bouillir', [[20, 1.013], [140, 1.013]], 'Casserole ouverte, au niveau de la mer'],
        ['Au sommet de l\'Everest', [[20, 0.33], [140, 0.33]], 'L\'air pousse trois fois moins'],
        ['En autocuiseur', [[20, 1.9], [150, 1.9]], 'La soupape garde presque 2 bars'],
        ['Lyophiliser', [[-15, 1], [-40, 1], [-40, 0.00045], [15, 0.00045]], 'On gèle, on fait le vide, puis on réchauffe'],
        ['Contourner', [[200, 50], [200, 900], [440, 900], [440, 9], [300, 9]], 'On passe au large du point critique']]
    },
    co2: {
      tt: -56.56, pt: 5.185, tc: 30.98, pc: 73.77, lsub: 26100, fus: function (p) { return -56.56 + 0.0195 * (p - 5.185) - 1.5e-6 * p * p; },
      sat: [[-56.56, 5.185], [-49.6, 6.931], [-43.1, 8.952], [-36.5, 11.38], [-30, 14.27], [-23.5, 17.66], [-16.9, 21.62], [-10.4, 26.18], [-3.9, 31.41], [2.7, 37.37], [9.2, 44.12], [15.7, 51.76], [22.3, 60.39], [28.8, 70.17], [30.98, 73.77]],
      r: [-150, 110, -1.42, 3.45], x0: -116, y0: -1.1, tx: [-100, -50, 0, 50], ty: [[-1, '0,1'], [0, '1'], [1, '10'], [2, '100'], [3, '1000']],
      noms: [['solide', -92, 1.7], ['liquide', -25, 2.35], ['gaz', 62, 0.55], ['fluide supercritique', 71, 2.75]],
      chemins: [
        ['Neige carbonique', [[-100, 1.013], [20, 1.013]], 'À l\'air libre, pas de flaque : on la dit «\u00a0sèche\u00a0»'],
        ['Extincteur au soleil', [[10, 45.1], [20, 57.3], [29, 70.6], [30.98, 73.77], [42, 96]], 'Liquide et gaz ensemble, puis un seul fluide'],
        ['Contourner', [[0, 60], [0, 600], [60, 600], [60, 15], [10, 15]], 'On passe au large du point critique']]
    }
  };
  Object.keys(CORPS).forEach(function (k) {
    var c = CORPS[k], KE = 273.15, L = c.sat.map(function (q) { return [1 / (q[0] + KE), Math.log(q[1])]; }), n = L.length;
    c.lnSat = function (t) { var u = 1 / (t + KE), i = 1; while (i < n - 1 && u < L[i][0]) i++; var a = L[i - 1], b = L[i]; if (t > c.tc) { a = L[n - 3]; } return a[1] + (u - a[0]) / (b[0] - a[0]) * (b[1] - a[1]); };
    c.lnSub = function (t) { return Math.log(c.pt) - c.lsub / 8.314 * (1 / (t + KE) - 1 / (c.tt + KE)); };
    /* solide, liquide, gaz ou (au-delà du point critique) fluide supercritique */
    c.etat = function (t, lp) {
      var p = Math.exp(lp); if (t < c.tt && lp < c.lnSub(t)) return 'gaz'; if (p > c.pt && t < c.fus(p)) return 'solide'; if (t < c.tt && p <= c.pt) return 'solide';
      if (t >= c.tc) return p >= c.pc ? 'super' : 'gaz'; return lp > c.lnSat(t) ? 'liquide' : 'gaz';
    };
    /* part des places occupées, de 0 à 1 : saute à la traversée de la ligne, continue autour du point critique */
    c.dens = function (t, lp) { var to = (t + KE) / (c.tc + KE), h = 0.3 * (lp - c.lnSat(t)), m = h >= 0 ? 1 : -1, i; if (h > 2.5) return 1; for (i = 0; i < 24; i++) m = Math.tanh((m + h) / to); return (1 + m) / 2; };
  });

  function Carte(host) {
    var c = CORPS.eau, p = [20, Math.log(1.013)], trace = [], vol = null, duo = T.duo(host), note = '', temps = 0, sauts = 0; host.classList.add('ph-large');
    var A = T.cadre(duo[0], function (w) { return w < 420 ? 0.95 : 0.78; }, c.r.slice(), 'Diagramme de phases'), B = T.cadre(duo[1], function (w) { return w < 200 ? 1.35 : 1.5; }, [0, 1, 0, 1.5], 'Les molécules dans le récipient'), E = [], fond = null, cle = '';
    var nomB = T.sous(duo[1], 'liquide'), info = T.infos(host, fr('À l\'air libre, pas de flaque : on la dit «\u00a0sèche\u00a0». −100 °C et 0,000 45 bar. Une frontière franchie : la densité a sauté.')), ctl = T.commandes(host), b0 = T.boutons(ctl), b = T.boutons(ctl);
    T.choix(b0, [['eau', 'L\'eau'], ['co2', 'Le dioxyde de carbone']], 'eau', function (k) { c = CORPS[k]; regler(); });
    /* les molécules : un réseau serré, que l'on vide en gardant les places restantes bien réparties */
    var NX = 11, NY = 15, PL = [], ordre = [], i, j, dm = [];
    for (j = 0; j < NY; j++) for (i = 0; i < NX; i++) PL.push([(i + 0.25 + 0.5 * (j % 2)) / NX, (j + 0.5) / NY, Math.random() * 6.28, Math.random() * 6.28]);
    dm = PL.map(function () { return 9; }); (function () { var k = 60, n; for (n = 0; n < PL.length; n++) { ordre.push(k); var best = -1, bi = 0; for (i = 0; i < PL.length; i++) { dm[i] = Math.min(dm[i], Math.hypot(PL[i][0] - PL[k][0], 1.35 * (PL[i][1] - PL[k][1]))); if (i === k) dm[i] = 0; var w = dm[i] * (1 + 0.03 * Math.random()); if (w > best) { best = w; bi = i; } } k = bi; } })();
    function regler() {
      A.r = c.r.slice(); E.forEach(function (e) { e.e.remove(); }); E = [];
      c.noms.forEach(function (q, i) { E.push(T.etq(A, i === 3 ? 'fluide<br>supercritique' : q[0], q[1], q[2], 'c', [C.encre, C.bleu, '#8A5A0B', C.rose][i])); E[i].e.style.textAlign = 'center'; E[i].e.style.textShadow = 'none'; });
      E[3].e.style.fontSize = '.86em'; if (c.serre) E[0].e.innerHTML = '<span style="display:inline-block;transform:rotate(-90deg)">solide</span>';
      c.tx.forEach(function (x, i) { E.push(T.etq(A, moins(x, 0) + (c.serre && i === c.tx.length - 1 ? ' °C' : ''), x, c.y0 - 0.25, 'c', C.doux)); }); c.ty.forEach(function (q) { E.push(T.etq(A, q[1], c.x0 - 6, q[0], 'e', C.doux)); });
      if (!c.serre) E.push(T.etq(A, '°C', c.r[1], c.y0 - 0.25, 'e', C.doux)); E.push(T.etq(A, 'bar', c.x0 - 6, c.r[3] - 0.17, 'e', C.doux));
      E.push(c.serre ? T.etq(A, 'point critique', c.r[1] - 4, Math.log10(c.pc) - 0.4, 'e', C.rose) : T.etq(A, 'point critique', c.tc + (c.r[1] - c.r[0]) * 0.015, Math.log10(c.pc) - 0.3, 's', C.rose)); E.push(T.etq(A, 'point triple', c.tt + (c.r[1] - c.r[0]) * 0.03, Math.log10(c.pt) - 0.28, 's', C.rouge));
      b.innerHTML = ''; c.chemins.forEach(function (q) { D.bouton(b, q[0], function () { suivreChemin(q); }); }); cle = ''; suivreChemin(c.chemins[0]);
    }
    function suivreChemin(q) {
      var P = q[1].map(function (z) { return [z[0], Math.log(z[1])]; }), L = [0], ex = c.r[1] - c.r[0], ey = (c.r[3] - c.r[2]) * Math.LN10, k; for (k = 1; k < P.length; k++) L.push(L[k - 1] + Math.hypot((P[k][0] - P[k - 1][0]) / ex, (P[k][1] - P[k - 1][1]) / ey));
      vol = { P: P, L: L, s: 0 }; note = q[2] + '. '; p = P[0].slice(); trace = [p.slice()]; sauts = 0; if (T.calme) { while (vol) avancer(0.02); } an.anime = true; D.lancer(); dessiner();
    }
    function bouger(n) { var a = c.etat(p[0], p[1]), z = c.etat(n[0], n[1]), f = function (e) { return e === 'super' ? 0 : 1; }; if (a !== z && f(a) && f(z) && !(a !== 'solide' && z !== 'solide' && Math.max(p[0], n[0]) > c.tc)) sauts++; p = n; trace.push(p.slice()); if (trace.length > 900) trace.shift(); }
    function avancer(ds) { vol.s += ds; var k = 1, L = vol.L, P = vol.P; while (k < L.length - 1 && vol.s > L[k]) k++; var u = clamp((vol.s - L[k - 1]) / (L[k] - L[k - 1]), 0, 1); bouger([P[k - 1][0] + (P[k][0] - P[k - 1][0]) * u, P[k - 1][1] + (P[k][1] - P[k - 1][1]) * u]); if (vol.s >= L[L.length - 1]) vol = null; }
    T.glisser(A, function (x, y) { vol = null; note = ''; sauts = 0; trace = []; p = borne(x, y); trace.push(p.slice()); dessiner(); }, function (x, y) { bouger(borne(x, y)); dessiner(); });
    function borne(x, y) { return [clamp(x, c.x0 + 1, c.r[1] - 1), clamp(y, c.y0 + 0.02, c.r[3] - 0.02) * Math.LN10]; }
    function peindreFond() {
      var w = Math.round(A.W / 2), h = Math.round(A.H / 2), i, j; fond = document.createElement('canvas'); fond.width = w; fond.height = h; var g = fond.getContext('2d'), im = g.createImageData(w, h), a = im.data;
      for (i = 0; i < w; i++) { var t = c.r[0] + (i + 0.5) / w * (c.r[1] - c.r[0]); if (t < c.x0) continue; for (j = 0; j < h; j++) { var y = c.r[3] - (j + 0.5) / h * (c.r[3] - c.r[2]); if (y < c.y0) break; var lp = y * Math.LN10, q = c.etat(t, lp) === 'solide' ? SOL : mele(GAZ, LIQ, c.dens(t, lp)), k = 4 * (j * w + i); a[k] = q[0]; a[k + 1] = q[1]; a[k + 2] = q[2]; a[k + 3] = 255; } } g.putImageData(im, 0, 0);
    }
    function dessiner() {
      var k = c.tc + '|' + A.W + '|' + A.H, g = A.ctx, i, X = [], Y = [], y; if (k !== cle) { peindreFond(); cle = k; }
      T.effacer(A); g.imageSmoothingEnabled = true; g.drawImage(fond, 0, 0, A.W, A.H); var lc = Math.log10(c.pc), lt = Math.log10(c.pt);
      T.trait(A, c.tc, lc, c.tc, c.r[3], 'rgba(151,14,83,.45)', 1.2, [4, 4]); T.trait(A, c.tc, lc, c.r[1], lc, 'rgba(151,14,83,.45)', 1.2, [4, 4]);
      for (i = 0; i <= 60; i++) { var t = c.tt + (c.tc - c.tt) * i / 60; X.push(t); Y.push(c.lnSat(t) / Math.LN10); } T.courbe(A, X, Y, C.rouge, 3); X = []; Y = [];
      for (i = 0; i <= 40; i++) { t = c.x0 + (c.tt - c.x0) * i / 40; y = c.lnSub(t) / Math.LN10; if (y >= c.y0) { X.push(t); Y.push(y); } } T.courbe(A, X, Y, C.rouge, 3); X = []; Y = [];
      for (i = 0; i <= 60; i++) { y = lt + (c.r[3] - lt) * i / 60; X.push(c.fus(Math.pow(10, y))); Y.push(y); } T.courbe(A, X, Y, C.rouge, 3);
      T.rond(A, c.tt, lt, 5, C.rouge, '#fff'); T.rond(A, c.tc, lc, 6, C.rose, '#fff');
      T.courbe(A, trace.map(function (q) { return q[0]; }), trace.map(function (q) { return q[1] / Math.LN10; }), C.encre, 2.2, [6, 4]); T.rond(A, p[0], p[1] / Math.LN10, 8, C.ocre, '#fff');
      recipient();
      var e = c.etat(p[0], p[1]), P = Math.exp(p[1]), sP = P >= 100 ? nf(P, 0) : P >= 10 ? nf(P, 0) : P >= 1 ? nf(P, 1) : P >= 0.01 ? nf(P, 2) : nf(P, 4);
      nomB.innerHTML = { solide: 'solide', liquide: 'liquide', gaz: 'gaz', super: 'fluide supercritique' }[e];
      info.innerHTML = fr(note + moins(p[0], 0) + ' °C et ' + sP + ' bar. ' + (sauts === 0 ? 'Aucune frontière franchie.' : sauts === 1 ? 'Une frontière franchie : la densité a sauté.' : sauts + ' frontières franchies.'));
    }
    function recipient() {
      var g = B.ctx, W = B.W, H = B.H, e = c.etat(p[0], p[1]), d = e === 'solide' ? 1 : c.dens(p[0], p[1]), n = e === 'solide' ? PL.length : Math.max(5, Math.round(d * 0.92 * PL.length)), coul = e === 'solide' ? SOL : mele(GAZ, LIQ, d), i, m = 8, r = (W - 2 * m) / NX * 0.43;
      T.effacer(B); g.fillStyle = css(mele(coul, [255, 255, 255], 0.35)); boite(g, 3, 3, W - 6, H - 6, 14); g.fill(); g.strokeStyle = '#64748B'; g.lineWidth = 2.5; g.stroke();
      var ag = e === 'solide' ? 0.05 : 0.2 + 1.6 * (1 - d) * (1 - d), vit = e === 'solide' ? 9 : 2.2;
      for (i = 0; i < n; i++) { var q = PL[ordre[i]], x = m + r + (W - 2 * m - 2 * r) * q[0] + ag * 2 * r * Math.sin(vit * temps + q[2]), y = m + r + (H - 2 * m - 2 * r) * q[1] + ag * 2 * r * Math.cos(vit * 0.83 * temps + q[3]); grosPoint(g, clamp(x, m + r, W - m - r), clamp(y, m + r, H - m - r), r, e === 'solide' ? '#475F86' : '#1C6BA3'); }
    }
    var an = T.animer(host, function (dt) { temps += dt; if (vol) { avancer(dt * 0.17); dessiner(); } else recipient(); }, null, true);
    T.suivre([A, B], dessiner); regler(); if (T.calme) an.anime = false;
  }

  /* ---------------------------------------------------------------- un tube scellé de CO2 */
  function Tube(host) {
    var TCK = 304.13, t = 20, dir = 1, temps = 0, brume = 0, avant = t, duo = T.duo(host);
    var A = T.cadre(duo[0], 1.02, [0, 1, 0, 1.02], 'Un tube de verre épais, à moitié rempli de dioxyde de carbone liquide'), B = T.cadre(duo[1], 1.02, [-190, 1060, 6, 39.5], 'Densités du liquide et du gaz selon la température');
    T.etq(B, 'température (°C)', -170, 38.6, 's', C.doux); T.etq(B, 'masse volumique (kg/m³)', 1040, 7, 'e', C.doux); [10, 20, 30].forEach(function (v) { T.etq(B, v, -30, v, 'e', C.doux); }); [0, 500, 1000].forEach(function (v) { T.etq(B, v, v, 8.6, 'c', C.doux); });
    T.etq(B, 'gaz', 60, 24, 'c', '#8A5A0B'); T.etq(B, 'liquide', 880, 24, 'c', C.bleu); T.etq(B, 'un seul fluide', 468, 34.6, 'c', C.rose);
    var info = T.infos(host, fr('30,9 °C : le fluide hésite. Des zones denses et légères de toutes tailles diffusent la lumière.')), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    var st = D.slider(gr, 'température', 10, 38, 0.1, t, function (v) { return nf(v, 1) + '\u00a0°C'; }, function (v) { t = v; an.auto = false; dessiner(); });
    D.bouton(b, 'Chauffer', function () { dir = 1; an.auto = true; an.marche(true); }); D.bouton(b, 'Refroidir', function () { dir = -1; an.auto = true; an.marche(true); });
    function rho(v) { var u = Math.max(0, 1 - (v + 273.15) / TCK), m = 1 + 0.92 * u, d = 1.87 * Math.cbrt(u); return [467.6 * (m + d), 467.6 * (m - d)]; }
    var TA = []; for (var i = 0; i < 70; i++) TA.push([Math.random(), Math.random(), Math.pow(Math.random(), 2), Math.random() * 6.28]);
    function dessiner() {
      var g = A.ctx, W = A.W, H = A.H, q = rho(t), u = (q[0] - q[1]) / 935, i; T.effacer(A);
      var x0 = W * 0.3, w = W * 0.4, y0 = H * 0.1, h = H * 0.8, sep = y0 + h * (1 - (467.6 - q[1]) / Math.max(1e-6, q[0] - q[1])); if (u < 0.002) sep = y0 + h / 2;
      var cl = mele([136, 186, 214], [62, 132, 182], u), cg = mele([136, 186, 214], [226, 238, 246], u);
      g.save(); boite(g, x0, y0, w, h, w * 0.3); g.clip(); var f = g.createLinearGradient(0, y0, 0, y0 + h), s = (sep - y0) / h, flou = 0.002 + 0.13 * Math.exp(-u * 16); f.addColorStop(0, css(cg)); f.addColorStop(clamp(s - flou, 0, 1), css(cg)); f.addColorStop(clamp(s + flou, 0, 1), css(cl)); f.addColorStop(1, css(cl)); g.fillStyle = f; g.fillRect(x0, y0, w, h);
      if (u > 0.05) { g.strokeStyle = 'rgba(255,255,255,' + Math.min(0.95, u * 2.2).toFixed(2) + ')'; g.lineWidth = 2; g.beginPath(); g.ellipse(x0 + w / 2, sep, w / 2, w * 0.07 * Math.min(1, u * 2), 0, 0, Math.PI); g.stroke(); }
      if (brume > 0.01) {                                  // opalescence : des taches de toutes tailles
        g.fillStyle = 'rgba(250,250,246,' + (0.62 * brume).toFixed(3) + ')'; g.fillRect(x0, y0, w, h);
        TA.forEach(function (z, i) { var r = w * (0.04 + 0.34 * z[2]), x = x0 + w * z[0] + 6 * Math.sin(temps * 1.3 + z[3]), y = y0 + h * ((((z[1] + (i % 2 ? 1 : -1) * 0.02 * temps) % 1) + 1) % 1); var d = g.createRadialGradient(x, y, 0, x, y, r), cc = i % 2 ? '255,255,255' : '176,196,208'; d.addColorStop(0, 'rgba(' + cc + ',' + (0.55 * brume).toFixed(3) + ')'); d.addColorStop(1, 'rgba(' + cc + ',0)'); g.fillStyle = d; g.fillRect(x - r, y - r, 2 * r, 2 * r); });
      }
      if (an && an.anime && an.auto && u > 0.03 && u < 0.5) for (i = 0; i < 34; i++) {          // bulles en chauffant, gouttes en refroidissant
        var p = (temps * (0.5 + 0.4 * TA[i][1]) + TA[i][0] + TA[i][3]) % 1, x = x0 + w * (0.08 + 0.84 * TA[i + 30][0]); g.fillStyle = dir > 0 ? 'rgba(255,255,255,.7)' : css(cl, 0.85); g.beginPath();
        if (dir > 0) g.arc(x, y0 + h - p * (y0 + h - sep), 1.3 + 2.2 * p, 0, D.TAU); else g.arc(x, y0 + p * (sep - y0), 1.3 + 2 * p, 0, D.TAU); g.fill();
      }
      var v = g.createLinearGradient(x0, 0, x0 + w, 0); v.addColorStop(0, 'rgba(30,50,70,.35)'); v.addColorStop(0.16, 'rgba(255,255,255,.35)'); v.addColorStop(0.3, 'rgba(255,255,255,0)'); v.addColorStop(0.85, 'rgba(255,255,255,0)'); v.addColorStop(1, 'rgba(30,50,70,.35)'); g.fillStyle = v; g.fillRect(x0, y0, w, h); g.restore();
      g.strokeStyle = '#64748B'; g.lineWidth = 4; boite(g, x0, y0, w, h, w * 0.3); g.stroke();
      T.effacer(B); T.trait(B, 0, 9.6, 0, 37.6, '#CBD5E1', 1.3); T.trait(B, 0, 9.6, 1040, 9.6, '#CBD5E1', 1.3); var X = [], Y = []; for (i = 0; i <= 60; i++) { var a = 10 + 20.98 * (1 - Math.pow(1 - i / 60, 3)), r1 = rho(a); X.push(r1[1]); Y.push(a); X.unshift(r1[0]); Y.unshift(a); }
      g = B.ctx; g.fillStyle = 'rgba(134,190,227,.16)'; g.beginPath(); X.forEach(function (x, k) { if (k) g.lineTo(B.px(x), B.py(Y[k])); else g.moveTo(B.px(x), B.py(Y[k])); }); g.fill();
      T.courbe(B, X, Y, C.rouge, 2.6); if (t < 30.98) { T.trait(B, q[1], t, q[0], t, C.gris, 1.3, [4, 4]); T.rond(B, q[1], t, 6.5, '#D99A2B', '#fff'); T.rond(B, q[0], t, 6.5, C.bleu, '#fff'); } else T.rond(B, 467.6, t, 7, C.rose, '#fff'); T.rond(B, 467.6, 30.98, 4, C.rose);
      info.innerHTML = fr(nf(t, 1) + ' °C : ' + (t > 31.6 ? 'plus de surface, plus de liquide ni de gaz. Un seul fluide remplit le tube.' : t > 30.2 ? 'le fluide hésite. Des zones denses et légères de toutes tailles diffusent la lumière.' : t > 26 ? 'le liquide se dilate, le gaz se tasse : ils se ressemblent de plus en plus.' : 'une surface nette sépare le liquide du gaz.'));
    }
    var an = T.animer(host, function (dt) {
      temps += dt; if (an && an.auto) { var v = Math.abs(t - 30.98) < 1 ? 0.35 : 2.4; t = clamp(t + dir * v * dt, 10, 38); if (t === 38 || t === 10) dir = -dir; st.set(t); }
      var cible = Math.exp(-Math.pow((t - 30.9) / 0.5, 2)); brume += (cible - brume) * Math.min(1, dt * 4); dessiner();
    }, b); an.auto = true;
    T.suivre([A, B], dessiner); dessiner();
  }

  /* ---------------------------------------------------------------- quatre molécules, vingt-cinq cases : toutes les façons, comptées une à une */
  function Duel(host) {
    var M = 5, K = [[], [], [], [], []], a, b, c, d, t = 0.6, cur = null;
    (function () {
      var n = M * M, v = function (i, j) { return j - i === M || (j - i === 1 && j % M !== 0) ? 1 : 0; };
      for (a = 0; a < n; a++) for (b = a + 1; b < n; b++) for (c = b + 1; c < n; c++) for (d = c + 1; d < n; d++) K[v(a, b) + v(a, c) + v(a, d) + v(b, c) + v(b, d) + v(c, d)].push([a, b, c, d]);
    })();
    var duo = T.duo(host), A = T.cadre(duo[0], 1, [-0.15, 5.15, -0.15, 5.15], 'Quatre molécules sur une grille de vingt-cinq cases', 300), B = T.cadre(duo[1], 1, [-0.75, 4.75, -0.34, 1.16], 'Probabilité de chaque nombre de contacts', 420), EP = [], sA = T.sous(duo[0], '4 contacts'); T.sous(duo[1], 'nombre de contacts, et nombre de façons');
    K.forEach(function (k, i) { T.etq(B, '<b>' + i + '</b>', i, -0.09, 'c', C.encre); T.etq(B, k.length.toLocaleString('fr-FR'), i, -0.23, 'c', C.doux); EP.push(T.etq(B, '', i, 0, 'c', C.encre)); });
    var info = T.infos(host, fr('Une goutte précise est 100 000 fois plus probable qu\'un arrangement dispersé précis, mais il y a 314 fois moins de gouttes. Entre les deux, on voit surtout des morceaux de goutte.')), ctl = T.commandes(host), gr = T.grille(ctl), bt = T.boutons(ctl);
    var st = D.slider(gr, 'température', 0.25, 3, 0.01, t, function (v) { return nf(v, 2); }, function (v) { t = v; tirer(); });
    [['Froid', 0.35], ['Entre les deux', 0.66], ['Chaud', 2.5]].forEach(function (q) { D.bouton(bt, q[0], function () { t = q[1]; st.set(t); tirer(); }); });
    function proba() { var w = K.map(function (k, i) { return k.length * Math.exp(i / t); }), s = w.reduce(function (x, y) { return x + y; }); return w.map(function (x) { return x / s; }); }
    function tirer() { var P = proba(), u = Math.random(), i = 0; while (i < 4 && u > P[i]) { u -= P[i]; i++; } cur = [i, K[i][Math.floor(Math.random() * K[i].length)]]; dessiner(); }
    function dessiner() {
      var P = proba(), g = A.ctx, i, q = cur[1], cz = A.W / 5.3, pos = q.map(function (k) { return [k % M, Math.floor(k / M)]; }); T.effacer(A);
      for (i = 0; i < 25; i++) { g.fillStyle = '#F1F6FB'; g.strokeStyle = '#CFDDE9'; g.lineWidth = 1; boite(g, A.px(i % M) + 2, A.py(Math.floor(i / M) + 1) + 2, cz - 4, cz - 4, 6); g.fill(); g.stroke(); }
      pos.forEach(function (x, i) { pos.forEach(function (y, j) { if (j > i && Math.abs(x[0] - y[0]) + Math.abs(x[1] - y[1]) === 1) T.trait(A, x[0] + 0.5, x[1] + 0.5, y[0] + 0.5, y[1] + 0.5, '#3FA34D', 7); }); });
      pos.forEach(function (x) { grosPoint(g, A.px(x[0] + 0.5), A.py(x[1] + 0.5), cz * 0.33, '#1C6BA3'); }); sA.innerHTML = cur[0] + (cur[0] > 1 ? ' contacts' : ' contact') + (cur[0] === 4 ? '&nbsp;: une goutte' : '');
      T.effacer(B); T.trait(B, -0.6, 0, 4.6, 0, '#CBD5E1', 1.4); g = B.ctx;
      P.forEach(function (p, i) { var x = B.px(i - 0.34), y = B.py(p), co = mele([217, 154, 43], [28, 107, 163], i / 4); g.fillStyle = css(co, i === cur[0] ? 1 : 0.6); if (p > 0.004) { boite(g, x, y, B.px(i + 0.34) - x, B.py(0) - y, 5); g.fill(); } EP[i].texte(p < 0.01 ? '&lt;\u00a01\u00a0%' : Math.round(100 * p) + '\u00a0%'); EP[i].pose(i, p + 0.06); });
      var f = Math.exp(4 / t), ar = function (x) { var e = Math.pow(10, Math.floor(Math.log10(x))); return (x < 20 ? Math.round(x) : Math.round(x / e) * e).toLocaleString('fr-FR'); }, n = Math.round(K[0].length / K[4].length);
      info.innerHTML = fr('Une goutte précise est ' + ar(f) + ' fois plus probable qu\'un arrangement dispersé précis, mais il y a ' + n + ' fois moins de gouttes. ' + (P[4] > Math.max(P[0], P[1], P[2], P[3]) ? 'La goutte l\'emporte.' : P[0] + P[1] > 0.5 ? 'La dispersion l\'emporte.' : 'Entre les deux, on voit surtout des morceaux de goutte.'));
    }
    var cpt = 0; T.animer(host, function (dt) { cpt += dt; if (cpt > 0.75) { cpt = 0; tirer(); } }, bt);
    T.suivre([A, B], dessiner); cur = [4, K[4][5]]; tirer();
  }

  /* ---------------------------------------------------------------- deux blocs qui s'échangent des paquets d'énergie */
  function Paquets(host) {
    var n1 = 100, n2 = 50, Q = 300, q = [], e1 = 0, lf = [0], k, LN = [], mx = -1e9, trace = [], temps = 0; for (k = 1; k < 1000; k++) lf.push(lf[k - 1] + Math.log(k));
    var lnW = function (e, n) { return lf[e + n - 1] - lf[e] - lf[n - 1]; }; for (k = 0; k <= Q; k++) { LN.push(lnW(k, n1) + lnW(Q - k, n2)); mx = Math.max(mx, LN[k]); }
    var A = T.cadre(host, function (w) { return w < 480 ? 0.52 : 0.4; }, [0, 16.4, 0, 10.3], 'Deux blocs en contact ; les cases claires portent beaucoup d\'énergie', 560);
    var B = T.cadre(host, function (w) { return w < 480 ? 0.5 : 0.34; }, [-4, Q + 4, -0.2, 1.2], 'Nombre de façons selon le partage de l\'énergie', 560); T.etq(B, 'nombre de façons', 0, 1.1, 's', C.doux); T.etq(B, 'énergie du grand bloc', Q, -0.11, 'e', C.doux); T.etq(B, '0', 0, -0.11, 'c', C.doux);
    var info = T.infos(host, fr('Par case : 3,00 paquets à gauche, 3,00 à droite. Les deux blocs sont à la même température, et cela ne change plus.')), b = T.boutons(T.commandes(host));
    function raz(d) { var i; q = []; for (i = 0; i < n1 + n2; i++) q.push(0); e1 = 0; for (k = 0; k < Q; k++) { var g = Math.random() < d; i = g ? Math.floor(Math.random() * n1) : n1 + Math.floor(Math.random() * n2); q[i]++; if (g) e1++; } trace = [e1]; dessiner(); }
    D.bouton(b, 'Grand bloc brûlant', function () { raz(0.97); an.marche(true); }); D.bouton(b, 'Petit bloc brûlant', function () { raz(0.08); an.marche(true); });
    function dessiner() {
      var g = A.ctx, i; T.effacer(A); var cz = Math.min(A.W / 16.4, A.H / 10.3), ox = (A.W - 16.4 * cz) / 2, oy = (A.H - 10 * cz) / 2;
      for (i = 0; i < n1 + n2; i++) { var x = i < n1 ? i % 10 : 11 + (i - n1) % 5, y = i < n1 ? Math.floor(i / 10) : Math.floor((i - n1) / 5), u = Math.min(1, q[i] / 9), co = u < 0.5 ? mele([38, 62, 110], [214, 80, 50], u * 2) : mele([214, 80, 50], [255, 214, 110], u * 2 - 1); g.fillStyle = css(co); boite(g, ox + x * cz + 1, oy + y * cz + 1, cz - 2, cz - 2, 3); g.fill(); }
      g.strokeStyle = C.gris; g.lineWidth = 2; for (i = 0; i < 3; i++) { var yy = oy + cz * (2.5 + 2.5 * i); g.beginPath(); g.moveTo(ox + 10.12 * cz, yy); g.lineTo(ox + 10.88 * cz, yy); g.stroke(); }
      T.effacer(B); T.trait(B, 0, 0, Q, 0, '#CBD5E1', 1.4); g = B.ctx; g.fillStyle = 'rgba(107,79,160,.16)'; g.beginPath(); g.moveTo(B.px(0), B.py(0)); var X = [], Y = []; for (i = 0; i <= Q; i++) { X.push(i); Y.push(Math.exp(LN[i] - mx)); g.lineTo(B.px(i), B.py(Y[i])); } g.lineTo(B.px(Q), B.py(0)); g.fill(); T.courbe(B, X, Y, C.violet, 2.2);
      T.trait(B, e1, 0, e1, 1.02, C.ocre, 2, [5, 4]); T.rond(B, e1, Math.exp(LN[e1] - mx), 6.5, C.ocre, '#fff');
      var a = e1 / n1, z = (Q - e1) / n2; info.innerHTML = fr('Par case : ' + nf(a, 2) + ' paquets à gauche, ' + nf(z, 2) + ' à droite. ' + (Math.abs(a - z) < 0.75 ? 'Les deux blocs sont à la même température, aux petites fluctuations près.' : a > z ? 'La chaleur va du grand bloc vers le petit.' : 'La chaleur va du petit bloc vers le grand.'));
    }
    var an = T.animer(host, function (dt) { for (var m = 0; m < 14; m++) { var i = Math.floor(Math.random() * 150), j = Math.floor(Math.random() * 150); if (q[i] > 0) { q[i]--; q[j]++; e1 += (j < n1 ? 1 : 0) - (i < n1 ? 1 : 0); } } dessiner(); }, b);
    T.suivre([A, B], dessiner); raz(0.97);
  }

  /* ---------------------------------------------------------------- nombre de molécules fixé : une molécule saute si cela l'arrange (Kawasaki) */
  function Goutte(host) {
    var NX = 72, NY = 42, N = NX * NY, n = 640, s = new Uint8Array(N), t = 0.3, liste = [], Z = T.cadre(host, NY / NX, [0, NX, 0, NY], 'Un fluide en pixels : chaque case contient une molécule ou rien'), P = Pixels(Z, NX, NY); Z.wrap.classList.add('ph-rond');
    var info = T.infos(host, fr('Chaque molécule touche en moyenne 3,45 voisines sur 4. Froid : elles s\'agglutinent en une goutte.')), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    var st = D.slider(gr, 'température', 0.15, 1.5, 0.01, t, function (v) { return nf(v, 2); }, function (v) { t = v; dire(); });
    [['Froid', 0.3], ['Tiède', 0.5], ['Chaud', 1.4]].forEach(function (q) { D.bouton(b, q[0], function () { t = q[1]; st.set(t); dire(); }); }); D.bouton(b, 'Disperser', function () { melanger(); dessiner(); });
    function melanger() { var i, o = []; for (i = 0; i < N; i++) { s[i] = 0; o.push(i); } for (i = 0; i < n; i++) { var j = i + Math.floor(Math.random() * (N - i)), k = o[i]; o[i] = o[j]; o[j] = k; s[o[i]] = 1; } liste = o.slice(0, n); }
    function v(i) { var x = i % NX; return (x ? s[i - 1] : 0) + (x < NX - 1 ? s[i + 1] : 0) + (i >= NX ? s[i - NX] : 0) + (i < N - NX ? s[i + NX] : 0); }
    function sauter(m) { var e = Math.exp(1 / t); while (m--) { var k = Math.floor(Math.random() * n), i = liste[k], j = Math.floor(Math.random() * N); if (s[j]) continue; var a = v(i); s[i] = 0; var w = Math.pow(e, v(j) - a); if (Math.random() < w / (1 + w)) { s[j] = 1; liste[k] = j; } else s[i] = 1; } }
    function contacts() { var c = 0; for (var k = 0; k < n; k++) c += v(liste[k]); return c / n; }
    function dire() { info.innerHTML = fr('Chaque molécule touche en moyenne ' + nf(contacts(), 1) + ' voisines sur 4. ' + (t < 0.42 ? 'Froid : elles s\'agglutinent en une goutte.' : t < 0.56 ? 'Tiède : des gouttes entourées de vapeur.' : 'Chaud : elles se dispersent, c\'est un gaz.')); }
    function dessiner() {
      P.peindre(s, VIDE, EAU); var c = Z.W / NX, g = Z.ctx; if (c >= 3.5) { g.fillStyle = '#7ED08A'; for (var k = 0; k < n; k++) { var i = liste[k], x = i % NX, y = (i / NX) | 0, r = Math.max(c * 0.2, 1.3); if (x < NX - 1 && s[i + 1]) los(g, (x + 1) * c, (y + 0.5) * c, r); if (y < NY - 1 && s[i + NX]) los(g, (x + 0.5) * c, (y + 1) * c, r); } }
    }
    function los(g, x, y, r) { g.beginPath(); g.moveTo(x - r, y); g.lineTo(x, y - r); g.lineTo(x + r, y); g.lineTo(x, y + r); g.fill(); }
    var h = 0; T.animer(host, function (dt) { sauter(t < 0.56 ? 30000 : 900); dessiner(); if ((h += dt) > 0.3) { h = 0; dire(); } }, b);
    melanger(); sauter(200000); T.suivre(Z, dessiner); dire(); dessiner();
  }

  /* ---------------------------------------------------------------- le fluide relié à un réservoir, et sa carte */
  function Reservoir(host) {
    var R = [0.2, 1.1, -3.25, -0.75], t = 0.4, mu = -2.5, aimant = false, vol = null, trace = [], duo = T.duo(host), nx = 128, ny = 128, F = Fluide(nx, ny); F.remplir(0.03);
    var A = T.cadre(duo[0], 1, [0, 1, 0, 1], 'Le fluide en pixels'), PA = Pixels(A, nx, ny), B = T.cadre(duo[1], 1, [0.2, 1.1, -3.55, -0.75], 'Densité selon la température et le potentiel chimique'), GX = 30, GY = 30, PB = Pixels(B, GX, GY); duo[0].classList.add('ph-pix');
    var lx = T.etq(B, 'température', 1.09, -3.42, 'e', C.doux), ly = T.etq(B, '', 0.215, -0.87, 's', '#fff'), z = [T.etq(B, 'liquide', 0.34, -1.35, 'c', '#fff'), T.etq(B, 'gaz', 0.34, -2.75, 'c', C.encre)], pc = T.etq(B, 'point critique', 0.585, -2.17, 's', C.rose); z.forEach(function (e) { e.e.style.textShadow = 'none'; }); pc.e.style.textShadow = '0 0 3px #fff, 0 0 3px #fff, 0 0 5px #fff'; ly.e.style.textShadow = 'none';
    /* la carte se calcule toute seule : une petite grille par réglage */
    var ord = [], fait = 0, i, j, FM = Fluide(20, 20); for (i = 0; i < GX * GY; i++) ord.push(i); for (i = GX * GY - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); var k = ord[i]; ord[i] = ord[j]; ord[j] = k; }
    function carte(ms) { var t0 = performance.now(); while (fait < ord.length && performance.now() - t0 < ms) { var q = ord[fait++], x = q % GX, y = (q / GX) | 0, tt = R[0] + (x + 0.5) / GX * (R[1] - R[0]), m = R[3] - (y + 0.5) / GY * (R[3] - R[2]), d = 0, n; FM.remplir(m > -2 ? 1 : 0); FM.balayer(tt, m, 50); for (n = 0; n < 40; n++) { FM.balayer(tt, m, 2); d += FM.densite() / 40; } PB.point(q, couleur(d)); } }
    function couleur(d) { return mele(aimant ? [250, 224, 205] : VIDE, aimant ? [151, 14, 83] : EAU, d); }
    var info = T.infos(host, fr('Densité : 100 %. De la température 0,40 à 0,40, sans jamais traverser la ligne : aucun saut.')), ctl = T.commandes(host), b0 = T.boutons(ctl), b = T.boutons(ctl);
    T.choix(b0, [[0, 'Un fluide'], [1, 'Un aimant']], 0, function (v) { aimant = !!v; mots(); fait = 0; dessiner(); });
    D.bouton(b, 'Traverser la ligne', function () { aller([[0.42, -2.5], [0.42, -1.5]], 0.14); }); D.bouton(b, 'La contourner', function () { aller([[0.42, -2.5], [0.95, -2.75], [0.95, -1.25], [0.42, -1.5]], 0.3); }); D.bouton(b, 'Point critique', function () { vol = null; trace = []; t = TC; mu = -2; an.marche(true); });
    function mots() { ly.texte(aimant ? 'champ magnétique' : 'potentiel chimique'); z[0].texte(aimant ? 'aimanté ↑' : 'liquide'); z[1].texte(aimant ? 'aimanté ↓' : 'gaz'); pc.texte(aimant ? 'point de Curie' : 'point critique'); }
    function aller(P, v) { t = P[0][0]; mu = P[0][1]; F.remplir(0); F.balayer(t, mu, 30); trace = [[t, mu]]; vol = { P: P, k: 1, v: v }; an.marche(true); }
    T.glisser(B, function (x, y) { vol = null; trace = []; poser(x, y); }, poser); function poser(x, y) { t = clamp(x, R[0], R[1]); mu = clamp(y, R[2], R[3]); trace.push([t, mu]); if (trace.length > 500) trace.shift(); dessiner(); }
    /* en blanc sur la carte achevée, en foncé avec un halo tant qu'elle se remplit */
    function teindre() { var fini = fait >= ord.length; [ly, z[0]].forEach(function (e) { e.e.style.color = fini ? '#fff' : C.encre; e.e.style.textShadow = fini ? 'none' : '0 0 3px #fff, 0 0 3px #fff, 0 0 5px #fff'; }); }
    function dessiner() {
      teindre(); PA.peindre(F.s, couleur(0), couleur(1)); T.effacer(B); var g = B.ctx, x = B.px(R[0]), y = B.py(R[3]); g.save(); PB.poser(true, x, y, B.px(R[1]) - x, B.py(R[2]) - y); g.restore();
      T.trait(B, R[0], -2, TC, -2, C.rouge, 3); T.rond(B, TC, -2, 6, C.rose, '#fff'); T.courbe(B, trace.map(function (q) { return q[0]; }), trace.map(function (q) { return q[1]; }), C.ocre, 2.2, [5, 4]); T.rond(B, t, mu, 8, C.ocre, '#fff');
      var d = F.densite(), dir = Math.round(200 * d - 100); info.innerHTML = fr((aimant ? 'Aimantation : ' + (dir < 0 ? '−' : dir > 0 ? '+' : '') + Math.abs(dir) + ' %. ' : 'Densité : ' + (d < 0.01 ? 'moins de 1' : Math.round(100 * d)) + ' %. ') + (Math.abs(t - TC) < 0.02 && Math.abs(mu + 2) < 0.06 ? 'Au point critique, des amas de toutes les tailles.' : t > TC ? 'Au-delà du point critique, tout change en douceur.' : mu > -2 ? (d < 0.5 ? 'La ligne est franchie, mais le changement traîne.' : aimant ? 'Presque toutes les flèches pointent vers le haut.' : 'C\'est un liquide, avec quelques trous.') : d > 0.5 ? 'La ligne est franchie, mais le changement traîne.' : aimant ? 'Presque toutes les flèches pointent vers le bas.' : 'C\'est un gaz, avec quelques petits amas.'));
    }
    var an = T.animer(host, function (dt) {
      if (vol) { var q = vol.P[vol.k], dx = q[0] - t, dy = q[1] - mu, L = Math.hypot(dx, dy), p = vol.v * dt; if (L <= p) { t = q[0]; mu = q[1]; vol.k++; if (vol.k >= vol.P.length) vol = null; } else { t += dx / L * p; mu += dy / L * p; } trace.push([t, mu]); if (trace.length > 900) trace.shift(); }
      F.balayer(t, mu, 2); carte(7); dessiner();
    }, b);
    mots(); F.balayer(t, mu, 30); if (T.calme) carte(1500); T.suivre([A, B], dessiner); dessiner();
  }

  /* ---------------------------------------------------------------- le germe : petite goutte, grosse goutte */
  function Germe(host) {
    var nx = 168, ny = 100, t = 0.4, ec = 0.04, r = 16, F = Fluide(nx, ny), Z = T.cadre(host, ny / nx, [0, nx, 0, ny], 'Un gaz qui devrait être liquide, et une goutte que l\'on y pose'), P = Pixels(Z, nx, ny); Z.wrap.classList.add('ph-rond');
    /* tension de surface du modèle (le long d'un axe), d'où le rayon critique */
    var J = 0.25, sig = 2 * J + t * Math.log(Math.tanh(J / t)), m = Math.pow(1 - Math.pow(Math.sinh(2 * J / t), -4), 0.125), rc = function () { return sig / (ec * m); };
    var info = T.infos(host, fr('Rayon critique : environ 27 pixels. Le liquide gagne : la goutte a tout envahi. Aucune goutte n\'a grandi')), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl), pose = false, frais = 0;
    D.slider(gr, 'rayon de la goutte', 2, 34, 1, r, function (v) { return Math.round(v) + '\u00a0pixels'; }, function (v) { r = v; }); D.slider(gr, 'écart à la ligne', 0.02, 0.09, 0.005, ec, function (v) { return nf(v, 3); }, function (v) { ec = v; });
    D.bouton(b, 'Poser la goutte', function () { poser(nx / 2, ny / 2); }); D.bouton(b, 'Revenir au gaz', function () { raz(); });
    function poser(x, y) { F.disque(x, y, r); pose = true; frais = 1.5; an.marche(true); } function raz() { F.remplir(0); F.balayer(t, -2 - ec, 40); pose = false; frais = 0; dessiner(); }
    T.glisser(Z, function (x, y) { poser(Math.round(x), Math.round(ny - y)); return false; }, function () { });
    function dessiner() { P.peindre(F.s, VIDE, EAU); var d = F.densite(); info.innerHTML = fr('Rayon critique : environ ' + Math.round(rc()) + ' pixels. ' + (d > 0.9 ? 'Le liquide a tout envahi.' : d > 0.035 || frais > 0 ? 'Une goutte est là : va-t-elle fondre ou grandir ?' : pose ? 'La goutte a fondu : le gaz est revenu.' : 'Le fluide devrait être liquide, mais il reste gazeux.')); }
    var an = T.animer(host, function (dt) { frais -= dt; F.balayer(t, -2 + ec, 7); dessiner(); }, b);
    raz(); T.suivre(Z, dessiner);
  }

  /* ---------------------------------------------------------------- prendre du recul : chaque carré de 2 × 2 cases devient une case, à la majorité */
  function Zoom(host) {
    var N = 512, V = 64, TS = [0.955, 1, 1.05], boxes = el('div', 'ph-trio'), cols = [], niv = 0, tours = 46; host.appendChild(boxes);
    ['un peu plus froid', 'température critique', 'un peu plus chaud'].forEach(function (nom, i) { var d = el('div'); boxes.appendChild(d); var Z = T.cadre(d, 1, [0, 1, 0, 1], 'Fluide en pixels, ' + nom); T.sous(d, nom); cols.push({ Z: Z, P: Pixels(Z, V, V), t: TC * TS[i], L: null, k: 0, c: [C.bleu, C.rose, C.ocre][i] }); });
    var info = T.infos(host, fr('Recul : ×8. Le froid est devenu uniforme, le chaud est devenu du bruit. Le fluide critique, lui, n\'a pas changé d\'allure.')), b = T.boutons(T.commandes(host));
    var br = D.bouton(b, 'Prendre du recul', function () { if (niv < 3) niv++; dessiner(); }); D.bouton(b, 'Revenir', function () { niv = 0; dessiner(); }); D.bouton(b, 'Autre tirage', function () { raz(); });
    var pere = new Int32Array(N * N), coul = new Uint8Array(N * N);
    function racine(i) { while (pere[i] !== i) { pere[i] = pere[pere[i]]; i = pere[i]; } return i; }
    /* amas de Swendsen et Wang : atteint l'équilibre en quelques dizaines de tours, même au point critique */
    function tour(c) {
      var s = c.L[0], p = 1 - Math.exp(-0.5 / c.t), i, x, y, a, z; for (i = 0; i < N * N; i++) { pere[i] = i; coul[i] = 2; }
      for (y = 0; y < N; y++) for (x = 0; x < N; x++) { i = y * N + x; var d = y * N + (x + 1) % N, h = ((y + 1) % N) * N + x; if (s[d] === s[i] && Math.random() < p) { a = racine(i); z = racine(d); if (a !== z) pere[a] = z; } if (s[h] === s[i] && Math.random() < p) { a = racine(i); z = racine(h); if (a !== z) pere[a] = z; } }
      for (i = 0; i < N * N; i++) { a = racine(i); if (coul[a] === 2) coul[a] = Math.random() < 0.5 ? 1 : 0; s[i] = coul[a]; }
    }
    function bloc(s, n) { var m = n / 2, o = new Uint8Array(m * m), x, y; for (y = 0; y < m; y++) for (x = 0; x < m; x++) { var i = 2 * y * n + 2 * x, q = s[i] + s[i + 1] + s[i + n] + s[i + n + 1]; o[y * m + x] = q > 2 ? 1 : q < 2 ? 0 : Math.random() < 0.5 ? 1 : 0; } return o; }
    function raz() { niv = 0; cols.forEach(function (c, i) { c.L = [new Uint8Array(N * N)]; for (var k = 0; k < N * N; k++) c.L[0][k] = i ? (Math.random() < 0.5 ? 1 : 0) : 1; c.k = 0; }); an.anime = true; D.lancer(); }
    function dessiner() {
      var pret = cols.every(function (c) { return c.k >= tours; }); br.disabled = !pret || niv === 3; br.style.opacity = br.disabled ? 0.45 : 1;
      cols.forEach(function (c) { var n = N >> niv, s = c.L[niv] || c.L[0], o = new Uint8Array(V * V), x, y, d = (n - V) >> 1; for (y = 0; y < V; y++) for (x = 0; x < V; x++) o[y * V + x] = s[(y + d) * n + x + d]; c.P.peindre(o, VIDE, rgb(c.c)); });
      info.innerHTML = fr(!pret ? 'Les molécules s\'installent…' : 'Recul : ×' + (1 << niv) + '. ' + ['De près, on confond le fluide critique et son voisin plus chaud.', 'Chaque carré de quatre cases est devenu une case.', 'Les deux voisines s\'éloignent, chacune de son côté.', 'Le froid devient uniforme, le chaud devient du bruit. Le fluide critique, lui, garde la même allure.'][niv]);
    }
    var an = T.animer(host, function () {
      var c = cols.filter(function (q) { return q.k < tours; })[0]; if (!c) { an.anime = false; return; }
      tour(c); if (++c.k === tours) { if (c.t < TC) { var n = 0; c.L[0].forEach(function (v) { n += v; }); if (n < N * N / 2) for (var i = 0; i < N * N; i++) c.L[0][i] = 1 - c.L[0][i]; } for (var l = 1, m = N; l < 4; l++, m /= 2) c.L.push(bloc(c.L[l - 1], m)); } dessiner();
    }, null, true);
    raz(); T.suivre(cols.map(function (c) { return c.Z; }), dessiner); dessiner();
  }

  /* ---------------------------------------------------------------- le modèle où tout le monde est voisin : g(D) = −2D² − μD + T(D ln D + (1 − D) ln(1 − D)) */
  var xlx = function (x) { return x > 0 ? x * Math.log(x) : 0; };
  var gMF = function (d, t, mu) { return -2 * d * d - mu * d + t * (xlx(d) + xlx(1 - d)); }, dgMF = function (d, t, mu) { return -4 * d - mu + t * Math.log(d / (1 - d)); }, muMF = function (d, t) { return -4 * d + t * Math.log(d / (1 - d)); };
  function fondMF(t, mu) { var d = mu > -2 ? 1 - 1e-9 : 1e-9, i; if (mu === -2 && t >= 1) return 0.5; for (i = 0; i < 400; i++) d = 1 / (1 + Math.exp(-(4 * d + mu) / t)); return d; }

  function Ordre(host) {
    var t = +host.getAttribute('data-t'), Z = T.cadre(host, 0.9, [-2.75, -1.25, -0.06, 1.06], 'Densité selon la pression'), X = [[], []], i; for (i = 0; i <= 200; i++) { var m = -2.7 + 1.4 * (i + 0.5) / 201, k = m > -2 ? 1 : 0; X[k].push([m, fondMF(t, m)]); }
    function d() { T.effacer(Z); T.trait(Z, -2.72, 0, -1.27, 0, '#CBD5E1', 1.3); T.trait(Z, -2.72, 0, -2.72, 1.04, '#CBD5E1', 1.3); var co = t < 1 ? C.rouge : t === 1 ? C.rose : C.bleu, g = Z.ctx; if (t < 1) { var a = X[0][X[0].length - 1], b = X[1][0]; T.trait(Z, -2, a[1], -2, b[1], co, 1.6, [4, 4]); X.forEach(function (L) { T.courbe(Z, L.map(function (q) { return q[0]; }), L.map(function (q) { return q[1]; }), co, 3); }); } else { var L = X[0].concat(t === 1 ? [[-2, 0.5]] : [], X[1]); T.courbe(Z, L.map(function (q) { return q[0]; }), L.map(function (q) { return q[1]; }), co, 3); if (t === 1) T.rond(Z, -2, 0.5, 5, co, '#fff'); } }
    T.suivre(Z, d); d();
  }

  function Paysage(host) {
    var t = 0.7, mu = -2.3, d = 0.06, vx = 0, trace = [], bal = 0, temps = 0, duo = T.duo(host), A = T.cadre(duo[0], 0.86, [-0.03, 1.03, -0.13, 1], 'Paysage d\'énergie libre et bille'), B = T.cadre(duo[1], 0.86, [-2.78, -1.22, -0.13, 1.08], 'Densité selon le potentiel chimique');
    T.etq(A, 'vide', 0, -0.07, 's', C.doux); T.etq(A, 'plein', 1, -0.07, 'e', C.doux); T.etq(A, 'densité', 0.5, -0.07, 'c', C.doux); T.etq(A, 'énergie libre', 0.5, 0.95, 'c', C.doux); T.etq(B, 'potentiel chimique', -1.26, -0.07, 'e', C.doux); T.etq(B, 'densité', -2.7, 1.02, 's', C.doux);
    var info = T.infos(host, fr('La bille est coincée dans le creux le moins profond : le fluide est en retard sur la transition.')), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'température', 0.55, 1.4, 0.01, t, function (v) { return nf(v, 2); }, function (v) { t = v; trace = []; dessiner(); }); var sm = D.slider(gr, 'potentiel chimique', -2.6, -1.4, 0.005, mu, function (v) { return moins(v, 2); }, function (v) { mu = v; bal = 0; bb.setAttribute('aria-pressed', false); });
    var bb = D.bouton(b, 'Aller et retour', function () { bal = bal ? 0 : 1; bb.setAttribute('aria-pressed', !!bal); trace = []; an.marche(true); }); D.bouton(b, 'Secouer', function () { var f = fondMF(t, mu); if (Math.abs(f - d) > 0.05) saut = f; vx = 0; an.marche(true); }); var saut = null;
    function dessiner() {
      var g = A.ctx, i, n = 160, V = [], lo = 1e9, pente = 0; for (i = 0; i <= n; i++) { V.push(gMF(i / n, t, mu)); lo = Math.min(lo, V[i]); } var ech = 1.55, y = function (v) { return 0.12 + (v - lo) * ech; };
      T.effacer(A); var gd = g.createLinearGradient(0, A.py(0.9), 0, A.H); gd.addColorStop(0, '#BFD3E4'); gd.addColorStop(1, '#E9F0F6'); g.fillStyle = gd; g.beginPath(); g.moveTo(A.px(0), A.py(0)); V.forEach(function (v, i) { g.lineTo(A.px(i / n), A.py(Math.min(1.02, y(v)))); }); g.lineTo(A.px(1), A.py(0)); g.fill();
      var X = [], Y = []; for (i = 0; i <= n; i++) if (y(V[i]) < 1.02) { X.push(i / n); Y.push(y(V[i])); } T.courbe(A, X, Y, C.bleu, 2.6);
      var f = fondMF(t, mu), r = 9, sl = dgMF(clamp(d, 0.01, 0.99), t, mu) * ech * (A.H / 1.13) / (A.W / 1.06), q = Math.hypot(1, sl); T.rond(A, f, y(gMF(f, t, mu)) - 0.045, 4, C.rose); grosPoint(g, A.px(d) - r * sl / q, A.py(y(gMF(d, t, mu))) - r / q - 1, r, C.ocre);
      T.effacer(B); T.trait(B, -2.72, 0, -1.25, 0, '#CBD5E1', 1.3); T.trait(B, -2.72, 0, -2.72, 1, '#CBD5E1', 1.3); var bas = [[], []], ins = [[], []], ht = [[], []]; for (i = 0; i <= 300; i++) { var e = 0.004 + 0.992 * i / 300, m = muMF(e, t); if (m < -2.66 || m > -1.34) continue; var L = e * (1 - e) > t / 4 ? ins : e < 0.5 ? bas : ht; L[0].push(m); L[1].push(e); }
      if (!ins[0].length) { bas[0] = bas[0].concat(ht[0]); bas[1] = bas[1].concat(ht[1]); ht = [[], []]; } T.courbe(B, ins[0], ins[1], C.gris, 1.6, [4, 4]); T.courbe(B, bas[0], bas[1], '#8FB4D0', 3.4); T.courbe(B, ht[0], ht[1], '#8FB4D0', 3.4);
      T.courbe(B, trace.map(function (q) { return q[0]; }), trace.map(function (q) { return q[1]; }), 'rgba(184,104,10,.75)', 1.8); T.rond(B, mu, f, 4, C.rose); T.rond(B, mu, d, 7, C.ocre, '#fff');
      info.innerHTML = fr(t >= 1 ? 'Un seul creux, qui glisse : la densité change en douceur.' : Math.abs(f - d) > 0.2 ? 'La bille est coincée dans le creux le moins profond : le fluide est en retard sur la transition.' : 'La bille est dans le creux le plus profond : ' + (d < 0.5 ? 'le fluide est un gaz.' : 'le fluide est un liquide.'));
    }
    var an = T.animer(host, function (dt) {
      temps += dt; if (bal) { mu += bal * 0.17 * dt; if (mu > -1.45) bal = -1; if (mu < -2.55) bal = 1; sm.set(mu); }
      if (saut !== null) { d += (saut - d) * Math.min(1, dt * 5); if (Math.abs(saut - d) < 0.01) saut = null; }
      else for (var k = 0; k < 10; k++) { var f = -dgMF(clamp(d, 1e-4, 1 - 1e-4), t, mu) * 10 * clamp(d * (1 - d) * 4, 0.02, 1); d = clamp(d + f * dt / 10, 1e-4, 1 - 1e-4); }
      trace.push([mu, d]); if (trace.length > 1500) trace.shift(); dessiner();
    }, b);
    bal = T.calme ? 0 : 1; bb.setAttribute('aria-pressed', !!bal); T.suivre([A, B], dessiner); dessiner();
  }

  /* ---------------------------------------------------------------- neuf corps, une seule courbe. Données : NIST Chemistry WebBook, [T en K, densité du liquide, du gaz en kg/m³] */
  var CORPS9 = {
    Ne: ['néon', 44.4918, 481.9, [[25, 1242, 5.11], [26.9, 1209, 9.19], [28.9, 1173, 15.3], [30.8, 1136, 24], [32.8, 1096, 36.2], [34.7, 1051, 52.7], [36.7, 1002, 75.2], [38.6, 943.9, 106], [40.6, 873, 151], [42.5, 775.6, 222], [44, 643.4, 335]]],
    Ar: ['argon', 150.687, 535.6, [[84, 1416, 4.14], [90.7, 1374, 7.9], [97.3, 1332, 13.8], [104, 1286, 22.4], [110.7, 1238, 34.7], [117.3, 1185, 51.7], [124, 1127, 75], [130.7, 1061, 107], [137.3, 981.5, 154], [144, 874.7, 229], [149, 736.3, 344]]],
    Kr: ['krypton', 209.48, 909.2, [[116, 2445, 6.69], [125.3, 2373, 12.9], [134.7, 2298, 22.8], [144, 2219, 37.4], [153.4, 2134, 58.3], [162.7, 2043, 87.3], [172.1, 1942, 127], [181.4, 1827, 183], [190.8, 1689, 263], [200.1, 1505, 394], [207.1, 1260, 598]]],
    Xe: ['xénon', 289.733, 1102.9, [[162, 2962, 8.5], [174.8, 2876, 16.2], [187.5, 2786, 28.3], [200.3, 2691, 46], [213.1, 2590, 71.3], [225.9, 2480, 106], [238.6, 2358, 154], [251.4, 2219, 221], [264.2, 2053, 317], [276.9, 1831, 472], [286.5, 1540, 714]]],
    N2: ['diazote', 126.192, 313.3, [[64, 863.7, 0.777], [70.2, 837.6, 1.95], [76.4, 810.2, 4.17], [82.7, 781.4, 7.91], [88.9, 750.8, 13.8], [95.1, 717.7, 22.4], [101.3, 681.3, 35], [107.5, 639.8, 53.2], [113.8, 590.1, 80.3], [120, 523.6, 125], [124.7, 437.4, 195]]],
    O2: ['dioxygène', 154.581, 436.1, [[55, 1304, 0.0125], [65, 1260, 0.137], [74.9, 1214, 0.744], [84.9, 1167, 2.59], [94.8, 1118, 6.83], [104.8, 1065, 14.9], [114.8, 1007, 28.8], [124.7, 941.7, 51.3], [134.7, 863.8, 87.7], [144.6, 759.8, 152], [152.1, 625.7, 257]]],
    CH4: ['méthane', 190.564, 162.66, [[91, 451.1, 0.26], [101, 437.6, 0.738], [110.9, 423.5, 1.72], [120.9, 408.6, 3.45], [130.8, 392.7, 6.26], [140.8, 375.5, 10.6], [150.7, 356.4, 16.9], [160.7, 334.7, 26.1], [170.7, 308.6, 40.1], [180.6, 273.6, 63.2], [188.1, 228.2, 100]]],
    CO2: ['dioxyde de carbone', 304.128, 467.6, [[217, 1177, 14], [225.7, 1145, 19.8], [234.4, 1111, 27.4], [243.1, 1076, 37.1], [251.8, 1038, 49.6], [260.6, 996.1, 65.6], [269.3, 950, 86.4], [278, 897.1, 114], [286.7, 833.5, 153], [295.4, 747.6, 213], [301.9, 635.3, 307]]],
    H2O: ['eau', 647.096, 322, [[274, 999.8, 0.00514], [311.3, 992.9, 0.0467], [348.6, 974.5, 0.247], [385.9, 948.8, 0.902], [423.2, 916.9, 2.55], [460.5, 879, 6.05], [497.9, 834.1, 12.7], [535.2, 780.5, 24.5], [572.5, 713.5, 45.6], [609.8, 621.4, 87], [637.8, 498.6, 164]]]
  };
  function Domes(host) {
    var COU = ['#B8680A', '#970E53', '#6B4FA0', '#B3261E', '#0B4F7C', '#3B86B5', '#4C7A34', '#475569', '#00A3A3'], cles = Object.keys(CORPS9), u = 0, but = 0;
    var Z = T.cadre(host, function (w) { return w < 480 ? 0.85 : 0.6; }, [-0.07, 1.05, -0.1, 1.1], 'Densités du liquide et du gaz pour neuf corps'), lx = T.etq(Z, '', 1.04, -0.05, 'e', C.doux), ly = T.etq(Z, '', 0.015, 1.05, 's', C.doux);
    var leg = el('p', 'jm-leg'); leg.innerHTML = cles.map(function (k, i) { return '<span><span class="jm-pt" style="background:' + COU[i] + '"></span>' + CORPS9[k][0] + '</span>'; }).join(''); host.appendChild(leg);
    var info = T.infos(host, fr('Les neuf courbes n\'en font presque plus qu\'une. L\'eau, aux molécules très polaires, s\'écarte un peu des autres loin du point critique.')), b = T.boutons(T.commandes(host)), bt = D.bouton(b, '', function () { but = 1 - but; dire(); an.anime = true; D.lancer(); });
    function dire() { bt.textContent = but ? 'Revenir aux kelvins et aux kilogrammes' : 'Mesurer chacun à son point critique'; info.innerHTML = fr(but ? 'Les neuf courbes n\'en font presque plus qu\'une. L\'eau, aux molécules très polaires, s\'écarte un peu des autres loin du point critique.' : 'Chaque corps a sa propre courbe : à gauche le gaz, à droite le liquide, au sommet le point critique.'); lx.texte(but ? 'densité ÷ densité critique' : 'masse volumique (de 0 à 3000 kg/m³)'); ly.texte(but ? 'température ÷ température critique' : 'température (de 0 à 700 K)'); }
    function dessiner() {
      var e = u * u * (3 - 2 * u); T.effacer(Z); T.trait(Z, 0, 0, 1.03, 0, '#CBD5E1', 1.4); T.trait(Z, 0, 0, 0, 1.08, '#CBD5E1', 1.4);
      cles.forEach(function (k, i) {
        var q = CORPS9[k], X = [], Y = [], f = function (r, t) { X.push((r / 3000) * (1 - e) + r / q[2] / 3.2 * e); Y.push((t / 700) * (1 - e) + (t / q[1] - 0.3) / 0.72 * e); }, n; for (n = 0; n < q[3].length; n++) f(q[3][n][2], q[3][n][0]); f(q[2], q[1]); for (n = q[3].length - 1; n >= 0; n--) f(q[3][n][1], q[3][n][0]);
        Z.ctx.globalAlpha = 0.45; T.courbe(Z, X, Y, COU[i], 1.5); Z.ctx.globalAlpha = 1; for (n = 0; n < X.length; n++) T.rond(Z, X[n], Y[n], n === q[3].length ? 5 : 3, COU[i], n === q[3].length ? '#fff' : null);
      });
    }
    var an = T.animer(host, function (dt) { u = clamp(u + Math.sign(but - u) * dt / 1.8, 0, 1); dessiner(); if (u === but) an.anime = false; }, null, false); dire(); T.suivre(Z, dessiner); dessiner();
  }

  T.poser({ 'ph-trois': Trois, 'ph-chauffe': Chauffe, 'ph-carte': Carte, 'ph-tube': Tube, 'ph-duel': Duel, 'ph-paquets': Paquets, 'ph-goutte': Goutte, 'ph-reservoir': Reservoir, 'ph-germe': Germe, 'ph-zoom': Zoom, 'ph-ordre': Ordre, 'ph-paysage': Paysage, 'ph-domes': Domes });
})();
