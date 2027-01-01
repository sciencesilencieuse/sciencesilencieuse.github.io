/* Page « Poursuites » (maths/geometrie/geo5) : la courbe de poursuite en vraie 3D (conteneur pu-chasse).
   Un chasseur part de plus haut que sa cible, un bombardier qui vole tout droit. Deux scènes de la même poursuite :
     à gauche, vue de l'extérieur : le cadre s'élargit pour contenir tout le chemin parcouru, et la scène se tourne ;
     à droite, vue de la tourelle du bombardier : le regard suit le chasseur, et ses positions passées restent en filigrane.
   Repère : x dans le sens du vol de la cible, y vers le haut. Une unité vaut dix mètres ; les avions sont agrandis.
   Module à charger en dernier, après dynsys.js et tqc/commun.js. */
import { THREE, creerScene } from '../scene3d.js?manip=2';
import { tube } from '../relatge/espace.js';

const D = window.Dyn, T = window.TQC, C = T.C, nf = D.nf, TAU = D.TAU;
const fr = h => h.replace(/ ([:;?!%])/g, '\u00a0$1');
const V = (x, y, z) => new THREE.Vector3(x, y, z), Y = V(0, 1, 0), X = V(1, 0, 0);
const mat = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.42, metalness: 0.08, envMapIntensity: 0.7 }, o));

/* ---------- les avions : nez vers +x, dessus vers +y ---------- */
function avion(couleur, bombardier, fantome) {
  const g = new THREE.Group(), helices = [], op = fantome ? { transparent: true, opacity: 0.2, depthWrite: false } : {};
  const m = mat(couleur, op), clair = mat(fantome ? couleur : '#DCE6EE', op), verre = mat('#BFE0F2', Object.assign({ roughness: 0.1, metalness: 0.2 }, fantome ? op : { transparent: true, opacity: 0.85 })), noir = mat('#27313D', op);
  const pose = (geo, ma, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, ma); o.position.set(x, y, z); o.castShadow = o.receiveShadow = !fantome; g.add(o); return o; };
  const fuseau = (pts, ma, y, z) => { const geo = new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(p => new THREE.Vector2(p[1], p[0]))).getPoints(40).map(p => new THREE.Vector2(Math.max(0, p.x), p.y)), 28); geo.rotateZ(-Math.PI / 2); return pose(geo, ma, 0, y, z); };
  const plaque = (pts, ep, debout) => {           // debout : dérive, dans le plan (x, y) ; sinon aile, dans le plan (x, z)
    const s = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1]))), geo = new THREE.ExtrudeGeometry(s, { depth: ep, bevelEnabled: true, bevelSize: 0.5 * ep, bevelThickness: 0.5 * ep, bevelSegments: 3, curveSegments: 20 });
    geo.translate(0, 0, -ep / 2); if (!debout) geo.rotateX(Math.PI / 2); return geo;
  };
  const ellipse = (cx, a, b) => Array.from({ length: 48 }, (_, i) => [cx + a * Math.cos(i * TAU / 48) * (Math.cos(i * TAU / 48) > 0 ? 0.7 : 1.15), b * Math.sin(i * TAU / 48)]);
  const helice = (x, y, z, r) => {
    const h = new THREE.Group(); h.position.set(x, y, z); g.add(h); helices.push(h);
    const q = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.03, 36), new THREE.MeshBasicMaterial({ color: '#F4F8FB', transparent: true, opacity: fantome ? 0.06 : 0.3, depthWrite: false })); q.rotation.z = Math.PI / 2; h.add(q);
    if (fantome) return;
    for (let k = 0; k < 3; k++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.06, r, 0.2), noir), a = k * TAU / 3; p.position.set(0.03, r / 2 * Math.cos(a), r / 2 * Math.sin(a)); p.rotation.x = a; h.add(p); }
    const c = new THREE.Mesh(new THREE.ConeGeometry(0.24 * r, 0.5 * r, 20), clair); c.rotation.z = -Math.PI / 2; c.position.x = 0.2 * r; h.add(c);
  };
  if (bombardier) {
    fuseau([[-9, 0.12], [-7, 0.5], [-3, 1], [2, 1.15], [6, 1.1], [8, 0.8], [8.9, 0.02]], m, 0, 0);
    pose(plaque([[3.4, 0], [3, 4], [1.9, 11.4], [1.3, 12], [0.2, 12], [-0.5, 4], [-0.9, 0], [-0.5, -4], [0.2, -12], [1.3, -12], [1.9, -11.4], [3, -4]], 0.3), m, 0, -0.1, 0);
    pose(plaque([[-6.6, 0], [-7.5, 4.1], [-8.5, 4.1], [-8.7, 0], [-8.5, -4.1], [-7.5, -4.1]], 0.18), m, 0, 0.25, 0);
    pose(plaque([[-5.6, 0.3], [-7.4, 3.4], [-8.7, 3.5], [-8.9, 0.2]], 0.18, true), m);
    [-4, 4].forEach(z => { fuseau([[-1.6, 0.05], [0.5, 0.6], [3, 0.8], [4.6, 0.62], [4.8, 0.02]], m, -0.15, z); helice(4.9, -0.15, z, 1.75); });
    const n = pose(new THREE.SphereGeometry(0.83, 24, 16), verre, 8, 0, 0); n.scale.set(1.15, 0.98, 0.98); const p = pose(new THREE.SphereGeometry(0.75, 24, 16), verre, 5.6, 0.85, 0); p.scale.set(1.7, 0.75, 0.8);
  } else {
    fuseau([[-5, 0.1], [-3.5, 0.38], [-0.5, 0.72], [2.6, 0.74], [4.3, 0.5], [4.5, 0.02]], m, 0, 0);
    pose(plaque(ellipse(1, 1.35, 6.2), 0.2), m, 0, -0.25, 0); pose(plaque(ellipse(-4, 0.75, 2.2), 0.12), m, 0, 0.15, 0);
    pose(plaque([[-3.1, 0.25], [-3.8, 1.7], [-4.5, 1.95], [-5, 1.5], [-5, 0]], 0.12, true), m);
    const p = pose(new THREE.SphereGeometry(0.5, 24, 16), verre, 0.3, 0.62, 0); p.scale.set(2, 0.95, 0.85); helice(4.55, 0, 0, 1.65);
  }
  const M = new THREE.Matrix4(), c = V(0, 0, 0), u = V(0, 0, 0), a = V(0, 0, 0);
  return { objet: g, helices, poser(p, avant, haut, e = 1) { a.copy(avant).normalize(); u.copy(haut).addScaledVector(a, -haut.dot(a)).normalize(); c.crossVectors(a, u); g.quaternion.setFromRotationMatrix(M.makeBasis(a, u, c)); g.position.copy(p); g.scale.setScalar(e); } };
}

/* ---------- le ciel et les nuages ---------- */
function ciel(r) {
  const c = document.createElement('canvas'); c.width = 4; c.height = 512; const g = c.getContext('2d'), q = g.createLinearGradient(0, 0, 0, 512);
  [[0, '#3F7DB8'], [0.3, '#6FA8D6'], [0.49, '#CFE3F1'], [0.52, '#E4EDF3'], [0.6, '#A9C8DF'], [1, '#6E9CC0']].forEach(k => q.addColorStop(k[0], k[1])); g.fillStyle = q; g.fillRect(0, 0, 4, 512);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const o = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, depthWrite: false, toneMapped: false })); o.renderOrder = -1; o.frustumCulled = false; return o;
}
/* mêmes nuages à chaque visite : tirage à graine fixe */
function hasard(s) { return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
function nuages(lieux) {
  const h = hasard(4242), n = 11, o = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#B9CDDD', emissiveIntensity: 0.42, envMapIntensity: 0.5 }), n * lieux.length), M = new THREE.Matrix4(); let k = 0;
  lieux.forEach(l => { const e = l[3]; for (let i = 0; i < n; i++) { const a = TAU * h(), d = Math.sqrt(h()), r = e * (0.62 - 0.34 * d) * (0.8 + 0.5 * h()); M.makeScale(r, 0.72 * r, r).setPosition(l[0] + 1.5 * e * d * Math.cos(a), l[1] + 0.25 * r, l[2] + e * d * Math.sin(a)); o.setMatrixAt(k++, M); } });
  o.frustumCulled = false; return o;
}
function semer(n, y0, y1, l, trou) { const h = hasard(97 + n), p = []; while (p.length < n) { const q = [-260 + 1900 * h(), y0 + (y1 - y0) * h(), l * (2 * h() - 1), 9 + 15 * h()]; if (Math.abs(q[2]) > trou) p.push(q); } return p; }

/* ---------- la figure ---------- */
function Chasse(host) {
  let n = 1.35, alt = 100, loin = 200, cap0 = 90, mode = 'suivre', t = 0, fini = false, duree = 1, h, c, d, haut, tr, L;
  const ARRET = 19, duo = T.duo(host), boite = (a, b) => new THREE.Box3(V(-a, -a, -b), V(a, a, b));

  /* vue de l'extérieur : tout est dans « monde », recentré et réduit pour tenir dans la scène */
  const A = creerScene(duo[0], { ratio: 1.05, hMax: 460, manip: true, label: 'Vue de l\'extérieur : le chasseur, parti de plus haut, et la cible qui vole tout droit' });
  const B = A && creerScene(duo[1], { ratio: 1.05, hMax: 460, label: 'Vue de la tourelle de la cible : le chasseur grossit, en glissant ou non vers la queue de l\'avion' });
  if (!A || !B) return;
  T.sous(duo[0], 'vue de l\'extérieur (à tourner)'); T.sous(duo[1], 'vue de la tourelle de l\'avion bleu');
  [A, B].forEach(S => { const cv = S.renderer.domElement; cv.style.display = 'block'; cv.style.width = '100%'; cv.style.borderRadius = '18px'; S.scene.children.forEach(o => { if (o.material && o.material.isShadowMaterial) o.visible = false; }); });
  A.cadrer(boite(1, 0.3), V(0, 0, 0), 15, -24); A.camera.far = 400; A.camera.updateProjectionMatrix(); A.scene.add(ciel(150));
  const monde = new THREE.Group(); A.scene.add(monde);
  monde.add(nuages(semer(76, -150, -75, 380, 0).concat(semer(26, -40, 120, 420, 210).filter(q => q[2] < 0))));
  const cibleA = avion(C.bleu, true), chasseurA = avion(C.rose, false); monde.add(cibleA.objet, chasseurA.objet);
  const route = tube(monde, C.bleu, 1, 40), courbe = tube(monde, C.rose, 1, 160);
  const NV = 17, vis = new THREE.BufferGeometry(), pv = new Float32Array(6 * (NV + 1)); vis.setAttribute('position', new THREE.BufferAttribute(pv, 3));
  const visees = new THREE.LineSegments(vis, new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.75 })); visees.frustumCulled = false; monde.add(visees);
  const ac = new THREE.BufferGeometry(), pa = new Float32Array(18); ac.setAttribute('position', new THREE.BufferAttribute(pa, 3));
  const altitude = new THREE.LineSegments(ac, new THREE.LineBasicMaterial({ color: '#22384D', transparent: true, opacity: 0.55 })); altitude.frustumCulled = false; monde.add(altitude);

  /* vue de la tourelle : la caméra du socle reste fixe, c'est « tete » qui tourne autour d'elle ; la cible y est immobile, les nuages défilent */
  B.camera.fov = 58; B.cadrer(boite(10, 10), V(0, 0, 0), 0, 0); B.camera.near = 0.3; B.camera.far = 5000; B.camera.updateProjectionMatrix(); B.renderer.domElement.style.pointerEvents = 'none';
  const tete = new THREE.Group(); tete.matrixAutoUpdate = false; B.scene.add(tete); tete.add(ciel(3000));
  const defile = nuages(semer(100, -190, -60, 420, 0).concat(semer(56, 60, 260, 420, 95))), cibleB = avion(C.bleu, true), chasseurB = avion(C.rose, false), fantomes = []; tete.add(defile, cibleB.objet, chasseurB.objet);
  const OEIL = V(-1, 3, 0), NF = 9; for (let i = 0; i < NF; i++) { const f = avion(C.rose, false, true); tete.add(f.objet); fantomes.push(f); }
  /* l'armature de la tourelle : elle est fixée à l'avion, et sert de repère au regard */
  const fer = mat('#54626F', { roughness: 0.6 }), R = 1.9;
  for (let k = 0; k < 4; k++) { const m = new THREE.Mesh(new THREE.TorusGeometry(R, 0.02, 8, 90, Math.PI), fer); m.position.copy(OEIL); m.rotation.y = (k + 0.5) * Math.PI / 4; tete.add(m); }
  [0, 0.62].forEach(y => { const m = new THREE.Mesh(new THREE.TorusGeometry(R * Math.sqrt(1 - y * y), 0.02, 8, 90), fer); m.position.copy(OEIL).add(V(0, R * y, 0)); m.rotation.x = Math.PI / 2; tete.add(m); });
  const soleils = [A, B].map(S => S.scene.children.find(o => o.isDirectionalLight));

  const phrases = [
    'Viser la cible : le chemin du chasseur vaut 2,22 fois la distance de départ. Vu du bombardier, il glisse vers la queue en grossissant.',
    'Viser le point de rencontre : le chemin du chasseur vaut 1,49 fois la distance de départ, au lieu de 2,22. Vu du bombardier, il grossit sans bouger.'];
  const info = T.infos(host, phrases), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
  D.slider(gr, 'éloignement de départ, à l\'horizontale', 500, 3000, 100, 10 * loin, v => nf(v, 0) + ' m', v => { loin = v / 10; neuf(); });
  D.slider(gr, 'altitude de départ, comptée depuis la cible', 0, 1500, 50, 10 * alt, v => '+ ' + nf(v, 0) + ' m', v => { alt = v / 10; neuf(); });
  const g2 = T.grille(ctl);
  D.slider(g2, 'direction de l\'attaque, comptée depuis l\'avant', 20, 160, 5, cap0, v => nf(v, 0) + '°', v => { cap0 = v; neuf(); });
  D.slider(g2, 'vitesse du chasseur, comparée à celle de sa cible', 1.2, 2.5, 0.05, n, v => '× ' + nf(v, 2), v => { n = v; neuf(); });
  ctl.appendChild(b);
  T.choix(b, [['suivre', 'Viser la cible'], ['couper', 'Viser le point de rencontre']], mode, v => { mode = v; neuf(); });
  D.bouton(b, '↺ Rejouer', neuf);

  /* direction du chasseur : vers la cible, ou vers le point où elle sera (la composante perpendiculaire à la visée est alors la même que celle de la cible) */
  function direction(h, c) { const r = c.clone().sub(h).normalize(); if (mode === 'suivre') return r; const p = X.clone().addScaledVector(r, -X.dot(r)), q = p.lengthSq() / n / n; return p.divideScalar(n).addScaledVector(r, Math.sqrt(Math.max(0, 1 - q))); }
  function neuf() {
    const a = cap0 * Math.PI / 180; h = V(loin * Math.cos(a), alt, -loin * Math.sin(a)); c = V(0, 0, 0);
    const D0 = h.length(), k = -h.x / D0; L = { suivre: n * (n + k) / (n * n - 1), couper: n * (k + Math.sqrt(k * k + n * n - 1)) / (n * n - 1) };
    duree = L[mode] * D0 / n; d = direction(h, c); haut = Y.clone(); tr = [[0, h.clone(), d.clone(), haut.clone()]]; t = 0; fini = false; an.marche(!T.calme); if (T.calme) while (!fini) avancer(duree / 400); dessiner();
  }
  function avancer(dt) {
    const k = 10; for (let i = 0; i < k && !fini; i++) {
      const e = dt / k, v = direction(h, c), vire = v.clone().sub(d).divideScalar(e); d = v; h.addScaledVector(d, n * e); c.x += e; t += e;
      haut.lerp(Y.clone().addScaledVector(vire, 26), Math.min(1, 0.12 * e)).normalize();          // l'avion s'incline dans son virage
      if (h.distanceTo(c) < ARRET) fini = true;
    }
    tr.push([t, h.clone(), d.clone(), haut.clone()]);
  }
  function a(s) {                                      // état passé, à l'instant s
    let i = 0, j = tr.length - 1; while (j - i > 1) { const m = (i + j) >> 1; if (tr[m][0] <= s) i = m; else j = m; }
    const p = tr[i], q = tr[j], f = q[0] > p[0] ? Math.min(1, Math.max(0, (s - p[0]) / (q[0] - p[0]))) : 0; return [p[1].clone().lerp(q[1], f), p[2], p[3]];
  }
  const M = new THREE.Matrix4(), Q = new THREE.Matrix4();
  function dessiner() {
    const h0 = tr[0][1];
    /* extérieur : boîte de tout le chemin parcouru */
    const bx = new THREE.Box3().setFromPoints([h0, V(0, 0, 0), h, c]), m = bx.getCenter(V(0, 0, 0)), s = bx.getSize(V(0, 0, 0)), ech = Math.max(s.x + 0.4 * s.z, s.y * 1.05 + 0.25 * s.z, 60) / 2 * 1.12 + 9, gros = Math.max(1, ech / 48), ep = ech / 130;
    monde.scale.setScalar(1 / ech); monde.position.copy(m).multiplyScalar(-1 / ech);
    cibleA.poser(c, X, Y, gros); chasseurA.poser(h, d, haut, gros);
    [route, courbe].forEach(o => { o.objet.visible = t > 0; });
    if (t > 0) { const g = w => w.toArray(); route.tracer(w => [c.x * w, 0, 0]); courbe.tracer(w => g(a(t * w)[0])); [[route, 41, w => V(c.x * w, 0, 0)], [courbe, 161, w => a(t * w)[0]]].forEach(o => epaissir(o[0].objet, o[1], o[2], ep)); }
    let k = 0; const seg = (p, q) => { [p.x, p.y, p.z, q.x, q.y, q.z].forEach(v => { pv[k++] = v; }); };
    for (let i = 0; i < NV; i++) { const ti = i * duree / NV; if (ti <= t) seg(a(ti)[0], V(ti, 0, 0)); } seg(h, c); vis.setDrawRange(0, k / 3); vis.attributes.position.needsUpdate = true;
    [h0, V(h0.x, 0, h0.z), V(h0.x, 0, h0.z), V(0, 0, 0)].forEach((p, i) => p.toArray(pa, 3 * i)); ac.setDrawRange(0, 4); ac.attributes.position.needsUpdate = true; altitude.visible = alt > 0;

    /* tourelle : tout est vu depuis la cible */
    const rel = h.clone().sub(c); cibleB.poser(V(0, 0, 0), X, Y); chasseurB.poser(rel, d, haut); defile.position.x = -c.x;
    fantomes.forEach((f, i) => { const ti = i * duree / NF, v = ti < t - 0.4 * duree / NF; f.objet.visible = v; if (v) { const e = a(ti); f.poser(e[0].sub(V(ti, 0, 0)), e[1], e[2]); } });
    /* le regard : surtout vers le chasseur, un peu vers son point de départ, pour garder le chemin dans le champ */
    const w = rel.clone().sub(OEIL).normalize(), w0 = h0.clone().sub(OEIL).normalize(), ang = w.angleTo(w0), vers = ang < 1e-3 ? w : w.clone().multiplyScalar(Math.sin(0.8 * ang)).addScaledVector(w0, Math.sin(0.2 * ang)).normalize();
    M.lookAt(OEIL, OEIL.clone().add(vers), Y).setPosition(OEIL).invert(); B.camera.updateMatrixWorld(); tete.matrix.copy(Q.copy(B.camera.matrixWorld)).multiply(M); tete.matrixWorldNeedsUpdate = true;
    soleils[1].position.copy(V(-0.3, 1, 0.35).transformDirection(tete.matrix)).multiplyScalar(60); soleils[1].target.position.set(0, 0, 0);
    [cibleA, chasseurA, cibleB, chasseurB].forEach(o => o.helices.forEach(q => { q.rotation.x = 2.3 * t; }));
    info.innerHTML = fr(mode === 'suivre' ? 'Viser la cible : le chemin du chasseur vaut <b>' + nf(L.suivre, 2) + '\u00a0fois</b> la distance de départ. Vu du bombardier, il glisse vers la queue en grossissant.' : 'Viser le point de rencontre : le chemin du chasseur vaut <b>' + nf(L.couper, 2) + '\u00a0fois</b> la distance de départ, au lieu de ' + nf(L.suivre, 2) + '. Vu du bombardier, il grossit sans bouger.');
  }
  /* les tubes ont un rayon de 1 : on le ramène à une épaisseur constante à l'écran */
  function epaissir(objet, N, f, ep) { const P = objet.geometry.attributes.position, Nn = objet.geometry.attributes.normal; for (let i = 0; i < N; i++) { const p = f(i / (N - 1)); for (let j = 0; j < 8; j++) { const q = 8 * i + j; P.setXYZ(q, p.x + ep * Nn.getX(q), p.y + ep * Nn.getY(q), p.z + ep * Nn.getZ(q)); } } P.needsUpdate = true; }

  const an = T.animer(host, dt => { if (fini) { an.marche(false); return; } avancer(dt * duree / 8); dessiner(); }, null, false);
  new ResizeObserver(() => { if (tr) dessiner(); }).observe(host); neuf();
}

T.poser({ 'pu-chasse': Chasse });
