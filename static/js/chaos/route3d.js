/* Chaos, page « La route vers le chaos » : le figuier dressé sur l'ensemble de Mandelbrot.
   Conteneur (rempli par ce script) :  ro-mandel
   La règle x → r x (1 − x) devient z → z² + c en posant z = r (1/2 − x), d'où c = r/2 − r²/4. Hauteur dessinée : −z, qui croît avec x.
   L'axe réel est tourné pour que r croisse vers la droite. Nécessite dynsys.js et tqc/commun.js, chargés avant. */
import { D, T, THREE, v3, mat, fr, bille, figure, tamiser, Tirets, Chemin, poser3d } from './outils3d.js';

const { C } = T, { nf } = D, PER = { 1: '#2F80B5', 2: '#C2447A', 3: '#1E9A7B', 4: '#D98A1F', 5: '#7C5CBF', 6: '#C0504D', 8: '#8A6D1D' }, COUL = p => PER[p] || (p ? '#7C5CBF' : '#475569'), S = h => '<span class="sym">' + h + '</span>';
const X = a => -(a + 0.72), H = z => 1.02 - 0.4 * z;

/* suite issue de 0 : 0 si elle s'échappe, sinon [période (0 si aucune ≤ pmax), z] */
function suite(a, b, n, pmax, eps) {
  let x = 0, y = 0, k; for (k = 0; k < n; k++) { const q = x * x - y * y + a; y = 2 * x * y + b; x = q; if (x * x + y * y > 4) return k - n; }
  let u = x, v = y; for (k = 1; k <= pmax; k++) { const q = u * u - v * v + a; v = 2 * u * v + b; u = q; if (Math.abs(u - x) + Math.abs(v - y) < eps) return [k, x, y]; } return [0, x, y];
}
const coeur = (a, b) => { const q = (a - 0.25) ** 2 + b * b; return q * (q + a - 0.25) < 0.25 * b * b; }, disque = (a, b) => (a + 1) ** 2 + b * b < 0.0625;

function Mandel(host) {
  const F = figure(host, { label: 'Le figuier dressé au-dessus de l\'ensemble de Mandelbrot : chaque bourgeon est sous une fourche', ratio: 0.72, hMax: 500, min: [-1.05, -0.75, 0], max: [1.25, 0.75, 1.75], cible: [0.08, 0, 0.8], elev: 22, azim: 24, ombre: false }); if (!F) return;
  tamiser(F);
  /* le sol : l'ensemble de Mandelbrot, coloré selon le nombre de valeurs du cycle */
  const w = 720, h = 640, A0 = -2.1, A1 = 0.6, B1 = 1.2, cv = document.createElement('canvas'), g = cv.getContext('2d'), im = g.createImageData(w, h); cv.width = w; cv.height = h; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const sol = new THREE.Mesh(new THREE.PlaneGeometry(A1 - A0, 2 * B1), new THREE.MeshBasicMaterial({ map: tx, transparent: true, side: THREE.DoubleSide, depthWrite: false })); sol.position.set(X((A0 + A1) / 2), 0, 0); sol.renderOrder = -2; F.monde.add(sol);
  const rgb = c => { const q = parseInt(c.slice(1), 16); return [q >> 16, q >> 8 & 255, q & 255]; }, COL = {}; const col = p => COL[p] || (COL[p] = rgb(COUL(p)).map(v => Math.round(v + (255 - v) * 0.38)));
  const lignes = function* () {
    for (let j = 0; j < h / 2; j++) {
      const b = B1 * (1 - 2 * (j + 0.5) / h); for (let i = 0; i < w; i++) {
        const a = A1 - (A1 - A0) * (i + 0.5) / w, s = coeur(a, b) ? [1] : disque(a, b) ? [2] : suite(a, b, 260, 8, 2e-3); let c, o = 255; if (typeof s === 'number') { const n = s + 260; c = [71, 105, 140]; o = n < 4 ? 0 : Math.min(230, 1.3 * (n - 3) * (n - 3)); } else c = col(s[0]);
        [j, h - 1 - j].forEach(J => { const k = 4 * (J * w + i); im.data[k] = c[0]; im.data[k + 1] = c[1]; im.data[k + 2] = c[2]; im.data[k + 3] = o; });
      } if (j % 16 === 15) { g.putImageData(im, 0, 0); tx.needsUpdate = true; yield; }
    }
  };
  /* nuages de points : le figuier (c réel), puis l'ensemble entier */
  const rond = document.createElement('canvas'), q0 = rond.getContext('2d'); rond.width = rond.height = 32; q0.fillStyle = '#fff'; q0.beginPath(); q0.arc(16, 16, 14, 0, D.TAU); q0.fill(); const trond = new THREE.CanvasTexture(rond);
  function nuage(max, taille) {
    const p = new Float32Array(3 * max), c = new Float32Array(3 * max), geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(p, 3)); geo.setAttribute('color', new THREE.BufferAttribute(c, 3)); geo.setDrawRange(0, 0);
    const m = new THREE.Points(geo, new THREE.PointsMaterial({ size: taille, vertexColors: true, map: trond, alphaTest: 0.4 })); m.frustumCulled = false; F.monde.add(m); let k = 0; const t = {};
    return { m, point(x, y, z, per) { if (k >= max) return; const q = t[per] || (t[per] = new THREE.Color(COUL(per))); p[3 * k] = x; p[3 * k + 1] = y; p[3 * k + 2] = z; c[3 * k] = q.r; c[3 * k + 1] = q.g; c[3 * k + 2] = q.b; k++; }, fin() { geo.attributes.position.needsUpdate = geo.attributes.color.needsUpdate = true; geo.setDrawRange(0, k); } };
  }
  const fig = nuage(150000, 0.0085), tout = nuage(90000, 0.0095), arbre = function* () {
    const N = 1100; for (let i = 0; i < N; i++) { const a = 0.25 - 2.25 * (i + 0.5) / N; let s = suite(a, 0, 1500, 32, 1e-5), x = s[1]; const p = s[0], n = p || 190; for (let k = 0; k < n; k++) { fig.point(X(a), 0, H(x), p); x = x * x + a; } if (i % 25 === 24) { fig.fin(); yield; } } fig.fin();
  }, foret = function* () {
    const e = 0.0085; for (let i = 0; i * e < 2.05; i++) { const a = 0.4 - i * e; for (let j = 1; j * e < 1.15; j++) { const b = j * e, s = suite(a, b, 700, 8, 1e-3); if (typeof s === 'number' || !s[0]) continue; let x = s[1], y = s[2]; for (let k = 0; k < s[0]; k++) { tout.point(X(a), b, H(x), s[0]); tout.point(X(a), -b, H(x), s[0]); const q = x * x - y * y + a; y = 2 * x * y + b; x = q; } } if (i % 5 === 4) { tout.fin(); yield; } } tout.fin();
  };
  /* les premières branches, en trait plein : [période, c au début, c à la fin] */
  [[1, 0.25, -0.75, 0.011], [2, -0.75, -1.25, 0.011], [4, -1.25, -1.36809, 0.008], [8, -1.36809, -1.39405, 0.006]].forEach(q => {
    const B = Array.from({ length: q[0] }, () => []), n = 48; for (let i = 0; i <= n; i++) { const a = q[1] + (q[2] - q[1]) * (0.0004 + 0.9992 * (0.5 - 0.5 * Math.cos(Math.PI * i / n))); let x = suite(a, 0, 12000, 1, 0)[1]; const Vs = []; for (let k = 0; k < q[0]; k++) { Vs.push(x); x = x * x + a; } Vs.sort((u, v) => u - v).forEach((z, k) => B[k].push(v3(X(a), 0, H(z)))); }
    B.forEach(l => new Chemin(F.monde, COUL(q[0]), q[3], n).poser(l));
  });
  const taches = [arbre(), lignes(), foret()]; tout.m.visible = false;
  /* repères verticaux sous les premières fourches */
  const rep = new Tirets(F.monde, '#64748B', 0.0045, 0.05); rep.poser([[-0.75, H(-0.5)], [-1.25, H(0.207)], [-1.25, H(-1.207)]].map(q => [v3(X(q[0]), 0, 0.004), v3(X(q[0]), 0, q[1])]));
  const tige = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1, 12), mat(C.ocre)); tige.rotation.x = Math.PI / 2; F.monde.add(tige); const pied = bille(F.monde, 0.035, C.ocre), bs = Array.from({ length: 8 }, () => bille(F.monde, 0.032, '#ffffff'));
  const info = T.infos(host, S('<i>r</i> = 3,840') + ', soit ' + S('<i>c</i> = −1,766') + '. Une petite copie de l\'ensemble&nbsp;: la population revient tous les 3 ans.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl); let r = 3.2, monte = false;
  const sr = D.slider(gr, S('<i>r</i>'), 1, 4, 0.002, r, v => nf(v, 3), v => { r = v; monte = false; an.marche(false); poser(); });
  T.choix(b, [[0, 'Le figuier'], [1, 'Tout l\'ensemble']], 0, v => { tout.m.visible = !!v; }); D.bouton(b, 'Copie de trois', () => { r = 3.84; sr.set(r); monte = false; an.marche(false); poser(); });
  function poser() {
    const c = r / 2 - r * r / 4, s = suite(c, 0, 4000, 32, 1e-6), p = s[0], x0 = X(c); let x = s[1], haut = 0; const V = []; for (let k = 0; k < (p && p <= 8 ? p : 60); k++) { V.push(x); haut = Math.max(haut, H(x)); x = x * x + c; }
    pied.position.set(x0, 0, 0); tige.position.set(x0, 0, haut / 2); tige.scale.y = haut; bs.forEach((m, k) => { m.visible = !!p && p <= 8 && k < p; if (m.visible) { m.position.set(x0, 0, H(V[k])); m.material.color.set(COUL(p)); } });
    info.innerHTML = fr(S('<i>r</i> = ' + nf(r, 3)) + ', soit ' + S('<i>c</i> = ' + nf(c, 3).replace('-', '−')) + '. ' + (p === 1 ? 'Le grand cœur : une seule valeur.' : p === 2 ? 'Le disque voisin : la population alterne entre deux valeurs.' : p === 3 ? 'Une petite copie de l\'ensemble : la population revient tous les 3 ans.' : p ? 'Un petit bourgeon : ' + p + ' valeurs.' : 'Sur l\'antenne, hors des bourgeons : le chaos.'));
  }
  const prep = T.animer(host, () => { const a = performance.now(); while (taches.length && performance.now() - a < 10) if (taches[0].next().done) taches.shift(); prep.anime = taches.length > 0; }, null, true);   // calcul par petits bouts
  const an = T.animer(host, dt => { if (!monte) { monte = true; if (r > 3.99) r = 1; } r += dt * (r < 2.9 ? 0.35 : 0.12); if (r >= 4) { r = 4; an.marche(false); } sr.set(r); poser(); }, b, false);
  poser();
}

poser3d({ 'ro-mandel': Mandel });
