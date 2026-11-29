/* Où se cachent les racines complexes d'une parabole ? (three.js, socle scene3d.js)
   On écrit x = u + iv. Sur la droite verticale Re z = x0 (x0 = abscisse du sommet), le polynôme
   P(x0 + iv) = k − a v² est réel : c'est une « parabole cachée », perpendiculaire à la parabole
   réelle, de même sommet, retournée. Quand la parabole réelle ne touche pas l'axe, c'est la parabole
   cachée qui le coupe, aux racines complexes x0 ± i√(k/a).
   La surface (facultative) est y = Re P(u + iv) = a(u² − v²) + bu + c, une selle dont les deux
   paraboles sont les coupes principales.
   Conteneur attendu : <div id="r3-scene"></div>, curseurs r3-a, r3-b, r3-c, case r3-surf, boutons data-r3-vue. */
import { THREE, creerScene } from './scene3d.js?manip=2';

const hote = document.getElementById('r3-scene');
if (hote) {
  const BLEU = '#004D80', MAG = '#970E53', ORANGE = '#C2770B';
  const E = 0.5, W = 6;                          // échelle (unité de maths → unité de scène) et demi-fenêtre
  const fr = (v, d) => { if (Math.abs(v) < 0.5 * Math.pow(10, -d)) v = 0; return v.toFixed(d).replace('.', ',').replace('-', '−'); };
  const sa = document.getElementById('r3-a'), sb = document.getElementById('r3-b'), sc = document.getElementById('r3-c'), cs = document.getElementById('r3-surf');
  const out = document.getElementById('r3-val'), note = document.getElementById('r3-note');

  const S = creerScene(hote, { ratio: 0.9, hMax: 600, label: 'Scène en trois dimensions : le plan complexe à l\'horizontale, la valeur du polynôme à la verticale. La parabole réelle et la parabole cachée, perpendiculaires et de même sommet, et les racines du polynôme.', manip: true });
  if (S) {
    const groupe = new THREE.Group();
    S.scene.add(groupe);
    const H = W * E;
    S.cadrer(new THREE.Box3(new THREE.Vector3(-H - 0.55, -H - 0.1, -H - 0.5), new THREE.Vector3(H + 0.7, H + 0.6, H + 1.1)), new THREE.Vector3(0, 0, 0), 22, 32);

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
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false }));
      sp.scale.set(taille * w / h, taille, 1);
      sp.renderOrder = 10;
      return sp;
    }
    function vider() {
      while (groupe.children.length) {
        const c = groupe.children.pop();
        if (c.geometry) c.geometry.dispose();
        if (c.material) { if (c.material.map) c.material.map.dispose(); c.material.dispose(); }
      }
    }
    const mettre = (t, taille, coul, ital, x, y, z) => { const s = etiquette(t, taille, coul, ital); s.position.set(x, y, z); groupe.add(s); };
    const lignes = (pts, couleur, opacite) => {
      const g = new THREE.BufferGeometry().setFromPoints(pts);
      return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: couleur, transparent: true, opacity: opacite }));
    };

    function construire() {
      /* le curseur de a va de -1,5 à 1,5 et saute la zone |a| < 0,5 (parabole trop plate) : a = curseur ± 0,5 */
      const ua = parseFloat(sa.value), b = parseFloat(sb.value), c = parseFloat(sc.value), a = ua < 0 ? ua - 0.5 : ua + 0.5;
      document.getElementById('r3-av').textContent = fr(a, 2);
      document.getElementById('r3-bv').textContent = fr(b, 1);
      document.getElementById('r3-cv').textContent = fr(c, 1);
      const x0 = -b / (2 * a), k = c - b * b / (4 * a), D = b * b - 4 * a * c;
      vider();
      const X = u => u * E, Y = y => y * E, Z = v => v * E;
      const dans = y => Math.abs(y) <= W;

      // cube
      const h = H, C = [];
      for (const x of [-h, h]) for (const y of [-h, h]) for (const z of [-h, h]) C.push(new THREE.Vector3(x, y, z));
      const ar = [];
      for (let m = 0; m < 8; m++) for (const bit of [1, 2, 4]) if (!(m & bit)) ar.push(C[m], C[m | bit]);
      groupe.add(lignes(ar, 0x94a3b8, 0.7));

      // plan complexe (y = 0) et sa grille
      const plan = new THREE.Mesh(new THREE.PlaneGeometry(2 * h, 2 * h), new THREE.MeshBasicMaterial({ color: 0xdfeaf5, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }));
      plan.rotation.x = -Math.PI / 2;
      groupe.add(plan);
      const gr = [];
      for (let t = -W; t <= W; t += 2) { gr.push(new THREE.Vector3(X(t), 0, -h), new THREE.Vector3(X(t), 0, h), new THREE.Vector3(-h, 0, Z(t)), new THREE.Vector3(h, 0, Z(t))); }
      groupe.add(lignes(gr, 0x94a3b8, 0.35));

      // la selle y = Re P(u + iv)
      if (cs.checked) {
        const N = 44, R = 3.4, pos = [], idx = [], ok = [];
        for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
          const u = x0 - R + 2 * R * i / N, v = -R + 2 * R * j / N, y = a * (u * u - v * v) + b * u + c;
          pos.push(X(u), Y(Math.max(-W, Math.min(W, y))), Z(v)); ok.push(true);
        }
        for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
          const p = j * (N + 1) + i, q = p + 1, r = p + N + 1, s = r + 1;
          if (ok[p] && ok[q] && ok[r]) idx.push(p, r, q);
          if (ok[q] && ok[r] && ok[s]) idx.push(q, r, s);
        }
        for (let m = 0; m < ok.length; m++) { if (Math.abs(pos[3 * m]) > H) { ok[m] = false; } }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
        groupe.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x8fb3d4, transparent: true, opacity: 0.4, side: THREE.DoubleSide, roughness: 0.9, metalness: 0, depthWrite: false })));
        const fil = [], at = (j, i) => new THREE.Vector3(pos[3 * (j * (N + 1) + i)], pos[3 * (j * (N + 1) + i) + 1], pos[3 * (j * (N + 1) + i) + 2]);
        for (let j = 0; j <= N; j += 4) for (let i = 0; i < N; i++) if (ok[j * (N + 1) + i] && ok[j * (N + 1) + i + 1]) fil.push(at(j, i), at(j, i + 1));
        for (let i = 0; i <= N; i += 4) for (let j = 0; j < N; j++) if (ok[j * (N + 1) + i] && ok[(j + 1) * (N + 1) + i]) fil.push(at(j, i), at(j + 1, i));
        groupe.add(lignes(fil, 0x5b7fa6, 0.3));
      }

      // l'axe réel et la droite Re z = x0
      groupe.add(lignes([new THREE.Vector3(-h, 0.002, 0), new THREE.Vector3(h, 0.002, 0)], 0x004d80, 0.85));
      if (Math.abs(x0) <= W) groupe.add(lignes([new THREE.Vector3(X(x0), 0.002, -h), new THREE.Vector3(X(x0), 0.002, h)], 0x970e53, 0.85));

      // une courbe, en morceaux là où elle reste dans la fenêtre
      function courbe(f, couleur) {
        let run = [];
        const finir = () => {
          if (run.length > 1) groupe.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(run), run.length * 2, 0.055, 8, false), new THREE.MeshStandardMaterial({ color: couleur, roughness: 0.35 })));
          run = [];
        };
        for (let i = 0; i <= 240; i++) {
          const t = -W + 2 * W * i / 240, p = f(t);
          if (p && dans(p[1])) run.push(new THREE.Vector3(X(p[0]), Y(p[1]), Z(p[2]))); else finir();
        }
        finir();
      }
      courbe(u => [u, a * u * u + b * u + c, 0], BLEU);                                   // parabole réelle y = P(u)
      if (Math.abs(x0) <= W) courbe(v => [x0, k - a * v * v, v], MAG);                    // parabole cachée y = P(x0 + iv)

      // points : sommet, racines
      const bille = (x, y, z, couleur, r) => {
        const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshStandardMaterial({ color: couleur, roughness: 0.35 }));
        m.position.set(x, y, z); groupe.add(m);
      };
      if (Math.abs(x0) <= W && dans(k)) {
        bille(X(x0), Y(k), 0, '#1f2937', 0.085);
        groupe.add(lignes([new THREE.Vector3(X(x0), Y(k), 0), new THREE.Vector3(X(x0), 0, 0)], 0x475569, 0.6));
      }
      let msg;
      const sq = Math.sqrt(Math.abs(D));
      if (D > 1e-9) {
        const r1 = (-b - sq) / (2 * a), r2 = (-b + sq) / (2 * a);
        [r1, r2].forEach(r => { if (Math.abs(r) <= W) bille(X(r), 0, 0, ORANGE, 0.12); });
        msg = 'Δ = ' + fr(D, 2) + ' &gt; 0&nbsp;: la parabole coupe l\'axe, aux deux racines réelles ' + fr(r1, 2) + ' et ' + fr(r2, 2) + '. La parabole cachée, d\'équation y = ' + fr(k, 2) + (a > 0 ? ' − ' : ' + ') + fr(Math.abs(a), 2) + ' v², reste du même côté de l\'axe que le sommet&nbsp;: elle ne donne pas d\'autre racine.';
      } else if (D > -1e-9) {
        bille(X(x0), 0, 0, ORANGE, 0.12);
        msg = 'Δ = 0&nbsp;: le sommet est sur l\'axe. Les deux paraboles se touchent en la racine double ' + fr(x0, 2) + '.';
      } else {
        const v0 = sq / (2 * Math.abs(a));
        [v0, -v0].forEach(v => { if (Math.abs(v) <= W) bille(X(x0), 0, Z(v), MAG, 0.12); });
        if (Math.abs(x0) <= W) {
          mettre(fr(x0, 2) + ' + ' + fr(v0, 2) + ' i', 0.4, MAG, false, X(x0), 0.5, Z(v0));
          mettre(fr(x0, 2) + ' − ' + fr(v0, 2) + ' i', 0.4, MAG, false, X(x0), -0.5, Z(-v0));
        }
        msg = 'Δ = ' + fr(D, 2) + ' &lt; 0&nbsp;: la parabole ne touche pas l\'axe. Son sommet est en (' + fr(x0, 2) + ' ; ' + fr(k, 2) + '). La parabole cachée y = ' + fr(k, 2) + (a > 0 ? ' − ' : ' + ') + fr(Math.abs(a), 2) + ' v² coupe l\'axe en v = ±' + fr(v0, 2) + '&nbsp;: les racines sont ' + fr(x0, 2) + ' ± ' + fr(v0, 2) + ' i.';
      }
      out.innerHTML = msg;

      // graduations et noms des axes
      for (let t = -4; t <= 4; t += 2) {
        mettre(fr(t, 0), 0.34, '#475569', false, X(t), 0, h + 0.28);
      }
      for (let t = -6; t <= 6; t += 3) mettre(fr(t, 0), 0.34, '#475569', false, -h - 0.3, Y(t), h);
      mettre('Re z', 0.5, '#0f172a', true, h + 0.6, 0, 0);
      mettre('Im z', 0.5, '#0f172a', true, Math.abs(x0) <= W ? X(x0) : 0, 0, h + 0.95);
      mettre('y', 0.5, '#0f172a', true, -h - 0.3, h + 0.35, h);
    }

    [sa, sb, sc].forEach(e => e.addEventListener('input', construire));
    cs.addEventListener('change', construire);
    const vues = { face: [0, 0], cote: [0, 90], dessus: [88, 0], depart: null };
    document.querySelectorAll('[data-r3-vue]').forEach(b => b.addEventListener('click', () => {
      const v = vues[b.getAttribute('data-r3-vue')];
      if (v) S.orienter(v[0], v[1]); else S.vueInitiale();
    }));
    if (note) note.textContent = S.tactile ? 'Un doigt : tourner. Deux doigts : zoomer. Pour faire défiler la page, touchez en dehors de la figure.' : 'Glisser : tourner. Molette : zoomer. Double-clic : vue de départ.';
    construire();
  } else {
    const c = document.getElementById('r3-ctl'); if (c) c.style.display = 'none';
  }
}
