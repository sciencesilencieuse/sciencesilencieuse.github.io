/* Arc-en-ciel, vu de l'extérieur.
   Conteneur :  oa-cone   l'œil, le cône de 42° autour de la direction opposée au Soleil, et la pluie qui le traverse
   Module à charger en dernier, après dynsys.js et optique/commun.js. Nécessite outils3d.js.
   Quatorze mille gouttes tombent ; on ne colore que celles qui, à cet instant, renvoient leur maximum de lumière vers
   l'œil : l'angle au point antisolaire donne la longueur d'onde. Repère : x à l'opposé du Soleil, z vers le haut. */
import { D, O, THREE, v3, mat, verre, bille, figure, Fleche, Tirets, Chemin, Nappe, cadrage, boite, plat, srvb } from './outils3d.js';

const RAD = O.RAD, TAU = D.TAU, nf = D.nf, LONG = 4.2, OCRE = '#D99A1C', GRIS = '#64748B';
const indice = l => { const u = 1 / (l * l); return 1.3199 + 6878 * u - 1.132e9 * u * u + 1.11e14 * u * u * u; };
const angle = l => { const n = indice(l), i = Math.acos(Math.sqrt((n * n - 1) / 3)); return (4 * Math.asin(Math.sin(i) / n) - 2 * i) / RAD; };
const LMIN = 425, LMAX = 680, TMIN = angle(LMIN), TMAX = angle(LMAX);
const teintes = []; for (let k = 0; k <= 60; k++) { const t = TMIN + (TMAX - TMIN) * k / 60; let a = LMIN, b = LMAX; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (angle(m) < t) a = m; else b = m; } teintes.push(srvb(O.mono(a))); }
const teinte = t => teintes[Math.round(D.clamp((t - TMIN) / (TMAX - TMIN), 0, 1) * 60)];

O.figure('oa-cone', host => {
  const SOL = { ze: 0.5, min: [-1.3, -3.3, -0.15], max: [4.5, 3.3, 3.2], c: [1.75, 0, 1.05], e: 15, a: 24, H: 3.7 }, AVION = { ze: 4.35, min: [-1.3, -3.3, -0.15], max: [4.5, 3.3, 7.2], c: [1.75, 0, 3.2], e: 9, a: 24, H: 7.6 };
  const etroit = (host.clientWidth || 600) < 480;
  const F = figure(host, { label: 'Un observateur, dos au Soleil. Les gouttes qui lui envoient de la couleur sont toutes sur un cône de 42° dont il est le sommet. Le sol coupe ce cône.', ratio: etroit ? 0.95 : 0.66, hMax: 480, min: SOL.min, max: SOL.max, cible: SOL.c, elev: SOL.e, azim: SOL.a, ombre: false });
  if (!F) return;
  const COINS = boite([-1.35, -3.35, -0.2], [4.75, 3.35, 0]), cadre = cadrage(F, host, SOL.c, COINS.concat([[3.2, -1.2, 3.3], [3.2, 1.2, 3.3]]), 1.8, 0.98);
  const P = { h: 12, v: 'sol' }, M = F.monde; let V = SOL, d, a1, oeil;

  /* ------------------------------------------------ le sol, l'œil, l'avion */
  const f = new THREE.Shape(), X0 = -1.3, X1 = 4.7, Y1 = 3.3, r = 0.5;
  f.moveTo(X0 + r, -Y1); f.lineTo(X1 - r, -Y1); f.quadraticCurveTo(X1, -Y1, X1, -Y1 + r); f.lineTo(X1, Y1 - r); f.quadraticCurveTo(X1, Y1, X1 - r, Y1); f.lineTo(X0 + r, Y1); f.quadraticCurveTo(X0, Y1, X0, Y1 - r); f.lineTo(X0, -Y1 + r); f.quadraticCurveTo(X0, -Y1, X0 + r, -Y1);
  const sol = new THREE.Mesh(new THREE.ExtrudeGeometry(f, { depth: 0.12, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 4, curveSegments: 14 }), mat('#6F9460', { roughness: 0.95, envMapIntensity: 0.6 })); sol.position.z = -0.17; M.add(sol);
  const tete = new THREE.Group(); M.add(tete); bille(tete, 0.17, '#FFFFFF', { roughness: 0.25 });
  const iris = bille(tete, 0.1, '#0B4F7C', { roughness: 0.3 }); iris.position.x = 0.092; const pupille = bille(tete, 0.055, '#0F172A', { roughness: 0.2 }); pupille.position.x = 0.15;
  const pied = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 0.34, 14), mat('#7C8A99')); pied.rotation.x = Math.PI / 2; pied.position.z = 0.17; M.add(pied);
  const avion = new THREE.Group(), blanc = mat('#BFD0E0', { roughness: 0.35 }), bleu = mat('#0B4F7C'); M.add(avion);
  const piece = (g, m, x, y, z) => { const q = new THREE.Mesh(g, m); q.position.set(x, y, z); avion.add(q); return q; };
  piece(new THREE.CapsuleGeometry(0.1, 0.85, 8, 20), blanc, 0, 0, 0); const aile = (l, e, y, dy) => { const s = new THREE.Shape(); s.moveTo(0, 0.13 * e); s.lineTo(l, -dy); s.lineTo(l, -dy - 0.12 * e); s.lineTo(0, -0.17 * e); s.lineTo(-l, -dy - 0.12 * e); s.lineTo(-l, -dy); piece(new THREE.ExtrudeGeometry(s, { depth: 0.022, bevelEnabled: false }), blanc, 0, y, -0.05); };
  aile(0.62, 1, 0.05, 0.22); aile(0.24, 0.6, -0.42, 0.07); const derive = new THREE.Shape(); derive.moveTo(0.1, 0); derive.lineTo(-0.05, 0.26); derive.lineTo(-0.15, 0.26); derive.lineTo(-0.12, 0);
  const q = piece(new THREE.ExtrudeGeometry(derive, { depth: 0.024, bevelEnabled: false }), bleu, -0.012, -0.4, 0.05); q.setRotationFromMatrix(new THREE.Matrix4().makeBasis(v3(0, 1, 0), v3(0, 0, 1), v3(1, 0, 0)));
  avion.rotation.z = -Math.PI / 2; avion.scale.setScalar(1.25);             // il vole dos au Soleil
  const ombre = new THREE.Mesh(new THREE.CircleGeometry(0.17, 32), plat('#1E293B', 0.45)); ombre.position.z = 0.006; M.add(ombre);

  /* ------------------------------------------------ le cône, l'arc et les rayons choisis */
  const cone = new Nappe(M, 1, 120, verre('#8FB4D6', 0.1, 0.42)), arc = new Nappe(M, 24, 160, plat('#fff', 0.92), p => teinte(TMIN + (TMAX - TMIN) * p)); cone.mesh.renderOrder = 3;
  const axe = new Tirets(M, GRIS, 0.014, 0.13), angl = new Chemin(M, GRIS, 0.014, 24);
  const RAYONS = [[0, 3.85, 0.92], [0.6, 2.7, 0.5], [1.12, 3.4, 0.06]].map(w => { const t = TMIN + (TMAX - TMIN) * w[2], c = teinte(t); return { w, t, soleil: new Fleche(M, OCRE, 0.024), ray: new Fleche(M, c, 0.022), goutte: bille(M, 0.085, c, { roughness: 0.2 }), p: v3(0, 0, 0) }; });
  const u = (t, a) => { const c = Math.cos(t * RAD), s = Math.sin(t * RAD), k = s * Math.cos(a); return v3(d.x * c + a1.x * k, s * Math.sin(a), d.z * c + a1.z * k); };

  /* ------------------------------------------------ la pluie */
  const N = 14000, px = new Float32Array(N), py = new Float32Array(N), pz = new Float32Array(N), PALES = 700, MAXI = 1200;
  for (let k = 0; k < N; k++) { px[k] = 0.35 + 4.15 * Math.random(); py[k] = 3.2 * (2 * Math.random() - 1); pz[k] = Math.random(); }
  const pluie = (rr, m, n) => { const i = new THREE.InstancedMesh(new THREE.SphereGeometry(rr, 10, 8), m, n); i.frustumCulled = false; M.add(i); return i; };
  const vives = pluie(0.042, new THREE.MeshBasicMaterial(), MAXI), pales = pluie(0.017, plat('#7F97AD', 0.45), PALES), m4 = new THREE.Matrix4(); vives.setColorAt(0, teintes[0]);
  let chute = 0;
  function pleuvoir() {
    const c0 = Math.cos(TMAX * RAD), c1 = Math.cos(TMIN * RAD), H = V.H; let n = 0, g = 0;
    for (let k = 0; k < N; k++) {
      let z = pz[k] - chute / H; z = (z - Math.floor(z)) * H; const x = px[k], y = py[k], zz = z - V.ze, s = Math.sqrt(x * x + y * y + zz * zz), c = (x * d.x + zz * d.z) / s;
      if (c > c0 && c < c1 && s < LONG && s > 0.7 && n < MAXI) { m4.makeTranslation(x, y, z); vives.setMatrixAt(n, m4); vives.setColorAt(n++, teinte(Math.acos(c) / RAD)); }
      else if (k < PALES) { m4.makeTranslation(x, y, z); pales.setMatrixAt(g++, m4); }
    }
    vives.count = n; pales.count = g; vives.instanceMatrix.needsUpdate = pales.instanceMatrix.needsUpdate = vives.instanceColor.needsUpdate = true;
  }

  /* ------------------------------------------------ étiquettes */
  const eO = F.etiquette('œil', '#0B4F7C', () => oeil, { dx: -22, dy: -4 }), eS = F.etiquette('lumière du Soleil', '#9A6A0C', () => RAYONS[0].p.clone().addScaledVector(d, -1.75), { dy: -14 });
  const eA = F.etiquette('42°', '#334155', () => oeil.clone().addScaledVector(u(21, 0), 1.22)), eM = F.etiquette('ombre de la tête', '#475569', () => axeFin, { dy: 16 }); let axeFin = v3(0, 0, 0);

  function poser() {
    const h = P.h * RAD, tm = (TMIN + TMAX) / 2; d = v3(Math.cos(h), 0, -Math.sin(h)); a1 = v3(Math.sin(h), 0, Math.cos(h)); oeil = v3(0, 0, V.ze);
    tete.position.copy(oeil); tete.visible = pied.visible = P.v === 'sol'; avion.position.copy(oeil); avion.visible = P.v === 'avion';
    const lim = x => x.z < 0 ? Math.min(LONG, V.ze / -x.z) : LONG;                  // on s'arrête au sol
    cone.poser((p, k) => { const x = u(tm, TAU * k - Math.PI), s = p * lim(x); return [x.x * s, x.y * s, V.ze + x.z * s]; });
    const co = (-V.ze / LONG + Math.sin(h) * Math.cos(tm * RAD)) / (Math.cos(h) * Math.sin(tm * RAD)), bout = Math.acos(D.clamp(co, -1, 1));       // moitié de l'arc au-dessus du sol
    arc.mesh.visible = bout > 0.02; arc.poser((p, k) => { const x = u(TMIN + (TMAX - TMIN) * p, bout * (2 * k - 1)); return [x.x * LONG, x.y * LONG, V.ze + x.z * LONG]; });
    RAYONS.forEach(R => {
      const x = u(R.t, R.w[0] * Math.min(bout, 2.2) * 1.05), v = V.ze + x.z * R.w[1] > 0.12 && bout > 0.35; R.p = oeil.clone().addScaledVector(x, R.w[1]); R.goutte.visible = v; R.goutte.position.copy(R.p);
      if (v) { R.ray.poser(R.p, oeil.clone().addScaledVector(x, 0.24)); R.soleil.poser(R.p.clone().addScaledVector(d, -1.75), R.p.clone().addScaledVector(d, -0.1)); } else R.ray.g.visible = R.soleil.g.visible = false;
      if (R === RAYONS[0]) { eS.voir = v; }
    });
    const L = P.h > 0 ? Math.min(3.9, V.ze / Math.sin(h)) : 3.9, touche = P.h > 0 && V.ze / Math.sin(h) < 3.9; axeFin = oeil.clone().addScaledVector(d, L); axe.poser([[oeil.clone().addScaledVector(d, 0.2), axeFin]]);
    ombre.visible = touche; ombre.position.x = axeFin.x; ombre.scale.x = D.clamp(1 / Math.sin(Math.max(h, 0.1)), 1, 2.6); ombre.scale.y = 1;
    eM.texte(P.v === 'sol' ? (touche ? 'ombre de la tête' : 'à l\'opposé du Soleil') : touche ? 'ombre de l\'avion' : 'vers l\'ombre de l\'avion'); eA.voir = angl.m.visible = P.v === 'avion' || P.h < 42; eM.dx = P.v === 'sol' && P.h > 20 ? -30 : 0; eO.texte(P.v === 'sol' ? 'œil' : 'avion'); eO.dx = P.v === 'sol' ? -26 : -44;
    const A = []; for (let k = 0; k <= 20; k++) A.push(oeil.clone().addScaledVector(u(tm * k / 20, 0), 0.95)); angl.poser(A);
    const part = P.h >= 42 ? 0 : Math.acos(Math.tan(h) / Math.tan(42 * RAD)) / Math.PI;
    info.innerHTML = P.v === 'avion' ? 'Il y a des gouttes au-dessous de l\'avion&nbsp;: <b>le cercle est entier</b>.'
      : P.h >= 42 ? 'Tout le cône est sous l\'horizon, où il n\'y a presque pas de gouttes&nbsp;: <b>pas d\'arc</b>.'
        : 'L\'arc monte à ' + (42 - P.h) + '° au-dessus de l\'horizon. On voit <b>' + nf(100 * part, 0) + '&nbsp;%</b> du cercle&nbsp;: le sol cache le reste.';
    pleuvoir();
  }
  const g = O.grille(host), info = D.el('p', 'fig-val dyn-info');
  const st = D.slider(g, 'hauteur du Soleil', 0, 60, 1, P.h, v => Math.round(v) + '°', v => { P.h = v; poser(); }); st.inp.parentNode.style.cssText = 'grid-column:1/-1;justify-self:center;width:min(100%,24rem)';
  O.choix(g.parentNode, [['sol', 'depuis le sol'], ['avion', 'depuis un avion']], P.v, v => {
    P.v = v; V = v === 'sol' ? SOL : AVION; const b = new THREE.Box3(v3(V.min[0], V.min[2], -V.max[1]), v3(V.max[0], V.max[2], -V.min[1])); F.S.cadrer(b, v3(V.c[0], V.c[2], -V.c[1]), V.e, V.a); cadre.viser(V.c, COINS.concat(v === 'sol' ? [[3.2, -1.2, 3.3], [3.2, 1.2, 3.3]] : [[2.7, -1, 7.1], [2.7, 1, 7.1]])); poser();
  });
  const p = D.el('p', 'dyn-btns'); g.parentNode.appendChild(p); host.appendChild(info); poser();
  D.reserver(info, ['L\'arc monte à 42° au-dessus de l\'horizon. On voit <b>50&nbsp;%</b> du cercle&nbsp;: le sol cache le reste.', 'Tout le cône est sous l\'horizon, où il n\'y a presque pas de gouttes&nbsp;: <b>pas d\'arc</b>.']);
  O.animer(host, [], dt => { chute += 0.45 * dt; pleuvoir(); }, p);
});
