/* ER = EPR (physique/quantique/erepr) : er-pont et er-decoud en 3D. Nécessite outils3d.js.
   er-pont : coupes de Kruskal, exactes ; er-decoud : l'aire du col proportionnelle au nombre de fils (une image, pas un calcul) */
import { D, T, Q, fr, THREE, v3, mat, verre, bille, figure, Anneau, Chemin, Revolution } from './outils3d.js';

const { C } = T, { nf } = D, { b } = Q, LUM = '#E0A21B';

/* ---------- le goulot se referme devant le photon ----------
   Unités 2GM/c² = 1. Sur la coupe T = cste des coordonnées de Kruskal, (r-1)e^r = X²-T², et la métrique est
   ds² = (4/r)e^{-r} dX² + r² dφ² : on la plonge en intégrant dz² = ds² - dr². */
function rayon(q) { let r = q > 0 ? 1 + Math.log(1 + q) * 0.6 : Math.max(0.02, 1 - Math.sqrt(Math.min(1, -q)) * 0.98); for (let k = 0; k < 30; k++) { const e = Math.exp(r), d = ((r - 1) * e - q) / (r * e); r = Math.max(0.004, r - d); if (Math.abs(d) < 1e-7) break; } return r; }
const N = 150, XM = 3.4, xs = Array.from({ length: N + 1 }, (_, i) => { const u = i / N; return XM * (0.3 * u + 0.7 * u * u * u); });   // pas serré près du goulot
function profil(t) {
  const P = [[0, rayon(-t * t)]]; let z = 0;
  for (let i = 1; i <= N; i++) { const h = xs[i] - xs[i - 1], m = xs[i] - h / 2, rm = rayon(m * m - t * t), dr = 2 * m / (rm * Math.exp(rm)); z += Math.sqrt(Math.max(0, 4 / rm * Math.exp(-rm) - dr * dr)) * h; P.push([z, rayon(xs[i] * xs[i] - t * t)]); }
  return P;
}
function lire(P, X) { const a = Math.min(XM - 1e-9, Math.abs(X)); let j = 0, k = N; while (k - j > 1) { const m = (j + k) >> 1; if (xs[m] <= a) j = m; else k = m; } const f = (a - xs[j]) / (xs[k] - xs[j]), z = Q.mel(P[j][0], P[k][0], f), r = Q.mel(P[j][1], P[k][1], f); return [X < 0 ? -z : z, r]; }

function Pont(host) {
  let c0 = 0.55, t = 0, pause = 0, an; const fin = 0.985, AN = 2.35;
  const F = figure(host, { label: 'Le pont d\'Einstein et Rosen vu comme une surface : deux évasements reliés par un goulot qui se resserre pendant qu\'un photon tente de le traverser.', ratio: 0.62, hMax: 440, min: [-3.1, -1.9, -2.1], max: [3.1, 1.9, 2.1], cible: [0, 0, 0], elev: 20, azim: 28 });
  if (!F) return;
  const surf = new Revolution(F.monde, 2 * N + 1, mat('#ffffff', { side: THREE.DoubleSide, roughness: 0.7, envMapIntensity: 0.55, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }), ['#E08DB5', '#E3BFDB', '#D9D2EA', '#B4D0E8', '#74AEDA']); surf.mesh.castShadow = true;
  // quadrillage de la surface : cercles et génératrices
  const NC = 9, NG = 24, seg = 72, gl = new THREE.BufferGeometry(), pl = new Float32Array(3 * 2 * ((2 * NC + 1) * seg + NG * 2 * N)); gl.setAttribute('position', new THREE.BufferAttribute(pl, 3));
  const grille = new THREE.LineSegments(gl, new THREE.LineBasicMaterial({ color: '#64748B', transparent: true, opacity: 0.32 })); grille.frustumCulled = false; F.monde.add(grille);
  const col = new Anneau(F.monde, C.encre, 0.02), hA = new Anneau(F.monde, C.rose, 0.024, true), hB = new Anneau(F.monde, C.bleu, 0.024, true), bA = new Anneau(F.monde, '#C98AA9', 0.014), bB = new Anneau(F.monde, '#7FA9C7', 0.014);
  const ph = bille(F.monde, 0.095, LUM, { emissive: LUM, emissiveIntensity: 0.55 }), queue = Array.from({ length: 12 }, (_, k) => bille(F.monde, 0.075 * (1 - k / 14), LUM, { emissive: LUM, emissiveIntensity: 0.5, transparent: true, opacity: 0.6 - 0.045 * k }));
  let P = profil(0); const sur = (X, e = 0) => { const p = lire(P, X); return v3(p[0], (p[1] + e) * Math.cos(AN), (p[1] + e) * Math.sin(AN)); };
  F.etiquette('côté Alice', C.rose, () => v3(-P[N][0], 0, P[N][1]), { dy: -14 }); F.etiquette('côté Bob', C.bleu, () => v3(P[N][0], 0, P[N][1]), { dy: -14 });
  const info = T.infos(host, 'Le photon a passé le goulot, mais la sortie s\'éloigne plus vite que lui.<br>Rayon du goulot : <b>0,00</b> fois celui de l\'horizon.'), ctl = T.commandes(host);
  function dessiner() {
    P = profil(t); const xp = t - c0, tout = []; let i, j, o = 0;
    for (i = N; i > 0; i--) tout.push([-P[i][0], P[i][1]]); for (i = 0; i <= N; i++) tout.push(P[i]); surf.poser(tout);
    const pt = (p, a) => { pl[o++] = p[0]; pl[o++] = p[1] * Math.cos(a); pl[o++] = p[1] * Math.sin(a); };
    for (i = -NC; i <= NC; i++) { const p = lire(P, i * XM / NC * 0.999); for (j = 0; j < seg; j++) { pt(p, D.TAU * j / seg); pt(p, D.TAU * (j + 1) / seg); } }
    for (j = 0; j < NG; j++) for (i = 0; i < 2 * N; i++) { pt(tout[i], D.TAU * j / NG); pt(tout[i + 1], D.TAU * j / NG); }
    gl.attributes.position.needsUpdate = true;
    col.poser(0, P[0][1]); bA.poser(-P[N][0], P[N][1]); bB.poser(P[N][0], P[N][1]); hA.voir(t > 0.02); hB.voir(t > 0.02); const h = lire(P, t); hA.poser(-h[0], h[1]); hB.poser(h[0], h[1]);
    ph.position.copy(sur(xp, 0.05)); queue.forEach((q, k) => { const x = xp - 0.035 * (k + 1); q.visible = x > -c0; q.position.copy(sur(x, 0.04)); });
    info.innerHTML = fr((t >= fin - 1e-6 ? 'Le goulot s\'est pincé. ' + (xp > 0 ? 'Le photon l\'avait passé, mais n\'est jamais ressorti.' : 'Le photon est arrivé trop tard.') : xp < -t ? 'Le photon approche de l\'horizon d\'Alice.' : xp < 0 ? 'Il est entré : le voilà dans le pont.' : 'Il a passé le goulot, mais la sortie s\'éloigne plus vite que lui.') + '<br>Rayon du goulot : ' + b(nf(P[0][1], 2)) + ' fois celui de l\'horizon.');
  }
  const bs = T.boutons(ctl); D.bouton(bs, '↺ Relancer le photon', () => { t = 0; pause = 0; an.marche(true); });
  D.slider(ctl, 'avance du photon', 0.05, 0.95, 0.05, 1 - c0, x => nf(x, 2), x => { c0 = 1 - x; t = 0; pause = 0; dessiner(); });
  an = T.animer(host, dt => { if (t < fin) t = Math.min(fin, t + 0.17 * dt); else { pause += dt; if (pause > 3) { t = 0; pause = 0; } else return; } dessiner(); }, bs); if (!an.anime) t = 0.8; dessiner();
}

/* ---------- découdre l'espace ----------
   Les fils sont rangés en disque au milieu, chacun occupant la même aire : le col, serré autour d'eux, a une aire proportionnelle à leur nombre. */
function Decoud(host) {
  let a = 1; const NF = 24, R = 1.05, W = 0.92, M = 260;
  const F = figure(host, { label: 'Un espace d\'un seul tenant, cousu par des fils d\'intrication. Quand on retire les fils, le col s\'amincit, s\'allonge et finit par rompre.', ratio: 0.5, hMax: 380, min: [-3.05, -1, -1.08], max: [3.05, 1, 1.25], cible: [0, 0, 0.04], elev: 16, azim: 24 });
  if (!F) return;
  const peau = new Revolution(F.monde, M + 1, verre('#ffffff', 0.34, 1, { side: THREE.FrontSide, envMapIntensity: 0.55, roughness: 0.6 }), ['#DB7FAB', '#D79CC4', '#B3A2D6', '#8FBBE0', '#62A3D3']); peau.mesh.castShadow = true; peau.mesh.renderOrder = 4;
  const fils = new Chemin(F.monde, '#7C5FB0', 0.014, NF * 26), bouts = [C.rose, C.bleu].map(c => Array.from({ length: NF }, () => bille(F.monde, 0.036, c)));
  const col = new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshBasicMaterial({ color: C.violet, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false })); col.rotation.y = Math.PI / 2; F.monde.add(col);
  const bord = new Anneau(F.monde, C.violet, 0.014); let cx = R;
  F.etiquette('moitié gauche', C.rose, () => v3(-cx - 0.45, 0, R), { dy: -15 }); F.etiquette('moitié droite', C.bleu, () => v3(cx + 0.45, 0, R), { dy: -15 });
  const info = T.infos(host, 'Fils d\'intrication entre les deux moitiés : <b>24</b>. Aire du col : <b>100 %</b>. L\'espace est d\'un seul tenant.'), ctl = T.commandes(host);
  function dessiner() {
    const n = Math.round(NF * a), f = n / NF, dl = f > 0 ? Math.min(0.9, 0.24 * -Math.log(f)) : 0.95, w = W * Math.sqrt(f), P = []; cx = R + dl; const demi = cx + R;
    const prof = x => { const u = Math.abs(x), d = Math.abs(u - cx), s = d < R ? Math.sqrt(R * R - d * d) : 0; return f === 0 ? s : u < cx ? Math.max(s, w + (R - w) * Math.pow(u / cx, 2 + 2.2 * (1 - f))) : s; };
    for (let k = 0; k <= M; k++) { const s = Math.PI * k / M, x = f > 0 ? -demi * Math.cos(s) : k <= M / 2 ? -cx - R * Math.cos(2 * s) : cx + R * Math.cos(2 * (Math.PI - s)); P.push([x, prof(x)]); } if (f === 0) P[M / 2 + 1] = [cx - R, 0]; peau.poser(P);
    fils.raz(); for (let k = 0; k < NF; k++) {
      const vu = k < n; bouts.forEach(l => { l[k].visible = vu; }); if (!vu) continue;
      const ro = 0.86 * W * Math.sqrt((k + 0.5) / NF), an = k * 2.399963, X = cx - 0.05 - 0.3 * ro, L = []; for (let j = 0; j <= 24; j++) { const s = -1 + j / 12, q = ro * (1 + 0.12 * s * s); L.push(v3(X * s, q * Math.cos(an), q * Math.sin(an))); }
      for (let j = 1; j <= 24; j++) fils.baton(L[j - 1], L[j]); bouts[0][k].position.copy(L[0]); bouts[1][k].position.copy(L[24]);
    } fils.fin();
    col.visible = n > 0; col.scale.set(w, w, 1); bord.voir(n > 0); bord.poser(0, w);
    info.innerHTML = fr('Fils d\'intrication entre les deux moitiés : ' + b(n) + '. ' + (n ? 'Aire du col : ' + b(Q.pct(f)) + '. ' + (f < 0.999 ? 'Les deux moitiés s\'éloignent.' : 'L\'espace est d\'un seul tenant.') : b('Deux espaces séparés') + ' : aucun chemin ne va plus de l\'un à l\'autre.'));
  }
  D.slider(ctl, 'intrication entre les deux moitiés', 0, 1, 1 / NF, a, x => Q.pct(x), x => { a = x; dessiner(); }); dessiner();
}
T.poser({ 'er-pont': Pont, 'er-decoud': Decoud });
