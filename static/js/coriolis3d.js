/* Force de Coriolis (physique/meca/coriolis) : les figures en 3D (three.js, socle scene3d.js).
   Module à charger après dynsys.js et tqc/commun.js, dont il emploie les curseurs et les boutons.
   Conteneurs remplis par ce script :
     c3-manege    un palet va tout droit : vu du dehors, vu du manège     c3-vecteur   ω ∧ u fait tourner u
     c3-globe     route inertielle sur une Terre sphérique                c3-axe       Coriolis, retouche de la force centrifuge
     c3-cone      palet ou masse d'air sur un cône qui tourne             c3-relief    relief du potentiel et points de Lagrange
   Axes de three.js : y vers le haut. Physique plane : (x, y) du calcul devient (x, −z) de la scène, si bien que
   le sens direct du calcul est le sens inverse des aiguilles d'une montre vu d'en haut.
   Chaque scène n'est créée qu'à l'approche de l'écran : le nombre de contextes WebGL est limité.            */
import { THREE, creerScene } from './scene3d.js?manip=2';

function creer(hote, o) { hote.classList.add('ca-scene'); const S = creerScene(hote, o); return S; }
const D = window.Dyn, T = window.TQC, TAU = 2 * Math.PI, RAD = Math.PI / 180, nf = D.nf;
const ENV = 0.42, COR = '#7A4FC0', CEN = '#D9A400', VIT = '#D6335A', VERT = '#0B8F6A', PALET = '#2B2F6B', ENC = '#334155';
const Y = new THREE.Vector3(0, 1, 0), v3 = (x, y, z) => new THREE.Vector3(x, y, z);

/* ------------------------------------------------------------------ outils */
function mat(c, o = {}) {
  return new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.5, metalness: 0.05, envMapIntensity: ENV, transparent: (o.opacity || 1) < 1, depthWrite: (o.opacity || 1) >= 1 }, o));
}
/* flèche réutilisable : .mettre(a, b) la tend de a vers b, et la cache si elle est trop courte */
function fleche(grp, c, r) {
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
function trace(grp, c, r, max) {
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
const GROS = window.innerWidth < 600 ? 1.45 : 1;        // sur téléphone, les étiquettes grandissent
function etiquette(texte, taille, c, i, halo = '#fff') {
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
function bille(grp, r, c) { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 20), mat(c, { roughness: 0.3 })); b.castShadow = true; grp.add(b); return b; }
function anneau(grp, R, c, r = 0.012, o = 1) { const t = new THREE.Mesh(new THREE.TorusGeometry(R, r, 8, 160), mat(c, { opacity: o })); t.rotation.x = Math.PI / 2; grp.add(t); return t; }
function boite(x0, x1, y0, y1, z0, z1) { return new THREE.Box3(v3(x0, y0, z0), v3(x1, y1, z1)); }
let texTerre = null;
function terre(R) {
  if (!texTerre) { texTerre = new THREE.TextureLoader().load('/images/terre.webp'); texTerre.colorSpace = THREE.SRGBColorSpace; texTerre.anisotropy = 8; }
  const m = new THREE.Mesh(new THREE.SphereGeometry(R, 96, 64), new THREE.MeshStandardMaterial({ envMapIntensity: ENV, map: texTerre, roughness: 0.8, metalness: 0 }));
  return m;
}
/* point de longitude lo et de latitude la (degrés) sur une sphère de rayon R, avec la texture ci-dessus */
function geo(la, lo, R = 1) { const a = la * RAD, b = lo * RAD; return v3(R * Math.cos(a) * Math.cos(b), R * Math.sin(a), -R * Math.cos(a) * Math.sin(b)); }
function ciel(S, c = '#0B1838') { S.renderer.setClearColor(new THREE.Color(c), 1); S.renderer.domElement.style.borderRadius = '18px'; S.scene.traverse(o => { if (o.material && o.material.isShadowMaterial) o.visible = false; }); }
function etoiles(S, n, R) {
  const p = []; for (let i = 0; i < n; i++) { const u = v3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize().multiplyScalar(R); p.push(u.x, u.y, u.z); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  S.scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: '#CFE0FF', size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.8 })));
}
function lecture(host, noms) {
  const b = D.el('div', 'ca-lect'), vs = noms.map(n => { const d = D.el('div', '', `<span class="k">${n}</span><span class="v"></span>`); b.appendChild(d); return d.lastChild; });
  host.appendChild(b); return l => l.forEach((x, i) => { if (vs[i].innerHTML !== x) vs[i].innerHTML = x; });
}
function tour(S, box) { D.bouton(box, 'Vue de départ', () => S.vueInitiale()); }

/* ------------------------------------------------------------------ 1. le manège */
function manege(host) {
  const etroit = host.clientWidth < 520, S = creer(host, { ratio: etroit ? 1.55 : 0.47, hMax: 620, manip: true, label: 'Un palet traverse un plateau tournant. À gauche, vu du dehors, il va tout droit. À droite, vu du plateau, sa trajectoire se courbe.' });
  if (!S) return;
  const PAST = ['#89BAD8', '#F7B98F', '#C9DCEA', '#E9A5AF', '#8D76A8', '#B8AECF'], R = 1, A = 0.5;
  let tours = 1, dec = 0, t = 0, forces = true, fin = 0;
  const cote = etroit ? [v3(0, 0, -1.42), v3(0, 0, 1.42)] : [v3(-1.42, 0, 0), v3(1.42, 0, 0)];
  /* nappe à carreaux : ce qui est immobile pour l'observateur du dehors */
  const cv = document.createElement('canvas'); cv.width = cv.height = 512; const g = cv.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512); g.fillStyle = 'rgba(240,110,150,0.42)';
  for (let i = 0; i < 8; i += 2) { g.fillRect(i * 64, 0, 64, 512); g.fillRect(0, i * 64, 512, 64); }
  const nappe = new THREE.CanvasTexture(cv); nappe.colorSpace = THREE.SRGBColorSpace; nappe.anisotropy = 8; nappe.wrapS = nappe.wrapT = THREE.RepeatWrapping; nappe.repeat.set(1.25, 1.25);
  const vues = cote.map((c, k) => {
    const G = new THREE.Group(), table = new THREE.Group(), plateau = new THREE.Group(); G.position.copy(c); S.scene.add(G); G.add(table, plateau);
    const n = new THREE.Mesh(new THREE.CylinderGeometry(1.32, 1.32, 0.05, 96), [mat('#F3C9D6'), new THREE.MeshStandardMaterial({ envMapIntensity: ENV, map: nappe, roughness: 0.9 }), mat('#fff')]); n.position.y = -0.12; n.receiveShadow = true; table.add(n);
    for (let i = 0; i < 12; i++) { const s = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.09, 12, 1, false, i * TAU / 12, TAU / 12), mat(PAST[i % 6], { roughness: 0.7 })); s.position.y = -0.045; s.receiveShadow = true; plateau.add(s); }
    const vert = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.1, 28), mat(VERT)); vert.castShadow = true; vert.position.set(0, 0.05, -A); plateau.add(vert);
    const pal = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 32), mat(PALET, { roughness: 0.3 })); pal.castShadow = true; G.add(pal);
    const e = etiquette(k ? 'Vu du plateau' : 'Vu du dehors', etroit ? 0.15 : 0.24, ENC); e.position.set(0, 0.12, 1.5); G.add(e);
    return { G, table, plateau, pal, tr: trace(G, PALET, 0.014, 700), fv: fleche(G, VIT, 0.016), fc: fleche(G, COR, 0.016), fe: fleche(G, CEN, 0.016) };
  });
  S.cadrer(etroit ? boite(-1.34, 1.34, -0.1, 0.1, -2.75, 3.0) : boite(-2.76, 2.76, -0.1, 0.1, -1.3, 1.62), v3(0, 0, etroit ? 0.12 : 0.1), etroit ? 76 : 62, 0);
  const DUREE = 6;                               // secondes d'écran pour traverser un diamètre
  function inertiel(s) { const x0 = -Math.sqrt(R * R - dec * dec); return [x0 + 2 * R * s, dec]; }    // s : temps, 1 = un diamètre parcouru
  function vu(s) { const p = inertiel(s), a = -TAU * tours * s, c = Math.cos(a), d = Math.sin(a); return [c * p[0] - d * p[1], d * p[0] + c * p[1]]; }
  const sc = (p, y = 0.03) => v3(p[0], y, -p[1]);
  function poser() {
    const a = TAU * tours * t, smax = Math.sqrt(R * R - dec * dec) / R;
    vues[0].plateau.rotation.y = a; vues[1].table.rotation.y = -a;
    [inertiel, vu].forEach((f, k) => {
      const V = vues[k], s = Math.min(t, smax), p = f(s); V.pal.position.copy(sc(p)); V.pal.rotation.y = k ? 0 : 0; V.tr.ajouter(sc(p, 0.014), 0.012);
      const w = TAU * tours, h = 1e-4, q = f(s + h), v = [(q[0] - p[0]) / h, (q[1] - p[1]) / h], e = 0.13, b = sc(p, 0.075);
      V.fv.mettre(b, b.clone().add(sc([v[0] * e, v[1] * e], 0)));
      if (k && forces) { const m = 0.018; V.fc.mettre(b, b.clone().add(sc([2 * w * v[1] * m, -2 * w * v[0] * m], 0))); V.fe.mettre(b, b.clone().add(sc([w * w * p[0] * m, w * w * p[1] * m], 0))); }
      else V.fc.visible = V.fe.visible = false;
    });
  }
  function relancer() { t = 0; fin = 0; vues.forEach(V => V.tr.vider()); poser(); }
  function pas(dt) { const smax = Math.sqrt(R * R - dec * dec) / R; if (t < smax) t = Math.min(smax, t + dt / DUREE); else if ((fin += dt) > 2.5) return relancer(); poser(); }
  const ctl = T.commandes(host), gr = T.grille(ctl), box = T.boutons(ctl);
  D.slider(gr, 'tours pendant la traversée', -2, 2, 0.05, tours, v => nf(v, 2), v => { tours = v; relancer(); });
  D.slider(gr, 'décalage du palet', -0.7, 0.7, 0.05, dec, v => nf(v, 2), v => { dec = v; relancer(); });
  const an = T.animer(host, pas, box); D.bouton(box, '↺ Relancer', () => { relancer(); an.marche(true); });
  const bf = D.bouton(box, 'Forces d\'inertie', () => { forces = !forces; bf.setAttribute('aria-pressed', forces); poser(); }); bf.setAttribute('aria-pressed', 'true'); tour(S, box);
  if (T.calme) t = 0.5; poser();
}

/* ------------------------------------------------------------------ 2. ω ∧ u */
function vecteur(host) {
  const S = creer(host, { ratio: 0.5, hMax: 400, manip: true, label: 'Un vecteur u tourne autour de l\'axe ω : la flèche ω ∧ u est tangente au cercle décrit par son extrémité.' });
  if (!S) return;
  let inc = 60, th = 0.6, w = 1; const G = S.scene, L = 1.5;
  const fo = fleche(G, '#5B3FA0', 0.028), fu = fleche(G, '#970E53', 0.026), fd = fleche(G, '#D98A00', 0.026), fu2 = fleche(G, '#E58DB2', 0.018), O = v3(0, 0, 0);
  bille(G, 0.05, ENC);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 72, 1, true), mat('#E58DB2', { opacity: 0.2, side: THREE.DoubleSide })); G.add(cone);
  const cer = anneau(G, 1, '#970E53', 0.008, 0.6), ray = trace(G, '#94A3B8', 0.007, 60);
  const eo = etiquette('ω', 0.3, '#5B3FA0', true), eu = etiquette('u', 0.3, '#970E53', true), ed = etiquette('ω ∧ u', 0.27, '#A86A00', true); G.add(eo, eu, ed);
  S.cadrer(boite(-1.5, 1.5, 0, 1.75, -0.9, 0.9), v3(0, 0.8, 0), 24, 18);
  function poser() {
    const r = L * Math.sin(inc * RAD), h = L * Math.cos(inc * RAD), p = a => v3(r * Math.cos(a), h, -r * Math.sin(a)), u = p(th), k = 0.75 * w, d = v3(-r * Math.sin(th), 0, -r * Math.cos(th)).multiplyScalar(k);
    fo.mettre(O, v3(0, 0.4 + 1.2 * w, 0)); eo.position.set(0.17, 0.5 + 1.2 * w, 0);
    fu.mettre(O, u); fu2.mettre(O, p(th + 0.45 * w)); fd.mettre(u, u.clone().add(d)); eu.position.copy(u).multiplyScalar(0.6).add(v3(0, 0.17, 0)); ed.position.copy(u).add(d.clone().multiplyScalar(0.6)).multiplyScalar(1.13).add(v3(0, 0.16, 0));
    cer.scale.set(r, r, 1 / 1); cer.position.y = h; cone.visible = h > 0.03; cone.scale.set(r, h, r); cone.rotation.x = Math.PI; cone.position.y = h / 2; ray.ligne([v3(0, h, 0), u]);
    lire([nf(w, 1) + '&nbsp;rad/s', nf(L * Math.sin(inc * RAD) / L, 2) + '&nbsp;<i>u</i>', nf(w * r / L, 2) + '&nbsp;<i>u</i>&nbsp;/&nbsp;s']);
  }
  const lire = lecture(host, ['vitesse de rotation', 'rayon du cercle', 'longueur de <i>ω</i>&nbsp;∧&nbsp;<i>u</i>']);
  const ctl = T.commandes(host), gr = T.grille(ctl), box = T.boutons(ctl);
  D.slider(gr, 'angle entre <i>ω</i> et <i>u</i>', 5, 90, 1, inc, v => v + '°', v => { inc = v; poser(); });
  D.slider(gr, 'vitesse de rotation <i>ω</i>', 0.2, 1, 0.1, w, v => nf(v, 1) + ' rad/s', v => { w = v; poser(); });
  T.animer(host, dt => { th += w * dt; poser(); }, box); tour(S, box); poser();
}

/* ------------------------------------------------------------------ 3. le globe */
function globe(host) {
  const S = creer(host, { ratio: 0.72, hMax: 540, manip: true, label: 'La Terre, un palet lancé de La Rochelle, sa route inertielle le long d\'un grand cercle et sa trace sur le sol.' });
  if (!S) return; ciel(S); etoiles(S, 500, 30);
  const DEP = { nord: [46.2, -1.2], sud: [-46.2, -1.2] };
  let hemi = 'nord', dir = 'E', tourne = true, sol = true, t = 0, fin = 0;
  const M = new THREE.Group(), sph = new THREE.Group(), dansT = new THREE.Group(); S.scene.add(M); M.add(sph); sph.add(terre(1), dansT);
  const axe = trace(M, '#CBD5E1', 0.008, 4); axe.ligne([v3(0, -1.25, 0), v3(0, 1.25, 0)]);
  const par = anneau(dansT, 1, '#FFFFFF', 0.004, 0.75), grand = trace(M, '#FFB347', 0.007, 200), tr = trace(dansT, '#FF4F7B', 0.012, 1600), pal = bille(M, 0.036, '#FFE066'), dep = bille(dansT, 0.022, '#fff');
  /* la partie cachée par la Terre se devine en transparence */
  const voile = c => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.28, depthTest: false, depthWrite: false }), palF = new THREE.Mesh(pal.geometry, voile('#FFE066')); M.add(palF);
  const grandF = new THREE.InstancedMesh(grand.m.geometry, voile('#FFB347'), 200); grandF.instanceMatrix = grand.m.instanceMatrix; grandF.frustumCulled = false; M.add(grandF);
  S.cadrer(boite(-0.8, 0.8, -0.9, 0.9, -0.8, 0.8), v3(0, 0, 0), 20, 96);
  let A, B;                                      // le palet est en A cos t + B sin t dans le référentiel inertiel (t en radians, 2π = 24 h)
  function preparer() {
    const [la, lo] = DEP[hemi], c = Math.cos(la * RAD), s = Math.sin(la * RAD); A = geo(la, lo);
    const est = v3(-Math.sin(lo * RAD), 0, -Math.cos(lo * RAD)), nord = v3().crossVectors(A, est).normalize();
    if (!tourne) B = { E: est, O: est.clone().negate(), N: nord, S: nord.clone().negate() }[dir].clone();
    else B = { E: est.clone(), O: est.clone().negate(), N: est.clone().multiplyScalar(c).addScaledVector(nord, Math.abs(s)), S: est.clone().multiplyScalar(c).addScaledVector(nord, -Math.abs(s)) }[dir];
    par.position.y = s; par.scale.set(c, c, 1); dep.position.copy(A);
    const p = []; for (let i = 0; i <= 160; i++) p.push(pt(i / 160 * TAU).multiplyScalar(1.006)); grand.ligne(p); grandF.count = grand.m.count;
    t = 0; fin = 0; tr.vider(); poser();
  }
  const pt = a => A.clone().multiplyScalar(Math.cos(a)).addScaledVector(B, Math.sin(a));
  function latlon(p) { return [Math.asin(D.clamp(p.y, -1, 1)) / RAD, Math.atan2(-p.z, p.x) / RAD]; }
  function poser() {
    const r = tourne ? t : 0, p = pt(t); sph.rotation.y = r; M.rotation.y = sol ? -r : 0;
    pal.position.copy(p).multiplyScalar(1.02); palF.position.copy(pal.position); const g = p.clone().applyAxisAngle(Y, -r); tr.ajouter(g.clone().multiplyScalar(1.008), 0.014);
    const l = latlon(g), h = t / TAU * 24;
    lire([Math.floor(h) + '&nbsp;h&nbsp;' + ('0' + Math.floor(h % 1 * 60)).slice(-2), nf(Math.abs(l[0]), 0) + '°&nbsp;' + (l[0] < 0 ? 'S' : 'N'), nf(Math.abs(l[1]), 0) + '°&nbsp;' + (l[1] < 0 ? 'O' : 'E')]);
  }
  function pas(dt) { if (t < TAU) t = Math.min(TAU, t + dt * TAU / 16); else if ((fin += dt) > 3) return preparer(); poser(); }
  const lire = lecture(host, ['temps écoulé', 'latitude du palet', 'longitude du palet']), ctl = T.commandes(host), b1 = T.boutons(ctl), b2 = T.boutons(ctl), b3 = T.boutons(ctl);
  T.choix(b1, [['N', 'Nord'], ['E', 'Est'], ['S', 'Sud'], ['O', 'Ouest']], dir, v => { dir = v; preparer(); });
  T.choix(b2, [[false, 'Terre arrêtée'], [true, 'Terre qui tourne']], tourne, v => { tourne = v; preparer(); });
  T.choix(b2, [[false, 'Vu de l\'espace'], [true, 'Vu du sol']], sol, v => { sol = v; poser(); });
  const an = T.animer(host, pas, b3); D.bouton(b3, '↺ Relancer', () => { preparer(); an.marche(true); });
  const bh = D.bouton(b3, 'Départ dans l\'hémisphère Sud', () => { hemi = hemi === 'nord' ? 'sud' : 'nord'; bh.setAttribute('aria-pressed', hemi === 'sud'); preparer(); }); bh.setAttribute('aria-pressed', 'false'); tour(S, b3);
  preparer(); if (T.calme) { for (let i = 0; i < 120; i++) { t = i / 120 * TAU * 0.45; poser(); } }
}

/* ------------------------------------------------------------------ 4. l'axe retouché */
function axe(host) {
  const S = creer(host, { ratio: 0.72, hMax: 520, manip: true, label: 'Un palet posé à 46° nord et la force centrifuge qu\'il subit : sa vitesse l\'allonge, la raccourcit ou l\'incline.' });
  if (!S) return; ciel(S); etoiles(S, 400, 30);
  const G = S.scene, t = terre(1); G.add(t); const A = geo(46.2, -1.2), est = v3(-Math.sin(-1.2 * RAD), 0, -Math.cos(-1.2 * RAD)), nord = v3().crossVectors(A, est).normalize(), O = v3(0, 0, 0);
  const VIO = '#C9A6FF', ax0 = fleche(G, '#7C8AA8', 0.012), ax1 = fleche(G, '#E8EEFA', 0.02), f0 = fleche(G, '#A88A2E', 0.013), f1 = fleche(G, '#FFD23F', 0.02), dv = fleche(G, '#FF5C86', 0.017), cor = fleche(G, VIO, 0.026);
  bille(G, 0.035, '#fff').position.copy(A).multiplyScalar(1.01);
  /* par transparence : de l'axe au palet, perpendiculairement à l'axe, et l'axe lui-même dans la Terre */
  const rot = fleche(G, '#FF8FAC', 0.013), vus = [['#A9B4CC', 0.004], ['#FFD23F', 0.006]].map(([c, r]) => [0, 1].map(k => { const f = trace(G, c, r, 4); f.m.material = new THREE.MeshBasicMaterial({ color: k ? c : (c === '#FFD23F' ? '#FFFFFF' : c), transparent: true, opacity: 0.75, depthTest: false, depthWrite: false }); f.m.renderOrder = 5; return f; }));
  const rayon = (f, W) => { const pied = W.clone().multiplyScalar(W.dot(A) / W.lengthSq()); f[0].ligne([pied, W.clone().normalize()]); f[1].ligne([pied, A]); };
  const e = [['vitesse', '#FF8FAC'], ['centrifuge', '#FFD23F'], ['déviation', VIO], ['rotation du palet', '#FF8FAC']].map(x => { const s = etiquette(x[0], 0.15, x[1], false, '#0B1838'); G.add(s); return s; });
  S.cadrer(boite(-0.35, 1.25, 0.15, 1.6, -0.75, 0.75), v3(0.38, 0.84, 0), 22, 56);
  let dir = 'N', u = 0;                          // u : 0 au repos, 1 à pleine vitesse
  const DIR = { E: est, O: est.clone().negate(), N: nord, S: nord.clone().negate() }, TXT = {
    E: 'Vers l\'<b>est</b>, le palet tourne plus vite que la Terre. La force centrifuge augmente&nbsp;: déviation vers le <b>sud</b>.',
    O: 'Vers l\'<b>ouest</b>, le palet tourne moins vite que la Terre. La force centrifuge diminue&nbsp;: déviation vers le <b>nord</b>.',
    N: 'Vers le <b>nord</b>, l\'axe de la rotation totale penche vers l\'ouest. La force centrifuge s\'incline&nbsp;: déviation vers l\'<b>est</b>.',
    S: 'Vers le <b>sud</b>, l\'axe de la rotation totale penche vers l\'est. La force centrifuge s\'incline&nbsp;: déviation vers l\'<b>ouest</b>.' };
  const cen = W => v3().crossVectors(W, v3().crossVectors(W, A)).negate();
  function poser() {
    const v = DIR[dir].clone().multiplyScalar(0.42 * u), W = dir === 'E' || dir === 'O' ? Y.clone().multiplyScalar(1 + (dir === 'E' ? 0.42 : -0.42) * u / Math.hypot(A.x, A.z)) : Y.clone().add(v3().crossVectors(A, v)), F0 = cen(Y), F1 = cen(W), k = 0.55, s = A.clone().multiplyScalar(1.03);
    const pen = dir === 'N' || dir === 'S', b0 = v3(0, 1.34, 0), b1 = pen ? W.clone().multiplyScalar(1.34) : W.clone().setLength(1 + 0.34 * W.length());
    ax0.mettre(O, b0); ax1.mettre(O, b1); rot.mettre(b0, pen ? b1 : b0); e[3].visible = pen && u > 0.6; e[3].position.copy(b0).lerp(b1, 0.5).add(v3(0, 0.12, 0));
    rayon(vus[0], Y); rayon(vus[1], W);   // la partie qui dépasse du pôle est proportionnelle à la rotation
    f0.mettre(s, s.clone().addScaledVector(F0, k)); f1.mettre(s, s.clone().addScaledVector(F1, k));
    dv.mettre(s, s.clone().addScaledVector(v, 1.25));
    const d = F1.clone().sub(F0); d.addScaledVector(A, -d.dot(A)); cor.mettre(s, s.clone().addScaledVector(d, 1.1));
    e[0].position.copy(s).addScaledVector(v, 1.25).addScaledVector(DIR[dir], 0.12).addScaledVector(A, 0.06); e[1].position.copy(s).addScaledVector(F1, k).add(v3(0.2, -0.1, 0)); e[2].position.copy(s).addScaledVector(d, 1.1).addScaledVector(d.clone().normalize(), 0.13).addScaledVector(A, 0.05);
    e[0].visible = e[2].visible = u > 0.6;
  }
  const info = T.infos(host, Object.values(TXT)), ctl = T.commandes(host), b1 = T.boutons(ctl), b2 = T.boutons(ctl); info.innerHTML = TXT[dir];
  T.choix(b1, [['N', 'Nord'], ['E', 'Est'], ['S', 'Sud'], ['O', 'Ouest']], dir, x => { dir = x; u = T.calme ? 1 : 0; info.innerHTML = TXT[x]; poser(); });
  T.animer(host, dt => { if (u < 1) { u = Math.min(1, u + dt / 1.4); poser(); } }); tour(S, b2); if (T.calme) u = 1; poser();
}

/* ------------------------------------------------------------------ 5. le cône */
function cone(host) {
  const S = creer(host, { ratio: 0.56, hMax: 520, manip: true, label: 'Un palet glisse sur un cône dans un référentiel tournant : au lieu de descendre, il en fait le tour.' });
  if (!S) return;
  const Rm = 2.6, HH = 1.15, n = 70;
  let bosse = true, f = 1, k = 0, s = 0.2, masse = false, P = [], temps = 0, fin = 0;
  const G = S.scene, alt = r => (bosse ? HH * (1 - r / Rm) : HH * r / Rm);
  let relief = null; const lignes = [];
  function batir() {
    if (relief) { G.remove(relief); relief.geometry.dispose(); } lignes.forEach(l => { G.remove(l); l.geometry.dispose(); }); lignes.length = 0;
    const pos = [], col = [], ix = [], c = new THREE.Color(), c1 = new THREE.Color('#F08A5D'), c2 = new THREE.Color('#F6E3B4'), c3 = new THREE.Color('#5BA4D8'), Nr = 26, Na = 120;
    for (let i = 0; i <= Nr; i++) for (let j = 0; j <= Na; j++) { const r = Rm * i / Nr, a = TAU * j / Na, h = alt(r), q = h / HH; pos.push(r * Math.cos(a), h, -r * Math.sin(a)); q > 0.5 ? c.lerpColors(c2, c1, 2 * q - 1) : c.lerpColors(c3, c2, 2 * q); col.push(c.r, c.g, c.b); }
    for (let i = 0; i < Nr; i++) for (let j = 0; j < Na; j++) { const p = i * (Na + 1) + j, q = p + Na + 1; ix.push(p, q, p + 1, p + 1, q, q + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(ix); g.computeVertexNormals();
    relief = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ envMapIntensity: ENV, vertexColors: true, roughness: 0.65, side: THREE.DoubleSide })); relief.receiveShadow = true; G.add(relief);
    for (let i = 1; i <= 7; i++) { const r = Rm * i / 7, l = anneau(G, r, '#fff', 0.009, 0.8); l.position.y = alt(r) + 0.006; lignes.push(l); }
    eh.position.copy(bosse ? v3(0, HH + 0.45, 0) : v3(-Rm * 0.72, HH + 0.22, -Rm * 0.72)); eb.position.copy(bosse ? v3(-Rm * 0.86, 0.2, -Rm * 0.8) : v3(0, 0.22, 0));
  }
  const eh = etiquette('haute pression', 0.24, '#B4441B'), eb = etiquette('basse pression', 0.24, '#1F5F93'); G.add(eh, eb);
  const pal = bille(G, 0.085, PALET), fv = fleche(G, VIT, 0.026), fp = fleche(G, CEN, 0.026), fc = fleche(G, COR, 0.026), tr = trace(G, PALET, 0.018, 3000);
  const nuee = new THREE.InstancedMesh(new THREE.SphereGeometry(0.038, 12, 8), new THREE.MeshStandardMaterial({ envMapIntensity: ENV, color: '#3B82C4', roughness: 0.4 }), n), ob = new THREE.Object3D(); nuee.frustumCulled = false; G.add(nuee);
  S.cadrer(boite(-Rm, Rm, 0, HH, -Rm * 0.7, Rm * 1.06), v3(0, 0.25, 0.22), 48, 0);
  const pente = () => (bosse ? 1 : -1) * s;     // force radiale par unité de masse : vers le bas de la pente
  function vEq() {                               // vitesse de dérive (radiale, tangentielle) quand pente, Coriolis et frottement s'équilibrent
    const d = k * k + f * f, g = pente(); return [g * k / d, -g * f / d];
  }
  function relancer() {
    temps = 0; fin = 0; tr.vider(); P = []; const r0 = bosse ? 1.05 : 1.75, a0 = Math.PI * 0.75;
    if (!masse) P.push([r0 * Math.cos(a0), r0 * Math.sin(a0), 0, 0]);
    else for (let i = 0; i < n; i++) { const q = vEq(), a = Math.random() * TAU, m = 0.26 * Math.sqrt(Math.random()), b = Math.random() * TAU, x = r0 * Math.cos(a0) + 0.22 * Math.cos(b) * Math.sqrt(Math.random()), y = r0 * Math.sin(a0) + 0.22 * Math.sin(b), r = Math.hypot(x, y); P.push([x, y, (q[0] * x - q[1] * y) / r + m * Math.cos(a), (q[0] * y + q[1] * x) / r + m * Math.sin(a)]); }
    nuee.visible = masse; poser();
  }
  function acc(q) { const r = Math.hypot(q[0], q[1]) || 1e-6, g = pente() * Math.min(1, r / 0.08); return [q[2], q[3], g * q[0] / r + f * q[3] - k * q[2], g * q[1] / r - f * q[2] - k * q[3]]; }
  function rk(q, h) { const a = acc(q), z = (c, e) => q.map((x, i) => x + e * c[i]), b = acc(z(a, h / 2)), c = acc(z(b, h / 2)), d = acc(z(c, h)); return q.map((x, i) => x + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i])); }
  const sur = (x, y, e = 0) => v3(x, alt(Math.min(Rm, Math.hypot(x, y))) + e, -y);
  function moyenne() { const m = [0, 0, 0, 0]; P.forEach(q => q.forEach((x, i) => { m[i] += x / P.length; })); return m; }
  function poser() {
    const m = moyenne(), r = Math.hypot(m[0], m[1]) || 1e-6, c = sur(m[0], m[1], 0.09), e = 1.7;
    pal.position.copy(c); pal.scale.setScalar(masse ? 1.5 : 1); tr.ajouter(sur(m[0], m[1], 0.022), 0.03);
    if (masse) P.forEach((q, i) => { ob.position.copy(sur(q[0], q[1], 0.04)); ob.updateMatrix(); nuee.setMatrixAt(i, ob.matrix); }); nuee.instanceMatrix.needsUpdate = true;
    const vers = (a, b) => c.clone().add(v3(a * e, 0, -b * e)).setY(c.y + (alt(Math.min(Rm, Math.hypot(m[0] + a * e, m[1] + b * e))) - alt(Math.min(Rm, r))));
    fv.mettre(c, vers(m[2], m[3])); fp.mettre(c, vers(1.6 * pente() * m[0] / r, 1.6 * pente() * m[1] / r)); fc.mettre(c, vers(1.6 * f * m[3], -1.6 * f * m[2]));
  }
  function pas(dt) {
    const r = Math.hypot(...moyenne().slice(0, 2)), stop = r > Rm - 0.12 || r < 0.12 || temps > 75;
    if (stop) { if ((fin += dt) > 2) relancer(); return; }
    for (let i = 0; i < 4; i++) P = P.map(q => rk(q, dt * 3.2 / 4)); temps += dt * 3.2; poser();
  }
  function sens() { const h = (f > 0) === bosse, q = k > 0.02; info.innerHTML = (bosse ? 'Autour d\'une <b>haute pression</b>' : 'Autour d\'une <b>basse pression</b>') + ', dans l\'hémisphère ' + (f > 0 ? 'Nord' : 'Sud') + '&nbsp;: sens ' + (h ? '<b>des aiguilles d\'une montre</b>' : '<b>inverse des aiguilles d\'une montre</b>') + (q ? (bosse ? ', en s\'éloignant du centre.' : ', en se rapprochant du centre.') : ', à altitude moyenne constante.'); }
  const info = T.infos(host, 'Autour d\'une <b>basse pression</b>, dans l\'hémisphère Nord&nbsp;: sens <b>inverse des aiguilles d\'une montre</b>, en se rapprochant du centre.');
  const ctl = T.commandes(host), gr = T.grille(ctl), b1 = T.boutons(ctl), b2 = T.boutons(ctl);
  D.slider(gr, 'pente', 0.08, 0.35, 0.01, s, v => nf(v / 0.2, 2), v => { s = v; relancer(); });
  D.slider(gr, 'frottement', 0, 0.5, 0.02, k, v => nf(v, 2), v => { k = v; sens(); relancer(); });
  T.choix(b1, [[true, 'Bosse'], [false, 'Creux']], bosse, v => { bosse = v; batir(); sens(); relancer(); });
  T.choix(b1, [[false, 'Un palet'], [true, 'Une masse d\'air']], masse, v => { masse = v; relancer(); });
  T.choix(b1, [[1, 'Nord'], [-1, 'Sud']], f, v => { f = v; sens(); relancer(); });
  const an = T.animer(host, pas, b2); D.bouton(b2, '↺ Relancer', () => { relancer(); an.marche(true); }); tour(S, b2);
  batir(); sens(); relancer(); if (T.calme) for (let i = 0; i < 400; i++) pas(1 / 40);
}

/* ------------------------------------------------------------------ 6. relief du potentiel et points de Lagrange */
function relief(host) {
  const S = creer(host, { ratio: 0.7, hMax: 540, manip: true, label: 'Relief du potentiel dans le référentiel tournant : deux puits, trois cols L1, L2, L3 et deux sommets L4, L5.' });
  if (!S) return; ciel(S, '#081226');
  const Rm = 1.62, Nr = 150, Na = 220, G = S.scene;
  let q = 200, mu = 1 / 201, cor = true, sats = [], mail = null, pts = [], pmax = 0, arret = 0, ou = 'L4';
  const phi = (x, y) => -(1 - mu) / Math.max(1e-3, Math.hypot(x + mu, y)) - mu / Math.max(1e-3, Math.hypot(x - 1 + mu, y)) - (x * x + y * y) / 2;
  const alt = (x, y) => 0.95 - 1.05 * Math.sqrt(Math.max(0, Math.min(1.15, pmax - phi(x, y))));      // hauteur déformée, sommets à 0,95
  function racine(a, b) { const h = x => x - (1 - mu) * (x + mu) / Math.abs(x + mu) ** 3 - mu * (x - 1 + mu) / Math.abs(x - 1 + mu) ** 3; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (h(a) * h(m) <= 0) b = m; else a = m; } return a; }
  const VIR = [[68, 1, 84], [59, 82, 139], [33, 145, 140], [94, 201, 98], [253, 231, 37]];
  const obj = new THREE.Group(); G.add(obj);
  function batir() {
    mu = 1 / (1 + q); const e = Math.cbrt(mu / 3) * 0.3;
    pts = [['L1', racine(0.1, 1 - mu - e), 0], ['L2', racine(1 - mu + e, 2), 0], ['L3', racine(-2, -0.4), 0], ['L4', 0.5 - mu, Math.sqrt(3) / 2], ['L5', 0.5 - mu, -Math.sqrt(3) / 2]];
    pmax = phi(pts[3][1], pts[3][2]);
    if (mail) { G.remove(mail); mail.geometry.dispose(); } while (obj.children.length) obj.remove(obj.children[0]);
    const pos = [], col = [], ix = [], c = new THREE.Color();
    for (let i = 0; i <= Nr; i++) for (let j = 0; j <= Na; j++) {
      const r = Rm * i / Nr, a = TAU * j / Na, x = r * Math.cos(a), y = r * Math.sin(a), h = alt(x, y); pos.push(x, h, -y);
      const u = D.clamp((h + 0.18) / 1.13, 0, 1), w = Math.pow(u, 1.5) * 4, m = Math.min(3, Math.floor(w)), t = w - m, A = VIR[m], B = VIR[m + 1], bande = 0.93 + 0.07 * Math.cos(u * TAU * 16);
      c.setRGB(...[0, 1, 2].map(z => bande * (A[z] + (B[z] - A[z]) * t) / 255), THREE.SRGBColorSpace); col.push(c.r, c.g, c.b);
    }
    for (let i = 0; i < Nr; i++) for (let j = 0; j < Na; j++) { const p = i * (Na + 1) + j, o = p + Na + 1; ix.push(p, o, p + 1, p + 1, o, o + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(ix); g.computeVertexNormals();
    mail = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ envMapIntensity: ENV, vertexColors: true, roughness: 0.6, side: THREE.DoubleSide })); mail.receiveShadow = true; G.add(mail);
    const fond = -0.2, b1 = new THREE.Mesh(new THREE.SphereGeometry(0.12, 32, 24), new THREE.MeshBasicMaterial({ color: '#FFE9A8' })), b2 = new THREE.Mesh(new THREE.SphereGeometry(0.055, 28, 20), new THREE.MeshBasicMaterial({ color: '#9ADCFF' })); b1.position.set(-mu, fond + 0.16, 0); b2.position.set(1 - mu, alt(pts[0][1], 0) + 0.02, 0); obj.add(b1, b2);
    pts.forEach(p => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.022, 16, 12), new THREE.MeshBasicMaterial({ color: '#fff' })), s = etiquette(p[0], 0.17, '#fff', false, '#081226'), h = alt(p[1], p[2]); b.position.set(p[1], h + 0.02, -p[2]); s.position.set(p[1], h + 0.17, -p[2]); obj.add(b, s); });
  }
  const NS = 24, nu = new THREE.InstancedMesh(new THREE.SphereGeometry(0.024, 12, 8), new THREE.MeshBasicMaterial({ color: '#FF4F7B' }), NS), ob = new THREE.Object3D(), fil = trace(G, '#FFD0DC', 0.006, 2400); nu.frustumCulled = false; G.add(nu);
  S.cadrer(boite(-1.3, 1.3, 0, 0.9, -1.25, 1.25), v3(0, 0.3, 0), 55, 20);
  function lacher(p) { ou = p; arret = 0; const l = pts.find(z => z[0] === p); sats = []; fil.vider(); for (let i = 0; i < NS; i++) {
      const a = i / NS * TAU, e = 0.4 + 0.3 * (i % 3);
      if (l[2]) { const R = 1 + 0.012 * e * Math.cos(a), b = Math.sign(l[2]) * (Math.PI / 3 + 0.14 * e * Math.sin(a)); sats.push([R * Math.cos(b) - mu, R * Math.sin(b), 0, 0, true]); }   // sommets, étirés le long de l'orbite
      else sats.push([l[1] + 0.02 * e * Math.cos(a), 0.02 * e * Math.sin(a), 0, 0, true]);
    }
    poser(); }
  function acc(s) { const x = s[0], y = s[1], a = (1 - mu) / Math.hypot(x + mu, y) ** 3, b = mu / Math.hypot(x - 1 + mu, y) ** 3, c = cor ? 2 : 0; return [s[2], s[3], x - a * (x + mu) - b * (x - 1 + mu) + c * s[3], y - (a + b) * y - c * s[2]]; }
  function rk(s, h) { const z = (k, e) => [0, 1, 2, 3].map(i => s[i] + e * k[i]), a = acc(s), b = acc(z(a, h / 2)), c = acc(z(b, h / 2)), d = acc(z(c, h)), o = [0, 1, 2, 3].map(i => s[i] + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i])); o.push(Math.hypot(o[0], o[1]) < Rm - 0.02 && Math.hypot(o[0] + mu, o[1]) > 0.12 && Math.hypot(o[0] - 1 + mu, o[1]) > 0.05); return o; }
  function poser() { sats.forEach((s, i) => { ob.position.set(s[0], alt(s[0], s[1]) + 0.025, -s[1]); ob.scale.setScalar(s[4] ? 1 : 0.0001); ob.updateMatrix(); nu.setMatrixAt(i, ob.matrix); }); nu.instanceMatrix.needsUpdate = true; const s = sats[5]; if (s[4]) fil.ajouter(v3(s[0], alt(s[0], s[1]) + 0.012, -s[1]), 0.008); }
  function pas(dt) { const H = dt * (cor ? 3 : 0.7); for (let k = 0; k < 5; k++) sats = sats.map(s => s[4] ? rk(s, H / 5) : s); if (!sats.some(s => s[4]) && (arret += dt) > 1.2) return lacher(ou); poser(); }
  const ctl = T.commandes(host), b1 = T.boutons(ctl), b2 = T.boutons(ctl), b3 = T.boutons(ctl);
  T.choix(b1, ['L1', 'L2', 'L3', 'L4', 'L5'].map(x => [x, x]), ou, lacher);
  T.choix(b2, [[true, 'Avec Coriolis'], [false, 'Sans Coriolis']], cor, v => { cor = v; lacher(ou); });
  T.choix(b2, [[200, 'Rapport 200'], [10, 'Rapport 10']], q, v => { q = v; batir(); lacher(ou); });
  const an = T.animer(host, pas, b3); D.bouton(b3, '↺ Relâcher', () => { lacher(ou); an.marche(true); }); tour(S, b3);
  batir(); lacher(ou);
}

/* ------------------------------------------------------------------ mise en place, à l'approche de l'écran */
const FIG = { 'c3-manege': manege, 'c3-vecteur': vecteur, 'c3-globe': globe, 'c3-axe': axe, 'c3-cone': cone, 'c3-relief': relief };
const guet = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { guet.unobserve(e.target); e.target.style.minHeight = ''; FIG[e.target.dataset.c3](e.target); } }), { rootMargin: '700px' });
Object.keys(FIG).forEach(c => document.querySelectorAll('.' + c).forEach(h => { h.dataset.c3 = c; h.style.minHeight = Math.round(h.clientWidth * 0.8) + 'px'; guet.observe(h); }));
