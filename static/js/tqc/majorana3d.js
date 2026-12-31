/* TQC, Majorana, en vraie 3D : quatre moitiés que l'on tresse, et l'état du système sur une sphère (tq-tresses). Nécessite outils3d.js.
   Échanger 1-2 ou 3-4 : quart de tour autour de l'axe vertical ; échanger 2-3 : quart de tour autour d'un axe horizontal. */
import { D, T, THREE, v3, bille, figure, Fleche, Chemin, Tirets, tube, sphereDeVerre } from './outils3d.js';

const { C } = T, { TAU } = D, MAX = 8, PAS = 0.55, BAS = -0.45, COUL = [C.bleu, C.rose, C.vert, C.ocre], O = v3(0, 0, 0);

function Tresses(host) {
  let A = [], file = [], etat, avant = null, tr, cours = null, axe = 0; const d = T.duo(host);
  const F = figure(d[0], { label: 'Quatre fils que l\'on tresse, le temps allant vers le haut.', ratio: 1.12, hMax: 390, largeur: 340, min: [-1.75, -0.5, -0.75], max: [1.75, 0.5, MAX * PAS + 0.15], cible: [0, 0, 1.85], elev: 15, azim: 18, ombre: false });
  if (!F) return;
  const G = figure(d[1], { label: 'État du système, un point sur une sphère.', ratio: 1, hMax: 340, largeur: 330, min: [-0.85, -0.85, -1.25], max: [0.85, 0.85, 1.25], cible: [0, 0, 0], elev: 18, azim: 28, ombre: false });
  const info = T.infos(host, 'Tresse : <b>' + Array(MAX).fill('0-0').join(', ') + '</b>. Si l\'on regarde, on trouve les sièges occupés <b>000 %</b> du temps.'), ctl = T.commandes(host);
  const fils = COUL.map(c => tube(F.monde, c, 0.075, 200)), tete = COUL.map(c => bille(F.monde, 0.15, c, { roughness: 0.3 })); COUL.forEach((c, k) => F.etiquette('<b>' + (k + 1) + '</b>', c, v3(k - 1.5, 0, BAS), { dy: 14 }));
  const plan = new THREE.Mesh(new THREE.PlaneGeometry(3.9, 1.5), new THREE.MeshBasicMaterial({ color: '#BFD3E4', transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false })); F.monde.add(plan);
  sphereDeVerre(G.monde); const pt = bille(G.monde, 0.075, C.rose, { roughness: 0.3 }), fl = new Fleche(G.monde, C.rose, 0.016), chemin = new Chemin(G.monde, '#C2477F', 0.016, 1200), vieux = bille(G.monde, 0.065, '#B6C2CF'), ta = new Tirets(G.monde, C.violet, 0.012, 0.12);
  G.etiquette('vides', C.doux, v3(0, 0, 1.2)); G.etiquette('occupés', C.doux, v3(0, 0, -1.2)); const eP = G.etiquette('essai précédent', C.doux, () => vieux.position, { dy: 17 });
  const tourne = (v, k, f) => { const c = Math.cos(f), s = Math.sin(f); return k === 2 ? [v[0], c * v[1] - s * v[2], s * v[1] + c * v[2]] : [c * v[0] - s * v[1], s * v[0] + c * v[1], v[2]]; };
  function neuf() { A = []; file = []; cours = null; axe = 0; etat = [0, 0, 1]; tr = [etat]; }
  /* place du fil j à la hauteur h (en échanges) : il fait un demi-tour autour de son voisin, celui qui va vers la droite passe devant */
  function lieu(j, h) {
    let p = j + 1; const z = h * PAS; if (h <= 0) return [p - 2.5, 0, z];
    for (let i = 0; i < A.length; i++) {
      const k = A[i][0], u = Math.min(1, h - i), la = p === k || p === k + 1; if (u <= 0) break;
      if (u < 1 && la) { const f = Math.PI * u * u * (3 - 2 * u), s = p === k ? 1 : -1; return [k + 0.5 - 0.5 * s * Math.cos(f) - 2.5, -0.42 * s * Math.sin(f), z]; }
      if (u >= 1 && la) p = p === k ? k + 1 : k;
    }
    return [p - 2.5, 0, z];
  }
  function dessiner() {
    const n = A.length, h = n ? n - 1 + A[n - 1][1] : 0, b = BAS / PAS; fils.forEach((f, j) => { f.tracer(w => lieu(j, b + (h - b) * w)); tete[j].position.set(...lieu(j, h)); }); plan.position.z = h * PAS;
    const e = v3(...etat); pt.position.copy(e); fl.poser(O, e.clone().multiplyScalar(0.94)); chemin.poser(tr.map(q => v3(...q))); vieux.visible = eP.voir = !!avant; if (avant) { vieux.position.set(...avant); eP.dy = avant[2] < -0.6 ? -17 : 17; }
    const N = axe === 2 ? v3(1.15, 0, 0) : v3(0, 0, 1.08); ta.poser(axe ? [[N.clone().negate(), N]] : []);
    info.innerHTML = (n ? 'Tresse : <b>' + A.map(q => q[0] + '-' + (q[0] + 1)).join(', ') + '</b>. ' : 'Les deux sièges sont vides. ') + 'Si l\'on regarde, on trouve les sièges occupés <b>' + Math.round((1 - etat[2]) * 50) + ' %</b> du temps.';
  }
  function pas(dt) {
    if (!cours) { if (!file.length) return; if (A.length >= MAX) { file = []; return; } cours = { k: file.shift(), p: 0, v: etat }; axe = cours.k; A.push([cours.k, 0]); }
    cours.p = Math.min(1, cours.p + 1.1 * dt); A[A.length - 1][1] = cours.p; etat = tourne(cours.v, cours.k, cours.p * TAU / 4); tr.push(etat); if (cours.p >= 1) { etat = etat.map(q => Math.abs(q) < 1e-9 ? 0 : q); cours = null; } dessiner();
  }
  function ajoute(l, vide) { if (vide) { const n = etat, u = A.length > 0 && !cours; neuf(); avant = u ? n : null; } if (A.length + file.length >= MAX) return; l.forEach(k => file.push(k)); if (T.calme) while (file.length || cours) pas(0.05); D.lancer(); }
  const b1 = T.boutons(ctl), b2 = T.boutons(ctl); [[1, 'Échanger 1-2'], [2, 'Échanger 2-3'], [3, 'Échanger 3-4']].forEach(q => D.bouton(b1, q[1], () => ajoute([q[0]])));
  D.bouton(b2, '1-2 puis 2-3', () => ajoute([1, 2], true)); D.bouton(b2, '2-3 puis 1-2', () => ajoute([2, 1], true)); D.bouton(b2, 'Effacer', () => { neuf(); avant = null; dessiner(); });
  neuf(); T.animer(host, pas, null, true); dessiner();
}
T.poser({ 'tq-tresses': Tresses });
