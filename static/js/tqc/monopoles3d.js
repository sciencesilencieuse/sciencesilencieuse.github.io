/* TQC, monopôles, en vraie 3D : charge autour d'un pôle (tq-cone), deux calottes (tq-boucle), hérisson à peigner (tq-herisson),
   anneau supraconducteur (tq-saut). Nécessite outils3d.js. */
import { D, T, fr, THREE, v3, mat, verre, bille, figure, Fleche, Chemin, lettre, semis, cercle, tamiser } from './outils3d.js';

const { C } = T, { nf, TAU } = D, O = v3(0, 0, 0), Y = v3(0, 1, 0);

/* ---------- charge et pôle : r'' = k v × r / r³, vitesse 1 ; J = r × v − k r̂ est constant ---------- */
function Cone(host) {
  let k = 1.5, b = 0.6, r, v, J, tr, an; const L = 6, R = 6.3;
  const F = figure(host, { label: 'Trajectoire d\'une charge autour d\'un pôle magnétique, enroulée sur un cône.', ratio: 0.62, hMax: 430, largeur: 660, min: [-5.6, -0.8, -0.7], max: [2, 0.8, 3.9], cible: [-1.8, 0, 1.6], elev: 16, azim: 24, ombre: false });
  if (!F) return;
  const info = T.infos(host, 'Ouverture du cône : <b>000°</b>. Distance au pôle : <b>00,0</b>, au plus près <b>0,0</b>.'), ctl = T.commandes(host);
  const pole = bille(F.monde, 0.34, C.rose), charge = bille(F.monde, 0.2, C.ocre), chemin = new Chemin(F.monde, C.ocre, 0.055, 1600), bord = cercle(F.monde, '#A894CF', 0.022), gen = new Chemin(F.monde, '#BBAADB', 0.012, 60);
  lettre(pole, 'N', 0.34);
  const g = new THREE.ConeGeometry(1, 1, 96, 1, true); g.translate(0, -0.5, 0); g.rotateX(Math.PI);      // sommet à l'origine, ouvert vers +y
  const cone = new THREE.Mesh(g, verre('#8E74C4', 0.16, 0.6, { side: THREE.DoubleSide })); F.monde.add(cone);
  const acc = (r, v) => v.clone().cross(r).multiplyScalar(k / Math.pow(r.length(), 3)), plus = (a, d, h) => a.clone().addScaledVector(d, h);
  function avance(h) {
    const a1 = acc(r, v), v2 = plus(v, a1, h / 2), a2 = acc(plus(r, v, h / 2), v2), v3_ = plus(v, a2, h / 2), a3 = acc(plus(r, v2, h / 2), v3_), v4 = plus(v, a3, h), a4 = acc(plus(r, v3_, h), v4);
    r.addScaledVector(v, h / 6).addScaledVector(v2, h / 3).addScaledVector(v3_, h / 3).addScaledVector(v4, h / 6); v.addScaledVector(a1, h / 6).addScaledVector(a2, h / 3).addScaledVector(a3, h / 3).addScaledVector(a4, h / 6);
  }
  function depart() { r = v3(-L, b, 0); v = v3(1, 0, 0); tr = [r.clone()]; J = r.clone().cross(v).addScaledVector(r.clone().normalize(), -k); }
  function poserCone() {                                   // axe opposé à J, demi-angle atan(b/k)
    const la = k > 0.02; cone.visible = la; bord.voir(la); gen.voir(la); if (!la) return;
    const n = J.length(), u = J.clone().divideScalar(-n), c = k / n * R, s = b / n * R, e1 = u.clone().cross(Math.abs(u.z) < 0.9 ? v3(0, 0, 1) : v3(1, 0, 0)).normalize(), e2 = u.clone().cross(e1), q = a => u.clone().multiplyScalar(c).addScaledVector(e1, s * Math.cos(a)).addScaledVector(e2, s * Math.sin(a));
    cone.quaternion.setFromUnitVectors(Y, u); cone.scale.set(s, c, s); bord.poser(q);
    gen.raz(); for (let i = 0; i < 24; i++) gen.baton(O, q(TAU * i / 24)); gen.fin();
  }
  function dessiner() {
    chemin.poser(tr); charge.position.copy(tr[tr.length - 1]);
    info.innerHTML = k < 0.02 ? 'Pas de pôle : la charge va tout droit.' : 'Ouverture du cône : <b>' + nf(2 * Math.atan2(b, k) * 360 / TAU, 0) + '°</b>. Distance au pôle : <b>' + nf(r.length(), 1) + '</b>, au plus près <b>' + nf(b, 1) + '</b>.';
  }
  const parti = () => r.dot(v) > 0 && r.length() > R;
  function pas(dt) { if (parti()) { fin += dt; if (fin < 1.2) return; fin = 0; depart(); } for (let i = 0; i < 10; i++) avance(dt * 2 / 10); tr.push(r.clone()); dessiner(); }       // elle s'arrête un instant au bord du cône
  let fin = 0;
  function neuf() { depart(); fin = 0; poserCone(); if (!an.anime) for (let i = 0; i < 1400 && !parti(); i++) { avance(0.01); if (i % 4 === 0) tr.push(r.clone()); } dessiner(); }
  const gr = T.grille(ctl);
  D.slider(gr, 'charge du pôle', 0, 4, 0.1, k, x => nf(x, 1), x => { k = x; neuf(); }); D.slider(gr, 'distance de passage', 0.2, 2, 0.05, b, x => nf(x, 2), x => { b = x; neuf(); });
  const bt = T.boutons(ctl); D.bouton(bt, 'Relancer', () => neuf()); depart(); an = T.animer(host, pas, bt); neuf();
}

/* ---------- deux calottes : phases 2πN(1 − cos θ)/2 et −2πN(1 + cos θ)/2 ---------- */
function Boucle(host) {
  let N = 1, th = 1, t = 0; const d = T.duo(host);
  const F = figure(d[0], { label: 'Une sphère autour d\'un pôle, coupée en deux calottes par un parallèle qu\'un électron parcourt.', ratio: 1, hMax: 340, largeur: 340, min: [-0.7, -0.7, -1.13], max: [0.7, 0.7, 1.13], cible: [0, 0, 0], elev: 20, azim: 20, ombre: false });
  if (!F) return;
  const P = T.cadre(d[1], 1, [-2.1, 2.1, -2.1, 2.1], 'Angle de la flèche calculé avec chaque calotte.', 320), info = T.infos(host, 'Flux par le haut : <b>000 %</b>, par le bas : <b>00 %</b>. Écart entre les deux flèches : <b>0,00</b> tours.'), ctl = T.commandes(host);
  T.etq(P, 'calotte du haut', -1, 1.45, 'c', C.bleu); T.etq(P, 'calotte du bas', 1, 1.45, 'c', C.ocre); const verdict = T.etq(P, '', 0, -1.35, 'c', C.vert);
  lettre(bille(F.monde, 0.15, C.rose), 'N', 0.15); const el = bille(F.monde, 0.075, C.vert), anneau = cercle(F.monde, C.encre, 0.016);
  const cal = [verre(C.bleu, 0.2, 0.62), verre(C.ocre, 0.2, 0.62)].map(m => { const o = new THREE.Mesh(new THREE.BufferGeometry(), m); o.rotation.x = Math.PI / 2; o.renderOrder = 5; F.monde.add(o); return o; });
  // le champ du pôle : chaque trait perce l'une des deux calottes, et en prend la couleur
  const S = semis(44), traits = S.map(u => { const f = new Fleche(F.monde, C.bleu, 0.011); f.poser(u.clone().multiplyScalar(0.18), u.clone().multiplyScalar(1.3)); return f; }), mb = mat('#3D7BA6'), mo = mat('#C98A3A');
  function calottes() {
    const hv = [[0, th], [th, Math.PI - th]]; cal.forEach((o, i) => { o.geometry.dispose(); o.geometry = new THREE.SphereGeometry(1, 72, 40, 0, TAU, hv[i][0], hv[i][1]); });
    traits.forEach((f, i) => { f.tige.material = f.pointe.material = S[i].z > Math.cos(th) ? mb : mo; }); anneau.poser(a => v3(Math.sin(th) * Math.cos(a), Math.sin(th) * Math.sin(a), Math.cos(th)));
  }
  function tourner() { el.position.set(Math.sin(th) * Math.cos(t), Math.sin(th) * Math.sin(t), Math.cos(th)); }
  function dessiner() {
    const h = Math.PI * N * (1 - Math.cos(th)), b = -Math.PI * N * (1 + Math.cos(th)), g = P.ctx; T.effacer(P);
    [[-1, h, C.bleu], [1, b, C.ocre]].forEach(q => { g.beginPath(); g.arc(P.px(q[0]), P.py(0.3), 0.85 * P.W / 4.2, 0, TAU); g.fillStyle = '#F8FAFC'; g.fill(); g.strokeStyle = C.gris; g.lineWidth = 1.2; g.stroke(); T.fleche(P, q[0], 0.3, q[0] + 0.76 * Math.sin(q[1]), 0.3 + 0.76 * Math.cos(q[1]), q[2], 3.4, 11); });
    const ec = Math.abs(N - Math.round(N)) < 0.001; verdict.texte(ec ? '<b>d\'accord</b>' : '<b>impossible</b>'); verdict.e.style.color = ec ? C.vert : C.rouge;
    info.innerHTML = 'Flux par le haut : <b>' + nf(100 * (1 - Math.cos(th)) / 2, 0) + ' %</b>, par le bas : <b>' + nf(100 * (1 + Math.cos(th)) / 2, 0) + ' %</b>. Écart entre les deux flèches : <b>' + nf(N, 2) + '</b> tour' + (N >= 2 ? 's' : '') + '.';
  }
  const g2 = T.grille(ctl);
  D.slider(g2, '<span class="sym"><i>qg</i>/<i>h</i></span>', 0.5, 3, 0.05, N, x => nf(x, 2), x => { N = x; dessiner(); });
  D.slider(g2, 'position du parallèle (°)', 5, 175, 1, 57, x => nf(x, 0), x => { th = x * TAU / 360; calottes(); tourner(); dessiner(); });
  T.animer(host, dt => { t += 1.5 * dt; tourner(); }, T.boutons(ctl)); calottes(); tourner(); dessiner(); T.suivre(P, dessiner);
}

/* ---------- hérisson : n = r̂ (tours = 1), ou deux fois enroulé, ou vide ordinaire ; peigner = ajouter s ẑ puis normaliser ---------- */
function Herisson(host) {
  let type = 1, s = 0;
  const F = figure(host, { label: 'Flèches du champ sur une sphère, vue un peu par-dessous.', ratio: 0.86, hMax: 420, largeur: 480, min: [-0.75, -0.75, -0.98], max: [0.75, 0.75, 0.98], cible: [0, 0, 0], elev: -28, azim: 28, ombre: false });
  if (!F) return;
  tamiser(F);
  const info = T.infos(host, 'Les flèches couvrent la sphère <b>−0,00</b> fois. Tournez l\'image : <b>une flèche résiste</b>, tout en bas.'), ctl = T.commandes(host);
  F.monde.add(new THREE.Mesh(new THREE.SphereGeometry(0.8, 64, 40), mat('#C3D3E2', { roughness: 0.9, emissive: '#C3D3E2', emissiveIntensity: 0.22 })));
  const pts = semis(170).filter(p => p.z > -0.985).map(p => [Math.acos(p.z), Math.atan2(p.y, p.x), p]); pts.push([Math.PI, 0, v3(0, 0, -1)]);
  const n = pts.length, lg = 0.34, tg = new THREE.CylinderGeometry(0.016, 0.016, lg - 0.13, 10), pg = new THREE.ConeGeometry(0.048, 0.13, 16); tg.translate(0, -0.065, 0); pg.translate(0, lg / 2 - 0.065, 0);      // flèche centrée sur son point : rien ne s'enfonce dans la boule
  const lots = [tg, pg].map(g => { const m = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0.05 }), n); m.frustumCulled = false; F.monde.add(m); return m; });
  function champ(a, f) {
    const v = type === 0 ? [Math.sin(0.9 * Math.sin(a)) * Math.cos(f), Math.sin(0.9 * Math.sin(a)) * Math.sin(f), Math.cos(0.9 * Math.sin(a))] : [Math.sin(a) * Math.cos(type * f), Math.sin(a) * Math.sin(type * f), Math.cos(a)];
    // chaque flèche tourne vers le haut ; l'angle s'approche de 0 partout, sauf au pôle Sud s'il pointe vers le bas
    const c = Math.atan2(v[1], v[0]), k = Math.pow(1 - s, 2.2) + 1e-3; let b = Math.acos(D.clamp(v[2], -1, 1)); b = 2 * Math.atan2(k * Math.sin(b / 2), Math.cos(b / 2));
    return [Math.sin(b) * Math.cos(c), Math.sin(b) * Math.sin(c), Math.cos(b)];
  }
  /* nombre de fois où les flèches couvrent la sphère : somme d'angles solides orientés */
  function solide(a, b, c) { const n = a[0] * (b[1] * c[2] - b[2] * c[1]) + a[1] * (b[2] * c[0] - b[0] * c[2]) + a[2] * (b[0] * c[1] - b[1] * c[0]), q = 1 + a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + b[0] * c[0] + b[1] * c[1] + b[2] * c[2] + c[0] * a[0] + c[1] * a[1] + c[2] * a[2]; return 2 * Math.atan2(n, q); }
  function compter() { let A = 0; const na = 60, nb = 48, an = i => Math.PI * (1 - Math.pow(1 - i / na, 4)); for (let i = 0; i < na; i++) for (let j = 0; j < nb; j++) { const a = an(i), a2 = an(i + 1), f = TAU * j / nb, f2 = TAU * (j + 1) / nb, p = champ(a, f), q = champ(a2, f), r = champ(a2, f2), u = champ(a, f2); A += solide(p, q, r) + solide(p, r, u); } return A / (2 * TAU); }
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), U = v3(1, 1, 1), c = new THREE.Color();
  function dessiner() {
    pts.forEach((p, i) => { const w = champ(p[0], p[1]); M.compose(p[2], q.setFromUnitVectors(Y, v3(...w)), U); c.setHSL((3.6 + 1.1 * (1 - w[2])) / TAU, 0.62, 0.4); lots.forEach(l => { l.setMatrixAt(i, M); l.setColorAt(i, c); }); });
    lots.forEach(l => { l.instanceMatrix.needsUpdate = l.instanceColor.needsUpdate = true; });
  }
  function dire() { const m = Math.round(compter() * 100) / 100; info.innerHTML = 'Les flèches couvrent la sphère <b>' + nf(Math.abs(m) < 0.005 ? 0 : m, 2) + '</b> fois.' + (s > 0.97 ? (type ? ' Tournez l\'image : <b>une flèche résiste</b>, tout en bas.' : ' Tout est coiffé : ce n\'était pas un nœud.') : ''); }
  T.choix(T.boutons(ctl), [[1, 'Hérisson'], [2, 'Enroulé deux fois'], [0, 'Simple épi']], 1, x => { type = x; dire(); dessiner(); });
  D.slider(ctl, 'peigner vers le haut', 0, 1, 0.01, s, x => nf(100 * x, 0) + ' %', x => { s = x; dire(); dessiner(); });
  dire(); dessiner();
}

/* ---------- anneau supraconducteur (rayon 1) traversé par un aimant ou un pôle ; courant en quanta h/2e ---------- */
function Saut(host) {
  let pole = true, v = 1, z = -5, tr = [], t = 0, an; const d = T.duo(host), RA = 1.55;
  const F = figure(d[0], { label: 'Un objet traverse un anneau supraconducteur, de bas en haut.', ratio: 1.05, hMax: 350, largeur: 340, min: [-1.5, -1, -1.75], max: [1.5, 1, 1.75], cible: [0, 0, 0], elev: 22, azim: 0, ombre: false });
  if (!F) return;
  const P = T.cadre(d[1], 1, [-0.8, 10.4, -0.9, 2.7], 'Courant dans l\'anneau au cours du temps.', 320), info = T.infos(host, '<b>L\'aimant est loin. Plus aucun courant.</b>'), ctl = T.commandes(host);
  T.etq(P, 'courant (quanta)', 0.2, 2.5, 's', C.doux); T.etq(P, 'temps', 10.3, -0.2, 'e', C.doux); T.etq(P, '2', -0.4, 2, 'c', C.doux); T.etq(P, '1', -0.4, 1, 'c', C.doux);
  F.monde.add(new THREE.Mesh(new THREE.TorusGeometry(RA, 0.115, 28, 120), mat('#3F7FAB', { roughness: 0.3, metalness: 0.35 })));
  const grains = new THREE.InstancedMesh(new THREE.SphereGeometry(0.07, 16, 12), mat('#FFD54A', { roughness: 0.4, emissive: '#A86E00', emissiveIntensity: 0.35 }), 24); grains.frustumCulled = false; F.monde.add(grains);
  const gp = new THREE.Group(), ga = new THREE.Group(); F.monde.add(gp, ga);
  lettre(bille(gp, 0.27, C.rose), 'N', 0.27); semis(18).forEach(u => new Fleche(gp, '#CF8FAE', 0.018).poser(u.clone().multiplyScalar(0.34), u.clone().multiplyScalar(0.92)));
  [[0.4, C.rose, 'N'], [-0.4, C.bleu, 'S']].forEach(q => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.8, 40), mat(q[1])); m.rotation.x = Math.PI / 2; m.position.z = q[0]; ga.add(m); lettre(m, q[2], 0.27); });
  const marche = u => 1 + u / Math.sqrt(1 + u * u), courant = () => pole ? marche(z) : marche(z + 0.8) - marche(z - 0.8), M = new THREE.Matrix4(); // flux accumulé par un pôle de deux quanta
  let ph = 0;
  function dessiner() {
    const I = courant(); gp.visible = pole; ga.visible = !pole; gp.position.z = ga.position.z = z;
    const n = Math.round(12 * Math.min(2, Math.abs(I))); for (let i = 0; i < n; i++) { const f = TAU * i / n + ph; M.makeTranslation((RA + 0.09) * Math.cos(f), (RA + 0.09) * Math.sin(f), 0.09); grains.setMatrixAt(i, M); } grains.count = n; grains.instanceMatrix.needsUpdate = true;
    T.effacer(P); T.trait(P, 0, 0, 10.4, 0, C.gris, 1); T.trait(P, 0, -0.9, 0, 2.7, C.gris, 1); T.trait(P, 0, 1, 10.4, 1, C.pale, 1, [4, 4]); T.trait(P, 0, 2, 10.4, 2, C.pale, 1, [4, 4]);
    if (tr.length > 1) T.courbe(P, tr.map(q => q[0]), tr.map(q => q[1]), C.rose, 2.8);
    info.innerHTML = z < 3.4 ? 'Courant : <b>' + nf(I, 1) + '</b> quantum' + (I >= 2 ? 's' : '') + ' de flux.' : pole ? 'Le pôle est loin. <b>Le courant reste.</b>' : 'L\'aimant est loin. <b>Plus aucun courant.</b>';
  }
  function debut() { z = -5; t = 0; tr = []; }
  function pas(dt) { t += dt; ph += 0.9 * dt; z += 1.7 * v * dt; if (t < 10.4) tr.push([t, courant()]); if (t > 11.6) debut(); dessiner(); }
  function neuf() { debut(); if (!an.anime) while (t < 10.3) { t += 0.05; z += 0.085 * v; tr.push([t, courant()]); } dessiner(); }
  T.choix(T.boutons(ctl), [[true, 'Un pôle'], [false, 'Un aimant']], true, b => { pole = b; neuf(); });
  D.slider(ctl, 'vitesse', 0.6, 3, 0.1, v, x => nf(x, 1), x => { v = x; neuf(); });
  an = T.animer(host, pas, T.boutons(ctl)); neuf(); T.suivre(P, dessiner);
}

T.poser({ 'tq-cone': Cone, 'tq-boucle': Boucle, 'tq-herisson': Herisson, 'tq-saut': Saut });
