/* Systèmes dynamiques : portraits de phase explorables.
   Conteneurs (remplis par ce script) :
     <div class="dyn-portrait" data-sys="pendule"></div>          plan de phase d'un système prédéfini
     <div class="dyn-portrait" data-sys="lineaire" data-tau=".." data-det=".." data-mini></div>   petit portrait linéaire, statique
     <div class="dyn-trace"></div>                                 du mouvement au portrait (oscillateur amorti)
     <div class="dyn-td"></div>                                    plan trace-déterminant et portrait linéaire
     <div class="dyn-poincare"></div>                              cycle limite de van der Pol et application de premier retour
   Tout le texte écrit par ce script est en HTML (pas de LaTeX), à la taille du texte de la page. */
(function () {
  'use strict';
  var TAU = 2 * Math.PI;
  var COUL = ['#970E53', '#0B4F7C', '#006C65', '#B8680A', '#6B4FA0', '#B3261E'];
  var PAL = ['#CFE3F4', '#F4D9E5', '#D8EFE6', '#FBE9CB', '#E4DCF3'];

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
  function nf(x, d) { return x.toFixed(d).replace('.', ','); }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }

  function rk4(f, x, y, dt, p) {
    var k1 = f(x, y, p), k2 = f(x + dt / 2 * k1[0], y + dt / 2 * k1[1], p), k3 = f(x + dt / 2 * k2[0], y + dt / 2 * k2[1], p), k4 = f(x + dt * k3[0], y + dt * k3[1], p);
    return [x + dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), y + dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])];
  }
  function jac(f, x, y, p) {
    var h = 1e-5, a = f(x + h, y, p), b = f(x - h, y, p), c = f(x, y + h, p), d = f(x, y - h, p);
    return [[(a[0] - b[0]) / (2 * h), (c[0] - d[0]) / (2 * h)], [(a[1] - b[1]) / (2 * h), (c[1] - d[1]) / (2 * h)]];
  }
  function classer(J) {
    var tr = J[0][0] + J[1][1], det = J[0][0] * J[1][1] - J[0][1] * J[1][0], disc = tr * tr - 4 * det;
    if (det < -1e-9) return 'col';
    if (Math.abs(tr) < 1e-6 && det > 0) return 'centre';
    return tr < 0 ? 'puits' : 'source';
  }
  function valeursPropres(J) {
    var tr = J[0][0] + J[1][1], det = J[0][0] * J[1][1] - J[0][1] * J[1][0], disc = tr * tr - 4 * det;
    if (disc >= 0) return [(tr + Math.sqrt(disc)) / 2, (tr - Math.sqrt(disc)) / 2];
    return null;
  }
  function vecteurPropre(J, lam) {
    var a = J[0][0], b = J[0][1], c = J[1][0], d = J[1][1], v;
    if (Math.abs(b) > 1e-9) v = [b, lam - a]; else if (Math.abs(c) > 1e-9) v = [lam - d, c]; else v = Math.abs(lam - a) < Math.abs(lam - d) ? [1, 0] : [0, 1];
    var n = Math.hypot(v[0], v[1]) || 1;
    return [v[0] / n, v[1] / n];
  }

  /* ---------------------------------------------------------------- systèmes prédéfinis */
  var SYS = {
    oscillateur: {
      f: function (x, y, p) { return [y, -x - p.g * y]; },
      range: [-2.4, 2.4, -2.4, 2.4], aspect: 0.72, labels: ['x', 'v'],
      params: [{ k: 'g', nom: 'frottement <i>γ</i>', min: 0, max: 2.6, step: 0.05, v: 0.3 }],
      fixes: function () { return [[0, 0]]; },
      graines: [[1.8, 0], [-1.2, 1.0], [0.5, -1.6]]
    },
    pendule: {
      f: function (x, y, p) { return [y, -Math.sin(x) - p.g * y]; },
      range: [-7.2, 7.2, -3.6, 3.6], aspect: 0.5, labels: ['θ', 'ω'],
      params: [{ k: 'g', nom: 'frottement <i>γ</i>', min: 0, max: 1.2, step: 0.02, v: 0.25 }],
      fixes: function () { var r = []; for (var k = -2; k <= 2; k++) r.push([k * Math.PI, 0]); return r; },
      graines: [[0.6, 1.2], [-2.6, 1.5], [3.4, -0.5], [-5.2, 2.6]],
      bassins: true
    },
    vdp: {
      f: function (x, y, p) { return [y, p.m * (1 - x * x) * y - x]; },
      range: [-3.4, 3.4, -5.2, 5.2], aspect: 0.8, labels: ['x', 'v'],
      params: [{ k: 'm', nom: 'non-linéarité <i>μ</i>', min: 0.05, max: 3, step: 0.05, v: 1 }],
      fixes: function () { return [[0, 0]]; },
      graines: [[0.2, 0.0], [3, 3.5], [-2.5, -4]]
    },
    hopf: {
      f: function (x, y, p) { var r2 = x * x + y * y; return [p.m * x - y - x * r2, x + p.m * y - y * r2]; },
      range: [-1.7, 1.7, -1.7, 1.7], aspect: 0.8, labels: ['x', 'y'],
      params: [{ k: 'm', nom: 'paramètre <i>μ</i>', min: -0.8, max: 1.2, step: 0.02, v: -0.4 }],
      fixes: function () { return [[0, 0]]; },
      graines: [[0.1, 0.0], [1.4, 0.6], [-0.8, -1.2]]
    },
    lineaire: {
      f: function (x, y, p) { return [y, -p.d * x + p.t * y]; },
      range: [-2.4, 2.4, -2.4, 2.4], aspect: 1, labels: ['x', 'v'],
      params: [],
      fixes: function () { return [[0, 0]]; },
      graines: []
    }
  };

  /* ---------------------------------------------------------------- scène (canvas + étiquettes) */
  function scene(host, aspect, labels, range, maxW) {   // aspect : hauteur / largeur, ou une fonction de la largeur
    var wrap = el('div', 'dyn-stage'), cv = el('canvas');
    if (maxW) wrap.style.maxWidth = maxW + 'px';
    wrap.appendChild(cv); host.appendChild(wrap);
    var S = { wrap: wrap, cv: cv, ctx: cv.getContext('2d'), W: 0, H: 0, r: range };
    S.px = function (x) { return (x - S.r[0]) / (S.r[1] - S.r[0]) * S.W; };
    S.py = function (y) { return S.H - (y - S.r[2]) / (S.r[3] - S.r[2]) * S.H; };
    S.ix = function (px) { return S.r[0] + px / S.W * (S.r[1] - S.r[0]); };
    S.iy = function (py) { return S.r[2] + (S.H - py) / S.H * (S.r[3] - S.r[2]); };
    S.mesurer = function () {
      var w = Math.max(120, wrap.clientWidth || 300), h = Math.round(w * (typeof aspect === 'function' ? aspect(w) : aspect)), d = Math.min(3, Math.max(2, window.devicePixelRatio || 1));
      if (w === S.W && h === S.H) return false;
      S.W = w; S.H = h; cv.width = Math.round(w * d); cv.height = Math.round(h * d); cv.style.width = w + 'px'; cv.style.height = h + 'px';
      S.ctx.setTransform(d, 0, 0, d, 0, 0);
      return true;
    };
    if (labels) {
      var lx = el('span', 'sch-l dyn-etq', '<i>' + labels[0] + '</i>'), ly = el('span', 'sch-l dyn-etq', '<i>' + labels[1] + '</i>');
      lx.style.right = '4px'; lx.style.bottom = '4px'; lx.style.left = 'auto'; lx.style.top = 'auto'; lx.style.transform = 'none';
      ly.style.left = '6px'; ly.style.top = '4px'; ly.style.transform = 'none';
      wrap.appendChild(lx); wrap.appendChild(ly);
    }
    S.mesurer();
    return S;
  }

  function observer(wrap, cb) {
    if (window.ResizeObserver) new ResizeObserver(cb).observe(wrap); else window.addEventListener('resize', cb);
  }

  var actifs = [], boucle = null;
  function enregistrer(obj) { actifs.push(obj); if (window.IntersectionObserver) new IntersectionObserver(function (e) { obj.visible = e[0].isIntersecting; lancer(); }, { threshold: 0.05 }).observe(obj.surveille); else obj.visible = true; }
  function lancer() {
    if (boucle) return;
    boucle = requestAnimationFrame(function tick() {
      var vivant = false;
      actifs.forEach(function (o) { if (o.visible && o.anime) { o.pas(); vivant = true; } });
      boucle = vivant ? requestAnimationFrame(tick) : null;
    });
  }

  function slider(box, nom, min, max, step, val, fmt, cb) {
    var p = el('p', 'fig-ctl'), lab = el('label', '', nom + ' <span class="badge"></span>'), inp = el('input');
    inp.type = 'range'; inp.min = min; inp.max = max; inp.step = step; inp.value = val;
    var b = lab.querySelector('.badge');
    function maj() { b.textContent = fmt(+inp.value); }
    // la pastille garde la largeur de sa plus longue valeur : l'étiquette ne passe pas à la ligne en cours de route
    var long = ''; for (var k = 0; k <= 60; k++) { var x = '' + fmt(+min + (max - min) * k / 60); if (x.length > long.length) long = x; }
    b.setAttribute('data-long', long);
    inp.addEventListener('input', function () { maj(); cb(+inp.value); });
    p.appendChild(lab); p.appendChild(inp); box.appendChild(p); maj();
    return { inp: inp, set: function (v) { inp.value = v; maj(); } };
  }
  /* Ligne de résultat de hauteur constante : textes = le ou les textes les plus longs qu'elle affichera. Ils sont
     posés, invisibles, au même endroit que p et lui réservent sa place à toutes les largeurs. Si un texte plus long
     survient quand même, la hauteur gagnée est conservée. */
  function reserver(p, textes) {
    var b = el('div', 'reserve'), larg = 0, haut = 0;
    p.parentNode.insertBefore(b, p); b.appendChild(p);
    [].concat(textes || []).forEach(function (t) { var f = el('p', p.className, t); f.setAttribute('aria-hidden', 'true'); b.appendChild(f); });
    if (window.ResizeObserver) new ResizeObserver(function () {
      if (b.clientWidth !== larg) { larg = b.clientWidth; haut = 0; b.style.minHeight = ''; }
      if (b.offsetHeight > haut) { haut = b.offsetHeight; b.style.minHeight = haut + 'px'; }
    }).observe(b);
    return p;
  }
  function bouton(box, txt, cb) { var b = el('button', '', txt); b.type = 'button'; b.addEventListener('click', cb); box.appendChild(b); return b; }

  /* ---------------------------------------------------------------- portrait de phase */
  function Portrait(host, def, opts) {
    opts = opts || {};
    var mini = !!opts.mini;
    var S = scene(host, opts.aspect || def.aspect, mini ? null : def.labels, def.range, opts.maxW);
    var P = {}, f = def.f, trajs = [], bgc = document.createElement('canvas'), variet = [], bassinsImg = null, montrerB = !!opts.bassins, montrerM = !!opts.sep, champ = true;
    def.params.forEach(function (q) { P[q.k] = q.v; });
    if (opts.init) for (var k in opts.init) P[k] = opts.init[k];
    var self = { surveille: S.wrap, visible: true, anime: false };

    /* champ de vecteurs, bassins, points fixes -> bgc */
    function dessinerFond() {
      var W = S.W, H = S.H, d = Math.min(2, window.devicePixelRatio || 1);
      bgc.width = Math.round(W * d); bgc.height = Math.round(H * d);
      var g = bgc.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0);
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      if (montrerB && def.bassins) { if (!bassinsImg) calculerBassins(); g.drawImage(bassinsImg, 0, 0, W, H); }
      g.strokeStyle = '#E2E8F0'; g.lineWidth = 1;
      if (S.r[0] < 0 && S.r[1] > 0) { g.beginPath(); g.moveTo(S.px(0), 0); g.lineTo(S.px(0), H); g.stroke(); }
      if (S.r[2] < 0 && S.r[3] > 0) { g.beginPath(); g.moveTo(0, S.py(0)); g.lineTo(W, S.py(0)); g.stroke(); }
      if (champ) {
        var cell = mini ? 30 : (W < 420 ? 30 : 36), nx = Math.max(5, Math.round(W / cell)), ny = Math.max(5, Math.round(H / cell)), vals = [], mmax = 0, i, j;
        for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) {
          var x = S.ix((i + 0.5) * W / nx), y = S.iy((j + 0.5) * H / ny), v = f(x, y, P), m = Math.hypot(v[0] / (S.r[1] - S.r[0]), v[1] / (S.r[3] - S.r[2]));
          vals.push([x, y, v, m]); if (m > mmax) mmax = m;
        }
        vals.forEach(function (q) {
          var vx = q[2][0] / (S.r[1] - S.r[0]) * W, vy = -q[2][1] / (S.r[3] - S.r[2]) * H, n = Math.hypot(vx, vy);
          if (n < 1e-9) return;
          var L = Math.min(W / nx, H / ny) * 0.62, ux = vx / n, uy = vy / n, cx = S.px(q[0]), cy = S.py(q[1]), al = 0.3 + 0.6 * Math.sqrt(q[3] / (mmax || 1));
          g.strokeStyle = g.fillStyle = 'rgba(100,116,139,' + al.toFixed(2) + ')'; g.lineWidth = 1.2;
          var x0 = cx - ux * L / 2, y0 = cy - uy * L / 2, x1 = cx + ux * L / 2, y1 = cy + uy * L / 2;
          g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
          g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - ux * 5 - uy * 2.6, y1 - uy * 5 + ux * 2.6); g.lineTo(x1 - ux * 5 + uy * 2.6, y1 - uy * 5 - ux * 2.6); g.closePath(); g.fill();
        });
      }
    }

    function glyphes(g) {
      variet = [];
      def.fixes(P).forEach(function (q) {
        if (q[0] < S.r[0] || q[0] > S.r[1] || q[1] < S.r[2] || q[1] > S.r[3]) return;
        var J = jac(f, q[0], q[1], P), type = classer(J), x = S.px(q[0]), y = S.py(q[1]);
        g.lineWidth = 2;
        if (type === 'puits') { g.fillStyle = '#0B4F7C'; g.strokeStyle = '#fff'; g.beginPath(); g.arc(x, y, 5.5, 0, TAU); g.fill(); g.stroke(); }
        else if (type === 'source') { g.fillStyle = '#fff'; g.strokeStyle = '#970E53'; g.beginPath(); g.arc(x, y, 5.5, 0, TAU); g.fill(); g.stroke(); }
        else if (type === 'centre') { g.fillStyle = '#fff'; g.strokeStyle = '#006C65'; g.beginPath(); g.arc(x, y, 5.5, 0, TAU); g.fill(); g.stroke(); g.fillStyle = '#006C65'; g.beginPath(); g.arc(x, y, 2, 0, TAU); g.fill(); }
        else { g.fillStyle = '#334155'; g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(x, y - 7); g.lineTo(x + 7, y); g.lineTo(x, y + 7); g.lineTo(x - 7, y); g.closePath(); g.fill(); g.stroke(); }
        if (type === 'col') variet.push({ q: q, J: J });
      });
    }

    function calculerManifolds() {
      var out = [];
      def.fixes(P).forEach(function (q) {
        var J = jac(f, q[0], q[1], P);
        if (classer(J) !== 'col') return;
        var ev = valeursPropres(J); if (!ev) return;
        [[ev[0], 1], [ev[1], -1]].forEach(function (e) {
          var v = vecteurPropre(J, e[0]);
          [1, -1].forEach(function (s) {
            var x = q[0] + s * 1e-4 * v[0], y = q[1] + s * 1e-4 * v[1], pts = [[x, y]], dt = 0.02 * e[1];
            for (var n = 0; n < 4000; n++) {
              var r = rk4(f, x, y, dt, P); x = r[0]; y = r[1];
              if (!isFinite(x) || x < S.r[0] - 1 || x > S.r[1] + 1 || y < S.r[2] - 1 || y > S.r[3] + 1) break;
              pts.push([x, y]);
            }
            out.push({ pts: pts, instable: e[1] > 0 });
          });
        });
      });
      return out;
    }

    function calculerBassins() {
      var cell = 5, nx = Math.ceil(S.W / cell), ny = Math.ceil(S.H / cell), c = document.createElement('canvas');
      c.width = nx; c.height = ny;
      var g = c.getContext('2d'), im = g.createImageData(nx, ny), gam = P.g, dt = 0.06, i, j, n;
      for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) {
        var x = S.ix((i + 0.5) * S.W / nx), y = S.iy((j + 0.5) * S.H / ny), k = null;
        for (n = 0; n < 5000; n++) {
          // RK4 du pendule amorti, écrit à la main (pas d'allocation)
          var a1 = y, b1 = -Math.sin(x) - gam * y, x2 = x + dt / 2 * a1, y2 = y + dt / 2 * b1, a2 = y2, b2 = -Math.sin(x2) - gam * y2,
            x3 = x + dt / 2 * a2, y3 = y + dt / 2 * b2, a3 = y3, b3 = -Math.sin(x3) - gam * y3, x4 = x + dt * a3, y4 = y + dt * b3, a4 = y4, b4 = -Math.sin(x4) - gam * y4;
          x += dt / 6 * (a1 + 2 * a2 + 2 * a3 + a4); y += dt / 6 * (b1 + 2 * b2 + 2 * b3 + b4);
          if (0.5 * y * y - Math.cos(x) < 0.98) { k = Math.round(x / TAU); break; }
        }
        var col = k === null ? [226, 232, 240] : hex(PAL[((k % 5) + 5) % 5]);
        var o = 4 * (j * nx + i); im.data[o] = col[0]; im.data[o + 1] = col[1]; im.data[o + 2] = col[2]; im.data[o + 3] = 255;
      }
      g.putImageData(im, 0, 0);
      bassinsImg = c;
    }
    function hex(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }

    function ajouter(x, y) {
      var t = { pts: [[x, y]], x: x, y: y, c: COUL[trajs.length % COUL.length], n: 0 };
      trajs.push(t); if (trajs.length > 12) trajs.shift();
      self.anime = !mini; lancer();
    }
    function tout() {
      var g = S.ctx;
      g.clearRect(0, 0, S.W, S.H);
      g.drawImage(bgc, 0, 0, S.W, S.H);
      if (montrerM) {
        variet.forEach(function () { });
        manifolds.forEach(function (m) {
          g.strokeStyle = m.instable ? '#970E53' : '#0B4F7C'; g.lineWidth = 2.2; g.setLineDash(m.instable ? [] : [7, 4]);
          g.beginPath(); m.pts.forEach(function (q, i) { var x = S.px(q[0]), y = S.py(q[1]); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke(); g.setLineDash([]);
        });
      }
      trajs.forEach(function (t) {
        g.strokeStyle = t.c; g.lineWidth = 2.2; g.lineJoin = 'round'; g.beginPath();
        t.pts.forEach(function (q, i) { var x = S.px(q[0]), y = S.py(q[1]); if (i) g.lineTo(x, y); else g.moveTo(x, y); });
        g.stroke();
        if (!mini) { g.fillStyle = t.c; g.strokeStyle = '#fff'; g.lineWidth = 1.6; g.beginPath(); g.arc(S.px(t.x), S.py(t.y), 4.5, 0, TAU); g.fill(); g.stroke(); }
      });
      glyphes(g);
    }
    var manifolds = [];

    self.pas = function () {
      var vivant = false;
      trajs.forEach(function (t) {
        if (t.n > 2600) return;
        for (var s = 0; s < 3; s++) {
          var r = rk4(f, t.x, t.y, 0.03, P);
          t.x = r[0]; t.y = r[1]; t.n++; t.pts.push(r);
          if (!isFinite(t.x) || Math.abs(t.x) > 50 * (S.r[1] - S.r[0]) || Math.abs(t.y) > 50 * (S.r[3] - S.r[2])) { t.n = 1e9; break; }
        }
        if (t.n <= 2600) vivant = true;
      });
      tout();
      if (!vivant) self.anime = false;
    };
    function regraines() {
      trajs = [];
      (opts.graines || def.graines || []).forEach(function (q) { ajouter(q[0], q[1]); });
    }
    function integrerMini() {
      trajs = [];
      var seeds = opts.seeds || [];
      seeds.forEach(function (q, i) {
        var x = q[0], y = q[1], pts = [[x, y]];
        for (var n = 0; n < 900; n++) {
          var r = rk4(f, x, y, 0.02, P); x = r[0]; y = r[1];
          if (!isFinite(x) || x < S.r[0] - 0.3 || x > S.r[1] + 0.3 || y < S.r[2] - 0.3 || y > S.r[3] + 0.3) break;
          pts.push(r);
        }
        trajs.push({ pts: pts, x: x, y: y, c: COUL[i % COUL.length], n: 0 });
      });
    }
    function rafraichir(neuf) {
      if (neuf) { S.mesurer(); }
      bassinsImg = null;
      manifolds = montrerM ? calculerManifolds() : [];
      dessinerFond();
      if (mini) { integrerMini(); }
      tout();
    }
    self.setParams = function (o) { for (var k in o) P[k] = o[k]; rafraichir(false); if (!mini) { regraines(); } };
    self.getParams = function () { return P; };

    if (!mini) {
      var ctl = el('div', 'dyn-ctl');
      host.appendChild(ctl);
      var grid = el('div', 'ctl-grid2');
      if (def.params.length) ctl.appendChild(grid);
      def.params.forEach(function (q) {
        slider(grid, q.nom, q.min, q.max, q.step, q.v, function (v) { return nf(v, 2); }, function (v) { P[q.k] = v; rafraichir(false); regraines(); });
      });
      var btns = el('p', 'dyn-btns'); ctl.appendChild(btns);
      bouton(btns, '↺ Effacer', function () { trajs = []; tout(); });
      bouton(btns, '✦ Quelques trajectoires', regraines);
      var bc = bouton(btns, 'Champ : oui', function () { champ = !champ; bc.textContent = 'Champ : ' + (champ ? 'oui' : 'non'); rafraichir(false); });
      if (def.bassins && !opts.simple) {
        var bb = bouton(btns, 'Bassins : ' + (montrerB ? 'oui' : 'non'), function () { montrerB = !montrerB; bb.textContent = 'Bassins : ' + (montrerB ? 'oui' : 'non'); rafraichir(false); });
        var bm = bouton(btns, 'Séparatrices : ' + (montrerM ? 'oui' : 'non'), function () { montrerM = !montrerM; bm.textContent = 'Séparatrices : ' + (montrerM ? 'oui' : 'non'); rafraichir(false); });
      }
      var drag = false;
      function pos(e) { var r = S.cv.getBoundingClientRect(); return [S.ix(e.clientX - r.left), S.iy(e.clientY - r.top)]; }
      S.cv.addEventListener('pointerdown', function (e) { var p = pos(e); ajouter(p[0], p[1]); drag = true; });
      S.cv.style.cursor = 'crosshair'; S.cv.style.touchAction = 'manipulation';
    }
    observer(S.wrap, function () { if (S.mesurer()) rafraichir(false); });
    rafraichir(false);
    if (!mini) { regraines(); enregistrer(self); }
    self.S = S;
    return self;
  }

  /* ---------------------------------------------------------------- du mouvement au portrait */
  function Trace(host) {
    var g0 = 0.25, x0 = 1.6, v0 = 0, T = 22, N = 440, dt = T / N, chemin = [], idx = 0;
    var box = el('div', 'duo dyn-duo'); host.appendChild(box);
    var gauche = el('div'), droite = el('div'); box.appendChild(gauche); box.appendChild(droite);
    var A = scene(gauche, 0.72, ['t', 'x'], [0, T, -2.2, 2.2]), B = scene(droite, 0.72, ['x', 'v'], [-2.2, 2.2, -2.2, 2.2]);
    var self = { surveille: host, visible: true, anime: true };
    function calcul() {
      chemin = []; var x = x0, v = v0;
      for (var n = 0; n <= N; n++) { chemin.push([n * dt, x, v]); for (var s = 0; s < 4; s++) { var r = rk4(function (a, b, p) { return [b, -a - g0 * b]; }, x, v, dt / 4, null); x = r[0]; v = r[1]; } }
      idx = 0; self.anime = true; lancer();
    }
    function axes(S) {
      var g = S.ctx; g.fillStyle = '#fff'; g.fillRect(0, 0, S.W, S.H);
      g.strokeStyle = '#CBD5E1'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(S.px(S.r[0]), S.py(0)); g.lineTo(S.px(S.r[1]), S.py(0)); g.stroke();
      g.beginPath(); g.moveTo(S.px(S.r[0] < 0 ? 0 : S.r[0]), S.py(S.r[2])); g.lineTo(S.px(S.r[0] < 0 ? 0 : S.r[0]), S.py(S.r[3])); g.stroke();
    }
    function dessiner() {
      axes(A); axes(B);
      var gA = A.ctx, gB = B.ctx, i;
      // enveloppe d'amortissement en pointillés sur x(t) : non tracée (le tracé suffit)
      gA.strokeStyle = '#0B4F7C'; gA.lineWidth = 2.2; gA.lineJoin = 'round'; gA.beginPath();
      for (i = 0; i <= idx; i++) { var q = chemin[i], x = A.px(q[0]), y = A.py(q[1]); if (i) gA.lineTo(x, y); else gA.moveTo(x, y); }
      gA.stroke();
      gB.strokeStyle = '#970E53'; gB.lineWidth = 2.2; gB.lineJoin = 'round'; gB.beginPath();
      for (i = 0; i <= idx; i++) { var r = chemin[i], x2 = B.px(r[1]), y2 = B.py(r[2]); if (i) gB.lineTo(x2, y2); else gB.moveTo(x2, y2); }
      gB.stroke();
      var h = chemin[Math.min(idx, N)];
      gA.fillStyle = '#0B4F7C'; gA.strokeStyle = '#fff'; gA.lineWidth = 1.6; gA.beginPath(); gA.arc(A.px(h[0]), A.py(h[1]), 5, 0, TAU); gA.fill(); gA.stroke();
      gB.fillStyle = '#970E53'; gB.strokeStyle = '#fff'; gB.lineWidth = 1.6; gB.beginPath(); gB.arc(B.px(h[1]), B.py(h[2]), 5, 0, TAU); gB.fill(); gB.stroke();
      // départ
      gB.strokeStyle = '#970E53'; gB.lineWidth = 1.5; gB.beginPath(); gB.arc(B.px(x0), B.py(v0), 7, 0, TAU); gB.stroke();
    }
    self.pas = function () { idx += 2; if (idx > N) { idx = N; self.anime = false; } dessiner(); };
    var ctl = el('div', 'dyn-ctl'); host.appendChild(ctl);
    var grid = el('div', 'ctl-grid2'); ctl.appendChild(grid);
    slider(grid, 'frottement <i>γ</i>', 0, 2.6, 0.05, g0, function (v) { return nf(v, 2); }, function (v) { g0 = v; calcul(); });
    var btns = el('p', 'dyn-btns'); ctl.appendChild(btns);
    bouton(btns, '↺ Rejouer', calcul);
    B.cv.style.cursor = 'crosshair'; B.cv.style.touchAction = 'manipulation';
    B.cv.addEventListener('pointerdown', function (e) { var r = B.cv.getBoundingClientRect(); x0 = clamp(B.ix(e.clientX - r.left), -2, 2); v0 = clamp(B.iy(e.clientY - r.top), -2, 2); calcul(); });
    function remesure() { var a = A.mesurer(), b = B.mesurer(); if (a || b) dessiner(); }
    observer(host, remesure);
    calcul(); dessiner(); enregistrer(self);
  }

  /* ---------------------------------------------------------------- plan trace-déterminant */
  function TD(host) {
    var tau = -1, det = 2.2;
    var box = el('div', 'duo dyn-duo'); host.appendChild(box);
    var gauche = el('div'), droite = el('div'); box.appendChild(gauche); box.appendChild(droite);
    var R = [-4, 4, -1.5, 4.5];
    var A = scene(gauche, 0.95, ['τ', 'Δ'], R);
    var port = Portrait(droite, SYS.lineaire, { mini: true, aspect: 0.95, init: { t: tau, d: det }, seeds: seedsLin() });
    var info = el('p', 'fig-val dyn-info'); host.appendChild(info); reserver(info, '<b>foyer instable (spirale sortante)</b><br>trace τ = −0,00, déterminant Δ = −0,00<br>valeurs propres complexes : λ = −0,00 ± 0,00 i');
    function seedsLin() { var s = [], k; for (k = 0; k < 10; k++) { var a = k / 10 * TAU; s.push([2.1 * Math.cos(a), 2.1 * Math.sin(a)]); } for (k = 0; k < 6; k++) { var b = k / 6 * TAU + 0.3; s.push([0.7 * Math.cos(b), 0.7 * Math.sin(b)]); } return s; }
    function type() {
      var disc = tau * tau - 4 * det;
      if (det < 0) return 'col';
      if (Math.abs(tau) < 0.06 && det > 0) return 'centre';
      if (disc >= 0) return tau < 0 ? 'nœud stable (puits)' : 'nœud instable (source)';
      return tau < 0 ? 'foyer stable (spirale entrante)' : 'foyer instable (spirale sortante)';
    }
    function dessiner() {
      var g = A.ctx, W = A.W, H = A.H, x, y;
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      // régions
      var couleurs = [['#E8F0F9', function (t, d) { return d > 0 && t < 0 && t * t >= 4 * d; }], ['#E3F1EC', function (t, d) { return d > 0 && t < 0 && t * t < 4 * d; }], ['#F7E4EC', function (t, d) { return d > 0 && t > 0 && t * t < 4 * d; }], ['#FBEBD3', function (t, d) { return d > 0 && t > 0 && t * t >= 4 * d; }], ['#EDEDF2', function (t, d) { return d < 0; }]];
      var cs = 3;
      for (x = 0; x < W; x += cs) for (y = 0; y < H; y += cs) {
        var t = A.ix(x + cs / 2), d = A.iy(y + cs / 2);
        for (var k = 0; k < couleurs.length; k++) if (couleurs[k][1](t, d)) { g.fillStyle = couleurs[k][0]; g.fillRect(x, y, cs, cs); break; }
      }
      g.strokeStyle = '#94A3B8'; g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(A.px(R[0]), A.py(0)); g.lineTo(A.px(R[1]), A.py(0)); g.stroke();
      g.beginPath(); g.moveTo(A.px(0), A.py(R[2])); g.lineTo(A.px(0), A.py(R[3])); g.stroke();
      g.strokeStyle = '#475569'; g.lineWidth = 1.8; g.beginPath();
      for (var u = -4; u <= 4.001; u += 0.1) { var px = A.px(u), py = A.py(u * u / 4); if (u === -4) g.moveTo(px, py); else g.lineTo(px, py); }
      g.stroke();
      g.fillStyle = '#970E53'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(A.px(tau), A.py(det), 7, 0, TAU); g.fill(); g.stroke();
    }
    function maj() {
      port.setParams({ t: tau, d: det });
      dessiner();
      var disc = tau * tau - 4 * det, ev;
      if (disc >= 0) ev = 'valeurs propres réelles&nbsp;: λ = ' + nf((tau + Math.sqrt(disc)) / 2, 2) + ' et ' + nf((tau - Math.sqrt(disc)) / 2, 2);
      else ev = 'valeurs propres complexes&nbsp;: λ = ' + nf(tau / 2, 2) + ' ± ' + nf(Math.sqrt(-disc) / 2, 2) + ' i';
      info.innerHTML = '<b>' + type() + '</b><br>trace τ = ' + nf(tau, 2) + ', déterminant Δ = ' + nf(det, 2) + '<br>' + ev;
    }
    var drag = false;
    function pos(e) { var r = A.cv.getBoundingClientRect(); tau = clamp(A.ix(e.clientX - r.left), R[0] + 0.1, R[1] - 0.1); det = clamp(A.iy(e.clientY - r.top), R[2] + 0.1, R[3] - 0.1); maj(); }
    A.cv.style.cursor = 'grab'; A.cv.style.touchAction = 'none';
    A.cv.addEventListener('pointerdown', function (e) { drag = true; A.cv.setPointerCapture(e.pointerId); pos(e); });
    A.cv.addEventListener('pointermove', function (e) { if (drag) pos(e); });
    A.cv.addEventListener('pointerup', function () { drag = false; });
    A.cv.addEventListener('pointercancel', function () { drag = false; });
    observer(gauche, function () { if (A.mesurer()) dessiner(); });
    maj();
  }

  /* ---------------------------------------------------------------- van der Pol : section de Poincaré */
  function Poincare(host) {
    var mu = 0.3, f = SYS.vdp.f, tr = null, xs = [], idx = 0;
    var box = el('div', 'duo dyn-duo'); host.appendChild(box);
    var gauche = el('div'), droite = el('div'); box.appendChild(gauche); box.appendChild(droite);
    var A = scene(gauche, 0.95, ['x', 'v'], [-3.4, 3.4, -5, 5]);
    var B = scene(droite, 0.95, ['x', 'x′'], [0, 3.2, 0, 3.2]);
    var self = { surveille: host, visible: true, anime: false };
    var retour = [], cycle = null, mult = null;
    /* application de premier retour : de (x,0) à la prochaine traversée descendante de {v = 0, x > 0} */
    function suivant(x0) {
      var x = x0, y = 0, dt = 0.01, t = 0, r, prev;
      for (var n = 0; n < 40000; n++) {
        prev = [x, y]; r = rk4(f, x, y, dt, { m: mu }); x = r[0]; y = r[1]; t += dt;
        if (t > 0.5 && prev[1] > 0 && y <= 0 && x > 0) { var a = prev[1] / (prev[1] - y); return prev[0] + a * (x - prev[0]); }
        if (!isFinite(x) || Math.abs(x) > 60) return NaN;
      }
      return NaN;
    }
    function calcRetour() {
      retour = [];
      for (var i = 1; i <= 64; i++) { var x0 = 3.2 * i / 64; retour.push([x0, suivant(x0)]); }
      cycle = null; mult = null;
      for (var j = 1; j < retour.length; j++) {
        var a = retour[j - 1], b = retour[j];
        if (isFinite(a[1]) && isFinite(b[1]) && (a[1] - a[0]) * (b[1] - b[0]) < 0) {
          var lo = a[0], hi = b[0];
          for (var k = 0; k < 40; k++) { var m = (lo + hi) / 2; var s = suivant(m) - m; if (s * ((suivant(lo) - lo)) > 0) lo = m; else hi = m; }
          cycle = (lo + hi) / 2; var h = 1e-3; mult = (suivant(cycle + h) - suivant(cycle - h)) / (2 * h); break;
        }
      }
    }
    function fond() {
      var g = A.ctx, W = A.W, H = A.H;
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#E2E8F0'; g.lineWidth = 1; g.beginPath(); g.moveTo(A.px(0), 0); g.lineTo(A.px(0), H); g.moveTo(0, A.py(0)); g.lineTo(W, A.py(0)); g.stroke();
      // champ léger
      var nx = Math.round(W / 34), ny = Math.round(H / 34);
      for (var i = 0; i < nx; i++) for (var j = 0; j < ny; j++) {
        var x = A.ix((i + 0.5) * W / nx), y = A.iy((j + 0.5) * H / ny), v = f(x, y, { m: mu }), vx = v[0] / 6.8 * W, vy = -v[1] / 10 * H, n = Math.hypot(vx, vy) || 1, L = 16, ux = vx / n, uy = vy / n, cx = A.px(x), cy = A.py(y);
        g.strokeStyle = g.fillStyle = 'rgba(100,116,139,.45)'; g.lineWidth = 1.1;
        g.beginPath(); g.moveTo(cx - ux * L / 2, cy - uy * L / 2); g.lineTo(cx + ux * L / 2, cy + uy * L / 2); g.stroke();
        var x1 = cx + ux * L / 2, y1 = cy + uy * L / 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - ux * 4.5 - uy * 2.3, y1 - uy * 4.5 + ux * 2.3); g.lineTo(x1 - ux * 4.5 + uy * 2.3, y1 - uy * 4.5 - ux * 2.3); g.closePath(); g.fill();
      }
      // section
      g.strokeStyle = '#B8680A'; g.lineWidth = 3; g.beginPath(); g.moveTo(A.px(0), A.py(0)); g.lineTo(A.px(3.4), A.py(0)); g.stroke();
      // cycle limite (calculé)
      if (cycle) {
        var x = cycle, y = 0, dt = 0.01; g.strokeStyle = 'rgba(0,108,101,.55)'; g.lineWidth = 3; g.beginPath(); g.moveTo(A.px(x), A.py(y));
        for (var n = 0; n < 40000; n++) { var r = rk4(f, x, y, dt, { m: mu }); var py0 = y; x = r[0]; y = r[1]; g.lineTo(A.px(x), A.py(y)); if (n > 50 && py0 > 0 && y <= 0 && x > 0) break; }
        g.stroke();
      }
    }
    function droiteFond() {
      var g = B.ctx, W = B.W, H = B.H;
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#94A3B8'; g.lineWidth = 1.5; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(B.px(0), B.py(0)); g.lineTo(B.px(3.2), B.py(3.2)); g.stroke(); g.setLineDash([]);
      g.strokeStyle = '#B8680A'; g.lineWidth = 2.6; g.beginPath(); var first = true;
      retour.forEach(function (q) { if (!isFinite(q[1])) return; var x = B.px(q[0]), y = B.py(q[1]); if (first) { g.moveTo(x, y); first = false; } else g.lineTo(x, y); });
      g.stroke();
      if (cycle) { g.fillStyle = '#006C65'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(B.px(cycle), B.py(cycle), 6, 0, TAU); g.fill(); g.stroke(); }
    }
    function dessiner() {
      fond(); droiteFond();
      var g = A.ctx;
      if (tr) {
        g.strokeStyle = '#970E53'; g.lineWidth = 2; g.lineJoin = 'round'; g.beginPath(); tr.pts.forEach(function (q, i) { var x = A.px(q[0]), y = A.py(q[1]); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke();
        g.fillStyle = '#970E53'; g.strokeStyle = '#fff'; g.lineWidth = 1.6; g.beginPath(); g.arc(A.px(tr.x), A.py(tr.y), 4.5, 0, TAU); g.fill(); g.stroke();
        xs.forEach(function (x) { g.fillStyle = '#B8680A'; g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.arc(A.px(x), A.py(0), 4, 0, TAU); g.fill(); g.stroke(); });
        var h = B.ctx;
        if (xs.length) {
          h.strokeStyle = '#970E53'; h.lineWidth = 1.5; h.beginPath(); h.moveTo(B.px(xs[0]), B.py(xs[0]));
          for (var i = 1; i < xs.length; i++) { h.lineTo(B.px(xs[i - 1]), B.py(xs[i])); h.lineTo(B.px(xs[i]), B.py(xs[i])); }
          h.stroke();
          h.fillStyle = '#970E53'; xs.forEach(function (x, i) { h.beginPath(); h.arc(B.px(x), B.py(x), 3, 0, TAU); h.fill(); });
        }
      }
    }
    function lancerTraj(x, y) {
      tr = { pts: [[x, y]], x: x, y: y, n: 0, prevy: y }; xs = [];
      self.anime = true; lancer();
    }
    self.pas = function () {
      if (!tr) { self.anime = false; return; }
      for (var s = 0; s < 3 && tr.n < 3200; s++) {
        var r = rk4(f, tr.x, tr.y, 0.02, { m: mu }), py = tr.y; tr.x = r[0]; tr.y = r[1]; tr.n++; tr.pts.push(r);
        if (py > 0 && tr.y <= 0 && tr.x > 0 && tr.n > 5) xs.push(tr.x);
      }
      if (tr.n >= 3200 || Math.abs(tr.x) > 20) self.anime = false;
      dessiner();
    };
    var ctl = el('div', 'dyn-ctl'); host.appendChild(ctl);
    var grid = el('div', 'ctl-grid2'); ctl.appendChild(grid);
    var info = el('p', 'fig-val dyn-info');
    slider(grid, 'non-linéarité <i>μ</i>', 0.1, 2, 0.05, mu, function (v) { return nf(v, 2); }, function (v) { mu = v; calcRetour(); texte(); lancerTraj(0.3, 0); });
    var btns = el('p', 'dyn-btns'); ctl.appendChild(btns);
    bouton(btns, '↺ Relancer depuis l\'origine', function () { lancerTraj(0.3, 0); });
    bouton(btns, '✦ Départ à l\'extérieur', function () { lancerTraj(3, 3.2); });
    host.appendChild(info);
    function texte() {
      info.innerHTML = cycle ? 'Le cycle coupe la section en <i>x</i>* ≈ ' + nf(cycle, 2) + '. Pente de l\'application de retour en ce point&nbsp;: <b>' + nf(mult, 3) + '</b> (inférieure à 1 en valeur absolue&nbsp;: le cycle est attractif).' : '';
    }
    A.cv.style.cursor = 'crosshair'; A.cv.style.touchAction = 'manipulation';
    A.cv.addEventListener('pointerdown', function (e) { var r = A.cv.getBoundingClientRect(); lancerTraj(A.ix(e.clientX - r.left), A.iy(e.clientY - r.top)); });
    observer(host, function () { var a = A.mesurer(), b = B.mesurer(); if (a || b) dessiner(); });
    calcRetour(); texte(); lancerTraj(0.3, 0); dessiner(); enregistrer(self);
  }

  /* ---------------------------------------------------------------- initialisation */
  function init() {
    [].forEach.call(document.querySelectorAll('.dyn-portrait'), function (h) {
      if (h.getAttribute('data-ok')) return; h.setAttribute('data-ok', '1');
      var nom = h.getAttribute('data-sys'), def = SYS[nom]; if (!def) return;
      if (h.hasAttribute('data-mini')) {
        var t = parseFloat(h.getAttribute('data-tau')), d = parseFloat(h.getAttribute('data-det')), seeds = [], k;
        for (k = 0; k < 8; k++) { var a = k / 8 * TAU + 0.2; seeds.push([2.2 * Math.cos(a), 2.2 * Math.sin(a)]); }
        for (k = 0; k < 4; k++) { var b = k / 4 * TAU + 0.6; seeds.push([0.8 * Math.cos(b), 0.8 * Math.sin(b)]); }
        Portrait(h, def, { mini: true, init: { t: t, d: d }, seeds: seeds, aspect: 1, maxW: 230 });
      } else Portrait(h, def, { simple: h.hasAttribute('data-simple'), bassins: h.hasAttribute('data-bassins'), sep: h.hasAttribute('data-sep') });
    });
    [].forEach.call(document.querySelectorAll('.dyn-trace'), function (h) { if (!h.getAttribute('data-ok')) { h.setAttribute('data-ok', '1'); Trace(h); } });
    [].forEach.call(document.querySelectorAll('.dyn-td'), function (h) { if (!h.getAttribute('data-ok')) { h.setAttribute('data-ok', '1'); TD(h); } });
    [].forEach.call(document.querySelectorAll('.dyn-poincare'), function (h) { if (!h.getAttribute('data-ok')) { h.setAttribute('data-ok', '1'); Poincare(h); } });
  }
  window.Dyn = { Portrait: Portrait, SYS: SYS, rk4: rk4, el: el, nf: nf, slider: slider, bouton: bouton, reserver: reserver, scene: scene, observer: observer, enregistrer: enregistrer, lancer: lancer, TAU: TAU, COUL: COUL, clamp: clamp };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
