/* Projection orthogonale d'un vecteur b de R^3 sur le plan engendré par deux colonnes a1, a2 (three.js, socle scene3d.js).
   C'est la version à deux paramètres de la figure « La meilleure approximation est une projection orthogonale » :
   le résidu r = b - Ax est perpendiculaire au plan, et Ax est le point du plan le plus proche de b.
   Pour les colonnes (1,1,1) et (1,2,3), b = (y1, y2, y3) sont trois mesures aux instants t = 1, 2, 3, et le plan est
   l'ensemble des « trois valeurs prises par une droite ».
   Conteneur attendu : <div id="p3-scene"></div>, curseurs p3-b1, p3-b2, p3-b3, liste p3-p, boutons data-p3-vue. */
import { THREE, creerScene } from './scene3d.js?manip=2';

const hote = document.getElementById('p3-scene');
if (hote) {
  const BLEU = '#004D80', VERT = '#006C65', MAG = '#970E53', ORANGE = '#C2770B';
  const E = 0.7, W = 3.6, H = W * E;
  const PLANS = [
    { a1: [1, 1, 1], a2: [1, 2, 3], b: [0.5, 3.2, 1.2], txt: 'droite' },
    { a1: [1, 0, 0], a2: [0, 1, 0], b: [2, 1, 3], txt: 'horizontal' },
    { a1: [1, 0, 1], a2: [0, 1, 2], b: [1, 3, 1.5], txt: 'incliné' }
  ];
  const fr = (v, d) => { if (Math.abs(v) < 0.5 * Math.pow(10, -d)) v = 0; return v.toFixed(d).replace('.', ',').replace('-', '−'); };
  const sb = [1, 2, 3].map(i => document.getElementById('p3-b' + i)), sp = document.getElementById('p3-p');
  const out = document.getElementById('p3-val'), note = document.getElementById('p3-note');
  const T = v => new THREE.Vector3(v[0] * E, v[2] * E, -v[1] * E);            // (e1, e2, e3) -> (X, Y, Z) de la scène, e3 vers le haut

  const S = creerScene(hote, { ratio: 0.8, hMax: 560, label: 'Scène en trois dimensions : un plan de l\'espace engendré par deux vecteurs, un vecteur b hors du plan, sa projection orthogonale sur le plan et le résidu, perpendiculaire au plan.', manip: true });
  if (S) {
    S.renderer.localClippingEnabled = true;
    const groupe = new THREE.Group();
    S.scene.add(groupe);
    S.cadrer(new THREE.Box3(new THREE.Vector3(-H - 0.55, -H - 0.1, -H - 0.5), new THREE.Vector3(H + 0.7, H + 0.6, H + 0.8)), new THREE.Vector3(0, 0, 0), 22, 32);
    const clips = [];
    [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach(n => clips.push(new THREE.Plane(new THREE.Vector3(n[0], n[1], n[2]), H)));

    function etiquette(texte, taille, couleur, italique) {
      const px = 72, cv = document.createElement('canvas'), ctx = cv.getContext('2d');
      const police = `${italique ? 'italic ' : ''}${px}px Georgia, "Times New Roman", serif`;
      ctx.font = police;
      const w = Math.ceil(ctx.measureText(texte).width) + 20, h = px + 24;
      cv.width = w; cv.height = h;
      ctx.font = police; ctx.fillStyle = couleur; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(texte, w / 2, h / 2 + 4);
      const tex = new THREE.CanvasTexture(cv);
      tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
      const sp_ = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false }));
      sp_.scale.set(taille * w / h, taille, 1);
      sp_.renderOrder = 10;
      return sp_;
    }
    function vider() {
      while (groupe.children.length) {
        const c = groupe.children.pop();
        if (c.geometry) c.geometry.dispose();
        if (c.material) { if (c.material.map) c.material.map.dispose(); c.material.dispose(); }
      }
    }
    const mettre = (t, taille, coul, ital, v) => { const s = etiquette(t, taille, coul, ital); s.position.copy(v); groupe.add(s); };
    const lignes = (pts, couleur, opacite, clip) => new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: couleur, transparent: true, opacity: opacite, clippingPlanes: clip ? clips : null }));
    const mat = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.35 });
    function fleche(p0, p1, couleur, rad) {
      const d = new THREE.Vector3().subVectors(p1, p0), L = d.length();
      if (L < 1e-6) return;
      const hl = Math.min(0.3, L * 0.4), dir = d.clone().normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      const tige = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, L - hl, 12), mat(couleur));
      tige.position.copy(p0).addScaledVector(dir, (L - hl) / 2); tige.quaternion.copy(q);
      const tete = new THREE.Mesh(new THREE.ConeGeometry(rad * 2.8, hl, 18), mat(couleur));
      tete.position.copy(p0).addScaledVector(dir, L - hl / 2); tete.quaternion.copy(q);
      groupe.add(tige, tete);
    }
    function pointilles(p0, p1, couleur, rad) {
      const d = new THREE.Vector3().subVectors(p1, p0), L = d.length(), n = Math.max(2, Math.round(L / 0.2));
      if (L < 1e-6) return;
      const dir = d.clone().normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      for (let i = 0; i < n; i++) {
        const m = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, L / n * 0.58, 8), mat(couleur));
        m.position.copy(p0).addScaledVector(dir, (i + 0.5) * L / n); m.quaternion.copy(q); groupe.add(m);
      }
    }
    const bille = (v, couleur, r) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), mat(couleur)); m.position.copy(v); groupe.add(m); };

    let derniere = null;
    function construire() {
      const P = PLANS[+sp.value], a1 = P.a1, a2 = P.a2, b = sb.map(e => parseFloat(e.value));
      ['1', '2', '3'].forEach((k, i) => { document.getElementById('p3-b' + k + 'v').textContent = fr(b[i], 1); });
      const dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
      const g11 = dot(a1, a1), g12 = dot(a1, a2), g22 = dot(a2, a2), r1 = dot(a1, b), r2 = dot(a2, b), det = g11 * g22 - g12 * g12;
      const x1 = (r1 * g22 - r2 * g12) / det, x2 = (g11 * r2 - g12 * r1) / det;
      const p = [0, 1, 2].map(i => x1 * a1[i] + x2 * a2[i]), r = [0, 1, 2].map(i => b[i] - p[i]), nr = Math.sqrt(dot(r, r));
      vider();
      const O = new THREE.Vector3();

      // cube et axes
      const C = [];
      for (const x of [-H, H]) for (const y of [-H, H]) for (const z of [-H, H]) C.push(new THREE.Vector3(x, y, z));
      const ar = [];
      for (let m = 0; m < 8; m++) for (const bit of [1, 2, 4]) if (!(m & bit)) ar.push(C[m], C[m | bit]);
      groupe.add(lignes(ar, 0x94a3b8, 0.6));
      groupe.add(lignes([new THREE.Vector3(-H, 0, 0), new THREE.Vector3(H, 0, 0), new THREE.Vector3(0, -H, 0), new THREE.Vector3(0, H, 0), new THREE.Vector3(0, 0, -H), new THREE.Vector3(0, 0, H)], 0x475569, 0.55));
      mettre('y₁', 0.5, '#0f172a', true, new THREE.Vector3(H + 0.45, 0, 0));
      mettre('y₂', 0.5, '#0f172a', true, new THREE.Vector3(0, 0, -H - 0.45));
      mettre('y₃', 0.5, '#0f172a', true, new THREE.Vector3(0, H + 0.45, 0));

      // le plan engendré par a1 et a2, rogné par le cube
      const R = 14, q = (s, t) => T([0, 1, 2].map(i => s * a1[i] + t * a2[i]));
      const pos = [], quad = [q(-R, -R), q(R, -R), q(R, R), q(-R, R)];
      [0, 1, 2, 0, 2, 3].forEach(i => pos.push(quad[i].x, quad[i].y, quad[i].z));
      const gp = new THREE.BufferGeometry(); gp.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      groupe.add(new THREE.Mesh(gp, new THREE.MeshBasicMaterial({ color: 0x9cc3e4, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false, clippingPlanes: clips })));
      const gr = [];
      for (let k = -R; k <= R; k += 2) { gr.push(q(k, -R), q(k, R), q(-R, k), q(R, k)); }
      groupe.add(lignes(gr, 0x5b7fa6, 0.28, true));

      // vecteurs
      const pb = T(b), pp = T(p), A1 = T(a1), A2 = T(a2);
      fleche(O, A1, BLEU, 0.035); fleche(O, A2, VERT, 0.035);
      fleche(O, pp, MAG, 0.045);
      fleche(O, pb, ORANGE, 0.035);
      pointilles(pp, pb, MAG, 0.03);
      bille(pp, MAG, 0.095); bille(pb, ORANGE, 0.11);

      // angle droit au pied de la perpendiculaire
      if (nr > 0.15) {
        const n = new THREE.Vector3().subVectors(pb, pp).normalize(), e = pp.clone().negate();
        if (e.length() < 1e-3) e.copy(A1); e.normalize(); e.addScaledVector(n, -e.dot(n)).normalize();
        const k = 0.3, c1 = pp.clone().addScaledVector(e, k), c2 = c1.clone().addScaledVector(n, k), c3 = pp.clone().addScaledVector(n, k);
        groupe.add(lignes([c1, c2, c2, c3], 0x970e53, 0.9));
      }
      mettre('a₁', 0.45, BLEU, true, A1.clone().add(new THREE.Vector3(0.12, 0.22, 0)));
      mettre('a₂', 0.45, VERT, true, A2.clone().add(new THREE.Vector3(0.12, 0.22, 0)));
      mettre('b', 0.5, ORANGE, true, pb.clone().add(new THREE.Vector3(0.22, 0.3, 0)));
      mettre('Ax', 0.5, MAG, true, pp.clone().add(new THREE.Vector3(0.3, -0.42, 0.1)));
      mettre('résidu', 0.38, '#64748b', false, pp.clone().lerp(pb, 0.5).add(new THREE.Vector3(0.8, 0.05, 0)));

      derniere = { a1, a2 };
      let msg = 'Plan engendré par <i>a</i><sub>1</sub> = (' + a1.join(' ; ') + ') et <i>a</i><sub>2</sub> = (' + a2.join(' ; ') + ').<br>Équations normales&nbsp;: <i>x</i> = (' + fr(x1, 2) + ' ; ' + fr(x2, 2) + '), <i>Ax</i> = (' + p.map(v => fr(v, 2)).join(' ; ') + '), résidu <i>b</i> − <i>Ax</i> = (' + r.map(v => fr(v, 2)).join(' ; ') + '), longueur ' + fr(nr, 2) + '.<br>Orthogonalité&nbsp;: <i>r</i>·<i>a</i><sub>1</sub> = ' + fr(dot(r, a1), 2) + ' et <i>r</i>·<i>a</i><sub>2</sub> = ' + fr(dot(r, a2), 2) + '.';
      if (P.txt === 'droite') msg += '<br>Ajustement d\'une droite <i>y</i> = <i>x</i><sub>1</sub> + <i>x</i><sub>2</sub><i>t</i> à trois mesures (<i>t</i> = 1, 2, 3)&nbsp;: <i>y</i> = ' + fr(x1, 2) + ' ' + (x2 < 0 ? '−' : '+') + ' ' + fr(Math.abs(x2), 2) + ' <i>t</i>.';
      out.innerHTML = msg;
    }
    sb.forEach(e => e.addEventListener('input', construire));
    sp.addEventListener('change', () => { const P = PLANS[+sp.value]; sb.forEach((e, i) => { e.value = P.b[i]; }); construire(); });
    const regarder = d => {
      const v = T(d).normalize();
      S.orienter(Math.asin(Math.max(-1, Math.min(1, v.y))) * 180 / Math.PI, Math.atan2(v.x, v.z) * 180 / Math.PI);
    };
    document.querySelectorAll('[data-p3-vue]').forEach(b => b.addEventListener('click', () => {
      const m = b.getAttribute('data-p3-vue');
      if (m === 'depart') { S.vueInitiale(); return; }
      if (!derniere) return;
      const { a1, a2 } = derniere;
      if (m === 'profil') regarder(a1);
      else regarder([a1[1] * a2[2] - a1[2] * a2[1], a1[2] * a2[0] - a1[0] * a2[2], a1[0] * a2[1] - a1[1] * a2[0]]);
    }));
    if (note) note.textContent = S.tactile ? 'Un doigt : tourner. Deux doigts : zoomer. Pour faire défiler la page, touchez en dehors de la figure.' : 'Glisser : tourner. Molette : zoomer. Double-clic : vue de départ.';
    sb.forEach((e, i) => { e.value = PLANS[0].b[i]; });
    construire();
  } else {
    const c = document.getElementById('p3-ctl'); if (c) c.style.display = 'none';
  }
}
