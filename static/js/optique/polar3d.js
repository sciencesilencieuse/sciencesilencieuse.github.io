/* Polarisation : trois figures en vraie 3D.
   Conteneurs :  po-grille    l'onde traverse un réseau de fils : les électrons ne se déplacent que le long des fils
                 po-brewster  réflexion sur le verre ; l'anneau d'émission d'un électron, et le trou où tombe le rayon réfléchi
                 po-sucre     rotation de la polarisation dans une solution de glucose ; on tourne autour du tube
   Module à charger en dernier, après dynsys.js et optique/commun.js. Nécessite outils3d.js. */
import { D, O, THREE, v3, mat, verre, bille, figure, Fleche, Tirets, Chemin, Nappe, Onde, regard, aller, cadrage, boite, plat, srvb } from './outils3d.js';

const RAD = O.RAD, TAU = D.TAU, nf = D.nf, el = D.el, BL = O.BL, MA = O.MA, VE = O.VE, AM = O.AM, GR = O.GR;
const deg = v => Math.round(v) + '°', seul = s => { s.inp.parentNode.style.cssText = 'grid-column:1/-1;justify-self:center;width:min(100%,24rem)'; return s; };
const etroit = h => (h.clientWidth || 600) < 480;

/* ================================================================ 1. la grille de fils
   L'onde avance vers les x croissants, les fils sont verticaux. L'angle du champ est compté depuis les fils. */
O.figure('po-grille', host => {
  const LX = 3.1, AMP = 0.92, K = TAU / 1.55, PAS = 0.27, NF = 9, NE = 5, cible = [0.1, 0, 0];
  const F = figure(host, { label: 'Une onde polarisée en oblique arrive sur une grille de fils verticaux : sa composante verticale est arrêtée, l\'horizontale traverse.', ratio: etroit(host) ? 0.72 : 0.48, min: [-LX, -1.25, -1.25], max: [LX + 0.3, 1.25, 1.3], cible, elev: 17, azim: -27, ombre: false });
  if (!F) return;
  cadrage(F, host, cible, boite([0, -1.15, -1.2], [0, 1.15, 1.35]).concat([[LX + 0.3, 0, 0], [LX, 0.95, 0], [LX, -0.95, 0]], [0, 1, 2, 3, 4, 5, 6, 7].map(k => [-LX, 1.02 * Math.sin(k * TAU / 8), 1.02 * Math.cos(k * TAU / 8)])), 1.8, 0.92);
  const M = F.monde, P = { a: 40, c: false }; let t = 0;
  const cuivre = mat('#C98A55', { roughness: 0.3, metalness: 0.55 }), rail = mat('#94A3B8', { roughness: 0.4 });
  for (let k = 0; k < NF; k++) { const f = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 2.3, 18), cuivre); f.rotation.x = Math.PI / 2; f.position.y = (k - (NF - 1) / 2) * PAS; M.add(f); }
  [-1.15, 1.15].forEach(z => { const r = new THREE.Mesh(new THREE.BoxGeometry(0.13, NF * PAS + 0.1, 0.09), rail); r.position.z = z; M.add(r); });
  const elec = new THREE.InstancedMesh(new THREE.SphereGeometry(0.068, 18, 12), mat(MA, { roughness: 0.35 }), NF * NE), m4 = new THREE.Matrix4(); elec.frustumCulled = false; M.add(elec);
  new Fleche(M, '#94A3B8', 0.014).poser(v3(-LX, 0, 0), v3(LX + 0.35, 0, 0));
  const avant = new Onde(M, BL, 90, { r: 0.024, voile: 0.13 }), apres = new Onde(M, VE, 90, { r: 0.024, voile: 0.15 }), vert = new Onde(M, MA, 90, { r: 0.015, voile: 0.07 }), hori = new Onde(M, VE, 90, { r: 0.015, voile: 0.07 });
  F.etiquette('champ incident', BL, v3(-LX + 0.75, 0, 1.12)); F.etiquette(etroit(host) ? 'fils' : 'fils métalliques', '#8A5A2B', v3(0, 0, 1.38)); F.etiquette('champ transmis', VE, v3(LX - 0.75, 0, 1.12));
  const A = v3(-LX, 0, 0), B = v3(0, 0, 0), C = v3(LX, 0, 0);
  function dessiner(dt) {
    t += dt * 2.6; const s = Math.sin(P.a * RAD), c = Math.cos(P.a * RAD), f = x => AMP * Math.cos(K * x - t);
    avant.poser(A, B, u => { const q = f(u - LX); return v3(0, s * q, c * q); });
    apres.voir(s > 0.01); apres.poser(B, C, u => v3(0, s * f(u), 0));
    vert.voir(P.c && c > 0.01); hori.voir(P.c && s > 0.01);
    if (P.c) { vert.poser(A, B, u => v3(0, 0, c * f(u - LX))); hori.poser(A, B, u => v3(0, s * f(u - LX), 0)); }
    let n = 0; for (let k = 0; k < NF; k++) for (let j = 0; j < NE; j++) { m4.makeTranslation(0, (k - (NF - 1) / 2) * PAS, (j - (NE - 1) / 2) * 0.43 + 0.19 * c * Math.sin(t)); elec.setMatrixAt(n++, m4); } elec.instanceMatrix.needsUpdate = true;
  }
  const g = O.grille(host), info = el('p', 'fig-val dyn-info'), p = el('p', 'dyn-btns');
  seul(D.slider(g, 'angle entre le champ et les fils', 0, 90, 1, P.a, deg, v => { P.a = v; dire(); })); g.parentNode.appendChild(p); host.appendChild(info);
  const bc = D.bouton(p, 'Composantes&nbsp;: non', () => { P.c = !P.c; bc.innerHTML = 'Composantes&nbsp;: ' + (P.c ? 'oui' : 'non'); dessiner(0); });
  function dire() { info.innerHTML = 'La grille transmet <b>' + nf(100 * Math.pow(Math.sin(P.a * RAD), 2), 0) + '&nbsp;%</b> de l\'intensité' + (P.a === 0 ? '&nbsp;: un champ parallèle aux fils est arrêté.' : P.a === 90 ? '&nbsp;: un champ perpendiculaire aux fils passe.' : '.'); dessiner(0); }
  dire(); D.reserver(info, 'La grille transmet <b>100&nbsp;%</b> de l\'intensité&nbsp;: un champ perpendiculaire aux fils passe.');
  O.animer(host, [], dessiner, p);
});

/* ================================================================ 2. le reflet sur le verre
   Plan d'incidence : xz. Un électron qui oscille selon p émet dans la direction u une intensité proportionnelle à sin²(p, u) :
   c'est la surface orangée, un anneau autour de p. Le champ réfléchi suit les coefficients de Fresnel. */
O.figure('po-brewster', host => {
  const duo = el('div', 'dyn-duo'), h1 = el('div'), h2 = el('div'); h1.style.flex = '1.75 1 17rem'; duo.appendChild(h1); duo.appendChild(h2); host.appendChild(duo);
  const L = 1.95, AMP = 0.27, K = TAU / 0.75, TORE = 0.95, IND = 1.5, cible = [0, 0, 0.1];
  const F = figure(h1, { label: 'Un rayon arrive sur un bloc de verre. Un électron du verre oscille et émet autour de lui en forme d\'anneau ; à l\'angle de Brewster, le rayon réfléchi passe par le trou de l\'anneau.', ratio: 0.82, min: [-1.75, -0.95, -1.45], max: [1.75, 0.95, 1.7], cible, elev: 14, azim: -17, ombre: false });
  const G = D.scene(h2, etroit(host) ? 0.62 : 0.95, null, [0, 1, 0, 1]), EG = O.etiquettes(G); G.cv.setAttribute('role', 'img'); G.cv.setAttribute('aria-label', 'Part de la lumière réfléchie en fonction de l\'angle d\'incidence, pour les deux polarisations.');
  if (!F) return;
  cadrage(F, h1, cible, boite([-1.7, -0.95, -1.4], [1.7, 0.95, 0]).concat([[-1.5, 0, 1.75], [1.5, 0, 1.7], [-1.95, 0, 0.5], [1.95, 0, 0.5], [-1.95, 0.27, 0.2], [-1.95, -0.27, 0.2]]), 1.8, 0.93);
  const M = F.monde, P = { i: 40, m: 'plan' }; let t = 0, q;
  function R(i) { const ci = Math.cos(i), r = Math.asin(Math.sin(i) / IND), cr = Math.cos(r), s = (ci - IND * cr) / (ci + IND * cr), p = (IND * ci - cr) / (IND * ci + cr); return { s: s * s, p: p * p, r }; }

  const bloc = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.9, 1.4), new THREE.MeshStandardMaterial({ color: '#67BED6', transparent: true, opacity: 0.22, depthWrite: false, roughness: 0.15 })); bloc.position.z = -0.7; bloc.renderOrder = -1; M.add(bloc);
  const ar = new Chemin(M, '#5B9DB1', 0.009, 12), co = (x, y, z) => v3(1.7 * x, 0.95 * y, z ? 0 : -1.4), W = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; ar.raz(); W.forEach((w, k) => { const n = W[(k + 1) % 4]; ar.baton(co(w[0], w[1], 1), co(n[0], n[1], 1)); ar.baton(co(w[0], w[1], 0), co(n[0], n[1], 0)); ar.baton(co(w[0], w[1], 0), co(w[0], w[1], 1)); }); ar.fin();
  new Tirets(M, '#94A3B8', 0.009, 0.11).poser([[v3(0, 0, -1.2), v3(0, 0, 1.6)]]);
  const jeu = c => ({ inc: new Fleche(M, c, 0.028), refr: new Fleche(M, c, 0.028), refl: new Fleche(M, c, 0.028, { transparent: true }), oi: new Onde(M, c, 60, { r: 0.012, voile: 0.12, pas: 2 }), ot: new Onde(M, c, 60, { r: 0.012, voile: 0.12, pas: 2 }), or: new Onde(M, c, 60, { r: 0.012, voile: 0.12, pas: 2 }) }), JEUX = { plan: jeu(MA), perp: jeu(BL) };
  const tore = new Nappe(M, 40, 56, verre('#E39A35', 0.16, 0.6)), coupe = new Chemin(M, '#D98324', 0.016, 96); tore.mesh.renderOrder = 4;
  const part = new Chemin(M, AM, 0.03, 1), pt = bille(M, 0.06, AM), axe = new Tirets(M, AM, 0.011, 0.09), elec = [0, 1, 2, 3].map(k => bille(M, k ? 0.055 : 0.08, '#C2700C', { roughness: 0.3 })), arc = new Chemin(M, GR, 0.01, 20);
  const eI = F.etiquette('', GR, () => v3(-1.2 * Math.sin(P.i * RAD / 2.6), 0, 1.2 * Math.cos(P.i * RAD / 2.6))), eR = F.etiquette('', MA, () => { const i = P.i * RAD; return v3((L + 0.12) * Math.sin(i), 0, Math.max(0.24, (L + 0.12) * Math.cos(i))); }, { dy: -11 });
  F.etiquette('verre', '#0E7490', v3(-1.35, -0.95, -1.18)); 
  const inc = i => v3(-Math.sin(i), 0, Math.cos(i)).multiplyScalar(L), O0 = v3(0, 0, 0), vois = (a, b) => ({ plan: v3(a, 0, b), perp: v3(0, 1, 0) })[P.m];
  function geometrie() {
    const i = P.i * RAD; q = R(i); const plan = P.m === 'plan', ref = plan ? q.p : q.s, J = JEUX[P.m], T = v3(Math.sin(q.r), 0, -Math.cos(q.r)), U = v3(Math.sin(i), 0, Math.cos(i)), p = vois(Math.cos(q.r), Math.sin(q.r));
    for (const m in JEUX) for (const k in JEUX[m]) JEUX[m][k].g.visible = m === P.m;
    J.inc.poser(inc(i), O0); J.refr.poser(O0, T.clone().multiplyScalar(Math.min(1.62, 1.36 / Math.cos(q.r)))); J.refl.poser(O0, U.clone().multiplyScalar(L));
    J.refl.tige.material.opacity = D.clamp(0.16 + 1.7 * Math.sqrt(ref), 0, 1);
    const e1 = plan ? v3(0, 1, 0) : v3(1, 0, 0), e2 = p.clone().cross(e1);
    tore.poser((a, b) => { const x = Math.PI * a, s = Math.sin(x), r = TORE * s * s, c = r * Math.cos(x), k1 = r * s * Math.cos(TAU * b), k2 = r * s * Math.sin(TAU * b); return [p.x * c + e1.x * k1 + e2.x * k2, p.y * c + e1.y * k1 + e2.y * k2, p.z * c + e1.z * k1 + e2.z * k2]; });
    const Cp = []; for (let k = 0; k <= 96; k++) { const x = TAU * k / 96, w = v3(Math.cos(x), 0, Math.sin(x)); Cp.push(w.multiplyScalar(TORE * (1 - Math.pow(w.dot(p), 2)))); } coupe.poser(Cp);       // l'émission dans le plan d'incidence
    const em = TORE * (1 - Math.pow(U.dot(p), 2)), bout = U.clone().multiplyScalar(em); part.poser([O0, bout]); part.voir(em > 0.02); pt.position.copy(bout); pt.visible = em > 0.02;
    axe.poser([[p.clone().multiplyScalar(-0.8), p.clone().multiplyScalar(0.8)]]);
    const A = []; for (let k = 0; k <= 16; k++) A.push(v3(-0.7 * Math.sin(i * k / 16), 0, 0.7 * Math.cos(i * k / 16))); arc.poser(A);
    eI.texte(nf(P.i, P.i % 1 ? 1 : 0) + '°'); eI.voir = P.i > 6; eR.texte(ref < 2e-4 ? 'réflexion nulle' : 'réfléchi&nbsp;: ' + nf(100 * ref, ref < 0.1 ? 1 : 0) + '&nbsp;%'); eR.s.style.color = plan ? MA : BL;
    P.T = T; P.U = U; P.p = p; P.ref = ref;
    dire(); courbes();
  }
  function dessiner(dt) {
    t += dt * 3; const i = P.i * RAD, J = JEUX[P.m], ei = vois(Math.cos(i), Math.sin(i)), er = vois(-Math.cos(i), Math.sin(i)), a = AMP * Math.sqrt(P.ref), b = AMP * Math.sqrt(1 - P.ref);
    J.oi.poser(inc(i), O0, s => ei.clone().multiplyScalar(AMP * Math.sin(K * (s - L) - t)));
    J.ot.poser(O0, P.T.clone().multiplyScalar(1.4), s => P.p.clone().multiplyScalar(b * Math.sin(K * IND * s - t)));
    J.or.voir(P.ref > 2e-4); if (P.ref > 2e-4) J.or.poser(O0, P.U.clone().multiplyScalar(L - 0.15), s => er.clone().multiplyScalar(a * Math.sin(K * s - t)));
    elec.forEach((e, k) => { const s = [0, 0.42, 0.78, 1.14][k]; e.position.copy(P.T).multiplyScalar(s).addScaledVector(P.p, (k ? 0.11 : 0.17) * Math.sin(K * IND * s - t)); });
  }
  function courbes() {
    const c = G.ctx, w0 = G.W, H = G.H, ox = 26, oy = H - 24, w = w0 - ox - 8, h = oy - 18, X = d => ox + w * d / 90, Y = v => oy - h * v; if (!w0) return; c.clearRect(0, 0, w0, H);
    const trait = (x0, y0, x1, y1, col, ep, ti) => { c.strokeStyle = col; c.lineWidth = ep; c.setLineDash(ti || []); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.setLineDash([]); };
    trait(ox, oy, w0 - 4, oy, '#94A3B8', 1.2); trait(ox, oy, ox, 12, '#94A3B8', 1.2);
    [['s', BL], ['p', MA]].forEach(z => { const actif = (z[0] === 'p') === (P.m === 'plan'); c.globalAlpha = actif ? 1 : 0.4; c.strokeStyle = z[1]; c.lineWidth = 2.4; c.beginPath(); for (let d = 0; d <= 89.9; d += 0.5) { const v = R(d * RAD)[z[0]]; if (d) c.lineTo(X(d), Y(v)); else c.moveTo(X(d), Y(v)); } c.stroke(); c.fillStyle = z[1]; c.beginPath(); c.arc(X(P.i), Y(q[z[0]]), 4.8, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1.4; c.stroke(); c.globalAlpha = 1; });
    const ib = Math.atan(IND) / RAD, S = { t: '0.8em' }; trait(X(ib), oy, X(ib), Y(0.42), '#64748B', 1, [3, 4]);
    EG.pose('b', X(ib), Y(0.44), 'Brewster<br>' + nf(ib, 1) + '°', GR, { ay: 1, t: '0.8em' }); EG.pose('y', ox + 6, 4, 'part réfléchie', GR, { ax: 0, ay: 0, t: '0.8em' }); EG.pose('x', w0 - 6, oy + 5, 'angle d\'incidence', GR, { ax: 1, ay: 0, t: '0.8em' });
    EG.pose('u', ox - 5, Y(1), '1', GR, { ax: 1, t: '0.8em' }); EG.pose('z', ox - 5, Y(0), '0', GR, { ax: 1, t: '0.8em' });
  }
  const g = O.grille(host), info = el('p', 'fig-val dyn-info');
  const s = seul(D.slider(g, 'angle d\'incidence', 0, 85, 0.1, P.i, v => nf(v, 1) + '°', v => { P.i = Math.round(v * 10) / 10; maj(); }));
  O.choix(g.parentNode, [['plan', 'champ dans le plan d\'incidence'], ['perp', 'champ perpendiculaire']], P.m, v => { P.m = v; maj(); if (v === 'perp') aller(F, cible, 22, -40); else aller(F, cible, 14, -17); });
  const p = el('p', 'dyn-btns'); g.parentNode.appendChild(p); D.bouton(p, 'Angle de Brewster', () => { P.i = 56.3; s.set(56.3); maj(); }); host.appendChild(info);
  const TXT = ['Le rayon réfléchi traverse l\'anneau <b>sur son bord</b>&nbsp;: le verre réfléchit un peu de lumière.', 'Le rayon réfléchi part <b>dans l\'axe de l\'anneau</b>, où l\'électron n\'émet rien&nbsp;: pas de reflet.', 'Le rayon réfléchi passe <b>près du trou</b> de l\'anneau&nbsp;: le reflet est très faible.', 'Le plan d\'incidence coupe l\'anneau là où il est <b>le plus large</b>&nbsp;: il y a un reflet à tous les angles.'];
  function dire() { const x = Math.abs(P.U.dot(P.p)); info.innerHTML = P.m === 'perp' ? TXT[3] : x > 0.9999 ? TXT[1] : x > 0.94 ? TXT[2] : TXT[0]; }
  function maj() { geometrie(); dessiner(0); }
  D.observer(h2, () => { if (G.mesurer()) courbes(); });
  maj(); D.reserver(info, TXT); O.animer(host, [], dessiner, p);
});

/* ================================================================ 3. le sirop
   Une solution de glucose fait tourner la polarisation de [α](λ)·z·c. On suppose la dispersion [α] ∝ 1/(λ² − λ0²), λ0 = 146 nm,
   et [α] = 52,7° par dm et par g/cm³ dans le jaune. Le liquide diffuse un peu de lumière ; un électron n'émet pas le long de son
   oscillation : vers l'observateur part 1 − (E·u)², où u est la direction du regard dans le liquide, après réfraction (indice 1,45).
   Le calcul est fait en chaque point de l'image, en suivant le regard dans le tube : il reste juste quand on tourne autour.
   Direction du champ : depuis la verticale, vers la droite de qui reçoit la lumière (y croissants). */
O.figure('po-sucre', host => {
  const petit = etroit(host), LONG = 10, NZ = 512, N = petit ? 5 : 8, H = petit ? 1.75 : 2.75, RT = petit ? 0.42 : 0.4, XF = H + (petit ? 0.42 : 0.62), XB = XF + (petit ? 0.4 : 0.75), cible = [0, 0, 0];      // tube de 10 dm, de −H à H
  const F = figure(host, { label: 'Un tube d\'eau sucrée traversé par une lumière blanche polarisée : des bandes colorées obliques le parcourent, et elles défilent quand on tourne autour.', ratio: petit ? 0.6 : 0.4, min: [-XB, -0.6, -0.85], max: [XB, 0.6, 0.7], cible, elev: 6, azim: -20, ombre: false });
  if (!F) return;
  cadrage(F, host, cible, boite([-XF, -0.45, -0.68], [XF, 0.45, 0.45]));
  const M = F.monde, cv = F.S.renderer.domElement; F.S.renderer.setClearColor(new THREE.Color('#10172A'), 1); cv.style.borderRadius = '14px'; cv.style.boxShadow = '0 8px 26px rgba(15,23,42,.28)';
  const S2 = D.scene(host, petit ? 0.23 : 0.115, null, [0, 1, 0, 1]), E2 = O.etiquettes(S2); S2.cv.setAttribute('role', 'img'); S2.cv.setAttribute('aria-label', 'Direction de vibration du rouge, du vert et du bleu en plusieurs points du tube.'); S2.wrap.style.marginTop = '0.7em';
  const P = { a: 0, c: 70, b: 90 }, ROSE = '#E0559B', CIEL = '#8EC5EE', TROIS = [[650, '#D92B2B'], [540, '#12924A'], [450, '#2456D6']];
  const tour = l => 52.7 * (0.34744 - 0.0213) / (l * l / 1e6 - 0.0213) * P.c / 100;                // degrés par dm

  const data = new Uint16Array(NZ * 2 * 4), tex = new THREE.DataTexture(data, NZ, 2, THREE.RGBAFormat, THREE.HalfFloatType); tex.magFilter = tex.minFilter = THREE.LinearFilter;
  function calculer() {                 // pour chaque abscisse, sommes sur le spectre de cos 2θ et de sin 2θ
    const rho = O.L.map(l => 2 * RAD * tour(l) * LONG), hf = THREE.DataUtils.toHalfFloat;
    for (let i = 0; i < NZ; i++) { const s = [0, 0, 0, 0, 0, 0], x = (i + 0.5) / NZ; rho.forEach((r, k) => { const c = Math.cos(r * x), d = Math.sin(r * x); for (let n = 0; n < 3; n++) { s[n] += O.P[k][n] * c; s[n + 3] += O.P[k][n] * d; } }); for (let n = 0; n < 3; n++) { data[4 * i + n] = hf(s[n]); data[4 * (NZ + i) + n] = hf(s[n + 3]); } }
    tex.needsUpdate = true;
  }
  const liquide = new THREE.ShaderMaterial({
    uniforms: { tex: { value: tex }, a: { value: 0 }, H: { value: H }, R: { value: RT } },
    vertexShader: 'varying vec3 p, n, œ; void main() { p = position; n = normal; œ = transpose(mat3(modelMatrix)) * (cameraPosition - modelMatrix[3].xyz); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }'.replace(/œ/g, 'cam'),
    fragmentShader: `varying vec3 p, n, cam; uniform sampler2D tex; uniform float a, H, R;
      void main() {
        vec3 N = normalize(n), I = normalize(p - cam), u = refract(I, N, 1.0 / 1.45);
        vec2 q = p.yz, w = u.yz; float A = dot(w, w), B = dot(q, w), C = dot(q, q) - R * R, t = A > 1e-6 ? (-B + sqrt(max(B * B - A * C, 0.0))) / A : 1e3;
        if (abs(u.x) > 1e-5) t = min(t, ((u.x > 0.0 ? H : -H) - p.x) / u.x);
        float psi = 2.0 * (a - atan(w.x, w.y)), cp = cos(psi), sp = sin(psi); vec3 c = vec3(0.0);
        for (int k = 0; k < 12; k++) { float x = clamp((p.x + u.x * t * (float(k) + 0.5) / 12.0 + H) / (2.0 * H), 0.0, 1.0); c += 1.0 - 0.5 * A - 0.5 * A * (texture2D(tex, vec2(x, 0.25)).rgb * cp - texture2D(tex, vec2(x, 0.75)).rgb * sp); }
        c *= (0.25 + 0.75 * min(t / (2.0 * R), 1.0)) / 12.0; float m = min(c.r, min(c.g, c.b)); if (m < 0.0) c -= m;
        c = clamp(c, 0.0, 1.0); float f = pow(1.0 - max(dot(-I, N), 0.0), 3.0), e = pow(max(dot(reflect(I, N), normalize(vec3(-0.15, -0.72, 0.68))), 0.0), 90.0);
        gl_FragColor = vec4(mix(c, vec3(0.62, 0.72, 0.9), 0.3 * f) + 0.35 * e, 1.0);
        #include <colorspace_fragment>
      }`
  });
  const tube = new THREE.CylinderGeometry(RT, RT, 2 * H, 96, 1); tube.rotateZ(-Math.PI / 2); M.add(new THREE.Mesh(tube, liquide));
  [-H, H].forEach(x => { const b = new THREE.Mesh(new THREE.TorusGeometry(RT, 0.018, 12, 80), mat('#CBD5E1', { roughness: 0.2, metalness: 0.3 })); b.rotation.y = Math.PI / 2; b.position.x = x; M.add(b); });
  const faisceau = (x0, x1, c, a) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, x1 - x0, 24), plat(c, a)); m.rotation.z = Math.PI / 2; m.position.x = (x0 + x1) / 2; M.add(m); return m; };
  faisceau(-XB, -XF, '#FFF6DC', 0.75); faisceau(-XF, -H, '#FFF6DC', 0.55); faisceau(H, XF, '#E8E4DA', 0.5); const sortie = faisceau(XF, XB, '#fff', 0.95);
  function filtre(x, bord, fleche) {
    const g = new THREE.Group(); g.position.x = x; M.add(g); const d = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.03, 64), plat('#24324D', 0.94)); d.rotation.z = Math.PI / 2; const t = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.03, 14, 80), mat(bord, { roughness: 0.35, emissive: bord, emissiveIntensity: 0.25 })); t.rotation.y = Math.PI / 2; g.add(d, t);
    const m = { emissive: fleche, emissiveIntensity: 0.55 }, f1 = new Fleche(g, fleche, 0.03, m), f2 = new Fleche(g, fleche, 0.03, m);
    return { d, dir(a) { const e = v3(0, Math.sin(a * RAD), Math.cos(a * RAD)).multiplyScalar(0.36); f1.poser(v3(0, 0, 0), e); f2.poser(v3(0, 0, 0), e.clone().negate()); } };
  }
  const pol = filtre(-XF, CIEL, CIEL), ana = filtre(XF, ROSE, '#FFFFFF');
  const sous = (x, d) => () => { const m = F.S.camera.matrixWorld.elements; return v3(x - d * m[4], d * m[6], -d * m[5]); };      // sous l'objet, à l'écran, d'où qu'on le regarde
  [['polariseur', CIEL, -XF], ['analyseur', '#F08DB9', XF]].forEach(q => { const e = F.etiquette(q[0], q[1], sous(q[2], 0.68)); e.s.style.textShadow = 'none'; e.s.style.fontSize = '0.88em'; });
  { const e = F.etiquette(petit ? 'sirop, 1 m' : 'solution de glucose, 1 m', '#CBD5E1', sous(0, 0.68)); e.s.style.textShadow = 'none'; e.s.style.fontSize = '0.88em'; }

  function dessiner() {
    liquide.uniforms.a.value = P.a * RAD; pol.dir(P.a); ana.dir(P.b);
    const c3 = srvb(O.versRGB(O.somme(O.L.map(l => Math.pow(Math.cos((P.a + tour(l) * LONG - P.b) * RAD), 2))))); ana.d.material.color.copy(c3); sortie.material.color.copy(c3);
    const c = S2.ctx, W = S2.W, h = S2.H; if (W) {
      c.clearRect(0, 0, W, h); const x0 = W * 0.12, x1 = W * 0.88, rr = Math.max(2, Math.min((h - 26) / 2, (x1 - x0) / N * 0.42)), yy = rr + 4;
      for (let i = 0; i < N; i++) {
        const z = i / (N - 1), x = x0 + (x1 - x0) * z; c.fillStyle = '#F8FAFC'; c.strokeStyle = '#CBD5E1'; c.lineWidth = 1.2; c.beginPath(); c.arc(x, yy, rr, 0, TAU); c.fill(); c.stroke();
        TROIS.forEach(q => { const a = (P.a + tour(q[0]) * LONG * z) * RAD; O.double(c, x, yy, 0.86 * rr * Math.sin(a), -0.86 * rr * Math.cos(a), q[1], 2, 6); });
        E2.pose('z' + i, x, yy + rr + 4, i === N - 1 ? '100 cm' : Math.round(100 * z) + '', GR, { t: '0.78em', ay: 0 });
      }
    }
    info.innerHTML = P.c ? 'Au bout, le <b style="color:#D92B2B">rouge</b> a tourné de ' + Math.round(tour(650) * LONG) + '°, le <b style="color:#12924A">vert</b> de ' + Math.round(tour(540) * LONG) + '° et le <b style="color:#2456D6">bleu</b> de ' + Math.round(tour(450) * LONG) + '°.' : 'Dans l\'eau pure, la polarisation ne tourne pas&nbsp;: pas de couleurs.';
  }
  const g = O.grille(host), info = el('p', 'fig-val dyn-info');
  if (!petit) g.style.gridTemplateColumns = '1fr 1fr';
  const so = D.slider(g, 'hauteur de votre œil', -80, 80, 1, 6, v => (v < 0 ? '−' : '') + Math.abs(Math.round(v)) + '°', v => { F.vue(v, regard(F, cible)[1]); });
  const sa = D.slider(g, 'direction du polariseur', 0, 180, 1, P.a, deg, v => { tourner(false); P.a = v; dessiner(); });
  const sc = D.slider(g, 'glucose dissous', 0, 80, 1, P.c, v => Math.round(v) + ' g pour 100 mL', v => { P.c = v; calculer(); dessiner(); });
  D.slider(g, 'direction de l\'analyseur', 0, 180, 1, P.b, deg, v => { P.b = v; dessiner(); });
  const p = el('p', 'dyn-btns'); g.parentNode.appendChild(p); host.appendChild(info);
  let avant = 0, tourne = false;
  const bt = D.bouton(p, 'Tourner le polariseur', () => tourner(!tourne));
  function tourner(oui) { tourne = oui; bt.textContent = oui ? 'Arrêter le polariseur' : 'Tourner le polariseur'; }
  D.bouton(p, 'Eau pure', () => { P.c = 0; sc.set(0); calculer(); dessiner(); }); D.bouton(p, 'Sirop', () => { P.c = 70; sc.set(70); calculer(); dessiner(); });
  D.enregistrer({ surveille: host, visible: true, anime: true, pas() {
    const t = performance.now(), dt = Math.min(0.1, (t - avant) / 1000), e = Math.round(regard(F, cible)[0]); avant = t; if (e !== +so.inp.value && document.activeElement !== so.inp) so.set(e);
    if (tourne) { P.a = (P.a + 24 * dt) % 180; sa.set(P.a); dessiner(); }
  } });
  D.observer(host, () => { if (S2.mesurer()) dessiner(); });
  calculer(); dessiner(); D.reserver(info, 'Au bout, le rouge a tourné de 1000°, le vert de 1000° et le bleu de 1000°.'); D.lancer();
});
