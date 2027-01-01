/* Page « Poursuites » (maths/geometrie/geo5) : les figures de la section « Murmurations » qui se jouent dans l'espace.
   Conteneurs (remplis par ce script) :
     mu-zones     les trois sphères autour d'un oiseau, et son angle mort ; voisins à déplacer
     mu-labo      une nuée, ses réglages, la carte des comportements, un prédateur
     mu-memoire   aller et retour : la nuée garde la trace de son passé
     mu-ciel      une murmuration au crépuscule, vue du sol ou depuis un oiseau, avec un faucon
   La nuée du laboratoire est Nuee3 (moteur.js). Les données CARTE, ALLER et RETOUR ont été calculées d'avance avec elle
   (100 oiseaux, plusieurs tirages par réglage).
   Module à charger en dernier, après dynsys.js, tqc/commun.js et poursuites/moteur.js. */
import { THREE, figure, verre, Tirets, Fleche } from '../quantique/outils3d.js';
import { creerScene } from '../scene3d.js?manip=2';

const D = window.Dyn, T = window.TQC, Mu = window.Murmures, C = T.C, nf = D.nf, TAU = D.TAU, clamp = D.clamp, DEG = Math.PI / 180;
const fr = h => h.replace(/ ([:;?!%])/g, '\u00a0$1');
const V = (x, y, z) => new THREE.Vector3(x, y, z), X = V(1, 0, 0), Y = V(0, 1, 0);
const NB = { rep: C.rouge, ali: C.bleu, att: C.vert };

/* ---------- les oiseaux : bec vers +x, dos vers +y ; les ailes battent dans la carte graphique ---------- */
const PLUMES = (() => {
  const f = [[.55, 0, 0], [-.5, .02, 0], [.05, .12, 0], [.05, -.1, 0], [.05, 0, -.11], [.05, 0, .11]], t = [], tri = (a, b, c) => t.push(...a, ...b, ...c), [n, q, h, b, g, d] = f;
  tri(n, h, g); tri(n, d, h); tri(n, g, b); tri(n, b, d); tri(q, g, h); tri(q, h, d); tri(q, b, g); tri(q, d, b); tri([-.35, .02, 0], [-.74, .02, -.15], [-.74, .02, .15]);
  [-1, 1].forEach(s => { const a = [.24, .03, .06 * s], m = [.2, .03, .38 * s], r = [-.2, .03, .06 * s], p = [-.16, .03, .8 * s]; tri(a, m, r); tri(r, m, p); });
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(t, 3)); o.computeVertexNormals(); return o;
})();
function battre(m, ampleur) {
  const t = { value: 0 }; m.side = THREE.DoubleSide;
  m.onBeforeCompile = s => { s.uniforms.temps = t; s.vertexShader = 'uniform float temps;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n transformed.y += abs(position.z) * (0.12 + ${ampleur.toFixed(2)} * sin(temps + 2.4 * float(gl_InstanceID)));`); };
  m.customProgramCacheKey = () => 'ailes' + ampleur; return t;
}
class Volee {
  constructor(parent, N, matiere, ampleur) {
    this.temps = battre(matiere, ampleur); const m = this.mesh = new THREE.InstancedMesh(PLUMES, matiere, N); m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); parent.add(m);
    this.h = new Float32Array(3 * N); this.p = new Float32Array(3 * N); this.neuf = true;
  }
  /* etat(i, e) range dans e la position et la direction (de longueur 1) de l'oiseau i ; dt : temps écoulé ; haut : la verticale, dans le repère des oiseaux.
     Comme un avion, un oiseau s'incline vers l'intérieur de son virage. */
  poser(n, etat, dt, taille, haut) {
    const A = this.mesh.instanceMatrix.array, H = this.h, P = this.p, e = this.e || (this.e = new Float64Array(6)), neuf = this.neuf, s = neuf ? 1 : Math.min(1, 5 * dt), k = neuf || dt <= 0 ? 0 : 0.5 / dt;
    for (let i = 0; i < n; i++) {
      etat(i, e); const a = e[3], b = e[4], c = e[5], j = 3 * i;
      let u = H[j] + s * (haut.x + k * (a - P[j]) - H[j]), v = H[j + 1] + s * (haut.y + k * (b - P[j + 1]) - H[j + 1]), w = H[j + 2] + s * (haut.z + k * (c - P[j + 2]) - H[j + 2]);
      P[j] = a; P[j + 1] = b; P[j + 2] = c; let q = a * u + b * v + c * w; u -= q * a; v -= q * b; w -= q * c; q = Math.hypot(u, v, w);
      if (q < 1e-3) { u = -b; v = a; w = 0; q = Math.hypot(u, v) || 1; } u /= q; v /= q; w /= q; H[j] = u; H[j + 1] = v; H[j + 2] = w;
      const o = 16 * i, t = taille; A[o] = t * a; A[o + 1] = t * b; A[o + 2] = t * c; A[o + 3] = 0; A[o + 4] = t * u; A[o + 5] = t * v; A[o + 6] = t * w; A[o + 7] = 0;
      A[o + 8] = t * (b * w - c * v); A[o + 9] = t * (c * u - a * w); A[o + 10] = t * (a * v - b * u); A[o + 11] = 0; A[o + 12] = e[0]; A[o + 13] = e[1]; A[o + 14] = e[2]; A[o + 15] = 1;
    }
    this.neuf = false; this.mesh.count = n; this.mesh.instanceMatrix.needsUpdate = true;
  }
}
const plume = c => new THREE.MeshStandardMaterial({ color: c || '#ffffff', roughness: 0.55, metalness: 0, flatShading: true, envMapIntensity: 0.9 });
const TEINTES = Array.from({ length: 72 }, (_, q) => new THREE.Color(T.teinte(q * TAU / 72 + 3.6, 45, 46)));

/* ---------------------------------------------------------------- les trois sphères */
function Zones(host) {
  const rr = 1.35, ro = 2.8, ra = 4.35, demi = 135 * DEG, petit = host.clientWidth < 480, F = figure(host, { label: 'Un oiseau, trois sphères autour de lui, un cône d\'angle mort, et des voisins à déplacer', ratio: petit ? 1 : 0.62, hMax: 520, min: [-3.3, -3.3, -3.3], max: [3.3, 3.3, 3.3], cible: [0, 0, 0], elev: 16, azim: 24, ombre: false });
  if (!F) return;
  /* ici, comme dans scene3d : y vers le haut */
  const G = new THREE.Group(); F.S.scene.add(G);
  [[rr, NB.rep, 0.16, 0.5], [ro, NB.ali, 0.07, 0.34], [ra, NB.att, 0.05, 0.3]].forEach((z, i) => {
    const s = new THREE.SphereGeometry(z[0], 72, 48, 0, TAU, 0, demi); s.rotateZ(-Math.PI / 2); [THREE.BackSide, THREE.FrontSide].forEach((c, k) => { const m = new THREE.Mesh(s, verre(z[1], z[2], z[3], { side: c })); m.renderOrder = k ? 10 + i : 3 - i; G.add(m); });
    const b = new THREE.Mesh(new THREE.TorusGeometry(z[0] * Math.sin(demi), 0.022, 8, 120), new THREE.MeshBasicMaterial({ color: z[1] })); b.rotation.y = Math.PI / 2; b.position.x = z[0] * Math.cos(demi); G.add(b);
  });
  const cone = new THREE.ConeGeometry(ra * Math.sin(demi), -ra * Math.cos(demi), 72, 1, true); cone.rotateZ(-Math.PI / 2); cone.translate(ra * Math.cos(demi) / 2, 0, 0);
  const mc = new THREE.Mesh(cone, new THREE.MeshBasicMaterial({ color: '#64748B', transparent: true, opacity: 0.13, depthWrite: false, side: THREE.DoubleSide })); mc.renderOrder = 5; G.add(mc);
  const oiseau = (c, t) => { const g = new THREE.Group(), m = new THREE.Mesh(PLUMES, plume(c)); m.material.side = THREE.DoubleSide; m.scale.setScalar(t); g.add(m); G.add(g); return { g, m }; };
  oiseau('#1E293B', 1.35); const NV = 6, B = Array.from({ length: NV }, () => Object.assign(oiseau('#94A3B8', 1.1), { fil: new Tirets(G, '#94A3B8', 0.02, 0.2) })), cap = new Fleche(G, C.ocre, 0.06);
  const et = (h, c, p) => F.etiquette(h, c, () => V(p[0], -p[2], p[1]));          // le groupe « monde » de la figure a z vers le haut
  et('s\'écarter', NB.rep, [0, 0.95, 0]); et('s\'aligner', NB.ali, [0, 2.25, 0]); et('se rapprocher', NB.att, [0, 3.75, 0]); et('angle mort', C.doux, [-3.4, -1.3, 0]);
  const info = T.infos(host, 'Un voisin est trop près : l\'oiseau s\'écarte d\'abord, puis tient compte des autres. Il veut tourner de 180°, vers le haut et vers sa gauche.'), b = T.boutons(T.commandes(host)); let L = [];
  D.bouton(b, 'Un seul voisin', () => { L = [[1.5, 1.2, 0.9, 0.5, 1.2, 0.2]]; dessiner(); }); D.bouton(b, 'Plusieurs voisins', plusieurs);
  D.bouton(b, 'Un voisin trop près', () => { L = [[0.55, 0.5, 0.45, 1, 0.2, 0.3], [1.6, -1.1, -0.9, 1, -0.5, 0], [2.6, 1.9, -1.4, 1, 0, 0.3]]; dessiner(); }); D.bouton(b, 'Un voisin derrière', () => { L = [[-2.6, 0.5, 0.4, 1, 0, 0.3]]; dessiner(); }); D.bouton(b, '↺ Vue de départ', () => F.S.vueInitiale());
  function plusieurs() { L = [[2.2, -0.3, 0.6, 0.6, 1, 0.5], [0.7, -1.7, 1, 0.7, 0.9, 0.2], [-0.9, 1.3, 1.6, 0.8, 0.9, 0.4], [2.5, 2.6, 0.9, 1, 0.2, 0.3], [3.4, -0.4, -1.7, 1, 0.5, 0], [-2.7, 0.5, 0.7, -0.6, 0.8, 0.3]]; dessiner(); }
  function dessiner() {
    const rep = V(0, 0, 0), ali = V(0, 0, 0), att = V(0, 0, 0); let nr = 0, no = 0, na = 0, nm = 0;
    B.forEach((o, i) => {
      const v = L[i]; o.g.visible = !!v; o.fil.raz(); if (!v) { o.fil.fin(); return; }
      const p = V(v[0], v[1], v[2]), w = V(v[3], v[4], v[5]).normalize(), d = p.length(), vu = p.x >= d * Math.cos(demi); let c = '#94A3B8', lie = true;
      if (d >= ra) lie = false; else if (!vu) { nm++; lie = false; } else if (d < rr) { nr++; rep.addScaledVector(p, -4 * (1 - d / rr) / Math.max(d, 0.05)); c = NB.rep; } else if (d < ro) { no++; ali.add(w); c = NB.ali; } else { na++; att.addScaledVector(p, 1 / d); c = NB.att; }
      o.m.material.color.set(c); o.g.position.copy(p); const z = V(0, 0, 0).crossVectors(w, Y).normalize(); o.g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(w, V(0, 0, 0).crossVectors(z, w), z));
      if (lie) o.fil.poser([[V(0, 0, 0), p]]); else o.fil.fin();
    });
    if (ali.lengthSq()) ali.normalize(); if (att.lengthSq()) att.normalize(); const g = rep.add(ali).add(att), l = g.length(); g.normalize();
    cap.poser(V(0, 0, 0), l > 0.05 ? g.clone().multiplyScalar(2.3) : V(0, 0, 0));
    const a = Math.acos(clamp(g.x, -1, 1)) / DEG, s = Math.hypot(g.y, g.z) || 1, h = g.y / s, r = g.z / s, sens = [Math.abs(h) > 0.38 ? 'vers le ' + (h > 0 ? 'haut' : 'bas') : '', Math.abs(r) > 0.38 ? 'vers sa ' + (r > 0 ? 'droite' : 'gauche') : ''].filter(Boolean).join(' et ');
    const suite = l < 0.05 ? ' Il continue tout droit.' : a < 2 ? ' Il veut continuer tout droit.' : ' Il veut tourner de <b>' + nf(a, 0) + '°</b>, ' + sens + '.';
    info.innerHTML = fr((nr ? 'Un voisin est trop près : l\'oiseau s\'écarte d\'abord, puis tient compte des autres.' : no && na ? 'Il s\'aligne sur les plus proches, et se rapproche des plus lointains.' : no ? 'Il prend la même direction que ses voisins.' : na ? 'Il se rapproche, pour ne pas rester seul.' : nm ? 'Ce voisin est dans son dos : il ne le voit pas.' : 'Personne en vue.') + suite);
  }
  /* saisir un voisin : il glisse dans le plan de l'écran ; ailleurs, c'est la scène qui tourne. L'écoute se fait avant celle de la caméra. */
  const cv = F.S.renderer.domElement, cam = F.S.camera, ray = new THREE.Raycaster(), plan = new THREE.Plane(); let prise = -1;
  const vise = e => { const r = cv.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2(2 * (e.clientX - r.left) / r.width - 1, 1 - 2 * (e.clientY - r.top) / r.height), cam); return ray.ray; };
  const proche = e => { const q = vise(e); let d = e.pointerType === 'touch' ? 0.85 : 0.6, k = -1; L.forEach((v, i) => { const s = Math.sqrt(q.distanceSqToPoint(V(v[0], v[1], v[2]))); if (s < d) { d = s; k = i; } }); return k; };
  F.zone.addEventListener('pointerdown', e => { if (e.target !== cv || (prise = proche(e)) < 0) return; e.stopPropagation(); e.preventDefault(); const v = L[prise]; plan.setFromNormalAndCoplanarPoint(cam.getWorldDirection(V(0, 0, 0)), V(v[0], v[1], v[2])); try { cv.setPointerCapture(e.pointerId); } catch (x) { } }, true);
  F.zone.addEventListener('pointermove', e => { if (prise < 0) { if (e.target === cv && !e.buttons) cv.style.cursor = proche(e) < 0 ? 'grab' : 'move'; return; } e.stopPropagation(); const p = vise(e).intersectPlane(plan, V(0, 0, 0)); if (p) { p.clampLength(0.35, 5.2).toArray(L[prise]); dessiner(); } }, true);
  ['pointerup', 'pointercancel'].forEach(k => F.zone.addEventListener(k, () => { prise = -1; }, true)); cv.addEventListener('touchmove', e => { if (prise >= 0) e.preventDefault(); }, { passive: false });
  plusieurs();
}

/* ---------------------------------------------------------------- une nuée dans l'espace
   Le regard suit le plus gros groupe, et n'en change que s'il est nettement dépassé. La scène pivote lentement pour montrer
   le tourbillon de trois quarts, et le vol parallèle de profil. Des points fixes, tout autour, montrent que la nuée avance. */
function Vue(host, ratio, lmin, aria) {
  const S = creerScene(host, { ratio, hMax: 540, manip: true, label: aria }); if (!S) return null;
  const cv = S.renderer.domElement; cv.style.display = 'block'; cv.style.width = '100%'; S.renderer.shadowMap.enabled = false; S.scene.traverse(o => { if (o.material && o.material.isShadowMaterial) o.visible = false; });
  S.cadrer(new THREE.Box3(V(-0.72, -0.72, -0.72), V(0.72, 0.72, 0.72)), V(0, 0, 0), 12, 0); S.camera.near = 0.05; S.camera.updateProjectionMatrix();
  const monde = new THREE.Group(), fond = new THREE.Group(); S.scene.add(monde); monde.add(fond);
  const vol = new Volee(fond, 100, plume(), 0.45), coul = new Float32Array(300); vol.mesh.instanceColor = new THREE.InstancedBufferAttribute(coul, 3);
  /* les points fixes : un par case d'un quadrillage de pas 3, placé au hasard dans sa case ; de loin, on en montre moins */
  const pas = 3, k = 7, pts = []; for (let i = -k; i <= k; i++) for (let j = -k; j <= k; j++) for (let l = -k; l <= k; l++) pts.push(i, j, l);
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  const reglage = { e: { value: S.renderer.getPixelRatio() }, c: { value: V(0, 0, 0) }, part: { value: 1 } }, semis = new THREE.Points(pg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: reglage,
    vertexShader: 'varying float a; uniform float e, part; uniform vec3 c; float h(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); } void main() { vec3 n = position + c, m = mod(n, 97.0); vec4 p = modelMatrix * vec4(3.0 * (n + vec3(h(m), h(m + 31.0), h(m + 67.0)) - 0.5), 1.0); a = 0.85 * (1.0 - smoothstep(0.6, 1.35, length(p.xyz))) * smoothstep(0.0, 0.12, part - h(m + 11.0)); vec4 q = viewMatrix * p; gl_Position = projectionMatrix * q; gl_PointSize = e * 15.0 / -q.z; }',
    fragmentShader: 'varying float a; void main() { float r = length(gl_PointCoord - 0.5); gl_FragColor = vec4(0.6, 0.67, 0.76, a * (1.0 - smoothstep(0.35, 0.5, r))); }' })); semis.frustumCulled = false; fond.add(semis);
  const rapace = new THREE.Mesh(PLUMES, plume('#B3261E')), aile = battre(rapace.material, 0.35); rapace.frustumCulled = false; rapace.visible = false; rapace.matrixAutoUpdate = false; fond.add(rapace);
  const peur = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), verre('#B3261E', 0.03, 0.2)); peur.visible = false; fond.add(peur);
  const cam = V(0, 0, 0), haut = V(0, 1, 0), v = V(0, 0, 0), w = V(0, 0, 0), q = new THREE.Quaternion(), un = new THREE.Quaternion(), PROFIL = V(0.93, 0.1, 0.35).normalize(), AXE = V(0.15, 0.82, 0.55).normalize(); let suivis = null, tour = 0, R = 0;
  function choisir(u) { const avant = new Set(suivis || []), G = u.groupes(4), gros = G[0]; let f = 0, fidele = []; G.forEach(l => { const c = l.filter(i => avant.has(i)).length; if (c > f) { f = c; fidele = l; } }); suivis = gros.length < 0.15 * u.N ? null : fidele.length > 0.6 * gros.length ? fidele : gros; }
  return {
    S, neuf() { R = 0; suivis = null; tour = 0; vol.neuf = true; },
    /* dt : temps de la simulation ; ds : temps du spectateur */
    dessiner(u, dt, ds) {
      const m = u.mesures(), debut = !R; let i; if (tour++ % 10 === 0) choisir(u); v.set(m.cx, m.cy, m.cz);
      if (suivis) { v.set(0, 0, 0); suivis.forEach(j => { v.x += u.x[j]; v.y += u.y[j]; v.z += u.z[j]; }); v.multiplyScalar(1 / suivis.length); }
      const d = []; for (i = 0; i < u.N; i++) d.push(Math.hypot(u.x[i] - v.x, u.y[i] - v.y, u.z[i] - v.z)); d.sort((a, b) => a - b); const r = clamp(1.25 * d[Math.floor(0.93 * u.N)], lmin, 15);
      if (debut) { cam.copy(v); R = r; } cam.lerp(v, debut ? 1 : Math.min(1, 7 * ds)); R += Math.min(1, 1.6 * ds) * (r - R);
      /* pivoter vers la vue la plus parlante */
      let cible = null; if (m.M > 0.6) { w.set(...m.axe); cible = AXE; } else if (m.P > 0.8) { w.set(0, 0, 0); for (i = 0; i < u.N; i++) { w.x += u.u[i]; w.y += u.v[i]; w.z += u.w[i]; } cible = PROFIL; }
      if (cible) { w.normalize().applyQuaternion(monde.quaternion); if (cible === AXE && w.dot(AXE) < 0) w.negate(); q.setFromUnitVectors(w, cible); monde.quaternion.premultiply(un.identity().slerp(q, debut ? 1 : Math.min(1, 0.7 * ds))).normalize(); }
      haut.copy(Y).applyQuaternion(q.copy(monde.quaternion).invert());
      fond.scale.setScalar(1 / R); fond.position.copy(cam).multiplyScalar(-1 / R); reglage.c.value.set(...cam.toArray().map(x => Math.round(x / pas))); reglage.part.value = Math.min(1.12, 60 / (R * R));
      const t = clamp(0.1 * R, 0.5, 1); vol.temps.value += 16 * ds; vol.poser(u.N, (i, e) => { e[0] = u.x[i]; e[1] = u.y[i]; e[2] = u.z[i]; e[3] = u.u[i]; e[4] = u.v[i]; e[5] = u.w[i]; }, debut ? 0 : dt, t, haut);
      for (i = 0; i < u.N; i++) { v.set(u.u[i], u.v[i], u.w[i]).applyQuaternion(monde.quaternion); const c = TEINTES[((Math.round(Math.atan2(v.y, v.x) / TAU * 72) % 72) + 72) % 72]; coul[3 * i] = c.r; coul[3 * i + 1] = c.g; coul[3 * i + 2] = c.b; } vol.mesh.instanceColor.needsUpdate = true;
      const F = u.faucon; rapace.visible = peur.visible = !!F;
      if (F) { v.set(...F.d); w.crossVectors(v, haut).normalize(); rapace.matrix.makeBasis(v, new THREE.Vector3().crossVectors(w, v), w).scale(new THREE.Vector3(2.6 * t, 2.6 * t, 2.6 * t)).setPosition(F.x, F.y, F.z); rapace.matrixWorldNeedsUpdate = true; aile.value += 9 * ds; peur.position.set(F.x, F.y, F.z); peur.scale.setScalar(F.r); }
      return m;
    }
  };
}
function avancer(u, dt) { const n = Math.max(1, Math.ceil(dt / 0.1)); for (let i = 0; i < n; i++) u.pas(dt / n); }
const REGLAGES = { vitesse: 3, bruit: 3 * DEG, virage: 40 * DEG, vue: 270 * DEG };

/* tirages (essaim, tourbillon, vol parallèle, éclatement) sur 6 : lignes = épaisseur d'attraction 0, 2, … 14 ; colonnes = épaisseur d'alignement 0, 0,5, … 5 */
const CARTE = ['0006 0006 0006 0006 0006 0006 0006 0006 0006 0006 0015', '0006 0006 0006 0006 0015 0042 0033 0060 0060 0060 0060', '0006 0006 0006 0033 0033 0051 0060 0060 0060 0060 0060', '5001 1005 1113 0150 0060 0060 0060 0060 0060 0060 0060',
  '6000 0510 0510 0321 0150 0060 0060 0060 0060 0060 0060', '6000 0420 0600 0510 0420 0150 0060 0060 0060 0060 0060', '6000 0600 0600 0330 0420 0060 0060 0060 0060 0060 0060', '6000 0600 0600 0510 0420 0060 0060 0060 0060 0060 0060'].map(l => l.split(' '));
const ETATS = ['#E3B04B', '#B04A7C', '#4B86B4', '#B8C2CE'].map(h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)));      // essaim, tourbillon, vol parallèle, éclatement

/* ---------------------------------------------------------------- le laboratoire */
function Labo(host) {
  const u = new Mu.Nuee3(100, Object.assign({ dro: 1, dra: 12 }, REGLAGES)), b = T.boutons(host), zone = D.el('div', 'dyn-stage'); host.appendChild(zone);
  const W = Vue(zone, host.clientWidth < 480 ? 0.9 : 0.54, 4.2, 'Cent oiseaux dans l\'espace, avec les réglages choisis'); if (!W) return; let n = 0, P = 0, M = 0, G = 1, an = null, chasse = null;
  const info = T.infos(host, 'Alignement&nbsp;: 100&nbsp;%. Rotation autour du centre&nbsp;: 100&nbsp;%.<br>La nuée s\'est séparée en 24 groupes.'), duo = T.duo(host), K = T.cadre(duo[0], 0.72, [-0.25, 5.25, -1, 15], 'Carte des comportements selon l\'épaisseur des couches d\'alignement et d\'attraction'), ctl = T.commandes(duo[1]); T.sous(duo[0], '→ alignement, de 0 à 5<br>↑ attraction, de 0 à 14');
  ['essaim', 'tourbillon', 'vol parallèle', 'éclatement'].forEach((q, i) => { const p = [[0, 10.6], [1.15, 10.6], [3.7, 8], [1.1, 2]][i], e = T.etq(K, '<b>' + q + '</b>', p[0], p[1], 'c', ['#5E4306', '#fff', '#fff', '#334155'][i]); e.e.style.textShadow = 'none'; e.e.style.fontSize = '0.82em'; if (!i) e.e.style.transform = 'translate(-50%,-50%) rotate(-90deg)'; });
  const s1 = D.slider(ctl, 'épaisseur de la couche d\'alignement', 0, 5, 0.25, u.dro, v => nf(v, 2), v => { u.dro = v; carte(); }), s2 = D.slider(ctl, 'épaisseur de la couche d\'attraction', 0, 14, 0.5, u.dra, v => nf(v, 1), v => { u.dra = v; carte(); }),
    s3 = D.slider(ctl, 'erreur sur la direction', 0, 60, 1, 3, v => nf(v, 0) + '°', v => { u.bruit = v * DEG; }), s4 = D.slider(ctl, 'champ de vision', 120, 360, 10, 270, v => nf(v, 0) + '°', v => { u.vue = v * DEG; });
  const bs = T.choix(b, [[[0, 12, 3, 270], 'Moucherons'], [[1, 12, 3, 270, 2], 'Tourbillon'], [[2, 14, 11, 200, 1], 'Vol changeant'], [[4, 12, 3, 270, 1], 'Vol parallèle'], [[1, 1, 3, 270], 'Éclatement']], null, v => regler(...v)); bs[1].setAttribute('aria-pressed', 'true');
  const b2 = T.boutons(ctl); D.bouton(b2, 'Lâcher un prédateur', lacher); D.bouton(b2, '↺ Repartir au hasard', () => semer());
  function regler(o, a, br, vue, cap) { u.dro = o; u.dra = a; u.bruit = br * DEG; u.vue = vue * DEG; s1.set(o); s2.set(a); s3.set(br); s4.set(vue); semer(cap === 1 ? [1, 0, 0] : null); if (cap === 2) lancer(); carte(); }
  /* un début de ronde, autour d'un axe et dans un sens tirés au sort : sans elle, un départ au hasard finit parfois en vol parallèle */
  function lancer() { const a = V(Mu.gauss(), Mu.gauss(), Mu.gauss()).normalize(), v = V(0, 0, 0); for (let i = 0; i < u.N; i++) { v.set(u.x[i], u.y[i], u.z[i]).cross(a).normalize().multiplyScalar(1.2).add(V(u.u[i], u.v[i], u.w[i])).normalize(); u.u[i] = v.x; u.v[i] = v.y; u.w[i] = v.z; } }
  function semer(cap) { u.semer(cap); u.faucon = chasse = null; W.neuf(); n = 0; P = M = 0; G = 1; if (an) an.marche(true); }
  /* il plonge vers le centre de la nuée, puis continue tout droit */
  function lacher() { if (chasse) return; const m = u.mesures(), a = TAU * Math.random(), d = [Math.cos(a), 0.5, Math.sin(a)]; chasse = { t: 0 }; u.faucon = { x: m.cx + 13 * d[0], y: m.cy + 13 * d[1], z: m.cz + 13 * d[2], r: 1.7, d: [0, 0, 0] }; viser(); an.marche(true); }
  function viser() { const F = u.faucon, m = u.mesures(), q = [m.cx - F.x, m.cy - F.y, m.cz - F.z], l = Math.hypot(...q); if (l > 2.5 && !chasse.passe) F.d = q.map(x => x / l); else chasse.passe = true; return l; }
  function chasser(dt) { const F = u.faucon, l = viser(), s = 8 * dt; F.x += s * F.d[0]; F.y += s * F.d[1]; F.z += s * F.d[2]; if ((chasse.passe && l > 14) || (chasse.t += dt) > 15) u.faucon = chasse = null; }
  const im = document.createElement('canvas'), nc = CARTE[0].length, nl = CARTE.length; im.width = nc; im.height = nl; { const g = im.getContext('2d'), d = g.createImageData(nc, nl); for (let j = 0; j < nl; j++) for (let i = 0; i < nc; i++) for (let k = 0; k < 4; k++) d.data[4 * ((nl - 1 - j) * nc + i) + k] = k === 3 ? 255 : [0, 1, 2, 3].reduce((s, e) => s + CARTE[j][i][e] / 6 * ETATS[e][k], 0); g.putImageData(d, 0, 0); }
  function carte() { const g = K.ctx; T.effacer(K); g.save(); g.beginPath(); g.roundRect(0, 0, K.W, K.H, 12); g.clip(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, K.W, K.H); g.restore(); g.beginPath(); g.arc(K.px(u.dro), K.py(u.dra), 8, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = '#1E293B'; g.lineWidth = 3; g.stroke(); }
  function lire(x, y) { u.dro = clamp(Math.round(4 * x) / 4, 0, 5); u.dra = clamp(Math.round(2 * y) / 2, 0, 14); s1.set(u.dro); s2.set(u.dra); carte(); an.marche(true); }
  T.glisser(K, lire, lire);
  function dessiner(dt, ds) {
    const m = W.dessiner(u, dt, ds); P += (n ? 0.06 : 1) * (m.P - P); M += (n ? 0.06 : 1) * (m.M - M); if (n++ % 12 === 0) G = u.groupes(4).filter(k => k.length > 2).length || 1;
    if (n % 8 === 1) info.innerHTML = 'Alignement&nbsp;: <b>' + nf(100 * P, 0) + '&nbsp;%</b>. Rotation autour du centre&nbsp;: <b>' + nf(100 * M, 0) + '&nbsp;%</b>.<br>' + (G > 1 ? 'La nuée s\'est séparée en ' + G + ' groupes.' : 'La nuée tient en un seul groupe.');
  }
  lancer(); for (let i = 0; i < 500; i++) u.pas(0.1);
  an = T.animer(host, ds => { const dt = 2.2 * ds; if (chasse) chasser(dt); avancer(u, dt); dessiner(dt, ds); }, b2);
  T.suivre(K, carte); carte(); dessiner(0, 0);
}

/* ---------------------------------------------------------------- aller et retour */
/* alignement moyen quand la couche d'alignement s'épaissit de 0 à 5, puis s'amincit, au rythme de l'animation (24 voyages, 100 oiseaux, attraction 12) ; un point tous les 0,25 */
const ALLER = [0.2, 0.18, 0.22, 0.26, 0.21, 0.16, 0.14, 0.13, 0.13, 0.15, 0.16, 0.18, 0.2, 0.23, 0.26, 0.31, 0.39, 0.5, 0.7, 0.89, 0.96], RETOUR = [0.98, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 1, 1, 1, 1, 1, 0.99];
function Memoire(host) {
  const u = new Mu.Nuee3(100, Object.assign({ dro: 0, dra: 12 }, REGLAGES)), duo = T.duo(host), W = Vue(duo[0], 0.86, 4, 'La nuée pendant l\'aller et le retour'); if (!W) return;
  const K = T.cadre(duo[1], 0.86, [-0.75, 5.3, -0.2, 1.14], 'Alignement de la nuée à l\'aller et au retour'); let sens = 1, moy = null, tr = [[], []];
  T.etq(K, 'alignement', 0.12, 1.1, 's', C.encre); T.etq(K, 'épaisseur de la couche', 5.25, -0.14, 'e', C.encre); T.etq(K, '<b>aller</b>', 4.72, 0.3, 'c', C.rose); T.etq(K, '<b>retour</b>', 1.6, 0.88, 'c', C.bleu);
  const info = T.infos(host, 'Retour : les oiseaux s\'écoutent de moins en moins. Épaisseur de la couche d\'alignement : 5,0.'), b = T.boutons(T.commandes(host)); D.bouton(b, '↺ Recommencer', neuf);
  function neuf() { u.dro = 0; u.semer(); for (let i = 0; i < 200; i++) u.pas(0.1); sens = 1; tr = [[], []]; moy = null; W.neuf(); an.marche(!T.calme); dessiner(0, 0); }
  function tracer() {
    const g = K.ctx, xs = ALLER.map((_, i) => i / 4); T.effacer(K); T.trait(K, 0, 0, 5.2, 0, C.gris, 1.5); T.trait(K, 0, 0, 0, 1.03, C.gris, 1.5); g.fillStyle = C.doux; g.font = '13px ' + getComputedStyle(host).fontFamily; g.textAlign = 'right'; g.textBaseline = 'middle'; [[0, '0'], [0.5, '50\u00a0%'], [1, '100\u00a0%']].forEach(q => g.fillText(q[1], K.px(-0.08), K.py(q[0])));
    g.globalAlpha = 0.28; T.courbe(K, xs, ALLER, C.rose, 7); T.courbe(K, xs, RETOUR, C.bleu, 7); g.globalAlpha = 1;
    [C.rose, C.bleu].forEach((c, i) => { if (tr[i].length > 1) T.courbe(K, tr[i].map(p => p[0]), tr[i].map(p => p[1]), c, 2); }); if (moy !== null) T.rond(K, u.dro, moy, 6, sens > 0 ? C.rose : C.bleu, '#fff');
  }
  function dessiner(dt, ds) {
    const m = W.dessiner(u, dt, ds); moy = moy === null ? m.P : moy + Math.min(1, 0.5 * dt) * (m.P - moy); if (ds) tr[sens > 0 ? 0 : 1].push([u.dro, moy]); tracer();
    info.innerHTML = fr(!an.anime && sens < 0 && u.dro === 0 ? 'Mêmes réglages au départ et à l\'arrivée, mais deux chemins différents.' : (sens > 0 ? 'Aller : les oiseaux s\'écoutent de plus en plus.' : 'Retour : les oiseaux s\'écoutent de moins en moins.') + ' Épaisseur de la couche d\'alignement : ' + nf(u.dro, 1) + '.');
  }
  const an = T.animer(host, ds => { const dt = 6 * ds; avancer(u, dt); u.dro = clamp(u.dro + sens * dt / 30, 0, 5); if (sens > 0 && u.dro >= 5) sens = -1; else if (sens < 0 && u.dro <= 0) an.marche(false); dessiner(dt, ds); }, b);
  T.suivre(K, tracer); neuf();
}

/* ---------------------------------------------------------------- la nuée au crépuscule
   Ici x va vers la droite, y vers le haut et z vers l'observateur, qui est au sol à une cinquantaine de mètres. */
function Ciel(host) {
  const petit = host.clientWidth < 520, zone = D.el('div', 'dyn-stage'); host.appendChild(zone);
  const S = creerScene(zone, { ratio: petit ? 0.95 : 0.56, hMax: 560, manip: true, label: 'Une murmuration au crépuscule, à regarder du sol ou depuis un oiseau' }); if (!S) return;
  const cv = S.renderer.domElement; cv.style.display = 'block'; cv.style.width = '100%'; cv.style.borderRadius = '18px'; S.renderer.shadowMap.enabled = false; S.scene.traverse(o => { if (o.material && o.material.isShadowMaterial) o.visible = false; });
  const KM = 14, NM = 2000, P = new Float32Array(3 * NM), U = new Float32Array(3 * NM), W = new Float32Array(3 * NM), L = new Int16Array(KM * NM), nL = new Int8Array(NM), CY = 14, c0 = [0, CY, 0]; let N = petit ? 700 : 1300, K = 7, t = 0, tour = 0, F = null, bord = false;
  const decale = [0, 0];
  const monde = new THREE.Group(); monde.matrixAutoUpdate = false; S.scene.add(monde); S.scene.fog = new THREE.Fog('#E3B08F', 70, 330);
  function vueSol() { S.camera.fov = 34; S.cadrer(new THREE.Box3(V(petit ? -16 : -25, 0, -6), V(petit ? 16 : 25, 32, 6)), V(0, CY, 0), -9, 0); S.camera.near = 0.2; S.camera.far = 1500; S.camera.updateProjectionMatrix(); }
  vueSol();
  /* vu du sol, on ne passe ni sous terre ni derrière les arbres, et l'horizon reste dans le champ */
  S.scene.onBeforeRender = (_, __, cam) => {
    if (bord) return; const p = cam.position, d0 = Math.hypot(p.x, p.y - CY, p.z), d = Math.min(70, d0), y = clamp(CY + (p.y - CY) * d / d0, 1.6, CY + d * Math.sin(10 * DEG)); if (Math.abs(y - p.y) < 1e-6 && d === d0) return;
    const a = Math.sqrt(Math.max(0, d * d - (y - CY) ** 2)) / (Math.hypot(p.x, p.z) || 1); p.set(p.x * a, y, (p.z || 1e-3) * a); cam.lookAt(0, CY, 0); cam.updateMatrixWorld();
  };

  /* le ciel, le sol, et les arbres où les oiseaux vont dormir */
  const ct = document.createElement('canvas'); ct.width = 1024; ct.height = 512; { const g = ct.getContext('2d'), q = g.createLinearGradient(0, 0, 0, 512); [[0, '#2A3860'], [0.24, '#465484'], [0.33, '#7C7FA3'], [0.405, '#C99792'], [0.455, '#EDB98A'], [0.5, '#FBE0AE'], [0.53, '#E3B08F'], [1, '#B98E82']].forEach(c => q.addColorStop(c[0], c[1])); g.fillStyle = q; g.fillRect(0, 0, 1024, 512);
    const s = g.createRadialGradient(722, 250, 0, 722, 250, 210); s.addColorStop(0, 'rgba(255,246,214,1)'); s.addColorStop(0.06, 'rgba(255,232,170,.85)'); s.addColorStop(0.3, 'rgba(255,205,140,.35)'); s.addColorStop(1, 'rgba(255,190,120,0)'); g.fillStyle = s; g.fillRect(0, 0, 1024, 512);
    g.fillStyle = 'rgba(255,222,205,.13)'; for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse((i * 397) % 1024, 150 + (i * 53) % 88, 60 + (i * 31) % 90, 2 + i % 3, 0, 0, TAU); g.fill(); } }
  const tx = new THREE.CanvasTexture(ct); tx.colorSpace = THREE.SRGBColorSpace; const voute = new THREE.Mesh(new THREE.SphereGeometry(700, 48, 32), new THREE.MeshBasicMaterial({ map: tx, side: THREE.BackSide, depthWrite: false, fog: false })); voute.renderOrder = -1; voute.frustumCulled = false; monde.add(voute);
  const sol = new THREE.Mesh(new THREE.CircleGeometry(690, 64), new THREE.MeshBasicMaterial({ color: '#665468' })); sol.rotation.x = -Math.PI / 2; monde.add(sol);
  let g0 = 4242; const h = () => (g0 = g0 * 16807 % 2147483647) / 2147483647, NA = 620, arbres = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshBasicMaterial({ color: '#3A3148' }), NA), mx = new THREE.Matrix4();
  for (let i = 0; i < NA; i++) { const loin = i < 420, a = TAU * (loin ? i / 420 : (Math.floor((i - 420) / 10) + 0.4 * h()) * 0.311), r = loin ? 140 + 60 * h() : 97 + 9 * h(), s = loin ? 3 + 4 * h() * h() : 1.6 + 2 * h(); mx.makeScale(s * 1.25, s, s * 1.25).setPosition(r * Math.cos(a), 0.45 * s, r * Math.sin(a)); arbres.setMatrixAt(i, mx); } arbres.frustumCulled = false; monde.add(arbres);
  const noir = new THREE.MeshBasicMaterial({ color: '#1B1828', fog: false }), vol = new Volee(monde, NM, noir, 0.6), rapace = new THREE.Mesh(PLUMES, new THREE.MeshBasicMaterial({ color: '#8E1712', fog: false })), aile = battre(rapace.material, 0.4); rapace.matrixAutoUpdate = false; rapace.frustumCulled = false; rapace.visible = false; monde.add(rapace);

  const info = T.infos(host, 'Le faucon passe. La nuée s\'ouvre devant lui, puis se referme.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
  D.slider(gr, 'nombre de voisins écoutés', 1, KM, 1, K, v => nf(v, 0), v => { K = v; }); D.slider(gr, 'nombre d\'oiseaux', 200, NM, 100, N, v => nf(v, 0), v => { for (let j = N; j < v; j++) naitre(j); N = v; });
  T.choix(b, [[false, 'Vue du sol'], [true, 'Depuis un oiseau']], false, v => { bord = v; cv.style.pointerEvents = v ? 'none' : ''; if (v) { S.camera.fov = 62; S.camera.updateProjectionMatrix(); oeil.neuf = true; } else vueSol(); dessiner(0); });
  D.bouton(b, 'Lâcher le faucon', () => { if (F) return; const c = centre(), a = TAU * Math.random(); F = { t: 0, n: 0, x: [c[0] + 46 * Math.cos(a), c[1] + 24, c[2] + 16 * Math.sin(a)], v: [0, 0, 0] }; an.marche(true); });

  function naitre(j) { for (let k = 0; k < 3; k++) { P[3 * j + k] = c0[k] + [14, 4, 7][k] * Mu.gauss() * 0.6; U[3 * j + k] = [9, 0, 0][k] + Mu.gauss(); } nL[j] = 0; }
  function centre() { const c = [0, 0, 0]; for (let j = 0; j < N; j++) for (let k = 0; k < 3; k++) c[k] += P[3 * j + k] / N; return c; }
  const pd = new Float32Array(KM + 1), pj = new Int16Array(KM + 1);
  function chercher(i) { let n = 0, m; const x = P[3 * i], y = P[3 * i + 1], z = P[3 * i + 2]; for (let j = 0; j < N; j++) { if (j === i) continue; const a = P[3 * j] - x, c = P[3 * j + 1] - y, e = P[3 * j + 2] - z, d = a * a + c * c + e * e; if (n === KM && d >= pd[KM - 1]) continue; m = n < KM ? n++ : KM - 1; while (m > 0 && pd[m - 1] > d) { pd[m] = pd[m - 1]; pj[m] = pj[m - 1]; m--; } pd[m] = d; pj[m] = j; } for (m = 0; m < n; m++) L[i * KM + m] = pj[m]; nL[i] = n; }
  /* chaque oiseau : s'écarter, s'aligner, se rapprocher (de ses K plus proches voisins), rester au-dessus du dortoir, garder sa vitesse, fuir le faucon */
  function pas(dt) {
    let i, k, m; const q = 5; for (i = tour % q; i < N; i += q) chercher(i); tour++; for (i = 0; i < N; i++) if (!nL[i]) chercher(i);
    const gx = 15 * Math.sin(0.21 * t), gz = 7 * Math.sin(0.34 * t + 1), gy = CY + 3.5 * Math.sin(0.27 * t + 2);
    for (i = 0; i < N; i++) {
      const x = P[3 * i], y = P[3 * i + 1], z = P[3 * i + 2], vx = U[3 * i], vy = U[3 * i + 1], vz = U[3 * i + 2]; let n = Math.min(K, nL[i]), sx = 0, sy = 0, sz = 0, ax = 0, ay = 0, az = 0, cx = 0, cy = 0, cz = 0, a, c, e, d, w;
      for (m = 0; m < n; m++) { const j = L[i * KM + m]; if (j >= N) continue; a = P[3 * j] - x; c = P[3 * j + 1] - y; e = P[3 * j + 2] - z; d = Math.sqrt(a * a + c * c + e * e) + 1e-6; if (d < 1.15) { w = (1.15 - d) / d; sx -= a * w; sy -= c * w; sz -= e * w; } ax += U[3 * j] - vx; ay += U[3 * j + 1] - vy; az += U[3 * j + 2] - vz; cx += a; cy += c; cz += e; }
      n = Math.max(1, n); let fx = 26 * sx + 3.4 * ax / n + 1.5 * cx / n, fy = 26 * sy + 3.4 * ay / n + 1.5 * cy / n, fz = 26 * sz + 3.4 * az / n + 1.5 * cz / n;
      a = gx - x; c = gy - y; e = gz - z; d = Math.sqrt(a * a + 4 * c * c + e * e) + 1e-6; w = Math.min(1, Math.max(0, d - 6) / 14) * 7 / d; fx += a * w; fz += e * w; fy += 2.2 * c * w + 0.12 * c; if (y < 5) fy += 6 * (5 - y);
      fx += 3.2 * Math.sin(0.19 * z + 0.9 * t) * Math.cos(0.23 * y + 0.3 * t); fz += 2.4 * Math.sin(0.17 * x - 0.7 * t); fy += 2 * Math.sin(0.15 * x + 0.8 * t + 0.2 * z) - 0.9 * vy;
      const s = Math.sqrt(vx * vx + vy * vy + vz * vz) + 1e-6; let v0 = 10;
      if (F) { a = x - F.x[0]; c = y - F.x[1]; e = z - F.x[2]; d = Math.sqrt(a * a + c * c + e * e) + 1e-6; if (d < 8) { w = 75 * (1 - d / 8) / d; fx += a * w; fy += c * w; fz += e * w; v0 = 14; } }
      w = 1.6 * (v0 - s) / s; fx += vx * w + 1.6 * Mu.gauss(); fz += vz * w + 1.6 * Mu.gauss(); fy += vy * w + 1.1 * Mu.gauss(); d = Math.sqrt(fx * fx + fy * fy + fz * fz); if (d > 45) { fx *= 45 / d; fy *= 45 / d; fz *= 45 / d; }
      W[3 * i] = vx + dt * fx; W[3 * i + 1] = vy + dt * fy; W[3 * i + 2] = vz + dt * fz;
    }
    for (i = 0; i < 3 * N; i++) { U[i] = W[i]; P[i] += dt * U[i]; }
    if (F) { const vis = F.n === 0 ? centre() : [F.x[0] + 30 * F.d[0], 26, F.x[2] + 30 * F.d[1]], l = Math.hypot(vis[0] - F.x[0], vis[1] - F.x[1], vis[2] - F.x[2]) + 1e-6; for (k = 0; k < 3; k++) { F.v[k] += dt * 3 * ((vis[k] - F.x[k]) / l * 27 - F.v[k]); F.x[k] += dt * F.v[k]; } if (F.n === 0 && l < 4) { F.n = 1; const o = Math.hypot(F.v[0], F.v[2]) + 1e-6; F.d = [F.v[0] / o, F.v[2] / o]; } F.t += dt; if (F.t > 6) F = null; }
  }
  /* à bord : la caméra du socle reste où elle est, c'est le monde qui vient se placer devant elle */
  const oeil = { neuf: true, d: V(1, 0, 0), p: V(0, 0, 0) }, M = new THREE.Matrix4(), v = V(0, 0, 0), w = V(0, 0, 0), r = V(0, 0, 0);
  function dessiner(dt) {
    vol.temps.value += 30 * dt; vol.poser(N, (i, e) => { const j = 3 * i, s = Math.hypot(U[j], U[j + 1], U[j + 2]) || 1; e[0] = P[j]; e[1] = P[j + 1]; e[2] = P[j + 2]; e[3] = U[j] / s; e[4] = U[j + 1] / s; e[5] = U[j + 2] / s; }, dt, 0.42, Y);
    rapace.visible = !!F; if (F) { v.set(...F.v); if (v.lengthSq() < 1e-6) v.set(1, 0, 0); v.normalize(); w.crossVectors(v, Y).normalize(); rapace.matrix.makeBasis(v, r.crossVectors(w, v), w).scale(V(1.5, 1.5, 1.5)).setPosition(...F.x); rapace.matrixWorldNeedsUpdate = true; aile.value += 12 * dt; }
    const cam = S.camera;
    if (bord) {
      v.set(U[0], 0.6 * U[1], U[2]).normalize(); oeil.d.lerp(v, oeil.neuf ? 1 : Math.min(1, 1.8 * dt)).normalize(); w.set(P[0], P[1], P[2]).addScaledVector(oeil.d, -2.6); w.y += 0.75; if (oeil.neuf) oeil.p.copy(w); oeil.p.lerp(w, oeil.neuf ? 1 : Math.min(1, 14 * dt)); oeil.neuf = false;
      M.lookAt(oeil.p, r.copy(oeil.p).add(oeil.d), Y).setPosition(oeil.p).invert(); cam.updateMatrixWorld(); monde.matrix.copy(cam.matrixWorld).multiply(M);
    } else {
      const c = centre(), k = dt ? Math.min(1, 1.2 * dt) : 1; decale[0] += k * (c[0] - decale[0]); decale[1] += k * (c[2] - decale[1]); monde.matrix.makeTranslation(-decale[0], 0, -decale[1]);
    }
    monde.matrixWorldNeedsUpdate = true;
  }
  for (let i = 0; i < NM; i++) naitre(i); for (let i = 0; i < 90; i++) { t += 1 / 30; pas(1 / 30); }
  const an = T.animer(host, dt => { t += dt; pas(dt); dessiner(dt); const q = F ? 'Le faucon passe. La nuée s\'ouvre devant lui, puis se referme.' : 'Chaque oiseau ne connaît que ' + (K > 1 ? 'ses ' + K + ' plus proches voisins.' : 'son plus proche voisin.'); if (info.innerHTML !== q) info.innerHTML = q; }, b);
  dessiner(0); info.innerHTML = 'Chaque oiseau ne connaît que ses 7 plus proches voisins.';
}

T.poser({ 'mu-zones': Zones, 'mu-labo': Labo, 'mu-memoire': Memoire, 'mu-ciel': Ciel });
