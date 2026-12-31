/* Chaos, page « Systèmes dynamiques » : les deux figures en 3D.
   Conteneurs (remplis par ce script) :
     dy-relief   le relief d'énergie du pendule, une bille qui le parcourt, et le même trajet vu de dessus
     dy-quatre   les quatre sortes d'attracteurs, avec la grandeur que l'on mesurerait au cours du temps
   Nécessite dynsys.js et tqc/commun.js, chargés avant. */
import { D, T, mat, fr, v3, bille, figure, tamiser, Chemin, Fil, Nappe, pas3, trajectoire, degrade, LORENZ, poser3d } from './outils3d.js';

const { C } = T, { nf, el } = D, PI = Math.PI, S = h => '<span class="sym">' + h + '</span>';

function Relief(host) {
  const T0 = -4.3, T1 = 10.6, W = 2.7, kx = 0.2, ky = 0.42, kz = 0.2, mi = (T0 + T1) / 2, E = (a, w) => w * w / 2 + 1 - Math.cos(a), P3 = (a, w, h = 0) => [kx * (a - mi), ky * w, kz * E(a, w) + h];
  host.style.position = 'relative';
  const F = figure(host, { label: 'Relief de l\'énergie du pendule : deux creux séparés par des cols, et une bille qui s\'y déplace', ratio: 0.56, hMax: 380, min: [-1.5, -1.15, 0], max: [1.5, 1.15, 1.35], cible: [0, 0, 0.45], elev: 46, azim: 14 }); if (!F) return;
  tamiser(F);
  const c = degrade('#4F93BF', '#8DBBD6', '#CDB9CB', '#C9799F'), n = new Nappe(F.monde, 120, 60, { roughness: 0.9, envMapIntensity: 0.25 }); n.tracer((i, j) => P3(T0 + (T1 - T0) * i / 120, -W + 2 * W * j / 60), (i, j) => c(E(T0 + (T1 - T0) * i / 120, -W + 2 * W * j / 60) / 4.6)); n.m.receiveShadow = true;
  /* lignes de niveau : pour l'énergie e, w = ±√(2(e − 1 + cos θ)) */
  const niveau = e => {
    const L = [], ajoute = P => { let l = []; P.forEach(p => { if (p[0] >= T0 && p[0] <= T1 && Math.abs(p[1]) <= W) l.push(p); else { if (l.length > 1) L.push(l); l = []; } }); if (l.length > 1) L.push(l); };
    if (e < 2) { const am = Math.acos(1 - e); for (let k = -1; k < 3; k++) { const P = []; for (let i = 0; i <= 90; i++) { const u = D.TAU * i / 90, a = am * Math.cos(u); P.push([2 * PI * k + a, Math.sign(Math.sin(u)) * Math.sqrt(Math.max(0, 2 * (e - 1 + Math.cos(a))))]); } ajoute(P); } }
    else [-1, 1].forEach(q => { const P = []; for (let i = 0; i <= 300; i++) { const a = T0 + (T1 - T0) * i / 300; P.push([a, q * Math.sqrt(Math.max(0, 2 * (e - 1 + Math.cos(a))))]); } ajoute(P); }); return L;
  };
  const NIV = [0.4, 1, 1.6, 2, 2.8]; NIV.forEach(e => niveau(e).forEach(l => { const q = new Chemin(F.monde, e === 2 ? C.rose : '#6E93AC', e === 2 ? 0.008 : 0.0045, l.length); q.poser(l.map(p => v3(...P3(p[0], p[1], 0.004)))); }));
  const boule = bille(F.monde, 0.055, '#B8680A', { roughness: 0.25 }); boule.castShadow = true; const MAX = 900, trace = new Fil(F.monde, MAX, 0.009, { cotes: 6 }), or = degrade('#B8680A', '#B8680A')(0).clone();
  F.etiquette('creux', C.bleu, v3(...P3(0, 0)), { dy: 16 }); F.etiquette('col', C.rose, v3(...P3(PI, 0)), { dy: -14 });
  const vi = el('div', 'ch-vignette'); host.appendChild(vi); const V = T.cadre(vi, 1, [-1.3, 1.3, -1.3, 1.3], 'Le pendule');
  const G = T.cadre(host, w => w < 480 ? 0.5 : 0.32, [T0, T1, -W, W], 'Le même trajet vu de dessus'); T.sous(host, 'le même trajet, vu de dessus&nbsp;: angle en abscisse, vitesse en ordonnée');
  const info = T.infos(host, 'La bille descend en spirale vers le fond du creux&nbsp;: le pendule s\'arrête.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl); let gam = 0.12, s, h, dep = [-4, 1.9], fin;
  D.slider(gr, 'frottement ' + S('<i>γ</i>'), 0, 0.6, 0.01, gam, v => nf(v, 2), v => { gam = v; neuf(); });
  [['Un grand élan', [-4, 1.9]], ['Un petit élan', [0, 1.3]], ['Presque au sommet', [PI - 0.02, 0]]].forEach(q => D.bouton(b, q[0], () => { dep = q[1]; neuf(); an.marche(true); }));
  function neuf() { s = dep.slice(); h = [s.slice()]; fin = 0; dire(); poser(); }
  function dire() { const e = E(s[0], s[1]); info.innerHTML = fr(gam === 0 ? (e > 2 ? 'Sans frottement, la bille garde son altitude : le pendule fait des tours sans fin.' : 'Sans frottement, la bille garde son altitude : le pendule oscille sans fin.') : e > 2 ? 'La bille passe au-dessus des cols : le pendule fait des tours.' : e > 0.01 ? 'La bille est prise dans un creux : le pendule oscille, de moins en moins.' : 'La bille est au fond du creux : le pendule s\'est arrêté.'); }
  function avancer(dt) {
    const f = (a, w) => [w, -Math.sin(a) - gam * w], m = 4; for (let k = 0; k < m; k++) s = D.rk4(f, s[0], s[1], dt / m); if (s[0] > T1) { s[0] -= 4 * PI; h = []; } else if (s[0] < T0) { s[0] += 4 * PI; h = []; }
    h.push(s.slice()); if (h.length > MAX) h.shift();
  }
  function poser() {
    boule.position.set(...P3(s[0], s[1], 0.05)); trace.poser(h.map(p => P3(p[0], p[1], 0.008)), () => or);
    T.effacer(V); T.rond(V, 0, 0, 3, C.encre); const x = Math.sin(s[0]), y = -Math.cos(s[0]); T.trait(V, 0, 0, x, y, C.encre, 2.5); T.rond(V, x, y, 8, C.ocre, '#fff');
    T.effacer(G); NIV.forEach(e => niveau(e).forEach(l => T.courbe(G, l.map(p => p[0]), l.map(p => p[1]), e === 2 ? C.rose : '#B7CBD9', e === 2 ? 1.6 : 1.1))); [0, 2 * PI].forEach(a => T.rond(G, a, 0, 3.5, C.bleu)); [-PI, PI, 3 * PI].forEach(a => T.rond(G, a, 0, 3.5, C.rose));
    T.courbe(G, h.map(p => p[0]), h.map(p => p[1]), C.ocre, 2.2); T.rond(G, s[0], s[1], 5.5, C.ocre, '#fff');
  }
  const an = T.animer(host, dt => { avancer(dt * 1.6); poser(); if ((fin += dt) > 0.25) { fin = 0; dire(); } }, b); T.suivre([V, G], poser); neuf();
}

function Quatre(host) {
  const N = 9000, PHI = (Math.sqrt(5) - 1) / 2, F = figure(host, { label: 'Quatre attracteurs : un point, une boucle, un tore, un attracteur étrange', ratio: 0.6, hMax: 400, min: [-1.1, -1, -0.8], max: [1.1, 1, 0.8], cible: [0, 0, 0], elev: 24, azim: 24, ombre: false }); if (!F) return;
  tamiser(F);
  const fil = new Fil(F.monde, N, 0.0075, { cotes: 6 }), tete = bille(F.monde, 0.035, C.ocre), G = T.cadre(host, w => w < 480 ? 0.32 : 0.18, [0, 1, -1.15, 1.15], 'La grandeur mesurée au cours du temps'); T.sous(host, 'ce que montrerait un appareil de mesure, au cours du temps');
  const info = T.infos(host, 'Le tore&nbsp;: deux rythmes qui ne tombent jamais d\'accord. La trajectoire remplit peu à peu une surface.'), b = T.boutons(T.commandes(host));
  const tore = i => { const a = i * 0.03, e = a * PHI * 1.0, r = 0.68 + 0.3 * Math.cos(e); return [r * Math.cos(a), r * Math.sin(a), 0.3 * Math.sin(e)]; };
  const REG = {
    pt: ['Le point', C.bleu, 1800, 'Le point : le mouvement s\'éteint.', () => Array.from({ length: 1800 }, (_, i) => { const a = i * 0.03, r = Math.exp(-a * 0.09); return [r * Math.cos(a), r * Math.sin(a), 0.75 * r * r - 0.3]; })],
    cy: ['La boucle', C.vert, 2400, 'La boucle, ou cycle limite : le même tour, encore et encore.', () => { let s = [0.08, 0], P = []; for (let i = 0; i < 2400; i++) { P.push([0.42 * s[0], 0.36 * s[1], 0.16 * s[0] * s[1] * 0.6]); s = D.rk4((x, v) => [v, 0.8 * (1 - x * x) * v - x], s[0], s[1], 0.03); } return P; }],
    to: ['Le tore', C.violet, N, 'Le tore : deux rythmes qui ne tombent jamais d\'accord. La trajectoire remplit peu à peu une surface.', () => Array.from({ length: N }, (_, i) => tore(i))],
    et: ['L\'étrange', C.rose, N, 'L\'attracteur étrange : jamais deux fois le même tour, et pourtant une forme.', () => trajectoire(LORENZ(10, 28, 8 / 3), [1, 1, 20], 0.0045, N, 2, 4000).map(p => [p[0] / 21, p[1] / 27, (p[2] - 25) / 27])]
  };
  let P, q = 0, cle;
  function choisir(k) { cle = k; const r = REG[k], c = degrade(r[1], r[1])(0).clone(); P = r[4](); fil.poser(P, () => c); info.innerHTML = fr(r[3]); q = T.calme ? P.length : 0; poser(); }
  function poser() {
    const n = Math.min(P.length, Math.floor(q) + 2), L = 1500; fil.montrer(0, n); tete.position.set(...P[n - 1]); T.effacer(G); T.trait(G, 0, 0, 1, 0, '#E2E8F0', 1); const a = Math.max(0, n - L), X = [], Y = [];
    for (let i = a; i < n; i += 3) { X.push((i - a) / L * 0.98); Y.push(P[i][0]); } T.courbe(G, X, Y, REG[cle][1], 1.8); if (X.length) T.rond(G, X[X.length - 1], Y[Y.length - 1], 4.5, C.ocre, '#fff');
  }
  T.choix(b, Object.keys(REG).map(k => [k, REG[k][0]]), 'et', choisir); T.animer(host, dt => { if (q < P.length) { q += dt * 420; poser(); } }, b); T.suivre(G, poser); choisir('et');
}

poser3d({ 'dy-relief': Relief, 'dy-quatre': Quatre });
