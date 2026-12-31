/* Chaos, page « La route vers le chaos » : les figures planes.
   Conteneurs (remplis par ce script) :
     ro-cos          la touche cos d'une calculatrice, et sa toile d'araignée
     ro-pente        une petite toile d'araignée près d'un point fixe (data-a : pente)
     ro-pop          les libellules : étang, parabole et population au fil des générations
     ro-hasard       une suite chaotique et un tirage au sort, que l'on reclasse
     ro-figuier      le diagramme des orbites, dans lequel on plonge en cliquant
     ro-iterees      f, f∘f, … et la pente à leurs points fixes
     ro-voisins      deux départs presque identiques
     ro-goulot       juste avant la fenêtre de période 3 : le passage étroit
     ro-bosses       changer la forme de la bosse : le figuier reste
     ro-renorm       renormaliser : trois bosses, une seule limite
   Nécessite dynsys.js et tqc/commun.js. Le texte écrit ici est du HTML. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC;
  if (!D || !T) return;
  var C = T.C, nf = D.nf, el = D.el, clamp = D.clamp, OR = '#B8680A';
  var S = function (h) { return '<span class="sym">' + h + '</span>'; };
  var logi = function (x, r) { return r * x * (1 - x); };
  var fr = function (h) { return h.replace(/ ([:;?!%])/g, '\u00a0$1'); };

  /* toile d'araignée : P = [x0, x1, …] ; p : nombre (réel) de pas dessinés */
  function toile(Z, P, coul, ep, p, bas) {
    var g = Z.ctx, n = Math.min(P.length - 1, Math.ceil(p === undefined ? 1e9 : p)), q = p === undefined ? n : p;
    if (n < 1) return; g.strokeStyle = coul; g.lineWidth = ep; g.lineJoin = 'round'; g.beginPath(); g.moveTo(Z.px(P[0]), Z.py(bas === undefined ? P[0] : bas));
    for (var i = 0; i < n; i++) {
      var u = Math.min(1, q - i), a = P[i], b = P[i + 1], y0 = i || bas === undefined ? a : bas, u1 = Math.min(1, 2 * u), u2 = Math.max(0, 2 * u - 1);
      g.lineTo(Z.px(a), Z.py(y0 + (b - y0) * u1)); if (u2) g.lineTo(Z.px(a + (b - a) * u2), Z.py(b));
    }
    g.stroke();
  }
  function diag(Z, a, b) { T.trait(Z, a, a, b, b, C.gris, 1.4, [5, 4]); }
  function axes(Z, x0, y0) { T.trait(Z, Z.r[0], y0, Z.r[1], y0, '#CBD5E1', 1.2); T.trait(Z, x0, Z.r[2], x0, Z.r[3], '#CBD5E1', 1.2); }
  function periode(f, x, nmax) {
    var n; for (n = 0; n < 6000; n++) x = f(x); var x0 = x;
    for (n = 1; n <= (nmax || 64); n++) { x = f(x); if (Math.abs(x - x0) < 1e-6) return n; } return 0;
  }

  /* ---------------------------------------------------------------- la touche cos */
  function Cos(host) {
    var P = [2.6], p = 0, file = 0;
    var barre = el('div', 'ch-calc'), ecran = el('div', 'ch-ecran'), bt = el('button', '', 'cos'); bt.type = 'button'; barre.appendChild(ecran); barre.appendChild(bt); host.appendChild(barre);
    var Z = T.cadre(host, function (w) { return w < 480 ? 0.62 : 0.44; }, [-3.3, 3.3, -1.45, 1.45], 'Toile d\'araignée de la fonction cosinus', 640);
    T.etq(Z, 'cos ' + S('<i>x</i>'), -2.55, -1.18, 'c', C.bleu); T.etq(Z, S('<i>y</i> = <i>x</i>'), 1.05, 1.32, 's', C.doux);
    var ex = T.etq(Z, '', 0, 0, 'c', C.rose), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    var s = D.slider(gr, 'nombre de départ', -3.2, 3.2, 0.1, P[0], function (v) { return nf(v, 1); }, function (v) { P = [v]; p = file = 0; an.anime = false; dessiner(); });
    D.bouton(b, '20 fois de suite', function () { appuyer(20); });
    D.bouton(b, 'Un autre départ', function () { var v = Math.round((Math.random() * 6.4 - 3.2) * 10) / 10; s.set(v); P = [v]; p = 0; appuyer(12); });
    bt.addEventListener('click', function () { appuyer(1); });
    function appuyer(n) { file += n; an.anime = true; D.lancer(); }
    var an = T.animer(host, function (dt) {
      if (p >= P.length - 1) { if (!file) { an.anime = false; dessiner(); return; } file--; P.push(Math.cos(P[P.length - 1])); }
      p = Math.min(P.length - 1, p + dt * (2 + 0.7 * file)); dessiner();
    }, null, false);
    function dessiner() {
      T.effacer(Z); axes(Z, 0, 0); diag(Z, -1.45, 1.45); T.trace(Z, Math.cos, -3.3, 3.3, 160, C.bleu, 2.6);
      toile(Z, P, C.rose, 1.8, p, 0); var x = P[Math.floor(p + 1e-9)];
      T.rond(Z, P[0], 0, 4.5, C.rose, '#fff'); if (p > 0) T.rond(Z, x, x, 4.5, C.rose, '#fff');
      ex.texte(S('<i>x</i><sub>0</sub>')); ex.pose(P[0], P[0] > 0 && P[0] < 1.4 ? -0.2 : 0.2);
      ecran.textContent = nf(x, 9);
    }
    T.suivre(Z, dessiner); dessiner();
  }

  /* ---------------------------------------------------------------- les quatre toiles possibles près d'un point fixe */
  function Pente(host) {
    var a = +host.getAttribute('data-a'), Z = T.cadre(host, 1, [-1, 1, -1, 1], 'Toile d\'araignée pour une pente de ' + nf(a, 1), 170), P = [Math.abs(a) < 1 ? -0.9 : 0.1 * (a < 0 ? 1 : -1)], n = Math.abs(a) < 1 ? 12 : 9;
    for (var i = 0; i < n; i++) P.push(a * P[i]);
    function d() { T.effacer(Z); diag(Z, -1, 1); T.trait(Z, -1, -a, 1, a, C.bleu, 2.4); toile(Z, P, C.rose, 1.7); var g = P[0], h = a * P[0]; T.fleche(Z, g, g, g, g + (h - g) * 0.62, C.rose, 1.7, 7); T.rond(Z, 0, 0, 5, Math.abs(a) < 1 ? C.bleu : '#fff', Math.abs(a) < 1 ? '#fff' : C.rose); }
    T.suivre(Z, d); d();
  }

  /* ---------------------------------------------------------------- libellules */
  function libellule(g, x, y, e, a, bat, coul) {
    g.save(); g.translate(x, y); g.rotate(a); g.scale(e, e);
    g.fillStyle = 'rgba(255,255,255,.72)'; g.strokeStyle = 'rgba(51,65,85,.55)'; g.lineWidth = 0.5;
    [[-2, 1], [1.5, 1], [-2, -1], [1.5, -1]].forEach(function (q) { g.save(); g.translate(-3, 0); g.rotate(q[1] * (1.35 + bat * 0.16) + q[0] * 0.12 * q[1]); g.beginPath(); g.ellipse(5.6, 0, 5.4, 1.5, 0, 0, D.TAU); g.fill(); g.stroke(); g.restore(); });
    g.strokeStyle = coul; g.lineWidth = 1.7; g.lineCap = 'round'; g.beginPath(); g.moveTo(-5, 0); g.lineTo(8, 0); g.stroke();
    g.fillStyle = coul; g.beginPath(); g.arc(-6, 0, 1.7, 0, D.TAU); g.fill(); g.restore();
  }
  function Pop(host) {
    var N = 40, r = 2.8, x0 = 0.2, X = [], k = 0, t = 0, MAX = 70, vol = [], i;
    for (i = 0; i < MAX; i++) vol.push([Math.random(), Math.random(), Math.random() * 6.28, 0.7 + Math.random() * 0.6]);
    var E = T.cadre(host, function (w) { return w < 480 ? 0.34 : 0.2; }, [0, 1, 0, 1], 'Un étang et ses libellules, plus ou moins nombreuses selon la génération'); E.wrap.classList.add('ch-rond');
    var duo = T.duo(host), A = T.cadre(duo[0], 0.86, [-0.06, 1.04, -0.06, 1.04], 'Parabole et toile d\'araignée'), B = T.cadre(duo[1], 0.86, [-2, N + 1, -0.06, 1.04], 'Population au fil des générations');
    T.etq(A, S('<i>x<sub>n</sub></i>'), 0.84, 0.04, 'c', C.doux); T.etq(A, S('<i>x</i><sub><i>n</i>+1</sub>'), 0.09, 0.98, 'c', C.doux);
    T.etq(B, 'générations', N, 0.04, 'e', C.doux); T.etq(B, 'population', 0.6, 0.98, 's', C.doux);
    var info = T.infos(host, 'Un cycle de huit générations&nbsp;: la population ne reprend les mêmes valeurs qu\'au bout de huit ans.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    var sr = D.slider(gr, 'croissance ' + S('<i>r</i>'), 0, 4, 0.01, r, function (v) { return nf(v, 2); }, function (v) { r = v; neuf(); });
    D.slider(gr, 'population de départ', 0.02, 0.98, 0.01, x0, function (v) { return Math.round(100 * v) + '\u00a0%'; }, function (v) { x0 = v; neuf(); });
    [['Extinction', 0.8], ['Équilibre', 2.8], ['Deux valeurs', 3.3], ['Quatre valeurs', 3.5], ['Chaos', 3.9]].forEach(function (q) { D.bouton(b, q[0], function () { r = q[1]; sr.set(r); neuf(); }); });
    function neuf() {
      X = [x0]; for (var i = 0; i < N; i++) X.push(logi(X[i], r)); k = 0; t = 0;
      var p = periode(function (x) { return logi(x, r); }, 0.31, 8);
      info.innerHTML = fr(r < 1 ? 'Chaque génération est moins nombreuse que la précédente : l\'étang se vide.' : r === 1 ? 'La population décline, de plus en plus lentement.' : p === 1 ? 'La population se stabilise à ' + nf(100 * (1 - 1 / r), 0) + ' % du maximum.' : p ? 'Un cycle de ' + ({ 2: 'deux', 3: 'trois', 4: 'quatre', 5: 'cinq', 6: 'six', 7: 'sept', 8: 'huit' })[p] + ' générations : la population reprend toujours les mêmes valeurs.' : 'Aucune valeur ne revient jamais.');
      if (!an.anime) dessiner();
    }
    function dessiner() {
      var g = E.ctx, W = E.W, H = E.H, i, q, u = Math.min(1, t * 1.6), pop = X[Math.max(0, k - 1)] * (1 - u) + X[k] * u, n = Math.round(pop * MAX), ciel = g.createLinearGradient(0, 0, 0, H);
      ciel.addColorStop(0, '#D9EBF7'); ciel.addColorStop(0.62, '#F3F7EC'); ciel.addColorStop(0.63, '#A9D0D6'); ciel.addColorStop(1, '#5E9FB3'); g.fillStyle = ciel; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#7FA36B'; g.lineWidth = 2; g.lineCap = 'round';
      for (i = 0; i < 26; i++) { var a = (i * 0.618) % 1, x = (a < 0.5 ? a * 0.34 : 1 - (a - 0.5) * 0.34) * W, h = H * (0.2 + 0.3 * ((i * 0.37) % 1)); g.beginPath(); g.moveTo(x, H * 0.72); g.quadraticCurveTo(x, H * 0.72 - h * 0.6, x + 5 * Math.sin(i) + 1.5 * Math.sin(temps * 1.3 + i), H * 0.72 - h); g.stroke(); }
      for (i = 0; i < n; i++) { q = vol[i]; var px = (0.05 + 0.9 * q[0]) * W + 7 * Math.sin(temps * 1.1 * q[3] + q[2]), py = (0.1 + 0.72 * q[1]) * H + 4 * Math.cos(temps * 1.7 * q[3] + q[2]); libellule(g, px, py, (W < 480 ? 0.75 : 1) * q[3], q[2] > 3 ? 0.2 : 2.9, Math.sin(temps * 30 + i), i % 3 ? '#0B6FA4' : '#1F8A70'); }
      T.effacer(A); axes(A, 0, 0); diag(A, 0, 1); T.trace(A, function (x) { return logi(x, r); }, 0, 1, 90, C.bleu, 2.5); toile(A, X, C.rose, 1.5, Math.max(0, k - 1 + u), 0); if (k) T.rond(A, X[k - 1], X[k], 4.5, C.rose, '#fff');
      T.effacer(B); axes(B, 0, 0); T.courbe(B, X.slice(0, k + 1).map(function (_, i) { return i; }), X.slice(0, k + 1), 'rgba(11,79,124,.45)', 1.6); for (i = 0; i <= k; i++) T.rond(B, i, X[i], i === k ? 5 : 3, i === k ? C.rose : C.bleu, i === k ? '#fff' : null);
    }
    var temps = 0, an = T.animer(host, function (dt) { temps += dt; t += dt * (k < 6 ? 1.6 : 3.2); if (t > 1 && k < N) { t = 0; k++; } dessiner(); }, b);
    if (!an.anime) k = N;
    T.suivre([E, A, B], dessiner); neuf(); if (T.calme) { k = N; dessiner(); }
  }

  /* ---------------------------------------------------------------- hasard ou loi ? */
  function Hasard(host) {
    var N = 60, X = [[], []], chaos = 0, u = 0, but = 0, duo = T.duo(host), Z = [0, 1].map(function (i) { return T.cadre(duo[i], 0.8, [-0.05, 1.05, -0.06, 1.06], 'Suite ' + 'AB'[i]); });
    var noms = Z.map(function (z, i) { return T.sous(duo[i], 'suite ' + 'AB'[i]); }), info = T.infos(host, fr('La loi cachée saute aux yeux : les points de la suite chaotique sont tous sur une parabole. Le hasard, lui, remplit tout le carré.')), b = T.boutons(T.commandes(host));
    function tirer() {
      chaos = Math.random() < 0.5 ? 0 : 1; var x = 0.1 + 0.8 * Math.random(); X = [[], []];
      for (var n = 0; n <= N; n++) { x = logi(x, 4); if (x < 1e-6 || x > 1 - 1e-9) x = 0.3; X[chaos].push(x); var s = Math.sin(Math.PI / 2 * Math.random()); X[1 - chaos].push(s * s); }
      u = but = 0; dire(); dessiner();
    }
    function dire() {
      bb.textContent = but ? 'Remettre dans l\'ordre du temps' : 'Placer chaque valeur face à la suivante';
      info.innerHTML = fr(but ? 'La loi cachée saute aux yeux : les points de la suite chaotique sont tous sur une parabole. Le hasard, lui, remplit tout le carré.' : 'L\'une des deux suites est tirée au sort, l\'autre obéit à une loi. Laquelle ?');
      noms.forEach(function (e, i) { e.innerHTML = 'suite ' + 'AB'[i] + (but ? i === chaos ? '&nbsp;: la loi' : '&nbsp;: le hasard' : ''); });
    }
    var bb = D.bouton(b, '', function () { but = 1 - but; dire(); an.anime = true; D.lancer(); });
    D.bouton(b, 'Nouvelles suites', function () { tirer(); });
    function dessiner() {
      var e = u * u * (3 - 2 * u);
      Z.forEach(function (z, i) {
        T.effacer(z); axes(z, 0, 0); var x = X[i], c = [C.bleu, C.vert][i], px = [], py = [], n;
        for (n = 0; n < N; n++) { px.push((n / N) * (1 - e) + x[n] * e); py.push(x[n] * (1 - e) + x[n + 1] * e); }
        z.ctx.globalAlpha = Math.max(0, 1 - 2.2 * e); T.courbe(z, px, py, c, 1.1); z.ctx.globalAlpha = 1; for (n = 0; n < N; n++) T.rond(z, px[n], py[n], 3, c);
      });
    }
    var an = T.animer(host, function (dt) { var s = Math.sign(but - u); u = clamp(u + s * dt / 1.6, 0, 1); dessiner(); if (u === but) an.anime = false; }, null, false);
    T.suivre(Z, dessiner); tirer();
  }

  /* ---------------------------------------------------------------- un diagramme des orbites calculé par petits bouts */
  /* f(x, p) ; vue = [p0, p1, x0, x1] ; o.x0(p) : départ ; o.coul : [r, v, b] */
  function Orbites(Z, f, o) {
    var W, H, d, cpt, im, cv = document.createElement('canvas'), g = cv.getContext('2d'), etat, tour = 0, sale = true, lst = null;
    var c = o.coul || [11, 79, 124];
    var O = {
      raz: function (gros) { d = gros ? 0.6 : Math.min(2, window.devicePixelRatio || 1); W = Math.max(60, Math.round(Z.W * d)); H = Math.max(40, Math.round(Z.H * d)); cpt = new Uint32Array(W * H); etat = new Float64Array(W); tour = 0; cv.width = W; cv.height = H; im = g.createImageData(W, H); sale = true; lst = Z.r.slice(); },
      /* calcule pendant ms millisecondes au plus ; renvoie faux quand le dessin est complet */
      avancer: function (ms) {
        if (tour >= (o.tours || 14)) return false; var t0 = performance.now(), v = Z.r, dp = (v[1] - v[0]) / W, k = H / (v[3] - v[2]), n;
        while (tour < (o.tours || 14)) {
          for (var i = 0; i < W; i++) {
            var p = v[0] + (i + 0.5 * ((tour * 0.618) % 1) * 2) * dp, x = tour ? etat[i] : o.x0;
            for (n = tour ? 20 : 700; n > 0; n--) x = f(x, p);
            for (n = 0; n < 260; n++) { x = f(x, p); var j = Math.floor((v[3] - x) * k); if (j >= 0 && j < H) cpt[j * W + i]++; }
            etat[i] = x === x ? x : o.x0;
          }
          tour++; sale = true; if (performance.now() - t0 > ms) break;
        }
        return tour < (o.tours || 14);
      },
      poser: function () {
        if (sale) {
          var a = im.data, i, m, col = new Float32Array(W); for (i = 0; i < W * H; i++) col[i % W] += cpt[i];
          for (i = 0; i < W * H; i++) { m = cpt[i] ? Math.min(1, 0.22 + 0.33 * Math.log(1 + cpt[i] * H * 0.5 / (col[i % W] + 260 * tour * 0.1))) : 0; a[4 * i] = c[0]; a[4 * i + 1] = c[1]; a[4 * i + 2] = c[2]; a[4 * i + 3] = 255 * m; }
          g.putImageData(im, 0, 0); sale = false;
        }
        var q = Z.r, s = lst; Z.ctx.drawImage(cv, Z.px(s[0]), Z.py(s[3]), (s[1] - s[0]) / (q[1] - q[0]) * Z.W, (s[3] - s[2]) / (q[3] - q[2]) * Z.H);
      }
    };
    O.raz(); return O;
  }

  /* ---------------------------------------------------------------- le figuier */
  function Figuier(host) {
    var V0 = [0, 4, 0, 1], V1 = [2.8, 4, 0, 1], Z = T.cadre(host, function (w) { return w < 480 ? 0.9 : 0.58; }, V1.slice(), 'Diagramme des orbites de l\'application logistique'); Z.wrap.classList.add('filet');
    var O = Orbites(Z, logi, { x0: 0.37, tours: 16 }), pile = [], vol = null;
    var zones = [['extinction', 0, 1, '#B45309'], ['équilibre', 1, 3, C.bleu], ['cycles', 3, 3.57, C.vert], ['chaos', 3.57, 4, C.rose]].map(function (q) { q.e = T.etq(Z, q[0], (q[1] + q[2]) / 2, 0.96, 'c', q[3]); return q; });
    var info = T.infos(host, 'Fenêtre : ' + S('<i>r</i>') + ' de 3,841 499 à 3,856 800, agrandie 1 000 000 de fois'), b = T.boutons(T.commandes(host));
    T.glisser(Z, function (x, y) { aller([0, 1, 2, 3].map(function (i) { var c = i < 2 ? x : y; return c + (Z.r[i] - c) / 3.2; }), 0.9); return false; }, function () { });
    D.bouton(b, 'Tout le figuier', function () { aller(V0, 1.2); }); D.bouton(b, 'La partie ramifiée', function () { aller(V1, 1.2); });
    D.bouton(b, 'Plonger dans une copie', function () { aller([3.8405, 3.8572, 0.4485, 0.5515], 3.4); });
    var br = D.bouton(b, '↶ Reculer', function () { var v = pile.pop(); if (v) { aller(v, 0.9, true); } });
    function aller(v, duree, retour) {
      if (vol) return; if (v[1] - v[0] < 4e-9) return;
      if (!retour) pile.push(Z.r.slice()); vol = { a: Z.r.slice(), b: v.slice(), t: 0, d: T.calme ? 0.01 : duree }; an.anime = true; D.lancer();
    }
    var an = T.animer(host, function (dt) {
      var suite = true;
      if (vol) {
        vol.t = Math.min(1, vol.t + dt / vol.d); var u = vol.t * vol.t * (3 - 2 * vol.t), a = vol.a, v = vol.b, i;
        for (i = 0; i < 4; i += 2) {                          // le zoom avance à vitesse constante en logarithme, autour d'un centre fixe
          var la = a[i + 1] - a[i], lb = v[i + 1] - v[i], l = la * Math.pow(lb / la, u), q = Math.abs(la - lb) < 1e-12 * la ? u : (la - l) / (la - lb); Z.r[i] = a[i] + (v[i] - a[i]) * q; Z.r[i + 1] = Z.r[i] + l;
        }
        if (vol.t === 1) { Z.r = v.slice(); vol = null; O.raz(); O.avancer(25); } else { O.raz(true); O.avancer(12); }
      } else suite = O.avancer(18);
      dessiner(); if (!suite) an.anime = false;
    }, null, false);
    function dessiner() {
      T.effacer(Z); var large = Z.r[1] - Z.r[0];
      zones.forEach(function (q) { var a = Math.max(q[1], Z.r[0]), c = Math.min(q[2], Z.r[1]), ok = large > 1 && c - a > 0.12 * large; q.e.voir(ok); if (ok) { q.e.pose((a + c) / 2, Z.r[2] + 0.05 * (Z.r[3] - Z.r[2])); Z.ctx.globalAlpha = 0.07; Z.ctx.fillStyle = q[3]; Z.ctx.fillRect(Z.px(a), 0, Z.px(c) - Z.px(a), Z.H); Z.ctx.globalAlpha = 1; } });
      O.poser(); br.disabled = !pile.length; br.style.opacity = pile.length ? 1 : 0.45;
      var g = 4 / large, dec = clamp(Math.ceil(-Math.log10(large)) + 2, 1, 9);
      info.innerHTML = fr('Fenêtre : ' + S('<i>r</i>') + ' de ' + nf(Z.r[0], dec) + ' à ' + nf(Z.r[1], dec)) + (g > 5 ? ', agrandie ' + Math.round(g).toLocaleString('fr-FR') + ' fois' : '');
    }
    T.suivre(Z, function () { O.raz(); an.anime = true; D.lancer(); }); an.anime = true; D.lancer();
  }

  /* ---------------------------------------------------------------- f, f∘f, … et leurs points fixes */
  function Iterees(host) {
    var k = 0, r = 2.8, Z = T.cadre(host, 0.86, [-0.04, 1.03, -0.05, 1.03], 'L\'application logistique et ses itérées', 470), ey = T.etq(Z, '', 0.06, 0.97, 's', C.bleu); T.etq(Z, S('<i>x</i>'), 1, 0.03, 'c', C.doux);
    var info = T.infos(host, 'Pente à l\'équilibre : <b>−1,000</b>. Elle est plus raide que −1 : l\'équilibre repousse, et un cycle de 2 valeurs l\'a remplacé.'), ctl = T.commandes(host), b = T.boutons(ctl), gr = T.grille(ctl);
    var NOMS = ['une génération', 'deux', 'quatre', 'huit'], SYM = ['<i>f</i>', '<i>f</i> <sup>2</sup>', '<i>f</i> <sup>4</sup>', '<i>f</i> <sup>8</sup>'], bs = T.choix(b, NOMS.map(function (n, i) { return [i, n]; }), 0, function (v) { k = v; dessiner(); });
    D.slider(gr, 'croissance ' + S('<i>r</i>'), 2.5, 3.6, 0.002, r, function (v) { return nf(v, 3); }, function (v) { r = v; dessiner(); });
    var F = function (x) { for (var i = 0; i < 1 << k; i++) x = logi(x, r); return x; };
    function dessiner() {
      T.effacer(Z); axes(Z, 0, 0); diag(Z, 0, 1); if (k) T.trace(Z, function (x) { return logi(x, r); }, 0, 1, 90, 'rgba(11,79,124,.22)', 1.6);
      T.trace(Z, F, 0, 1, 700, C.bleu, 2.4); ey.texte(S(SYM[k] + '(<i>x</i>)'));
      var n = 3000, a = 0.002, fa = F(a) - a, fix = [], i;
      for (i = 1; i <= n; i++) { var c = 0.002 + 0.996 * i / n, fc = F(c) - c; if (fa * fc < 0) { var lo = a, hi = c, fl = fa; for (var j = 0; j < 40; j++) { var m = (lo + hi) / 2, fm = F(m) - m; if (fl * fm <= 0) hi = m; else { lo = m; fl = fm; } } fix.push([lo, (F(lo + 1e-6) - F(lo - 1e-6)) / 2e-6]); } a = c; fa = fc; }
      var p = periode(function (x) { return logi(x, r); }, 0.31, 16), xs = 1 - 1 / r, e = 0.11;
      fix.forEach(function (q) { if (Math.abs(q[1]) < 1) { var w = e / Math.sqrt(1 + q[1] * q[1]) * 1.4; T.trait(Z, q[0] - w, q[0] - w * q[1], q[0] + w, q[0] + w * q[1], C.vert, 2.2); } });
      fix.forEach(function (q) { var st = Math.abs(q[1]) < 1; T.rond(Z, q[0], q[0], 5.5, st ? C.vert : '#fff', st ? '#fff' : C.rose); });
      var l = 2 - r; info.innerHTML = fr('Pente de ' + S('<i>f</i>') + ' à l\'équilibre : <b>' + nf(l, 3).replace('-', '−') + '</b>. ' + (l > -1 ? 'Elle est moins raide que −1 : l\'équilibre attire.' : l === -1 ? 'C\'est exactement la limite.' : 'Elle est plus raide que −1 : l\'équilibre repousse' + (p > 1 ? ', et un cycle de ' + p + ' valeurs l\'a remplacé.' : ', et tous les cycles aussi.')));
      return bs;
    }
    T.suivre(Z, dessiner); dessiner();
  }

  /* ---------------------------------------------------------------- deux voisins */
  function Voisins(host) {
    var N = 70, k = 6, r = 4, A = T.cadre(host, function (w) { return w < 480 ? 0.45 : 0.28; }, [-1, N + 1, -0.06, 1.06], 'Deux suites parties de valeurs presque égales'), B = T.cadre(host, function (w) { return w < 480 ? 0.42 : 0.24; }, [-1, N + 1, -13, 1], 'Écart entre les deux suites, en échelle logarithmique');
    T.etq(B, 'générations', N, -12.2, 'e', C.doux); [-12, -8, -4, 0].forEach(function (e) { T.etq(B, e ? '10<sup>−' + (-e) + '</sup>' : '1', -0.4, e + 0.1, 's', C.gris); });
    var esep = T.etq(A, '', 0, 1.0, 'c', OR), info = T.infos(host, 'Écart de départ : 0,000 000 000 001. Les deux suites se séparent à la génération <b>40</b>.'), ctl = T.commandes(host), gr = T.grille(ctl);
    D.slider(gr, 'écart de départ 10<sup>−<i>k</i></sup>, avec <i>k</i> =', 2, 12, 1, k, function (v) { return nf(v, 0); }, function (v) { k = v; dessiner(); });
    D.slider(gr, 'croissance ' + S('<i>r</i>'), 3.4, 4, 0.01, r, function (v) { return nf(v, 2); }, function (v) { r = v; dessiner(); });
    function dessiner() {
      var a = [0.3123], b = [0.3123 + Math.pow(10, -k)], n, t = [], e = [], sep = 0;
      for (n = 0; n < N; n++) { a.push(logi(a[n], r)); b.push(logi(b[n], r)); }
      for (n = 0; n <= N; n++) { t.push(n); var d = Math.abs(a[n] - b[n]); e.push(Math.log10(Math.max(d, 1e-13))); if (!sep && d > 0.1) sep = n; }
      T.effacer(A); axes(A, 0, 0); if (sep) { A.ctx.fillStyle = 'rgba(184,104,10,.09)'; A.ctx.fillRect(A.px(sep), 0, A.W, A.H); }
      T.courbe(A, t, a, C.bleu, 1.8); T.courbe(A, t, b, C.rose, 1.8, [6, 4]); for (n = 0; n <= N; n++) { T.rond(A, n, a[n], 2.6, C.bleu); T.rond(A, n, b[n], 2, C.rose); }
      esep.voir(false);
      T.effacer(B); [-12, -8, -4, 0].forEach(function (y) { T.trait(B, -1, y, N + 1, y, '#E2E8F0', 1); }); if (sep) { B.ctx.fillStyle = 'rgba(184,104,10,.09)'; B.ctx.fillRect(B.px(sep), 0, B.W, B.H); }
      if (r === 4) T.trait(B, 0, -k, Math.min(N, k / Math.LOG10E * Math.LN2 ? k / Math.log10(2) : 0), 0, C.gris, 1.6, [6, 4]); T.courbe(B, t, e, OR, 2);
      info.innerHTML = fr('Écart de départ : ' + nf(Math.pow(10, -k), k).replace(/(\d{3})(?=\d)/g, function (m, p, o) { return o < 2 ? m : m + '\u202f'; }).replace(/,(\d+)/, function (m, q) { return ',' + q.replace(/\u202f/g, '').replace(/(\d{3})(?=\d)/g, '$1\u202f'); }) + '. ' + (sep ? 'Les deux suites se séparent à la génération <b>' + sep + '</b>.' : 'Les deux suites se rejoignent : ce n\'est pas du chaos.'));
    }
    T.suivre([A, B], dessiner); dessiner();
  }

  /* ---------------------------------------------------------------- le goulot (intermittence) */
  function Goulot(host) {
    var N = 240, r = 3.8279, X, G = [0.485, 0.545, 0.485, 0.545], A = T.cadre(host, function (w) { return w < 480 ? 0.42 : 0.22; }, [-2, N + 2, -0.06, 1.06], 'Population au fil des générations, par bouffées');
    var duo = T.duo(host), B = T.cadre(duo[0], 0.8, [-0.02, 1.02, -0.02, 1.02], 'Troisième itérée'), Z = T.cadre(duo[1], 0.8, G, 'Agrandissement du goulot'); duo[1].classList.add('filet');
    T.sous(duo[0], 'la population trois générations plus tard'); T.sous(duo[1], 'le petit carré, agrandi');
    var info = T.infos(host, 'Il faut <b>000</b> passages pour traverser le goulot, soit environ 000 générations de calme.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl), P = [], p = 0;
    var f3 = function (x) { return logi(logi(logi(x, r), r), r); };
    D.slider(gr, 'croissance ' + S('<i>r</i>'), 3.815, 3.832, 0.0001, r, function (v) { return nf(v, 4); }, function (v) { r = v; neuf(); });
    function neuf() {
      var x = 0.3, n; for (n = 0; n < 500; n++) x = logi(x, r); X = [x]; for (n = 0; n < N + 3; n++) X.push(logi(X[n], r));
      P = [G[2] + 0.0005]; var tr = 0; x = 0.4945; if (r < 1 + Math.sqrt(8)) { P = [0.4945]; while (P[P.length - 1] < 0.54 && P[P.length - 1] > 0.48 && P.length < 400) P.push(f3(P[P.length - 1])); tr = P.length - 1; } else { P = [0.4945]; for (n = 0; n < 60; n++) P.push(f3(P[n])); }
      // la courbe descend vers la diagonale par le haut ou par le bas selon la branche : on garde le sens du passage
      p = 0; info.innerHTML = fr(r < 1 + Math.sqrt(8) ? 'Il faut <b>' + tr + '</b> passages pour traverser le goulot, soit environ ' + 3 * tr + ' générations de calme.' : 'Le goulot est fermé : la courbe touche la diagonale, et le cycle de trois est stable.'); if (!an.anime) dessiner();
    }
    function dessiner() {
      var n, g = A.ctx; T.effacer(A); axes(A, 0, 0);
      for (n = 0; n < N; n++) { var c = Math.abs(X[n + 3] - X[n]) < 0.035; T.trait(A, n, X[n], n + 1, X[n + 1], c ? 'rgba(0,108,101,.4)' : 'rgba(151,14,83,.45)', 1); }
      for (n = 0; n <= N; n++) T.rond(A, n, X[n], 2.1, Math.abs(X[n + 3] - X[n]) < 0.035 ? C.vert : C.rose);
      T.effacer(B); axes(B, 0, 0); diag(B, 0, 1); T.trace(B, f3, 0, 1, 400, C.violet, 2.2); g = B.ctx; g.strokeStyle = OR; g.lineWidth = 2; g.strokeRect(B.px(G[0]), B.py(G[3]), B.px(G[1]) - B.px(G[0]), B.py(G[2]) - B.py(G[3]));
      T.effacer(Z); diag(Z, G[0], G[1]); T.trace(Z, f3, G[0], G[1], 120, C.violet, 2.4); toile(Z, P, C.vert, 1.6, p); n = Math.min(P.length - 1, Math.floor(p)); T.rond(Z, P[n], P[n], 4.5, C.vert, '#fff');
    }
    var an = T.animer(host, function (dt) { p += dt * (T.calme ? 0 : 7); if (p > P.length + 5) p = 0; dessiner(); }, b);
    T.suivre([A, B, Z], dessiner); neuf(); if (T.calme) p = 1e4; dessiner();
  }

  /* ---------------------------------------------------------------- d'autres bosses */
  var S3 = 1.5 * Math.sqrt(3);
  var BOSSES = {
    par: { nom: 'parabole', p: function (x) { return 4 * x * (1 - x); }, xm: 0.5, c: C.bleu, R: [0.5, 0.809016994, 0.874640425, 0.888660216, 0.891666845], hi: 0.8924864179678585, h: [0.62, 1] },
    sin: { nom: 'sinusoïde', p: function (x) { return Math.sin(Math.PI * x); }, xm: 0.5, c: C.rose, hi: 0.8655792688186059, h: [0.62, 1] },
    pen: { nom: 'bosse penchée', p: function (x) { return S3 * x * (1 - x * x); }, xm: 1 / Math.sqrt(3), c: C.vert, hi: 0.8861493179607445, h: [0.62, 1] },
    creux: { nom: 'creux', p: function (x) { return 4 * x * (1 - x); }, inv: true, xm: 0.5, c: C.violet, h: [0.62, 1] },
    tente: { nom: 'pointe', p: function (x) { return 1 - Math.abs(2 * x - 1); }, xm: 0.5, c: OR, h: [0.4, 1] }
  };
  var DELTAS = { par: '4,71 ; 4,68 ; 4,66 ; 4,67 ; 4,67', sin: '4,05 ; 4,56 ; 4,65 ; 4,66 ; 4,67', pen: '4,39 ; 4,59 ; 4,65 ; 4,67 ; 4,67', creux: '4,71 ; 4,68 ; 4,66 ; 4,67 ; 4,67' };
  function Bosses(host) {
    var q = 'sin', Bo = BOSSES[q], h = 0.85, duo = T.duo(host), A = T.cadre(duo[0], 0.86, [-0.04, 1.03, -0.05, 1.05], 'La bosse et sa toile d\'araignée'), B = T.cadre(duo[1], 0.86, [0.62, 1, 0, 1], 'Diagramme des orbites correspondant');
    T.sous(duo[0], 'la bosse'); T.sous(duo[1], 'son figuier, quand la bosse monte');
    var info = T.infos(host, 'Écart entre deux doublements, divisé par le suivant&nbsp;: 4,71&nbsp;; 4,68&nbsp;; 4,66&nbsp;; 4,67&nbsp;; 4,67…'), ctl = T.commandes(host), b = T.boutons(ctl), gr = T.grille(ctl), O;
    T.choix(b, Object.keys(BOSSES).map(function (k) { return [k, BOSSES[k].nom]; }), q, function (v) { q = v; Bo = BOSSES[q]; poser(); });
    var s = D.slider(gr, 'hauteur de la bosse', 0.4, 1, 0.002, h, function (v) { return nf(v, 3); }, function (v) { h = Math.max(v, Bo.h[0]); if (h !== v) s.set(h); if (!an.anime) dessiner(); });
    var f = function (x, h) { return Bo.inv ? 1 - h * Bo.p(x) : h * Bo.p(x); };
    function poser() { B.r = [Bo.h[0], 1, 0, 1]; h = clamp(h, Bo.h[0], 1); s.set(h); var c = Bo.c; O = Orbites(B, f, { x0: 0.37, tours: 8, coul: [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }) }); info.innerHTML = fr(DELTAS[q] ? 'Écart entre deux doublements, divisé par le suivant : ' + DELTAS[q] + '…' : 'Pas de cascade : une pointe n\'a pas de sommet arrondi, et le chaos commence d\'un coup.'); an.anime = true; D.lancer(); }
    function dessiner() {
      var P = [0.31], n; for (n = 0; n < 300; n++) P[0] = f(P[0], h); for (n = 0; n < 60; n++) P.push(f(P[n], h));
      T.effacer(A); axes(A, 0, 0); diag(A, 0, 1); toile(A, P, 'rgba(100,116,139,.75)', 1.2); T.trace(A, function (x) { return f(x, h); }, 0, 1, 200, Bo.c, 2.6);
      T.effacer(B); O.poser(); T.trait(B, h, 0, h, 1, 'rgba(184,104,10,.9)', 1.6, [5, 4]);
    }
    var an = T.animer(host, function () { var s = O.avancer(12); dessiner(); if (!s) an.anime = false; }, null, false);
    T.suivre([A, B], function () { O.raz(); an.anime = true; D.lancer(); }); poser();
  }

  /* ---------------------------------------------------------------- renormaliser */
  function Renorm(host) {
    var K = ['par', 'sin', 'pen'], n = 0, u = 1, duo = T.duo(host), A = T.cadre(duo[0], 1, [0, 1, 0, 1], 'Itérée de la parabole et son petit carré central'), B = T.cadre(duo[1], 1, [-1.7, 1.7, -1.35, 1.35], 'Les trois bosses agrandies'); duo[1].classList.add('filet');
    var sa = T.sous(duo[0], ''), info = T.infos(host, 'Après 5 renormalisations, le facteur d\'agrandissement est <b>−2,503</b>.'), ctl = T.commandes(host), b = T.boutons(ctl); T.sous(duo[1], K.map(function (k) { return '<span style="color:' + BOSSES[k].c + '">' + BOSSES[k].nom + '</span>'; }).join(' · '));
    var bn = D.bouton(b, 'Renormaliser', function () { if (n < 6) { n++; u = 0; an.anime = true; D.lancer(); } }); D.bouton(b, '↺ Recommencer', function () { n = 0; u = 1; dessiner(); });
    function F(k, m, x) { var q = BOSSES[k]; for (var i = 0; i < 1 << m; i++) x = q.hi * q.p(x); return x; }
    function a(k, m) { var q = BOSSES[k]; return F(k, m, q.xm) - q.xm; }
    function gn(k, m) { var q = BOSSES[k], s = a(k, m); return function (v) { var x = q.xm + s * v; return x < 0 || x > 1 ? NaN : (F(k, m, x) - q.xm) / s; }; }
    function tr(Z, f, c, ep) { var g = Z.ctx, on = false; g.strokeStyle = c; g.lineWidth = ep; g.lineJoin = 'round'; g.beginPath(); for (var i = 0; i <= 400; i++) { var x = Z.r[0] + (Z.r[1] - Z.r[0]) * i / 400, y = f(x); if (y === y) { if (on) g.lineTo(Z.px(x), Z.py(y)); else g.moveTo(Z.px(x), Z.py(y)); on = true; } else on = false; } g.stroke(); }
    function dessiner() {
      var q = BOSSES.par, e = u * u * (3 - 2 * u), s1 = Math.abs(a('par', n)) * 1.35, s0 = n ? Math.abs(a('par', n - 1)) * 1.35 : 0.5, g, m = 0.5;
      T.effacer(A); diag(A, 0, 1); T.trace(A, function (x) { return F('par', n, x); }, 0, 1, 900, q.c, n > 3 ? 1.2 : 2);
      g = A.ctx; g.strokeStyle = OR; g.lineWidth = 2; if (n) g.strokeRect(A.px(m - s1), A.py(m + s1), A.px(2 * s1) - A.px(0), A.py(0) - A.py(2 * s1));
      T.effacer(B); axes(B, 0, 0); T.trait(B, -1.35, -1.35, 1.35, 1.35, C.gris, 1.3, [5, 4]);
      K.forEach(function (k) { var f1 = gn(k, n), f0 = n ? gn(k, n - 1) : f1; tr(B, function (x) { var y = f1(x), z = f0(x); return y !== y ? y : z !== z ? y : y * e + z * (1 - e); }, BOSSES[k].c, 2.2); });
      sa.innerHTML = n ? 'la parabole itérée ' + (1 << n) + ' fois' : 'la parabole';
      info.innerHTML = fr(n ? 'Après ' + n + ' renormalisation' + (n > 1 ? 's' : '') + ', le facteur d\'agrandissement est <b>' + nf(a('par', n - 1) / a('par', n), 3).replace('-', '−') + '</b>.' : 'Trois bosses différentes, réglées au seuil du chaos.'); bn.disabled = n > 5; bn.style.opacity = n > 5 ? 0.45 : 1; void s0;
    }
    var an = T.animer(host, function (dt) { u = Math.min(1, u + dt / 0.9); dessiner(); if (u === 1) an.anime = false; }, null, false);
    T.suivre([A, B], dessiner); dessiner();
  }

  T.poser({ 'ro-cos': Cos, 'ro-pente': Pente, 'ro-pop': Pop, 'ro-hasard': Hasard, 'ro-figuier': Figuier, 'ro-iterees': Iterees, 'ro-voisins': Voisins, 'ro-goulot': Goulot, 'ro-bosses': Bosses, 'ro-renorm': Renorm });
  window.Orbites = Orbites;                                    // employé aussi par attracteurs.js
})();
