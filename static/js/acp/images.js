/* Analyse en composantes principales : 1797 chiffres manuscrits de 8 × 8 pixels (jeu « digits » de scikit-learn, UCI, CC BY 4.0).
   Conteneurs : <div class="acp-chiffre"></div>   reconstruire un chiffre avec p composantes ; on peut dessiner le sien
                <div class="acp-foule"></div>     les 1797 images dans le plan des deux premières composantes
                <div class="acp-bruit"></div>     débruitage
   À charger après outils.js et explorateur.js. */
(function () {
  'use strict';
  var A = window.ACP, D = window.Dyn, T = window.TQC;
  if (!A) return;
  var el = D.el, nb = A.nb, COUL = ['#0B4F7C', '#970E53', '#006C65', '#B8680A', '#6B4FA0', '#B3261E', '#3F6212', '#0891B2', '#334155', '#C026D3'], donnees = null;

  function lire() {
    return donnees || (donnees = A.charger('chiffres.txt', true).then(function (t) {
      var l = t.trim().split('\n'), n = l.length, cols = [], i, j, lab = []; for (j = 0; j < 64; j++) cols.push(new Float64Array(n));
      for (i = 0; i < n; i++) { for (j = 0; j < 64; j++) cols[j][i] = parseInt(l[i].charAt(j), 17); lab.push(+l[i].charAt(64)); }
      cols = cols.map(function (c) { return Array.from(c); }); var R = A.calculer(cols, 64, true);
      return { cols: cols, lab: lab, n: n, R: R, img: function (i) { return cols.map(function (c) { return c[i]; }); } };
    }));
  }
  function pixels(cv, v, min, max, signe) {
    var g = cv.getContext('2d'), c = cv.width / 8, k; g.clearRect(0, 0, cv.width, cv.height);
    for (k = 0; k < 64; k++) { var t = (v[k] - min) / (max - min); if (signe) g.fillStyle = A.teinte(v[k] / max); else { t = Math.round(255 * (1 - D.clamp(t, 0, 1))); g.fillStyle = 'rgb(' + t + ',' + t + ',' + t + ')'; } g.fillRect((k % 8) * c, (k >> 3) * c, c + 0.5, c + 0.5); }
  }
  function toile(host, cls, titre, px) { var f = el('figure', 'acp-px ' + (cls || '')), c = el('canvas'); c.width = c.height = px || 128; f.appendChild(c); var t = el('figcaption', '', titre || ''); f.appendChild(t); host.appendChild(f); return { c: c, t: t, f: f }; }
  function projeter(R, x, K) { var z = [], k, j; for (k = 0; k < K; k++) { var s = 0; for (j = 0; j < 64; j++) s += (x[j] - R.m[j]) * R.v[k][j]; z.push(s); } return z; }
  function refaire(R, z, p) { var y = R.m.slice(), k, j; for (k = 0; k < p; k++) for (j = 0; j < 64; j++) y[j] += (z[k] || 0) * R.v[k][j]; return y; }

  function chiffre(host) {
    A.approche(host, function () {
      lire().then(function (d) {
        var R = d.R, x = d.img(4), p = 8, duo = el('div', 'acp-paire'); host.appendChild(duo);
        var a = toile(duo, '', '', 256), b = toile(duo, '', '', 256), ctl = T.commandes(host), gr = T.grille(ctl);
        D.slider(gr, 'Composantes gardées', 0, R.K, 1, p, function (v) { return v; }, function (v) { p = v; dessin(); });
        var inf = T.infos(host, ['8 nombres au lieu de 64, qui portent 67,4 % de l\'inertie de l\'ensemble.']);
        var cs = el('div', 'acp-compo'); host.appendChild(cs); var V = []; for (var k = 0; k < 8; k++) { V.push(toile(cs, 'acp-petit', '', 64)); var v = R.v[k], m = Math.max.apply(null, Array.from(v, Math.abs)); pixels(V[k].c, v, -m, m, true); }
        var box = T.boutons(host); for (var q = 0; q < 10; q++) (function (q) { D.bouton(box, String(q), function () { var l = []; d.lab.forEach(function (y, i) { if (y === q) l.push(i); }); x = d.img(l[Math.floor(Math.random() * l.length)]); dessin(); }).classList.add('acp-rond'); })(q);
        D.bouton(box, 'Effacer pour dessiner', function () { x = x.map(function () { return 0; }); dessin(); });
        a.c.style.touchAction = 'none'; a.c.style.cursor = 'crosshair'; var actif = false;
        function peindre(e) { var r = a.c.getBoundingClientRect(), u = (e.clientX - r.left) / r.width * 8 - 0.5, w = (e.clientY - r.top) / r.height * 8 - 0.5, i, j; for (i = 0; i < 8; i++) for (j = 0; j < 8; j++) { var h = Math.hypot(j - u, i - w); if (h < 1.25) x[8 * i + j] = Math.min(16, Math.max(x[8 * i + j], 16 * D.clamp(1.35 - h, 0, 1))); } dessin(); }
        a.c.addEventListener('pointerdown', function (e) { actif = true; a.c.setPointerCapture(e.pointerId); peindre(e); e.preventDefault(); }); a.c.addEventListener('pointermove', function (e) { if (actif) peindre(e); }); ['pointerup', 'pointercancel'].forEach(function (n) { a.c.addEventListener(n, function () { actif = false; }); });
        function dessin() {
          var z = projeter(R, x, R.K), y = refaire(R, z, p), c = 0, k; for (k = 0; k < p; k++) c += R.r[k];
          pixels(a.c, x, 0, 16); pixels(b.c, y, 0, 16); a.t.innerHTML = 'L\'image&nbsp;: 64 pixels'; b.t.innerHTML = p ? 'Avec ' + p + ' composante' + (p > 1 ? 's' : '') : 'L\'image moyenne';
          V.forEach(function (t, k) { t.t.textContent = '× ' + nb(z[k], 1); t.f.classList.toggle('acp-eteint', k >= p); });
          inf.innerHTML = '<b>' + p + '</b> nombre' + (p > 1 ? 's' : '') + ' au lieu de 64, qui portent <b>' + nb(100 * c, 0) + '&nbsp;%</b> de l\'inertie de l\'ensemble.';
        }
        dessin();
      }).catch(A.panne(host));
    });
  }

  function foule(host) {
    A.approche(host, function () {
      lire().then(function (d) {
        var R = d.R, S = T.cadre(host, function (w) { return w < 500 ? 1 : 0.72; }, [-34, 34, -33, 33], 'Les 1797 chiffres dans le plan des deux premières composantes'), vu = -1, seul = -1, ap = el('div', 'acp-apercu'), t = toile(ap, 'acp-petit', '', 64); S.wrap.appendChild(ap); ap.style.display = 'none';
        function dessin() {
          T.effacer(S); var g = S.ctx, i; T.trait(S, S.r[0], 0, S.r[1], 0, '#CBD5E1', 1); T.trait(S, 0, S.r[2], 0, S.r[3], '#CBD5E1', 1);
          g.textAlign = 'center'; g.textBaseline = 'middle';
          for (var tour = 0; tour < 2; tour++) for (i = 0; i < d.n; i++) { var on = seul < 0 || d.lab[i] === seul; if (on !== !!tour) continue; g.globalAlpha = on ? 0.85 : 0.1; g.font = (on && seul >= 0 ? '700 13px' : '600 11px') + ' system-ui, sans-serif'; g.fillStyle = COUL[d.lab[i]]; g.fillText(d.lab[i], S.px(R.s[0][i]), S.py(R.s[1][i])); }
          g.globalAlpha = 1; g.textAlign = 'left'; g.font = '600 12.5px system-ui, sans-serif'; g.fillStyle = '#64748B'; var q = g.measureText('composante 1').width; g.fillText('composante 1', S.W - q - 4, S.py(0) + 12); g.fillText('composante 2', S.px(0) + 6, 9);
          if (vu >= 0) { g.beginPath(); g.arc(S.px(R.s[0][vu]), S.py(R.s[1][vu]), 10, 0, D.TAU); g.strokeStyle = '#0F172A'; g.lineWidth = 2; g.stroke(); }
        }
        function voir(e) { var r = S.cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, b = 500, m = -1, i; for (i = 0; i < d.n; i++) { if (seul >= 0 && d.lab[i] !== seul) continue; var h = Math.pow(S.px(R.s[0][i]) - x, 2) + Math.pow(S.py(R.s[1][i]) - y, 2); if (h < b) { b = h; m = i; } } if (m === vu) return; vu = m; ap.style.display = m < 0 ? 'none' : ''; if (m >= 0) { pixels(t.c, d.img(m), 0, 16); t.t.textContent = 'un ' + d.lab[m]; } dessin(); }
        S.cv.addEventListener('pointermove', voir); S.cv.addEventListener('pointerdown', voir);
        var box = T.boutons(host), ch = [[-1, 'Tous']]; for (var q = 0; q < 10; q++) ch.push([q, String(q)]); T.choix(box, ch, -1, function (v) { seul = v; vu = -1; ap.style.display = 'none'; dessin(); }).forEach(function (b, i) { if (i) { b.classList.add('acp-rond'); b.style.color = COUL[i - 1]; b.style.borderColor = COUL[i - 1]; } });
        T.suivre(S, dessin); dessin();
      }).catch(A.panne(host));
    });
  }

  function bruit(host) {
    A.approche(host, function () {
      lire().then(function (d) {
        var sig = 4, p = 12, g = [], i, j, s0 = 7, R, N, ex = []; function al() { s0 = (s0 * 16807) % 2147483647; return s0 / 2147483647; }
        for (j = 0; j < 64; j++) { g.push([]); for (i = 0; i < d.n; i++) g[j].push(Math.sqrt(-2 * Math.log(1 - al())) * Math.cos(D.TAU * al())); }
        for (i = 0; i < 10; i++) ex.push(d.lab.indexOf(i, 30));
        var gr = el('div', 'acp-grilles'), L = ['Bruitées', 'Nettoyées', 'Originales'].map(function (n) { gr.appendChild(el('span', 'acp-gn', n)); return ex.map(function () { var c = el('canvas'); c.width = c.height = 64; gr.appendChild(c); return c; }); }); host.appendChild(gr);
        var ctl = T.commandes(host), q = T.grille(ctl), at;
        D.slider(q, 'Bruit ajouté', 0, 8, 0.5, sig, function (v) { return nb(v, 1); }, function (v) { sig = v; clearTimeout(at); at = setTimeout(calcul, 60); });
        D.slider(q, 'Composantes gardées', 1, 64, 1, p, function (v) { return v; }, function (v) { p = v; dessin(); });
        var inf = T.infos(host, ['12 composantes sur 64 : 50 % de l\'inertie. Erreur moyenne par pixel : 4,0 avec le bruit, 2,3 après nettoyage.']);
        function calcul() { N = d.cols.map(function (c, j) { return c.map(function (v, i) { return v + sig * g[j][i]; }); }); R = A.calculer(N, 64, true); dessin(); }
        function dessin() {
          var c = 0, k, e1 = 0, e2 = 0; for (k = 0; k < p; k++) c += R.r[k];
          ex.forEach(function (i, q) { var o = d.img(i), x = N.map(function (l) { return l[i]; }); pixels(L[0][q], x, 0, 16); pixels(L[1][q], refaire(R, projeter(R, x, p), p), 0, 16); pixels(L[2][q], o, 0, 16); });
          for (var i = 0; i < 300; i++) { var o = d.img(i), y = refaire(R, R.s.map(function (s) { return s[i]; }), p); for (k = 0; k < 64; k++) { e1 += Math.pow(N[k][i] - o[k], 2); e2 += Math.pow(y[k] - o[k], 2); } }
          inf.innerHTML = p + ' composante' + (p > 1 ? 's' : '') + ' sur 64&nbsp;: ' + nb(100 * c, 0) + '&nbsp;% de l\'inertie. Erreur moyenne par pixel&nbsp;: ' + nb(Math.sqrt(e1 / 19200), 1) + ' avec le bruit, <b>' + nb(Math.sqrt(e2 / 19200), 1) + '</b> après nettoyage.';
        }
        calcul();
      }).catch(A.panne(host));
    });
  }
  T.poser({ 'acp-chiffre': chiffre, 'acp-foule': foule, 'acp-bruit': bruit });
})();
