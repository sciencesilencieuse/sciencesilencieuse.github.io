/* Notions fondamentales (physique/quantique/fondations) : fo-bloch, la sphère de Bloch en 3D. Nécessite outils3d.js.
   Une porte fait glisser la pointe de la flèche sur un cercle ; une mesure la fait sauter sur un pôle. */
import { D, T, Q, fr, THREE, v3, mat, bille, bloch, figure, Fleche, Tirets, Chemin } from './outils3d.js';

const { C } = T, { nf } = D, { b } = Q, RD = Math.PI / 180, R12 = Math.SQRT1_2, O = v3(0, 0, 0);

function Bloch(host) {
  let th = 60, ph = 50, r = 1, v, mvt = null, msg = '', an;
  const d = T.duo(host); d[0].style.flex = '3 1 16rem'; d[1].style.flex = '2 1 12rem'; d[1].style.alignSelf = 'center';
  const F = figure(d[0], { label: 'La sphère de Bloch, en verre : un état de qubit est une flèche partant du centre. Glisser pour tourner la vue.', ratio: 0.95, hMax: 430, largeur: 440, min: [-0.7, -0.7, -1.12], max: [0.7, 0.7, 1.12], cible: [0, 0, 0], elev: 17, azim: 72, ombre: false });
  if (!F) return;
  bloch(F);
  const fantome = new Fleche(F.monde, '#D9A5BD', 0.018, { transparent: true, opacity: 0.4 }), fl = new Fleche(F.monde, C.rose, 0.026), bout = bille(F.monde, 0.05, C.rose);
  const ombre = new Tirets(F.monde, '#C08BA5', 0.006), axe = new Tirets(F.monde, C.ocre, 0.013, 0.13), trace = new Chemin(F.monde, C.ocre, 0.012, 64); fantome.g.visible = false;
  const S2 = T.cadre(d[1], 0.86, [-0.5, 1.28, -0.35, 3.05], 'Les probabilités des résultats pour les mesures X, Y et Z.', 270);
  const info = T.infos(host, 'État pur : ' + Q.s('0,000 |0⟩ + e<sup>i 000°</sup> × 0,000 |1⟩') + '. La mesure de <i>Z</i> a donné <b>0</b> : l\'état a <b>sauté</b> au pôle nord, il n\'a pas tourné.'), ctl = T.commandes(host);
  const nom = [['+', '−'], ['+i', '−i'], ['0', '1']], ax = ['X', 'Y', 'Z'].map((a, k) => { const y = 2.5 - k; return [T.etq(S2, Q.s('<i>' + a + '</i>'), -0.36, y, null, C.encre), T.etq(S2, '', -0.12, y + 0.36, 's', C.bleu), T.etq(S2, '', 1.12, y + 0.36, 'e', C.rose)]; });

  const depuis = () => { v = [r * Math.sin(th * RD) * Math.cos(ph * RD), r * Math.sin(th * RD) * Math.sin(ph * RD), r * Math.cos(th * RD)]; };
  function vers() {
    r = Math.min(1, Math.hypot(...v));
    if (r > 0.005) { th = Math.acos(D.clamp(v[2] / r, -1, 1)) / RD; if (Math.hypot(v[0], v[1]) > 0.005) ph = (Math.atan2(v[1], v[0]) / RD + 360) % 360; }
    sT.set(Math.round(th)); sP.set(Math.round(ph) % 360); sR.set(r);
  }
  function dessiner() {
    const p = v3(...v), z = v3(v[0], v[1], 0);
    fl.poser(O, p); bout.position.copy(p); bout.visible = !fl.g.visible;
    ombre.poser(Math.abs(v[2]) > 0.03 && z.length() > 0.03 ? [[p, z], [O, z]] : []);
    T.effacer(S2);
    ax.forEach((o, k) => { const y = 2.5 - k, P = (1 + v[k]) / 2; Q.rect(S2, 0, y - 0.17, P, y + 0.17, C.bleu); Q.rect(S2, P, y - 0.17, 1, y + 0.17, '#D9A5BD'); o[1].texte(Q.ket(nom[k][0]) + ' ' + Q.pct(P)); o[2].texte(Q.pct(1 - P) + ' ' + Q.ket(nom[k][1])); });
    info.innerHTML = fr((r > 0.995 ? 'État pur : ' + Q.s(th < 0.6 ? '|0⟩' : th > 179.4 ? '|1⟩' : nf(Math.cos(th * RD / 2), 2) + ' |0⟩ + e<sup>i ' + Math.round(ph) + '°</sup> × ' + nf(Math.sin(th * RD / 2), 2) + ' |1⟩') + '.' : r < 0.01 ? 'Au centre : l\'état maximalement mixte. Toute mesure est un pile ou face.' : 'État mixte : la flèche a pour longueur ' + b(nf(r, 2)) + '.') + (msg ? ' ' + msg : ''));
  }
  const deg = x => Math.round(x) + '°';
  const sT = D.slider(ctl, 'colatitude ' + Q.s('<i>θ</i>'), 0, 180, 1, th, deg, x => { th = x; man(); }), sP = D.slider(ctl, 'longitude ' + Q.s('<i>φ</i>'), 0, 359, 1, ph, deg, x => { ph = x; man(); }), sR = D.slider(ctl, 'longueur de la flèche', 0, 1, 0.01, 1, x => nf(x, 2), x => { r = x; man(); });
  function net() { fantome.g.visible = false; axe.poser([]); trace.poser([]); }
  function man() { mvt = null; msg = ''; an.marche(false); net(); depuis(); dessiner(); }
  function chemin(t) { const P = [], N = Math.max(1, Math.round(60 * t)); for (let k = 0; k <= N; k++) P.push(v3(...Q.tourner(mvt.v0, mvt.n, mvt.a * t * k / N))); trace.poser(P); }
  const porte = (n, a, nm) => () => {
    if (mvt) finir(); net(); mvt = { n, a, t: 0, v0: v.slice() }; const N = v3(...n).multiplyScalar(1.13); axe.poser([[N.clone().negate(), N]]);
    msg = 'La porte ' + Q.s('<i>' + nm + '</i>') + ' fait <b>tourner</b> la sphère' + (Math.abs(a) > 3 ? ' d\'un demi-tour.' : ' d\'un quart de tour.'); if (T.calme) finir(); else an.marche(true);
  };
  function finir() { v = Q.tourner(mvt.v0, mvt.n, mvt.a); chemin(1); mvt = null; an.marche(false); vers(); dessiner(); }
  function mesurer() {
    if (mvt) finir(); net(); const h = Math.random() < (1 + v[2]) / 2, av = v3(...v); v = [0, 0, h ? 1 : -1];
    if (av.distanceTo(v3(...v)) > 0.05) fantome.poser(O, av);
    msg = 'La mesure de ' + Q.s('<i>Z</i>') + ' a donné ' + b(h ? 0 : 1) + ' : l\'état a <b>sauté</b> au pôle ' + (h ? 'nord' : 'sud') + ', il n\'a pas tourné.'; vers(); dessiner();
  }
  const g = T.boutons(ctl);
  [['X', [1, 0, 0], Math.PI], ['Y', [0, 1, 0], Math.PI], ['Z', [0, 0, 1], Math.PI], ['H', [R12, 0, R12], Math.PI], ['S', [0, 0, 1], Math.PI / 2]].forEach(o => D.bouton(g, 'Porte ' + o[0], porte(o[1], o[2], o[0]))); D.bouton(g, 'Mesurer Z', mesurer);
  an = T.animer(host, dt => { if (!mvt) { an.marche(false); return; } mvt.t += dt / 1.1; if (mvt.t >= 1) { finir(); return; } const t = Q.lisse(mvt.t); v = Q.tourner(mvt.v0, mvt.n, mvt.a * t); chemin(t); vers(); dessiner(); }, null, false);
  depuis(); dessiner(); T.suivre(S2, dessiner);
}
T.poser({ 'fo-bloch': Bloch });
