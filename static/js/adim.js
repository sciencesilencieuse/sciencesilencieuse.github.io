/* Nombres sans dimension en mécanique des fluides : une animation par nombre, avec un curseur.
   Conteneurs (remplis par ce script) :
     <div class="ad-re"></div>   Reynolds : écoulement autour d'un cylindre (Boltzmann sur réseau D2Q9)
     <div class="ad-st"></div>   Strouhal : aile qui bat dans un courant (Boltzmann sur réseau, référentiel de l'aile)
     <div class="ad-fr"></div>   Froude : rivière au-dessus d'un seuil (Saint-Venant 1D, volumes finis)
     <div class="ad-ma"></div>   Mach : fronts d'onde émis par un avion, signal reçu au sol
     <div class="ad-we"></div>   Weber : robinet qui goutte ou jet qui se fragmente (Rayleigh-Plateau)
     <div class="ad-bo"></div>   Bond : forme d'une goutte posée (équation de Young-Laplace)
     <div class="ad-pe"></div>   Péclet : goutte de lait dans un café que l'on tourne (advection-diffusion)
     <div class="ad-ra"></div>   Rayleigh : convection de Rayleigh-Bénard (Boltzmann sur réseau thermique)
   Nécessite dynsys.js (utilitaires communs). Tout le texte écrit ici est en HTML, à la taille du texte de la page. */
(function () {
  'use strict';
  var D = window.Dyn;
  if (!D) return;
  var el = D.el, nf = D.nf, clamp = D.clamp, TAU = D.TAU;

  /* ---------------------------------------------------------------- utilitaires */
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function puiss(e) { return String(e).split('').map(function (c) { return SUP[c]; }).join(''); }
  function nombre(v) {                       // écriture française, deux ou trois chiffres significatifs
    if (v >= 1e4) { var e = Math.floor(Math.log10(v) + 1e-9), m = v / Math.pow(10, e); if (m >= 9.95) { m = 1; e++; } return nf(m, 1) + ' × 10' + puiss(e); }
    if (v >= 1000) { var s = String(Math.round(v / 10) * 10); return s.slice(0, -3) + ' ' + s.slice(-3); }
    if (v >= 99.5) return String(Math.round(v / 5) * 5);
    if (v >= 9.95) return String(Math.round(v));
    if (v >= 0.995) return nf(v, 1);
    return nf(v, 2);
  }
  function curseurLog(box, nom, lmin, lmax, v0, cb) {
    return D.slider(box, nom, lmin, lmax, 0.01, Math.log10(v0), function (l) { return nombre(Math.pow(10, l)); }, function (l) { cb(Math.pow(10, l)); });
  }
  function etiquette(S, html, couleur) {
    var e = el('span', 'sch-l dyn-etq', html);
    if (couleur) e.style.color = couleur;
    S.wrap.appendChild(e);
    return {
      e: e,
      pose: function (fx, fy, ancre) {
        e.style.left = (100 * fx).toFixed(2) + '%'; e.style.top = (100 * fy).toFixed(2) + '%';
        e.style.transform = ancre === 'e' ? 'translate(-100%, -50%)' : ancre === 's' ? 'translate(0, -50%)' : 'translate(-50%, -50%)';
      },
      texte: function (h) { if (e.innerHTML !== h) e.innerHTML = h; },
      voir: function (b) { e.style.display = b ? '' : 'none'; }
    };
  }
  function vitesse(v) {                      // m/s → texte avec l'unité adaptée
    if (v < 0.01) return nombre(v * 1000) + '&nbsp;mm/s';
    if (v < 1) return nombre(v * 100) + '&nbsp;cm/s';
    return nombre(v) + '&nbsp;m/s';
  }
  function longueur(l) {
    if (l < 1e-3) return nombre(l * 1e6) + '&nbsp;µm';
    if (l < 0.01) return nombre(l * 1000) + '&nbsp;mm';
    if (l < 1) return nombre(l * 100) + '&nbsp;cm';
    return nombre(l) + '&nbsp;m';
  }
  function cadre(host, aspect, aria, maxW) {
    var S = D.scene(host, aspect, null, [0, 1, 0, 1], maxW);
    S.cv.setAttribute('role', 'img'); S.cv.setAttribute('aria-label', aria);
    return S;
  }
  function commandes(host) { var c = el('div', 'dyn-ctl'); host.appendChild(c); return c; }
  function infos(host, textes) { var p = el('p', 'fig-val dyn-info'); host.appendChild(p); return D.reserver(p, textes); }   // textes : voir Dyn.reserver
  function horloge() {                       // pas de temps réel, borné (onglet en arrière-plan, images sautées)
    var t0 = null;
    return function () { var t = performance.now(), d = t0 === null ? 1 / 60 : (t - t0) / 1000; t0 = t; return clamp(d, 0, 0.05); };
  }
  function melange(c1, c2, t) { return [c1[0] + (c2[0] - c1[0]) * t, c1[1] + (c2[1] - c1[1]) * t, c1[2] + (c2[2] - c1[2]) * t]; }
  function rgb(c, a) { return a === undefined ? 'rgb(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ')' : 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + a + ')'; }

  /* ================================================================ REYNOLDS
     Boltzmann sur réseau D2Q9 (BGK), schéma « pull » ; entrée à l'équilibre (vitesse U), sortie par recopie,
     bords haut et bas périodiques ; cylindre de diamètre DC (rebond). Re = U·DC/ν, ν = (1/ω − 1/2)/3. */
  function Reynolds(host) {
    var NX = 210, NY = 84, N = NX * NY, DC = 14, U = 0.1, CX = 52, CY = NY / 2 - 0.25, RC = 7.05;
    var Re = 100, PAS = 8;
    var S = cadre(host, NY / NX, 'Écoulement de gauche à droite autour d\'un cylindre, vu en coupe. Des filets de traceurs injectés à gauche dessinent l\'écoulement ; la couleur de fond indique la rotation locale du fluide.');
    var F = [], G = [], k;
    for (k = 0; k < 9; k++) { F.push(new Float32Array(N)); G.push(new Float32Array(N)); }
    var solide = new Uint8Array(N), ux = new Float32Array(N), uy = new Float32Array(N), om = 1;
    for (var y = 0; y < NY; y++) for (var x = 0; x < NX; x++) if ((x - CX) * (x - CX) + (y - CY) * (y - CY) < RC * RC) solide[y * NX + x] = 1;
    function equilibre(i, u) {
      var uu = 1.5 * u * u;
      F[0][i] = 4 / 9 * (1 - uu); F[1][i] = 1 / 9 * (1 + 3 * u + 4.5 * u * u - uu); F[3][i] = 1 / 9 * (1 - 3 * u + 4.5 * u * u - uu);
      F[2][i] = F[4][i] = 1 / 9 * (1 - uu); F[5][i] = F[8][i] = 1 / 36 * (1 + 3 * u + 4.5 * u * u - uu); F[6][i] = F[7][i] = 1 / 36 * (1 - 3 * u + 4.5 * u * u - uu);
    }
    for (var i0 = 0; i0 < N; i0++) { equilibre(i0, solide[i0] ? 0 : U); ux[i0] = solide[i0] ? 0 : U; }
    function regler(r) { Re = r; om = 1 / (3 * U * DC / Re + 0.5); }
    regler(Re);
    function pas() {
      var f0 = F[0], f1 = F[1], f2 = F[2], f3 = F[3], f4 = F[4], f5 = F[5], f6 = F[6], f7 = F[7], f8 = F[8];
      var g0 = G[0], g1 = G[1], g2 = G[2], g3 = G[3], g4 = G[4], g5 = G[5], g6 = G[6], g7 = G[7], g8 = G[8];
      var o1 = 1 - om, uuI = 1.5 * U * U, y, x;
      for (y = 0; y < NY; y++) {
        var r0 = y * NX, rn = (y === NY - 1 ? 0 : y + 1) * NX, rs = (y === 0 ? NY - 1 : y - 1) * NX;
        for (x = 1; x < NX - 1; x++) {
          var i = r0 + x;
          if (solide[i]) continue;
          var iw = i - 1, ie = i + 1, is = rs + x, inn = rn + x, isw = is - 1, ise = is + 1, inw = inn - 1, ine = inn + 1;
          var a0 = f0[i];
          var a1 = solide[iw] ? f3[i] : f1[iw], a3 = solide[ie] ? f1[i] : f3[ie];
          var a2 = solide[is] ? f4[i] : f2[is], a4 = solide[inn] ? f2[i] : f4[inn];
          var a5 = solide[isw] ? f7[i] : f5[isw], a7 = solide[ine] ? f5[i] : f7[ine];
          var a6 = solide[ise] ? f8[i] : f6[ise], a8 = solide[inw] ? f6[i] : f8[inw];
          var r = a0 + a1 + a2 + a3 + a4 + a5 + a6 + a7 + a8;
          var u = (a1 + a5 + a8 - a3 - a6 - a7) / r, v = (a2 + a5 + a6 - a4 - a7 - a8) / r;
          ux[i] = u; uy[i] = v;
          var uu = 1.5 * (u * u + v * v), w0 = r * 4 / 9 * om, w1 = r / 9 * om, w2 = r / 36 * om, e;
          g0[i] = o1 * a0 + w0 * (1 - uu);
          g1[i] = o1 * a1 + w1 * (1 + 3 * u + 4.5 * u * u - uu);
          g3[i] = o1 * a3 + w1 * (1 - 3 * u + 4.5 * u * u - uu);
          g2[i] = o1 * a2 + w1 * (1 + 3 * v + 4.5 * v * v - uu);
          g4[i] = o1 * a4 + w1 * (1 - 3 * v + 4.5 * v * v - uu);
          e = u + v;
          g5[i] = o1 * a5 + w2 * (1 + 3 * e + 4.5 * e * e - uu);
          g7[i] = o1 * a7 + w2 * (1 - 3 * e + 4.5 * e * e - uu);
          e = v - u;
          g6[i] = o1 * a6 + w2 * (1 + 3 * e + 4.5 * e * e - uu);
          g8[i] = o1 * a8 + w2 * (1 - 3 * e + 4.5 * e * e - uu);
        }
        var il = r0, ir = r0 + NX - 1;
        g0[il] = 4 / 9 * (1 - uuI); g1[il] = 1 / 9 * (1 + 3 * U + 4.5 * U * U - uuI); g3[il] = 1 / 9 * (1 - 3 * U + 4.5 * U * U - uuI); g2[il] = g4[il] = 1 / 9 * (1 - uuI);
        g5[il] = g8[il] = 1 / 36 * (1 + 3 * U + 4.5 * U * U - uuI); g6[il] = g7[il] = 1 / 36 * (1 - 3 * U + 4.5 * U * U - uuI);
        ux[il] = U; uy[il] = 0;
        for (var q = 0; q < 9; q++) G[q][ir] = G[q][ir - 1];
        ux[ir] = ux[ir - 1]; uy[ir] = uy[ir - 1];
      }
      var t = F; F = G; G = t;
    }

    // traceurs : filets injectés par un peigne à gauche
    var MAXP = 6000, px = new Float32Array(MAXP), py = new Float32Array(MAXP), pc = new Uint8Array(MAXP), np = 0, horl = 0;
    function vit(xx, yy, out) {
      var x0 = Math.floor(xx), y0 = Math.floor(yy), fx = xx - x0, fy = yy - y0;
      if (x0 < 0) { x0 = 0; fx = 0; } if (x0 > NX - 2) { x0 = NX - 2; fx = 1; }
      var y1 = y0 + 1; y0 = (y0 % NY + NY) % NY; y1 = (y1 % NY + NY) % NY;
      var a = y0 * NX + x0, b = a + 1, c = y1 * NX + x0, d = c + 1;
      out[0] = (ux[a] * (1 - fx) + ux[b] * fx) * (1 - fy) + (ux[c] * (1 - fx) + ux[d] * fx) * fy;
      out[1] = (uy[a] * (1 - fx) + uy[b] * fx) * (1 - fy) + (uy[c] * (1 - fx) + uy[d] * fx) * fy;
    }
    var tmp = [0, 0];
    function traceurs(n) {
      var j, s;
      for (s = 0; s < 2; s++) {
        for (j = 0; j < np; j++) {
          vit(px[j], py[j], tmp); px[j] += tmp[0] * n / 2; py[j] += tmp[1] * n / 2;
          if (py[j] < 0) py[j] += NY; else if (py[j] >= NY) py[j] -= NY;
        }
      }
      for (j = 0; j < np; j++) if (px[j] > NX - 2) { np--; px[j] = px[np]; py[j] = py[np]; pc[j] = pc[np]; j--; }
      horl += n;
      while (horl >= 7) {
        horl -= 7;
        for (s = -6; s <= 6; s++) if (np < MAXP) { px[np] = 2; py[np] = CY + (s + 0.5) * 2.6; pc[np] = (s + 6) % 2; np++; }
      }
    }

    // sonde dans le sillage : fréquence de détachement
    var sonde = Math.round(NY / 2) * NX + CX + 3 * DC, signe = 0, passages = [], nPas = 0, amp = 0;
    function mesurer() {
      var v = uy[sonde]; nPas++;
      amp = Math.max(amp * 0.9995, Math.abs(v));
      if (v > 0.002 && signe < 0) { passages.push(nPas); if (passages.length > 4) passages.shift(); }
      if (v > 0.002) signe = 1; else if (v < -0.002) signe = -1;
    }

    var img = document.createElement('canvas'); img.width = NX; img.height = NY;
    var ictx = img.getContext('2d'), idata = ictx.createImageData(NX, NY), pix = idata.data;
    function dessiner() {
      var g = S.ctx, W = S.W, H = S.H, x, y, i;
      for (y = 0; y < NY; y++) {
        var yn = (y + 1) % NY, ys = (y + NY - 1) % NY;
        for (x = 0; x < NX; x++) {
          i = y * NX + x; var o = 4 * i;
          if (solide[i]) { pix[o] = 100; pix[o + 1] = 116; pix[o + 2] = 139; pix[o + 3] = 255; continue; }
          var xe = x < NX - 1 ? i + 1 : i, xw = x > 0 ? i - 1 : i;
          var w = (uy[xe] - uy[xw]) / 2 - (ux[yn * NX + x] - ux[ys * NX + x]) / 2;
          var s = clamp(w / 0.02, -1, 1), a = Math.abs(s) * 0.8;
          if (s > 0) { pix[o] = 255 - a * 40; pix[o + 1] = 255 - a * 150; pix[o + 2] = 255 - a * 130; }
          else { pix[o] = 255 - a * 160; pix[o + 1] = 255 - a * 110; pix[o + 2] = 255 - a * 40; }
          pix[o + 3] = 255;
        }
      }
      ictx.putImageData(idata, 0, 0);
      g.clearRect(0, 0, W, H);
      g.imageSmoothingEnabled = true;
      g.drawImage(img, 0, 0, W, H);
      var sx = W / NX, sy = H / NY, rp = Math.max(1.1, W / 420);
      g.fillStyle = 'rgba(15,23,42,.75)';
      for (i = 0; i < np; i++) if (pc[i] === 0) g.fillRect(px[i] * sx - rp / 2, py[i] * sy - rp / 2, rp, rp);
      g.fillStyle = 'rgba(151,14,83,.8)';
      for (i = 0; i < np; i++) if (pc[i] === 1) g.fillRect(px[i] * sx - rp / 2, py[i] * sy - rp / 2, rp, rp);
      g.fillStyle = '#64748B'; g.beginPath(); g.arc((CX + 0.5) * sx, (CY + 0.5) * sy, RC * sx, 0, TAU); g.fill();
    }

    var ctl = commandes(host), info = infos(host, '<b>Vers la turbulence.</b> Dans la réalité, le sillage devient tridimensionnel au-delà de Re ≈ 190, ce qu\'une simulation plane ne montre pas, puis turbulent.<br>Même Re&nbsp;: un bâton de 1&nbsp;cm dans l\'eau à 0,0&nbsp;mm/s, ou un fil de 1&nbsp;mm dans l\'air à 0,0&nbsp;mm/s.<br>Fréquence de détachement mesurée&nbsp;: <i>f</i>&nbsp;<i>D</i>/<i>U</i> ≈ <b>0,00</b> (nombre de Strouhal).');
    curseurLog(ctl, 'nombre de Reynolds Re', 0, 2.4, Re, function (r) { regler(r); passages = []; texte(); });
    function texte() {
      var h;
      if (Re < 5) h = '<b>Écoulement rampant.</b> Le fluide contourne le cylindre et se referme derrière lui&nbsp;: l\'écoulement est presque le même à l\'avant et à l\'arrière.';
      else if (Re < 47) h = '<b>Bulle de recirculation.</b> L\'écoulement décolle du cylindre&nbsp;; deux tourbillons immobiles restent accrochés derrière lui et s\'allongent quand Re augmente.';
      else if (Re < 190) h = '<b>Allée de von Kármán.</b> Les tourbillons se détachent l\'un après l\'autre, alternativement de chaque côté, et sont emportés par le courant.';
      else h = '<b>Vers la turbulence.</b> Dans la réalité, le sillage devient tridimensionnel au-delà de Re ≈ 190, ce qu\'une simulation plane ne montre pas, puis turbulent.';
      var ex = 'Même Re&nbsp;: un bâton de 1&nbsp;cm dans l\'eau à ' + vitesse(Re * 1e-6 / 0.01) + ', ou un fil de 1&nbsp;mm dans l\'air à ' + vitesse(Re * 1.5e-5 / 0.001) + '.';
      var st = '';
      if (passages.length >= 3 && amp > 0.004) {
        var per = (passages[passages.length - 1] - passages[0]) / (passages.length - 1);
        st = '<br>Fréquence de détachement mesurée&nbsp;: <i>f</i>&nbsp;<i>D</i>/<i>U</i> ≈ <b>' + nf(DC / per / U, 2) + '</b> (nombre de Strouhal).';
      }
      info.innerHTML = h + '<br>' + ex + st;
    }
    var self = { surveille: host, visible: true, anime: true, n: 0 };
    self.pas = function () {
      for (var s = 0; s < PAS; s++) { pas(); mesurer(); }
      traceurs(PAS); dessiner();
      if (++self.n % 30 === 0) texte();
    };
    D.observer(S.wrap, function () { if (S.mesurer()) dessiner(); });
    texte(); dessiner(); D.enregistrer(self);
  }

  /* ================================================================ FROUDE
     Saint-Venant 1D (g = 1, profondeur amont 1) au-dessus d'une bosse ; volumes finis d'ordre 2 (MUSCL, minmod),
     reconstruction hydrostatique d'Audusse et al., flux HLL, intégration de Heun. */
  function Froude(host) {
    var L = 30, NC = 300, dx = L / NC, A = 0.12, XB = 11, Fr = 0.4;
    var S = cadre(host, 0.4, 'Rivière vue de côté, coulant de gauche à droite au-dessus d\'une bosse du lit. Des feuilles flottent à la surface ; un caillou tombe de temps en temps et crée des vagues.');
    var n = NC + 4, h = new Float64Array(n), q = new Float64Array(n), z = new Float64Array(n), i;
    var h1 = new Float64Array(n), q1 = new Float64Array(n), dh = new Float64Array(n), dq = new Float64Array(n), dh2 = new Float64Array(n), dq2 = new Float64Array(n);
    var FH = new Float64Array(n), FQ = new Float64Array(n), CL = new Float64Array(n), CR = new Float64Array(n);
    for (i = 0; i < n; i++) { var xc = (i - 1.5) * dx; z[i] = A * Math.exp(-Math.pow((xc - XB) / 1.2, 2)); h[i] = 1 - z[i]; q[i] = Fr; }
    function lim(a, b) { return a * b <= 0 ? 0 : (Math.abs(a) < Math.abs(b) ? a : b); }
    function cl(H, Q) {
      if (Fr < 1) { H[0] = H[1] = H[2]; Q[0] = Q[1] = Fr; H[NC + 2] = H[NC + 3] = 1; Q[NC + 2] = Q[NC + 3] = Q[NC + 1]; }
      else { H[0] = H[1] = 1; Q[0] = Q[1] = Fr; H[NC + 2] = H[NC + 3] = H[NC + 1]; Q[NC + 2] = Q[NC + 3] = Q[NC + 1]; }
    }
    function vu(H, Q, k) { return H[k] > 1e-6 ? Q[k] / H[k] : 0; }
    function second(H, Q, dH, dQ) {
      cl(H, Q);
      var smax = 1e-6, k;
      for (k = 1; k <= NC + 1; k++) {
        var eL = H[k] + z[k], eR = H[k + 1] + z[k + 1];
        var se = lim(eL - H[k - 1] - z[k - 1], eR - eL), se2 = lim(eR - eL, H[k + 2] + z[k + 2] - eR);
        var sh = lim(H[k] - H[k - 1], H[k + 1] - H[k]), sh2 = lim(H[k + 1] - H[k], H[k + 2] - H[k + 1]);
        var su = lim(vu(H, Q, k) - vu(H, Q, k - 1), vu(H, Q, k + 1) - vu(H, Q, k)), su2 = lim(vu(H, Q, k + 1) - vu(H, Q, k), vu(H, Q, k + 2) - vu(H, Q, k + 1));
        var hl = Math.max(0, H[k] + sh / 2), hr = Math.max(0, H[k + 1] - sh2 / 2);
        var zl = eL + se / 2 - hl, zr = eR - se2 / 2 - hr, zs = Math.max(zl, zr);
        var ul = vu(H, Q, k) + su / 2, ur = vu(H, Q, k + 1) - su2 / 2;
        var hls = Math.max(0, hl + zl - zs), hrs = Math.max(0, hr + zr - zs);
        var cL = Math.sqrt(hls), cR = Math.sqrt(hrs), sL = Math.min(ul - cL, ur - cR), sR = Math.max(ul + cL, ur + cR);
        smax = Math.max(smax, Math.abs(sL), Math.abs(sR));
        var a1 = hls * ul, a2 = hls * ul * ul + hls * hls / 2, b1 = hrs * ur, b2 = hrs * ur * ur + hrs * hrs / 2;
        if (sL >= 0) { FH[k] = a1; FQ[k] = a2; } else if (sR <= 0) { FH[k] = b1; FQ[k] = b2; }
        else { FH[k] = (sR * a1 - sL * b1 + sL * sR * (hrs - hls)) / (sR - sL); FQ[k] = (sR * a2 - sL * b2 + sL * sR * (hrs * ur - hls * ul)) / (sR - sL); }
        CL[k] = (hl * hl - hls * hls) / 2; CR[k] = (hr * hr - hrs * hrs) / 2;
      }
      for (k = 2; k <= NC + 1; k++) {
        var s1 = lim(H[k] - H[k - 1], H[k + 1] - H[k]), s2 = lim(H[k] + z[k] - H[k - 1] - z[k - 1], H[k + 1] + z[k + 1] - H[k] - z[k]);
        var hL = H[k] - s1 / 2, hR = H[k] + s1 / 2, zL = H[k] + z[k] - s2 / 2 - hL, zR = H[k] + z[k] + s2 / 2 - hR;
        dH[k] = -(FH[k] - FH[k - 1]) / dx;
        dQ[k] = -(FQ[k] + CL[k] - FQ[k - 1] - CR[k - 1]) / dx - (hL + hR) / 2 * (zR - zL) / dx;
      }
      return smax;
    }
    function avancer(T) {
      var t = 0, k, garde = 0;
      while (t < T && garde++ < 200) {
        var dt = Math.min(0.45 * dx / second(h, q, dh, dq), T - t);
        for (k = 2; k <= NC + 1; k++) { h1[k] = Math.max(0, h[k] + dt * dh[k]); q1[k] = q[k] + dt * dq[k]; }
        second(h1, q1, dh2, dq2);
        for (k = 2; k <= NC + 1; k++) { h[k] = Math.max(0, 0.5 * (h[k] + h1[k] + dt * dh2[k])); q[k] = 0.5 * (q[k] + q1[k] + dt * dq2[k]); }
        t += dt;
      }
      cl(h, q);
    }
    function caillou() {
      var x0 = 4.5;
      for (var k = 2; k <= NC + 1; k++) { var xx = (k - 1.5) * dx, b = 0.1 * Math.exp(-Math.pow((xx - x0) / 0.35, 2)), u = vu(h, q, k); h[k] += b; q[k] += u * b; }
      tCaillou = 0;
    }
    // feuilles flottantes
    var feuilles = []; for (i = 0; i < 18; i++) feuilles.push(i / 18 * L);
    function uLocal(xx) { var k = clamp(Math.round(xx / dx + 1.5), 2, NC + 1); return vu(h, q, k); }
    function frLocal(k) { return h[k] > 1e-4 ? Math.abs(q[k]) / Math.pow(h[k], 1.5) : 0; }

    var BLEU = [125, 172, 220], ORANGE = [236, 160, 80], YMIN = -0.12, YMAX = 1.7;
    function dessiner() {
      var g = S.ctx, W = S.W, H = S.H, k;
      function X(xx) { return xx / L * W; }
      function Y(yy) { return H - (yy - YMIN) / (YMAX - YMIN) * H; }
      g.clearRect(0, 0, W, H);
      var ciel = g.createLinearGradient(0, 0, 0, H); ciel.addColorStop(0, '#F3F8FD'); ciel.addColorStop(1, '#FFFFFF');
      g.fillStyle = ciel; g.fillRect(0, 0, W, H);
      // eau, colonne par colonne, teinte selon le Froude local
      for (k = 2; k <= NC + 1; k++) {
        var xa = X((k - 2) * dx), xb = X((k - 1) * dx);
        g.fillStyle = rgb(frLocal(k) < 1 ? BLEU : ORANGE);
        g.fillRect(xa, Y(h[k] + z[k]), xb - xa + 0.6, Y(z[k]) - Y(h[k] + z[k]) + 1);
      }
      // surface
      g.strokeStyle = '#0B4F7C'; g.lineWidth = 1.6; g.beginPath();
      for (k = 2; k <= NC + 1; k++) { var xs = X((k - 1.5) * dx), ys = Y(h[k] + z[k]); if (k === 2) g.moveTo(xs, ys); else g.lineTo(xs, ys); }
      g.stroke();
      // niveau amont de référence
      g.setLineDash([5, 5]); g.strokeStyle = 'rgba(71,85,105,.55)'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(0, Y(1)); g.lineTo(W, Y(1)); g.stroke(); g.setLineDash([]);
      // lit
      g.fillStyle = '#D6C7A8'; g.beginPath(); g.moveTo(0, H);
      for (k = 2; k <= NC + 1; k++) g.lineTo(X((k - 1.5) * dx), Y(z[k]));
      g.lineTo(W, H); g.closePath(); g.fill();
      g.strokeStyle = '#8B7355'; g.lineWidth = 1.2; g.beginPath();
      for (k = 2; k <= NC + 1; k++) { if (k === 2) g.moveTo(X((k - 1.5) * dx), Y(z[k])); else g.lineTo(X((k - 1.5) * dx), Y(z[k])); }
      g.stroke();
      // feuilles
      g.fillStyle = '#2F6B3A';
      feuilles.forEach(function (fx) { var kk = clamp(Math.round(fx / dx + 1.5), 2, NC + 1); g.beginPath(); g.ellipse(X(fx), Y(h[kk] + z[kk]) - 1.5, Math.max(3, W / 160), Math.max(1.4, W / 400), 0, 0, TAU); g.fill(); });
    }
    var etAmont = etiquette(S, 'niveau amont', '#fff');
    etAmont.e.style.textShadow = '0 0 3px rgba(11,79,124,.6)'; etAmont.e.style.fontSize = '0.85em';
    etAmont.pose(0.02, 1 - (1 - YMIN) / (YMAX - YMIN) + 0.075, 's');

    var ctl = commandes(host), info = infos(host, '<b>Passage par le régime critique</b>&nbsp;: aucun écoulement régulier ne franchit la bosse sans changer de régime. L\'eau s\'accumule d\'un côté, bascule de l\'autre, et un <b>ressaut</b> (une marche d\'eau turbulente) apparaît ou remonte le courant.<br>■&nbsp;fluvial (Fr&nbsp;&lt;&nbsp;1)&ensp;■&nbsp;torrentiel (Fr&nbsp;&gt;&nbsp;1)'), tCaillou = 0;
    curseurLog(ctl, 'nombre de Froude Fr en amont', -0.7, 0.48, Fr, function (v) { Fr = v; });
    var bt = el('p', 'dyn-btns'); ctl.appendChild(bt);
    D.bouton(bt, 'Jeter un caillou', caillou);
    D.bouton(bt, '↺ Repartir d\'une rivière plane', function () { for (var k = 0; k < n; k++) { h[k] = Math.max(0.05, 1 - z[k]); q[k] = Fr; } });
    function texte() {
      var fmin = 9, fmax = 0, k;
      for (k = 2; k <= NC + 1; k++) { var f = frLocal(k); fmin = Math.min(fmin, f); fmax = Math.max(fmax, f); }
      var hm = 0; for (k = 2; k <= NC + 1; k++) if (Math.abs((k - 1.5) * dx - XB) < 0.2) hm = h[k] + z[k];
      var hd;
      if (fmax < 0.97) hd = '<b>Fluvial partout</b> (Fr local entre ' + nf(fmin, 2) + ' et ' + nf(fmax, 2) + ')&nbsp;: la surface <b>se creuse</b> au-dessus de la bosse, et les vagues du caillou remontent aussi le courant.';
      else if (fmin > 1.03) hd = '<b>Torrentiel partout</b> (Fr local entre ' + nf(fmin, 2) + ' et ' + nf(fmax, 2) + ')&nbsp;: la surface <b>se soulève</b> au-dessus de la bosse, et les vagues du caillou sont toutes emportées vers l\'aval.';
      else hd = '<b>Passage par le régime critique</b>&nbsp;: aucun écoulement régulier ne franchit la bosse sans changer de régime. L\'eau s\'accumule d\'un côté, bascule de l\'autre, et un <b>ressaut</b> (une marche d\'eau turbulente) apparaît ou remonte le courant.';
      info.innerHTML = hd + '<br><span style="color:#0B4F7C">■</span>&nbsp;fluvial (Fr&nbsp;&lt;&nbsp;1)&ensp;<span style="color:#C97A20">■</span>&nbsp;torrentiel (Fr&nbsp;&gt;&nbsp;1)';
    }
    var clk = horloge(), self = { surveille: host, visible: true, anime: true, n: 0 };
    self.pas = function () {
      var dt = clk();
      avancer(8 * dt);
      feuilles = feuilles.map(function (fx) { var nx = fx + uLocal(fx) * 8 * dt; return nx > L ? nx - L : nx; });
      tCaillou += dt; if (tCaillou > 7) caillou();
      dessiner();
      if (++self.n % 20 === 0) texte();
    };
    D.observer(S.wrap, function () { if (S.mesurer()) dessiner(); });
    texte(); dessiner(); D.enregistrer(self);
  }

  /* ================================================================ MACH
     Fronts d'onde sphériques émis à intervalles réguliers par un avion en mouvement rectiligne ; un observateur au sol
     enregistre l'arrivée de chaque front. */
  function Mach(host) {
    var Ma = 0.6, ASP = 0.72, SOL = 0.68, BANDE0 = 0.78, BANDE1 = 0.97, C = 0.15, EMET = 0.16, OBS = 0.62;
    var S = cadre(host, ASP, 'Un avion vole de gauche à droite en émettant des fronts d\'onde sonores circulaires. Un observateur au sol ; en bas, la suite des fronts qu\'il reçoit au cours du temps.');
    var fronts = [], arrivees = [], t = 0, xa = -0.08, tEmis = 0, tPassage = 0;
    var YA = 0.24 * ASP;              // altitude de l'avion (unités : largeur = 1)
    function emettre() { fronts.push({ x: xa, y: YA, t0: t, entendu: false }); }
    function dessinerAvion(g, X, Y, W) {
      var l = 0.05 * W;
      g.save(); g.translate(X, Y); g.fillStyle = '#334155';
      g.beginPath(); g.moveTo(l * 0.6, 0); g.quadraticCurveTo(l * 0.45, -l * 0.09, 0, -l * 0.08); g.lineTo(-l * 0.5, -l * 0.07); g.lineTo(-l * 0.62, -l * 0.3); g.lineTo(-l * 0.7, -l * 0.3); g.lineTo(-l * 0.62, l * 0.06); g.lineTo(0, l * 0.07); g.quadraticCurveTo(l * 0.45, l * 0.07, l * 0.6, 0); g.fill();
      g.beginPath(); g.moveTo(l * 0.12, 0); g.lineTo(-l * 0.2, l * 0.32); g.lineTo(-l * 0.32, l * 0.32); g.lineTo(-l * 0.1, 0); g.fill();
      g.restore();
    }
    function dessiner() {
      var g = S.ctx, W = S.W, H = S.H, k;
      g.clearRect(0, 0, W, H);
      var ciel = g.createLinearGradient(0, 0, 0, SOL * H); ciel.addColorStop(0, '#EAF3FB'); ciel.addColorStop(1, '#FFFFFF');
      g.fillStyle = ciel; g.fillRect(0, 0, W, SOL * H);
      g.save(); g.beginPath(); g.rect(0, 0, W, SOL * H); g.clip();
      // fronts
      g.lineWidth = 1.1;
      fronts.forEach(function (f) {
        var r = C * (t - f.t0) * W; if (r <= 0) return;
        var a = clamp(1 - (t - f.t0) / 9, 0.15, 1) * (f.t0 < tPassage ? 0.35 : 1);
        g.strokeStyle = 'rgba(11,79,124,' + (0.55 * a).toFixed(3) + ')';
        g.beginPath(); g.arc(f.x * W, f.y * W, r, 0, TAU); g.stroke();
      });
      // cône de Mach
      if (Ma > 1 && fronts.length) {
        var mu = Math.asin(1 / Ma), age = 0;
        fronts.forEach(function (f) { if (f.t0 >= tPassage) age = Math.max(age, t - f.t0); });
        var lc = C * age * Math.sqrt(Ma * Ma - 1) * W;
        g.strokeStyle = '#970E53'; g.lineWidth = 2;
        g.beginPath();
        g.moveTo(xa * W - lc * Math.cos(mu), YA * W - lc * Math.sin(mu)); g.lineTo(xa * W, YA * W); g.lineTo(xa * W - lc * Math.cos(mu), YA * W + lc * Math.sin(mu));
        g.stroke();
      }
      g.restore();
      dessinerAvion(g, xa * W, YA * W, W);
      // sol et observateur
      g.fillStyle = '#E7E1D3'; g.fillRect(0, SOL * H, W, (BANDE0 - SOL) * H - 4);
      g.strokeStyle = '#8B7355'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, SOL * H); g.lineTo(W, SOL * H); g.stroke();
      var ox = OBS * W, oy = SOL * H, s = Math.max(7, W / 70);
      g.strokeStyle = '#1F2937'; g.lineWidth = 1.6; g.fillStyle = '#1F2937';
      g.beginPath(); g.arc(ox, oy - 2.6 * s, 0.45 * s, 0, TAU); g.fill();
      g.beginPath(); g.moveTo(ox, oy - 2.1 * s); g.lineTo(ox, oy - 0.9 * s); g.lineTo(ox - 0.5 * s, oy); g.moveTo(ox, oy - 0.9 * s); g.lineTo(ox + 0.5 * s, oy); g.moveTo(ox - 0.6 * s, oy - 1.7 * s); g.lineTo(ox + 0.6 * s, oy - 1.7 * s); g.stroke();
      // bande : fronts reçus pendant les 4 dernières secondes
      var b0 = BANDE0 * H, b1 = BANDE1 * H, FEN = 4;
      g.fillStyle = '#FFFFFF'; g.fillRect(0, b0, W, b1 - b0);
      g.strokeStyle = '#E2E8F0'; g.lineWidth = 1; g.strokeRect(0.5, b0 + 0.5, W - 1, b1 - b0 - 1);
      for (k = 0; k < arrivees.length; k++) {
        var ta = arrivees[k], xt = W - (t - ta) / FEN * W;
        if (xt < 0) continue;
        var voisins = 0; for (var j = Math.max(0, k - 6); j < Math.min(arrivees.length, k + 7); j++) if (Math.abs(arrivees[j] - ta) < 0.06) voisins++;
        g.strokeStyle = voisins > 2 ? '#970E53' : '#0B4F7C'; g.lineWidth = voisins > 2 ? 2 : 1.2;
        g.beginPath(); g.moveTo(xt, b0 + 4); g.lineTo(xt, b1 - 4); g.stroke();
      }
    }
    var etObs = etiquette(S, 'observateur', '#1F2937'), etBande = etiquette(S, 'fronts reçus au sol', '#475569'), etCone = etiquette(S, 'cône de Mach', '#970E53');
    etObs.pose(OBS + 0.03, SOL - 0.05, 's'); etBande.pose(0.5, (SOL + BANDE0) / 2 - 0.006);
    etBande.e.style.fontSize = '0.85em'; etObs.e.style.fontSize = '0.9em'; etCone.e.style.fontSize = '0.9em';

    var ctl = commandes(host), info = infos(host, '<b>Supersonique</b>&nbsp;: l\'avion dépasse ses fronts, qui s\'appuient sur un cône de demi-angle arcsin(1/Ma)&nbsp;≈&nbsp;00°. L\'observateur n\'entend rien avant le passage du cône, puis reçoit d\'un coup de nombreux fronts&nbsp;: c\'est le <b>bang</b>. Les fronts suivants arrivent dans l\'ordre inverse de leur émission.');
    D.slider(ctl, 'nombre de Mach Ma', 0, 2.5, 0.01, Ma, function (v) { return nf(v, 2); }, function (v) { Ma = v; texte(); });
    var bt = el('p', 'dyn-btns'); ctl.appendChild(bt);
    D.bouton(bt, '↺ Relancer l\'avion', function () { xa = -0.08; fronts = []; tPassage = t; });
    function texte() {
      var h;
      if (Ma < 0.02) h = '<b>Avion immobile</b>&nbsp;: les fronts sont des cercles concentriques, également espacés dans toutes les directions.';
      else if (Ma < 0.9) h = '<b>Subsonique</b>&nbsp;: les fronts se resserrent devant l\'avion et s\'écartent derrière lui. L\'observateur entend l\'avion arriver, avec un son plus aigu à l\'approche (fréquence multipliée par 1/(1&nbsp;−&nbsp;Ma)&nbsp;≈&nbsp;' + nf(1 / (1 - Ma), 2) + ') et plus grave quand il s\'éloigne (×&nbsp;' + nf(1 / (1 + Ma), 2) + ')&nbsp;: c\'est l\'effet Doppler.';
      else if (Ma < 1.05) h = '<b>Transsonique</b>&nbsp;: l\'avion avance aussi vite que ses propres fronts, qui s\'empilent devant lui en une onde de choc&nbsp;: c\'est le «&nbsp;mur du son&nbsp;».';
      else h = '<b>Supersonique</b>&nbsp;: l\'avion dépasse ses fronts, qui s\'appuient sur un cône de demi-angle arcsin(1/Ma)&nbsp;≈&nbsp;' + Math.round(Math.asin(1 / Ma) * 180 / Math.PI) + '°. L\'observateur n\'entend rien avant le passage du cône, puis reçoit d\'un coup de nombreux fronts&nbsp;: c\'est le <b>bang</b>. Les fronts suivants arrivent dans l\'ordre inverse de leur émission.';
      info.innerHTML = h;
    }
    var clk = horloge(), self = { surveille: host, visible: true, anime: true };
    self.pas = function () {
      var dt = clk(); t += dt;
      xa += Ma * C * dt;
      if (xa > 1.1) { xa = -0.1; tPassage = t; }
      tEmis += dt; while (tEmis >= EMET) { tEmis -= EMET; emettre(); }
      var oy = SOL * ASP - 0.025 * ASP;
      fronts.forEach(function (f) {
        if (!f.entendu && C * (t - f.t0) >= Math.hypot(f.x - OBS, f.y - oy)) { f.entendu = true; arrivees.push(t); }
      });
      fronts = fronts.filter(function (f) { return C * (t - f.t0) < 1.5; });
      arrivees = arrivees.filter(function (a) { return t - a < 4.2; }).sort(function (a, b) { return a - b; });
      if (Ma > 1 && fronts.length) {
        var mu = Math.asin(1 / Ma), fx = xa - 0.2 * Math.cos(mu), fy = YA + 0.2 * Math.sin(mu);
        etCone.voir(fx > 0.02 && fx < 0.72 && t - tPassage > 1); etCone.pose(fx + 0.02, fy / ASP, 's');
      } else etCone.voir(false);
      dessiner();
    };
    D.observer(S.wrap, function () { if (S.mesurer()) dessiner(); });
    texte(); dessiner(); D.enregistrer(self);
  }

  /* ================================================================ WEBER
     Robinet d'eau de diamètre 2 mm. We = ρU²D/γ.
     - Goutte-à-goutte (We < WEC) : la goutte grossit au débit Q = πa²U et se détache à la masse de Tate (corrigée).
     - Jet (We > WEC) : le jet accélère sous la pesanteur et s'amincit ; une perturbation de longueur d'onde optimale
       (ka ≈ 0,697) croît au taux de Rayleigh 0,343·√(γ/ρa³) ; le jet se rompt quand l'amplitude égale le rayon. */
  function Weber(host) {
    var RHO = 1000, GAM = 0.072, G = 9.81, A0 = 1e-3, DN = 2e-3, WEC = 3, RALENTI = 25, EPS0 = Math.exp(-5.2);
    var VUE_L = 0.05, ASP = 1.1, VUE_H = VUE_L * ASP, Y0 = 0.006;   // la buse se termine à Y0 sous le haut du cadre
    var We = 1, U, Q, mode, t = 0;
    var VT = 0.6 * 2 * Math.PI * A0 * GAM / (RHO * G);
    var S = cadre(host, ASP, 'Un robinet vu de côté. Selon la vitesse de sortie, l\'eau tombe goutte à goutte ou forme un jet qui se fragmente en gouttes.', 400);
    // profil du jet
    var NZ = 700, DZ = 0.1e-3, jv = new Float64Array(NZ), ja = new Float64Array(NZ), jtau = new Float64Array(NZ), jeps = new Float64Array(NZ), freq = 1, zb = 0, rd = 1e-3, vb = 1, taub = 0;
    function regler(w) {
      We = w; U = Math.sqrt(We * GAM / (RHO * DN)); Q = Math.PI * A0 * A0 * U; mode = We < WEC ? 'goutte' : 'jet';
      freq = U / (2 * Math.PI * A0 / 0.697);
      var Gc = 0, k; zb = 0;
      for (k = 0; k < NZ; k++) {
        var zz = k * DZ; jv[k] = Math.sqrt(U * U + 2 * G * zz); ja[k] = A0 * Math.sqrt(U / jv[k]); jtau[k] = (jv[k] - U) / G;
        if (k > 0) Gc += 0.343 * Math.sqrt(GAM / (RHO * Math.pow(ja[k], 3))) * DZ / jv[k];
        jeps[k] = EPS0 * Math.exp(Gc);
        if (!zb && jeps[k] >= 0.92) { zb = zz; vb = jv[k]; taub = jtau[k]; }
      }
      if (!zb) { zb = (NZ - 1) * DZ; vb = jv[NZ - 1]; taub = jtau[NZ - 1]; }
      rd = Math.pow(0.75 * A0 * A0 * U / freq, 1 / 3);
    }
    // goutte-à-goutte
    var Vp = 0, chutes = [];
    function rayonV(V) { return Math.pow(3 * V / (4 * Math.PI), 1 / 3); }
    function dessiner() {
      var g = S.ctx, W = S.W, H = S.H, k, sc = W / VUE_L, cx = W / 2;
      function Y(zz) { return (Y0 + zz) * sc; }
      g.clearRect(0, 0, W, H);
      g.fillStyle = '#FBFDFF'; g.fillRect(0, 0, W, H);
      var eau = '#3B82C4';
      g.fillStyle = eau; g.strokeStyle = '#1E5A8E'; g.lineWidth = 1;
      if (mode === 'jet') {
        // dernier pincement : un col (phase ≡ π) atteint zb ; le bout du jet descend ensuite jusqu'au pincement suivant
        var kp = Math.floor(freq * (t - taub) - 0.5), sp = t - taub - (kp + 0.5) / freq, lamb = vb / freq;
        var ztip = Math.max(zb, Math.min(zb + vb * sp + G * sp * sp / 2, zb + lamb) - lamb / 2 + 0.95 * rd), kb = Math.min(NZ - 1, Math.round(ztip / DZ)), gauche = [], droite = [];
        for (k = 0; k <= kb; k++) {
          var zz = k * DZ; if (Y(zz) > H + 10) break;
          // régime linéaire : ondulation sinusoïdale ; près de la rupture : perles reliées par un filet
          var ph = TAU * freq * (t - jtau[k]), ep = Math.min(jeps[k], 0.94), r = ja[k] * (1 + ep * Math.cos(ph));
          var w = clamp((ep - 0.45) / 0.49, 0, 1); w *= w;
          if (w > 0) {
            var dph = ph - TAU * Math.round(ph / TAU), psi0 = TAU * rd * freq / jv[k];
            var perle = Math.max(rd * Math.sqrt(Math.max(0, 1 - dph * dph / (psi0 * psi0))), 0.1 * ja[k]);
            r = (1 - w) * r + w * perle;
          }
          if (k === kb) r = Math.min(r, 0.1 * ja[k]);
          gauche.push([cx - r * sc, Y(zz)]); droite.push([cx + r * sc, Y(zz)]);
        }
        g.beginPath(); g.moveTo(gauche[0][0], gauche[0][1]);
        gauche.forEach(function (p) { g.lineTo(p[0], p[1]); });
        for (k = droite.length - 1; k >= 0; k--) g.lineTo(droite[k][0], droite[k][1]);
        g.closePath(); g.fill(); g.stroke();
        // gouttes déjà détachées : chacune naît au centre du dernier renflement, une demi-longueur d'onde sous zb
        for (var j = kp; j > kp - 400; j--) {
          var s = t - taub - (j + 0.5) / freq; if (s < 0) continue;
          var zc = zb + lamb / 2 + vb * s + G * s * s / 2; if (Y(zc) - rd * sc > H) break;
          var osc = 0.3 * Math.exp(-s / 0.03) * Math.cos(Math.sqrt(8 * GAM / (RHO * rd * rd * rd)) * s);
          g.beginPath(); g.ellipse(cx, Y(zc), rd * sc / (1 + osc), rd * sc * (1 + osc), 0, 0, TAU); g.fill(); g.stroke();
        }
      } else {
        var R = rayonV(Math.max(Vp, 1e-12)), mur = Vp / VT, col = 0.4 * R * Math.pow(mur, 3);
        var zc0 = col + R * 0.92;
        g.beginPath(); g.moveTo(cx - A0 * sc, Y(0));
        g.quadraticCurveTo(cx - A0 * sc * (1 - 0.6 * mur), Y(col * 0.7), cx - R * sc * 0.55, Y(zc0 - R * 0.8));
        g.lineTo(cx + R * sc * 0.55, Y(zc0 - R * 0.8));
        g.quadraticCurveTo(cx + A0 * sc * (1 - 0.6 * mur), Y(col * 0.7), cx + A0 * sc, Y(0));
        g.closePath(); g.fill();
        g.beginPath(); g.arc(cx, Y(zc0), R * sc, 0, TAU); g.fill(); g.stroke();
        chutes.forEach(function (c) {
          var osc = 0.25 * Math.exp(-c.s / 0.04) * Math.cos(Math.sqrt(8 * GAM / (RHO * c.r * c.r * c.r)) * c.s);
          g.beginPath(); g.ellipse(cx, Y(c.z), c.r * sc * (1 + osc), c.r * sc / (1 + osc), 0, 0, TAU); g.fill(); g.stroke();
        });
      }
      // robinet
      g.fillStyle = '#94A3B8'; g.strokeStyle = '#475569'; g.lineWidth = 1.2;
      g.beginPath(); g.rect(cx - 1.9 * A0 * sc, -2, 3.8 * A0 * sc, Y(0) + 2); g.fill(); g.stroke();
      // longueur de rupture
      if (mode === 'jet' && Y0 + zb < VUE_H - 0.003) {
        var xr = cx + 4.5 * A0 * sc;
        g.strokeStyle = '#970E53'; g.lineWidth = 1.2; g.beginPath();
        g.moveTo(xr - 4, Y(0)); g.lineTo(xr + 4, Y(0)); g.moveTo(xr, Y(0)); g.lineTo(xr, Y(zb)); g.moveTo(xr - 4, Y(zb)); g.lineTo(xr + 4, Y(zb)); g.stroke();
      }
    }
    var etRup = etiquette(S, 'longueur de rupture', '#970E53'), etRal = etiquette(S, 'ralenti ×' + RALENTI, '#64748B');
    etRal.pose(0.03, 0.04, 's'); etRal.e.style.fontSize = '0.85em';
    etRup.e.style.fontSize = '0.9em';
    var ctl = commandes(host), info = infos(host, '<b>Jet</b>&nbsp;: l\'inertie l\'emporte et l\'eau forme une colonne continue. Mais un cylindre liquide est instable (instabilité de Rayleigh-Plateau)&nbsp;: des renflements de longueur d\'onde ≈&nbsp;9 rayons grandissent jusqu\'à le couper en gouttes. Longueur de rupture&nbsp;: 0,0&nbsp;cm, soit 000&nbsp;diamètres&nbsp;; elle augmente avec We.<br>Robinet de 2&nbsp;mm de diamètre, vitesse de sortie 0,0&nbsp;cm/s.');
    curseurLog(ctl, 'nombre de Weber We', -1, 1.48, We, function (v) { regler(v); Vp = Math.min(Vp, 0.9 * VT); texte(); });
    function texte() {
      var h;
      if (mode === 'goutte') h = '<b>Goutte-à-goutte</b>&nbsp;: l\'eau sort trop lentement pour que son inertie l\'emporte sur la tension superficielle. La goutte grossit au bout du robinet jusqu\'à ce que son poids l\'arrache, environ ' + nombre(Q / VT) + ' fois par seconde.';
      else h = '<b>Jet</b>&nbsp;: l\'inertie l\'emporte et l\'eau forme une colonne continue. Mais un cylindre liquide est instable (instabilité de Rayleigh-Plateau)&nbsp;: des renflements de longueur d\'onde ≈&nbsp;9 rayons grandissent jusqu\'à le couper en gouttes. Longueur de rupture&nbsp;: ' + longueur(zb) + ', soit ' + Math.round(zb / DN) + '&nbsp;diamètres&nbsp;; elle augmente avec We.';
      info.innerHTML = h + '<br>Robinet de 2&nbsp;mm de diamètre, vitesse de sortie ' + vitesse(U) + '.';
    }
    var clk = horloge(), self = { surveille: host, visible: true, anime: true, n: 0 };
    self.pas = function () {
      var dt = clk() / RALENTI; t += dt;
      if (mode === 'goutte') {
        Vp += Q * dt;
        if (Vp >= VT) { var R = rayonV(Vp); chutes.push({ z: 0.4 * R + R * 0.92, v: U * 0.5, r: rayonV(0.93 * VT), s: 0 }); Vp = 0.07 * VT; }
      }
      chutes.forEach(function (c) { c.v += G * dt; c.z += c.v * dt; c.s += dt; });
      chutes = chutes.filter(function (c) { return c.z < VUE_H + 0.01; });
      var vis = mode === 'jet' && Y0 + zb < VUE_H - 0.003;
      etRup.voir(vis); if (vis) etRup.pose(0.5 + 6 * A0 / VUE_L, (Y0 + zb / 2) / VUE_H, 's');
      dessiner();
    };
    regler(We);
    D.observer(S.wrap, function () { if (S.mesurer()) dessiner(); });
    texte(); dessiner(); D.enregistrer(self);
  }

  /* ================================================================ BOND
     Goutte posée : équation de Young-Laplace axisymétrique, longueurs en unités de ℓc = √(γ/ρg).
     Abscisse curviligne s, rayon x, profondeur z sous le sommet, angle φ de la tangente :
     x' = cos φ, z' = sin φ, φ' = 2/b + z − sin φ / x  (b : rayon de courbure au sommet), jusqu'à φ = θ.
     Bo = (R/ℓc)², R rayon de la sphère de même volume ; b est ajusté par dichotomie pour obtenir ce volume. */
  function profilGoutte(b, theta) {
    var ds = Math.min(b, 1) / 120, x = ds, z = ds * ds / (2 * b), phi = ds / b, V = 0, pts = [[0, 0], [x, z]], n = 0;
    function d(x, z, phi) { return [Math.cos(phi), Math.sin(phi), 2 / b + z - (x > 1e-9 ? Math.sin(phi) / x : 1 / b)]; }
    while (phi < theta && n++ < 20000) {
      var k1 = d(x, z, phi), k2 = d(x + ds / 2 * k1[0], z + ds / 2 * k1[1], phi + ds / 2 * k1[2]), k3 = d(x + ds / 2 * k2[0], z + ds / 2 * k2[1], phi + ds / 2 * k2[2]), k4 = d(x + ds * k3[0], z + ds * k3[1], phi + ds * k3[2]);
      var nx = x + ds / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), nz = z + ds / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]), nphi = phi + ds / 6 * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]);
      if (nphi > theta) { var f = (theta - phi) / (nphi - phi); nx = x + f * (nx - x); nz = z + f * (nz - z); nphi = theta; }
      V += Math.PI * (x * x + nx * nx) / 2 * (nz - z);
      x = nx; z = nz; phi = nphi; pts.push([x, z]);
    }
    return { pts: pts, V: V, h: z, rmax: pts.reduce(function (m, p) { return Math.max(m, p[0]); }, 0) };
  }
  function goutteBond(Bo, theta) {
    var Vc = 4 / 3 * Math.PI * Math.pow(Bo, 1.5), lo = Math.log(1e-3), hi = Math.log(1e30), p = null, k;
    for (k = 0; k < 56; k++) { var m = (lo + hi) / 2; p = profilGoutte(Math.exp(m), theta); if (p.V < Vc) lo = m; else hi = m; }
    return p;
  }
  function Bond(host) {
    var Bo = 1, theta = 115 * Math.PI / 180, ASP = 0.5;
    var S = cadre(host, ASP, 'Une goutte posée sur une surface, vue de côté, avec en pointillés la forme qu\'elle aurait sans pesanteur.');
    var cible = null, courant = null, NP = 160, etBar = etiquette(S, '', '#475569'), sol = 0.8;
    function reechantillonner(p) {     // NP points du sommet au bord, paramétrés par l'abscisse curviligne
      var pts = p.pts, L = [0], k;
      for (k = 1; k < pts.length; k++) L.push(L[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
      var out = [], j = 0, tot = L[L.length - 1];
      for (k = 0; k < NP; k++) {
        var s = tot * k / (NP - 1); while (j < L.length - 2 && L[j + 1] < s) j++;
        var f = (s - L[j]) / Math.max(1e-12, L[j + 1] - L[j]); out.push([pts[j][0] + f * (pts[j + 1][0] - pts[j][0]), pts[j][1] + f * (pts[j + 1][1] - pts[j][1])]);
      }
      return out;
    }
    function calotte(V) {               // calotte sphérique de même volume et même angle de contact
      var a = Math.pow(3 * V / (Math.PI * Math.pow(1 - Math.cos(theta), 2) * (2 + Math.cos(theta))), 1 / 3), out = [], k;
      for (k = 0; k < NP; k++) { var ph = theta * k / (NP - 1); out.push([a * Math.sin(ph), a * (1 - Math.cos(ph))]); }
      return out;
    }
    function calculer() {
      var p = goutteBond(Bo, theta), g = reechantillonner(p), c = calotte(p.V);
      var lx = Math.max(g.reduce(function (m, q) { return Math.max(m, q[0]); }, 0), c.reduce(function (m, q) { return Math.max(m, q[0]); }, 0));
      var hz = Math.max(p.h, c[NP - 1][1]);
      var sc = Math.min(0.43 / lx, 0.68 * ASP / hz);       // unités de ℓc → fraction de la largeur
      cible = { g: g, c: c, sc: sc, h: p.h, hc: c[NP - 1][1], V: p.V, rb: p.rmax };
      if (!courant) courant = { g: g.map(function (q) { return [q[0] * sc, q[1] * sc]; }), c: c.map(function (q) { return [q[0] * sc, q[1] * sc]; }), sc: sc };
      self.anime = true; D.lancer(); texte();
    }
    function versCible(a) {
      var sc = cible.sc, k;
      for (k = 0; k < NP; k++) {
        courant.g[k][0] += a * (cible.g[k][0] * sc - courant.g[k][0]); courant.g[k][1] += a * (cible.g[k][1] * sc - courant.g[k][1]);
        courant.c[k][0] += a * (cible.c[k][0] * sc - courant.c[k][0]); courant.c[k][1] += a * (cible.c[k][1] * sc - courant.c[k][1]);
      }
      courant.sc += a * (sc - courant.sc);
      var e = 0; for (k = 0; k < NP; k += 10) e = Math.max(e, Math.abs(courant.g[k][1] - cible.g[k][1] * sc));
      return e;
    }
    function dessiner() {
      if (!courant) return;
      var g = S.ctx, W = S.W, H = S.H, k, ys = sol * H;
      g.clearRect(0, 0, W, H); g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, W, H);
      // support
      g.fillStyle = '#E5E7EB'; g.fillRect(0, ys, W, H - ys); g.strokeStyle = '#6B7280'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, ys); g.lineTo(W, ys); g.stroke();
      function contour(pts) {          // profil (sommet en haut) → contour fermé, symétrique
        var hz = pts[NP - 1][1]; g.beginPath();
        for (k = NP - 1; k >= 0; k--) g.lineTo(W / 2 - pts[k][0] * W, ys - (hz - pts[k][1]) * W);
        for (k = 1; k < NP; k++) g.lineTo(W / 2 + pts[k][0] * W, ys - (hz - pts[k][1]) * W);
      }
      contour(courant.g); g.closePath();
      var grad = g.createLinearGradient(0, ys - 0.6 * H, 0, ys); grad.addColorStop(0, '#9CC9EE'); grad.addColorStop(1, '#3B82C4');
      g.fillStyle = grad; g.fill(); g.strokeStyle = '#1E5A8E'; g.lineWidth = 1.4; g.stroke();
      contour(courant.c); g.setLineDash([5, 4]); g.strokeStyle = '#970E53'; g.lineWidth = 1.3; g.stroke(); g.setLineDash([]);
      // barre d'échelle : ℓc × 10^k
      var lc = courant.sc * W, kk = 0;
      while (lc * Math.pow(10, kk) > 0.45 * W) kk--;
      while (lc * Math.pow(10, kk) < 0.08 * W) kk++;
      var lb = lc * Math.pow(10, kk), xb = 0.06 * W, yb = ys + 0.55 * (H - ys);
      g.strokeStyle = '#334155'; g.lineWidth = 2; g.beginPath(); g.moveTo(xb, yb); g.lineTo(xb + lb, yb); g.moveTo(xb, yb - 4); g.lineTo(xb, yb + 4); g.moveTo(xb + lb, yb - 4); g.lineTo(xb + lb, yb + 4); g.stroke();
      var nom = kk === 0 ? '<i>ℓ</i><sub>c</sub>' : kk > 0 ? Math.pow(10, kk) + '&nbsp;<i>ℓ</i><sub>c</sub>' : '<i>ℓ</i><sub>c</sub>/' + Math.pow(10, -kk);
      etBar.texte(nom); etBar.pose((xb + lb) / W + 0.015, yb / H, 's');
    }
    var ctl = commandes(host);
    curseurLog(ctl, 'nombre de Bond Bo', -2, 2, Bo, function (v) { Bo = v; calculer(); });
    var bt = el('p', 'dyn-btns'), boutons = []; ctl.appendChild(bt);
    [['verre', 40], ['plastique', 90], ['téflon', 115], ['feuille de lotus', 160]].forEach(function (c) {
      var b = D.bouton(bt, c[0] + ' (' + c[1] + '°)', function () { theta = c[1] * Math.PI / 180; boutons.forEach(function (x) { x.style.fontWeight = ''; x.setAttribute('aria-pressed', 'false'); }); b.style.fontWeight = 'bold'; b.setAttribute('aria-pressed', 'true'); calculer(); });
      b.setAttribute('aria-pressed', c[1] === 115 ? 'true' : 'false'); if (c[1] === 115) b.style.fontWeight = 'bold';
      boutons.push(b);
    });
    var info = infos(host, '<b>La pesanteur domine</b>&nbsp;: la goutte s\'étale en une flaque au sommet plat. Son épaisseur ne dépend plus du volume et tend vers 2&nbsp;<i>ℓ</i><sub>c</sub>&nbsp;sin(<i>θ</i>/2)&nbsp;≈&nbsp;0,00&nbsp;<i>ℓ</i><sub>c</sub>.<br>Hauteur&nbsp;: 0,00&nbsp;<i>ℓ</i><sub>c</sub>, contre 00,00&nbsp;<i>ℓ</i><sub>c</sub> sans pesanteur (rapport 0,00). Pour de l\'eau (<i>ℓ</i><sub>c</sub>&nbsp;≈&nbsp;2,7&nbsp;mm)&nbsp;: goutte de 000&nbsp;mL, large de 00,0&nbsp;cm.');
    function texte() {
      var R = Math.sqrt(Bo) * 2.7, vol = 4 / 3 * Math.PI * R * R * R, h;
      if (Bo < 0.1) h = '<b>La tension superficielle domine</b>&nbsp;: la goutte est une calotte de sphère, presque confondue avec la forme sans pesanteur (en pointillés).';
      else if (Bo < 5) h = '<b>Régime intermédiaire</b>&nbsp;: la pesanteur commence à aplatir la goutte, qui reste bombée.';
      else h = '<b>La pesanteur domine</b>&nbsp;: la goutte s\'étale en une flaque au sommet plat. Son épaisseur ne dépend plus du volume et tend vers 2&nbsp;<i>ℓ</i><sub>c</sub>&nbsp;sin(<i>θ</i>/2)&nbsp;≈&nbsp;' + nf(2 * Math.sin(theta / 2), 2) + '&nbsp;<i>ℓ</i><sub>c</sub>.';
      var volT = vol < 1 ? nombre(vol) + '&nbsp;mm³' : vol < 1000 ? nombre(vol) + '&nbsp;µL' : nombre(vol / 1000) + '&nbsp;mL';
      info.innerHTML = h + '<br>Hauteur&nbsp;: ' + nf(cible.h, 2) + '&nbsp;<i>ℓ</i><sub>c</sub>, contre ' + nf(cible.hc, 2) + '&nbsp;<i>ℓ</i><sub>c</sub> sans pesanteur (rapport ' + nf(cible.h / cible.hc, 2) + '). Pour de l\'eau (<i>ℓ</i><sub>c</sub>&nbsp;≈&nbsp;2,7&nbsp;mm)&nbsp;: goutte de ' + volT + ', large de ' + longueur(2 * cible.rb * 2.7e-3) + '.';
    }
    var self = { surveille: host, visible: true, anime: true };
    self.pas = function () { if (!cible) return; var e = versCible(0.16); dessiner(); if (e < 1e-4) self.anime = false; };
    D.observer(S.wrap, function () { if (S.mesurer()) dessiner(); });
    calculer(); dessiner(); D.enregistrer(self);
  }

  /* ================================================================ PÉCLET
     Goutte de lait dans une tasse en rotation différentielle Ω(r) = Ω0 (1 − r²) (rayon de la tasse = 1).
     Coordonnées polaires, décomposition de Fourier en θ : l'advection est exacte (déphasage e^{−imΩ(r)dt}),
     la diffusion est implicite en r pour chaque mode m. Pe = U R / D avec U = max r Ω(r). */
  function fft(re, im, inv) {
    var n = re.length, i, j, k, l;
    for (i = 1, j = 0; i < n; i++) { var bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { var t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (l = 2; l <= n; l <<= 1) {
      var a = (inv ? 2 : -2) * Math.PI / l, wr = Math.cos(a), wi = Math.sin(a);
      for (i = 0; i < n; i += l) {
        var cr = 1, ci = 0;
        for (k = 0; k < l / 2; k++) {
          var ur = re[i + k], ui = im[i + k], vr = re[i + k + l / 2] * cr - im[i + k + l / 2] * ci, vi = re[i + k + l / 2] * ci + im[i + k + l / 2] * cr;
          re[i + k] = ur + vr; im[i + k] = ui + vi; re[i + k + l / 2] = ur - vr; im[i + k + l / 2] = ui - vi;
          var nr = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = nr;
        }
      }
    }
    if (inv) for (i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
  }
  function Peclet(host) {
    var NR = 128, NT = 256, M = NT / 2 + 1, dr = 1 / NR, OM0 = TAU, UMAX = OM0 * 2 / (3 * Math.sqrt(3)), DT = 1 / 90, TFIN = 10;
    var Pe = 300, t = 0;
    var S = cadre(host, 1, 'Une tasse de café vue de dessus, que l\'on fait tourner ; une goutte de lait y est versée et se déforme.', 380);
    var cr = [], ci = [], j, m;
    for (j = 0; j < NR; j++) { cr.push(new Float64Array(M)); ci.push(new Float64Array(M)); }
    var rj = new Float64Array(NR); for (j = 0; j < NR; j++) rj[j] = (j + 0.5) * dr;
    var rotC = [], rotS = [];
    for (j = 0; j < NR; j++) {
      var c = new Float64Array(M), s = new Float64Array(M), om = OM0 * (1 - rj[j] * rj[j]);
      for (m = 0; m < M; m++) { c[m] = Math.cos(m * om * DT); s[m] = -Math.sin(m * om * DT); }
      rotC.push(c); rotS.push(s);
    }
    // facteurs de Thomas pour (I − dt·D·L_m)
    var lo = [], di = [], up = [], cp = [], den = [];
    function preparer() {
      var Dm = UMAX / Pe;
      lo = []; di = []; up = []; cp = []; den = [];
      for (m = 0; m < M; m++) {
        var a = new Float64Array(NR), b = new Float64Array(NR), c = new Float64Array(NR), cpp = new Float64Array(NR), dd = new Float64Array(NR);
        for (j = 0; j < NR; j++) {
          var rm = j === 0 ? 0 : j * dr, rp = j === NR - 1 ? 0 : (j + 1) * dr, k0 = DT * Dm / (rj[j] * dr * dr);
          a[j] = -k0 * rm; c[j] = -k0 * rp; b[j] = 1 + k0 * (rm + rp) + DT * Dm * m * m / (rj[j] * rj[j]);
        }
        cpp[0] = c[0] / b[0]; dd[0] = b[0];
        for (j = 1; j < NR; j++) { dd[j] = b[j] - a[j] * cpp[j - 1]; cpp[j] = c[j] / dd[j]; }
        lo.push(a); cp.push(cpp); den.push(dd);
      }
    }
    var bufR = new Float64Array(NT), bufI = new Float64Array(NT), champ = [];
    for (j = 0; j < NR; j++) champ.push(new Float32Array(NT));
    function verser() {
      t = 0;
      for (j = 0; j < NR; j++) {
        for (var k = 0; k < NT; k++) {
          var th = TAU * k / NT, x = rj[j] * Math.cos(th) - 0.5, y = rj[j] * Math.sin(th);
          bufR[k] = Math.exp(-(x * x + y * y) / (2 * 0.09 * 0.09)); bufI[k] = 0;
        }
        fft(bufR, bufI, false);
        for (m = 0; m < M; m++) { cr[j][m] = bufR[m]; ci[j][m] = bufI[m]; }
      }
    }
    var colR = new Float64Array(NR), colI = new Float64Array(NR);
    function avancer() {
      for (j = 0; j < NR; j++) {
        var c = rotC[j], s = rotS[j], R = cr[j], I = ci[j];
        for (m = 1; m < M; m++) { var a = R[m] * c[m] - I[m] * s[m]; I[m] = R[m] * s[m] + I[m] * c[m]; R[m] = a; }
      }
      for (m = 0; m < M; m++) {
        var a2 = lo[m], cpp = cp[m], dd = den[m];
        colR[0] = cr[0][m] / dd[0]; colI[0] = ci[0][m] / dd[0];
        for (j = 1; j < NR; j++) { colR[j] = (cr[j][m] - a2[j] * colR[j - 1]) / dd[j]; colI[j] = (ci[j][m] - a2[j] * colI[j - 1]) / dd[j]; }
        for (j = NR - 2; j >= 0; j--) { colR[j] -= cpp[j] * colR[j + 1]; colI[j] -= cpp[j] * colI[j + 1]; }
        for (j = 0; j < NR; j++) { cr[j][m] = colR[j]; ci[j][m] = colI[j]; }
      }
      t += DT;
    }
    function reconstruire() {
      for (j = 0; j < NR; j++) {
        for (m = 0; m < M; m++) { bufR[m] = cr[j][m]; bufI[m] = ci[j][m]; }
        for (m = M; m < NT; m++) { bufR[m] = cr[j][NT - m]; bufI[m] = -ci[j][NT - m]; }
        fft(bufR, bufI, true);
        for (var k = 0; k < NT; k++) champ[j][k] = bufR[k];
      }
    }
    var P = 200, img = document.createElement('canvas'); img.width = img.height = P;
    var ictx = img.getContext('2d'), idata = ictx.createImageData(P, P), pix = idata.data, CAFE = [92, 56, 32], LAIT = [246, 236, 220];
    var carte = [];   // pour chaque pixel : indice de rayon, fraction, indice d'angle, fraction (−1 hors de la tasse)
    (function () {
      for (var py = 0; py < P; py++) for (var px = 0; px < P; px++) {
        var x = (px + 0.5) / P * 2 - 1, y = 1 - (py + 0.5) / P * 2, r = Math.hypot(x, y);
        if (r > 1) { carte.push(-1, 0, 0, 0); continue; }
        var fr = clamp(r / dr - 0.5, 0, NR - 1.001), th = Math.atan2(y, x); if (th < 0) th += TAU;
        var ft = th / TAU * NT;
        carte.push(Math.floor(fr), fr - Math.floor(fr), Math.floor(ft) % NT, ft - Math.floor(ft));
      }
    })();
    function dessiner() {
      reconstruire();
      var q, o = 0;
      for (q = 0; q < P * P; q++, o += 4) {
        var j0 = carte[4 * q];
        if (j0 < 0) { pix[o + 3] = 0; continue; }
        var fr = carte[4 * q + 1], k0 = carte[4 * q + 2], ft = carte[4 * q + 3], k1 = (k0 + 1) % NT, j1 = Math.min(NR - 1, j0 + 1);
        var v = (champ[j0][k0] * (1 - ft) + champ[j0][k1] * ft) * (1 - fr) + (champ[j1][k0] * (1 - ft) + champ[j1][k1] * ft) * fr;
        var a = 1 - Math.exp(-Math.max(0, v) / 0.12);
        pix[o] = CAFE[0] + (LAIT[0] - CAFE[0]) * a; pix[o + 1] = CAFE[1] + (LAIT[1] - CAFE[1]) * a; pix[o + 2] = CAFE[2] + (LAIT[2] - CAFE[2]) * a; pix[o + 3] = 255;
      }
      ictx.putImageData(idata, 0, 0);
      var g = S.ctx, W = S.W, H = S.H, R = 0.42 * W;
      g.clearRect(0, 0, W, H);
      g.fillStyle = '#F1F5F9'; g.beginPath(); g.arc(W / 2, H / 2, R + 0.05 * W, 0, TAU); g.fill();
      g.strokeStyle = '#CBD5E1'; g.lineWidth = 2; g.stroke();
      g.imageSmoothingEnabled = true; g.drawImage(img, W / 2 - R, H / 2 - R, 2 * R, 2 * R);
      g.strokeStyle = '#94A3B8'; g.lineWidth = 1.5; g.beginPath(); g.arc(W / 2, H / 2, R, 0, TAU); g.stroke();
      // sens de rotation
      g.strokeStyle = '#475569'; g.fillStyle = '#475569'; g.lineWidth = 1.5;
      var ra = R + 0.025 * W; g.beginPath(); g.arc(W / 2, H / 2, ra, -0.95, -0.35); g.stroke();
      var ax = W / 2 + ra * Math.cos(-0.95), ay = H / 2 + ra * Math.sin(-0.95);
      g.beginPath(); g.moveTo(ax - 1, ay - 6); g.lineTo(ax - 6, ay + 3); g.lineTo(ax + 4, ay + 3); g.closePath(); g.fill();
    }
    var etT = etiquette(S, '', '#475569'); etT.pose(0.03, 0.05, 's'); etT.e.style.fontSize = '0.9em';
    var ctl = commandes(host), info = infos(host, '<b>L\'advection domine</b>&nbsp;: le cisaillement étire la goutte en une spirale de filaments de plus en plus fins. La diffusion n\'agit qu\'à l\'échelle de ces filaments, très efficacement puisqu\'ils sont minces&nbsp;: c\'est tout l\'intérêt de remuer.');
    curseurLog(ctl, 'nombre de Péclet Pe', 0, 5, Pe, function (v) { Pe = v; preparer(); verser(); texte(); });
    var bt = el('p', 'dyn-btns'); ctl.appendChild(bt);
    D.bouton(bt, '↺ Nouvelle goutte de lait', function () { verser(); });
    function texte() {
      var h;
      if (Pe < 3) h = '<b>La diffusion domine</b>&nbsp;: la goutte s\'étale en une tache floue avant d\'avoir fait un tour. Agiter ne sert presque à rien.';
      else if (Pe < 100) h = '<b>Régime intermédiaire</b>&nbsp;: la goutte s\'étire en arc, mais la diffusion efface les détails à mesure qu\'ils se forment.';
      else h = '<b>L\'advection domine</b>&nbsp;: le cisaillement étire la goutte en une spirale de filaments de plus en plus fins. La diffusion n\'agit qu\'à l\'échelle de ces filaments, très efficacement puisqu\'ils sont minces&nbsp;: c\'est tout l\'intérêt de remuer.';
      info.innerHTML = h;
    }
    var self = { surveille: host, visible: true, anime: true };
    self.pas = function () {
      avancer(); if (t > (Pe < 10 ? 3 : Pe < 300 ? 6 : TFIN)) verser();
      etT.texte('<i>t</i>&nbsp;=&nbsp;' + nf(t, 1) + '&nbsp;tour' + (t >= 2 ? 's' : ''));
      dessiner();
    };
    D.observer(S.wrap, function () { if (S.mesurer()) dessiner(); });
    preparer(); verser(); texte(); dessiner(); D.enregistrer(self);
  }

  /* ================================================================ RAYLEIGH
     Convection de Rayleigh-Bénard : Boltzmann sur réseau D2Q9 (écoulement, approximation de Boussinesq, force par
     décalage de vitesse) et D2Q5 (température). Parois rigides en bas (chaude, θ = 1) et en haut (froide, θ = 0),
     périodique sur les côtés. Pr = 0,71 (air). Vitesse de flottabilité √(gβΔT H) = 0,1 en unités du réseau. */
  function Rayleigh(host) {
    var NX = 120, NY = 40, N = NX * NY, UB = 0.15, PR = 0.71, PAS = 32, Ra = 1e4, BORD = 2.5;
    var S = cadre(host, (NY + 2 * BORD) / NX, 'Une couche de fluide vue en coupe, chauffée par le bas et refroidie par le haut. Les couleurs indiquent la température ; des particules suivent le mouvement du fluide.');
    var F = [], G = [], T = [], T2 = [], k;
    for (k = 0; k < 9; k++) { F.push(new Float32Array(N).fill(k === 0 ? 4 / 9 : k < 5 ? 1 / 9 : 1 / 36)); G.push(new Float32Array(N)); }
    for (k = 0; k < 5; k++) { T.push(new Float32Array(N)); T2.push(new Float32Array(N)); }
    var ux = new Float32Array(N), uy = new Float32Array(N), th = new Float32Array(N), om, omT, gb = UB * UB / NY, ka;
    function initT() { for (var y = 0; y < NY; y++) for (var x = 0; x < NX; x++) { var i = y * NX + x, v = 1 - (y + 0.5) / NY + 0.02 * (Math.random() - 0.5); th[i] = v; T[0][i] = v / 3; for (var q = 1; q < 5; q++) T[q][i] = v / 6; } }
    function regler(r) { Ra = r; var nu = UB * NY * Math.sqrt(PR / Ra); ka = nu / PR; om = 1 / (3 * nu + 0.5); omT = 1 / (3 * ka + 0.5); }
    function pas() {
      var f0 = F[0], f1 = F[1], f2 = F[2], f3 = F[3], f4 = F[4], f5 = F[5], f6 = F[6], f7 = F[7], f8 = F[8];
      var g0 = G[0], g1 = G[1], g2 = G[2], g3 = G[3], g4 = G[4], g5 = G[5], g6 = G[6], g7 = G[7], g8 = G[8];
      var t0 = T[0], t1 = T[1], t2 = T[2], t3 = T[3], t4 = T[4], s0 = T2[0], s1 = T2[1], s2 = T2[2], s3 = T2[3], s4 = T2[4];
      var o1 = 1 - om, p1 = 1 - omT;
      for (var y = 0; y < NY; y++) {
        var bas = y === 0, haut = y === NY - 1, r0 = y * NX, rs = (y - 1) * NX, rn = (y + 1) * NX;
        for (var x = 0; x < NX; x++) {
          var i = r0 + x, xw = x === 0 ? NX - 1 : x - 1, xe = x === NX - 1 ? 0 : x + 1;
          var a0 = f0[i], a1 = f1[r0 + xw], a3 = f3[r0 + xe];
          var a2 = bas ? f4[i] : f2[rs + x], a5 = bas ? f7[i] : f5[rs + xw], a6 = bas ? f8[i] : f6[rs + xe];
          var a4 = haut ? f2[i] : f4[rn + x], a7 = haut ? f5[i] : f7[rn + xe], a8 = haut ? f6[i] : f8[rn + xw];
          var b0 = t0[i], b1 = t1[r0 + xw], b3 = t3[r0 + xe];
          var b2 = bas ? 1 / 3 - t4[i] : t2[rs + x], b4 = haut ? -t2[i] : t4[rn + x];
          var tt = b0 + b1 + b2 + b3 + b4, r = a0 + a1 + a2 + a3 + a4 + a5 + a6 + a7 + a8, Fy = gb * (tt - 0.5) * r;
          var u = (a1 + a5 + a8 - a3 - a6 - a7) / r, v = (a2 + a5 + a6 - a4 - a7 - a8 + 0.5 * Fy) / r;
          ux[i] = u; uy[i] = v; th[i] = tt;
          var ve = v + Fy / (om * r) - 0.5 * Fy / r;
          var uu = 1.5 * (u * u + ve * ve), w0 = r * 4 / 9 * om, w1 = r / 9 * om, w2 = r / 36 * om, e;
          g0[i] = o1 * a0 + w0 * (1 - uu);
          g1[i] = o1 * a1 + w1 * (1 + 3 * u + 4.5 * u * u - uu);
          g3[i] = o1 * a3 + w1 * (1 - 3 * u + 4.5 * u * u - uu);
          g2[i] = o1 * a2 + w1 * (1 + 3 * ve + 4.5 * ve * ve - uu);
          g4[i] = o1 * a4 + w1 * (1 - 3 * ve + 4.5 * ve * ve - uu);
          e = u + ve;
          g5[i] = o1 * a5 + w2 * (1 + 3 * e + 4.5 * e * e - uu);
          g7[i] = o1 * a7 + w2 * (1 - 3 * e + 4.5 * e * e - uu);
          e = ve - u;
          g6[i] = o1 * a6 + w2 * (1 + 3 * e + 4.5 * e * e - uu);
          g8[i] = o1 * a8 + w2 * (1 - 3 * e + 4.5 * e * e - uu);
          var qq = tt * omT;
          s0[i] = p1 * b0 + qq / 3;
          s1[i] = p1 * b1 + qq / 6 * (1 + 3 * u); s3[i] = p1 * b3 + qq / 6 * (1 - 3 * u);
          s2[i] = p1 * b2 + qq / 6 * (1 + 3 * v); s4[i] = p1 * b4 + qq / 6 * (1 - 3 * v);
        }
      }
      var t = F; F = G; G = t; t = T; T = T2; T2 = t;
    }
    function bruit() { for (var q = 0; q < 20; q++) { var i = (Math.random() * N) | 0; T[0][i] += 1e-3 * (Math.random() - 0.5); } }
    var NPART = 160, ppx = new Float32Array(NPART), ppy = new Float32Array(NPART);
    for (k = 0; k < NPART; k++) { ppx[k] = Math.random() * NX; ppy[k] = 1 + Math.random() * (NY - 2); }
    function particules(n) {
      for (var k = 0; k < NPART; k++) {
        var x0 = Math.floor(ppx[k]), y0 = clamp(Math.floor(ppy[k] - 0.5), 0, NY - 2), fx = ppx[k] - x0, fy = clamp(ppy[k] - 0.5 - y0, 0, 1), x1 = (x0 + 1) % NX;
        var a = y0 * NX + x0, b = y0 * NX + x1, c = a + NX, d = b + NX;
        var u = (ux[a] * (1 - fx) + ux[b] * fx) * (1 - fy) + (ux[c] * (1 - fx) + ux[d] * fx) * fy, v = (uy[a] * (1 - fx) + uy[b] * fx) * (1 - fy) + (uy[c] * (1 - fx) + uy[d] * fx) * fy;
        ppx[k] = ((ppx[k] + u * n) % NX + NX) % NX; ppy[k] = clamp(ppy[k] + v * n, 0.6, NY - 0.6);
      }
      // les particules finissent par s'accumuler près des parois, où le fluide est lent : on en replace quelques-unes au hasard
      for (k = 0; k < 2; k++) { var m = (Math.random() * NPART) | 0; ppx[m] = Math.random() * NX; ppy[m] = 1 + Math.random() * (NY - 2); }
    }
    var img = document.createElement('canvas'); img.width = NX; img.height = NY;
    var ictx = img.getContext('2d'), idata = ictx.createImageData(NX, NY), pix = idata.data;
    var FROID = [43, 108, 176], MILIEU = [247, 247, 247], CHAUD = [197, 48, 48];
    function couleur(v) { return v < 0.5 ? melange(FROID, MILIEU, v * 2) : melange(MILIEU, CHAUD, v * 2 - 1); }
    function dessiner() {
      for (var y = 0; y < NY; y++) for (var x = 0; x < NX; x++) {
        var c = couleur(clamp(th[y * NX + x], 0, 1)), o = 4 * ((NY - 1 - y) * NX + x);
        pix[o] = c[0]; pix[o + 1] = c[1]; pix[o + 2] = c[2]; pix[o + 3] = 255;
      }
      ictx.putImageData(idata, 0, 0);
      var g = S.ctx, W = S.W, H = S.H, sy = H / (NY + 2 * BORD), sx = W / NX;
      g.clearRect(0, 0, W, H);
      g.imageSmoothingEnabled = true; g.drawImage(img, 0, BORD * sy, W, NY * sy);
      g.fillStyle = rgb(FROID); g.fillRect(0, 0, W, BORD * sy);
      g.fillStyle = rgb(CHAUD); g.fillRect(0, H - BORD * sy, W, BORD * sy);
      g.fillStyle = 'rgba(17,24,39,.75)'; var rp = Math.max(2, W / 260);
      for (var k = 0; k < NPART; k++) { g.beginPath(); g.arc(ppx[k] * sx, H - (BORD + ppy[k]) * sy, rp / 2, 0, TAU); g.fill(); }
    }
    var ctl = commandes(host), info = infos(host, ['<b>Rouleaux de convection</b>&nbsp;: le fluide chaud monte, le froid descend, en rouleaux réguliers et stationnaires, à peu près aussi larges que la couche est épaisse. Près du seuil Ra&nbsp;≈&nbsp;1&nbsp;708, ils mettent longtemps à s\'installer.<br>Nombre de Nusselt (flux de chaleur divisé par celui de la conduction seule)&nbsp;: <b>0,00</b>.', '<b>Panaches instationnaires</b>&nbsp;: les couches chaude et froide collées aux plaques deviennent minces et lâchent des panaches qui montent et descendent irrégulièrement. À des Ra encore plus grands, la convection devient turbulente.<br>Nombre de Nusselt (flux de chaleur divisé par celui de la conduction seule)&nbsp;: <b>0,00</b>.']), nuLisse = 1;
    curseurLog(ctl, 'nombre de Rayleigh Ra', 2.5, 6, Ra, function (v) { regler(v); texte(); });
    var bt = el('p', 'dyn-btns'); ctl.appendChild(bt);
    D.bouton(bt, '↺ Fluide au repos', function () { for (var i = 0; i < N; i++) { F[0][i] = 4 / 9; for (var q = 1; q < 9; q++) F[q][i] = q < 5 ? 1 / 9 : 1 / 36; ux[i] = uy[i] = 0; } initT(); });
    function nusselt() { var s = 0; for (var i = 0; i < N; i++) s += uy[i] * th[i]; return 1 + s / N / (ka / NY); }
    function texte() {
      var h;
      if (Ra < 1708) h = '<b>Conduction</b>&nbsp;: le fluide reste immobile. Toute ébauche de mouvement est amortie par la viscosité et la diffusion thermique avant d\'avoir pu s\'amplifier&nbsp;; la température décroît régulièrement de bas en haut.';
      else if (Ra < 2e5) h = '<b>Rouleaux de convection</b>&nbsp;: le fluide chaud monte, le froid descend, en rouleaux réguliers et stationnaires, à peu près aussi larges que la couche est épaisse. Près du seuil Ra&nbsp;≈&nbsp;1&nbsp;708, ils mettent longtemps à s\'installer.';
      else h = '<b>Panaches instationnaires</b>&nbsp;: les couches chaude et froide collées aux plaques deviennent minces et lâchent des panaches qui montent et descendent irrégulièrement. À des Ra encore plus grands, la convection devient turbulente.';
      info.innerHTML = h + '<br>Nombre de Nusselt (flux de chaleur divisé par celui de la conduction seule)&nbsp;: <b>' + nf(Math.max(1, nuLisse), 2) + '</b>.';
    }
    var self = { surveille: host, visible: true, anime: true, n: 0 };
    self.pas = function () {
      for (var s = 0; s < PAS; s++) pas();
      bruit(); particules(PAS);
      nuLisse += 0.05 * (nusselt() - nuLisse);
      dessiner();
      if (++self.n % 15 === 0) texte();
    };
    D.observer(S.wrap, function () { if (S.mesurer()) dessiner(); });
    initT(); regler(Ra); texte(); dessiner(); D.enregistrer(self);
  }

  /* ================================================================ STROUHAL
     Aile mince qui bat de haut en bas (pilonnement y = A sin ωt) dans un courant U. Calcul dans le référentiel de l'aile :
     l'aile est fixe, le fluide lointain a la vitesse (U, −ẏ) et subit la force d'inertie uniforme −ÿ (Boltzmann sur réseau
     D2Q9, force par décalage de vitesse). Affichage dans le référentiel du courant (l'aile monte et descend).
     St = f·(2A)/U, Re = U·corde/ν = 150. */
  function Strouhal(host) {
    var NX = 240, NY = 104, N = NX * NY, U = 0.05, CORDE = 24, EP = 2.2, X0 = 50, AMP = 6, RE = 150, PAS = 8, Y0 = NY / 2;
    var St = 0.3, w = 1, t = 0, tReglage = 0;
    var S = cadre(host, NY / NX, 'Une aile mince vue en coupe, qui bat de haut en bas dans un courant venant de la gauche. Des traceurs dessinent le sillage ; à droite, le profil de la vitesse moyenne derrière l\'aile.');
    var F = [], G = [], k;
    for (k = 0; k < 9; k++) { F.push(new Float32Array(N)); G.push(new Float32Array(N)); }
    var solide = new Uint8Array(N), ux = new Float32Array(N), uy = new Float32Array(N), om = 1 / (3 * U * CORDE / RE + 0.5);
    var EX = [0, 1, 0, -1, 0, 1, -1, -1, 1], EY = [0, 0, 1, 0, -1, 1, 1, -1, -1], WK = [4 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 36, 1 / 36, 1 / 36, 1 / 36];
    for (var y = 0; y < NY; y++) for (var x = 0; x < NX; x++) { var ddx = (x + 0.5 - X0) / (CORDE / 2), ddy = (y + 0.5 - Y0) / EP; if (ddx * ddx + ddy * ddy < 1) solide[y * NX + x] = 1; }
    function eq(T, i, u, v) { var uu = 1.5 * (u * u + v * v); for (var q = 0; q < 9; q++) { var e = EX[q] * u + EY[q] * v; T[q][i] = WK[q] * (1 + 3 * e + 4.5 * e * e - uu); } }
    for (var i0 = 0; i0 < N; i0++) { eq(F, i0, solide[i0] ? 0 : U, 0); ux[i0] = solide[i0] ? 0 : U; }
    var xs = X0 + 3 * CORDE, moy = new Float64Array(NY).fill(U);
    function regler(s) { var ph = w * t; St = s; w = TAU * St * U / (2 * AMP); t = ph / w; tReglage = t; }
    regler(St);
    function pas() {
      var vy = -AMP * w * Math.cos(w * t), ay = AMP * w * w * Math.sin(w * t);
      var f0 = F[0], f1 = F[1], f2 = F[2], f3 = F[3], f4 = F[4], f5 = F[5], f6 = F[6], f7 = F[7], f8 = F[8];
      var g0 = G[0], g1 = G[1], g2 = G[2], g3 = G[3], g4 = G[4], g5 = G[5], g6 = G[6], g7 = G[7], g8 = G[8], o1 = 1 - om, sh = ay / om - 0.5 * ay;
      for (var y = 0; y < NY; y++) {
        var r0 = y * NX, rn = (y === NY - 1 ? 0 : y + 1) * NX, rs = (y === 0 ? NY - 1 : y - 1) * NX;
        for (var x = 1; x < NX - 1; x++) {
          var i = r0 + x;
          if (solide[i]) continue;
          var iw = i - 1, ie = i + 1, is = rs + x, inn = rn + x, isw = is - 1, ise = is + 1, inw = inn - 1, ine = inn + 1;
          var a0 = f0[i];
          var a1 = solide[iw] ? f3[i] : f1[iw], a3 = solide[ie] ? f1[i] : f3[ie];
          var a2 = solide[is] ? f4[i] : f2[is], a4 = solide[inn] ? f2[i] : f4[inn];
          var a5 = solide[isw] ? f7[i] : f5[isw], a7 = solide[ine] ? f5[i] : f7[ine];
          var a6 = solide[ise] ? f8[i] : f6[ise], a8 = solide[inw] ? f6[i] : f8[inw];
          var r = a0 + a1 + a2 + a3 + a4 + a5 + a6 + a7 + a8;
          var u = (a1 + a5 + a8 - a3 - a6 - a7) / r, v = (a2 + a5 + a6 - a4 - a7 - a8) / r + 0.5 * ay;
          ux[i] = u; uy[i] = v;
          var ve = v + sh, uu = 1.5 * (u * u + ve * ve), w0 = r * 4 / 9 * om, w1 = r / 9 * om, w2 = r / 36 * om, e;
          g0[i] = o1 * a0 + w0 * (1 - uu);
          g1[i] = o1 * a1 + w1 * (1 + 3 * u + 4.5 * u * u - uu);
          g3[i] = o1 * a3 + w1 * (1 - 3 * u + 4.5 * u * u - uu);
          g2[i] = o1 * a2 + w1 * (1 + 3 * ve + 4.5 * ve * ve - uu);
          g4[i] = o1 * a4 + w1 * (1 - 3 * ve + 4.5 * ve * ve - uu);
          e = u + ve;
          g5[i] = o1 * a5 + w2 * (1 + 3 * e + 4.5 * e * e - uu);
          g7[i] = o1 * a7 + w2 * (1 - 3 * e + 4.5 * e * e - uu);
          e = ve - u;
          g6[i] = o1 * a6 + w2 * (1 + 3 * e + 4.5 * e * e - uu);
          g8[i] = o1 * a8 + w2 * (1 - 3 * e + 4.5 * e * e - uu);
        }
        var il = r0, ir = r0 + NX - 1;
        eq(G, il, U, vy); ux[il] = U; uy[il] = vy;
        for (var q = 0; q < 9; q++) G[q][ir] = G[q][ir - 1];
        ux[ir] = ux[ir - 1]; uy[ir] = uy[ir - 1];
      }
      var tmp = F; F = G; G = tmp;
      t++;
      var al = Math.min(0.02, 1 / (1.5 * TAU / w));
      for (var yy = 0; yy < NY; yy++) moy[yy] += al * (ux[yy * NX + xs] - moy[yy]);
    }
    function yc() { return AMP * Math.sin(w * t); }

    // traceurs (dans le référentiel de l'aile), injectés par un peigne immobile dans le référentiel du courant
    var MAXP = 5000, px = new Float32Array(MAXP), py = new Float32Array(MAXP), pc = new Uint8Array(MAXP), np = 0, horl = 0;
    function traceurs(n) {
      var j, s;
      for (s = 0; s < 2; s++) for (j = 0; j < np; j++) {
        var x0 = Math.floor(px[j]), y0 = Math.floor(py[j]), fx = px[j] - x0, fy = py[j] - y0;
        if (x0 < 0) { x0 = 0; fx = 0; } if (x0 > NX - 2) { x0 = NX - 2; fx = 1; }
        var ya = ((y0 % NY) + NY) % NY, yb = (ya + 1) % NY, a = ya * NX + x0, b = a + 1, c = yb * NX + x0, d = c + 1;
        px[j] += ((ux[a] * (1 - fx) + ux[b] * fx) * (1 - fy) + (ux[c] * (1 - fx) + ux[d] * fx) * fy) * n / 2;
        py[j] += ((uy[a] * (1 - fx) + uy[b] * fx) * (1 - fy) + (uy[c] * (1 - fx) + uy[d] * fx) * fy) * n / 2;
        if (py[j] < 0) py[j] += NY; else if (py[j] >= NY) py[j] -= NY;
      }
      for (j = 0; j < np; j++) if (px[j] > NX - 2) { np--; px[j] = px[np]; py[j] = py[np]; pc[j] = pc[np]; j--; }
      horl += n;
      while (horl >= 8) {
        horl -= 8;
        for (s = -5; s <= 5; s++) if (np < MAXP) { px[np] = 2; py[np] = ((Y0 + (s + 0.5) * 2.4 - yc()) % NY + NY) % NY; pc[np] = (s + 5) % 2; np++; }
      }
    }

    var img = document.createElement('canvas'); img.width = NX; img.height = NY;
    var ictx = img.getContext('2d'), idata = ictx.createImageData(NX, NY), pix = idata.data;
    function dessiner() {
      var g = S.ctx, W = S.W, H = S.H, x, y, i, sx = W / NX, sy = H / NY, oy = yc();
      for (y = 0; y < NY; y++) {
        var yn = (y + 1) % NY, ys = (y + NY - 1) % NY;
        for (x = 0; x < NX; x++) {
          i = y * NX + x; var o = 4 * i;
          if (solide[i]) { pix[o] = pix[o + 1] = pix[o + 2] = 255; pix[o + 3] = 255; continue; }
          var xe = x < NX - 1 ? i + 1 : i, xw = x > 0 ? i - 1 : i;
          var wv = (uy[xe] - uy[xw]) / 2 - (ux[yn * NX + x] - ux[ys * NX + x]) / 2;
          var s = clamp(wv / 0.012, -1, 1), a = Math.abs(s) * 0.8;
          if (s > 0) { pix[o] = 255 - a * 40; pix[o + 1] = 255 - a * 150; pix[o + 2] = 255 - a * 130; }
          else { pix[o] = 255 - a * 160; pix[o + 1] = 255 - a * 110; pix[o + 2] = 255 - a * 40; }
          pix[o + 3] = 255;
        }
      }
      ictx.putImageData(idata, 0, 0);
      g.clearRect(0, 0, W, H);
      g.imageSmoothingEnabled = true;
      var dy = oy * sy;
      g.drawImage(img, 0, dy, W, H); g.drawImage(img, 0, dy - H, W, H); g.drawImage(img, 0, dy + H, W, H);
      var rp = Math.max(1.1, W / 420);
      [['rgba(15,23,42,.7)', 0], ['rgba(151,14,83,.75)', 1]].forEach(function (cc) {
        g.fillStyle = cc[0];
        for (i = 0; i < np; i++) if (pc[i] === cc[1]) { var yy = ((py[i] + oy) % NY + NY) % NY; g.fillRect(px[i] * sx - rp / 2, yy * sy - rp / 2, rp, rp); }
      });
      // aile et sa course
      g.strokeStyle = 'rgba(71,85,105,.45)'; g.lineWidth = 1; g.setLineDash([3, 3]);
      g.beginPath(); g.moveTo(X0 * sx, (Y0 - AMP) * sy); g.lineTo(X0 * sx, (Y0 + AMP) * sy); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#475569'; g.beginPath(); g.ellipse(X0 * sx, (Y0 + oy) * sy, CORDE / 2 * sx, Math.max(2, EP * sy), 0, 0, TAU); g.fill();
      // profil de vitesse moyenne derrière l'aile
      var xb = xs * sx, kk = 0.09 * W / U;
      g.strokeStyle = 'rgba(30,41,59,.6)'; g.setLineDash([4, 3]); g.beginPath(); g.moveTo(xb, 0); g.lineTo(xb, H); g.stroke(); g.setLineDash([]);
      g.beginPath(); g.moveTo(xb, 0);
      for (y = 0; y < NY; y++) g.lineTo(xb + (moy[y] - U) * kk, (y + 0.5) * sy);
      g.lineTo(xb, H); g.closePath();
      var c = centre(); g.fillStyle = c < 0 ? 'rgba(179,38,30,.25)' : 'rgba(0,108,101,.25)'; g.fill();
      g.strokeStyle = c < 0 ? '#B3261E' : '#006C65'; g.lineWidth = 1.6; g.beginPath();
      for (y = 0; y < NY; y++) { var X = xb + (moy[y] - U) * kk, Y = (y + 0.5) * sy; if (y) g.lineTo(X, Y); else g.moveTo(X, Y); }
      g.stroke();
    }
    function centre() { var s = 0, n = 0; for (var y = 0; y < NY; y++) if (Math.abs(y + 0.5 - Y0) < CORDE / 2) { s += moy[y] - U; n++; } return s / n / U; }
    var etP = etiquette(S, 'vitesse moyenne', '#334155'); etP.e.style.fontSize = '0.85em'; etP.pose(xs / NX + 0.015, 0.07, 's');

    var ctl = commandes(host), info = infos(host, ['<b>Battement lent</b>&nbsp;: le sillage ondule au rythme du battement, mais il reste disposé comme derrière un obstacle&nbsp;: tourbillons rouges (sens horaire) en haut, bleus en bas. En moyenne, le fluide est <b>ralenti</b> derrière l\'aile&nbsp;: elle freine.<br>Vitesse moyenne derrière l\'aile&nbsp;: −00&nbsp;% par rapport au courant (presque rien&nbsp;: poussée et traînée se compensent).']);
    D.slider(ctl, 'nombre de Strouhal St', 0.03, 0.5, 0.01, St, function (v) { return nf(v, 2); }, function (v) { regler(v); texte(); });
    function texte() {
      var c = centre(), etab = (t - tReglage) * w / TAU < 2.5, h;
      if (St < 0.2) h = '<b>Battement lent</b>&nbsp;: le sillage ondule au rythme du battement, mais il reste disposé comme derrière un obstacle&nbsp;: tourbillons rouges (sens horaire) en haut, bleus en bas. En moyenne, le fluide est <b>ralenti</b> derrière l\'aile&nbsp;: elle freine.';
      else if (St <= 0.4) h = '<b>Battement efficace</b>&nbsp;: les tourbillons ont changé de rangée, bleus en haut et rouges en bas (allée inversée), et entraînent entre eux un <b>jet</b> dirigé vers l\'arrière&nbsp;: l\'aile <b>propulse</b>. C\'est la plage de St où nagent et volent les animaux.';
      else h = '<b>Battement rapide</b>&nbsp;: le jet est plus fort, mais l\'aile dépense beaucoup d\'énergie à agiter le fluide sur les côtés&nbsp;: le rendement de la propulsion baisse.';
      var mes = etab ? 'Bilan moyen en cours d\'établissement…' : 'Vitesse moyenne derrière l\'aile&nbsp;: ' + (c >= 0 ? '+' : '−') + Math.round(Math.abs(c) * 100) + '&nbsp;% par rapport au courant (' + (c < -0.02 ? 'sillage&nbsp;: traînée' : c > 0.02 ? 'jet&nbsp;: poussée' : 'presque rien&nbsp;: poussée et traînée se compensent') + ').';
      info.innerHTML = h + '<br>' + mes;
    }
    var self = { surveille: host, visible: true, anime: true, n: 0 };
    self.pas = function () {
      for (var s = 0; s < PAS; s++) pas();
      traceurs(PAS); dessiner();
      if (++self.n % 20 === 0) texte();
    };
    D.observer(S.wrap, function () { if (S.mesurer()) dessiner(); });
    texte(); dessiner(); D.enregistrer(self);
  }

  /* ---------------------------------------------------------------- initialisation */
  var TYPES = { 'ad-re': Reynolds, 'ad-st': Strouhal, 'ad-fr': Froude, 'ad-ma': Mach, 'ad-we': Weber, 'ad-bo': Bond, 'ad-pe': Peclet, 'ad-ra': Rayleigh };
  function init() {
    Object.keys(TYPES).forEach(function (c) {
      [].forEach.call(document.querySelectorAll('.' + c), function (h) { if (!h.getAttribute('data-ok')) { h.setAttribute('data-ok', '1'); TYPES[c](h); } });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
