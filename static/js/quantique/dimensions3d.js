/* Une ontologie à 3N dimensions (physique/quantique/3ndimensions) : tn-ombres, une densité en relief et ses deux ombres.
   Expose aussi Qu.cube, le cube des configurations de trois billes, employé par tn-billes (dimensions.js). Nécessite outils3d.js. */
import { D, T, Q, fr, THREE, v3, mat, bille, figure, Tirets, Chemin } from './outils3d.js';

const { C } = T;

function Ombres(host) {
  let w = 0, pts = [], der = null, but = null, an; const s = 0.075, h = 0.72, l = 0.28, H = 0.9, n = 96, NP = 600;
  const F = figure(host, { label: 'Un relief : sa hauteur est la probabilité jointe des positions des deux particules. Sur les deux murs du fond, ce que voit chaque particule seule.', ratio: 0.8, hMax: 470, largeur: 580, min: [-0.02, -0.12, -0.03], max: [1.12, 1.02, 0.6], cible: [0.5, 0.5, 0.2], elev: 30, azim: 38 });
  if (!F) return;
  const P = (i, j) => (i === j ? 1 - w : 1 + w) / 4, g = (x, m) => Math.exp(-(x - m) * (x - m) / (2 * s * s));   // i, j = 1 pour A et C, 0 pour B et D
  const z = (x, y) => H * (g(x, h) * (P(1, 1) * g(y, h) + P(1, 0) * g(y, l)) + g(x, l) * (P(0, 1) * g(y, h) + P(0, 0) * g(y, l)));

  const socle = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.03), mat('#CBD5E1', { envMapIntensity: 0.6 })); socle.position.set(0.5, 0.5, -0.018); socle.receiveShadow = socle.castShadow = true; F.monde.add(socle);
  const geo = new THREE.PlaneGeometry(1, 1, n, n); geo.translate(0.5, 0.5, 0); geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count * 3), 3));
  const relief = new THREE.Mesh(geo, mat('#C6C6C6', { vertexColors: true, roughness: 0.75, envMapIntensity: 0.5 })); relief.castShadow = relief.receiveShadow = true; F.monde.add(relief);
  const c0 = new THREE.Color('#E4DFF6'), c1 = new THREE.Color('#9F82DC'), c2 = new THREE.Color('#6540B4'), c = new THREE.Color();

  // les deux murs et leurs ombres, posées une fois pour toutes : elles ne dépendent pas de la corrélation
  const HM = 0.56, ho = x => 0.5 * H * (g(x, l) + g(x, h));
  const mur = (couleur, pale, place) => {
    const G = new THREE.Group(); place(G); F.monde.add(G);
    const fond = new THREE.Mesh(new THREE.PlaneGeometry(1, HM), new THREE.MeshBasicMaterial({ color: '#F6F8FB', side: THREE.DoubleSide })); fond.position.set(0.5, HM / 2, 0); G.add(fond);
    const f = new THREE.Shape(); f.moveTo(0, 0); for (let k = 0; k <= 100; k++) f.lineTo(k / 100, ho(k / 100)); f.lineTo(1, 0);
    const aire = new THREE.Mesh(new THREE.ShapeGeometry(f), new THREE.MeshBasicMaterial({ color: pale, side: THREE.DoubleSide })); aire.position.z = 0.003; G.add(aire);
    const L = []; for (let k = 0; k <= 100; k++) L.push(v3(k / 100, ho(k / 100), 0.006)); new Chemin(G, couleur, 0.0045, 100).poser(L);
    const B = [v3(0, 0, 0), v3(0, HM, 0), v3(1, HM, 0), v3(1, 0, 0)]; new Chemin(G, '#CBD5E1', 0.003, 3).poser(B);
  };
  mur(C.rose, '#EBC8D8', G => { G.position.set(0, 1.002, 0); G.rotation.x = Math.PI / 2; });
  mur(C.bleu, '#C3D8E8', G => { G.position.set(-0.002, 0, 0); G.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(v3(0, 1, 0), v3(0, 0, 1), v3(1, 0, 0))); });

  F.etiquette('particule 1', C.rose, v3(0.47, -0.25, 0), { dy: 12 }); F.etiquette('particule 2', C.bleu, v3(1.25, 0.53, 0), { dx: 10, dy: 12 });
  [['B', l], ['A', h]].forEach(o => F.etiquette('<b>' + o[0] + '</b>', C.rose, v3(o[1], -0.06, 0))); [['D', l], ['C', h]].forEach(o => F.etiquette('<b>' + o[0] + '</b>', C.bleu, v3(1.06, o[1], 0)));

  const grains = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0085, 10, 8), mat('#1E293B'), NP); grains.count = 0; grains.frustumCulled = false; F.monde.add(grains);
  const derniere = bille(F.monde, 0.022, '#E0A21B'), t1 = new Tirets(F.monde, C.rose, 0.0045, 0.04), t2 = new Tirets(F.monde, C.bleu, 0.0045, 0.04), m1 = bille(F.monde, 0.014, C.rose), m2 = bille(F.monde, 0.014, C.bleu), M = new THREE.Matrix4();
  const info = T.infos(host, '<b>État intriqué.</b> Les ombres sont les mêmes que pour l\'état produit. Seul le relief a changé.'), ctl = T.commandes(host);
  function dessiner() {
    const p = geo.attributes.position, k = geo.attributes.color;
    for (let i = 0; i < p.count; i++) { const u = z(p.getX(i), p.getY(i)); p.setZ(i, u); const q = u / (H * 0.36); if (q < 1) c.copy(c0).lerp(c1, q); else c.copy(c1).lerp(c2, Math.min(1, q - 1)); k.setXYZ(i, c.r, c.g, c.b); }
    p.needsUpdate = k.needsUpdate = true; geo.computeVertexNormals();
    pts.forEach((q, i) => { M.makeTranslation(q[0], q[1], z(q[0], q[1]) + 0.004); grains.setMatrixAt(i, M); }); grains.count = pts.length; grains.instanceMatrix.needsUpdate = true;
    [derniere, m1, m2].forEach(o => { o.visible = !!der; });
    if (der) { const u = z(der[0], der[1]) + 0.02, a = v3(der[0], der[1], u), q1 = v3(der[0], 1, u), q2 = v3(0, der[1], u); derniere.position.copy(a); m1.position.copy(q1); m2.position.copy(q2); t1.poser([[a, q1]]); t2.poser([[a, q2]]); } else { t1.poser([]); t2.poser([]); }
    info.innerHTML = fr(w < 0.02 ? '<b>État produit.</b> Savoir où est la particule 1 n\'apprend rien sur la particule 2.' : w > 0.98 ? '<b>État intriqué.</b> Les ombres sont les mêmes que pour l\'état produit. Seul le relief a changé.' : 'Corrélation partielle : les ombres n\'ont pas bougé.');
  }
  function un() { let r = Math.random(), a = 0; while (a < 3 && r > P(a >> 1, a & 1)) { r -= P(a >> 1, a & 1); a++; } der = [(a >> 1 ? h : l) + s * T.gauss(), (a & 1 ? h : l) + s * T.gauss()].map(x => D.clamp(x, 0.01, 0.99)); pts.push(der); if (pts.length > NP) pts.shift(); }
  const sl = D.slider(ctl, 'corrélation', 0, 100, 1, 0, x => Math.round(x) + ' %', x => { but = null; an.marche(false); w = x / 100; pts = []; der = null; dessiner(); }), g1 = T.boutons(ctl), g2 = T.boutons(ctl), g3 = T.boutons(ctl);
  const va = q => () => { pts = []; der = null; if (T.calme) { w = q; sl.set(100 * w); dessiner(); } else { but = q; an.marche(true); } };
  D.bouton(g1, 'État produit', va(0)); D.bouton(g1, 'État intriqué', va(1)); D.bouton(g2, 'Mesurer une paire', () => { un(); dessiner(); }); D.bouton(g2, '+ 200 paires', () => { for (let k = 0; k < 200; k++) un(); dessiner(); });
  D.bouton(g3, 'Vue de biais', () => F.S.vueInitiale()); D.bouton(g3, 'Vue de dessus', () => F.vue(89.5, 0));
  an = T.animer(host, dt => { if (but === null || Math.abs(but - w) < 0.02) { if (but !== null) w = but; but = null; an.marche(false); } else w += (but > w ? 1 : -1) * dt / 1.2; w = D.clamp(w, 0, 1); sl.set(100 * w); dessiner(); }, null, false); dessiner();
}

/* ---------- le cube des configurations de trois billes ----------
   Les billes ne se traversent pas : x1 < x2 < x3 découpe dans le cube un tétraèdre, où le point rebondit. r = rayon des billes. */
Q.cube = function (host, r) {
  const F = figure(host, { label: 'Le cube des configurations de trois billes : un seul point, qui rebondit dans un tétraèdre.', ratio: 1, hMax: 340, largeur: 340, min: [-0.06, -0.06, -0.06], max: [1.06, 1.06, 1.06], cible: [0.5, 0.5, 0.47], elev: 17, azim: 62, ombre: false });
  if (!F) return null;
  const s = [v3(r, 3 * r, 5 * r), v3(r, 3 * r, 1 - r), v3(r, 1 - 3 * r, 1 - r), v3(1 - 5 * r, 1 - 3 * r, 1 - r)], K = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
  const E = [];
  for (let m = 0; m < 8; m++) [1, 2, 4].forEach(q => { if (!(m & q)) E.push([v3(m & 1, m >> 1 & 1, m >> 2 & 1), v3((m | q) & 1, (m | q) >> 1 & 1, (m | q) >> 2 & 1)]); });
  E.forEach(e => new Chemin(F.monde, '#A9B4C2', 0.004, 1).poser(e)); K.forEach(k => new Chemin(F.monde, C.violet, 0.005, 1).poser([s[k[0]], s[k[1]]]));
  const g = new THREE.BufferGeometry().setFromPoints([[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]].flat().map(k => s[k])); F.monde.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: '#B7A5DB', transparent: true, opacity: 0.13, side: THREE.DoubleSide, depthWrite: false })));
  const coul = [C.rose, C.bleu, C.vert], pied = coul.map(c => bille(F.monde, 0.024, c)), tr = coul.map(c => new Tirets(F.monde, c, 0.005, 0.05)), pt = bille(F.monde, 0.04, C.violet), trace = new Chemin(F.monde, '#9B86C9', 0.0055, 80);
  F.etiquette('bille 1', C.rose, v3(0.5, 0, 0), { dy: 14, dx: 14 }); F.etiquette('bille 2', C.bleu, v3(1, 0.5, 0), { dy: 14 }); F.etiquette('bille 3', C.vert, v3(1, 0, 0.5), { dx: -26 });
  return { zone: F.zone, poser(x, chemin) {
    const p = v3(...x), a = v3(x[0], 0, 0), q = v3(1, x[1], 0), c = v3(1, 0, x[2]); pt.position.copy(p); [a, q, c].forEach((u, k) => pied[k].position.copy(u));
    const bas = v3(x[0], x[1], 0); tr[0].poser([[a, bas]]); tr[1].poser([[q, bas]]); tr[2].poser([[bas, p]]); trace.poser(chemin.map(u => v3(...u)).concat([p]));
  } };
};
T.poser({ 'tn-ombres': Ombres });
