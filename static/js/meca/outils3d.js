/* Mécanique : outils communs aux figures en 3D des pages coriolis et curiosites (three.js, socle scene3d.js).
   Module à importer après avoir chargé dynsys.js et tqc/commun.js, dont il emploie les curseurs et les boutons.
     creer, ciel, etoiles, tour       scène, fond de nuit étoilé, bouton « Vue de départ »
     mat, bille, anneau, fleche       matériau, sphère, tore couché, flèche que l'on tend de a vers b
     trace, etiquette                 trait épais, texte tourné vers l'écran
     terre, geo, boite, lecture       globe texturé, point de latitude et longitude, boîte de cadrage, résultats en pastilles
     poser3d({ 'classe': fonction })  crée chaque scène à l'approche de l'écran (le nombre de contextes WebGL est limité) */
import { THREE, creerScene } from '../scene3d.js?manip=2';
export { THREE };

export function creer(hote, o) { hote.classList.add('ca-scene'); const S = creerScene(hote, o); return S; }
export const D = window.Dyn, T = window.TQC, TAU = 2 * Math.PI, RAD = Math.PI / 180, nf = D.nf;
export const ENV = 0.42, COR = '#7A4FC0', CEN = '#D9A400', VIT = '#D6335A', VERT = '#0B8F6A', PALET = '#2B2F6B', ENC = '#334155';
export const Y = new THREE.Vector3(0, 1, 0), v3 = (x, y, z) => new THREE.Vector3(x, y, z);

/* ------------------------------------------------------------------ outils */
export function mat(c, o = {}) {
  return new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.5, metalness: 0.05, envMapIntensity: ENV, transparent: (o.opacity || 1) < 1, depthWrite: (o.opacity || 1) >= 1 }, o));
}
/* flèche réutilisable : .mettre(a, b) la tend de a vers b, et la cache si elle est trop courte */
export function fleche(grp, c, r) {
  const g = new THREE.Group(), m = mat(c), t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 14), m), p = new THREE.Mesh(new THREE.ConeGeometry(r * 2.7, 1, 20), m);
  t.castShadow = p.castShadow = true; g.add(t, p); grp.add(g);
  const d = v3();
  g.mettre = (a, b) => {
    d.subVectors(b, a); const L = d.length(); g.visible = L > r * 1.5; if (!g.visible) return;
    d.divideScalar(L); const h = Math.min(L * 0.5, r * 6.5);
    g.position.copy(a); g.quaternion.setFromUnitVectors(Y, d);
    t.scale.set(1, L - h, 1); t.position.y = (L - h) / 2; p.scale.set(1, h, 1); p.position.y = L - h / 2;
  };
  return g;
}
/* trace épaisse, faite de petits cylindres mis bout à bout (les lignes WebGL n'ont qu'un pixel) */
export function trace(grp, c, r, max) {
  const m = new THREE.InstancedMesh(new THREE.CylinderGeometry(r, r, 1, 8), new THREE.MeshStandardMaterial({ envMapIntensity: ENV, color: c, roughness: 0.6 }), max), o = new THREE.Object3D(), d = v3();
  m.count = 0; m.frustumCulled = false; grp.add(m);
  let n = 0, der = null, coul = new THREE.Color(c);
  return {
    m,
    vider() { n = 0; m.count = 0; der = null; },
    couleur(x) { coul = new THREE.Color(x); m.material.color = coul; },
    ajouter(p, ecart = r * 1.5) {
      if (!der) { der = p.clone(); return; }
      d.subVectors(p, der); const L = d.length(); if (L < ecart) return;
      o.position.copy(der).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(Y, d.divideScalar(L)); o.scale.set(1, L * 1.12, 1); o.updateMatrix();
      m.setMatrixAt(n % max, o.matrix); n++; m.count = Math.min(n, max); m.instanceMatrix.needsUpdate = true; der.copy(p);
    },
    ligne(pts) { this.vider(); pts.forEach(p => this.ajouter(p, 0)); }
  };
}
/* étiquette toujours tournée vers l'écran ; i : italique */
export const GROS = window.innerWidth < 600 ? 1.45 : 1;        // sur téléphone, les étiquettes grandissent
export function etiquette(texte, taille, c, i, halo = '#fff') {
  taille *= GROS;
  const px = 64, cv = document.createElement('canvas'), x = cv.getContext('2d'), f = i ? `italic 600 ${px}px Georgia, "Times New Roman", serif` : `600 ${px}px ${getComputedStyle(document.body).fontFamily}`;
  x.font = f; const w = Math.ceil(x.measureText(texte).width) + 28, h = px + 30; cv.width = w; cv.height = h;
  x.font = f; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  if (halo) { x.strokeStyle = halo; x.lineWidth = 12; x.strokeText(texte, w / 2, h / 2 + 3); }
  x.fillStyle = c; x.fillText(texte, w / 2, h / 2 + 3);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthTest: false, depthWrite: false }));
  s.scale.set(taille * w / h, taille, 1); s.renderOrder = 10; return s;
}
export function bille(grp, r, c) { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 20), mat(c, { roughness: 0.3 })); b.castShadow = true; grp.add(b); return b; }
export function anneau(grp, R, c, r = 0.012, o = 1) { const t = new THREE.Mesh(new THREE.TorusGeometry(R, r, 8, 160), mat(c, { opacity: o })); t.rotation.x = Math.PI / 2; grp.add(t); return t; }
export function boite(x0, x1, y0, y1, z0, z1) { return new THREE.Box3(v3(x0, y0, z0), v3(x1, y1, z1)); }
let texTerre = null;
export function terre(R) {
  if (!texTerre) { texTerre = new THREE.TextureLoader().load('/images/terre.webp'); texTerre.colorSpace = THREE.SRGBColorSpace; texTerre.anisotropy = 8; }
  const m = new THREE.Mesh(new THREE.SphereGeometry(R, 96, 64), new THREE.MeshStandardMaterial({ envMapIntensity: ENV, map: texTerre, roughness: 0.8, metalness: 0 }));
  return m;
}
/* point de longitude lo et de latitude la (degrés) sur une sphère de rayon R, avec la texture ci-dessus */
export function geo(la, lo, R = 1) { const a = la * RAD, b = lo * RAD; return v3(R * Math.cos(a) * Math.cos(b), R * Math.sin(a), -R * Math.cos(a) * Math.sin(b)); }
export function ciel(S, c = '#0B1838') { S.renderer.setClearColor(new THREE.Color(c), 1); S.renderer.domElement.style.borderRadius = '18px'; S.scene.traverse(o => { if (o.material && o.material.isShadowMaterial) o.visible = false; }); }
export function etoiles(S, n, R) {
  const p = []; for (let i = 0; i < n; i++) { const u = v3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize().multiplyScalar(R); p.push(u.x, u.y, u.z); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  S.scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: '#CFE0FF', size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.8 })));
}
export function lecture(host, noms) {
  const b = D.el('div', 'ca-lect'), vs = noms.map(n => { const d = D.el('div', '', `<span class="k">${n}</span><span class="v"></span>`); b.appendChild(d); return d.lastChild; });
  host.appendChild(b); return l => l.forEach((x, i) => { if (vs[i].innerHTML !== x) vs[i].innerHTML = x; });
}
export function tour(S, box) { D.bouton(box, 'Vue de départ', () => S.vueInitiale()); }

/* ------------------------------------------------------------------ mise en place, à l'approche de l'écran */
export function poser3d(FIG) {
  const guet = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { guet.unobserve(e.target); e.target.style.minHeight = ''; FIG[e.target.dataset.c3](e.target); } }), { rootMargin: '700px' });
  Object.keys(FIG).forEach(c => document.querySelectorAll('.' + c).forEach(h => { h.dataset.c3 = c; h.style.minHeight = Math.round(h.clientWidth * 0.8) + 'px'; guet.observe(h); }));
}
