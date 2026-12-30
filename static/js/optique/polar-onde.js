/* La lumière polarisée dans l'espace : l'onde traverse des polariseurs et des lames à retard.
   Conteneurs :  <div class="po-retard"></div>   un cristal d'épaisseur réglable, les deux composantes et l'état de sortie
                 <div class="po-trois"></div>    trois polariseurs successifs
                 <div class="po-lames"></div>    un polariseur, deux lames à retard et un analyseur facultatif
   Nécessite dynsys.js et optique/commun.js.
   Le champ vaut Re(J e^{i(kz − ωt)}) ; J est transformé par chaque élément (matrices de Jones). Dans un cristal, la
   composante lente prend une phase supplémentaire proportionnelle au chemin parcouru. La figure tourne à la souris, d'un tour complet. */
(function () {
  'use strict';
  var D = window.Dyn, O = window.Opt;
  if (!D || !O) return;
  var el = D.el, nf = D.nf, J = O.J, RAD = O.RAD, BL = O.BL, MA = O.MA, VE = O.VE, AM = O.AM, VI = O.VI, GR = O.GR;
  var LON = 3, K = D.TAU / LON;         // longueur d'onde et nombre d'onde du dessin
  var BOUT = 0.7;                       // la flèche de propagation dépasse d'autant

  /* ------------------------------------------------ projection : z de gauche à droite, h vers la droite de qui reçoit la lumière */
  function Vue(S, Lz) {
    var V = { a: -0.68, e: 0.26, s: 50, cx: 0, cy: 0 };
    function brut(z, h, v) {
      z -= Lz / 2;
      var d = -z * Math.sin(V.a) - h * Math.cos(V.a);
      return [z * Math.cos(V.a) - h * Math.sin(V.a), v * Math.cos(V.e) - d * Math.sin(V.e), d];
    }
    V.cadrer = function (elems) {      // tout tient dans la figure, coins des lames compris, quel que soit l'angle
      var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, R = 1.32, u = brut(Lz + BOUT, 0, 0);
      var bords = [[0, R], [Lz, R]];
      elems.forEach(function (q) { if (q.k === 'lame') bords.push([q.z0, 1.6], [q.z1, 1.6]); });
      bords.forEach(function (b) { [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (q) { var p = brut(b[0], b[1] * q[0], b[1] * q[1]); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }); });
      x0 = Math.min(x0, u[0]); x1 = Math.max(x1, u[0]); y0 = Math.min(y0, u[1]); y1 = Math.max(y1, u[1]);
      V.s = Math.min((S.W - 16) / (x1 - x0), (S.H - 46) / (y1 - y0));
      V.cx = S.W / 2 - V.s * (x0 + x1) / 2; V.cy = S.H / 2 + 9 + V.s * (y0 + y1) / 2;
    };
    V.p = function (z, h, v) { var q = brut(z, h, v); return [V.cx + V.s * q[0], V.cy - V.s * q[1]]; };
    return V;
  }

  function chemin(c, pts, ferme) { c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); if (ferme) c.closePath(); }

  /* ------------------------------------------------ une figure : éléments, onde, états */
  function Chaine(host, cfg) {
    var Lz = cfg.Lz, S = D.scene(host, 0.5, null, [0, 1, 0, 1]), E = O.etiquettes(S), V = Vue(S, Lz), t = 0;
    S.cv.setAttribute('role', 'img'); S.cv.setAttribute('aria-label', cfg.aria);
    var S2 = D.scene(host, cfg.bas || 0.2, null, [0, 1, 0, 1]), E2 = O.etiquettes(S2);
    S2.cv.setAttribute('role', 'img'); S2.cv.setAttribute('aria-label', 'Trajet de la pointe du champ électrique à chaque étape, vu par quelqu\'un qui reçoit la lumière.');
    var P = cfg.P, elems = [], etapes = [];

    function etat(z) {                  // vecteur de Jones à l'abscisse z (sans la phase commune kz)
      var j = cfg.entree(P), k, q;
      for (k = 0; k < elems.length; k++) {
        q = elems[k];
        if (q.k === 'pol') { if (z >= q.z) j = J.polariseur(j, q.a); }
        else if (z > q.z0) j = J.lame(j, q.a, q.delta * D.clamp((z - q.z0) / (q.z1 - q.z0), 0, 1));
      }
      return j;
    }
    function refaire() { elems = cfg.elements(P); etapes = cfg.etapes(P, etat); }

    function disque(c, q) {
      var pts = [], k, R = 1.22, s = Math.sin(q.a * RAD), co = Math.cos(q.a * RAD), A, B;
      for (k = 0; k < 48; k++) pts.push(V.p(q.z, R * Math.sin(k * D.TAU / 48), R * Math.cos(k * D.TAU / 48)));
      chemin(c, pts, true); c.fillStyle = q.fond; c.fill(); c.strokeStyle = q.col; c.lineWidth = 1.6; c.stroke();
      q._y = pts.map(function (p) { return p[1]; });
      c.lineWidth = 0.9; c.globalAlpha = 0.45;
      for (k = -4; k <= 4; k++) {       // traits parallèles à la direction transmise
        if (!k) continue;
        var u = k * R / 5, l = Math.sqrt(R * R - u * u);
        A = V.p(q.z, u * co + l * s, -u * s + l * co); B = V.p(q.z, u * co - l * s, -u * s - l * co);
        c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke();
      }
      c.globalAlpha = 1;
      var o = V.p(q.z, 0, 0); A = V.p(q.z, R * s, R * co);
      O.double(c, o[0], o[1], A[0] - o[0], A[1] - o[1], q.col, 2.6, 11);
    }
    function face(c, q, z, avant) {
      var s = Math.sin(q.a * RAD), co = Math.cos(q.a * RAD), R = 1.12;
      var P4 = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (u) { return V.p(z, R * (u[0] * co + u[1] * s), R * (-u[0] * s + u[1] * co)); });
      chemin(c, P4, true); c.fillStyle = q.fond; c.fill(); c.strokeStyle = q.col; c.lineWidth = avant ? 1.6 : 1; c.stroke();
      return P4;
    }
    function bloc(c, q, avant, sens) {   // la face avant est celle de sortie, ou celle d'entrée quand on regarde de derrière
      if (!avant) { q._a = face(c, q, sens > 0 ? q.z0 : q.z1, false); return; }
      var z = sens > 0 ? q.z1 : q.z0, s = Math.sin(q.a * RAD), co = Math.cos(q.a * RAD), k, B4 = q._a, R = 1.12;
      var F = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (u) { return V.p(z, R * (u[0] * co + u[1] * s), R * (-u[0] * s + u[1] * co)); });
      if (B4) {
        c.fillStyle = q.fond;
        [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(function (n, i) {   // les côtés tournés vers nous
          var nh = n[0] * co + n[1] * s, nv = -n[0] * s + n[1] * co, m = (i + 1) % 4;
          if (nv * Math.sin(V.e) - nh * Math.cos(V.a) * Math.cos(V.e) <= 0) return;
          chemin(c, [B4[i], B4[m], F[m], F[i]], true); c.fill();
        });
      }
      face(c, q, z, true); q._y = (B4 || []).concat(F).map(function (p) { return p[1]; });
      c.lineWidth = 1; c.strokeStyle = q.col;
      if (B4) for (k = 0; k < 4; k++) { c.beginPath(); c.moveTo(B4[k][0], B4[k][1]); c.lineTo(F[k][0], F[k][1]); c.stroke(); }
      var o = V.p(z, 0, 0), A = V.p(z, R * s, R * co), B = V.p(z, R * co, -R * s);
      c.setLineDash([5, 4]); c.lineWidth = 1.3; c.strokeStyle = MA; c.beginPath(); c.moveTo(2 * o[0] - B[0], 2 * o[1] - B[1]); c.lineTo(B[0], B[1]); c.stroke(); c.setLineDash([]);
      O.double(c, o[0], o[1], A[0] - o[0], A[1] - o[1], BL, 2.2, 10);
    }

    function dessiner(dt) {
      t += dt * 2.1;
      V.cadrer(elems);
      var c = S.ctx, N = Math.round(Lz * (S.W < 480 ? 9 : 13)), k, z, sens = Math.sin(V.a) <= 0 ? 1 : -1, L = [];
      c.clearRect(0, 0, S.W, S.H);
      var A = V.p(0, 0, 0), B = V.p(Lz, 0, 0);
      c.strokeStyle = '#94A3B8'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke();
      L.push({ z: Lz + 0.01, f: function () { var F = V.p(Lz + BOUT, 0, 0); O.fleche(c, B[0], B[1], F[0], F[1], '#64748B', 1.6, 8); } });   // sens de propagation
      elems.forEach(function (q) {
        if (q.k === 'pol') L.push({ z: q.z, f: function () { disque(c, q); } });
        else { L.push({ z: q.z0, f: function () { bloc(c, q, sens < 0, sens); } }, { z: q.z1, f: function () { bloc(c, q, sens > 0, sens); } }); }
      });
      function trait(z0, z1) {          // courbes des composantes entre deux abscisses
        if (!cfg.composantes || !P.comp) return;
        [[P.axe, BL], [P.axe + 90, MA]].forEach(function (u) {
          var s = Math.sin(u[0] * RAD), co = Math.cos(u[0] * RAD), i, pts = [];
          for (i = 0; i <= 4; i++) { var zz = z0 + (z1 - z0) * i / 4, w = J.comp(etat(zz), u[0]), ph = K * zz - t, x = w[0] * Math.cos(ph) - w[1] * Math.sin(ph); pts.push(V.p(zz, x * s, x * co)); }
          var a = V.p(z1, 0, 0), b = pts[4];
          c.strokeStyle = u[1]; c.globalAlpha = 0.28; c.lineWidth = 1; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
          c.globalAlpha = 1; c.lineWidth = 2; chemin(c, pts); c.stroke();
        });
      }
      var prec = null;
      for (k = 0; k <= N; k++) {
        (function (z, z0) {
          L.push({ z: z + 1e-6, f: function () {
            var j = etat(z), f = J.champ(j, K * z - t), o = V.p(z, 0, 0), p = V.p(z, f[0], f[1]), seule = cfg.composantes && P.comp;
            if (J.intensite(j) < 1e-6) return;
            if (seule) trait(z0, z);
            O.fleche(c, o[0], o[1], p[0], p[1], seule ? 'rgba(184,104,10,.55)' : cfg.couleur(z, P), seule ? 1.2 : 1.5, 6);
          } });
        })(Lz * k / N, Lz * Math.max(0, k - 1) / N);
      }
      L.sort(function (a, b) { return sens * (a.z - b.z); }).forEach(function (q) { q.f(); });
      // dans l'axe du faisceau, les noms se superposeraient : ils s'effacent
      var poses = [], ecart = Math.abs(Math.cos(V.a)) * V.s * 3, op = elems.length > 1 ? D.clamp((ecart - 25) / 30, 0, 1) : 1;
      (cfg.noms ? cfg.noms(P, elems, S.W < 480) : []).forEach(function (q, i) {
        var p = V.p(q.z, 0, q.v === undefined ? 1.36 : q.v);
        var sur = q.sur || (q.v === undefined && elems.filter(function (k) { return k.k === 'pol' && k.z === q.z; })[0]);
        if (sur && sur._y) p[1] = Math.min.apply(null, sur._y) - 3;   // au-dessus du point le plus haut de l'élément
        var bas = q.v < 0, e = E.pose('n' + i, p[0], p[1], q.html, q.col, { ay: bas ? 0 : 1 }), w = e.offsetWidth, h = e.offsetHeight, x = parseFloat(e.style.left) - w / 2, y = p[1];
        e.style.opacity = op;
        if (!bas && w) {                // un nom qui en recouvrirait un autre passe au-dessus
          poses.forEach(function (o) { if (x < o[0] + o[2] + 4 && o[0] < x + w + 4 && y > o[1] - o[3] && y - h < o[1]) y = o[1] - o[3]; });
          if (y !== p[1]) e.style.top = y.toFixed(1) + 'px';
          poses.push([x, y, w, h]);
        }
      });
      etats();
    }
    function etats() {                  // l'ellipse décrite à chaque étape
      var c = S2.ctx, n = etapes.length, w = S2.W / n, deux = cfg.etroit && w < cfg.etroit, m = deux ? 36 : 20;
      var r = Math.max(1, Math.min(w * 0.3, S2.H / 2 - m)), cy = S2.H / 2 + (deux ? 0 : 1);
      // colonnes étroites : tous les textes sur deux lignes, pour que les cercles restent alignés
      function plie(s) { return !deux ? s : s.indexOf(' ') < 0 ? s + '<br>&nbsp;' : s.replace(' ', '<br>'); }
      c.clearRect(0, 0, S2.W, S2.H);
      for (var i = n; i < 4; i++) { E2.cacher('t' + i); E2.cacher('b' + i); }   // étape retirée
      etapes.forEach(function (q, i) {
        var cx = w * (i + 0.5), k, f;
        c.strokeStyle = '#DDE4EC'; c.lineWidth = 1; c.beginPath(); c.arc(cx, cy, r, 0, D.TAU); c.stroke();
        c.beginPath(); c.moveTo(cx - r, cy); c.lineTo(cx + r, cy); c.moveTo(cx, cy - r); c.lineTo(cx, cy + r); c.stroke();
        if (J.intensite(q.J) > 1e-6) {
          c.strokeStyle = q.col; c.lineWidth = 2; c.beginPath();
          for (k = 0; k <= 72; k++) { f = J.champ(q.J, k * D.TAU / 72); if (k) c.lineTo(cx + r * f[0], cy - r * f[1]); else c.moveTo(cx + r * f[0], cy - r * f[1]); }
          c.stroke();
          f = J.champ(q.J, K * q.z - t); O.fleche(c, cx, cy, cx + r * f[0], cy - r * f[1], q.col, 2.4, 8);
        }
        E2.pose('t' + i, cx, deux ? 17 : 9, plie(q.titre), '#475569', { t: '0.82em' }).style.textAlign = 'center';
        E2.pose('b' + i, cx, S2.H - 1, plie(q.bas), q.col, { t: '0.82em', ay: 1 }).style.textAlign = 'center';
      });
    }

    // rotation à la souris ou au doigt (le défilement vertical reste possible)
    var g0 = null; S.cv.style.touchAction = 'pan-y'; S.cv.style.cursor = 'grab';
    S.cv.addEventListener('pointerdown', function (ev) { g0 = [ev.clientX, ev.clientY, V.a, V.e]; try { S.cv.setPointerCapture(ev.pointerId); } catch (x) { /* pointeur déjà relâché */ } S.cv.style.cursor = 'grabbing'; });
    S.cv.addEventListener('pointermove', function (ev) {   // la largeur de la figure vaut un tour ; en hauteur, du dessous au dessus
      if (!g0) return;
      V.a = g0[2] + (ev.clientX - g0[0]) * D.TAU / Math.max(S.W, 420); V.e = D.clamp(g0[3] + (ev.clientY - g0[1]) * 0.008, -1.5, 1.5); dessiner(0);
    });
    S.cv.addEventListener('dblclick', function () { V.a = -0.68; V.e = 0.26; dessiner(0); });
    ['pointerup', 'pointercancel'].forEach(function (n) { S.cv.addEventListener(n, function () { g0 = null; S.cv.style.cursor = 'grab'; }); });

    var ctl = O.grille(host), info = el('p', 'fig-val dyn-info');
    var self = { maj: function () { refaire(); info.innerHTML = cfg.info(P, etat); dessiner(0); } };
    refaire();
    var btns = cfg.commandes(ctl, ctl.parentNode, P, self.maj);
    host.appendChild(info); D.reserver(info, cfg.reserve || []);
    info.innerHTML = cfg.info(P, etat);
    O.animer(host, [S, S2], dessiner, btns);
    return self;
  }

  function deg(v) { return Math.round(v) + '°'; }
  function pc(x) { var v = 100 * x; return nf(v, Math.abs(v - Math.round(v)) > 0.05 ? 1 : 0) + '&nbsp;%'; }
  function sens(f) { return f.s > 0 ? 'horaire' : 'antihoraire'; }
  function nomme(j) {
    var f = J.forme(j);
    if (f.I < 1e-4) return 'éteint';
    if (f.nom === 'rectiligne') { var a = Math.round(((f.ang % 180) + 180) % 180) % 180; return 'rectiligne, ' + a + '°'; }
    return (f.nom === 'circulaire' ? 'circulaire ' : 'elliptique ') + sens(f);
  }

  /* ------------------------------------------------ 1. le cristal d'épaisseur réglable */
  O.figure('po-retard', function (host) {
    var z0 = 2.2, Lc = 4.2;
    Chaine(host, {
      Lz: 9, composantes: true, aria: 'Une onde polarisée à 45 degrés entre dans un cristal ; ses deux composantes s\'y décalent, et l\'état de polarisation de sortie dépend de l\'épaisseur.',
      P: { f: 0.25, a: 45, comp: true, axe: 0 },
      entree: function (P) { return J.lineaire(P.a); },
      elements: function (P) { return P.f < 0.004 ? [] : [{ k: 'lame', z0: z0, z1: z0 + Lc * P.f, a: 0, delta: D.TAU * P.f, col: '#0E7490', fond: 'rgba(103,190,214,.16)' }]; },
      couleur: function () { return AM; },
      noms: function (P, e) { return e.length ? [{ z: (e[0].z0 + e[0].z1) / 2, html: 'cristal', col: '#0E7490', sur: e[0] }] : [{ z: 0, html: '', col: GR }]; },
      etapes: function (P, etat) { var a = etat(0), b = etat(9); return [{ J: a, z: 0, titre: 'à l\'entrée', bas: nomme(a), col: AM }, { J: b, z: 9, titre: 'à la sortie', bas: nomme(b), col: AM }]; },
      commandes: function (g, ctl, P, maj) {
        var s = D.slider(g, 'épaisseur, en retard produit', 0, 1, 0.005, P.f, function (v) { return nf(v, 2) + ' λ'; }, function (v) { P.f = v; maj(); });
        D.slider(g, 'direction à l\'entrée', 0, 90, 1, P.a, deg, function (v) { P.a = v; maj(); });
        var p = el('p', 'dyn-btns'); ctl.appendChild(p);
        [['λ/4', 0.25], ['λ/2', 0.5], ['3λ/4', 0.75], ['λ', 1]].forEach(function (q) { D.bouton(p, q[0], function () { P.f = q[1]; s.set(q[1]); maj(); }); });
        var b = D.bouton(p, 'Composantes : oui', function () { P.comp = !P.comp; b.textContent = 'Composantes : ' + (P.comp ? 'oui' : 'non'); maj(); });
        return p;
      },
      reserve: 'La composante horizontale (magenta) sort en retard de 0,25 longueur d\'onde sur la verticale (bleue). La lumière sort <b>elliptique antihoraire</b>.',
      info: function (P, etat) {
        if (P.a < 1 || P.a > 89) return 'La lumière est polarisée selon un axe du cristal&nbsp;: elle n\'a qu\'une composante, et <b>ressort inchangée</b>, quelle que soit l\'épaisseur.';
        return 'La composante horizontale (magenta) sort en retard de ' + nf(P.f, 2) + '&nbsp;longueur d\'onde sur la verticale (bleue). La lumière sort <b>' + nomme(etat(9)) + '</b>.';
      }
    });
  });

  /* ------------------------------------------------ 2. trois polariseurs */
  O.figure('po-trois', function (host) {
    var Z = [1.7, 5, 8.3], C = [BL, VE, MA], F = ['rgba(11,79,124,.10)', 'rgba(0,108,101,.10)', 'rgba(151,14,83,.10)'];
    Chaine(host, {
      Lz: 11.2, aria: 'Une onde traverse trois polariseurs dont on règle les directions.',
      P: { a: [0, 45, 90], m: true },
      entree: function (P) { return J.lineaire(P.a[0]); },
      elements: function (P) { return [0, 1, 2].filter(function (i) { return i !== 1 || P.m; }).map(function (i) { return { k: 'pol', z: Z[i], a: P.a[i], col: C[i], fond: F[i] }; }); },
      couleur: function (z, P) { return z < Z[0] ? 'rgba(255,255,255,0)' : z < Z[1] || (!P.m && z < Z[2]) ? BL : z < Z[2] ? VE : MA; },
      noms: function (P, e, etroit) { return [0, 1, 2].map(function (i) { return { z: Z[i], html: i === 1 && !P.m ? '' : 'P<sub>' + (i + 1) + '</sub>, ' + P.a[i] + '°', col: C[i] }; }).concat([{ z: 0, v: etroit ? -1.5 : -0.25, html: 'lumière<br>naturelle', col: GR }]); },
      etapes: function (P, etat) {
        var j = [etat(Z[0] + 0.1), etat(Z[1] + 0.1), etat(10.9)], T = ['après P<sub>1</sub>', 'après P<sub>2</sub>', 'après P<sub>3</sub>'];
        return j.map(function (x, i) { return { J: x, z: [Z[0], Z[1], 10.9][i], titre: i === 1 && !P.m ? '(P<sub>2</sub> retiré)' : T[i], bas: pc(J.intensite(x) / 2), col: i === 1 && !P.m ? BL : C[i] }; });
      },
      commandes: function (g, ctl, P, maj) {
        [0, 1, 2].forEach(function (i) { D.slider(g, 'direction de P<sub>' + (i + 1) + '</sub>', 0, 180, 1, P.a[i], deg, function (v) { P.a[i] = v; maj(); }); });
        var p = el('p', 'dyn-btns'); ctl.appendChild(p);
        var b = D.bouton(p, 'Retirer P₂', function () { P.m = !P.m; b.textContent = P.m ? 'Retirer P₂' : 'Remettre P₂'; maj(); });
        return p;
      },
      reserve: 'P<sub>1</sub> et P<sub>3</sub> sont croisés, et pourtant P<sub>2</sub>, placé entre eux, laisse passer <b>12,5&nbsp;%</b> de la lumière naturelle reçue. Sans lui&nbsp;: 0&nbsp;%.',
      info: function (P, etat) {
        var I = J.intensite(etat(10.9)) / 2, d = P.a[2] - P.a[0], sans = Math.pow(Math.cos(d * RAD), 2) / 2, croises = Math.abs(sans) < 1e-3;
        var v = nf(100 * I, 1) + '&nbsp;%';
        if (!P.m) return 'Il sort <b>' + v + '</b> de la lumière naturelle reçue' + (croises ? '&nbsp;: les deux polariseurs croisés arrêtent tout.' : '.');
        return (croises ? 'P<sub>1</sub> et P<sub>3</sub> sont croisés, et pourtant il sort ' : 'Il sort ') + '<b>' + v + '</b> de la lumière naturelle reçue. Sans P<sub>2</sub>&nbsp;: ' + nf(100 * sans, 1) + '&nbsp;%.';
      }
    });
  });

  /* ------------------------------------------------ 3. polariseur, deux lames, analyseur */
  O.figure('po-lames', function (host) {
    var Z = [0.4, 3.1, 6.2, 9.4], e = 0.4, D4 = { rien: 0, quart: 0.25, demi: 0.5 }, C2 = ['#0E7490', VI], F2 = ['rgba(103,190,214,.20)', 'rgba(107,79,160,.14)'];
    Chaine(host, {
      Lz: 12, etroit: 140, bas: function (w) { return w < 560 ? (2 * Math.min(0.075 * w, 45) + 74) / w : 0.2; }, aria: 'Une onde polarisée traverse deux lames à retard, puis éventuellement un analyseur.',
      P: { p: 0, t: ['quart', 'quart'], a: [45, 90], an: false, b: 0 },
      entree: function (P) { return J.lineaire(P.p); },
      elements: function (P) {
        var L = [{ k: 'pol', z: Z[0], a: P.p, col: BL, fond: 'rgba(11,79,124,.10)' }];
        [0, 1].forEach(function (i) { if (P.t[i] !== 'rien') L.push({ k: 'lame', z0: Z[i + 1], z1: Z[i + 1] + e, a: P.a[i], delta: D.TAU * D4[P.t[i]], col: C2[i], fond: F2[i] }); });
        if (P.an) L.push({ k: 'pol', z: Z[3], a: P.b, col: MA, fond: 'rgba(151,14,83,.10)' });
        return L;
      },
      couleur: function (z, P) { return z < Z[0] ? 'rgba(255,255,255,0)' : P.an && z >= Z[3] ? MA : AM; },
      noms: function (P, L) {
        var lame = function (i) { return L.filter(function (q) { return q.z0 === Z[i + 1]; })[0]; }, N = { quart: 'λ/4', demi: 'λ/2' };
        return [{ z: Z[0], html: 'polariseur, ' + P.p + '°', col: BL }].concat([0, 1].map(function (i) { return { z: Z[i + 1] + e / 2, html: P.t[i] === 'rien' ? '' : N[P.t[i]] + ', ' + P.a[i] + '°', col: C2[i], sur: lame(i) }; }), [{ z: Z[3], html: P.an ? 'analyseur, ' + P.b + '°' : '', col: MA }]);
      },
      etapes: function (P, etat) {
        var L = [[Z[0] + 0.1, 'après le polariseur', BL]];
        [0, 1].forEach(function (i) { if (P.t[i] !== 'rien') L.push([Z[i + 1] + e + 0.1, 'après la lame ' + (i + 1), AM]); });   // sans lame, pas d'étape
        if (P.an) L.push([11.9, 'après l\'analyseur', MA]);
        return L.map(function (q) { var j = etat(q[0]); return { J: j, z: q[0], titre: q[1], bas: q[2] === MA ? pc(J.intensite(j)) : nomme(j), col: q[2] }; });
      },
      commandes: function (g, ctl, P, maj) {
        g.classList.add('ctl-rang');    // un curseur sous chaque étape
        D.slider(g, 'polariseur', 0, 180, 1, P.p, deg, function (v) { P.p = v; maj(); });
        var sl = [0, 1].map(function (i) { return D.slider(g, 'axe rapide<span class="long"> de la lame</span> ' + (i + 1), 0, 180, 1, P.a[i], deg, function (v) { P.a[i] = v; maj(); }); });
        var sb = D.slider(g, 'analyseur', 0, 180, 1, P.b, deg, function (v) { P.b = v; maj(); });
        function rangee() {             // un curseur par étape affichée
          var v = [P.t[0] !== 'rien', P.t[1] !== 'rien', P.an];
          sl.concat(sb).forEach(function (q, i) { q.inp.parentNode.style.display = v[i] ? '' : 'none'; });
          g.style.setProperty('--n', 1 + v.filter(Boolean).length);
        }
        rangee();
        var ch = [0, 1].map(function (i) { return O.choix(ctl, [['rien', 'pas de lame ' + (i + 1)], ['quart', 'λ/4'], ['demi', 'λ/2']], P.t[i], function (v) { P.t[i] = v; rangee(); maj(); }); });
        var p = el('p', 'dyn-btns'); ctl.appendChild(p);
        var b = D.bouton(p, 'Ajouter un analyseur', function () { P.an = !P.an; b.textContent = P.an ? 'Retirer l\'analyseur' : 'Ajouter un analyseur'; rangee(); maj(); });
        return p;
      },
      reserve: 'La lumière sort de la deuxième lame <b>elliptique antihoraire</b>. L\'analyseur en laisse passer 100&nbsp;%.',
      info: function (P, etat) {
        var j = etat(Z[2] + e + 0.1), s = 'La lumière sort ' + (P.t[1] === 'rien' ? (P.t[0] === 'rien' ? 'du polariseur' : 'de la lame') : P.t[0] === 'rien' ? 'de la lame' : 'de la deuxième lame') + ' <b>' + nomme(j) + '</b>.';
        if (P.an) s += ' L\'analyseur en laisse passer ' + pc(J.intensite(etat(11.9))) + '.';
        return s;
      }
    });
  });
})();
