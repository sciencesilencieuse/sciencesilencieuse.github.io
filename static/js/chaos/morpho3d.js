/* Chaos, page « Morphogenèse » : un corps qui s'amincit, et le motif de Turing qui y naît.
   Conteneur (rempli par ce script) :  mp-corps
   Modèle de Barrio, Varea, Aragón et Maini (1999) sur une surface de révolution : longueur s le long de l'axe (pas de 1), angle a autour.
   La diffusion autour de l'axe est implicite : la queue est si mince qu'un schéma explicite y serait instable.
   Nécessite dynsys.js et tqc/commun.js, chargés avant. */
import { D, T, THREE, fr, figure, tamiser, poser3d } from './outils3d.js';

const { nf } = D, NS = 200, NT = 96, DT = 0.1, DU = 1.032, DV = 2, AL = 0.899, BE = -0.91, GA = -0.899, R1 = 0.8, R2 = 0.25;

function Corps(host) {
  const F = figure(host, { label: 'Un corps large prolongé par une queue mince ; des taches naissent sur le corps et des anneaux sur la queue', ratio: 0.46, hMax: 380, min: [-1.12, -0.2, -0.18], max: [1.05, 0.2, 0.68], cible: [-0.05, 0, 0.2], elev: 14, azim: 14 }); if (!F) return;
  tamiser(F);
  const n = NS * NT, r = new Float64Array(NS), rh = new Float64Array(NS + 1), cu = [], cv = []; let U = new Float32Array(n), V = new Float32Array(n), U2 = new Float32Array(n), V2 = new Float32Array(n), corps = 14.5, queue = 2, t = 0;
  function forme() {
    for (let i = 0; i < NS; i++) {
      const s = i + 0.5, c = Math.min(1, Math.max(0, (s - 92) / 40)), m = corps > queue ? 0.5 * (1 + Math.cos(Math.PI * c)) : 1 - 0.5 * (1 - Math.cos(Math.PI * c)), q = 1 - Math.min(1, s / 13), e = 1 - Math.min(1, (NS - s) / Math.max(3, queue));
      r[i] = Math.max(0.5, (queue + (corps - queue) * m) * Math.sqrt(1 - q * q) * Math.sqrt(1 - e * e));
    }
    for (let i = 1; i < NS; i++) rh[i] = (r[i] + r[i - 1]) / 2;
    [[cu, DU], [cv, DV]].forEach(o => { for (let i = 0; i < NS; i++) { const a = DT * o[1] / Math.pow(r[i] * D.TAU / NT, 2), p = (1 + 2 * a - Math.sqrt(1 + 4 * a)) / (2 * a); o[0][i] = [p, p / a, 1 / (1 - Math.pow(p, NT))]; } });
  }
  /* (1 − a Δ) x = b sur un cercle, en deux balayages */
  function anneau(X, o, c) {
    const [p, g, w] = c; let y = 0, j, q = 1; for (j = 0; j < NT; j++) { y += q * X[o + (NT - j) % NT]; q *= p; } y *= w; X[o] = y; for (j = 1; j < NT; j++) { y = X[o + j] + p * y; X[o + j] = y; }
    y = 0; q = 1; for (j = 0; j < NT; j++) { y += q * X[o + j]; q *= p; } y *= w; const y0 = y; for (j = NT - 1; j > 0; j--) { y = X[o + j] + p * y; X[o + j] = y * g; } X[o] = y0 * g;
  }
  function pas() {
    for (let i = 0; i < NS; i++) {
      const a = i ? rh[i] / r[i] : 0, b = i < NS - 1 ? rh[i + 1] / r[i] : 0, o = i * NT, m = i ? o - NT : o, p = i < NS - 1 ? o + NT : o;
      for (let j = 0; j < NT; j++) { const u = U[o + j], v = V[o + j], w = R1 * u * v * v, z = R2 * u * v; U2[o + j] = u + DT * (DU * (a * (U[m + j] - u) + b * (U[p + j] - u)) + AL * (u - w) + v - z); V2[o + j] = v + DT * (DV * (a * (V[m + j] - v) + b * (V[p + j] - v)) + BE * v + AL * w + GA * u + z); }
      anneau(U2, o, cu[i]); anneau(V2, o, cv[i]);
    }
    [U, U2] = [U2, U]; [V, V2] = [V2, V]; t += DT;
  }
  /* surface : axe légèrement relevé vers la queue */
  const M = 48, k = 0.0118, geo = new THREE.BufferGeometry(), nb = (NS + 2) * (M + 1), pos = new Float32Array(3 * nb), nor = new Float32Array(3 * nb), uv = new Float32Array(2 * nb), ix = [];
  for (let i = 0; i <= NS; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j; ix.push(a, a + 1, a + M + 1, a + 1, a + M + 2, a + M + 1); }
  [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2]].forEach(q => geo.setAttribute(q[0], new THREE.BufferAttribute(q[1], q[2]))); geo.setIndex(ix);
  const axe = s => { const c = Math.max(0, (s - 85) / 115); return [k * (s - 100) - 0.12 * c * c * c, 0.62 * c * c]; };
  function mailler() {
    let o = 0, w = 0; for (let i = 0; i <= NS + 1; i++) {
      const s = D.clamp(i - 0.5, 0, NS), R = i === 0 || i > NS ? 0.001 : r[i - 1], a = axe(s), b = axe(s + 0.5), c = axe(s - 0.5), L = Math.hypot(b[0] - c[0], b[1] - c[1]), tx = (b[0] - c[0]) / L, tz = (b[1] - c[1]) / L, pe = i === 0 ? -6 : i > NS ? 6 : 0, dr = pe ? 0 : (r[Math.min(NS - 1, i)] - r[Math.max(0, i - 2)]) / 2;
      for (let j = 0; j <= M; j++) { const e = D.TAU * j / M, C = Math.cos(e), S = Math.sin(e), q = 1 / Math.hypot(1, pe ? 6 : dr), ax = pe ? pe * q : -dr * q; pos[o] = a[0] - k * R * C * tz; pos[o + 1] = k * R * S; pos[o + 2] = a[1] + k * R * C * tx; nor[o] = -q * C * tz + ax * tx; nor[o + 1] = q * S; nor[o + 2] = q * C * tx + ax * tz; o += 3; uv[w++] = j / M; uv[w++] = s / NS; }
    }
    geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = geo.attributes.uv.needsUpdate = true;
  }
  const px = new Uint8Array(4 * n).fill(255), tex = new THREE.DataTexture(px, NT, NS, THREE.RGBAFormat); tex.wrapS = THREE.RepeatWrapping; tex.magFilter = tex.minFilter = THREE.LinearFilter;
  const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, envMapIntensity: 0.5, side: THREE.DoubleSide });
  m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', 'float q = texture2D(map, vMapUv).r; diffuseColor.rgb = mix(vec3(1.30, 0.62, 0.14), vec3(0.055, 0.03, 0.02), smoothstep(0.50, 0.64, q));'); };
  const me = new THREE.Mesh(geo, m); me.frustumCulled = false; me.castShadow = true; F.monde.add(me);
  const info = T.infos(host, 'Des taches sur le corps, des anneaux sur la queue&nbsp;: la recette est pourtant la même partout.'), ctl = T.commandes(host), gr = T.grille(ctl), b = T.boutons(ctl);
  const sc = D.slider(gr, 'épaisseur du corps', 1.5, 15, 0.5, corps, v => nf(v, 1), v => { corps = v; change(); }), sq = D.slider(gr, 'épaisseur de la queue', 1.5, 15, 0.5, queue, v => nf(v, 1), v => { queue = v; change(); });
  [['Guépard', 14.5, 2], ['Queue épaisse', 14.5, 8], ['Tout mince', 2, 2]].forEach(q => D.bouton(b, q[0], () => { corps = q[1]; queue = q[2]; sc.set(corps); sq.set(queue); forme(); mailler(); neuf(); }));
  D.bouton(b, '↺ Refaire le pelage', () => neuf());
  let vif = 0; function change() { forme(); mailler(); vif = 0; dire(); an.marche(true); }
  function neuf() { for (let i = 0; i < n; i++) { U[i] = 0.1 * (Math.random() - 0.5); V[i] = 0.1 * (Math.random() - 0.5); } t = 0; vif = 0; peindre(); dire(); an.marche(true); }
  function dire() { const A = corps < 2.6, B = queue < 2.6; info.innerHTML = fr(t < 25 && !vif ? 'Au départ, un pelage uniforme, à d\'infimes hasards près.' : A && B ? 'Partout trop mince pour une tache : des anneaux d\'un bout à l\'autre.' : B ? 'Des taches sur le corps, des anneaux sur la queue : la recette est pourtant la même partout.' : A ? 'Le motif inverse demande une queue plus épaisse que le corps.' : 'La queue est assez large pour porter des taches.'); }
  function peindre() { for (let i = 0; i < n; i++) px[4 * i] = D.clamp(128 + 230 * U[i], 0, 255); tex.needsUpdate = true; }
  let moy = 6; const an = T.animer(host, () => {
    const a = performance.now(), N = Math.round(Math.max(3, Math.min(30, moy))); for (let i = 0; i < N; i++) pas(); const c = (performance.now() - a) / N; moy += 0.1 * (9 / Math.max(c, 0.05) - moy);
    vif += N * DT; peindre(); if (t > 25) dire(); if (vif > 1100) an.marche(false);
  }, b);
  forme(); mailler(); neuf(); if (T.calme) { for (let i = 0; i < 1500; i++) pas(); peindre(); an.marche(false); dire(); }
}

poser3d({ 'mp-corps': Corps });
