/* Chute libre et paraboles (physique/meca/paraboles) : la gerbe en 3D (outils : meca/outils3d.js).
   Conteneur rempli par ce script :
     pa3-gerbe   projectiles lancés dans toutes les directions à la même vitesse, et surface de sûreté qui les coiffe
   Une unité de la scène vaut 10 m. */
import { THREE, poser3d, creer, ciel, etoiles, tour, mat, boite, lecture, etiquette, v3, D, T, TAU, nf } from './meca/outils3d.js';

function gerbe(host) {
  const S = creer(host, { ratio: 0.62, hMax: 520, manip: true, label: 'Une gerbe de projectiles partis du même point à la même vitesse. Une surface en forme de parabole les coiffe tous.' });
  if (!S) return; ciel(S); etoiles(S, 300, 30);
  const G = S.scene, g = 0.981, N = 900, ob = new THREE.Object3D();
  const sol = new THREE.Mesh(new THREE.CylinderGeometry(1.28, 1.28, 0.03, 90), mat('#2C4A78', { roughness: 0.9 })); sol.position.y = -0.016; G.add(sol);
  [0.25, 0.5, 0.75, 1].forEach(r => { const a = new THREE.Mesh(new THREE.TorusGeometry(r, 0.0022, 6, 120), new THREE.MeshBasicMaterial({ color: '#6E8FC4', transparent: true, opacity: 0.55 })); a.rotation.x = Math.PI / 2; a.position.y = 0.002; G.add(a); });
  const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0095, 8, 6), new THREE.MeshBasicMaterial(), N); im.frustumCulled = false; G.add(im);
  const pts = []; for (let i = 0; i <= 60; i++) pts.push(new THREE.Vector2(i / 60, 1 - (i / 60) ** 2));                            // rayon et hauteur, en unités de 2h et de h
  const dome = new THREE.Mesh(new THREE.LatheGeometry(pts, 96), new THREE.MeshBasicMaterial({ color: '#FF7C9C', transparent: true, opacity: 0.13, side: THREE.DoubleSide, depthWrite: false })); G.add(dome);
  const meri = new THREE.Group(), ml = new THREE.LineBasicMaterial({ color: '#FF9CB4', transparent: true, opacity: 0.5 }); for (let k = 0; k < 12; k++) { const a = k * TAU / 12; meri.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts.map(p => v3(p.x * Math.cos(a), p.y, p.x * Math.sin(a)))), ml)); } G.add(meri);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 1, 12), mat('#FFD23F')), tete = new THREE.Mesh(new THREE.SphereGeometry(0.024, 20, 14), mat('#FFD23F')), et = etiquette('à l\'abri au-dessus', 0.075, '#FFD23F', false, '#0B1838'); G.add(mast, tete, et);
  S.cadrer(boite(-1.1, 1.1, 0, 0.6, -0.75, 0.75), v3(0, 0.2, 0), 15, 0);
  let V = 10, d = 5, feu = false, t = 0; const u = [], c = new THREE.Color(), dep = new Float32Array(N);
  function tirer(i) { const y = 0.03 + 0.97 * Math.random(), a = TAU * Math.random(), r = Math.sqrt(1 - y * y); u[i] = [r * Math.cos(a), y, r * Math.sin(a)]; }
  function duree(i) { return 2 * V / 10 * u[i][1] / g; }
  for (let i = 0; i < N; i++) { tirer(i); dep[i] = -Math.random() * duree(i); }
  function regler() { const h = V * V / 200 / g; dome.scale.set(2 * h, h, 2 * h); meri.scale.set(2 * h, h, 2 * h); const x = d / 10, y = Math.max(0, h - x * x / 4 / h); mast.visible = y > 0.004; mast.scale.y = Math.max(0.001, y); mast.position.set(x, y / 2, 0); tete.position.set(x, y, 0); et.position.set(x + 0.02, y + 0.08, 0);
    lire([nf(10 * h, 1) + '&nbsp;m', nf(20 * h, 1) + '&nbsp;m', y > 0 ? nf(10 * y, 1) + '&nbsp;m' : 'jamais atteint']); }
  function dessin() {
    const v = V / 10;
    for (let i = 0; i < N; i++) {
      let a = t - dep[i]; if (!feu && a > duree(i)) { tirer(i); dep[i] = t; a = 0; }
      const q = u[i], y = v * q[1] * a - g * a * a / 2, ok = a >= 0 && y >= -0.001; ob.position.set(v * q[0] * a, y, v * q[2] * a); ob.scale.setScalar(ok ? 1 : 0.0001); ob.updateMatrix(); im.setMatrixAt(i, ob.matrix);
      im.setColorAt(i, c.setHSL(0.13 - 0.1 * Math.min(1, a / 2), 1, 0.72 - 0.12 * Math.min(1, a / 2)));
    }
    im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
  }
  const lire = lecture(host, ['hauteur maximale', 'portée au sol', 'danger au mât jusqu\'à']), ctl = T.commandes(host), gr = T.grille(ctl), b1 = T.boutons(ctl), b2 = T.boutons(ctl);
  D.slider(gr, 'vitesse des projectiles', 6, 10, 0.5, V, z => nf(z, 1) + ' m/s', z => { V = z; regler(); dessin(); });
  D.slider(gr, 'distance du mât', 0, 11, 0.5, d, z => nf(z, 1) + ' m', z => { d = z; regler(); });
  T.choix(b1, [['f', 'Fontaine'], ['e', 'Explosion']], 'f', z => { feu = z === 'e'; t = 0; for (let i = 0; i < N; i++) { tirer(i); dep[i] = feu ? 0 : -Math.random() * duree(i); } dessin(); });
  T.animer(host, dt => { t += dt * 0.55; if (feu && t > 2.6 * V / 10 / g * 0.85) { t = 0; for (let i = 0; i < N; i++) tirer(i); } dessin(); }, b2); tour(S, b2); regler(); dessin();
}

poser3d({ 'pa3-gerbe': gerbe });
