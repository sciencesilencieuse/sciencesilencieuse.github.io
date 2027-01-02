/* Page « Images et matrices » : regarder les voisins. Après image/outils.js.
     im-noyau      la convolution case par case, lue dans les deux sens    im-contours   gradient, direction, seuil
     im-filtres    un noyau 3 x 3 sur toute la photo                       im-bruit      moyenne contre médiane
     im-repete     flouter encore et encore : la cloche apparaît           im-couture    rétrécir en retirant des coutures
   Couleurs, comme sur la page des fonctions de Green : la source en rose, le noyau en ocre, le résultat en bleu. */
(function () {
  'use strict';
  var I = window.Im, T = window.TQC, D = window.Dyn;
  if (!I) return;
  var el = D.el, nf = D.nf, C = T.C;
  function copie(M) { return M.map(function (l) { return l.slice(); }); }
  function moins(x) { return ('' + x).replace('-', '−').replace('.', ','); }

  /* ------------------------------------------------ case par case */
  function Noyau(host) {
    var W = 9, H = 7, mode = 'ras', p = 20, tout = true, att = 0, defi, E = [], s;
    var Q = { coin: [[4, 2, 0], [2, 1, 0], [0, 0, 0]], croix: [[0, 1, 0], [1, 1, 1], [0, 1, 0]], cont: [[0, -1, 0], [-1, 4, -1], [0, -1, 0]] }, K = copie(Q.coin);
    function forme() { E = ['000000000', '001111000', '001000000', '001110000', '001000000', '001000000', '000000000'].map(function (l) { return l.split('').map(Number); }); }
    function point() { E = E.map(function (l) { return l.map(function () { return 0; }); }); E[3][4] = 1; }
    forme();
    var d = I.duo(host), A = T.cadre(d[0], 7 / 9, [0, W, -H, 0], 'Le tableau de départ.'), B = T.cadre(d[1], 7 / 9, [0, W, -H, 0], 'Le tableau d’arrivée.');
    d[0].insertBefore(el('p', 'im-nom', '<span style="color:' + C.rose + '">départ</span>'), d[0].firstChild); d[1].insertBefore(el('p', 'im-nom', '<span style="color:' + C.bleu + '">arrivée</span>'), d[1].firstChild);
    function lireE(x, y) { return x < 0 || y < 0 || x >= W || y >= H ? 0 : E[y][x]; }
    function sortie(x, y, fin) {      // somme des contributions des cases de départ de rang <= fin
      var t = 0; for (var j = 0; j < 3; j++) for (var i = 0; i < 3; i++) { var X = x - i + 1, Y = y - j + 1; if (Y * W + X <= fin) t += K[j][i] * lireE(X, Y); } return t;
    }
    function cases(S, val, coul, cadreFn) {
      var g = S.ctx, u = S.px(1); T.effacer(S); g.textAlign = 'center'; g.textBaseline = 'middle';
      for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) { var v = val(x, y), c = v === null ? ['#F8FAFC', ''] : coul(v); g.fillStyle = c[0]; g.fillRect(x * u + 1, y * u + 1, u - 2, u - 2); if (v !== null) { g.font = (v ? 'bold ' : '') + u * 0.4 + 'px "Work Sans", sans-serif'; g.fillStyle = c[1]; g.fillText(moins(Math.round(v * 100) / 100), (x + 0.44) * u, (y + 0.45) * u); } }
      cadreFn(g, u);
    }
    function boite(g, u, x, y, n, c, ep) { g.strokeStyle = c; g.lineWidth = ep; g.lineJoin = 'round'; g.strokeRect(x * u + 1, y * u + 1, n * u - 2, n * u - 2); }
    function coefs(g, u, x, y, retourne) {      // les coefficients, en petit, dans le coin des cases couvertes
      g.font = 'bold ' + Math.max(10, u * 0.29) + 'px "Work Sans", sans-serif'; g.textAlign = 'right'; g.textBaseline = 'bottom';
      for (var j = 0; j < 3; j++) for (var i = 0; i < 3; i++) { var X = x - 1 + i, Y = y - 1 + j, k = retourne ? K[2 - j][2 - i] : K[j][i]; if (k && X >= 0 && Y >= 0 && X < W && Y < H) { g.fillStyle = C.ocre; g.fillText('×' + moins(Math.round(k * 100) / 100), (X + 1) * u - 3, (Y + 1) * u - 1); } }
    }
    function dess() {
      var x = p % W, y = Math.floor(p / W), max = 1; for (var q = 0; q < W * H; q++) max = Math.max(max, Math.abs(sortie(q % W, Math.floor(q / W), 1e9)));
      cases(A, function (i, j) { return E[j][i]; }, function (v) { return v ? [v > 1 ? '#D98CB0' : '#EEC6D9', '#5E0A35'] : ['#F1F5F9', '#94A3B8']; }, function (g, u) { if (mode === 'ras') { boite(g, u, x - 1, y - 1, 3, C.ocre, 3); coefs(g, u, x, y, true); } else boite(g, u, x, y, 1, C.rose, 3.5); });
      cases(B, function (i, j) { return tout ? sortie(i, j, 1e9) : mode === 'ras' ? (j * W + i <= p ? sortie(i, j, 1e9) : null) : sortie(i, j, p); }, function (v) { var a = Math.abs(v) / max; return !v ? ['#F1F5F9', '#94A3B8'] : v > 0 ? ['rgba(11,79,124,' + (0.14 + 0.8 * a) + ')', a > 0.5 ? '#fff' : '#0B3A5C'] : ['rgba(179,38,30,' + (0.12 + 0.75 * a) + ')', a > 0.55 ? '#fff' : '#7F1D1D']; }, function (g, u) { if (mode === 'ras') boite(g, u, x, y, 1, C.bleu, 3.5); else { boite(g, u, x - 1, y - 1, 3, C.ocre, 3); coefs(g, u, x, y, false); } });
      if (mode === 'ras') { var L = []; for (var j = -1; j <= 1; j++) for (var i = -1; i <= 1; i++) { var v = lireE(x + i, y + j), k = K[1 - j][1 - i]; if (v && k) L.push((k < 0 ? '(' + moins(k) + ')' : moins(Math.round(k * 100) / 100)) + ' × ' + v); } info.innerHTML = (L.length ? L.join(' + ') : 'Rien à ramasser ici') + ' = <b>' + moins(Math.round(sortie(x, y, 1e9) * 100) / 100) + '</b>'; }
      else info.innerHTML = E[y][x] ? 'Cette case contient ' + E[y][x] + '&nbsp;: elle dépose ' + (E[y][x] > 1 ? E[y][x] + ' fois ' : '') + 'le noyau autour d’elle.' : 'Cette case contient 0&nbsp;: elle ne dépose rien.';
      if (defi) defi();
    }
    function viser(S, e) { var r = S.cv.getBoundingClientRect(); return [D.clamp(Math.floor(S.ix(e.clientX - r.left)), 0, W - 1), D.clamp(Math.floor(-S.iy(e.clientY - r.top)), 0, H - 1)]; }
    A.cv.style.cursor = B.cv.style.cursor = 'pointer';
    A.cv.addEventListener('click', function (e) { var q = viser(A, e); an.marche(false); tout = true; E[q[1]][q[0]] = (E[q[1]][q[0]] + 1) % 3; p = q[1] * W + q[0]; dess(); });
    B.cv.addEventListener('click', function (e) { var q = viser(B, e); an.marche(false); tout = true; p = q[1] * W + q[0]; dess(); });
    var zone = el('div', 'im-edition', '<span class="im-nom" style="color:' + C.ocre + '">noyau</span>'); host.appendChild(zone); var mat = I.matrice(zone, K, function () { mo.aucun(); dess(); }, { nom: 'noyau' });
    var info = T.infos(host, '4 × 1 + 2 × 1 + 2 × 1 + 1 × 1 + (−1) × 1 + (−1) × 1 = <b>9</b>'), ctl = T.commandes(host);
    T.choix(T.boutons(ctl), [['ras', 'Ramasser'], ['dep', 'Déposer']], mode, function (m) { mode = m; dess(); });
    var bt = T.boutons(ctl), an = T.animer(host, function (dt) { att += dt; if (att < (mode === 'ras' ? 0.16 : 0.3)) return; att = 0; if (tout) { tout = false; p = -1; } do { p++; } while (mode === 'dep' && p < W * H && !E[Math.floor(p / W)][p % W]); if (p >= W * H) { p = 20; tout = true; an.marche(false); } dess(); }, bt, false);
    D.bouton(bt, 'Un seul point', function () { an.marche(false); tout = true; point(); p = 31; dess(); }); D.bouton(bt, 'La lettre F', function () { an.marche(false); tout = true; forme(); p = 20; dess(); });
    var mo = I.modeles(T.boutons(ctl), [['coin', 'Coin'], ['croix', 'Croix'], ['cont', 'Contour']], 'coin', function (k) { mat.set(Q[k]); dess(); });
    function somme(M) { return M.reduce(function (a, l) { return a + l.reduce(function (b, v) { return b + v; }, 0); }, 0); }
    function nz(M) { return M.reduce(function (a, l) { return a + l.filter(Boolean).length; }, 0); }
    defi = I.defis(host, [
      ['Faire apparaître le noyau lui-même à l’arrivée, une seule fois.', function () { return somme(E) === 1; }, 'Que dépose une case toute seule, qui contient 1&nbsp;?'],
      ['Choisir un noyau qui recopie le tableau de départ sans rien changer.', function () { return nz(K) === 1 && K[1][1] === 1 && somme(E) > 1; }],
      ['Choisir un noyau qui le recopie une case plus bas.', function () { return nz(K) === 1 && K[2][1] === 1 && somme(E) > 1; }, 'Passez en mode «&nbsp;Déposer&nbsp;».']
    ]);
    dess(); T.suivre([A, B], dess);
  }

  /* ------------------------------------------------ toute la photo */
  function Filtres(host) {
    var n9 = 1 / 9, Q = { id: [[0, 0, 0], [0, 1, 0], [0, 0, 0]], flou: [[n9, n9, n9], [n9, n9, n9], [n9, n9, n9]], gau: [[1 / 16, 1 / 8, 1 / 16], [1 / 8, 1 / 4, 1 / 8], [1 / 16, 1 / 8, 1 / 16]], net: [[0, -1, 0], [-1, 5, -1], [0, -1, 0]], lap: [[0, 1, 0], [1, -4, 1], [0, 1, 0]], sob: [[1, 0, -1], [2, 0, -2], [1, 0, -1]], rel: [[-2, -1, 0], [-1, 1, 1], [0, 1, 2]] };
    var K = copie(Q.net), im = null, touche = false, defi, V = I.volet(host, 480, 329, 'La photo avant et après la convolution.', 560), s = 1;
    var calc = I.differer(function () {
      if (!im) return; s = 0; var nul = true; K.forEach(function (l) { l.forEach(function (v) { s += v; if (v) nul = false; }); }); var z = Math.abs(s) < 1e-6 && !nul;
      V.montrer(im, I.convoluer(im, K, z ? 128 : 0));
      info.innerHTML = 'Somme des coefficients&nbsp;: <b>' + moins(Math.round(s * 100) / 100) + '</b>. ' + (nul ? 'Tout s’éteint.' : z ? 'Les zones unies donnent 0, affiché ici en gris moyen.' : Math.abs(s - 1) < 0.01 ? 'Les zones unies gardent leur couleur.' : s > 1 ? 'L’image s’éclaircit.' : s > 0 ? 'L’image s’assombrit.' : 'Tout est négatif, donc noir.'); if (defi) defi();
    });
    var zone = el('div', 'im-edition', '<span class="im-nom" style="color:' + C.ocre + '">noyau</span>'); host.appendChild(zone); var mat = I.matrice(zone, K, function () { touche = true; mo.aucun(); calc(); }, { nom: 'noyau' });
    var info = T.infos(host, 'Somme des coefficients : <b>−0,25</b>. Les zones unies donnent 0, affiché ici en gris moyen.'), ctl = T.commandes(host);
    var mo = I.modeles(T.boutons(ctl), [['id', 'Rien'], ['flou', 'Moyenne'], ['gau', 'Cloche'], ['net', 'Netteté'], ['lap', 'Contours'], ['sob', 'Pente'], ['rel', 'Relief']], 'net', function (k) { touche = false; mat.set(Q[k]); calc(); });
    I.choisir(T.boutons(ctl));
    function forme(N) { return K.every(function (l, i) { return l.every(function (v, j) { return Math.abs(v - N[i][j]) < 0.02; }); }); }
    defi = I.defis(host, [
      ['Assombrir la photo de moitié, sans la flouter.', function () { return touche && forme([[0, 0, 0], [0, 0.5, 0], [0, 0, 0]]); }],
      ['Inventer un noyau de quatre coefficients non nuls ou plus, qui ne voit pas les zones unies.', function () { var n = 0; K.forEach(function (l) { n += l.filter(Boolean).length; }); return touche && Math.abs(s) < 1e-6 && n >= 4; }, 'Dans une zone unie, les neuf voisins sont égaux. Que vaut alors la somme&nbsp;?'],
      ['Dédoubler la photo, comme un reflet dans une vitre.', function () { var L = []; K.forEach(function (l, i) { l.forEach(function (v, j) { if (v) L.push([i, j, v]); }); }); return touche && L.length === 2 && L[0][2] > 0 && L[1][2] > 0 && s > 0.75 && s < 1.3 && Math.hypot(L[0][0] - L[1][0], L[0][1] - L[1][1]) >= 2; }, 'Le noyau est la tache laissée par un seul point. Ici, un point doit en laisser deux, éloignés.']
    ]);
    I.photo(480, function (q) { im = q; calc(); });
  }

  /* ------------------------------------------------ flouter encore */
  function Repete(host) {
    var n = 1, im = null, L = 300, d = I.duo(host), t = I.toile(d[0], L, 206, 'La photo, floutée plusieurs fois de suite.'), S = T.cadre(d[1], 0.69, [-13, 13, -0.13, 1.12], 'Le noyau équivalent à tous les flous successifs.');
    function passe(a, w, h, pas, N) { var b = new Float32Array(a.length), x, y, i; for (y = 0; y < h; y++) for (x = 0; x < w; x++) { i = y * w + x; var u = pas === 1 ? x : y, m = (pas === 1 ? w : h) - 1; b[i] = (a[u > 0 ? i - pas : i] + a[i] + a[u < m ? i + pas : i]) / 3; } return b; }
    var calc = I.differer(function () {
      if (im) { var R = I.neuve(im.w, im.h), N = im.w * im.h; for (var c = 0; c < 3; c++) { var a = new Float32Array(N), i; for (i = 0; i < N; i++) a[i] = im.d[4 * i + c]; for (var k = 0; k < n; k++) a = passe(passe(a, im.w, im.h, 1), im.w, im.h, im.w); for (i = 0; i < N; i++) R.d[4 * i + c] = a[i]; } t.poser(R); }
      dess();
    });
    function dess() {
      var v = [1], k, j; for (k = 0; k < n; k++) { var q = new Array(v.length + 2).fill(0); v.forEach(function (x, i) { q[i] += x / 3; q[i + 1] += x / 3; q[i + 2] += x / 3; }); v = q; }
      var m = Math.max.apply(0, v), g = S.ctx, sig = Math.sqrt(2 * n / 3); T.effacer(S); T.trait(S, -13, 0, 13, 0, '#B6C2D0', 1); g.fillStyle = '#E3B676'; var u = S.px(1) - S.px(0);
      v.forEach(function (x, i) { var X = i - (v.length - 1) / 2; if (Math.abs(X) < 13) g.fillRect(S.px(X - 0.45), S.py(x / m), u * 0.9, S.py(0) - S.py(x / m)); });
      if (n) T.trace(S, function (x) { return Math.exp(-x * x / (2 * sig * sig)) / (sig * Math.sqrt(2 * Math.PI) * m); }, -13, 13, 200, C.bleu, 2, [6, 4]);
      for (j = -10; j <= 10; j += 5) { g.fillStyle = C.doux; g.font = '12px "Work Sans", sans-serif'; g.textAlign = 'center'; g.fillText(moins(j), S.px(j), S.py(-0.1)); }
      info.innerHTML = n === 0 ? 'La photo d’origine.' : 'Après ' + n + (n > 1 ? ' flous' : ' flou') + '&nbsp;: une tache d’écart type ' + nf(sig, 1) + ' pixel' + (sig >= 2 ? 's' : '') + '.';
    }
    var info = T.infos(host, 'Après 30 flous : une tache d’écart type 4,5 pixels.'); D.slider(T.commandes(host), 'nombre de flous', 0, 30, 1, n, function (x) { return '' + x; }, function (x) { n = x; calc(); });
    I.photo(L, function (q) { im = q; calc(); }); T.suivre(S, dess);
  }

  /* ---- gradient (noyaux de Sobel) d'une image grise, bords répétés ---- */
  function gradient(g, w, h) {
    var X = new Float32Array(w * h), Y = new Float32Array(w * h);
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var a = x ? x - 1 : 0, b = x < w - 1 ? x + 1 : x, o = (y ? y - 1 : 0) * w, m = y * w, p = (y < h - 1 ? y + 1 : y) * w;
      X[m + x] = (g[o + b] - g[o + a] + 2 * (g[m + b] - g[m + a]) + g[p + b] - g[p + a]) / 4; Y[m + x] = (g[p + a] - g[o + a] + 2 * (g[p + x] - g[o + x]) + g[p + b] - g[o + b]) / 4;
    }
    return [X, Y];
  }

  /* ------------------------------------------------ les contours */
  function Contours(host) {
    var L = 480, H = 329, vue = 'norme', seuil = 0, flou = 0, im = null, base = null, defi, part = [1, 0];
    var t = I.toile(host, L, H, 'Les contours de la photo.', 560);
    function adoucir(g, n) { for (var k = 0; k < n; k++) { var b = new Float32Array(g.length), x, y, i; for (y = 0; y < H; y++) for (x = 0; x < L; x++) { i = y * L + x; b[i] = (g[x ? i - 1 : i] + 2 * g[i] + g[x < L - 1 ? i + 1 : i]) / 4; } var c = new Float32Array(g.length); for (y = 0; y < H; y++) for (x = 0; x < L; x++) { i = y * L + x; c[i] = (b[y ? i - L : i] + 2 * b[i] + b[y < H - 1 ? i + L : i]) / 4; } g = c; } return g; }
    var calc = I.differer(function () {
      if (!im) return; var G = gradient(adoucir(base, flou), L, H), R = I.neuve(L, H), d = R.d, ne = 0, ni = 0, te = 0, ti = 0;
      for (var i = 0; i < L * H; i++) {
        var a = G[0][i], b = G[1][i], n = Math.hypot(a, b), k = 4 * i, v, x = i % L, y = (i - x) / L, garde = !seuil || n > seuil;
        if (y > 0.87 * H) { te++; if (n > seuil && seuil) ne++; } else if (x > 0.065 * L && x < 0.255 * L && y > 0.3 * H && y < 0.62 * H) { ti++; if (n > seuil && seuil) ni++; }
        if (vue === 'x' || vue === 'y') { v = 128 + 2.2 * (vue === 'x' ? a : b); d[k] = d[k + 1] = d[k + 2] = garde ? v : 128; }
        else if (vue === 'norme') { v = seuil ? (garde ? 25 : 255) : 255 - 3.4 * n; d[k] = d[k + 1] = d[k + 2] = v; }
        else { var f = seuil ? (garde ? 1 : 0) : Math.min(1, n / 45), h = Math.atan2(b, a) / (2 * Math.PI) + 1, c = [0, 1, 2].map(function (q) { var z = (h * 6 + [0, 4, 2][q]) % 6; return D.clamp(Math.abs(z - 3) - 1, 0, 1); }); for (var q = 0; q < 3; q++) d[k + q] = 255 - f * (255 - 215 * c[q]); }
      }
      part = seuil ? [ne / te, ni / ti] : [1, 0]; t.poser(R); if (defi) defi();
    });
    var ctl = T.commandes(host); T.choix(T.boutons(ctl), [['norme', 'Pente totale'], ['x', 'Pente horizontale'], ['y', 'Pente verticale'], ['dir', 'Direction']], vue, function (v) { vue = v; calc(); });
    var g = T.grille(ctl); D.slider(g, 'flou préalable', 0, 12, 1, 0, function (x) { return x ? x + (x > 1 ? ' passes' : ' passe') : 'aucun'; }, function (x) { flou = x; calc(); }); D.slider(g, 'seuil', 0, 60, 1, 0, function (x) { return x ? '' + x : 'aucun'; }, function (x) { seuil = x; calc(); });
    defi = I.defis(host, [['Avec un seuil et un flou, effacer les vagues du bas de la photo sans perdre les tours.', function () { return part[0] < 0.005 && part[1] > 0.25; }, 'Une vague est un petit détail, une tour un grand. Lequel des deux un flou efface-t-il d’abord&nbsp;?']]);
    I.photo(L, function (q) { im = q; base = I.gris(q); calc(); });
    host.imEtat = function () { return part; };
  }

  /* ------------------------------------------------ moyenne contre médiane */
  function Bruit(host) {
    var L = 300, type = 'sel', niv = 10, filtre = 'non', im = null, defi, e = {}, d = I.duo(host), A = I.toile(d[0], L, 206, 'La photo abîmée.'), B = I.toile(d[1], L, 206, 'La photo réparée.'), K = [[1 / 9, 1 / 9, 1 / 9], [1 / 9, 1 / 9, 1 / 9], [1 / 9, 1 / 9, 1 / 9]];
    d[0].appendChild(el('p', 'tqc-sous', 'la photo abîmée')); d[1].appendChild(el('p', 'tqc-sous', 'après le filtre'));
    function abimer() {
      var g = 11, R = I.neuve(im.w, im.h); function h() { g = (g * 16807) % 2147483647; return g / 2147483647; }
      for (var i = 0; i < im.d.length; i += 4) { var s = h(), k; if (type === 'sel') { for (k = 0; k < 3; k++) R.d[i + k] = s < niv / 200 ? 0 : s < niv / 100 ? 255 : im.d[i + k]; } else for (k = 0; k < 3; k++) R.d[i + k] = im.d[i + k] + 1.6 * niv * Math.sqrt(-2 * Math.log(1 - h())) * Math.cos(6.2832 * h()); }
      return R;
    }
    function mediane(q) { var R = I.neuve(q.w, q.h), v = new Uint8Array(9), w = q.w, h = q.h; for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) for (var c = 0; c < 3; c++) { var n = 0; for (var j = -1; j < 2; j++) for (var i = -1; i < 2; i++) v[n++] = q.d[4 * (D.clamp(y + j, 0, h - 1) * w + D.clamp(x + i, 0, w - 1)) + c]; v.sort(); R.d[4 * (y * w + x) + c] = v[4]; } return R; }
    function ecart(q) { var s = 0, n = 0; for (var i = 0; i < q.d.length; i++) { if (i % 4 === 3) continue; var x = q.d[i] - im.d[i]; s += x * x; n++; } return Math.sqrt(s / n); }
    var calc = I.differer(function () {
      if (!im) return; var s = abimer(), m = I.convoluer(s, K), z = mediane(s); e = { non: ecart(s), moy: ecart(m), med: ecart(z) }; A.poser(s); B.poser(filtre === 'non' ? s : filtre === 'moy' ? m : z);
      info.innerHTML = 'Écart moyen à la vraie photo&nbsp;: ' + nf(e.non, 1) + ' sans filtre, ' + [['moy', 'la moyenne'], ['med', 'la médiane']].map(function (q) { var g = e[q[0]] === Math.min(e.moy, e.med); return (g ? '<b>' : '') + nf(e[q[0]], 1) + ' avec ' + q[1] + (g ? '</b>' : ''); }).join(', ') + '.'; if (defi) defi();
    });
    var info = T.infos(host, 'Écart moyen à la vraie photo : 100,0 sans filtre, <b>100,0 avec la moyenne</b>, 100,0 avec la médiane.'), ctl = T.commandes(host);
    T.choix(T.boutons(ctl), [['non', 'Aucun filtre'], ['moy', 'Moyenne'], ['med', 'Médiane']], filtre, function (x) { filtre = x; calc(); });
    T.choix(T.boutons(ctl), [['sel', 'Poivre et sel'], ['grain', 'Grain']], type, function (x) { type = x; calc(); });
    D.slider(ctl, 'quantité de bruit', 0, 60, 2, niv, function (x) { return x + ' %'; }, function (x) { niv = x; calc(); });
    defi = I.defis(host, [['Trouver un bruit que la moyenne répare mieux que la médiane.', function () { return niv > 0 && e.moy < e.med - 0.05; }], ['Trouver un filtre qui abîme une photo sans bruit.', function () { return niv === 0 && filtre !== 'non'; }]]);
    I.photo(L, function (q) { im = q; calc(); });
  }

  /* ------------------------------------------------ les coutures */
  function Couture(host) {
    var L = 400, H = 274, MIN = 160, im = null, ordre = null, faites = 0, cur = null, gr = null, idx = null, but = L, larg = L, mode = 'cou', rouge = false;
    var t = I.toile(host, L, H, 'La photo rétrécie.', 560); t.wrap.classList.add('im-fond');
    function raz() { ordre = new Int16Array(L * H).fill(9999); faites = 0; cur = L; var g = I.gris(im); gr = new Float32Array(g); idx = new Int32Array(L * H); for (var i = 0; i < L * H; i++) idx[i] = i; }
    /* retire la couture la moins coûteuse du tableau gris courant (lignes de longueur cur, rangées tous les L) */
    function couture() {
      var w = cur, c = new Float32Array(w * H), x, y, n = ++faites;
      for (y = 0; y < H; y++) { var o = y * L, h = (y ? y - 1 : y) * L, b = (y < H - 1 ? y + 1 : y) * L; for (x = 0; x < w; x++) { var e = Math.abs(gr[o + (x < w - 1 ? x + 1 : x)] - gr[o + (x ? x - 1 : 0)]) + Math.abs(gr[b + x] - gr[h + x]); if (y) { var q = (y - 1) * w + x, m = c[q]; if (x && c[q - 1] < m) m = c[q - 1]; if (x < w - 1 && c[q + 1] < m) m = c[q + 1]; e += m; } c[y * w + x] = e; } }
      var k = 0, l = (H - 1) * w; for (x = 1; x < w; x++) if (c[l + x] < c[l + k]) k = x;
      for (y = H - 1; y >= 0; y--) {
        var a = y * L; ordre[idx[a + k]] = n; gr.copyWithin(a + k, a + k + 1, a + w); idx.copyWithin(a + k, a + k + 1, a + w);
        if (y) { var r = (y - 1) * w, z = k; if (k && c[r + k - 1] < c[r + z]) z = k - 1; if (k < w - 1 && c[r + k + 1] < c[r + z]) z = k + 1; k = z; }
      }
      cur--;
    }
    function dess() {
      if (!im) return; var n = L - larg, x, y, a, b; t.g.clearRect(0, 0, L, H);
      if (mode === 'cou') {
        var R = I.neuve(rouge ? L : larg, H); for (y = 0; y < H; y++) { b = 4 * y * R.w; for (x = 0; x < L; x++) { a = y * L + x; var ote = ordre[a] <= n; if (ote && !rouge) continue; for (var c = 0; c < 3; c++) R.d[b + c] = ote ? [214, 40, 57][c] : im.d[4 * a + c]; b += 4; } }
        t.poser(R, rouge ? 0 : n >> 1, 0);
      } else { var o = document.createElement('canvas'); o.width = L; o.height = H; o.getContext('2d').putImageData(new ImageData(im.d, L, H), 0, 0); t.g.imageSmoothingQuality = 'high'; if (mode === 'ecr') t.g.drawImage(o, n >> 1, 0, larg, H); else t.g.drawImage(o, n >> 1, 0, larg, H, n >> 1, 0, larg, H); }
      info.innerHTML = larg === L ? 'La photo entière.' : mode === 'cou' ? (rouge ? 'En rouge, les ' + n + ' coutures retirées.' : n + ' coutures retirées, soit ' + Math.round(100 * n / L) + ' % de la largeur.') : mode === 'ecr' ? 'Tout est écrasé de ' + Math.round(100 * n / L) + ' %, les tours aussi.' : 'Les bords sont perdus.';
    }
    var info = T.infos(host, '240 coutures retirées, soit 60 % de la largeur.'), ctl = T.commandes(host);
    var an = T.animer(host, function () {
      if (!im) return; var k, v = Math.max(1, Math.ceil(Math.abs(larg - but) / 14)); if (larg === but) { an.marche(false); return; }
      for (k = 0; k < v && larg !== but; k++) { larg += larg > but ? -1 : 1; if (mode === 'cou') while (faites < L - larg) couture(); } dess();
    }, null, false);
    T.choix(T.boutons(ctl), [['cou', 'Coutures'], ['ecr', 'Écraser'], ['rec', 'Recadrer']], mode, function (m) { mode = m; if (im) while (mode === 'cou' && faites < L - larg) couture(); dess(); });
    var sl = D.slider(ctl, 'largeur voulue', MIN, L, 1, L, function (x) { return Math.round(100 * x / L) + ' %'; }, function (x) { but = +x; an.marche(true); });
    var bt = T.boutons(ctl), br = D.bouton(bt, 'Montrer les coutures', function () { rouge = !rouge; br.setAttribute('aria-pressed', rouge); dess(); }); br.setAttribute('aria-pressed', 'false'); I.choisir(bt);
    I.photo(L, function (q) { im = q; raz(); if (mode === 'cou') while (faites < L - larg) couture(); dess(); });
    host.imAller = function (x) { sl.set(x); but = larg = x; while (faites < L - larg) couture(); dess(); };
  }

  T.poser({ 'im-noyau': Noyau, 'im-filtres': Filtres, 'im-repete': Repete, 'im-contours': Contours, 'im-bruit': Bruit, 'im-couture': Couture });
})();
