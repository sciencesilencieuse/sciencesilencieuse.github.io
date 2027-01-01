/* ==========================================================================
   bandeaux/maths.js : deux pages du site en une seule métamorphose, en boucle.

   1. Murmuration (Poursuites) : une nuée d'oiseaux se plie et se déplie dans le ciel.
   2. Chaque oiseau devient une graine de tournesol (Nombres particuliers, phyllotaxie) :
      la n-ième se pose à la distance √n du centre, tournée de n fois l'angle d'or.
   3. Les spirales apparaissent : 34 dans un sens, puis 55 dans l'autre, puis quelques-unes de chaque, qui se croisent.
      Un fil relie les graines n, n + 34, n + 68… : 34 angles d'or font presque un nombre entier
      de tours, il manque δ = -0,083 radian. Ces fils ont donc pour équation 34 θ - n δ = 2kπ.
   4. Les graines redeviennent des oiseaux.

   Trois programmes WebGL : le ciel, les fils, et les oiseaux-graines (un point chacun).
   Tout est fonction du temps, sans simulation pas à pas.
   ========================================================================== */
(function () {
    'use strict';
    if (!window.Bandeau) return;

    var ID = 'bandeau-maths', BOUCLE = 36;

    var commun = `
#define OR 2.39996323
#define TOUR 6.28318531
uniform vec2 uTaille; uniform float uT, uN, uR, uA, uB;    // uA, uB : avancée des 34 et des 55 spirales
// bras allumés quand les deux familles se croisent : 8 parmi les 34, 11 parmi les 55 (j : numéro du bras)
float choisi(float j,float m){ return m<40.?step(fract(mod(j,34.)*8./34.+.001),8./34.-.001):step(mod(mod(j,55.)+.5,5.),1.); }
float atteint(float x,float front){ return smoothstep(x,x+.10,front*1.12); }
`;

    var fond = commun + `
uniform float uNuit; out vec4 sortie;
float colline(float x,float k){ return .5*sin(x*1.3+k)+.28*sin(x*2.9+k*2.3)+.12*sin(x*6.7+k*4.1); }
vec3 ciel(vec2 q){
  float y=q.y+.5;
  vec3 c=mix(vec3(1.,.90,.64),vec3(.98,.76,.55),smoothstep(.10,.34,y));
  c=mix(c,vec3(.50,.76,.76),smoothstep(.28,.62,y));
  c=mix(c,vec3(.10,.42,.60),smoothstep(.58,1.05,y));
  vec2 s=q-vec2(.62,-.17); float e=length(s);
  c+=vec3(1.,.80,.45)*(.55*exp(-e*3.6)+.30*exp(-e*11.));
  c=mix(c,vec3(2.3,2.0,1.45),smoothstep(.083,.078,e));
  // voiles de nuages
  float n=sin(q.x*2.1+uT*.03+2.2*sin(q.y*5.+.6))*sin(q.y*21.+2.5*sin(q.x*1.7-uT*.02));
  c=mix(c,vec3(1.,.90,.80),smoothstep(.15,1.,n)*.26*smoothstep(.3,.5,y)*smoothstep(1.02,.7,y));
  // collines, de la plus lointaine à la plus proche
  for(int i=0;i<4;i++){
    float k=float(i), b=.215-.048*k+.040*colline(q.x*(1.1+.35*k)+k*3.1,k*2.);
    vec3 t=mix(vec3(.80,.66,.62),vec3(.10,.22,.36),(k+.6)/3.8);
    c=mix(c,t+vec3(.20,.12,.03)*exp(-abs(q.x-.62)*2.2)*(1.-k/4.),smoothstep(-.002,.002,b-y));
  }
  return c;
}
void main(){
  vec2 q=(gl_FragCoord.xy-.5*uTaille)/uTaille.y;
  vec3 c=ciel(q);
  float soleil=smoothstep(.083,.078,length(q-vec2(.62,-.17)));
  c=mix(c,mix(min(c,1.15)*vec3(.72,.46,.50),vec3(1.,.66,.36),soleil),uNuit);      // le soir tombe un peu : la fleur ressort
  vec2 w=gl_FragCoord.xy/uTaille-.5; c*=1.-.30*dot(w,w);
  sortie=vec4(c,1.);
}`;

    var fils = commun + `
uniform float uFils, uPose, uDeux; out vec4 sortie;
float fil(vec2 q,float m,float front,float ep){
  float r=length(q), x=r/uR, n=uN*x*x-.5, d=m*OR; d-=TOUR*floor(d/TOUR+.5);
  float phase=(m*atan(q.y,q.x)-n*d)/TOUR, e=abs(fract(phase+.5)-.5);
  e/=length(vec2(m/r,2.*uN*r/(uR*uR)*d))/TOUR;             // écart au fil, en unités d'écran
  float px=1./uTaille.y, bord=smoothstep(1.005,.985,x)*smoothstep(.16,.30,x);
  bord*=mix(1.,choisi(floor(phase+.5),m),uDeux);
  return bord*atteint(x,front)*(smoothstep(ep+px,ep-px,e)+.35*exp(-e*e/(ep*ep*7.)));
}
void main(){
  vec2 q=(gl_FragCoord.xy-.5*uTaille)/uTaille.y;
  float x=length(q)/uR; if(x>1.02) discard;
  float ep=max(mix(.13,.24,uDeux)*uR*sqrt(3.1416/uN),.9/uTaille.y);
  float a=fil(q,34.,uA,ep)*uFils, b=fil(q,55.,uB,ep)*uFils;
  // le réceptacle, brun sombre, puis les fils
  vec3 c=mix(vec3(.17,.09,.08),vec3(.26,.13,.08),x);
  c=mix(c,vec3(1.,.76,.28),clamp(a,0.,1.)*mix(1.,.35,smoothstep(0.,.5,uB)*(1.-uDeux)));
  c=mix(c,vec3(.42,.90,.90),clamp(b,0.,1.));
  sortie=vec4(c,smoothstep(1.,.985,x)*smoothstep(x*.8,x*.8+.2,uPose));
}`;

    var sommets = commun + `
uniform float uVol, uDepart, uDeux, uFils; uniform vec2 uSouris;
out vec3 vC; out vec2 vDir; out float vOiseau, vAile, vA;
float h(float n){ return fract(sin(n*12.9898)*43758.5453); }
mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,s,-s,c); }
// la nuée : une boule de points, pliée par des ondes qui la parcourent
vec3 nuee(vec3 b,float t){
  t-=.55*b.x;
  vec3 p=b*vec3(.74,.27,.50);
  p.xy=rot(.35*sin(t*.31))*p.xy; p.xz=rot(t*.23)*p.xz;
  p+=.20*sin(p.yzx*4.3+vec3(t*.83,t*.61+1.,t*.72+2.));
  p+=.095*sin(p.zxy*8.1+vec3(t*1.13+3.,t*.97,t*1.21+5.));
  p.y+=.11*sin(p.x*3.4-t*1.05); p.y*=.80;
  p+=.022*sin(b.zxy*37.+t*vec3(1.9,2.3,1.7));
  return p+vec3(.42*sin(t*.27),.115+.05*sin(t*.41+1.),0.);
}
void main(){
  float n=float(gl_VertexID), asp=uTaille.x/uTaille.y;
  // place de la graine
  float r=uR*sqrt((n+.5)/uN), x=r/uR, a=n*OR;
  vec2 loge=r*vec2(cos(a),sin(a));
  // point de la boule
  float u=2.*h(n+.7)-1., f=TOUR*h(n+3.1), rr=pow(h(n+9.4),.42);
  vec3 b=rr*vec3(u,sqrt(1.-u*u)*vec2(cos(f),sin(f)));
  // chacun part et se pose à son heure : par vagues depuis le centre, et un peu au hasard
  float retard=.55*mix(x,1.-x,uDepart)+.17*h(n+5.);
  float w=clamp(uVol*1.72-retard,0.,1.); w=w*w*w*(w*(w*6.-15.)+10.);
  vec3 o=nuee(b,uT), o2=nuee(b,uT-.05);
  o.x*=min(1.,asp/2.3); o2.x*=min(1.,asp/2.3);
  o.xy+=uSouris*vec2(.06,-.04);
  float prof=clamp(.5+.8*o.z,0.,1.);
  vec2 arc=vec2(-loge.y,loge.x)*.9*w*(1.-w)+vec2(0.,.5*w*(1.-w));
  vec2 p=mix(loge,o.xy,w)+arc;
  gl_Position=vec4(p.x*2./asp,p.y*2.,0.,1.);

  float pas=uR*sqrt(3.14159265/uN), vole=smoothstep(.02,.30,w);
  float sa=atteint(x,uA)*uFils, sb=atteint(x,uB)*uFils;
  vec2 dir=normalize(o.xy-o2.xy+1e-5);
  vDir=normalize(mix(normalize(loge+1e-5),dir,vole));
  vOiseau=vole; vAile=sin(uT*13.+n*2.4);
  gl_PointSize=mix(pas*mix(1.30,mix(.95,1.10,uDeux),max(sa,sb)),mix(.019,.042,prof),vole)*uTaille.y;
  vA=mix(1.,mix(.50,.95,prof),vole);

  // le cœur : vert tendre au centre, puis brun, or et orange vers le bord
  vec3 cF=mix(vec3(.55,.70,.22),vec3(.50,.25,.10),smoothstep(.03,.22,x));
  cF=mix(cF,vec3(.93,.60,.14),smoothstep(.20,.62,x));
  cF=mix(cF,vec3(1.,.78,.26),smoothstep(.62,1.,x))*(.90+.18*h(n+4.));
  // chaque graine prend la teinte de sa spirale : une sur deux parmi les 34, par vagues de cinq parmi les 55
  float ja=mod(n,2.), jb=.5+.5*cos(TOUR*mod(n*21.,55.)/5.);
  vec3 cA=mix(vec3(.60,.20,.22),vec3(1.,.80,.34),ja), cB=mix(vec3(.10,.28,.50),vec3(.50,.90,.84),jb);
  vec3 cS=mix(mix(cF,cA,sa),cB,sb*(1.-uDeux));
  float ca=choisi(n*13.,34.), cb=choisi(n*21.,55.);
  vec3 cD=mix(cF*vec3(.50,.40,.42),vec3(1.,.80,.30),ca); cD=mix(cD,vec3(.40,.90,.88),cb); cD=mix(cD,vec3(1.,.98,.90),ca*cb);
  cS=mix(cS,cD,uDeux*sb);
  vec3 cO=mix(vec3(.20,.36,.50),mix(vec3(.05,.07,.20),vec3(.30,.07,.28),h(n+2.)),prof);
  vC=mix(cS,cO,smoothstep(.15,.75,w));
}`;

    var grain = `
in vec3 vC; in vec2 vDir; in float vOiseau, vAile, vA; out vec4 sortie;
void main(){
  vec2 p=gl_PointCoord*2.-1.; p.y=-p.y;
  p=vec2(dot(p,vDir),dot(p,vec2(-vDir.y,vDir.x)));       // x : vers l'avant (ou vers le bord de la fleur)
  float f=max(fwidth(p.x)+fwidth(p.y),.05)*.6;
  // graine : un losange arrondi, bombé, éclairé d'en haut à gauche
  vec2 g=vec2(p.x*.86,p.y*1.04); float e=pow(pow(abs(g.x),1.7)+pow(abs(g.y),1.7),1./1.7);
  float aG=smoothstep(.92+f,.92-f,e);
  float z=sqrt(max(1.-e*e,0.));
  vec2 s=p.x*vDir+p.y*vec2(-vDir.y,vDir.x);
  vec3 n=normalize(vec3(s*.95,z+.25));
  float l=max(dot(n,normalize(vec3(-.45,.65,.62))),0.);
  vec3 cG=vC*(.40+.80*l)+vec3(1.,.95,.85)*pow(l,22.)*.42*smoothstep(.03,.2,dot(vC,vec3(.33)));
  // oiseau : un corps effilé et deux ailes qui battent
  float y=abs(p.y), env=.55+.38*vAile, aile=y/max(env,.15);
  float d1=abs(p.x-.12+.55*pow(aile,1.5)*.9)-.26*(1.-aile*.85), d2=length(vec2(p.x*.62,p.y*2.9))-.50;
  float aO=max(smoothstep(f,-f,d1)*step(aile,1.),smoothstep(f,-f,d2));
  float a=mix(aG,aO,vOiseau)*vA;
  if(a<.01) discard;
  sortie=vec4(mix(cG,vC,vOiseau),a);
}`;

    function rampe(a, b, x) { return Math.max(0, Math.min(1, (x - a) / (b - a))); }
    function lisse(a, b, x) { x = rampe(a, b, x); return x * x * (3 - 2 * x); }

    Bandeau.poser(ID, function (toile) {
        var gl = Bandeau.contexte(toile);
        if (!gl) return null;
        var F = Bandeau.programme(gl, null, fond, ID), S = Bandeau.programme(gl, null, fils, ID),
            P = Bandeau.programme(gl, sommets, grain, ID), N = 0;
        if (!F || !S || !P) return null;
        gl.bindVertexArray(gl.createVertexArray());
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        return {
            taille: function (e) { gl.viewport(0, 0, toile.width, toile.height); N = e.L > 560 ? 1300 : 800; },
            dessine: function (e) {
                var x = e.t % BOUCLE,
                    vol = x < 20 ? 1 - rampe(9, 14.5, x) : rampe(29.5, 34.5, x),     // 1 en vol, 0 posé
                    a = rampe(16, 18.8, x), b = rampe(20, 22.8, x),                   // les 34 spirales, puis les 55
                    deux = lisse(24.2, 25.4, x), visibles = 1 - lisse(28, 29.4, x),   // ensemble, puis elles s'effacent
                    pose = x < 20 ? rampe(13, 15, x) : 1 - rampe(29.3, 30.6, x),          // le réceptacle, sous les graines
                    nuit = lisse(10, 14, x) * (1 - lisse(30.5, 34, x));
                function commune(p) {
                    gl.useProgram(p.prog);
                    gl.uniform2f(p.u('uTaille'), toile.width, toile.height);
                    gl.uniform1f(p.u('uT'), e.t);
                    gl.uniform1f(p.u('uN'), N); gl.uniform1f(p.u('uR'), 0.47);
                    gl.uniform1f(p.u('uA'), a); gl.uniform1f(p.u('uB'), b); gl.uniform1f(p.u('uFils'), visibles);
                }
                gl.disable(gl.BLEND);
                commune(F);
                gl.uniform1f(F.u('uNuit'), nuit);
                gl.drawArrays(gl.TRIANGLES, 0, 3);
                gl.enable(gl.BLEND);
                if (pose > 0) { commune(S); gl.uniform1f(S.u('uPose'), pose); gl.uniform1f(S.u('uDeux'), deux); gl.drawArrays(gl.TRIANGLES, 0, 3); }
                commune(P);
                gl.uniform1f(P.u('uVol'), vol); gl.uniform1f(P.u('uDepart'), x < 20 ? 0 : 1);
                gl.uniform1f(P.u('uDeux'), deux);
                gl.uniform2f(P.u('uSouris'), e.sx, e.sy);
                gl.drawArrays(gl.POINTS, 0, N);
            }
        };
        // image fixe (moins d'animations demandées) : les spirales ; sinon, on commence par la nuée
    }, { pixels: 1500000, debut: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 26.5 : 3 });
})();
