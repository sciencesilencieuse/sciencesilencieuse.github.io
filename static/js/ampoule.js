/* Ampoule branchée à côté de la batterie, à l'extrémité de très longs fils.
   Conteneur :  <div class="am-fig"></div>        Nécessite dynsys.js (utilitaires communs).
   Le texte écrit ici est en HTML (pas de LaTeX), à la taille du texte de la page ; le canvas ne porte que les traits.

   Modèle : deux lignes bifilaires sans pertes, d'impédance caractéristique Z et de longueur ℓ chacune, en série avec la batterie (tension U)
   et l'ampoule (résistance R). Les extrémités éloignées de chaque ligne sont court-circuitées. La batterie et l'ampoule sont séparées de d.
   Le premier signal atteint l'ampoule en t₀ = d/c. Ensuite, les ondes font des allers-retours de durée T = 2ℓ/c ; à chaque aller-retour,
   l'onde qui revient vers l'ampoule s'ajoute à ce qui existe déjà :
        ρ = (2Z − R)/(2Z + R),   v₀ = U·Z/(2Z + R),   v_n = v₀ + ρ·v_{n−1},
        i₀ = v₀/Z,   i_n = (v_n + v_{n−1})/Z,   à partir de t_n = d/c + n·T.
   La puissance reçue par l'ampoule est R·i_n² ; on la compare à la puissance finale U²/R.
   Pour T ≪ L/R, la montée suit celle d'un circuit RL, avec L = 2Zℓ/c = Z·T. */
(function () {
  'use strict';
  var D = window.Dyn;
  if (!D) return;
  var el = D.el, nf = D.nf, clamp = D.clamp;
  var C = 299792458;
  var BL = '#0B4F7C', OR = '#B8680A', PK = '#970E53', GR = '#006C65', GRIS = '#64748B', AXE = '#94A3B8';

  function duree(s) {          // durée en secondes -> texte
    var a = Math.abs(s);
    if (!isFinite(a)) return '∞';
    if (a < 1e-6) return nf(s * 1e9, a < 1e-8 ? 1 : 0) + ' ns';
    if (a < 1e-3) return nf(s * 1e6, a < 1e-5 ? 1 : 0) + ' µs';
    if (a < 1) return nf(s * 1e3, a < 1e-2 ? 1 : 0) + ' ms';
    if (a < 120) return nf(s, a < 10 ? 2 : 1) + ' s';
    if (a < 7200) return nf(s / 60, 1) + ' min';
    if (a < 172800) return nf(s / 3600, 1) + ' h';
    return nf(s / 86400, 1) + ' j';
  }
  function longueur(m) {
    if (m < 1) return nf(m * 100, 0) + ' cm';
    if (m < 1000) return nf(m, m < 10 ? 1 : 0) + ' m';
    if (m < 1e6) return nf(m / 1e3, m < 1e4 ? 1 : 0) + ' km';
    return nf(m / 1e3, 0).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' km';
  }
  function ohm(r) { return (r >= 1000 ? nf(r / 1000, 2) + ' k' : nf(r, r < 10 ? 1 : 0) + ' ') + 'Ω'; }
  function pct(x) { var p = 100 * x; return nf(p, p < 0.1 ? 3 : p < 1 ? 2 : p < 10 ? 1 : 0) + ' %'; }
  function puiss10(e) { return Math.pow(10, e); }

  function Ampoule(host) {
    var R = 880, Z = 830, ell = 3e8, d = 1;         // ohms, ohms, mètres (une moitié de la boucle), mètres
    var P = [];                                      // P[n] = puissance relative reçue entre t_n et t_{n+1}
    var t0, T, Lind, premier, p50, p90, n50, n90;

    function calcul() {
      var rho = (2 * Z - R) / (2 * Z + R), v0 = Z / (2 * Z + R), vp = 0, vn = v0, i, ip, k, nmax;
      t0 = d / C; T = 2 * ell / C; Lind = Z * T;
      nmax = Math.min(60000, Math.max(30, Math.ceil(14 * Z / R) + 10));
      P = []; n50 = n90 = -1;
      for (k = 0; k < nmax; k++) {
        if (k === 0) { vn = v0; i = vn / Z; } else { vp = vn; vn = v0 + rho * vp; i = (vn + vp) / Z; }
        P.push(Math.pow(i * R, 2));
        if (n50 < 0 && P[k] >= 0.5) n50 = k;
        if (n90 < 0 && P[k] >= 0.9) n90 = k;
      }
      premier = P[0];
    }

    /* ---------------------------------------------------------------- structure */
    var S = D.scene(host, 1, null, [0, 1, 0, 1]);
    S.cv.setAttribute('aria-label', 'Puissance reçue par l\'ampoule, en proportion de sa puissance nominale, en fonction du temps (échelle logarithmique)');
    S.labs = [];
    S.mesurer = function () {
      var w = Math.max(220, S.wrap.clientWidth || 300), h = clamp(Math.round(w * 0.5), 230, 330), dpr = Math.min(3, Math.max(2, window.devicePixelRatio || 1));
      if (w === S.W && h === S.H) return false;
      S.W = w; S.H = h; S.cv.width = Math.round(w * dpr); S.cv.height = Math.round(h * dpr); S.cv.style.width = w + 'px'; S.cv.style.height = h + 'px';
      S.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return true;
    };
    S.W = 0; S.H = 0; S.mesurer();

    function etiquette(i, col) {
      if (!S.labs[i]) { var e = el('span', 'sch-l dyn-etq', ''); e.style.color = col || GRIS; if (i === 'e0' || i === 'eT') { e.style.background = '#fff'; e.style.padding = '0 2px'; } S.wrap.appendChild(e); S.labs[i] = e; }
      return S.labs[i];
    }
    function poser(e, left, top, ax, ay, html, col) {
      e.style.left = left.toFixed(1) + 'px'; e.style.top = top.toFixed(1) + 'px'; e.style.right = 'auto'; e.style.bottom = 'auto';
      e.style.transform = 'translate(' + (-100 * ax) + '%, ' + (-100 * ay) + '%)';
      if (col) e.style.color = col;
      if (e.innerHTML !== html) e.innerHTML = html;
      e.style.display = '';
    }

    var leg = el('div', 'jm-leg');
    function entree(trait, plein, texte) { return '<span><i class="jm-tr' + (plein ? ' jm-plein' : '') + '" style="border-color:' + trait + '"></i><span>' + texte + '</span></span>'; }
    leg.innerHTML = entree(BL, true, 'puissance reçue par l\'ampoule') + entree(OR, false, 'circuit <i>RL</i> équivalent')
      + entree(PK, false, '«&nbsp;vol d\'oiseau&nbsp;» <i>d</i>/<i>c</i>') + entree(GR, false, 'aller-retour des fils <i>T</i>');
    host.appendChild(leg);

    var lect = el('div', 'jm-lect'), cartes = {};
    [['t0', 'Arrivée du signal <i>d</i>/<i>c</i>'], ['p1', 'Puissance à cet instant'], ['T', 'Aller-retour des fils <i>T</i>'],
     ['p2', 'Puissance après <i>T</i>'], ['t50', 'Moitié de la puissance'], ['t90', '90 % de la puissance']].forEach(function (c) {
      var dd = el('div', 'jm-carte'), k = el('span', 'jm-k', c[1]), v = el('span', 'jm-v');
      dd.appendChild(k); dd.appendChild(v); lect.appendChild(dd); cartes[c[0]] = v;
    });
    host.appendChild(lect);

    var curs = el('div', 'jm-curs'), btns = el('p', 'dyn-btns jm-btns');
    host.appendChild(curs); host.appendChild(btns);
    function curseur(nom, min, max, step, val, fmt, cb) {
      var lb = el('label', 'jm-cur'), n = el('span', 'jm-nom', nom), o = el('output', 'jm-val'), inp = el('input');
      inp.type = 'range'; inp.min = min; inp.max = max; inp.step = step; inp.value = val;
      function maj(v) { o.textContent = fmt(v); }
      inp.addEventListener('input', function () { maj(+inp.value); cb(+inp.value); });
      lb.appendChild(n); lb.appendChild(o); lb.appendChild(inp); curs.appendChild(lb); maj(val);
      return { set: function (v) { inp.value = v; maj(v); } };
    }
    var sR = curseur('résistance de l\'ampoule <i>R</i>', 0, 4, 0.01, Math.log10(R), function (v) { return ohm(puiss10(v)); }, function (v) { R = puiss10(v); recalcul(); });
    var sZ = curseur('impédance caractéristique <i>Z</i><sub>c</sub>', 1.7, 3.3, 0.01, Math.log10(Z), function (v) { return ohm(puiss10(v)); }, function (v) { Z = puiss10(v); recalcul(); });
    var sL = curseur('longueur de chaque fil <i>ℓ</i>', 0, 8.5, 0.01, Math.log10(ell), function (v) { return longueur(puiss10(v)); }, function (v) { ell = puiss10(v); recalcul(); });
    var sD = curseur('distance batterie–ampoule <i>d</i>', -1, 2, 0.01, Math.log10(d), function (v) { return longueur(puiss10(v)); }, function (v) { d = puiss10(v); recalcul(); });
    function regler(r, z, l, dd) {
      if (r) { R = r; sR.set(Math.log10(r)); }
      if (z) { Z = z; sZ.set(Math.log10(z)); }
      if (l) { ell = l; sL.set(Math.log10(l)); }
      if (dd) { d = dd; sD.set(Math.log10(dd)); }
      recalcul();
    }
    D.bouton(btns, 'Ampoule 230 V, 60 W', function () { regler(880); });
    D.bouton(btns, 'Ampoule 6 V, 1 W', function () { regler(36); });
    D.bouton(btns, 'Ampoule de 10 kΩ', function () { regler(10000); });
    D.bouton(btns, 'Fils de 1 m', function () { regler(null, null, 1); });

    /* ---------------------------------------------------------------- dessin */
    function recalcul() { calcul(); S.mesurer(); dessiner(); }

    function dessiner() {
      var g = S.ctx, W = S.W, H = S.H, ml = 44, mr = 16, mt = 30, mb = 50, ox = ml, oy = H - mb, k, x, y;
      // échelle de temps : toutes les décades qui contiennent d/c et la montée
      var tfin = Math.max(t0 * 1e3, T * 3, (n90 >= 0 ? t0 + (n90 + 2) * T : T * 3), 5 * Lind / R);
      var e0 = Math.floor(Math.log10(t0)) - 1, e1 = Math.ceil(Math.log10(tfin));
      if (e1 - e0 < 5) e1 = e0 + 5;
      var pmax = 1.15; for (k = 0; k < P.length && t0 + k * T < puiss10(e1); k++) if (P[k] * 1.08 > pmax) pmax = P[k] * 1.08;
      pmax = Math.ceil(pmax * 10) / 10;
      function X(t) { return ox + (Math.log10(Math.max(t, puiss10(e0))) - e0) / (e1 - e0) * (W - ml - mr); }
      function Y(p) { return oy - p / pmax * (oy - mt); }
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);

      // grille et graduations
      g.lineWidth = 1; g.font = '13px sans-serif'; g.textBaseline = 'top';
            var prefs = { '-12': '1 ps', '-9': '1 ns', '-6': '1 µs', '-3': '1 ms', '0': '1 s', '3': '1000 s', '6': '10⁶ s' };
      for (k = e0; k <= e1; k++) {
        x = X(puiss10(k)); g.strokeStyle = '#EEF2F6'; g.beginPath(); g.moveTo(x, mt); g.lineTo(x, oy); g.stroke();
        if (k % 3 === 0 && (k >= -9)) {
          g.strokeStyle = AXE; g.beginPath(); g.moveTo(x, oy); g.lineTo(x, oy + 4); g.stroke();
          var tx = prefs[k] ? prefs[k].replace(/\u00A0/, ' ') : ('10^' + k), hw = g.measureText(tx).width / 2; g.fillStyle = GRIS; g.textAlign = 'center'; g.fillText(tx, Math.min(x, W - hw - 2), oy + 7);
        }
      }
      for (k = 0; k <= pmax + 1e-9; k += (pmax > 3 ? 1 : 0.5)) {
        y = Y(k); g.strokeStyle = '#EEF2F6'; g.beginPath(); g.moveTo(ox, y); g.lineTo(W - mr, y); g.stroke();
        g.strokeStyle = AXE; g.beginPath(); g.moveTo(ox - 4, y); g.lineTo(ox, y); g.stroke();
        g.fillStyle = GRIS; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(nf(k, k % 1 ? 1 : 0), ox - 7, y);
      }
      g.textBaseline = 'top';
      g.strokeStyle = AXE; g.lineWidth = 1.4; g.beginPath(); g.moveTo(ox, mt); g.lineTo(ox, oy); g.lineTo(W - mr, oy); g.stroke();
      // niveau nominal
      g.strokeStyle = '#CBD5E1'; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(ox, Y(1)); g.lineTo(W - mr, Y(1)); g.stroke(); g.setLineDash([]);

      // repères de temps
      function repere(t, col, id, html, bas) {
        var xx = X(t); g.strokeStyle = col; g.lineWidth = 1.5; g.setLineDash([5, 4]);
        g.beginPath(); g.moveTo(xx, mt); g.lineTo(xx, oy); g.stroke(); g.setLineDash([]);
        poser(etiquette(id, col), clamp(xx, ox + 18, W - mr - 18), mt + (bas || 0), 0.5, 0, html, col);
      }
      repere(t0, PK, 'e0', '<i>d</i>/<i>c</i>', 0);
      repere(T, GR, 'eT', '<i>T</i>', 0);
      var ecart = Math.abs(X(T) - X(t0)) < 34;
      if (ecart) { var eT = etiquette('eT'); eT.style.display = 'none'; poser(etiquette('e0'), clamp(X(t0), ox + 40, W - mr - 40), mt, 0.5, 0, '<span style="color:' + PK + '"><i>d</i>/<i>c</i></span> <span style="color:' + GR + '">· <i>T</i></span>'); }
      else if (X(T) > W - mr + 2) { etiquette('eT').style.display = 'none'; }

      // circuit RL équivalent : P = (1 − exp(−(t − t0)·R/L))²
      var rl = R <= 2 * Z;
      g.strokeStyle = OR; g.lineWidth = 2; g.setLineDash([6, 4]); g.beginPath();
      var first = true, N = 260;
      for (k = 0; k <= N; k++) {
        var tt = puiss10(e0 + (e1 - e0) * k / N), p = tt <= t0 ? 0 : Math.pow(1 - Math.exp(-(tt - t0) * R / Lind), 2);
        if (tt <= t0 || !rl) continue;
        if (first) { g.moveTo(X(tt), Y(p)); first = false; } else g.lineTo(X(tt), Y(p));
      }
      g.stroke(); g.setLineDash([]);

      // puissance reçue : marches de largeur T, la première à partir de d/c
      g.strokeStyle = BL; g.lineWidth = 2.6; g.lineJoin = 'round'; g.beginPath();
      g.moveTo(X(puiss10(e0)), Y(0)); g.lineTo(X(t0), Y(0));
      for (k = 0; k < P.length; k++) {
        var ta = t0 + k * T, tb = t0 + (k + 1) * T, xa = X(ta), xb = X(tb);
        g.lineTo(xa, Y(P[k]));
        if (xa > W) break;
        g.lineTo(Math.min(xb, W - mr), Y(P[k]));
        if (xb > W - mr) break;
      }
      g.stroke();
      // premier point
      g.fillStyle = BL; g.beginPath(); g.arc(X(t0), Y(premier), 4.5, 0, D.TAU); g.fill();
      g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke();

      // légendes d'axes
      poser(etiquette('ax', GRIS), (ox + W - mr) / 2, H - 6, 0.5, 1, 'temps (échelle logarithmique)', GRIS);
      poser(etiquette('ay', GRIS), 6, 4, 0, 0, '<i>P</i>/<i>P</i><sub>nominale</sub>', GRIS);
      poser(etiquette('p1', BL), clamp(X(t0) + 8, ox + 8, W - mr - 8), clamp(Y(premier) - 8, mt + 22, oy - 4), 0, 1, pct(premier), BL);

      // lectures
      cartes.t0.textContent = duree(t0);
      cartes.p1.textContent = pct(premier);
      cartes.T.textContent = duree(T);
      cartes.p2.textContent = pct(P[1] !== undefined ? P[1] : P[0]);
      cartes.t50.textContent = n50 >= 0 ? duree(t0 + n50 * T) : '–';
      cartes.t90.textContent = n90 >= 0 ? duree(t0 + n90 * T) : '–';
    }

    var self = { surveille: host, visible: true, anime: false };
    D.observer(S.wrap, function () { if (S.mesurer()) dessiner(); });
    calcul(); dessiner();
    return self;
  }

  function init() {
    var hosts = document.querySelectorAll('.am-fig');
    for (var i = 0; i < hosts.length; i++) if (!hosts[i].dataset.pret) { hosts[i].dataset.pret = '1'; Ampoule(hosts[i]); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
