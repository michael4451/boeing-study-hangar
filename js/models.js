/* 3D aircraft built from the same figures as the drawings, plus the values below. Shapes and positions inside are simplified.
   cy: height of the fuselage centreline above the ground, tr: main wheel track, wb: wheelbase (m), tyre: [main radius, width, nose radius, width]
   eng: fan blades, then stages: low-pressure (or intermediate) compressor, high-pressure compressor, high-pressure turbine, low-pressure turbine */
const M3={
 '787-9':{cy:4.95,tr:9.8,wb:25.8,tyre:[.64,.5,.5,.4],bog:2,k:1.03,comp:1,rat:1,chev:1,eng:[18,4,10,2,7]},
 '777-300ER':{cy:5.55,tr:10.97,wb:31.2,tyre:[.67,.53,.53,.42],bog:3,k:1,rat:1,eng:[22,4,9,2,6]},
 '777-9':{cy:5.65,tr:10.97,wb:32.3,tyre:[.67,.53,.53,.42],bog:3,k:1,cwing:1,rat:1,eng:[16,3,11,2,6]},
 '737-800':{cy:3.2,tr:5.72,wb:15.6,tyre:[.565,.42,.34,.2],bog:1,k:1.066,flat:1,eng:[24,3,9,1,4]},
 '737-8':{cy:3.25,tr:5.72,wb:15.6,tyre:[.565,.42,.34,.2],bog:1,k:1.066,flat:.5,chev:1,split:1,eng:[18,3,10,2,5]},
 '747-8':{cy:5.6,tr:11,wb:29.7,tyre:[.66,.5,.64,.48],bog:2,k:1,rat:1,chev:1,eng:[18,3,10,2,6]},
 '757-200':{cy:4.35,tr:7.32,wb:18.3,tyre:[.51,.37,.39,.33],bog:2,k:1.066,rat:1,eng:[22,6,6,1,3],three:1},
 '767-300ER':{cy:4.75,tr:9.3,wb:22.8,tyre:[.585,.46,.47,.37],bog:2,k:1.07,rat:1,eng:[38,4,14,2,5]}
};
const MAT={ // colour, metalness, roughness
  white:[.95,.96,.97,0,.28],wing:[.76,.80,.84,0,.42],grey:[.62,.67,.71,0,.45],red:[.86,.24,.09,0,.32],glass:[.05,.08,.12,0,.08],metal:[.80,.82,.84,1,.30],steel:[.60,.62,.65,1,.38],dark:[.17,.19,.22,0,.55],black:[.07,.07,.08,0,.8],
  titan:[.63,.60,.57,1,.42],hot:[.72,.50,.36,1,.42],fire:[.98,.52,.12,0,.6],bronze:[.80,.60,.32,1,.38],blue:[.20,.47,.75,0,.5],green:[.36,.58,.36,0,.6],prim:[.62,.68,.42,0,.65],carbon:[.24,.26,.29,0,.45],seat:[.13,.32,.55,0,.75],fuel:[.93,.70,.16,0,.4],box:[.72,.74,.76,.5,.5],floor:[.55,.58,.60,0,.7],teal:[.20,.58,.60,.2,.45],cargo:[.70,.73,.76,.7,.45]};

function buildModel(a){
  const c=M3[a.id],P=planform(a),w=P.g,D=Math.PI/180,T=d=>Math.tan(d*D),r=a.w/2,L=a.len,k=c.k,nodes=[],S=(e0,e1,x)=>{const t=Math.max(0,Math.min(1,(x-e0)/(e1-e0)));return t*t*(3-2*t);},mix=(p,q,t)=>p+(q-p)*t,gy=-c.cy,comp=!!c.comp;
  const skinIn=comp?MAT.carbon.slice(0,3):MAT.prim.slice(0,3),structure=comp?MAT.carbon:MAT.prim;
  /* views: which component views include the node. gx: shift when the whole aircraft is pulled apart. ex: shift inside a component view.
     cut: [axis x,y,z, start, end, from, to]: the cutaway plane moves from start to end while the slider goes from..to */
  const add=(id,geo,mat,o={})=>{const n={id,geo,mat,views:'',gx:[0,0,0],ex:[0,0,0],...o};nodes.push(n);return n;};

  /* ---------- fuselage ---------- */
  const ln=a.w*1.55,lt=a.w*3.1;
  const hw=z=>z<=0?0:z<ln?r*Math.pow(1-Math.pow(1-z/ln,2),.62):z<=L-lt?r:r*(1-.93*Math.pow(Math.min(1,(z-L+lt)/lt),1.9));
  const yc=z=>{if(z<ln)return -.30*r*Math.pow(1-z/ln,2.2);if(z<=L-lt)return 0;const q=(z-L+lt)/lt;return r*k*(1-.20*q*q)-hw(z)*k;};
  const hump=z=>a.upper?2.15*S(.4,8.2,z)*(1-S(25,35,z)):0;
  const at=(z,t,off=0)=>{const s=Math.sin(t),q=Math.cos(t);let x=hw(z)*s,y=hw(z)*k*q;const h=hump(z);
    if(h>.02){const R=2.45*S(-1.2,6,z),e=R*R-h*h*s*s,b=Math.hypot(x,y),dir=b>0?[x/b,y/b]:[0,1];if(e>0){const m=h*q+Math.sqrt(e),v=(b+m+Math.sqrt((b-m)**2+.12))/2-(m<b-1?0:.02),z2=Math.max(b,v);x=s*z2;y=q*z2;}}
    const n=off?Math.hypot(x/(hw(z)+.01),y/(hw(z)*k+.01))||1:1;if(off){const l=Math.hypot(x,y)||1;x+=x/l*off;y+=y/l*off;}return [x,yc(z)+y,z];};
  // Angle at which the skin reaches height y
  const angAt=(z,y)=>{let lo=.02,hi=Math.PI-.02;for(let i=0;i<30;i++){const m=(lo+hi)/2;at(z,m)[1]>y?lo=m:hi=m;}return lo;};
  const outB=p=>[p[0],p[1]-yc(p[2]),p[2]<ln?-(1-p[2]/ln)*r*1.2:0];
  const cutB=[1,0,0,r*1.3,0,0,.55],zEnd=L-.02,zR=a.w*.42,zN=a.w*1.75,zT=L-lt*.86,zA=L-lt*.17;
  const barrel=(z0,z1,n)=>new Geo().grid(72,n,(u,v)=>{const q=z0<.1?v*v:v;return at(z0+(z1-z0)*q,u*2*Math.PI);},{wrap:true,out:outB});
  const sk={inner:skinIn,cut:cutB,skin:1};
  add('radome',barrel(.004,zR,18),MAT.white,{...sk,inner:[.8,.76,.62],views:'deck body',gx:[0,0,-5],ex:[0,0,-2.4]});
  add('skin',barrel(zR,zN,26),MAT.white,{...sk,views:'deck body',gx:[0,0,-2.6],ex:[0,0,0]});
  add('skin',barrel(zN,zT,a.upper?90:40),MAT.white,{...sk,views:'body'});
  add('skin',barrel(zT,zA,30),MAT.white,{...sk,views:'tail body',gx:[0,0,3]});
  add('apucone',barrel(zA,zEnd,10),MAT.metal,{...sk,views:'tail body',gx:[0,0,6],ex:[0,0,1.6]});
  // Belly fairing around the wing joint
  const zb0=w.y0-.05*L,zb1=w.y0+w.cr+.055*L;
  add('fairing',new Geo().grid(40,30,(u,v)=>{const e=Math.pow(Math.sin(Math.PI*Math.min(.9995,Math.max(.0005,v))),.42),z=mix(zb0,zb1,v),t=mix(.54,1.46,u)*Math.PI,s=Math.sin(t),q=Math.cos(t),b=Math.pow(Math.sin(Math.PI*Math.min(.999,Math.max(.001,u))),.45),f=.965+.115*e*b;return [Math.sign(s)*Math.pow(Math.abs(s),1-.2*b*e)*r*f,q*r*k*f,z];},{out:p=>[p[0],p[1],0]}),MAT.wing,{...sk,views:'body',gx:[0,-3,0],ex:[0,-2.4,0]});
  // Cabin windows, doors and flight deck windows lie on the skin
  const fl=-.3*r,zc0=a.w*1.7,zc1=L-lt*.62,big=comp?[.30,.47]:a.w>4?[.27,.38]:[.24,.34];
  const patch=(g,z0,z1,t0,t1,off,nu=3,nv=5)=>g.grid(nu,nv,(u,v)=>at(mix(z0,z1,u),mix(t0,t1,v),off));
  const doors=(a.w<4?(a.id==='757-200'?[.10,.30,.60,.83]:[.105,.80]):[.085,.27,.55,.80]).map(f=>f*L);
  const wins=new Geo(),fr=new Geo(),dr=new Geo(),de=new Geo(),yw=fl+1.18;
  for(const sg of [1,-1]){
    const row=(z0,z1,y,gap)=>{for(let z=z0;z<z1;z+=gap){if(doors.some(d=>Math.abs(z-d)<.95))continue;const t0=angAt(z,y+big[1]/2),t1=angAt(z,y-big[1]/2);patch(fr,z-big[0]/2-.035,z+big[0]/2+.035,sg*(t0-.02),sg*(t1+.02),.006,1,2);patch(wins,z-big[0]/2,z+big[0]/2,sg*t0,sg*t1,.012,1,2);}};
    row(zc0,zc1,yw,comp?.62:.533);if(a.upper)row(9,24.5,3.05,.56);
    for(const z of doors){const h=a.w<4?1.75:1.9,ww=a.w<4?.85:1.05,t0=angAt(z,fl+h),t1=angAt(z,fl+.02);patch(de,z-ww/2-.05,z+ww/2+.05,sg*(t0-.03),sg*(t1+.03),.007,3,9);patch(dr,z-ww/2,z+ww/2,sg*t0,sg*t1,.016,3,9);const y=fl+h*.72;patch(wins,z-.09,z+.09,sg*angAt(z,y+.13),sg*angAt(z,y-.13),.024,1,1);}
  }
  const on={skin:1,cut:cutB};
  add('windows',fr,MAT.grey,{...on,views:'body'});add('windows',wins,MAT.glass,{...on,views:'body'});add('doors',de,MAT.dark,{...on,views:'body'});add('doors',dr,MAT.white,{...on,views:'body'});
  const ws=new Geo(),big4=['787-9'].includes(a.id),wz=a.upper?[5.0,6.2]:[a.w*.42,a.w*.74];
  for(const sg of [1,-1])for(let i=0,n=big4?2:3;i<n;i++){const t0=i/n,t1=(i+1)/n,g=.018,A=u=>mix(.05,a.upper?1.02:big4?1.42:1.5,mix(t0,t1,u)),zz=(f,v)=>{const s=f/(a.upper?1.02:big4?1.42:1.5);return mix(wz[1],wz[0],v)+s*s*(a.upper?1.5:a.w*.30);};
    ws.grid(8,6,(u,v)=>{const f=A(mix(g*n,1-g*n,u)),zq=zz(f,v),low=v*.16;return at(zq,sg*Math.min(1.5,f*(1-.10*v)+low*.2),.014);});}
  add('windscreen',ws,MAT.glass,{...on,views:'deck body',gx:[0,0,-2.6]});

  /* ---------- structure and cabin ---------- */
  const frames=new Geo(),stringers=new Geo(),sp=a.w<4?.9:1.05,cutF=[1,0,0,r*1.3,0,.45,1];
  for(let z=a.w*.5;z<L-lt*.2;z+=sp){frames.grid(56,1,(u,v)=>at(z,u*2*Math.PI,-.03-.13*v),{wrap:true});frames.grid(56,1,(u,v)=>at(z+.05*v,u*2*Math.PI,-.16),{wrap:true});}
  for(let i=0;i<36;i++){const t=(i+.5)/36*2*Math.PI;stringers.grid(1,60,(u,v)=>{const z=mix(a.w*.6,L-lt*.25,v);return at(z,t+(u-.5)*.055/Math.max(.4,hw(z)),-.045);});}
  add('frames',frames,structure,{cut:cutF,views:'body',hideSolid:1});add('stringers',stringers,structure,{cut:cutF,views:'body',hideSolid:1});
  const wide=(z,y)=>{const q=(y-yc(z))/(hw(z)*k);return hw(z)*Math.sqrt(Math.max(0,1-q*q))-.16;},f0=a.w*.95,f1=L-lt*.5;
  add('floor',new Geo().grid(2,60,(u,v)=>{const z=mix(f0,f1,v);return [(u*2-1)*wide(z,fl),fl-.02,z];}).grid(2,60,(u,v)=>{const z=mix(f0,f1,v);return [(u*2-1)*wide(z,fl),fl-.1,z];}),MAT.floor,{views:'body',ex:[0,-.4,0]});
  const beams=new Geo();for(let z=f0;z<f1;z+=sp)beams.box(0,fl-.22,z,2*wide(z,fl-.2),.2,.06);add('floor',beams,structure,{views:'body',ex:[0,-.4,0]});
  const seats=new Geo(),grp=a.abreast.split('-').map(Number),nA=grp.length-1,seat=(x,z,y,s)=>{seats.box(x,y+.36,z,s*.88,.14,.46).box(x,y+.80,z+.27,s*.86,.82,.10,M4.spin([x,y+.4,z+.25],[1,0,0],.16)).box(x,y+.15,z+.05,s*.6,.28,.07);};
  const half0=Math.sqrt((r-.17)**2-(.3+.3*r-.3)**2),room=2*half0-.2,sw=(room-nA*.5)/grp.reduce((x,y)=>x+y);
  for(let z=zc0+.4;z<zc1-1.4;z+=.84){if(doors.some(d=>Math.abs(z-d)<1.1))continue;const lim=wide(z,fl+.9);let x=-room/2;grp.forEach((g,i)=>{for(let j=0;j<g;j++){if(Math.abs(x+sw/2)+sw/2<lim+.06)seat(x+sw/2,z,fl,sw);x+=sw;}if(i<nA)x+=.5;});}
  if(a.upper){const fu=1.72;add('upper',new Geo().grid(2,30,(u,v)=>{const z=mix(5,25.5,v);return [(u*2-1)*(2.15*S(2,7,z)+.1),fu,z];}).grid(2,30,(u,v)=>{const z=mix(5,25.5,v);return [(u*2-1)*(2.15*S(2,7,z)+.1),fu-.12,z];}),MAT.floor,{views:'body deck',ex:[0,1.6,0]});for(let z=11;z<24;z+=1)for(const x of [-1.5,-.95,.95,1.5])seat(x,z,fu,.52);}
  add('seats',seats,MAT.seat,{views:'body',ex:[0,1.3,0]});
  const uld=new Geo(),yb=-r*k+.42,hc=fl-.42-yb,zw0=w.y0-.03*L,zw1=w.y0+w.cr+.05*L,wideB=a.w>4.5,cw=wideB?r*.64:r*.42,box=(z,sg)=>{const fitW=y=>Math.min(wide(z,y),wide(z+1.44,y))-.04,x0=.06,x1=Math.min(cw+(wideB?r*.10:0),fitW(yb+hc*.42)),x2=Math.min(x1-.1,fitW(yb));if(!(x2>.35))return;const q=[[x0,yb],[x2,yb],[x1,yb+hc*.42],[x1,yb+hc],[x0,yb+hc]].map(p=>[sg*p[0],p[1]]),len=1.44;
    for(let i=0;i<5;i++){const m=q[i],n=q[(i+1)%5];uld.quad([...m,z],[...n,z],[...n,z+len],[...m,z+len]);}for(const e of [z,z+len]){uld.quad([...q[0],e],[...q[1],e],[...q[2],e],[...q[4],e]);uld.quad([...q[4],e],[...q[2],e],[...q[3],e],[...q[3],e]);}};
  const mz=w.le(c.tr/2)+(P.te?0:0)+Math.max(1,w.ck*.62)+(w.yk>c.tr/2?w.yk-c.tr/2:0)*w.t*.55,nz=Math.max(a.w*.75,mz-c.wb);
  for(let z=Math.max(nz+1.9,a.w*1.5);z<zw0-2.6;z+=1.56)for(const s of [1,-1])box(z,s);for(let z=zw1+.4;z<L-lt*.72;z+=1.56)for(const s of [1,-1])box(z,s);
  add('cargo',uld,MAT.cargo,{views:'body',ex:[0,-1.7,0],gx:[0,0,0]});
  const zP=a.w*.40,zD=L-lt*.42;
  add('fwdbulk',new Geo().grid(48,6,(u,v)=>{const p=at(zP,u*2*Math.PI,-.09);return [p[0]*v,yc(zP)+(p[1]-yc(zP))*v,zP];}).grid(48,1,(u,v)=>at(zP+v*.10,u*2*Math.PI,-.09),{wrap:true}),structure,{views:'deck body',gx:[0,0,-3.6],ex:[0,0,-1]});
  add('aftbulk',new Geo().grid(48,14,(u,v)=>{const z=zD+(1-v*v)*hw(zD)*.42,p=at(z,u*2*Math.PI,-.05);return [p[0]*v,yc(z)+(p[1]-yc(z))*v,z];}),comp?MAT.carbon:MAT.green,{views:'tail body',gx:[0,0,3],ex:[0,0,0]});
  const ry=yc(a.w*.2),rr=hw(a.w*.2)*.62;add('radar',new Geo().grid(36,8,(u,v)=>[Math.sin(u*6.2832)*v*rr,ry+Math.cos(u*6.2832)*v*rr,a.w*.24+v*v*.10],{wrap:true}).rod([0,ry,a.w*.25],[0,ry,zP],.09).box(0,ry,a.w*.32,.35,.35,.25),MAT.box,{views:'deck body',gx:[0,0,-4.3],ex:[0,0,-1.7]});
  /* Flight deck */
  const dy=a.upper?1.72:fl+.06,dz=a.upper?6.0:a.w*.86,ds=Math.min(1.2,.74+r*.12),G1=new Geo(),G2=new Geo(),G3=new Geo(),G4=new Geo(),tilt=M4.spin([0,dy+.95,dz-.85],[1,0,0],-.25);
  G1.box(0,dy+.92,dz-.90,ds*2.1,.52,.14,tilt).box(0,dy+1.24,dz-.86,ds*2.1,.10,.34).box(0,dy+.40,dz-.30,.46,.72,1.15).box(0,dy+1.95,dz+.05,.75,.06,.95,M4.spin([0,dy+1.95,dz],[1,0,0],.25));
  for(const x of (['787-9','777-9','737-8'].includes(a.id)?[-.74,-.27,.27,.74]:[-.86,-.52,-.17,.17,.52,.86]))G2.box(x*ds,dy+.95,dz-.815,(['787-9','777-9','737-8'].includes(a.id)?.43:.29)*ds,.30,.02,tilt);
  for(const x of [-ds*.62,ds*.62]){G3.box(x,dy+.42,dz+.12,.52,.14,.52).box(x,dy+.88,dz+.42,.50,.88,.12,M4.spin([x,dy+.45,dz+.4],[1,0,0],.14)).box(x,dy+.18,dz+.14,.34,.36,.36).box(x,dy+1.42,dz+.50,.26,.2,.1);
    G4.rod([x,dy+.02,dz-.42],[x,dy+.74,dz-.36],.032).box(x,dy+.78,dz-.36,.34,.05,.05).box(x-.17,dy+.85,dz-.36,.045,.2,.05).box(x+.17,dy+.85,dz-.36,.045,.2,.05);}
  for(const x of [-.07,.07])G4.box(x,dy+.86,dz-.42,.06,.22,.05);
  const dk={views:'deck',gx:[0,0,-2.6]};
  add('panel',G1,MAT.dark,{...dk,ex:[0,.1,-.35]});add('panel',G2,[.10,.42,.62,0,.2],{...dk,glow:.9,ex:[0,.1,-.35]});add('crewseats',G3,MAT.seat,{...dk,ex:[0,.1,.7]});add('controls',G4,MAT.steel,{...dk,ex:[0,.5,.1]});
  add('floor',new Geo().box(0,dy-.03,dz,2*Math.min(wide(dz-.8,dy),a.upper?1.9:9),.06,2.1),MAT.floor,dk);
  const eb=new Geo(),el=new Geo();for(const x of [-.75,.75]){const s=Math.min(1,r*.27);eb.box(x*s,yb+.80,nz+2.2,.6*s,1.05,1.3);for(let j=0;j<3;j++)for(let i=0;i<4;i++)el.box(x*s,yb+.45+j*.34,nz+1.72+i*.32,.61*s,.24,.24);}
  add('avionics',eb,MAT.dark,{views:'deck body',ex:[0,-.7,0]});add('avionics',el,MAT.box,{views:'deck body',ex:[0,-.7,0]});
  /* Tail cone and air conditioning */
  const zu=L-lt*.27,yu=yc(zu),ru=Math.min(.42,hw(zu)*.42);
  add('apu',new Geo().lathe([[-1.3,.05],[-1.25,ru*.7],[-.7,ru*.75],[-.6,ru],[.1,ru],[.2,ru*.6]],28).grid(20,12,(u,v)=>{const z=mix(.2,lt*.262,v),t=u*2*Math.PI,q=Math.min(ru*.6,hw(zu+z)*.62);return [Math.sin(t)*q,yc(zu+z)-yu+Math.cos(t)*q,z];},{wrap:true}).box(0,-ru*.9,-.9,ru,ru*.7,.7),MAT.teal,{at:[0,yu,zu],views:'tail body',gx:[0,0,3],ex:[0,-1.3,0]});
  const pk=new Geo();for(const x of [-1,1]){const X=x*r*.40;pk.box(X,-r*k*.74,zb0+.055*L,r*.38,r*.20,1.7).rod([X,-r*k*.74,zb0+.055*L-1.2],[X,-r*k*.74,zb0+.055*L-.7],r*.10).rod([X+x*r*.05,-r*k*.62,zb0+.055*L-.9],[X+x*r*.1,-r*k*.62,zb0+.055*L+1.3],r*.05);}
  add('packs',pk,MAT.teal,{views:'body',ex:[0,-2.6,0],gx:[0,-1.6,0]});

  /* ---------- lifting surfaces ---------- */
  const xf=a.fold?Math.min(w.se,a.fold/2):a.tip==='winglet'?w.s-.6:a.tip==='plain'?w.s-.3:w.se,yr=-.62*r*k,flex=(comp||c.cwing?.034:.012)*w.s;
  const le=x=>x<=w.se?w.le(x):w.le(w.se)+(x-w.se)*T(a.sweep+24);
  const teO=w.le(w.se)+w.ct,teT=a.tip==='raked'?w.le(w.se)+(w.s-w.se)*T(a.sweep+24)+w.ct*.12:teO,te=x=>x<w.yk?mix(w.y0+w.cr,w.le(w.yk)+w.ck,x/w.yk):x<=w.se?mix(w.le(w.yk)+w.ck,teO,(x-w.yk)/(w.se-w.yk)):mix(teO,teT,(x-w.se)/(w.s-w.se));
  const wingF={p:x=>[x,yr+Math.max(0,x-r*.7)*T(a.id.startsWith('747')?6.5:5.8)+flex*(x/w.s)**2,le(x)],c:x=>te(x)-le(x),t:x=>mix(.135,.095,x/w.s),cam:.016,up:()=>[0,1,0]};
  const yt=q=>5*(.2969*Math.sqrt(q)-.126*q-.3516*q*q+.2843*q**3-.1036*q**4);
  // Point on a surface: span station s, chord fraction q, side 1 top or -1 bottom, h scales the thickness
  const pt=(F,s,q,side,m=1,h=1)=>{const o=F.p(s),C=F.c(s),u=F.up(s),d=C*((F.cam||0)*4*q*(1-q)+side*h*F.t(s)*yt(q));return [m*(o[0]+u[0]*d),o[1]+u[1]*d,o[2]+q*C];};
  const cs=(q0,q1,v)=>q0===0?q1*v*v:mix(q0,q1,v);
  const strip=(F,s0,s1,q0,q1,m=1,{n=10,nq=10,h=1,only,ends=true}={},g=new Geo())=>{const X=u=>mix(s0,s1,u);
    for(const side of only?[only]:[1,-1])g.grid(n,nq,(u,v)=>pt(F,X(u),cs(q0,q1,v),side,m,h),{out:(p,u)=>{const q=F.up(X(u));return [m*q[0]*side,q[1]*side,0];}});
    if(!only&&ends){for(const s of [s0,s1])g.grid(1,nq,(u,v)=>pt(F,s,cs(q0,q1,v),u?1:-1,m,h));for(const q of [q0,q1])if(q>0)g.grid(n,1,(u,v)=>pt(F,X(u),q,v?1:-1,m,h));}return g;};
  const hinge=(F,s0,s1,q,m)=>{const A=pt(F,s0,q,0,m),B=pt(F,s1,q,0,m),d=V3.sub(B,A);return [A,m>0?d:V3.mul(d,-1)];};
  const deg=D,x0=r*.92,xE=w.se,ec=a.ex.slice(),QF=.13,QT=.72;
  for(const m of [1,-1]){
    const V=m>0?'wing':'',o=(e,x={})=>({views:V,gx:[m*4.5,0,0],ex:e,...x}),cutW=[m,0,0,w.s,x0*.9,0,1];
    add('wingskin',strip(wingF,x0*.8,xf,QF,.60,m,{n:26,only:1}),MAT.wing,o([0,1.9,0],{skin:1,inner:(comp||c.cwing)?MAT.carbon.slice(0,3):MAT.prim.slice(0,3),cut:cutW}));
    add('wingskin',strip(wingF,x0*.8,xf,.60,QT,m,{n:26,nq:3,only:1}),MAT.wing,o([0,1.9,0],{skin:1,inner:(comp||c.cwing)?MAT.carbon.slice(0,3):MAT.prim.slice(0,3),cut:cutW}));
    add('wingskin',strip(wingF,x0*.8,xf,QF,QT,m,{n:26,only:-1}),MAT.wing,o([0,-1.7,0],{skin:1,inner:(comp||c.cwing)?MAT.carbon.slice(0,3):MAT.prim.slice(0,3)}));
    const st=(comp||c.cwing)?MAT.carbon:MAT.prim,spar=new Geo(),ribs=new Geo();
    for(const q of [.15,.68])for(const d of [0,.05])spar.grid(24,1,(u,v)=>{const p=pt(wingF,mix(0,xf,u),q,v?1:-1,m,.94);p[2]+=d;return p;});
    for(let x=r*.4;x<xf-.2;x+=a.w<4?.75:1)for(const d of [0,.03])ribs.grid(8,1,(u,v)=>{const p=pt(wingF,x,mix(.155,.675,u),v?1:-1,m,.93);p[0]+=m*d;return p;});
    add('spars',spar,st,o([0,0,0],{hideSolid:1}));add('ribs',ribs,MAT.metal,o([0,0,0],{hideSolid:1}));
    add('tank',strip(wingF,r*1.02,xf*.86,.17,.66,m,{n:20,h:.80}),MAT.fuel,o([0,.85,0],{hideSolid:1}));
    // Leading edge: slats, with gaps at the engine pylons
    const cuts=[r*1.35,...ec.flatMap(e=>[e-.55,e+.55]),mix(ec[ec.length-1],xf,.36),mix(ec[ec.length-1],xf,.68),xf*.975],segs=[];
    let q=cuts[0];for(let i=1;i<cuts.length;i++){const b=cuts[i],gap=ec.some(e=>Math.abs((q+b)/2-e)<.3);if(!gap&&b-q>.5)segs.push([q+.03,b-.03]);else if(gap)strip(wingF,q,b,0,QF,m,{n:2},segs.fix=segs.fix||new Geo());q=b;}
    const fx=segs.fix||new Geo();strip(wingF,x0*.8,cuts[0],0,QF,m,{n:3},fx);strip(wingF,xf*.975,xf,0,QF,m,{n:2},fx);
    segs.forEach(([s0,s1])=>{const h=hinge(wingF,s0,s1,QF,m),C=wingF.c((s0+s1)/2);add('slats',strip(wingF,s0,s1,0,QF,m,{n:6,nq:12}),MAT.metal,o([0,.15,-1.5],{move:t=>M4.mul(M4.move(0,-.035*C*t.flap,-.055*C*t.flap),M4.spin(h[0],h[1],-24*deg*t.flap))}));});
    // Trailing edge: flaps, aileron and fixed parts
    const tef=(id,s0,s1,mv,e,mt=MAT.wing)=>add(id,strip(wingF,s0,s1,QT,1,m,{n:8,nq:6}),mt,o(e,{move:mv(hinge(wingF,s0,s1,QT,m),wingF.c((s0+s1)/2))}));
    const flapM=(h,C)=>t=>M4.mul(M4.move(0,-.035*C*t.flap,.10*C*t.flap),M4.spin(h[0],h[1],35*deg*t.flap)),f1x=[r*1.12,w.yk-.05],fa=w.yk*1.02,fb=mix(w.yk,xE,.56),aa=fb+.08,ab=Math.min(xf,xE)*.955;
    tef('flaps',f1x[0],f1x[1],flapM,[0,-.2,1.6]);tef('flaps',fa,fb,flapM,[0,-.2,1.6]);
    tef('aileron',aa,ab,h=>t=>M4.spin(h[0],h[1],m*-22*deg*t.roll),[0,0,1.6],MAT.grey);
    strip(wingF,x0*.8,f1x[0]-.02,QT,1,m,{n:2,nq:5},fx);strip(wingF,ab+.03,xf,QT,1,m,{n:2,nq:5},fx);add('wingskin',fx,MAT.wing,o([0,0,0]));
    // Spoilers on the upper surface ahead of the flaps
    const spn=a.w<4?[2,4]:[2,5];[[f1x[0]+.3,f1x[1]-.3,spn[0]],[fa+.2,fb-.2,spn[1]]].forEach(([s0,s1,n],bank)=>{for(let i=0;i<n;i++){const u0=mix(s0,s1,i/n)+.04,u1=mix(s0,s1,(i+1)/n)-.04,A=pt(wingF,u0,.60,1,m),B=pt(wingF,u1,.60,1,m),d=V3.mul(V3.sub(B,A),m),g=new Geo();
      for(const y of [.012,.045])g.grid(3,3,(u,v)=>{const p=pt(wingF,mix(u0,u1,u),mix(.60,.735,v),1,m);p[1]+=y;return p;});for(const e of [u0,u1])g.grid(3,1,(u,v)=>{const p=pt(wingF,e,mix(.60,.735,u),1,m);p[1]+=.012+.033*v;return p;});g.grid(3,1,(u,v)=>{const p=pt(wingF,mix(u0,u1,u),.735,1,m);p[1]+=.012+.033*v;return p;});
      add('spoilers',g,MAT.grey,o([0,2.5,.7],{move:t=>M4.spin(A,d,-Math.max(48*t.brake,bank?Math.max(0,m*t.roll)*28:0)*deg)}));}});
    // Flap track fairings
    const can=new Geo();for(const s of [mix(f1x[0],f1x[1],.72),mix(fa,fb,.12),mix(fa,fb,.52),mix(fa,fb,.92)]){const b=pt(wingF,s,.62,-1,m),C=wingF.c(s),l=C*.62,R=Math.max(.13,C*.045);can.grid(16,14,(u,v)=>{const t=u*2*Math.PI,e=Math.pow(Math.sin(Math.PI*Math.min(.999,Math.max(.001,v))),.6)*R;return [b[0]+Math.sin(t)*e*.8,b[1]-R*.55+Math.cos(t)*e*1.25-.02*C*v,b[2]-.04*C+v*l];},{wrap:true});}
    add('tracks',can,MAT.grey,o([0,-2.5,.5]));
    // Tips
    if(a.tip==='winglet'){const o0=wingF.p(xf),C=wingF.c(xf),mk=(H,sg,k1,c0,z0)=>{const ar=.55,F={p:s=>{const b=s<ar?s/ar:1,th=b*(sg>0?78:62)*D,R=ar/((sg>0?78:62)*D),x=s<ar?R*Math.sin(th):R*Math.sin(th)+(s-ar)*Math.cos(th),y=s<ar?R*(1-Math.cos(th)):R*(1-Math.cos(th))+(s-ar)*Math.sin(th);return [o0[0]+x,o0[1]+sg*y,o0[2]+z0+s*(sg>0?.72:.9)];},c:s=>mix(c0,c0*k1,Math.pow(s/H,.8)),t:()=>.10,up:s=>{const th=Math.min(1,s/ar)*(sg>0?78:62)*D;return [-Math.sin(th),Math.cos(th)*1,0].map((v,i)=>i?v:v*sg);}};return strip(F,0,H,0,1,m,{n:16,nq:14});};
      add('tip',mk(2.75,1,.33,C,0),MAT.red,o([m*1.6,0,0]));if(c.split)add('tip',mk(1.55,-1,.35,C*.62,C*.30),MAT.red,o([m*1.6,0,0]));}
    else{const g=strip(wingF,xf,w.s,0,1,m,{n:12,nq:16}),h=[pt(wingF,xf,.5,1,m),[0,0,-m]];add('tip',g,a.fold?MAT.red:MAT.wing,o([m*1.8,0,0],a.fold?{move:t=>M4.spin(h[0],h[1],-80*deg*t.fold)}:{}));}
  }
  add('centretank',new Geo().box(0,yr+.12*r,w.y0+w.cr*.42,r*1.7,r*.42,w.cr*.44),MAT.fuel,{views:'body',ex:[0,-2.2,0],hideSolid:1});
  /* Tail */
  const hF={p:x=>[x,yc(w.hy+w.ch*.4)+.10*r+x*T(a.w<4?7:5.5),w.hy+x*w.th],c:x=>mix(w.ch*1.12,w.ch*.38,x/(a.ht/2)),t:()=>.095,up:()=>[0,1,0]},xh=hw(w.hy+w.ch*.6)*.55;
  const ztE=L*.988,yf0=yc(ztE-6)+hw(ztE-5)*k*.55,yf1=a.h-c.cy,fH=yf1-yf0,ftn=T(a.sweep+9),fc1=w.ch*.62,fc0=Math.min(fH*.98,fH*ftn+fc1-a.w*.14),fz=ztE-fc0-a.w*.10;
  const fF={p:y=>[0,yf0+y,fz+y*ftn],c:y=>mix(fc0,fc1,y/fH),t:()=>.10,up:()=>[1,0,0]};
  const tl=(e,x={})=>({views:'tail',gx:[0,0,3],ex:e,...x});
  for(const m of [1,-1]){const h=hinge(hF,xh*1.5,a.ht/2,.70,m),trim=t=>M4.id();
    add('stab',strip(hF,xh,a.ht/2,0,.70,m,{n:12,nq:14}),MAT.wing,tl([m*1.8,0,0],{gx:[m*2.4,0,3]}));add('elevator',strip(hF,xh*1.7,a.ht/2,.705,1,m,{n:8,nq:6}),MAT.grey,tl([m*1.8,0,1.4],{gx:[m*2.4,0,3],move:t=>M4.spin(h[0],h[1],-24*deg*t.pitch)}));}
  const fh=hinge(fF,fH*.10,fH,.70,1);
  add('fin',strip(fF,0,fH,0,.70,1,{n:14,nq:14}),MAT.red,tl([0,1.8,0],{gx:[0,3,3]}));add('rudder',strip(fF,fH*.10,fH*.985,.705,1,1,{n:10,nq:6}),MAT.white,tl([0,1.8,1.5],{gx:[0,3,3],move:t=>M4.spin(fh[0],fh[1],24*deg*t.yaw)}));

  /* ---------- engine: local origin at the fan, z aft ---------- */
  const R=a.fan*.0254/2,[nb,s1,s2,s3,s4]=c.eng,rc=R*Math.sqrt(1/(1+a.bpr)+.33**2),E=[],eng=(id,geo,mat,ex,o={})=>E.push({id,geo,mat,ex:[ex[0]*R,ex[1]*R,ex[2]*R],...o});
  const flat=(z,rad,t)=>{const q=Math.max(0,-Math.cos(t)),f=c.flat?1-.10*c.flat*q**3*(1-S(R*.9,R*2,z)):1;return [z,rad*f+(c.flat?.02*R*Math.sin(t)**2*c.flat:0)];};
  const zl=-.95*R,z2=2.28*R,cutE=[1,0,0,1.5*R,0,0,.6],ek={skin:1,cut:cutE},teeth=c.chev?(z,rad,t)=>z>z2-.02*R?[z-.13*R*Math.abs(((t*18/Math.PI)%2)-1),rad]:[z,rad]:null,both=(z,rad,t)=>{const q=flat(z,rad,t);return teeth?teeth(q[0],q[1],t):q;};
  const lip=[];for(let i=0;i<=12;i++){const t=i/12*Math.PI;lip.push([zl+.13*R-Math.sin(t)*.13*R,R*(1.045+Math.cos(t)*.065)]);}
  eng('inlet',new Geo().lathe(lip,72,{mod:flat}),MAT.metal,[0,0,-3],ek);
  eng('inlet',new Geo().lathe([[zl+.13*R,1.11*R],[-.55*R,1.17*R],[-.1*R,1.21*R]],72,{mod:flat}).lathe([[zl+.13*R,.98*R],[-.5*R,.985*R],[-.1*R,1.01*R]],72,{inside:1}),MAT.white,[0,0,-3],ek);
  eng('cowl',new Geo().lathe([[-.1*R,1.21*R],[.3*R,1.22*R],[.8*R,1.21*R]],72,{mod:flat}).lathe([[-.1*R,1.012*R],[.8*R,1.01*R]],72,{inside:1}),MAT.white,[0,3,0],ek);
  eng('reverser',new Geo().lathe([[.82*R,1.21*R],[1.3*R,1.17*R],[1.8*R,1.09*R],[z2,.985*R]],108,{mod:both}).lathe([[.82*R,1.0*R],[1.4*R,1.0*R],[1.9*R,.99*R],[z2,.965*R]],108,{inside:1,mod:teeth||undefined}),MAT.wing,[0,3,.6],ek);
  const row=(g,n,r0,r1,z,ch,a0,a1,{nr=3,sweep=0,bow=0,nc=1}={})=>{for(let i=0;i<n;i++){const t=i/n*2*Math.PI,s=Math.sin(t),q=Math.cos(t);g.grid(nc,nr,(u,v)=>{const rad=mix(r0,r1,v),g_=mix(a0,a1,v),e=(u-.5)*ch*(1+.35*Math.sin(v*Math.PI)*(bow?1:0)),b=bow*ch*(4*u*(1-u))*.12,tx=e*Math.sin(g_)+b*Math.cos(g_),az=e*Math.cos(g_)-b*Math.sin(g_)+sweep*Math.pow(v,2.2);return [s*rad+q*tx,q*rad-s*tx,z+az];});}return g;};
  const drum=(g,z0,z1,q0,q1=q0,seg=40)=>g.lathe([[z0,q0*.25],[z0,q0]],seg).lathe([[z0,q0],[z1,q1]],seg).lathe([[z1,q1],[z1,q1*.25]],seg);
  const rot={rot:1},rotH={rot:-2.2},sw2=nb<24?.16*R:0;
  eng('fan',row(new Geo(),nb,.32*R,.985*R,.12*R,R*Math.min(.62,7.6/nb),.35,1.02,{nr:12,nc:6,bow:1,sweep:sw2}),nb===24||nb===38?MAT.titan:a.id==='757-200'?MAT.titan:MAT.carbon,[0,0,-1.55],rot);
  eng('spinner',new Geo().lathe([[-.42*R,.002],[-.38*R,.07*R],[-.24*R,.17*R],[-.06*R,.27*R],[.05*R,.325*R],[.30*R,.36*R],[.31*R,.1*R]],40),MAT.dark,[0,0,-2.1],rot);
  const sp3=new Geo();sp3.grid(28,1,(u,v)=>{const q=mix(.05,1,u),t=q*7.2,b=q*.26*R,e=v*.018*R;return [Math.sin(t)*(b+e),Math.cos(t)*(b+e),-.42*R+.40*R*Math.pow(q,1.55)-.022*R];});eng('spinner',sp3,MAT.white,[0,0,-2.1],rot);
  const ogv=row(new Geo(),44,rc*1.12,R,.72*R,.22*R,.28,.12,{nr:3,nc:2});ogv.lathe([[.60*R,rc*1.14],[.95*R,rc*1.14]],48);eng('ogv',ogv,MAT.metal,[0,0,-.55]);
  // Compressors and turbines: rotor rows turn, stator rows stay with the casing
  const stages=(id,n,za,zb,h0,h1,t0,t1,nB,mat,ex,ro,dir,own=id)=>{const g=new Geo(),st=new Geo(),dz=(zb-za)/n;for(let i=0;i<n;i++){const f=(i+.25)/n,f2=(i+.75)/n;row(g,Math.round(nB+i*4),mix(h0,h1,f),mix(t0,t1,f)*.985,za+dz*(i+.27),dz*.50,dir*.75,dir*.95,{nr:2});row(st,Math.round(nB+6+i*4),mix(h0,h1,f2)*1.02,mix(t0,t1,f2),za+dz*(i+.76),dz*.38,-dir*.5,-dir*.5,{nr:1});}
    drum(g,za,zb,h0*1.0,h1);eng(own,g,mat,ex,ro);eng(own,st,MAT.grey,ex,{});};
  const zc=[.42*R,.88*R,.98*R,1.55*R,1.60*R,1.86*R,1.90*R,(1.90+.10*s3)*R];zc[7]=(1.90+.09*s3)*R;const zl0=zc[7]+.06*R,zl1=Math.min(2.86*R,zl0+.11*R*Math.max(s4,4.5));
  stages('booster',s1,zc[0],zc[1],rc*.60,rc*.56,rc*.985,rc*.88,46,MAT.steel,[0,0,.05],rot,1);
  stages('hpc',s2,zc[2],zc[3],rc*.36,rc*.47,rc*.70,rc*.55,40,MAT.titan,[0,0,.75],rotH,-1);
  eng('combustor',new Geo().lathe([[zc[4],rc*.50],[zc[4]+.05*R,rc*.64],[zc[5]-.06*R,rc*.66],[zc[5],rc*.60]],48).lathe([[zc[4],rc*.48],[zc[4]+.05*R,rc*.38],[zc[5]-.04*R,rc*.40],[zc[5],rc*.46]],48,{inside:1}),MAT.fire,[0,0,1.35],{...ek,glow:.55,cut:[1,0,0,rc,0,.35,1]});
  const noz=new Geo();for(let i=0;i<20;i++){const t=i/20*2*Math.PI,x=Math.sin(t),y=Math.cos(t);noz.rod([x*rc*.86,y*rc*.86,zc[4]-.05*R],[x*rc*.55,y*rc*.55,zc[4]-.02*R],.012*R,.02*R,8);}eng('combustor',noz,MAT.steel,[0,0,1.35]);
  stages('hpt',s3,zc[6],zc[7],rc*.44,rc*.46,rc*.62,rc*.68,56,MAT.hot,[0,0,1.9],rotH,1);
  stages('lpt',s4,zl0,zl1,rc*.46,rc*.52,rc*.74,rc*1.0,64,MAT.bronze,[0,0,2.5],rot,-1);
  eng('shafts',new Geo().rod([0,0,.25*R],[0,0,zl1-.02*R],.055*R,.055*R,20),MAT.steel,[0,0,.4],rot);eng('shafts',new Geo().lathe([[zc[2]-.03*R,.11*R],[zc[7],.11*R]],24),MAT.titan,[0,0,.4],rotH);
  eng('casing',new Geo().lathe([[zc[0]-.05*R,rc*1.0],[zc[1],rc*.90],[zc[2],rc*.73],[zc[3],rc*.60],[zc[4]-.04*R,rc*.76],[zc[5],rc*.76],[zc[7],rc*.71],[zl0,rc*.77],[zl1,rc*1.03]],56),MAT.steel,[0,-2.2,.9],{...ek,cut:[1,0,0,rc*1.1,0,.25,.8],inner:MAT.grey.slice(0,3)});
  const ze=Math.max(zl1+.10*R,2.9*R);
  eng('corecowl',new Geo().lathe([[.97*R,rc*1.14],[1.3*R,rc*1.26],[1.8*R,rc*1.26],[z2,rc*1.20],[ze,rc*.98]],56),MAT.titan,[0,-3.9,.9],{...ek,inner:MAT.grey.slice(0,3)});
  eng('plug',new Geo().lathe([[zl1+.02*R,rc*.50],[ze-.1*R,rc*.62],[ze+.2*R,rc*.42],[ze+.62*R,rc*.10],[ze+.68*R,.002]],40),MAT.hot,[0,0,3.3]);
  const gb=new Geo(),gs=c.flat?1:0;for(const [t,s] of gs?[[1.9,1],[2.5,.8],[4.4,1]]:[[2.8,1],[3.1,.9],[3.5,1]]){const x=Math.sin(t)*rc*1.03,y=Math.cos(t)*rc*1.03;gb.box(x,y,1.32*R,.15*R*s,.13*R*s,.36*R).rod([x,y,1.05*R],[x,y,1.62*R],.05*R*s);}
  eng('gearbox',gb,MAT.teal,[0,-1.3,.9],{hideSolid:1});
  const main=0,engAt=[];
  a.ex.flatMap(x=>[x,-x]).forEach((X,i)=>{const x=Math.abs(X),W=wingF.p(x),zf=le(x)-w.el*.74+.95*R+(c.flat?.12*R:0),y=W[1]-w.d*(c.flat?.44:.48)-(a.id==='757-200'?.05:0),o=[X,y,zf];engAt.push(o);
    E.forEach(e=>add(e.id,e.geo,e.mat,{...e,at:o,engine:1,views:i===main?'engine':'',gx:[X>0?3.2:-3.2,-3.4,-5]}));
    // Pylon from the nacelle top back to the wing underside
    const g=new Geo(),C=wingF.c(x),zq=le(x),sec=[[zf+.35*R,y+1.14*R,y+1.20*R,.05],[zf+1.1*R,y+1.0*R,y+1.36*R,.20],[zq+.05*C,y+R*.72,wingF.p(x)[1]+.01*C,.24],[zq+.30*C,mix(y+rc,W[1],.45),W[1]-.03*C,.22],[zq+.62*C,W[1]-.07*C,W[1]-.03*C,.04]].sort((p,q)=>p[0]-q[0]);
    g.grid(16,24,(u,v)=>{const f=v*(sec.length-1),j=Math.min(sec.length-2,Math.floor(f)),t=S(0,1,f-j)*.5+(f-j)*.5,q=sec[j].map((s,n)=>mix(s,sec[j+1][n],t)),an=u*2*Math.PI,sx=Math.sin(an),cy=Math.cos(an);return [X+q[3]*Math.sign(sx)*Math.pow(Math.abs(sx),.5),(q[1]+q[2])/2+(q[2]-q[1])/2*Math.sign(cy)*Math.pow(Math.abs(cy),.5),q[0]];},{wrap:true});
    add('pylon',g,MAT.wing,{views:i===main?'engine wing':'',gx:[X>0?3.8:-3.8,-1.3,-2.4],ex:[0,i===main?R*4.4:0,0]});});

  /* ---------- landing gear ---------- */
  const [tr,tw,nr,nw]=c.tyre;
  const leg=(X,Z,top,rows,rad,wd,gap,mv,view,V,mainG)=>{ // one leg: rows of paired wheels
    const ax=gy+rad,y0=top,l=y0-ax,o=(ex,x={})=>({at:[X,0,Z],gear:1,views:view,gx:[0,-3.6,0],ex,move:mv,...x}),pitch=rad*2.32,sg=Math.sign(X)||1,zs=[];for(let i=0;i<rows;i++)zs.push((i-(rows-1)/2)*pitch);
    const ty=new Geo(),hb=new Geo(),br=new Geo(),bg=new Geo();
    for(const z of zs)for(const s of [1,-1]){const x=s*gap,prof=[];for(let i=0;i<=14;i++){const t=i/14*Math.PI,cx=Math.cos(t),sy=Math.sin(t);prof.push([Math.sign(cx)*Math.pow(Math.abs(cx),.55)*wd/2,rad*.60+rad*.40*Math.pow(sy,.5)]);}
      const wh=(g,pr)=>g.grid(40,pr.length-1,(u,v)=>{const [e,q]=pr[Math.round(v*(pr.length-1))],t=u*2*Math.PI;return [x+e,ax+Math.cos(t)*q,z+Math.sin(t)*q];},{wrap:true});
      wh(ty,prof);for(const e of [-.17,0,.17])wh(ty,[[e*wd-.012,rad*1.001],[e*wd,rad*.985],[e*wd+.012,rad*1.001]]);
      wh(hb,[[s*wd*.42,rad*.60],[s*wd*.30,rad*.50],[s*wd*.16,rad*.30],[s*wd*.30,rad*.17],[s*wd*.36,.001]]);wh(hb,[[-s*wd*.42,rad*.60],[-s*wd*.2,rad*.56],[s*wd*.16,rad*.5]]);
      if(mainG)for(let j=0;j<5;j++)wh(br,[[-s*wd*(.02+.10*j),rad*.16],[-s*wd*(.02+.10*j),rad*.50],[-s*wd*(.07+.10*j),rad*.50],[-s*wd*(.07+.10*j),rad*.16]]);}
    for(const z of zs)bg.rod([-gap-wd*.3,ax,z],[gap+wd*.3,ax,z],rad*.13);
    if(rows>1)bg.rod([0,ax,zs[0]],[0,ax,zs[rows-1]],rad*.24,rad*.24,18);
    const d=[0,-.5*rad,0];
    add('tyres',ty,MAT.black,o([0,-1.0*rad,0]));add('wheels',hb,MAT.metal,o([0,-1.0*rad,0]));if(mainG)add('brakes',br,MAT.carbon,o([0,0,rows>1?0:0],{ex:[0,rad*.2,0]}));add(rows>1?'bogie':'axle',bg,MAT.steel,o([0,0,0]));
    const rO=rad*(mainG?.30:.22),yl=ax+l*.42;
    add('strut',new Geo().rod([0,yl,0],[0,y0,0],rO,rO*1.05,24).rod([0,y0-rO,-rO*3.2],[0,y0-rO,rO*3.2],rO*.62,rO*.62,18).rod([0,yl,0],[0,yl+rO*.5,0],rO*1.15,rO*1.15,24),MAT.grey,o([0,1.7*rad,0]));
    add('piston',new Geo().rod([0,ax,0],[0,yl+l*.10,0],rO*.70,rO*.70,24),[.88,.90,.92,1,.10],o([0,.55*rad,0]));
    const lk=new Geo(),zk=rO*1.3,zm=rO*3.0,ym=(yl+ax+rad*.3)/2;for(const s of [1,-1]){lk.rod([s*rO*.4,yl+rO*.3,zk],[s*rO*.18,ym,zm],rO*.16).rod([s*rO*.18,ym,zm],[s*rO*.4,ax+rad*.34,zk*.8],rO*.16);}add('links',lk,MAT.steel,o([0,.55*rad,1.4*rad]));
    const bc=new Geo();if(mainG)bc.rod([-sg*rO,ax+l*.52,0],[-sg*l*.52,y0-.1,0],rO*.30).rod([-sg*rO*.5,y0-l*.12,rO],[-sg*l*.44,y0+rad*.1,rO*1.2],rO*.36,rO*.36);else bc.rod([0,ax+l*.55,-rO],[0,y0-.05,-l*.55],rO*.34).rod([-rO*2,y0-l*.2,rO],[rO*2,y0-l*.2,rO],rO*.4);
    add('brace',bc,MAT.steel,o([-sg*(mainG?1.8:0)*rad,1.0*rad,mainG?0:-1.4*rad]));
    const dg=new Geo();if(mainG&&!V)dg.box(sg*(rO*1.9),y0-l*.27,0,.05,l*.50,rad*1.9);else if(!mainG)for(const s of [1,-1])dg.box(s*rad*1.25,y0-l*.13-rad*.35,-rad*.9,.04,rad*1.25,rad*3.2);else dg.box(0,y0-l*.2,-rO*2.2,rad*1.6,l*.34,.05);
    add('geardoor',dg,MAT.wing,o([sg*(mainG?1.7:0)*rad,.8*rad,0]));
  };
  const X=c.tr/2,top=wingF.p(X)[1]-.1,sw90=(x,y,z)=>t=>M4.spin([0,y,0],[0,0,1],-x*95*D*(1-t.gear)),gap=tw*(c.bog===1?.86:1.06);
  for(const m of [1,-1])leg(m*X,mz,top,c.bog,tr,tw,gap,sw90(m,top),m>0?'gear':'',false,true);
  if(a.upper)for(const m of [1,-1])leg(m*1.95,mz+3.1,-r*.52,2,tr,tw,gap,t=>M4.spin([0,-r*.52,0],[1,0,0],88*D*(1-t.gear)),'',true,true);
  leg(0,nz,-r*k*.55,1,nr,nw,nw*.80,t=>M4.spin([0,-r*k*.55,0],[1,0,0],92*D*(1-t.gear)),'nosegear',true,false);
  if(c.rat){const g=new Geo(),o=[r*.62,-r*k*.98,zb1-.02*L],h=.95;g.rod([0,.7,0],[0,-h,0],.05).rod([0,-h,-.25],[0,-h,.3],.13,.09,18);for(const s of [1,-1])g.grid(2,6,(u,v)=>{const e=(u-.5)*.17,t=mix(.9,.25,v);return [e*Math.cos(t),-h+s*mix(.1,.62,v),-.2+e*Math.sin(t)];});
    add('rat',g,MAT.steel,{at:o,views:'body',ratOnly:1,ex:[0,-1.4,0],gx:[0,-2,0]});}

  return {a,c,nodes,groundY:gy,nose:nz,main:mz};
}
if(typeof module!=='undefined')module.exports={M3};
