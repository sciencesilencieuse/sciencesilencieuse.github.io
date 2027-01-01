/* ==========================================================================
   bandeaux/maths.js : trois pages du site en une seule métamorphose, en boucle.

   1. Murmuration (Poursuites) : une nuée d'oiseaux se plie et se déplie dans le ciel.
   2. Les oiseaux se posent, chacun à la place d'une graine de tournesol (Nombres particuliers,
      phyllotaxie) : la n-ième à la distance √n du centre, tournée de n fois l'angle d'or.
   3. Chaque graine prend la couleur du point qu'elle recouvre dans l'ensemble de Mandelbrot
      (Nombres complexes). La mosaïque s'affine et l'on plonge au centre d'une spirale :
      un point de Misiurewicz, trouvé par la méthode de Newton (23 pas, puis un point fixe).
   4. La spirale se change en cœur de tournesol. L'angle s'écarte un instant de l'angle d'or,
      de quelques centièmes de degré : les spirales se défont, puis se reforment.
   5. Les graines s'envolent : ce sont les oiseaux.

   Deux programmes WebGL : le fond (ciel et Mandelbrot) et les oiseaux-graines (un point chacun).
   Tout est fonction du temps, sans simulation pas à pas.
   ========================================================================== */
(function () {
    'use strict';
    if (!window.Bandeau) return;

    var ID = 'bandeau-maths', BOUCLE = 46,
        CIBLE = [-0.7791808681, 0.1345224349], VUE = [-0.74, 0], DEMI0 = 1.3, DEMI1 = 0.0011;

    var commun = `
uniform vec2 uTaille; uniform float uT, uDemi, uPalette; uniform vec2 uCentre;
vec3 roue(float x){
  const vec3 P[8]=vec3[8](vec3(.05,.20,.62),vec3(.00,.50,.70),vec3(.10,.72,.58),vec3(.78,.88,.36),
                          vec3(1.,.80,.22),vec3(1.,.45,.14),vec3(.88,.12,.40),vec3(.38,.10,.62));
  x=fract(x)*8.; int i=int(x)%8; float f=fract(x); f=f*f*(3.-2.*f);
  return mix(P[i],P[(i+1)%8],f);
}
// couleur d'un point du plan complexe : temps de fuite lissé, et relief éclairé grâce à la dérivée
vec3 mandelbrot(vec2 c,float pixel){
  float q=(c.x-.25)*(c.x-.25)+c.y*c.y;
  vec3 dedans=vec3(.05,.03,.15);
  // cardioïde et grand disque : le multiplicateur λ du cycle attractif a une formule ; anneaux de |λ| constant
  bool car=q*(q+c.x-.25)<.25*c.y*c.y;
  if(car||(c.x+1.)*(c.x+1.)+c.y*c.y<.0625){
    float l;
    if(car){ vec2 k=vec2(1.-4.*c.x,-4.*c.y); float m=length(k); l=length(vec2(1.-sqrt(max(.5*(m+k.x),0.)),sqrt(max(.5*(m-k.x),0.)))); }
    else l=4.*length(c+vec2(1,0));
    float o=.5+.5*cos(6.2831853*1.5*log2(max(1.-l,1e-6))-uT*.8);
    return mix(dedans,vec3(.24,.12,.50),o*.6);
  }
  vec2 z=vec2(0),d=vec2(0); float n=0.; bool sorti=false;
  for(int i=0;i<420;i++){
    d=2.*vec2(z.x*d.x-z.y*d.y,z.x*d.y+z.y*d.x)+vec2(1,0);
    z=vec2(z.x*z.x-z.y*z.y,2.*z.x*z.y)+c; n+=1.;
    if(dot(z,z)>400.){ sorti=true; break; }
  }
  if(!sorti) return dedans;
  float m2=dot(z,z), v=n-log2(log2(m2)*.5)+2.;
  float dist=sqrt(m2/dot(d,d))*.5*log(m2);
  vec2 u=vec2(z.x*d.x+z.y*d.y,z.y*d.x-z.x*d.y); u/=max(length(u),1e-20);
  float l=clamp((dot(u,normalize(vec2(-.6,.8)))+1.25)/2.25,0.,1.);
  vec3 col=roue(.62*log2(max(v,1.)+1.)-.62+uPalette);
  col=col*(.42+.85*l)+vec3(1.,.92,.78)*pow(l,18.)*.28;
  return mix(dedans,col,smoothstep(0.,1.6,dist/pixel));
}`;

    var fond = commun + `
uniform float uNuit, uFin; out vec4 sortie;
float h1(float x){ return fract(sin(x*127.1)*43758.5453); }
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
  vec3 c=vec3(0);
  if(uFin<1.) c=vec3(.045,.03,.11)*uNuit+(uNuit<1.?ciel(q)*pow(vec3(1.-uNuit),vec3(1.15,1.5,1.3)):vec3(0));
  if(uFin>0.) c=mix(c,mandelbrot(uCentre+2.*uDemi*q,2.*uDemi/uTaille.y),uFin);
  vec2 w=gl_FragCoord.xy/uTaille-.5; c*=1.-.30*dot(w,w);
  sortie=vec4(c,1.);
}`;

    var sommets = commun + `
uniform float uN, uR, uVol, uEcart, uFleur, uGraines, uDepart; uniform vec2 uSouris;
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
  float r=uR*sqrt((n+.5)/uN), a=n*(2.39996323+uEcart);
  vec2 loge=r*vec2(cos(a),sin(a));
  // point de la boule
  float u=2.*h(n+.7)-1., f=6.2831853*h(n+3.1), rr=pow(h(n+9.4),.42);
  vec3 b=rr*vec3(u,sqrt(1.-u*u)*vec2(cos(f),sin(f)));
  // chacun part et se pose à son heure : par vagues depuis le centre, et un peu au hasard
  float retard=.55*mix(r/uR,1.-r/uR,uDepart)+.17*h(n+5.);
  float w=clamp(uVol*1.72-retard,0.,1.); w=w*w*w*(w*(w*6.-15.)+10.);
  vec3 o=nuee(b,uT), o2=nuee(b,uT-.05);
  o.x*=min(1.,asp/2.3); o2.x*=min(1.,asp/2.3);
  o.xy+=uSouris*vec2(.06,-.04);
  float prof=clamp(.5+.8*o.z,0.,1.);
  vec2 arc=vec2(-loge.y,loge.x)*.9*w*(1.-w)+vec2(0.,.5*w*(1.-w));
  vec2 p=mix(loge,o.xy,w)+arc;
  gl_Position=vec4(p.x*2./asp,p.y*2.,0.,1.);

  float pas=uR*sqrt(3.14159265/uN), vole=smoothstep(.02,.30,w);
  vec2 dir=normalize(o.xy-o2.xy+1e-5);
  vDir=normalize(mix(normalize(loge+1e-5),dir,vole));
  vOiseau=vole; vAile=sin(uT*13.+n*2.4);
  float taille=mix(pas*1.30,mix(.014,.034,prof),vole);
  gl_PointSize=max(taille*uTaille.y*(vole>.99?1.:mix(uGraines,1.,vole)),0.);
  vA=mix(smoothstep(0.,.25,uGraines),mix(.45,.95,prof),vole);
  if(vole<.01&&(abs(p.x)>asp*.5+.04||abs(p.y)>.54)){ gl_Position=vec4(3.,3.,0.,1.); return; }

  // couleurs : Mandelbrot sous la graine, tournesol, plumage
  vec3 cM=vole<1.&&uFleur<1.?mandelbrot(uCentre+2.*uDemi*loge,2.*uDemi*pas*.35):vec3(0);
  float x=r/uR, bras=.5+.5*cos(6.2831853*mod(n,34.)/34.*2.), onde=.5+.5*sin(x*26.-uT*1.6);
  vec3 cF=mix(roue(.47+x*.36),roue(.57+x*.33),bras)*(.78+.30*bras+.16*onde);   // or, orange, puis framboise au bord
  cF=mix(vec3(.34,.15,.06),cF,smoothstep(.04,.24,x+.05*bras));
  cF=mix(vec3(.50,.66,.16),cF,smoothstep(.0,.10,x));
  vec3 cO=mix(vec3(.20,.36,.50),mix(vec3(.05,.07,.20),vec3(.30,.07,.28),h(n+2.)),prof);
  vC=mix(mix(cM+.02,cF,uFleur),cO,smoothstep(.15,.75,w));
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

    function lisse(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }

    Bandeau.poser(ID, function (toile) {
        var gl = Bandeau.contexte(toile);
        if (!gl) return null;
        var F = Bandeau.programme(gl, null, fond, ID), P = Bandeau.programme(gl, sommets, grain, ID), N = 0;
        if (!F || !P) return null;
        gl.bindVertexArray(gl.createVertexArray());
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        return {
            taille: function (e) { gl.viewport(0, 0, toile.width, toile.height); N = e.L > 560 ? 5200 : 2900; },
            dessine: function (e) {
                var x = e.t % BOUCLE,
                    // 1 en vol, 0 posé
                    vol = x < 24 ? 1 - Math.max(0, Math.min(1, (x - 10) / 5.5)) : Math.max(0, Math.min(1, (x - 40.5) / 5)),
                    fin = lisse(16.6, 18.4, x) * (1 - lisse(30.2, 32, x)),              // Mandelbrot en pleine définition
                    zoom = lisse(17.6, 30.6, x), demi = Math.exp(Math.log(DEMI0) * (1 - zoom) + Math.log(DEMI1) * zoom),
                    k = (demi - DEMI1) / (DEMI0 - DEMI1),
                    fleur = lisse(32, 34.4, x), nuit = lisse(10.5, 14.5, x) * (1 - lisse(41, 44.5, x)),
                    // l'angle quitte l'angle d'or, puis y revient
                    ecart = 0.00042 * Math.sin(Math.PI * 2 * lisse(34, 40.5, x)) * lisse(34, 35, x),
                    graines = x < 24 ? 1 - lisse(17.4, 18.4, x) : lisse(29.8, 32.2, x), R = 0.5 * Math.hypot(e.L / e.H, 1) + 0.02;
                function commune(p) {
                    gl.useProgram(p.prog);
                    gl.uniform2f(p.u('uTaille'), toile.width, toile.height);
                    gl.uniform1f(p.u('uT'), e.t);
                    gl.uniform1f(p.u('uDemi'), demi);
                    gl.uniform1f(p.u('uPalette'), 0.10 - 0.25 * zoom);
                    gl.uniform2f(p.u('uCentre'), CIBLE[0] + (VUE[0] - CIBLE[0]) * k, CIBLE[1] + (VUE[1] - CIBLE[1]) * k);
                }
                gl.disable(gl.BLEND);
                commune(F);
                gl.uniform1f(F.u('uNuit'), nuit); gl.uniform1f(F.u('uFin'), fin);
                gl.drawArrays(gl.TRIANGLES, 0, 3);
                if (vol <= 0 && graines <= 0) return;
                gl.enable(gl.BLEND);
                commune(P);
                gl.uniform1f(P.u('uN'), N); gl.uniform1f(P.u('uR'), R); gl.uniform1f(P.u('uVol'), vol);
                gl.uniform1f(P.u('uEcart'), ecart); gl.uniform1f(P.u('uFleur'), x < 24 ? 0 : fleur); gl.uniform1f(P.u('uGraines'), graines);
                gl.uniform1f(P.u('uDepart'), x < 24 ? 0 : 1);
                gl.uniform2f(P.u('uSouris'), e.sx, e.sy);
                gl.drawArrays(gl.POINTS, 0, N);
            }
        };
    }, { pixels: 850000, debut: 34.5 });
})();
