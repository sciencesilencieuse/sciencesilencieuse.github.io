/* ==========================================================================
   bandeaux/physique.js : un trou noir et son disque de gaz, devant la Voie lactée.
   Chaque pixel lance un rayon lumineux et le suit pas à pas dans la géométrie de
   Schwarzschild (unité : le rayon de l'horizon) :  d²x/dλ² = −(3/2) h² x / r⁵.
   Tout le reste en découle : l'arrière du disque replié au-dessus de l'ombre,
   l'anneau de photons, les étoiles étirées en arcs, le côté qui s'approche plus brillant.
   ========================================================================== */
(function () {
    'use strict';
    if (!window.Bandeau) return;

    var frag = `
float hacher(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
vec3 hacher3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
float bruit(vec3 p){
  vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(hacher(i),hacher(i+vec3(1,0,0)),f.x),mix(hacher(i+vec3(0,1,0)),hacher(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hacher(i+vec3(0,0,1)),hacher(i+vec3(1,0,1)),f.x),mix(hacher(i+vec3(0,1,1)),hacher(i+vec3(1,1,1)),f.x),f.y),f.z);
}
float fbm(vec3 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*bruit(p); p=p*2.03+17.1; a*=.5; } return s; }
mat2 tourne(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }

vec3 etoiles(vec3 d, float n, float seuil){
  vec3 q=d*n, c=floor(q), h=hacher3(c);
  if(h.x<seuil) return vec3(0);
  vec3 o=c+.25+.5*hacher3(c+7.);
  float e=length(q-o*(length(q)/length(o)));
  float eclat=pow((h.x-seuil)/(1.-seuil),3.)*5.+.35;
  eclat*=.75+.25*sin(uT*(1.+3.*h.y)+40.*h.z);
  vec3 teinte=mix(vec3(1.,.72,.5),vec3(.62,.78,1.),h.y);
  return teinte*eclat*exp(-e*e*210.)*1.5;
}
vec3 ciel(vec3 d){
  d.xz=tourne(uT*.022)*d.xz;
  d.xy=tourne(.45)*d.xy;
  float n=fbm(d*2.3+3.), m=fbm(d*4.7+n*1.7), f=fbm(d*9.+11.);
  float bande=exp(-pow(d.y*2.3+(n-.5)*1.1,2.));
  vec3 c=vec3(.006,.009,.028);
  c+=bande*mix(vec3(.05,.07,.26),vec3(.42,.12,.42),smoothstep(.35,.7,m))*smoothstep(.25,.75,n+.12)*1.15;
  c+=vec3(.02,.30,.36)*pow(smoothstep(.48,.82,fbm(d*2.9-5.)),1.4)*1.1;
  c+=vec3(.75,.30,.16)*pow(bande*smoothstep(.5,.85,m),2.)*.9;
  c*=(.45+1.1*smoothstep(.3,.62,f))*.62;
  c+=etoiles(d,26.,.86)*1.3+etoiles(d,52.,.86)*.9+etoiles(d,95.,.86)*.5*(.4+bande);
  return c;
}

const float RI=2.35, RE=8.6;
// gaz du disque : des volutes que la rotation différentielle étire ; deux couches en fondu évitent l'enroulement sans fin
float volutes(float r,float a,float t){
  float w=2.3*pow(r,-1.5)*1.9, s=0.;
  for(int k=0;k<2;k++){
    float ph=fract(t/13.+.5*float(k)), age=(ph-.5)*13.;
    float b=a-w*age-t*.11;
    vec3 q=vec3(cos(b)*2.1,sin(b)*2.1,r*2.1+float(k)*9.);
    float v=fbm(q+vec3(0,0,.6*fbm(q*1.7)));
    float fin=bruit(vec3(cos(b)*5.,sin(b)*5.,r*9.));
    s+=(1.-abs(2.*ph-1.))*(v*.82+fin*.25);
  }
  return s;
}
vec4 disque(vec3 p, vec3 v){
  float r=length(p.xz);
  if(r<RI||r>RE) return vec4(0);
  float x=(r-RI)/(RE-RI), a=atan(p.z,p.x);
  float g=volutes(r,a,uT);
  float bord=smoothstep(0.,.05,x)*pow(1.-x,1.15);
  float dens=bord*smoothstep(.22,.78,g+.16*(1.-x));
  // du blanc bleuté au bord interne jusqu'au pourpre : la température baisse avec r
  vec3 c=mix(vec3(1.,.93,.82),vec3(1.,.66,.22),smoothstep(0.,.2,x));
  c=mix(c,vec3(1.,.30,.16),smoothstep(.16,.45,x));
  c=mix(c,vec3(.78,.13,.46),smoothstep(.4,.7,x));
  c=mix(c,vec3(.30,.16,.72),smoothstep(.66,1.,x));
  // décalage Doppler : le côté qui vient vers nous est plus clair et plus bleu
  vec3 tang=normalize(vec3(-p.z,0.,p.x));
  float beta=sqrt(.5/(r-1.));
  float dop=sqrt(1.-beta*beta)/(1.+beta*dot(tang,normalize(v))*.8);
  c*=pow(dop,1.9)*mix(vec3(1),vec3(.75,.95,1.35),clamp(dop-1.,0.,1.));
  float lum=(.42+1.25*pow(1.-x,2.4))*(.12+2.1*g*g);
  return vec4(c*lum,clamp(dens*1.25,0.,.97));
}

void main(){
  vec2 q=(gl_FragCoord.xy-.5*uTaille)/uTaille.x;       // la largeur vaut 1
  float aspect=uTaille.x/uTaille.y;
  q*=mix(1.,aspect/2.5,.35);
  q=tourne(-.17)*q;
  float inc=.155+.035*sin(uT*.13)-.05*uSouris.y, lac=.12*sin(uT*.07)+.18*uSouris.x;
  vec3 cam=17.*vec3(sin(lac)*cos(inc),sin(inc),-cos(lac)*cos(inc));
  vec3 av=normalize(-cam), dr=normalize(cross(vec3(0,1,0),av)), ht=cross(av,dr);
  vec3 v=normalize(av*.74+dr*q.x+ht*q.y), p=cam;

  float h2=dot(cross(p,v),cross(p,v));
  vec3 lum=vec3(0); float reste=1.; bool pris=false;
  // loin du trou, le rayon est presque droit : on l'avance jusqu'à la sphère r = 11
  float b=dot(p,v), disc=b*b-dot(p,p)+121.;
  if(disc>0.) p+=v*(-b-sqrt(disc));
  float alea=hacher(vec3(gl_FragCoord.xy,1.));
  for(int i=0;i<150;i++){
    float r2=dot(p,p), r=sqrt(r2);
    if(r<1.){ pris=true; break; }
    if(r>11.5&&dot(p,v)>0.) break;
    float dt=clamp(.075*r*(r<3.?.62:1.),.03,.55)*(i==0?alea:1.);
    vec3 a=-1.5*h2*p/(r2*r2*r);
    vec3 vm=v+a*dt*.5, n=p+vm*dt;
    float m2=dot(n,n);
    vec3 an=-1.5*h2*n/(m2*m2*sqrt(m2));
    if(p.y*n.y<0.&&reste>.02){
      vec3 c=mix(p,n,p.y/(p.y-n.y));
      vec4 d=disque(c,vm);
      lum+=reste*d.rgb*d.a; reste*=1.-d.a;
    }
    // halo de gaz chaud autour du disque
    float rc=length(p.xz);
    lum+=reste*dt*.016*exp(-abs(p.y)*3.2)*smoothstep(1.6,3.,rc)*exp(-rc*.42)*vec3(1.,.52,.34)*2.6;
    v=vm+an*dt*.5; p=n;
  }
  if(!pris) lum+=reste*ciel(normalize(v));
  lum*=1.15;
  lum=(lum*(2.51*lum+.03))/(lum*(2.43*lum+.59)+.14);     // courbe de contraste ACES
  lum=pow(clamp(lum,0.,1.),vec3(1./2.2));
  vec2 w=gl_FragCoord.xy/uTaille-.5;
  lum*=1.-.55*dot(w,w);
  sortie=vec4(lum+(alea-.5)/200.,1.);
}`;

    Bandeau.ombreur('bandeau-physique', { frag: frag, pixels: 430000, debut: 20 });
})();
