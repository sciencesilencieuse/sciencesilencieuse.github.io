/* TQC, partie 14 (fichier tqc13), en vraie 3D : le cube aux six rubans (tq-ceinture). Nécessite outils3d.js.
   Rotation des rubans : g(s, t) = Rz(t) Rx(πs) Rz(t) Rx(−πs), avec t = θ/2 ; s va de 0 (le cube, tourné de 2t) à 1 (le mur, immobile).
   Pour t = π, g vaut l'identité partout : tout est dénoué. */
import { D, T, THREE, v3, mat, verre, figure, Chemin, tamiser } from './outils3d.js';

const { C } = T, { nf, TAU } = D, RM = 1.84, HC = 0.42, NU = 90;
const rx = new THREE.Matrix4(), rz = new THREE.Matrix4(), ri = new THREE.Matrix4();
const g = (s, t) => { rz.makeRotationZ(t); rx.makeRotationX(Math.PI * s); ri.makeRotationX(-Math.PI * s); return new THREE.Matrix4().copy(rz).multiply(rx).multiply(rz).multiply(ri); };

function ruban(parent, dir, large, devant, dos) {
  const geo = new THREE.BufferGeometry(), pos = new THREE.BufferAttribute(new Float32Array((NU + 1) * 6), 3), ix = []; geo.setAttribute('position', pos);
  for (let k = 0; k < NU; k++) { const a = 2 * k; ix.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } geo.setIndex(ix);
  [[devant, THREE.FrontSide], [dos, THREE.BackSide]].forEach(q => { const m = new THREE.Mesh(geo, mat(q[0], { side: q[1], roughness: 0.6 })); m.frustumCulled = false; parent.add(m); });
  const p = v3(), A = v3(), W = v3();
  return t => {
    for (let k = 0; k <= NU; k++) { const u = k / NU, G = g(u * u * (3 - 2 * u), t); p.copy(dir).applyMatrix4(G).multiplyScalar(HC + (RM - HC) * u); W.copy(large).applyMatrix4(G).multiplyScalar(0.13); A.copy(p).add(W); pos.setXYZ(2 * k, A.x, A.y, A.z); A.copy(p).sub(W); pos.setXYZ(2 * k + 1, A.x, A.y, A.z); }
    pos.needsUpdate = true; geo.computeVertexNormals();
  };
}
function Ceinture(host) {
  let th = 0, att = 0; const d = D.el('div'); d.style.cssText = 'display:grid;grid-template-columns:minmax(0,2.6fr) minmax(120px,1fr);gap:.6em;align-items:center'; host.appendChild(d); const h1 = d.appendChild(D.el('div')), h2 = d.appendChild(D.el('div'));
  const F = figure(h1, { label: 'Un cube tenu par six rubans attachés à une sphère fixe, le mur.', ratio: 0.98, hMax: 460, largeur: 460, min: [-1.35, -1.35, -1.6], max: [1.35, 1.35, 1.6], cible: [0, 0, 0], elev: 22, azim: 28, ombre: false });
  if (!F) return;
  tamiser(F);
  const P = T.cadre(h2, 1.25, [-1.35, 1.35, -1.5, 1.87], 'Facteur du spineur.', 220), info = T.infos(host, 'Angle : <b>000°</b>, le cube est revenu, les rubans non : le spineur vaut −1.'), ctl = T.commandes(host); T.etq(P, 'spineur', 0, 1.62, 'c', C.ocre);
  const X = v3(1, 0, 0), Z = v3(0, 0, 1), rubans = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map((q, n) => ruban(F.monde, v3(...q), n < 4 ? Z : X, n < 4 ? '#2F74AD' : '#A03A66', n < 4 ? '#9CC3E4' : '#E2A9C0'));
  const cube = new THREE.Mesh(new THREE.BoxGeometry(2 * HC, 2 * HC, 2 * HC), ['#F0B96A', '#F0B96A', '#F6D9A6', '#F6D9A6', '#FBEBCB', '#FBEBCB'].map(c => mat(c, { roughness: 0.6 }))); F.monde.add(cube);
  const ar = new Chemin(cube, '#7A5A22', 0.012, 12), co = (a, b, c) => v3(a * HC, b * HC, c * HC); ar.raz(); [-1, 1].forEach(a => [-1, 1].forEach(b => { ar.baton(co(a, b, -1), co(a, b, 1)); ar.baton(co(a, -1, b), co(a, 1, b)); ar.baton(co(-1, a, b), co(1, a, b)); })); ar.fin();
  const mur = new THREE.Mesh(new THREE.SphereGeometry(RM, 72, 48), verre('#C9D6E3', 0.03, 0.6)); mur.renderOrder = 5; F.monde.add(mur);
  function dessiner() {
    const t = th / 2; rubans.forEach(f => f(t)); cube.rotation.z = th;
    T.effacer(P); const c = P.ctx; c.strokeStyle = C.gris; c.lineWidth = 1.3; c.beginPath(); c.arc(P.px(0), P.py(0), P.px(1.05) - P.px(0), 0, TAU); c.stroke(); T.fleche(P, 0, 0, 1.05 * Math.cos(-th / 2), 1.05 * Math.sin(-th / 2), C.ocre, 4, 12);
    const a = 180 * th / Math.PI, m = a < 8 || a > 712 ? 'tout est comme au début' : Math.abs(a - 360) < 8 ? 'le cube est revenu, les rubans non : le spineur vaut −1' : a < 360 ? 'premier tour' : 'second tour';
    info.innerHTML = 'Angle : <b>' + nf(a, 0) + '°</b>, ' + m + '.';
  }
  const sl = D.slider(ctl, 'angle du cube', 0, 720, 1, 0, v => nf(v, 0) + '°', v => { th = v * Math.PI / 180; dessiner(); });
  T.animer(host, dt => { const av = th * 180 / Math.PI; let a = av; const pause = Math.abs(a - 360) < 1 || a < 1; if (pause && att < 1.1) { att += dt; return; } if (!pause) att = 0; a += dt * 75; if (a >= 720) { a = 0; att = 0; } if (a > 360 && av < 359.5) { a = 360; att = 0; } sl.set(Math.round(a * 10) / 10); th = a * Math.PI / 180; dessiner(); }, T.boutons(ctl)); dessiner(); T.suivre(P, dessiner);
}
T.poser({ 'tq-ceinture': Ceinture });
