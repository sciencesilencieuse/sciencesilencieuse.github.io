/* Relativité restreinte, le champ magnétique : les deux figures en vraie 3D.
   cm-charge (l'oursin qui s'aplatit), cm-direction (la force à un quart de tour de la vitesse)
   Module à charger en dernier, après outils.js, relatge/outils.js (window.RG) et champ-magnetique.js.
   La scène, les tubes et les flèches viennent de relatge/espace.js. Repère : x vers la droite, y vers le fond, z vers le haut. */
import { THREE } from '../scene3d.js?manip=2';
import '../relatge/espace.js';

const T = window.TQC, D = window.Dyn, R = window.Rel, G = window.RG;
const insec = h => h.replace(/ ([:;?!])/g, '\u00a0$1'), dire = (p, h) => { p.innerHTML = insec(h); };      // pas de « : » en début de ligne
const C = T.C, nf = D.nf, TAU = D.TAU, POS = '#B3261E', b = x => '<b>' + x + '</b>', mod = (x, m) => ((x % m) + m) % m;

/* charge positive : une boule, et un signe + qui nous fait toujours face */
function positive(S, r) {
  const boule = S.bille(r, POS), c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 64; g.fillStyle = '#fff'; g.fillRect(26, 10, 12, 44); g.fillRect(10, 26, 44, 12);
  const plus = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false })); plus.scale.setScalar(1.25 * r); plus.renderOrder = 5; boule.objet.add(plus); return boule;
}
/* étiquette que l'on peut cacher */
function etiquette(S, html, couleur, point, dx, dy) { S.etq(html, couleur, point, dx, dy); const e = S.zone.lastElementChild; return { voir(v) { if (e && e.tagName === 'SPAN') e.style.visibility = v ? '' : 'hidden'; } }; }

/* ---------- le champ d'une charge en mouvement : dans le sens du mouvement, l'oursin est raccourci de gamma ---------- */
function Charge(host) {
  let v = 0.8, x = 0; const N = 120, L = 2.05, S = G.E.scene(host, { label: 'Lignes de champ d\'une charge, dans toutes les directions : elles se resserrent autour du plan perpendiculaire au mouvement.', w: 540, ratio: 0.7, min: [-2.3, -1.9, -2.2], max: [2.3, 1.9, 2.05], az: -1.28, ha: 0.2, zoom: 1.3 });
  const info = T.infos(host, insec('Sur les côtés, le champ est multiplié par <b>0,00</b>. Devant et derrière, par <b>0,00</b>.')), ctl = T.commandes(host), dirs = [], h = 0.17;
  for (let k = 0; k < N; k++) { const z = 1 - 2 * (k + 0.5) / N, q = Math.sqrt(1 - z * z), f = k * Math.PI * (3 - Math.sqrt(5)); dirs.push([z, q * Math.cos(f), q * Math.sin(f)]); }      // directions régulièrement réparties
  const m = new THREE.MeshStandardMaterial({ color: '#D08A2E', roughness: 0.55, envMapIntensity: 0.62 }), tige = new THREE.CylinderGeometry(0.013, 0.013, L - h - 0.2, 8), pointe = new THREE.ConeGeometry(0.042, h, 12); tige.translate(0, 0.2 + (L - h - 0.2) / 2, 0); pointe.translate(0, L - h / 2, 0);
  const lignes = [tige, pointe].map(g => { const i = new THREE.InstancedMesh(g, m, N); i.frustumCulled = false; S.monde.add(i); return i; });
  const galette = new THREE.Mesh(new THREE.CircleGeometry(L, 72), new THREE.MeshBasicMaterial({ color: '#E0A21B', transparent: true, side: THREE.DoubleSide, depthWrite: false })); galette.rotation.y = Math.PI / 2; S.monde.add(galette);
  S.tube('#CBD5E1', 0.012, 1).tracer(w => [-3.4 + 6.8 * w, 0, -2.1]); const bornes = []; for (let k = 0; k < 7; k++) bornes.push(S.bille(0.07, '#94A3B8'));
  positive(S, 0.17); const fv = S.fleche(C.encre, 0.045), ev = etiquette(S, 'vitesse', C.encre, () => [0.4 + 1.7 * v, 0, 0], 0, 17);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), O = new THREE.Vector3(), U = new THREE.Vector3(1, 1, 1), d = new THREE.Vector3();
  function regler() {
    const g = R.gam(v); dirs.forEach((p, k) => { d.set(p[0] / g, p[1], p[2]).normalize(); M.compose(O, Q.setFromUnitVectors(Y, d), U); lignes.forEach(i => i.setMatrixAt(k, M)); }); lignes.forEach(i => { i.instanceMatrix.needsUpdate = true; });
    galette.material.opacity = 0.3 * (1 - 1 / g); fv.voir(v > 0.03); ev.voir(v > 0.03); if (v > 0.03) fv.poser([0.2, 0, 0], [1, 0, 0], 0.2 + 1.7 * v);
    dire(info, 'Sur les côtés, le champ est multiplié par ' + b(nf(g, 2)) + '. Devant et derrière, par ' + b(nf(1 - v * v, 2)) + '.');
  }
  function defiler() { bornes.forEach((q, k) => q.poser([mod(k - x, 7) - 3.5, 0, -2.1])); }
  D.slider(ctl, 'vitesse de la charge', 0, 0.97, 0.01, v, R.txt, y => { v = y; regler(); });
  T.animer(host, dt => { x += 1.5 * v * dt; defiler(); }, T.boutons(ctl)); regler(); defiler();
}

/* ---------- la force tourne avec la vitesse : F = q v ∧ B, avec B vers le fond à l'endroit de la charge ---------- */
function Direction(host) {
  let a = 0, e = 0; const Z0 = -1.75, w = 1.15, S = G.E.scene(host, { label: 'Une charge sous un fil parcouru par un courant. Le champ magnétique tourne autour du fil ; la force est à un quart de tour de la vitesse et du champ.', w: 540, ratio: 0.76, min: [-2.6, -1.8, -2.9], max: [2.6, 1.8, 1.75], az: -1.0, ha: 0.32, zoom: 1.34 });
  const info = T.infos(host, insec('La vitesse suit en partie le champ, et cette part ne compte pas : la force est réduite à <b>00 %</b>.')), ctl = T.commandes(host), VIOLET = '#8E74C4';
  S.barre([-3.3, 0, 0], [3.3, 0, 0], 0.15, '#C98A5A'); S.fleche(C.ocre, 0.045).poser([-0.75, 0, 0.42], [1, 0, 0], 1.5); S.etq('courant', C.ocre, [0, 0, 0.42], 0, -16);
  const cercle = (x, r, t) => [x, r * Math.sin(t), -r * Math.cos(t)];                 // t = 0 sous le fil, où le champ va vers le fond
  [[-2.1, 0.8], [-2.1, 1.75], [0, 0.8], [0, 1.75], [2.1, 0.8], [2.1, 1.75]].forEach(q => {
    S.tube(VIOLET, 0.014, 72, q[0] ? 0.55 : 1).tracer(k => cercle(q[0], q[1], TAU * k)); [0.25, 0.5, 0.75, 1].forEach(k => { if (q[0] || q[1] < 1 || k < 1) { const t = TAU * k; S.fleche(VIOLET, 0.03, q[0] ? 0.55 : 1).poser(cercle(q[0], q[1], t - 0.13 / q[1]), [0, Math.cos(t), Math.sin(t)], 0.26); } });
  });
  S.tube('#94A3B8', 0.01, 72, 0.7).tracer(k => [w * Math.cos(TAU * k), 0, Z0 + w * Math.sin(TAU * k)]);
  positive(S, 0.16); S.monde.children[S.monde.children.length - 1].position.z = Z0;
  const fb = S.fleche(C.violet, 0.045).poser([0, 0, Z0], [0, 1, 0], 1.15), fv = S.fleche(C.encre, 0.05), ff = S.fleche(C.vert, 0.055), coin = S.tube(C.doux, 0.012, 2), bout = (d, l) => [d[0] * l, d[1] * l, Z0 + d[2] * l];
  let dv = [1, 0, 0], df = [0, 0, 1], F = 1;
  const loupe = () => Math.max(1, 500 / (S.zone.clientWidth || 500));      // écart des étiquettes, plus grand quand la scène est petite
  const loin = () => dv[1] > 0.7 ? -0.42 : 0;                          // vitesse et champ confondus : l'étiquette passe dessous
  S.etq('champ', C.violet, [0, 1.15, Z0], 24, -10); S.etq('vitesse', C.encre, () => { const p = bout(dv, w + 0.3 * loupe()); p[2] += loin(); return p; }); const ef = etiquette(S, 'force', C.vert, () => bout(df, w * F + 0.24 * loupe()));
  function dessiner() {
    F = Math.cos(e); if (F < 1e-6) F = 0; dv = [F * Math.cos(a), Math.sin(e), F * Math.sin(a)]; df = [-Math.sin(a), 0, Math.cos(a)];
    fv.poser([0, 0, Z0], dv, w); const la = F > 0.12; ff.voir(la); ef.voir(la); if (la) ff.poser([0, 0, Z0], df, w * F);
    const q = 0.24; coin.voir(F > 0.35); if (F > 0.35) coin.tracer(k => k < 0.25 ? bout(dv, q) : k > 0.75 ? bout(df, q) : [q * (dv[0] + df[0]), q * dv[1], Z0 + q * (dv[2] + df[2])]);
    const n = mod(Math.round(a * 8 / TAU), 8), biais = 'La charge avance en biais : la force reste à un quart de tour de sa vitesse.';
    dire(info, F < 0.02 ? 'La charge avance le long du champ : elle ne ressent ' + b('aucune force') + '.' : F < 0.985 ? 'La vitesse suit en partie le champ, et cette part ne compte pas : la force est réduite à ' + b(nf(100 * F, 0) + ' %') + '.' : ['La charge suit le courant : elle est ' + b('attirée') + ' par le fil.', biais, 'La charge s\'approche du fil : la force la pousse ' + b('vers la gauche, le long du fil') + '.', biais, 'La charge remonte le courant : elle est ' + b('repoussée') + ' par le fil.', biais, 'La charge s\'éloigne du fil : la force la pousse ' + b('vers la droite, le long du fil') + '.', biais][n]);
  }
  const bs = T.boutons(ctl), gr = T.grille(ctl);
  const sa = D.slider(gr, 'direction de la vitesse', 0, 360, 1, 0, x => nf(x, 0) + '°', x => { a = x * TAU / 360; dessiner(); }), se = D.slider(gr, 'inclinaison vers le champ', -90, 90, 1, 0, x => (x < 0 ? '−' : '') + nf(Math.abs(x), 0) + '°', x => { e = x * TAU / 360; dessiner(); });
  [['Le long du fil', 0, 0], ['Vers le fil', 90, 0], ['Le long du champ', 0, 90]].forEach(q => D.bouton(bs, q[0], () => { sa.set(q[1]); se.set(q[2]); a = q[1] * TAU / 360; e = q[2] * TAU / 360; dessiner(); }));
  dessiner();
}

G.en3d({ 'cm-charge': Charge, 'cm-direction': Direction });
