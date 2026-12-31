/* La calcite vue à l'échelle de ses ions, en vraie 3D.
   Conteneur :  <div class="po-ions"></div>
   Module à charger en dernier, après dynsys.js et optique/commun.js. Nécessite outils3d.js.
   Structure réelle (groupe R-3c, a = 4,990 Å, c = 17,061 Å, oxygène en x = 0,2568). Le bloc dessiné est le rhomboèdre de
   clivage : du sel de cuisine (calcium aux sommets et au centre des faces, carbonate au milieu des arêtes et au centre)
   écrasé selon une grande diagonale, qui est l'axe optique. Ses arêtes font 6,43 Å et ses faces ont un angle de 101,9°.
   L'axe reste vertical à l'écran : la polarisation extraordinaire est donc toujours verticale, l'ordinaire horizontale. */
import { D, O, THREE, v3, mat, figure, Fleche, Tirets, Chemin, regard, aller, cadrage, plat } from './outils3d.js';

const el = D.el, nf = D.nf, TAU = D.TAU, RAD = O.RAD, BL = O.BL, MA = O.MA, AX = '#0E7490';
const NO = 1.658, NE = 1.486, FACE = 44.6;
const RL = 5.762, HL = 2.8435, CO = 1.2814, HAUT = 1.5 * HL;       // en Å : rayon latéral et hauteur d'une arête, liaison C–O, demi-diagonale

/* ------------------------------------------------ les ions */
const ca = [], co3 = [], aretes = [], plans = [];
function noeud(i, j, k) {               // coordonnées en demi-arêtes, origine au centre du bloc
  let x = 0, y = 0; [i, j, k].forEach((n, q) => { x += n / 2 * RL * Math.cos((90 + 120 * q) * RAD); y += n / 2 * RL * Math.sin((90 + 120 * q) * RAD); });
  return v3(x, y, (i + j + k) / 2 * HL - HAUT);
}
for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) {
  const p = noeud(i, j, k), s = i + j + k;
  if (s % 2 === 0) ca.push(p);
  else {                                // d'une couche à la suivante, les triangles pointent à l'opposé
    const o = []; for (let q = 0; q < 3; q++) { const t = (180 * (s - 1) / 2 + 120 * q) * RAD; o.push(v3(p.x + CO * Math.cos(t), p.y + CO * Math.sin(t), p.z)); }
    co3.push({ c: p, o, s });
  }
}
[0, 2].forEach(u => [0, 2].forEach(v => aretes.push([noeud(0, u, v), noeud(2, u, v)], [noeud(u, 0, v), noeud(u, 2, v)], [noeud(u, v, 0), noeud(u, v, 2)])));
[1, 3, 5].forEach(s => plans.push(co3.filter(m => m.s === s && Math.hypot(m.c.x, m.c.y) > 0.1).map(m => m.c).sort((a, b) => Math.atan2(a.y, a.x) - Math.atan2(b.y, b.x))));   // le plan de chaque couche, limité au bloc
const indice = t => { const c = Math.cos(t * RAD), s = Math.sin(t * RAD); return 1 / Math.sqrt(c * c / (NO * NO) + s * s / (NE * NE)); };

O.figure('po-ions', host => {
  const etroit = (host.clientWidth || 600) < 480, duo = el('div', 'dyn-duo'), h1 = el('div'), h2 = el('div'); duo.style.alignItems = 'center'; duo.style.flexWrap = etroit ? 'wrap' : 'nowrap'; h1.style.flex = etroit ? '1 1 100%' : '3.6 1 0'; h2.style.flex = etroit ? '1 1 100%' : '1 1 0'; duo.appendChild(h1); duo.appendChild(h2); host.appendChild(duo);
  const R = 6.2, cible = [0, 0, 0];
  const F = figure(h1, { label: 'Un bloc de calcite à l\'échelle des atomes : des ions calcium sphériques et des ions carbonate plats, triangulaires, tous perpendiculaires à l\'axe optique. On le fait tourner.', ratio: etroit ? 0.98 : 0.86, hMax: 470, min: [-R, -R, -R], max: [R, R, R], cible, elev: 12, azim: -168, ombre: false });
  if (!F) return;
  const bord = (p, r) => p.clone().setLength(p.length() + r).toArray(); cadrage(F, host, cible, [].concat(ca.filter(p => p.length() > 1).map(p => bord(p, 0.95)), ...co3.map(m => m.o.filter(p => p.length() > 2).map(p => bord(p, 0.6)))), 1.42, 0.97);
  const S = D.scene(h2, etroit ? 0.4 : 1.7, null, [0, 1, 0, 1]), E = O.etiquettes(S), M = F.monde, P = { t: 78 };
  S.cv.setAttribute('role', 'img'); S.cv.setAttribute('aria-label', 'Les deux polarisations possibles d\'un rayon qui vient vers nous, et leurs indices.');

  /* ------------------------------------------------ le bloc */
  const boules = (P3, r, c, o) => { const m = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 40, 28), mat(c, Object.assign({ roughness: 0.28 }, o)), P3.length), m4 = new THREE.Matrix4(); P3.forEach((p, k) => m.setMatrixAt(k, m4.makeTranslation(p.x, p.y, p.z))); m.frustumCulled = false; M.add(m); };
  boules(ca, 0.8, '#8FA9C0'); boules([].concat(...co3.map(m => m.o)), 0.47, '#D0462F'); boules(co3.map(m => m.c), 0.31, '#27313D');
  const liens = new Chemin(M, '#8C3A2B', 0.1, 60); liens.raz(); co3.forEach(m => m.o.forEach(q => liens.baton(m.c, q))); liens.fin();
  const facette = (L, m) => { const g = new THREE.BufferGeometry().setFromPoints(L), ix = []; for (let k = 1; k < L.length - 1; k++) ix.push(0, k, k + 1); g.setIndex(ix); g.computeVertexNormals(); const f = new THREE.Mesh(g, m); M.add(f); return f; };
  co3.forEach(m => facette(m.o, plat('#D9533C', 0.4)));
  const tirets = new Tirets(M, '#7FB3C0', 0.028, 0.5); tirets.poser([].concat(...plans.map(q => q.map((p, k) => [p, q[(k + 1) % q.length]])))); plans.forEach(q => { facette(q, plat('#0E7490', 0.09)).renderOrder = 3; });
  const ar = new Chemin(M, '#4E9AAB', 0.04, 12); ar.raz(); aretes.forEach(a => ar.baton(a[0], a[1])); ar.fin();
  const B = 6.5; new Fleche(M, AX, 0.075).poser(v3(0, 0, 0), v3(0, 0, B)); new Fleche(M, AX, 0.075).poser(v3(0, 0, 0), v3(0, 0, -B));
  const eA = F.etiquette('axe optique', AX, v3(0, 0, B - 0.4), { dx: 52 });

  const coin = el('span', 'sch-l dyn-etq'); coin.style.cssText += 'left:2px;top:4px;transform:none;line-height:1.25;color:' + AX; F.zone.appendChild(coin);      // quand la pointe se perd parmi les ions

  /* ------------------------------------------------ la croix des deux champs possibles, pour la lumière qui vient vers nous */
  function croix() {
    const c = S.ctx, W = S.W, H = S.H; if (!W) return; c.clearRect(0, 0, W, H);
    const gx = W * 0.5, gy = etroit ? H * 0.55 : H * 0.54, G = etroit ? W * 0.115 : Math.min(W * 0.4, 62), n = indice(P.t), v = G * (1 - 0.6 * (NO - n) / (NO - NE));
    c.fillStyle = 'rgba(184,104,10,.10)'; c.strokeStyle = 'rgba(184,104,10,.55)'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(gx, gy, G, v, 0, 0, TAU); c.fill(); c.stroke();
    O.double(c, gx, gy, G, 0, BL, 2.6, 9); O.double(c, gx, gy, 0, v, MA, 2.6, 9);
    if (etroit) {
      E.pose('gv', gx, gy - G - 5, 'indice ' + nf(n, 3), MA, { ay: 1, t: '0.85em' }); E.pose('gh', gx + G + 8, gy, 'indice ' + nf(NO, 3), BL, { ax: 0, t: '0.85em' });
      E.pose('g', gx - G - 10, gy, 'pour un rayon<br>qui vient vers nous', '#475569', { ax: 1, t: '0.8em' }).style.textAlign = 'right';
    } else {
      E.pose('gv', gx, gy - G - 8, 'indice ' + nf(n, 3), MA, { ay: 1, t: '0.85em' }); E.pose('gh', gx, gy + G + 8, 'indice ' + nf(NO, 3), BL, { ay: 0, t: '0.85em' });
      E.pose('g', gx, gy - G - 42, 'pour un rayon<br>qui vient vers nous', '#475569', { ay: 1, t: '0.8em' }).style.textAlign = 'center';
    }
  }
  function dire() {
    const n = '<b>' + nf(indice(P.t), 3) + '</b>';
    info.innerHTML = P.t < 1.5 ? 'Les ions sont vus <b>de face</b>. Leur forme se répète tous les 120°&nbsp;: aucune direction du champ n\'est privilégiée, et il n\'y a qu\'un indice, 1,658.'
      : P.t > 88.5 ? 'Les ions sont vus <b>par la tranche</b>. Un champ horizontal est dans leur plan, un champ vertical lui est perpendiculaire&nbsp;: l\'écart des indices est maximal.'
        : Math.abs(P.t - FACE) < 1 ? 'Le rayon arrive droit sur une face du losange, et les ions sont vus <b>en biais</b>&nbsp;: c\'est le cristal posé sur la page. Les indices sont 1,658 et ' + n + '.'
          : 'Le rayon fait ' + Math.round(P.t) + '° avec l\'axe optique. Les indices sont 1,658 et ' + n + '.';
  }
  const leg = el('p', 'dyn-cap po-legende', [['#8FA9C0', 'calcium Ca<sup>2+</sup>'], ['#27313D', 'carbone'], ['#D0462F', 'oxygène']].map(q => '<span style="white-space:nowrap;margin:0 .6em"><span style="display:inline-block;width:.75em;height:.75em;border-radius:50%;background:' + q[0] + ';margin-right:.35em;vertical-align:-.05em"></span>' + q[1] + '</span>').join(' '));
  leg.style.cssText = 'text-align:center;font-size:0.88em;margin:0.2em 0 0.5em'; host.appendChild(leg);
  const g = O.grille(host), info = el('p', 'fig-val dyn-info');
  const viser = (t, a) => F.vue(90 - Math.max(t, 0.4), a);                  // le regard fait l'angle t avec l'axe optique
  const st = D.slider(g, 'angle entre le rayon et l\'axe optique', 0, 90, 1, P.t, v => Math.round(v) + '°', v => { F.vol = (F.vol || 0) + 1; vues.set(''); viser(v, regard(F, cible)[1]); suivre(); });
  st.inp.parentNode.style.cssText = 'grid-column:1/-1;justify-self:center;width:min(100%,24rem)';
  const CIBLES = { cote: [90, -168], axe: [0, -180], face: [FACE, -180] };
  const vues = O.choix(g.parentNode, [['cote', 'De côté'], ['axe', 'Dans l\'axe'], ['face', 'Droit sur une face']], '', v => aller(F, cible, 90 - Math.max(CIBLES[v][0], 0.4), CIBLES[v][1]));
  host.appendChild(info);
  function suivre(force) {              // l'angle affiché suit la caméra, que l'on tourne la scène ou le curseur
    let t = 90 - Math.abs(regard(F, cible)[0]); if (t < 0.6) t = 0; if (!force && Math.abs(t - P.t) < 0.05) return;
    P.t = t; if (document.activeElement !== st.inp || Math.abs(t - st.inp.value) > 1) st.set(Math.round(t)); eA.voir = t > 62; coin.innerHTML = t > 62 ? '' : (t > 20 ? '↕' : '⊙') + ' axe<br>optique'; dire(); croix();
  }
  F.S.renderer.domElement.addEventListener('pointerdown', () => vues.set(''));
  D.reserver(info, ['Le rayon arrive droit sur une face du losange, et les ions sont vus <b>en biais</b>&nbsp;: c\'est le cristal posé sur la page. Les indices sont 1,658 et 1,566.', 'Les ions sont vus <b>par la tranche</b>. Un champ horizontal est dans leur plan, un champ vertical lui est perpendiculaire&nbsp;: l\'écart des indices est maximal.']);
  D.observer(h2, () => { if (S.mesurer()) croix(); });
  D.enregistrer({ surveille: host, visible: true, anime: true, pas() { suivre(); } }); suivre(true); D.lancer();
});
