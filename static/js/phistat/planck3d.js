/* Loi de Planck (physique/phistat/planck) : les figures en vraie 3D. Module chargé en dernier.
     pl-modes3d   une onde stationnaire dans une boîte : un damier de ventres, réglé par trois nombres entiers
     pl-octant    un point par mode ; compter les modes, c'est mesurer un huitième de boule */
import { D, T, THREE, v3, mat, verre, figure, Fleche, Chemin } from '../quantique/outils3d.js';

const P = window.PS, { C } = T, { nf } = D, { dire, milliers } = P, b = x => '<b>' + x + '</b>';
function Modes3d(host) {
  const F = figure(host, { label: 'Une boîte remplie d\'un damier de taches rouges et bleues qui échangent leurs couleurs.', ratio: 0.58, hMax: 360, largeur: 560, min: [-1.1, -1.1, -1.1], max: [1.1, 1.1, 1.1], cible: [0, 0, 0], elev: 20, azim: 32, ombre: false }); if (!F) return;
  const N = [3, 2, 2], M = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 20, 14), mat('#ffffff', { roughness: 0.45 }), 216), _m = new THREE.Matrix4(), _c = new THREE.Color(), rouge = new THREE.Color('#D2452F'), bleu = new THREE.Color('#2B7CBE'); M.frustumCulled = false; F.monde.add(M);
  const ar = new Chemin(F.monde, '#7C93A8', 0.009, 12), co = [-1, 1]; ar.raz(); for (const a of co) for (const c of co) { ar.baton(v3(-1, a, c), v3(1, a, c)); ar.baton(v3(a, -1, c), v3(a, 1, c)); ar.baton(v3(a, c, -1), v3(a, c, 1)); } ar.fin();
  ['x', 'y', 'z'].forEach((l, k) => { const p = [[0, -1, -1], [1, 0, -1], [-1, -1, 0]][k]; F.etiquette('<span class="sym"><i>n<sub>' + l + '</sub></i></span>', [C.rose, C.vert, C.ocre][k], v3(...p).multiplyScalar(1.1)); });
  let t = 0; const info = T.infos(host, '<b>6 × 6 × 6 = 216 ventres.</b><br>Une fréquence <b>00,0 fois</b> plus haute que si une seule demi-onde tenait sur un côté.'), ctl = T.commandes(host), gr = T.grille(ctl);
  function dessiner() {
    const a = Math.cos(2.4 * t); let i = 0; for (let x = 0; x < N[0]; x++) for (let y = 0; y < N[1]; y++) for (let z = 0; z < N[2]; z++) { const s = (x + y + z) % 2 ? -a : a, q = 0.15 + 0.85 * Math.abs(s); _m.makeScale(0.86 * q / N[0], 0.86 * q / N[1], 0.86 * q / N[2]); _m.setPosition(-1 + (2 * x + 1) / N[0], -1 + (2 * y + 1) / N[1], -1 + (2 * z + 1) / N[2]); M.setMatrixAt(i, _m); M.setColorAt(i++, _c.copy(s > 0 ? rouge : bleu)); } M.count = i; M.instanceMatrix.needsUpdate = true; M.instanceColor.needsUpdate = true;
    dire(info, b(N.join(' × ') + ' = ' + i + (i > 1 ? ' ventres' : ' ventre') + '.') + '<br>Une fréquence ' + b(nf(Math.hypot(...N), 1) + ' fois') + ' plus haute que si une seule demi-onde tenait sur un côté.');
  }
  ['x', 'y', 'z'].forEach((l, k) => D.slider(gr, '<i>n<sub>' + l + '</sub></i>', 1, 6, 1, N[k], v => v, v => { N[k] = v; dessiner(); }));
  T.animer(host, dt => { t += dt; dessiner(); }, T.boutons(ctl)); dessiner();
}
function Octant(host) {
  const F = figure(host, { label: 'Un réseau de points serrés dans un huitième de boule.', ratio: 0.62, hMax: 380, largeur: 560, min: [-0.1, -0.1, -0.05], max: [1.12, 1.12, 1.12], cible: [0.45, 0.45, 0.42], elev: 24, azim: -45, ombre: false }); if (!F) return;
  const MAX = 24, M = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), mat('#ffffff', { roughness: 0.5 }), 7300), _m = new THREE.Matrix4(), _c = new THREE.Color(), bl = new THREE.Color('#6FA8D6'), ro = new THREE.Color('#D6336C'); M.frustumCulled = false; F.monde.add(M);
  const boule = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32, 0, Math.PI / 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#E58BB4', transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })); boule.geometry.rotateX(Math.PI / 2); boule.geometry.rotateZ(Math.PI); F.monde.add(boule);
  [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((a, k) => { new Fleche(F.monde, '#64748B', 0.008).poser(v3(0, 0, 0), v3(...a).multiplyScalar(1.16)); F.etiquette('<span class="sym"><i>n<sub>' + 'xyz'[k] + '</sub></i></span>', C.doux, v3(...a).multiplyScalar(1.24)); });
  let n = 10; const info = T.infos(host, '<b>0 000 modes</b> comptés un à un. Le huitième de boule en prévoit <b>0 000</b>.<br>L\'accord s\'améliore quand le rayon grandit : <b>00 %</b>.'), ctl = T.commandes(host);
  function dessiner() {
    let i = 0; const r = Math.min(0.03, 0.2 / n); for (let x = 1; x <= n; x++) for (let y = 1; y <= n; y++) for (let z = 1; z <= n; z++) { const d = Math.hypot(x, y, z); if (d > n + 1e-9) continue; const on = d > n - 1; _m.makeScale(r, r, r); _m.setPosition(x / n, y / n, z / n); M.setMatrixAt(i, _m); M.setColorAt(i++, _c.copy(on ? ro : bl)); } M.count = i; M.instanceMatrix.needsUpdate = true; M.instanceColor.needsUpdate = true;
    const V = Math.PI * n * n * n / 6; dire(info, b(milliers(i) + (i > 1 ? ' modes' : ' mode')) + ' comptés un à un. Le huitième de boule en prévoit ' + b(milliers(V)) + '.<br>L\'accord s\'améliore quand le rayon grandit : ' + b(nf(100 * i / V, 0) + ' %') + '.');
  }
  D.slider(ctl, 'rayon, c\'est-à-dire fréquence', 3, MAX, 1, n, v => v, v => { n = v; dessiner(); }); dessiner();
}
T.poser({ 'pl-modes3d': Modes3d, 'pl-octant': Octant });
