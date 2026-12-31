/* Relativité générale : la vraie 3D (three.js, socle scene3d.js), pour les figures dont l'objet est dans l'espace.
   Module à charger après les scripts de la page. Les figures concernées sont confiées à RG.en3d({ classe: fonction })
   par le script de leur page, et posées ici dès que RG.E est prêt.
   Repère : z vers le haut ; un point est un tableau [x, y, z]. RG.E.scene(hote, options) rend une scène, avec
     .surface(nu, nv, options).tracer(f)   nappe f(p, q), p et q de 0 à 1, quadrillée si on le demande
     .tube(couleur, rayon, n).tracer(f, w) trait épais f(w) ; .fleche(couleur, rayon).poser(point, direction, longueur)
     .bille(rayon, couleur).poser(point)   .fourmi(couleur).poser(point, avant, normale)   .pomme(rayon).poser(point)
     .barre(a, b, rayon, couleur)          .etq(html, couleur, point ou fonction, dx, dy)
   Un objet se cache avec .voir(false).                                                                                */
import { THREE, creerScene } from '../scene3d.js?manip=2';

const G = window.RG, { TAU, el, clamp } = window.Dyn;
const V3 = p => new THREE.Vector3(p[0], p[1], p[2]), Y = new THREE.Vector3(0, 1, 0);
const mat = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.5, metalness: 0.05, envMapIntensity: 0.62 }, o));
const voir = o => { o.voir = v => { o.objet.visible = v; return o; }; return o; };

/* quadrillage peint : fond uni et lignes, nu et nv cases. La couleur vient de là, l'ombre vient de la lumière. */
function papier(fond, trait, nu, nv, ep = 5) {
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 1024; g.fillStyle = fond; g.fillRect(0, 0, 1024, 1024); g.fillStyle = trait;
  for (let k = 0; k <= nu; k++) g.fillRect(0, 1024 * k / nu - ep / 2, 1024, ep);
  for (let k = 0; k <= nv; k++) g.fillRect(1024 * k / nv - ep / 2, 0, ep, 1024);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

/* nappe : p le long des nu mailles, q le long des nv ; ferme : q = 0 et q = 1 se rejoignent */
function surface(parent, nu, nv, o = {}) {
  const g = new THREE.BufferGeometry(), pos = new Float32Array((nu + 1) * (nv + 1) * 3), uv = [], ix = [], id = (i, j) => i * (nv + 1) + j;
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { uv.push(j / nv, 1 - i / nu); if (i < nu && j < nv) ix.push(id(i, j), id(i + 1, j), id(i + 1, j + 1), id(i, j), id(i + 1, j + 1), id(i, j + 1)); }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix);
  const op = o.opacite === undefined ? 1 : o.opacite, m = mat(o.grille ? '#ffffff' : o.couleur, { side: THREE.DoubleSide, roughness: 0.85, transparent: op < 1, opacity: op, depthWrite: op > 0.9 });
  if (o.grille) m.map = papier(o.couleur, o.trait, o.grille[0], o.grille[1], o.ep);
  const objet = new THREE.Mesh(g, m); objet.frustumCulled = false; objet.castShadow = o.ombre !== false; parent.add(objet);
  return voir({ objet, tracer(f) {
    let n = 0; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const p = f(i / nu, j / nv); pos[n++] = p[0]; pos[n++] = p[1]; pos[n++] = p[2]; }
    g.attributes.position.needsUpdate = true; g.computeVertexNormals();
    if (o.ferme) { const N = g.attributes.normal, a = new THREE.Vector3(), b = new THREE.Vector3(); for (let i = 0; i <= nu; i++) { a.fromBufferAttribute(N, id(i, 0)); b.fromBufferAttribute(N, id(i, nv)); a.add(b).normalize(); N.setXYZ(id(i, 0), a.x, a.y, a.z); N.setXYZ(id(i, nv), a.x, a.y, a.z); } }
    return this;
  } });
}

/* trait épais le long d'une courbe : n tronçons, section de M côtés transportée sans torsion */
function tube(parent, couleur, r, n = 80, op = 1) {
  const M = 8, g = new THREE.BufferGeometry(), pos = new Float32Array((n + 1) * M * 3), nor = new Float32Array((n + 1) * M * 3), ix = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < M; j++) { const a = i * M + j, b = i * M + (j + 1) % M; ix.push(a, b, a + M, b, b + M, a + M); }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setIndex(ix);
  const objet = new THREE.Mesh(g, mat(couleur, { roughness: 0.6, side: THREE.DoubleSide, transparent: op < 1, opacity: op })); objet.frustumCulled = false; parent.add(objet);
  const t = new THREE.Vector3(), u = new THREE.Vector3(), v = new THREE.Vector3();
  return voir({ objet, tracer(f, w0 = 0, w1 = 1) {
    const P = []; for (let i = 0; i <= n; i++) P.push(V3(f(w0 + (w1 - w0) * i / n)));
    u.set(0, 0, 0);
    for (let i = 0; i <= n; i++) {
      v.copy(P[Math.min(n, i + 1)]).sub(P[Math.max(0, i - 1)]); if (v.lengthSq() > 1e-14) t.copy(v).normalize(); else if (!i) t.set(1, 0, 0);
      if (!i) u.set(Math.abs(t.x) < 0.8 ? 1 : 0, Math.abs(t.x) < 0.8 ? 0 : 1, 0);
      u.addScaledVector(t, -u.dot(t)).normalize(); v.crossVectors(t, u);
      for (let j = 0; j < M; j++) { const a = TAU * j / M, c = Math.cos(a), s = Math.sin(a), k = 3 * (i * M + j); ['x', 'y', 'z'].forEach((e, m) => { nor[k + m] = c * u[e] + s * v[e]; pos[k + m] = P[i][e] + r * nor[k + m]; }); }
    }
    g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true; return this;
  } });
}

function fleche(parent, couleur, r, op = 1) {
  const objet = new THREE.Group(), m = mat(couleur, { roughness: 0.6, transparent: op < 1, opacity: op }), tige = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 14), m), pointe = new THREE.Mesh(new THREE.ConeGeometry(2.7 * r, 6.5 * r, 20), m);
  objet.add(tige, pointe); parent.add(objet);
  return voir({ objet, matiere: m, poser(p, d, L) {
    const v = V3(d); L = L || v.length(); const h = Math.min(6.5 * r, 0.6 * L); objet.position.copy(V3(p)); objet.quaternion.setFromUnitVectors(Y, v.normalize());
    tige.scale.y = L - h; tige.position.y = (L - h) / 2; pointe.scale.y = h / (6.5 * r); pointe.position.y = L - h / 2; return this;
  } });
}
function objetPose(objet, parent) { parent.add(objet); return voir({ objet, poser(p) { objet.position.set(p[0], p[1], p[2]); return this; } }); }
function bille(parent, r, couleur) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 20), mat(couleur, { roughness: 0.35 })); m.castShadow = true; return objetPose(m, parent); }
function pomme(parent, r) {
  const g = new THREE.Group(), c = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 20), mat('#D5342B', { roughness: 0.3 })), q = new THREE.Mesh(new THREE.CylinderGeometry(0.09 * r, 0.09 * r, 0.8 * r, 8), mat('#5B3A22')), f = new THREE.Mesh(new THREE.SphereGeometry(0.38 * r, 14, 10), mat('#5E9A44'));
  c.scale.z = 0.9; q.rotation.x = Math.PI / 2; q.position.z = 1.15 * r; f.scale.set(1, 0.5, 0.25); f.position.set(0.38 * r, 0, 1.3 * r); g.add(c, q, f); return objetPose(g, parent);
}
/* fourmi : trois boules, six pattes et deux antennes ; avant et normale donnent son orientation */
function fourmi(parent, couleur, e = 1) {
  const objet = new THREE.Group(), m = mat(couleur, { roughness: 0.4 }), n = mat('#334155');
  [[-0.12, 0.075, 1.35], [0, 0.045, 1.2], [0.1, 0.058, 1]].forEach(q => { const c = new THREE.Mesh(new THREE.SphereGeometry(q[1], 20, 14), m); c.scale.x = q[2]; c.position.set(q[0], 0, 0.075); c.castShadow = true; objet.add(c); });
  const patte = (a, b) => { const d = V3(b).sub(V3(a)), c = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, d.length(), 6), n); c.position.copy(V3(a)).addScaledVector(d, 0.5); c.quaternion.setFromUnitVectors(Y, d.normalize()); objet.add(c); };
  [-1, 1].forEach(s => { [-0.06, 0, 0.06].forEach(x => { patte([x * 0.5, 0.03 * s, 0.08], [x * 1.5, 0.11 * s, 0.12]); patte([x * 1.5, 0.11 * s, 0.12], [x * 2, 0.17 * s, 0]); }); patte([0.14, 0.02 * s, 0.1], [0.23, 0.07 * s, 0.15]); });
  objet.scale.setScalar(e); parent.add(objet); const M = new THREE.Matrix4(), c = new THREE.Vector3();
  return voir({ objet, poser(p, avant, normale) { const z = V3(normale).normalize(), x = V3(avant); x.addScaledVector(z, -x.dot(z)).normalize(); c.crossVectors(z, x); objet.quaternion.setFromRotationMatrix(M.makeBasis(x, c, z)); objet.position.copy(V3(p)); return this; } });
}
function barre(parent, a, b, r, couleur) { const d = V3(b).sub(V3(a)), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 12), mat(couleur)); m.position.copy(V3(a)).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(Y, d.normalize()); m.castShadow = true; parent.add(m); return voir({ objet: m }); }

/* min, max : ce qui doit tenir à l'écran ; az (rad) : d'où l'on regarde, compté depuis l'axe x ; ha (rad) : hauteur de l'œil  ; zoom : resserre le cadrage */
function scene(hote, { label, w = 420, ratio = 1, min, max, az = -Math.PI / 2, ha = 0.4, zoom = 1 }) {
  const zone = el('div'); zone.style.cssText = 'position:relative;margin:0 auto;max-width:' + w + 'px'; hote.appendChild(zone);
  const S = creerScene(zone, { ratio, hMax: 600, label, manip: true }), monde = new THREE.Group(), etqs = [], q = new THREE.Vector3(); monde.rotation.x = -Math.PI / 2;
  if (S) {
    const cv = S.renderer.domElement, B = new THREE.Box3(new THREE.Vector3(min[0], min[2], -max[1]), new THREE.Vector3(max[0], max[2], -min[1])); cv.style.display = 'block'; cv.style.width = '100%';
    // lumière plus douce que celle du socle, pour garder la couleur des papiers clairs, et pas d'ombre au sol : la figure est posée sur la page
    S.scene.children.forEach(o => { if (o.isLight) o.intensity *= 0.82; if (o.material && o.material.isShadowMaterial) o.visible = false; }); S.camera.zoom = zoom;
    S.scene.add(monde); S.cadrer(B, B.getCenter(new THREE.Vector3()), ha * 360 / TAU, az * 360 / TAU + 90);
    let visible = false, encours = false;
    const image = () => {
      if (!visible) { encours = false; return; }
      const L = cv.clientWidth, H = cv.clientHeight;
      etqs.forEach(e => { q.copy(V3(typeof e.point === 'function' ? e.point() : e.point)); monde.localToWorld(q); q.project(S.camera); const m = e.s.offsetWidth / 2 + 2; e.s.style.left = clamp((q.x + 1) / 2 * L + e.dx, m, L - m).toFixed(1) + 'px'; e.s.style.top = clamp((1 - q.y) / 2 * H + e.dy, 10, H - 10).toFixed(1) + 'px'; });
      requestAnimationFrame(image);
    };
    new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible && !encours) { encours = true; requestAnimationFrame(image); } }, { rootMargin: '100px' }).observe(zone);
  }
  return {
    monde, zone, surface: (a, b, o) => surface(monde, a, b, o), tube: (c, r, n, op) => tube(monde, c, r, n, op), fleche: (c, r, op) => fleche(monde, c, r, op), bille: (r, c) => bille(monde, r, c), pomme: r => pomme(monde, r), fourmi: (c, e) => fourmi(monde, c, e), barre: (a, b, r, c) => barre(monde, a, b, r, c),
    /* globe quadrillé de rayon 1 */
    globe() { return surface(monde, 48, 96, { couleur: '#D9E8F4', trait: '#93B2CB', grille: [6, 12], ep: 4, ferme: true }).tracer((p, k) => G.sph(Math.PI * p, TAU * k)); },
    etq(html, couleur, point, dx = 0, dy = 0) { if (!S) return; const s = el('span', 'sch-l dyn-etq', html); s.style.color = couleur; zone.appendChild(s); etqs.push({ s, point, dx, dy }); }
  };
}

export { surface, tube };      // employés aussi par tqc/outils3d.js
if (G) { G.E = { scene }; G.en3d(); }
