/* Entropie (physique/phistat/entropie) : les figures en vraie 3D. Module à charger en dernier, après entropie.js (window.EN).
     en-univers     1 600 atomes allumés ou éteints ; un bloc chaud se vide dans le reste (l'univers de P. W. Atkins)
     en-cube        les 27 micro-états de trois particules à trois niveaux, rangés en cube puis par énergie
     en-questions   une molécule cachée dans une boîte, que l'on trouve en coupant la boîte en deux
     en-horizon     horizon pavé de bits : le pavé garde sa taille, la sphère grandit ; fusion de deux trous noirs
     en-ombre       un objet dans l'espace hyperbolique et sa trace sur le bord (noyau exact, dimension 2 du bord)
   Scènes, flèches et matières viennent de quantique/outils3d.js. Repère : z vers le haut. */
import { D, T, THREE, v3, mat, verre, bille, figure, Chemin } from '../quantique/outils3d.js';

const { C } = T, { nf, TAU, clamp } = D, { dire, lnC, milliers, BRAISE } = window.EN, b = x => '<b>' + x + '</b>';
const coul = c => new THREE.Color(c), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _c = new THREE.Color(), Z = v3(0, 0, 1);
function nuee(parent, geo, n, { ombre = true, ...o } = {}) { const m = new THREE.InstancedMesh(geo, mat('#ffffff', o), n); m.frustumCulled = false; m.castShadow = ombre; for (let k = 0; k < n; k++) m.setColorAt(k, _c.set('#ffffff')); parent.add(m); return m; }
function mettre(m, k, x, y, z, e, q) { _m.compose(_p.set(x, y, z), q || _q.identity(), _s.setScalar(e)); m.setMatrixAt(k, _m); }
function spirale(n) { const L = []; for (let k = 0; k < n; k++) { const z = 1 - 2 * (k + 0.5) / n, r = Math.sqrt(1 - z * z), f = k * Math.PI * (3 - Math.sqrt(5)); L.push([r * Math.cos(f), r * Math.sin(f), z]); } return L; }
const zoom = (F, z) => { F.S.camera.zoom = z; F.S.camera.updateProjectionMatrix(); };
const doux = u => u * u * (3 - 2 * u);

/* ================================================================ L'UNIVERS DE 1 600 ATOMES */
function Univers(host) {
  const L = 40, N = L * L, on = new Uint8Array(N), h = new Float32Array(N), B = [5, 17, 14, 26], dans = k => { const i = k % L, j = (k / L) | 0; return i >= B[0] && i < B[1] && j >= B[2] && j < B[3]; }, NB = 144, NR = N - NB;
  const F = figure(host, { label: 'Une plaque de mille six cents atomes. Les atomes allumés, rouges, sont d\'abord rassemblés dans un bloc, puis se dispersent.', ratio: 0.56, hMax: 430, min: [-2.05, -2.05, -0.1], max: [2.05, 2.05, 0.35], cible: [0, 0, 0], elev: 40, azim: 24 }); if (!F) return; zoom(F, 1.1);
  const pas = 0.1, X = k => (k % L - (L - 1) / 2) * pas, Y = k => (((k / L) | 0) - (L - 1) / 2) * pas, M = nuee(F.monde, new THREE.SphereGeometry(0.047, 14, 10), N, { roughness: 0.45 }), c0 = coul('#9DB0C3'), c1 = coul('#C9341D'), ci = coul('#6F8CA8');
  const x0 = (B[0] - L / 2) * pas, x1 = (B[1] - L / 2) * pas, y0 = (B[2] - L / 2) * pas, y1 = (B[3] - L / 2) * pas, cad = new Chemin(F.monde, C.encre, 0.011, 4); cad.poser([v3(x0, y0, 0), v3(x1, y0, 0), v3(x1, y1, 0), v3(x0, y1, 0), v3(x0, y0, 0)]);
  F.etiquette('le bloc', C.encre, v3(x0, y1, 0.14), { dx: -14, dy: -24 });
  const P = T.cadre(host, w => w < 480 ? 0.5 : 0.3, [-0.02, 1.02, -0.07, 1.13], 'Entropie du bloc, du reste et du tout au cours du temps.'), e1 = T.etq(P, 'le bloc', 1.01, 0, 'e', BRAISE), e2 = T.etq(P, 'le reste', 1.01, 0, 'e', C.bleu), e3 = T.etq(P, 'le tout', 1.01, 0, 'e', C.encre); T.etq(P, 'entropie', 0.01, 1.08, 's', C.encre);
  const info = T.infos(host, 'Atomes allumés : <b>00 %</b> dans le bloc, <b>00 %</b> ailleurs.<br>Entropie du tout : <b>000 bits</b>, soit <b>+000</b> depuis le départ.'), ctl = T.commandes(host), bs = T.boutons(ctl);
  let n1, n2, credit = 0, hist, ech = 0, m1, m2, S0;
  const s1 = () => lnC(NB, n1) / Math.LN2, s2 = () => lnC(NR, n2) / Math.LN2;
  function depart() { on.fill(0); n1 = n2 = 0; while (n1 < 62) { const k = Math.floor(Math.random() * N); if (dans(k) && !on[k]) { on[k] = 1; n1++; } } while (n2 < 14) { const k = Math.floor(Math.random() * N); if (!dans(k) && !on[k]) { on[k] = 1; n2++; } } m1 = n1; m2 = n2; S0 = s1() + s2(); hist = [[s1(), s2()]]; }
  function passer() { const k = Math.floor(Math.random() * N), i = k % L, j = (k / L) | 0, d = Math.floor(Math.random() * 4), a = i + (d === 0) - (d === 1), c = j + (d === 2) - (d === 3); if (a < 0 || c < 0 || a >= L || c >= L) return; const l = c * L + a; if (on[k] === on[l]) return; on[k] ^= 1; on[l] ^= 1; const u = dans(k), v = dans(l); if (u !== v) { const g = on[k] === (u ? 1 : 0) ? 1 : -1; n1 += g; n2 -= g; } }
  function plaque(f) { for (let k = 0; k < N; k++) { h[k] += ((on[k] ? 1 : 0) - h[k]) * f; mettre(M, k, X(k), Y(k), 0.13 * h[k], 1 + 0.18 * h[k]); M.setColorAt(k, _c.copy(dans(k) ? ci : c0).lerp(c1, h[k])); } M.instanceMatrix.needsUpdate = M.instanceColor.needsUpdate = true; }
  function courbes() {
    const mx = 540, n = hist.length, xs = hist.map((_, i) => 0.86 * i / 400), f = [hist.map(q => q[0] / mx), hist.map(q => q[1] / mx), hist.map(q => (q[0] + q[1]) / mx)]; T.effacer(P); T.trait(P, 0, 0, 1, 0, C.gris, 1); T.trait(P, 0, 0, 0, 1, C.gris, 1);
    [[BRAISE, e1], [C.bleu, e2], [C.encre, e3]].forEach((q, i) => { T.courbe(P, xs, f[i], q[0], i === 2 ? 2.8 : 2); T.rond(P, xs[n - 1], f[i][n - 1], 4, q[0]); let y = f[i][n - 1]; if (i === 2) y = Math.max(y, f[1][n - 1] + 0.11); q[1].pose(xs[n - 1] + 0.015, y, 's'); });
    dire(info, 'Atomes allumés : ' + b(nf(100 * m1 / NB, 0) + ' %') + ' dans le bloc, ' + b(nf(100 * m2 / NR, 0) + ' %') + ' ailleurs.<br>Entropie du tout : ' + b(nf(s1() + s2(), 0) + ' bits') + ', soit ' + b((s1() + s2() >= S0 ? '+' : '−') + nf(Math.abs(s1() + s2() - S0), 0)) + ' depuis le départ.');
  }
  const an = T.animer(host, dt => { credit += dt * N * 14; while (credit >= 1) { passer(); credit--; } m1 += (n1 - m1) * 0.05; m2 += (n2 - m2) * 0.05; plaque(0.22); ech += dt; if (ech > 0.05) { ech = 0; hist.push([s1(), s2()]); if (hist.length > 400) hist.shift(); } courbes(); }, bs);
  D.bouton(bs, '↺ Rallumer le bloc', () => { depart(); an.marche(true); }); depart(); plaque(1); courbes(); T.suivre(P, courbes);
}

/* ================================================================ LES 27 MICRO-ÉTATS */
function Cube(host) {
  const F = figure(host, { label: 'Vingt-sept groupes de trois billes colorées, disposés en cube, puis empilés en sept colonnes selon leur énergie.', ratio: 0.72, hMax: 430, largeur: 600, min: [-2.3, -1, -1.75], max: [2.3, 1, 1.85], cible: [0, 0, 0.05], elev: 9, azim: 0, ombre: false }); if (!F) return; zoom(F, 1.16);
  const E = [], cp = {}, TE = ['#2F8FCB', '#6BA84F', '#D2452F'], rot = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.16, 0, 0.5)), G = new THREE.SphereGeometry(0.1, 24, 16), M = [0, 1, 2].map(k => { const m = new THREE.InstancedMesh(G, mat(TE[k], { roughness: 0.35, envMapIntensity: 0.6 }), 81); m.castShadow = true; m.frustumCulled = false; F.monde.add(m); return m; }), P = [0, 1, 2].map(k => { const m = new THREE.InstancedMesh(G, mat(['#9FC1DA', '#AFCB9F', '#E0A79B'][k], { roughness: 0.6 }), 81); m.frustumCulled = false; F.monde.add(m); return m; });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) { const e = i + j + k; cp[e] = cp[e] || 0; E.push({ n: [i, j, k], e, cube: v3((i - 1) * 1.02, (j - 1) * 1.02, (k - 1) * 1.02).applyQuaternion(rot), pile: v3((e - 3) * 0.64, 0, -1.35 + 0.4 * cp[e]++), f: 1 }); }
  const arr = new THREE.BufferGeometry(); arr.setAttribute('position', new THREE.BufferAttribute(new Float32Array(3 * 8), 3)); arr.setIndex([0, 1, 2, 0, 2, 3, 0, 3, 4, 0, 4, 5, 0, 5, 6]); const tranche = new THREE.Mesh(arr, new THREE.MeshBasicMaterial({ color: '#970E53', transparent: true, opacity: 0.13, side: THREE.DoubleSide, depthWrite: false })); tranche.frustumCulled = false; F.monde.add(tranche);
  const ar = new Chemin(F.monde, '#B9C6D3', 0.009, 12), bord = new Chemin(F.monde, '#970E53', 0.014, 8), noms = []; for (let e = 0; e < 7; e++) { noms.push(F.etiquette((e + 3) + ' J', C.doux, v3((e - 3) * 0.64, 0, -1.68))); noms.push(F.etiquette(b(cp[e]), C.rose, v3((e - 3) * 0.64, 0, -1.35 + 0.4 * cp[e] - 0.07))); }
  let u = 0, but = 0, sel = 3; const info = T.infos(host, 'Énergie totale de 0 J : <b>0 micro-états possibles</b>.<br>Information manquante : log<sub>3</sub> 0 = <b>0,00</b>, sur les 3 qu\'il faut pour tout savoir.'), ctl = T.commandes(host);
  function plan() {                                   // intersection du cube et du plan i + j + k = sel, un peu agrandie
    const a = -1, c = 1, R = [], s = sel - 3, som = []; for (const x of [a, c]) for (const y of [a, c]) for (const z of [a, c]) som.push([x, y, z]);
    for (const p of som) for (let k = 0; k < 3; k++) if (p[k] < 0) { const t = s - (p[0] + p[1] + p[2] - p[k]); if (t >= -1 - 1e-9 && t <= 1 + 1e-9) { const q = p.slice(); q[k] = t; if (!R.some(o => Math.hypot(o[0] - q[0], o[1] - q[1], o[2] - q[2]) < 1e-6)) R.push(q); } }
    const g = s / 3, U = v3(1, -1, 0).normalize(), V = v3(1, 1, -2).normalize(), W = R.map(q => v3(...q).sub(v3(g, g, g))).sort((x, y) => Math.atan2(x.dot(V), x.dot(U)) - Math.atan2(y.dot(V), y.dot(U)));
    return W.map(q => q.multiplyScalar(1.18).add(v3(g, g, g)).multiplyScalar(1.02).applyQuaternion(rot));
  }
  function dessiner(f) {
    const w = doux(u); E.forEach(o => { o.f += ((sel === null || o.e === sel ? 1 : 0) - o.f) * f; const p = o.cube.clone().lerp(o.pile, w), pl = [[-0.095, 0, -0.055], [0.095, 0, -0.055], [0, 0, 0.11]]; o.p = p; o.pl = pl; });
    for (const [X, vif] of [[M, true], [P, false]]) { const c = [0, 0, 0]; E.forEach(o => o.n.forEach((t, i) => { const montre = (o.f > 0.5) === vif; if (!montre) return; const e = 0.55 + 0.45 * o.f; mettre(X[t], c[t]++, o.p.x + o.pl[i][0] * e * 1.05, o.p.y, o.p.z + o.pl[i][2] * e * 1.05, e); })); X.forEach((m, t) => { m.count = c[t]; m.instanceMatrix.needsUpdate = true; }); }
    const cu = w < 0.02, co = [-1, 1]; ar.raz(); if (cu) { const q = (x, y, z) => v3(x * 1.02, y * 1.02, z * 1.02).applyQuaternion(rot); for (const a of co) for (const c of co) { ar.baton(q(-1, a, c), q(1, a, c)); ar.baton(q(a, -1, c), q(a, 1, c)); ar.baton(q(a, c, -1), q(a, c, 1)); } } ar.fin();
    const pl = cu && sel !== null ? plan() : []; tranche.visible = pl.length > 2; bord.poser(pl.length > 2 ? pl.concat([pl[0]]) : []); if (pl.length > 2) { const a = arr.attributes.position; for (let i = 0; i < 8; i++) { const q = pl[Math.min(i, pl.length - 1)]; a.setXYZ(i, q.x, q.y, q.z); } a.needsUpdate = true; }
    noms.forEach(n => { n.voir = w > 0.97; });
  }
  function texte() { const n = sel === null ? 27 : cp[sel]; dire(info, (sel === null ? 'Énergie totale inconnue : ' : 'Énergie totale de ' + (sel + 3) + ' J : ') + b(n + (n > 1 ? ' micro-états possibles' : ' seul micro-état')) + '.<br>Information manquante : log<sub>3</sub> ' + n + ' = ' + b(nf(Math.log(n) / Math.log(3), n === 1 || n === 3 || n === 27 ? 0 : 2)) + ', sur les 3 qu\'il faut pour tout savoir.'); }
  D.slider(ctl, 'énergie totale', 3, 9, 1, 6, x => x + ' J', x => { sel = x - 3; texte(); an.marche(true); });
  const bs = T.boutons(ctl); D.bouton(bs, 'Énergie inconnue', () => { sel = null; texte(); an.marche(true); }); const br = D.bouton(bs, 'Ranger par énergie', () => { but = 1 - but; br.textContent = but ? 'Remettre en cube' : 'Ranger par énergie'; an.marche(true); });
  const an = T.animer(host, dt => { u = clamp(u + Math.sign(but - u) * Math.min(Math.abs(but - u), dt / 1.3), 0, 1); dessiner(0.15); if (u === but && E.every(o => Math.abs(o.f - (sel === null || o.e === sel ? 1 : 0)) < 0.004)) an.marche(false); }, null, true); dessiner(1); texte();
}

/* ================================================================ LA MOLÉCULE CACHÉE */
function Questions(host) {
  const c = 0.5; let L, n = 0, mol, lo, hi, vlo, vhi, der = '', double = false;
  const F = figure(host, { label: 'Une boîte de verre partagée en cellules. La zone dorée, où la molécule peut encore se trouver, se réduit de moitié à chaque question.', ratio: 0.56, hMax: 400, largeur: 620, min: [-2.1, -1.1, -1.1], max: [2.1, 1.1, 1.2], cible: [0, 0, 0], elev: 20, azim: -28, ombre: false }); if (!F) return; zoom(F, 1.15);
  const murs = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: '#8FA3B8', transparent: true, opacity: 0.38 })); F.monde.add(murs); const ar = new Chemin(F.monde, C.encre, 0.012, 12);
  const zone = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mat('#E8A33A', { transparent: true, opacity: 0.38, depthWrite: false, side: THREE.DoubleSide, roughness: 0.6 })), zb = new Chemin(F.monde, C.ocre, 0.016, 12); F.monde.add(zone); const mo = bille(F.monde, 0.13, BRAISE, { roughness: 0.3 });
  const info = T.infos(host, 'Question 0 : est-elle dans la moitié de gauche ? <b>Non.</b><br>Il reste <b>128 cellules</b> possibles.'), ctl = T.commandes(host), bs = T.boutons(ctl), pos = (i, a) => (a - L[i] / 2) * c, boite12 = (ch, a, e) => { ch.raz(); for (const x of [0, 1]) for (const y of [0, 1]) { const q = (X, Y, W) => v3(X ? e[0] : a[0], Y ? e[1] : a[1], W ? e[2] : a[2]); ch.baton(q(0, x, y), q(1, x, y)); ch.baton(q(x, 0, y), q(x, 1, y)); ch.baton(q(x, y, 0), q(x, y, 1)); } ch.fin(); };
  function nouvelle() { L = [double ? 8 : 4, 4, 4]; n = 0; der = ''; mol = L.map(x => Math.floor(Math.random() * x)); lo = [0, 0, 0]; hi = L.slice(); vlo = lo.slice(); vhi = hi.slice(); const P = []; for (let i = 0; i < 3; i++) { const j = (i + 1) % 3, k = (i + 2) % 3; for (let p = 0; p <= L[j]; p++) for (let q = 0; q <= L[k]; q++) for (const s of [0, L[i]]) { const v = [0, 0, 0]; v[i] = s; v[j] = p; v[k] = q; v.forEach((x, m) => P.push(pos(m, x))); } } murs.geometry.dispose(); murs.geometry = new THREE.BufferGeometry(); murs.geometry.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); boite12(ar, [0, 1, 2].map(i => pos(i, 0)), [0, 1, 2].map(i => pos(i, L[i]))); texte(); dessiner(); }
  const reste = () => (hi[0] - lo[0]) * (hi[1] - lo[1]) * (hi[2] - lo[2]);
  function texte() { const r = reste(), t = L[0] * L[1] * L[2]; bq.disabled = r === 1; dire(info, r === 1 ? 'Trouvée en ' + b(n + ' questions') + ', jamais une de plus.<br>Il y avait ' + t + ' cellules, et log<sub>2</sub> ' + t + ' = ' + n + '.' : (n ? 'Question ' + n + ' : ' + der : 'La molécule est quelque part dans la boîte.') + '<br>Il reste ' + b(r + ' cellules') + ' possibles.'); }
  function dessiner() { const a = vlo.map((x, i) => pos(i, x)), e = vhi.map((x, i) => pos(i, x)); zone.position.set((a[0] + e[0]) / 2, (a[1] + e[1]) / 2, (a[2] + e[2]) / 2); zone.scale.set(e[0] - a[0], e[1] - a[1], e[2] - a[2]); boite12(zb, a, e); mo.visible = reste() === 1; mo.position.set(pos(0, mol[0] + 0.5), pos(1, mol[1] + 0.5), pos(2, mol[2] + 0.5)); }
  const bq = D.bouton(bs, 'Poser une question', () => { if (reste() === 1) return; let i = 0; for (let k = 1; k < 3; k++) if (hi[k] - lo[k] > hi[i] - lo[i]) i = k; const m = (lo[i] + hi[i]) / 2, oui = mol[i] < m; if (oui) hi[i] = m; else lo[i] = m; n++; der = 'est-elle dans la moitié ' + ['de gauche', 'de devant', 'du bas'][i] + ' ? ' + b(oui ? 'Oui.' : 'Non.'); texte(); an.marche(true); });
  const bv = D.bouton(bs, 'Doubler le volume', () => { double = !double; bv.textContent = double ? 'Revenir au volume simple' : 'Doubler le volume'; nouvelle(); }); D.bouton(bs, '↺ Autre molécule', nouvelle);
  const an = T.animer(host, () => { let d = 0; for (let i = 0; i < 3; i++) { vlo[i] += (lo[i] - vlo[i]) * 0.16; vhi[i] += (hi[i] - vhi[i]) * 0.16; d += Math.abs(lo[i] - vlo[i]) + Math.abs(hi[i] - vhi[i]); } if (d < 0.004) { vlo = lo.slice(); vhi = hi.slice(); an.marche(false); } dessiner(); }, null, false); nouvelle();
}

/* ================================================================ L'HORIZON PAVÉ DE BITS */
function Horizon(host) {
  const K = 210, NM = 1100, F = figure(host, { label: 'Une sphère noire couverte de petits pavés clairs ou dorés, tous de la même taille. Quand la masse double, le rayon double et le nombre de pavés quadruple.', ratio: 0.62, hMax: 430, largeur: 640, min: [-2.9, -1.5, -2], max: [2.9, 1.5, 2], cible: [0, 0, 0], elev: 14, azim: 0, ombre: false }); if (!F) return;
  const or = coul('#F2B544'), nuit = coul('#31507E'), geo = new THREE.CircleGeometry(0.108, 6), vive = new THREE.Vector3();
  function trou() { const g = new THREE.Group(), M = nuee(g, geo, NM, { roughness: 0.5, ombre: false, side: THREE.DoubleSide }), s = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 40), mat('#070B16', { roughness: 0.4, envMapIntensity: 0.35 })), bits = new Uint8Array(NM).map(() => Math.random() < 0.5 ? 1 : 0); g.add(s); F.monde.add(g); let nb = -1, rr = -1; const t = { g, R: 1, poser(x, y, R) { g.position.set(x, y, 0); g.visible = R > 0.01; if (Math.abs(R - rr) < 1e-4) return; rr = t.R = R; s.scale.setScalar(R * 0.985); nb = Math.min(NM, Math.round(K * R * R)); spirale(nb).forEach((p, k) => { vive.set(p[0], p[1], p[2]); _q.setFromUnitVectors(Z, vive); _m.compose(_p.copy(vive).multiplyScalar(R * 1.004), _q, _s.setScalar(1)); M.setMatrixAt(k, _m); M.setColorAt(k, _c.copy(bits[k] ? or : nuit)); }); M.count = nb; M.instanceMatrix.needsUpdate = M.instanceColor.needsUpdate = true; }, scintille(n) { for (let i = 0; i < n; i++) { const k = Math.floor(Math.random() * nb); bits[k] ^= 1; M.setColorAt(k, _c.copy(bits[k] ? or : nuit)); } M.instanceColor.needsUpdate = true; }, n: () => nb }; return t; }
  const A = trou(), Bt = trou(), obj = bille(F.monde, 0.12, BRAISE, { emissive: BRAISE, emissiveIntensity: 0.25 }); let m = 1, aff = 1, mode = 0, t = 0, n0 = 0, rg = 0; obj.visible = false; Bt.poser(0, 0, 0);
  const info = T.infos(host, 'Deux horizons de 210 pavés : 420 en tout. Après la fusion : <b>710 pavés</b>.<br>Leur entropie a augmenté, et rien ne pourra la ramener en arrière.'), ctl = T.commandes(host);
  const s = D.slider(ctl, 'masse du trou noir', 0.5, 2, 0.05, m, x => '× ' + nf(x, 2), x => { m = x; mode = 0; aff = x; Bt.poser(0, 0, 0); A.poser(0, 0, x); obj.visible = false; texte(); }), bs = T.boutons(ctl);
  function texte() { if (mode === 2) return dire(info, t < 3.4 ? 'Deux horizons de ' + n0 + ' pavés : ' + b(2 * n0 + ' en tout') + '.<br>Ils tournent, perdent de l\'énergie en ondes gravitationnelles et se rapprochent.' : 'Après la fusion : ' + b(A.n() + ' pavés') + ' au lieu de ' + 2 * n0 + '.<br>L\'entropie a augmenté, et rien ne pourra la ramener en arrière.'); dire(info, 'Masse × ' + nf(aff, 2) + ', rayon × ' + nf(aff, 2) + ', et l\'entropie est de ' + b(milliers(A.n()) + ' pavés') + ' (× ' + nf(aff * aff, 2) + ').<br>Le volume, lui, a été multiplié par ' + nf(aff * aff * aff, 2) + ' : il ne compte pas.'); }
  D.bouton(bs, 'Jeter un objet', () => { if (m > 1.9 || mode === 2) { m = 1; aff = 1; Bt.poser(0, 0, 0); A.poser(0, 0, 1); } mode = 1; t = 0; s.set(m); texte(); an.marche(true); }); D.bouton(bs, 'Fusionner deux trous noirs', () => { mode = 2; t = 0; obj.visible = false; m = aff = 1; s.set(1); an.marche(true); });
  const an = T.animer(host, dt => {
    rg += dt; if (rg > 0.09) { rg = 0; A.scintille(Math.ceil(A.n() / 60)); if (Bt.g.visible) Bt.scintille(4); }
    if (mode === 1) { t += dt; const u = t / 1.5, R0 = A.R, d = 2.9 - (2.9 - R0) * u * u; obj.visible = u < 1; obj.position.set(d * Math.cos(0.5 - 0.5 * u), -0.3, d * Math.sin(0.5 - 0.5 * u)); if (u >= 1) { m = Math.min(2, m + 0.1); s.set(m); mode = 3; } }
    else if (mode === 3) { aff += (m - aff) * 0.1; if (Math.abs(m - aff) < 0.002) { aff = m; mode = 0; } A.poser(0, 0, aff); texte(); }
    else if (mode === 2) { t += dt; n0 = K; const u = Math.min(1, t / 3.4), d = 0.62 + 1.25 * Math.pow(1 - u, 0.45), a = 1.2 * t + 9 * (1 - Math.pow(1 - u, 0.4)); if (u < 1) { A.poser(d * Math.cos(a), d * Math.sin(a), 1); Bt.poser(-d * Math.cos(a), -d * Math.sin(a), 1); } else { Bt.poser(0, 0, 0); const w = Math.min(1, (t - 3.4) / 0.5); A.poser(0, 0, 1.55 + 0.27 * doux(w) + 0.05 * Math.exp(-3 * (t - 3.4)) * Math.sin(18 * t)); } texte(); if (t > 6) { mode = 4; A.poser(0, 0, 1.82); } }
  }, null);
  A.poser(0, 0, 1); texte();
}

/* ================================================================ L'OMBRE SUR LE BORD
   Boule de Poincaré. Un point x de l'intérieur répond sur le bord par K = ((1 - r²)/|x - ξ|²)², de somme constante :
   la moitié du signal tient dans une calotte d'angle arccos(2r/(1 + r²)). */
function Ombre(host) {
  const N = 2600, pts = spirale(N), F = figure(host, { label: 'Une sphère de petits pixels entoure un objet. Plus l\'objet est profond, plus la tache allumée sur la sphère est large.', ratio: 0.72, hMax: 460, largeur: 600, min: [-1, -1, -0.95], max: [1, 1, 0.95], cible: [0, 0, 0], elev: 12, azim: 0, ombre: false }); if (!F) return;
  const M = nuee(F.monde, new THREE.CircleGeometry(0.027, 10), N, { ombre: false }), gris = coul('#B4C3D2'), c1 = coul('#D9480F'), c2 = coul('#00857B'), q = pts.map(p => new THREE.Quaternion().setFromUnitVectors(Z, v3(...p)));
  // pixels sans éclairage : vifs de notre côté de la sphère, pâles de l'autre
  M.material = new THREE.MeshBasicMaterial({ color: '#ffffff' }); const dos = new THREE.InstancedMesh(M.geometry, new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.BackSide, transparent: true, opacity: 0.32, depthWrite: false }), N); dos.instanceMatrix = M.instanceMatrix; dos.instanceColor = M.instanceColor; dos.frustumCulled = false; dos.renderOrder = -1; F.monde.add(dos);
  const dir = v3(0.62, -0.72, 0.3).normalize(), dir2 = v3(-0.72, -0.62, -0.32).normalize(), o1 = bille(F.monde, 1, '#E8590C', { roughness: 0.3 }), o2 = bille(F.monde, 1, '#00A396', { roughness: 0.3 }), fil = new Chemin(F.monde, '#94A3B8', 0.006, 1), fil2 = new Chemin(F.monde, '#94A3B8', 0.006, 1);
  const voile = new THREE.Mesh(new THREE.SphereGeometry(0.985, 64, 40), verre('#C9DDEE', 0.02, 0.5)); voile.renderOrder = 4; F.monde.add(voile);
  let z = 0.55, deux = false; const info = T.infos(host, 'L\'objet orange est au centre : sa trace couvre <b>toute la sphère</b>.<br>La moitié du signal tient sur <b>50,0 %</b> des pixels.'), ctl = T.commandes(host);
  const rayon = p => Math.tanh((1 - p) * 1.75 + 0.0001);                     // profondeur -> rayon : pas régulier en distance hyperbolique
  function dessiner() {
    const r = rayon(z), x1 = dir.clone().multiplyScalar(r), r2 = 0.86, x2 = dir2.clone().multiplyScalar(r2), mx = Math.pow((1 + r) / (1 - r), 2), mx2 = Math.pow((1 + r2) / (1 - r2), 2), p = v3(0, 0, 0);
    pts.forEach((a, k) => { p.set(a[0], a[1], a[2]); const k1 = Math.pow((1 - r * r) / p.distanceToSquared(x1), 2) / mx, k2 = deux ? Math.pow((1 - r2 * r2) / p.distanceToSquared(x2), 2) / mx2 : 0, f1 = Math.pow(k1, 0.6), f2 = Math.pow(k2, 0.6), f = Math.min(1, f1 + f2); _m.compose(p, q[k], _s.setScalar(0.5 + 0.75 * f)); M.setMatrixAt(k, _m); _c.copy(gris); if (f1 > f2) _c.lerp(c1, Math.min(1, f1)); else _c.lerp(c2, Math.min(1, f2)); M.setColorAt(k, _c); }); M.instanceMatrix.needsUpdate = M.instanceColor.needsUpdate = true;
    o1.position.copy(x1); o1.scale.setScalar(Math.max(0.018, 0.15 * (1 - r * r))); o2.visible = deux; o2.position.copy(x2); o2.scale.setScalar(0.15 * (1 - r2 * r2)); fil.poser([x1, dir]); fil2.poser(deux ? [x2, dir2] : []);
    const part = 50 * (1 - 2 * r / (1 + r * r)); dire(info, (z > 0.97 ? 'L\'objet orange est au centre : sa trace couvre ' + b('toute la sphère') + '.' : z < 0.2 ? 'L\'objet orange est tout près du bord : sa trace est ' + b('petite et nette') + '.' : 'L\'objet orange s\'enfonce : sa trace ' + b('s\'étale') + '.') + '<br>La moitié du signal tient sur ' + b(nf(part, part < 1 ? 2 : 1) + ' %') + ' des pixels.');
  }
  D.slider(ctl, 'profondeur de l\'objet orange', 0.05, 1, 0.01, z, x => nf(100 * x, 0) + ' %', x => { z = x; dessiner(); }); const bs = T.boutons(ctl), bt = D.bouton(bs, 'Ajouter un second objet', () => { deux = !deux; bt.textContent = deux ? 'Retirer le second objet' : 'Ajouter un second objet'; dessiner(); }); dessiner();
}

T.poser({ 'en-univers': Univers, 'en-cube': Cube, 'en-questions': Questions, 'en-horizon': Horizon, 'en-ombre': Ombre });
