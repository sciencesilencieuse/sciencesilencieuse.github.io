/* Facteur de Boltzmann (physique/phistat/boltzmann) : la figure en vraie 3D. Module chargé en dernier.
     bz-vitesses   chaque molécule d'azote est un point dont la position est sa vitesse ; on compte celles d'une coquille */
import { D, T, THREE, v3, mat, verre, figure, Chemin } from '../quantique/outils3d.js';

const P = window.PS, { C } = T, { nf } = D, { dire } = P, b = x => '<b>' + x + '</b>', ROSE = '#BE548A', BLEU = '#2B7CBE';
function Vitesses(host) {
  const N = 3000, U = 700, DV = 80, VM = 1800, m = 28.014 * P.u, F = figure(host, { label: 'Un nuage de points, très dense au centre. Une coquille sphérique met en évidence ceux qui ont la même vitesse.', ratio: 0.62, hMax: 380, largeur: 560, min: [-1.15, -1.15, -1.1], max: [1.15, 1.15, 1.1], cible: [0, 0, 0], elev: 16, azim: 38, ombre: false }); if (!F) return;
  const M = new THREE.InstancedMesh(new THREE.SphereGeometry(0.014, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' }), N), X = new Float32Array(3 * N), _m = new THREE.Matrix4(), _c = new THREE.Color(), bl = new THREE.Color(BLEU), ro = new THREE.Color('#D6336C'); M.frustumCulled = false; F.monde.add(M); for (let i = 0; i < 3 * N; i++) X[i] = T.gauss();
  const ax = new Chemin(F.monde, '#94A3B8', 0.006, 3); ax.raz();[[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((a, k) => { const p = v3(...a).multiplyScalar(1.5); ax.baton(p.clone().multiplyScalar(-1), p); F.etiquette('<span class="sym"><i>v<sub>' + 'xyz'[k] + '</sub></i></span>', C.doux, p.clone().multiplyScalar(1.07)); }); ax.fin();
  const boule = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 40), verre('#E58BB4', 0.03, 0.62)); boule.renderOrder = 5; F.monde.add(boule);
  const S = T.cadre(host, w => w < 480 ? 0.6 : 0.41, [-60, 1900, -0.13, 1.3], 'Nombre de molécules pour chaque vitesse : une courbe en cloche dissymétrique.', 600); T.etq(S, 'vitesse (m/s)', 1890, -0.075, 'e', C.doux);[0, 500, 1000].forEach(x => T.etq(S, x, x, -0.075, 'c', C.doux)); const eB = T.etq(S, 'facteur de Boltzmann', 0, 1, 's', C.bleu), eS = T.etq(S, 'taille de la coquille', 0, 0, 's', C.vert), eP = T.etq(S, 'nombre de molécules', 0, 0, 's', ROSE);
  let temp = 300, v = 420, n = 0; const H = new Float32Array(Math.ceil(VM / 60)), s = () => Math.sqrt(P.k * temp / m);
  const info = T.infos(host, 'À moins de 40 m/s de <b>0000 m/s</b>, on trouve <b>000 molécules</b> sur 3 000.<br>Vitesse la plus fréquente : <b>000 m/s</b>. Vitesse nulle : <b>personne</b>.'), ctl = T.commandes(host), gr = T.grille(ctl);
  function dessiner() {
    const a = s(), c = new Float32Array(H.length); n = 0; for (let i = 0; i < N; i++) { const x = X[3 * i] * a, y = X[3 * i + 1] * a, z = X[3 * i + 2] * a, w = Math.hypot(x, y, z), on = Math.abs(w - v) < DV / 2, e = on ? 1.7 : 1; if (on) n++; const k = Math.floor(w / 60); if (k < c.length) c[k]++; _m.makeScale(e, e, e); _m.setPosition(x / U, y / U, z / U); M.setMatrixAt(i, _m); M.setColorAt(i, _c.copy(on ? ro : bl)); } M.instanceMatrix.needsUpdate = M.instanceColor.needsUpdate = true; boule.scale.setScalar(Math.max(0.001, v / U)); for (let k = 0; k < c.length; k++) H[k] += (c[k] - H[k]) * 0.1;
    T.effacer(S); const f = x => Math.sqrt(2 / Math.PI) * x * x / (a * a * a) * Math.exp(-x * x / (2 * a * a)), s0 = Math.sqrt(P.k * 150 / m), ech = 1 / (0.587 / s0), g = x => Math.exp(-x * x / (2 * a * a)), pa = Math.SQRT2 * a;
    for (let k = 0; k < H.length; k++) { S.ctx.fillStyle = 'rgba(190,84,138,.25)'; const h = H[k] / N / 60 * ech; S.ctx.fillRect(S.px(60 * k) + 1, S.py(h), S.px(60) - S.px(0) - 2, S.py(0) - S.py(h)); }
    S.ctx.fillStyle = 'rgba(214,51,108,.45)'; S.ctx.fillRect(S.px(Math.max(0, v - DV / 2)), S.py(f(v) * ech), S.px(DV) - S.px(0), S.py(0) - S.py(f(v) * ech)); P.axe(S, 0, 1890, 0, 1.14);
    T.trace(S, g, 0, VM, 120, C.bleu, 1.8, [6, 4]); const vs = 1300; T.trace(S, x => x * x / vs / vs, 0, vs, 60, C.vert, 1.8, [6, 4]); T.trace(S, x => f(x) * ech, 0, VM, 160, ROSE, 2.8);
    const xb = a * 0.5; eB.pose(xb + 30, g(xb) + 0.05, 's'); eS.pose(vs - 20, 1.13, 'e'); const xp = pa * 1.75; eP.pose(xp + 45, f(xp) * ech + 0.07, 's');
    dire(info, 'À moins de 40 m/s de ' + b(nf(v, 0) + ' m/s') + ', on trouve ' + b(n + ' molécule' + (n > 1 ? 's' : '')) + ' sur 3 000.<br>Vitesse la plus fréquente : ' + b(nf(pa, 0) + ' m/s') + '. Vitesse nulle : ' + b('personne') + '.');
  }
  D.slider(gr, 'rayon de la coquille', 0, 1400, 20, v, x => x + ' m/s', x => { v = x; dessiner(); }); D.slider(gr, 'température', 150, 900, 10, temp, x => x + ' K', x => { temp = x; dessiner(); });
  const an = T.animer(host, dt => { const c = Math.exp(-1.1 * dt), q = Math.sqrt(1 - c * c); for (let i = 0; i < 3 * N; i++) X[i] = X[i] * c + q * T.gauss(); dessiner(); }, T.boutons(ctl));
  for (let k = 0; k < 40; k++) dessiner(); T.suivre(S, dessiner);
}
T.poser({ 'bz-vitesses': Vitesses });
