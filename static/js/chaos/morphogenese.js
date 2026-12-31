/* Chaos, page « Morphogenèse » : les figures planes ajoutées à morpho.js.
   Conteneurs (remplis par ce script) :
     mp-feu       une prairie, un feu et des pompiers plus ou moins rapides (activateur et inhibiteur)
     mp-poisson   un poisson qui grandit : rayures étirées comme une photo, ou refaites par la réaction
   Les deux emploient le modèle de Gierer et Meinhardt en dimension 1, comme mo-turing.
   Nécessite dynsys.js et tqc/commun.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC;
  if (!D || !T) return;
  var C = T.C, nf = D.nf, clamp = D.clamp, TAU = D.TAU, A = 0.1, G = 4;
  var fr = function (h) { return h.replace(/ ([:;?!%])/g, '\u00a0$1'); };

  /* u : activateur, v : inhibiteur, bords étanches ; avance de t dans un milieu de longueur L */
  function Milieu(N) { this.N = N; this.u = new Float64Array(N); this.v = new Float64Array(N); this.a = new Float64Array(N); this.b = new Float64Array(N); }
  Milieu.prototype.neuf = function (bruit) { for (var i = 0; i < this.N; i++) { this.u[i] = 1 + A + bruit * (Math.random() - 0.5); this.v[i] = (1 + A) * (1 + A); } };
  Milieu.prototype.avancer = function (t, L, d) {
    var N = this.N, dx2 = L * L / N / N, n = Math.ceil(t / (0.21 * dx2 / Math.max(1, d))), h = t / n, i, k, x, y, l, r;
    for (k = 0; k < n; k++) {
      var u = this.u, v = this.v, a = this.a, b = this.b;
      for (i = 0; i < N; i++) { l = i ? i - 1 : 0; r = i < N - 1 ? i + 1 : i; x = u[i]; y = v[i]; a[i] = x + h * ((u[l] - 2 * x + u[r]) / dx2 + G * (A - x + x * x / y)); b[i] = y + h * (d * (v[l] - 2 * y + v[r]) / dx2 + G * (x * x - y)); }
      this.u = a; this.a = u; this.v = b; this.b = v;
    }
  };

  /* ---------------------------------------------------------------- le feu et les pompiers */
  function Feu(host) {
    var L = 36, N = 180, d = 14, M = new Milieu(N), t = 0, Z = T.cadre(host, function (w) { return w < 480 ? 0.62 : 0.4; }, [0, 1, 0, 1], 'Une prairie en feu : flammes au-dessus du sol, eau des pompiers au-dessous', 720); Z.wrap.classList.add('ch-rond');
    T.etq(Z, 'le feu', 0.02, 0.92, 's', '#9A3412'); T.etq(Z, 'l\'eau des pompiers', 0.02, 0.05, 's', '#0B4F7C');
    var info = T.infos(host, 'Les pompiers sont trop lents&nbsp;: ils n\'arrivent pas avant le feu, et tout redevient uniforme.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl), F = [], i;
    for (i = 0; i < 90; i++) F.push([(i + 0.5) / 90 + (Math.random() - 0.5) * 0.006, 0.8 + 0.4 * Math.random(), TAU * Math.random()]);
    D.slider(gr, 'vitesse des pompiers, comparée à celle du feu', 1, 20, 1, d, function (v) { return '× ' + nf(v, 0); }, function (v) { d = v; neuf(); });
    D.bouton(b, 'Une étincelle au milieu', function () { neuf(); });
    function etincelle(x) { for (var j = 0; j < N; j++) M.u[j] += 1.1 * Math.exp(-Math.pow(((j + 0.5) / N - x) * L / 0.7, 2)); }
    function neuf() { M.neuf(0); etincelle(0.5); t = 0; an.anime = true; D.lancer(); dessiner(); }
    function dessiner() {
      var g = Z.ctx, W = Z.W, H = Z.H, sol = H * 0.7, q, j, max = 0, min = 9; g.clearRect(0, 0, W, H);
      q = g.createLinearGradient(0, 0, 0, sol); q.addColorStop(0, '#DCE9F3'); q.addColorStop(1, '#FBEBD3'); g.fillStyle = q; g.fillRect(0, 0, W, sol); q = g.createLinearGradient(0, sol, 0, H); q.addColorStop(0, '#8FAE6B'); q.addColorStop(0.12, '#E9E3D2'); q.addColorStop(1, '#F3EFE4'); g.fillStyle = q; g.fillRect(0, sol, W, H - sol);
      g.beginPath(); g.moveTo(0, sol + 4); for (j = 0; j < N; j++) g.lineTo(W * (j + 0.5) / N, sol + 4 + (H - sol) * 0.27 * Math.min(3.2, M.v[j])); g.lineTo(W, sol + 4); g.closePath(); g.fillStyle = 'rgba(11,79,124,.32)'; g.fill(); g.strokeStyle = C.bleu; g.lineWidth = 2; g.stroke();
      F.forEach(function (f) { var u = M.u[clamp(Math.floor(f[0] * N), 0, N - 1)], x = f[0] * W, h = sol * 0.36 * u * f[1] * (1 + 0.09 * Math.sin(9 * t + f[2])), l = W / 90 * (0.5 + 0.35 * u); if (h < 5) return;
        var w = Math.sin(7 * t + f[2]) * l * 0.35; q = g.createLinearGradient(0, sol, 0, sol - h); q.addColorStop(0, 'rgba(255,214,102,.95)'); q.addColorStop(0.5, 'rgba(240,140,40,.85)'); q.addColorStop(1, 'rgba(200,50,30,.35)'); g.fillStyle = q; g.beginPath(); g.moveTo(x - l, sol + 1); g.bezierCurveTo(x - l * 1.1, sol - h * 0.45, x - l * 0.2 + w, sol - h * 0.6, x + w, sol - h); g.bezierCurveTo(x + l * 0.3 + w, sol - h * 0.55, x + l * 1.1, sol - h * 0.4, x + l, sol + 1); g.closePath(); g.fill(); });
      for (j = 0; j < N; j++) { max = Math.max(max, M.u[j]); min = Math.min(min, M.u[j]); }
      var c = 0; for (j = 1; j < N - 1; j++) if (M.u[j] > M.u[j - 1] && M.u[j] >= M.u[j + 1] && M.u[j] > 1.35) c++;
      info.innerHTML = fr(max - min > 0.6 && t > 2 ? c + (c > 1 ? ' foyers, à égale distance les uns des autres.' : ' foyer : les pompiers l\'entourent, et vont plus loin que lui.') : t < 2 ? 'Une étincelle, dans une prairie qui couve partout pareil.' : d < 8.5 ? 'Les pompiers sont trop lents : l\'étincelle s\'efface, tout redevient uniforme.' : 'Les foyers se forment peu à peu…');
    }
    var an = T.animer(host, function (dt) { if (t < 45) M.avancer(dt * 2.4, L, d); t += dt * 2.4; if (t > 90) an.anime = false; dessiner(); }, null, true);
    Z.cv.style.cursor = 'pointer'; Z.cv.addEventListener('pointerdown', function (e) { var r = Z.cv.getBoundingClientRect(); etincelle((e.clientX - r.left) / r.width); t = Math.min(t, 5); an.anime = true; D.lancer(); });
    T.suivre(Z, dessiner); neuf();
  }

  /* ---------------------------------------------------------------- le poisson qui grandit */
  function Poisson(host) {
    var N = 160, L0 = 8.5, L1 = 36, d = 14, M = new Milieu(N), L, t, jeune, duo = T.duo(host), Z = [0, 1].map(function (k) { return T.cadre(duo[k], 0.72, [0, 1, 0, 1], k ? 'Poisson dont les rayures se refont en grandissant' : 'Poisson agrandi comme une photo'); });
    T.sous(duo[0], 's\'il grandissait comme une photo'); T.sous(duo[1], 'avec des rayures qui se refont'); var info = T.infos(host, 'Taille&nbsp;: × 4,2. Rayures&nbsp;: 3 à gauche, 12 à droite.'), b = T.boutons(T.commandes(host));
    D.bouton(b, '↺ Un jeune poisson', neuf);
    function neuf() { M.neuf(0.05); L = L0; t = 0; M.avancer(30, L, d); jeune = M.u.slice(); an.marche(!T.calme); dessiner(); }
    var c0 = [18, 58, 104], c1 = [246, 214, 116];
    function poisson(S, u) {
      var g = S.ctx, W = S.W, H = S.H, e = 0.24 + 0.72 * (L - L0) / (L1 - L0), a = W * 0.40 * e, h = H * 0.42 * e, cx = W * 0.47, cy = H / 2, i, x; g.clearRect(0, 0, W, H);
      g.save(); g.translate(cx, cy); g.fillStyle = '#E9B93C'; g.strokeStyle = 'rgba(15,40,70,.35)'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(a * 0.8, -h * 0.14); g.bezierCurveTo(a * 1.0, -h * 0.2, a * 1.1, -h * 0.55, a * 1.22, -h * 0.6); g.quadraticCurveTo(a * 1.12, 0, a * 1.22, h * 0.6); g.bezierCurveTo(a * 1.1, h * 0.55, a * 1.0, h * 0.2, a * 0.8, h * 0.14); g.closePath(); g.fill(); g.stroke();
      [-1, 1].forEach(function (s) { g.fillStyle = '#1C4A7C'; g.beginPath(); g.moveTo(-a * 0.25, s * h * 0.8); g.bezierCurveTo(a * 0.2, s * h * 1.18, a * 0.62, s * h * 1.16, a * 0.98, s * h * 0.92); g.quadraticCurveTo(a * 0.78, s * h * 0.6, a * 0.8, s * h * 0.35); g.closePath(); g.fill(); });
      var O = new Path2D(); O.moveTo(-a, h * 0.04); O.bezierCurveTo(-a * 0.7, -h * 0.75, -a * 0.2, -h, a * 0.2, -h * 0.94); O.bezierCurveTo(a * 0.62, -h * 0.85, a * 0.82, -h * 0.35, a * 0.92, -h * 0.2); O.lineTo(a * 0.92, h * 0.2); O.bezierCurveTo(a * 0.82, h * 0.35, a * 0.62, h * 0.85, a * 0.2, h * 0.94); O.bezierCurveTo(-a * 0.2, h, -a * 0.7, h * 0.78, -a, h * 0.04); O.closePath(); g.save(); g.clip(O);
      var K = Math.max(60, Math.ceil(2 * a)); for (i = 0; i < K; i++) { x = i / K * (N - 1); var j = Math.floor(x), q = u[j] + (u[Math.min(N - 1, j + 1)] - u[j]) * (x - j); q = clamp((q - 0.75) / 0.55, 0, 1); q = q * q * (3 - 2 * q); g.strokeStyle = 'rgb(' + c0.map(function (v, m) { return Math.round(v + (c1[m] - v) * q); }).join(',') + ')'; g.lineWidth = 2 * a / K + 1.4; var X = -a + 2 * a * (i + 0.5) / K, cr = a * 0.16; g.beginPath(); g.moveTo(X + cr, -h * 1.05); g.quadraticCurveTo(X - cr, 0, X + cr, h * 1.05); g.stroke(); }
      q = g.createLinearGradient(0, -h, 0, h); q.addColorStop(0, 'rgba(255,255,255,.22)'); q.addColorStop(0.45, 'rgba(255,255,255,0)'); q.addColorStop(1, 'rgba(5,20,45,.3)'); g.fillStyle = q; g.fillRect(-a, -h, 2 * a, 2 * h); g.restore(); g.strokeStyle = '#0F2F55'; g.lineWidth = 1.4; g.stroke(O);
      g.fillStyle = '#fff'; g.beginPath(); g.arc(-a * 0.68, -h * 0.12, Math.max(2.2, h * 0.085), 0, TAU); g.fill(); g.fillStyle = '#101828'; g.beginPath(); g.arc(-a * 0.69, -h * 0.12, Math.max(1.2, h * 0.05), 0, TAU); g.fill(); g.restore();
    }
    function compte(u) { var c = 0; for (var i = 0; i < N; i++) if ((i === 0 || u[i] > u[i - 1]) && (i === N - 1 || u[i] >= u[i + 1]) && u[i] > 1.2) c++; return c; }
    function dessiner() { if (!jeune) return; poisson(Z[0], jeune); poisson(Z[1], M.u); var a = compte(jeune), c = compte(M.u); info.innerHTML = fr('Taille : × ' + nf(L / L0, 1) + '. Rayures : ' + a + ' à gauche, ' + c + ' à droite.'); }
    var an = T.animer(host, function (dt) { if (L < L1) { var s = dt * 8; L = Math.min(L1, L * Math.exp(dt * 0.1)); M.avancer(s, L, d); } else { M.avancer(dt * 4, L, d); t += dt; if (t > 4) an.marche(false); } dessiner(); }, b);
    T.suivre(Z, dessiner); neuf();
  }

  T.poser({ 'mp-feu': Feu, 'mp-poisson': Poisson });
})();
