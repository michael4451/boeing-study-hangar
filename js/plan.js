/* Builds top-view outlines in metres (nose at y=0) from real length, span, wing area and sweep. */
function planform(a){
  const T=d=>Math.tan(d*Math.PI/180), r=a.w/2, L=a.len, s=a.span/2, t=T(a.sweep+2.5);
  const body=[], ln=a.w*1.55, lt=a.w*3.1, N=26, half=[];
  for(let i=0;i<=N;i++){const q=i/N, y=ln*q*q; half.push([r*Math.pow(1-Math.pow(1-y/ln,2),.62),y]);}
  for(let i=0;i<=N;i++){const q=i/N; half.push([r*(1-.93*Math.pow(q,1.9)),L-lt+lt*q]);}
  half.forEach(p=>body.push(p)); [...half].reverse().forEach(p=>body.push([-p[0],p[1]]));
  // Wing: straight outer panel plus an inboard extension, sized so the full area (carried through the body) matches S
  const raked=a.tip==='raked', yk=.36*s, se=raked?.91*s:s, tau=raked?.36:.3;
  const area=ck=>{const cr=ck+yk*t*.86, ct=tau*ck; let A=(cr+ck)*yk+(ck+ct)*(se-yk); if(raked)A+=ct*(s-se)*1.12; return A;};
  let lo=.5,hi=30; for(let i=0;i<50;i++){const m=(lo+hi)/2; area(m)>a.S?hi=m:lo=m;}
  const ck=lo, ct=tau*ck, cr=ck+yk*t*.86, y0=a.wy*L-r*t, le=x=>y0+x*t;
  const right=[[0,y0],[se,le(se)]];
  if(raked) right.push([s,le(se)+(s-se)*T(a.sweep+24)],[s,le(se)+(s-se)*T(a.sweep+24)+ct*.12]);
  right.push([se,le(se)+ct],[yk,le(yk)+ck],[0,y0+cr]);
  const mir=p=>p.map(([x,y])=>[-x,y]);
  const ch=a.ht*.31, th=T(a.sweep+5), hy=L*.985-(a.ht/2*th+ch*.35);
  const tail=[[0,hy],[a.ht/2,hy+a.ht/2*th],[a.ht/2,hy+a.ht/2*th+ch*.35],[0,hy+ch*1.12]];
  const d=a.fan*.0254*1.22, el=d*1.6;
  const engines=a.ex.flatMap(x=>[x,-x].map(X=>{const f=le(x)-el*.74; return [[X-d*.42,f],[X+d*.42,f],[X+d*.5,f+el*.25],[X+d*.42,f+el*.8],[X+d*.27,f+el],[X-d*.27,f+el],[X-d*.42,f+el*.8],[X-d*.5,f+el*.25]];}));
  const e=a.ex[a.ex.length-1];
  return {body,wings:[right,mir(right)],tails:[tail,mir(tail)],engines,fin:[[0,hy-a.w*.45],[.22,hy+ch*.5],[0,L*.985],[-.22,hy+ch*.5]],
    winglet:a.tip==='winglet'?[s,le(s),ct]:null, foldX:a.fold?a.fold/2:null, foldY:a.fold?[le(a.fold/2)-.6,le(a.fold/2)+ct*1.35]:null, area:area(ck),g:{s,se,yk,ck,ct,cr,y0,t,le,ch,th,hy,d,el},
    at:{nose:[0,a.w*.55],body:[0,L*.72],wing:[-s*.55,le(s*.55)+ck*.32],tip:[-s*.965,le(s*.965)+ct*.4],engine:[e,le(e)-el*.4],tail:[a.ht*.3,hy+a.ht*.3*th+ch*.32]}};
}
const pts=p=>p.map(q=>q.map(v=>v.toFixed(2)).join(',')).join(' ');
/* Inner SVG markup for an aircraft; the caller supplies the viewBox. */
function planeMarkup(a,cls=''){
  const p=planform(a), P=(q,c)=>`<polygon class="${c}" points="${pts(q)}"/>`;
  return `<g class="plane ${cls}">${p.engines.map(e=>P(e,'pe')).join('')}${p.tails.map(e=>P(e,'pt')).join('')}${P(p.wings[0],'pw')}${P(p.wings[1],'pw pw2')}${p.winglet?[1,-1].map(k=>`<line class="pl" x1="${k*p.winglet[0]}" x2="${k*p.winglet[0]}" y1="${p.winglet[1]+.2}" y2="${p.winglet[1]+p.winglet[2]+.5}"/>`).join(''):''}${p.foldX?[1,-1].map(k=>`<line class="pf" x1="${k*p.foldX}" x2="${k*p.foldX}" y1="${p.foldY[0]}" y2="${p.foldY[1]}"/>`).join(''):''}${P(p.body,'pb')}${P(p.fin,'pn')}</g>`;
}
if (typeof module!=='undefined') module.exports={planform,planeMarkup};
