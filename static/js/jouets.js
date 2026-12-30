/* Curiosités (physique/jeux) : les jouets en 3D (three.js, socle scene3d.js).
   Conteneurs (remplis par ce script) :
     <div class="jo-gyro"></div>       roue suspendue par un bout de son axe : elle tombe, ou elle tourne
     <div class="jo-orbites"></div>    satellites poussés en un point : le plan de l'orbite pivote ; puis la roue
     <div class="jo-tippe"></div>      toupie tippe-top : solide en contact glissant avec la table
     <div class="jo-anagyre"></div>    anagyre : ellipsoïde qui roule sans glisser, axes d'inertie décalés
     <div class="jo-euler"></div>      disque d'Euler : roulement stationnaire, inclinaison en (t0 − t)^(1/3)
     <div class="jo-powerball"></div>  gyroscope de poignet : axe qui roule entre les deux bords d'une gorge
   Repère de la physique : z vers le haut (le groupe « monde » est tourné pour three.js, où y est vertical).
   Nécessite dynsys.js, chargé avant (curseurs, boutons, graphes).                                          */
import { THREE, creerScene } from './scene3d.js?manip=2';

const D = window.Dyn, { el, nf, clamp, TAU } = D;
const ENCRE = '#334155', GRIS = '#64748B', PALE = '#94A3B8', BLEU = '#0B4F7C', MAG = '#970E53', VERT = '#006C65', ORANGE = '#B8680A';
const ROUGE = '#D9503A', BOIS = '#B8864B', CREME = '#FFF1DC';
const calme = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const Y = v3(0, 1, 0), Z = v3(0, 0, 1);
const mat = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.45, metalness: 0.08 }, o));

/* ---------------------------------------------------------------- petites pièces */
class Fleche {
  constructor(parent, couleur, r) {
    this.r = r; this.g = new THREE.Group(); parent.add(this.g);
    const m = mat(couleur, { roughness: 0.6 });
    this.tige = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 14), m);
    this.pointe = new THREE.Mesh(new THREE.ConeGeometry(r * 2.7, r * 6.5, 20), m);
    this.g.add(this.tige, this.pointe); this.bout = v3(0, 0, 0);
  }
  poser(a, d) {                                  // de a, dans la direction et avec la longueur de d
    const L = d.length(); this.bout.copy(a).add(d);
    this.g.visible = L > this.r * 2;
    if (!this.g.visible) return;
    const h = Math.min(this.r * 6.5, L * 0.6);
    this.g.position.copy(a); this.g.quaternion.setFromUnitVectors(Y, d.clone().divideScalar(L));
    this.tige.scale.y = L - h; this.tige.position.y = (L - h) / 2;
    this.pointe.scale.y = h / (this.r * 6.5); this.pointe.position.y = L - h / 2;
  }
}
class Arc {                                      // flèche courbe, sens direct autour de l'axe donné
  constructor(parent, couleur, R, r, angle = 4.6) {
    this.g = new THREE.Group(); parent.add(this.g);
    const m = mat(couleur, { roughness: 0.6 });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(r * 3, r * 8, 18), m);
    cone.position.set(R * Math.cos(angle), R * Math.sin(angle), 0); cone.rotation.z = angle;
    this.g.add(new THREE.Mesh(new THREE.TorusGeometry(R, r, 10, 70, angle), m), cone);
  }
  poser(c, axe) { this.g.position.copy(c); this.g.quaternion.setFromUnitVectors(Z, axe.clone().normalize()); }
}
function tour(profil, couleur, phi0 = 0, phi = TAU, o) {   // solide de révolution autour de z, profil [rayon, z]
  const g = new THREE.LatheGeometry(profil.map(p => new THREE.Vector2(p[0], p[1])), phi > 5 ? 72 : 14, phi0, phi);
  g.rotateX(Math.PI / 2);
  const m = new THREE.Mesh(g, mat(couleur, Object.assign({ side: THREE.DoubleSide }, o)));
  m.castShadow = true; return m;
}
function barre(parent, a, b, r, couleur, o) {
  const d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 16), mat(couleur, o));
  m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(Y, d.normalize()); m.castShadow = true;
  parent.add(m); return m;
}
function bille(parent, r, couleur) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), mat(couleur)); parent.add(m); return m; }

function composer(e, essai = 0) {
  const MJ = window.MathJax;
  if (MJ && MJ.typesetPromise) MJ.typesetPromise([e]).catch(() => {});
  else if (essai < 60) setTimeout(() => composer(e, essai + 1), 250);
}

/* ---------------------------------------------------------------- figure : scène, étiquettes, boucle */
function figure(hote, { label, ratio = 0.6, hMax = 430, min, max, cible, elev = 14, azim = 0 }) {
  const zone = el('div'); zone.style.position = 'relative'; hote.appendChild(zone);
  const S = creerScene(zone, { ratio, hMax, label, manip: true });
  if (!S) return null;
  const cv = S.renderer.domElement; cv.style.display = 'block'; cv.style.width = '100%';
  const monde = new THREE.Group(); monde.rotation.x = -Math.PI / 2; S.scene.add(monde);
  // boîte donnée en coordonnées physiques (z vertical)
  S.cadrer(new THREE.Box3(v3(min[0], min[2], -max[1]), v3(max[0], max[2], -min[1])), v3(cible[0], cible[2], -cible[1]), elev, azim);
  const etqs = [], q = v3();
  const F = {
    S, monde, zone, marche: !calme, pas: null,
    etiquette(tex, couleur, point, dx = 0, dy = 0) {
      const s = el('span', 'sch-l', tex); s.style.color = couleur;
      s.style.textShadow = '0 0 3px #fff, 0 0 3px #fff, 0 0 6px #fff'; zone.appendChild(s);
      const e = { s, point, dx, dy, voir: true }; etqs.push(e); return e;
    },
    controles() { const c = el('div', 'dyn-ctl'); hote.appendChild(c); return c; },
    boutons(c) { const b = el('p', 'dyn-btns'); c.appendChild(b); return b; },
    pause(b) {
      const maj = () => { F.bp.textContent = F.marche ? '❚❚ Pause' : '▶ Reprendre'; };
      F.bp = D.bouton(b, '', () => { F.marche = !F.marche; maj(); }); F.bp.style.minWidth = '8.2em'; maj();
      F.reprendre = () => { F.marche = true; maj(); };
    },
    info(long) { const p = el('p', 'fig-val dyn-info'); hote.appendChild(p); D.reserver(p, long); return p; }
  };
  let visible = false, prec = 0, encours = false;
  function image(t) {
    if (!visible) { encours = false; prec = 0; return; }
    const dt = prec ? Math.min(0.05, (t - prec) / 1000) : 0; prec = t;
    if (F.pas) F.pas(F.marche ? dt : 0);
    const w = cv.clientWidth, h = cv.clientHeight;
    for (const e of etqs) {
      q.copy(typeof e.point === 'function' ? e.point() : e.point); monde.localToWorld(q); q.project(S.camera);
      e.s.style.display = e.voir ? '' : 'none';
      e.s.style.left = clamp((q.x + 1) / 2 * w + e.dx, 12, w - 12).toFixed(1) + 'px';
      e.s.style.top = clamp((1 - q.y) / 2 * h + e.dy, 10, h - 10).toFixed(1) + 'px';
    }
    requestAnimationFrame(image);
  }
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible && !encours) { encours = true; requestAnimationFrame(image); } }, { rootMargin: '60px' }).observe(zone);
  F.pret = () => { F.pas(0); composer(zone); };          // pose de départ avant la première image
  return F;
}

/* ---------------------------------------------------------------- graphe temporel */
function graphe(hote, aspect, range, aria, textes) {
  const G = D.scene(hote, aspect, null, range);
  G.cv.setAttribute('role', 'img'); G.cv.setAttribute('aria-label', aria); G.wrap.style.marginTop = '0.6em';
  for (const [html, c, x, y] of textes) {
    const s = el('span', 'sch-l s dyn-etq', html); s.style.color = c; s.style.fontSize = '0.85em';
    s.style.left = (100 * x) + '%'; s.style.top = (100 * y) + '%'; G.wrap.appendChild(s);
  }
  G.ligne = (x0, y0, x1, y1, c, lw = 1, tirets = []) => {
    const g = G.ctx; g.strokeStyle = c; g.lineWidth = lw; g.setLineDash(tirets);
    g.beginPath(); g.moveTo(G.px(x0), G.py(y0)); g.lineTo(G.px(x1), G.py(y1)); g.stroke(); g.setLineDash([]);
  };
  G.courbe = (pts, c, lw = 2) => {
    const g = G.ctx; g.strokeStyle = c; g.lineWidth = lw; g.lineJoin = 'round'; g.beginPath();
    pts.forEach((p, i) => { g[i ? 'lineTo' : 'moveTo'](G.px(p[0]), G.py(p[1])); }); g.stroke();
  };
  G.rond = (x, y, c) => { const g = G.ctx; g.fillStyle = c; g.beginPath(); g.arc(G.px(x), G.py(y), 4.5, 0, TAU); g.fill(); };
  G.net = () => { G.mesurer(); G.ctx.clearRect(0, 0, G.W, G.H); };
  return G;
}

const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const ps = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function rk4(f, s, dt) {
  const n = s.length, k1 = f(s), t = new Array(n), r = new Array(n); let i;
  for (i = 0; i < n; i++) t[i] = s[i] + dt / 2 * k1[i]; const k2 = f(t);
  for (i = 0; i < n; i++) t[i] = s[i] + dt / 2 * k2[i]; const k3 = f(t);
  for (i = 0; i < n; i++) t[i] = s[i] + dt * k3[i]; const k4 = f(t);
  for (i = 0; i < n; i++) r[i] = s[i] + dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
  return r;
}

/* ================================================================ ROUE SUSPENDUE
   Toupie symétrique de point fixe : dL/dt = moment du poids, de/dt = ω × e.                              */
function Gyro(hote) {
  const F = figure(hote, { label: 'Une roue de vélo suspendue par un bout de son axe. Lancée, elle ne tombe pas : son axe tourne lentement à l\'horizontale.', min: [-1.25, -1.0, -1.15], max: [1.25, 1.0, 0.95], cible: [0, 0, -0.08], elev: 20, azim: 0, ratio: 0.66 });
  if (!F) return;
  const d = 0.5, g = 9.81, I3 = 0.25, I1 = 0.375;
  let n = 4, L = [0, 0, 0], e = [1, 0, 0], spin = 0;
  const roue = new THREE.Group(); F.monde.add(roue);
  const pneu = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.045, 14, 72), mat('#475569')); pneu.castShadow = true; roue.add(pneu);
  for (let k = 0; k < 8; k++) barre(roue, v3(0, 0, 0), v3(0.48 * Math.cos(k * TAU / 8), 0.48 * Math.sin(k * TAU / 8), 0), 0.008, k ? PALE : ROUGE);
  const marque = bille(roue, 0.07, ROUGE); marque.position.set(0.5, 0, 0);
  const axe = new THREE.Group(); F.monde.add(axe); barre(axe, v3(0, 0, 0), v3(0, 0, 0.72), 0.02, '#475569');
  barre(F.monde, v3(0, 0, 0), v3(0, 0, 1.6), 0.008, BOIS); bille(F.monde, 0.035, BOIS);
  const fL = new Fleche(F.monde, BLEU, 0.02), fM = new Fleche(F.monde, MAG, 0.02), fP = new Fleche(F.monde, GRIS, 0.016);
  F.etiquette('$\\vec L$', BLEU, () => fL.g.position.clone().lerp(fL.bout, 0.62), 0, -20);
  const eM = F.etiquette('$\\vec{\\mathcal M}$', MAG, () => fM.bout.clone().lerp(fL.bout, -0.28), 0, 0);
  F.etiquette('poids', GRIS, () => fP.bout, 0, 12);
  const c = F.controles();
  D.slider(c, 'rotation de la roue', 0, 8, 0.5, n, v => nf(v, 1) + ' tr/s', v => { n = v; lancer(); });
  const b = F.boutons(c); D.bouton(b, 'Relancer', () => lancer()); D.bouton(b, 'Roue arrêtée', () => { n = 0; c.querySelector('input').value = 0; c.querySelector('input').dispatchEvent(new Event('input')); }); F.pause(b);
  const info = F.info('L\'axe fait un tour en 00,0&nbsp;s. Plus la roue tourne vite, plus il est lent.');
  function lancer() {
    const w = TAU * n; e = [1, 0, 0]; spin = 0;
    L = [I3 * w, 0, w > 9 ? I1 * g * d / (I3 * w) : 0];
    info.innerHTML = n === 0 ? 'La roue est arrêtée&nbsp;: elle tombe et se balance comme un pendule.' : w > 9 ? 'L\'axe fait un tour en ' + nf(TAU * I3 * w / (g * d), 1) + '&nbsp;s. Plus la roue tourne vite, plus il est lent.' : 'La roue tourne trop lentement&nbsp;: elle plonge, se relève, et son axe zigzague.';
    F.reprendre();
  }
  const amorti = () => Math.abs(ps(L, e)) < 2.4 ? 0.12 : 0.002;
  function f(s) {
    const l = s.slice(0, 3), u = s.slice(3, 6), k = 1 / I3 - 1 / I1, l3 = ps(l, u), w = [l[0] / I1 + k * l3 * u[0], l[1] / I1 + k * l3 * u[1], l[2] / I1 + k * l3 * u[2]];
    const w3 = l3 / I3, a = amorti();
    return [-d * g * u[1] - a * (w[0] - w3 * u[0]), d * g * u[0] - a * (w[1] - w3 * u[1]), -a * (w[2] - w3 * u[2]), ...cr(w, u)];
  }
  const E = v3();
  F.pas = dt => {
    for (let k = 0, m = Math.round(dt * 960); k < m; k++) {
      const s = rk4(f, [...L, ...e], 1 / 960); L = s.slice(0, 3); e = s.slice(3); const r = Math.hypot(...e); e = e.map(x => x / r);
      spin += ps(L, e) / I3 / 960;
    }
    E.set(...e); axe.quaternion.setFromUnitVectors(Z, E);
    // la rotation propre affichée est ralentie quatre fois
    roue.quaternion.copy(axe.quaternion).multiply(new THREE.Quaternion().setFromAxisAngle(Z, spin / 4)); roue.position.copy(E).multiplyScalar(d);
    const G = roue.position; fP.poser(G, v3(0, 0, -0.72));
    const l = v3(...L).multiplyScalar(0.075); fL.poser(G, l.clone().addScaledVector(E, l.length() > 0.05 ? 0.12 : 0));
    const M = v3(-e[1], e[0], 0).multiplyScalar(0.42); fM.poser(fL.bout.clone(), M); eM.voir = fM.g.visible;
  };
  lancer(); F.pret(); if (calme) { F.marche = false; F.bp.textContent = '▶ Reprendre'; }
}

/* ================================================================ SATELLITES
   Une poussée perpendiculaire à la vitesse, au point P, fait tourner la vitesse sans l'allonger : le plan de l'orbite
   pivote autour de la droite OP. Un satellite est donc repéré par son angle phi depuis P et l'inclinaison be de son plan.
   Troisième vue : la même scène redressée, P en haut, où l'anneau devient la jante d'une roue.                          */
function Orbites(hote) {
  const F = figure(hote, { label: 'Un satellite poussé vers le haut à chaque passage au même point : le plan de son orbite pivote autour de la droite qui joint ce point au centre de la planète.', min: [-1.15, -0.6, -0.95], max: [1.15, 0.6, 1.05], cible: [0, 0, 0.02], elev: 34, azim: 0, ratio: 0.7 });
  if (!F) return;
  const A = 35 * Math.PI / 180, P = v3(-Math.sin(A), -Math.cos(A), 0), U0 = v3(Math.cos(A), -Math.sin(A), 0), ZONE = 0.17, N = 24, BMAX = 40;
  const U = be => U0.clone().multiplyScalar(Math.cos(be)).addScaledVector(Z, Math.sin(be));
  const orb = new THREE.Group(); F.monde.add(orb);
  // redressement : P vers le haut, l'axe de la roue à l'horizontale
  const e0 = v3(Math.cos(0.5), -Math.sin(0.5), 0), base = (a, b, c) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(a, b, c));
  const QR = base(Z.clone(), e0.clone().cross(Z), e0).multiply(base(P, U0, Z).invert()), Q0 = new THREE.Quaternion();
  const plan = be => { const u = U(be); return base(P, u, P.clone().cross(u)); };
  const cercle = (c, r, op) => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, r, 8, 120), mat(c, { transparent: op < 1, opacity: op })); orb.add(m); return m; };

  const planete = new THREE.Mesh(new THREE.SphereGeometry(0.36, 48, 32), mat('#5B8FBC', { roughness: 0.9 })); orb.add(planete);
  const anciens = []; for (let k = 0; k < 16; k++) anciens.push(cercle('#A9B4C2', 0.006, 0.6));
  const courant = cercle(BLEU, 0.011, 1);
  const disque = new THREE.Mesh(new THREE.CircleGeometry(1, 96), new THREE.MeshBasicMaterial({ color: '#5B9BD0', transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })); orb.add(disque);
  const pivot = barre(orb, P.clone().multiplyScalar(-1.4), P.clone().multiplyScalar(1.4), 0.011, MAG); pivot.castShadow = false;
  const sat = new THREE.Group(); orb.add(sat);
  { const c = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1), mat('#E9BE6B')); c.castShadow = true; sat.add(c);
    for (const k of [-1, 1]) { const q = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.07, 0.012), mat('#475569')); q.position.x = k * 0.14; q.castShadow = true; sat.add(q); } }
  const billes = []; for (let k = 0; k < N; k++) { const b = bille(orb, 0.042, k ? '#E9BE6B' : ROUGE); b.castShadow = true; billes.push(b); }
  const roue = new THREE.Group(); orb.add(roue);       // axe de la roue : z du groupe
  const jante = new THREE.Mesh(new THREE.TorusGeometry(1, 0.03, 12, 96), mat('#475569')); jante.castShadow = true; roue.add(jante);
  const rayons = new THREE.Group(); roue.add(rayons);
  for (let k = 0; k < 8; k++) barre(rayons, v3(0, 0, 0), v3(Math.cos(k * TAU / 8), Math.sin(k * TAU / 8), 0), 0.009, PALE);
  barre(roue, v3(0, 0, -0.75), v3(0, 0, 0.4), 0.028, '#475569');

  const fAv = new Fleche(orb, PALE, 0.018), fAp = new Fleche(orb, BLEU, 0.022), fP = new Fleche(orb, VERT, 0.024), fQ = new Fleche(orb, VERT, 0.024), fH = new Fleche(orb, ORANGE, 0.016);
  const lieu = x => x.clone().applyQuaternion(orb.quaternion);
  const eP = F.etiquette('poussée', VERT, () => lieu(fP.bout), 0, -12), eQ = F.etiquette('poussée', VERT, () => lieu(fQ.bout), 0, 14);
  const eV = F.etiquette('vitesse', BLEU, () => lieu(fAp.bout), 0, 16), eH = F.etiquette('le plus haut', ORANGE, () => lieu(fH.bout), 14, -18);
  const ePi = F.etiquette('pivot', MAG, () => lieu(P.clone().multiplyScalar(-1.4)), 0, -12);
  const eA = F.etiquette('bout attaché', GRIS, () => lieu(P.clone().cross(U(be0)).multiplyScalar(-0.75)), 0, 16);

  let mode = 1, de = 12, t = 0, sats = [], be0 = 0, avant = 0, fin = 0, redresse = 0;
  const c = F.controles();
  const sl = D.slider(c, 'la vitesse tourne de', 3, 20, 1, de, v => v + '° par passage', v => { de = v; raz(); });
  const b1 = F.boutons(c), b2 = F.boutons(c), bm = [['Un satellite', 1], ['Un anneau', 2], ['Une roue', 3]].map(([n, m]) => D.bouton(b1, n, () => choisir(m)));
  D.bouton(b2, 'Relancer', () => { raz(); F.reprendre(); }); F.pause(b2);
  const info = F.info('Chaque satellite, en passant au même point, voit son orbite pivoter autour de la même droite&nbsp;: l\'anneau entier s\'incline.');
  function raz() { t = 0; be0 = 0; avant = 0; fin = 0; sats = []; for (let k = 0; k < (mode === 1 ? 1 : N); k++) sats.push({ phi: -1.3 - k * TAU / N, be: 0, n: 0, dans: false }); }
  function choisir(m) { mode = m; de = m === 2 ? 8 : 12; sl.set(de); bm.forEach((b, k) => b.setAttribute('aria-pressed', k + 1 === m)); raz(); F.reprendre(); }

  const W = () => mode === 1 ? 1.25 : mode === 2 ? 2.4 : 3.2;
  F.pas = dt => {
    const d = de * Math.PI / 180, nMax = Math.max(1, Math.floor(BMAX / de)), w = W();
    redresse = clamp(redresse + (mode === 3 ? 1 : -1) * dt / 1.4, 0, 1);
    const pret = mode !== 3 || redresse >= 1;
    for (let i = 0; i < 10 && dt && pret; i++) {
      const h = dt / 10; t += h;
      if (mode === 3) { be0 += 2 * d * w / TAU * h; sats[0].phi += w * h; continue; }     // poussée en haut et en bas, sans arrêt
      for (const q of sats) {
        q.phi += w * h; if (q.phi > Math.PI) q.phi -= TAU;
        const dans = Math.abs(q.phi) < ZONE;
        if (dans && !q.dans && q.n < nMax) { q.n++; q.debut = q.be; if (mode === 1) avant = q.be; }
        q.dans = dans;
        // la vitesse tourne pendant la traversée de la zone de poussée
        if (q.n) q.be = dans ? Math.max(q.be, q.debut + (q.n * d - q.debut) * clamp((q.phi + ZONE) / (2 * ZONE), 0, 1)) : q.n * d;
      }
      if (sats.every(q => q.n >= nMax && !q.dans)) { fin += h; if (fin > 1.4 * TAU / w) { raz(); break; } }
    }
    const q0 = sats[0]; if (mode !== 3) be0 = q0.be;
    orb.quaternion.slerpQuaternions(Q0, QR, redresse * redresse * (3 - 2 * redresse));
    const u = U(be0), n = P.clone().cross(u), qp = plan(be0), un = mode === 1, wh = mode === 3;
    planete.visible = !wh; sat.visible = un; courant.visible = disque.visible = un; roue.visible = wh;
    courant.quaternion.copy(qp); disque.quaternion.copy(qp);
    anciens.forEach((m, k) => { m.visible = un ? k < q0.n || k === 0 : !wh && k === 0; m.quaternion.copy(plan(k * d)); });
    const pos = (phi, uu) => P.clone().multiplyScalar(Math.cos(phi)).addScaledVector(uu, Math.sin(phi));
    if (un) { sat.position.copy(pos(q0.phi, u)); sat.quaternion.copy(qp).multiply(new THREE.Quaternion().setFromAxisAngle(Z, q0.phi)); }
    billes.forEach((b, k) => { b.visible = !un; if (!un) b.position.copy(wh ? pos(q0.phi - k * TAU / N, u) : pos(sats[k].phi, U(sats[k].be))); });
    if (wh) { roue.quaternion.copy(qp); rayons.rotation.z = q0.phi; }
    // flèches : la poussée en P (et son opposée en bas de la roue), la vitesse en P avant et après
    const pousse = wh || sats.some(q => q.dans && q.n <= nMax && q.be < nMax * d - 1e-6);
    fP.poser(P, n.clone().multiplyScalar(wh ? 0.5 : pousse ? 0.62 : 0.4)); fQ.poser(P.clone().negate(), n.clone().multiplyScalar(wh ? -0.5 : 0)); eQ.voir = wh;
    fAp.poser(P, u.clone().multiplyScalar(un ? 0.75 : 0)); fAv.poser(P, U(avant).multiplyScalar(un && be0 > avant ? 0.75 : 0)); eV.voir = un;
    fH.poser(U0, u.clone().sub(U0).multiplyScalar(un ? 1 : 0)); eH.voir = un && fH.g.visible; eA.voir = wh; ePi.dx = wh ? 30 : 0; ePi.dy = wh ? -4 : -12;
    const deg = Math.round(be0 * 180 / Math.PI);
    info.innerHTML = un ? (q0.n ? 'Le plan de l\'orbite a pivoté de ' + deg + '°. Le satellite passe toujours au point où on l\'a poussé.' : 'Le satellite tourne dans un plan horizontal. Il arrive au point où on va le pousser.')
      : wh ? 'Le pivot est vertical&nbsp;: poussée en haut et en bas, la roue ne tombe pas, elle tourne autour de la verticale.' : 'Chaque satellite, en passant au même point, voit son orbite pivoter autour de la même droite&nbsp;: l\'anneau entier s\'incline.';
  };
  orb.traverse(m => { m.castShadow = false; });     // pas de sol sous un satellite
  choisir(1); if (calme) { F.marche = false; F.bp.textContent = '▶ Reprendre'; } F.pret();
}

/* ================================================================ TIPPE-TOP
   Boule de rayon R dont le centre O est à la distance a du centre de masse C, queue terminée par une petite
   sphère. Contact avec la table par pénalité, frottement de glissement −μN v/|v|. Unités SI.              */
const TT = { R: 0.015, a: 0.003, m: 0.006, g: 9.81, rs: 0.004, b: 0.019, mu: 0.25, k: 1500, c: 1.2, T: 2.6 };
TT.I = 0.42 * TT.m * TT.R * TT.R;                // ellipsoïde d'inertie pris sphérique
function simulerTippe(tours) {
  const { R, a, m, g, rs, b, mu, k, c, I, T } = TT, dt = 1e-4, rec = [];
  let der = null;
  function f(s) {
    const w = [s[10] / I, s[11] / I, s[12] / I], q0 = s[6], x = s[7], y = s[8], z = s[9];
    const e = [2 * (x * z + q0 * y), 2 * (y * z - q0 * x), 1 - 2 * (x * x + y * y)];
    let Fx = 0, Fy = 0, Fz = -m * g, tx = 0, ty = 0, tz = 0, P = null, Nm = 0;
    for (let i = 0; i < 2; i++) {
      const d = i ? b : a, r = i ? rs : R, p0 = d * e[0], p1 = d * e[1], p2 = d * e[2] - r, h = s[2] + p2;
      if (h >= 0) continue;
      const v0 = s[3] + w[1] * p2 - w[2] * p1, v1 = s[4] + w[2] * p0 - w[0] * p2, v2 = s[5] + w[0] * p1 - w[1] * p0;
      const N = Math.max(0, -k * h - c * v2), v = Math.hypot(v0, v1) + 0.01, f0 = -mu * N * v0 / v, f1 = -mu * N * v1 / v;
      Fx += f0; Fy += f1; Fz += N; tx += p1 * N - p2 * f1; ty += p2 * f0 - p0 * N; tz += p0 * f1 - p1 * f0;
      if (N > Nm) { Nm = N; P = [p0, p1, f0, f1]; }
    }
    der = { e, P };
    return [s[3], s[4], s[5], Fx / m, Fy / m, Fz / m,
      -0.5 * (w[0] * x + w[1] * y + w[2] * z), 0.5 * (q0 * w[0] + w[1] * z - w[2] * y), 0.5 * (q0 * w[1] + w[2] * x - w[0] * z), 0.5 * (q0 * w[2] + w[0] * y - w[1] * x),
      tx, ty, tz];
  }
  const th = 0.1; let s = [0, 0, R - a * Math.cos(th), 0, 0, 0, Math.cos(th / 2), Math.sin(th / 2), 0, 0, 0, 0, I * TAU * tours], P = [0, 0, 0, 0];
  for (let i = 0; i <= T / dt; i++) {
    if (i % 5 === 0) {
      f(s); if (der.P) P = der.P.map((x, j) => P[j] + 0.25 * (x - P[j]));
      rec.push({ t: i * dt, z: s[2], q: s.slice(6, 10), L: s.slice(10, 13), e: der.e, P: P.slice(), L3: ps(s.slice(10, 13), der.e) });
    }
    s = rk4(f, s, dt);
    const n = Math.hypot(s[6], s[7], s[8], s[9]); for (let j = 6; j < 10; j++) s[j] /= n;
  }
  return rec;
}
function Tippe(hote) {
  const F = figure(hote, { label: 'Une toupie tippe-top en 3D, qui bascule puis se redresse sur sa queue.', min: [-2.9, -2.2, 0], max: [2.9, 2.2, 4.9], cible: [0, 0, 2.25], elev: 13, azim: 0, ratio: 0.62 });
  if (!F) return;
  const E = 100, R = TT.R * E, a = TT.a * E, b = TT.b * E, rs = TT.rs * E, RAL = 12;
  let tours = 36, rec = simulerTippe(tours), t = 0;
  const L0 = () => TT.I * TAU * tours;
  // corps : calotte de la boule, dessus plat, queue
  const corps = new THREE.Group(); F.monde.add(corps);
  const thc = Math.acos(0.69), prof = [], raie = [];
  for (let i = 0; i <= 40; i++) { const u = Math.PI - (Math.PI - thc) * i / 40; prof.push([R * Math.sin(u), a + R * Math.cos(u)]); if (u < 2.75) raie.push([1.006 * R * Math.sin(u), a + 1.006 * R * Math.cos(u)]); }
  const zc = a + R * 0.69; prof.push([rs * 1.02, zc]);
  corps.add(tour(prof, ROUGE));
  for (let k = 0; k < 3; k++) corps.add(tour(raie, CREME, k * TAU / 3, 0.3));
  const queue = [[rs, zc - 0.02], [rs, b]]; for (let i = 1; i <= 12; i++) queue.push([rs * Math.cos(i / 12 * Math.PI / 2), b + rs * Math.sin(i / 12 * Math.PI / 2)]);
  corps.add(tour(queue, BOIS)); corps.add(tour([[0.06, b + rs + 0.004], [rs * 0.55, b + rs * 0.85]], CREME, 0, 1.2));
  const fL = new Fleche(F.monde, BLEU, 0.045), f3 = new Fleche(F.monde, MAG, 0.045), ff = new Fleche(F.monde, VERT, 0.05);
  const contact = bille(F.monde, 0.09, VERT);
  // le contact est sous la boule : on dessine le frottement par-dessus pour qu'il reste visible
  for (const x of [ff.tige, ff.pointe, contact]) { x.material.depthTest = false; x.material.transparent = true; x.renderOrder = 5; }
  F.etiquette('$\\vec L$', BLEU, () => fL.bout, 14, -4);
  const e3 = F.etiquette('$L_{\\text{axe}}$', MAG, () => f3.bout, 20, 6), ef = F.etiquette('$\\vec f$', VERT, () => ff.bout, 12, 4);
  const G = graphe(hote, 0.27, [0, TT.T, -1.15, 1.2], 'Le moment cinétique vertical et sa part portée par l\'axe de la toupie, au cours du temps.', [['moment cinétique vertical', BLEU, 0.47, 0.07], ['part portée par l\'axe de la toupie', MAG, 0.03, 0.9]]);
  const c = F.controles();
  D.slider(c, 'vitesse de lancement', 4, 45, 1, tours, v => v + ' tr/s', v => { tours = v; rec = simulerTippe(v); t = 0; F.reprendre(); });
  const st = D.slider(c, 'instant', 0, TT.T, 0.005, 0, v => nf(v, 2) + ' s', v => { t = v; F.marche = false; F.bp.textContent = '▶ Reprendre'; });
  const bt = F.boutons(c); D.bouton(bt, 'Relancer', () => { t = 0; F.reprendre(); }); F.pause(bt);
  const info = F.info('Inclinaison de l\'axe&nbsp;: 000°. Vue de la table, la toupie tourne à +00,0&nbsp;tr/s&nbsp;; autour de son propre axe, à −00,0&nbsp;tr/s.');
  F.pas = dt => {
    if (dt) { t += dt / RAL; if (t > TT.T + 0.12) t = 0; st.set(Math.min(t, TT.T)); }
    const r = rec[Math.min(rec.length - 1, Math.round(t / 5e-4))], C = v3(0, 0, r.z * E), l0 = L0();
    corps.position.copy(C); corps.quaternion.set(r.q[1], r.q[2], r.q[3], r.q[0]);
    fL.poser(C, v3(...r.L).multiplyScalar(2.9 / l0)); f3.poser(C, v3(...r.e).multiplyScalar(2.9 * r.L3 / l0)); e3.voir = f3.g.visible && Math.abs(r.e[2]) < 0.985;
    const P = v3(r.P[0] * E, r.P[1] * E, 0.03); contact.position.copy(P);
    const fr = v3(r.P[2], r.P[3], 0).multiplyScalar(1.7 / (TT.mu * TT.m * TT.g)); if (fr.length() > 1.9) fr.setLength(1.9); ff.poser(P, fr); ef.voir = ff.g.visible;
    const vue = r.L[2] / TT.I / TAU, pr = r.L3 / TT.I / TAU;
    info.innerHTML = 'Inclinaison de l\'axe&nbsp;: ' + Math.round(Math.acos(clamp(r.e[2], -1, 1)) * 180 / Math.PI) + '°. Vue de la table, la toupie tourne à ' + nf(vue, 1) + '&nbsp;tr/s&nbsp;; autour de son propre axe, à ' + nf(pr, 1).replace('-', '−') + '&nbsp;tr/s.';
    G.net(); G.ligne(0, 0, TT.T, 0, '#CBD5E1');
    const p = [], q = []; for (let i = 0; i < rec.length; i += 20) { p.push([rec[i].t, rec[i].L[2] / l0]); q.push([rec[i].t, rec[i].L3 / l0]); }
    G.courbe(p, BLEU); G.courbe(q, MAG); G.ligne(r.t, -1.1, r.t, 1.1, PALE); G.rond(r.t, r.L[2] / l0, BLEU); G.rond(r.t, r.L3 / l0, MAG);
  };
  F.pret();
}

/* ================================================================ ANAGYRE
   Demi-ellipsoïde (a, b, c) roulant sans glisser ; masses en (+,+) et (−,−), d'où un produit d'inertie négatif.
   Inconnues : vitesse de rotation dans le repère du solide, quaternion, position horizontale.             */
function Anagyre(hote) {
  const F = figure(hote, { label: 'Un anagyre vu en 3D : il tourne sur la table en oscillant.', min: [-2.1, -1.7, 0], max: [2.1, 1.7, 1.1], cible: [0, 0, 0.3], elev: 30, azim: 0, ratio: 0.52, hMax: 400 });
  if (!F) return;
  const A = [0.2, 0.035, 0.025], h = 0.01, m = 1, g = 9.81, I11 = 0.002, I22 = 0.016, I33 = 0.017, I12 = -0.001, SG = 0.0004, E = 10, dt0 = 1 / 1000;
  const A2 = A.map(x => x * x);
  let s, tps = 0, ral = false, hist = [], fsol = v3(), Pc = [0, 0, 0];
  const corps = new THREE.Group(); F.monde.add(corps);
  const coque = new THREE.SphereGeometry(1, 72, 24, 0, TAU, Math.PI / 2, Math.PI / 2); coque.rotateX(Math.PI / 2); coque.scale(A[0] * E, A[1] * E, A[2] * E);
  const mc = new THREE.Mesh(coque, mat(ROUGE, { side: THREE.DoubleSide })); mc.castShadow = true;
  const des = new THREE.CircleGeometry(1, 72); des.scale(A[0] * E, A[1] * E, 1);
  const md = new THREE.Mesh(des, mat('#F2A28F', { side: THREE.DoubleSide }));
  const haut = new THREE.Group(); haut.position.z = h * E; haut.add(mc, md); corps.add(haut);
  for (const k of [1, -1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.12, 28), mat('#7F1D1D')); p.rotation.x = Math.PI / 2; p.position.set(k * 1.25, k * 0.13, 0.06); p.castShadow = true; haut.add(p); }
  const fs = new Fleche(F.monde, VERT, 0.028), pt = bille(F.monde, 0.045, VERT), arc = new Arc(F.monde, MAG, 0.55, 0.018);
  const es = F.etiquette('sol', VERT, () => fs.bout, 10, 10);
  const rot = q => { const [w, x, y, z] = q; return [[1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)], [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)], [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)]]; };
  const vers = (M, v) => M.map(l => ps(l, v));
  function rho(u) { const n = Math.sqrt(ps(A2, u.map(x => x * x))); return [-A2[0] * u[0] / n, -A2[1] * u[1] / n, -A2[2] * u[2] / n + h]; }
  function dyn(st) {
    const w = st.slice(0, 3), M = rot(st.slice(3, 7)), u = M[2], n = Math.sqrt(ps(A2, u.map(x => x * x))), r = rho(u), du = cr(u, w);
    const dn = (A2[0] * u[0] * du[0] + A2[1] * u[1] * du[1] + A2[2] * u[2] * du[2]) / n, dr = u.map((x, i) => -A2[i] * du[i] / n + A2[i] * x * dn / (n * n));
    const v = cr(r, w), acc0 = cr(dr, w).map((x, i) => x + cr(w, v)[i]);
    const Iw = [I11 * w[0] + I12 * w[1], I12 * w[0] + I22 * w[1], I33 * w[2]], gy = cr(w, Iw), mo = cr(r, acc0.map((x, i) => x + g * u[i]));
    const B = [0, 1, 2].map(i => -gy[i] - SG * w[i] + m * mo[i]), r2 = ps(r, r);
    const K = [[I11 + m * (r2 - r[0] * r[0]), I12 - m * r[0] * r[1], -m * r[0] * r[2]], [I12 - m * r[0] * r[1], I22 + m * (r2 - r[1] * r[1]), -m * r[1] * r[2]], [-m * r[0] * r[2], -m * r[1] * r[2], I33 + m * (r2 - r[2] * r[2])]];
    // résolution 3 × 3 (Cramer)
    const c0 = [K[0][0], K[1][0], K[2][0]], c1 = [K[0][1], K[1][1], K[2][1]], c2 = [K[0][2], K[1][2], K[2][2]], det = ps(c0, cr(c1, c2));
    const wd = [ps(B, cr(c1, c2)) / det, ps(c0, cr(B, c2)) / det, ps(c0, cr(c1, B)) / det];
    return { w, wd, M, u, r, v, aC: acc0.map((x, i) => x + cr(r, wd)[i]) };
  }
  function f(st) {
    const o = dyn(st), [w, x, y, z] = st.slice(3, 7), [p, q, r] = o.w, V = vers(o.M, o.v);
    return [...o.wd, -0.5 * (p * x + q * y + r * z), 0.5 * (w * p + y * r - z * q), 0.5 * (w * q + z * p - x * r), 0.5 * (w * r + x * q - y * p), V[0], V[1]];
  }
  function lancer(spin, tangage) {               // tangage : inclinaison initiale autour de l'axe court
    s = [0, 0, spin, Math.cos(tangage / 2), 0.003, Math.sin(tangage / 2), 0, 0, 0]; tps = 0; hist = []; fsol.set(0, 0, 0); F.reprendre();
  }
  const DUR = 14;
  const G = graphe(hote, 0.27, [0, DUR, -7.8, 7.8], 'La vitesse de rotation de l\'anagyre et son balancement en longueur, au cours du temps.', [['vitesse de rotation', MAG, 0.03, 0.06], ['balancement en longueur', ORANGE, 0.03, 0.94]]);
  const c = F.controles(), b1 = F.boutons(c), b2 = F.boutons(c);
  D.bouton(b1, 'Mauvais sens', () => lancer(-3, 0.012)); D.bouton(b1, 'Bon sens', () => lancer(3, 0.012)); D.bouton(b1, 'Appuyer sur un bout', () => lancer(0, 0.085));
  F.pause(b2); const br = D.bouton(b2, 'Ralenti', () => { ral = !ral; br.setAttribute('aria-pressed', ral); }); br.setAttribute('aria-pressed', false);
  const info = F.info('Il tourne dans le sens des aiguilles d\'une montre (mauvais sens), à 0,00&nbsp;tr/s, et se balance de 0,0°.');
  let env = 0;
  F.pas = dt => {
    let k = Math.round(dt / dt0 / (ral ? 8 : 1));
    if (dt && !k) k = 1;
    for (; k > 0; k--) {
      s = rk4(f, s, dt0); const n = Math.hypot(s[3], s[4], s[5], s[6]); for (let j = 3; j < 7; j++) s[j] /= n;
      tps += dt0; const M = rot(s.slice(3, 7)), ta = Math.asin(clamp(M[2][0], -1, 1)) * 180 / Math.PI;
      env = Math.max(env * (1 - 3 * dt0), Math.abs(ta));
      if (Math.round(tps / dt0) % 6 === 0) hist.push([tps, ps(s.slice(0, 3), M[2]), ta]);
      if (hist.length > DUR / 0.006) hist.shift();
    }
    s[7] *= 0.98; s[8] *= 0.98;                  // la caméra suit l'objet, qui dérive un peu
    const o = dyn(s), z = -ps(o.r, o.u);
    corps.position.set(s[7] * E, s[8] * E, z * E); corps.quaternion.set(s[4], s[5], s[6], s[3]);
    const P = vers(o.M, o.r), Fs = vers(o.M, o.aC); Pc = [(P[0] + s[7]) * E, (P[1] + s[8]) * E, 0.02];
    fsol.lerp(v3(Fs[0], Fs[1], 0).multiplyScalar(0.55 * m), ral ? 0.5 : 1); if (fsol.length() > 1.2) fsol.setLength(1.2);
    pt.position.set(...Pc); fs.poser(pt.position, fsol); es.voir = fs.g.visible && ral;
    const sp = ps(o.w, o.u); arc.g.visible = Math.abs(sp) > 0.12; arc.poser(v3(corps.position.x, corps.position.y, 0.85), v3(0, 0, sp >= 0 ? 1 : -1));
    info.innerHTML = Math.abs(sp) < 0.12 ? 'Il ne tourne presque pas, et se balance de ' + nf(env, 1) + '°.' : 'Il tourne dans le sens ' + (sp > 0 ? 'inverse des aiguilles d\'une montre (bon sens)' : 'des aiguilles d\'une montre (mauvais sens)') + ', à ' + nf(Math.abs(sp) / TAU, 2) + '&nbsp;tr/s, et se balance de ' + nf(env, 1) + '°.';
    const t0 = Math.max(0, tps - DUR); G.r = [t0, t0 + DUR, -7.8, 7.8]; G.net(); G.ligne(t0, 0, t0 + DUR, 0, '#CBD5E1');
    G.courbe(hist.map(p => [p[0], p[2] * 0.8]), '#E8B878', 1); G.courbe(hist.map(p => [p[0], p[1]]), MAG, 2.4);
  };
  lancer(-3, 0.012); F.pret(); if (calme) { F.marche = false; F.bp.textContent = '▶ Reprendre'; }
}

/* ================================================================ DISQUE D'EULER
   Mouvement presque stationnaire : Ω² sin α = 4g/a, rotation propre −Ω cos α, inclinaison en (1 − t/T)^(1/3). */
function Euler(hote) {
  const F = figure(hote, { label: 'Un disque épais qui roule sur sa tranche en s\'aplatissant.', min: [-1.45, -1.3, 0], max: [1.45, 1.3, 1.05], cible: [0, 0, 0.35], elev: 27, azim: 0, ratio: 0.56 });
  if (!F) return;
  const a = 0.0375, g = 9.81, ep = 0.17, T = 40, AL0 = 38 * Math.PI / 180;
  let t = 0, phi = 0, psi = 0, ral = 10, trace = [];
  const angle = x => AL0 * Math.cbrt(Math.max(0, 1 - x / T)), Om = al => Math.sqrt(4 * g / a / Math.sin(Math.max(al, 0.004)));
  const disque = new THREE.Group(); F.monde.add(disque);
  const metal = mat('#8E9BAD', { metalness: 0.15, roughness: 0.55 });
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, ep, 96), metal); cyl.rotation.x = Math.PI / 2; cyl.castShadow = true; disque.add(cyl);
  const cvs = document.createElement('canvas'); cvs.width = cvs.height = 512; const q = cvs.getContext('2d'); q.translate(256, 256);
  ['#D98FAE', '#7FB2DA', '#E9BE6B', '#7CC2A8', '#A898D6', '#E39A82'].forEach((co, i) => { q.fillStyle = co; q.beginPath(); q.moveTo(0, 0); q.arc(0, 0, 250, i * TAU / 6, (i + 1) * TAU / 6); q.fill(); });
  q.fillStyle = MAG; q.beginPath(); q.moveTo(225, 0); q.lineTo(130, -55); q.lineTo(130, -20); q.lineTo(-150, -20); q.lineTo(-150, 20); q.lineTo(130, 20); q.lineTo(130, 55); q.fill();
  const tex = new THREE.CanvasTexture(cvs); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.94, 96), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, metalness: 0 })); face.position.z = ep / 2 + 0.003; disque.add(face);
  const contact = bille(F.monde, 0.045, VERT), NT = 240, geo = new THREE.BufferGeometry(), pos = new Float32Array(NT * 3);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const ligne = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: VERT })); ligne.frustumCulled = false; F.monde.add(ligne);
  F.etiquette('contact', VERT, () => contact.position.clone().multiplyScalar(1.3), 0, 6);
  const G = graphe(hote, 0.27, [0, T * 1.02, 0, 1.08], 'L\'énergie du disque baisse pendant que la cadence du point de contact monte.', [['énergie', BLEU, 0.5, 0.08], ['cadence du point de contact', MAG, 0.03, 0.8]]);
  const c = F.controles();
  const st = D.slider(c, 'instant', 0, T, 0.05, 0, v => nf(v, 1) + ' s', v => { t = v; trace = []; });
  const b = F.boutons(c); F.pause(b);
  D.bouton(b, 'Relancer', () => { t = 0; trace = []; F.reprendre(); });
  const br = D.bouton(b, 'Ralenti ×10', () => { ral = ral === 10 ? 1 : 10; br.setAttribute('aria-pressed', ral === 10); }); br.setAttribute('aria-pressed', true);
  let son = null; const bs = D.bouton(b, 'Son', () => {
    if (son) { son.ctx.close(); son = null; } else {
      const ctx = new (window.AudioContext || window.webkitAudioContext)(), o = ctx.createOscillator(), fi = ctx.createBiquadFilter(), v = ctx.createGain();
      o.type = 'sawtooth'; fi.type = 'bandpass'; fi.frequency.value = 700; fi.Q.value = 0.8; v.gain.value = 0; o.connect(fi); fi.connect(v); v.connect(ctx.destination); o.start(); son = { ctx, o, v };
    }
    bs.setAttribute('aria-pressed', !!son);
  }); bs.setAttribute('aria-pressed', false);
  const info = F.info('Inclinaison 00,0°. Le point de contact fait 000,0&nbsp;tours par seconde&nbsp;; la flèche dessinée sur le disque, 0,000.');
  const R1 = new THREE.Quaternion(), R2 = new THREE.Quaternion(), R3 = new THREE.Quaternion(), X = v3(1, 0, 0);
  let vuSon = 0;
  new IntersectionObserver(e => { if (!e[0].isIntersecting && son) bs.click(); }).observe(hote);
  F.pas = dt => {
    const n = Math.max(1, Math.ceil(dt * 400)), h = dt / ral / n;
    for (let i = 0; i < n && dt; i++) {
      if (t >= T) break;
      t += h; const al = angle(t), W = Om(al); phi += W * h; psi -= W * Math.cos(al) * h;
      const r = Math.cos(al); trace.push(r * Math.cos(phi - Math.PI / 2), r * Math.sin(phi - Math.PI / 2), 0.004);
    }
    if (dt) st.set(Math.min(t, T));
    while (trace.length > NT * 3) trace.splice(0, 3);
    const fini = t >= T, al = fini ? 0 : angle(t), W = Om(al);
    R1.setFromAxisAngle(Z, phi); R2.setFromAxisAngle(X, al); R3.setFromAxisAngle(Z, psi);
    disque.quaternion.copy(R1).multiply(R2).multiply(R3); disque.position.set(0, 0, Math.sin(al) + ep / 2 * Math.cos(al));
    const r = Math.cos(al); contact.position.set(r * Math.cos(phi - Math.PI / 2), r * Math.sin(phi - Math.PI / 2), 0.01); contact.visible = !fini;
    pos.fill(0); const k = trace.length / 3; pos.set(trace); geo.setDrawRange(0, fini ? 0 : k); geo.attributes.position.needsUpdate = true;
    if (son) { son.o.frequency.setTargetAtTime(W / TAU, son.ctx.currentTime, 0.02); son.v.gain.setTargetAtTime(!dt || fini ? 0 : 0.35, son.ctx.currentTime, 0.02); }
    info.innerHTML = fini ? 'Clac&nbsp;: le disque est à plat, immobile.' : 'Inclinaison ' + nf(al * 180 / Math.PI, 1) + '°. Le point de contact fait ' + nf(W / TAU, 1) + '&nbsp;tours par seconde&nbsp;; la flèche dessinée sur le disque, ' + nf(W * (1 - Math.cos(al)) / TAU, 3) + '.';
    G.net(); G.ligne(0, 0, T, 0, '#CBD5E1'); const p = [], e = [], M = 60 * TAU, s0 = Math.sin(AL0);
    for (let i = 0; i <= 200; i++) { const x = T * (1 - Math.pow(1 - i / 200, 3)), l = angle(x); e.push([x, Math.sin(l) / s0]); if (Om(l) < M) p.push([x, Om(l) / M]); }
    G.courbe(e, BLEU); G.courbe(p, MAG); G.ligne(Math.min(t, T), 0, Math.min(t, T), 1.05, PALE); G.rond(Math.min(t, T), Math.sin(al) / s0, BLEU); if (W < M && !fini) G.rond(t, W / M, MAG);
  };
  F.pret();
}

/* ================================================================ POWERBALL
   L'axe roule sans glisser entre les deux bords de la gorge : ω r = Ω R. Une inclinaison de la coque à la vitesse
   ω_c, en phase, donne dω/dt = (r/R) ω ω_c. Les cadences sont en temps réel, les rotations affichées ralenties. */
function Powerball(hote) {
  const F = figure(hote, { label: 'Une Powerball à coque transparente : le rotor, son axe et la gorge.', min: [-1.55, -1.3, -1.1], max: [1.55, 1.3, 1.15], cible: [0, 0, 0], elev: 22, azim: 0, ratio: 0.64 });
  if (!F) return;
  const RAP = 40, I = 6e-5, RG = 0.93, ra = 0.07, MMAX = 3;
  let Om = 0, psi = 0.6, spin = 0, amp = 15, cadence = 1.5, auto = true, dph = 0, msg = '';
  const boite = new THREE.Group(); F.monde.add(boite);
  const coque = new THREE.Mesh(new THREE.SphereGeometry(1.06, 64, 40), new THREE.MeshStandardMaterial({ color: '#BFD7EC', transparent: true, opacity: 0.16, depthWrite: false, roughness: 0.2 })); boite.add(coque);
  const anneau = z => { const m = new THREE.Mesh(new THREE.RingGeometry(RG - 0.09, RG + 0.07, 96), mat('#64748B', { side: THREE.DoubleSide, transparent: true, opacity: 0.55 })); m.position.z = z; boite.add(m); };
  anneau(ra + 0.012); anneau(-ra - 0.012);
  const essieu = new THREE.Group(); boite.add(essieu);
  const rotor = new THREE.Group(); essieu.add(rotor);  // l'axe du rotor est l'axe x de « essieu »
  const prof = [[0.12, -0.52]]; for (let i = 0; i <= 24; i++) { const u = -0.72 + 1.44 * i / 24; prof.push([0.74 * Math.cos(u), 0.74 * Math.sin(u)]); } prof.push([0.12, 0.52]);
  const roue = new THREE.Group(); roue.rotation.y = Math.PI / 2; rotor.add(roue);
  for (let k = 0; k < 6; k++) roue.add(tour(prof, k % 2 ? '#F0B45A' : ROUGE, k * TAU / 6, TAU / 6));
  barre(rotor, v3(-RG - 0.03, 0, 0), v3(RG + 0.03, 0, 0), ra, '#334155', { metalness: 0.5 });
  for (const k of [-1, 1]) { const p = bille(rotor, 0.028, CREME); p.position.set(k * (RG + 0.03), 0, ra * 0.62); }
  const fL = new Fleche(F.monde, BLEU, 0.022), fA = new Fleche(boite, VERT, 0.022), fB = new Fleche(boite, VERT, 0.022);
  F.etiquette('$\\vec L$', BLEU, () => fL.bout, 14, -8);
  const dehors = fl => fl.g.position.clone().multiplyScalar(1.45).applyQuaternion(boite.quaternion);   // du repère de la coque à celui de la pièce
  const eA = F.etiquette('bord du haut', VERT, () => dehors(fA), 0, -12), eB = F.etiquette('bord du bas', VERT, () => dehors(fB), 0, 14);
  const c = F.controles();
  D.slider(c, 'inclinaison de la coque par le poignet', 0, 25, 1, amp, v => v + '°', v => { amp = v; });
  const sc = D.slider(c, 'cadence du poignet (en métronome)', 0.5, 5, 0.1, cadence, v => nf(v, 1) + ' tr/s', v => { cadence = v; if (auto) mode(false); });
  const b = F.boutons(c), b2 = F.boutons(c);
  D.bouton(b, 'Lancer à la ficelle', () => { Om = 2000 / 60 * TAU / RAP; dph = 0; sc.set(cadence = 0.9); F.reprendre(); }); D.bouton(b, 'Rotor arrêté', () => { Om = 0; dph = 0; });
  F.pause(b);
  const bA = D.bouton(b2, 'Le poignet suit la balle', () => mode(true)), bM = D.bouton(b2, 'Le poignet joue au métronome', () => mode(false));
  function mode(m) { auto = m; dph = 0; if (!m) sc.set(cadence = clamp(Math.round(Om / TAU * 10) / 10, 0.5, 5)); bA.setAttribute('aria-pressed', m); bM.setAttribute('aria-pressed', !m); }
  const info = F.info('Rotor&nbsp;: 00&nbsp;000&nbsp;tours par minute. L\'axe fait 0,0&nbsp;tours par seconde dans la gorge. Couple à fournir&nbsp;: 0,00&nbsp;N·m. Le poignet et l\'axe ne sont plus en phase&nbsp;: le rotor ralentit.');
  const n = v3(), Qc = new THREE.Quaternion(); let inc = 0;
  F.pas = dt => {
    const th = amp * Math.PI / 180, m = 8, h = dt / m;
    for (let i = 0; i < m && dt; i++) {
      const Ow = auto ? Om : TAU * cadence, perte = 0.012 + 0.002 * Om;
      if (!auto) dph += (Ow - Om) * h;
      let gain = th * Ow / RAP * Math.cos(dph); const couple = I * Om * Om * RAP;
      if (gain > perte && couple >= MMAX) gain = perte;
      Om = Math.max(0, Om + (gain - perte) * Om * h); if (Om < 0.15) Om = 0;
      msg = Om === 0 ? 'Rien ne tourne, l\'axe n\'appuie pas sur la gorge&nbsp;: il ne se passe rien.' : couple >= MMAX * 0.99 && gain >= perte ? 'Le poignet n\'est pas assez fort pour aller plus vite.' : gain > perte ? 'Le rotor accélère.' : !auto && Math.cos(dph) < 0.3 ? 'Le poignet et l\'axe ne sont plus en phase&nbsp;: le rotor ralentit.' : 'Le rotor ralentit.';
      psi += Om / 6 * h; spin += Om / 6 * RG / ra * h;
    }
    // la coque penche un quart de tour derrière l'axe (décalé de dph s'ils ne sont pas en phase)
    inc += ((Om > 0 || !auto ? th : 0) - inc) * Math.min(1, dt * 4);
    const ch = psi + dph - Math.PI / 2; n.set(Math.sin(inc) * Math.cos(ch), Math.sin(inc) * Math.sin(ch), Math.cos(inc)); Qc.setFromUnitVectors(Z, n);
    boite.quaternion.copy(Qc); essieu.rotation.z = psi; rotor.rotation.x = spin;
    const dir = v3(Math.cos(psi), Math.sin(psi), 0), couple = I * Om * Om * RAP, lf = Om ? 0.28 + 0.34 * Math.min(1, couple / MMAX) : 0;
    const PA = dir.clone().multiplyScalar(RG).setZ(ra + 0.03), PB = dir.clone().multiplyScalar(-RG).setZ(-ra - 0.03);
    fA.poser(PA.clone().setZ(ra + 0.03 + lf), v3(0, 0, -lf)); fB.poser(PB.clone().setZ(-ra - 0.03 - lf), v3(0, 0, lf)); eA.voir = eB.voir = lf > 0;
    fL.poser(dir.clone().applyQuaternion(Qc).multiplyScalar(1.02), dir.clone().applyQuaternion(Qc).multiplyScalar(Om ? 0.18 + 0.3 * Math.min(1, Om / 40) : 0));
    const tm = Math.round(Om * RAP / TAU * 6) * 10;
    info.innerHTML = 'Rotor&nbsp;: ' + String(tm).replace(/\B(?=(\d{3})+$)/g, '&nbsp;') + '&nbsp;tours par minute. L\'axe fait ' + nf(Om / TAU, 1) + '&nbsp;tours par seconde dans la gorge. Couple à fournir&nbsp;: ' + nf(couple, 2) + '&nbsp;N·m. ' + msg;
  };
  Om = 2000 / 60 * TAU / RAP; mode(true); F.pret();
}

for (const [cl, f] of [['jo-gyro', Gyro], ['jo-orbites', Orbites], ['jo-tippe', Tippe], ['jo-anagyre', Anagyre], ['jo-euler', Euler], ['jo-powerball', Powerball]])
  document.querySelectorAll('.' + cl).forEach(h => { if (!h.dataset.pret) { h.dataset.pret = '1'; f(h); } });
