/* Intégrales de contour, en vraie 3D : le paysage de 1/(1 + z²/a²) vu depuis la route (ct-paysage), et la rampe du logarithme (ct-rampe).
   Nécessite dynsys.js et tqc/commun.js ; boîte à outils : tqc/outils3d.js. */
import { D, T, fr, v3, bille, figure, Fleche, Tirets, surface, tube, tamiser } from '../tqc/outils3d.js';

const { C } = T, { nf, TAU } = D, OC = '#C2700A', sym = h => '<span class="sym">' + h + '</span>', A = sym('<i>a</i>');

function Paysage(host) {
  let a = 1, coupe = true; const LX = 4, LY = 2.3, K = 1.15, cap = 2.5;
  const F = figure(host, { label: 'Le paysage de la fonction : une route, une bosse, et deux volcans de part et d’autre.', ratio: 0.58, hMax: 430, largeur: 680, min: [-3.9, -2.1, 0], max: [3.9, 2.1, 2.9], cible: [0, 0.2, 1.1], elev: 24, azim: 12, ombre: false });
  if (!F) return; tamiser(F);
  const f = (x, y) => { const re = 1 + (x * x - y * y) / (a * a), im = 2 * x * y / (a * a), h = 1 / (Math.hypot(re, im) + 1e-9); return h / Math.pow(1 + Math.pow(h / cap, 4), 0.25); };
  const nappe = surface(F.monde, 120, 200, { couleur: '#A9C6DC', trait: '#6C93B0', grille: [18, 32], ep: 3 }), mur = surface(F.monde, 1, 200, { couleur: '#2F7FB2' }), route = tube(F.monde, C.bleu, 0.045, 200), sol = tube(F.monde, '#64748B', 0.022, 2);
  // le damier est serré près des volcans, où la pente est forte
  const ser = (u, w) => w * Math.sign(u) * Math.pow(Math.abs(u), 1.15);
  F.etiquette('la route', C.bleu, () => v3(-3.1, 0, 0.1), { dy: 15 }); const v1 = F.etiquette(sym('i<i>a</i>'), OC, () => v3(0, a, K * cap), { dy: -14 }), v2 = F.etiquette(sym('−i<i>a</i>'), OC, () => v3(0, -a, K * cap), { dy: -14 });
  const info = T.infos(host, fr('Volcans à la distance <b>0,00</b> de la route. Aire sous la bosse : <b>0,00</b> = ' + sym('<i>π</i>') + ' × 0,00.')), ctl = T.commandes(host), bt = T.boutons(ctl);
  T.choix(bt, [[true, 'coupé le long de la route'], [false, 'tout le paysage']], coupe, v => { coupe = v; dess(); });
  function dess() {
    const y0 = coupe ? 0 : -LY; nappe.tracer((p, q) => { const x = ser(2 * q - 1, LX), y = coupe ? LY * (1 - p) : ser(1 - 2 * p, LY); return [x, y, K * f(x, y)]; });
    mur.voir(coupe); mur.tracer((p, q) => { const x = LX * (2 * q - 1); return [x, -0.003, K * f(x, 0) * (1 - p)]; }); v2.voir = !coupe;
    route.tracer(w => { const x = LX * (2 * w - 1); return [x, -0.01, K * f(x, 0) + 0.02]; }); sol.voir(coupe); sol.tracer(w => [LX * (2 * w - 1), 0, 0]);
    info.innerHTML = fr('Volcans à la distance <b>' + nf(a, 2) + '</b> de la route. Aire sous la bosse : <b>' + nf(Math.PI * a, 2) + '</b> = ' + sym('<i>π</i>') + ' × ' + nf(a, 2) + '.');
  }
  D.slider(ctl, 'distance ' + A + ' des volcans', 0.25, 1.6, 0.01, a, v => nf(v, 2), v => { a = v; dess(); }); dess();
}

function Rampe(host) {
  let t = 0, autour = true; const h = 0.15, R0 = 0.22, R1 = 1.75, T0 = -TAU * 0.5, T1 = TAU * 2.25, base = h * T0 - 0.75;
  const F = figure(host, { label: 'Une rampe en hélice. Une bille fait le tour du pilier et se retrouve un étage plus haut.', ratio: 0.72, hMax: 460, largeur: 560, min: [-1.8, -1.8, base], max: [1.8, 1.8, h * T1], cible: [0, 0, (base + h * T1) / 2], elev: 24, azim: 20, ombre: false });
  if (!F) return; tamiser(F);
  surface(F.monde, 10, 260, { couleur: '#9CBFD9', trait: '#5F8BAA', grille: [5, 44], ep: 4, opacite: 0.95 }).tracer((p, q) => { const r = R0 + (R1 - R0) * p, a = T0 + (T1 - T0) * q; return [r * Math.cos(a), r * Math.sin(a), h * a]; });
  surface(F.monde, 4, 90, { couleur: '#AEBBC8', opacite: 0.6 }).tracer((p, q) => [R1 * p * Math.cos(TAU * q), R1 * p * Math.sin(TAU * q), base]);
  tube(F.monde, '#64748B', 0.05, 2).tracer(w => [0, 0, base + w * (h * T1 - base + 0.15)]);
  const trace = tube(F.monde, C.rose, 0.045, 160), ombre = tube(F.monde, C.rose, 0.028, 120), b = bille(F.monde, 0.1, C.rose, { roughness: 0.3 }), bs = bille(F.monde, 0.06, C.rose), fil = new Tirets(F.monde, '#64748B', 0.01, 0.1), fl = new Fleche(F.monde, OC, 0.035);
  F.etiquette('le plan', C.doux, v3(0, -R1, base), { dy: 12 }); const e2 = F.etiquette('un étage : ' + sym('2<i>π</i>'), OC, () => v3(1.15, 0, h * TAU * 0.5), { dx: 62 });
  const info = T.infos(host, fr('Angle au compteur : <b>0,00</b>. Un tour complet, et l’on est un étage plus haut.')), ctl = T.commandes(host), bt = T.boutons(ctl);
  T.choix(bt, [[true, 'autour du pilier'], [false, 'à côté du pilier']], autour, v => { autour = v; t = 0; dess(); });
  // chemin dans le plan : point et angle suivi sans saut
  const plan = w => { const a = TAU * w; if (autour) return [1.15 * Math.cos(a), 1.15 * Math.sin(a), a]; const x = -0.98 - 0.52 * Math.cos(a) * -1, y = 0.52 * Math.sin(a); let an = Math.atan2(y, x); if (an < 0) an += TAU; return [x, y, an]; };
  const sur = w => { const p = plan(w); return [p[0], p[1], h * p[2] + 0.04]; };
  function dess() {
    const w = Math.min(1, t), p = plan(w), z = h * p[2]; trace.tracer(sur, 0, Math.max(0.004, w)); ombre.tracer(s => { const q = plan(s); return [q[0], q[1], base + 0.02]; }, 0, Math.max(0.004, w));
    b.position.set(p[0], p[1], z + 0.1); bs.position.set(p[0], p[1], base + 0.05); fil.poser([[v3(p[0], p[1], base + 0.08), v3(p[0], p[1], z)]]);
    const fini = autour && w >= 1; if (fini) fl.poser(v3(1.15, 0, 0.06), v3(1.15, 0, h * TAU - 0.03)); else fl.g.visible = false; e2.voir = fini;
    info.innerHTML = fr('Angle au compteur : <b>' + nf(autour ? p[2] : p[2] - plan(0)[2], 2).replace('-', '−').replace('−0,00', '0,00') + '</b>. ' + (w < 1 ? 'On avance…' : autour ? 'Un tour complet, et l’on est un étage plus haut.' : 'Retour au point de départ, au même étage.'));
  }
  const an = T.animer(host, dt => { t += dt / 5; if (t > 1.5) t = 0; dess(); }, bt); if (!an.anime) t = 1; dess();
}
T.poser({ 'ct-paysage': Paysage, 'ct-rampe': Rampe });
