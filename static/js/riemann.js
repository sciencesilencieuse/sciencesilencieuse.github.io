/* L'hypothèse de Riemann : bibliothèque commune (window.RZ) et les huit figures de la page.
   Conteneurs : #rz1 (crible d'Euler), #rz2 (prolongement de 1/(1 − z)), #rz3 (fonction Γ), #rz4 (ζ sur la droite réelle),
   #rz5 (carte de ζ), #rz6 (ζ sur la droite critique), #rz8 (π(x) et li(x)), #rz7 (reconstruction de l'escalier).
   Le texte des figures est en HTML, posé en pourcentages sur le dessin. */
window.RZ = (function () {
  var NS = 'http://www.w3.org/2000/svg';
  function $(id) { return document.getElementById(id); }
  function el(tag, at, parent) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (parent) parent.appendChild(e); return e; }
  function put(e, at) { for (var k in at) e.setAttribute(k, typeof at[k] === 'number' ? at[k].toFixed(2) : at[k]); }
  function pt(svg, ev) { var p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); }
  function drag(svg, handle, onmove) {
    handle.style.touchAction = 'none'; handle.style.cursor = 'grab';
    handle.addEventListener('pointerdown', function (ev) {
      ev.preventDefault(); handle.style.cursor = 'grabbing';
      function mv(e) { onmove(pt(svg, e)); e.preventDefault(); }
      function up() { handle.style.cursor = 'grab'; document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up); }
      document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
      onmove(pt(svg, ev));
    });
  }
  function fmt(x, d) { if (!isFinite(x)) return x > 0 ? '+∞' : '−∞'; var s = (d === undefined ? 2 : d); return x.toFixed(s).replace('.', ',').replace('-', '−'); }
  function cfmt(re, im, d) { d = d === undefined ? 3 : d; return fmt(re, d) + (im < 0 ? ' − ' : ' + ') + fmt(Math.abs(im), d) + ' i'; }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // une figure : un cadre en position relative qui contient le svg (les traits) et les étiquettes HTML
  function stage(host, vb, label, maxW, first, flex) {
    var st = document.createElement('div'), svg = el('svg', { viewBox: vb, role: 'img', 'aria-label': label });
    st.className = 'rz-stage'; st.style.maxWidth = maxW + 'px'; if (flex) st.style.flex = flex;
    st.appendChild(svg);
    if (first) host.insertBefore(st, host.firstChild); else host.appendChild(st);
    return svg;
  }
  function fig(id, W, H, label) { return stage($(id), '0 0 ' + W + ' ' + H, label, W, true); }
  // texte : un <text> invisible dans le svg porte la position et le contenu ; une étiquette HTML le suit
  function conv(h) {
    return String(h).replace(/<tspan([^>]*)>/g, function (m, a) {
      var st = '', f = /fill=["']([^"']+)["']/.exec(a), fs = /font-style=["']([^"']+)["']/.exec(a);
      if (f) st += 'color:' + f[1] + ';'; if (fs) st += 'font-style:' + fs[1] + ';';
      return '<span style="' + st + '">';
    }).replace(/<\/tspan>/g, '</span>');
  }
  var LABS = [], suivis = [];
  function maj(L) {
    var t = L.t, sp = L.sp;
    if (!t.isConnected) { if (sp.parentNode) sp.parentNode.removeChild(sp); return false; }
    var vb = L.svg.viewBox.baseVal, x = parseFloat(t.getAttribute('x')) || 0, y = (parseFloat(t.getAttribute('y')) || 0) - 0.33 * L.sz;
    var anc = t.getAttribute('text-anchor'), h = t.innerHTML, vis = t.getAttribute('visibility') !== 'hidden' && h !== '';
    var key = x + '|' + y + '|' + anc + '|' + t.getAttribute('fill') + '|' + vis + '|' + h;
    if (key === L.key) return true;
    L.key = key;
    sp.style.left = (100 * (x - vb.x) / vb.width).toFixed(2) + '%'; sp.style.top = (100 * (y - vb.y) / vb.height).toFixed(2) + '%';
    sp.style.transform = anc === 'middle' ? 'translate(-50%,-50%)' : anc === 'end' ? 'translate(-100%,-50%)' : 'translate(0,-50%)';
    sp.style.color = t.getAttribute('fill'); sp.style.display = vis ? '' : 'none';
    sp.innerHTML = conv(h);
    return true;
  }
  function suivre(svg) {
    if (suivis.indexOf(svg) >= 0) return;
    suivis.push(svg);
    var att = false;
    new MutationObserver(function () {
      if (att) return; att = true;
      requestAnimationFrame(function () { att = false; LABS = LABS.filter(function (L) { return L.svg !== svg || maj(L); }); });
    }).observe(svg, { subtree: true, attributes: true, childList: true, characterData: true });
  }
  function txt(parent, x, y, s, o) {
    o = o || {};
    var svg = parent.ownerSVGElement || parent, sz = o.size || 13;
    var t = el('text', { x: x, y: y, fill: o.fill || '#334155', 'text-anchor': o.anchor || 'start' }, parent);
    t.style.display = 'none'; t.innerHTML = s;
    var sp = document.createElement('span'); sp.className = 'sch-l rz-l';
    sp.style.fontSize = sz <= 11 ? '0.8em' : sz <= 13 ? '0.9em' : '1em';
    if (o.italic) sp.style.fontStyle = 'italic'; if (o.bold) sp.style.fontWeight = 'bold';
    svg.parentNode.appendChild(sp);
    var L = { t: t, sp: sp, svg: svg, sz: sz, key: '' };
    LABS.push(L); suivre(svg); maj(L);
    return t;
  }
  function when(node, cb) {
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { cb(e[0].isIntersecting); }, { threshold: 0.25 }).observe(node);
    else cb(true);
  }
  var ICO_PAUSE = '<svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><rect x="2" y="1.5" width="2.8" height="9" rx="0.8"/><rect x="7.2" y="1.5" width="2.8" height="9" rx="0.8"/></svg>';
  var ICO_PLAY = '<svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M3 1.6 L10.4 6 L3 10.4 Z"/></svg>';
  // bouton lecture/pause ; step(dt) est appelé tant que la lecture est active et que la figure est visible
  function player(btn, node, step, startOn) {
    var run = !!startOn && !reduce, vis = false, raf = null, last = null;
    function lab() { btn.innerHTML = run ? ICO_PAUSE + '<span>Pause</span>' : ICO_PLAY + '<span>Animer</span>'; }
    function loop(ts) { raf = null; if (!run || !vis) { last = null; return; } if (last !== null) step(Math.min(0.1, (ts - last) / 1000)); last = ts; raf = requestAnimationFrame(loop); }
    function kick() { if (!raf && run && vis) raf = requestAnimationFrame(loop); }
    btn.addEventListener('click', function () { run = !run; last = null; lab(); kick(); });
    when(node, function (v) { vis = v; last = null; kick(); });
    lab();
    return { stop: function () { run = false; lab(); }, start: function () { run = true; last = null; lab(); kick(); } };
  }
  // ---- ζ de Riemann par Euler-Maclaurin (valable pour tout s ≠ 1) ----
  var BN = [1 / 6, -1 / 30, 1 / 42, -1 / 30, 5 / 66, -691 / 2730, 7 / 6, -3617 / 510, 43867 / 798, -174611 / 330];
  var FACT = [1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880, 3628800, 39916800, 479001600, 6227020800, 87178291200, 1307674368000, 20922789888000, 355687428096000, 6402373705728000, 121645100408832000, 2432902008176640000];
  function zetaEM(sr, si) {
    var N = Math.max(14, Math.ceil(Math.abs(si) / 2 + 12 + Math.abs(Math.min(0, sr)) / 2)), re = 0, im = 0, n, l, a, c, sn;
    for (n = 1; n < N; n++) { l = Math.log(n); a = Math.exp(-sr * l); c = Math.cos(si * l); sn = Math.sin(si * l); re += a * c; im -= a * sn; }
    var lN = Math.log(N), aN = Math.exp(-sr * lN), cN = Math.cos(si * lN), sN = Math.sin(si * lN);   // N^{-s} = aN (cN - i sN)
    var pr = aN * cN, pi_ = -aN * sN;                                                                // N^{-s}
    re += 0.5 * pr; im += 0.5 * pi_;
    // N^{1-s}/(s-1)
    var qr = N * pr, qi = N * pi_, dr = sr - 1, di = si, dd = dr * dr + di * di;
    re += (qr * dr + qi * di) / dd; im += (qi * dr - qr * di) / dd;
    // termes de Bernoulli : B_2k/(2k)! * s(s+1)...(s+2k-2) * N^{-s-2k+1}
    var tr = sr, ti = si, Nk = 1 / N, k, m, nr, ni;
    for (k = 1; k <= 10; k++) {
      if (k > 1) { for (m = 2 * k - 3; m <= 2 * k - 2; m++) { nr = tr * (sr + m) - ti * si; ni = tr * si + ti * (sr + m); tr = nr; ti = ni; } Nk /= N * N; }
      var f = BN[k - 1] / FACT[2 * k] * Nk;
      re += f * (tr * pr - ti * pi_); im += f * (tr * pi_ + ti * pr);
    }
    return [re, im];
  }
  // Γ complexe (Lanczos), pour Re z >= 0,5
  function cgamma(zr, zi) {
    zr -= 1; var xr = GC[0], xi = 0, i, d, tr = zr + 7.5;
    for (i = 1; i < 9; i++) { d = (zr + i) * (zr + i) + zi * zi; xr += GC[i] * (zr + i) / d; xi -= GC[i] * zi / d; }
    var lr = Math.log(Math.hypot(tr, zi)), li = Math.atan2(zi, tr);                 // ln t
    var er = (zr + 0.5) * lr - zi * li - tr, ei = (zr + 0.5) * li + zi * lr - zi;     // (z+1/2) ln t - t
    var m = Math.sqrt(2 * Math.PI) * Math.exp(er), cr = m * Math.cos(ei), ci = m * Math.sin(ei);
    return [cr * xr - ci * xi, cr * xi + ci * xr];
  }
  // ζ(s) pour tout s ≠ 1 : Euler-Maclaurin à droite, équation fonctionnelle pour Re s < −0,5
  function zeta(sr, si) {
    if (sr >= -0.5) return zetaEM(sr, si);
    var z1 = zetaEM(1 - sr, -si), g = cgamma(1 - sr, -si);
    var m = Math.exp(sr * Math.LN2 + (sr - 1) * Math.log(Math.PI)), ph = si * (Math.LN2 + Math.log(Math.PI)), fr = m * Math.cos(ph), fi = m * Math.sin(ph);
    var a = Math.PI * sr / 2, b = Math.PI * si / 2, sr_ = Math.sin(a) * Math.cosh(b), si_ = Math.cos(a) * Math.sinh(b);
    var pr = fr * sr_ - fi * si_, pi = fr * si_ + fi * sr_;
    var qr = pr * g[0] - pi * g[1], qi = pr * g[1] + pi * g[0];
    return [qr * z1[0] - qi * z1[1], qr * z1[1] + qi * z1[0]];
  }
  function zr(x) { return zeta(x, 0)[0]; }
  // Γ réel (Lanczos)
  var GC = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  function gamma(x) {
    if (x < 0.5) return Math.PI / (Math.sin(Math.PI * x) * gamma(1 - x));
    x -= 1; var a = GC[0], t = x + 7.5, i; for (i = 1; i < 9; i++) a += GC[i] / (x + i);
    return Math.sqrt(2 * Math.PI) * Math.pow(t, x + 0.5) * Math.exp(-t) * a;
  }
  // premiers et zéros
  function sieve(n) { var s = new Uint8Array(n + 1), p = [], i, j; for (i = 2; i <= n; i++) { if (!s[i]) { p.push(i); for (j = i * i; j <= n; j += i) s[j] = 1; } } return p; }
  var ZEROS = [14.134725, 21.022040, 25.010858, 30.424876, 32.935062, 37.586178, 40.918719, 43.327073, 48.005151, 49.773832, 52.970321, 56.446248, 59.347044, 60.831779, 65.112544, 67.079811, 69.546402, 72.067158, 75.704691, 77.144840, 79.337375, 82.910381, 84.735493, 87.425275, 88.809111, 92.491899, 94.651344, 95.870634, 98.831194, 101.317851, 103.725538, 105.446623, 107.168611, 111.029536, 111.874659, 114.320221, 116.226680, 118.790783, 121.370125, 122.946829, 124.256819, 127.516684, 129.578704, 131.087689, 133.497737, 134.756510, 138.116042, 139.736209, 141.123707, 143.111846, 146.000982, 147.422765, 150.053520, 150.925258, 153.024694, 156.112909, 157.597592, 158.849988, 161.188964, 163.030710, 165.537069, 167.184440, 169.094515, 169.911976, 173.411537, 174.754192, 176.441434, 178.377408, 179.916484, 182.207078, 184.874468, 185.598784, 187.228923, 189.416159, 192.026656, 193.079727, 195.265397, 196.876482, 198.015310];
  return { $: $, el: el, put: put, pt: pt, drag: drag, fmt: fmt, cfmt: cfmt, clamp: clamp, fig: fig, stage: stage, conv: conv, txt: txt, when: when, player: player, reduce: reduce, zeta: zeta, zr: zr, gamma: gamma, sieve: sieve, ZEROS: ZEROS };
})();

(function () {
  var R = window.RZ, box = R.$('rz1'); if (!box) return;
  var host = R.$('rz1-figs');
  var svg = R.stage(host, '0 0 300 300', "Le crible d'Euler : on barre dans la grille des entiers de 1 à 64 les multiples des premiers nombres premiers, 2, puis 3, puis 5, et ainsi de suite.", 300, false, '1 1 260px');
  var svgP = R.stage(host, '318 18 282 244', "Le produit des facteurs (1 − p^(−s))^(−1) pour les k premiers nombres premiers se rapproche de la valeur de la série ζ(s).", 282, false, '1 1 260px');
  var P = R.sieve(200), K = 25, CELL = 34, GX = 14, GY = 14;
  var PAL = ['#f6dfb8', '#cfe1ef', '#f2d0e0', '#cde7e3'], i, n;
  var spf = []; for (n = 1; n <= 64; n++) { var f = 0; if (n > 1) { f = 0; while (n % P[f]) f++; } spf[n] = n === 1 ? -1 : f; }
  var cells = [], labs = [];
  for (n = 1; n <= 64; n++) {
    var cx = GX + ((n - 1) % 8) * CELL, cy = GY + Math.floor((n - 1) / 8) * CELL;
    cells[n] = R.el('rect', { x: cx + 1.5, y: cy + 1.5, width: CELL - 3, height: CELL - 3, rx: 5, fill: '#fff', stroke: '#006C65', 'stroke-width': 1.2 }, svg);
    labs[n] = R.txt(svg, cx + CELL / 2, cy + CELL / 2 + 4.5, String(n), { size: 13, anchor: 'middle' });
  }
  // zone de tracé
  var X0 = 345, X1 = 585, Y0 = 52, Y1 = 232;
  R.el('line', { x1: X0, y1: Y1, x2: X1 + 4, y2: Y1, stroke: '#94a3b8' }, svgP); R.el('line', { x1: X0, y1: Y1, x2: X0, y2: Y0 - 6, stroke: '#94a3b8' }, svgP);
  R.txt(svgP, X0, Y0 - 16, "produit de <tspan font-style='italic'>k</tspan> facteurs", { size: 12, fill: '#64748b', italic: true });
  R.txt(svgP, X1 + 4, Y1 - 10, "<tspan font-style='italic'>k</tspan>", { size: 12, anchor: 'end', fill: '#64748b' });
  [0, 5, 10, 15, 20, 25].forEach(function (k) { var x = X0 + k * (X1 - X0) / K; R.el('line', { x1: x, y1: Y1, x2: x, y2: Y1 + 4, stroke: '#94a3b8' }, svgP); R.txt(svgP, x, Y1 + 15, String(k), { size: 11, anchor: 'middle', fill: '#64748b' }); });
  var zline = R.el('line', { x1: X0, x2: X1, stroke: '#970E53', 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }, svgP);
  var zlab = R.txt(svgP, X1, 0, '', { size: 12.5, anchor: 'end', fill: '#970E53' });
  var curve = R.el('path', { fill: 'none', stroke: '#004D80', 'stroke-width': 2 }, svgP), dots = R.el('g', {}, svgP);
  var mark = R.el('circle', { r: 5, fill: '#004D80', stroke: '#fff', 'stroke-width': 1.5 }, svgP);
  var s = 2, k = 0;
  function prod(s, m) { var v = 1, j; for (j = 0; j < m; j++) v /= 1 - Math.pow(P[j], -s); return v; }
  function draw() {
    var z = R.zr(s), ymax = z * 1.06, d = '', j;
    function Y(v) { return Y1 - (v - 1) / (ymax - 1) * (Y1 - Y0); }
    function X(m) { return X0 + m * (X1 - X0) / K; }
    for (j = 0; j <= K; j++) d += (j ? 'L' : 'M') + X(j).toFixed(1) + ',' + Y(prod(s, j)).toFixed(1);
    curve.setAttribute('d', d);
    R.put(zline, { y1: Y(z), y2: Y(z) }); R.put(zlab, { y: Y(z) - 6 }); zlab.innerHTML = "<tspan font-style='italic'>ζ</tspan>(<tspan font-style='italic'>s</tspan>) = " + R.fmt(z, 3);
    dots.innerHTML = ''; for (j = 0; j <= K; j++) R.el('circle', { cx: X(j), cy: Y(prod(s, j)), r: j === k ? 0 : 2.2, fill: '#004D80', 'fill-opacity': 0.55 }, dots);
    var pk = prod(s, k); R.put(mark, { cx: X(k), cy: Y(pk) });
    for (n = 1; n <= 64; n++) {
      var gone = spf[n] >= 0 && spf[n] < k, fresh = spf[n] >= 0 && spf[n] === k - 1;
      R.put(cells[n], { fill: gone ? (PAL[spf[n]] || '#e6eaef') : '#fff', stroke: fresh ? '#970E53' : (gone ? '#cbd5e1' : '#006C65'), 'stroke-width': fresh ? 2.2 : 1.2 });
      R.put(labs[n], { fill: gone ? '#a7b0bb' : '#1e293b' });
    }
    R.$('rz1-out').innerHTML = (k === 0 ? "Aucun premier&nbsp;: le produit vaut 1." : "Premiers utilisés&nbsp;: 2" + (k > 1 ? ', 3' : '') + (k > 2 ? ', 5' : '') + (k > 3 ? ', 7' : '') + (k > 4 ? ', …, ' + P[k - 1] : '') + '.')
      + "<br>Produit = <b>" + R.fmt(pk, 4) + "</b> (ζ(<i>s</i>) = " + R.fmt(z, 4) + ")"
      + "<br><span style='color:#006C65'>Somme restante ζ/produit = " + R.fmt(z / pk, 4) + " → 1</span>";
    R.$('rz1-sv').textContent = R.fmt(s, 2); R.$('rz1-kv').textContent = k;
    R.$('rz1-k').value = k;
  }
  var acc = 0, hold = 0;
  var pl = R.player(R.$('rz1-go'), box, function (dt) {
    if (k >= K) { hold += dt; if (hold > 1.8) { k = 0; hold = 0; acc = 0; draw(); } return; }
    acc += dt; if (acc > 0.7) { acc = 0; k++; draw(); }
  }, true);
  R.$('rz1-s').addEventListener('input', function () { s = parseFloat(this.value); draw(); });
  R.$('rz1-k').addEventListener('input', function () { k = parseInt(this.value, 10); pl.stop(); draw(); });
  draw();
})();

(function () {
  var R = window.RZ, box = R.$('rz2'); if (!box) return;
  var W = 600, H = 330, SC = 88, OX = 252, OY = 165;
  var svg = R.fig('rz2', W, H, "Le plan complexe, le pôle de la fonction 1/(1 − z) au point 1, et le disque de convergence de la série de Taylor de cette fonction autour d'un centre c : il est centré en c et son rayon est la distance de c au pôle. On peut déplacer le centre c et le point z.");
  function X(x) { return OX + SC * x; } function Y(y) { return OY - SC * y; }
  var cl = R.el('clipPath', { id: 'rz2-clip' }, R.el('defs', {}, svg)); R.el('rect', { x: 6, y: 6, width: W - 12, height: H - 12 }, cl);
  R.el('rect', { x: 6, y: 6, width: W - 12, height: H - 12, fill: '#f8fafc', stroke: '#e2e8f0' }, svg);
  var g = R.el('g', { 'clip-path': 'url(#rz2-clip)' }, svg), gr = '', a;
  for (a = -3; a <= 4; a++) gr += 'M' + X(a) + ',6V' + (H - 6);
  for (a = -2; a <= 2; a++) gr += 'M6,' + Y(a) + 'H' + (W - 6);
  R.el('path', { d: gr, stroke: '#e2e8f0', fill: 'none' }, g);
  R.el('line', { x1: 6, y1: OY, x2: W - 6, y2: OY, stroke: '#94a3b8' }, g); R.el('line', { x1: OX, y1: 6, x2: OX, y2: H - 6, stroke: '#94a3b8' }, g);
  [-2, -1, 1, 2, 3].forEach(function (v) { R.txt(g, X(v), OY + 14, String(v).replace('-', '−'), { size: 11, anchor: 'middle', fill: '#94a3b8' }); });
  R.txt(g, OX + 5, Y(1) + 4, "<tspan font-style='italic'>i</tspan>", { size: 11, fill: '#94a3b8' });
  var ghosts = R.el('g', {}, g);
  var disc = R.el('circle', { fill: '#006C65', 'fill-opacity': 0.1, stroke: '#006C65', 'stroke-width': 1.8 }, g);
  var seg = R.el('line', { stroke: '#64748b', 'stroke-dasharray': '3 3' }, g);
  var pole = R.el('g', {}, g);
  R.el('path', { d: 'M' + (X(1) - 6) + ',' + (OY - 6) + 'l12,12m0,-12l-12,12', stroke: '#970E53', 'stroke-width': 2.6 }, pole);
  R.txt(g, X(1) + 10, OY - 16, "pôle <tspan font-style='italic'>z</tspan> = 1", { size: 12, fill: '#970E53' });
  var hc = R.el('circle', { r: 16, fill: '#006C65', 'fill-opacity': 0.001 }, g), pc = R.el('circle', { r: 6.5, fill: '#006C65', stroke: '#fff', 'stroke-width': 1.6, 'pointer-events': 'none' }, g);
  var hz = R.el('circle', { r: 16, fill: '#004D80', 'fill-opacity': 0.001 }, g), pz = R.el('circle', { r: 6.5, fill: '#004D80', stroke: '#fff', 'stroke-width': 1.6, 'pointer-events': 'none' }, g);
  var lc = R.txt(g, 0, 0, "<tspan font-style='italic'>c</tspan>", { size: 15, fill: '#006C65' }), lz = R.txt(g, 0, 0, "<tspan font-style='italic'>z</tspan>", { size: 15, fill: '#004D80' });
  var c = [0, 0], z = [-1.5, 0.35], N = 30, list = [], chain = null;
  function show(v, err) { var m = Math.hypot(v[0], v[1]); return m > 1e4 ? "<b style='color:#970E53'>diverge (module > 10<sup>4</sup>)</b>" : R.cfmt(v[0], v[1], 3) + " <span style='color:#64748b'>(écart " + (err < 1e-4 ? '< 10<sup>−4</sup>' : R.fmt(err, 3)) + ")</span>"; }
  function draw() {
    var r = Math.hypot(1 - c[0], c[1]);
    R.put(disc, { cx: X(c[0]), cy: Y(c[1]), r: r * SC });
    R.put(seg, { x1: X(c[0]), y1: Y(c[1]), x2: X(z[0]), y2: Y(z[1]) });
    R.put(hc, { cx: X(c[0]), cy: Y(c[1]) }); R.put(pc, { cx: X(c[0]), cy: Y(c[1]) }); R.put(hz, { cx: X(z[0]), cy: Y(z[1]) }); R.put(pz, { cx: X(z[0]), cy: Y(z[1]) });
    R.put(lc, { x: X(c[0]) - 18, y: Y(c[1]) - 10 }); R.put(lz, { x: X(z[0]) + 9, y: Y(z[1]) - 9 });
    ghosts.innerHTML = ''; list.forEach(function (q) { R.el('circle', { cx: X(q[0]), cy: Y(q[1]), r: Math.hypot(1 - q[0], q[1]) * SC, fill: 'none', stroke: '#006C65', 'stroke-opacity': 0.35, 'stroke-dasharray': '4 3' }, ghosts); });
    // calculs
    var den = [1 - c[0], -c[1]], dd = den[0] * den[0] + den[1] * den[1];
    var qq = [((z[0] - c[0]) * den[0] + (z[1] - c[1]) * den[1]) / dd, ((z[1] - c[1]) * den[0] - (z[0] - c[0]) * den[1]) / dd];   // (z-c)/(1-c)
    var sr = 0, si = 0, pr = 1, pi = 0, j, t;
    for (j = 0; j < N; j++) { sr += pr; si += pi; t = pr * qq[0] - pi * qq[1]; pi = pr * qq[1] + pi * qq[0]; pr = t; }
    var S = [(sr * den[0] + si * den[1]) / dd, (si * den[0] - sr * den[1]) / dd];                                              // somme / (1-c)
    var S0 = [0, 0], w = [1, 0]; for (j = 0; j < N; j++) { S0[0] += w[0]; S0[1] += w[1]; t = w[0] * z[0] - w[1] * z[1]; w[1] = w[0] * z[1] + w[1] * z[0]; w[0] = t; }
    var e = [1 - z[0], -z[1]], ee = e[0] * e[0] + e[1] * e[1], ex = [e[0] / ee, -e[1] / ee];
    var d = Math.hypot(z[0] - c[0], z[1] - c[1]), ok = d < r, err = Math.hypot(S[0] - ex[0], S[1] - ex[1]);
    R.$('rz2-out').innerHTML =
      "centre <i>c</i> = " + R.cfmt(c[0], c[1], 2) + ", rayon = |1 − <i>c</i>| = " + R.fmt(r, 2) + "<br>" +
      "point <i>z</i> = " + R.cfmt(z[0], z[1], 2) + ", distance à <i>c</i> = " + R.fmt(d, 2) + " : <b style='color:" + (ok ? '#006C65' : '#970E53') + "'>" + (ok ? 'dans le disque, la série converge' : 'hors du disque, la série diverge') + "</b><br>" +
      "valeur de 1/(1 − <i>z</i>) = " + R.cfmt(ex[0], ex[1], 3) + "<br>" +
      "somme de " + N + " termes de la série en <i>c</i> = " + show(S, err) + "<br>" +
      "somme de " + N + " termes de la série en 0 (1 + <i>z</i> + <i>z</i><sup>2</sup> + …) = " + show(S0, Math.hypot(S0[0] - ex[0], S0[1] - ex[1]));
    R.$('rz2-nv').textContent = N;
  }
  R.drag(svg, hc, function (q) { if (chain) return; c = [R.clamp((q.x - OX) / SC, -2.6, 3.4), R.clamp((OY - q.y) / SC, -1.8, 1.8)]; draw(); });
  R.drag(svg, hz, function (q) { z = [R.clamp((q.x - OX) / SC, -2.6, 3.4), R.clamp((OY - q.y) / SC, -1.8, 1.8)]; draw(); });
  R.$('rz2-n').addEventListener('input', function () { N = parseInt(this.value, 10); draw(); });
  var WP = [[0, 0], [0.3, 0.7], [0.9, 1.1], [1.8, 0.9], [2.2, 0]];
  function stepChain(ts) {
    if (!chain) return;
    var dt = chain.last === null ? 0 : Math.min(0.05, (ts - chain.last) / 1000); chain.last = ts;
    var tgt = WP[chain.i + 1], dx = tgt[0] - c[0], dy = tgt[1] - c[1], dist = Math.hypot(dx, dy), v = 0.7 * dt;
    if (dist <= v) { c = [tgt[0], tgt[1]]; list.push([tgt[0], tgt[1]]); chain.i++; chain.wait = 0.5; }
    else { c = [c[0] + dx / dist * v, c[1] + dy / dist * v]; }
    draw();
    if (chain.i >= WP.length - 1) { chain = null; return; }
    requestAnimationFrame(stepChain);
  }
  R.$('rz2-ch').addEventListener('click', function () { c = [WP[0][0], WP[0][1]]; list = [[0, 0]]; chain = { i: 0, last: null }; draw(); requestAnimationFrame(stepChain); });
  R.$('rz2-rs').addEventListener('click', function () { chain = null; c = [0, 0]; z = [-1.5, 0.35]; list = []; draw(); });
  draw();
})();

(function () {
  var R = window.RZ, box = R.$('rz3'); if (!box) return;
  var W = 600, H = 300, SX = 64, OX = 300, OY = 150, SY = 13.5, YM = 10;
  var svg = R.fig('rz3', W, H, "Le graphe de la fonction Γ sur la droite réelle. Les points (n, (n − 1)!) sont ceux de la factorielle. La courbe est d'abord tracée pour x > 0 par la formule intégrale, puis prolongée pas à pas vers la gauche à l'aide de la relation Γ(x) = Γ(x + 1)/x. Elle a des pôles en 0, −1, −2, etc.");
  function X(x) { return OX + SX * x; } function Y(y) { return OY - SY * y; }
  var cl = R.el('clipPath', { id: 'rz3-clip' }, R.el('defs', {}, svg)); R.el('rect', { x: 8, y: OY - SY * YM, width: W - 16, height: 2 * SY * YM }, cl);
  var g = R.el('g', { 'clip-path': 'url(#rz3-clip)' }, svg);
  var a, gd = ''; for (a = -4; a <= 4; a++) gd += 'M' + X(a) + ',' + (OY - SY * YM) + 'V' + (OY + SY * YM);
  R.el('path', { d: gd, stroke: '#eef2f6', fill: 'none' }, g);
  for (a = 0; a >= -4; a--) R.el('line', { x1: X(a), y1: OY - SY * YM, x2: X(a), y2: OY + SY * YM, stroke: '#970E53', 'stroke-opacity': 0.35, 'stroke-dasharray': '4 4' }, g);
  R.el('line', { x1: 8, y1: OY, x2: W - 8, y2: OY, stroke: '#94a3b8' }, g);
  for (a = -4; a <= 4; a++) if (a) R.txt(g, X(a), OY + 14, String(a).replace('-', '−'), { size: 11, anchor: 'middle', fill: '#94a3b8' });
  var COL = ['#004D80', '#006C65', '#C2770B', '#970E53', '#006C65', '#C2770B', '#970E53'];
  var paths = [], j;
  for (j = 0; j <= 6; j++) {
    var lo = j === 0 ? 0 : -j, hi = j === 0 ? 4.4 : -j + 1, d = '', x, first = true;
    for (x = lo + 0.015; x < hi - 0.0149; x += 0.02) { var y = R.gamma(x); if (Math.abs(y) > 14) { first = true; continue; } d += (first ? 'M' : 'L') + X(x).toFixed(1) + ',' + Y(y).toFixed(1); first = false; }
    paths[j] = R.el('path', { d: d, fill: 'none', stroke: COL[j], 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, g);
  }
  var dots = R.el('g', {}, g), n;
  for (n = 1; n <= 5; n++) { R.el('circle', { cx: X(n), cy: Y(R.gamma(n)), r: 4.6, fill: '#004D80', stroke: '#fff', 'stroke-width': 1.4 }, dots); }
  R.txt(g, X(-4.3), Y(8.3), "Γ(<tspan font-style='italic'>n</tspan>) = (<tspan font-style='italic'>n</tspan> − 1)!", { size: 13, fill: '#004D80' });
  var mk = R.el('circle', { r: 5, fill: '#1e293b', stroke: '#fff', 'stroke-width': 1.6 }, g);
  var k = 2, x0 = -0.5;
  function draw() {
    for (j = 0; j <= 6; j++) paths[j].setAttribute('visibility', j === 0 ? (k >= 1 ? 'visible' : 'hidden') : (k >= j + 1 ? 'visible' : 'hidden'));
    var y = R.gamma(x0), show = Math.abs(y) < YM + 3 && (x0 > 0 ? k >= 1 : k >= Math.ceil(-x0) + 1);
    R.put(mk, { cx: X(x0), cy: Y(Math.max(-YM, Math.min(YM, y))), visibility: show ? 'visible' : 'hidden' });
    var out = '', m, prodStr = '', den = 1, base;
    if (x0 > 0) { out = "x > 0 : Γ(" + R.fmt(x0, 2) + ") = " + R.fmt(y, 4) + " (formule intégrale)"; }
    else {
      m = Math.ceil(-x0) + (Number.isInteger(x0) ? 1 : 0); if (m < 1) m = 1;
      base = x0 + m; for (j = 0; j < m; j++) { den *= x0 + j; prodStr += (j ? ' · ' : '') + '(' + R.fmt(x0 + j, 2) + ')'; }
      out = "Γ(" + R.fmt(x0, 2) + ") = Γ(" + R.fmt(base, 2) + ") / [" + prodStr + "] = " + R.fmt(R.gamma(base), 4) + " / " + R.fmt(den, 4) + " = <b>" + R.fmt(R.gamma(base) / den, 4) + "</b>" + (k < m + 1 ? " <span style='color:#970E53'>(point pas encore atteint par le prolongement)</span>" : '');
    }
    R.$('rz3-out').innerHTML = out; R.$('rz3-kv').textContent = k; R.$('rz3-xv').textContent = R.fmt(x0, 2);
  }
  R.$('rz3-k').addEventListener('input', function () { k = parseInt(this.value, 10); draw(); });
  R.$('rz3-x').addEventListener('input', function () { x0 = parseFloat(this.value); if (Math.abs(x0 - Math.round(x0)) < 0.004 && x0 <= 0) x0 = Math.round(x0) + 0.01; draw(); });
  var acc = 0, hold = 0;
  R.player(R.$('rz3-go'), box, function (dt) { if (k >= 6) { hold += dt; if (hold > 2) { k = 0; hold = 0; R.$('rz3-k').value = k; draw(); } return; } acc += dt; if (acc > 1.1) { acc = 0; k++; R.$('rz3-k').value = k; draw(); } }, false);
  draw();
})();

(function () {
  var R = window.RZ, box = R.$('rz4'); if (!box) return;
  var W = 600, H = 316, SX = 60, OX = 332, SY = 36, OY = 198, YMIN = -3.2, YMAX = 5.2;
  var svg = R.fig('rz4', W, H, "La fonction ζ sur la droite réelle. Pour s > 1, la somme partielle de la série (orange) se rapproche de ζ(s). Pour 0 < s < 1, c'est la série alternée divisée par 1 − 2^(1−s) (vert) qui converge vers ζ(s). Pour s < 0, ni l'une ni l'autre ne convergent, et c'est l'équation fonctionnelle qui fournit la courbe (bleue).");
  function X(x) { return OX + SX * x; } function Y(y) { return OY - SY * y; }
  var cl = R.el('clipPath', { id: 'rz4-clip' }, R.el('defs', {}, svg)); R.el('rect', { x: 8, y: Y(YMAX), width: W - 16, height: Y(YMIN) - Y(YMAX) }, cl);
  var g = R.el('g', { 'clip-path': 'url(#rz4-clip)' }, svg);
  R.el('rect', { x: X(1), y: Y(YMAX), width: X(4.45) - X(1), height: Y(YMIN) - Y(YMAX), fill: '#C2770B', 'fill-opacity': 0.08 }, g);
  R.el('rect', { x: X(0), y: Y(YMAX), width: X(1) - X(0), height: Y(YMIN) - Y(YMAX), fill: '#006C65', 'fill-opacity': 0.08 }, g);
  R.el('rect', { x: X(-5.4), y: Y(YMAX), width: X(0) - X(-5.4), height: Y(YMIN) - Y(YMAX), fill: '#970E53', 'fill-opacity': 0.05 }, g);
  var a, gd = ''; for (a = -5; a <= 4; a++) gd += 'M' + X(a) + ',' + Y(YMAX) + 'V' + Y(YMIN); for (a = -3; a <= 5; a++) gd += 'M8,' + Y(a) + 'H' + (W - 8);
  R.el('path', { d: gd, stroke: '#eef2f6', fill: 'none' }, g);
  R.el('line', { x1: 8, y1: Y(0), x2: W - 8, y2: Y(0), stroke: '#94a3b8' }, g); R.el('line', { x1: X(1), y1: Y(YMAX), x2: X(1), y2: Y(YMIN), stroke: '#970E53', 'stroke-dasharray': '4 4', 'stroke-opacity': 0.6 }, g);
  for (a = -4; a <= 4; a++) if (a) R.txt(g, X(a), Y(0) + 14, String(a).replace('-', '−'), { size: 11, anchor: 'middle', fill: '#94a3b8' });
  for (a = -3; a <= 5; a++) if (a) R.txt(g, 14, Y(a) + 4, String(a).replace('-', '−'), { size: 11, fill: '#94a3b8' });
  R.txt(svg, X(1) + 6, Y(YMAX) + 24, "pôle", { size: 12, fill: '#970E53' });
  var pT = R.el('path', { fill: 'none', stroke: '#004D80', 'stroke-width': 2.6 }, g), pS = R.el('path', { fill: 'none', stroke: '#C2770B', 'stroke-width': 2 }, g), pE = R.el('path', { fill: 'none', stroke: '#006C65', 'stroke-width': 2 }, g);
  var i;
  // courbe exacte
  (function () {
    var d = '', x, first;
    [[-5.4, 0.985], [1.015, 4.45]].forEach(function (iv) { first = true; for (x = iv[0]; x <= iv[1]; x += 0.01) { var y = R.zr(x); if (y > YMAX + 4 || y < YMIN - 4) { first = true; continue; } d += (first ? 'M' : 'L') + X(x).toFixed(1) + ',' + Y(y).toFixed(1); first = false; } });
    pT.setAttribute('d', d);
  })();
  // points remarquables
  [[2, Math.PI * Math.PI / 6], [0, -0.5], [-1, -1 / 12]].forEach(function (p) { R.el('circle', { cx: X(p[0]), cy: Y(p[1]), r: 4.2, fill: '#004D80', stroke: '#fff', 'stroke-width': 1.4 }, g); });
  [-2, -4].forEach(function (p) { R.el('circle', { cx: X(p), cy: Y(0), r: 4.6, fill: '#fff', stroke: '#004D80', 'stroke-width': 1.8 }, g); });
  R.txt(g, X(2) + 7, Y(Math.PI * Math.PI / 6) - 6, "π²/6", { size: 12, fill: '#004D80' });
  R.txt(g, X(0) - 8, Y(-0.5) + 16, "−1/2", { size: 12, fill: '#004D80', anchor: 'end' });
  R.txt(g, X(-1) + 6, Y(-1 / 12) - 10, "−1/12", { size: 12, fill: '#004D80' });
  var cur = R.el('line', { y1: Y(YMAX), y2: Y(YMIN), stroke: '#1e293b', 'stroke-width': 1.2, 'stroke-dasharray': '2 3' }, g);
  var N = 20, s0 = 0.5;
  function S(n, s) { var t = 0, j; for (j = 1; j <= n; j++) t += Math.pow(j, -s); return t; }
  function E(n, s) { var t = 0, j; for (j = 1; j <= n; j++) t += (j % 2 ? 1 : -1) * Math.pow(j, -s); return t / (1 - Math.pow(2, 1 - s)); }
  function curves() {
    var dS = '', dE = '', x, first = true, y;
    for (x = -5.4; x <= 4.45; x += 0.02) { y = S(N, x); if (y > YMAX + 3 || y < YMIN - 3) { first = true; continue; } dS += (first ? 'M' : 'L') + X(x).toFixed(1) + ',' + Y(y).toFixed(1); first = false; }
    first = true; for (x = 0.015; x <= 4.45; x += 0.02) { if (Math.abs(x - 1) < 0.02) { first = true; continue; } y = E(N, x); if (y > YMAX + 3 || y < YMIN - 3) { first = true; continue; } dE += (first ? 'M' : 'L') + X(x).toFixed(1) + ',' + Y(y).toFixed(1); first = false; }
    pS.setAttribute('d', dS); pE.setAttribute('d', dE);
  }
  function out() {
    R.put(cur, { x1: X(s0), x2: X(s0) });
    var z = R.zr(s0), sTxt = R.fmt(S(N, s0), 3), eTxt = s0 > 0 && Math.abs(s0 - 1) > 0.02 ? R.fmt(E(N, s0), 3) : '(non définie)';
    R.$('rz4-out').innerHTML = "en <i>s</i> = " + R.fmt(s0, 2) + " : <b style='color:#004D80'>ζ(<i>s</i>) = " + R.fmt(z, 4) + "</b> ; somme partielle de la série = <b style='color:#C2770B'>" + sTxt + "</b> ; série alternée / (1 − 2<sup>1−<i>s</i></sup>) = <b style='color:#006C65'>" + eTxt + "</b>";
    R.$('rz4-nv').textContent = N; R.$('rz4-sv').textContent = R.fmt(s0, 2);
  }
  R.$('rz4-n').addEventListener('input', function () { N = parseInt(this.value, 10); pl.stop(); curves(); out(); });
  R.$('rz4-s').addEventListener('input', function () { s0 = parseFloat(this.value); out(); });
  var acc = 0, hold = 0;
  var pl = R.player(R.$('rz4-go'), box, function (dt) {
    if (N >= 200) { hold += dt; if (hold > 1.5) { N = 1; hold = 0; } } else { acc += dt; var inc = Math.max(1, Math.round(N / 14)); if (acc > 0.12) { acc = 0; N = Math.min(200, N + inc); } }
    R.$('rz4-n').value = N; curves(); out();
  }, false);
  curves(); out();
})();

(function () {
  var R = window.RZ, box = R.$('rz5'); if (!box) return;
  var cv = R.$('rz5-cv'), ctx = cv.getContext('2d'), W = 600, H = 330, RS = 2, w = W / RS, h = H / RS, TMAXR = 60;
  var off = document.createElement('canvas'); off.width = w; off.height = h; var octx = off.getContext('2d'), img = octx.createImageData(w, h);
  var VOV = { cx: -1, cy: 0, sc: 40 };
  function VT(t) { return { cx: 0.5, cy: t, sc: 105 }; }
  var view = { cx: VOV.cx, cy: VOV.cy, sc: VOV.sc }, mode = 'ov', t = 14.13, zi = -1, tr = null;
  function hsl(hh, s, l) {
    var a = s * Math.min(l, 1 - l);
    function f(n) { var k = (n + hh * 12) % 12; return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }
    return [f(0) * 255, f(8) * 255, f(4) * 255];
  }
  function render() {
    var i, j, d = img.data, v = view;
    for (j = 0; j < h; j++) for (i = 0; i < w; i++) {
      var sr = v.cx + (i * RS + RS / 2 - W / 2) / v.sc, si = v.cy - (j * RS + RS / 2 - H / 2) / v.sc;
      var z = R.zeta(sr, Math.abs(si)); if (si < 0) z[1] = -z[1];
      var m = Math.hypot(z[0], z[1]), hue = (Math.atan2(z[1], z[0]) / (2 * Math.PI) + 1) % 1, l = 1 - 1 / (1 + Math.pow(m, 0.6));
      var c = hsl(hue, 1, 0.97 * l), o = 4 * (j * w + i);
      d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255;
    }
    octx.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = true; ctx.drawImage(off, 0, 0, W, H);
    overlay();
  }
  function px(x) { return W / 2 + (x - view.cx) * view.sc; } function py(y) { return H / 2 - (y - view.cy) * view.sc; }
  var stg = cv.parentNode, pool = [], used = 0;
  function label(s, x, y, col, al, sz) {
    var sp = pool[used]; sz = sz || 13;
    if (!sp) { sp = document.createElement('span'); sp.className = 'sch-l rz-puce'; stg.appendChild(sp); pool.push(sp); }
    used++; sp.style.display = '';
    sp.style.left = (100 * x / W).toFixed(2) + '%'; sp.style.top = (100 * (y - 0.33 * sz) / H).toFixed(2) + '%';
    sp.style.transform = al === 'center' ? 'translate(-50%,-50%)' : al === 'right' ? 'translate(-100%,-50%)' : 'translate(0,-50%)';
    sp.style.color = col || '#0f172a'; sp.style.fontSize = '0.8em';
    if (sp.innerHTML !== s) sp.innerHTML = s;
  }
  function finLabels() { for (var q = used; q < pool.length; q++) pool[q].style.display = 'none'; }
  function dot(x, y, r) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.2; ctx.stroke(); }
  // règle des hauteurs (à droite) : position de la fenêtre le long de l'axe imaginaire
  var RX = W - 22, RY0 = H - 18, RY1 = 22;
  function ry(tt) { return RY0 - tt * (RY0 - RY1) / TMAXR; }
  function ruler() {
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.82)'; ctx.beginPath(); ctx.moveTo(W - 46, 6); ctx.lineTo(W - 4, 6); ctx.lineTo(W - 4, H - 6); ctx.lineTo(W - 46, H - 6); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(RX, RY0); ctx.lineTo(RX, RY1); ctx.stroke();
    ctx.font = "11px Georgia,serif"; ctx.textAlign = 'right'; ctx.fillStyle = '#334155';
    [0, 20, 40, 60].forEach(function (tt) { ctx.beginPath(); ctx.moveTo(RX - 4, ry(tt)); ctx.lineTo(RX + 4, ry(tt)); ctx.stroke(); label(String(tt), RX - 7, ry(tt) + 4, '#334155', 'right', 11); });
    ctx.fillStyle = '#970E53'; R.ZEROS.forEach(function (g) { if (g <= TMAXR) { ctx.fillRect(RX + 2, ry(g) - 0.6, 6, 1.4); } });
    var half = H / (2 * view.sc), y1 = ry(Math.min(TMAXR, view.cy + half)), y2 = ry(Math.max(0, view.cy - half)), hh = Math.max(4, y2 - y1);
    ctx.fillStyle = 'rgba(0,77,128,0.28)'; ctx.strokeStyle = '#004D80'; ctx.lineWidth = 1.3; ctx.fillRect(RX - 12, y1, 24, hh); ctx.strokeRect(RX - 12, y1, 24, hh);
    label('<i>t</i>', RX, 16, '#334155', 'center', 11);
    ctx.restore();
  }
  function overlay() {
    var sc = view.sc, i;
    used = 0;
    ctx.save(); ctx.lineWidth = 1.3;
    [0, 1].forEach(function (L) { ctx.setLineDash([2, 4]); ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.beginPath(); ctx.moveTo(px(L), 0); ctx.lineTo(px(L), H); ctx.stroke(); });
    ctx.setLineDash([7, 4]); ctx.lineWidth = 1.8; ctx.strokeStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(px(0.5), 0); ctx.lineTo(px(0.5), H); ctx.stroke();
    ctx.setLineDash([]); ctx.strokeStyle = 'rgba(15,23,42,0.55)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(0, py(0)); ctx.lineTo(W, py(0)); ctx.stroke();
    var ytop = view.cy + H / (2 * sc), ybot = view.cy - H / (2 * sc);
    if (sc >= 25 && ybot < 0 && ytop > 0) {
      label('pôle', px(1) + 6, py(0) - 12, '#0f172a');
      [-2, -4, -6].forEach(function (a) { dot(px(a), py(0), 3.5); label(String(a).replace('-', '−'), px(a), py(0) + 20, '#0f172a', 'center'); });
      label('zéros « triviaux »', px(-4), py(0) - 20, '#0f172a', 'center');
      label('Re <i>s</i> = 1/2', px(0.5), 20, '#0f172a', 'center');
    }
    if (sc >= 12) {
      R.ZEROS.forEach(function (g) { var yy = py(g); if (yy > -5 && yy < H + 5) { dot(px(0.5), yy, Math.max(1.6, Math.min(3.6, sc / 30))); if (sc >= 80) label('½ + ' + R.fmt(g, 3) + ' i', px(0.5) + 12, yy + 4, '#0f172a'); } });
    }
    if (ytop < R.ZEROS[0] && sc >= 25) { label('▲ premier zéro&nbsp;: <i>t</i> = ' + R.fmt(R.ZEROS[0], 2), px(0.5) - 10, 50, '#970E53', 'right', 11); }
    if (sc >= 80) label('<i>t</i> = ' + R.fmt(view.cy, 1), 8, 18, '#0f172a');
    ctx.restore(); ruler(); finLabels();
  }
  var pend = false;
  function ask() { if (pend) return; pend = true; requestAnimationFrame(function () { pend = false; render(); }); }
  function syncSlider() { R.$('rz5-t').value = t; R.$('rz5-tv').textContent = R.fmt(t, 2); }
  function setT(v) { tr = null; t = Math.max(0, Math.min(TMAXR, v)); view = VT(t); mode = 'tm'; syncSlider(); ask(); }
  // zoom continu d'une vue à l'autre : on dézoome pendant le déplacement, puis on zoome
  function go(target, dur) {
    var f = { cx: view.cx, cy: view.cy, sc: view.sc };
    tr = { from: f, to: target, t0: null, dur: dur || 1.8 }; mode = 'tr';
    requestAnimationFrame(stepTr);
  }
  function stepTr(ts) {
    if (!tr) return;
    if (tr.t0 === null) tr.t0 = ts;
    var u = Math.min(1, (ts - tr.t0) / 1000 / tr.dur), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
    var f = tr.from, g = tr.to, dy = Math.abs(g.cy - f.cy), dx = Math.abs(g.cx - f.cx);
    var lmid = (Math.log(f.sc) + Math.log(g.sc)) / 2, need = H / (1.35 * Math.max(dy, dx * H / W, 0.4)), bump = Math.max(0, lmid - Math.log(Math.min(f.sc, g.sc, need)));
    var ls = Math.log(f.sc) + (Math.log(g.sc) - Math.log(f.sc)) * e - bump * Math.sin(Math.PI * e);
    view = { cx: f.cx + (g.cx - f.cx) * e, cy: f.cy + (g.cy - f.cy) * e, sc: Math.exp(ls) };
    render();
    if (u < 1) requestAnimationFrame(stepTr);
    else { view = { cx: g.cx, cy: g.cy, sc: g.sc }; if (g.sc === VOV.sc && g.cy === 0) { mode = 'ov'; } else { mode = 'tm'; t = g.cy; syncSlider(); } tr = null; render(); }
  }
  R.$('rz5-ov').addEventListener('click', function () { pl.stop(); go(VOV, 1.8); });
  R.$('rz5-t').addEventListener('input', function () { pl.stop(); setT(parseFloat(this.value)); });
  R.$('rz5-nx').addEventListener('click', function () { pl.stop(); zi = (mode === 'ov' || zi < 0) ? 0 : (zi + 1) % 12; go(VT(R.ZEROS[zi]), mode === 'ov' ? 2.2 : 1.3); });
  var pl = R.player(R.$('rz5-go'), box, function (dt) {
    if (tr) return;
    if (mode === 'ov') { go(VT(Math.max(t, 0.8)), 2.2); return; }
    var nt = t + 3.2 * dt; if (nt > 58) nt = 0.8; setT(nt);
  }, false);
  function pos(ev) { var r = cv.getBoundingClientRect(); return [(ev.clientX - r.left) / r.width * W, (ev.clientY - r.top) / r.height * H]; }
  cv.addEventListener('pointerdown', function (ev) {
    var p = pos(ev); if (p[0] < W - 48) return;
    pl.stop(); var tt = Math.max(0, Math.min(TMAXR, (RY0 - p[1]) * TMAXR / (RY0 - RY1)));
    go(VT(tt), 1.5);
  });
  cv.addEventListener('pointermove', function (ev) {
    var p = pos(ev), x = p[0], y = p[1];
    cv.style.cursor = x >= W - 48 ? 'pointer' : 'crosshair';
    if (x >= W - 48) return;
    var sr = view.cx + (x - W / 2) / view.sc, si = view.cy - (y - H / 2) / view.sc, z = R.zeta(sr, Math.abs(si)); if (si < 0) z[1] = -z[1];
    R.$('rz5-out').innerHTML = "<i>s</i> = " + R.cfmt(sr, si, 2) + " : ζ(<i>s</i>) = " + R.cfmt(z[0], z[1], 3) + ", |ζ| = " + R.fmt(Math.hypot(z[0], z[1]), 3);
  });
  render();
})();

(function () {
  var R = window.RZ, box = R.$('rz6'); if (!box) return;
  var host = R.$('rz6-svgs'), TM = 52, SC = 44, CX = 150, CY = 150, DT = 0.03, pts = [], mods = [], i, n = Math.round(TM / DT), mx = 0;
  for (i = 0; i <= n; i++) { var z = R.zeta(0.5, i * DT); pts.push(z); mods.push(Math.hypot(z[0], z[1])); }
  var cmax = [], run = 0; for (i = 0; i <= n; i++) { run = Math.max(run, mods[i]); cmax.push(run); } mx = run;
  function mk(w, hh, label) { return R.stage(host, '0 0 ' + w + ' ' + hh, label, w, false, '1 1 ' + (w - 40) + 'px'); }
  var A = mk(300, 300, "La courbe décrite par ζ(1/2 + it) dans le plan complexe quand t augmente. Chaque passage par l'origine correspond à un zéro de ζ sur la droite critique.");
  var B = mk(300, 300, "Le module de ζ(1/2 + it) en fonction de t. Il s'annule aux zéros.");
  R.el('rect', { x: 1, y: 1, width: 298, height: 298, fill: '#f8fafc', stroke: '#e2e8f0' }, A);
  var gridG = R.el('g', {}, A);
  R.el('line', { x1: 2, y1: CY, x2: 298, y2: CY, stroke: '#94a3b8' }, A); R.el('line', { x1: CX, y1: 2, x2: CX, y2: 298, stroke: '#94a3b8' }, A);
  R.txt(A, 12, 20, "ζ(½ + <tspan font-style='italic'>it</tspan>) dans le plan complexe", { size: 12, fill: '#64748b', italic: true });
  var origin = R.el('circle', { cx: CX, cy: CY, r: 3.2, fill: '#970E53' }, A); R.txt(A, CX + 6, CY + 15, '0', { size: 11, fill: '#970E53' });
  var trail = R.el('path', { fill: 'none', stroke: '#004D80', 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, A), head = R.el('circle', { r: 5.2, fill: '#004D80', stroke: '#fff', 'stroke-width': 1.5 }, A);
  var PX0 = 34, PX1 = 290, PY0 = 270, PY1 = 40, MM = Math.ceil(mx * 1.08 * 2) / 2;
  function tx(t) { return PX0 + t * (PX1 - PX0) / TM; } function ty(m) { return PY0 - m * (PY0 - PY1) / MM; }
  R.el('rect', { x: 1, y: 1, width: 298, height: 298, fill: '#f8fafc', stroke: '#e2e8f0' }, B);
  R.el('line', { x1: PX0, y1: PY0, x2: PX1 + 4, y2: PY0, stroke: '#94a3b8' }, B); R.el('line', { x1: PX0, y1: PY0, x2: PX0, y2: PY1 - 8, stroke: '#94a3b8' }, B);
  R.txt(B, 12, 20, "|ζ(½ + <tspan font-style='italic'>it</tspan>)| en fonction de <tspan font-style='italic'>t</tspan>", { size: 12, fill: '#64748b', italic: true });
  [0, 10, 20, 30, 40, 50].forEach(function (t) { R.el('line', { x1: tx(t), y1: PY0, x2: tx(t), y2: PY0 + 4, stroke: '#94a3b8' }, B); R.txt(B, tx(t), PY0 + 16, String(t), { size: 10.5, anchor: 'middle', fill: '#64748b' }); });
  for (var m = 1; m < MM; m++) (function (m) { R.txt(B, PX0 - 5, ty(m) + 4, String(m), { size: 10.5, anchor: 'end', fill: '#64748b' }); R.el('line', { x1: PX0, y1: ty(m), x2: PX1, y2: ty(m), stroke: '#e8edf2' }, B); })(m);
  R.ZEROS.forEach(function (g) { if (g < TM) R.el('line', { x1: tx(g), y1: PY0, x2: tx(g), y2: PY0 - 9, stroke: '#970E53', 'stroke-width': 2 }, B); });
  var dm = ''; for (i = 0; i <= n; i++) dm += (i ? 'L' : 'M') + tx(i * DT).toFixed(1) + ',' + ty(Math.min(mods[i], MM)).toFixed(1);
  R.el('path', { d: dm, fill: 'none', stroke: '#94a3b8', 'stroke-width': 1.2 }, B);
  var dm2 = R.el('path', { fill: 'none', stroke: '#004D80', 'stroke-width': 2 }, B), cur = R.el('circle', { r: 4.6, fill: '#004D80', stroke: '#fff', 'stroke-width': 1.4 }, B);
  var scl = R.txt(A, 12, 290, '', { size: 11, fill: '#64748b', italic: true });
  var t = 0;
  function grid() {
    var step = [0.25, 0.5, 1, 2].filter(function (q) { return q * SC >= 26; })[0] || 2, a, gd = '';
    gridG.innerHTML = '';
    for (a = -Math.floor(150 / SC / step); a <= Math.floor(150 / SC / step); a++) { gd += 'M' + (CX + SC * step * a).toFixed(1) + ',2V298M2,' + (CY - SC * step * a).toFixed(1) + 'H298'; }
    R.el('path', { d: gd, stroke: '#e8edf2', fill: 'none' }, gridG);
    scl.innerHTML = 'un carreau = ' + R.fmt(step, step < 1 ? 2 : 0);
  }
  function draw() {
    var k = Math.round(t / DT), d = '', d2 = '', j;
    SC = 135 / Math.max(1.5, cmax[k] * 1.04); grid(); R.put(origin, { cx: CX, cy: CY });
    for (j = 0; j <= k; j++) { d += (j ? 'L' : 'M') + (CX + SC * pts[j][0]).toFixed(1) + ',' + (CY - SC * pts[j][1]).toFixed(1); d2 += (j ? 'L' : 'M') + tx(j * DT).toFixed(1) + ',' + ty(Math.min(mods[j], MM)).toFixed(1); }
    trail.setAttribute('d', d); dm2.setAttribute('d', d2);
    R.put(head, { cx: CX + SC * pts[k][0], cy: CY - SC * pts[k][1] }); R.put(cur, { cx: tx(t), cy: ty(Math.min(mods[k], MM)) });
    var near = 1e9, zz = 0; R.ZEROS.forEach(function (g, q) { if (Math.abs(g - t) < near) { near = Math.abs(g - t); zz = q; } });
    var cnt = 0; R.ZEROS.forEach(function (g) { if (g <= t) cnt++; });
    R.$('rz6-out').innerHTML = "<i>t</i> = " + R.fmt(t, 2) + " : ζ(½ + <i>it</i>) = " + R.cfmt(pts[k][0], pts[k][1], 3) + ", |ζ| = " + R.fmt(mods[k], 3) + " — zéros déjà franchis : <b>" + cnt + "</b>" + (mods[k] < 0.25 ? " <b style='color:#970E53'>(la courbe passe près de l'origine)</b>" : '');
    R.$('rz6-tv').textContent = R.fmt(t, 2); R.$('rz6-t').value = t;
  }
  R.$('rz6-t').addEventListener('input', function () { pl.stop(); t = parseFloat(this.value); draw(); });
  var hold = 0;
  var pl = R.player(R.$('rz6-go'), box, function (dt) { if (t >= TM - 0.05) { hold += dt; if (hold > 1.6) { t = 0; hold = 0; } } else t = Math.min(TM, t + 2.6 * dt); draw(); }, false);
  draw();
})();

(function () {
  var R = window.RZ, box = R.$('rz8'); if (!box) return;
  var W = 600, H = 420, X0 = 92, X1 = 584;
  var svg = R.fig('rz8', W, H, "Le nombre π(x) de nombres premiers inférieurs ou égaux à x, comparé à x/ln x et à li(x). En bas, l'écart π(x) − li(x), avec l'enveloppe √x ln x/(8π) que garantirait l'hypothèse de Riemann pour x ≥ 2657.");
  var PR = R.sieve(100000), cnt = new Int32Array(100001), i, j = 0;
  for (i = 0; i <= 100000; i++) { while (j < PR.length && PR[j] <= i) j++; cnt[i] = j; }
  function li(x) { var L = Math.log(x), s = 0, t = 1, k; for (k = 1; k < 80; k++) { t *= L / k; s += t / k; } return 0.5772156649015329 + Math.log(L) + s; }
  var g = R.el('g', {}, svg);
  var xv = 3.5;
  function draw(vv) {
    var X = Math.round(Math.pow(10, vv)); g.innerHTML = '';
    var A0 = 250, A1 = 46, B0 = 392, B1 = 296; // zone haute et zone basse (y)
    function xp(x) { return X0 + (x - 2) / (X - 2) * (X1 - X0); }
    var top = li(X) * 1.06;
    function yp(v) { return A0 - v / top * (A0 - A1); }
    var a, tk = niceStep(X), ty = niceStep(top);
    function niceStep(m) { var e = Math.pow(10, Math.floor(Math.log10(m / 4))), r = m / 4 / e; return (r < 1.5 ? 1 : r < 3.5 ? 2 : r < 7.5 ? 5 : 10) * e; }
    for (a = 0; a <= top; a += ty) { R.el('line', { x1: X0, y1: yp(a), x2: X1, y2: yp(a), stroke: '#eef2f6' }, g); R.txt(g, X0 - 6, yp(a) + 4, fnum(a), { size: 10.5, anchor: 'end', fill: '#64748b' }); }
    for (a = tk; a <= X; a += tk) { R.txt(g, xp(a), A0 + 14, fnum(a), { size: 10.5, anchor: 'middle', fill: '#64748b' }); R.el('line', { x1: xp(a), y1: A0, x2: xp(a), y2: A0 + 4, stroke: '#94a3b8' }, g); }
    R.el('line', { x1: X0, y1: A0, x2: X1 + 4, y2: A0, stroke: '#94a3b8' }, g); R.el('line', { x1: X0, y1: A0, x2: X0, y2: A1 - 6, stroke: '#94a3b8' }, g);
    var dp = '', dl = '', dx = '', px, step = (X - 2) / 560;
    for (px = 2; px <= X + 1e-9; px += step) {
      var xx = Math.min(px, X); dp += (dp ? 'L' : 'M') + xp(xx).toFixed(1) + ',' + yp(cnt[Math.floor(xx)]).toFixed(1);
      dl += (dl ? 'L' : 'M') + xp(xx).toFixed(1) + ',' + yp(li(xx)).toFixed(1); dx += (dx ? 'L' : 'M') + xp(xx).toFixed(1) + ',' + yp(xx / Math.log(xx)).toFixed(1);
    }
    R.el('path', { d: dx, fill: 'none', stroke: '#C2770B', 'stroke-width': 1.8 }, g); R.el('path', { d: dl, fill: 'none', stroke: '#006C65', 'stroke-width': 1.8, 'stroke-dasharray': '6 3' }, g); R.el('path', { d: dp, fill: 'none', stroke: '#1e293b', 'stroke-width': 2 }, g);
    R.txt(g, X0 + 8, A1 + 4, "<tspan fill='#1e293b'>── π(<tspan font-style='italic'>x</tspan>)</tspan>   <tspan fill='#006C65'>- - li(<tspan font-style='italic'>x</tspan>)</tspan>   <tspan fill='#C2770B'>── <tspan font-style='italic'>x</tspan>/ln <tspan font-style='italic'>x</tspan></tspan>", { size: 12.5 });
    // écart
    var env = function (x) { return Math.sqrt(x) * Math.log(x) / (8 * Math.PI); }, mx = 1, e;
    for (px = 2; px <= X; px += Math.max(1, (X - 2) / 600)) { e = Math.abs(cnt[Math.floor(px)] - li(px)); if (e > mx) mx = e; if (X >= 2657 && px >= 2657) mx = Math.max(mx, env(px)); }
    mx *= 1.12; var mid = (B0 + B1) / 2;
    function yb(v) { return mid - v / mx * (mid - B1); }
    R.el('line', { x1: X0, y1: mid, x2: X1, y2: mid, stroke: '#94a3b8' }, g); R.el('line', { x1: X0, y1: B0, x2: X0, y2: B1 - 4, stroke: '#94a3b8' }, g);
    R.txt(g, X0 - 6, yb(mx * 0.8) + 4, '+' + fnum(mx * 0.8), { size: 10.5, anchor: 'end', fill: '#64748b' }); R.txt(g, X0 - 6, yb(-mx * 0.8) + 4, '−' + fnum(mx * 0.8), { size: 10.5, anchor: 'end', fill: '#64748b' });
    R.txt(g, X0 - 6, mid + 4, '0', { size: 10.5, anchor: 'end', fill: '#64748b' });
    R.txt(g, X0 + 8, B1 + 10, "écart π(<tspan font-style='italic'>x</tspan>) − li(<tspan font-style='italic'>x</tspan>)", { size: 12.5, fill: '#970E53' });
    var de = '', dh1 = '', dh2 = '';
    for (px = 2; px <= X + 1e-9; px += step) { var q = Math.min(px, X); de += (de ? 'L' : 'M') + xp(q).toFixed(1) + ',' + yb(cnt[Math.floor(q)] - li(q)).toFixed(1); if (q >= 2657) { dh1 += (dh1 ? 'L' : 'M') + xp(q).toFixed(1) + ',' + yb(env(q)).toFixed(1); dh2 += (dh2 ? 'L' : 'M') + xp(q).toFixed(1) + ',' + yb(-env(q)).toFixed(1); } }
    if (dh1) { R.el('path', { d: dh1, fill: 'none', stroke: '#004D80', 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }, g); R.el('path', { d: dh2, fill: 'none', stroke: '#004D80', 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }, g); }
    R.el('path', { d: de, fill: 'none', stroke: '#970E53', 'stroke-width': 1.7 }, g);
    var pi_ = cnt[X], lx = li(X);
    R.$('rz8-out').innerHTML = "<i>x</i> = " + fnum(X) + " : π(<i>x</i>) = <b>" + fnum(pi_) + "</b>, li(<i>x</i>) = " + R.fmt(lx, 1) + ", <i>x</i>/ln <i>x</i> = " + R.fmt(X / Math.log(X), 1) + " ; écart π − li = <b>" + R.fmt(pi_ - lx, 1) + "</b>" + (X >= 2657 ? ", enveloppe √<i>x</i> ln <i>x</i>/(8π) = " + R.fmt(env(X), 1) : '');
    R.$('rz8-xv').textContent = fnum(X);
  }
  function fnum(n) { return Math.round(n).toLocaleString('fr-FR').replace(/ | /g, ' '); }
  R.$('rz8-x').addEventListener('input', function () { xv = parseFloat(this.value); pl.stop(); draw(xv); });
  var dirn = 1;
  var pl = R.player(R.$('rz8-go'), box, function (dt) { xv += dirn * 0.5 * dt; if (xv > 5) { xv = 5; dirn = -1; } if (xv < 1.4) { xv = 1.4; dirn = 1; } R.$('rz8-x').value = xv; draw(xv); }, false);
  draw(xv);
})();

(function () {
  var R = window.RZ, box = R.$('rz7'); if (!box) return;
  var W = 600, H = 360, X0 = 38, X1 = 588, Y0 = 248, Y1 = 34, WY0 = 336, WH = 38;
  var svg = R.fig('rz7', W, H, "Reconstruction d'un escalier de nombres premiers à partir des zéros de la fonction zêta. L'escalier est soit π(x), le nombre de nombres premiers inférieurs ou égaux à x, soit ψ(x), qui augmente de ln p à chaque puissance d'un nombre premier p. Avec zéro zéro, on obtient la courbe lisse de la tendance moyenne ; en ajoutant un à un les zéros, les marches apparaissent.");
  var EG = 0.5772156649015329, P = R.sieve(50), i;
  function li(y) { var L = Math.log(y), s = 0, t = 1, k; for (k = 1; k < 120; k++) { t *= L / k; s += t / k; } return EG + Math.log(L) + s; }
  function ei(zr, zi) { // exponentielle intégrale, Im z > 0
    var a = Math.hypot(zr, zi), sr, si, tr, ti, k, nr;
    if (a < 28) {
      sr = 0; si = 0; tr = 1; ti = 0;
      for (k = 1; k < 140; k++) { nr = (tr * zr - ti * zi) / k; ti = (tr * zi + ti * zr) / k; tr = nr; sr += tr / k; si += ti / k; if (k > a && Math.hypot(tr, ti) / k < 1e-16) break; }
      return [EG + Math.log(a) + sr, Math.atan2(zi, zr) + si];
    }
    sr = 1; si = 0; tr = 1; ti = 0;
    var d2 = zr * zr + zi * zi, ir = zr / d2, ii = -zi / d2;
    for (k = 1; k <= a; k++) { var ur = (tr * ir - ti * ii) * k, ui = (tr * ii + ti * ir) * k; if (Math.hypot(ur, ui) > Math.hypot(tr, ti)) break; tr = ur; ti = ui; sr += tr; si += ti; }
    var e = Math.exp(zr), er = e * Math.cos(zi), ei_ = e * Math.sin(zi), pr = er * sr - ei_ * si, pi = er * si + ei_ * sr;
    return [(pr * ir - pi * ii), (pr * ii + pi * ir) + Math.PI];
  }
  var MU = { 1: 1, 2: -1, 3: -1, 5: -1 };
  function tail(y) { var a0 = Math.log(y), h = 12 / 300, s = 0, j, u; for (j = 0; j < 300; j++) { u = a0 + (j + 0.5) * h; s += h / (u * (Math.exp(2 * u) - 1)); } return s; }
  function grid(xmin, xmax, step) { var xs = [], x; for (x = xmin + 0.001; x <= xmax; x += step) xs.push(x); return xs; }
  // ---- deux modes : π(x) et ψ(x) ----
  var modes = {};
  function psiSteps() { var pp = []; R.sieve(40).forEach(function (p) { for (var q = p; q <= 40; q *= p) pp.push([q, Math.log(p)]); }); pp.sort(function (u, v) { return u[0] - v[0]; }); return pp; }
  function makePsi() {
    var o = { key: 'psi', XMIN: 1.4, XMAX: 40, YM: 44, yt: [0, 10, 20, 30, 40], xt: [10, 20, 30, 40], steps: psiSteps() };
    o.xs = grid(o.XMIN, o.XMAX, 0.04); var N = o.xs.length;
    o.lnx = o.xs.map(Math.log); o.sq = o.xs.map(Math.sqrt);
    o.base = o.xs.map(function (x) { return x - Math.log(2 * Math.PI) - 0.5 * Math.log(1 - 1 / (x * x)); });
    o.ref = o.xs.map(function (x) { return x; });
    o.truth = function (x) { var s = 0; o.steps.forEach(function (q) { if (q[0] <= x) s += q[1]; }); return s; };
    o.corr = function (j, i) { var g = R.ZEROS[j], ph = g * o.lnx[i]; return -2 * o.sq[i] * ((0.5 * Math.cos(ph) + g * Math.sin(ph)) / (0.25 + g * g)); };
    o.title = "ψ(<tspan font-style='italic'>x</tspan>) : somme des ln <tspan font-style='italic'>p</tspan> pour les puissances de premiers <tspan font-style='italic'>p</tspan>ᵏ ≤ <tspan font-style='italic'>x</tspan>";
    o.refLab = "- - <tspan font-style='italic'>x</tspan> (théorème des nombres premiers)"; o.refName = "<i>x</i>"; o.exLab = "── ψ(<tspan font-style='italic'>x</tspan>) exacte";
    o.w0 = "avec 0 zéro : la courbe lisse <tspan font-style='italic'>x</tspan> − ln 2π";
    o.wk = function (K) { return "onde ajoutée par le zéro n°" + K + " (<tspan font-style='italic'>γ</tspan> = " + R.fmt(R.ZEROS[K - 1], 3) + ") : amplitude ~ √<tspan font-style='italic'>x</tspan>, oscillation en ln <tspan font-style='italic'>x</tspan>"; };
    o.staircase = function (X, Y) { var d = 'M' + X(o.XMIN) + ',' + Y(0), acc = 0; o.steps.forEach(function (e) { d += 'L' + X(e[0]).toFixed(1) + ',' + Y(acc).toFixed(1); acc += e[1]; d += 'L' + X(e[0]).toFixed(1) + ',' + Y(acc).toFixed(1); }); return d + 'L' + X(o.XMAX) + ',' + Y(acc); };
    return o;
  }
  function makePi() {
    var o = { key: 'pi', XMIN: 2, XMAX: 50, YM: 19, yt: [0, 5, 10, 15], xt: [10, 20, 30, 40, 50] };
    o.xs = grid(o.XMIN, o.XMAX, 0.08); var N = o.xs.length, k;
    o.base = new Float64Array(N); o.ref = new Float64Array(N);
    for (k = 0; k < N; k++) { var tot = 0, n; for (n = 1; n <= 5; n++) { if (!MU[n]) continue; var y = Math.pow(o.xs[k], 1 / n); if (y < 2) continue; tot += MU[n] / n * (li(y) - Math.LN2 + tail(y)); } o.base[k] = tot; o.ref[k] = li(o.xs[k]); }
    o.truth = function (x) { var c = 0; P.forEach(function (p) { if (p <= x) c++; }); return c; };
    o.corr = function (j, i) { var tot = 0, n, g = R.ZEROS[j]; for (n = 1; n <= 5; n++) { if (!MU[n]) continue; if (Math.pow(o.xs[i], 1 / n) < 2) continue; var L = Math.log(o.xs[i]) / n, v = ei(0.5 * L, g * L); tot += MU[n] / n * 2 * v[0]; } return -tot; };
    o.title = "π(<tspan font-style='italic'>x</tspan>) : nombre de nombres premiers ≤ <tspan font-style='italic'>x</tspan>";
    o.refLab = "- - li(<tspan font-style='italic'>x</tspan>)"; o.refName = "li(<i>x</i>)"; o.exLab = "── π(<tspan font-style='italic'>x</tspan>) exact";
    o.w0 = "sans zéro : la fonction <tspan font-style='italic'>R</tspan> de Riemann, déjà très proche de l'escalier";
    o.wk = function (K) { return "correction apportée par le zéro n°" + K + " (<tspan font-style='italic'>γ</tspan> = " + R.fmt(R.ZEROS[K - 1], 3) + ")"; };
    o.staircase = function (X, Y) { var d = 'M' + X(o.XMIN) + ',' + Y(1), c = 1; P.forEach(function (p) { if (p > 2) { d += 'L' + X(p).toFixed(1) + ',' + Y(c).toFixed(1); c++; d += 'L' + X(p).toFixed(1) + ',' + Y(c).toFixed(1); } }); return d + 'L' + X(o.XMAX) + ',' + Y(c); };
    return o;
  }
  function init(o) { o.cum = new Float64Array(o.xs.length); o.Kc = 0; o.cache = []; return o; }
  var cur, K = 0, S = null, apx, wave, wl;
  function build(o) {
    cur = o; if (S) svg.removeChild(S); S = R.el('g', {}, svg);
    function X(x) { return X0 + (x - o.XMIN) / (o.XMAX - o.XMIN) * (X1 - X0); } function Y(y) { return Y0 - y / o.YM * (Y0 - Y1); }
    o.X = X; o.Y = Y; var gd = '';
    o.xt.forEach(function (a) { gd += 'M' + X(a) + ',' + Y0 + 'V' + Y1; }); o.yt.forEach(function (a) { gd += 'M' + X0 + ',' + Y(a) + 'H' + X1; });
    R.el('path', { d: gd, stroke: '#eef2f6', fill: 'none' }, S);
    R.el('line', { x1: X0, y1: Y0, x2: X1 + 4, y2: Y0, stroke: '#94a3b8' }, S); R.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y1 - 8, stroke: '#94a3b8' }, S);
    o.xt.forEach(function (a) { R.txt(S, X(a), Y0 + 14, String(a), { size: 11, anchor: 'middle', fill: '#64748b' }); });
    o.yt.forEach(function (a) { R.txt(S, X0 - 6, Y(a) + 4, String(a), { size: 11, anchor: 'end', fill: '#64748b' }); });
    R.txt(S, X1 + 4, Y0 - 10, "<tspan font-style='italic'>x</tspan>", { size: 12, anchor: 'end', fill: '#64748b' });
    var dr = ''; for (var i = 0; i < o.xs.length; i++) dr += (i ? 'L' : 'M') + X(o.xs[i]).toFixed(1) + ',' + Y(o.ref[i]).toFixed(1);
    R.el('path', { d: dr, fill: 'none', stroke: '#94a3b8', 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }, S);
    R.el('path', { d: o.staircase(X, Y), fill: 'none', stroke: '#1e293b', 'stroke-width': 1.8 }, S);
    apx = R.el('path', { fill: 'none', stroke: '#C2770B', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, S);
    R.$('rz7-leg').innerHTML = "<span style='color:#1e293b'>" + R.conv(o.exLab) + "</span> <span style='color:#C2770B'>── approximation avec <i>K</i> zéros</span> <span style='color:#64748b'>" + R.conv(o.refLab) + "</span>";
    R.el('line', { x1: X0, y1: WY0, x2: X1, y2: WY0, stroke: '#cbd5e1' }, S);
    wave = R.el('path', { fill: 'none', stroke: '#006C65', 'stroke-width': 1.5 }, S); wl = { innerHTML: '' };
    R.$('rz7-bpi').setAttribute('aria-pressed', o.key === 'pi'); R.$('rz7-bps').setAttribute('aria-pressed', o.key === 'psi');
    [['rz7-bpi', 'pi'], ['rz7-bps', 'psi']].forEach(function (q) { var b = R.$(q[0]), on = o.key === q[1]; b.style.background = on ? '#004D80' : '#fff'; b.style.color = on ? '#fff' : '#004D80'; });
  }
  function sync() {
    var o = cur, N = o.xs.length, i;
    while (o.Kc < K) { o.cache[o.Kc] = []; for (i = 0; i < N; i++) { var t = o.corr(o.Kc, i); o.cache[o.Kc][i] = t; o.cum[i] += t; } o.Kc++; }
    while (o.Kc > K) { o.Kc--; for (i = 0; i < N; i++) o.cum[i] -= o.cache[o.Kc][i]; }
    var dd = '', s2 = 0, s1 = 0, nn = 0;
    for (i = 0; i < N; i++) { var v = o.base[i] + o.cum[i]; dd += (i ? 'L' : 'M') + o.X(o.xs[i]).toFixed(1) + ',' + o.Y(Math.max(-1, Math.min(o.YM, v))).toFixed(1); if (o.xs[i] >= 3) { var tr = o.truth(o.xs[i]); s2 += (v - tr) * (v - tr); s1 += (o.ref[i] - tr) * (o.ref[i] - tr); nn++; } }
    apx.setAttribute('d', dd);
    if (K > 0) {
      var rc = o.cache[K - 1], mx = 0, wd = ''; for (i = 0; i < N; i++) mx = Math.max(mx, Math.abs(rc[i]));
      for (i = 0; i < N; i++) wd += (i ? 'L' : 'M') + o.X(o.xs[i]).toFixed(1) + ',' + (WY0 - rc[i] / mx * WH * 0.5).toFixed(1);
      wave.setAttribute('d', wd); wave.setAttribute('visibility', 'visible'); wl.innerHTML = o.wk(K);
    } else { wave.setAttribute('visibility', 'hidden'); wl.innerHTML = o.w0; }
    R.$('rz7-kv').textContent = K; R.$('rz7-k').value = K;
    R.$('rz7-out').innerHTML = "écart quadratique moyen avec " + (o.key === 'pi' ? 'π' : 'ψ') + "(<i>x</i>) sur [3 ; " + o.XMAX + "] : " + o.refName + " → <b>" + R.fmt(Math.sqrt(s1 / nn), 2) + "</b> ; avec <b>" + K + "</b> zéro" + (K > 1 ? 's' : '') + " → <b>" + R.fmt(Math.sqrt(s2 / nn), 2) + "</b><br><span style='color:#006C65'>" + R.conv(wl.innerHTML) + "</span>";
  }
  function show(key) { if (!modes[key]) modes[key] = init(key === 'pi' ? makePi() : makePsi()); build(modes[key]); sync(); }
  R.$('rz7-bpi').addEventListener('click', function () { show('pi'); });
  R.$('rz7-bps').addEventListener('click', function () { show('psi'); });
  R.$('rz7-k').addEventListener('input', function () { K = parseInt(this.value, 10); pl.stop(); sync(); });
  var acc = 0, hold = 0;
  var pl = R.player(R.$('rz7-go'), box, function (dt) { if (K >= 79) { hold += dt; if (hold > 2) { K = 0; hold = 0; sync(); } return; } acc += dt; if (acc > 0.22) { acc = 0; K++; sync(); } }, false);
  show('pi');
})();
