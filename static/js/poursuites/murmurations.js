/* Page « Poursuites » (maths/geometrie/geo5) : les figures de la section « Murmurations ».
   Conteneurs (remplis par ce script) :
     mu-onde      un virage se transmet de voisin en voisin
     mu-zones     les trois cercles autour d'un oiseau, voisins à déplacer
     mu-labo      une nuée, ses réglages, et la carte des comportements
     mu-memoire   aller et retour : la nuée garde la trace de son passé
     mu-sept      écouter un cercle, ou écouter ses sept plus proches voisins
     mu-aimant    le modèle de Vicsek : ordre, désordre, et le passage de l'un à l'autre
     mu-ciel      une murmuration en trois dimensions, au crépuscule, avec un faucon
   Les calculs des figures planes sont dans moteur.js. Les données CARTE, ALLER, RETOUR et VICSEK ont été calculées
   d'avance avec ce même moteur (100 oiseaux, plusieurs tirages par réglage).
   Nécessite dynsys.js, tqc/commun.js et poursuites/moteur.js. */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, Mu = window.Murmures;
  if (!D || !T || !Mu) return;
  var C = T.C, nf = D.nf, TAU = D.TAU, clamp = D.clamp, DEG = Math.PI / 180;
  var fr = function (h) { return h.replace(/ ([:;?!%])/g, '\u00a0$1'); };
  var NB = { rep: C.rouge, ali: C.bleu, att: C.vert };
  function police(host) { return '13px ' + getComputedStyle(host).fontFamily; }

  /* un oiseau : un petit chevron tourné vers son cap ; sa couleur dit sa direction */
  function oiseau(g, x, y, a, t, coul) {
    var c = Math.cos(a), s = -Math.sin(a); g.fillStyle = coul; g.beginPath(); g.moveTo(x + t * c, y + t * s);
    g.lineTo(x - t * 0.75 * c + t * 0.62 * s, y - t * 0.75 * s - t * 0.62 * c); g.lineTo(x - t * 0.3 * c, y - t * 0.3 * s); g.lineTo(x - t * 0.75 * c - t * 0.62 * s, y - t * 0.75 * s + t * 0.62 * c); g.closePath(); g.fill();
  }
  var TEINTES = []; for (var q0 = 0; q0 < 72; q0++) TEINTES.push(T.teinte(q0 * TAU / 72 + 3.6, 42, 68));
  function teinte(a) { return TEINTES[((Math.round(a / TAU * 72) % 72) + 72) % 72]; }

  /* ---------------------------------------------------------------- un virage de proche en proche */
  function Onde(host) {
    var tau = 0.076, t = 0, debut = null, o = null, P = [], dist, S = T.cadre(host, function (w) { return w < 480 ? 0.72 : 0.46; }, [0, 30, 0, 14], 'Une volée vue de dessus : un virage se propage de voisin en voisin'), N;
    var info = T.infos(host, 'La nouvelle a parcouru 24 m en 1,05 s, soit 23 m/s. Un étourneau ne vole qu\'à 10 m/s environ (cercle en pointillé).'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'temps de réaction d\'un oiseau', 30, 200, 2, tau * 1000, function (v) { return nf(v, 0) + ' ms'; }, function (v) { tau = v / 1000; lancer(o); });
    D.bouton(b, '↺ Une alerte à gauche', function () { lancer([1, 0.5]); });
    function semer() {
      var h = 30 * S.H / S.W, x, y, r = 0; S.r[3] = h; P = [];
      for (y = 0.6; y < h; y += 1.04, r++) for (x = 0.6 + (r % 2) * 0.6; x < 30; x += 1.2) P.push([x + 0.34 * (Math.random() - 0.5), y + 0.34 * (Math.random() - 0.5)]);
      N = P.length;
    }
    /* rang de chaque oiseau : nombre de relais depuis le premier qui tourne */
    function lancer(q) {
      var h = S.r[3], i, j, l, m = 0; o = q || [1, 0.5]; var cx = o[0], cy = o[1] * h, d0 = 1e9; dist = new Int16Array(N).fill(-1);
      for (i = 0; i < N; i++) { var d = Math.hypot(P[i][0] - cx, P[i][1] - cy); if (d < d0) { d0 = d; m = i; } }
      dist[m] = 0; l = [m]; while (l.length) { i = l.shift(); for (j = 0; j < N; j++) if (dist[j] < 0 && Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]) < 2) { dist[j] = dist[i] + 1; l.push(j); } }
      debut = P[m]; t = 0; an.marche(true); dessiner();
    }
    function dessiner() {
      var g = S.ctx, e = S.W / 30, i, loin = 0, tl = 0, max = 0, dmax = 0; T.effacer(S);
      for (i = 0; i < N; i++) {
        var f = clamp((t - dist[i] * tau) / 0.35, 0, 1), a = (f * f * (3 - 2 * f)) * 1.75; max = Math.max(max, dist[i]);
        if (f > 0) { var d = Math.hypot(P[i][0] - debut[0], P[i][1] - debut[1]); if (d > loin) { loin = d; tl = dist[i] * tau; } }
        oiseau(g, S.px(P[i][0]), S.py(P[i][1]), a, Math.max(4.2, e * 0.42), f === 0 ? '#94A3B8' : f < 1 ? C.rose : C.bleu);
      }
      g.strokeStyle = C.ocre; g.lineWidth = 2; g.setLineDash([5, 5]); g.beginPath(); g.arc(S.px(debut[0]), S.py(debut[1]), 10 * t * e, 0, TAU); g.stroke(); g.setLineDash([]);
      info.innerHTML = fr((loin < 2 ? 'Un oiseau tourne. Ses voisins ne l\'ont pas encore imité.' : 'La nouvelle a parcouru ' + nf(loin, 0) + ' m en ' + nf(tl, 2) + ' s, soit <b>' + nf(loin / tl, 0) + ' m/s</b>.') + ' Un étourneau ne vole qu\'à 10 m/s environ (cercle en pointillé).');
      return max * tau + 0.8;
    }
    var an = T.animer(host, function (dt) { t += dt * 0.3; if (t > dessiner()) an.marche(false); }, null, false);
    S.cv.style.cursor = 'pointer'; S.cv.addEventListener('pointerdown', function (e) { var r = S.cv.getBoundingClientRect(); lancer([(e.clientX - r.left) / r.width * 30, 1 - (e.clientY - r.top) / r.height]); });
    T.suivre(S, function () { semer(); lancer(o); }); semer(); lancer(null); if (T.calme) { an.marche(false); t = 0.5; dessiner(); }
  }

  /* ---------------------------------------------------------------- les trois cercles */
  function Zones(host) {
    var rr = 1.35, ro = 2.8, ra = 4.35, V, prise = -1, cv = 120 * DEG, S = T.cadre(host, function (w) { return w < 480 ? 0.95 : 0.66; }, [-7, 7, -4.6, 4.6], 'Un oiseau, trois cercles autour de lui, et des voisins à déplacer');
    T.etq(S, 's\'écarter', 0, 0, 'c', NB.rep).pose(0.1, -0.72); T.etq(S, 's\'aligner', 0, 0, 'c', NB.ali).pose(0.1, 2.1); T.etq(S, 'se rapprocher', 0, 0, 'c', NB.att).pose(0.1, 3.6); var am = T.etq(S, 'angle mort', 0, 0, 'c', C.doux); am.pose(-2.9, -0.35);
    var info = T.infos(host, 'Un voisin est trop près : l\'oiseau s\'écarte d\'abord, puis tient compte des autres. Il veut tourner de 180° vers la gauche.'), b = T.boutons(T.commandes(host));
    D.bouton(b, 'Un seul voisin', function () { V = [[1.3, 1.4, 1.9]]; dessiner(); }); D.bouton(b, 'Plusieurs voisins', plusieurs); D.bouton(b, 'Un voisin trop près', function () { V = [[0.65, 0.55, 0.4], [1.7, -1.3, -0.6], [3, 1.9, 0.2]]; dessiner(); });
    function plusieurs() { V = [[1.9, 1.1, 0.9], [1.3, -1.7, 0.5], [-0.9, 2.1, 1.2], [2.7, 2.5, 0.2], [-2.6, 0.5, 2.5]]; dessiner(); }
    function dessiner() {
      var D0 = S.W < 480 ? 4.95 : 7, h = D0 * S.H / S.W; S.r[0] = -D0; S.r[1] = D0; S.r[2] = -h; S.r[3] = h; T.effacer(S); var g = S.ctx, e = S.W / 2 / D0, X = S.px(0), Y = S.py(0), rx = 0, ry = 0, ox = 0, oy = 0, ax = 0, ay = 0, nr = 0, no = 0, na = 0, nm = 0;
      [[ra, 'rgba(0,108,101,.10)', NB.att], [ro, 'rgba(11,79,124,.13)', NB.ali], [rr, 'rgba(179,38,30,.16)', NB.rep]].forEach(function (z) { g.beginPath(); g.moveTo(X, Y); g.arc(X, Y, z[0] * e, -cv, cv); g.closePath(); g.fillStyle = '#fff'; g.fill(); g.fillStyle = z[1]; g.fill(); g.beginPath(); g.arc(X, Y, z[0] * e, -cv, cv); g.strokeStyle = z[2]; g.lineWidth = 1.6; g.stroke(); });
      V.forEach(function (v) {
        var d = Math.hypot(v[0], v[1]), vu = v[0] >= d * Math.cos(cv), c = '#94A3B8';
        if (d >= ra) c = '#94A3B8'; else if (!vu) { nm++; } else if (d < rr) { nr++; var w = 4 * (1 - d / rr) / Math.max(d, 0.05); rx -= v[0] * w; ry -= v[1] * w; c = NB.rep; } else if (d < ro) { no++; ox += Math.cos(v[2]); oy += Math.sin(v[2]); c = NB.ali; } else { na++; ax += v[0] / d; ay += v[1] / d; c = NB.att; }
        if (c !== '#94A3B8') T.trait(S, 0, 0, v[0], v[1], c, 1.2, [3, 4]); oiseau(g, S.px(v[0]), S.py(v[1]), v[2], 13, c);
      });
      var ho = Math.hypot(ox, oy) || 1, ha = Math.hypot(ax, ay) || 1, gx = rx + ox / ho + ax / ha, gy = ry + oy / ho + ay / ha, l = Math.hypot(gx, gy);
      if (l > 0.05) T.fleche(S, 0, 0, 2.2 * gx / l, 2.2 * gy / l, C.ocre, 4, 14); oiseau(g, X, Y, 0, 15, '#1E293B');
      var a = Math.atan2(gy, gx) / DEG, suite = l > 0.05 ? Math.abs(a) < 2 ? ' Il veut continuer tout droit.' : ' Il veut tourner de <b>' + nf(Math.abs(a), 0) + '°</b> vers la ' + (a > 0 ? 'gauche' : 'droite') + '.' : ' Il continue tout droit.';
      info.innerHTML = fr((nr ? 'Un voisin est trop près : l\'oiseau s\'écarte d\'abord, puis tient compte des autres.' : no && na ? 'Il s\'aligne sur les plus proches, et se rapproche des plus lointains.' : no ? 'Il prend la même direction que ses voisins.' : na ? 'Il se rapproche, pour ne pas rester seul.' : nm ? 'Ce voisin est dans son dos : il ne le voit pas.' : 'Personne en vue.') + suite);
    }
    T.glisser(S, function (x, y) { prise = -1; var d = 0.9; V.forEach(function (v, i) { var q = Math.hypot(v[0] - x, v[1] - y); if (q < d) { d = q; prise = i; } }); if (prise < 0) return false; }, function (x, y) { V[prise][0] = clamp(x, S.r[0] + 0.3, S.r[1] - 0.3); V[prise][1] = clamp(y, S.r[2] + 0.3, S.r[3] - 0.3); dessiner(); });
    T.suivre(S, dessiner); plusieurs();
  }

  /* ---------------------------------------------------------------- une nuée vue de dessus : la caméra suit le plus gros groupe, et n'en change que s'il est nettement dépassé */
  function Vue(host, aspect, l0, aria) {
    var S = T.cadre(host, aspect, [-1, 1, -1, 1], aria), cam = null, suivis = null, tour = 0;
    function choisir(u) {
      var N = u.N, vu = new Uint8Array(N), avant = new Uint8Array(N), gros = [], fidele = [], f = 0; (suivis || []).forEach(function (i) { avant[i] = 1; });
      for (var i = 0; i < N; i++) {
        if (vu[i]) continue; var l = [i], c = 0; vu[i] = 1;
        for (var q = 0; q < l.length; q++) { c += avant[l[q]]; for (var j = 0; j < N; j++) if (!vu[j] && Math.hypot(u.x[j] - u.x[l[q]], u.y[j] - u.y[l[q]]) < 4) { vu[j] = 1; l.push(j); } }
        if (l.length > gros.length) gros = l; if (c > f) { f = c; fidele = l; }
      }
      suivis = gros.length < 0.15 * N ? null : fidele.length > 0.6 * gros.length ? fidele : gros;
    }
    return {
      S: S, neuf: function () { cam = suivis = null; tour = 0; },
      dessiner: function (u, lmin) {
        var W = S.W, H = S.H, m = u.mesures(), i, ds = [], g = S.ctx, x, y, cx = m.cx, cy = m.cy; if (tour++ % 10 === 0) choisir(u); if (suivis) { cx = cy = 0; suivis.forEach(function (i) { cx += u.x[i] / suivis.length; cy += u.y[i] / suivis.length; }); } for (i = 0; i < u.N; i++) ds.push(Math.max(Math.abs(u.x[i] - cx), Math.abs(u.y[i] - cy) * W / H)); ds.sort(function (a, b) { return a - b; });
        var l = clamp(ds[Math.floor(u.N * 0.96)] * 1.25, lmin || l0, 2.6 * l0); if (!cam) cam = [cx, cy, l]; cam[0] += 0.12 * (cx - cam[0]); cam[1] += 0.12 * (cy - cam[1]); cam[2] += 0.04 * (l - cam[2]);
        var k = cam[2], h = k * H / W; S.r[0] = cam[0] - k; S.r[1] = cam[0] + k; S.r[2] = cam[1] - h; S.r[3] = cam[1] + h; T.effacer(S);
        g.fillStyle = '#D5DEE8'; for (x = Math.ceil(S.r[0] / 3) * 3; x < S.r[1]; x += 3) for (y = Math.ceil(S.r[2] / 3) * 3; y < S.r[3]; y += 3) { g.beginPath(); g.arc(S.px(x), S.py(y), 1.3, 0, TAU); g.fill(); }
        var t = clamp(0.5 * W / (2 * k), 4, 8.5); for (i = 0; i < u.N; i++) oiseau(g, S.px(u.x[i]), S.py(u.y[i]), u.a[i], t, teinte(u.a[i]));
        return m;
      }
    };
  }
  function avancer(u, dt) { var n = Math.max(1, Math.ceil(dt / 0.1)); for (var i = 0; i < n; i++) u.pas(dt / n); }
  /* tirages (essaim, tourbillon, vol parallèle, éclatement) sur 6 : lignes = largeur d'attraction 0, 2, … 14 ; colonnes = largeur d'alignement 0, 1, … 12 */
  var CARTE = ['0006 0006 0006 0015 0015 0042 0060 0060 0060 0060 0060 0060 0060', '0006 0015 1104 3021 0510 0600 2040 0060 0060 0060 0060 0060 0060', '6000 0132 0231 1500 0600 2400 1230 0060 0060 0060 0060 0060 0060', '6000 0420 0600 0600 0600 0600 3120 1050 0060 0060 0060 0060 0060',
    '6000 1230 0510 0600 0600 0600 3120 0060 0060 0060 0060 0060 0060', '6000 1410 2400 0600 0600 1500 3120 0060 0060 0060 0060 0060 0060', '6000 0600 0600 0600 1500 1500 3030 1050 0060 0060 0060 0060 0060', '6000 0600 0600 0600 0600 1500 2130 0060 0060 0060 0060 0060 0060'].map(function (l) { return l.split(' '); });
  var ETATS = { s: ['essaim', '#E3B04B'], T: ['tourbillon', '#B04A7C'], P: ['vol parallèle', '#4B86B4'], E: ['éclatement', '#B8C2CE'] };
  function rvb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }

  /* ---------------------------------------------------------------- le laboratoire */
  function Labo(host) {
    var u = new Mu.Nuee(100, { dro: 2, dra: 12, vitesse: 2, bruit: 0.1, virage: 60 * DEG, vue: 240 * DEG }), n = 0, doigt = null, P = 0, M = 0, G = 1;
    var b = T.boutons(host), V = Vue(host, function (w) { return w < 480 ? 0.85 : 0.52; }, 13, 'Cent oiseaux vus de dessus, avec les réglages choisis'), info = T.infos(host, 'Alignement&nbsp;: 100&nbsp;%. Rotation autour du centre&nbsp;: 100&nbsp;%.<br>La nuée s\'est séparée en 24 groupes.');
    var duo = T.duo(host), K = T.cadre(duo[0], 0.72, [-0.5, 12.5, -1, 15], 'Carte des comportements selon les largeurs des couronnes d\'alignement et d\'attraction'), ctl = T.commandes(duo[1]); T.sous(duo[0], '→ alignement, de 0 à 12<br>↑ attraction, de 0 à 14');
    ['essaim', 'tourbillon', 'vol parallèle', 'éclatement'].forEach(function (q, i) { var p = [[0.1, 11.2], [3, 8.4], [9.4, 7], [2, 0]][i], e = T.etq(K, '<b>' + q + '</b>', p[0], p[1], 'c', ['#5E4306', '#fff', '#fff', '#334155'][i]); e.e.style.textShadow = 'none'; e.e.style.fontSize = '0.82em'; if (!i) { e.e.style.transform = 'translate(-50%,-50%) rotate(-90deg)'; } });
    var s1 = D.slider(ctl, 'largeur de la couronne d\'alignement', 0, 12, 0.5, u.dro, function (v) { return nf(v, 1); }, function (v) { u.dro = v; carte(); }), s2 = D.slider(ctl, 'largeur de la couronne d\'attraction', 0, 14, 0.5, u.dra, function (v) { return nf(v, 1); }, function (v) { u.dra = v; carte(); }),
      s3 = D.slider(ctl, 'erreur sur la direction', 0, 60, 1, 6, function (v) { return nf(v, 0) + '°'; }, function (v) { u.bruit = v * DEG; }), s4 = D.slider(ctl, 'champ de vision', 120, 360, 10, 240, function (v) { return nf(v, 0) + '°'; }, function (v) { u.vue = v * DEG; });
    var bs = T.choix(b, [[[0, 12, 6], 'Moucherons'], [[2, 12, 6], 'Tourbillon'], [[4, 12, 22, 0], 'Vol changeant'], [[10, 12, 6], 'Vol parallèle'], [[1, 0.5, 6], 'Éclatement']], null, function (v) { regler(v[0], v[1], v[2], v[3]); });
    D.bouton(T.boutons(ctl), '↺ Repartir au hasard', function () { semer(); });
    bs[1].setAttribute('aria-pressed', 'true');
    function regler(o, a, br, cap) { u.dro = o; u.dra = a; u.bruit = br * DEG; u.vue = 240 * DEG; s1.set(o); s2.set(a); s3.set(br); s4.set(240); semer(cap); carte(); }
    function semer(cap) { u.semer(cap); V.neuf(); n = 0; P = M = 0; G = 1; if (an) an.marche(true); }
    var im = document.createElement('canvas'); im.width = 13; im.height = 8; (function () { var g = im.getContext('2d'), d = g.createImageData(13, 8), c = ['s', 'T', 'P', 'E'].map(function (k) { return rvb(ETATS[k][1]); }); for (var j = 0; j < 8; j++) for (var i = 0; i < 13; i++) for (var k = 0; k < 4; k++) { var o = 4 * ((7 - j) * 13 + i), v = 0; if (k === 3) v = 255; else for (var e = 0; e < 4; e++) v += +CARTE[j][i][e] / 6 * c[e][k]; d.data[o + k] = v; } g.putImageData(d, 0, 0); })();
    function carte() { var g = K.ctx; T.effacer(K); g.save(); g.beginPath(); g.roundRect(0, 0, K.W, K.H, 12); g.clip(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, K.W, K.H); g.restore(); g.beginPath(); g.arc(K.px(u.dro), K.py(u.dra), 8, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = '#1E293B'; g.lineWidth = 3; g.stroke(); }
    function lire(x, y) { u.dro = clamp(Math.round(2 * x) / 2, 0, 12); u.dra = clamp(Math.round(2 * y) / 2, 0, 14); s1.set(u.dro); s2.set(u.dra); carte(); an.marche(true); }
    T.glisser(K, lire, lire);
    function dessiner() {
      var m = V.dessiner(u, 9.5); if (doigt) { var g = V.S.ctx; g.beginPath(); g.arc(doigt[0], doigt[1], 11, 0, TAU); g.fillStyle = 'rgba(179,38,30,.85)'; g.fill(); }
      P += (n ? 0.06 : 1) * (m.P - P); M += (n ? 0.06 : 1) * (m.M - M); if (n++ % 12 === 0) G = u.groupes(3).filter(function (k) { return k > 2; }).length || 1;
      if (n % 8 === 1) info.innerHTML = 'Alignement&nbsp;: <b>' + nf(100 * P, 0) + '&nbsp;%</b>. Rotation autour du centre&nbsp;: <b>' + nf(100 * M, 0) + '&nbsp;%</b>.<br>' + (G > 1 ? 'La nuée s\'est séparée en ' + G + ' groupes.' : 'La nuée tient en un seul groupe.');
    }
    var an = T.animer(host, function (dt) { if (doigt) u.faucon = { x: V.S.ix(doigt[0]), y: V.S.iy(doigt[1]), r: 4.5 }; else u.faucon = null; avancer(u, dt * 4.5); dessiner(); }, b.parentNode === host ? T.boutons(ctl) : null);
    var cv = V.S.cv; cv.style.cursor = 'crosshair'; cv.style.touchAction = 'pan-y'; function pos(e) { var r = cv.getBoundingClientRect(); doigt = [e.clientX - r.left, e.clientY - r.top]; }
    cv.addEventListener('pointerdown', function (e) { pos(e); try { cv.setPointerCapture(e.pointerId); } catch (x) { } }); cv.addEventListener('pointermove', function (e) { if (doigt) pos(e); }); ['pointerup', 'pointercancel'].forEach(function (k) { cv.addEventListener(k, function () { doigt = null; }); });
    T.suivre([V.S, K], function () { dessiner(); carte(); }); for (var i = 0; i < 500; i++) u.pas(0.1); carte(); dessiner();
  }

  /* ---------------------------------------------------------------- aller et retour */
  /* alignement moyen quand la couronne d'alignement passe de 0 à 10 par pas de 0,5, puis revient (24 tirages, 100 oiseaux, attraction 12) */
  var ALLER = [0.07, 0.35, 0.31, 0.29, 0.23, 0.18, 0.12, 0.11, 0.09, 0.12, 0.16, 0.25, 0.38, 0.55, 0.78, 0.9, 0.94, 0.95, 0.95, 0.96, 0.96], RETOUR = [0.09, 0.24, 0.3, 0.34, 0.39, 0.48, 0.58, 0.7, 0.79, 0.83, 0.87, 0.9, 0.91, 0.92, 0.93, 0.95, 0.95, 0.95, 0.96, 0.96, 0.96];
  function Memoire(host) {
    var u = new Mu.Nuee(100, { dro: 0, dra: 12, vitesse: 2, bruit: 0.1, virage: 60 * DEG, vue: 240 * DEG }), sens = 1, moy = null, tr = [[], []], duo = T.duo(host), V = Vue(duo[0], 0.86, 9, 'La nuée pendant l\'aller et le retour'), K = T.cadre(duo[1], 0.86, [-1.5, 10.6, -0.2, 1.1], 'Alignement de la nuée à l\'aller et au retour');
    T.etq(K, 'alignement', 0.25, 1.05, 's', C.encre); T.etq(K, 'largeur de la couronne', 10.5, -0.14, 'e', C.encre); T.etq(K, '<b>aller</b>', 7.2, 0.36, 'c', C.rose); T.etq(K, '<b>retour</b>', 1.9, 0.62, 'c', C.bleu);
    var info = T.infos(host, 'Retour : les oiseaux s\'écoutent de moins en moins. Largeur de la couronne d\'alignement : 10,0.'), b = T.boutons(T.commandes(host)); D.bouton(b, '↺ Recommencer', neuf);
    function neuf() { u.dro = 0; u.semer(); for (var i = 0; i < 200; i++) u.pas(0.1); sens = 1; tr = [[], []]; moy = null; V.neuf(); an.marche(!T.calme); dessiner(); }
    function dessiner() {
      var m = V.dessiner(u, 7), g = K.ctx, xs = ALLER.map(function (_, i) { return i / 2; }); T.effacer(K); moy = moy === null ? m.P : moy + 0.03 * (m.P - moy);
      T.trait(K, 0, 0, 10.5, 0, C.gris, 1.5); T.trait(K, 0, 0, 0, 1, C.gris, 1.5); g.fillStyle = C.doux; g.font = police(host); g.textAlign = 'right'; g.textBaseline = 'middle'; [[0, '0'], [0.5, '50\u00a0%'], [1, '100\u00a0%']].forEach(function (q) { g.fillText(q[1], K.px(-0.15), K.py(q[0])); });
      g.globalAlpha = 0.28; T.courbe(K, xs, ALLER, C.rose, 7); T.courbe(K, xs, RETOUR, C.bleu, 7); g.globalAlpha = 1;
      [C.rose, C.bleu].forEach(function (c, i) { if (tr[i].length > 1) T.courbe(K, tr[i].map(function (p) { return p[0]; }), tr[i].map(function (p) { return p[1]; }), c, 2); }); T.rond(K, u.dro, moy, 6, sens > 0 ? C.rose : C.bleu, '#fff');
      info.innerHTML = fr(!an.anime && sens < 0 && u.dro === 0 ? 'Mêmes réglages au départ et à l\'arrivée, mais deux chemins différents.' : (sens > 0 ? 'Aller : les oiseaux s\'écoutent de plus en plus.' : 'Retour : les oiseaux s\'écoutent de moins en moins.') + ' Largeur de la couronne d\'alignement : ' + nf(u.dro, 1) + '.');
    }
    var an = T.animer(host, function (dt) {
      avancer(u, dt * 7); u.dro = clamp(u.dro + sens * dt * 0.34, 0, 10); tr[sens > 0 ? 0 : 1].push([u.dro, moy === null ? u.mesures().P : moy]);
      if (sens > 0 && u.dro >= 10) sens = -1; else if (sens < 0 && u.dro <= 0) an.marche(false); dessiner();
    }, b);
    T.suivre([V.S, K], dessiner); neuf();
  }

  /* ---------------------------------------------------------------- un cercle, ou sept voisins */
  function Sept(host) {
    var e = 1, vol = false, t = 0, B = [], duo = T.duo(host), F = [0, 7].map(function (k, i) { return { k: k, V: Vue(duo[i], 0.92, 12, k ? 'Chaque oiseau écoute ses sept plus proches voisins' : 'Chaque oiseau écoute ceux qui sont dans son cercle'), u: null }; });
    T.sous(duo[0], 'chacun écoute <b>son cercle</b>'); T.sous(duo[1], 'chacun écoute <b>ses sept voisins</b>');
    var info = T.infos(host, 'Avec les cercles, chaque oiseau écoute en moyenne 6,2 voisins. Avec la règle des sept, toujours 7.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    D.slider(gr, 'étirement de la volée', 1, 2.5, 0.1, e, function (v) { return '× ' + nf(v, 1); }, function (v) { e = v; poser(); });
    D.bouton(b, '▶ Laisser voler', function () { if (vol) poser(); vol = true; t = 0; an.marche(true); }); D.bouton(b, '↺ Remettre en place', poser);
    for (var q = -5; q <= 5; q++) for (var p = -5; p <= 5; p++) if (Math.abs(p + q) <= 5) B.push([1.35 * (p + q / 2) + 0.12 * Mu.gauss(), 1.17 * q + 0.12 * Mu.gauss(), 0.25 * Mu.gauss()]);
    var centre = B.length >> 1;
    function poser() {
      F.forEach(function (f) { var u = f.u = new Mu.Nuee(B.length, { vitesse: 2, bruit: 0.1, virage: 60 * DEG, vue: TAU, k: f.k, dro: f.k ? 1 : 0.6, dra: f.k ? 1 : 0.6 }); B.forEach(function (o, i) { u.x[i] = e * o[0]; u.y[i] = e * o[1]; u.a[i] = o[2]; }); f.V.neuf(); });
      vol = false; an.marche(false); dessiner();
    }
    function dessiner() {
      var m = [0, 0], g3 = [0, 0];
      F.forEach(function (f, i) {
        var u = f.u, S = f.V.S, g = S.ctx; f.V.dessiner(u, 4.5 + 5.2 * e); g.lineWidth = 1;
        for (var j = 0; j < u.N; j++) { var l = u.voisins(j); m[i] += l.length / u.N; g.strokeStyle = j === centre ? C.rose : 'rgba(100,116,139,.28)'; g.lineWidth = j === centre ? 2.6 : 1; l.forEach(function (v) { T.trait(S, u.x[j], u.y[j], u.x[v[1]], u.y[v[1]], g.strokeStyle, g.lineWidth); }); }
        T.rond(S, u.x[centre], u.y[centre], 6, C.rose, '#fff'); g3[i] = u.groupes(2.5)[0];
        u.voisins(centre).forEach(function (v) { T.trait(S, u.x[centre], u.y[centre], u.x[v[1]], u.y[v[1]], C.rose, 2.6); });
      });
      info.innerHTML = fr(vol ? 'Le plus grand groupe réunit <b>' + nf(100 * g3[0] / B.length, 0) + ' %</b> des oiseaux avec les cercles, <b>' + nf(100 * g3[1] / B.length, 0) + ' %</b> avec les sept voisins.' : 'Avec les cercles, chaque oiseau écoute en moyenne <b>' + nf(m[0], 1) + '</b> voisin' + (m[0] >= 2 ? 's' : '') + '. Avec la règle des sept, toujours <b>7</b>.');
    }
    var an = T.animer(host, function (dt) { if (vol) { t += dt * 2.5; F.forEach(function (f) { avancer(f.u, dt * 2.5); }); if (t > 14) { an.marche(false); } } dessiner(); }, null, false);
    T.suivre([F[0].V.S, F[1].V.S], function () { if (F[0].u) dessiner(); }); poser();
  }

  /* ---------------------------------------------------------------- un aimant qui vole */
  /* ordre moyen pour une erreur de 0, 5, 10 … 100 % (400 flèches, carré de côté 12, portée 1, pas 0,05) */
  var VICSEK = [1, 0.99, 0.97, 0.94, 0.89, 0.84, 0.77, 0.68, 0.58, 0.50, 0.39, 0.25, 0.19, 0.12, 0.08, 0.06, 0.06, 0.05, 0.05, 0.04, 0.04];
  function Aimant(host) {
    var u = new Mu.Vicsek(400, 12, { eta: 0.1, v: 0.05 }), moy = 0.1, hist = [], duo = T.duo(host), S = T.cadre(duo[0], 0.92, [0, 12, 0, 11.04], 'Des flèches qui s\'alignent sur leurs voisines'), K = T.cadre(duo[1], 0.92, [-16, 106, -0.2, 1.12], 'L\'ordre selon l\'erreur');
    T.etq(K, 'ordre', 3, 1.08, 's', C.encre); T.etq(K, 'erreur', 104, -0.06, 'e', C.encre); T.etq(K, '<b>la volée</b>', 28, 0.5, 'c', C.bleu); T.etq(K, '<b>les moucherons</b>', 82, 0.3, 'c', '#8A5A06');
    var info = T.infos(host, 'Erreur de 100 %, ordre de 100 % : tout bascule au moindre écart, des bandes se forment et se défont.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
    var s = D.slider(gr, 'erreur sur la direction (la « température »)', 0, 100, 1, 10, function (v) { return nf(v, 0) + ' %'; }, function (v) { u.eta = v / 100; hist = []; }); var bt = [['Froid', 10], ['Au bord du désordre', 48], ['Chaud', 85]];
    bt.forEach(function (q) { D.bouton(b, q[0], function () { u.eta = q[1] / 100; s.set(q[1]); hist = []; an.marche(true); }); });
    function dessiner() {
      var g = S.ctx, i, e = S.W / 12; T.effacer(S); S.r[3] = 12 * S.H / S.W; for (i = 0; i < u.N; i++) if (u.y[i] < S.r[3] + 0.2) oiseau(g, S.px(u.x[i]), S.py(u.y[i]), u.a[i], clamp(e * 0.2, 4.5, 7), teinte(u.a[i]));
      moy += 0.04 * (u.ordre() - moy); g = K.ctx; T.effacer(K); g.fillStyle = 'rgba(151,14,83,.08)'; g.fillRect(K.px(40), K.py(1), K.px(60) - K.px(40), K.py(0) - K.py(1)); T.trait(K, 0, 0, 103, 0, C.gris, 1.5); T.trait(K, 0, 0, 0, 1, C.gris, 1.5);
      g.fillStyle = C.doux; g.font = police(host); g.textBaseline = 'middle'; g.textAlign = 'right'; [[0, '0'], [0.5, '50\u00a0%'], [1, '100\u00a0%']].forEach(function (q) { g.fillText(q[1], K.px(-2), K.py(q[0])); }); g.textAlign = 'center'; [[50, '50\u00a0%']].forEach(function (q) { g.fillText(q[1], K.px(q[0]), K.py(-0.06)); });
      T.courbe(K, VICSEK.map(function (_, i) { return 5 * i; }), VICSEK, C.encre, 2.5); T.rond(K, 100 * u.eta, moy, 7, C.rose, '#fff');
      info.innerHTML = fr('Erreur de ' + nf(100 * u.eta, 0) + ' %, ordre de <b>' + nf(100 * moy, 0) + ' %</b> : ' + (u.eta < 0.4 ? 'tout le monde va dans le même sens.' : u.eta < 0.6 ? 'des groupes se forment, hésitent et se défont.' : 'chacun va de son côté.'));
    }
    var an = T.animer(host, function () { u.pas(); dessiner(); }, b); for (var i = 0; i < 300; i++) u.pas(); moy = u.ordre(); T.suivre([S, K], dessiner); dessiner();
  }

  /* ---------------------------------------------------------------- une murmuration en trois dimensions */
  function Ciel(host) {
    var petit = host.clientWidth < 520, N = petit ? 700 : 1300, K = 7, KM = 14, NM = 2000, t = 0, tour = 0, F = null, S = T.cadre(host, function (w) { return w < 480 ? 0.8 : 0.54; }, [0, 1, 0, 1], 'Une murmuration au crépuscule'); S.cv.style.borderRadius = '16px';
    var X = new Float32Array(3 * NM), V = new Float32Array(3 * NM), W3 = new Float32Array(3 * NM), L = new Int16Array(KM * NM), nL = new Int8Array(NM), ordre = new Int16Array(NM), RL = new Float32Array(NM), i;
    var info = T.infos(host, 'Le faucon passe. La nuée s\'ouvre devant lui, puis se referme.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl), fond = null, CZ = 13, vise = null, recul = 1;
    D.slider(gr, 'nombre de voisins écoutés', 1, KM, 1, K, function (v) { return nf(v, 0); }, function (v) { K = v; }); D.slider(gr, 'nombre d\'oiseaux', 200, NM, 100, N, function (v) { return nf(v, 0); }, function (v) { for (var j = N; j < v; j++) naitre(j); N = v; });
    D.bouton(b, 'Lâcher le faucon', function () { if (F) return; var c = centre(), a = TAU * Math.random(); F = { t: 0, n: 0, x: [c[0] + 46 * Math.cos(a), c[1] + 16 * Math.sin(a), c[2] + 24], v: [0, 0, 0] }; an.marche(true); });
    function naitre(j) { for (var k = 0; k < 3; k++) { X[3 * j + k] = [0, 0, CZ][k] + [14, 7, 4][k] * Mu.gauss() * 0.6; V[3 * j + k] = [9, 0, 0][k] + Mu.gauss(); } nL[j] = 0; }
    function centre() { var c = [0, 0, 0], j, k; for (j = 0; j < N; j++) for (k = 0; k < 3; k++) c[k] += X[3 * j + k] / N; return c; }
    var pd = new Float32Array(KM + 1), pj = new Int16Array(KM + 1);
    function chercher(i) { var n = 0, j, x = X[3 * i], y = X[3 * i + 1], z = X[3 * i + 2], a, c, e, d, m; for (j = 0; j < N; j++) { if (j === i) continue; a = X[3 * j] - x; c = X[3 * j + 1] - y; e = X[3 * j + 2] - z; d = a * a + c * c + e * e; if (n === KM && d >= pd[KM - 1]) continue; m = n < KM ? n++ : KM - 1; while (m > 0 && pd[m - 1] > d) { pd[m] = pd[m - 1]; pj[m] = pj[m - 1]; m--; } pd[m] = d; pj[m] = j; } for (m = 0; m < n; m++) L[i * KM + m] = pj[m]; nL[i] = n; }
    /* chaque oiseau : s'écarter, s'aligner, se rapprocher (de ses K plus proches voisins), rester au-dessus du dortoir, garder sa vitesse, fuir le faucon */
    function pas(dt) {
      var i, k, m, q = 5; for (i = tour % q; i < N; i += q) chercher(i); tour++;
      for (i = 0; i < N; i++) if (!nL[i]) chercher(i);
      var gx = 15 * Math.sin(0.21 * t), gy = 7 * Math.sin(0.34 * t + 1), gz = CZ + 3.5 * Math.sin(0.27 * t + 2);
      for (i = 0; i < N; i++) {
        var x = X[3 * i], y = X[3 * i + 1], z = X[3 * i + 2], vx = V[3 * i], vy = V[3 * i + 1], vz = V[3 * i + 2], n = Math.min(K, nL[i]), sx = 0, sy = 0, sz = 0, ax = 0, ay = 0, az = 0, cx = 0, cy = 0, cz = 0, j, a, c, e, d;
        for (m = 0; m < n; m++) { j = L[i * KM + m]; if (j >= N) continue; a = X[3 * j] - x; c = X[3 * j + 1] - y; e = X[3 * j + 2] - z; d = Math.sqrt(a * a + c * c + e * e) + 1e-6; if (d < 1.15) { var w = (1.15 - d) / d; sx -= a * w; sy -= c * w; sz -= e * w; } ax += V[3 * j] - vx; ay += V[3 * j + 1] - vy; az += V[3 * j + 2] - vz; cx += a; cy += c; cz += e; }
        n = Math.max(1, n); var fx = 26 * sx + 3.4 * ax / n + 1.5 * cx / n, fy = 26 * sy + 3.4 * ay / n + 1.5 * cy / n, fz = 26 * sz + 3.4 * az / n + 1.5 * cz / n;
        a = gx - x; c = gy - y; e = gz - z; d = Math.sqrt(a * a + c * c + 4 * e * e) + 1e-6; w = Math.min(1, Math.max(0, d - 6) / 14) * 7 / d; fx += a * w; fy += c * w; fz += 2.2 * e * w + 0.12 * e; if (z < 4) fz += 6 * (4 - z);
        fx += 3.2 * Math.sin(0.19 * y + 0.9 * t) * Math.cos(0.23 * z + 0.3 * t); fy += 2.4 * Math.sin(0.17 * x - 0.7 * t); fz += 2 * Math.sin(0.15 * x + 0.8 * t + 0.2 * y) - 0.9 * vz;
        var s = Math.sqrt(vx * vx + vy * vy + vz * vz) + 1e-6, v0 = 10;
        if (F) { a = x - F.x[0]; c = y - F.x[1]; e = z - F.x[2]; d = Math.sqrt(a * a + c * c + e * e) + 1e-6; if (d < 8) { w = 75 * (1 - d / 8) / d; fx += a * w; fy += c * w; fz += e * w; v0 = 14; } }
        w = 1.6 * (v0 - s) / s; fx += vx * w + 1.6 * Mu.gauss(); fy += vy * w + 1.6 * Mu.gauss(); fz += vz * w + 1.1 * Mu.gauss(); d = Math.sqrt(fx * fx + fy * fy + fz * fz); if (d > 45) { fx *= 45 / d; fy *= 45 / d; fz *= 45 / d; }
        RL[i] += 0.15 * (Math.min(1, Math.abs(fx * vy - fy * vx) / s / 22) - RL[i]); W3[3 * i] = vx + dt * fx; W3[3 * i + 1] = vy + dt * fy; W3[3 * i + 2] = vz + dt * fz;
      }
      for (i = 0; i < 3 * N; i++) { V[i] = W3[i]; X[i] += dt * V[i]; }
      if (F) { var o = centre(), vis = F.n === 0 ? o : [F.x[0] + 30 * F.d[0], F.x[1] + 30 * F.d[1], 26], l = Math.hypot(vis[0] - F.x[0], vis[1] - F.x[1], vis[2] - F.x[2]) + 1e-6; for (k = 0; k < 3; k++) { F.v[k] += dt * 3 * ((vis[k] - F.x[k]) / l * 27 - F.v[k]); F.x[k] += dt * F.v[k]; } if (F.n === 0 && l < 4) { F.n = 1; var h = Math.hypot(F.v[0], F.v[1]) + 1e-6; F.d = [F.v[0] / h, F.v[1] / h]; } F.t += dt; if (F.t > 6) F = null; }
    }
    /* le ciel, l'horizon et les arbres, dessinés une fois par taille */
    function decor() {
      var W = S.W, H = S.H, d = S.cv.width / W, g; fond = document.createElement('canvas'); fond.width = S.cv.width; fond.height = S.cv.height; g = fond.getContext('2d'); g.scale(d, d);
      var q = g.createLinearGradient(0, 0, 0, H); [[0, '#34466F'], [0.34, '#7C7FA3'], [0.6, '#D9A08C'], [0.8, '#F3C48C'], [0.92, '#FBE3B4']].forEach(function (c) { q.addColorStop(c[0], c[1]); }); g.fillStyle = q; g.fillRect(0, 0, W, H);
      q = g.createRadialGradient(W * 0.7, H * 0.9, 0, W * 0.7, H * 0.9, W * 0.42); q.addColorStop(0, 'rgba(255,240,200,.85)'); q.addColorStop(0.12, 'rgba(255,214,140,.5)'); q.addColorStop(1, 'rgba(255,190,120,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(255,225,205,.16)'; [[0.2, 0.55, 0.3], [0.55, 0.64, 0.38], [0.85, 0.48, 0.24], [0.4, 0.74, 0.3]].forEach(function (c) { g.beginPath(); g.ellipse(W * c[0], H * c[1], W * c[2], H * 0.012, 0, 0, TAU); g.fill(); });
      [[0.9, 0.03, '#6B5A6E', 3], [0.94, 0.028, '#2B2A40', 11]].forEach(function (c) { g.fillStyle = c[2]; g.beginPath(); g.moveTo(0, H); for (var x = 0; x <= W; x += 2) { var u = x / W * 20 * c[3] / 5; g.lineTo(x, H * (c[0] - c[1] * (0.5 * Math.sin(u) + 0.3 * Math.sin(2.3 * u + 1) + (c[3] > 5 ? 0.35 * Math.abs(Math.sin(5.1 * u)) * Math.abs(Math.sin(0.7 * u + 2)) : 0)))); } g.lineTo(W, H); g.fill(); });
    }
    /* le regard suit la nuée, et prend du recul quand elle s'étale */
    function regarder(W, H, foc) {
      var c = centre(), l = [], j, r; for (j = 0; j < N; j += 5) { r = foc / Math.max(12, X[3 * j + 1] + 46); l.push(Math.max(Math.abs(X[3 * j] - c[0]) * r / (0.46 * W), (X[3 * j + 2] - 1) * r / (0.85 * H))); }
      l.sort(function (a, b) { return a - b; }); r = clamp(1 / l[Math.floor(0.97 * l.length)], 0.5, 1); if (vise === null) { vise = c[0]; recul = r; } vise += 0.05 * (c[0] - vise); recul += 0.03 * (r - recul);
    }
    function dessiner() {
      var g = S.ctx, W = S.W, H = S.H, j, foc = Math.max(W, H * 1.35) * 0.98, yo = H * 0.9; regarder(W, H, foc); foc *= recul; if (!fond || fond.width !== S.cv.width || fond.height !== S.cv.height) decor(); g.drawImage(fond, 0, 0, W, H); g.lineCap = 'round';
      /* l'observateur est au sol, à 46 m ; X vers la droite, Y vers le fond, Z vers le haut */
      for (var c = 0; c < 4; c++) { g.beginPath(); for (j = c; j < N; j += 4) { var p = X[3 * j + 1] + 46; if (p < 3) continue; var f = foc / p, x = W / 2 + (X[3 * j] - vise) * f, y = yo - (X[3 * j + 2] - 1) * f, s = Math.hypot(V[3 * j], V[3 * j + 1], V[3 * j + 2]), a = V[3 * j] / s, e = -V[3 * j + 2] / s, l = f * (0.13 + 0.16 * RL[j]), bat = (0.55 + 0.45 * Math.sin(38 * t + j * 2.4)) * l; if (x < -9 || x > W + 9) continue; g.moveTo(x - a * l, y - e * l); g.lineTo(x + a * l, y + e * l); g.moveTo(x - 0.5 * l * a + e * bat, y - 0.5 * l * e - bat); g.lineTo(x, y); g.lineTo(x - 0.5 * l * a - e * bat, y - 0.5 * l * e + bat * 0.6); } g.strokeStyle = 'rgba(24,22,38,.82)'; g.lineWidth = clamp(W / 520, 0.9, 1.5); g.stroke(); }
      if (F && F.x[1] > -42) { f = foc / (F.x[1] + 46); x = W / 2 + (F.x[0] - vise) * f; y = yo - (F.x[2] - 1) * f; a = Math.atan2(F.v[2], F.v[0]); oiseau(g, x, y, a, Math.max(7, 0.85 * f), '#7A1210'); }
      g.lineCap = 'butt';
    }
    for (i = 0; i < NM; i++) naitre(i);
    var an = T.animer(host, function (dt) { t += dt; pas(dt); dessiner(); var h = F ? 'Le faucon passe. La nuée s\'ouvre devant lui, puis se referme.' : 'Chaque oiseau ne connaît que ' + (K > 1 ? 'ses ' + K + ' plus proches voisins.' : 'son plus proche voisin.'); if (info.innerHTML !== h) info.innerHTML = h; }, b);
    for (i = 0; i < 90; i++) { t += 1 / 30; pas(1 / 30); } T.suivre(S, dessiner); dessiner(); info.innerHTML = 'Chaque oiseau ne connaît que ses 7 plus proches voisins.';
  }

  T.poser({ 'mu-onde': Onde, 'mu-zones': Zones, 'mu-labo': Labo, 'mu-memoire': Memoire, 'mu-sept': Sept, 'mu-aimant': Aimant, 'mu-ciel': Ciel });
})();
