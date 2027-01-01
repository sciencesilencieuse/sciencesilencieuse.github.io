/* Température, chaleur, pression (physique/phistat/phistat) : les figures en vraie 3D. Module chargé en dernier.
     ps-modes     ce que savent faire un atome, une molécule, un solide ; un réservoir d'énergie par mouvement
     ps-sixieme   une boîte de billes qui filent dans six directions : combien heurtent le mur pendant dt ? */
import { D, T, THREE, v3, mat, verre, bille, figure, Fleche, Chemin } from '../quantique/outils3d.js';

const P = window.PS, { C } = T, { nf, TAU, clamp } = D, { dire } = P, b = x => '<b>' + x + '</b>';
const R = 8.314, AV = C.bleu, TO = C.vert, VI = C.ocre, PO = '#BE548A';

/* ================================================================ LES RÉSERVOIRS */
const CORPS = {
  atome: { nom: 'hélium', vases: [['avancer', AV], ['', AV], ['', AV]], modes: [['Il avance selon <i>x</i>', [0]], ['Il avance selon <i>y</i>', [1]], ['Il avance selon <i>z</i>', [2]]] },
  molecule: { nom: 'air', vases: [['avancer', AV], ['', AV], ['', AV], ['tourner', TO], ['', TO]], modes: [['Elle avance selon <i>x</i>', [0]], ['Elle avance selon <i>y</i>', [1]], ['Elle avance selon <i>z</i>', [2]], ['Elle tourne autour d\'un axe', [3]], ['Elle tourne autour d\'un second axe', [4]]] },
  chaude: { nom: 'air brûlant', vases: [['avancer', AV], ['', AV], ['', AV], ['tourner', TO], ['', TO], ['vibrer', VI], ['', PO]], modes: [['Elle avance selon <i>x</i>', [0]], ['Elle avance selon <i>y</i>', [1]], ['Elle avance selon <i>z</i>', [2]], ['Elle tourne autour d\'un axe', [3]], ['Elle tourne autour d\'un second axe', [4]], ['Elle vibre : vitesse, puis ressort tendu', [5, 6]]] },
  solide: { nom: 'cuivre', vases: [['bouger', VI], ['', VI], ['', VI], ['tendre', PO], ['', PO], ['', PO]], modes: [['Les atomes vibrent selon <i>x</i>', [0, 3]], ['Les atomes vibrent selon <i>y</i>', [1, 4]], ['Les atomes vibrent selon <i>z</i>', [2, 5]]] }
};
function Modes(host) {
  const F = figure(host, { label: 'Un atome, une molécule en haltère ou un cristal dont on voit un à un les mouvements possibles.', ratio: 0.44, hMax: 280, largeur: 560, min: [-1.35, -1, -0.95], max: [1.35, 1, 0.95], cible: [0, 0, 0], elev: 16, azim: 22, ombre: false }); if (!F) return;
  let quoi = 'atome', t = 0, E = 1, niv = 0;
  const gA = new THREE.Group(), gM = new THREE.Group(), gS = new THREE.Group(); F.monde.add(gA, gM, gS);
  const seul = bille(gA, 0.3, '#2B7CBE', { roughness: 0.3 }), fl = [0, 1, 2].map(() => new Fleche(F.monde, '#475569', 0.018));
  const m1 = bille(gM, 0.3, '#2B7CBE', { roughness: 0.3 }), m2 = bille(gM, 0.3, '#2B7CBE', { roughness: 0.3 }), tige = new Chemin(gM, '#94A3B8', 0.05, 1), res = new Chemin(gM, '#BE548A', 0.022, 90);
  const S = [], sp = 0.78; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let k = -1; k < 2; k++) S.push({ p: v3(i, j, k).multiplyScalar(sp), f: TAU * ((i * 7 + j * 3 + k * 5 + 20) % 9) / 9, m: bille(gS, 0.155, '#C77A3A', { roughness: 0.3, metalness: 0.35 }) });
  const liens = new Chemin(gS, '#A9B5C2', 0.02, 60), paires = []; S.forEach((a, i) => S.forEach((c, j) => { if (j > i && Math.abs(a.p.distanceTo(c.p) - sp) < 0.01) paires.push([a, c]); }));
  const V = T.cadre(host, w => w < 480 ? 0.56 : 0.36, [0, 10, -0.42, 1.3], 'Des vases reliés par le bas, un par mouvement. Le niveau commun est la température.', 560), noms = []; for (let k = 0; k < 7; k++) noms.push(T.etq(V, '', 0, 0, 'c', C.encre)); const eT = T.etq(V, '', 0, 0, 's', '#D2452F');
  const info = T.infos(host, 'Elle vibre : vitesse, puis ressort tendu. <b>Sept réservoirs à remplir.</b><br>Avec 3,0 kJ par mole, la température monte de <b>000 degrés</b>.'), ctl = T.commandes(host), bs = T.boutons(ctl);
  const LETTRES = { 3: 'Trois', 5: 'Cinq', 6: 'Six', 7: 'Sept' };
  function dessiner() {
    const o = CORPS[quoi], n = o.vases.length, per = 2.4, im = Math.floor(t / per) % o.modes.length, u = (t % per) / per, env = Math.sin(Math.PI * u), s = Math.sin(TAU * 1.5 * u) * Math.min(1, 3 * env), mode = o.modes[im];
    gA.visible = quoi === 'atome'; gM.visible = quoi === 'molecule' || quoi === 'chaude'; gS.visible = quoi === 'solide';
    const ax = [v3(1, 0, 0), v3(0, 1, 0), v3(0, 0, 1)], av = quoi !== 'solide' && im < 3, d = av ? ax[im].clone().multiplyScalar(0.75 * s) : v3(0, 0, 0);
    fl.forEach((f, k) => { const a = ax[k].clone().multiplyScalar(1.1); f.g.visible = av && k === im; if (f.g.visible) f.poser(a.clone().multiplyScalar(-1), a); });
    seul.position.copy(d); gM.position.copy(d); gM.rotation.set(0, 0, 0);
    if (gM.visible) { const vib = im === 5 ? 0.2 * Math.sin(TAU * 3 * u) : 0, l = 0.5 + vib, a = TAU * (u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u)); if (im === 3) gM.rotation.z = a; if (im === 4) gM.rotation.y = a; m1.position.set(-l, 0, 0); m2.position.set(l, 0, 0); if (quoi === 'chaude') { const q = []; for (let k = 0; k <= 84; k++) q.push(v3(-l + 2 * l * k / 84, 0.09 * Math.cos(TAU * 6 * k / 84), 0.09 * Math.sin(TAU * 6 * k / 84))); res.poser(q); tige.voir(false); res.voir(true); } else { tige.poser([m1.position, m2.position]); tige.voir(true); res.voir(false); } }
    if (gS.visible) { S.forEach(a => a.m.position.copy(a.p).addScaledVector(ax[im], 0.13 * Math.min(1, 3 * env) * Math.sin(TAU * 2.5 * u + a.f))); liens.raz(); paires.forEach(q => liens.baton(q[0].m.position, q[1].m.position)); liens.fin(); }
    const dT = 1000 * E / (n * R / 2), y = dT / 270; niv += (y - niv) * 0.12; const x0 = 5 - n * 0.58, g = V.ctx; T.effacer(V);
    const X = k => x0 + k * 1.16 + 0.17, la = 0.82; g.lineJoin = 'round';
    o.vases.forEach((q, k) => { const on = mode[1].includes(k); g.fillStyle = q[1]; g.globalAlpha = on ? 1 : 0.45; g.fillRect(V.px(X(k)), V.py(niv), V.px(la) - V.px(0), V.py(-0.16) - V.py(niv)); }); g.globalAlpha = 0.45; g.fillStyle = C.doux; g.fillRect(V.px(X(0)), V.py(-0.08), V.px(X(n - 1) + la) - V.px(X(0)), V.py(-0.16) - V.py(-0.08)); g.globalAlpha = 1;
    g.strokeStyle = '#7C93A8'; g.lineWidth = 2; g.beginPath(); g.moveTo(V.px(X(0)), V.py(1.05)); g.lineTo(V.px(X(0)), V.py(-0.16)); g.lineTo(V.px(X(n - 1) + la), V.py(-0.16)); g.lineTo(V.px(X(n - 1) + la), V.py(1.05)); g.stroke(); for (let k = 0; k < n - 1; k++) { g.beginPath(); g.moveTo(V.px(X(k) + la), V.py(1.05)); g.lineTo(V.px(X(k) + la), V.py(-0.07)); g.lineTo(V.px(X(k + 1)), V.py(-0.07)); g.lineTo(V.px(X(k + 1)), V.py(1.05)); g.stroke(); }
    T.trait(V, x0 - 0.3, niv, X(n - 1) + la + 0.25, niv, '#D2452F', 1.4, [5, 4]); eT.texte('+' + nf(dT, 0) + '°'); eT.pose(Math.min(X(n - 1) + la + 0.3, 9.1), niv, 's');
    noms.forEach((e, k) => { const q = o.vases[k]; e.voir(!!(q && q[0])); if (q && q[0]) { let f = k; while (f + 1 < n && !o.vases[f + 1][0]) f++; e.texte(q[0]); e.e.style.color = q[1]; e.pose((X(k) + X(f) + la) / 2, -0.31, 'c'); } });
    dire(info, mode[0] + '. ' + b(LETTRES[n] + ' réservoirs à remplir.') + '<br>Avec ' + nf(E, 1) + ' kJ par mole, la température monte de ' + b(nf(dT, 0) + ' degrés') + '.');
  }
  T.choix(bs, [['atome', 'Un atome'], ['molecule', 'Une molécule'], ['chaude', 'La même, brûlante'], ['solide', 'Un solide']], quoi, q => { quoi = q; t = 0; dessiner(); });
  D.slider(ctl, 'énergie apportée', 0.2, 3, 0.1, E, v => nf(v, 1) + ' kJ/mol', v => { E = v; dessiner(); });
  const an = T.animer(host, dt => { t += dt; dessiner(); }, T.boutons(ctl)); if (!an.anime) t = 0.5; dessiner(); niv = 1000 * E / (1.5 * R) / 270; dessiner(); T.suivre(V, dessiner);
}

/* ================================================================ LE SIXIÈME DES BILLES */
function Sixieme(host) {
  const F = figure(host, { label: 'Une boîte pleine de billes. Une tranche contre le mur rouge est mise en évidence, avec les billes qui vont le heurter.', ratio: 0.6, hMax: 400, largeur: 600, min: [-1.25, -1.1, -1.1], max: [1.25, 1.1, 1.1], cible: [0, 0, 0], elev: 17, azim: 30, ombre: false }); if (!F) return;
  const N = 360, B = [], DIR = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], M = new THREE.InstancedMesh(new THREE.SphereGeometry(0.036, 14, 10), mat('#ffffff', { roughness: 0.4 }), N), _m = new THREE.Matrix4(), _c = new THREE.Color(), r = () => 1.94 * Math.random() - 0.97;
  M.frustumCulled = false; F.monde.add(M); for (let k = 0; k < N; k++) B.push({ p: [r(), r(), r()], d: DIR[k % 6].slice(), e: 0 });
  const ar = new Chemin(F.monde, '#7C93A8', 0.009, 12), co = [-1, 1]; ar.raz(); for (const a of co) for (const c of co) { ar.baton(v3(-1, a, c), v3(1, a, c)); ar.baton(v3(a, -1, c), v3(a, 1, c)); ar.baton(v3(a, c, -1), v3(a, c, 1)); } ar.fin();
  const mur = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ color: '#D2452F', transparent: true, opacity: 0.4, side: THREE.DoubleSide, depthWrite: false })); mur.rotation.y = Math.PI / 2; mur.position.x = -1; F.monde.add(mur);
  const tr = new THREE.Mesh(new THREE.BoxGeometry(1, 1.99, 1.99), new THREE.MeshBasicMaterial({ color: '#7BB661', transparent: true, opacity: 0.2, depthWrite: false })); F.monde.add(tr);
  const eS = F.etiquette('<span class="sym"><i>S</i></span>', '#D2452F', v3(-1, -1, 0.75), { dx: -14 }), eV = F.etiquette('<span class="sym"><i>v</i> d<i>t</i></span>', '#3F7A2A', v3(0, -1, 1), { dy: -14 });
  let ep = 0.5, ph = 0, t = 0, nT = 0, nV = 0, hits = 0;
  const info = T.infos(host, 'Dans la tranche : <b>000 billes</b>. Un sixième va vers le mur : <b>00</b>, pour 00 attendues.<br>Le temps d\'avancer de <i>v</i> d<i>t</i>, elles ont toutes frappé : <b>00 chocs</b>.'), ctl = T.commandes(host), bs = T.boutons(ctl);
  const dedans = q => q.p[0] < -1 + ep, vise = q => q.d[0] < 0;
  function photo() { nT = nV = hits = 0; B.forEach(q => { q.v = dedans(q) && vise(q); if (dedans(q)) nT++; if (q.v) nV++; }); }
  function avancer(s) { B.forEach(q => { q.e *= 0.94; for (let k = 0; k < 3; k++) { q.p[k] += q.d[k] * s; if (q.p[k] > 1) { q.p[k] = 2 - q.p[k]; q.d[k] = -q.d[k]; } else if (q.p[k] < -1) { q.p[k] = -2 - q.p[k]; q.d[k] = -q.d[k]; if (k === 0) { q.e = 1; if (q.v && ph === 2) hits++; } } } }); }
  function dessiner() {
    const actif = ph > 0; tr.visible = eV.voir = actif; tr.scale.x = ep; tr.position.x = -1 + ep / 2; eV.point = v3(-1 + ep / 2, -1, 1); mur.material.opacity = 0.3 + 0.3 * Math.min(1, B.reduce((s, q) => s + q.e, 0) / 12);
    B.forEach((q, k) => { const s = actif && q.v ? 1.6 : 1; _m.makeScale(s, s, s); _m.setPosition(q.p[0], q.p[1], q.p[2]); M.setMatrixAt(k, _m); M.setColorAt(k, _c.set(actif ? (q.v ? '#D6336C' : dedans(q) && ph === 1 ? '#5C9A43' : '#C3CEDA') : '#2B7CBE')); }); M.instanceMatrix.needsUpdate = M.instanceColor.needsUpdate = true;
    dire(info, actif ? 'Dans la tranche : ' + b(nT + ' billes') + '. Un sixième va vers le mur : ' + b(nV) + ', pour ' + nf(nT / 6, 0) + ' attendues.<br>' + (ph === 1 ? 'Arrêt sur image : les roses vont droit vers le mur.' : ph === 2 ? 'Le temps avance de <i>v</i> d<i>t</i> : ' + b(hits + ' chocs') + '.' : 'Le temps d\'avancer de <i>v</i> d<i>t</i>, elles ont toutes frappé : ' + b(hits + ' chocs') + '.') : 'Chaque bille file dans l\'une des six directions.<br>Combien vont frapper le mur rouge ?');
  }
  const V = 0.42, an = T.animer(host, dt => {
    t += dt; if (ph === 0) { avancer(V * dt); if (t > 2.5) { ph = 1; t = 0; photo(); } } else if (ph === 1) { if (t > 2.2) { ph = 2; t = 0; } } else if (ph === 2) { const s = Math.min(V * dt, ep - V * (t - dt)); avancer(Math.max(0, s)); if (V * t >= ep) { ph = 3; t = 0; } } else { B.forEach(q => { q.e *= 0.94; }); if (t > 3) { ph = 0; t = 0; } } dessiner();
  }, bs);
  D.slider(ctl, 'épaisseur <i>v</i> d<i>t</i>', 0.2, 1, 0.05, ep, v => nf(v / 2, 2) + ' côté', v => { ep = v; ph = 1; t = 0; photo(); dessiner(); });
  if (!an.anime) { ph = 1; photo(); } dessiner();
}

T.poser({ 'ps-modes': Modes, 'ps-sixieme': Sixieme });
