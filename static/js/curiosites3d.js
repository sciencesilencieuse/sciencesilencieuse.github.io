/* Curiosités en mécanique terrestre (physique/meca/curiosites) : les figures en 3D (outils : meca/outils3d.js).
   Conteneurs remplis par ce script :
     cu3-tunnels    trois billes : tunnel central, tunnel en biais, orbite rasante     cu3-frein      satellite freiné et son jumeau
     cu3-marees     bourrelets de la Lune et du Soleil au fil du mois                 cu3-roche      lune de gravats (calcul à N corps)
     cu3-foucault   part verticale de la rotation, pendule et sillon dans le sable
   Axes de three.js : y vers le haut (axe des pôles) ; vu d'en haut, le sens direct est le sens inverse des aiguilles d'une montre. */
import { THREE, poser3d, creer, ciel, etoiles, tour, mat, bille, anneau, fleche, trace, etiquette, terre, geo, boite, lecture, v3, Y, D, T, TAU, RAD, nf } from './meca/outils3d.js';

const NUIT = '#0B1838', ROSE = '#FF5C86', OR = '#FFD23F', CIEL = '#7CC4FF', VERT = '#4FD8A6';
const O = v3(0, 0, 0);
const heure = h => { const m = Math.round(h * 60); return Math.floor(m / 60) + '&nbsp;h&nbsp;' + String(m % 60).padStart(2, '0'); };
/* matériau visible à travers les autres objets */
const voile = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthTest: false, depthWrite: false });
function texture(w, h, dessin) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; dessin(cv.getContext('2d')); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function alea(g) { let s = g; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }

/* ------------------------------------------------------------------ 1. les tunnels */
function tunnels(host) {
  const S = creer(host, { ratio: 0.68, hMax: 520, manip: true, label: 'Demi-Terre : une bille tombe dans un tunnel central, une autre glisse dans un tunnel en biais, une troisième tourne au ras du sol. Elles finissent leur trajet au même instant.' });
  if (!S) return; ciel(S); etoiles(S, 400, 30); S.renderer.localClippingEnabled = true;
  const G = S.scene, t0 = terre(1); t0.rotation.y = -1.35; t0.material.clippingPlanes = [new THREE.Plane(v3(0, 0, -1), 0), new THREE.Plane(v3(-1, 0, 0), 0)]; t0.material.clipIntersection = true; G.add(t0);     // il manque le quart x > 0, z > 0
  const roche = texture(512, 512, g => { const d = g.createRadialGradient(256, 256, 10, 256, 256, 256); d.addColorStop(0, '#F3CB93'); d.addColorStop(0.75, '#D49A62'); d.addColorStop(1, '#A96F42'); g.fillStyle = d; g.fillRect(0, 0, 512, 512); const h = alea(7); for (let i = 0; i < 900; i++) { g.fillStyle = h() < 0.5 ? 'rgba(90,50,25,0.10)' : 'rgba(255,240,215,0.14)'; g.beginPath(); g.arc(h() * 512, h() * 512, 1 + 4 * h(), 0, TAU); g.fill(); } });
  [0, -Math.PI / 2].forEach(b => { const f = new THREE.Mesh(new THREE.CircleGeometry(1, 64, -Math.PI / 2, Math.PI), new THREE.MeshStandardMaterial({ map: roche, roughness: 0.95, envMapIntensity: 0.4, side: THREE.DoubleSide })); f.rotation.y = b; G.add(f); });
  const galerie = () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.115, 1), new THREE.MeshBasicMaterial({ color: '#3A2418' })); G.add(m); return m; };
  const g2 = galerie(); G.add(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.99, 24), new THREE.MeshBasicMaterial({ color: '#3A2418' })));
  const orb = new THREE.Mesh(new THREE.TorusGeometry(1.045, 0.005, 8, 160), new THREE.MeshBasicMaterial({ color: VERT, transparent: true, opacity: 0.6 })); G.add(orb);
  const R = 0.05, bc = bille(G, R, ROSE), bb = bille(G, R, '#4DA3E8'), bo = bille(G, R, VERT), bf = new THREE.Mesh(bo.geometry, voile(VERT, 0.35)), om = trace(G, VERT, 0.006, 60); om.m.material = voile(VERT, 0.8); om.m.renderOrder = 5; bo.add(bf); bf.renderOrder = 5;
  S.cadrer(boite(-1.02, 1.02, -1.08, 1.08, -0.3, 0.3), v3(0, 0, 0), 12, 32);
  const DEMI = 42.2, V0 = 7.905;                     // un aller, en minutes ; vitesse d'un satellite rasant, en km/s
  let a = 100, t = 0, halte = 0, ombre = false;      // t : en allers
  function poser() {
    const c = Math.cos(Math.PI * t), s = Math.sin(Math.PI * t), bx = Math.sin(a * RAD), by = Math.cos(a * RAD), mx = bx / 2, my = (1 + by) / 2, L = Math.hypot(bx, by - 1);
    g2.scale.y = L; g2.position.set(mx, my, 0.006); g2.rotation.z = Math.atan2(bx, 1 - by);
    bc.position.set(0.035, c, 0.045); bb.position.set(mx + (0 - mx) * c, my + (1 - my) * c, 0.03); bo.position.set(1.045 * s, 1.045 * c, 0.03);
    om.vider(); if (ombre) { const n = Math.max(1, Math.round(Math.abs(1.045 * s) / 0.09)); for (let i = 0; i < n; i++) { om.ajouter(v3(1.045 * s * i / n, c * 1.02, 0.03), 0); } om.ajouter(v3(1.045 * s, c * 1.03, 0.03), 0); }
    const q = Math.abs(s); lire([nf(t * DEMI, 0) + '&nbsp;min', nf(q * V0, 1) + '&nbsp;km/s', nf(q * V0 * L / 2, 1) + '&nbsp;km/s', nf(V0, 1) + '&nbsp;km/s']);
  }
  const lire = lecture(host, ['temps écoulé', 'tunnel central', 'tunnel en biais', 'ras du sol']), ctl = T.commandes(host), gr = T.grille(ctl), box = T.boutons(ctl);
  D.slider(gr, 'arrivée du tunnel en biais', 40, 160, 5, a, v => v + '°', v => { a = v; poser(); });
  const an = T.animer(host, dt => {
    if (halte > 0) { halte -= dt; return; }
    const n = Math.floor(t + 1e-9); t += dt / 6; if (Math.floor(t) > n) { t = n + 1; halte = 0.9; if (t >= 2) { poser(); t = 0; } }
    poser();
  }, box);
  D.bouton(box, '↺ Relancer', () => { t = 0; halte = 0; an.marche(true); poser(); });
  const bm = D.bouton(box, 'Ombre', () => { ombre = !ombre; bm.setAttribute('aria-pressed', ombre); poser(); }); bm.setAttribute('aria-pressed', 'false'); tour(S, box);
  if (T.calme) t = 0.35; poser();
}

/* ------------------------------------------------------------------ 2. le satellite freiné : unités où GM = 1 et R = 1 */
function satellite(c) {
  const g = new THREE.Group(), p = new THREE.BoxGeometry(0.075, 0.006, 0.05), m = mat('#3B6EA8', { roughness: 0.35 });
  g.add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.05), mat(c))); [-1, 1].forEach(s => { const q = new THREE.Mesh(p, m); q.position.x = 0.072 * s; g.add(q); }); return g;
}
function frein(host) {
  const S = creer(host, { ratio: 0.7, hMax: 520, manip: true, label: 'Deux satellites partent ensemble. Celui que l\'air freine descend, va plus vite et prend de l\'avance.' });
  if (!S) return; ciel(S); etoiles(S, 400, 30);
  const G = S.scene, gl = terre(1), R0 = 1.5, V = 7.905; G.add(gl);
  const air = new THREE.Mesh(new THREE.SphereGeometry(1.06, 64, 40), new THREE.MeshBasicMaterial({ color: '#7CC4FF', transparent: true, opacity: 0.12, depthWrite: false })); G.add(air);
  const M = new THREE.Group(); M.rotation.z = 0.28; G.add(M); const ref = anneau(M, R0, '#CBD5E1', 0.0035, 0.55);
  const A = satellite('#FFFFFF'), B = satellite(ROSE), tr = trace(M, ROSE, 0.0055, 1800), fr = fleche(M, OR, 0.02), po = fleche(M, CIEL, 0.02); M.add(A, B); A.scale.setScalar(1.7); B.scale.setScalar(1.7);
  const ef = etiquette('air', 0.17, OR, false, NUIT), ep = etiquette('poids', 0.17, CIEL, false, NUIT); M.add(ef, ep);
  S.cadrer(boite(-1.5, 1.5, -0.75, 0.75, -0.75, 0.75), v3(0, 0, 0), 34, 20);
  let q, th, t, k = 1, fin, lap;
  const acc = (s, kd) => { const r3 = Math.hypot(s[0], s[1]) ** 3, v = Math.hypot(s[2], s[3]); return [s[2], s[3], -s[0] / r3 - kd * s[2] / v, -s[1] / r3 - kd * s[3] / v]; };
  function rk(s, h, kd) { const z = (d, e) => s.map((x, i) => x + e * d[i]), a = acc(s, kd), b = acc(z(a, h / 2), kd), c = acc(z(b, h / 2), kd), d = acc(z(c, h), kd); return s.map((x, i) => x + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i])); }
  const place = (x, y) => v3(x, 0, -y);
  function lancer() { q = [R0, 0, 0, 1 / Math.sqrt(R0)]; th = 0; t = 0; fin = 0; lap = [0, 0]; tr.vider(); poser(); }
  function poser() {
    const r = Math.hypot(q[0], q[1]), v = Math.hypot(q[2], q[3]), p = place(q[0], q[1]), u = place(q[2] / v, q[3] / v), n = p.clone().normalize();
    B.position.copy(p); B.rotation.y = Math.atan2(q[1], q[0]); A.position.copy(place(R0 * Math.cos(th), R0 * Math.sin(th))); A.rotation.y = th;
    const o = p.clone().addScaledVector(n, 0.1); fr.mettre(o, o.clone().addScaledVector(u, -0.27)); po.mettre(o, o.clone().addScaledVector(u, 0.54));
    ef.position.copy(o).addScaledVector(u, -0.3).addScaledVector(n, 0.13); ep.position.copy(o).addScaledVector(u, 0.55).addScaledVector(n, 0.15);
    lire([nf((r - 1) * 6371, 0) + '&nbsp;km', nf(v * V, 2) + '&nbsp;km/s', nf(V / Math.sqrt(R0), 2) + '&nbsp;km/s', nf(Math.max(0, lap[0] - th) / TAU, 1) + '&nbsp;tour' + ((lap[0] - th) / TAU >= 2 ? 's' : '')]);
  }
  function pas(dt) {
    const r = Math.hypot(q[0], q[1]); if (r < 1.035) { if ((fin += dt) > 2.5) lancer(); return; }
    const h = dt * 1.9 / 3; for (let i = 0; i < 3; i++) { const a = Math.atan2(q[1], q[0]); q = rk(q, h, 0.0026 * k); let d = Math.atan2(q[1], q[0]) - a; if (d < -Math.PI) d += TAU; lap[0] += d; th += h / R0 ** 1.5; t += h; }
    tr.ajouter(place(q[0], q[1]), 0.03); poser();
  }
  const lire = lecture(host, ['altitude', 'vitesse', 'vitesse du jumeau', 'avance sur lui']), leg = D.el('div', 'co-leg', '<span><i style="background:#D9A400"></i>frottement de l\'air</span><span><i style="background:#4FA3DD"></i>part du poids le long de la trajectoire</span>'); host.appendChild(leg);
  const ctl = T.commandes(host), gr = T.grille(ctl), box = T.boutons(ctl);
  D.slider(gr, 'frottement', 0, 3, 0.5, 1, v => v === 0 ? 'aucun' : '× ' + nf(v, 1), v => { k = v; fr.visible = po.visible = ef.visible = ep.visible = v > 0; });
  const an = T.animer(host, dt => { pas(dt); if (!k) fr.visible = po.visible = false; }, box); D.bouton(box, '↺ Relancer', () => { lancer(); an.marche(true); }); tour(S, box);
  lancer(); if (T.calme) for (let i = 0; i < 600; i++) pas(1 / 30);
}

/* ------------------------------------------------------------------ 3. les marées au fil du mois */
function marees(host) {
  const S = creer(host, { ratio: 0.62, hMax: 500, manip: true, label: 'La Terre et son océan, étirés par la Lune et par le Soleil : grandes marées quand les astres sont alignés.' });
  if (!S) return; ciel(S); etoiles(S, 400, 40);
  const G = S.scene, gl = terre(1), DL = 2.6, port = bille(gl, 0.045, '#FF4D4D'); G.add(gl); port.position.copy(geo(20, 0, 1.0));
  const geoO = new THREE.SphereGeometry(1, 96, 64), base = geoO.attributes.position.array.slice(), oc = new THREE.Mesh(geoO, new THREE.MeshStandardMaterial({ color: '#4FA8F0', transparent: true, opacity: 0.42, roughness: 0.25, depthWrite: false, envMapIntensity: 0.6 })); G.add(oc);
  const lu = new THREE.Mesh(new THREE.SphereGeometry(0.2, 40, 28), new THREE.MeshStandardMaterial({ color: '#D5DAE3', roughness: 0.95, envMapIntensity: 0.25 })); G.add(lu); anneau(G, DL, '#CBD5E1', 0.004, 0.4);
  const so = new THREE.Group(); so.position.set(-4.1, 0, 0); G.add(so); so.add(new THREE.Mesh(new THREE.SphereGeometry(0.42, 40, 28), new THREE.MeshBasicMaterial({ color: '#FFD86B' })));
  const hal = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture(128, 128, g => { const d = g.createRadialGradient(64, 64, 10, 64, 64, 64); d.addColorStop(0, 'rgba(255,216,107,0.75)'); d.addColorStop(1, 'rgba(255,216,107,0)'); g.fillStyle = d; g.fillRect(0, 0, 128, 128); }), transparent: true, depthWrite: false })); hal.scale.set(2, 2, 1); so.add(hal);
  const el = etiquette('Lune', 0.26, '#E2E8F0', false, NUIT), es = etiquette('Soleil', 0.26, '#FFD86B', false, NUIT); G.add(el, es); es.position.set(-4.1, -0.72, 0);
  S.cadrer(boite(-4.6, 2.85, -0.9, 0.9, -2.6, 2.6), v3(-0.85, 0, 0), 36, 0);
  let j = 0, spin = 0; const MOIS = 29.53;
  const NOMS = [[1.8, 'nouvelle lune'], [5.6, 'premier croissant'], [9.2, 'premier quartier'], [12.9, 'gibbeuse'], [16.6, 'pleine lune'], [20.3, 'gibbeuse'], [24, 'dernier quartier'], [27.7, 'dernier croissant'], [40, 'nouvelle lune']];
  function poser() {
    const a = Math.PI + TAU * j / MOIS, l = v3(Math.cos(a), 0, -Math.sin(a)), P = geoO.attributes.position.array;      // à la nouvelle lune, la Lune est du côté du Soleil
    lu.position.copy(l).multiplyScalar(DL); el.position.copy(lu.position).add(v3(0, 0.38, 0)); gl.rotation.y = spin;
    for (let i = 0; i < base.length; i += 3) { const x = base[i], y = base[i + 1], z = base[i + 2], c = x * l.x + z * l.z, h = 1.075 + 0.12 * (3 * c * c - 1) / 2 + 0.055 * (3 * x * x - 1) / 2; P[i] = x * h; P[i + 1] = y * h; P[i + 2] = z * h; }
    geoO.attributes.position.needsUpdate = true; geoO.computeVertexNormals();
    const d = 2 * TAU * j / MOIS, m = Math.hypot(0.535 + 0.246 * Math.cos(d), 0.246 * Math.sin(d));                 // marnage à l'équateur, en m
    lire([NOMS.find(n => j < n[0])[1], m > 0.68 ? 'vives-eaux' : m < 0.4 ? 'mortes-eaux' : 'moyenne', nf(100 * m, 0) + '&nbsp;cm']);
  }
  const lire = lecture(host, ['Lune', 'marée', 'marnage en plein océan']), ctl = T.commandes(host), gr = T.grille(ctl), box = T.boutons(ctl);
  const cu = D.slider(gr, 'jours depuis la nouvelle lune', 0, 29.5, 0.5, 0, v => nf(v, 1), v => { j = v; poser(); });
  T.animer(host, dt => { spin += dt * TAU / 6; j = (j + dt / 2.4) % MOIS; cu.set(Math.round(j * 2) / 2); poser(); }, box);
  D.bouton(box, 'Alignés', () => { j = 14.77; cu.set(15); poser(); }); D.bouton(box, 'En quadrature', () => { j = 7.38; cu.set(7.5); poser(); }); tour(S, box); poser();
}

/* ------------------------------------------------------------------ 4. la lune de gravats : G M = 1, R = 1 ; masse d'un bloc = q rs³ / N */
function roche(host) {
  const S = creer(host, { ratio: 0.66, hMax: 520, manip: true, label: 'Une lune faite de blocs tourne autour d\'une planète. Sous la limite de Roche, les marées la dispersent en anneau.' });
  if (!S) return; ciel(S); etoiles(S, 400, 40);
  const G = S.scene, N = 180, rs = 0.13, a = rs * Math.cbrt(0.6 / N), DT = 0.02, KR = (TAU / (14 * DT)) ** 2 / 2, CA = 0.35 * Math.sqrt(2 * KR);
  const bandes = texture(16, 256, g => { const h = alea(11); let y = 0; while (y < 256) { const e = 5 + 16 * h(); g.fillStyle = ['#E9D3A6', '#D9BC86', '#F3E3C0', '#C9A56F', '#E2C795'][Math.floor(h() * 5)]; g.fillRect(0, y, 16, e + 1); y += e; } });
  G.add(new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), new THREE.MeshStandardMaterial({ map: bandes, roughness: 0.85, envMapIntensity: 0.45 })));
  const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(a * 1.12, 1), new THREE.MeshStandardMaterial({ roughness: 0.8, envMapIntensity: 0.6, flatShading: true }), N), ob = new THREE.Object3D(); im.frustumCulled = false; G.add(im);
  let lim = null, dist = 1.9, q = 1, x = new Float64Array(3 * N), v = new Float64Array(3 * N), f = new Float64Array(3 * N), vit = 1, t = 0, img = 0, part = 1, fin = 0, forme = null;
  /* gravité mutuelle, chocs amortis ; m : masse d'un bloc */
  function forces(m) {
    f.fill(0); const d2 = 4 * a * a;
    for (let i = 0; i < N; i++) { if (x[3 * i] > 1e5) continue; for (let j = i + 1; j < N; j++) {
      const dx = x[3 * j] - x[3 * i], dy = x[3 * j + 1] - x[3 * i + 1], dz = x[3 * j + 2] - x[3 * i + 2], r2 = dx * dx + dy * dy + dz * dz; if (r2 > 1e8) continue;
      const r = Math.sqrt(r2) + 1e-9; let k = m / (r2 > d2 ? r2 * r : d2 * 2 * a);
      if (r2 < d2) { const vn = ((v[3 * j] - v[3 * i]) * dx + (v[3 * j + 1] - v[3 * i + 1]) * dy + (v[3 * j + 2] - v[3 * i + 2]) * dz) / r; k += (-KR * (2 * a - r) + CA * vn) / r; }
      f[3 * i] += k * dx; f[3 * i + 1] += k * dy; f[3 * i + 2] += k * dz; f[3 * j] -= k * dx; f[3 * j + 1] -= k * dy; f[3 * j + 2] -= k * dz;
    } }
  }
  function tasser() {                                 // une fois pour toutes : un tas de blocs au repos sous sa propre gravité
    const h = alea(5), g = () => Math.sqrt(-2 * Math.log(h() + 1e-9)) * Math.cos(TAU * h());
    for (let i = 0; i < N; i++) { const p = v3(g(), g(), g()).setLength(1.15 * rs * Math.cbrt(h())); x[3 * i] = p.x; x[3 * i + 1] = p.y; x[3 * i + 2] = p.z; } v.fill(0);
    for (let n = 0; n < 420; n++) { forces(rs ** 3 / N); for (let i = 0; i < 3 * N; i++) { v[i] = (v[i] + DT * f[i]) * 0.97; x[i] += DT * v[i]; } }
    const c = [0, 0, 0]; x.forEach((z, i) => { c[i % 3] += z / N; }); forme = x.map((z, i) => z - c[i % 3]);
  }
  function lancer() {
    if (!forme) tasser(); const w = dist ** -1.5; t = 0; fin = 0; part = 1; img = 0;
    for (let i = 0; i < N; i++) { const X = forme[3 * i] + dist, Z = forme[3 * i + 2]; x[3 * i] = X; x[3 * i + 1] = forme[3 * i + 1]; x[3 * i + 2] = Z; v[3 * i] = w * Z; v[3 * i + 1] = 0; v[3 * i + 2] = -w * X; im.setColorAt(i, new THREE.Color(forme[3 * i] < 0 ? '#FF9A76' : '#9CC9F5')); }
    im.instanceColor.needsUpdate = true; if (lim) { G.remove(lim); lim.geometry.dispose(); } lim = anneau(G, limite(), OR, 0.008, 0.85); dessiner();
  }
  const limite = () => 2.44 / Math.cbrt(q);
  function amas() {                                   // part des blocs dans le plus gros amas
    const vu = new Uint8Array(N), s2 = (2.8 * a) ** 2; let best = 0;
    for (let s = 0; s < N; s++) { if (vu[s]) continue; const pile = [s]; vu[s] = 1; let n = 0; while (pile.length) { const i = pile.pop(); n++; for (let j = 0; j < N; j++) if (!vu[j] && (x[3 * j] - x[3 * i]) ** 2 + (x[3 * j + 1] - x[3 * i + 1]) ** 2 + (x[3 * j + 2] - x[3 * i + 2]) ** 2 < s2) { vu[j] = 1; pile.push(j); } } best = Math.max(best, n); }
    return best / N;
  }
  function dessiner() {
    for (let i = 0; i < N; i++) { ob.position.set(x[3 * i], x[3 * i + 1], x[3 * i + 2]); ob.rotation.set(i, 2 * i, 3 * i); ob.updateMatrix(); im.setMatrixAt(i, ob.matrix); } im.instanceMatrix.needsUpdate = true;
    lire([nf(dist, 1) + '&nbsp;rayon' + (dist >= 2 ? 's' : ''), nf(limite(), 2) + '&nbsp;rayons', nf(100 * part, 0) + '&nbsp;%', nf(t / (TAU * dist ** 1.5), 1)]);
  }
  function avance() {
    forces(q * rs ** 3 / N);
    for (let i = 0; i < N; i++) { const k = 3 * i, r = Math.hypot(x[k], x[k + 1], x[k + 2]); if (r > 1e5) continue; if (r < 1) { x[k] = 1e6 + i; v[k] = v[k + 1] = v[k + 2] = 0; continue; } const g = -1 / r ** 3; for (let c = 0; c < 3; c++) { v[k + c] += DT * (f[k + c] + g * x[k + c]); x[k + c] += DT * v[k + c]; } }
    t += DT;
  }
  const lire = lecture(host, ['distance de la lune', 'limite de Roche', 'blocs encore ensemble', 'tours effectués']), ctl = T.commandes(host), gr = T.grille(ctl), b1 = T.boutons(ctl), b2 = T.boutons(ctl);
  D.slider(gr, 'distance, en rayons de la planète', 1.4, 3.2, 0.1, dist, z => nf(z, 1), z => { dist = z; lancer(); });
  T.choix(b1, [[0.5, 'Lune deux fois moins dense'], [1, 'Aussi dense que la planète'], [2, 'Deux fois plus dense']], 1, z => { q = z; lancer(); });
  let reste = 0; const an = T.animer(host, dt => { reste = Math.min(reste + dt * 3.4 / DT, 8); while (reste >= 1) { avance(); reste--; } if (++img % 20 === 0) part = amas(); dessiner(); }, b2);
  D.bouton(b2, '↺ Relâcher', () => { lancer(); an.marche(true); }); tour(S, b2);
  S.cadrer(boite(-2.75, 2.75, -0.9, 0.9, -2.6, 2.6), v3(0, 0, 0), 40, 0); lancer(); if (T.calme) { for (let i = 0; i < 1500; i++) avance(); part = amas(); dessiner(); }
}

/* ------------------------------------------------------------------ 5. le pendule de Foucault */
function foucault(host) {
  const etroit = host.clientWidth < 520, S = creer(host, { ratio: etroit ? 1.62 : 0.56, hMax: 640, manip: true, label: 'À gauche, la Terre et la part verticale de sa rotation au lieu du pendule. À droite, le pendule dont le plan tourne par rapport au sol.' });
  if (!S) return; ciel(S); etoiles(S, 400, 40);
  const G = S.scene, E = new THREE.Group(), P = new THREE.Group(); G.add(E, P); E.position.copy(etroit ? v3(-0.1, 1.55, 0) : v3(-1.55, 0, 0)); P.position.copy(etroit ? v3(0, -1.75, 0) : v3(1.55, -0.85, 0)); E.rotation.y = -0.75;
  /* la Terre : le méridien de Paris est amené dans le plan (x, y) du groupe */
  const gl = terre(1); gl.rotation.y = 2.35 * RAD * -1; E.add(gl); trace(E, '#CBD5E1', 0.008, 4).ligne([v3(0, -1.22, 0), v3(0, 1.22, 0)]);
  const sol = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.014, 40), mat('#F2DFB3')), fo = fleche(E, '#FFFFFF', 0.018), fv = fleche(E, ROSE, 0.03), fh = fleche(E, '#8FA3C4', 0.014); E.add(sol);
  const mo = fo.children[0].material, mv = fv.children[0].material, mh = fh.children[0].material, eo = etiquette('rotation', etroit ? 0.13 : 0.17, '#FFFFFF', false, NUIT), ev = etiquette('part verticale', etroit ? 0.13 : 0.17, '#FF8FAC', false, NUIT); E.add(eo, ev);
  /* le sol et le pendule */
  const RS = 1.05, plat = new THREE.Group(); P.add(plat);
  const sable = texture(512, 512, g => { g.fillStyle = '#EBD6A6'; g.fillRect(0, 0, 512, 512); const h = alea(3); for (let i = 0; i < 5000; i++) { g.fillStyle = h() < 0.5 ? 'rgba(150,110,60,0.16)' : 'rgba(255,250,230,0.3)'; g.fillRect(h() * 512, h() * 512, 2, 2); } g.strokeStyle = '#8A6A3A'; for (let i = 0; i < 24; i++) { const b = i * TAU / 24, k = i % 6 ? 236 : 222; g.lineWidth = i % 6 ? 2 : 5; g.beginPath(); g.moveTo(256 + k * Math.cos(b), 256 + k * Math.sin(b)); g.lineTo(256 + 252 * Math.cos(b), 256 + 252 * Math.sin(b)); g.stroke(); } });
  const haut = new THREE.Mesh(new THREE.CylinderGeometry(RS, RS, 0.07, 80), [mat('#B89458'), new THREE.MeshStandardMaterial({ map: sable, roughness: 0.95, envMapIntensity: 0.45 }), mat('#8A6A3A')]); haut.position.y = -0.035; haut.receiveShadow = true; plat.add(haut);
  [['N', 0, -1], ['E', 1, 0], ['S', 0, 1], ['O', -1, 0]].forEach(([c, x, z]) => { const e = etiquette(c, 0.2, c === 'N' ? '#FF8FAC' : '#E2E8F0', false, NUIT); e.position.set(1.2 * x, 0.02, 1.2 * z); plat.add(e); });
  const sil = trace(plat, '#A87B3C', 0.008, 2600), HP = 1.95, AMP = 0.86, clou = bille(P, 0.035, '#CBD5E1'), masse = bille(P, 0.085, '#E8B53A'), fil = trace(P, '#E2E8F0', 0.006, 4); clou.position.set(0, HP, 0);
  S.cadrer(etroit ? boite(-1.3, 1.3, -1.95, 3.45, -0.8, 0.8) : boite(-2.75, 2.8, -1.1, 1.6, -1, 1), etroit ? v3(0, 0.72, 0) : v3(0, 0.2, 0), 24, 0);
  const JOUR = 23.9345; let lat = 49, h = 0, s = 0, phi = 0, etoile = false;
  function vecteurs() {
    const l = lat * RAD, r = v3(Math.cos(l), Math.sin(l), 0), n = v3(-Math.sin(l), Math.cos(l), 0), p = r.clone().multiplyScalar(1.01), L = 0.8, sv = Math.sin(l);
    sol.position.copy(p); sol.quaternion.setFromUnitVectors(Y, r); fo.mettre(p, p.clone().add(v3(0, L, 0))); fv.mettre(p, p.clone().addScaledVector(r, L * sv)); fh.mettre(p, p.clone().addScaledVector(n, L * Math.cos(l)));
    [mo, mv, mh].forEach(m => { m.depthTest = lat >= 0; }); [fo, fv, fh].forEach(f => f.children.forEach(c => { c.renderOrder = lat < 0 ? 6 : 0; }));
    eo.position.copy(p).add(v3(0.05, L + 0.13, 0)); eo.visible = Math.abs(sv) < 0.97; ev.visible = Math.abs(sv) > 0.12; ev.position.copy(p).addScaledVector(r, L * sv + (sv > 0 ? 0.16 : -0.16)).add(v3(0.3, 0, 0));
  }
  function raz() { h = s = phi = 0; sil.vider(); vecteurs(); poser(); }
  function poser() {
    const e = AMP * Math.cos(TAU * s), d = v3(Math.sin(phi), 0, -Math.cos(phi)), L = 1.8, m = d.clone().multiplyScalar(e); m.y = HP - Math.sqrt(L * L - e * e);
    plat.rotation.y = etoile ? phi : 0; const M = etoile ? v3(0, m.y, -e) : m; masse.position.copy(M); fil.ligne([v3(0, HP, 0), M]);
    const sv = Math.abs(Math.sin(lat * RAD)); lire([heure(h), nf(Math.abs(phi) / RAD, 0) + '°', sv < 1e-3 ? 'jamais' : heure(JOUR / sv)]);
  }
  function pas(dt) { const n = 4; for (let i = 0; i < n; i++) { s += dt / 2.2 / n; h += dt * 1.1 / n; phi += TAU * Math.sin(lat * RAD) * dt * 1.1 / n / JOUR; const e = AMP * Math.cos(TAU * s); sil.ajouter(v3(e * Math.sin(phi), 0.006, -e * Math.cos(phi)), 0.012); } poser(); }
  const lire = lecture(host, ['temps écoulé', 'le plan a tourné de', 'un tour complet en']), ctl = T.commandes(host), gr = T.grille(ctl), b0 = T.boutons(ctl), b1 = T.boutons(ctl), b2 = T.boutons(ctl);
  const cu = D.slider(gr, 'latitude', -90, 90, 1, lat, z => z === 0 ? '0°' : Math.abs(z) + '° ' + (z > 0 ? 'N' : 'S'), z => { lat = z; raz(); });
  [['Pôle Nord', 90], ['Paris', 49], ['Équateur', 0], ['Sydney', -34]].forEach(([n, z]) => D.bouton(b0, n, () => { lat = z; cu.set(z); raz(); }));
  T.choix(b1, [['s', 'Vu du sol'], ['e', 'Vu des étoiles']], 's', z => { etoile = z === 'e'; poser(); });
  const an = T.animer(host, pas, b2); D.bouton(b2, '↺ Recommencer', () => { raz(); an.marche(true); }); tour(S, b2); raz(); if (T.calme) for (let i = 0; i < 500; i++) pas(1 / 50);
}

poser3d({ 'cu3-tunnels': tunnels, 'cu3-frein': frein, 'cu3-marees': marees, 'cu3-roche': roche, 'cu3-foucault': foucault });
