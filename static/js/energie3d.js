/* Énergie cinétique et travail (physique/meca/energie) : les figures en 3D (outils : meca/outils3d.js).
   Conteneurs remplis par ce script :
     en3-toboggans   trois pistes, même départ : à chaque hauteur, une seule vitesse
     en3-gaz         une boule lancée dans un gaz : son énergie se disperse dans l'agitation des particules */
import { THREE, poser3d, creer, ciel, tour, mat, bille, boite, lecture, v3, D, T, TAU, nf } from './meca/outils3d.js';

const ROSE = '#E8597C', BLEU = '#4DA3E8', VERT = '#2FBF8F';

/* ------------------------------------------------------------------ 1. les toboggans */
function toboggans(host) {
  const S = creer(host, { ratio: 0.62, hMax: 500, manip: true, label: 'Trois billes glissent sur trois toboggans partis de la même hauteur. À chaque hauteur, elles ont toutes la même vitesse.' });
  if (!S) return; host.classList.remove('ca-scene');
  const G = S.scene, H = 2, g = 9.8, P = [];
  const pts = [
    [[0, 2, 1.35], [0.35, 1.8, 1.35], [1.6, 1.0, 1.35], [2.75, 0.24, 1.35], [3.3, 0.06, 1.35], [4.4, 0.06, 1.35]],
    [[0, 2, 0], [0.3, 1.75, 0], [0.75, 0.75, 0], [1.3, 0.3, 0], [1.95, 0.95, 0], [2.45, 1.2, 0], [2.95, 0.7, 0], [3.4, 0.12, 0], [3.85, 0.06, 0], [4.4, 0.06, 0]],
    []];
  for (let i = 0; i <= 44; i++) { const a = i / 44 * 2.5 * TAU, c = 1.35; pts[2].push([c - 0.62 * Math.cos(a) + 0.35 * i / 44, 2 - 1.86 * i / 44, -1.75 - 0.62 * Math.sin(a)]); }
  pts[2].unshift([0.7, 2.02, -1.4]); pts[2].push([2.75, 0.09, -1.6], [3.3, 0.06, -1.5], [4.4, 0.06, -1.4]);
  const cols = [ROSE, BLEU, VERT], rail = mat('#C3CEDC', { roughness: 0.5 });
  pts.forEach((p, i) => {
    const c = new THREE.CatmullRomCurve3(p.map(q => v3(...q)), false, 'centripetal'), N = 900, tab = c.getSpacedPoints(N), L = c.getLength();
    [-1, 1].forEach(s => { const q = []; for (let k = 0; k <= 220; k++) { const u = k / 220, a = c.getPointAt(u), t = c.getTangentAt(u), n = v3(-t.z, 0, t.x).normalize(); q.push(a.addScaledVector(n, 0.055 * s)); } const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q), 260, 0.018, 8), i === 0 ? mat('#C98A9A') : i === 1 ? mat('#7FA6C9') : mat('#7DB5A2')); m.castShadow = true; G.add(m); });
    for (let k = 0; k < 5; k++) { const a = c.getPointAt((k + 0.05) / 5.2); if (a.y > 0.3) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, a.y, 8), rail); m.position.set(a.x, a.y / 2, a.z); G.add(m); } }
    P.push({ tab, L, N, b: bille(G, 0.085, cols[i]), s: 0, v: 0, y: H, vn: null });
  });
  const plan = new THREE.Mesh(new THREE.PlaneGeometry(5.1, 4.5), new THREE.MeshBasicMaterial({ color: '#4F96D6', transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false })); plan.rotation.x = -Math.PI / 2; plan.position.set(2.15, 0, -0.45); G.add(plan);
  const bord = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([v3(-2.55, 0, -2.25), v3(2.55, 0, -2.25), v3(2.55, 0, 2.25), v3(-2.55, 0, 2.25)]), new THREE.LineBasicMaterial({ color: '#2F7FC2' })); bord.position.set(2.15, 0, -0.45); G.add(bord);
  S.cadrer(boite(-0.1, 4.45, 0, 2.05, -2.4, 1.45), v3(2.1, 0.8, -0.4), 27, 18);
  let niv = 1, fin = 0;
  function place(p) { const f = Math.min(1, p.s / p.L) * p.N, i = Math.min(p.N - 1, Math.floor(f)), a = p.tab[i].clone().lerp(p.tab[i + 1], f - i); p.y = a.y; p.b.position.set(a.x, a.y + 0.085, a.z); }
  function lancer() { fin = 0; P.forEach(p => { p.s = 0; p.v = 0; p.vn = null; place(p); }); ecrire(); }
  function ecrire() { lire(P.map(p => p.vn === null ? '…' : nf(p.vn, 1) + '&nbsp;m/s').concat([nf(Math.sqrt(2 * g * (H - niv)), 1) + '&nbsp;m/s'])); }
  function pas(dt) {
    let reste = false; const n = 12, h = dt * 0.5 / n;
    P.forEach(p => { for (let i = 0; i < n && p.s < p.L; i++) { const y0 = p.y; p.v = Math.sqrt(2 * g * Math.max(0.012, H - p.y)); p.s += p.v * h; place(p); if (y0 > niv && p.y <= niv && p.vn === null) { p.vn = Math.sqrt(2 * g * (H - niv)); p.b.scale.setScalar(1.5); } } p.b.scale.lerp(v3(1, 1, 1), 0.08); if (p.s < p.L) reste = true; });
    ecrire(); if (!reste && (fin += dt) > 2.5) lancer();
  }
  const lire = lecture(host, ['bille rose', 'bille bleue', 'bille verte', 'chute libre']), ctl = T.commandes(host), gr = T.grille(ctl), box = T.boutons(ctl);
  D.slider(gr, 'hauteur du plan bleu', 0.2, 1.8, 0.1, niv, v => nf(v, 1) + ' m', v => { niv = v; plan.position.y = bord.position.y = v; lancer(); }); plan.position.y = bord.position.y = niv;
  const an = T.animer(host, pas, box); D.bouton(box, '↺ Relancer', () => { lancer(); an.marche(true); }); tour(S, box); lancer(); if (T.calme) for (let i = 0; i < 90; i++) pas(1 / 60);
}

/* ------------------------------------------------------------------ 2. la boule dans un gaz : chocs élastiques boule-particules, parois élastiques */
function gaz(host) {
  const S = creer(host, { ratio: 0.56, hMax: 460, manip: true, label: 'Une boule lancée dans un gaz ralentit : son énergie passe aux particules, qui s\'agitent davantage.' });
  if (!S) return; ciel(S);
  const G = S.scene, N = 340, A = [1.15, 0.7, 0.7], R = 0.17, MB = 40, x = new Float32Array(3 * N), v = new Float32Array(3 * N), B = [0, 0, 0], V = [0, 0, 0];
  G.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.3, 1.4, 1.4)), new THREE.LineBasicMaterial({ color: '#8FB4E0' })));
  const bo = bille(G, R, BLEU), im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.02, 10, 8), new THREE.MeshBasicMaterial(), N), ob = new THREE.Object3D(), c1 = new THREE.Color('#7C8DB5'), c2 = new THREE.Color('#FFD23F'), c3 = new THREE.Color('#FF6A3D'), co = new THREE.Color(); im.frustumCulled = false; G.add(im);
  S.cadrer(boite(-1.15, 1.15, -0.7, 0.7, -0.7, 0.7), v3(0, 0, 0), 14, 22);
  const C = T.cadre(host, host.clientWidth < 480 ? 0.42 : 0.24, [0, 1, 0, 1], 'Énergie de la boule et énergie des particules au cours du temps.', 900), DUR = 14; C.cv.style.boxShadow = 'none'; C.cv.style.borderRadius = '0';
  let t, film, sens = 1, E0, arret = 0, k = 0; const g1 = () => T.gauss();
  function energies() { let e = 0; for (let i = 0; i < 3 * N; i++) e += v[i] * v[i]; return [MB * (V[0] ** 2 + V[1] ** 2 + V[2] ** 2) / 2, e / 2]; }
  function lancer() {
    B[0] = -0.85; B[1] = 0.1; B[2] = 0; V[0] = 1.7; V[1] = 0.55; V[2] = 0.35; t = 0; film = []; sens = 1; arret = 0;
    for (let i = 0; i < N; i++) { do { for (let c = 0; c < 3; c++) x[3 * i + c] = (2 * Math.random() - 1) * A[c] * 0.97; } while (Math.hypot(x[3 * i] - B[0], x[3 * i + 1] - B[1], x[3 * i + 2] - B[2]) < R + 0.03); for (let c = 0; c < 3; c++) v[3 * i + c] = 0.2 * g1(); }
    const e = energies(); E0 = e[0] + e[1]; note(); dessin();
  }
  function note() { const e = energies(), f = new Float32Array(2 * 3 * N + 5); f.set(x, 0); f.set(v, 3 * N); f.set([B[0], B[1], B[2], e[0], t], 6 * N); film.push(f); }
  function avance(dt) {
    const n = 4, h = dt / n;
    for (let s = 0; s < n; s++) {
      for (let c = 0; c < 3; c++) { B[c] += V[c] * h; if (Math.abs(B[c]) > A[c] - R && B[c] * V[c] > 0) V[c] = -V[c]; }
      for (let i = 0; i < N; i++) {
        const q = 3 * i; for (let c = 0; c < 3; c++) { x[q + c] += v[q + c] * h; if (Math.abs(x[q + c]) > A[c] && x[q + c] * v[q + c] > 0) v[q + c] = -v[q + c]; }
        const a = x[q] - B[0], b = x[q + 1] - B[1], c = x[q + 2] - B[2], r2 = a * a + b * b + c * c, r0 = R + 0.02;
        if (r2 < r0 * r0) { const r = Math.sqrt(r2) + 1e-9, w = ((v[q] - V[0]) * a + (v[q + 1] - V[1]) * b + (v[q + 2] - V[2]) * c) / r; if (w < 0) { const j = 2 * w * MB / (MB + 1); [a, b, c].forEach((z, m) => { v[q + m] -= j * z / r; V[m] += j * z / r / MB; }); } }
      }
    }
    t += dt; note();
  }
  function dessin() {
    const f = film[k = Math.min(film.length - 1, Math.max(0, k))], e = f[6 * N + 3], X = C.W, Hh = C.H, g = C.ctx, m = window.Meca;
    for (let i = 0; i < N; i++) { const q = 3 * i, s = Math.hypot(f[3 * N + q], f[3 * N + q + 1], f[3 * N + q + 2]) / 1.1; ob.position.set(f[q], f[q + 1], f[q + 2]); ob.updateMatrix(); im.setMatrixAt(i, ob.matrix); im.setColorAt(i, s < 0.6 ? co.copy(c1).lerp(c2, s / 0.6) : co.copy(c2).lerp(c3, Math.min(1, (s - 0.6) / 0.8))); }
    im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; bo.position.set(f[6 * N], f[6 * N + 1], f[6 * N + 2]);
    T.effacer(C); const y1 = Hh - 6, h = Hh - 14, px = z => 4 + (X - 8) * z / DUR; m.barre(g, 4, 8, X - 8, h, '#F3F6FA', 8);
    g.fillStyle = '#F2934E'; g.fillRect(4, 8, px(f[6 * N + 4]) - 4, h); g.fillStyle = '#2F7FC2'; g.beginPath(); g.moveTo(4, y1); film.slice(0, k + 1).forEach(z => g.lineTo(px(z[6 * N + 4]), y1 + 4 - h * z[6 * N + 3] / E0 - 2)); g.lineTo(px(f[6 * N + 4]), y1); g.closePath(); g.fill();
    if (f[6 * N + 4] > 4) { m.txt(g, 'énergie des particules', px(f[6 * N + 4]) - 10, 24, '#fff', 13, 'rgba(160,70,20,0.6)', 'right'); m.txt(g, 'énergie de la boule', 12, y1 - 14, '#fff', 13, 'rgba(20,60,110,0.6)', 'left'); }
    lire([nf(100 * e / E0, 0) + '&nbsp;%', nf(100 * (E0 - e) / E0, 0) + '&nbsp;%', sens > 0 ? 'à l\'endroit' : 'à l\'envers']);
  }
  const lire = lecture(host, ['énergie de la boule', 'énergie des particules', 'film']), ctl = T.commandes(host), box = T.boutons(ctl);
  const an = T.animer(host, dt => {
    if (sens > 0) { if (t < DUR) { avance(dt); k = film.length - 1; } else if ((arret += dt) > 3) { k = 0; lancer(); return; } else return; }
    else if (k > 0) k--; else if ((arret += dt) > 2) { lancer(); return; } else return;
    dessin();
  }, box);
  D.bouton(box, 'Passer le film à l\'envers', () => { sens = -1; arret = 0; t = DUR; an.marche(true); });
  D.bouton(box, '↺ Relancer', () => { k = 0; lancer(); an.marche(true); }); tour(S, box); T.suivre(C, () => dessin()); lancer(); if (T.calme) { for (let i = 0; i < 600; i++) avance(1 / 60); k = film.length - 1; dessin(); }
}

poser3d({ 'en3-toboggans': toboggans, 'en3-gaz': gaz });
