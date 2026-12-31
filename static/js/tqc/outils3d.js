/* TQC : outils communs aux animations en vraie 3D (monopoles3d.js, tqc9-3d.js…), modules chargés en dernier sur leur page.
   Tout vient de deux boîtes à outils du site, réunies ici ; s'y ajoutent lettre, semis, cercle, sphereDeVerre et tamiser.
     quantique/outils3d.js   figure (la scène et ses étiquettes), Fleche, Tirets, Chemin, Revolution, bille, verre, mat
     relatge/espace.js       surface (nappe quadrillée) et tube (trait épais et lisse), dont les points sont des tableaux [x, y, z]
   Repère : z vers le haut. */
import { D, THREE, v3, verre, surSphere, Chemin } from '../quantique/outils3d.js';
export * from '../quantique/outils3d.js';
export { surface, tube } from '../relatge/espace.js?v=2';

/* une lettre blanche qui nous fait toujours face, à poser au centre d'une bille de rayon r */
export function lettre(objet, txt, r) {
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 128;
  g.fillStyle = '#fff'; g.font = '700 92px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 64, 70);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false, transparent: true })); s.scale.setScalar(1.5 * r); s.renderOrder = 9; objet.add(s); return s;
}
/* points répartis régulièrement sur la sphère de rayon 1 */
export function semis(n) { return Array.from({ length: n }, (_, k) => { const z = 1 - 2 * (k + 0.5) / n, w = Math.sqrt(1 - z * z), f = k * Math.PI * (3 - Math.sqrt(5)); return v3(w * Math.cos(f), w * Math.sin(f), z); }); }
/* cercle fermé, en volume */
export function cercle(parent, couleur, r, n = 96) { const c = new Chemin(parent, couleur, r, n + 1); return { voir: b => c.voir(b), poser(f) { const P = []; for (let k = 0; k <= n; k++) P.push(f(D.TAU * k / n)); c.poser(P); } }; }
/* lumière plus douce, pour garder la couleur des nappes et des objets clairs ; à appeler avant de les créer */
export function tamiser(F) { F.S.scene.children.forEach(o => { if (o.isLight) o.intensity *= 0.8; }); Promise.resolve().then(() => F.monde.traverse(o => [].concat(o.material || []).forEach(m => { if (m.envMapIntensity === 1) m.envMapIntensity = 0.62; }))); }
/* sphère de verre avec son équateur et deux méridiens */
export function sphereDeVerre(parent) {
  const g = new THREE.Group(); parent.add(g);
  [[0, 0], [Math.PI / 2, 0], [0, Math.PI / 2]].forEach((q, k) => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, k ? 0.006 : 0.009, 8, 128), surSphere('#5E7A94', 0.85, 0.25)); m.rotation.set(q[0], q[1], 0); g.add(m); });
  const boule = new THREE.Mesh(new THREE.SphereGeometry(0.995, 72, 48), verre('#C9DDEE', 0.07, 0.75)); boule.renderOrder = 5; g.add(boule); return g;
}
