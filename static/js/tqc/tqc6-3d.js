/* TQC, partie 6, en vraie 3D : deux billes sur un matelas (tq-yukawa). La nappe est la valeur du champ dans un plan qui passe
   par les deux sources, en exp(−m d)/d, arrondie tout près de chacune. Nécessite outils3d.js. */
import { D, T, fr, v3, bille, figure, Fleche, Tirets, surface, tamiser } from './outils3d.js';

const { C } = T, { nf } = D, LX = 6, LY = 3.2, HC = 0.95, HF = 0.4;             // HC, HF : hauteurs de la cote et des flèches

function Yukawa(host) {
  let m = 0.7, r = 2.4; const rb = 0.33, sym = h => '<span class="sym">' + h + '</span>', M = sym('<i>m</i>');
  const F = figure(host, { label: 'Le champ autour de deux sources, dessiné comme un matelas creusé par deux billes.', ratio: 0.52, hMax: 400, largeur: 680, min: [-5.7, -2.8, -1], max: [5.7, 2.8, 0.9], cible: [0, 0, -0.1], elev: 33, azim: 14, ombre: false });
  if (!F) return;
  tamiser(F);
  const info = T.infos(host, fr('Portée ' + sym('1/<i>m</i>') + ' : <b>infinie</b>. Force : <b>000,0</b> (elle vaudrait 000,0 si ' + M + ' = 0).')), ctl = T.commandes(host);
  const P = T.cadre(host, 0.36, [0, 7, -1.7, 0.25], 'Énergie en fonction de la distance.', 420);
  T.etq(P, 'écart ' + sym('<i>r</i>'), 6.9, 0.14, 'e', C.doux); T.etq(P, 'énergie ' + sym('<i>V</i>(<i>r</i>)'), 6.9, -1.45, 'e', C.rose); const ep = T.etq(P, sym('1/<i>m</i>'), 0, 0.14, 'c', C.ocre);
  const nappe = surface(F.monde, 90, 190, { couleur: '#C3D7E8', trait: '#8FB0CA', grille: [16, 30], ep: 3 }), B = [-1, 1].map(() => bille(F.monde, rb, C.rose, { roughness: 0.3 })), fl = [-1, 1].map(() => new Fleche(F.monde, C.ocre, 0.05)), cote = new Tirets(F.monde, C.encre, 0.018, 0.2);
  nappe.objet.receiveShadow = true;
  F.etiquette(sym('<i>r</i>'), C.encre, () => v3(0, 0, HC), { dy: -13 });
  const f = d => { d = Math.sqrt(d * d + 0.32); return Math.exp(-m * d) / d; }, V = x => -Math.exp(-m * x) / x, z = (x, y) => -0.62 * (f(Math.hypot(x - r / 2, y)) + f(Math.hypot(x + r / 2, y)));
  function dessiner() {
    const a = r / 2, K = Math.exp(-m * r) * (m / r + 1 / (r * r)), l = 8 * K;
    nappe.tracer((p, q) => { const x = LX * (2 * q - 1), y = LY * (1 - 2 * p); return [x, y, z(x, y)]; });
    [-1, 1].forEach((s, i) => { const h = z(s * a, 0) + rb; B[i].position.set(s * a, 0, h); const L = Math.min(l, a - 0.1); if (l > 0.08) fl[i].poser(v3(s * a, 0, HF), v3(s * (a - L), 0, HF)); else fl[i].g.visible = false; });
    cote.poser([[v3(-a, 0, HC), v3(a, 0, HC)], [v3(-a, 0, HC), v3(-a, 0, z(-a, 0) + 2 * rb)], [v3(a, 0, HC), v3(a, 0, z(a, 0) + 2 * rb)]]);
    T.effacer(P); T.trait(P, 0, 0, 7, 0, C.gris, 1); T.trace(P, x => -1 / x, 0.6, 7, 80, C.gris, 1.2, [4, 4]); T.trace(P, V, 0.45, 7, 90, C.rose, 2.4);
    if (m > 0.14) { T.trait(P, 1 / m, 0, 1 / m, -0.2, C.ocre, 1.5); ep.pose(1 / m, 0.14); } ep.voir(m > 0.14); T.rond(P, r, V(r), 5, C.rose, '#fff');
    info.innerHTML = fr('Portée ' + sym('1/<i>m</i>') + ' : <b>' + (m < 0.03 ? 'infinie' : nf(1 / m, 1)) + '</b>. Force : <b>' + nf(100 * K, 1) + '</b> (elle vaudrait ' + nf(100 / (r * r), 1) + ' si ' + M + ' = 0).');
  }
  D.slider(ctl, 'écart ' + sym('<i>r</i>'), 0.8, 6, 0.05, r, v => nf(v, 1), v => { r = v; dessiner(); }); D.slider(ctl, 'masse du champ', 0, 2, 0.05, m, v => nf(v, 2), v => { m = v; dessiner(); });
  dessiner(); T.suivre(P, dessiner);
}
T.poser({ 'tq-yukawa': Yukawa });
