/* Cellules atmosphériques (physique/fluides/cellules) : la figure en 3D (outils : meca/outils3d.js).
   Conteneur rempli par ce script :
     ca3-ferrel   tranche d'atmosphère entre 15° et 75° nord : les dépressions entraînent la cellule de Ferrel, en trois temps
   Axes : x vers le nord (une unité = 15° de latitude, 45° au milieu), y vers le haut, z vers l'est, donc vers le lecteur. */
import { THREE, poser3d, creer, ciel, etoiles, tour, mat, fleche, etiquette, boite, v3, D, T, TAU } from './meca/outils3d.js';

const OR = '#FFC94D', CHAUD = '#FF9B5E', FROID = '#6EC6FF', NUIT = '#0B1838', ZM = 0.95;
const plafond = x => 1.34 - 0.36 * Math.pow((x + 2) / 4, 1.6);          // sommet de la couche où vit la météo, plus bas vers le pôle

function toile(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function degrade(g, w, l) { const d = g.createLinearGradient(0, 0, w, 0); l.forEach(q => d.addColorStop(q[0], q[1])); return d; }

/* le socle : savane, désert, forêts tempérées, neige */
function socle(G) {
  const tx = toile(1024, 486, (g, w, h) => {
    g.fillStyle = degrade(g, w, [[0, '#A9A95C'], [0.12, '#D2A95E'], [0.27, '#E3BC7A'], [0.4, '#A3B36C'], [0.53, '#5E9A62'], [0.68, '#3F7F68'], [0.82, '#86A9A2'], [0.95, '#E6EEF3'], [1, '#F4F8FB']]); g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { g.fillStyle = Math.random() < 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(20,40,30,0.06)'; g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, 6 + 26 * Math.random(), 4 + 12 * Math.random(), Math.PI * Math.random(), 0, TAU); g.fill(); }
  });
  const sol = new THREE.Mesh(new THREE.PlaneGeometry(4, 2 * ZM), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.95, envMapIntensity: 0.35 })); sol.rotation.x = -Math.PI / 2; sol.receiveShadow = true; G.add(sol);
  const b = new THREE.Mesh(new THREE.BoxGeometry(4, 0.1, 2 * ZM), mat('#4A3F3A', { roughness: 0.95 })); b.position.y = -0.052; G.add(b);
}
/* l'air : fond chaud à gauche, froid à droite, sous un plafond transparent */
function air(G) {
  const H = 1.4, tx = toile(1024, 360, (g, w, h) => {
    g.beginPath(); g.moveTo(0, h); for (let i = 0; i <= 60; i++) g.lineTo(w * i / 60, h * (1 - plafond(-2 + 4 * i / 60) / H)); g.lineTo(w, h); g.closePath(); g.clip();
    g.fillStyle = degrade(g, w, [[0, 'rgba(255,134,74,0.95)'], [0.35, 'rgba(232,140,128,0.85)'], [0.62, 'rgba(120,138,205,0.85)'], [1, 'rgba(66,150,232,0.95)']]); g.fillRect(0, 0, w, h);
    const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, 'rgba(11,24,56,0.72)'); v.addColorStop(0.75, 'rgba(11,24,56,0.12)'); v.addColorStop(1, 'rgba(255,255,255,0.12)'); g.fillStyle = v; g.fillRect(0, 0, w, h);
  });
  const fond = new THREE.Mesh(new THREE.PlaneGeometry(4, H), new THREE.MeshBasicMaterial({ map: tx, transparent: true, side: THREE.DoubleSide, depthWrite: false })); fond.position.set(0, H / 2, -ZM); fond.renderOrder = -2; G.add(fond);
  const nappe = new THREE.PlaneGeometry(4, 2 * ZM, 48, 1); nappe.rotateX(-Math.PI / 2); const p = nappe.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, plafond(p.getX(i)));
  const toit = new THREE.Mesh(nappe, new THREE.MeshBasicMaterial({ color: '#A9CBF5', transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false })); toit.renderOrder = -1; G.add(toit);
  const ml = new THREE.LineBasicMaterial({ color: '#BBD6F8', transparent: true, opacity: 0.55 });
  [-ZM, ZM].forEach(z => { const q = []; for (let i = 0; i <= 48; i++) q.push(v3(-2 + i / 12, plafond(-2 + i / 12), z)); G.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(q), ml)); });
}
/* une dépression : deux bras de nuages, couchés au-dessus du sol, qui tournent dans le sens direct vus d'en haut */
function depression(G, tx) {
  const g = new THREE.Group(), m = new THREE.SpriteMaterial({ map: tx, transparent: true, depthWrite: false });
  function nuage(x, y, z, t) { const s = new THREE.Sprite(m); s.position.set(x, y, z); s.scale.set(t, t * 0.72, 1); g.add(s); }
  for (let b = 0; b < 2; b++) for (let i = 0; i < 30; i++) { const r = 0.045 + 0.0125 * i, a = b * Math.PI - i * 0.125; for (let k = 0; k < 2; k++) nuage(r * Math.cos(a) + 0.04 * (Math.random() - 0.5), 0.035 * Math.random() + 0.09 * Math.exp(-r * 7), -r * Math.sin(a) + 0.04 * (Math.random() - 0.5), 0.085 + 0.1 * Math.sin(Math.PI * (i + 3) / 36)); }
  G.add(g); return { g, m };
}

function ferrel(host) {
  const et0 = host.clientWidth < 520, S = creer(host, { ratio: et0 ? 0.84 : 0.6, hMax: 520, manip: true, label: 'Tranche d\'atmosphère entre 15 et 75 degrés de latitude nord : les dépressions entraînent une cellule qui tourne à l\'envers.' });
  if (!S) return; ciel(S, NUIT); etoiles(S, 260, 30);
  const G = S.scene; socle(G); air(G);
  S.cadrer(boite(-1.9, 1.9, -0.22, 1.15, -0.9, 0.9), v3(0, 0.4, 0), 20, 25);
  function dire(s, taille, c, x, y, z) { const e = etiquette(s, taille * (et0 ? 1 : 1.25), c, false, NUIT); e.position.set(x, y, z); G.add(e); return e; }
  [[-1, '30°'], [0, '45°'], [1, '60°']].forEach(q => dire(q[1], 0.1, '#DCE7F7', q[0], -0.17, ZM));
  dire('air chaud', 0.11, CHAUD, -1.62, -0.17, ZM); dire('air froid', 0.11, FROID, 1.62, -0.17, ZM);

  /* les dépressions, qui dérivent vers l'est */
  const tn = toile(128, 128, g => { const d = g.createRadialGradient(64, 64, 2, 64, 64, 62); d.addColorStop(0, 'rgba(255,255,255,1)'); d.addColorStop(0.45, 'rgba(255,255,255,0.55)'); d.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = d; g.fillRect(0, 0, 128, 128); });
  const dep = [0, 1].map(() => depression(G, tn));
  /* 1. l'élan ramené vers 45° */
  const elan = []; [-0.5, 0.5].forEach(z => [-1, 1].forEach(s => [0, 1].forEach(i => elan.push({ f: fleche(G, OR, 0.016), s, z, k: i / 2 + (z > 0 ? 0.25 : 0) }))));
  const l1 = dire('élan vers l\'est', 0.12, OR, 0, 1.0, 0);
  /* 2. le courant-jet, l'élan qui descend, le vent d'ouest au sol */
  const yj = 1.04, jet = new THREE.Group(), lueur = [0.05, 0.09].map((r, i) => { const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 2 * ZM, 24, 1, true), new THREE.MeshBasicMaterial({ color: OR, transparent: true, opacity: i ? 0.13 : 0.3, depthWrite: false })); t.rotation.x = Math.PI / 2; t.position.y = yj; jet.add(t); return t; }); G.add(jet);
  const vj = [0, 1, 2].map(i => ({ f: fleche(G, '#FFE3A0', 0.024), x: 0, y: yj, k: i / 3, L: 0.5, v: 0.5 }));
  const vs = []; [-0.45, 0, 0.45].forEach((x, j) => [0, 1].forEach(i => vs.push({ f: fleche(G, OR, 0.019), x, y: 0.085, k: i / 2 + j * 0.17, L: 0.42, v: 0.22 })));
  const bas = [-0.45, 0.45].map((z, i) => ({ f: fleche(G, OR, 0.012), z, k: i / 2 }));
  const l2 = [dire('courant-jet', 0.12, OR, 0.1, 1.34, 0.3), dire('vent d\'ouest au sol', 0.12, OR, 1.22, 0.14, 0.4)];
  /* 3. la boucle */
  const po = v => Math.sign(v) * Math.pow(Math.abs(v), 0.55), rond = (a, e = 1, z = 0) => v3(0.95 * e * po(Math.cos(a)), 0.57 + 0.38 * e * po(Math.sin(a)), z);
  const pts = []; for (let i = 0; i < 120; i++) pts.push(rond(TAU * i / 120)); const courbe = new THREE.CatmullRomCurve3(pts, true), boucle = new THREE.Group(); G.add(boucle);
  const tube = new THREE.Mesh(new THREE.TubeGeometry(courbe, 240, 0.026, 12, true), mat('#8FD2FF', { opacity: 0.9 })); boucle.add(tube);
  const cones = [[0, 0.19, 0, -90, CHAUD], [0.95, 0.57, 0, 0, FROID], [0, 0.95, 0, 90, FROID], [-0.95, 0.57, 0, 180, CHAUD]].map(q => { const c = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.21, 24), mat(q[4])); c.position.set(q[0], q[1], q[2]); c.rotation.z = q[3] * Math.PI / 180; boucle.add(c); return c; });
  const N = 260, gr = [], im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.019, 10, 8), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.95 }), N), ob = new THREE.Object3D(), c1 = new THREE.Color('#FFA36B'), c2 = new THREE.Color('#8CD0FF'), co = new THREE.Color(); im.frustumCulled = false; G.add(im);
  for (let i = 0; i < N; i++) gr.push([TAU * Math.random(), 0.78 + 0.3 * Math.random(), (2 * Math.random() - 1) * ZM * 0.92, 0.8 + 0.4 * Math.random()]);
  const l3 = [dire('l\'air chaud descend', 0.11, CHAUD, et0 ? -1.3 : -1.52, 0.62, 0.3), dire('l\'air froid monte', 0.11, FROID, et0 ? 1.3 : 1.5, 0.62, 0.3)];

  let et = 1, t = 0; const a = [1, 0, 0];                               // a : présence de chaque temps, de 0 à 1
  const net = L => L > 0.13 ? L : 0;                                 // en deçà, la pointe serait écrasée
  function glisse(o, e) { const k = (t * o.v + o.k) % 1, z = -ZM + (2 * ZM - o.L) * k, L = net(o.L * e * Math.min(1, 6 * k, 6 * (1 - k))); o.f.mettre(v3(o.x, o.y, z), v3(o.x, o.y, z + L)); }
  function dessin() {
    dep.forEach((d, i) => { const P = 2.1, z = ((t * 0.11 + i * P / 2 + 0.55) % P) - P / 2; d.g.position.set(0.1 * Math.sin(2.2 * z + i), 0.16, z); d.g.rotation.y = t * 0.55 + i; d.m.opacity = (0.2 + 0.14 * a[0]) * Math.max(0, Math.min(1, (P / 2 - Math.abs(z)) * 3.2)); });
    elan.forEach(o => { const k = (t * 0.28 + o.k) % 1, x = o.s * (1.75 - 1.2 * k), L = net(0.42 * a[0] * Math.min(1, 5 * k, 5 * (1 - k))); o.f.mettre(v3(x, 0.52, o.z), v3(x - o.s * L, 0.52, o.z)); });
    const j = Math.max(a[1], a[2] * 0.9); jet.visible = j > 0.02; lueur.forEach((m, i) => { m.material.opacity = (i ? 0.13 : 0.3) * j; }); vj.forEach(o => glisse(o, j)); vs.forEach(o => glisse(o, j));
    bas.forEach(o => { const k = (t * 0.4 + o.k) % 1, y = 0.95 - 0.5 * k, L = net(0.3 * a[1] * Math.min(1, 5 * k, 5 * (1 - k))); o.f.mettre(v3(0, y, o.z), v3(0, y - L, o.z)); });
    boucle.visible = im.visible = a[2] > 0.02; tube.material.opacity = 0.9 * a[2]; cones.forEach(c => c.scale.setScalar(Math.max(0.01, a[2])));
    if (im.visible) { gr.forEach((q, i) => { const p = rond(q[0] + t * 0.42 * q[3], q[1], q[2]); ob.position.copy(p); ob.scale.setScalar(a[2]); ob.updateMatrix(); im.setMatrixAt(i, ob.matrix); im.setColorAt(i, co.copy(c1).lerp(c2, Math.max(0, Math.min(1, (p.x + 0.9) / 1.8)))); }); im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; }
    l1.material.opacity = a[0]; l2.forEach(l => { l.material.opacity = a[1]; }); l3.forEach(l => { l.material.opacity = a[2]; });
  }
  const TX = ['Les dépressions se forment vers 45° et leurs ondes ramènent vers cette latitude un élan dirigé vers l\'est.', 'Cet élan descend jusqu\'au sol&nbsp;: un vent d\'ouest y souffle en permanence, malgré le frottement.', 'Freiné au sol, le vent n\'est plus assez dévié pour longer les isobares&nbsp;: l\'air glisse vers le pôle, monte vers 60° et revient en altitude.'];
  const ct = T.commandes(host), b1 = T.boutons(ct), b2 = T.boutons(ct);
  T.choix(b1, [[1, '1. L\'élan'], [2, '2. Le vent au sol'], [3, '3. La boucle']], 1, v => { et = v; inf.innerHTML = TX[v - 1]; if (!an.anime) { a.forEach((_, i) => { a[i] = i === et - 1 ? 1 : 0; }); dessin(); } });
  const inf = T.infos(host, TX); inf.innerHTML = TX[0];
  const an = T.animer(host, dt => { t += dt; a.forEach((x, i) => { a[i] += ((i === et - 1 ? 1 : 0) - x) * Math.min(1, 5 * dt); }); dessin(); }, b2); tour(S, b2); t = 1.5; dessin();
}

poser3d({ 'ca3-ferrel': ferrel });
