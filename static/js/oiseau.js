/* L'oiseau buveur (physique/jeux) : <div class="jo-oiseau"></div>
   Modèle. La tête mouillée tend vers la température du thermomètre humide ; l'écart ΔT avec le bas crée une
   différence de pression de vapeur saturante, qui soulève le liquide de ΔP/(ρg). Le centre de masse monte avec
   le liquide ; l'oiseau est un pendule pesant de longueur d (algébrique) et de déport ε vers l'avant.
   Quand il est couché, le bas du tube sort du liquide : une bulle de vapeur passe, le liquide redescend.
   L'évaporation est accélérée d'un facteur 4 environ. Nécessite dynsys.js.                                  */
(function () {
  'use strict';
  var D = window.Dyn; if (!D) return;
  var el = D.el, nf = D.nf, clamp = D.clamp, TAU = D.TAU;
  var ENCRE = '#334155', GRIS = '#64748B', PALE = '#94A3B8', BLEU = '#0B4F7C', MAG = '#970E53', ORANGE = '#B8680A', ROUGE = '#D9503A';
  var calme = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TA = 20, H = 0.10, G = 9.81, KTH = 20, DUR = 40;           // air ambiant (°C), hauteur à gravir (m), constante de temps (s), fenêtre du graphe (s)
  function pEau(T) { return 610.94 * Math.exp(17.625 * T / (T + 243.04)); }
  function pDcm(T) { return Math.pow(10, 7.0803 - 1138.91 / (T + 231.45)) * 133.322; }
  var LIQ = { dcm: { p: pDcm, rho: 1326, c: '#D8456B' }, eau: { p: pEau, rho: 998, c: '#4F97CF' } };
  function humide(rh) {                                          // température du thermomètre humide
    var e = rh * pEau(TA), a = -20, b = TA; for (var i = 0; i < 50; i++) { var x = (a + b) / 2; if (pEau(x) - 66.5 * (TA - x) > e) b = x; else a = x; } return a;
  }

  function Oiseau(host) {
    var R = [-7.6, 11.4, -8.4, 7.6];                             // cm ; pivot à l'origine
    var S = D.scene(host, (R[3] - R[2]) / (R[1] - R[0]), null, R, 620);
    S.cv.setAttribute('role', 'img'); S.cv.setAttribute('aria-label', 'Un oiseau buveur en coupe : le liquide monte dans son cou, il bascule, trempe son bec dans un verre d\'eau, puis se redresse.');
    var V = D.scene(host, 0.24, null, [0, DUR, -0.08, 1.65], 620); V.wrap.style.marginTop = '0.6em';
    V.cv.setAttribute('role', 'img'); V.cv.setAttribute('aria-label', 'Écart de température entre le bas et la tête au cours du temps.');
    function etq(W, x, y, c, h) { var e = el('span', 'sch-l s dyn-etq', h || ''); e.style.color = c; e.style.fontSize = '0.88em'; e.style.left = (100 * x) + '%'; e.style.top = (100 * y) + '%'; W.wrap.appendChild(e); return e; }
    var eT = etq(S, 0.02, 0.06, BLEU), eP = etq(S, 0.02, 0.125, BLEU), eB = etq(S, 0.02, 0.86, MAG), eQ = etq(S, 0.02, 0.925, MAG);
    etq(V, 0.02, 0.08, BLEU, 'écart de température bas − tête'); var eS = etq(V, 0.62, 0.52, GRIS);

    var rh = 0.5, liq = LIQ.dcm, dT, x, th, w, vide, tps, hist, bulles, gouttes = [], mouille;
    var ctl = el('div', 'dyn-ctl'); host.appendChild(ctl);
    D.slider(ctl, 'humidité de l\'air', 10, 100, 1, 50, function (v) { return v + ' %'; }, function (v) { rh = v / 100; });
    var b = el('p', 'dyn-btns'); ctl.appendChild(b);
    var b1 = D.bouton(b, 'Dichlorométhane', function () { choix('dcm'); }), b2 = D.bouton(b, 'Eau à la place', function () { choix('eau'); });
    var self = { surveille: S.wrap, visible: true, anime: !calme, pas: pas };
    var bp = D.bouton(b, calme ? '▶ Lancer' : '❚❚ Pause', function () { self.anime = !self.anime; bp.textContent = self.anime ? '❚❚ Pause' : '▶ Reprendre'; prec = 0; D.lancer(); }); bp.style.minWidth = '8.2em';
    var info = el('p', 'fig-val dyn-info'); host.appendChild(info);
    D.reserver(info, 'La tête ne se refroidit plus assez&nbsp;: le liquide reste bloqué en chemin, l\'oiseau ne boit plus. Avec cette humidité, l\'écart ne dépassera pas 00,0&nbsp;°C.');
    function choix(k) { liq = LIQ[k]; b1.setAttribute('aria-pressed', k === 'dcm'); b2.setAttribute('aria-pressed', k === 'eau'); raz(); }
    function raz() { dT = 0.05; x = 0.05; th = 0.1; w = 0; vide = false; tps = 0; hist = []; bulles = []; mouille = 1; }

    function besoin(l) { var k = l.p(TA + 0.5) - l.p(TA - 0.5); return l.rho * G * H * 0.87 / k; }        // écart qui fait basculer
    function evoluer(h) {
      var but = TA - humide(rh);
      dT += (but - dT) / (liq === LIQ.eau ? KTH / 2 : KTH) * h * (liq === LIQ.eau ? 1 : 0.5);
      var xe = clamp((liq.p(TA) - liq.p(TA - dT)) / (liq.rho * G * H), 0, 1);
      if (th > 1.42 && x > 0.6) vide = true;
      if (vide) { x += (0.06 - x) * 3.2 * h; dT += (0.05 * besoin(liq) - dT) * 3.2 * h; if (x < 0.12) vide = false; }
      else x += (xe - x) * 4 * h;
      var d = 1 - 1.15 * x, e = 0.11;
      w += (-26 * (d * Math.sin(th) - e * Math.cos(th)) - 0.9 * w) * h; th += w * h;
      if (th > 1.52) { th = 1.52; w = -0.12 * w; mouille = 1; }
      if (th < -0.9) { th = -0.9; w = 0; }
      if (vide && Math.random() < 9 * h) bulles.push({ s: 0 });
      bulles.forEach(function (q) { q.s += 1.9 * h; }); bulles = bulles.filter(function (q) { return q.s < 1; });
      if (Math.random() < 9 * h * (but - dT) / 9) gouttes.push({ a: Math.random() * TAU, r: 1.35, v: 0.8 + 0.5 * Math.random(), th: th });
      gouttes.forEach(function (q) { q.r += q.v * h; }); gouttes = gouttes.filter(function (q) { return q.r < 3.1; });
      tps += h;
    }
    var prec = 0, nh = 0;
    function pas() {
      var t = performance.now(), dt = prec ? Math.min(0.05, (t - prec) / 1000) : 1 / 60; prec = t;
      for (var i = 0; i < 10; i++) evoluer(dt / 10);
      if (++nh % 3 === 0) { hist.push([tps, dT]); while (hist.length && hist[0][0] < tps - DUR) hist.shift(); }
      dessiner();
    }

    function dessiner() {
      var g = S.ctx, u, k, ec = S.W / (R[1] - R[0]); S.mesurer(); V.mesurer(); g.clearRect(0, 0, S.W, S.H);
      g.save(); g.translate(S.px(0), S.py(0)); g.scale(ec, -ec); g.lineCap = 'round'; g.lineJoin = 'round';
      // table, verre
      g.strokeStyle = PALE; g.lineWidth = 0.08; g.beginPath(); g.moveTo(-7.4, -8); g.lineTo(11.2, -8); g.stroke();
      g.fillStyle = '#CFE6F7'; g.fillRect(4.3, -7.9, 4.2, 6.55);
      g.strokeStyle = '#7C93AB'; g.lineWidth = 0.13; g.beginPath(); g.moveTo(4.2, -0.6); g.lineTo(4.2, -7.95); g.lineTo(8.6, -7.95); g.lineTo(8.6, -0.6); g.stroke();
      // jambes (derrière)
      g.fillStyle = '#C8CFD8'; g.beginPath(); g.moveTo(-0.45, 0.2); g.lineTo(0.45, 0.2); g.lineTo(0.75, -7.1); g.lineTo(-0.75, -7.1); g.fill();
      g.beginPath(); g.ellipse(0.5, -7.55, 1.7, 0.42, 0, 0, TAU); g.fill();
      // oiseau
      g.save(); g.rotate(-th);
      var HT = 5.3, HB = -4.9, rb = 1.45, rt = 1.15, vol = 1 - 0.62 * x, niv = HB - rb + 2 * rb * (0.12 + 0.62 * vol);
      // vapeur puis liquide du bas (la surface reste horizontale)
      g.fillStyle = '#FDF1F5'; g.beginPath(); g.arc(0, HB, rb, 0, TAU); g.fill(); g.fillRect(-0.3, HB, 0.6, HT - HB);
      g.save(); g.beginPath(); g.arc(0, HB, rb, 0, TAU); g.clip(); g.translate(0, HB); g.rotate(th); g.fillStyle = liq.c; g.fillRect(-3, -3, 6, 3 + (niv - HB)); g.restore();
      // tube qui plonge, colonne de liquide
      g.fillStyle = '#FDF1F5'; g.fillRect(-0.3, HB - 0.75, 0.6, 1.9); g.fillStyle = liq.c; var haut = niv + x * (HT - 0.5 - niv); g.fillRect(-0.3, HB - 0.75, 0.6, Math.max(0, haut - HB + 0.75));
      bulles.forEach(function (q) { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, HB - 0.5 + q.s * (HT - HB), 0.22, 0.34, 0, 0, TAU); g.fill(); });
      g.strokeStyle = '#7C93AB'; g.lineWidth = 0.1; g.beginPath(); g.moveTo(-0.3, HB - 0.75); g.lineTo(-0.3, HT); g.moveTo(0.3, HB - 0.75); g.lineTo(0.3, HT); g.stroke();
      g.beginPath(); g.arc(0, HB, rb, Math.PI / 2 + 0.21, Math.PI / 2 - 0.21 + TAU); g.stroke();
      // queue
      g.strokeStyle = ORANGE; g.lineWidth = 0.16; for (k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-1.2, HB + 0.7); g.quadraticCurveTo(-2.3, HB + 1 + 0.5 * k, -2.9, HB + 0.6 + 1.1 * k); g.stroke(); }
      // tête de feutre, bec, chapeau
      g.fillStyle = ROUGE; g.beginPath(); g.arc(0, HT, rt, 0, TAU); g.fill();
      g.fillStyle = '#8E2C1C'; g.beginPath(); g.moveTo(0.85, HT + 0.62); g.lineTo(2.75, HT - 0.1); g.lineTo(0.85, HT - 0.55); g.fill();
      if (x > 0.93) { g.fillStyle = liq.c; g.beginPath(); g.arc(0, HT - 0.35, 0.5, 0, TAU); g.fill(); }
      g.fillStyle = '#fff'; g.beginPath(); g.arc(0.42, HT + 0.32, 0.26, 0, TAU); g.fill(); g.fillStyle = '#1E293B'; g.beginPath(); g.arc(0.5, HT + 0.32, 0.13, 0, TAU); g.fill();
      g.fillStyle = ENCRE; g.fillRect(-1.15, HT + 0.92, 2.3, 0.2); g.fillRect(-0.75, HT + 1.1, 1.5, 0.95);
      // centre de masse
      var cm = -1.9 * (1 - 1.15 * x);
      g.fillStyle = '#fff'; g.strokeStyle = MAG; g.lineWidth = 0.11; g.beginPath(); g.arc(0.2, cm, 0.27, 0, TAU); g.fill(); g.stroke(); g.fillStyle = MAG; g.beginPath(); g.arc(0.2, cm, 0.1, 0, TAU); g.fill();
      g.restore();
      // gouttelettes qui s'évaporent
      gouttes.forEach(function (q) { var cx = HT * Math.sin(th), cy = HT * Math.cos(th); g.globalAlpha = clamp((3.1 - q.r) / 1.2, 0, 1) * 0.8; g.fillStyle = '#5AA5DC'; g.beginPath(); g.arc(cx + q.r * Math.cos(q.a), cy + q.r * Math.sin(q.a), 0.09, 0, TAU); g.fill(); }); g.globalAlpha = 1;
      // pivot
      g.fillStyle = '#475569'; g.beginPath(); g.arc(0, 0, 0.3, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, 0.11, 0, TAU); g.fill();
      g.restore();

      var ph = liq.p(TA - dT) / 1000, pb = liq.p(TA) / 1000;
      eT.innerHTML = 'tête&nbsp;: ' + nf(TA - dT, 1) + '&nbsp;°C'; eP.innerHTML = 'pression ' + nf(vide ? pb : ph, 1) + '&nbsp;kPa';
      eB.innerHTML = 'bas&nbsp;: ' + nf(TA, 1) + '&nbsp;°C'; eQ.innerHTML = 'pression ' + nf(pb, 1) + '&nbsp;kPa';
      var but = TA - humide(rh), bes = besoin(liq);
      info.innerHTML = vide ? 'Le bas du tube est sorti du liquide&nbsp;: une bulle de vapeur passe, les pressions s\'égalisent et le liquide redescend.'
        : but < bes * 1.02 ? 'La tête ne se refroidit plus assez&nbsp;: le liquide reste bloqué en chemin, l\'oiseau ne boit plus. Avec cette humidité, l\'écart ne dépassera pas ' + nf(but, 1) + '&nbsp;°C.'
          : x > 0.72 ? 'Le centre de masse (cercle rouge) arrive à hauteur du pivot&nbsp;: l\'oiseau va basculer.' : 'L\'eau du feutre s\'évapore, la tête se refroidit, le liquide monte dans le cou.';
      // graphe : écart de température, en fraction de l'écart nécessaire
      var c = V.ctx, t0 = Math.max(0, tps - DUR); V.r = [t0, t0 + DUR, -0.08, 1.65]; c.clearRect(0, 0, V.W, V.H);
      c.strokeStyle = '#CBD5E1'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, V.py(0)); c.lineTo(V.W, V.py(0)); c.stroke();
      c.strokeStyle = PALE; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(0, V.py(1)); c.lineTo(V.W, V.py(1)); c.stroke(); c.setLineDash([]);
      c.strokeStyle = BLEU; c.lineWidth = 2; c.beginPath(); hist.forEach(function (p, i) { c[i ? 'lineTo' : 'moveTo'](V.px(p[0]), V.py(p[1] / bes)); }); c.stroke();
      eS.innerHTML = 'il bascule à ' + nf(bes, 1) + '&nbsp;°C';
    }
    choix('dcm'); D.observer(S.wrap, function () { dessiner(); }); dessiner(); D.enregistrer(self); D.lancer();
  }
  [].forEach.call(document.querySelectorAll('.jo-oiseau'), Oiseau);
})();
