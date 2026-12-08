/* Ondes de tension et de courant dans une ligne à deux conducteurs, et ampoule au bout de fils très longs.
   Conteneurs :  <div class="lg-fig"></div>   une ligne seule : source, ligne, charge
                 <div class="bc-fig"></div>   le montage complet : pile, ampoule et deux lignes en épingle à cheveux
   Nécessite dynsys.js (utilitaires communs). Le texte écrit ici est en HTML (pas de LaTeX), à la taille du texte de la page.

   Modèle. Une ligne sans pertes, d'impédance caractéristique Z, est découpée en N tronçons que la lumière parcourt en un pas de temps.
   Une onde « aller » f et une onde « retour » b se décalent d'un cran à chaque pas ; en chaque point,
        tension  V = f + b,     courant  I = (f − b)/Z.
   À l'entrée (source de tension Vs en série avec Rs) :   f₀ = Vs·Z/(Z + Rs) + Γs·b₀,   Γs = (Rs − Z)/(Rs + Z).
   À la sortie (charge RL) :                              b_N = Γl·f_N,                   Γl = (RL − Z)/(RL + Z).
   Les deux lignes en épingle à cheveux du montage complet sont identiques et en série avec la pile (U) et l'ampoule (R) : par symétrie, elles se
   ramènent à une seule ligne alimentée par Vs = U/2 à travers Rs = R/2 et court-circuitée à son extrémité (Γl = −1).
   Dans la ligne de gauche, la tension est opposée à celle de la ligne de droite (le conducteur supérieur est du côté de la borne « − » de la pile). */
(function () {
  'use strict';
  var D = window.Dyn;
  if (!D) return;
  var el = D.el, nf = D.nf, clamp = D.clamp, TAU = D.TAU;
  var BL = '#0B4F7C', OR = '#B8680A', PK = '#970E53', GR = '#006C65', GRIS = '#64748B', AXE = '#94A3B8', COND = '#64748B';
  var ZLIGNE = 830;

  function puiss10(e) { return Math.pow(10, e); }
  function ohm(r) { return (r >= 1000 ? nf(r / 1000, 2) + ' k' : nf(r, r < 10 ? 1 : 0) + ' ') + 'Ω'; }
  function pct(x) { var p = 100 * x; return nf(p, Math.abs(p) < 1 ? 2 : Math.abs(p) < 10 ? 1 : 0) + ' %'; }

  /* ---------------------------------------------------------------- moteur */
  function Reseau(N) {
    var f = new Float64Array(N + 1), b = new Float64Array(N + 1), pas = 0;
    return {
      N: N, f: f, b: b,
      pas: function () { return pas; },
      zero: function () { f.fill(0); b.fill(0); pas = 0; },
      avance: function (e, gs, gl) {
        var j;
        for (j = N; j >= 1; j--) f[j] = f[j - 1];
        for (j = 0; j < N; j++) b[j] = b[j + 1];
        f[0] = e + gs * b[0];
        b[N] = gl * f[N];
        pas++;
      },
      V: function (j) { return f[j] + b[j]; },
      I: function (j) { return f[j] - b[j]; }          // en unités de 1/Z
    };
  }

  /* ---------------------------------------------------------------- dessin */
  function fleche(g, x1, y1, x2, y2, col, lw, h) {
    var L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return;
    var a = Math.atan2(y2 - y1, x2 - x1); h = Math.min(h, L * 0.85);
    g.strokeStyle = col; g.fillStyle = col; g.lineWidth = lw; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2 - 0.6 * h * Math.cos(a), y2 - 0.6 * h * Math.sin(a)); g.stroke();
    g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - h * Math.cos(a - 0.42), y2 - h * Math.sin(a - 0.42)); g.lineTo(x2 - h * Math.cos(a + 0.42), y2 - h * Math.sin(a + 0.42)); g.closePath(); g.fill();
  }
  function champB(g, x, y, r, entrant) {       // ⊗ (entrant) ou ⊙ (sortant)
    if (r < 1.2) return;
    g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = 'rgba(255,255,255,.85)'; g.fill();
    g.strokeStyle = OR; g.lineWidth = 1.6; g.stroke();
    if (entrant) {
      var d = Math.max(1.3, r * 0.62);
      g.beginPath(); g.moveTo(x - d, y - d); g.lineTo(x + d, y + d); g.moveTo(x - d, y + d); g.lineTo(x + d, y - d); g.stroke();
    } else { g.beginPath(); g.arc(x, y, Math.max(1.2, r * 0.28), 0, TAU); g.fillStyle = OR; g.fill(); }
  }
  function signe(g, x, y, plus, col, alpha) {
    g.strokeStyle = col; g.globalAlpha = alpha; g.lineWidth = 1.6; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x - 3.5, y); g.lineTo(x + 3.5, y);
    if (plus) { g.moveTo(x, y - 3.5); g.lineTo(x, y + 3.5); }
    g.stroke(); g.globalAlpha = 1;
  }

  /* Dessine une ligne : nœud 0 en xa, nœud N en xb ; conducteurs en yt (haut) et yb (bas).
     o.vn : échelle de tension (V ↔ pleine hauteur) ; o.in : échelle de courant (Z·I) ; o.flip : tension opposée (ligne de gauche). */
  function tracerLigne(g, R, o) {
    var N = R.N, xa = o.xa, xb = o.xb, sg = xb > xa ? 1 : -1, L = Math.abs(xb - xa), gh = o.yb - o.yt, j, k, v, i, x, nA;
    function X(u) { return xa + (xb - xa) * u / N; }
    // fond : intensité du champ électrique
    for (j = 0; j < N; j++) {
      v = Math.abs(R.V(j)) / o.vn;
      if (v < 0.02) continue;
      g.fillStyle = 'rgba(11,79,124,' + (Math.min(1, v) * 0.30).toFixed(3) + ')';
      g.fillRect(Math.min(X(j), X(j + 1)) - 0.3, o.yt, Math.abs(X(j + 1) - X(j)) + 0.6, gh);
    }
    // conducteurs
    g.strokeStyle = COND; g.lineWidth = 3; g.lineCap = 'butt';
    g.beginPath(); g.moveTo(xa, o.yt); g.lineTo(xb, o.yt); g.moveTo(xa, o.yb); g.lineTo(xb, o.yb); g.stroke();
    nA = Math.max(3, Math.floor(L / 34));
    for (k = 0; k < nA; k++) {
      // charges de surface
      var u = (k + 0.5) / nA * N, j0 = Math.min(N - 1, Math.floor(u)), fr = u - j0;
      var Vloc = (R.V(j0) * (1 - fr) + R.V(j0 + 1) * fr) / o.vn * (o.flip ? -1 : 1);
      var Iloc = (R.I(j0) * (1 - fr) + R.I(j0 + 1) * fr) / o.in;
      x = xa + (xb - xa) * u / N;
      if (Math.abs(Vloc) > 0.03) {
        var al = Math.min(1, Math.abs(Vloc));
        signe(g, x - sg * 8, o.yt - 7, Vloc > 0, '#DC2626', al); signe(g, x - sg * 8, o.yb + 7, Vloc < 0, '#1D4ED8', al);
      }
      // courant : flèches sur les conducteurs (vers la droite en haut et vers la gauche en bas pour I > 0)
      var ci = Math.min(1, Math.abs(Iloc));
      if (ci > 0.04) {
        var s = Iloc > 0 ? 1 : -1, l = 6 + 8 * ci;
        fleche(g, x - s * l, o.yt, x + s * l, o.yt, '#334155', 1.8, 6);
        fleche(g, x + s * l, o.yb, x - s * l, o.yb, '#334155', 1.8, 6);
      }
      // champ électrique : flèche verticale (vers le bas si le conducteur du haut est au potentiel le plus haut)
      var xe = xa + (xb - xa) * ((k + 0.28) / nA), ve = (R.V(Math.min(N, Math.round((k + 0.28) / nA * N))) / o.vn) * (o.flip ? -1 : 1);
      if (Math.abs(ve) > 0.04) {
        var half = gh * 0.42 * Math.min(1, Math.abs(ve)), ym = (o.yt + o.yb) / 2;
        if (ve > 0) fleche(g, xe, ym - half, xe, ym + half, BL, 1.8, 7); else fleche(g, xe, ym + half, xe, ym - half, BL, 1.8, 7);
      }
      // champ magnétique : entrant dans la page si I > 0 (entre les deux conducteurs)
      var xbm = xa + (xb - xa) * ((k + 0.72) / nA), ib = (R.I(Math.min(N, Math.round((k + 0.72) / nA * N))) / o.in);
      if (Math.abs(ib) > 0.01) champB(g, xbm, (o.yt + o.yb) / 2, 2 + 8 * Math.sqrt(Math.min(1, Math.abs(ib))), ib > 0);
      // vecteur de Poynting : V·I, vers l'extrémité (sens sg) si V·I > 0
      var xs = xa + (xb - xa) * ((k + 0.5) / nA), pi = R.V(Math.min(N, Math.round((k + 0.5) / nA * N))) * R.I(Math.min(N, Math.round((k + 0.5) / nA * N))) / (o.pn || o.vn * o.in * 0.5);
      if (Math.abs(pi) > 0.003) {
        var lp = Math.min(1, Math.abs(pi)) * Math.min(34, L / nA * 1.05) * 0.5, ys = o.yt + gh * 0.78, dd = pi > 0 ? 1 : -1;
        fleche(g, xs - dd * sg * lp, ys, xs + dd * sg * lp, ys, PK, 3.4, 9);
      }
    }
  }

  /* Tracé de la ligne seule (organisation en colonnes : champ électrique, puis intensité et Poynting, puis champ magnétique).
     o.vn : échelle de tension ; o.in : échelle de courant (Z·I). */
  function tracerLigne2(g, R, o) {
    var N = R.N, xa = o.xa, xb = o.xb, L = xb - xa, gh = o.yb - o.yt, ym = (o.yt + o.yb) / 2, j, k;
    function X(u) { return xa + L * u / N; }
    function ech(fn, u) { var j0 = Math.min(N - 1, Math.max(0, Math.floor(u))), fr = clamp(u - j0, 0, 1); return fn(j0) * (1 - fr) + fn(j0 + 1) * fr; }
    // fond : intensité du champ électrique entre les conducteurs
    for (j = 0; j < N; j++) {
      var v = Math.abs(R.V(j)) / o.vn; if (v < 0.02) continue;
      var x0 = Math.round(X(j)), x1 = Math.round(X(j + 1));
      g.fillStyle = 'rgba(11,79,124,' + (Math.min(1, v) * 0.2).toFixed(3) + ')'; g.fillRect(x0, o.yt, x1 - x0, gh);
    }
    // conducteurs
    g.strokeStyle = '#475569'; g.lineWidth = 3.2; g.lineCap = 'butt';
    g.beginPath(); g.moveTo(xa, o.yt); g.lineTo(xb, o.yt); g.moveTo(xa, o.yb); g.lineTo(xb, o.yb); g.stroke();
    // charges de surface
    var nS = Math.max(4, Math.floor(L / 26));
    for (k = 0; k < nS; k++) {
      var us = (k + 0.5) / nS * N, vl = ech(function (q) { return R.V(q); }, us) / o.vn, xs = X(us);
      if (Math.abs(vl) < 0.03) continue;
      var al = Math.min(1, Math.abs(vl) * 1.2);
      signe(g, xs, o.yt - 11, vl > 0, '#DC2626', al); signe(g, xs, o.yb + 11, vl < 0, '#1D4ED8', al);
    }
    // une colonne par maille : E (à 15 %), intensité et Poynting (à 50 %), B (à 85 %)
    var nA = Math.max(3, Math.floor(L / 58)), cw = L / nA;
    for (k = 0; k < nA; k++) {
      var uE = (k + 0.12) / nA * N, uP = (k + 0.5) / nA * N, uB = (k + 0.88) / nA * N;
      var ve = ech(function (q) { return R.V(q); }, uE) / o.vn;
      if (Math.abs(ve) > 0.04) {
        var half = (gh / 2 - 9) * Math.min(1, Math.abs(ve)), xe = X(uE);
        if (ve > 0) fleche(g, xe, ym - half, xe, ym + half, BL, 1.7, 7); else fleche(g, xe, ym + half, xe, ym - half, BL, 1.7, 7);
      }
      var il = ech(function (q) { return R.I(q); }, uP) / o.in, xp = X(uP), vp = ech(function (q) { return R.V(q); }, uP);
      if (Math.abs(il) > 0.04) {
        var s = il > 0 ? 1 : -1, l = 5 + 9 * Math.min(1, Math.abs(il));
        fleche(g, xp - s * l, o.yt + 9, xp + s * l, o.yt + 9, OR, 2, 7);
        fleche(g, xp + s * l, o.yb - 9, xp - s * l, o.yb - 9, OR, 2, 7);
      }
      var pi = vp * ech(function (q) { return R.I(q); }, uP) / (o.vn * o.in);
      if (Math.abs(pi) > 0.004) {
        var lp = Math.min(1, Math.abs(pi) * 1.4) * cw * 0.27, dd = pi > 0 ? 1 : -1;
        fleche(g, xp - dd * lp, ym, xp + dd * lp, ym, PK, 3, 9);
      }
      var ib = ech(function (q) { return R.I(q); }, uB) / o.in;
      if (Math.abs(ib) > 0.01 && X(uB) < xb - 14) champB(g, X(uB), ym, 2 + 6 * Math.sqrt(Math.min(1, Math.abs(ib))), ib > 0);
    }
  }

  function scene(parent, hauteur) {
    var S = D.scene(parent, 1, null, [0, 1, 0, 1]);
    S.labs = {};
    S.mesurer = function () {
      var w = Math.max(220, S.wrap.clientWidth || 300), h = hauteur(w), d = Math.min(3, Math.max(2, window.devicePixelRatio || 1));
      if (w === S.W && h === S.H) return false;
      S.W = w; S.H = h; S.cv.width = Math.round(w * d); S.cv.height = Math.round(h * d); S.cv.style.width = w + 'px'; S.cv.style.height = h + 'px';
      S.ctx.setTransform(d, 0, 0, d, 0, 0);
      return true;
    };
    S.W = 0; S.H = 0; S.mesurer();
    return S;
  }
  function etiquette(S, id, col) {
    if (!S.labs[id]) { var e = el('span', 'sch-l dyn-etq', ''); e.style.color = col || GRIS; e.style.background = 'rgba(255,255,255,.8)'; e.style.padding = '0 2px'; S.wrap.appendChild(e); S.labs[id] = e; }
    return S.labs[id];
  }
  function poser(e, left, top, ax, ay, html) {
    e.style.left = left.toFixed(1) + 'px'; e.style.top = top.toFixed(1) + 'px'; e.style.right = 'auto'; e.style.bottom = 'auto';
    e.style.transform = 'translate(' + (-100 * ax) + '%, ' + (-100 * ay) + '%)';
    if (e.innerHTML !== html) e.innerHTML = html;
  }
  function curseurs(host) {
    var c = el('div', 'jm-curs');
    host.appendChild(c);
    return function (nom, min, max, step, val, fmt, cb) {
      var lb = el('label', 'jm-cur'), n = el('span', 'jm-nom', nom), o = el('output', 'jm-val'), inp = el('input');
      inp.type = 'range'; inp.min = min; inp.max = max; inp.step = step; inp.value = val;
      function maj(v) { o.innerHTML = fmt(v); }
      inp.addEventListener('input', function () { maj(+inp.value); cb(+inp.value); });
      lb.appendChild(n); lb.appendChild(o); lb.appendChild(inp); c.appendChild(lb); maj(val);
      return { set: function (v) { inp.value = v; maj(v); } };
    };
  }
  function cartes(host, liste) {
    var lect = el('div', 'jm-lect'), r = {};
    liste.forEach(function (c) {
      var d = el('div', 'jm-carte'), k = el('span', 'jm-k', c[1]), v = el('span', 'jm-v');
      d.appendChild(k); d.appendChild(v); lect.appendChild(d); r[c[0]] = v;
    });
    host.appendChild(lect);
    return r;
  }
  function reduit() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  /* ================================================================ 1. une ligne seule */
  function Ligne(host) {
    var N = 80, R = Reseau(N), rs = 1, rl = 0, joue = !reduit(), acc = 0, dernier = 0, vit = 1, echelle = 1.2, libre = false;
    function gam(r) { return r === 0 ? -1 : r === Infinity ? 1 : (r - 1) / (r + 1); }      // r = résistance / Z
    function e0() { return 1 / (1 + rs); }                                                    // Vs = 1, Z = 1 : onde émise à l'entrée
    function pas() { R.avance(e0(), gam(rs), gam(rl)); }
    // fin du rebond : l'onde a atteint la charge (N pas) puis, si elle y est réfléchie, est revenue à la source (2N pas)
    function fin() { return Math.abs(gam(rl)) < 0.01 ? N : 2 * N; }

    var A = scene(host, function (w) { return clamp(Math.round(w * 0.46), 190, 250); });
    A.cv.setAttribute('aria-label', 'Ligne à deux conducteurs : champ électrique, champ magnétique et vecteur de Poynting entre les conducteurs, pendant qu\'une impulsion de tension se propage.');
    var leg1 = el('div', 'jm-leg');
    leg1.innerHTML = '<span><i class="jm-pt" style="background:' + BL + '"></i><span>champ électrique <i>E</i></span></span>'
      + '<span><i class="jm-pt" style="background:#fff;border:2px solid ' + OR + '"></i><span>champ magnétique <i>B</i> (entrant)</span></span>'
      + '<span><i class="jm-tr jm-plein" style="border-color:' + OR + '"></i><span>courant <i>i</i></span></span>'
      + '<span><i class="jm-pt" style="background:' + PK + '"></i><span>vecteur de Poynting</span></span>';
    host.appendChild(leg1);
    var G = scene(host, function (w) { return clamp(Math.round(w * 0.42), 170, 230); });
    G.cv.setAttribute('aria-label', 'Tension et courant le long de la ligne');
    G.cv.parentNode.style.marginTop = '0.5em';

    var leg = el('div', 'jm-leg');
    leg.innerHTML = '<span><i class="jm-tr jm-plein" style="border-color:' + BL + '"></i><span>tension <i>u</i></span></span>'
      + '<span><i class="jm-tr" style="border-color:' + OR + '"></i><span>courant, tracé en <i>Z</i><sub>c</sub><i>i</i></span></span>';
    host.appendChild(leg);

    var car = cartes(host, [['t', 'Temps écoulé (<i>T</i> = 2<i>ℓ</i>/<i>c</i>)'], ['v', 'Tension <i>u</i> à l\'entrée de la ligne'], ['i', 'Courant à l\'entrée, en <i>Z</i><sub>c</sub><i>i</i>']]);
    var curs = curseurs(host), btns = el('p', 'dyn-btns jm-btns');
    host.appendChild(btns);
    function nomR(r) { return r === 0 ? 'court-circuit' : r === Infinity ? 'ouverte' : nf(r, r < 1 ? 2 : 1) + ' <i>Z</i><sub>c</sub>'; }
    var sS = curseur2('résistance de la source <i>R</i><sub>s</sub>', -0.7, 0.7, 0.01, Math.log10(rs), function (v) { return nf(puiss10(v), 2) + ' <i>Z</i><sub>c</sub>'; }, function (v) { rs = puiss10(v); relance(); });
    var sL = curseur2('résistance de la charge <i>R</i><sub>ch</sub>', -1.5, 1.5, 0.01, -1.5, function (v) { return v <= -1.49 ? 'court-circuit' : v >= 1.49 ? 'ouverte' : nf(puiss10(v), 2) + ' <i>Z</i><sub>c</sub>'; }, function (v) { rl = v <= -1.49 ? 0 : v >= 1.49 ? Infinity : puiss10(v); relance(); });
    var sV = curseur2('vitesse', -1, 1.3, 0.01, 0, function (v) { return '× ' + nf(puiss10(v), puiss10(v) < 10 ? 1 : 0); }, function (v) { vit = puiss10(v); });
    function curseur2() { return curs.apply(null, arguments); }
    // Échelle d'affichage fixée une fois pour toutes : maximum de |u| et |i| atteint pendant tout le rebond (calculé d'avance),
    // pour que les flèches ne changent pas de taille d'un seul coup quand l'onde réfléchie se superpose à l'onde incidente.
    function echelleFixe() {
      var Q = Reseau(N), n = 3 * N, k, j, pk = 0;
      for (k = 0; k < n; k++) {
        Q.avance(e0(), gam(rs), gam(rl));
        for (j = 0; j <= N; j++) pk = Math.max(pk, Math.abs(Q.V(j)), Math.abs(Q.I(j)));
      }
      return Math.max(1.2, pk / e0() * 1.05);
    }
    function relance() { R.zero(); echelle = echelleFixe(); acc = 0; libre = false; dessiner(); }
    var bJoue = D.bouton(btns, '', function () {
      if (!joue && R.pas() >= fin() && !libre) libre = true;          // après la fin du rebond : poursuite à la demande
      joue = !joue; self.anime = joue; if (joue) { dernier = 0; D.lancer(); } maj(); dessiner();
    });
    bJoue.className = 'jm-large';
    D.bouton(btns, '↺ Relancer', function () { relance(); joue = true; self.anime = true; dernier = 0; D.lancer(); maj(); });
    D.bouton(btns, 'Court-circuit', function () { rl = 0; sL.set(-1.5); relance(); });
    D.bouton(btns, 'Extrémité ouverte', function () { rl = Infinity; sL.set(1.5); relance(); });
    D.bouton(btns, 'Charge adaptée', function () { rl = 1; sL.set(0); relance(); });
    function maj() { bJoue.textContent = joue ? '⏸ Pause' : (R.pas() >= fin() && !libre ? '▶ Poursuivre' : '▶ Lecture'); }
    maj(); echelle = echelleFixe();

    var self = { surveille: host, visible: true, anime: joue };
    self.pas = function () {
      var t = performance.now(); if (!dernier) dernier = t;
      var dt = Math.min(0.05, (t - dernier) / 1000); dernier = t;
      acc += dt * vit * N / 3;
      while (acc >= 1) {
        pas(); acc -= 1;
        if (!libre && R.pas() >= fin()) { joue = false; self.anime = false; acc = 0; break; }   // le rebond est terminé : le temps s'arrête
      }
      maj(); dessiner();
    };

    function dessiner() {
      var g = A.ctx, W = A.W, H = A.H, ex = e0(), j, pk = 0;
      for (j = 0; j <= N; j++) pk = Math.max(pk, Math.abs(R.V(j)), Math.abs(R.I(j)));
      echelle = Math.max(echelle, pk / ex * 1.05);
      var vn = echelle * ex, yt = 32, yb = H - 46, xa = 64, xb = W - 56, ym = (yt + yb) / 2, xp = xa - 30;
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      tracerLigne2(g, R, { xa: xa, xb: xb, yt: yt, yb: yb, vn: vn, in: vn });
      // source : deux plaques (la plus longue est la borne +) reliées aux conducteurs
      g.strokeStyle = '#475569'; g.lineWidth = 3.2; g.lineCap = 'round'; g.lineJoin = 'round';
      g.beginPath(); g.moveTo(xa, yt); g.lineTo(xp, yt); g.lineTo(xp, ym - 4); g.moveTo(xa, yb); g.lineTo(xp, yb); g.lineTo(xp, ym + 4); g.stroke();
      g.lineWidth = 2.8; g.beginPath(); g.moveTo(xp - 12, ym - 4); g.lineTo(xp + 12, ym - 4); g.stroke();
      g.lineWidth = 3.6; g.beginPath(); g.moveTo(xp - 6, ym + 4); g.lineTo(xp + 6, ym + 4); g.stroke();
      signe(g, xp - 20, ym - 4, true, '#DC2626', 1); signe(g, xp - 20, ym + 4, false, '#1D4ED8', 1);
      // charge
      g.strokeStyle = '#475569'; g.lineWidth = 3.2; g.beginPath();
      if (rl === 0) { g.moveTo(xb, yt); g.lineTo(xb, yb); g.stroke(); }
      else if (rl !== Infinity) {
        g.moveTo(xb, yt); g.lineTo(xb, ym - 16); g.moveTo(xb, ym + 16); g.lineTo(xb, yb); g.stroke();
        g.fillStyle = '#fff'; g.fillRect(xb - 7, ym - 16, 14, 32);
        g.lineWidth = 2.6; g.lineJoin = 'miter'; g.strokeRect(xb - 7, ym - 16, 14, 32);
      } else {
        [yt, yb].forEach(function (y) { g.beginPath(); g.arc(xb, y, 3.6, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 2.4; g.stroke(); });
      }
      poser(etiquette(A, 'src', GRIS), xp, yb + 28, 0.5, 0, 'source');
      poser(etiquette(A, 'chg', GRIS), W - 4, yb + 28, 1, 0, rl === Infinity ? 'extrémité ouverte' : rl === 0 ? 'court-circuit' : 'ampoule, <i>R</i><sub>ch</sub>');

      // graphe de u et de Z·i
      var q = G.ctx, w2 = G.W, h2 = G.H, ml = 40, mr = 14, mt = 28, mb = 38, ox = ml, oy = h2 - mb, ymax = echelle, X = function (u) { return ox + u / N * (w2 - ml - mr); }, Y = function (y) { return mt + (1 - (y / ymax + 1) / 2) * (oy - mt); };
      q.fillStyle = '#fff'; q.fillRect(0, 0, w2, h2);
      q.font = '13px sans-serif'; q.textBaseline = 'middle'; q.textAlign = 'right'; q.lineWidth = 1;
      var pasY = ymax > 3 ? 2 : 1, yy;
      for (yy = -Math.floor(ymax / pasY) * pasY; yy <= ymax + 1e-9; yy += pasY) {
        q.strokeStyle = yy === 0 ? AXE : '#EEF2F6'; q.beginPath(); q.moveTo(ox, Y(yy)); q.lineTo(w2 - mr, Y(yy)); q.stroke();
        q.fillStyle = GRIS; q.fillText(nf(yy, 0), ox - 6, Y(yy));
      }
      q.strokeStyle = AXE; q.lineWidth = 1.4; q.beginPath(); q.moveTo(ox, mt); q.lineTo(ox, oy + 4); q.moveTo(w2 - mr, Y(0) - 4); q.lineTo(w2 - mr, Y(0) + 4); q.stroke();
      function courbe(fn, col, dash) {
        q.strokeStyle = col; q.lineWidth = 2.4; q.lineJoin = 'round'; q.setLineDash(dash || []); q.beginPath();
        for (j = 0; j <= N; j++) { var yv = fn(j) / ex; if (j) q.lineTo(X(j), Y(yv)); else q.moveTo(X(j), Y(yv)); }
        q.stroke(); q.setLineDash([]);
      }
      courbe(function (j) { return R.I(j); }, OR, [6, 4]);
      courbe(function (j) { return R.V(j); }, BL);
      q.fillStyle = GRIS; q.textBaseline = 'top'; q.textAlign = 'center';
      q.font = 'italic 13px sans-serif'; q.textAlign = 'left'; q.fillText('x = 0', ox - 4, oy + 8); q.textAlign = 'right'; q.fillText('x = ℓ', w2 - mr + 4, oy + 8);
      poser(etiquette(G, 'gx', GRIS), (ox + w2 - mr) / 2, h2 - 2, 0.5, 1, 'position le long de la ligne');
      poser(etiquette(G, 'gy', GRIS), 4, 2, 0, 0, 'en unités de <i>u</i><sub>+</sub>');

      var T = 2 * N;
      car.t.textContent = nf(R.pas() / T, 2) + ' T';
      car.v.innerHTML = nf(R.V(0) / ex, 2) + ' <i>u</i><sub>+</sub>';
      car.i.innerHTML = nf(R.I(0) / ex, 2) + ' <i>u</i><sub>+</sub>';
    }
    D.observer(A.wrap, function () { var a = A.mesurer(), b = G.mesurer(); if (a || b) dessiner(); });
    dessiner(); D.enregistrer(self);
    if (joue) D.lancer();
    return self;
  }

  /* ================================================================ 2. le montage complet */
  function Boucle(host) {
    var N = 50, R = Reseau(N), r = 1.06, joue = !reduit(), acc = 0, dernier = 0, vit = 1;     // r = R / Z
    function e0() { return 1 / (2 + r); }                       // U = 1, Z = 1 : onde émise = U·Z/(2Z + R)
    function gs() { return (r - 2) / (r + 2); }
    function pas() { R.avance(e0() * 1, gs(), -1); }          // Vs = U/2, Rs = R/2  =>  Vs·Z/(Z + Rs) = U·Z/(2Z + R)

    var S = scene(host, function (w) { return clamp(Math.round(w * 0.5), 190, 250); });
    S.cv.setAttribute('aria-label', 'Montage complet : pile en haut au centre, ampoule en bas au centre, deux longues lignes de part et d\'autre avec leurs champs électrique et magnétique et le vecteur de Poynting.');
    var leg = el('div', 'jm-leg');
    leg.innerHTML = '<span><i class="jm-pt" style="background:' + BL + '"></i><span>champ électrique <i>E</i></span></span>'
      + '<span><i class="jm-pt" style="background:#fff;border:2px solid ' + OR + '"></i><span>champ magnétique <i>B</i> (entrant)</span></span>'
      + '<span><i class="jm-pt" style="background:' + PK + '"></i><span>vecteur de Poynting</span></span>';
    host.appendChild(leg);

    // bilan de puissance, rapporté à la puissance nominale U²/R
    var bil = el('div', 'bc-bilan'), lignes = {};
    [['pile', 'Fournie par la pile', OR], ['amp', 'Reçue par l\'ampoule', PK], ['lig', 'Envoyée dans les lignes', BL]].forEach(function (c) {
      var rw = el('div', 'bc-rang'), nm = el('span', 'bc-nom', c[1]), tr = el('span', 'bc-piste'), fl = el('i', 'bc-barre'), v = el('span', 'bc-val');
      fl.style.background = c[2]; tr.appendChild(fl); rw.appendChild(nm); rw.appendChild(tr); rw.appendChild(v); bil.appendChild(rw);
      lignes[c[0]] = { fl: fl, v: v };
    });
    host.appendChild(bil);
    var car = cartes(host, [['t', 'Temps écoulé'], ['i', 'Courant (% du final)']]);
    var curs = curseurs(host), btns = el('p', 'dyn-btns jm-btns');
    host.appendChild(btns);
    var sR = curs('résistance de l\'ampoule <i>R</i>', -1.5, 1.2, 0.01, Math.log10(r), function (v) { return ohm(puiss10(v) * ZLIGNE); }, function (v) { r = puiss10(v); relance(); });
    curs('vitesse', -1, 1.7, 0.01, 0, function (v) { return '× ' + nf(puiss10(v), puiss10(v) < 10 ? 1 : 0); }, function (v) { vit = puiss10(v); });
    function relance() { R.zero(); acc = 0; dessiner(); }
    var bJoue = D.bouton(btns, '', function () { joue = !joue; self.anime = joue; if (joue) { dernier = 0; D.lancer(); } maj(); dessiner(); });
    bJoue.className = 'jm-large';
    D.bouton(btns, '↺ Fermer l\'interrupteur', function () { relance(); joue = true; self.anime = true; dernier = 0; D.lancer(); maj(); });
    D.bouton(btns, '⏭ Régime établi', function () {
      var k = 0, i0 = 0, i1;
      while (k < 400000) { pas(); k++; i1 = R.I(0); if (k % (2 * N) === 0) { if (Math.abs(i1 - i0) < 1e-9) break; i0 = i1; } }
      joue = false; self.anime = false; maj(); dessiner();
    });
    D.bouton(btns, 'Ampoule 6 V, 1 W', function () { r = 36 / ZLIGNE; sR.set(Math.log10(r)); relance(); });
    D.bouton(btns, 'Ampoule 230 V, 60 W', function () { r = 880 / ZLIGNE; sR.set(Math.log10(r)); relance(); });
    D.bouton(btns, 'Ampoule de 10 kΩ', function () { r = 10000 / ZLIGNE; sR.set(Math.log10(r)); relance(); });
    function maj() { bJoue.textContent = joue ? '⏸ Pause' : '▶ Lecture'; }
    maj();

    var self = { surveille: host, visible: true, anime: joue };
    self.pas = function () {
      var t = performance.now(); if (!dernier) dernier = t;
      var dt = Math.min(0.05, (t - dernier) / 1000); dernier = t;
      acc += dt * vit * N / 3;
      while (acc >= 1) { pas(); acc -= 1; }
      dessiner();
    };

    function dessiner() {
      var g = S.ctx, W = S.W, H = S.H, cx = W / 2, wc = clamp(W * 0.2, 60, 96), yt = 46, yb = H - 46, xl = 10, xr = W - 10;
      var iFin = 1 / r;                                    // U/R en unités de U/Z... (U = 1, Z = 1)
      var vn = e0(), inn = iFin, pn = vn * vn;           // échelles : tension émise, courant final, puissance d'une ligne
      var I0 = R.I(0), x = I0 / iFin;                    // x = R·I/U
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      // lignes : celle de droite (tension V) et celle de gauche (tension opposée)
      tracerLigne(g, R, { xa: cx + wc / 2, xb: xr, yt: yt, yb: yb, vn: vn, in: inn, pn: pn, flip: false });
      tracerLigne(g, R, { xa: cx - wc / 2, xb: xl, yt: yt, yb: yb, vn: vn, in: inn, pn: pn, flip: true });
      // extrémités court-circuitées
      g.strokeStyle = COND; g.lineWidth = 4; g.beginPath(); g.moveTo(xr, yt); g.lineTo(xr, yb); g.moveTo(xl, yt); g.lineTo(xl, yb); g.stroke();
      // centre : conducteurs, pile (haut) et ampoule (bas)
      g.lineWidth = 3.6; g.beginPath(); g.moveTo(cx - wc / 2, yt); g.lineTo(cx - 6, yt); g.moveTo(cx + 6, yt); g.lineTo(cx + wc / 2, yt); g.moveTo(cx - wc / 2, yb); g.lineTo(cx - 12, yb); g.moveTo(cx + 12, yb); g.lineTo(cx + wc / 2, yb); g.stroke();
      g.lineWidth = 2.6; g.beginPath(); g.moveTo(cx - 6, yt - 6); g.lineTo(cx - 6, yt + 6); g.stroke();
      g.beginPath(); g.moveTo(cx + 6, yt - 12); g.lineTo(cx + 6, yt + 12); g.stroke();
      var lum = Math.min(1, x * x);
      g.beginPath(); g.arc(cx, yb, 12, 0, TAU); g.fillStyle = 'rgba(251,191,36,' + (0.15 + 0.85 * lum).toFixed(2) + ')'; g.fill(); g.strokeStyle = OR; g.lineWidth = 2.2; g.stroke();
      g.beginPath(); g.moveTo(cx - 8.5, yb - 8.5); g.lineTo(cx + 8.5, yb + 8.5); g.moveTo(cx - 8.5, yb + 8.5); g.lineTo(cx + 8.5, yb - 8.5); g.lineWidth = 1.6; g.stroke();
      // centre : E horizontal (de la moitié « + » vers la moitié « − »), B entrant, S de la pile vers l'ampoule
      var gh = yb - yt;
      fleche(g, cx + wc * 0.42, yt + gh * 0.3, cx - wc * 0.42, yt + gh * 0.3, BL, 1.8, 7);
      fleche(g, cx + wc * 0.42, yt + gh * 0.62, cx - wc * 0.42, yt + gh * 0.62, BL, 1.8, 7);
      if (Math.abs(x) > 0.01) {
        champB(g, cx - wc * 0.3, yt + gh * 0.46, 2 + 8 * Math.sqrt(Math.min(1, Math.abs(x))), x > 0);
        champB(g, cx + wc * 0.3, yt + gh * 0.46, 2 + 8 * Math.sqrt(Math.min(1, Math.abs(x))), x > 0);
        var ls = Math.min(1, Math.abs(x * x)) * (gh - 36);
        if (ls > 3) fleche(g, cx, yt + 20, cx, yt + 20 + ls, PK, 3.6, 10);
      }
      // étiquettes
      poser(etiquette(S, 'pile', GRIS), cx, yt - 14, 0.5, 1, 'pile');
      poser(etiquette(S, 'amp', OR), cx, yb + 17, 0.5, 0, 'ampoule');
      poser(etiquette(S, 'lg', GRIS), (xl + cx - wc / 2) / 2, yb + 17, 0.5, 0, (W < 420 ? 'gauche' : 'ligne de gauche'));
      poser(etiquette(S, 'ld', GRIS), (xr + cx + wc / 2) / 2, yb + 17, 0.5, 0, (W < 420 ? 'droite' : 'ligne de droite'));

      // bilan de puissance : P_pile = U·I, P_ampoule = R·I², P_lignes = (U − R·I)·I ; unité U²/R
      var pp = x, pa = x * x, pl = x - x * x, T = 2 * N;
      function barre(l, val) {
        var lo = -0.5, hi = 1.5, a = clamp(Math.min(0, val), lo, hi), b2 = clamp(Math.max(0, val), lo, hi);
        l.fl.style.left = ((Math.min(a, 0) - lo) / (hi - lo) * 100) + '%';
        l.fl.style.width = (((val >= 0 ? b2 : -a)) / (hi - lo) * 100) + '%';
        l.v.textContent = pct(val);
      }
      barre(lignes.pile, pp); barre(lignes.amp, pa); barre(lignes.lig, pl);
      car.t.textContent = nf(R.pas() / T, 2) + ' T';
      car.i.textContent = pct(x);
    }
    D.observer(S.wrap, function () { if (S.mesurer()) dessiner(); });
    dessiner(); D.enregistrer(self);
    if (joue) D.lancer();
    return self;
  }

  function init() {
    var h = document.querySelectorAll('.lg-fig, .bc-fig'), i;
    for (i = 0; i < h.length; i++) if (!h[i].dataset.pret) { h[i].dataset.pret = '1'; if (h[i].classList.contains('lg-fig')) Ligne(h[i]); else Boucle(h[i]); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
