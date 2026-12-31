/* Optique : compléments pour les figures en vraie 3D (arcenciel3d.js, polar3d.js, polar-ions3d.js).
   Reprend les outils de quantique/outils3d.js (figure, Fleche, Tirets, Chemin, bille, verre, mat) et ajoute :
     Nappe        surface f(p, q) que l'on déforme, p et q de 0 à 1, colorée ou non
     Onde         le champ le long d'un rayon : courbe de sa pointe, traits depuis le rayon, voile translucide
     regard       d'où l'on regarde la figure : [hauteur, azimut] en degrés, comme dans figure()
     aller        fait tourner la vue, en une seconde, jusqu'à une hauteur et un azimut
     cadrage      règle le grossissement pour que des points donnés tiennent dans la figure, de quelque côté qu'on la regarde
     plat         matière sans éclairage, pour les couleurs calculées
   Repère : z vers le haut. Nécessite dynsys.js et optique/commun.js, chargés avant.                                     */
import { D, THREE, v3, Chemin } from '../quantique/outils3d.js';
export { D, THREE, v3, mat, verre, bille, figure, Fleche, Tirets, Chemin } from '../quantique/outils3d.js';
export const O = window.Opt;

export const plat = (c, a = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: a < 1, opacity: a, depthWrite: a >= 1, side: THREE.DoubleSide });
export const srvb = q => new THREE.Color().setRGB(q[0] / 255, q[1] / 255, q[2] / 255, THREE.SRGBColorSpace);      // octets de Opt.versRGB ou Opt.mono

export class Nappe {
  constructor(parent, nu, nv, materiau, teinte) {          // teinte(p, q) : couleur THREE, facultative
    const g = this.g = new THREE.BufferGeometry(), N = (nu + 1) * (nv + 1), ix = [], id = (i, j) => i * (nv + 1) + j; this.nu = nu; this.nv = nv;
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(3 * N), 3).setUsage(THREE.DynamicDrawUsage));
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) ix.push(id(i, j), id(i + 1, j), id(i + 1, j + 1), id(i, j), id(i + 1, j + 1), id(i, j + 1));
    g.setIndex(ix); materiau.side = THREE.DoubleSide;
    if (teinte) { const c = new Float32Array(3 * N); for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) teinte(i / nu, j / nv).toArray(c, 3 * id(i, j)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); materiau.vertexColors = true; }
    this.mesh = new THREE.Mesh(g, materiau); this.mesh.frustumCulled = false; parent.add(this.mesh);
  }
  poser(f, normales = true) {
    const a = this.g.attributes.position.array; let n = 0;
    for (let i = 0; i <= this.nu; i++) for (let j = 0; j <= this.nv; j++) { const p = f(i / this.nu, j / this.nv); a[n++] = p[0]; a[n++] = p[1]; a[n++] = p[2]; }
    this.g.attributes.position.needsUpdate = true; if (normales) this.g.computeVertexNormals(); return this;
  }
}

export class Onde {
  constructor(parent, couleur, n, { r = 0.02, voile = 0.14, pas = 3 } = {}) {
    this.n = n; this.pas = pas; this.g = new THREE.Group(); parent.add(this.g);
    this.courbe = new Chemin(this.g, couleur, r, n); this.traits = new Chemin(this.g, couleur, r * 0.42, n);
    this.voile = new Nappe(this.g, n, 1, plat(couleur, voile)); this.voile.mesh.renderOrder = 2;
  }
  /* de a à b ; champ(s) : vecteur du champ à la distance s de a */
  poser(a, b, champ) {
    const n = this.n, L = a.distanceTo(b), B = [], T = []; this.traits.raz();
    for (let k = 0; k <= n; k++) { const p = a.clone().lerp(b, k / n), t = p.clone().add(champ(L * k / n)); B.push(p); T.push(t); if (k % this.pas === 0) this.traits.baton(p, t); }
    this.traits.fin(); this.courbe.poser(T);
    this.voile.poser((p, q) => { const v = (q ? T : B)[Math.round(p * n)]; return [v.x, v.y, v.z]; }, false);
  }
  voir(b) { this.g.visible = b; }
}

export function regard(F, cible) {
  const p = F.S.camera.position, x = p.x - cible[0], y = p.y - cible[2], z = p.z + cible[1], d = Math.hypot(x, y, z);
  return [Math.asin(y / d) / O.RAD, Math.atan2(x, z) / O.RAD];
}

/* points : [[x, y, z], …]. Le calcul se fait à la distance de départ : la molette et les deux doigts gardent leur effet. */
export function cadrage(F, host, cible, points, zmax = 1.8, marge = 0.95) {
  const cam = F.S.camera, ref = new THREE.PerspectiveCamera(cam.fov, 1, 0.1, 1000), q = v3(), c = v3(); let P, d0, asp = 0;
  const K = {
    viser(ci, pts) { c.set(ci[0], ci[2], -ci[1]); P = pts.map(p => v3(p[0], p[2], -p[1])); asp = 0; },
    maj() {
      if (cam.aspect !== asp) { asp = ref.aspect = cam.aspect; d0 = cam.position.distanceTo(c); }
      ref.position.copy(cam.position).sub(c).setLength(d0).add(c); ref.lookAt(c); ref.updateProjectionMatrix(); ref.updateMatrixWorld();
      let m = 0.01; for (const p of P) { q.copy(p).project(ref); m = Math.max(m, Math.abs(q.x), Math.abs(q.y)); }
      const z = Math.min(zmax, marge / m); if (Math.abs(z - cam.zoom) > 0.001) { cam.zoom = z; cam.updateProjectionMatrix(); }
    }
  };
  K.viser(cible, points); K.maj(); D.enregistrer({ surveille: host, visible: true, anime: true, pas: K.maj }); return K;
}
export const boite = (a, b) => { const L = []; for (const x of [a[0], b[0]]) for (const y of [a[1], b[1]]) for (const z of [a[2], b[2]]) L.push([x, y, z]); return L; };

const calme = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
export function aller(F, cible, e, a) {         // un nouveau départ, ou la main posée sur la figure, interrompt le précédent
  const t0 = performance.now(), [E, A] = regard(F, cible), dA = ((a - A) % 360 + 540) % 360 - 180, moi = F.vol = (F.vol || 0) + 1;
  if (!F.ecoute) { F.ecoute = true; F.S.renderer.domElement.addEventListener('pointerdown', () => { F.vol++; }); }
  (function pas() {
    if (moi !== F.vol) return; const u = calme ? 1 : Math.min(1, (performance.now() - t0) / 900), w = u * u * (3 - 2 * u);
    F.vue(E + (e - E) * w, A + dA * w); if (u < 1) requestAnimationFrame(pas);
  })();
}
