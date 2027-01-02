/* TQC, partie 7 : balançoire poussée, vue du sol et du manège (tq-manege), câblages de Wick (tq-wick), ligne à deux vertex (tq-deuxvertex), facteurs de symétrie (tq-symetrie),
   canaux t, u, s (tq-canaux), distribution angulaire de la diffusion (tq-diffusion). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  var C = T.C, nf = D.nf, TAU = D.TAU;

  /* L'état z = position + i vitesse/ω d'une balançoire poussée. Au sol, z tourne en exp(-iθ) ; sur le manège, il ne bouge qu'aux poussées,
     et la main, fixe en bas du manège, paraît tourner en exp(+iθ). Une poussée ajoute i·SAUT au sol, i·SAUT·exp(iθ) sur le manège. */
  function Manege(host) {
    var d = T.duo(host), r = [-1.72, 1.72, -1.66, 1.42], SAUT = 0.23, VIT = TAU / 3.4, th = 0, mode = 'rythme', P = [], nb = 0, du = 0, fin = 0, eclat = 9;
    var A = T.cadre(d[0], 0.9, r, 'Vu du sol : le manège tourne, le point qui représente la balançoire aussi, la main est fixe.', 400), B = T.cadre(d[1], 0.9, r, 'Vu du manège : le point est fixe entre deux poussées, la main tourne autour.', 400);
    T.sous(d[0], '<b>Vu du sol</b>'); T.sous(d[1], '<b>Vu du manège</b>');
    T.etq(A, 'vitesse', 0, 1.2, 'c', C.doux); T.etq(A, 'position', 1.1, 0, 's', C.doux);
    T.etq(A, '<span class="sym"><i>Ĥ</i>′</span>', 0.17, -1.36, 's', C.ocre); var eB = T.etq(B, '<span class="sym"><i>Ĥ<sub>I</sub></i></span>', 0, 0, 'c', C.ocre);
    var info = T.infos(host, '<b>00</b> poussées : amplitude <b>0,0</b> fois celle d’une seule.'), ctl = T.commandes(host), b1 = T.boutons(ctl), b2 = T.boutons(ctl);
    function raz() { P = []; nb = 0; du = 0; fin = 0; eclat = 9; dire(); }
    function etat(fini) { var x = 0, y = 0; P.forEach(function (p) { var k = fini ? 1 : Math.min(1, p.t / 0.22); x += k * p.x; y += k * p.y; }); return [x, y]; }
    function dire() { var e = etat(true); info.innerHTML = nb ? '<b>' + nb + '</b> poussée' + (nb > 1 ? 's' : '') + '&nbsp;: amplitude <b>' + nf(Math.hypot(e[0], e[1]) / SAUT, 1) + '</b> fois celle d’une seule.' : 'Aucune poussée&nbsp;: la balançoire est au repos.'; }
    function pousser() {
      var x = -SAUT * Math.sin(th), y = SAUT * Math.cos(th), e = etat(true); if (Math.hypot(e[0] + x, e[1] + y) > 0.97) return false;
      P.push({ x: x, y: y, t: 0 }); nb++; eclat = 0;
      if (mode === 'vite' && P.length > 10) P.splice(0, 5);      // cinq poussées font un tour complet, de somme nulle
      dire(); return true;
    }
    function plateau(S, a) {
      var g = S.ctx, R = S.px(1) - S.px(0), i, n = 12; g.save(); g.translate(S.px(0), S.py(0));
      g.fillStyle = 'rgba(51,65,85,.12)'; g.beginPath(); g.arc(0, R * 0.035, R * 1.045, 0, TAU); g.fill();
      for (i = 0; i < n; i++) { g.fillStyle = i % 2 ? '#F4F8FC' : '#DFEAF4'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R, a + i * TAU / n, a + (i + 1) * TAU / n); g.closePath(); g.fill(); }
      g.strokeStyle = '#8FB0CB'; g.lineWidth = Math.max(4, R * 0.05); g.beginPath(); g.arc(0, 0, R, 0, TAU); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1; g.beginPath(); g.arc(0, 0, R * 1.005, 0, TAU); g.stroke();
      for (i = 0; i < n; i++) { g.fillStyle = i ? '#fff' : C.bleu; g.beginPath(); g.arc(R * Math.cos(a + i * TAU / n), R * Math.sin(a + i * TAU / n), R * (i ? 0.018 : 0.034), 0, TAU); g.fill(); }
      g.restore();
    }
    /* la main : une flèche posée hors du manège, tournée vers le centre, qui avance au moment de la poussée */
    function main(S, a) {
      var k = eclat < 0.3 ? Math.sin(Math.PI * eclat / 0.3) : 0, c = Math.cos(a), s = Math.sin(a), r0 = 1.5 - 0.1 * k, r1 = 1.13 - 0.1 * k;
      T.fleche(S, r0 * c, r0 * s, r1 * c, r1 * s, C.ocre, 5 + 2 * k, 15);
    }
    function point(S, x, y) { T.trait(S, 0, 0, x, y, 'rgba(151,14,83,.35)', 2); T.rond(S, 0, 0, 3, C.doux); T.rond(S, x, y, 8, C.rose, '#fff'); }
    function dessiner() {
      var e = etat(), c = Math.cos(th), s = Math.sin(th), x = e[0] * c + e[1] * s, y = e[1] * c - e[0] * s, q = Math.hypot(x, y), a0 = Math.atan2(y, x), i, k;
      T.effacer(A); plateau(A, th); T.trait(A, -1, 0, 1, 0, 'rgba(71,85,105,.35)', 1); T.trait(A, 0, -1, 0, 1, 'rgba(71,85,105,.35)', 1);
      if (q > 0.02) for (i = 0; i < 30; i++) { k = a0 + i * 0.07; T.trait(A, q * Math.cos(k), q * Math.sin(k), q * Math.cos(k + 0.075), q * Math.sin(k + 0.075), 'rgba(151,14,83,' + (0.5 * (1 - i / 30)).toFixed(3) + ')', 3); }
      main(A, -Math.PI / 2); point(A, x, y);
      T.effacer(B); plateau(B, 0); var X = 0, Y = 0; point(B, e[0], e[1]);
      P.forEach(function (p) { k = Math.min(1, p.t / 0.22); T.fleche(B, X, Y, X + k * p.x, Y + k * p.y, C.ocre, 2.6, 8); X += k * p.x; Y += k * p.y; });
      T.rond(B, e[0], e[1], 6, C.rose, '#fff');
      k = th - Math.PI / 2; main(B, k); eB.pose(1.36 * Math.cos(k + 0.17), 1.36 * Math.sin(k + 0.17));
    }
    var bs = T.choix(b1, [['rythme', 'En rythme'], ['vite', 'Trop vite'], ['main', 'À la main']], mode, function (v) { mode = v; raz(); dessiner(); });
    D.bouton(b2, 'Pousser', function () { if (mode !== 'main') { mode = 'main'; raz(); bs.forEach(function (b, i) { b.setAttribute('aria-pressed', i === 2); }); } if (!pousser()) { raz(); pousser(); } dessiner(); });
    D.bouton(b2, 'Recommencer', function () { raz(); dessiner(); });
    T.animer(host, function (dt) {
      th += VIT * dt; eclat += dt; P.forEach(function (p) { p.t += dt; });
      if (mode !== 'main') { if (fin) { fin -= dt; if (fin <= 0) raz(); } else { du -= VIT * dt; if (du <= 0) { if (pousser()) du += mode === 'rythme' ? TAU : 0.8 * TAU; else fin = 3; } } }
      dessiner();
    }, b2);
    raz(); dessiner(); T.suivre([A, B], dessiner);
  }

  function Wick(host) {
    var n = 4, groupe = false, L = [], k = 0, acc = 0;
    var S = T.cadre(host, 0.6, [-1.75, 1.75, -1.05, 1.05], 'Points reliés deux à deux.', 480), info = T.infos(host, 'Câblage <b>000</b> sur <b>105</b> : deux boucles et deux lignes communes (72 câblages sur 105).'), ctl = T.commandes(host);
    function apparier(r) { if (!r.length) return [[]]; var a = r[0], o = [], i; for (i = 1; i < r.length; i++) { apparier(r.slice(1, i).concat(r.slice(i + 1))).forEach(function (q) { o.push([[a, r[i]]].concat(q)); }); } return o; }
    function init() { var r = []; for (var i = 0; i < n; i++) r.push(i); L = apparier(r); if (groupe) { // un représentant de chaque sorte d'abord
        L.sort(function () { return Math.random() - 0.5; }); } k = 0; }
    function pos(i) {
      if (!groupe) { var a = TAU * (i + 0.5) / n + Math.PI / 2; return [0.85 * Math.cos(a), 0.85 * Math.sin(a), 0, 0]; }
      var g = i < 4 ? -0.62 : 0.62, b = Math.PI / 4 + (i % 4) * Math.PI / 2; return [g + 0.15 * Math.cos(b), 0.15 * Math.sin(b), Math.cos(b), Math.sin(b)];
    }
    function dessiner() {
      T.effacer(S); var g = S.ctx, c = [C.bleu, C.rose, C.vert, C.ocre, C.violet];
      L[k].forEach(function (p, j) {
        var a = pos(p[0]), b = pos(p[1]), q = groupe ? 0.75 : 0.15, u = Math.abs(S.px(1) - S.px(0));
        g.strokeStyle = groupe ? C.bleu : c[j % 5]; g.lineWidth = 2.8; g.beginPath(); g.moveTo(S.px(a[0]), S.py(a[1]));
        if (groupe) { var A = [a[0] + q * a[2], a[1] + q * a[3]], B = [b[0] + q * b[2], b[1] + q * b[3]]; g.bezierCurveTo(S.px(A[0]), S.py(A[1]), S.px(B[0]), S.py(B[1]), S.px(b[0]), S.py(b[1])); }
        else g.quadraticCurveTo(S.px((a[0] + b[0]) * q), S.py((a[1] + b[1]) * q), S.px(b[0]), S.py(b[1]));
        g.stroke();
      });
      if (groupe) [-0.62, 0.62].forEach(function (x) { for (var i = 0; i < 4; i++) { var b = Math.PI / 4 + i * Math.PI / 2; T.trait(S, x, 0, x + 0.15 * Math.cos(b), 0.15 * Math.sin(b), C.bleu, 2.8); } T.rond(S, x, 0, 8, C.rouge, '#fff'); });
      else for (var i = 0; i < n; i++) { var p = pos(i); T.rond(S, p[0], p[1], 7, C.encre, '#fff'); }
      var t = '';
      if (groupe) { var m = L[k].filter(function (p) { return (p[0] < 4) !== (p[1] < 4); }).length; t = m === 0 ? ' : deux « huit » du vide, séparés (9 câblages sur 105)' : m === 2 ? ' : deux boucles et deux lignes communes (72 câblages sur 105)' : ' : quatre lignes communes (24 câblages sur 105)'; }
      info.innerHTML = 'Câblage <b>' + (k + 1) + '</b> sur <b>' + L.length + '</b>' + t + '.';
    }
    var b1 = T.boutons(ctl);
    T.choix(b1, [[4, '4 champs'], [6, '6 champs'], [8, '8 champs'], ['v', 'Deux vertex <span class="sym"><i>φ</i>⁴</span>']], 4, function (v) { groupe = v === 'v'; n = groupe ? 8 : v; init(); dessiner(); });
    var b2 = T.boutons(ctl); D.bouton(b2, 'Suivant', function () { k = (k + 1) % L.length; dessiner(); });
    init(); T.animer(host, function (dt) { acc += dt; if (acc > (groupe ? 1.6 : n === 8 ? 0.45 : 1)) { acc = 0; k = (k + 1) % L.length; dessiner(); } }, b2);
    dessiner(); T.suivre(S, dessiner);
  }

  function Diffusion(host) {
    var E = 3, mu = 0.6, mode = 't', P = [], M = 1, cdf = [], d = T.duo(host);
    var A = T.cadre(d[0], 1, [-1, 1, -1, 1], 'Particules diffusées depuis une cible centrale.', 320), B = T.cadre(d[1], 1, [-18, 188, -0.16, 1.12], 'Section efficace différentielle en fonction de l\'angle.', 320);
    T.etq(B, 'angle <span class="sym"><i>θ</i></span>', 186, -0.09, 'e', C.doux); T.etq(B, '<span class="sym">d<i>σ</i>/dΩ</span>', -14, 1.05, 's', C.rose); T.etq(B, '90°', 90, -0.09, 'c', C.doux);
    var info = T.infos(host, 'Section efficace totale (unité arbitraire) : <b>0,000</b>. Cherchez <span class="sym"><i>E</i> = <i>μ</i></span>.'), ctl = T.commandes(host);
    function m2(th) {
      var p2 = E * E / 4 - 1, c = Math.cos(th), t = -2 * p2 * (1 - c), u = -2 * p2 * (1 + c), s = E * E, re = 1 / (t - mu * mu), im = 0;
      if (mode === 'u') re += 1 / (u - mu * mu);
      if (mode === 's') { var a = s - mu * mu, g = 0.08 * mu, q = a * a + g * g; re += a / q; im = -g / q; }
      return re * re + im * im;
    }
    function calc() {
      var i, s = 0; M = 0; cdf = [0]; var th0 = 0.06;
      for (i = 0; i <= 180; i++) { var v = m2(Math.max(th0, i * Math.PI / 180)); if (v > M) M = v; s += v * Math.sin(i * Math.PI / 180); cdf.push(s); }
      var tot = s * TAU * Math.PI / 180 / (E * E); cdf = cdf.map(function (x) { return x / s; }); P = [];
      info.innerHTML = 'Section efficace totale (unité arbitraire) : <b>' + nf(tot, tot < 1 ? 3 : 1) + '</b>.' + (mode === 's' ? (Math.abs(E - mu) < 0.12 ? ' <b style="color:' + C.rose + '">Résonance&nbsp;!</b>' : mu > 2.05 ? ' Cherchez <span class="sym"><i>E</i> = <i>μ</i></span>.' : '') : '');
    }
    function tirer() { var r = Math.random(), i = 0; while (i < 180 && cdf[i + 1] < r) i++; return i * Math.PI / 180 * (Math.random() < 0.5 ? 1 : -1); }
    function dessiner() {
      T.effacer(A); T.trait(A, -1, 0, -0.06, 0, C.ocre, 1.4, [5, 4]); T.rond(A, 0, 0, 6, C.rouge, '#fff');
      P.forEach(function (q) { if (q[1] < 0) T.rond(A, q[1], q[2], 2.4, C.ocre); else T.rond(A, q[1] * Math.cos(q[0]), q[1] * Math.sin(q[0]), 2.4, C.bleu); });
      T.effacer(B); T.trait(B, 0, 0, 185, 0, C.gris, 1); T.trait(B, 0, 0, 0, 1.08, C.gris, 1); T.trait(B, 90, 0, 90, 0.02, C.gris, 1);
      T.trace(B, function (a) { return m2(Math.max(0.0, a * Math.PI / 180)) / Math.max(M, m2(0)); }, 0, 180, 180, C.rose, 2.6);
    }
    var bt = T.boutons(ctl); T.choix(bt, [['t', 'Discernables : <span class="sym"><i>t</i></span>'], ['u', 'Identiques : <span class="sym"><i>t</i> + <i>u</i></span>'], ['s', 'Antipsion : <span class="sym"><i>t</i> + <i>s</i></span>']], 't', function (v) { mode = v; calc(); dessiner(); });
    D.slider(ctl, 'énergie <span class="sym"><i>E</i></span> (en <span class="sym"><i>m</i></span>)', 2.1, 8, 0.05, E, function (v) { return nf(v, 2); }, function (v) { E = v; calc(); dessiner(); });
    D.slider(ctl, 'masse du phion <span class="sym"><i>μ</i></span> (en <span class="sym"><i>m</i></span>)', 0.1, 7, 0.1, mu, function (v) { return nf(v, 1); }, function (v) { mu = v; calc(); dessiner(); });
    var b2 = T.boutons(ctl); calc();
    T.animer(host, function (dt) { for (var i = 0; i < 2; i++) if (P.length < 420) P.push([tirer(), -1 - Math.random() * 0.05, (Math.random() - 0.5) * 0.02]); P.forEach(function (q) { q[1] += 0.9 * dt; }); P = P.filter(function (q) { return q[1] < 1.4; }); dessiner(); }, b2);
    dessiner(); T.suivre([A, B], dessiner);
  }
  function sym(h) { return '<span class="sym">' + h + '</span>'; }
  function courbeS(S, P, coul, ep) { T.courbe(S, P.map(function (p) { return p[0]; }), P.map(function (p) { return p[1]; }), coul, ep); }
  /* segment orienté, avec une pointe pleine en chemin (f = position de la pointe) */
  function ligne(S, a, b, coul, f, ep) {
    T.trait(S, a[0], a[1], b[0], b[1], coul, ep || 3);
    var g = S.ctx, x = S.px(a[0] + f * (b[0] - a[0])), y = S.py(a[1] + f * (b[1] - a[1])), t = Math.atan2(S.py(b[1]) - S.py(a[1]), S.px(b[0]) - S.px(a[0])), k = Math.cos(t), q = Math.sin(t), s = 9;
    g.fillStyle = coul; g.beginPath(); g.moveTo(x + s * k, y + s * q); g.lineTo(x - 0.7 * s * k - 0.7 * s * q, y - 0.7 * s * q + 0.7 * s * k); g.lineTo(x - 0.7 * s * k + 0.7 * s * q, y - 0.7 * s * q - 0.7 * s * k); g.closePath(); g.fill();
  }

  /* une ligne brisée à deux vertex que l'on déplace : selon l'ordre des dates, particule frappée deux fois, ou paire */
  function DeuxVertex(host) {
    var P0 = [2.6, 0], P1 = [7.6, 10], A = [3.7, 7], B = [6.3, 3], t = 0, pris = null, but = null;
    var S = T.cadre(host, 0.92, [-0.4, 10.4, -0.5, 10.5], 'Une ligne brisée à deux vertex A et B, parcourue par une barre du présent.', 440);
    T.etq(S, 'temps', 0.25, 10.1, 's', C.doux);
    var eA = T.etq(S, '<b><i>A</i></b>', 0, 0, 'c', C.encre), eB = T.etq(S, '<b><i>B</i></b>', 0, 0, 'c', C.encre), eP = T.etq(S, 'présent', 10.3, 0, 'e', C.doux);
    var pas = [0, 1, 2].map(function (i) { return T.etq(S, '<b style="color:#fff">' + (i === 1 ? '−' : '+') + '</b>', 0, 0, 'c'); });
    var recit = T.infos(host, '<i>B</i> précède <i>A</i>&nbsp;: une paire naît en <i>B</i>, puis l\'antiparticule et la particule du début s\'annihilent en <i>A</i>.');
    var compte = T.infos(host, 'Au présent&nbsp;: 2 particules et 1 antiparticule. Charge&nbsp;: 2 − 1 = <b>1</b>.'), ctl = T.commandes(host), bt = T.boutons(ctl);
    function en(a, b, y) { var u = (y - a[1]) / (b[1] - a[1]); return a[0] + u * (b[0] - a[0]); }
    function dessiner() {
      T.effacer(S); var anti = B[1] < A[1], m = anti ? C.rose : C.bleu, X = [null, null, null];
      T.fleche(S, 0, 0, 0, 10.3, C.gris, 1.4, 8);
      T.trait(S, 0, t, 10.3, t, C.gris, 1.4, [5, 4]); eP.pose(10.3, t + 0.34);
      T.trait(S, A[0], A[1], A[0] - 1.3, A[1], C.ocre, 2.6, [3, 4]); T.trait(S, B[0], B[1], B[0] + 1.3, B[1], C.ocre, 2.6, [3, 4]);
      ligne(S, P0, A, C.bleu, 0.5); ligne(S, A, B, m, 0.5); ligne(S, B, P1, C.bleu, 0.5);
      [A, B].forEach(function (p) { T.rond(S, p[0], p[1], 8, C.encre, '#fff'); });
      eA.pose(A[0], A[1] + 0.75); eB.pose(B[0], B[1] - 0.75);
      if (t < A[1]) X[0] = en(P0, A, t); if (t > B[1]) X[2] = en(B, P1, t); if ((t - A[1]) * (t - B[1]) < 0) X[1] = en(A, B, t);
      var np = 0, na = 0;
      X.forEach(function (x, i) { pas[i].voir(x !== null); if (x === null) return; var a = i === 1 && anti; if (a) na++; else np++; T.rond(S, x, t, 10, a ? C.rose : C.bleu, '#fff'); pas[i].texte('<b style="color:#fff">' + (a ? '−' : '+') + '</b>'); pas[i].pose(x, t); });
      recit.innerHTML = anti ? '<i>B</i> précède <i>A</i>&nbsp;: une paire naît en <i>B</i>, puis l\'antiparticule et la particule du début s\'annihilent en <i>A</i>.' : '<i>A</i> précède <i>B</i>&nbsp;: une seule particule, heurtée en <i>A</i>, puis en <i>B</i>.';
      compte.innerHTML = 'Au présent&nbsp;: ' + np + ' particule' + (np > 1 ? 's' : '') + (na ? ' et 1 antiparticule. Charge&nbsp;: ' + np + ' − 1 = <b>1</b>.' : '. Charge&nbsp;: <b>1</b>.');
    }
    D.bouton(bt, 'Échanger les dates', function () { but = [B[1], A[1]]; if (Math.abs(but[0] - but[1]) < 1.5) but = A[1] > B[1] ? [3, 7] : [7, 3]; an.marche(true); });
    var an = T.animer(host, function (dt) {
      if (pris) return;
      if (but) { var k = 1 - Math.exp(-3.2 * dt); A[1] += k * (but[0] - A[1]); B[1] += k * (but[1] - B[1]); if (Math.abs(A[1] - but[0]) + Math.abs(B[1] - but[1]) < 0.04) { A[1] = but[0]; B[1] = but[1]; but = null; } }
      t += 1.5 * dt; if (t > 10) t = 0; dessiner();
    }, bt);
    T.glisser(S, function (x, y) {
      var a = Math.hypot(x - A[0], y - A[1]), b = Math.hypot(x - B[0], y - B[1]); but = null;
      pris = Math.min(a, b) < 1.3 ? (a < b ? A : B) : 't'; if (pris === 't') { t = D.clamp(y, 0, 10); dessiner(); }
    }, function (x, y) { if (pris === 't') t = D.clamp(y, 0, 10); else { pris[0] = D.clamp(x, 1.5, 8.8); pris[1] = D.clamp(y, 1, 9); } dessiner(); }, function () { pris = null; });
    S.cv.addEventListener('touchstart', function (e) { if (pris === A || pris === B) e.preventDefault(); }, { passive: false });   // au doigt, déplacer un vertex ne fait pas défiler la page
    dessiner(); T.suivre(S, dessiner);
  }

  /* le même dessin à deux vertex, lu dans trois directions du temps : canaux t, u, s */
  function Canaux(host) {
    var th = 0, x = 0, bth = 0, bx = 0;
    var S = T.cadre(host, 0.86, [-3.6, 3.6, -3.1, 3.1], 'Deux particules échangent un phion ; la feuille peut tourner.', 430);
    T.etq(S, 'temps', -3.28, 2.9, 's', C.doux); var ef = T.etq(S, 'phion', 0, 0, 'c', '#8A4B00');
    var E = [0, 1, 2, 3].map(function () { return T.etq(S, '', 0, 0, 'c'); });
    var info = T.infos(host, 'Entrent&nbsp;: un psion et un antipsion. Sortent&nbsp;: un psion et un antipsion.<br>C\'est le canal <b><i>u</i></b>&nbsp;: le même échange, les deux sorties permutées.');
    var ctl = T.commandes(host), b1 = T.boutons(ctl);
    function rot(p) { var c = Math.cos(th), s = Math.sin(th); return [c * p[0] + s * p[1], -s * p[0] + c * p[1]]; }
    function dessiner() {
      T.effacer(S); T.fleche(S, -3.5, -2.9, -3.5, 2.95, C.gris, 1.4, 8);
      var h = 1.85, y = rot([-0.95, 0]), w = rot([0.95, 0]), q = 2 * x - 1, bg = rot([-1.75, -h]), bd = rot([1.75, -h]), hy = rot([1.75 * q, h]), hw = rot([-1.75 * q, h]);
      T.trait(S, y[0], y[1], w[0], w[1], C.ocre, 3.2);
      function jambe(a, b, bout, i, f) {
        var monte = b[1] >= a[1], ps = monte ? 'psion' : 'antipsion', c = monte ? C.bleu : C.rose; ligne(S, a, b, c, f);
        var L = Math.hypot(bout[0], bout[1]); E[i].pose(D.clamp(bout[0] * (L + 0.3) / L, -2.75, 2.75), bout[1] + (bout[1] > 0 ? 0.3 : -0.3)); E[i].texte(ps); E[i].e.style.color = c;
        return [ps, bout[1] < 0];
      }
      var L = [jambe(bg, y, bg, 0, 0.5), jambe(bd, w, bd, 1, 0.5)];
      if (x > 0.02) { L.push(jambe(w, hw, hw, 3, 0.72)); var g = S.ctx, u = [(y[0] + hy[0]) / 2, (y[1] + hy[1]) / 2]; if (x > 0.5) { g.globalCompositeOperation = 'destination-out'; var c0 = -y[0] / (hy[0] - y[0]); T.trait(S, y[0] + (c0 - 0.1) * (hy[0] - y[0]), y[1] + (c0 - 0.1) * (hy[1] - y[1]), y[0] + (c0 + 0.1) * (hy[0] - y[0]), y[1] + (c0 + 0.1) * (hy[1] - y[1]), '#000', 12); g.globalCompositeOperation = 'source-over'; } L.push(jambe(y, hy, hy, 2, 0.72)); }
      else L.push(jambe(y, hy, hy, 2, 0.5), jambe(w, hw, hw, 3, 0.5));
      [y, w].forEach(function (p) { T.rond(S, p[0], p[1], 7, C.encre, '#fff'); });
      var n = rot([0, -0.34]), v = Math.sin(th); ef.pose(n[0] - 0.3 * v, n[1]);
      function liste(b) { var l = L.filter(function (q) { return q[1] === b; }).map(function (q) { return q[0]; }); return l[0] === l[1] ? 'deux ' + l[0] + 's' : 'un psion et un antipsion'; }
      var k = L[0][0] !== L[1][0] || L[2][0] !== L[3][0] ? 's' : x > 0.5 ? 'u' : 't';
      info.innerHTML = 'Entrent&nbsp;: ' + liste(true) + '. Sortent&nbsp;: ' + liste(false) + '.<br>' + { t: 'C\'est le canal <b><i>t</i></b>&nbsp;: chacun garde son chemin, le phion passe de l\'un à l\'autre.', u: 'C\'est le canal <b><i>u</i></b>&nbsp;: le même échange, les deux sorties permutées.', s: 'C\'est le canal <b><i>s</i></b>&nbsp;: la paire s\'annihile en un phion, qui redonne une paire.' }[k];
    }
    T.choix(b1, [['t', 'Canal <i>t</i>'], ['s', 'Un quart de tour&nbsp;: canal <i>s</i>'], ['u', 'Sorties échangées&nbsp;: canal <i>u</i>']].map(function (q) { return [q[0], q[1].replace(/&nbsp;/g, '\u00a0')]; }), 't', function (v) { bth = v === 's' ? Math.PI / 2 : 0; bx = v === 'u' ? 1 : 0; });
    T.animer(host, function (dt) {
      if (th === bth && x === bx) return;
      function vers(a, b, v) { return Math.abs(b - a) < v ? b : a + (b > a ? v : -v); }
      // on défait d'abord l'échange ou la rotation en cours, puis on fait l'autre
      if (bth && x > 0) x = vers(x, 0, 1.6 * dt); else if (bx && th > 0) th = vers(th, 0, 1.3 * dt); else { th = vers(th, bth, 0.9 * dt); x = vers(x, bx, 1.1 * dt); }
      dessiner();
    }, null, true);
    dessiner(); T.suivre(S, dessiner);
  }

  /* facteurs de symétrie : on parcourt toutes les dispositions qui redonnent le même dessin */
  function Symetrie(host) {
    var N = 28;
    function droite(a, b, h) { var o = [], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); for (var i = 0; i <= N; i++) { var u = i / N, k = 4 * u * (1 - u) * (h || 0); o.push([a[0] + u * dx - k * dy / L, a[1] + u * dy + k * dx / L]); } return o; }
    function boucle(c, ang, L) { var o = [], a = ang * Math.PI / 180, r = 1.6 * L, w = 0.62; for (var i = 0; i <= N; i++) { var u = i / N, B1 = 3 * u * (1 - u) * (1 - u), B2 = 3 * u * u * (1 - u); o.push([c[0] + r * (B1 * Math.cos(a - w) + B2 * Math.cos(a + w)), c[1] + r * (B1 * Math.sin(a - w) + B2 * Math.sin(a + w))]); } return o; }
    /* ext : lignes externes ; lig : morceaux mobiles ; gen : échanges élémentaires, { ligne: [place, retournée] } */
    var DG = [
      { ext: [[[0, -1.1], [0, 0]], [[0, 0], [0, 1.1]]], v: [[0, 0]], lig: [boucle([0, 0], 0, 1)], gen: [{ 0: [0, 1] }], D: 2, t: 'la boucle peut se retourner' },
      { ext: [[[0, -1.1], [0, -0.5]], [[0, 0.5], [0, 1.1]]], v: [[0, -0.5], [0, 0.5]], lig: [boucle([0, -0.5], 0, 0.85), boucle([0, 0.5], 0, 0.85), droite([0, -0.5], [0, 0.5])], gen: [{ 0: [0, 1] }, { 1: [1, 1] }], D: 4, t: 'chaque boucle peut se retourner, 2 × 2' },
      { ext: [], v: [[0, 0]], lig: [boucle([0, 0], 90, 0.95), boucle([0, 0], -90, 0.95)], gen: [{ 0: [0, 1] }, { 1: [1, 1] }, { 0: [1, 0], 1: [0, 0] }], D: 8, t: 'deux boucles à retourner, 2 × 2, puis à échanger, × 2' },
      { ext: [[[0, -1.1], [0, -0.55]], [[0, 0.55], [0, 1.1]]], v: [[0, -0.55], [0, 0.55]], lig: [droite([0, -0.55], [0, 0.55], 0.6), droite([0, -0.55], [0, 0.55]), droite([0, -0.55], [0, 0.55], -0.6)], gen: [{ 0: [1, 0], 1: [0, 0] }, { 1: [2, 0], 2: [1, 0] }], D: 6, t: 'trois lignes à permuter, 3 × 2 × 1' },
      { ext: [[[-0.75, -1.1], [-0.75, 0]], [[-0.75, 0], [-0.75, 1.1]]], v: [[-0.75, 0], [0.2, 0]], lig: [droite([-0.75, 0], [0.2, 0], 0.33), droite([-0.75, 0], [0.2, 0], -0.33), boucle([0.2, 0], 0, 0.85)], gen: [{ 0: [1, 0], 1: [0, 0] }, { 2: [2, 1] }], D: 4, t: 'deux lignes à échanger et une boucle à retourner, 2 × 2' },
      { ext: [[[-0.5, -1.15], [0, -0.75]], [[0.5, -1.15], [0, -0.75]], [[0, 0.75], [-0.5, 1.15]], [[0, 0.75], [0.5, 1.15]]], v: [[0, -0.75], [0, 0], [0, 0.75]], lig: [droite([0, -0.75], [0, 0], 0.3), droite([0, -0.75], [0, 0], -0.3), droite([0, 0], [0, 0.75], 0.3), droite([0, 0], [0, 0.75], -0.3)], gen: [{ 0: [1, 0], 1: [0, 0] }, { 2: [3, 0], 3: [2, 0] }], D: 4, t: 'dans chaque anneau, deux lignes à échanger, 2 × 2' },
      { ext: [[[-0.6, -1.15], [-0.2, -0.65]], [[0.2, -1.15], [-0.2, -0.65]], [[-0.2, 0.65], [-0.6, 1.15]], [[-0.2, 0.65], [0.2, 1.15]]], v: [[-0.2, -0.65], [-0.2, 0.65], [0.3, 0]], lig: [droite([-0.2, -0.65], [-0.2, 0.65], 0.42), droite([-0.2, -0.65], [0.3, 0], -0.14), droite([0.3, 0], [-0.2, 0.65], -0.14), boucle([0.3, 0], 0, 0.75)], gen: [{ 3: [3, 1] }], D: 2, t: 'la boucle peut se retourner, mais les deux côtés sont différents' },
      { ext: [[[-0.4, -1.15], [0, -0.65]], [[0.4, -1.15], [0, -0.65]], [[0, 0.65], [-0.4, 1.15]], [[0, 0.65], [0.4, 1.15]]], v: [[0, -0.65], [0, 0.65], [-0.45, 0], [0.45, 0]], lig: [droite([0, -0.65], [-0.45, 0], 0.13), droite([-0.45, 0], [0, 0.65], 0.13), boucle([-0.45, 0], 180, 0.72), droite([0, -0.65], [0.45, 0], -0.13), droite([0.45, 0], [0, 0.65], -0.13), boucle([0.45, 0], 0, 0.72)], gen: [{ 2: [2, 1] }, { 5: [5, 1] }, { 0: [3, 0], 1: [4, 0], 2: [5, 1], 3: [0, 0], 4: [1, 0], 5: [2, 1] }], D: 8, t: 'deux boucles à retourner, 2 × 2, et les deux côtés à échanger, × 2' },
      { ext: [[[-0.5, -1.15], [0, -0.65]], [[0.5, -1.15], [0, -0.65]], [[-0.55, 0.45], [-0.85, 1.1]], [[0.55, 0.45], [0.85, 1.1]]], v: [[0, -0.65], [-0.55, 0.45], [0.55, 0.45]], lig: [droite([0, -0.65], [-0.55, 0.45]), droite([0, -0.65], [0.55, 0.45]), droite([-0.55, 0.45], [0.55, 0.45], 0.3), droite([-0.55, 0.45], [0.55, 0.45], -0.3)], gen: [{ 2: [3, 0], 3: [2, 0] }], D: 2, t: 'seules les deux lignes du haut s\'échangent' }
    ];
    var COL = [[C.bleu, '#5FA8D3'], [C.rose, '#E08BB3'], [C.vert, '#6CC3B8'], [C.ocre, '#E9B868'], [C.violet, '#B3A1DB'], [C.encre, '#9AA8BC']];
    function dispositions(d) {       // toutes les dispositions, rangées pour que deux voisines ne diffèrent que d'un échange
      var n = d.lig.length, id = d.lig.map(function (_, i) { return [i, 0]; }), G = d.gen.map(function (g) { return id.map(function (p, i) { return g[i] || p; }); }), tout = {}, liste = [id], i;
      function cle(e) { return e.join('|'); } function suit(e, g) { return e.map(function (p) { var q = g[p[0]]; return [q[0], p[1] ^ q[1]]; }); }
      tout[cle(id)] = 1; for (i = 0; i < liste.length; i++) G.forEach(function (g) { var f = suit(liste[i], g); if (!tout[cle(f)]) { tout[cle(f)] = 1; liste.push(f); } });
      var vu = {}, ch = [id]; vu[cle(id)] = 1;
      (function va() { if (ch.length === liste.length) return true; for (var j = 0; j < G.length; j++) { var f = suit(ch[ch.length - 1], G[j]); if (vu[cle(f)]) continue; vu[cle(f)] = 1; ch.push(f); if (va()) return true; ch.pop(); delete vu[cle(f)]; } return false; })();
      return n && ch.length === liste.length ? ch : liste;
    }
    DG.forEach(function (d) { d.el = dispositions(d); });
    /* vignettes : elles servent de boutons et gardent la réponse une fois trouvée */
    var gal = D.el('div'); gal.style.cssText = 'display:flex;flex-wrap:wrap;justify-content:center;gap:.4em;max-width:31rem;margin:0 auto .6em'; host.appendChild(gal);
    function svg(d) {
      function p(l) { return l.map(function (q) { return (50 + 38 * q[0]).toFixed(1) + ',' + (50 - 38 * q[1]).toFixed(1); }).join(' '); }
      function t(l, c) { return '<polyline points="' + p(l) + '" fill="none" stroke="' + c + '" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>'; }
      return '<svg viewBox="0 0 100 100" aria-hidden="true" style="display:block;width:100%;max-width:84px;margin:0 auto">' + d.ext.map(function (l) { return t(l, C.bleu); }).join('') + d.lig.map(function (l) { return t(l, C.vert); }).join('') + d.v.map(function (v) { return '<circle cx="' + (50 + 38 * v[0]) + '" cy="' + (50 - 38 * v[1]) + '" r="4.6" fill="#334155" stroke="#fff" stroke-width="1.3"/>'; }).join('') + '</svg>';
    }
    var cur = 0, k = 0, u = 1, pause = 0, marche = false, fini = false;
    var BT = DG.map(function (d, i) {
      var b = D.el('button', '', svg(d) + '<span>' + sym('<i>D</i>') + ' = <b>?</b></span>'); b.type = 'button'; b.setAttribute('aria-label', 'Diagramme ' + 'abcdefghi'.charAt(i));
      b.style.cssText = 'font:inherit;flex:0 0 5.4rem;box-sizing:border-box;font-size:.9em;line-height:1.3;color:#334155;background:none;border:1.5px solid transparent;border-radius:14px;padding:.3em .2em .35em;cursor:pointer'; gal.appendChild(b);
      b.addEventListener('click', function () { cur = i; k = 0; u = 1; marche = fini = false; maj(); }); return b;
    });
    var S = T.cadre(host, 0.78, [-1.75, 1.75, -1.3, 1.3], 'Le diagramme choisi, avec ses morceaux en couleurs.', 340);
    var info = T.infos(host, ['<b><i>D</i> = 8</b>&nbsp;: deux boucles à retourner, 2 × 2, et les deux côtés à échanger, × 2.', '<b><i>D</i> = 4</b>&nbsp;: deux lignes à échanger et une boucle à retourner, 2 × 2.']), ctl = T.commandes(host), b1 = T.boutons(ctl);
    D.bouton(b1, 'Faire compter', function () { k = 0; u = 1; pause = 0.5; marche = true; fini = false; maj(); });
    D.bouton(b1, 'Tout révéler', function () { DG.forEach(function (d, i) { reponse(i); }); });
    function reponse(i) { BT[i].querySelector('b').textContent = DG[i].D; }
    function place(d, e, j) { var P = d.lig[e[j][0]]; return e[j][1] ? P.slice().reverse() : P; }
    function dessiner() {
      var d = DG[cur], e1 = d.el[k % d.el.length], e0 = d.el[(k + d.el.length - 1) % d.el.length], s = u * u * (3 - 2 * u); T.effacer(S);
      d.ext.forEach(function (l) { T.trait(S, l[0][0], l[0][1], l[1][0], l[1][1], C.gris, 3); });
      d.lig.forEach(function (_, j) {
        var a = place(d, e0, j), b = place(d, e1, j), P = b.map(function (q, i) { return [a[i][0] + s * (q[0] - a[i][0]), a[i][1] + s * (q[1] - a[i][1])]; }), m = N / 2;
        courbeS(S, P.slice(0, m + 1), COL[j][0], 4); courbeS(S, P.slice(m), COL[j][1], 4);
      });
      d.v.forEach(function (v) { T.rond(S, v[0], v[1], 7, C.encre, '#fff'); });
    }
    function maj() {
      BT.forEach(function (b, i) { var o = i === cur; b.setAttribute('aria-pressed', o); b.style.borderColor = o ? '#004D80' : 'transparent'; b.style.background = o ? '#EEF4FA' : 'none'; });
      info.innerHTML = fini ? '<b><i>D</i> = ' + DG[cur].D + '</b>&nbsp;: ' + DG[cur].t + '.' : marche ? 'Disposition <b>' + (k % DG[cur].el.length + 1) + '</b>' : 'Combien de dispositions redonnent ce dessin&nbsp;?'; dessiner();
    }
    T.animer(host, function (dt) {
      if (!marche) return;
      if (u < 1) { u = Math.min(1, u + 1.5 * dt); if (u >= 1) { pause = 0.45; if (k === DG[cur].el.length) { k = 0; marche = false; fini = true; reponse(cur); maj(); return; } } dessiner(); return; }
      pause -= dt; if (pause <= 0) { k++; u = 0; if (k < DG[cur].el.length) maj(); }
    }, null, true);
    maj(); T.suivre(S, dessiner);
  }
  T.poser({ 'tq-manege': Manege, 'tq-wick': Wick, 'tq-deuxvertex': DeuxVertex, 'tq-symetrie': Symetrie, 'tq-canaux': Canaux, 'tq-diffusion': Diffusion });
})();
