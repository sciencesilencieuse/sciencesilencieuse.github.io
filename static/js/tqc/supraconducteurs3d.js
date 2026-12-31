/* TQC, supraconducteurs, en vraie 3D : les deux pelures de Fermi et leur intersection (tq-pelure). Nécessite outils3d.js.
   Rayon de Fermi : 1. Pelures entre 1 et 1 + e, centrées en −P/2 et +P/2 sur l'axe x. Leur intersection est de révolution autour de x :
   à l'abscisse x, elle va du rayon² 1 − (|x| − P/2)² au rayon² (1 + e)² − (|x| + P/2)². */
import { D, T, fr, THREE, v3, verre, bille, figure, Fleche, Revolution } from './outils3d.js';

const { C } = T, { nf, TAU } = D, e = 0.09, E2 = (1 + e) * (1 + e);

function Pelure(host) {
  let P = 0, xm = 1 + e, part = 1, tps = 0;
  const F = figure(host, { label: 'Deux sphères de Fermi décalées, chacune avec sa pelure, et l\'intersection des deux pelures.', ratio: 0.7, hMax: 400, largeur: 520, min: [-1.3, -0.6, -0.98], max: [1.3, 0.6, 0.98], cible: [0, 0, 0], elev: 14, azim: 32, ombre: false });
  if (!F) return;
  const info = T.infos(host, fr('États accessibles à la paire : <b>00,0 %</b> de la pelure.')), ctl = T.commandes(host);
  const mers = [C.bleu, C.vert].map((c, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1 + e / 2, 72, 48), verre(c, 0.08, 0.6)); m.renderOrder = 4 + i; F.monde.add(m); return m; });
  const N = 90, anneau = new Revolution(F.monde, N, verre('#C2246F', 0.3, 0.95, { side: THREE.DoubleSide }), ['#fff', '#fff']); anneau.mesh.renderOrder = 7;       // sa surface extérieure
  const centres = [C.bleu, C.vert].map(c => bille(F.monde, 0.035, c)), fl = [C.bleu, C.vert].map(c => new Fleche(F.monde, c, 0.022)), el = [C.bleu, C.vert].map(c => bille(F.monde, 0.07, c, { roughness: 0.3 }));
  const dehors = x => Math.max(0, E2 - Math.pow(Math.abs(x) + P / 2, 2)), dedans = x => Math.max(0, 1 - Math.pow(Math.abs(x) - P / 2, 2));
  function calcul() {
    xm = Math.min(1 + e - P / 2, P > 1e-6 ? (E2 - 1) / (2 * P) : 9); anneau.poser(Array.from({ length: N }, (_, i) => { const x = xm * Math.sin(Math.PI * (i / (N - 1) - 0.5)); return [x, Math.sqrt(dehors(x))]; })); mers.forEach((m, i) => { m.position.x = (i ? 1 : -1) * P / 2; centres[i].position.x = m.position.x; });
    let v = 0; const n = 2000; for (let i = 0; i < n; i++) { const x = xm * (i + 0.5) / n; v += Math.max(0, dehors(x) - dedans(x)) * xm / n; } part = Math.min(1, 1.5 * v / (Math.pow(1 + e, 3) - 1));
    info.innerHTML = fr('États accessibles à la paire : <b>' + nf(100 * part, part < 0.1 ? 1 : 0) + ' %</b> de la pelure.'); saut();
  }
  /* une paire au hasard : p dans l'intersection, −p y est aussi */
  function saut() {
    let x, w, k = 0; do { x = xm * (2 * Math.random() - 1); w = Math.max(0, dehors(x) - dedans(x)); } while (Math.random() * (E2 - 1) > w && k++ < 400);
    const r = Math.sqrt(dedans(x) + Math.random() * w), f = TAU * Math.random(), p = v3(x, r * Math.cos(f), r * Math.sin(f)); [1, -1].forEach((s, i) => { const q = p.clone().multiplyScalar(s); el[i].position.copy(q); fl[i].poser(centres[i].position, q); });
  }
  D.slider(ctl, 'impulsion totale (en <span class="sym"><i>p</i><sub>F</sub></span>)', 0, 0.8, 0.01, 0, v => nf(v, 2), v => { P = v; calcul(); });
  calcul(); T.animer(host, dt => { tps += dt; if (tps > 0.6) { tps = 0; saut(); } }, T.boutons(ctl));
}
T.poser({ 'tq-pelure': Pelure });
