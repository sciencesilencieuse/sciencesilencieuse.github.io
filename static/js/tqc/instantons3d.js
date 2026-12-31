/* TQC, instantons, en vraie 3D : la bulle de vide dans l'espace-temps (tq-bulle), à deux dimensions d'espace. Nécessite outils3d.js.
   Rayon de la bulle : √(R² − t²) en temps imaginaire (une demi-sphère), √(R² + t²) en vrai temps (un hyperboloïde), avec R = 3/ε. */
import { D, T, THREE, v3, figure, Tirets, surface, cercle } from './outils3d.js';

const { C } = T, { nf, TAU } = D, FIN = 5, TL = 3.2;              // fin du dessin, et des rayons de lumière
const exposant = n => String(n).replace('-', '−');

function Bulle(host) {
  let e = 1.2, R = 3 / e, y = -3.4, an; const d = T.duo(host);
  const F = figure(d[0], { label: 'Bulle dans l\'espace-temps : une demi-sphère, puis un hyperboloïde qui s\'évase.', ratio: 1.08, hMax: 410, largeur: 380, min: [-4.6, -4.6, -3.1], max: [4.6, 4.6, 5.6], cible: [0, 0, 1.4], elev: 17, azim: 0, ombre: false });
  if (!F) return;
  const P = T.cadre(d[1], 1.08, [-0.35, 5.2, -20, 26], 'Énergie d\'une bulle selon son rayon.', 380), info = T.infos(host, 'La paroi va à <b>00 %</b> de la vitesse de la lumière.<br>Rayon à la naissance : <b>00,0</b>. Probabilité : 10<sup>−000</sup>.'), ctl = T.commandes(host);
  T.etq(P, 'énergie', 0.1, 24, 's', C.doux); T.etq(P, 'rayon de la bulle', 5.1, -18.3, 'e', C.doux); const lr = T.etq(P, '<span class="sym"><i>R</i></span>', 1, -4, 'c', C.rose);
  const op = { ferme: true, ombre: false }, faite = surface(F.monde, 60, 96, Object.assign({ couleur: '#E3B06A', trait: '#B8680A', grille: [12, 16], ep: 4 }, op)), avenir = surface(F.monde, 50, 96, Object.assign({ couleur: '#D9A45C', opacite: 0.16 }, op)); avenir.objet.renderOrder = 4;
  const nappe = (c, o) => { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 96), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, side: THREE.DoubleSide, depthWrite: false })); F.monde.add(m); return m; };
  const zero = nappe('#B9CDDF', 0.32), present = nappe(C.rose, 0.4), bz = cercle(F.monde, '#7F97AE', 0.02), bp = cercle(F.monde, C.rose, 0.06), lum = new Tirets(F.monde, C.bleu, 0.03, 0.42); zero.scale.setScalar(5.4); bz.poser(f => v3(5.4 * Math.cos(f), 5.4 * Math.sin(f), 0)); zero.renderOrder = 2; present.renderOrder = 6;
  F.etiquette('vrai temps ↑', C.encre, v3(-3.6, 0, 6.2), { dx: 0 }); F.etiquette('temps imaginaire', C.encre, v3(-3.7, 0, -2.9), { dx: 0 });
  const rayon = t => t < 0 ? (t > -R ? Math.sqrt(R * R - t * t) : 0) : Math.sqrt(R * R + t * t), E = r => 4 * Math.PI * r * r * (1 - r * e / 3);
  /* nappe entre les temps a et b ; pas régulier en angle sur la demi-sphère, en temps ensuite */
  function tracer(S, a, b) {
    const f0 = a < 0 ? Math.acos(D.clamp(-a / R, -1, 1)) : 0, f1 = b < 0 ? Math.acos(D.clamp(-b / R, -1, 1)) : TAU / 4, c = a >= 0 ? 0 : b <= 0 ? 1 : 0.4, date = p => a >= 0 ? a + (b - a) * p : p <= c ? -R * Math.cos(f0 + (f1 - f0) * p / c) : b * (p - c) / (1 - c);
    S.tracer((p, q) => { const t = date(p), r = rayon(t), f = TAU * q; return [r * Math.cos(f), r * Math.sin(f), t]; });
  }
  function dessiner() {
    const h = Math.min(y, FIN), r = rayon(h), la = h > -R + 0.02; faite.voir(la); if (la) tracer(faite, -R, h); avenir.voir(h < FIN - 0.02); if (h < FIN - 0.02) tracer(avenir, Math.max(h, -R), FIN);
    present.visible = la; bp.voir(la); if (la) { present.position.z = h + 0.01; present.scale.setScalar(r); bp.poser(f => v3(r * Math.cos(f), r * Math.sin(f), h)); }
    T.effacer(P); T.trait(P, 0, 0, 5.2, 0, C.gris, 1); T.trait(P, 0, -20, 0, 26, C.gris, 1); const g = P.ctx, rp = rayon(y);
    g.fillStyle = 'rgba(151,14,83,.14)'; g.beginPath(); for (let k = 0; k <= 80; k++) g.lineTo(P.px(R * k / 80), P.py(Math.min(26, E(R * k / 80)))); g.fill();
    T.trace(P, x => D.clamp(E(x), -40, 60), 0, 5.2, 200, C.bleu, 2.6); T.trait(P, 0, 0, R, 0, C.rose, 2.4, [4, 4]); if (rp && rp < 5.2) T.rond(P, rp, 0, 7, C.ocre, '#fff'); lr.pose(R - 0.12, -2.6);
    const v = y > 0 ? y / rp : 0, S0 = 13.5 * Math.PI * Math.PI / (e * e * e);
    info.innerHTML = (y < 0 ? 'La bulle se prépare <b>sous la montagne</b>.' : 'La paroi va à <b>' + nf(100 * v, 0) + ' %</b> de la vitesse de la lumière.') + '<br>Rayon à la naissance : <b>' + nf(R, 1) + '</b>. Probabilité : 10<sup>' + exposant(-Math.round(S0 / Math.LN10)) + '</sup>.';
  }
  function lumiere() { const L = []; for (let k = 0; k < 8; k++) { const f = TAU * (k + 0.5) / 8, c = Math.cos(f), s = Math.sin(f); L.push([v3(R * c, R * s, 0), v3((R + TL) * c, (R + TL) * s, TL)]); } lum.poser(L); }
  D.slider(ctl, 'gain <span class="sym"><i>ε</i></span> du nouveau vide', 0.9, 2.2, 0.05, e, v => nf(v, 2), v => { e = v; R = 3 / e; y = an.anime ? -R - 0.2 : Math.max(y, 0); lumiere(); dessiner(); });
  const b = T.boutons(ctl); D.bouton(b, 'Recommencer', () => { y = -R - 0.2; dessiner(); }); an = T.animer(host, dt => { y += dt * (y < 0 ? 1.1 : 1.5); if (y > FIN + 2) y = -R - 0.4; dessiner(); }, b); if (!an.anime) y = 3; lumiere(); dessiner(); T.suivre(P, dessiner);
}
T.poser({ 'tq-bulle': Bulle });
