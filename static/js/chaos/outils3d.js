/* Chaos : outils communs aux figures en 3D (attracteurs3d.js, dynamique3d.js), modules chargés en dernier sur leur page.
   Tout vient de tqc/outils3d.js (figure, bille, surface, tube, Chemin…) ; s'y ajoutent
     pas3(F, s, h)        un pas de Runge-Kutta en dimension 3, sur place ; F(x, y, z, sortie)
     ROSSLER, LORENZ      les deux champs de vecteurs, selon leurs paramètres
     Fil                  long trait coloré, dessiné progressivement
     Nappe                nappe colorée point par point, dessinée progressivement
     poser3d({ classe })  crée chaque scène à l'approche de l'écran (le nombre de contextes WebGL est limité)
   Repère : z vers le haut ; un point est un tableau [x, y, z]. */
import { D, THREE, mat } from '../tqc/outils3d.js';
export * from '../tqc/outils3d.js';

export const ROSSLER = (a, b, c) => (x, y, z, o) => { o[0] = -y - z; o[1] = x + a * y; o[2] = b + z * (x - c); };
export const LORENZ = (s, r, b) => (x, y, z, o) => { o[0] = s * (y - x); o[1] = x * (r - z) - y; o[2] = x * y - b * z; };
const k1 = [0, 0, 0], k2 = [0, 0, 0], k3 = [0, 0, 0], k4 = [0, 0, 0];
export function pas3(F, s, h) {
  const [x, y, z] = s, d = h / 2; F(x, y, z, k1); F(x + d * k1[0], y + d * k1[1], z + d * k1[2], k2); F(x + d * k2[0], y + d * k2[1], z + d * k2[2], k3); F(x + h * k3[0], y + h * k3[1], z + h * k3[2], k4);
  for (let i = 0; i < 3; i++) s[i] += h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]); return s;
}
/* n points d'une trajectoire, un tous les m pas, après un transitoire de t0 pas */
export function trajectoire(F, s, h, n, m = 1, t0 = 0) { s = s.slice(); for (let k = 0; k < t0; k++) pas3(F, s, h); const P = []; for (let i = 0; i < n; i++) { P.push(s.slice()); for (let k = 0; k < m; k++) pas3(F, s, h); } return P; }

/* dégradé entre plusieurs couleurs : degrade('#…', '#…', …)(u), u de 0 à 1 */
export function degrade(...cs) { const A = cs.map(c => new THREE.Color(c)), o = new THREE.Color(); return u => { u = D.clamp(u, 0, 1) * (A.length - 1); const k = Math.min(A.length - 2, Math.floor(u)); return o.copy(A[k]).lerp(A[k + 1], u - k); }; }

export class Fil {
  constructor(parent, n, r, o = {}) {
    this.n = n; this.r = r; const M = this.M = o.cotes || 6, ix = new Uint32Array((n - 1) * M * 6), g = this.g = new THREE.BufferGeometry(); let k = 0;
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < M; j++) { const a = i * M + j, b = i * M + (j + 1) % M; ix[k++] = a; ix[k++] = b; ix[k++] = a + M; ix[k++] = b; ix[k++] = b + M; ix[k++] = a + M; }
    ['position', 'normal', 'color'].forEach(q => g.setAttribute(q, new THREE.BufferAttribute(new Float32Array(3 * n * M), 3))); g.setIndex(new THREE.BufferAttribute(ix, 1));
    this.m = new THREE.Mesh(g, mat('#ffffff', Object.assign({ vertexColors: true, roughness: 0.55, envMapIntensity: 0.6 }, o.matiere))); this.m.frustumCulled = false; this.m.castShadow = !!o.ombre; parent.add(this.m);
  }
  /* P : n points au plus ; coul(i, p) renvoie une THREE.Color */
  poser(P, coul) {
    const M = this.M, p = this.g.attributes.position.array, q = this.g.attributes.normal.array, c = this.g.attributes.color.array, n = this.p = Math.min(P.length, this.n); let ux = 0.3, uy = 0.5, uz = 0.8, o = 0;
    for (let i = 0; i < n; i++) {
      const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)]; let tx = b[0] - a[0], ty = b[1] - a[1], tz = b[2] - a[2], L = Math.hypot(tx, ty, tz) || 1; tx /= L; ty /= L; tz /= L;
      let s = ux * tx + uy * ty + uz * tz; ux -= s * tx; uy -= s * ty; uz -= s * tz; L = Math.hypot(ux, uy, uz); if (L < 1e-6) { ux = ty; uy = -tx; uz = 0; L = Math.hypot(ux, uy) || 1; } ux /= L; uy /= L; uz /= L;
      const vx = ty * uz - tz * uy, vy = tz * ux - tx * uz, vz = tx * uy - ty * ux, k = coul(i, P[i]);
      for (let j = 0; j < M; j++) { const e = D.TAU * j / M, C = Math.cos(e), S = Math.sin(e), nx = C * ux + S * vx, ny = C * uy + S * vy, nz = C * uz + S * vz; q[o] = nx; q[o + 1] = ny; q[o + 2] = nz; p[o] = P[i][0] + this.r * nx; p[o + 1] = P[i][1] + this.r * ny; p[o + 2] = P[i][2] + this.r * nz; c[o] = k.r; c[o + 1] = k.g; c[o + 2] = k.b; o += 3; }
    }
    ['position', 'normal', 'color'].forEach(k => { this.g.attributes[k].needsUpdate = true; }); this.montrer(0, n); return this;
  }
  /* du point a au point b */
  montrer(a, b) { a = Math.max(0, Math.floor(a)); b = Math.min(this.p, Math.floor(b)); this.g.setDrawRange(a * this.M * 6, Math.max(0, b - a - 1) * this.M * 6); }
  voir(b) { this.m.visible = b; }
}

/* f(i, j) : point de la rangée i (0 à nu) et de la colonne j (0 à nv) ; coul(i, j) : sa couleur */
export class Nappe {
  constructor(parent, nu, nv, o = {}) {
    this.nu = nu; this.nv = nv; const N = (nu + 1) * (nv + 1), ix = [], g = this.g = new THREE.BufferGeometry(), id = (i, j) => i * (nv + 1) + j;
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) ix.push(id(i, j), id(i + 1, j), id(i + 1, j + 1), id(i, j), id(i + 1, j + 1), id(i, j + 1));
    ['position', 'color'].forEach(q => g.setAttribute(q, new THREE.BufferAttribute(new Float32Array(3 * N), 3))); g.setIndex(ix);
    this.m = new THREE.Mesh(g, mat('#ffffff', Object.assign({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.7, envMapIntensity: 0.6 }, o))); this.m.frustumCulled = false; parent.add(this.m);
  }
  tracer(f, coul) {
    const p = this.g.attributes.position.array, c = this.g.attributes.color.array; let o = 0;
    for (let i = 0; i <= this.nu; i++) for (let j = 0; j <= this.nv; j++) { const q = f(i, j); p[o] = q[0]; p[o + 1] = q[1]; p[o + 2] = q[2]; if (coul) { const k = coul(i, j); c[o] = k.r; c[o + 1] = k.g; c[o + 2] = k.b; } o += 3; }
    this.g.attributes.position.needsUpdate = this.g.attributes.color.needsUpdate = true; this.g.computeVertexNormals(); return this;
  }
  montrer(n) { this.g.setDrawRange(0, Math.max(0, Math.min(this.nu, Math.floor(n))) * this.nv * 6); }
}

export function poser3d(FIG) {
  const guet = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { guet.unobserve(e.target); e.target.style.minHeight = ''; FIG[e.target.dataset.c3](e.target); } }), { rootMargin: '600px' });
  Object.keys(FIG).forEach(c => document.querySelectorAll('.' + c).forEach(h => { h.dataset.c3 = c; h.style.minHeight = Math.round(h.clientWidth * 0.8) + 'px'; guet.observe(h); }));
}
