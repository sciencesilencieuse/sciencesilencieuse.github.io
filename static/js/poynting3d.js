/* Condensateur plan en charge et solénoïde dont l'intensité croît, en 3D interactive (three.js, socle scene3d.js).
   Conteneurs : <div class="p3d-fig" data-cas="condensateur"></div>
                <div class="p3d-fig" data-cas="bobine"></div>
   L'axe du dipôle est l'axe x (horizontal), y est vertical, z vient vers le lecteur dans la vue de face.
   On fait tourner la scène à la souris ou au doigt. Les étiquettes sont du HTML (LaTeX rendu par MathJax),
   placées à chaque image sur la projection d'un point de la scène.
   Des grains roses suivent le vecteur de Poynting : ils entrent par la surface latérale et ralentissent en
   approchant de l'axe, comme le flux d'énergie, proportionnel à la distance à l'axe.                        */
import { THREE, creerScene } from './scene3d.js?manip=2';

const G = '#64748B', BL = '#0B4F7C', OR = '#B8680A', PK = '#970E53', RE = '#DC2626', BU = '#1D4ED8', CU = '#B87333';
const reduit = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const Y = new THREE.Vector3(0, 1, 0);

function mat(c, opacite = 1, metal = 0.1, rugo = 0.5) {
  return new THREE.MeshStandardMaterial({ color: c, roughness: rugo, metalness: metal, transparent: opacite < 1, opacity: opacite, depthWrite: opacite >= 1 });
}
function v3(x, y, z) { return new THREE.Vector3(x, y, z); }

/* flèche de a vers b : tige cylindrique et pointe conique */
function fleche(grp, a, b, c, r) {
  const d = b.clone().sub(a), L = d.length(), dir = d.clone().normalize();
  const hl = Math.min(L * 0.45, r * 6), hr = r * 2.6, m = mat(c);
  const tige = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L - hl, 14), m);
  tige.position.copy(a).addScaledVector(dir, (L - hl) / 2);
  tige.quaternion.setFromUnitVectors(Y, dir);
  const pointe = new THREE.Mesh(new THREE.ConeGeometry(hr, hl, 20), m);
  pointe.position.copy(a).addScaledVector(dir, L - hl / 2);
  pointe.quaternion.copy(tige.quaternion);
  grp.add(tige, pointe);
}
/* pointe seule, en p, dans la direction t */
function pointe(grp, p, t, c, r) {
  const hl = r * 7, cone = new THREE.Mesh(new THREE.ConeGeometry(r * 3, hl, 20), mat(c));
  cone.position.copy(p); cone.quaternion.setFromUnitVectors(Y, t.clone().normalize());
  grp.add(cone);
}
/* cercle d'axe x, dans le plan x = x0, de rayon R, avec deux pointes dans le sens sens·e_φ
   (e_φ = (0, −sin θ, cos θ) au point (x0, R cos θ, R sin θ) : sens direct autour de +x) */
function cercle(grp, x0, R, c, r, sens, th0 = 0.35) {
  const tore = new THREE.Mesh(new THREE.TorusGeometry(R, r, 10, 120), mat(c));
  tore.rotation.y = Math.PI / 2; tore.position.x = x0; grp.add(tore);
  for (const th of [Math.PI / 2 + th0, 3 * Math.PI / 2 + th0]) {
    pointe(grp, v3(x0, R * Math.cos(th), R * Math.sin(th)), v3(0, -Math.sin(th), Math.cos(th)).multiplyScalar(sens), c, r);
  }
}
function tube(grp, pts, c, r, opacite = 1) {
  const courbe = new THREE.CatmullRomCurve3(pts.map(p => v3(...p)), false, 'catmullrom', 0.01);
  grp.add(new THREE.Mesh(new THREE.TubeGeometry(courbe, 40, r, 10, false), mat(c, opacite, 0.3, 0.4)));
}
/* surface latérale d'un cylindre d'axe x, très transparente */
function enveloppe(grp, x0, x1, R, c, opacite) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(R, R, x1 - x0, 96, 1, true), new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: opacite, side: THREE.DoubleSide, depthWrite: false, roughness: 0.8 }));
  m.rotation.z = Math.PI / 2; m.position.x = (x0 + x1) / 2; grp.add(m);
  for (const x of [x0, x1]) {
    const bord = new THREE.Mesh(new THREE.TorusGeometry(R, 0.006, 6, 120), mat('#94A3B8'));
    bord.rotation.y = Math.PI / 2; bord.position.x = x; grp.add(bord);
  }
}

/* grains d'énergie : entrent radialement à la distance r0, à x ∈ [xa, xb], et ralentissent vers l'axe (r = r0 e^{−s}) */
function grains(grp, n, r0, xa, xb) {
  const geo = new THREE.SphereGeometry(0.03, 12, 10), liste = [];
  for (let k = 0; k < n; k++) {
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: PK, transparent: true, opacity: 1, roughness: 0.4 }));
    const th = 2 * Math.PI * ((k * 0.618034) % 1), x = xa + (xb - xa) * ((k * 0.381966 + 0.13) % 1);
    liste.push({ m, th, x, s: 2.6 * ((k * 0.754877) % 1) });
    grp.add(m);
  }
  function placer(dt) {
    for (const g of liste) {
      g.s += dt * 0.55;
      if (g.s > 2.6) g.s -= 2.6;
      const r = r0 * Math.exp(-g.s);
      g.m.position.set(g.x, r * Math.cos(g.th), r * Math.sin(g.th));
      g.m.material.opacity = g.s < 0.25 ? g.s / 0.25 : g.s > 2.1 ? Math.max(0, (2.6 - g.s) / 0.5) : 1;
    }
  }
  placer(0);
  return placer;
}

/* ================================================================ condensateur */
function condensateur(grp) {
  const R = 1, g = 0.32, Lf = 1.85;
  // armatures : disques fins, teintés selon leur charge
  for (const [x, c] of [[-g, '#F2B8B8'], [g, '#B9CBF0']]) {
    const d = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.04, 96), mat(c, 0.72, 0.25, 0.35));
    d.rotation.z = Math.PI / 2; d.position.x = x; grp.add(d);
    const bord = new THREE.Mesh(new THREE.TorusGeometry(R, 0.012, 8, 120), mat(G));
    bord.rotation.y = Math.PI / 2; bord.position.x = x; grp.add(bord);
  }
  enveloppe(grp, -g + 0.02, g - 0.02, R, '#94A3B8', 0.07);
  // fils
  tube(grp, [[-Lf, 0, 0], [-g - 0.02, 0, 0]], G, 0.028);
  tube(grp, [[g + 0.02, 0, 0], [Lf, 0, 0]], G, 0.028);
  fleche(grp, v3(-1.75, 0.2, 0), v3(-1.15, 0.2, 0), G, 0.013);
  // champ électrique entre les armatures
  const pE = [[0, 0]];
  for (let k = 0; k < 6; k++) { const t = 2 * Math.PI * k / 6 + 0.3; pE.push([0.62 * Math.cos(t), 0.62 * Math.sin(t)]); }
  for (const [y, z] of pE) fleche(grp, v3(-g + 0.04, y, z), v3(g - 0.04, y, z), BL, 0.016);
  // champ magnétique du courant de déplacement
  cercle(grp, 0, 0.4, OR, 0.011, 1);
  cercle(grp, 0, 0.84, OR, 0.011, 1, 0.9);
  // vecteur de Poynting sur la tranche
  for (let k = 0; k < 8; k++) {
    const t = 2 * Math.PI * k / 8 + Math.PI / 8;
    fleche(grp, v3(0, 1.5 * Math.cos(t), 1.5 * Math.sin(t)), v3(0, 1.07 * Math.cos(t), 1.07 * Math.sin(t)), PK, 0.022);
  }
  const t1 = Math.PI / 8;
  return {
    boite: new THREE.Box3(v3(-1.45, -1.45, -0.7), v3(1.45, 1.45, 0.7)),
    etiquettes: [
      ['$\\vec E$', BL, v3(0, 0.62 * Math.cos(0.3), 0.62 * Math.sin(0.3)), 0, -13],
      ['$\\vec B$', OR, v3(0, 0.84 * Math.cos(1.75), 0.84 * Math.sin(1.75)), -14, 6],
      ['$\\vec\\Pi$', PK, v3(0, 1.5 * Math.cos(t1), 1.5 * Math.sin(t1)), 16, -4],
      ['$i$', G, v3(-1.45, 0.2, 0), 0, -14],
      ['$+Q$', RE, v3(-g, -R - 0.04, 0), -30, 10],
      ['$-Q$', BU, v3(g, -R - 0.04, 0), 24, 12]
    ],
    grains: [26, 1.55, -g + 0.08, g - 0.08]
  };
}

/* ================================================================ bobine */
function bobine(grp) {
  const a = 0.62, x0 = -1.2, x1 = 1.2, n = 8;
  class Helice extends THREE.Curve {
    getPoint(t, cible = new THREE.Vector3()) {
      const th = 2 * Math.PI * n * t;
      return cible.set(x0 + (x1 - x0) * t, a * Math.cos(th), a * Math.sin(th));
    }
  }
  grp.add(new THREE.Mesh(new THREE.TubeGeometry(new Helice(), 900, 0.026, 10, false), mat(CU, 1, 0.55, 0.35)));
  enveloppe(grp, x0, x1, a, '#94A3B8', 0.05);
  tube(grp, [[-1.9, a + 0.12, 0], [x0 - 0.12, a + 0.1, 0], [x0, a, 0]], CU, 0.026);
  tube(grp, [[x1, a, 0], [x1 + 0.12, a + 0.1, 0], [1.9, a + 0.12, 0]], CU, 0.026);
  fleche(grp, v3(-1.85, a + 0.3, 0), v3(-1.35, a + 0.3, 0), G, 0.013);
  // champ magnétique axial
  fleche(grp, v3(-1.55, 0, 0), v3(1.6, 0, 0), OR, 0.018);
  for (const [y, z] of [[0.3, 0], [-0.15, 0.26], [-0.15, -0.26]]) fleche(grp, v3(-1.0, y, z), v3(1.05, y, z), OR, 0.016);
  // champ électrique induit, opposé au courant des spires
  cercle(grp, -0.62, 0.44, BL, 0.011, -1);
  cercle(grp, 0.62, 0.44, BL, 0.011, -1);
  // vecteur de Poynting
  for (let k = 0; k < 8; k++) {
    const t = 2 * Math.PI * k / 8 + Math.PI / 8;
    fleche(grp, v3(0, 1.22 * Math.cos(t), 1.22 * Math.sin(t)), v3(0, 0.74 * Math.cos(t), 0.74 * Math.sin(t)), PK, 0.022);
  }
  const t1 = 7 * Math.PI / 8;
  return {
    boite: new THREE.Box3(v3(-1.7, -1.2, -0.6), v3(1.7, 1.2, 0.6)),
    etiquettes: [
      ['$\\vec B$', OR, v3(1.6, 0, 0), 16, 0],
      ['$\\vec E$', BL, v3(-0.62, 0.44 * Math.cos(2.3), 0.44 * Math.sin(2.3)), -6, 14],
      ['$\\vec\\Pi$', PK, v3(0, 1.22 * Math.cos(t1), 1.22 * Math.sin(t1)), 16, -4],
      ['$i$', G, v3(-1.6, a + 0.3, 0), 0, -14]
    ],
    grains: [30, 1.25, -1.05, 1.05]
  };
}

const CAS = {
  condensateur: { f: condensateur, label: 'Condensateur plan en charge, en 3D : champ électrique entre les armatures, champ magnétique du courant de déplacement en cercles autour de l\'axe, vecteur de Poynting dirigé vers l\'axe sur la tranche.' },
  bobine: { f: bobine, label: 'Solénoïde dont l\'intensité croît, en 3D : champ magnétique axial, champ électrique induit en cercles autour de l\'axe, vecteur de Poynting dirigé vers l\'axe sur la surface latérale.' }
};

function typeset(el, essai = 0) {
  const MJ = window.MathJax;
  if (MJ && MJ.typesetPromise) { MJ.typesetPromise([el]).catch(() => {}); return; }
  if (essai < 60) setTimeout(() => typeset(el, essai + 1), 250);
}

function figure(hote) {
  const cas = CAS[hote.dataset.cas];
  if (!cas) return;
  const zone = document.createElement('div');
  zone.className = 'p3d-zone';
  zone.style.position = 'relative';
  hote.appendChild(zone);
  const S = creerScene(zone, { ratio: 0.74, hMax: 480, label: cas.label, manip: true });
  if (!S) return;
  S.renderer.domElement.style.display = 'block';
  S.renderer.domElement.style.width = '100%';
  const grp = new THREE.Group();
  S.scene.add(grp);
  const d = cas.f(grp);
  S.cadrer(d.boite, v3(0, 0, 0), 16, 38);
  const avancer = grains(grp, ...d.grains);

  // étiquettes HTML
  const etq = d.etiquettes.map(([tex, c, p, dx, dy]) => {
    const s = document.createElement('span');
    s.className = 'sch-l'; s.style.color = c; s.style.background = 'rgba(255,255,255,0.78)'; s.style.borderRadius = '4px'; s.style.padding = '1px 3px'; s.innerHTML = tex;
    zone.appendChild(s);
    return { s, p, dx, dy };
  });
  typeset(zone);

  // boutons de vue
  const btns = document.createElement('p');
  btns.className = 'dyn-btns';
  [['Vue de départ', () => S.vueInitiale()], ['De côté', () => S.orienter(0, 0)], ['Dans l\'axe', () => S.orienter(0, 90)]].forEach(([t, f]) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.addEventListener('click', f); btns.appendChild(b);
  });
  hote.appendChild(btns);

  const cv = S.renderer.domElement, q = new THREE.Vector3();
  let visible = true, prec = 0;
  new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible) requestAnimationFrame(image); }, { rootMargin: '100px' }).observe(zone);
  function image(t) {
    if (!visible) return;
    const dt = prec ? Math.min(0.05, (t - prec) / 1000) : 0; prec = t;
    if (!reduit) avancer(dt);
    const w = cv.clientWidth, h = cv.clientHeight, ox = cv.offsetLeft, oy = cv.offsetTop;
    for (const e of etq) {
      q.copy(e.p).project(S.camera);
      e.s.style.left = (ox + (q.x + 1) / 2 * w + e.dx).toFixed(1) + 'px';
      e.s.style.top = (oy + (1 - q.y) / 2 * h + e.dy).toFixed(1) + 'px';
    }
    requestAnimationFrame(image);
  }
  requestAnimationFrame(image);
}

document.querySelectorAll('.p3d-fig').forEach(h => { if (!h.dataset.pret) { h.dataset.pret = '1'; figure(h); } });
