/* Mécanique quantique : outils communs aux animations 3D de physique/quantique (three.js, socle scene3d.js).
   Repère de la physique : z vers le haut (le groupe « monde » est tourné pour three.js, où y est vertical).
   Nécessite dynsys.js, tqc/commun.js et outils.js, chargés avant. Employé par les scripts *3d.js de ce dossier.
     figure(hote, {…})    scène posée sur la page, étiquettes HTML qui suivent leurs points
     Fleche, Tirets, Chemin, Cercles    traits en volume que l'on repose à chaque changement
     fr(texte)            espaces insécables
     verre(couleur, a0, a1)             matière translucide, plus dense sur les bords                          */
import { THREE, creerScene } from '../scene3d.js?manip=2';

export { THREE };
export const D = window.Dyn, T = window.TQC, Q = window.Qu;
export const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
/* texte français : espaces insécables avant la ponctuation double, entre « particule » et son numéro */
export const fr = h => h.replace(/ ([:;?!%])/g, '\u00a0$1').replace(/(particule) (\d)/g, '$1\u00a0$2');
const Y = v3(0, 1, 0);
export const mat = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.5, metalness: 0.05 }, o));

/* verre : opacité a0 de face, a1 de profil */
export function verre(couleur, a0, a1, o = {}) {
  const m = mat(couleur, Object.assign({ transparent: true, depthWrite: false, roughness: 0.35 }, o));
  m.onBeforeCompile = s => {
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>',
      `diffuseColor.a = opacity * mix(${a0.toFixed(3)}, ${a1.toFixed(3)}, pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.2));\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'verre' + a0 + '/' + a1;
  return m;
}
/* trait dessiné sur une sphère centrée à l'origine de son objet : pâle quand il passe derrière */
export function surSphere(couleur, avant, arriere) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { c: { value: new THREE.Color(couleur) }, a: { value: avant }, b: { value: arriere } },
    vertexShader: 'varying float f; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vec3 o = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz; vec3 n = normalize(p.xyz - o); f = dot(n, normalize(cameraPosition - p.xyz)); gl_Position = projectionMatrix * viewMatrix * p; }',
    fragmentShader: 'varying float f; uniform vec3 c; uniform float a; uniform float b; void main() { gl_FragColor = vec4(c, mix(b, a, smoothstep(-0.08, 0.08, f)));\n#include <colorspace_fragment>\n}'
  });
}
export function bille(parent, r, couleur, o) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 20), mat(couleur, o)); m.castShadow = true; parent.add(m); return m;
}
export class Fleche {
  constructor(parent, couleur, r, o = {}) {
    this.r = r; this.g = new THREE.Group(); parent.add(this.g);
    const m = mat(couleur, o);
    this.tige = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 18), m);
    this.pointe = new THREE.Mesh(new THREE.ConeGeometry(r * 2.8, r * 7, 26), m);
    this.tige.castShadow = this.pointe.castShadow = !o.transparent; this.g.add(this.tige, this.pointe);
  }
  poser(a, b) {                                  // de a à b
    const d = b.clone().sub(a), L = d.length(); this.g.visible = L > this.r;
    if (!this.g.visible) return;
    const h = Math.min(this.r * 7, L * 0.6);
    this.g.position.copy(a); this.g.quaternion.setFromUnitVectors(Y, d.divideScalar(L));
    this.tige.scale.y = L - h; this.tige.position.y = (L - h) / 2;
    this.pointe.scale.y = h / (this.r * 7); this.pointe.position.y = L - h / 2;
  }
}
/* n petits cylindres au plus, posés bout à bout ou en tirets */
class Batons {
  constructor(parent, couleur, r, n, o) {
    this.n = n; this.i = 0; this.m = new THREE.InstancedMesh(new THREE.CylinderGeometry(r, r, 1, 10), o && o.isMaterial ? o : mat(couleur, o), n);
    this.m.frustumCulled = false; this.m.count = 0; parent.add(this.m); this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._s = v3(1, 1, 1);
  }
  raz() { this.i = 0; }
  baton(a, b) {
    const d = b.clone().sub(a), L = d.length(); if (L < 1e-6 || this.i >= this.n) return;
    this._q.setFromUnitVectors(Y, d.divideScalar(L)); this._s.y = L; this._m.compose(a.clone().lerp(b, 0.5), this._q, this._s); this.m.setMatrixAt(this.i++, this._m);
  }
  fin() { this.m.count = this.i; this.m.instanceMatrix.needsUpdate = true; }
  voir(b) { this.m.visible = b; }
}
export class Tirets extends Batons {             // segments en tirets : poser([[a, b], …])
  constructor(parent, couleur, r, pas = 0.07, o) { super(parent, couleur, r, 240, o); this.pas = pas; }
  poser(liste) {
    this.raz();
    for (const [a, b] of liste) { const n = Math.max(1, Math.round(a.distanceTo(b) / this.pas)); for (let k = 0; k < n; k++) this.baton(a.clone().lerp(b, (k + 0.2) / n), a.clone().lerp(b, (k + 0.8) / n)); }
    this.fin();
  }
}
export class Chemin extends Batons {             // ligne brisée : poser([p0, p1, …])
  constructor(parent, couleur, r, n, o) { super(parent, couleur, r, n, o); }
  poser(P) { this.raz(); for (let k = 1; k < P.length; k++) this.baton(P[k - 1], P[k]); this.fin(); }
}
export class Anneau extends Batons {             // cercle d'axe x : poser(x, rayon)
  constructor(parent, couleur, r, tirets, o) { super(parent, couleur, r, 96, o); this.t = tirets; }
  poser(x, R) { const p = k => { const a = D.TAU * k / 96; return v3(x, R * Math.cos(a), R * Math.sin(a)); }; this.raz(); for (let k = 0; k < 96; k++) if (!this.t || k % 4 < 2) this.baton(p(k), p(k + 1.1)); this.fin(); }
}
/* surface de révolution d'axe x, que l'on déforme : poser(P) avec P = [[x, rayon], …], toujours de même longueur */
export class Revolution {
  constructor(parent, n, materiau, couleurs, m = 72) {
    this.n = n; this.m = m; const N = n * (m + 1), g = this.g = new THREE.BufferGeometry(), idx = [], col = new Float32Array(3 * N), c = new THREE.Color(), A = couleurs.map(x => new THREE.Color(x));
    ['position', 'normal'].forEach(k => { const a = new THREE.BufferAttribute(new Float32Array(3 * N), 3); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); });
    for (let i = 0; i < n; i++) { const u = i / (n - 1) * (A.length - 1), k = Math.min(A.length - 2, Math.floor(u)); c.copy(A[k]).lerp(A[k + 1], u - k); for (let j = 0; j <= m; j++) c.toArray(col, 3 * (i * (m + 1) + j)); }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    g.setIndex(idx); materiau.vertexColors = true; this.mesh = new THREE.Mesh(g, materiau); this.mesh.frustumCulled = false; parent.add(this.mesh);
    this.cs = []; for (let j = 0; j <= m; j++) this.cs.push([Math.cos(D.TAU * j / m), Math.sin(D.TAU * j / m)]);
  }
  poser(P) {
    const p = this.g.attributes.position.array, q = this.g.attributes.normal.array, n = this.n; let o = 0;
    for (let i = 0; i < n; i++) {
      const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L, nr = (b[0] - a[0]) / L;
      for (const [c, s] of this.cs) { p[o] = P[i][0]; p[o + 1] = P[i][1] * c; p[o + 2] = P[i][1] * s; q[o] = nx; q[o + 1] = nr * c; q[o + 2] = nr * s; o += 3; }
    }
    this.g.attributes.position.needsUpdate = this.g.attributes.normal.needsUpdate = true;
  }
}

/* scène posée sur la page. min, max, cible : coordonnées physiques ; elev, azim en degrés (azim 0 : on regarde vers les y croissants) ;
   ombre : ombres portées sur un sol invisible, au bas de la boîte */
export function figure(hote, { label, ratio = 0.6, hMax = 430, largeur, min, max, cible, elev = 14, azim = 0, ombre = true }) {
  const zone = D.el('div', 'dyn-stage'); if (largeur) zone.style.maxWidth = largeur + 'px'; hote.appendChild(zone);
  const S = creerScene(zone, { ratio, hMax, label, manip: true });
  if (!S) return null;
  const cv = S.renderer.domElement; cv.style.display = 'block'; cv.style.width = '100%';
  if (!ombre) S.renderer.shadowMap.enabled = false;
  S.scene.traverse(o => { if (o.material && o.material.isShadowMaterial) { o.material.opacity = 0.08; o.visible = ombre; } });
  const monde = new THREE.Group(); monde.rotation.x = -Math.PI / 2; S.scene.add(monde); monde.updateMatrixWorld(true);
  S.cadrer(new THREE.Box3(v3(min[0], min[2], -max[1]), v3(max[0], max[2], -min[1])), v3(cible[0], cible[2], -cible[1]), elev, azim);
  const etqs = [], q = v3(), cam = v3();
  const F = {
    S, monde, zone, vue: (e, a) => S.orienter(e, a),
    /* point : vecteur ou fonction ; pale : fonction(point, caméra) vraie quand l'étiquette doit pâlir */
    etiquette(html, couleur, point, { dx = 0, dy = 0, pale } = {}) {
      const s = D.el('span', 'sch-l dyn-etq', html); s.style.color = couleur; s.style.transform = 'translate(-50%,-50%)'; zone.appendChild(s);
      const e = { s, point, dx, dy, pale, voir: true, texte(h) { if (s.innerHTML !== h) s.innerHTML = h; } }; etqs.push(e); return e;
    }
  };
  let visible = false, encours = false;
  function placer() {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w) return;
    cam.copy(S.camera.position); monde.worldToLocal(cam);
    for (const e of etqs) {
      const p = typeof e.point === 'function' ? e.point() : e.point;
      e.s.style.display = e.voir ? '' : 'none'; if (!e.voir) continue;
      e.s.style.opacity = e.pale && e.pale(p, cam) ? 0.45 : 1;
      q.copy(p); monde.localToWorld(q); q.project(S.camera);
      const m = e.s.offsetWidth / 2 + 2;
      e.s.style.left = D.clamp((q.x + 1) / 2 * w + e.dx, m, w - m).toFixed(1) + 'px';
      e.s.style.top = D.clamp((1 - q.y) / 2 * h + e.dy, 10, h - 10).toFixed(1) + 'px';
    }
  }
  function image() { if (!visible) { encours = false; return; } placer(); requestAnimationFrame(image); }
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible && !encours) { encours = true; requestAnimationFrame(image); } }, { rootMargin: '60px' }).observe(zone);
  return F;
}
/* sphère de Bloch : verre, équateur, deux méridiens, axes et six états repérés */
export function bloch(F, axes = true) {
  const g = new THREE.Group(); F.monde.add(g);
  const cercle = (rx, ry, c, r, a, b) => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, r, 8, 128), surSphere(c, a, b)); m.rotation.set(rx, ry, 0); g.add(m); };
  cercle(0, 0, '#4F6D8A', 0.009, 0.95, 0.3); cercle(Math.PI / 2, 0, '#7C93A8', 0.006, 0.7, 0.2); cercle(0, Math.PI / 2, '#7C93A8', 0.006, 0.7, 0.2);
  const disque = new THREE.Mesh(new THREE.CircleGeometry(1, 72), new THREE.MeshBasicMaterial({ color: '#B9D0E4', transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })); disque.renderOrder = -1; g.add(disque);
  if (axes) [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(a => { const b = new Chemin(g, '#A9B8C6', 0.006, 1); b.poser([v3(-a[0], -a[1], -a[2]), v3(...a)]); });
  const boule = new THREE.Mesh(new THREE.SphereGeometry(0.995, 72, 48), verre('#C9DDEE', 0.07, 0.75)); boule.renderOrder = 5; g.add(boule);
  [['0', [0, 0, 1]], ['1', [0, 0, -1]], ['+', [1, 0, 0]], ['−', [-1, 0, 0]], ['+i', [0, 1, 0]], ['−i', [0, -1, 0]]].forEach(o => {
    bille(g, 0.028, '#334155').position.set(...o[1]);
    F.etiquette(Q.ket(o[0]), '#334155', v3(...o[1]).multiplyScalar(1.2), { pale: (p, c) => p.dot(c) < 0.9 });
  });
  return { g, boule };
}
