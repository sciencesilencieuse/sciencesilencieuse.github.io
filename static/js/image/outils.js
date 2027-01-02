/* Page « Images et matrices » : outils communs (window.Im), à charger après dynsys.js, tqc/commun.js et ordinateur/outils.js
   (pour les défis « À vous »).
     Im.photo(L, cb)     cb(image) avec la photo réduite à L pixels de large, et de nouveau si le lecteur en choisit une autre
     Im.choisir(boîte)   boutons pour prendre sa propre photo, qui ne quitte pas l'appareil
     Im.toile(hôte, L, H, description, largeurMax)   canevas d'image ; .poser(image), .pos(événement) -> [colonne, ligne]
     Im.volet(hôte, L, H, description)               image d'origine à gauche d'une barre que l'on tire, image transformée à droite
     Im.matrice(hôte, valeurs, cb, options)          matrice dont on change les coefficients au clavier (fractions admises)
     Im.convoluer(image, noyau, décalage), Im.gris(image), Im.couleurs(f)
   Une image est un objet { w, h, d } ; d est un tableau d'octets R, V, B, A, ligne par ligne, comme celui d'un canevas. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, el = D && D.el;
  if (!D || !T) return;
  var RAP = 411 / 600, RVB = ['#C62828', '#1B7F3B', '#1D5FBF'];

  function neuve(w, h) { var d = new Uint8ClampedArray(4 * w * h); for (var i = 3; i < d.length; i += 4) d[i] = 255; return { w: w, h: h, d: d }; }

  /* ---- la photo, commune à toutes les figures ---- */
  var source = null, demandes = [], cache = {};
  function reduite(L) {
    if (cache[L]) return cache[L];
    var H = Math.round(L * RAP), c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }), w = source.naturalWidth, h = source.naturalHeight;
    var lw = Math.min(w, h / RAP), lh = lw * RAP;      // le plus grand cadre aux bonnes proportions, au milieu
    c.width = L; c.height = H; g.imageSmoothingQuality = 'high'; g.drawImage(source, (w - lw) / 2, (h - lh) / 2, lw, lh, 0, 0, L, H);
    return (cache[L] = { w: L, h: H, d: g.getImageData(0, 0, L, H).data });
  }
  function photo(L, cb) { demandes.push([L, cb]); if (source) cb(reduite(L)); }
  function charger(url, apres) {
    var im = new Image();
    im.onload = function () { source = im; cache = {}; demandes.forEach(function (q) { q[1](reduite(q[0])); }); if (apres) apres(true); };
    im.onerror = function () { if (apres) apres(false); };
    im.src = url;
  }
  charger('/larochelle.jpg');
  function choisir(box) {
    var inp = el('input'), url = null, retour; inp.type = 'file'; inp.accept = 'image/*'; inp.hidden = true; box.appendChild(inp);
    var b = D.bouton(box, 'Prendre ma photo', function () { inp.click(); });
    retour = D.bouton(box, 'Revenir à La Rochelle', function () { charger('/larochelle.jpg'); retour.hidden = true; b.textContent = 'Prendre ma photo'; }); retour.hidden = true;
    inp.addEventListener('change', function () {
      var f = inp.files[0]; if (!f) return;
      if (url) URL.revokeObjectURL(url);
      url = URL.createObjectURL(f);
      charger(url, function (ok) { if (ok) retour.hidden = false; b.textContent = ok ? 'Changer de photo' : 'Image illisible, en choisir une autre'; });
      inp.value = '';
    });
  }

  /* ---- affichage ---- */
  function toile(host, L, H, aria, max) {
    var wrap = el('div', 'dyn-stage im-toile'), cv = el('canvas'), g;
    if (max) wrap.style.maxWidth = max + 'px';
    cv.width = L; cv.height = H; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', aria);
    wrap.appendChild(cv); host.appendChild(wrap); g = cv.getContext('2d');
    return {
      wrap: wrap, cv: cv, g: g,
      poser: function (im, x, y) { if (x === undefined && (cv.width !== im.w || cv.height !== im.h)) { cv.width = im.w; cv.height = im.h; } g.putImageData(new ImageData(im.d, im.w, im.h), x || 0, y || 0); },
      pos: function (e) { var r = cv.getBoundingClientRect(); return [D.clamp(Math.floor((e.clientX - r.left) / r.width * cv.width), 0, cv.width - 1), D.clamp(Math.floor((e.clientY - r.top) / r.height * cv.height), 0, cv.height - 1)]; }
    };
  }
  /* suivre le pointeur pendant qu'il est enfoncé (et au survol si survol) */
  function pointer(cv, cb, survol) {
    var actif = false; cv.style.touchAction = 'pan-y'; cv.style.cursor = 'crosshair';
    cv.addEventListener('pointerdown', function (e) { actif = true; try { cv.setPointerCapture(e.pointerId); } catch (x) { } cb(e, true); e.preventDefault(); });
    cv.addEventListener('pointermove', function (e) { if (actif || (survol && e.pointerType === 'mouse')) cb(e, false); });
    ['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { actif = false; }); });
  }
  function volet(host, L, H, aria, max) {
    var t = toile(host, L, H, aria, max), barre = el('div', 'im-barre', '<span></span>'), s = 0.5, a = null, b = null, tenu = false;
    barre.tabIndex = 0; barre.setAttribute('role', 'slider'); barre.setAttribute('aria-label', 'Limite entre l’image d’origine et l’image transformée'); barre.setAttribute('aria-valuemin', 0); barre.setAttribute('aria-valuemax', 100);
    t.wrap.appendChild(barre); t.wrap.appendChild(el('span', 'im-etiq im-g', 'avant')); t.wrap.appendChild(el('span', 'im-etiq im-d', 'après'));
    function dess() {
      barre.style.left = 100 * s + '%'; barre.setAttribute('aria-valuenow', Math.round(100 * s));
      if (!a) return;
      var x = Math.round(s * a.w); t.poser(b);
      if (x > 0) t.g.putImageData(new ImageData(a.d, a.w, a.h), 0, 0, 0, 0, x, a.h);
    }
    function aller(e) { var r = t.wrap.getBoundingClientRect(); s = D.clamp((e.clientX - r.left) / r.width, 0, 1); dess(); }
    t.wrap.style.touchAction = 'pan-y'; t.wrap.style.cursor = 'ew-resize';
    t.wrap.addEventListener('pointerdown', function (e) { tenu = true; try { t.wrap.setPointerCapture(e.pointerId); } catch (x) { } aller(e); });
    t.wrap.addEventListener('pointermove', function (e) { if (tenu) aller(e); });
    ['pointerup', 'pointercancel'].forEach(function (n) { t.wrap.addEventListener(n, function () { tenu = false; }); });
    barre.addEventListener('keydown', function (e) { var d = e.key === 'ArrowLeft' ? -0.04 : e.key === 'ArrowRight' ? 0.04 : 0; if (d) { s = D.clamp(s + d, 0, 1); dess(); e.preventDefault(); } });
    dess();
    return { t: t, montrer: function (av, ap) { a = av; b = ap; dess(); } };
  }

  /* ---- matrice à remplir ---- */
  function lire(s) {
    s = s.replace(/\s/g, '').replace(/,/g, '.').replace(/[−–]/g, '-');
    var m = /^([+-]?\d*\.?\d+)(?:\/(\d*\.?\d+))?$/.exec(s);
    return !m || (m[2] && !+m[2]) ? null : m[2] ? m[1] / m[2] : +m[1];
  }
  function ecrire(v) {
    for (var q = 1; q <= 16; q++) { var p = v * q; if (Math.abs(p - Math.round(p)) < 1e-6 && (q < 2 || q === 9 || q === 16 || q === 3 || q === 8)) { p = Math.round(p); return ('' + p).replace('-', '−') + (q > 1 ? '/' + q : ''); } }
    return ('' + Math.round(v * 1000) / 1000).replace('.', ',').replace('-', '−');
  }
  /* o : nom (description), lignes et colonnes (en-têtes HTML), couleurs (des lignes) */
  function matrice(host, M, cb, o) {
    o = o || {};
    var t = el('table', 'im-mat'), cs = [], n = M[0].length;
    if (o.colonnes) { var th = el('tr', 'im-tete', (o.lignes ? '<th></th>' : '') + o.colonnes.map(function (x) { return '<th>' + x + '</th>'; }).join('')); t.appendChild(th); }
    M.forEach(function (l, i) {
      var tr = el('tr', (i ? '' : 'im-l1') + (i === M.length - 1 ? ' im-ln' : '')); if (o.lignes) tr.appendChild(el('th', '', o.lignes[i]));
      cs.push(l.map(function (v, j) {
        var td = el('td', j === 0 ? 'im-c0' : j === n - 1 ? 'im-cn' : ''), e = el('input'); e.type = 'text'; e.inputMode = 'text'; e.autocomplete = 'off'; e.size = 4;
        e.setAttribute('aria-label', (o.nom || 'coefficient') + ', ligne ' + (i + 1) + ', colonne ' + (j + 1));
        e.addEventListener('input', function () { var x = lire(e.value); e.classList.toggle('im-faux', x === null); if (x !== null) { M[i][j] = x; cb(M); } });
        e.addEventListener('blur', function () { e.classList.remove('im-faux'); e.value = ecrire(M[i][j]); });
        e.addEventListener('focus', function () { e.select(); });
        td.appendChild(e); tr.appendChild(td); return e;
      })); t.appendChild(tr);
    });
    host.appendChild(t);
    function maj() { cs.forEach(function (l, i) { l.forEach(function (e, j) { if (document.activeElement !== e) e.value = ecrire(M[i][j]); e.classList.toggle('im-zero', !M[i][j]); }); }); }
    maj();
    return { M: M, maj: maj, set: function (N) { N.forEach(function (l, i) { l.forEach(function (v, j) { M[i][j] = v; }); }); if (document.activeElement && t.contains(document.activeElement)) document.activeElement.blur(); maj(); } };
  }

  /* ---- calculs ---- */
  /* vraie convolution (noyau retourné) ; au bord, on répète le dernier pixel. plus : constante ajoutée au résultat */
  function convoluer(im, K, plus) {
    var w = im.w, h = im.h, a = im.d, R = neuve(w, h), d = R.d, n = K.length, r = n >> 1, L = [], x, y, k, c, q; plus = plus || 0;
    for (y = 0; y < n; y++) for (x = 0; x < n; x++) if (K[y][x]) L.push([x - r, y - r, K[y][x]]);
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
      var s0 = plus, s1 = plus, s2 = plus;
      for (k = 0; k < L.length; k++) {
        q = L[k]; var X = x - q[0], Y = y - q[1]; X = X < 0 ? 0 : X >= w ? w - 1 : X; Y = Y < 0 ? 0 : Y >= h ? h - 1 : Y;
        c = 4 * (Y * w + X); s0 += q[2] * a[c]; s1 += q[2] * a[c + 1]; s2 += q[2] * a[c + 2];
      }
      c = 4 * (y * w + x); d[c] = s0; d[c + 1] = s1; d[c + 2] = s2;
    }
    return R;
  }
  function gris(im) { var n = im.w * im.h, g = new Float32Array(n), d = im.d; for (var i = 0; i < n; i++) g[i] = 0.299 * d[4 * i] + 0.587 * d[4 * i + 1] + 0.114 * d[4 * i + 2]; return g; }
  /* applique f(r, v, b) -> [r, v, b] à chaque pixel */
  function pixels(im, f) { var R = neuve(im.w, im.h), a = im.d, d = R.d; for (var i = 0; i < a.length; i += 4) { var p = f(a[i], a[i + 1], a[i + 2]); d[i] = p[0]; d[i + 1] = p[1]; d[i + 2] = p[2]; } return R; }
  function rvb(r, v, b) { return '<span style="color:' + RVB[0] + '">' + r + '</span>, <span style="color:' + RVB[1] + '">' + v + '</span>, <span style="color:' + RVB[2] + '">' + b + '</span>'; }
  function duo(host) { var d = el('div', 'im-duo'), a = el('div'), b = el('div'); d.appendChild(a); d.appendChild(b); host.appendChild(d); return [a, b]; }
  /* boutons de modèles : aucun n'est enfoncé quand le lecteur a changé quelque chose lui-même */
  function modeles(box, liste, v0, cb) { var bs = T.choix(box, liste, v0, cb); return { aucun: function () { bs.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); }); } }; }
  /* ne recalcule qu'une fois par image affichée */
  function differer(f) { var a = false; return function () { if (a) return; a = true; var fait = false, g = function () { if (fait) return; fait = true; a = false; f(); }; requestAnimationFrame(g); setTimeout(g, 60); }; }

  window.Im = { RAP: RAP, RVB: RVB, neuve: neuve, photo: photo, choisir: choisir, toile: toile, pointer: pointer, volet: volet, matrice: matrice, ecrire: ecrire, convoluer: convoluer, gris: gris, pixels: pixels, rvb: rvb, duo: duo, modeles: modeles, differer: differer, defis: window.Ord ? window.Ord.defis : function () { return function () { }; } };
})();
