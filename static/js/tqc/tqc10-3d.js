/* TQC, partie 10, en vraie 3D : deux particules échangées et leur tresse (tq-tresse). Nécessite outils3d.js.
   Le plan est l'espace à l'instant présent ; il monte à chaque échange, et les deux fils restent derrière lui. */
import { D, T, THREE, v3, bille, figure, Chemin, tube, cercle } from './outils3d.js';

const { C } = T, { nf, TAU } = D, H = 2.5, R = 0.62;

function Tresse(host) {
  let eta = 1 / 3, cible = 0, a = 0, an; const d = T.duo(host);
  const F = figure(d[0], { label: 'Lignes d\'univers de deux particules qui s\'échangent dans un plan, le temps allant vers le haut.', ratio: 1.15, hMax: 370, largeur: 320, min: [-0.95, -0.95, -0.05], max: [0.95, 0.95, H + 0.15], cible: [0, 0, H / 2], elev: 20, azim: 0, ombre: false });
  if (!F) return;
  const P = T.cadre(d[1], 1.15, [-1.4, 1.4, -1.5, 1.72], 'Phase accumulée.', 300); T.etq(P, 'phase', 0, 1.55, 'c', C.doux);
  const info = T.infos(host, 'Échanges : <b>00</b>. Anyon : chaque échange tourne la phase de 000°.'), ctl = T.commandes(host);
  const co = [C.bleu, C.rose], fils = co.map(c => tube(F.monde, c, 0.05, 360)), B = co.map(c => bille(F.monde, 0.12, c, { roughness: 0.3 })), pied = co.map((c, k) => { const b = bille(F.monde, 0.05, c); b.position.set(k ? -R : R, 0, 0); return b; });
  const disque = (z, o) => { const g = new THREE.Group(), m = new THREE.Mesh(new THREE.CircleGeometry(0.95, 72), new THREE.MeshBasicMaterial({ color: '#BFD3E4', transparent: true, opacity: o, side: THREE.DoubleSide, depthWrite: false })); g.add(m); cercle(g, '#8FA9C0', 0.007).poser(f => v3(0.95 * Math.cos(f), 0.95 * Math.sin(f), 0)); g.position.z = z; F.monde.add(g); return g; };
  disque(0, 0.25); const plan = disque(0, 0.4); F.etiquette('maintenant', C.doux, () => v3(0, 0.95, plan.position.z), { dy: -14 });
  function dessiner() {
    const m = Math.abs(a) / Math.PI, s = a < 0 ? -1 : 1, z = m * H / Math.max(6, m), lieu = (k, w) => { const p = a * w + k * Math.PI; return [R * Math.cos(p), R * Math.sin(p), z * w]; };
    fils.forEach((f, k) => { f.voir(m > 0.004); if (m > 0.004) f.tracer(w => lieu(k, w)); }); B.forEach((b, k) => b.position.set(...lieu(k, 1))); plan.position.z = z; plan.visible = m > 0.004; pied.forEach(b => { b.visible = m > 0.1; });
    T.effacer(P); const g = P.ctx; g.strokeStyle = C.gris; g.lineWidth = 1.2; g.beginPath(); g.arc(P.px(0), P.py(0), Math.abs(P.px(1.1) - P.px(0)), 0, TAU); g.stroke();
    for (let i = 0; i <= Math.abs(Math.round(cible / Math.PI)); i++) { const f = eta * i * Math.PI * s; T.rond(P, 1.1 * Math.cos(f), 1.1 * Math.sin(f), 3.5, C.ocre); }
    const f = eta * a; T.fleche(P, 0, 0, 1.1 * Math.cos(f), 1.1 * Math.sin(f), C.ocre, 3.5, 12);
    info.innerHTML = 'Échanges : <b>' + Math.round(cible / Math.PI) + '</b>. ' + (Math.abs(eta - Math.round(eta)) < 1e-9 ? (Math.round(eta) % 2 ? 'Fermion : chaque échange change le signe.' : 'Boson : rien ne change jamais.') : 'Anyon : chaque échange tourne la phase de ' + nf(eta * 180, 0) + '°.');
  }
  T.choix(T.boutons(ctl), [[0, 'Boson'], [1, 'Fermion'], [1 / 3, 'Anyon 1/3'], [0.5, 'Anyon 1/2']], 1 / 3, v => { eta = v; dessiner(); });
  const b2 = T.boutons(ctl), va = () => { if (T.calme) { a = cible; dessiner(); } else an.marche(true); };
  D.bouton(b2, 'Échanger ↺', () => { if (cible < 9 * Math.PI) cible += Math.PI; va(); }); D.bouton(b2, 'Échanger ↻', () => { if (cible > -9 * Math.PI) cible -= Math.PI; va(); }); D.bouton(b2, 'Effacer', () => { a = cible = 0; dessiner(); });
  an = T.animer(host, dt => { const e = cible - a, v = 3.4 * dt; if (Math.abs(e) <= v) { a = cible; an.marche(false); } else a += e > 0 ? v : -v; dessiner(); }, null, false);
  a = cible = 3 * Math.PI; dessiner(); T.suivre(P, dessiner);
}
T.poser({ 'tq-tresse': Tresse });
