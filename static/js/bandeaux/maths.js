/* ==========================================================================
   bandeaux/maths.js : le plan hyperbolique pavé d'heptagones réguliers, trois par sommet.
   Tous ont la même taille : c'est la carte qui les écrase vers les bords.

   Carte      modèle de la bande : ζ = x + iy, |y| < π/2, puis disque de Poincaré w = th(ζ/2).
   Pavage     groupe de réflexions du triangle (π/2, π/3, π/7) ; chaque pixel est replié dans
              ce triangle par des réflexions successives.
   Couleurs   les mêmes réflexions agissent sur les huit points de la droite projective du corps
              à 7 éléments : z → −z, z → z + k, z → 1/z. Huit points, huit couleurs, et chaque
              heptagone touche les sept autres couleurs (c'est le coloriage de la quartique de Klein).
   Voyage     glissement le long de l'axe d'une translation T du groupe. Après une période, le pavage
              se superpose à lui-même et seules les couleurs sont permutées : le voyage est sans fin.
   ========================================================================== */
(function () {
    'use strict';
    if (!window.Bandeau) return;

    // --- la translation T = R³ S R⁴ S, en matrices [[a, b], [b̄, ā]] ; complexes = [re, im]
    var mul = function (a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; },
        add = function (a, b) { return [a[0] + b[0], a[1] + b[1]]; },
        conj = function (a) { return [a[0], -a[1]]; };
    function comp(m, n) { return [add(mul(m[0], n[0]), mul(m[1], conj(n[1]))), add(mul(m[0], n[1]), mul(m[1], conj(n[0])))]; }
    var s7 = Math.sin(Math.PI / 7), C = 1 / Math.sqrt(1 - 4 * s7 * s7), RHO = 2 * C * s7, E = C - RHO;
    function rot(k) { var a = k * Math.PI / 7; return [[Math.cos(a), Math.sin(a)], [0, 0]]; }
    var D = 1 - E * E, S = [[0, (1 + E * E) / D], [0, -2 * E / D]];       // demi-tour autour du milieu d'un côté
    var T = comp(comp(rot(3), S), comp(rot(4), S));
    var tr = T[0][0], L = 2 * Math.acosh(Math.abs(tr));
    // points fixes sur le cercle : b̄ z² + (ā − a) z − b = 0
    var fixes = (function () {
        var b = T[1], n = b[0] * b[0] + b[1] * b[1], im = T[0][1], q = Math.sqrt(tr * tr - 1);
        // z = (i·im ± q) / b̄  =  (i·im ± q)·b / |b|²
        return [1, -1].map(function (s) { var z = mul([s * q, im], b); return [z[0] / n, z[1] / n]; });
    })();
    function appliquer(m, z) {
        var n = add(mul(m[0], z), m[1]), d = add(mul(conj(m[1]), z), conj(m[0])), k = d[0] * d[0] + d[1] * d[1];
        n = mul(n, conj(d)); return [n[0] / k, n[1] / k];
    }
    // le point attractif d'abord
    (function () {
        var z = appliquer(T, appliquer(T, [0, 0])), d = function (p) { return Math.hypot(p[0] - z[0], p[1] - z[1]); };
        if (d(fixes[0]) > d(fixes[1])) fixes.reverse();
    })();
    // A : isométrie du disque qui envoie (−1, 1) sur l'axe de T ; A(w) = e^{iφ} (w + m)/(1 + m̄ w)
    var A = (function () {
        var p = Math.atan2(fixes[0][1], fixes[0][0]), q = Math.atan2(fixes[1][1], fixes[1][0]),
            mil = [fixes[0][0] + fixes[1][0], fixes[0][1] + fixes[1][1]], h = Math.hypot(mil[0], mil[1]) / 2,
            dir = [mil[0] / (2 * h), mil[1] / (2 * h)], dist = (1 - Math.sqrt(1 - h * h)) / h,
            o = [dir[0] * dist, dir[1] * dist];                         // pied de la perpendiculaire issue du centre
        // direction de l'axe en o : de q vers p, perpendiculaire à dir
        var v = [-dir[1], dir[0]];
        if (v[0] * (Math.cos(p) - Math.cos(q)) + v[1] * (Math.sin(p) - Math.sin(q)) < 0) v = [-v[0], -v[1]];
        var k = 1 / Math.sqrt(1 - dist * dist), a = Math.atan2(v[1], v[0]) / 2;
        return comp([[k, 0], [o[0] * k, o[1] * k]], [[Math.cos(a), Math.sin(a)], [0, 0]]);
    })();
    // --- la même translation, modulo 7 : R → z + 1, S = c∘a → −1/z
    function mod7(m, n) {
        var f = function (x) { return ((x % 7) + 7) % 7; };
        return [f(m[0] * n[0] + m[1] * n[2]), f(m[0] * n[1] + m[1] * n[3]), f(m[2] * n[0] + m[3] * n[2]), f(m[2] * n[1] + m[3] * n[3])];
    }
    var S7 = [0, 6, 1, 0], T7 = mod7(mod7([1, 3, 0, 1], S7), mod7([1, 4, 0, 1], S7)), M7 = [[1, 0, 0, 1]];
    for (var i = 1; i < 336; i++) M7.push(mod7(M7[i - 1], T7));
    var ORDRE = 1;
    while (M7[ORDRE][1] || M7[ORDRE][2] || M7[ORDRE][0] !== M7[ORDRE][3]) ORDRE++;

    var frag = `
uniform vec4 uA; uniform ivec4 uM; uniform float uGlisse;
const float PI=3.14159265, SEPT=PI/7., C=${C.toFixed(7)}, RHO=${RHO.toFixed(7)};
vec2 m(vec2 a,vec2 b){ return vec2(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x); }
vec2 cj(vec2 a){ return vec2(a.x,-a.y); }
vec2 inv(vec2 a){ return cj(a)/dot(a,a); }
vec3 pigment(int i){
  if(i==0) return vec3(.10,.30,.86);
  if(i==1) return vec3(.00,.58,.66);
  if(i==2) return vec3(.16,.66,.30);
  if(i==3) return vec3(.98,.74,.10);
  if(i==4) return vec3(.97,.43,.08);
  if(i==5) return vec3(.87,.13,.18);
  if(i==6) return vec3(.86,.16,.55);
  return vec3(.42,.16,.76);
}
// (z ↦ (a z + b)/(b̄ z + ā)) et l'argument de sa dérivée, cumulé dans J
vec2 iso(vec2 a,vec2 b,vec2 z,inout vec2 J){ vec2 d=inv(m(cj(b),z)+cj(a)); J=m(J,m(d,d)); return m(m(a,z)+b,d); }

vec3 couleur(vec2 px){
  vec2 q=(px-.5*uTaille)/uTaille.y;
  vec2 ze=q*PI*.955;
  float fond=cos(ze.y);                                     // échelle locale de la carte
  // w = th(ζ/2)
  float ex=exp(ze.x), cy=cos(ze.y), sy=sin(ze.y);
  vec2 e=ex*vec2(cy,sy), w=m(e-vec2(1,0),inv(e+vec2(1,0)));
  vec2 J=m(e,m(inv(e+vec2(1,0)),inv(e+vec2(1,0))));
  // léger roulis, puis glissement le long de l'axe, puis passage au repère du pavage
  vec2 o=vec2(.10*uSouris.x,.26*sin(uT*.17)-.22*uSouris.y); float k=1./sqrt(1.-dot(o,o));
  w=iso(vec2(k,0),o*k,w,J);
  w=iso(vec2(cosh(uGlisse*.5),0),vec2(sinh(uGlisse*.5),0),w,J);
  vec2 z=iso(uA.xy,uA.zw,w,J);
  J=normalize(J);
  ivec4 M=uM; bool anti=false;
  for(int i=0;i<26;i++){
    float a=atan(z.y,z.x); int n=int(round(a/(2.*SEPT)));
    vec2 r=vec2(cos(float(n)*2.*SEPT),-sin(float(n)*2.*SEPT));
    z=m(z,r); J=m(J,r);
    int kk=((n%7)+7)%7;
    M=ivec4(M.x,(M.x*kk+M.y)%7,M.z,(M.z*kk+M.w)%7);
    if(z.y<0.){ z.y=-z.y; J=cj(J); anti=!anti; M=ivec4((7-M.x)%7,M.y,(7-M.z)%7,M.w); }
    vec2 u=z-vec2(C,0);
    if(dot(u,u)>=RHO*RHO) break;
    vec2 iv=inv(cj(u));
    z=vec2(C,0)+RHO*RHO*iv; J=normalize(-m(m(iv,iv),cj(J))); anti=!anti;
    M=ivec4(M.y,M.x,M.w,M.z);
  }
  // couleur : image du point ∞ = (1 : 0), soit M.x / M.z modulo 7
  int teinte=7;
  if(M.z!=0){ int iv=1; for(int i=1;i<7;i++) if((M.z*i)%7==1) iv=i; teinte=(M.x*iv)%7; }

  float n2=dot(z,z), cf=2./(1.-n2);
  vec2 u=z-vec2(C,0);
  float cote=asinh((dot(u,u)-RHO*RHO)/(RHO*(1.-n2)));       // distances hyperboliques : au côté,
  float axe=asinh(cf*z.y), centre=2.*atanh(sqrt(n2));       // à l'axe de symétrie, au centre
  float ang=atan(z.y,z.x)/SEPT;                             // 0 au milieu d'un côté, 1 vers un sommet
  float px1=PI*.955/uTaille.y/max(fond,.02);                // taille d'un pixel, en distance hyperbolique
  float net=1.-smoothstep(.05,.34,px1);

  // relief : biseau au bord, dôme au centre ; le gradient est ramené à l'écran par J
  vec2 versBord=-normalize(u);                              // du côté vers l'intérieur
  float biseau=1.-smoothstep(.085,.115,cote);
  vec2 g0=versBord*biseau*1.25-normalize(z+1e-5)*(1.-biseau)*smoothstep(.05,.45,centre)*.55;
  float petale=abs(centre-(.29-.10*cos(ang*PI)))-.0;
  float fl=smoothstep(.0,.035,.29-.10*cos(ang*PI)-centre);  // fleur à sept pétales
  g0+=normalize(z+1e-5)*exp(-petale*petale*1500.)*.9*(1.-biseau);
  vec2 g=anti?m(J,cj(g0)):m(cj(J),g0);
  vec3 N=normalize(vec3(-g*net,1.));
  vec2 lp=vec2(1.9*sin(uT*.31),.25+.5*cos(uT*.23))+uSouris*vec2(1.2,-.6);
  vec3 Lu=normalize(vec3(lp-ze*.55,1.15)), H=normalize(Lu+vec3(0,0,1));
  float dif=max(dot(N,Lu),0.), spec=pow(max(dot(N,H),0.),90.);

  vec3 base=pigment(teinte), clair=mix(base,vec3(1),.42);
  vec3 c=mix(base,mix(base*.62,clair,.5+.5*sin(centre*9.-uT*.9+float(teinte))),.55*(1.-biseau));
  c=mix(c,mix(vec3(1.,.93,.74),clair,.30),fl*.86);
  c=mix(c,base*.55,smoothstep(.012+px1,.012,abs(axe)-.004)*fl*.55*net);
  c=mix(c,vec3(1.,.80,.34),smoothstep(.075+px1*.6,.075,centre)*net);   // cœur doré
  c*=.36+.86*dif;
  c+=spec*.42*net*vec3(1.,.96,.88);
  // joints d'or
  float joint=smoothstep(.016+px1,.016,cote);
  c=mix(c,vec3(1.,.83,.45)*(.55+.75*dif),joint*mix(.25,1.,net));
  // vers l'infini, les heptagones se fondent dans la nuit
  vec3 loin=mix(vec3(.10,.07,.26),base,.35);
  c=mix(loin,c,.35+.65*net);
  c*=mix(.25,1.,smoothstep(.06,.5,fond));
  return c;
}
void main(){
  vec2 p=gl_FragCoord.xy;
  // suréchantillonnage en quinconce, plus serré vers les bords où tout rapetisse
  vec3 c=couleur(p+vec2(.125,.375))+couleur(p+vec2(-.375,.125))+couleur(p+vec2(.375,-.125))+couleur(p+vec2(-.125,-.375));
  c*=.25;
  c=c/(1.+.18*c)*1.12;
  sortie=vec4(pow(clamp(c,0.,1.),vec3(1./1.55)),1.);
}`;

    Bandeau.ombreur('bandeau-maths', {
        frag: frag, pixels: 900000, debut: 6,
        avant: function (gl, u, e) {
            var x = e.t * 0.16, k = Math.floor(x / L), m = M7[k % ORDRE];
            gl.uniform4f(u('uA'), A[0][0], A[0][1], A[1][0], A[1][1]);
            gl.uniform4i(u('uM'), m[0], m[1], m[2], m[3]);
            gl.uniform1f(u('uGlisse'), x - k * L);
        }
    });
    if (window.Bandeau.liste['bandeau-maths']) window.Bandeau.liste['bandeau-maths'].periode = L / 0.16;
})();
