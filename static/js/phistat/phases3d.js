/* Physique statistique, page « Phase et transition » : la figure en 3D.
   Conteneur (rempli par ce script) :
     ph-fronce   la densité du modèle où tout le monde est voisin, au-dessus du plan (température, potentiel chimique) :
                 une nappe repliée, avec sa falaise et le détour qui l'évite
   Nécessite dynsys.js et tqc/commun.js, chargés avant. */
import { D, T, fr, v3, bille, figure, tamiser, Chemin, Tirets, Nappe, degrade, poser3d } from '../chaos/outils3d.js';

const { C } = T, { nf } = D, T0 = 0.6, T1 = 1.5, M0 = -2.6, M1 = -1.4;
const mu = (d, t) => -4 * d + t * Math.log(d / (1 - d));
/* sur la nappe : d croît de la rangée du gaz à celle du liquide */
const dOuMu = (m, t, cote) => { let a = cote ? 0.5 : 1e-6, b = cote ? 1 - 1e-6 : 0.5; const s = t < 1 ? Math.sqrt(1 - t) / 2 : 0; if (t >= 1) { a = 1e-6; b = 1 - 1e-6; } else if (cote) a = 0.5 + s; else b = 0.5 - s; for (let i = 0; i < 50; i++) { const c = (a + b) / 2; if (mu(c, t) < m) a = c; else b = c; } return (a + b) / 2; };
const X = t => (t - T0) / (T1 - T0) * 2 - 1, Y = m => (m - M0) / (M1 - M0) * 1.7 - 0.85, Z = d => 1.15 * d, P = (t, m, d, h = 0) => [Y(m), X(t), Z(d) + h], V = (...a) => v3(...P(...a)), SOL = -0.5;

function Fronce(host) {
  const F = figure(host, { label: 'Nappe repliée : la densité selon la température et le potentiel chimique, avec une falaise qui s\'arrête au point critique', ratio: 0.72, hMax: 500, min: [-0.9, -1.05, SOL], max: [0.9, 1.05, 1.15], cible: [0, 0, 0.33], elev: 30, azim: -42, ombre: false }); if (!F) return;
  tamiser(F);
  const NU = 90, NV = 90, c = degrade('#F4D58A', '#CFE0E6', '#5FA3CF', '#0B4F7C'), gris = degrade('#B9C2CD', '#B9C2CD'), n = new Nappe(F.monde, NU, NV, { roughness: 0.85, envMapIntensity: 0.3 });
  const pt = (i, j) => { const t = T0 + (T1 - T0) * i / NU, a = dOuMu(M0, t, 0), b = dOuMu(M1, t, 1), d = a + (b - a) * j / NV; return [t, mu(d, t), d]; };
  n.tracer((i, j) => P(...pt(i, j)), (i, j) => { const q = pt(i, j); return q[2] * (1 - q[2]) > q[0] / 4 + 0.004 ? gris(0) : c(q[2]); });
  /* lignes à température constante, et bords du pli */
  for (let k = 0; k <= 6; k++) { const t = T0 + (T1 - T0) * k / 6, a = dOuMu(M0, t, 0), b = dOuMu(M1, t, 1), L = []; for (let i = 0; i <= 60; i++) { const d = a + (b - a) * i / 60; L.push(V(t, mu(d, t), d, 0.003)); } new Chemin(F.monde, '#6E93AC', 0.0042, 61).poser(L); }
  const pli = [], ombre = []; for (let i = 0; i <= 60; i++) { const s = Math.sqrt(1 - T0) / 2 * (1 - i / 30), d = 0.5 + s, t = 4 * d * (1 - d); pli.push(V(t, mu(d, t), d, 0.004)); ombre.push(v3(Y(mu(d, t)), X(t), SOL)); }
  new Chemin(F.monde, C.rose, 0.009, 61).poser(pli); new Chemin(F.monde, '#D9A5BE', 0.006, 61).poser(ombre);
  const sol = (t, m) => v3(Y(m), X(t), SOL); new Chemin(F.monde, C.gris, 0.005, 5).poser([sol(T0, M0), sol(T1, M0), sol(T1, M1), sol(T0, M1), sol(T0, M0)]); new Chemin(F.monde, C.rouge, 0.011, 2).poser([sol(T0, -2), sol(1, -2)]);
  new Tirets(F.monde, C.rose, 0.005, 0.06).poser([[sol(1, -2), V(1, -2, 0.5)]]); bille(F.monde, 0.032, C.rose).position.copy(V(1, -2, 0.5)); bille(F.monde, 0.026, C.rose).position.copy(sol(1, -2));
  F.etiquette('point critique', C.rose, V(1, -2, 0.5), { dx: -12, dy: -20 }); F.etiquette('gaz', '#8A5A0B', V(0.66, -2.52, 0.03), { dy: -14 }); F.etiquette('liquide', C.bleu, V(0.66, -1.48, 0.97), { dy: -22 }); F.etiquette('température', C.doux, sol(1.1, M0), { dx: -48, dy: 12 }); F.etiquette('potentiel chimique', C.doux, sol(T0, -2), { dx: 62, dy: 18 });
  const b0 = bille(F.monde, 0.045, C.ocre, { roughness: 0.25 }), pied = bille(F.monde, 0.026, C.ocre), tr = new Chemin(F.monde, C.ocre, 0.011, 400), trs = new Chemin(F.monde, C.ocre, 0.007, 400), info = T.infos(host, fr('Par la falaise : au bord du pli, la densité saute d\'un coup du gaz au liquide.')), b = T.boutons(T.commandes(host));
  const A = [0.75, -2.5], B = [0.75, -1.5], CH = { falaise: [A, B], detour: [A, [1.35, -2.5], [1.35, -1.5], B] }; let ch = 'falaise', s = 0, d = 0, H = [], chute = 0, att = 0;
  T.choix(b, [['falaise', 'Par la falaise'], ['detour', 'Par le détour']], ch, v => { ch = v; raz(); an.marche(true); });
  function lieu(u) { const L = CH[ch], l = [0]; for (let k = 1; k < L.length; k++) l.push(l[k - 1] + Math.hypot(L[k][0] - L[k - 1][0], L[k][1] - L[k - 1][1])); const x = u * l[l.length - 1]; let k = 1; while (k < l.length - 1 && x > l[k]) k++; const w = (x - l[k - 1]) / (l[k] - l[k - 1]); return [0, 1].map(i => L[k - 1][i] + (L[k][i] - L[k - 1][i]) * w); }
  function raz() { s = 0; att = 0; chute = 0; H = []; d = dOuMu(A[1], A[0], 0); pas(0); }
  /* la bille reste sur sa nappe tant que celle-ci existe */
  function pas(dt) {
    if (s >= 1) { att += dt; if (att > 1.6) raz(); return; }
    const q = lieu(s), t = q[0], m = q[1], bord = t < 1 ? 0.5 - Math.sqrt(1 - t) / 2 : 1, but = t >= 1 ? dOuMu(m, t, 0) : d < bord && m < mu(bord, t) ? dOuMu(m, t, 0) : dOuMu(m, t, 1);
    if (Math.abs(but - d) > 0.06) { chute = 1; d += Math.min(but - d, Math.max(0.012, 2.4 * dt)); } else { d = but; s = Math.min(1, s + dt * (ch === 'falaise' ? 0.2 : 0.14)); }
    H.push([t, m, d]); if (H.length > 398) H = H.filter((_, i) => i % 2 === 0 || i === H.length - 1); poser(t, m);
  }
  function poser(t, m) {
    b0.position.copy(V(t, m, d, 0.045)); pied.position.copy(sol(t, m)); if (H.length > 1) { tr.poser(H.map(q => V(...q, 0.014))); trs.poser(H.map(q => v3(Y(q[1]), X(q[0]), SOL + 0.006))); }
    info.innerHTML = fr(ch === 'falaise' ? (chute ? 'Par la falaise : au bord du pli, la densité saute d\'un coup du gaz au liquide.' : 'Par la falaise : le gaz se comprime un peu, puis la nappe s\'arrête…') : 'Par le détour : du gaz au liquide sans aucun saut. Densité : ' + nf(100 * d, 0) + ' %.');
  }
  const an = T.animer(host, pas, b); raz(); if (T.calme) { while (s < 1) pas(0.02); an.anime = false; }
}

poser3d({ 'ph-fronce': Fronce });
