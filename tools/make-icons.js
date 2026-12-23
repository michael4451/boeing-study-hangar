// Draws the PNG icons from the 787-9 outline. Run: node tools/make-icons.js
const fs=require('fs'),z=require('zlib'),{AIRCRAFT}=require('../js/data.js'),{planform}=require('../js/plan.js');
const a=AIRCRAFT[0],p=planform(a),polys=[...p.engines.map(q=>[q,[133,151,166]]),...p.tails.map(q=>[q,[217,225,232]]),...p.wings.map(q=>[q,[217,225,232]]),[p.body,[255,255,255]],[p.fin,[214,58,20]]];
const inside=(q,x,y)=>{let r=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const[A,B]=q[i],[C,D]=q[j];if(B>y!==D>y&&x<(C-A)*(y-B)/(D-B)+A)r=!r;}return r;};
const crc=b=>{let c=~0;for(const v of b){c^=v;for(let k=0;k<8;k++)c=c>>>1^(c&1?0xEDB88320:0);}return ~c>>>0;};
const chunk=(t,d)=>{const b=Buffer.concat([Buffer.from(t),d]),l=Buffer.alloc(4),c=Buffer.alloc(4);l.writeUInt32BE(d.length);c.writeUInt32BE(crc(b));return Buffer.concat([l,b,c]);};
for(const n of [180,192,512]){const raw=Buffer.alloc(n*(n*3+1)),s=94/n,co=Math.cos(.7),si=Math.sin(.7);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const sum=[0,0,0];for(const u of [.17,.5,.83])for(const v of [.17,.5,.83]){const X=(x+u)*s-47,Y=(y+v)*s-47,mx=X*co+Y*si,my=-X*si+Y*co+32;let c=[15+45*y/n,76+60*y/n,134+60*y/n];for(const [q,k] of polys)if(inside(q,mx,my))c=k;c.forEach((w,i)=>sum[i]+=w);}
    sum.forEach((w,i)=>raw[y*(n*3+1)+1+x*3+i]=w/9);}
  const h=Buffer.alloc(13);h.writeUInt32BE(n,0);h.writeUInt32BE(n,4);h[8]=8;h[9]=2;
  fs.writeFileSync(__dirname+`/../icons/icon-${n}.png`,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',h),chunk('IDAT',z.deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]));}
