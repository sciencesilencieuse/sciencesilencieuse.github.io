/* Décohérence (physique/quantique/decoherence) : de-aiguille, la sphère de Bloch qui s'écrase sur l'axe de couplage.
   Nécessite outils3d.js. Déphasage pur : la composante le long de l'axe est conservée, les deux autres fondent en exp(-4,5 t). */
import { D, T, Q, fr, THREE, v3, verre, bille, bloch, figure, Tirets } from './outils3d.js';

const ORANGE = '#C2770B', N = 520;

function Aiguille(host) {
  let phi = 0, t = 0, an;
  const F = figure(host, { label: 'Sphère de Bloch couverte de points, un par état pur. Sous l\'effet de la décohérence, tous glissent perpendiculairement vers l\'axe de couplage : la sphère s\'écrase en aiguille. Seuls les deux états de l\'axe restent purs.', ratio: 0.72, hMax: 420, largeur: 560, min: [-0.7, -0.6, -1.12], max: [0.7, 0.6, 1.12], cible: [0, 0, 0], elev: 14, azim: 22, ombre: false });
  if (!F) return;
  const B = bloch(F, false); B.boule.material = verre('#C9DDEE', 0.03, 0.6);
  const pts = new THREE.InstancedMesh(new THREE.SphereGeometry(0.021, 12, 8), new THREE.MeshStandardMaterial({ roughness: 0.5 }), N); pts.castShadow = true; pts.frustumCulled = false; F.monde.add(pts);
  const V = []; for (let k = 0; k < N; k++) { const z = 1 - (2 * k + 1) / N, s = Math.sqrt(1 - z * z), a = k * 2.399963; V.push(v3(s * Math.cos(a), s * Math.sin(a), z)); }
  const peau = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 40), verre('#D9A5BD', 0.1, 0.6)); F.monde.add(peau);
  const axe = new Tirets(F.monde, ORANGE, 0.013, 0.12), po = [1, -1].map(() => bille(F.monde, 0.055, ORANGE));
  const info = T.infos(host, 'Couplage incliné de 00° : les états pointeurs sont les deux bouts de l\'axe. La sphère s\'est écrasée en <b>aiguille</b> : il ne reste que des mélanges de ces deux états.'), ctl = T.commandes(host);
  const m = new THREE.Matrix4(), pur = new THREE.Color('#970E53'), mixte = new THREE.Color('#A9B4C2'), c = new THREE.Color(), Z = v3(0, 0, 1);
  function dessiner() {
    const n = v3(Math.sin(phi), 0, Math.cos(phi)), r = Math.exp(-4.5 * t), p = v3(0, 0, 0);
    V.forEach((u, k) => { const l = u.dot(n); p.copy(n).multiplyScalar(l * (1 - r)).addScaledVector(u, r); m.makeTranslation(p.x, p.y, p.z); pts.setMatrixAt(k, m); pts.setColorAt(k, c.copy(pur).lerp(mixte, D.clamp((1 - p.length()) / 0.6, 0, 1))); });
    pts.instanceMatrix.needsUpdate = pts.instanceColor.needsUpdate = true;
    peau.quaternion.setFromUnitVectors(Z, n); peau.scale.set(Math.max(r, 0.004), Math.max(r, 0.004), 1); peau.visible = t > 0.005;
    axe.poser([[n.clone().multiplyScalar(-1.12), n.clone().multiplyScalar(1.12)]]); po.forEach((o, k) => o.position.copy(n).multiplyScalar(k ? -1 : 1));
    const d = Math.round(phi * 180 / Math.PI), q = Math.abs(d);
    info.innerHTML = fr((q === 0 ? 'Couplage en ' + Q.s('<i>σ<sub>z</sub></i>') + ' : les états pointeurs sont ' + Q.ket('0') + ' et ' + Q.ket('1') : q === 90 ? 'Couplage en ' + Q.s('<i>σ<sub>x</sub></i>') + ' : les états pointeurs sont ' + Q.ket('+') + ' et ' + Q.ket('−') : 'Couplage incliné de ' + q + '° : les états pointeurs sont les deux bouts de l\'axe') + '. ' + (t < 0.01 ? 'Tous les états de la surface sont purs.' : t < 0.6 ? 'Les cohérences fondent, la sphère s\'amincit.' : 'La sphère s\'est écrasée en <b>aiguille</b> : il ne reste que des mélanges de ces deux états.'));
  }
  const g = T.grille(ctl);
  D.slider(g, 'axe de couplage', -90, 90, 5, 0, x => (x < 0 ? '−' : '') + Math.abs(x) + '°', x => { phi = x * Math.PI / 180; dessiner(); });
  const sT = D.slider(g, 'temps', 0, 1, 0.01, 0, x => nf(x), x => { an.marche(false); t = x; dessiner(); });
  function nf(x) { return D.nf(x, 2); }
  D.bouton(T.boutons(ctl), '▶ Laisser agir l\'environnement', () => { t = 0; if (T.calme) { t = 1; sT.set(t); dessiner(); } else an.marche(true); });
  an = T.animer(host, dt => { t = Math.min(1, t + dt / 4); sT.set(t); if (t >= 1) an.marche(false); dessiner(); }, null, false); dessiner();
}
T.poser({ 'de-aiguille': Aiguille });
