/* Relativité restreinte, Espace et temps propre : les six figures en vraie 3D, chacune à côté de son dessin à plat.
   ep-fourmis, ep-voiture, ep-cone, ep-bosse, ep-mercure, ep-horizon
   Module à charger en dernier, après outils.js, relatge/outils.js (window.RG) et temps-propre.js.
   La scène, les nappes, les tubes et les fourmis viennent de relatge/espace.js. Repère : z vers le haut, l'œil est du côté y < 0. */
import { THREE } from '../scene3d.js?manip=2';
import '../relatge/espace.js';

const T = window.TQC, D = window.Dyn, R = window.Rel, G = window.RG;
const insec = h => h.replace(/ ([:;?!])/g, '\u00a0$1'), dire = (p, h) => { p.innerHTML = insec(h); };      // pas de « : » en début de ligne
const C = T.C, nf = D.nf, LUM = R.LUM, TAU = D.TAU, PI = Math.PI;
const PAPIER = { couleur: '#DDE8F2', trait: '#9CB3C9' }, CHAPEAU = { couleur: '#F1DDAE', trait: '#CDB06C', ep: 3 }, SOL = '#8A5A3B';
const b = x => '<b>' + x + '</b>', deg = a => a * 180 / PI;
const pcent = x => x < 0.003 ? 'aucun' : nf(x * 100, 0) + ' %';
const mat = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.45, metalness: 0.05, envMapIntensity: 0.62 }, o));
const V = p => new THREE.Vector3(p[0], p[1], p[2]);
/* fait tourner la surface autour de son axe pour garder devant nous un mobile parvenu à l'angle psi ; il avance quand même un peu */
function garder(S, psi, recul) { S.monde.rotation.z = -0.88 * psi - recul; }

/* ---------- deux fourmis de même vitesse : pourquoi un cône ----------
   Un tour = un an. La fourmi du bas perd la fraction f du temps : sa piste est 1/(1 − f) fois plus longue. */
function fourmiPlate(c, X, Y, h, coul) {      // en pixels ; h : longueur du corps
  c.save(); c.translate(X, Y); c.strokeStyle = c.fillStyle = coul; c.lineWidth = Math.max(1.1, h / 16);
  for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo((k * 0.2 - 0.05) * h, -0.36 * h); c.lineTo(k * 0.08 * h, 0); c.lineTo((k * 0.2 - 0.05) * h, 0.36 * h); c.stroke(); }
  c.beginPath(); c.moveTo(0.58 * h, -0.2 * h); c.lineTo(0.34 * h, 0); c.lineTo(0.58 * h, 0.2 * h); c.stroke();
  [[-0.32, 0.24, 0.17], [0, 0.14, 0.11], [0.29, 0.14, 0.13]].forEach(q => { c.beginPath(); c.ellipse(q[0] * h, 0, q[1] * h, q[2] * h, 0, 0, TAU); c.fill(); }); c.restore();
}
function Fourmis(host) {
  let f = 0.25, s = 0; const N = 4, R0 = 0.95, H = 2.3, z = T.duo(host);
  const S = G.E.scene(z[0], { label: 'Deux fourmis tournent à la même vitesse autour d\'une surface évasée vers le bas.', w: 380, ratio: 0.9, min: [-1.75, -1.75, -1.12], max: [1.75, 1.75, 1.4], ha: 0.36, zoom: 1.08 });
  const B = R.cad(z[1], [-1.3, 4.75, -1.75, 1.85], 'Les deux pistes déroulées : même chemin parcouru, mais des années plus longues en bas.', 380), info = T.infos(host, insec('Même chemin parcouru, mais <b>0,0</b> ans au grenier et <b>0,0</b> ans à la cave.<br>La piste du bas est plus longue : la fourmi du bas <b>prend du retard</b>.')), ctl = T.commandes(host), nb = [[], []];
  T.sous(z[0], 'les pistes, enroulées'); T.sous(z[1], 'les pistes, déroulées');
  T.etq(B, 'grenier', -0.42, 0.95, 'e', C.bleu); T.etq(B, 'cave', -0.42, -0.6, 'e', C.rose);
  [0, 1].forEach(n => { for (let k = 1; k <= N; k++) nb[n].push(T.etq(B, k + (k > 1 ? ' ans' : ' an'), 0, 0, null, n ? C.rose : C.bleu)); });
  const nappe = S.surface(8, 96, Object.assign({ grille: [1, 12], ferme: true, opacite: 0.5 }, PAPIER)), haut = S.tube(C.bleu, 0.032, 96), bas = S.tube(C.rose, 0.032, 96), depart = S.tube(C.encre, 0.026, 2), f0 = S.fourmi(C.bleu, 1.25), f1 = S.fourmi(C.rose, 1.25);
  const ecart = () => R0 / (1 - f) - R0, haute = () => Math.sqrt(H * H - ecart() * ecart());
  function pt(u, psi, e = 0) { const r = R0 + ecart() * u + e * haute() / H; return [r * Math.sin(psi), -r * Math.cos(psi), 1.2 - haute() * u + e * ecart() / H]; }
  S.etq('grenier', C.bleu, () => pt(0, -TAU / 4), -34, -6); S.etq('cave', C.rose, () => pt(1, -TAU / 4), -28, -4);
  function marche(a, u, psi) { a.poser(pt(u, psi, 0.03), [Math.cos(psi), Math.sin(psi), 0], [haute() * Math.sin(psi), -haute() * Math.cos(psi), ecart()]); }
  function dessiner() {
    T.effacer(B); const u = Math.min(s, N), a = [u, u * (1 - f)];
    nappe.tracer((p, q) => pt(p, TAU * q)); haut.tracer(w => pt(0, TAU * w)); bas.tracer(w => pt(1, TAU * w)); depart.tracer(w => pt(w, 0, 0.01)); marche(f0, 0, TAU * a[0]); marche(f1, 1, TAU * a[1]);
    [[0.95, 1, C.bleu], [-0.6, 1 / (1 - f), C.rose]].forEach((l, n) => {
      T.trait(B, 0, l[0], 4.6, l[0], '#D5DEE8', 9); T.trait(B, 0, l[0], u, l[0], l[2], 3); T.trait(B, 0, l[0] - 0.22, 0, l[0] + 0.22, C.encre, 2.2);
      for (let k = 1; k <= N; k++) { const x = k * l[1], v = x <= 4.5; if (v) T.trait(B, x, l[0] - 0.2, x, l[0] + 0.2, l[2], 2.4); nb[n][k - 1].voir(v); if (v) { nb[n][k - 1].pose(x, l[0] - 0.45); nb[n][k - 1].e.style.opacity = x <= u + 1e-6 ? 1 : 0.4; } }
    });
    T.trait(B, u, 0.24, u, -0.34, C.vert, 1.8, [4, 4]); const h = Math.max(20, B.W * 0.075); fourmiPlate(B.ctx, B.px(u), B.py(0.95), h, C.bleu); fourmiPlate(B.ctx, B.px(u), B.py(-0.6), h, C.rose);
    dire(info, 'Même chemin parcouru' + (f < 0.005 ? ' : ' : ', mais ') + b(nf(a[0], 1)) + ' ans au grenier et ' + b(nf(a[1], 1)) + ' ans à la cave.<br>' + (f < 0.005 ? 'Les deux pistes sont égales : les fourmis restent <b>côte à côte</b>.' : 'La piste du bas est plus longue : la fourmi du bas <b>prend du retard</b>.'));
  }
  D.slider(ctl, 'temps perdu à la cave', 0, 0.45, 0.01, f, x => x < 0.005 ? 'aucun' : nf(x * 100, 0) + ' %', x => { f = x; dessiner(); });
  const an = T.animer(host, dt => { s += 0.3 * dt; if (s > N + 0.8) s = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) s = N; dessiner(); T.suivre(B, dessiner);
}

/* ---------- le cylindre et le cône, à plat (A) et enroulés (S) ----------
   À plat : profondeur d le long des rayons, temps le long des arcs de rayon 1/g + d.
   Enroulé : le tour fait C0 à la hauteur de départ, le demi-angle α du cône vérifie sin α = g C0 / 2π. */
function cone(z, r, aria, label) {
  const D0 = 0.8, H = 2.4, C0 = 7, o = { g: 0.09, H };
  const A = o.A = R.cad(z[0], r, aria, 380), S = o.S = G.E.scene(z[1], { label, w: 340, ratio: 1.06, min: [-1.4, -1.4, -2.62], max: [1.4, 1.4, 0.9], ha: 0.3, zoom: 1.06 });
  T.sous(z[0], 'à plat'); T.sous(z[1], 'enroulé');
  const nappe = S.surface(10, 96, Object.assign({ grille: [4, 7], ferme: true }, PAPIER)), cercle = S.tube('#8FB2CC', 0.018, 96), sol = S.tube(SOL, 0.045, 96);
  o.plat = (d, a) => { if (o.g < 1e-4) return [a, -d]; const r0 = 1 / o.g, q = r0 + d; return [q * Math.sin(a * o.g), r0 - q * Math.cos(a * o.g)]; };   // a : longueur d'arc comptée à la hauteur d = 0
  o.inverse = (X, Y) => { if (o.g < 1e-4) return [-Y, X]; const r0 = 1 / o.g; return [Math.hypot(X, r0 - Y) - r0, Math.atan2(X, r0 - Y) / o.g]; };         // point du plan → (d, a)
  const inc = () => { const sa = o.g * C0 / TAU; return [sa, Math.sqrt(1 - sa * sa)]; };
  o.psi = a => TAU * a / C0;
  o.sur = (d, a, e = 0) => { const [sa, ca] = inc(), q = C0 / TAU * (1 + o.g * d) + e * ca, p = o.psi(a); return [q * Math.sin(p), -q * Math.cos(p), -d * ca + e * sa]; };   // e : hauteur au-dessus de la surface
  o.normale = a => { const [sa, ca] = inc(), p = o.psi(a); return [ca * Math.sin(p), -ca * Math.cos(p), sa]; };
  o.surPlat = (p, e) => { const q = o.inverse(p[0], p[1]); return o.sur(q[0], q[1], e); };
  o.ligne = (f, n, m, coul, ep) => { const xs = [], ys = []; for (let k = 0; k <= n; k++) { const q = f(m * k / n); xs.push(q[0]); ys.push(q[1]); } T.courbe(A, xs, ys, coul, ep); };
  o.duree = h => Math.min(8.2, o.g < 1e-4 ? 99 : Math.sqrt(2 * h / o.g + h * h));      // chemin droit pour descendre de h
  let gs = -1;
  o.fond = () => {
    const m = 8.3; T.effacer(A);
    for (let k = 0; k <= 8; k++) { const p = o.plat(-D0, k), q = o.plat(H, k); T.trait(A, p[0], p[1], q[0], q[1], '#E2E8F0', 1); }
    [-D0, 0.8, 1.6].forEach(d => o.ligne(a => o.plat(d, a), 40, m, '#E2E8F0', 1));
    o.ligne(a => o.plat(0, a), 40, m, '#BBD0E0', 2); o.ligne(a => o.plat(H, a), 40, m, SOL, 3.4);
    if (gs === o.g) return; gs = o.g;                        // la surface ne change qu'avec le curseur
    nappe.tracer((p, q) => o.sur(-D0 + (H + D0) * p, C0 * q)); cercle.tracer(w => o.sur(0, C0 * w)); sol.tracer(w => o.sur(H, C0 * w));
  };
  return o;
}

/* petite voiture : x vers l'avant, y vers la gauche, z vers le haut ; roues arrière en x = 0, roues avant en x = av */
function auto(parent, av, E) {
  const g = new THREE.Group(), RR = 0.15, roues = [];
  const profil = (pts, largeur, couleur, o) => {           // silhouette vue de côté, donnée en (x, z), épaissie et adoucie
    const s = new THREE.Shape(); pts.forEach((p, k) => { if (k) s.lineTo(p[0], p[1]); else s.moveTo(p[0], p[1]); }); s.closePath();
    const e = new THREE.ExtrudeGeometry(s, { depth: largeur, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 4, steps: 1 }); e.rotateX(PI / 2); e.translate(0, largeur / 2, 0);
    const m = new THREE.Mesh(e, mat(couleur, o)); m.castShadow = true; g.add(m); return m;
  };
  profil([[-0.27, 0.17], [av + 0.25, 0.17], [av + 0.24, 0.29], [av - 0.1, 0.34], [-0.25, 0.35]], 0.52, C.rose, { roughness: 0.3 });
  profil([[-0.17, 0.38], [av - 0.17, 0.38], [av - 0.33, 0.56], [-0.08, 0.56]], 0.42, '#D8E9F5', { roughness: 0.12 });
  profil([[-0.06, 0.6], [av - 0.36, 0.6], [av - 0.38, 0.615], [-0.05, 0.615]], 0.4, C.rose, { roughness: 0.3 });
  [-1, 1].forEach(k => { const p = new THREE.Mesh(new THREE.SphereGeometry(0.045, 14, 10), mat('#FFF1B8', { roughness: 0.2 })); p.position.set(av + 0.27, 0.19 * k, 0.25); g.add(p); });
  [[0, 1], [0, -1], [av, 1], [av, -1]].forEach(q => {
    const pivot = new THREE.Group(), roue = new THREE.Group(), pneu = new THREE.Mesh(new THREE.CylinderGeometry(RR, RR, 0.12, 28), mat('#2B3442', { roughness: 0.8 })), jante = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.13, 20), mat(q[1] > 0 ? C.violet : C.ocre));
    roue.add(pneu, jante); for (let k = 0; k < 2; k++) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.136, 0.022), mat('#F8FAFC')); r.rotation.y = k * PI / 2; roue.add(r); }
    pneu.castShadow = true; pivot.add(roue); pivot.position.set(q[0], E * q[1], RR); g.add(pivot); roues.push({ pivot, roue, avant: q[0] > 0, cote: q[1] });
  });
  parent.add(g); const M = new THREE.Matrix4();
  return { poser(p, q, n, chemins, braque) {               // p, q : contacts des essieux arrière et avant ; chemins : distances parcourues à gauche et à droite
    const x = V(q).sub(V(p)).normalize(), h = V(n); h.addScaledVector(x, -h.dot(x)).normalize(); const y = h.clone().cross(x);
    g.quaternion.setFromRotationMatrix(M.makeBasis(x, y, h)); g.position.copy(V(p));
    roues.forEach(r => { r.roue.rotation.y = chemins[r.cote > 0 ? 0 : 1] / RR; r.pivot.rotation.z = r.avant ? braque : 0; });
  } };
}

/* ---------- une petite voiture sur le cône : les deux côtés roulent autant ---------- */
function Voiture(host) {
  let s = 0, droit = true; const L = 1.25, E = 0.4, AV = L * 0.62, N = cone(T.duo(host), [-0.9, 8.6, -3.2, 4.2], 'À plat : la voiture roule tout droit, ou braque pour suivre la piste courbe.', 'La même voiture sur le cône.'), A = N.A, S = N.S;
  const info = T.infos(host, insec('Pour rester à la même hauteur, il faut <b>braquer sans cesse vers le haut</b>.<br>Roues du haut : <b>0,0</b>. Roues du bas : <b>0,0</b>.')), ctl = T.commandes(host), eT = T.etq(A, 'même hauteur', 0, 0, 'e', C.doux), eS = T.etq(A, 'sol', 0, 0, 's', SOL);
  const cotes = [[-E, C.violet, S.tube(C.violet, 0.03, 110)], [E, C.ocre, S.tube(C.ocre, 0.03, 110)]], voiture = auto(S.monde, AV, E);
  const lieu = (q, e) => droit ? [q, -e] : N.plat(e, q);                                                // côté e (positif vers le bas) après un chemin q
  function duree() { if (!droit || N.g < 1e-4) return 8.2; const r0 = 1 / N.g, a = r0 + N.H, c = r0 + E + 0.1; return Math.min(8.2, Math.sqrt(a * a - c * c) - 0.8 * L); }   // la roue avant du bas touche le sol
  function pave(x, y, th, x0, x1, y0, y1, fond, bord) { const c = Math.cos(th), n = Math.sin(th); R.poly(A, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(p => [x + p[0] * c - p[1] * n, y + p[0] * n + p[1] * c]), fond, bord, 1.2); }   // rectangle lié à la voiture
  function dessiner() {
    N.fond(); const u = Math.min(s, duree()), p = lieu(u, 0), th = droit ? 0 : u * N.g, br = droit || N.g < 0.003 ? 0 : 0.12 + 3 * N.g, c = Math.cos(th), n = Math.sin(th); let q = N.plat(0, 5.2);
    const hb = droit ? [u, u] : [u * (1 - N.g * E), u * (1 + N.g * E)], av = [p[0] + AV * c, p[1] + AV * n], ia = N.inverse(p[0], p[1]), iv = N.inverse(av[0], av[1]);
    cotes.forEach(r => { N.ligne(l => lieu(l, r[0]), 60, u, r[1], 3); r[2].tracer(l => N.surPlat(lieu(l, r[0]), 0.005), 0, Math.max(u, 0.01)); });
    cotes.forEach(r => { pave(p[0], p[1], th, -0.17, 0.17, -r[0] - 0.09, -r[0] + 0.09, r[1]); pave(av[0] + r[0] * n, av[1] - r[0] * c, th + br, -0.17, 0.17, -0.09, 0.09, r[1]); });
    pave(p[0], p[1], th, -0.3, L - 0.17, -0.3, 0.3, C.rose, '#fff'); pave(p[0], p[1], th, 0.42, 0.68, -0.23, 0.23, '#fff');
    voiture.poser(N.sur(ia[0], ia[1]), N.sur(iv[0], iv[1]), N.normale((ia[1] + iv[1]) / 2), hb, br); garder(S, N.psi(ia[1]), 0.75);
    eT.pose(q[0], q[1] + 0.5); eT.voir(N.g > 0.05 && droit); q = N.plat(N.H, 3); eS.pose(q[0], q[1] - 0.38);
    dire(info, (N.g < 0.003 ? 'Sur un cylindre, rouler droit suffit pour <b>rester à la même hauteur</b>.' : droit ? 'Volant droit, la voiture est descendue de ' + b(nf(ia[0], 1)) + '.' : 'Pour rester à la même hauteur, il faut <b>braquer sans cesse vers le haut</b>.') + '<br>Roues du haut : ' + b(nf(hb[0], 1)) + '. Roues du bas : ' + b(nf(hb[1], 1)) + '.');
  }
  let an = null;
  T.choix(T.boutons(ctl), [[true, 'Volant droit'], [false, 'Rester à la même hauteur']], true, x => { droit = x; s = an.anime ? 0 : 6; dessiner(); });
  D.slider(ctl, 'ralentissement du temps vers le bas', 0, 0.14, 0.005, N.g, pcent, x => { N.g = x; dessiner(); });
  an = T.animer(host, dt => { s += 1.3 * dt; if (s > duree() + 2) s = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) s = 6; dessiner(); T.suivre(A, dessiner);
}

/* ---------- la pomme : une ligne droite sur le cône ---------- */
function Pomme(host) {
  let s = 0; const N = cone(T.duo(host), [-0.5, 8.6, -3.2, 4.2], 'Le diagramme à plat : une ligne droite finit par rejoindre le sol, qui se courbe vers elle.', 'Le même diagramme enroulé en cône.'), A = N.A, S = N.S;
  const info = T.infos(host, insec('La pomme lâchée suit une ligne droite. Elle est descendue de <b>0,00</b>, sans qu\'aucune force ne la tire.')), ctl = T.commandes(host), eT = T.etq(A, 'branche', 0, 0, 's', C.bleu), eS = T.etq(A, 'sol', 0, 0, 's', SOL); T.etq(A, 'temps →', 0.1, 1.1, 's', C.doux);
  const tb = S.tube(C.bleu, 0.032, 110), tr = S.tube(C.rose, 0.034, 110), depart = S.bille(0.06, C.encre), point = S.bille(0.1, C.bleu), pomme = S.pomme(0.17), chute = q => N.inverse(q, 0);        // chemin droit de longueur q → (d, a)
  function dessiner() {
    N.fond(); const u = Math.min(s, N.duree(N.H)), c = chute(u), v = Math.max(u, 0.01); let q;
    N.ligne(a => N.plat(0, a), 40, u, C.bleu, 3.4); T.trait(A, 0, 0, u, 0, C.rose, 3.4); q = N.plat(0, u); T.rond(A, q[0], q[1], 6.5, C.bleu, '#fff'); T.rond(A, u, 0, 7, C.rouge, '#fff'); T.rond(A, 0, 0, 4, C.encre, '#fff');
    q = N.plat(0, 4.4); eT.pose(q[0] - 0.2, q[1] + 0.45, 'e'); eT.voir(N.g > 0.03); q = N.plat(N.H, 3); eS.pose(q[0], q[1] - 0.38);
    tb.tracer(a => N.sur(0, a, 0.008), 0, v); tr.tracer(l => { const p = chute(l); return N.sur(p[0], p[1], 0.012); }, 0, v);
    depart.poser(N.sur(0, 0)); point.poser(N.sur(0, u, 0.05)); pomme.poser(N.sur(c[0], c[1], 0.17)); garder(S, N.psi(c[1]), 0.5);
    dire(info, N.g < 0.003 ? 'Sans gravité, le diagramme est un cylindre. La pomme lâchée <b>reste où elle est</b>.' : 'La pomme lâchée suit une ligne droite. Elle est descendue de ' + b(nf(c[0], 2)) + ', sans qu\'aucune force ne la tire.');
  }
  D.slider(ctl, 'ralentissement du temps vers le bas', 0, 0.14, 0.005, N.g, pcent, x => { N.g = x; dessiner(); });
  const an = T.animer(host, dt => { s += 1.5 * dt; if (s > N.duree(N.H) + 2.5) s = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) s = 9; dessiner(); T.suivre(A, dessiner);
}

/* ---------- la bosse de l'espace autour du Soleil, en cône de papier ----------
   Le trou du plan a le rayon P, le papier a le rayon L = P / (1 − δ/2π), et sa part manquante est tournée vers le haut du dessin (y > 0).
   Recoller les bords, sans étirer : l'angle compté depuis « ref » est multiplié par κ, les distances au sommet sont divisées par κ à l'horizontale.
   κ = 1 : papier à plat ; κ = L / P : bords joints. */
function bosse(z, delta, ref, label) {
  const P = 1.75, A = R.cad(z[0], [-2.5, 2.5, -2.4, 2.4], 'Le cône de papier, ouvert et mis à plat, avec sa part manquante.', 300), S = G.E.scene(z[1], { label, w: 420, ratio: 0.8, min: [-2.35, -1.9, 0], max: [2.35, 1.9, 0.7], ha: 0.56, zoom: 1.12 }), o = { A, S, P };
  T.sous(z[0], 'la bosse, coupée et mise à plat'); T.sous(z[1], 'la bosse, recollée');
  const titre = z[1].lastChild; let w = 1, but = 1;
  S.surface(1, 1, { couleur: '#F1F6FA', trait: '#C3D1DF', grille: [8, 8], ep: 5, ombre: false }).tracer((p, q) => [-3 + 6 * q, 2.7 - 5.4 * p, -0.02]);
  const nappe = S.surface(24, 120, Object.assign({ grille: [4, 24] }, CHAPEAU)), bord = S.tube('#B89F5E', 0.014, 180); S.bille(0.21, '#F2B233').objet.material.emissive.set('#8A5200'); const astre = S.monde.children[S.monde.children.length - 1];
  o.regler = d => { o.d = d; o.L = P / (1 - d / TAU); o.m = TAU - d; o.b0 = TAU / 4 + d / 2; };
  o.kappa = () => { const k = w * w * (3 - 2 * w); return 1 + k * (o.L / P - 1); };
  o.sur = (r, th, e = 0) => { const k = o.kappa(), f = ref + (th - ref) * k; return [r / k * Math.cos(f), r / k * Math.sin(f), Math.sqrt(Math.max(0, 1 - 1 / (k * k))) * (o.L - r) + e]; };      // r, th : sur le papier
  o.ligne = (f, n, coul, ep, ti) => { const xs = [], ys = []; for (let i = 0; i <= n; i++) { const q = f(i / n); xs.push(q[0]); ys.push(q[1]); } T.courbe(A, xs, ys, coul, ep, ti); };
  let vu = '';
  o.fond = () => {
    T.effacer(A); const Pt = [[0, 0]]; for (let i = 0; i <= 60; i++) Pt.push([o.L * Math.cos(o.b0 + o.m * i / 60), o.L * Math.sin(o.b0 + o.m * i / 60)]); R.poly(A, Pt, '#FBF4E2', '#C9B98C', 1.6);
    for (let r = 1; r <= 3; r++) { const q = o.L * r / 4; o.ligne(k => [q * Math.cos(o.b0 + o.m * k), q * Math.sin(o.b0 + o.m * k)], 50, '#EADFC0', 1); }
    const cle = o.d + '/' + w; if (cle === vu) return; vu = cle;
    nappe.tracer((p, q) => o.sur(o.L * p, o.b0 + o.m * q)); const c = o.sur(0, 0); astre.position.set(c[0], c[1], c[2] + 0.12);
    bord.tracer(k => k < 0.15 ? o.sur(o.L * k / 0.15, o.b0, 0.004) : k > 0.85 ? o.sur(o.L * (1 - k) / 0.15, o.b0 + o.m, 0.004) : o.sur(o.L, o.b0 + o.m * (k - 0.15) / 0.7, 0.004));
  };
  o.soleil = () => { T.rond(A, 0, 0, 15, 'rgba(224,162,27,.25)'); T.rond(A, 0, 0, 9, LUM, '#fff'); };
  /* bouton qui ouvre et recolle le papier ; an() : l'animation de la figure, geste() : appelé au clic */
  o.bouton = (box, an, geste) => {
    const nom = () => { bt.textContent = but ? 'Ouvrir la bosse' : 'Recoller la bosse'; titre.textContent = but ? 'la bosse, recollée' : 'la bosse, ouverte'; };
    const bt = D.bouton(box, '', () => { but = 1 - but; nom(); if (!an().anime) w = but; geste(); }); bt.style.minWidth = '11em'; nom();
  };
  o.bouge = dt => { if (w === but) return false; w = but ? Math.min(1, w + 0.6 * dt) : Math.max(0, w - 0.6 * dt); return true; };     // vrai tant que le papier bouge
  o.regler(delta); return o;
}
function Deviation(host) {
  let s = 0, an = null; const bb = 0.6, i = Math.asin(bb / 1.75), z = T.duo(host), o = bosse(z, 0.7, PI + i, 'Une bosse conique posée sur un plan, le Soleil au sommet, et un rayon de lumière qui la traverse.'), A = o.A, S = o.S, P = o.P;
  const info = T.infos(host, insec('Sur le papier, le rayon est une ligne droite. Une fois la bosse recollée, il est dévié de <b>00°</b> vers le Soleil.')), ctl = T.commandes(host), rayon = S.tube('#E39A0C', 0.04, 200), grain = S.bille(0.085, C.ocre), sans = []; for (let k = 0; k < 13; k++) sans.push(S.tube(C.gris, 0.014, 1));
  function mesures() {                                                    // rb : rayon du bord du papier sur le plan ; dv : déviation pendant que le papier se referme
    const L = o.L, k = o.kappa(), rb = L / k, fi = PI + i + (PI - 2 * i) * k, X = rb * Math.cos(fi), Y = rb * Math.sin(fi), dv = (PI - 2 * i) * (k - 1);
    return { p: L * Math.sin(i), c: L * Math.cos(i), x0: rb * Math.cos(i), y0: -rb * Math.sin(i), X, Y, dv, l1: 3 - rb * Math.cos(i), l2: 2 * L * Math.cos(i), l3: Math.min(2.2, (3 - X) / Math.cos(dv)) };
  }
  function dessiner() {
    o.fond(); const m = mesures(), tot = m.l1 + m.l2 + m.l3, u = Math.max(0.01, Math.min(s, tot)), e = 0.035;
    const lieu = l => l < m.l1 ? [-3 + l, m.y0, e] : l < m.l1 + m.l2 ? (y => o.sur(Math.hypot(y, m.p), TAU - Math.atan2(m.p, y), e))(-m.c + l - m.l1) : [m.X + (l - m.l1 - m.l2) * Math.cos(m.dv), m.Y + (l - m.l1 - m.l2) * Math.sin(m.dv), e];
    rayon.tracer(lieu, 0, u); grain.poser(lieu(u)); sans.forEach((t, k) => t.tracer(x => [-2.95 + 0.46 * k + 0.24 * x, m.y0, 0]));
    T.trait(A, -2.5, -m.p, -m.c, -m.p, '#E9D9AE', 2, [4, 4]); T.trait(A, m.c, -m.p, 2.5, -m.p, '#E9D9AE', 2, [4, 4]);
    if (u > m.l1) { const x = -m.c + Math.min(m.l2, u - m.l1); T.trait(A, -m.c, -m.p, x, -m.p, LUM, 4); T.rond(A, x, -m.p, 5.5, C.ocre, '#fff'); }
    o.soleil(); const fin = (PI - 2 * i) * (o.L / P - 1);
    dire(info, o.d < 0.01 ? 'Sans masse, l\'espace est plat. Le rayon <b>n\'est pas dévié</b>.' : 'Sur le papier, le rayon est une ligne droite. Une fois la bosse recollée, il est dévié de ' + b(nf(deg(fin), 0) + '°') + ' vers le Soleil.');
    return tot;
  }
  D.slider(ctl, 'part de papier enlevée', 0, 60, 1, Math.round(deg(o.d)), x => x < 0.5 ? 'aucune' : nf(x, 0) + '°', x => { o.regler(x * TAU / 360); dessiner(); });
  const box = T.boutons(ctl); o.bouton(box, () => an, () => { s = 99; dessiner(); });
  an = T.animer(host, dt => { if (o.bouge(dt)) { s = 99; s = dessiner(); return; } s += 1.3 * dt; if (s > dessiner() + 2.6) s = 0; }, box); if (!an.anime) s = 99; dessiner(); T.suivre(A, dessiner);
}
function Mercure(host) {
  let a = 0, an = null; const ex = 0.55, pa = 0.78, z = T.duo(host), o = bosse(z, 0.35, 1.5 * PI, 'L\'orbite de Mercure sur la bosse recollée : une ellipse qui tourne.'), A = o.A, S = o.S, P = o.P, PALE = '#DDA9C0';
  const info = T.infos(host, insec('Sur le papier, l\'ellipse ne se referme plus. À chaque tour, le point le plus éloigné avance de <b>00°</b>.')), ctl = T.commandes(host), anciens = [], tour = [], reperes = [], planete = S.bille(0.1, C.rose); let k;
  for (k = 0; k < 12; k++) anciens.push(S.tube(PALE, 0.016, 64)); for (k = 0; k < 3; k++) tour.push(S.tube(C.rose, 0.032, 72)); for (k = 0; k < 10; k++) reperes.push(S.bille(0.062, C.violet));
  const ray = x => pa / (1 + ex * Math.cos(x - PI));                 // le plus éloigné en x = 0
  const angle = (x, j) => o.b0 + x - j * o.m;                           // angle sur le papier au passage numéro j
  const papier = (x, j) => { const r = ray(x), th = angle(x, j); return [r * Math.cos(th), r * Math.sin(th)]; }, feuille = x => Math.floor(x / o.m);
  /* du tour d au tour f, un morceau par traversée du papier, dessiné à plat et sur la bosse */
  function morceaux(d, f, tubes, coul, ep, e) {
    let n = 0; if (f > d + 1e-4) for (let j = feuille(d); j * o.m < f && n < tubes.length; j++) { const u = Math.max(d, j * o.m), v = Math.min(f, (j + 1) * o.m); if (v - u < 1e-4) continue; o.ligne(w => papier(u + (v - u) * w, j), 60, coul, ep); tubes[n++].voir(true).tracer(x => o.sur(ray(x), angle(x, j), e), u, v); }
    for (; n < tubes.length; n++) tubes[n].voir(false);
  }
  function dessiner() {
    o.fond(); const d0 = Math.max(0, a - TAU); let q, x;      // tout reste tracé ; le tour en cours est plus foncé
    morceaux(0, d0, anciens, PALE, 1.8, 0.012); morceaux(d0, a, tour, C.rose, 3, 0.02);
    reperes.forEach((t, n) => { x = n * TAU; t.voir(x <= a + 1e-6); if (x > a + 1e-6) return; q = papier(x, feuille(x)); T.rond(A, q[0], q[1], 4.5, '#fff', C.violet); t.poser(o.sur(ray(x), angle(x, feuille(x)), 0.04)); });
    o.soleil(); q = papier(a, feuille(a)); T.rond(A, q[0], q[1], 6.5, C.rose, '#fff'); planete.poser(o.sur(ray(a), angle(a, feuille(a)), 0.07));
    dire(info, o.d < 0.01 ? 'Dans un espace plat, l\'ellipse <b>se referme</b> sur elle-même.' : 'Sur le papier, l\'ellipse ne se referme plus. À chaque tour, le point le plus éloigné avance de ' + b(nf(360 * (o.L / P - 1), 0) + '°') + '.');
  }
  D.slider(ctl, 'part de papier enlevée', 0, 50, 1, Math.round(deg(o.d)), x => x < 0.5 ? 'aucune' : nf(x, 0) + '°', x => { o.regler(x * TAU / 360); a = an.anime ? 0 : 20; dessiner(); });
  const box = T.boutons(ctl); o.bouton(box, () => an, () => dessiner());
  an = T.animer(host, dt => { if (!o.bouge(dt)) { const r = ray(a); a += 1.5 * dt / (r * r); if (a > 9 * TAU) a = 0; } dessiner(); }, box); if (!an.anime) a = 20; dessiner(); T.suivre(A, dessiner);
}

/* ---------- la chute dans un trou noir ----------
   Rayon de l'horizon = 1, départ au repos en r = 2. Surface d'Epstein : tour rho0 / racine(f), longueur dr / f, avec f = 1 − 1/r.
   Elle n'est plus une surface de l'espace ordinaire quand f < (rho0 / 2r²)² : on s'arrête là. */
function Horizon(host) {
  const P0 = 0.36, RD = 2.7, r0 = 2, E = Math.sqrt(1 - 1 / r0), TM = 13, W = [], M = [], z = T.duo(host), ef = x => 1 - 1 / x; let t = 0, i, r;
  { const n = 900; let x = RD, zz = 0; W.push([x, 0, P0 / Math.sqrt(ef(x))]); for (i = 1; i <= n; i++) { const h = 0.004 * (x - 1), m = x - h / 2, f = ef(m), ds = h / f, dp = P0 * 0.5 * Math.pow(f, -1.5) / (m * m) * h; if (dp >= ds) break; x -= h; zz -= Math.sqrt(ds * ds - dp * dp); W.push([x, zz, P0 / Math.sqrt(ef(x))]); } }
  { const n = 3000; let tau = 0, tt = 0; M.push([0, 0, r0]); for (i = 1; i <= n; i++) { const et = PI / 2 * (1 - Math.pow(1 - i / n, 3)), a = Math.pow(r0, 1.5) / 2 * (et + Math.sin(et)); r = r0 / 2 * (1 + Math.cos(et)); const c = (r + M[i - 1][2]) / 2; if (r - 1 < 1e-7) break; tt += E / ef(c) * (a - tau); tau = a; M.push([tt, tau, r]); if (tt > TM + 0.5) break; } }
  const n = W.length - 1, FZ = W[n][1], FR = W[n][2];
  const S = G.E.scene(z[0], { label: 'La surface d\'espace-temps s\'évase sans fin vers l\'horizon ; le chemin de la chute s\'y enroule.', w: 320, ratio: 1.3, min: [-0.8 * FR, -0.8 * FR, FZ - 0.95], max: [0.8 * FR, 0.8 * FR, 0.5], ha: 0.24, zoom: 1.05 });
  const A = R.cad(z[1], [-1.4, 13.6, -1.8, 10.6], 'L\'altitude au cours du temps, à notre montre et à la sienne.', 380), info = T.infos(host, insec('À notre montre : <b>00,0</b>. À la sienne : <b>0,00</b>. Il approche de l\'horizon, <b>et nous ne le verrons jamais l\'atteindre</b>.')), ctl = T.commandes(host);
  T.sous(z[0], 'la surface d\'espace-temps'); T.sous(z[1], 'la même chute, à deux montres');
  function a_t(x) { let l = 0, h = M.length - 1; while (h - l > 1) { const m = (l + h) >> 1; if (M[m][0] <= x) l = m; else h = m; } const q = (x - M[l][0]) / (M[h][0] - M[l][0]); return [M[l][1] + q * (M[h][1] - M[l][1]), M[l][2] + q * (M[h][2] - M[l][2])]; }
  function surf(x) { let l = 0, h = n; while (h - l > 1) { const m = (l + h) >> 1; if (W[m][0] >= x) l = m; else h = m; } const q = (W[l][0] - x) / (W[l][0] - W[h][0]); return [W[l][1] + q * (W[h][1] - W[l][1]), W[l][2] + q * (W[h][2] - W[l][2])]; }
  let TF = TM; while (a_t(TF)[1] <= W[n][0]) TF -= 0.01;                 // la surface dessinée s'arrête là
  const pt = (zz, rr, psi) => [rr * Math.sin(psi), -rr * Math.cos(psi), zz], sur = x => { const c = a_t(x), w = surf(c[1]); return pt(w[0], w[1] + 0.02, c[0] / P0); };
  S.surface(100, 96, Object.assign({ grille: [11, 14], ferme: true, ep: 6 }, PAPIER)).tracer((p, q) => { const w = W[Math.round(n * p)]; return pt(w[1], w[2], TAU * q); });
  const chemin = S.tube(C.rose, 0.06, 200), lui = S.bille(0.16, C.rose);
  S.etq('loin', C.doux, [0, 0, 0], 0, -20); S.etq('vers l\'horizon, à l\'infini ↓', C.rouge, [0, 0, FZ], 0, 48);
  const Y = x => 10 * (x - 1);
  T.etq(A, 'altitude', 0.2, 10.35, 's', C.doux); T.etq(A, 'temps', 13.5, -0.95, 'e', C.doux); T.etq(A, 'horizon', 8, -0.95, null, C.rouge); T.etq(A, 'la sienne', 0.2, 1.1, 's', C.rose); T.etq(A, 'la nôtre', 5.1, 6.2, 's', C.bleu);
  function dessiner() {
    T.effacer(A); const u = Math.min(t, TM), q = a_t(u), v = Math.max(0.01, Math.min(u, TF));
    chemin.tracer(sur, 0, v); lui.voir(u <= TF).poser(sur(v)); garder(S, a_t(v)[0] / P0, 0.5);
    T.trait(A, 0, 0, 13.5, 0, C.rouge, 2.4); T.trait(A, 0, 0, 0, 10.5, C.gris, 1.3); for (let k = 2; k <= 12; k += 2) T.trait(A, k, 0, k, 10, '#EDF1F5', 1);
    [[TM, '#CBDCE8', '#E9CFDC', 2], [u, C.bleu, C.rose, 3.4]].forEach(d => { const xs = [], ys = [], xt = []; for (let m = 0; m <= 120; m++) { const c = a_t(d[0] * m / 120); xs.push(d[0] * m / 120); xt.push(c[0]); ys.push(Y(c[1])); } T.courbe(A, xs, ys, d[1], d[3]); T.courbe(A, xt, ys, d[2], d[3]); });
    T.trait(A, q[0], Y(q[1]), u, Y(q[1]), C.gris, 1.3, [3, 4]); T.rond(A, u, Y(q[1]), 6.5, C.bleu, '#fff'); T.rond(A, q[0], Y(q[1]), 6.5, C.rose, '#fff');
    dire(info, 'À notre montre : ' + b(nf(u, 1)) + '. À la sienne : ' + b(nf(q[0], 2)) + '. ' + (q[1] < 1.06 ? 'Il approche de l\'horizon, <b>et nous ne le verrons jamais l\'atteindre</b>.' : 'Il tombe, et sa montre retarde de plus en plus.'));
  }
  const an = T.animer(host, dt => { t += 1.2 * dt; if (t > TM + 2) t = 0; dessiner(); }, T.boutons(ctl)); if (!an.anime) t = TM; dessiner(); T.suivre(A, dessiner);
}

G.en3d({ 'ep-fourmis': Fourmis, 'ep-voiture': Voiture, 'ep-cone': Pomme, 'ep-bosse': Deviation, 'ep-mercure': Mercure, 'ep-horizon': Horizon });
