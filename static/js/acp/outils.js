/* Analyse en composantes principales (maths/stat/acp) : socle commun, window.ACP.
   - calcul : ACP.calculer(colonnes) fait l'ACP de variables centrées réduites ; ACP.hasard(colonnes) la refait après
     avoir mélangé chaque colonne (niveau que le hasard seul ne dépasse qu'une fois sur vingt) ;
   - dessin : ACP.carte (départements, avec une loupe sur Paris), ACP.plan (nuage de points et de flèches étiquetés),
     ACP.barres (liste de barres de part et d'autre de zéro), ACP.eboulis (inertie par composante, sert de menu).
   Données dans static/acp/. À charger après dynsys.js et tqc/commun.js ; styles dans acp.css. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC;
  if (!D || !T) return;
  var el = D.el, NS = 'http://www.w3.org/2000/svg';
  var RACINE = document.currentScript.src.replace(/js\/acp\/.*$/, '');
  var MOINS = '#004D80', PLUS = '#970E53', NUL = '#F1EFEA';

  /* ------------------------------------------------------------------ calcul */
  /* valeurs et vecteurs propres d'une matrice symétrique n × n (méthode de Jacobi), par ordre décroissant */
  function propres(A, n) {
    var V = new Float64Array(n * n), i, j, k, p, q, tour, tr = 0;
    for (i = 0; i < n; i++) { V[i * n + i] = 1; tr += A[i * n + i]; }
    for (tour = 0; tour < 40; tour++) {
      var hors = 0; for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) hors += A[i * n + j] * A[i * n + j];
      if (hors < 1e-18 * tr * tr) break;
      var seuil = tour < 3 ? 0.2 * Math.sqrt(2 * hors) / n : 0;
      for (p = 0; p < n - 1; p++) for (q = p + 1; q < n; q++) {
        var a = A[p * n + q]; if (Math.abs(a) <= seuil || a === 0) continue;
        var t = (A[q * n + q] - A[p * n + p]) / (2 * a); t = (t >= 0 ? 1 : -1) / (Math.abs(t) + Math.sqrt(t * t + 1));
        var c = 1 / Math.sqrt(t * t + 1), s = t * c, x, y;
        for (k = 0; k < n; k++) { x = A[k * n + p]; y = A[k * n + q]; A[k * n + p] = c * x - s * y; A[k * n + q] = s * x + c * y; }
        for (k = 0; k < n; k++) { x = A[p * n + k]; y = A[q * n + k]; A[p * n + k] = c * x - s * y; A[q * n + k] = s * x + c * y; }
        for (k = 0; k < n; k++) { x = V[p * n + k]; y = V[q * n + k]; V[p * n + k] = c * x - s * y; V[q * n + k] = s * x + c * y; }
      }
    }
    var o = []; for (i = 0; i < n; i++) o.push(i);
    o.sort(function (a, b) { return A[b * n + b] - A[a * n + a]; });
    return { l: o.map(function (i) { return Math.max(0, A[i * n + i]); }), v: o.map(function (i) { return V.subarray(i * n, i * n + n); }) };
  }
  function reduire(col, centrerSeul) {
    var n = 0, m = 0, e = 0, i, N = col.length, z = new Float64Array(N);
    for (i = 0; i < N; i++) if (col[i] !== null) { n++; m += col[i]; }
    m /= n || 1; for (i = 0; i < N; i++) if (col[i] !== null) e += (col[i] - m) * (col[i] - m);
    e = Math.sqrt(e / (n || 1)); if (e > 1e-12 * (Math.abs(m) + 1)) for (i = 0; i < N; i++) z[i] = col[i] === null ? 0 : (col[i] - m) / (centrerSeul ? 1 : e);
    return { z: z, m: m, e: e };
  }
  function gram(Z, n, p) {      // matrice la plus petite : p × p entre variables, ou n × n entre individus
    var d = Math.min(n, p), G = new Float64Array(d * d), i, j, k, s, z;
    if (p <= n) { for (i = 0; i < p; i++) for (j = i; j < p; j++) { s = 0; for (k = 0; k < n; k++) s += Z[i][k] * Z[j][k]; G[i * d + j] = G[j * d + i] = s / n; } }
    else {
      for (k = 0; k < p; k++) { z = Z[k]; for (i = 0; i < n; i++) { s = z[i]; for (j = i; j < n; j++) G[i * d + j] += s * z[j]; } }
      for (i = 0; i < n; i++) for (j = i; j < n; j++) G[j * d + i] = G[i * d + j] = G[i * d + j] / n;
    }
    return G;
  }
  /* colonnes : p tableaux de n nombres (null = donnée absente). Renvoie r (part d'inertie), s[k][i] (scores), v[k][j] (charges) */
  function calculer(cols, K, centrerSeul) {
    var p = cols.length, n = cols[0].length, R = cols.map(function (c) { return reduire(c, centrerSeul); }), Z = R.map(function (r) { return r.z; });
    var E = propres(gram(Z, n, p), Math.min(n, p)), tot = E.l.reduce(function (a, b) { return a + b; }, 0) || 1;
    K = Math.min(K || 10, E.l.filter(function (l) { return l > 1e-9 * tot; }).length);
    var s = [], v = [], k, i, j, x, c;
    for (k = 0; k < K; k++) {
      var e = E.v[k], f;
      if (p <= n) { v.push(Float64Array.from(e)); f = new Float64Array(n); for (j = 0; j < p; j++) { c = e[j]; x = Z[j]; for (i = 0; i < n; i++) f[i] += c * x[i]; } s.push(f); }
      else { var u = Math.sqrt(E.l[k] * n); f = new Float64Array(n); for (i = 0; i < n; i++) f[i] = e[i] * u; s.push(f); f = new Float64Array(p); for (j = 0; j < p; j++) { c = 0; x = Z[j]; for (i = 0; i < n; i++) c += x[i] * e[i]; f[j] = c / u; } v.push(f); }
    }
    return { n: n, p: p, K: K, l: E.l.slice(), r: E.l.map(function (l) { return l / tot; }), s: s, v: v, Z: Z, m: R.map(function (r) { return r.m; }), e: R.map(function (r) { return r.e; }) };
  }
  function retourner(A, k) { var i; for (i = 0; i < A.n; i++) A.s[k][i] *= -1; for (i = 0; i < A.p; i++) A.v[k][i] *= -1; }
  function hasard(cols, fois) {
    var h = [], h2 = [], f, i, j, c, x;
    for (f = 0; f < fois; f++) {
      var m = cols.map(function (c0) { c = c0.slice(); for (i = c.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); x = c[i]; c[i] = c[j]; c[j] = x; } return reduire(c).z; });
      var l = propres(gram(m, cols[0].length, cols.length), Math.min(cols.length, cols[0].length)).l, t = l.reduce(function (a, b) { return a + b; }, 0);
      l.slice(0, 12).forEach(function (y, k) { y /= t; h[k] = (h[k] || 0) + y / fois; h2[k] = (h2[k] || 0) + y * y / fois; });
    }
    return h.map(function (m, k) { return m + 1.645 * Math.sqrt(Math.max(0, h2[k] - m * m)); });      // seuil à 5 %
  }
  function correlation(a, b) { var x = reduire(a).z, y = reduire(b).z, s = 0, i; for (i = 0; i < x.length; i++) s += x[i] * y[i]; return s / x.length; }

  /* ------------------------------------------------------------------ données, nombres, couleurs */
  var memoire = {};
  function charger(f, texte) {
    if (!memoire[f]) { memoire[f] = fetch(RACINE + 'acp/' + f).then(function (r) { if (!r.ok) throw new Error(f + ' : ' + r.status); return texte ? r.text() : r.json(); }); memoire[f].catch(function () { delete memoire[f]; }); }
    return memoire[f];
  }
  function nb(x, d) {
    if (x === null || x === undefined || isNaN(x)) return '?';
    if (d === undefined) { var a = Math.abs(x); d = a >= 1000 ? 0 : a >= 100 ? 0 : a >= 10 ? 1 : a >= 0.1 || a === 0 ? 2 : 3; }
    var s = Math.abs(x).toFixed(d).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d)(?=,|$))/g, '\u202f');
    return (x < 0 && /[1-9]/.test(s) ? '−' : '') + s;
  }
  function hex(c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }
  function melange(a, b, t) { a = hex(a); b = hex(b); return 'rgb(' + a.map(function (x, i) { return Math.round(x + (b[i] - x) * t); }).join(',') + ')'; }
  function teinte(t) { return melange(NUL, t < 0 ? MOINS : PLUS, Math.pow(Math.min(1, Math.abs(t)), 0.75)); }
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  /* appelle f une seule fois, quand le conteneur approche de l'écran */
  function approche(host, f) {
    if (!window.IntersectionObserver) return f();
    var o = new IntersectionObserver(function (e) { if (e.some(function (x) { return x.isIntersecting; })) { o.disconnect(); f(); } }, { rootMargin: '900px' });
    o.observe(host);
  }

  /* ------------------------------------------------------------------ carte des départements */
  function s(tag, a, dans) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); if (dans) dans.appendChild(e); return e; }
  var numero = 0;
  /* carte(host, geo) ; survol(code | null) et clic(code) sont à remplir par l'appelant */
  function carte(host, geo) {
    var o = { survol: null, clic: null }, id = 'acp-loupe-' + (++numero);
    var g = s('svg', { viewBox: '-6 -6 ' + (geo.l + 12) + ' 1012', 'class': 'acp-carte-svg', role: 'img' }, host), P = {};
    function chemins(dans) { geo.dep.forEach(function (d) { var e = s('path', { d: d.d, 'data-c': d.c }, dans); (P[d.c] = P[d.c] || []).push(e); }); }
    var gr = s('g', { 'class': 'acp-dep' }, g); chemins(gr);
    var df = s('defs', {}, g), cp = s('clipPath', { id: id }, df); s('circle', { cx: 128, cy: 812, r: 118 }, cp);
    s('path', { d: 'M513 246L176 704', 'class': 'acp-rayon' }, g);
    var l = s('g', { 'clip-path': 'url(#' + id + ')' }, g); s('circle', { cx: 128, cy: 812, r: 118, fill: '#fff' }, l);
    var z = s('g', { transform: 'translate(128 812) scale(5.6) translate(-520.5 -235)', 'class': 'acp-dep acp-dep-l' }, l); chemins(z);
    s('circle', { cx: 128, cy: 812, r: 118, 'class': 'acp-bord' }, g);
    var c0 = null;
    function code(e) { return e.target.getAttribute && e.target.getAttribute('data-c'); }
    g.addEventListener('pointermove', function (e) { var c = code(e); if (c !== c0) { c0 = c; if (o.survol) o.survol(c); } });
    g.addEventListener('pointerleave', function () { c0 = null; if (o.survol) o.survol(null); });
    g.addEventListener('click', function (e) { var c = code(e); if (c && o.clic) o.clic(c); });
    o.colorier = function (f) { for (var c in P) { var k = f(c); P[c].forEach(function (e) { e.style.fill = k || '#E2E8F0'; }); } };
    o.choisir = function (c) { for (var d in P) P[d].forEach(function (e) { e.classList.toggle('acp-choisi', !!c && c.indexOf(d) >= 0); }); if (c) c.forEach(function (d) { (P[d] || []).forEach(function (e) { e.parentNode.appendChild(e); }); }); };
    o.titre = function (t) { g.setAttribute('aria-label', t); };
    return o;
  }

  /* ------------------------------------------------------------------ barres autour de zéro
     lignes : [{ n: nom, v: valeur, id, c: couleur facultative, sep: ligne de séparation }] */
  function barres(host, lignes, opt) {
    opt = opt || {}; host.textContent = '';
    var m = opt.max || Math.max.apply(null, lignes.map(function (l) { return Math.abs(l.v || 0); })) || 1;
    lignes.forEach(function (l) {
      if (l.sep) { host.appendChild(el('div', 'acp-sep', l.sep)); return; }
      var b = el(opt.clic ? 'button' : 'div', 'acp-l'), n = el('span', 'acp-n'), z = el('span', 'acp-b'), i = el('i'), w = 50 * Math.min(1, Math.abs(l.v) / m);
      n.textContent = l.n; if (opt.positif) { w *= 2; z.style.background = '#E8EEF3'; } i.style.left = (opt.positif ? 0 : l.v < 0 ? 50 - w : 50) + '%'; i.style.width = w + '%'; i.style.background = l.c || (l.v < 0 ? MOINS : PLUS); z.appendChild(i);
      b.appendChild(n); b.appendChild(z); b.appendChild(el('span', 'acp-v', nb(l.v, opt.dec === undefined ? 2 : opt.dec)));
      if (opt.clic) { b.type = 'button'; b.title = 'Voir la carte : ' + l.n; b.setAttribute('aria-pressed', opt.actif === l.id); b.addEventListener('click', function () { opt.clic(l.id); }); }
      host.appendChild(b);
    });
  }

  /* ------------------------------------------------------------------ éboulis : une barre par composante, qui sert de menu */
  function eboulis(host, K, clic) {
    var nav = el('div', 'acp-nav'), av = el('button', 'acp-fl', '‹'), z = el('div', 'acp-ebl'), ap = el('button', 'acp-fl', '›'), B = [], k0 = 0, N = 0;
    av.type = ap.type = 'button'; av.setAttribute('aria-label', 'Composante précédente'); ap.setAttribute('aria-label', 'Composante suivante');
    nav.appendChild(av); nav.appendChild(z); nav.appendChild(ap); host.appendChild(nav);
    av.addEventListener('click', function () { clic((k0 + N - 1) % N); }); ap.addEventListener('click', function () { clic((k0 + 1) % N); });
    for (var k = 0; k < K; k++) (function (k) {
      var b = el('button', 'acp-eb', '<span class="acp-pc"></span><span class="acp-tour"><i></i><u></u></span><span class="acp-num">' + (k + 1) + '</span>'); b.type = 'button';
      b.addEventListener('click', function () { clic(k); }); z.appendChild(b); B.push(b);
    })(k);
    return {
      poser: function (r) { N = Math.min(K, r.length); B.forEach(function (b, k) { b.style.display = k < N ? '' : 'none'; if (k < N) { b.querySelector('i').style.height = (100 * r[k] / r[0]) + '%'; b.querySelector('u').style.display = 'none'; b.querySelector('.acp-pc').textContent = nb(100 * r[k], r[k] < 0.0995 ? 1 : 0) + '\u202f%'; b.setAttribute('aria-label', 'Composante ' + (k + 1) + ' : ' + nb(100 * r[k], 1) + ' % de l\'inertie'); } }); },
      hasard: function (h, r) { B.forEach(function (b, k) { if (k < N && h[k]) { var u = b.querySelector('u'); u.style.display = ''; u.style.bottom = Math.min(100, 100 * h[k] / r[0]) + '%';  } }); },
      choisir: function (k) { k0 = k; B.forEach(function (b, i) { b.setAttribute('aria-pressed', i === k); }); }
    };
  }

  /* ------------------------------------------------------------------ plan : points et flèches étiquetés, zoom et déplacement
     poser({ pts: [{ x, y, t, c, r, g }], fl: [{ x, y, t, c }], ax: [nom x, nom y], u: demi-étendue, cercle }) */
  function plan(host, opt) {
    opt = opt || {};
    var S = T.cadre(host, opt.aspect || 0.72, [-1, 1, -0.72, 0.72], opt.aria || 'Plan de deux composantes', opt.max), d = { pts: [], fl: [], ax: ['', ''], u: 1 }, c = [0, 0], z = 1, vu = null, o = { survol: null };
    var f = '600 12.5px system-ui, sans-serif';
    function cadrer() { var a = S.H / S.W, h = d.u / z, w = a < 1 ? h / a : h; if (a >= 1) h = w * a; S.r = [c[0] - w, c[0] + w, c[1] - h, c[1] + h]; }
    function dessin() {
      cadrer(); T.effacer(S); var g = S.ctx, W = S.W, H = S.H, pris = [], i, q;
      T.trait(S, S.r[0], 0, S.r[1], 0, '#94A3B8', 1); T.trait(S, 0, S.r[2], 0, S.r[3], '#94A3B8', 1);
      if (d.cercle) { g.beginPath(); g.arc(S.px(0), S.py(0), S.px(1) - S.px(0), 0, D.TAU); g.strokeStyle = '#CBD5E1'; g.lineWidth = 1; g.setLineDash([4, 4]); g.stroke(); g.setLineDash([]); }
      g.font = f; g.textBaseline = 'middle';
      function libre(b) { return b[0] > 1 && b[1] > 1 && b[2] < W - 1 && b[3] < H - 1 && !pris.some(function (p) { return b[0] < p[2] && b[2] > p[0] && b[1] < p[3] && b[3] > p[1]; }); }
      function ecrire(t, X, Y, coul, dx, dy, force) {
        var w = g.measureText(t).width, essais = [[X + dx, Y + dy], [X - w - dx, Y + dy], [X - w / 2, Y - 12], [X - w / 2, Y + 13]], e, b;
        if (dx < 0) essais = [[X - w + dx, Y + dy], [X - dx, Y + dy], essais[2], essais[3]];
        for (e = 0; e < 4; e++) { b = [essais[e][0], essais[e][1] - 7, essais[e][0] + w, essais[e][1] + 7]; if (libre(b)) break; b = null; }
        if (!b) { if (!force) return false; b = [Math.max(2, Math.min(W - w - 2, essais[0][0])), Math.max(8, Math.min(H - 8, Y)) - 7]; b.push(b[0] + w, b[1] + 14); }
        pris.push(b); g.lineWidth = 3; g.lineJoin = 'round'; g.strokeStyle = 'rgba(255,255,255,.92)'; g.strokeText(t, b[0], b[1] + 7); g.fillStyle = coul; g.fillText(t, b[0], b[1] + 7); return true;
      }
      g.fillStyle = '#64748B'; q = g.measureText(d.ax[0]).width; g.fillText(d.ax[0], W - q - 4, Math.max(10, Math.min(H - 10, S.py(0) + 12))); pris.push([W - q - 6, S.py(0) + 4, W, S.py(0) + 20]);
      g.fillText(d.ax[1], Math.max(4, Math.min(W - 100, S.px(0) + 6)), 10); pris.push([S.px(0) + 4, 2, S.px(0) + 8 + g.measureText(d.ax[1]).width, 18]);
      d.pts.forEach(function (p) { var X = S.px(p.x), Y = S.py(p.y); if (X < -5 || Y < -5 || X > W + 5 || Y > H + 5) return; T.rond(S, p.x, p.y, p.r || 4, p.c || '#94A3B8', p.b); });
      d.fl.forEach(function (p) { T.fleche(S, 0, 0, p.x, p.y, p.c || PLUS, p.e || 2.2, 9); });
      if (vu) { T.rond(S, vu.x, vu.y, (vu.r || 4) + 3, vu.c || '#334155', '#fff'); ecrire(vu.t, S.px(vu.x), S.py(vu.y), '#0F172A', 9, 0, true); }
      d.fl.slice().sort(function (a, b) { return (a.mou ? 1 : 0) - (b.mou ? 1 : 0); }).forEach(function (p) { if (p !== vu) ecrire(p.t, S.px(p.x), S.py(p.y), p.c || PLUS, p.x < 0 ? -5 : 5, p.y < 0 ? 7 : -7, !p.mou); });
      if (!d.muet) for (i = 0; i < d.pts.length; i++) { q = d.pts[i]; if (q === vu || !q.t) continue; var X = S.px(q.x), Y = S.py(q.y); if (X > 0 && Y > 0 && X < W && Y < H) ecrire(q.t, X, Y, q.ct || q.c || '#475569', 7, 0); }
    }
    T.suivre(S, dessin);
    function proche(e) { var r = S.cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, m = null, b = 400; d.pts.concat(d.fl).forEach(function (p) { var h = Math.pow(S.px(p.x) - x, 2) + Math.pow(S.py(p.y) - y, 2); if (h < b) { b = h; m = p; } }); return m; }
    var tenu = null;
    S.cv.addEventListener('pointerdown', function (e) { if (z > 1) { tenu = [e.clientX, e.clientY, c[0], c[1]]; S.cv.setPointerCapture(e.pointerId); } var p = proche(e); if (p !== vu) { vu = p; dessin(); if (o.survol) o.survol(p); } });
    S.cv.addEventListener('pointermove', function (e) {
      if (tenu) { c = [tenu[2] - (e.clientX - tenu[0]) / S.W * (S.r[1] - S.r[0]), tenu[3] + (e.clientY - tenu[1]) / S.H * (S.r[3] - S.r[2])]; borner(); dessin(); return; }
      var p = proche(e); if (p !== vu) { vu = p; dessin(); if (o.survol) o.survol(p); }
    });
    ['pointerup', 'pointercancel'].forEach(function (n) { S.cv.addEventListener(n, function () { tenu = null; }); });
    function borner() { [0, 1].forEach(function (i) { c[i] = D.clamp(c[i], -d.u, d.u); }); }
    function zoomer(f) { z = D.clamp(z * f, 1, 14); if (z === 1) c = [0, 0]; S.cv.style.touchAction = z > 1 ? 'none' : ''; S.cv.style.cursor = z > 1 ? 'grab' : ''; dessin(); }
    if (opt.zoom) { var p = T.boutons(host); D.bouton(p, '＋ Agrandir', function () { zoomer(1.7); }); D.bouton(p, '－ Réduire', function () { zoomer(1 / 1.7); }); D.bouton(p, 'Tout voir', function () { zoomer(0); }); }
    o.poser = function (n) { d = Object.assign({ pts: [], fl: [], ax: ['', ''], u: 1 }, n); vu = null; dessin(); };
    o.montrer = function (p) { vu = p; c = [p.x, p.y]; if (z < 4) z = 4; zoomer(1); };
    o.dessin = dessin; o.S = S;
    return o;
  }

  window.ACP = { propres: propres, calculer: calculer, retourner: retourner, hasard: hasard, correlation: correlation, reduire: reduire, charger: charger, nb: nb, teinte: teinte, melange: melange, norm: norm, approche: approche,
    carte: carte, barres: barres, eboulis: eboulis, plan: plan, MOINS: MOINS, PLUS: PLUS, NUL: NUL };
})();
