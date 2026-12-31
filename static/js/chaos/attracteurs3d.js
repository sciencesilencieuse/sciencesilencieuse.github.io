/* Chaos, page « Attracteurs étranges » : les figures en 3D.
   Conteneurs (remplis par ce script) :
     at-balle      la balle qui rebondit sur une table vibrante, et sa hauteur au cours du temps
     at-pate       la pâte que l'on étire et que l'on replie
     at-ruban      un ruban d'états emporté par le système de Rössler : il s'étale, se dresse et se rabat
     at-rossler    une trajectoire de Rössler, la section de Poincaré et l'application de retour
     at-lorenz     l'attracteur de Lorenz selon ses réglages
     at-nuage      un petit cube de particules, dispersé dans l'attracteur de Lorenz
     at-retards    l'attracteur de Rössler reconstruit à partir d'une seule grandeur
   Nécessite dynsys.js, tqc/commun.js et attracteurs.js (window.Chaos), chargés avant. */
import { D, T, THREE, v3, mat, fr, bille, figure, tamiser, Fil, Nappe, pas3, trajectoire, degrade, ROSSLER, LORENZ, poser3d } from './outils3d.js';

const { C } = T, { nf, el, clamp } = D, OR = '#B8680A', S = h => '<span class="sym">' + h + '</span>', CH = window.Chaos;
const ombrer = m => { m.castShadow = m.receiveShadow = true; return m; };

/* ---------------------------------------------------------------- la balle et la table */
function Balle(host) {
  const F = figure(host, { label: 'Une balle rebondit sur une table qui monte et descend', ratio: 0.6, hMax: 330, largeur: 520, min: [-1.9, -1.3, -1.4], max: [1.9, 1.3, 3.9], cible: [0, 0, 1.2], elev: 12, azim: 18 }); if (!F) return;
  tamiser(F);
  const table = new THREE.Group(), plateau = ombrer(new THREE.Mesh(new THREE.BoxGeometry(3.2, 2, 0.2), mat('#7FA8C9'))), tige = ombrer(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 2.2, 24), mat('#94A3B8', { metalness: 0.4 }))); F.monde.add(table);
  plateau.position.z = -0.1; tige.rotation.x = Math.PI / 2; tige.position.z = -1.3; table.add(plateau, tige);
  const socle = ombrer(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.35, 32), mat('#475569'))); socle.rotation.x = Math.PI / 2; socle.position.z = -1.9; F.monde.add(socle);
  const R = 0.3, balle = ombrer(bille(F.monde, R, '#C2255C', { roughness: 0.3 }));
  const L = 52, G = T.cadre(host, w => w < 480 ? 0.42 : 0.26, [-L, 2, -1.4, 3.9], 'Hauteur de la balle et de la table au cours du temps', 640); T.etq(G, 'balle', -L + 0.5, 3.6, 's', C.rose); T.etq(G, 'table', -L + 0.5, -1.15, 's', C.bleu);
  const info = T.infos(host, 'Aucun rythme&nbsp;: les rebonds ne se répètent jamais.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
  let gam = 1.9, vol, t = 0, h = [], rebonds = [];
  const g = () => 1 / gam, haut = u => vol.y + vol.v * u - g() * u * u / 2;
  const sr = D.slider(gr, 'force des secousses', 1.75, 2.5, 0.005, gam, v => nf(v, 2), v => { gam = v; neuf(); });
  [['Un rebond', 1.9], ['Deux', 2.2], ['Quatre', 2.3], ['Chaos', 2.44]].forEach(q => D.bouton(b, q[0], () => { gam = q[1]; sr.set(gam); neuf(); }));
  function lancer(ph, v) { const q = CH.rebond(ph, v, gam); vol = { t0: t, ph, v, y: Math.sin(ph), fin: q ? q.duree : 1e9, suite: q }; if (!q) { vol.ph = Math.asin(1 / gam); } }
  function neuf() {
    let e = CH.depart(gam); const s = []; for (let n = 0; n < 1600; n++) { e = CH.rebond(e[0], e[1], gam) || CH.relance(gam); if (n > 1560) s.push(e[2] === undefined ? e[1] : e[2]); }
    let p = 0; for (let n = 1; n <= 16 && !p; n++) if (s.slice(0, 20).every((x, i) => Math.abs(x - s[i + n]) < 1e-3)) p = n;
    info.innerHTML = fr(p === 1 ? 'Un rebond par secousse, toujours le même.' : p ? 'Le motif se répète tous les ' + p + ' rebonds.' : 'Aucun rythme : les rebonds ne se répètent jamais.');
    t = e[0]; h = []; rebonds = []; lancer(e[0], e[1]);
    for (let k = 0; k < 420; k++) avancer(L / 420); dessiner();
  }
  function avancer(dt) {
    t += dt; let garde = 0;
    while (t - vol.t0 >= vol.fin && garde++ < 40) { const q = vol.suite, t1 = vol.t0 + vol.fin, reste = t; rebonds.push([t1, Math.sin(q[0])]); t = t1; let e = q; if (!CH.rebond(q[0], q[1], gam)) e = CH.relance(gam), e[0] = q[0], e[1] = Math.max(e[1], Math.cos(q[0]) + 0.3); lancer(e[0], e[1]); t = reste; }
    const ph = vol.ph + (t - vol.t0); h.push([t, Math.max(haut(t - vol.t0), Math.sin(ph)), Math.sin(ph)]); while (h.length && h[0][0] < t - L) h.shift(); while (rebonds.length && rebonds[0][0] < t - L) rebonds.shift();
  }
  function dessiner() {
    const q = h[h.length - 1]; if (!q) return; table.position.z = q[2]; const ecr = clamp((q[1] - q[2]) * 2.2, 0, 1); balle.scale.set(1.12 - 0.12 * ecr, 1.12 - 0.12 * ecr, 0.8 + 0.2 * ecr); balle.position.z = q[1] + R * balle.scale.z;
    T.effacer(G); T.trait(G, -L, 0, 2, 0, '#E2E8F0', 1); const xs = h.map(a => a[0] - t); T.courbe(G, xs, h.map(a => a[2]), C.bleu, 1.4); T.courbe(G, xs, h.map(a => a[1]), C.rose, 2); T.rond(G, 0, q[1], 4.5, C.rose, '#fff');
  }
  T.animer(host, dt => { const n = 3; for (let k = 0; k < n; k++) avancer(dt * 7.5 / n); dessiner(); }, b); T.suivre(G, dessiner); neuf();
}

/* ---------------------------------------------------------------- la pâte */
function Pate(host) {
  const W = 2.6, H = 1, P = 1.5, F = figure(host, { label: 'Une pâte à deux couleurs que l\'on étire puis que l\'on replie sur elle-même', ratio: 0.52, hMax: 340, largeur: 640, min: [-W, -P / 2, 0], max: [W, P / 2, 1.5], cible: [0, 0, 0.55], elev: 18, azim: 14 }); if (!F) return;
  tamiser(F);
  let n = 0, u = 3, grains;                                     // u : 0 à 1 on étire, 1 à 2 on replie, 2 à 3 on recentre
  const cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.width = 1024; cv.height = 256;
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; tx.minFilter = THREE.LinearFilter; tx.generateMipmaps = false;
  const m = mat('#ffffff', { map: tx, roughness: 0.75, envMapIntensity: 0.6 }), COUL = ['#C2447A', '#F6D9A8'];
  // couleur de la pâte en (x, z) après k replis : on remonte à la pâte de départ
  function avant(x, z, k) { while (k-- > 0) { if (z < 0.5) { x /= 2; z *= 2; } else { x = 1 - x / 2; z = 2 * (1 - z); } } return z < 0.5 ? 0 : 1; }
  function peindre() { const N = 1 << n; for (let j = 0; j < 256; j++) { g.fillStyle = COUL[avant(0.3, (255.5 - j) / 256, n)]; g.fillRect(0, j, 1024, 1); } void N; tx.needsUpdate = true; }
  /* moitié de la pâte : x de a à b (0 à 1), posée autour de la charnière */
  function moitie(a, b) {
    const x0 = (a - 0.5) * W, x1 = (b - 0.5) * W, y = P / 2, pos = [], nor = [], uv = [], ix = [];
    const face = (pts, nn, uvs) => { const k = pos.length / 3; pts.forEach((p, i) => { pos.push(...p); nor.push(...nn); uv.push(...uvs[i]); }); ix.push(k, k + 1, k + 2, k, k + 2, k + 3); };
    face([[x0, -y, 0], [x1, -y, 0], [x1, -y, H], [x0, -y, H]], [0, -1, 0], [[a, 0], [b, 0], [b, 1], [a, 1]]); face([[x1, y, 0], [x0, y, 0], [x0, y, H], [x1, y, H]], [0, 1, 0], [[b, 0], [a, 0], [a, 1], [b, 1]]);
    face([[x0, -y, H], [x1, -y, H], [x1, y, H], [x0, y, H]], [0, 0, 1], [[a, 0.999], [b, 0.999], [b, 0.999], [a, 0.999]]); face([[x0, y, 0], [x1, y, 0], [x1, -y, 0], [x0, -y, 0]], [0, 0, -1], [[a, 0.001], [b, 0.001], [b, 0.001], [a, 0.001]]);
    if (a === 0) face([[x0, y, 0], [x0, -y, 0], [x0, -y, H], [x0, y, H]], [-1, 0, 0], [[0, 0], [0, 0], [0, 1], [0, 1]]); if (b === 1) face([[x1, -y, 0], [x1, y, 0], [x1, y, H], [x1, -y, H]], [1, 0, 0], [[1, 0], [1, 0], [1, 1], [1, 1]]);
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); q.setIndex(ix); return ombrer(new THREE.Mesh(q, m));
  }
  const tout = new THREE.Group(), pivot = new THREE.Group(), ga = moitie(0, 0.5), dr = moitie(0.5, 1); F.monde.add(tout); tout.add(ga, pivot); pivot.add(dr);
  const bs = [bille(F.monde, 0.075, '#0B4F7C'), bille(F.monde, 0.075, '#2F9E44')];
  const info = T.infos(host, 'Repli 6&nbsp;: 64 couches. Les deux grains sont 64 fois plus loin qu\'au départ.'), b = T.boutons(T.commandes(host));
  const bn = D.bouton(b, 'Étirer et replier', () => { if (u < 3 || n > 5) return; u = 0; an.anime = true; D.lancer(); }); D.bouton(b, '↺ Nouvelle pâte', neuve);
  function neuve() { n = 0; u = 3; grains = [[0.303, 0.3], [0.313, 0.3]]; peindre(); dire(); poser(); }
  function dire() { const d = Math.abs(grains[0][0] - grains[1][0]) / 0.01; info.innerHTML = fr(n ? 'Repli ' + n + ' : ' + (1 << n) + ' feuillets. Les deux grains sont environ ' + Math.round(d) + ' fois plus loin l\'un de l\'autre qu\'au départ.' : 'Deux couleurs, et deux grains de poivre presque au même endroit.'); bn.disabled = n > 5; bn.style.opacity = n > 5 ? 0.45 : 1; }
  const dx = x => x * x * (3 - 2 * x);
  function poser() {
    const e = dx(clamp(u, 0, 1)), f = dx(clamp(u - 1, 0, 1)), r = dx(clamp(u - 2, 0, 1)), sx = u >= 3 ? 1 : 1 + e, sz = u >= 3 ? 1 : 1 - e / 2, a = u >= 3 ? 0 : Math.PI * f, dec = u >= 3 ? 0 : r * W / 2, top = H * sz;
    ga.scale.set(sx, 1, sz); dr.scale.set(sx, 1, sz); pivot.position.set(0, 0, top); pivot.rotation.y = -a; dr.position.z = -top; tout.position.x = dec;
    grains.forEach((q, i) => { let X = (q[0] - 0.5) * W * sx, Z = q[1] * H * sz; if (X > 0 && a) { const c = Math.cos(a), s = Math.sin(a), z = Z - top; const X2 = X * c - z * s, Z2 = top + X * s + z * c; X = X2; Z = Z2; } bs[i].position.set(X + dec, -P / 2, Z); });
  }
  const an = T.animer(host, dt => {
    if (u < 3) { u += dt * (T.calme ? 9 : 0.95); if (u >= 3) { u = 3; grains = grains.map(q => q[0] < 0.5 ? [2 * q[0], q[1] / 2] : [2 - 2 * q[0], 1 - q[1] / 2]); n++; peindre(); dire(); } poser(); } else an.anime = false;
  }, null, false);
  neuve();
}

/* ---------------------------------------------------------------- Rössler : le ruban */
const BLEUROSE = degrade('#0B4F7C', '#3C8DBC', '#E8C46A', '#C2447A');
function Ruban(host) {
  const NV = 120, PT = 180, TOURS = 2, k = 0.1, F = figure(host, { label: 'Un ruban d\'états voisins emporté par le système de Rössler : il s\'étale, se dresse et se rabat sur lui-même', ratio: 0.66, hMax: 440, min: [-1.05, -1.1, 0], max: [1.25, 0.95, 2], cible: [0.1, -0.05, 0.75], elev: 26, azim: -28 }); if (!F) return;
  tamiser(F);
  const f = ROSSLER(0.2, 0.2, 5.7), h = 0.01, G = [];                           // G[i][j] : état du brin j quand il a tourné de l'angle i
  for (let j = 0; j <= NV; j++) {
    const x = -(3.1 + 5.7 * j / NV), s = [x, 0, 0.2 / (5.7 - x)], col = [s.slice()]; let ang = 0, a0 = Math.PI, i = 1, p = s.slice();
    for (let q = 0; q < 6000 && i <= PT * TOURS; q++) { p = s.slice(); pas3(f, s, h); const a1 = Math.atan2(s[1], s[0]); let d = a1 - a0; if (d > Math.PI) d -= D.TAU; if (d < -Math.PI) d += D.TAU; const an2 = ang + d; while (i <= PT * TOURS && an2 >= i * D.TAU / PT) { const w = clamp((i * D.TAU / PT - ang) / (d || 1), 0, 1); col.push([0, 1, 2].map(e => p[e] + (s[e] - p[e]) * w)); i++; } ang = an2; a0 = a1; }
    while (col.length <= PT * TOURS) col.push(col[col.length - 1]); G.push(col);
  }
  const pt = (i, j) => { const q = G[j][i]; return [k * q[0], k * q[1], k * q[2]]; }, na = new Nappe(F.monde, PT * TOURS, NV, { roughness: 0.6 }); na.tracer(pt, (i, j) => BLEUROSE(j / NV)); na.m.castShadow = na.m.receiveShadow = true;
  const front = new Fil(F.monde, NV + 1, 0.016, { cotes: 8 }), dep = new Fil(F.monde, NV + 1, 0.012, { cotes: 8 }); dep.poser(G.map((_, j) => pt(0, j)), (i) => BLEUROSE(i / NV));
  let u = 0; const info = T.infos(host, 'Le bord extérieur s\'est rabattu vers l\'intérieur&nbsp;: le ruban est replié en deux.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
  const s = D.slider(gr, 'chemin parcouru', 0, TOURS, 0.01, 0, v => nf(v, 2) + '\u00a0tour' + (v >= 2 ? 's' : ''), v => { u = v; an.marche(false); poser(); });
  function poser() {
    const i = Math.round(u * PT), a = u % 1; na.montrer(i); front.poser(G.map((_, j) => pt(i, j)), q => BLEUROSE(q / NV)); s.set(u);
    info.innerHTML = fr(u >= TOURS ? 'Deux tours : quatre épaisseurs, presque confondues.' : a < 0.3 && u < 1 ? 'Les brins partent côte à côte et s\'écartent peu à peu.' : a < 0.3 ? 'Le ruban replié repart pour un tour.' : a < 0.62 ? 'Le bord extérieur est allé trop loin : il se dresse.' : a < 0.85 ? 'Il se rabat vers l\'intérieur.' : 'Le bord extérieur se retrouve à l\'intérieur : le ruban est replié en deux.');
  }
  const an = T.animer(host, dt => { u += dt * 0.16; if (u > TOURS) { u = TOURS; an.marche(false); } poser(); }, b);
  an.bt.addEventListener('click', () => { if (an.anime && u >= TOURS) u = 0; }); if (T.calme) u = 1; poser();
}

/* ---------------------------------------------------------------- Rössler : section et retour */
function Rossler(host) {
  const k = 0.1, N = 9000, F = figure(host, { label: 'Une trajectoire de Rössler traverse une fois par tour un plan, la section de Poincaré', ratio: 0.62, hMax: 420, min: [-1.2, -1.1, 0], max: [1.25, 0.95, 2], cible: [0.05, -0.05, 0.7], elev: 24, azim: -40 }); if (!F) return;
  tamiser(F);
  const fil = new Fil(F.monde, N, 0.0055, { cotes: 5 }), tete = bille(F.monde, 0.035, C.rose), pl = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.75), new THREE.MeshStandardMaterial({ color: '#E8A9C4', transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false })); pl.rotation.x = Math.PI / 2; pl.position.set(-0.66, 0, 0.2); F.monde.add(pl);
  F.etiquette('section', C.rose, v3(-1.1, 0, 0.62), { dy: -8 });
  const pts = new THREE.InstancedMesh(new THREE.SphereGeometry(0.014, 10, 8), mat(C.rose), 400), M = new THREE.Matrix4(); pts.frustumCulled = false; F.monde.add(pts);
  const duo = T.duo(host), A = T.cadre(duo[0], 0.8, [2.4, 9.6, 2.4, 9.6], 'Application de premier retour'), B = T.cadre(duo[1], 0.8, [2, 6, 2.4, 9.6], 'Distances à l\'origine selon le paramètre c');
  T.sous(duo[0], 'distance au passage suivant, selon la distance à ce passage'); T.sous(duo[1], 'distances visitées, selon ' + S('<i>c</i>'));
  const info = T.infos(host, 'Aucun passage ne se répète, mais la loi du retour est une bosse.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
  let c = 5.7, P, R, q = 0, der = 0; const sr = D.slider(gr, 'paramètre ' + S('<i>c</i>'), 2, 6, 0.02, c, v => nf(v, 2), v => { c = v; neuf(); });
  [['Un tour', 2.5], ['Deux', 3.3], ['Quatre', 3.95], ['Chaos', 5.7]].forEach(z => D.bouton(b, z[0], () => { c = z[1]; sr.set(c); neuf(); }));
  const cl = degrade('#0B4F7C', '#3C8DBC', '#8FC1DE'), CO = CH.colonnes(B, cc => {
    const f = ROSSLER(0.2, 0.2, cc), s = [-4, 0, 0], o = []; let y = 0, x = -4, n = 0; for (let i = 0; i < 30000 && n < 130; i++) { y = s[1]; x = s[0]; pas3(f, s, 0.04); if (y > 0 && s[1] <= 0 && s[0] < 0) { n++; if (n > 60) o.push(-(x + (s[0] - x) * y / (y - s[1]))); } } return o;
  }, [11, 79, 124]);
  function neuf() {
    const f = ROSSLER(0.2, 0.2, c), s = [-4, 0, 0]; let i, y, x; for (i = 0; i < 30000; i++) pas3(f, s, 0.02); P = []; R = []; const dt = 0.012;
    for (i = 0; i < 3 * N || R.length < 400; i++) { if (i % 3 === 0 && P.length < N) P.push([k * s[0], k * s[1], k * s[2]]); x = s[0]; y = s[1]; const z = s[2]; pas3(f, s, dt); if (y > 0 && s[1] <= 0 && s[0] < 0) { const w = y / (y - s[1]); R.push([i / 3, -(x + (s[0] - x) * w), z + (s[2] - z) * w]); } if (i > 4e5) break; }
    fil.poser(P, (j, p) => cl(p[2] / 1.4)); for (i = 0; i < 400; i++) { M.setPosition(R[i] ? -k * R[i][1] : 0, 0, R[i] ? k * R[i][2] : -9); pts.setMatrixAt(i, M); } pts.instanceMatrix.needsUpdate = true;
    q = 0; let p = 0; for (i = 1; i <= 12 && !p; i++) if (R.slice(100, 124).every((a, j) => Math.abs(a[1] - R[100 + j + i][1]) < 0.012)) p = i;
    info.innerHTML = fr(p === 1 ? 'La trajectoire se referme après un tour.' : p ? 'La trajectoire se referme après ' + p + ' tours.' : 'Aucun passage ne se répète, mais la loi du retour est une bosse.'); poser();
  }
  function poser() {
    const i = Math.floor(q) % N; tete.position.set(...P[i]); let v = 0; while (v < R.length && R[v][0] <= i) v++; pts.count = Math.min(400, v + 260); der = v;
    T.effacer(A); T.trait(A, 2.4, 2.4, 9.6, 9.6, C.gris, 1.3, [5, 4]); for (let j = 0; j + 1 < Math.min(400, R.length); j++) T.rond(A, R[j][1], R[j + 1][1], 1.8, 'rgba(11,79,124,.55)');
    if (v > 1) { const a = R[v - 2][1], e = R[v - 1][1]; T.trait(A, a, 2.4, a, e, C.rose, 1.2, [3, 3]); T.trait(A, 2.4, e, a, e, C.rose, 1.2, [3, 3]); T.rond(A, a, e, 5, C.rose, '#fff'); }
    T.effacer(B); CO.poser(); T.trait(B, c, 2.4, c, 9.6, 'rgba(184,104,10,.9)', 1.6, [5, 4]); void der;
  }
  T.animer(host, dt => { q += dt * 110; CO.avancer(9); poser(); }, b); T.suivre([A, B], () => { CO.raz(); poser(); }); neuf();
}

/* ---------------------------------------------------------------- Lorenz */
const PAPILLON = degrade('#0B4F7C', '#4A90C2', '#D98BAF', '#970E53');
function Lorenz(host) {
  const N = 16000, F = figure(host, { label: 'La trajectoire du système de Lorenz dessine deux ailes de papillon', ratio: 0.72, hMax: 500, min: [-1, -0.75, -0.95], max: [1, 0.75, 0.95], cible: [0, 0, 0], elev: 10, azim: 24, ombre: false }); if (!F) return;
  tamiser(F);
  const fil = new Fil(F.monde, N, 0.0045, { cotes: 5 }), tete = bille(F.monde, 0.028, OR), info = T.infos(host, 'Près de cent cinquante tours, et la trajectoire ne se referme jamais.'), b = T.boutons(T.commandes(host));
  const REG = { pap: ['Le papillon', [10, 28, 8 / 3], 0.0055, 'La trajectoire passe d\'une aile à l\'autre sans jamais se répéter.'], fin: ['Un papillon plus lent', [3, 26.5, 1], 0.008, 'Autres réglages, autres ailes : ' + S('<i>σ</i> = 3') + ', ' + S('<i>ρ</i> = 26,5') + ', ' + S('<i>β</i> = 1') + '.'], cyc: ['Une boucle', [10, 160, 8 / 3], 0.0016, 'Avec ' + S('<i>ρ</i> = 160') + ', la trajectoire se referme : un cycle.'], dbl: ['Elle se dédouble', [10, 150, 8 / 3], 0.0016, 'Avec ' + S('<i>ρ</i> = 150') + ', il faut deux fois plus de tours pour se refermer.'], pt: ['Le repos', [10, 14, 8 / 3], 0.004, 'Avec ' + S('<i>ρ</i> = 14') + ', tout finit par s\'arrêter dans un des deux creux.'] };
  let P, q = N;
  function choisir(c) {
    const r = REG[c], f = LORENZ(...r[1]), s0 = c === 'pt' ? [1, 1, 30] : [0, 1, 1.05], T0 = c === 'pt' ? 0 : c === 'pap' || c === 'fin' ? 0 : 40000; P = trajectoire(f, s0, r[2] / 2, N, 2, T0);
    const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9]; P.forEach((p, i) => { if (i > 200) for (let e = 0; e < 3; e++) { mn[e] = Math.min(mn[e], p[e]); mx[e] = Math.max(mx[e], p[e]); } }); const ce = mn.map((a, e) => (a + mx[e]) / 2), ec = Math.max((mx[0] - mn[0]) / 1.9, (mx[1] - mn[1]) / 1.9, (mx[2] - mn[2]) / 1.75) || 1;
    P = P.map(p => [(p[0] - ce[0]) / ec, (p[1] - ce[1]) / ec, (p[2] - ce[2]) / ec]); fil.poser(P, (i, p) => PAPILLON(0.5 + 0.75 * p[0])); q = T.calme ? N : 0; info.innerHTML = fr(r[3]); poser();
  }
  T.choix(b, Object.keys(REG).map(c => [c, REG[c][0]]), 'pap', choisir);
  function poser() { const n = Math.min(N, Math.floor(q)); fil.montrer(0, n); tete.position.set(...P[Math.max(0, n - 1)]); }
  T.animer(host, dt => { if (q < N) { q += dt * 900; poser(); } }, b); choisir('pap');
}

/* ---------------------------------------------------------------- le nuage */
function Nuage(host) {
  const n = 3000, k = 0.04, f = LORENZ(10, 28, 8 / 3), F = figure(host, { label: 'Un petit cube de trois mille particules se disperse dans tout l\'attracteur de Lorenz', ratio: 0.66, hMax: 460, min: [-0.85, -0.95, -0.95], max: [0.85, 0.95, 0.95], cible: [0, 0, 0], elev: 8, azim: 24, ombre: false }); if (!F) return;
  const adapte = s => [k * s[0], k * s[1], k * (s[2] - 25)], g0 = degrade('#CBD8E4', '#CBD8E4'), fond = new Fil(F.monde, 7000, 0.0028, { cotes: 4, matiere: { transparent: true, opacity: 0.45, depthWrite: false } }); fond.poser(trajectoire(f, [1, 1, 20], 0.0055, 7000, 2, 4000).map(adapte), () => g0(0));
  const cv = document.createElement('canvas'), x = cv.getContext('2d'); cv.width = cv.height = 64; x.fillStyle = '#fff'; x.beginPath(); x.arc(32, 32, 28, 0, D.TAU); x.fill();
  const pos = new Float32Array(3 * n), geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: C.rose, size: 0.022, map: new THREE.CanvasTexture(cv), alphaTest: 0.4 })); pts.frustumCulled = false; F.monde.add(pts); const repere = bille(F.monde, 0.026, C.rose);   // le nuage encore trop petit pour être vu
  const info = T.infos(host, 'Durée écoulée&nbsp;: 00,0. Taille du nuage&nbsp;: 0,000 000 1.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl); let e = 3, E = [], t = 0;
  D.slider(gr, 'côté du cube de départ 10<sup>−<i>k</i></sup>, avec <i>k</i> =', 0, 7, 1, e, v => nf(v, 0), v => { e = v; neuf(); }); D.bouton(b, '↺ Recommencer', () => neuf());
  function neuf() { const c = trajectoire(f, [1, 1, 20], 0.005, 1, 1, 5100)[0]; E = []; for (let i = 0; i < n; i++) E.push(c.map(v => v + (Math.random() - 0.5) * Math.pow(10, -e))); t = 0; poser(); }
  function poser() {
    const m = [0, 0, 0]; E.forEach((s, i) => { const p = adapte(s); pos[3 * i] = p[0]; pos[3 * i + 1] = p[1]; pos[3 * i + 2] = p[2]; m[0] += s[0] / n; m[1] += s[1] / n; m[2] += s[2] / n; }); geo.attributes.position.needsUpdate = true;
    let v = 0; E.forEach(s => { v += (s[0] - m[0]) ** 2 + (s[1] - m[1]) ** 2 + (s[2] - m[2]) ** 2; }); v = Math.sqrt(v / n); repere.visible = v < 0.7; repere.position.set(...adapte(m)); const dec = clamp(Math.ceil(-Math.log10(v || 1e-9)), 0, 8);
    info.innerHTML = fr('Durée écoulée : ' + nf(t, 1) + '. Taille du nuage : ' + nf(v, dec).replace(/(,\d{3})(\d{1,3})?(\d{1,3})?$/, (a, p, q, r) => p + (q ? '\u202f' + q : '') + (r ? '\u202f' + r : '')) + '.');
  }
  T.animer(host, dt => { const m = 3, h = dt * 1.1 / m; for (let j = 0; j < m; j++) { for (let i = 0; i < n; i++) pas3(f, E[i], h); t += h; } poser(); }, b); neuf();
}

/* ---------------------------------------------------------------- reconstruction par retards */
function Retards(host) {
  const N = 5000, h = 0.02, m = 2, dt = h * m, f = ROSSLER(0.2, 0.2, 5.7), P = trajectoire(f, [-4, 0, 0], h, N + 400, m, 20000), k = 0.075; let tau = 1.4, u = 1, but = 1, q = 0;
  const F = figure(host, { label: 'L\'attracteur de Rössler, reconstruit avec trois valeurs successives d\'une seule grandeur', ratio: 0.66, hMax: 420, min: [-0.85, -0.85, -0.8], max: [0.95, 0.95, 0.95], cible: [0.05, 0.05, 0.05], elev: 20, azim: 30, ombre: false }); if (!F) return;
  tamiser(F); const fil = new Fil(F.monde, N, 0.0055, { cotes: 5 }), tete = bille(F.monde, 0.032, C.rose), cl = degrade('#006C65', '#3FA796', '#E8C46A');
  const G = T.cadre(host, w => w < 480 ? 0.32 : 0.18, [0, 60, -11, 13], 'La grandeur x au cours du temps, et trois instants séparés du même délai'); T.etq(G, S('<i>x</i>(<i>t</i>)'), 1, 11.4, 's', C.bleu);
  const info = T.infos(host, 'Délai trop long&nbsp;: les trois valeurs n\'ont presque plus de rapport, et la figure s\'emmêle.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
  D.slider(gr, 'délai ' + S('<i>τ</i>'), 0, 5, 0.04, tau, v => nf(v, 2), v => { tau = v; tracer(); });
  T.choix(b, [[1, 'Reconstruit avec x seul'], [0, 'L\'original']], 1, v => { but = v; });
  const x = i => P[i][0], pt = i => { const d = Math.round(tau / dt), o = P[i], a = [k * o[0], k * o[1], k * (o[2] - 9)], r = [k * x(i), k * x(i + d), k * x(i + 2 * d)], e = u * u * (3 - 2 * u); return a.map((v, j) => v + (r[j] - v) * e); };
  function tracer() { const Q = []; for (let i = 0; i < N; i++) Q.push(pt(i)); fil.poser(Q, i => cl(P[i][2] / 14)); info.innerHTML = fr(!but ? 'L\'attracteur de départ, avec ses trois grandeurs.' : tau < 0.35 ? 'Délai trop court : les trois valeurs sont presque égales, tout s\'écrase sur une diagonale.' : tau > 2.6 ? 'Délai trop long : les trois valeurs n\'ont presque plus de rapport, et la figure s\'emmêle.' : 'Une boucle, un trou, un repli : la forme est retrouvée.'); }
  function poser() {
    const i0 = Math.floor(q) % (N - 1500), vu = i0 + 700; tete.position.set(...pt(vu)); T.effacer(G); T.trait(G, 0, 0, 60, 0, '#E2E8F0', 1); const X = [], Y = []; for (let i = 0; i <= 1500; i += 3) { X.push(i * dt); Y.push(x(i0 + i)); } T.courbe(G, X, Y, C.bleu, 1.6);
    const d = Math.round(tau / dt); [0, 1, 2].forEach(j => { const i = 700 + j * d; T.trait(G, i * dt, -11, i * dt, 13, 'rgba(151,14,83,.3)', 1); T.rond(G, i * dt, x(i0 + i), 4.5, C.rose, '#fff'); });
  }
  T.animer(host, e => { q += e * 45; if (u !== but) { u = clamp(u + Math.sign(but - u) * e / 1.3, 0, 1); tracer(); } poser(); }, b); T.suivre(G, poser); tracer(); poser();
}

poser3d({ 'at-balle': Balle, 'at-pate': Pate, 'at-ruban': Ruban, 'at-rossler': Rossler, 'at-lorenz': Lorenz, 'at-nuage': Nuage, 'at-retards': Retards });
