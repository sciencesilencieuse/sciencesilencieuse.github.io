/* TQC, partie 9, en vraie 3D : le chapeau mexicain (tq-chapeau), sa bille, et ses deux façons de vibrer. Nécessite outils3d.js. */
import { D, T, fr, THREE, v3, bille, figure, Chemin, surface, cercle, tamiser } from './outils3d.js';

const { C } = T, { nf, TAU } = D, H = 2.1;                 // H : échelle des hauteurs

function Chapeau(host) {
  let a = 0.6, x = 0, y = 0, vx = 0, vy = 0, R = 1.25, t = 0, tr = [], th0 = 0, pas_ = [], an; const b = 1.2, rb = 0.085;
  const F = figure(host, { label: 'Une bille dans une cuvette qui devient, en refroidissant, un chapeau mexicain.', ratio: 0.62, hMax: 380, largeur: 560, min: [-1.3, -1.15, -0.38], max: [1.3, 1.15, 0.55], cible: [0, 0, 0.06], elev: 36, azim: 0, ombre: false });
  if (!F) return;
  tamiser(F);
  const P = T.cadre(host, 0.24, [0, 10, -0.55, 0.55], 'Déplacements radial et angulaire.', 520);
  T.etq(P, 'vers la paroi (massif)', 0.15, 0.48, 's', C.rose); T.etq(P, 'le long du creux (Goldstone)', 0.15, -0.36, 's', C.vert);
  const TC = '<span class="sym"><i>T</i><sub><i>c</i></sub></span>', info = T.infos(host, fr('Au-dessous de ' + TC + ' : un cercle de vides (en ocre).')), ctl = T.commandes(host);
  const nappe = surface(F.monde, 60, 120, { couleur: '#C3D7E8', trait: '#8FB0CA', grille: [10, 24], ep: 5, ferme: true }), vides = cercle(F.monde, C.ocre, 0.016), rim = cercle(F.monde, '#6E97B8', 0.012), boule = bille(F.monde, rb, C.rose, { roughness: 0.3 }), trace = new Chemin(F.monde, '#C77A9E', 0.012, 90);
  nappe.objet.receiveShadow = true;
  const U = r => 0.5 * a * r * r + 0.25 * b * r * r * r * r, r0 = () => a < 0 ? Math.sqrt(-a / b) : 0, bord = () => { const u = 0.3 - 0.24 * D.clamp(-a / 0.5, 0, 1); return Math.sqrt((-0.5 * a + Math.sqrt(0.25 * a * a + b * u)) / (0.5 * b)); };      // bord moins haut à froid : il cacherait la bosse
  const sur = (X, Y, h) => { const r = Math.hypot(X, Y), p = H * (a + b * r * r), n = v3(-p * X, -p * Y, 1).normalize(); return v3(X, Y, H * U(r)).addScaledVector(n, h); };     // à la distance h de la nappe
  function forme() {
    R = bord(); nappe.tracer((p, q) => { const r = R * p, f = TAU * q; return [r * Math.cos(f), r * Math.sin(f), H * U(r)]; }); rim.poser(f => v3(R * Math.cos(f), R * Math.sin(f), H * U(R)));
    vides.voir(a < 0); if (a < 0) vides.poser(f => sur(r0() * Math.cos(f), r0() * Math.sin(f), 0.004));
    info.innerHTML = fr(a >= 0 ? 'Au-dessus de ' + TC + ' : un seul vide, au centre.' : 'Au-dessous de ' + TC + ' : un cercle de vides (en ocre).');
  }
  function pas(dt) {
    const n = 6, h = dt * 2.4 / n; t += dt;
    for (let k = 0; k < n; k++) { const r2 = x * x + y * y, f = -(a + b * r2); vx += h * (f * x - 0.12 * vx); vy += h * (f * y - 0.12 * vy); if (r2 < 0.04) { vx += 0.02 * T.gauss() * Math.sqrt(h); vy += 0.02 * T.gauss() * Math.sqrt(h); } x += h * vx; y += h * vy; }
    let r = Math.hypot(x, y); const m = Math.min(1.2, 0.96 * R); if (r > m) { x *= m / r; y *= m / r; vx *= 0.5; vy *= 0.5; r = m; }
    pas_.push([x, y]); if (pas_.length > 90) pas_.shift();
    if (a < 0 && r > 0.3) { const th = Math.atan2(y, x); if (!tr.length) th0 = th; let d = th - th0; d = Math.atan2(Math.sin(d), Math.cos(d)); tr.push([t, r - r0(), d * r0() * 0.5]); } else tr = [];
    while (tr.length && tr[0][0] < t - 10) tr.shift(); dessiner();
  }
  function dessiner() {
    boule.position.copy(sur(x, y, rb)); trace.poser(pas_.map(p => sur(p[0], p[1], 0.012)));
    T.effacer(P); T.trait(P, 0, 0, 10, 0, C.gris, 1); if (tr.length > 1) { const t0 = Math.max(tr[0][0], t - 10), X = tr.map(q => q[0] - t0); T.courbe(P, X, tr.map(q => D.clamp(q[1], -0.5, 0.5)), C.rose, 2.2); T.courbe(P, X, tr.map(q => D.clamp(q[2], -0.5, 0.5)), C.vert, 2.2); }
  }
  D.slider(ctl, 'température (<span class="sym"><i>T</i> − <i>T</i><sub><i>c</i></sub></span>)', -1, 1, 0.02, a, v => nf(v, 2), v => { if (a >= 0 && v < 0) tr = []; a = v; an.marche(true); forme(); dessiner(); });
  const bt = T.boutons(ctl);
  function pousse(rad) { const r = Math.hypot(x, y) || 1, ux = x / r || 1, uy = y / r || 0; tr = []; if (rad) { vx += 0.38 * ux; vy += 0.38 * uy; } else { vx -= 0.4 * uy; vy += 0.4 * ux; } an.marche(true); }
  D.bouton(bt, 'Pousser vers la paroi', () => pousse(true)); D.bouton(bt, 'Pousser le long du creux', () => pousse(false));
  an = T.animer(host, pas, bt); forme(); dessiner(); T.suivre(P, dessiner);
}
T.poser({ 'tq-chapeau': Chapeau });
