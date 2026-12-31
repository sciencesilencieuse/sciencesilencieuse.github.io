/* Page « Ordinateur », troisième partie : l'unité de contrôle et la machine complète.
     <div class="or-plan"></div>         plan de la machine, à explorer
     <div class="or-horloge"></div>      l'horloge et ses deux signaux dérivés
     <div class="or-instruction"></div>  décodage d'un octet d'instruction
     <div class="or-egypte"></div>       la multiplication égyptienne
     <div class="or-machine"></div>      la machine en marche, étape par étape
   La machine est celle de J. Clark Scott : 256 octets de RAM, quatre registres, six étapes par instruction.
   Nécessite dynsys.js, tqc/commun.js, ordinateur/outils.js et ordinateur/ual.js (Ord.calcul). */
(function () {
  'use strict';
  var D = window.Dyn, T = window.TQC, O = window.Ord;
  if (!O || !O.calcul) return;
  var el = D.el, C = O.C, txt = O.txt, bit = O.bit, NOMS = O.NOMS;

  /* ================================================================ LE PROCESSEUR SIMULÉ */
  function Machine() { this.ram = []; for (var k = 0; k < 256; k++) this.ram[k] = 0; this.raz(0); }
  Machine.prototype.raz = function (depart) { this.R = [0, 0, 0, 0]; this.TMP = this.ACC = this.IR = this.MAR = 0; this.IAR = depart; this.F = { C: 0, A: 0, E: 0, Z: 0 }; this.pas = 1; this.fin = false; };
  /* les fils que l'unité de contrôle met à 1 pendant l'étape p : e = qui parle, s = qui écoute, op, b1 = bus 1, d = drapeaux enregistrés */
  Machine.prototype.ordres = function (p) {
    var I = this.IR, ra = I >> 2 & 3, rb = I & 3, op = I >> 4 & 7, h = I >> 4, F = this.F;
    function o(e, s, t, x) { x = x || {}; return { e: e, s: s, t: t, op: x.op || 0, b1: !!x.b1, d: !!x.d, r: !!x.r }; }
    var avance = { b1: 1 };
    if (p === 1) return o('IAR', ['MAR', 'ACC'], 'L\'adresse de l\'instruction part vers la RAM. Au passage, l\'UAL lui ajoute 1.', avance);
    if (p === 2) return o('RAM', ['IR'], 'La RAM envoie l\'octet demandé&nbsp;: c\'est l\'instruction. Elle s\'installe dans IR.');
    if (p === 3) return o('ACC', ['IAR'], 'L\'adresse augmentée de 1 retourne dans IAR&nbsp;: la suite est prête.');
    if (h > 7) {
      if (p === 4) return o('R' + rb, ['TMP'], 'R' + rb + ' est mis de côté dans TMP, à l\'entrée <i>b</i> de l\'UAL.');
      if (p === 5) return o('R' + ra, ['ACC'], 'R' + ra + ' arrive à l\'entrée <i>a</i>. ' + (op === 7 ? 'L\'UAL compare, et seuls les drapeaux comptent&nbsp;: ACC ne reçoit qu\'un 0, qui ne servira pas.' : 'L\'UAL calcule ' + NOMS[op] + ', le résultat attend dans ACC.'), { op: op, d: 1, r: 1 });
      return op === 7 ? o('', [], 'Rien à ranger&nbsp;: une comparaison ne produit pas d\'octet.') : o('ACC', ['R' + rb], 'Le résultat est rangé dans R' + rb + '.');
    }
    switch (h) {
      case 0: return p === 4 ? o('R' + ra, ['MAR'], 'R' + ra + ' contient l\'adresse à lire.') : p === 5 ? o('RAM', ['R' + rb], 'L\'octet lu est copié dans R' + rb + '.') : o('', [], 'Rien à faire&nbsp;: l\'étape passe à vide.');
      case 1: return p === 4 ? o('R' + ra, ['MAR'], 'R' + ra + ' contient l\'adresse où écrire.') : p === 5 ? o('R' + rb, ['RAM'], 'R' + rb + ' est copié dans la RAM.') : o('', [], 'Rien à faire&nbsp;: l\'étape passe à vide.');
      case 2: return p === 4 ? o('IAR', ['MAR', 'ACC'], 'La donnée est juste après l\'instruction&nbsp;: on va la chercher à l\'adresse suivante.', avance) : p === 5 ? o('RAM', ['R' + rb], 'La donnée est copiée dans R' + rb + '.') : o('ACC', ['IAR'], 'On saute par-dessus la donnée, qui n\'est pas une instruction.');
      case 3: return p === 4 ? o('R' + rb, ['IAR'], 'La prochaine instruction sera à l\'adresse contenue dans R' + rb + '.') : o('', [], 'Rien à faire&nbsp;: l\'étape passe à vide.');
      case 4: return p === 4 ? o('IAR', ['MAR'], 'L\'adresse du saut est rangée juste après l\'instruction.') : p === 5 ? o('RAM', ['IAR'], 'Elle remplace le contenu d\'IAR&nbsp;: le programme continue ailleurs.') : o('', [], 'Rien à faire&nbsp;: l\'étape passe à vide.');
      case 5:
        var oui = (I & 8 && F.C) || (I & 4 && F.A) || (I & 2 && F.E) || (I & 1 && F.Z);
        return p === 4 ? o('IAR', ['MAR', 'ACC'], 'L\'adresse du saut est rangée juste après l\'instruction.', avance) : p === 5 ? o('ACC', ['IAR'], 'Par défaut, on passe à l\'instruction d\'après.')
          : oui ? o('RAM', ['IAR'], 'Le drapeau est levé&nbsp;: l\'adresse du saut remplace celle d\'IAR.') : o('', [], 'Le drapeau est baissé&nbsp;: pas de saut, on continue tout droit.');
      case 6: return p === 4 ? o('', [], 'L\'UAL calcule 0 + 1, qui ne lève aucun drapeau&nbsp;: les quatre retombent à 0.', { b1: 1, d: 1 }) : o('', [], 'Rien à faire&nbsp;: l\'étape passe à vide.');
      /* bit 3 : 1 pour sortir, 0 pour entrer ; ES désigne le monde extérieur : l'objet this.io, s'il existe,
         dont on appelle ecrire(octet, adresse) et lire(adresse), où adresse vaut 1 pour Addr et 0 pour Data (voir peripheriques.js) */
      case 7:
        if (I & 8) return p === 4 ? o('R' + rb, ['ES'], 'R' + rb + ' parle, et le périphérique écoute.') : o('', [], 'Rien à faire&nbsp;: l\'étape passe à vide.');
        return p === 5 ? o('ES', ['R' + rb], 'Le périphérique parle, et R' + rb + ' écoute.') : o('', [], 'Rien à faire&nbsp;: l\'étape passe à vide.');
    }
  };
  Machine.prototype.lire = function (n) { return n === 'RAM' ? this.ram[this.MAR] : n[0] === 'R' ? this.R[+n[1]] : n === 'ES' ? (this.io ? this.io.lire(this.IR >> 2 & 1) : 0) : n ? this[n] : 0; };
  Machine.prototype.ecrire = function (n, v) { if (n === 'RAM') this.ram[this.MAR] = v; else if (n === 'ES') { if (this.io) this.io.ecrire(v, this.IR >> 2 & 1); } else if (n[0] === 'R') this.R[+n[1]] = v; else this[n] = v; };
  /* exécute une étape ; renvoie les ordres et la valeur qui a circulé sur le bus */
  Machine.prototype.etape = function () {
    var q = this.ordres(this.pas), v = this.lire(q.e), u = O.calcul(q.op, v, q.b1 ? 1 : this.TMP, q.r ? this.F.C : 0), moi = this;
    q.bus = v; q.p = this.pas; q.u = u;
    q.s.forEach(function (n) { moi.ecrire(n, n === 'ACC' ? u.v : v); });
    if (q.d) this.F = { C: u.C, A: u.A, E: u.E, Z: u.Z };
    this.pas = this.pas % 6 + 1;
    return q;
  };

  /* ---- assembleur : une ligne -> des octets, et retour ---- */
  function coder(l) {
    var m = l.trim().split(/[\s,]+/), n = m[0], r = function (k) { return +m[k][1]; };
    var c = NOMS.indexOf(n);
    if (c >= 0) return [128 | c << 4 | r(1) << 2 | (m[2] ? r(2) : r(1))];
    if (n === 'LD') return [r(1) << 2 | r(2)];
    if (n === 'ST') return [16 | r(1) << 2 | r(2)];
    if (n === 'DATA') return [32 | r(1), +m[2]];
    if (n === 'JMPR') return [48 | r(1)];
    if (n === 'JMP') return [64, +m[1]];
    if (n === 'CLF') return [96];
    if (n === 'IN' || n === 'OUT') return [112 | (n === 'OUT' ? 8 : 0) | (m[1] === 'Addr' ? 4 : 0) | r(2)];
    if (n[0] === 'J') { var f = 0; n.slice(1).split('').forEach(function (d) { f |= { C: 8, A: 4, E: 2, Z: 1 }[d]; }); return [80 | f, +m[1]]; }
    return [0];
  }
  function lisible(I, suivant) {
    var ra = 'R' + (I >> 2 & 3), rb = 'R' + (I & 3), h = I >> 4, op = h & 7, x = suivant === undefined ? 'adresse' : suivant;
    if (h > 7) return NOMS[op] + ' ' + (op > 0 && op < 4 && ra === rb ? ra : ra + ', ' + rb);
    if (h === 5) { var f = (I & 8 ? 'C' : '') + (I & 4 ? 'A' : '') + (I & 2 ? 'E' : '') + (I & 1 ? 'Z' : ''); return f ? 'J' + f + ' ' + x : 'J (sans drapeau)'; }
    return ['LD ' + ra + ', ' + rb, 'ST ' + ra + ', ' + rb, 'DATA ' + rb + ', ' + (suivant === undefined ? 'donnée' : suivant), 'JMPR ' + rb, 'JMP ' + x, '', 'CLF', ['IN Data, ', 'IN Addr, ', 'OUT Data, ', 'OUT Addr, '][I >> 2 & 3] + rb][h];
  }

  /* ================================================================ LE DESSIN DE LA MACHINE
     q : ordres de l'étape en cours (ou null) ; M : la machine (ou null) ; o.sel : bloc choisi ; o.clic : blocs cliquables ;
     o.titre, o.sous : textes à la place des six étapes */
  var LARGE = { W: 640, H: 400, xb: 14, yh: 14, yb: 386, RAM: [556, 82, 74, 270], MAR: [556, 28, 74, 40], R: [238, 70, 44, 58, 42], TMP: [92, 44, 58, 38], B1: [92, 100, 58, 26], UAL: [34, 150, 116, 104], xa: 58, ACC: [63, 300, 58, 42], F: [172, 158, 44, 78], UC: [250, 122, 262, 150], IR: [290, 312, 70, 42], IAR: [404, 312, 70, 42] };
  var ETROIT = { W: 400, H: 452, xb: 8, yh: 12, yb: 440, RAM: [334, 92, 60, 312], MAR: [334, 28, 60, 46], R: [122, 51, 44, 46, 44], TMP: [64, 44, 50, 40], B1: [64, 100, 50, 28], UAL: [20, 152, 94, 112], xa: 38, ACC: [42, 318, 50, 44], F: [128, 160, 36, 88], UC: [182, 124, 136, 176], IR: [182, 344, 58, 46], IAR: [256, 344, 60, 46] };
  function format(w) { var L = w < 520 ? ETROIT : LARGE; return [L.W, L.H, L]; }
  var ACTIF = { UAL: C.rose, UC: C.bleu, RAM: C.violet, MAR: C.violet, R: C.vert, ACC: C.vert, TMP: C.vert, IR: C.vert, IAR: C.vert, B1: C.ocre, F: C.rose };
  function dessinerMachine(S, M, q, o) {
    var L = S.forme, f = '', l = [], petit = L === ETROIT, e = q ? q.e : '', s = q ? q.s : [], vif = q && q.e;
    function ouv(n) { return e === n; } function ecr(n) { return s.indexOf(n) >= 0; }
    function cx(b) { return b[0] + b[2] / 2; }
    function RR(k) { return [L.R[0] + k * L.R[1], L.R[2], L.R[3], L.R[4]]; }
    /* le bus et ses branches */
    var ram = L.RAM, mar = L.MAR, xr = cx(ram), k;
    function br(d, v) { f += O.bus(d, v); }
    for (k = 0; k < 4; k++) br('M' + cx(RR(k)) + ',' + L.yh + ' V' + L.R[2], ouv('R' + k) || ecr('R' + k));
    br('M' + cx(L.TMP) + ',' + L.yh + ' V' + L.TMP[1], ecr('TMP'));
    br('M' + L.xa + ',' + L.yh + ' V' + L.UAL[1], vif && ecr('ACC') || q && q.d && vif);
    br('M' + cx(L.ACC) + ',' + (L.ACC[1] + L.ACC[3]) + ' V' + L.yb, ouv('ACC'));
    br('M' + cx(L.IR) + ',' + (L.IR[1] + L.IR[3]) + ' V' + L.yb, ecr('IR'));
    br('M' + cx(L.IAR) + ',' + (L.IAR[1] + L.IAR[3]) + ' V' + L.yb, ouv('IAR') || ecr('IAR'));
    br('M' + xr + ',' + mar[1] + ' V' + L.yh + ' H' + L.xb + ' V' + L.yb + ' H' + xr + ' V' + (ram[1] + ram[3]), vif);
    br('M' + cx(L.TMP) + ',' + (L.TMP[1] + L.TMP[3]) + ' V' + L.B1[1], q && !q.b1 && (q.d || o.titre && ecr('ACC')));
    br('M' + cx(L.B1) + ',' + (L.B1[1] + L.B1[3]) + ' V' + L.UAL[1], q && (q.b1 || q.d || o.titre && ecr('ACC')));
    br('M' + cx(L.ACC) + ',' + (L.UAL[1] + L.UAL[3]) + ' V' + L.ACC[1], ecr('ACC'));
    br('M' + xr + ',' + (mar[1] + mar[3]) + ' V' + ram[1], ouv('RAM') || ecr('RAM') || ecr('MAR'));
    br('M' + cx(L.IR) + ',' + L.IR[1] + ' V' + (L.UC[1] + L.UC[3]), q && q.p > 2);
    /* les fils de commande, tous issus de l'unité de contrôle */
    var uc = L.UC, ug = uc[0], ud = uc[0] + uc[2], ub = uc[1] + uc[3], j = petit ? 5 : 8;
    for (k = 0; k < 4; k++) { var r = RR(k), y1 = r[1] + r[3], xs = r[0] + r[2] * 0.28, xe = r[0] + r[2] * 0.72, yc = uc[1];
      [[xs, ecr('R' + k), 0], [xe, ouv('R' + k), 1]].forEach(function (z) { var dedans = z[0] > ug + 4 && z[0] < ud - 4, xi = Math.max(ug + 6 + 8 * (2 * k + z[2]), Math.min(z[0], ud - 6)), yi = yc - 6 - (petit ? 4 * (3 - 2 * k - z[2]) : 4 * (1 - z[2])); l.push([dedans ? 'M' + z[0] + ',' + y1 + ' V' + yc : 'M' + z[0] + ',' + y1 + ' V' + yi + ' H' + xi + ' V' + yc, z[1]]); }); }
    var xm = L.TMP[0] + L.TMP[2], g1 = petit ? L.F[0] + 42 : ug - 14, g2 = petit ? L.F[0] + 46 : ug - 7;
    l.push(['M' + xm + ',' + (L.TMP[1] + L.TMP[3] - 8) + ' H' + (petit ? 118 : 222) + ' V' + (uc[1] + (petit ? 14 : 14)) + ' H' + ug, ecr('TMP')]);
    l.push(['M' + xm + ',' + (L.B1[1] + 13) + ' H' + (petit ? 121 : 214) + ' V' + (uc[1] + (petit ? 20 : 24)) + ' H' + ug, q && q.b1]);
    for (k = 0; k < 3; k++) l.push(['M' + (L.UAL[0] + L.UAL[2]) + ',' + (L.UAL[1] + L.UAL[3] - 14 + 5 * k) + ' H' + ug, q && q.op >> (2 - k) & 1]);
    ['C', 'A', 'E', 'Z'].forEach(function (n, i) { var y = L.F[1] + L.F[3] * (i + 0.5) / 4; l.push(['M' + (L.UAL[0] + L.UAL[2]) + ',' + y + ' H' + L.F[0], q && q.d && q.u[n]], ['M' + (L.F[0] + L.F[2]) + ',' + y + ' H' + ug, M && M.F[n]]); });
    var xa = L.ACC[0] + L.ACC[2], ia = L.IR, ib = L.IAR;
    l.push(['M' + xa + ',' + (L.ACC[1] + 14) + ' H' + (petit ? 196 : 266) + ' V' + ub, ecr('ACC')], ['M' + xa + ',' + (L.ACC[1] + (petit ? 8 : 6)) + ' H' + (petit ? 188 : 258) + ' V' + ub, ouv('ACC')]);
    l.push(['M' + (ia[0] + 12) + ',' + ia[1] + ' V' + ub, ecr('IR')], ['M' + (ib[0] + 14) + ',' + ib[1] + ' V' + ub, ecr('IAR')], ['M' + (ib[0] + ib[2] - 14) + ',' + ib[1] + ' V' + ub, ouv('IAR')]);
    l.push(['M' + ud + ',' + (uc[1] + 12) + ' H' + (ud + j) + ' V' + (mar[1] + mar[3] - 10) + ' H' + mar[0], ecr('MAR')], ['M' + ud + ',' + (uc[1] + 60) + ' H' + ram[0], ecr('RAM')], ['M' + ud + ',' + (uc[1] + 76) + ' H' + ram[0], ouv('RAM')]);
    f += O.fils(l);
    /* les blocs */
    function bloc(cle, b, nom, val, coul, fond, act) {
      var sel = o.sel === cle, c = O.boite(b[0], b[1], b[2], b[3], { c: act ? C.ocre : coul, f: act ? C.fO : sel ? coul : fond, ep: act || sel ? 2.3 : 1.4, r: 6 }), cl = sel ? '#fff' : coul;
      if (val === undefined || val === null) c += txt(b[0] + b[2] / 2, b[1] + b[3] / 2, nom, { t: 13.5, c: cl, g: 1 });
      else c += txt(b[0] + b[2] / 2, b[1] + b[3] * 0.28, nom, { t: 12, c: cl }) + txt(b[0] + b[2] / 2, b[1] + b[3] * 0.68, val, { t: 15, g: 1 });
      f += o.clic ? O.touche(cle, nom, c) : c;
    }
    var N = !!M;
    for (k = 0; k < 4; k++) bloc('R', RR(k), 'R' + k, N ? M.R[k] : null, C.vert, C.fV, ouv('R' + k) || ecr('R' + k));
    bloc('TMP', L.TMP, 'TMP', N ? M.TMP : null, C.vert, C.fV, ecr('TMP'));
    bloc('B1', L.B1, 'bus 1', null, C.ocre, '#FFF8EC', q && q.b1);
    bloc('ACC', L.ACC, 'ACC', N ? M.ACC : null, C.vert, C.fV, ouv('ACC') || ecr('ACC'));
    bloc('IR', L.IR, 'IR', N ? M.IR : null, C.vert, C.fV, ecr('IR'));
    bloc('IAR', L.IAR, 'IAR', N ? M.IAR : null, C.vert, C.fV, ouv('IAR') || ecr('IAR'));
    bloc('MAR', mar, 'MAR', N ? M.MAR : null, C.violet, C.fVi, ecr('MAR'));
    bloc('RAM', ram, N ? 'case ' + M.MAR : 'RAM', N ? M.ram[M.MAR] : null, C.violet, C.fVi, ouv('RAM') || ecr('RAM'));
    if (N) f += txt(xr, ram[1] + ram[3] - 16, 'RAM', { t: 13.5, g: 1, c: C.violet });
    var calcule = q && (ecr('ACC') || q.d);
    bloc('UAL', L.UAL, N && calcule ? NOMS[q.op] : 'UAL', N && calcule && q.op < 7 ? q.u.v : null, C.rose, C.fR, calcule);
    f += txt(L.xa, L.UAL[1] + 11, '<tspan font-style="italic">a</tspan>', { t: 12, c: o.sel === 'UAL' ? '#fff' : C.rose }) + txt(cx(L.B1), L.UAL[1] + 11, '<tspan font-style="italic">b</tspan>', { t: 12, c: o.sel === 'UAL' ? '#fff' : C.rose });
    var df = O.boite(L.F[0], L.F[1], L.F[2], L.F[3], { c: C.rose, f: o.sel === 'F' ? C.rose : '#fff', r: 6, ep: 1.4 });
    ['C', 'A', 'E', 'Z'].forEach(function (n, i) { var h = L.F[3] / 4, y = L.F[1] + h * i, v = M && M.F[n]; if (v) df += '<rect x="' + (L.F[0] + 3) + '" y="' + (y + 2.5) + '" width="' + (L.F[2] - 6) + '" height="' + (h - 5) + '" rx="3" fill="' + C.rose + '"/>'; df += txt(L.F[0] + L.F[2] / 2, y + h / 2, n, { t: 12, g: 1, c: v || o.sel === 'F' ? '#fff' : C.rose }); });
    f += o.clic ? O.touche('F', 'drapeaux', df) : df;
    /* l'unité de contrôle et ses six étapes */
    var cu = O.boite(uc[0], uc[1], uc[2], uc[3], { c: C.bleu, f: o.sel === 'UC' ? C.bleu : C.fB, r: 9, ep: o.sel === 'UC' ? 2.3 : 1.4 }), xm2 = cx(uc);
    if (!N) cu += petit ? txt(xm2, uc[1] + 78, 'Unité', { t: 15, g: 1, c: o.sel === 'UC' ? '#fff' : C.bleu }) + txt(xm2, uc[1] + 100, 'de contrôle', { t: 15, g: 1, c: o.sel === 'UC' ? '#fff' : C.bleu }) : txt(xm2, uc[1] + uc[3] / 2, 'Unité de contrôle', { t: 16, g: 1, c: o.sel === 'UC' ? '#fff' : C.bleu });
    else if (o.titre) cu += txt(xm2, uc[1] + uc[3] * 0.3, o.titre, { t: petit ? 15 : 18, g: 1, c: C.bleu }) + txt(xm2, uc[1] + uc[3] * 0.52, o.sous, { t: 13, c: C.doux }) + txt(xm2, uc[1] + uc[3] * 0.74, vif ? 'bus&nbsp;: ' + q.bus : 'bus libre', { t: 13, c: vif ? '#8A5208' : C.doux, g: vif });
    else {
      for (k = 1; k <= 6; k++) { var col = petit ? (k - 1) % 3 : k - 1, lig = petit ? Math.floor((k - 1) / 3) : 0, X = xm2 + (petit ? 36 * (col - 1) : 36 * (col - 2.5)), Y = uc[1] + 34 + 32 * lig, ici = q && q.p === k; cu += '<circle cx="' + X + '" cy="' + Y + '" r="12" fill="' + (ici ? C.ocre : '#fff') + '" stroke="' + (ici ? C.ocre : C.bleu) + '" stroke-width="1.3" vector-effect="non-scaling-stroke"/>' + txt(X, Y, k, { t: 13, g: ici, c: ici ? '#fff' : C.bleu }); }
      cu += txt(xm2, uc[1] + (petit ? 104 : 78), q && q.p < 3 ? 'chercher' : lisible(M.IR, o.arg), { t: petit ? 15 : 17, g: 1, c: C.bleu }) + txt(xm2, uc[1] + (petit ? 128 : 104), q && q.p < 3 ? 'l\'instruction' : O.bin(M.IR), { t: 13, c: C.doux }) + txt(xm2, uc[1] + (petit ? 152 : 128), vif ? 'bus&nbsp;: ' + q.bus : 'bus libre', { t: 13, c: vif ? '#8A5208' : C.doux, g: vif });
    }
    return f + (o.clic ? O.touche('UC', 'unité de contrôle', cu) : cu);
  }

  /* ================================================================ LE PLAN */
  function Plan(host) {
    var sel = null, DIT = {
      RAM: '<b>La mémoire centrale (RAM).</b> 256 octets numérotés, qui contiennent le programme et ses données. <a href="#la-ram">Sa section</a>.',
      MAR: '<b>Le registre d\'adresse (MAR).</b> Il retient le numéro de la case choisie dans la RAM. <a href="#256-cases-à-la-croisée">Son rôle</a>.',
      R: '<b>Les registres R0 à R3.</b> Quatre octets à portée de main, sur lesquels le programme travaille. <a href="#loctet-et-le-registre">Leur construction</a>.',
      UAL: '<b>L\'unité arithmétique et logique (UAL).</b> Elle additionne, décale, compare. C\'est la seule partie qui calcule. <a href="#lual">Sa section</a>.',
      ACC: '<b>L\'accumulateur (ACC).</b> Il recueille le résultat de l\'UAL, le temps que le bus se libère. <a href="#tmp-bus-1-et-acc">Son rôle</a>.',
      TMP: '<b>Le registre temporaire (TMP).</b> Il retient le second nombre d\'un calcul, car le bus n\'en transporte qu\'un à la fois. <a href="#tmp-bus-1-et-acc">Son rôle</a>.',
      B1: '<b>Bus 1.</b> Sur commande, il remplace le second nombre par 1. Il sert surtout à passer à l\'instruction suivante. <a href="#tmp-bus-1-et-acc">Son schéma</a>.',
      F: '<b>Les drapeaux.</b> Quatre bits sur le dernier calcul&nbsp;: retenue (C), <i>a</i> plus grand (A), égalité (E), zéro (Z). <a href="#décider">À quoi ils servent</a>.',
      IR: '<b>Le registre d\'instruction (IR).</b> Il contient l\'ordre en cours d\'exécution. <a href="#le-code-des-instructions">Comment il se lit</a>.',
      IAR: '<b>Le registre d\'adresse d\'instruction (IAR).</b> C\'est le marque-page du programme&nbsp;: l\'adresse de la prochaine instruction. <a href="#six-étapes-toujours-les-mêmes">Comment il avance</a>.',
      UC: '<b>L\'unité de contrôle.</b> Elle ne calcule rien. Elle lit l\'instruction et actionne, au bon moment, tous les fils <i>s</i> et <i>e</i>. <a href="#lunité-de-contrôle">Sa section</a>.'
    };
    var S = O.planche(host, format, 'Plan de l\'ordinateur : à gauche l\'unité de calcul, au centre l\'unité de contrôle, en haut les registres, à droite la RAM ; un bus fait le tour.', function () { return dessinerMachine(S, null, null, { sel: sel, clic: true }); });
    var info = T.infos(host, [DIT.UC, DIT.B1]);
    S.clic(function (k) { sel = k; S.dessiner(); info.innerHTML = DIT[k]; });
    info.innerHTML = 'Cliquez sur une pièce pour savoir à quoi elle sert.'; S.dessiner();
  }

  /* ================================================================ L'HORLOGE */
  function Horloge(host) {
    var t = 0.62, PER = 74, X0 = 70, N = 5.6, Y = [44, 84, 132, 172];
    function clk(u) { u = u - Math.floor(u); return u < 0.5 ? 1 : 0; }
    var F = [function (u) { return clk(u); }, function (u) { return clk(u - 0.25); }, function (u) { return clk(u) | clk(u - 0.25); }, function (u) { return clk(u) & clk(u - 0.25); }];
    var NOM = ['horloge', 'retardée', '<tspan font-style="italic">e</tspan>&nbsp;: OU', '<tspan font-style="italic">s</tspan>&nbsp;: ET'], COU = [C.doux, C.doux, C.ocre, C.rose];
    var S = O.planche(host, [500, 226], 'Chronogrammes : l\'horloge, sa copie retardée d\'un quart de période, leur OU, qui commande e, et leur ET, qui commande s.', function () {
      var f = '', x = X0 + t * PER;
      for (var k = 0; k < 5; k++) f += '<rect x="' + (X0 + k * PER) + '" y="16" width="' + PER + '" height="172" fill="' + (k % 2 ? '#F7F9FB' : '#EEF3F8') + '"/>' + txt(X0 + (k + 0.375) * PER, 204, 'étape ' + (k + 1), { t: 13, c: Math.floor(t) === k ? '#8A5208' : C.doux, g: Math.floor(t) === k });
      F.forEach(function (g, i) {
        var d = '', p = null;
        for (var n = 0; n <= 20; n++) { var u = n / 4, v = g(u + 0.01), X = (X0 + u * PER).toFixed(1), yy = Y[i] - (v ? 20 : 0); if (p === null) d = 'M' + X + ',' + yy; else if (v !== p) d += ' H' + X + ' V' + yy; p = v; }
        d += ' H' + (X0 + 5 * PER);
        f += O.trait('M' + X0 + ',' + Y[i] + ' H' + (X0 + 5 * PER), C.pale, 1) + O.trait(d, COU[i], i > 1 ? 2.3 : 1.5) + txt(X0 - 8, Y[i] - 9, NOM[i], { t: 13, a: 'end', c: COU[i], g: i > 1 });
        f += '<circle cx="' + x.toFixed(1) + '" cy="' + (Y[i] - (g(t) ? 20 : 0)) + '" r="4" fill="' + COU[i] + '"/>';
      });
      return f + O.trait('M' + x.toFixed(1) + ',12 V190', C.encre, 1.2, '4 3') + bit(X0 + 5 * PER + 26, Y[2] - 9, F[2](t), { w: 22 }) + bit(X0 + 5 * PER + 26, Y[3] - 9, F[3](t), { w: 22, c: C.rose });
    }, 700);
    var info = T.infos(host, ['<b><i>e</i> est levé, <i>s</i> pas encore&nbsp;:</b> le registre parle, et les fils du bus ont le temps de s\'établir.']);
    function dire() {
      var e = F[2](t), s = F[3](t), u = t - Math.floor(t);
      var m = s ? '<b><i>e</i> et <i>s</i> sont levés&nbsp;:</b> un registre parle, un autre enregistre.' : e ? (u < 0.4 ? '<b><i>e</i> est levé, <i>s</i> pas encore&nbsp;:</b> le registre parle, et les fils du bus ont le temps de s\'établir.' : '<b><i>s</i> est déjà retombé&nbsp;:</b> la copie est à l\'abri avant que le bus ne change.') : '<b>Tout est baissé&nbsp;:</b> le bus se vide avant l\'étape suivante.';
      if (info.innerHTML !== m && m !== dire.m) { info.innerHTML = m; dire.m = m; }
    }
    var ctl = T.commandes(host), bt = T.boutons(ctl);
    var an = T.animer(host, function (dt) { t = (t + dt * 0.32) % 5; cur.set(t); S.dessiner(); dire(); }, bt);
    var cur = D.slider(T.grille(ctl), 'instant', 0, 4.99, 0.01, t, function (v) { return 'étape ' + (Math.floor(v) + 1); }, function (v) { t = v; if (an.anime) an.marche(false); S.dessiner(); dire(); });
    S.dessiner(); dire();
  }

  /* ================================================================ DÉCODER UNE INSTRUCTION */
  function Instruction(host) {
    var defi;
    var I = 0x86, M = new Machine();
    var g = O.octets(host), oc = O.octet(g, 'IR', I, function (v) { I = v; maj(); }, C.vert);
    var champs = el('div', 'or-champs'), asm = el('p', 'or-asm'), et = el('div', 'or-etapes'); host.appendChild(champs); host.appendChild(asm); host.appendChild(et);
    var bt = T.boutons(T.commandes(host));
    [['ADD R1, R2', 0x86], ['LD R0, R3', 0x03], ['ST R0, R1', 0x11], ['DATA R3', 0x23], ['JMP', 0x40], ['JC', 0x58], ['CLF', 0x60], ['OUT Data, R2', 0x7A]].forEach(function (q) { D.bouton(bt, q[0], function () { I = q[1]; oc.set(I); maj(); }); });
    function champ(b, nom, c) { return '<div class="or-champ" style="border-color:' + c + '"><b style="color:' + c + '">' + b + '</b><span>' + nom + '</span></div>'; }
    function maj() { if (defi) defi();
      var b = O.bin(I, ''), h = I >> 4, ra = 'R' + (I >> 2 & 3), rb = 'R' + (I & 3), s;
      if (h > 7) s = champ(b[0], 'un calcul', C.ocre) + champ(b.slice(1, 4), 'opération&nbsp;: ' + NOMS[h & 7], C.rose) + champ(b.slice(4, 6), 'premier&nbsp;: ' + ra, C.bleu) + champ(b.slice(6), 'second&nbsp;: ' + rb, C.vert);
      else {
        s = champ(b[0], 'pas un calcul', C.ocre) + champ(b.slice(1, 4), ['lire la RAM', 'écrire en RAM', 'charger une donnée', 'sauter (registre)', 'sauter', 'sauter si…', 'baisser les drapeaux', 'périphériques'][h], C.rose);
        if (h < 2) s += champ(b.slice(4, 6), 'adresse&nbsp;: ' + ra, C.bleu) + champ(b.slice(6), 'octet&nbsp;: ' + rb, C.vert);
        else if (h === 5) s += champ(b.slice(4), 'drapeaux C, A, E, Z', C.bleu);
        else if (h === 2 || h === 3) s += champ(b.slice(4, 6), 'sans effet', C.gris) + champ(b.slice(6), 'registre&nbsp;: ' + rb, C.vert);
        else if (h === 7) s += champ(b[4], I & 8 ? 'sortie' : 'entrée', C.bleu) + champ(b[5], I & 4 ? 'adresse' : 'donnée', C.violet) + champ(b.slice(6), 'registre&nbsp;: ' + rb, C.vert);
        else s += champ(b.slice(4), 'sans effet', C.gris);
      }
      champs.innerHTML = s; asm.textContent = lisible(I);
      M.IR = I; M.F = { C: 1, A: 1, E: 1, Z: 1 };
      var t = [4, 5, 6].map(function (p) { return '<span class="or-num">' + p + '</span><span>' + M.ordres(p).t + '</span>'; });
      if (h === 5) t[2] = '<span class="or-num">6</span><span>' + ((I & 15) ? 'Si l\'un des drapeaux désignés est levé, l\'adresse du saut remplace celle d\'IAR.' : 'Aucun drapeau n\'est désigné&nbsp;: jamais de saut.') + '</span>';
      et.innerHTML = t.join('');
    }
    maj();
    defi = O.defis(host, [
      ['Composer l\'instruction qui met R3 à zéro en un seul octet.', function () { return I === 0xEF; }, 'Que donne le XOR d\'un nombre avec lui-même&nbsp;?'],
      ['Composer «&nbsp;sauter si plus grand ou égal&nbsp;».', function () { return I === 0x56; }],
      ['Trouver un octet qui fait la même chose que 0010&#8239;0011.', function () { return I >> 4 === 2 && (I & 3) === 3 && I !== 0x23; }, 'Certains bits sont sans effet.']
    ]);
  }

  /* ================================================================ MULTIPLICATION ÉGYPTIENNE */
  function Egypte(host) {
    var defi;
    var a = 21, b = 9, t = el('div', 'or-egy'); host.appendChild(t);
    var g = T.grille(T.commandes(host));
    D.slider(g, 'premier nombre', 1, 63, 1, a, String, function (v) { a = v; maj(); });
    D.slider(g, 'second nombre', 1, 63, 1, b, String, function (v) { b = v; maj(); });
    var info = T.infos(host, ['63 = 32 + 16 + 8 + 4 + 2 + 1, donc 63 × 63 = 2016 + 1008 + 504 + 252 + 126 + 63 = <b>3969</b>.']);
    function maj() { if (defi) defi();
      var h = '<span class="t">bit de&nbsp;' + a + '</span><span class="t">puissances de&nbsp;2</span><span class="t">doubles de&nbsp;' + b + '</span>', p = [], d = [];
      for (var k = 0; k < 6; k++) { var v = a >> k & 1, c = v ? 'oui' : 'non'; if (v) { p.unshift(1 << k); d.unshift(b << k); } h += '<span class="' + c + '">' + v + '</span><span class="' + c + '">' + (1 << k) + '</span><span class="' + c + '">' + (b << k) + '</span>'; }
      t.innerHTML = h;
      info.innerHTML = (p.length > 1 ? a + ' = ' + p.join(' + ') + ', donc ' : '') + a + ' × ' + b + ' = ' + (p.length > 1 ? d.join(' + ') + ' = ' : '') + '<b>' + a * b + '</b>.';
    }
    maj();
    defi = O.defis(host, [
      ['Trouver un nombre pour lequel une seule ligne suffit.', function () { return (a & a - 1) === 0; }],
      ['Trouver celui qui demande toutes les lignes.', function () { return a === 63; }]
    ]);
  }

  /* ================================================================ LA MACHINE EN MARCHE */
  var PROG = {
    mult: { nom: 'Multiplier', src: ['DATA R3, 1', 'XOR R2, R2', 'CLF', 'SHR R0', 'JC 59', 'JMP 61', 'CLF', 'ADD R1, R2', 'CLF', 'SHL R1', 'SHL R3', 'JC 68', 'JMP 53'], regle: true },
    add: { nom: 'Additionner', src: ['DATA R0, 200', 'DATA R1, 201', 'LD R0, R2', 'LD R1, R3', 'CLF', 'ADD R2, R3', 'DATA R0, 202', 'ST R0, R3'], ram: { 200: 47, 201: 46 } },
    fibo: { nom: 'Fibonacci', src: ['DATA R0, 0', 'DATA R1, 1', 'CLF', 'ADD R1, R0', 'JC 63', 'ADD R0, R1', 'JC 63', 'JMP 54'] }
  };
  function Marche(host) {
    var defi;
    var M = new Machine(), cle = 'mult', a = 9, b = 21, q = null, lignes, fin, minut = null, marche = false, tours = 0, vus = [];
    T.choix(T.boutons(T.commandes(host)), Object.keys(PROG).map(function (k) { return [k, PROG[k].nom]; }), cle, function (k) { cle = k; charger(); });
    var S = O.planche(host, format, 'La machine en marche : les fils actifs et le bus s\'allument à chaque étape.', function () { return dessinerMachine(S, M, q, { arg: arg() }); });
    var info = T.infos(host, ['<b>Étape 6.</b> L\'adresse de l\'instruction part vers la RAM. Au passage, l\'UAL lui ajoute 1, puis encore quelques mots.']);
    var ctl = T.commandes(host), bt = T.boutons(ctl);
    D.bouton(bt, 'Étape ▶', function () { arreter(); un(); });
    D.bouton(bt, 'Instruction ▶▶', function () { arreter(); do { un(true); } while (M.pas !== 1 && !M.fin); maj(); });
    var bM = D.bouton(bt, '▶ Lancer', function () { if (marche) arreter(); else { if (M.fin) charger(); marche = true; bM.textContent = '❚❚ Pause'; boucle(); } });
    D.bouton(bt, 'Aller au bout', function () { arreter(); for (var k = 0; k < 20000 && !M.fin; k++) un(true); maj(); });
    D.bouton(bt, '↺ Début', function () { charger(); });
    var gr = T.grille(ctl), vit = 3;
    var ca = D.slider(gr, 'R1', 0, 40, 1, a, String, function (v) { a = v; charger(); }), cb = D.slider(gr, 'R0', 0, 40, 1, b, String, function (v) { b = v; charger(); });
    D.slider(gr, 'vitesse', 1, 6, 1, vit, function (v) { return ['une étape toutes les 2 s', '1 étape/s', '2 étapes/s', '6 étapes/s', '20 étapes/s', '60 étapes/s'][v - 1]; }, function (v) { vit = v; });
    var bas = el('div', 'or-sous-machine'), tab = el('table', 'or-liste'), reg = el('div', 'or-regs'); bas.appendChild(tab); bas.appendChild(reg); host.appendChild(bas);
    function arg() { return M.pas > 3 || M.pas === 1 ? M.ram[vus[0] + 1 & 255] : M.ram[M.MAR + 1 & 255]; }
    function arreter() { marche = false; clearTimeout(minut); bM.textContent = '▶ Lancer'; }
    function boucle() { minut = setTimeout(function () { if (!marche) return; un(); if (M.fin) arreter(); else boucle(); }, [2000, 1000, 500, 165, 50, 16][vit - 1]); }
    function charger() {
      arreter(); var P = PROG[cle], ad = 50, k;
      for (k = 0; k < 256; k++) M.ram[k] = 0;
      M.raz(50); lignes = []; q = null; tours = 0; vus = [50];
      P.src.forEach(function (l) { var o = coder(l); lignes.push({ ad: ad, o: o, l: l }); o.forEach(function (x) { M.ram[ad++] = x; }); });
      fin = ad;
      for (k in P.ram || {}) M.ram[k] = P.ram[k];
      if (P.regle) { M.R[1] = a; M.R[0] = b; }
      [ca, cb].forEach(function (c) { c.inp.closest('p').style.display = P.regle ? '' : 'none'; });
      tab.innerHTML = '<thead><tr><th>adresse</th><th>langage machine</th><th>assembleur</th></tr></thead><tbody>' + lignes.map(function (x) { return '<tr data-a="' + x.ad + '"><td>' + x.ad + '</td><td>' + x.o.map(function (v) { return O.bin(v); }).join(' &nbsp;') + '</td><td>' + x.l + '</td></tr>'; }).join('') + '<tr data-a="' + fin + '"><td>' + fin + '</td><td></td><td style="font-family:inherit">suite du programme</td></tr></tbody>';
      maj();
    }
    function un(muet) {
      if (M.fin) return;
      if (M.pas === 1) { if (M.IAR === fin) { M.fin = true; q = null; if (!muet) maj(); return; } vus = [M.IAR]; }
      q = M.etape();
      if (M.pas === 1) { tours++; if (M.IAR === fin) { M.fin = true; } }
      if (!muet) maj();
    }
    function maj() { if (defi) defi();
      S.dessiner();
      var ici = M.fin ? fin : vus[0];
      [].forEach.call(tab.querySelectorAll('tr[data-a]'), function (r) { r.className = +r.getAttribute('data-a') === ici ? 'ici' : ''; });
      reg.innerHTML = [1, 0, 2, 3].map(function (k) { return '<div class="or-reg' + (q && q.s.indexOf('R' + k) >= 0 ? ' neuf' : '') + '"><b>R' + k + '</b><i>' + O.bin(M.R[k]) + '</i><em>' + M.R[k] + '</em></div>'; }).join('')
        + '<div class="or-drap">' + ['C', 'A', 'E', 'Z'].map(function (n) { return '<span class="' + (M.F[n] ? 'un' : '') + '">' + n + ' ' + M.F[n] + '</span>'; }).join('') + '</div><div style="color:#64748B;font-size:0.88em">instructions exécutées&nbsp;: ' + tours + '</div>';
      var m;
      if (M.fin) m = cle === 'mult' ? '<b>Terminé.</b> ' + a + ' × ' + b + ' = <b>' + M.R[2] + '</b>, dans R2' + (a * b > 255 ? '. Le vrai produit, ' + a * b + ', dépasse 255&nbsp;: il manque ' + (a * b - M.R[2]) + '.' : ', après ' + tours + ' instructions.')
        : cle === 'add' ? '<b>Terminé.</b> La case 202 de la RAM contient ' + M.ram[202] + ', la somme des cases 200 et 201.' : '<b>Terminé.</b> Le terme suivant dépasse 255&nbsp;: la retenue a fait sortir de la boucle.';
      else if (!q) m = 'Prêt. Le programme commence à l\'adresse 50.';
      else m = '<b>Étape ' + q.p + '.</b> ' + q.t;
      info.innerHTML = m;
    }
    charger();
    defi = O.defis(host, [
      ['Trouver une multiplication dont le résultat affiché est faux.', function () { return cle === 'mult' && M.fin && a * b > 255; }],
      ['Dans «&nbsp;Fibonacci&nbsp;», trouver le plus grand terme qui tient dans un octet.', function () { return cle === 'fibo' && M.fin; }]
    ]);
  }
  O.dessinerMachine = dessinerMachine; O.formatMachine = format;
  O.Machine = Machine; O.coder = coder; O.lisible = lisible; O.PROG = PROG;

  T.poser({ 'or-plan': Plan, 'or-horloge': Horloge, 'or-instruction': Instruction, 'or-egypte': Egypte, 'or-machine': Marche });
})();
