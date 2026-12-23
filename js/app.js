/* Routing, pages, practice and saved progress. */
const KEY='boeing-hangar-v1';
const store=(()=>{const d={units:'metric',read:{},cards:{},best:{},answered:0,correct:0};try{return Object.assign(d,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch{return d;}})();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(store));}catch{/* private mode: progress lasts for this visit */}};
const us=()=>store.units==='us', n0=x=>Math.round(x).toLocaleString('en');
const fmt={
  len:m=>us()?(m/.3048).toFixed(0)+' ft':m.toFixed(1)+' m', area:m=>us()?n0(m*10.7639)+' ft²':n0(m)+' m²',
  vol:l=>us()?n0(l/3.78541)+' US gal':n0(l)+' L',
  dist:n=>us()?n0(n)+' nmi':n0(n*1.852)+' km', thrust:f=>us()?n0(f)+' lbf':n0(f*.00444822)+' kN', fan:i=>us()?i.toFixed(0)+' in':(i*.0254).toFixed(2)+' m',
  load:v=>us()?n0(v*.204816)+' lb/ft²':n0(v)+' kg/m²', alt:f=>us()?n0(f)+' ft':n0(f*.3048)+' m'};
fmt.mass=k=>us()?n0(Math.round(k*2.20462/100)*100)+' lb':(k/1000).toFixed(1)+' t';
// Variant tables hold "56.7 m" and "7,305 nmi" strings; convert them for display
const conv=s=>{let m=/^([\d.]+) m$/.exec(s);if(m)return fmt.len(+m[1]);m=/^([\d,]+) nmi$/.exec(s);return m?fmt.dist(+m[1].replace(',','')):s;};
const main=$('main'), byId=id=>AIRCRAFT.find(a=>a.id===id);
const METRICS=[['Length',a=>a.len,fmt.len],['Wingspan',a=>a.span,fmt.len],['Wing area',a=>a.S,fmt.area],['Aspect ratio',a=>a.span**2/a.S,v=>v.toFixed(1)],['Wing sweep',a=>a.sweep,v=>v+'°'],
 ['Maximum take-off weight',a=>a.mtow,fmt.mass],['Operating empty weight',a=>a.oew,fmt.mass],['Fuel capacity',a=>a.fuel,fmt.vol],['Wing loading',a=>a.mtow/a.S,fmt.load],['Thrust-to-weight ratio',a=>a.n*a.thrust*4.44822/(a.mtow*G),v=>v.toFixed(2)],
 ['Typical seats',a=>a.seats,v=>v],['Range',a=>a.range,fmt.dist],['Cruise Mach number',a=>a.mach,v=>v.toFixed(3).replace(/0$/,'')],['Service ceiling',a=>a.ceil,fmt.alt],
 ['Thrust per engine',a=>a.thrust,fmt.thrust],['Fan diameter',a=>a.fan,fmt.fan],['Bypass ratio',a=>a.bpr,v=>v+' : 1'],['Overall pressure ratio',a=>a.opr,v=>v+' : 1']];
const PARTS={nose:'Nose and flight deck',body:'Fuselage',wing:'Wing',tip:'Wing tip',engine:'Engines',tail:'Tail'};

function home(){
  const hero=byId('787-9'), sorted=[...AIRCRAFT].sort((a,b)=>b.len-a.len), done=LESSONS.filter(l=>store.read[l.id]).length, due=deck().filter(isDue).length;
  main.innerHTML=`<section class="hero"><svg class="sky" viewBox="0 0 1200 560" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
    <g class="cl c-far"><path d="M-40 470q60-70 150-38q50-72 150-30q80-50 140 14q90-28 130 40q70 10 60 40H-40z"/><path d="M640 130q40-46 100-22q44-44 104-12q70-24 96 24q50 4 44 26H640z"/></g>
    <g class="cl"><path d="M520 590q30-96 140-74q60-92 190-50q90-74 190 2q100-34 150 48q60 10 70 90H520z"/><path d="M-60 600q40-70 130-50q60-60 150-16q80-10 100 76z"/></g>
    <g class="shade" transform="translate(905 350) rotate(-62) scale(8.6) translate(0 -31)">${planeMarkup(hero)}</g><g transform="translate(850 262) rotate(-62) scale(8.6) translate(0 -31)">${planeMarkup(hero)}</g></svg>
    <div class="wrap"><h1>Learn how Boeing airliners work</h1><p>Eight aircraft drawn from their real dimensions, twelve lessons on the science behind them, and practice that remembers what you know.</p>
    <div class="acts"><a class="btn" href="#/aircraft/787-9">Start with the 787</a><a class="btn alt" href="#/model/787-9">Explore it in 3D</a><a class="btn alt" href="#/science/lift">First lesson</a></div></div></section>
  <section class="wrap"><div class="prog"><a href="#/science"><b>${done} of ${LESSONS.length}</b> lessons finished</a><a href="#/practice"><b>${due}</b> flashcards due</a><a href="#/practice"><b>${store.answered?Math.round(store.correct/store.answered*100)+'%':'No'}</b> ${store.answered?'of quiz answers right':'quizzes taken yet'}</a></div>
  <h2>Choose an aircraft</h2><p>All drawn to the same scale.</p><div class="fleet">${sorted.map(a=>`<a href="#/aircraft/${a.id}"><svg viewBox="-36 0 72 78" aria-hidden="true">${planeMarkup(a)}</svg><b>${a.name}</b><span>${a.role}</span><span>${fmt.len(a.len)} long, ${a.seats} seats</span></a>`).join('')}</div></section>`;
}

function section(a){ // simplified fuselage cross-section with seats and a standing person
  const r=a.w/2, groups=a.abreast.split('-').map(Number), n=groups.reduce((x,y)=>x+y), fl=r*.3, wall=.17, half=Math.sqrt((r-wall)**2-.3**2)-.02;
  const aisles=groups.length-1, sw=(2*half-aisles*.5)/n; let x=-half, seats='', man=0;
  groups.forEach((g,i)=>{for(let k=0;k<g;k++){seats+=`<rect class="seat" x="${x+.03}" y="${fl-1.1}" width="${sw-.06}" height=".78" rx=".1"/><path class="leg" d="M${x+sw/2} ${fl-.34}V${fl}"/>`;x+=sw;}if(i<aisles){if(!man)man=x+.25;x+=.5;}});
  const top=a.upper?r+1.75:r, up=a.upper?`<path class="hull" d="M${-r*.86} ${-r*.5} C${-r*.84} ${-top-.35},${r*.84} ${-top-.35},${r*.86} ${-r*.5}"/><path class="floor" d="M${-r*.74} ${-r*.62}H${r*.74}"/>`:'';
  return `<svg viewBox="${-3.7} ${-top-.3} 7.4 ${top+r+.6}" class="xs" role="img" aria-label="Fuselage cross-section, seats ${a.abreast}">${up}<circle class="hull" r="${r}"/><path class="floor" d="M${-Math.sqrt(r*r-fl*fl)} ${fl}H${Math.sqrt(r*r-fl*fl)}"/>${seats}<g class="man"><circle cx="${man}" cy="${fl-1.62}" r=".13"/><path d="M${man} ${fl-1.42}V${fl-.8}L${man-.09} ${fl}M${man} ${fl-.8}L${man+.09} ${fl}M${man-.17} ${fl-.85}L${man} ${fl-1.36}L${man+.17} ${fl-.85}"/></g></svg>`;
}

function aircraft(id){
  const a=byId(id); if(!a) return missing();
  const p=planform(a), keys=Object.keys(PARTS), pad=5, vb=`${-a.span/2-pad} ${-pad} ${a.span+pad*2} ${a.len+pad*2+3}`, R=a.span*.036;
  const rel={'787':['materials','electric','pressure'],'777':['controls','turbofan','etops'],'777X':['drag','turbofan','materials'],'737 NG':['highlift','lift','turbofan'],'737 MAX':['stability','turbofan','controls'],'747':['mach','controls','range'],'757':['lift','highlift','range'],'767':['etops','range','controls']}[a.family];
  main.innerHTML=`<section class="acft"><div class="wrap two"><div class="draw"><svg viewBox="${vb}" role="group" aria-label="${a.name} from above. Select a numbered part.">${planeMarkup(a)}
    ${keys.map((k,i)=>`<g class="hot" role="button" tabindex="0" data-part="${k}" aria-label="${PARTS[k]}" transform="translate(${p.at[k].map(v=>v.toFixed(2)).join(' ')})"><circle r="${R*1.5}" class="hit"/><circle r="${R}"/><text y="${R*.38}" font-size="${R*1.1}">${i+1}</text></g>`).join('')}
    <g class="dim" font-size="${a.span*.036}"><path d="M${-a.span/2} ${a.len+4}H${a.span/2}M${-a.span/2} ${a.len+3}v2M${a.span/2} ${a.len+3}v2"/><text x="0" y="${a.len+7}">Span ${fmt.len(a.span)}${a.fold?', '+fmt.len(a.fold)+' folded':''}</text></g></svg></div>
   <div class="info"><h1>${a.name}</h1><p>${a.intro}</p><div class="part" id="part" aria-live="polite"></div>
   <div class="chips">${keys.map((k,i)=>`<button type="button" data-part="${k}">${i+1} ${PARTS[k]}</button>`).join('')}</div><div class="acts"><a class="btn" href="#/model/${a.id}">Open the 3D model</a></div></div></div></section>
  <section class="wrap"><dl class="keys">${[['Range',fmt.dist(a.range)],['Take-off weight',fmt.mass(a.mtow)],['Typical seats',a.seats],['Cruise','Mach '+a.mach]].map(([k,v])=>`<div><dd>${v}</dd><dt>${k}</dt></div>`).join('')}</dl>
  <div class="cols"><div><h2>Specifications</h2><table><tbody><tr><th scope="row">Role</th><td>${a.role}</td></tr><tr><th scope="row">Status</th><td>${a.status}</td></tr><tr><th scope="row">History</th><td>${a.first}. Service: ${a.service}</td></tr><tr><th scope="row">Built</th><td>${a.built}</td></tr><tr><th scope="row">Engines</th><td>${a.n} × ${a.engine}</td></tr>${METRICS.filter(m=>!['Typical seats','Range','Maximum take-off weight','Cruise Mach number'].includes(m[0])).map(([k,f,g])=>`<tr><th scope="row">${k}</th><td>${g(f(a))}</td></tr>`).join('')}</tbody></table><p class="note">Engine figures are for the ${a.eng}.</p></div>
  <div><h2>Inside the cabin</h2>${section(a)}<p class="note">Typical economy layout ${a.abreast}, cabin width to scale, with a person 1.75 m tall. ${a.upper?'The upper deck covers only the front of the aircraft. ':''}Simplified shape.</p></div></div>
  <h2>How its systems work</h2><dl class="sys">${a.systems.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
  <h2>Variants</h2><div class="scroll"><table class="var"><thead><tr><th>Model</th><th>Length</th><th>Seats</th><th>Range</th><th>Notes</th></tr></thead><tbody>${a.variants.map(v=>`<tr>${v.map((c,i)=>i?`<td>${conv(c)}</td>`:`<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>
  <h2>Engineering case studies</h2><div class="cases">${a.cases.map(([k,v])=>`<article><h3>${k}</h3><p>${v}</p></article>`).join('')}</div>
  <h2>Keep going</h2><div class="acts"><a class="btn" href="#/quiz/${a.id}">Quiz me on the ${a.name}</a><a class="btn alt" href="#/compare/${a.id}/${a.id==='787-9'?'777-300ER':'787-9'}">Compare it</a>${rel.map(r=>`<a class="btn alt" href="#/science/${r}">${LESSONS.find(l=>l.id===r).title}</a>`).join('')}</div></section>`;
  const pick=k=>{$('part').innerHTML=`<h2>${PARTS[k]}</h2><p>${a.parts[k]}</p><p><a href="#/model/${a.id}/${{nose:'deck',tip:'wing'}[k]||k}${k==='tip'?'/tip':''}">Examine it in 3D</a></p>`;main.querySelectorAll('[data-part]').forEach(e=>{const on=e.dataset.part===k;e.classList.toggle('on',on);e.setAttribute('aria-pressed',on);});};
  main.querySelectorAll('[data-part]').forEach(e=>{e.addEventListener('click',()=>pick(e.dataset.part));if(e.tagName==='g')e.addEventListener('keydown',v=>{if(v.key==='Enter'||v.key===' '){v.preventDefault();pick(e.dataset.part);}});});
  pick('wing');
}

function science(){
  const groups=[...new Set(LESSONS.map(l=>l.group))];
  main.innerHTML=`<section class="band"><div class="wrap"><h1>The science of flight</h1><p>Twelve short lessons. Nine have something to move, test or compare.</p></div></section><section class="wrap">${groups.map(g=>`<h2>${g}</h2><ul class="less">${LESSONS.filter(l=>l.group===g).map(l=>`<li><a href="#/science/${l.id}"><b>${l.title}</b><span>${l.key}</span><em>${store.read[l.id]?'Finished':l.lab?'Interactive':'Reading'}</em></a></li>`).join('')}</ul>`).join('')}</section>`;
}
function lesson(id){
  const i=LESSONS.findIndex(l=>l.id===id), l=LESSONS[i]; if(!l) return missing(); const nx=LESSONS[i+1], lab=l.lab&&LABS[l.lab];
  main.innerHTML=`<section class="band"><div class="wrap"><p><a href="#/science">Science</a> / ${l.group}</p><h1>${l.title}</h1><p>${l.key}</p></div></section><div class="wrap">${lab?lab.html():''}<article class="prose">${l.body}</article>
  <h2>Check yourself</h2><div id="chk"></div><div class="acts"><button type="button" class="btn" id="fin"></button>${nx?`<a class="btn alt" href="#/science/${nx.id}">Next: ${nx.title}</a>`:'<a class="btn alt" href="#/practice">Go to practice</a>'}</div></div>`;
  const b=$('fin'), t=()=>{b.textContent=store.read[id]?'Finished. Mark as unread':'Mark as finished';}; t(); b.onclick=()=>{store.read[id]?delete store.read[id]:store.read[id]=1;save();t();};
  if(lab){lab.init&&lab.init();lab.run();const s=main.querySelector('.lab');s.addEventListener('input',lab.run);s.addEventListener('change',lab.run);s.addEventListener('click',e=>{const c=e.target.closest('[data-set]');if(c){$(c.dataset.set).value=c.dataset.v;lab.run();}});}
  $('chk').innerHTML='';l.q.forEach(q=>$('chk').append(question(toQ(q))));
}

const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const toQ=q=>({q:q[0],a:q[1],o:shuffle(q.slice(1,5)),why:q[5]});
function specQs(list){ // questions generated from the specification data
  const out=[], pickM=['Wingspan','Maximum take-off weight','Range','Length','Fan diameter','Wing sweep'];
  for(const a of list) for(const m of pickM){const [k,f,g]=METRICS.find(x=>x[0]===m), ans=String(g(f(a)));
    const near=new Set(AIRCRAFT.map(b=>[Math.abs(f(b)-f(a))/f(a),String(g(f(b)))]).filter(([d,s])=>d>.03&&s!==ans).sort((x,y)=>x[0]-y[0]).map(x=>x[1]));
    if(near.size>=3) out.push({q:`${a.name}: what is its ${k==='Range'?'published range':k.toLowerCase()}?`,a:ans,o:shuffle([ans,...[...near].slice(0,3)]),why:`The ${a.name}’s ${k.toLowerCase()} is ${ans}.`});}
  if(list.length>3) for(const [m,w] of [['Maximum take-off weight','is heaviest at take-off'],['Range','has the longest range'],['Fan diameter','has the largest engine fan'],['Wingspan','has the widest wingspan'],['Wing sweep','has the most swept wing']]) for(let i=0;i<2;i++){
    const f=METRICS.find(x=>x[0]===m), s=shuffle(list).slice(0,4).sort((x,y)=>f[1](y)-f[1](x)); if(f[1](s[0])/f[1](s[1])<1.01) continue;
    out.push({q:`Which of these ${w}?`,a:s[0].name,o:shuffle(s.map(x=>x.name)),why:s.map(x=>`${x.name}: ${f[2](f[1](x))}`).join('. ')+'.'});}
  return out;
}
const factQs=list=>list.flatMap(a=>a.facts.map(([q,ans])=>({q,a:ans,fact:a}))).map(x=>{ // distractors: names stay with names, sentences with sentences
  const bank=FACT_WRONG[x.q]; return bank?{q:x.q,a:x.a,o:shuffle([x.a,...bank]),why:`From the ${x.fact.name} page.`}:null;}).filter(Boolean);
const FACT_WRONG={
 'What share of the 787 airframe is composite by weight?':['About 12%','About 25%','About 90%'],'What is the 787’s maximum cabin altitude?':['2,000 ft','8,000 ft','10,000 ft'],
 'What does “bleedless” mean on the 787?':['Its fuel tanks cannot leak','It has no hydraulic system','Its engines have no compressor'],'At what pressure do the 787’s hydraulics run?':['1,500 psi','3,000 psi','10,000 psi'],
 'Which was the first Boeing airliner with fly-by-wire controls?':['757','767','787'],'How many wheels are on each 777 main landing gear bogie?':['Two','Four','Eight'],'What caused the double thrust loss on British Airways 38?':['A bird strike on both engines','Empty fuel tanks','A software fault in the autopilot'],
 'Why does the 777-9 have folding wingtips?':['To reduce drag in cruise','To make landing shorter','To protect the tips from lightning'],'What is the 777-9’s wing made of?':['Aluminium alloy','Titanium','Steel'],'Which engine powers the 777X?':['GE90-115B','GEnx-1B','Trent 1000'],
 'Why does the 737’s engine nacelle have a flattened bottom?':['To make extra lift','To reduce cabin noise','To hold more fuel'],'What is manual reversion on a 737?':['Landing without flaps','Starting an engine by hand','Switching to paper charts'],'Which engine powers the 737-800?':['LEAP-1B','GEnx-2B','PW2000'],
 'What does MCAS stand for?':['Main Control Actuation System','Mach Compensation and Autopilot System','Manual Column Assist System'],'What was the critical flaw in the original MCAS inputs?':['It used cabin pressure','It needed the pilot’s password','It averaged too many sensors'],'Which engine powers the 737 MAX?':['CFM56-7B','GE9X','CF6-80C2'],
 'How many main landing gear wheels does a 747 have?':['8','12','20'],'What is the 747’s wing sweep?':['25°','31.6°','45°'],'Why do modern jets add nitrogen-enriched air to fuel tanks?':['To make fuel burn hotter','To cool the cabin','To keep the tanks light'],
 'Which aircraft shares a pilot type rating with the 757?':['737','747','777'],'What misled the crew of Aeroperú 603?':['A jammed rudder','A false fire warning','Wrong radio frequencies'],'Why does the 757 perform well from short runways?':['It has six engines','It carries no cargo','It has a folding wing'],
 'What unit error caused the Gimli Glider?':['Feet were used as metres','Knots were used as km/h','Celsius was used as Fahrenheit'],'What cabin layout does the 767 use in economy?':['3-3','3-3-3','3-4-3'],'Which aircraft received the first 120-minute ETOPS approval?':['777','787','747']};

function question(x,done){
  const d=document.createElement('fieldset'); d.className='q';
  d.innerHTML=`<legend>${x.q}</legend>${x.o.map(o=>`<button type="button">${o}</button>`).join('')}<p class="why" role="status"></p>`;
  const bs=[...d.querySelectorAll('button')];
  bs.forEach((b,i)=>b.onclick=()=>{const ok=x.o[i]===x.a;bs.forEach((c,j)=>{c.disabled=true;if(x.o[j]===x.a)c.className='right';});if(!ok)b.className='wrong';
    d.querySelector('.why').textContent=(ok?'Correct. ':'Not quite. The answer is: '+x.a+'. ')+(x.why||'');store.answered++;if(ok)store.correct++;save();done&&done(ok);});
  return d;
}
function quiz(id){
  const a=byId(id), sci=id==='science', all=id==='all'; if(!a&&!sci&&!all) return missing();
  const L=LESSONS.flatMap(l=>l.q.map(toQ)), set=(a?[...factQs([a]),...shuffle(specQs([a])).slice(0,5)]:sci?shuffle(L).slice(0,10):[...shuffle(L).slice(0,4),...shuffle(specQs(AIRCRAFT)).slice(0,3),...shuffle(factQs(AIRCRAFT)).slice(0,3)]), qs=shuffle(set);
  const name=a?a.name:sci?'Science of flight':'Mixed'; let i=0, right=0;
  const show=()=>{
    if(i===qs.length){const pc=Math.round(right/qs.length*100);store.best[id]=Math.max(store.best[id]||0,pc);save();
      main.innerHTML=`<section class="wrap quiz"><h1>${right} of ${qs.length} right</h1><p>${pc===100?'A clean sheet.':pc>=70?'Solid. Read back over the ones you missed.':'Review the material, then try again.'} Your best score here is ${store.best[id]}%.</p><div class="acts"><button type="button" class="btn" id="again">Try again</button><a class="btn alt" href="${a?'#/aircraft/'+id:'#/science'}">Review</a><a class="btn alt" href="#/practice">All practice</a></div></section>`;$('again').onclick=()=>quiz(id);return;}
    main.innerHTML=`<section class="wrap quiz"><h1>${name} quiz</h1><p>Question ${i+1} of ${qs.length}</p><progress max="${qs.length}" value="${i}" aria-label="Quiz progress"></progress><div id="qq"></div><div class="acts"><button type="button" class="btn" id="nx" hidden>${i===qs.length-1?'See result':'Next question'}</button></div></section>`;
    $('qq').append(question(qs[i],ok=>{if(ok)right++;$('nx').hidden=false;$('nx').focus();})); $('nx').onclick=()=>{i++;show();};
  }; show();
}

/* Flashcards use five boxes. A correct card moves up a box and comes back later; a missed one returns to box 0. */
const GAP=[0,1,3,7,16,35], DAY=864e5;
const deck=()=>[...AIRCRAFT.flatMap(a=>a.facts.map(([q,x])=>({id:'f:'+a.id+':'+q,q,a:x,set:a.name}))),...GLOSSARY.map(([t,d])=>({id:'g:'+t,q:t,a:d,set:'Glossary'})),...LESSONS.map(l=>({id:'l:'+l.id,q:l.title+': what is the main idea?',a:l.key,set:'Science'}))];
const isDue=c=>{const s=store.cards[c.id];return !s||s.due<=Date.now();};
function cards(){
  let q=shuffle(deck().filter(isDue)).sort((a,b)=>(store.cards[b.id]?1:0)-(store.cards[a.id]?1:0)).slice(0,15); const total=q.length; let known=0;
  const show=()=>{ if(!q.length){main.innerHTML=`<section class="wrap quiz"><h1>${total?'Session finished':'Nothing due right now'}</h1><p>${total?`You went through ${total} cards. Cards you knew will come back after a longer gap.`:'Cards return on a schedule. Come back tomorrow, or take a quiz.'}</p><div class="acts">${deck().some(isDue)?'<button type="button" class="btn" id="more">15 more cards</button>':''}<a class="btn alt" href="#/practice">All practice</a></div></section>`;if($('more'))$('more').onclick=cards;return;}
    const c=q[0]; main.innerHTML=`<section class="wrap quiz"><h1>Flashcards</h1><p>${known} of ${total} known</p><progress max="${total}" value="${known}" aria-label="Session progress"></progress><div class="card"><span>${c.set}</span><h2>${c.q}</h2><p id="ans" hidden>${c.a}</p></div><div class="acts" id="ca"><button type="button" class="btn" id="flip">Show answer</button></div></section>`;
    $('flip').onclick=()=>{$('ans').hidden=false;$('ca').innerHTML='<button type="button" class="btn alt" id="no">Didn’t know it</button><button type="button" class="btn" id="ok">Knew it</button>';
      $('ok').onclick=()=>{const b=Math.min(5,((store.cards[c.id]||{}).box||0)+1);store.cards[c.id]={box:b,due:Date.now()+GAP[b]*DAY};save();known++;q.shift();show();};
      $('no').onclick=()=>{store.cards[c.id]={box:0,due:Date.now()};save();q.push(q.shift());show();};$('ok').focus();};};
  show();
}
function practice(){
  const best=id=>store.best[id]!=null?`Best ${store.best[id]}%`:'Not tried yet', d=deck(), known=d.filter(c=>(store.cards[c.id]||{}).box>=3).length;
  main.innerHTML=`<section class="band"><div class="wrap"><h1>Practice</h1><p>Testing yourself fixes facts in memory better than rereading. Progress is saved on this device only.</p></div></section><section class="wrap"><div class="cols"><div><h2>Flashcards</h2><p>${d.filter(isDue).length} of ${d.length} cards are due, and ${known} are well learned. Cards you know come back after 1, 3, 7, 16 and then 35 days.</p><div class="acts"><a class="btn" href="#/cards">Study 15 cards</a></div></div>
  <div><h2>General quizzes</h2><ul class="less"><li><a href="#/quiz/all"><b>Mixed quiz</b><span>Ten questions from everything</span><em>${best('all')}</em></a></li><li><a href="#/quiz/science"><b>Science of flight</b><span>Ten questions from the lessons</span><em>${best('science')}</em></a></li></ul></div></div>
  <h2>Aircraft quizzes</h2><ul class="less">${AIRCRAFT.map(a=>`<li><a href="#/quiz/${a.id}"><b>${a.name}</b><span>${a.role}</span><em>${best(a.id)}</em></a></li>`).join('')}</ul><div class="acts"><button type="button" class="btn alt" id="reset">Clear my progress</button></div></section>`;
  $('reset').onclick=()=>{if(confirm('Clear all finished lessons, quiz scores and flashcard progress on this device?')){store.read={};store.cards={};store.best={};store.answered=store.correct=0;save();practice();}};
}

function compare(x,y){
  const a=byId(x)||byId('787-9'), b=byId(y)||byId('777-300ER'), W=Math.max(a.span,b.span)+4, H=Math.max(a.len,b.len)+4, opt=v=>AIRCRAFT.map(c=>`<option value="${c.id}"${c===v?' selected':''}>${c.name}</option>`).join('');
  main.innerHTML=`<section class="acft"><div class="wrap two"><div class="draw"><svg viewBox="${-W/2} -2 ${W} ${H}" role="img" aria-label="${a.name} and ${b.name} drawn over each other at the same scale">${planeMarkup(b,'gb')}${planeMarkup(a,'ga')}</svg></div><div class="info"><h1>Compare two aircraft</h1><p>Same scale, noses lined up. Look at how the span, sweep and engine size differ.</p><label class="sl ka" for="ca1"><span>First, in solid white</span><select id="ca1">${opt(a)}</select></label><label class="sl kb" for="cb1"><span>Second, in orange outline</span><select id="cb1">${opt(b)}</select></label></div></div></section>
  <section class="wrap"><h2>${a.name} and ${b.name} by the numbers</h2><div class="cmp-t">${METRICS.map(([k,f,g])=>{const m=Math.max(f(a),f(b));return `<div><h3>${k}</h3>${[a,b].map((c,i)=>`<div class="bar ${i?'two':''}"><span>${c.name.replace(/ (Dreamliner|Intercontinental)$/,'')}</span><i><em style="width:${f(c)/m*100}%"></em></i><b>${g(f(c))}</b></div>`).join('')}</div>`;}).join('')}</div></section>`;
  const go=()=>{location.hash=`#/compare/${$('ca1').value}/${$('cb1').value}`;}; $('ca1').onchange=$('cb1').onchange=go;
}

let lastQ='';
function search(){
  const idx=[...AIRCRAFT.flatMap(a=>[[a.name,a.intro,'#/aircraft/'+a.id,'Aircraft'],...a.systems.map(([k,v])=>[a.name+': '+k,v,'#/aircraft/'+a.id,'Systems']),...a.cases.map(([k,v])=>[k,v,'#/aircraft/'+a.id,'Case study'])]),...Object.entries(INFO).map(([k,v])=>{const a=byId('787-9'),f=t=>typeof t==='function'?t(a,M3[a.id]):t,n=PART_VIEW[k];return n&&[f(v[0]),f(v[1]),'#/model/787-9/'+n+'/'+k,'3D model, 787-9'];}).filter(Boolean),...LESSONS.map(l=>[l.title,l.key+' '+l.body.replace(/<[^>]+>/g,' '),'#/science/'+l.id,'Lesson']),...GLOSSARY.map(([t,d])=>[t,d,'','Glossary'])];
  main.innerHTML=`<section class="band"><div class="wrap"><h1>Search and glossary</h1><label class="find" for="sq"><span>Find an aircraft, system, idea or accident</span><input id="sq" type="search" autocomplete="off" placeholder="Try bleed air, sweep or battery"></label></div></section><section class="wrap"><p id="cnt" role="status"></p><div id="res" class="res"></div></section>`;
  const run=()=>{lastQ=$('sq').value;const t=lastQ.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const hit=(t.length?idx.filter(r=>t.every(w=>(r[0]+' '+r[1]).toLowerCase().includes(w))).sort((a,b)=>t.every(w=>b[0].toLowerCase().includes(w))-t.every(w=>a[0].toLowerCase().includes(w))):idx.filter(r=>r[3]==='Glossary'));
    $('cnt').textContent=t.length?(hit.length?`${hit.length} result${hit.length>1?'s':''}`:'Nothing found. Try a shorter or different word.'):`${hit.length} terms`;
    $('res').innerHTML=hit.map(r=>{const s=r[1].length>230?r[1].slice(0,r[1].lastIndexOf(' ',230))+'…':r[1];return `<div><h3>${r[2]?`<a href="${r[2]}">${r[0]}</a>`:r[0]}</h3><p>${s}</p>${r[3]!=='Glossary'?`<span>${r[3]}</span>`:''}</div>`;}).join('');};
  $('sq').value=lastQ;$('sq').oninput=run;run();
}
function missing(){main.innerHTML='<section class="wrap quiz"><h1>Page not found</h1><p>That address doesn’t match an aircraft or lesson.</p><div class="acts"><a class="btn" href="#/">See all aircraft</a></div></section>';}

let first=true, prev='';
function route(keep){
  if(location.hash==='#main') return;
  const [,p='',x,y,z]=(location.hash||'#/').split('/').map(decodeURIComponent);
  Model3D.close();
  ({'':home,aircraft:()=>aircraft(x),model:()=>Model3D.page(x,y,z),science:()=>x?lesson(x):science(),compare:()=>compare(x,y),practice,cards,quiz:()=>quiz(x),search}[p]||missing)();
  $('units').textContent=us()?'US units':'Metric'; const top={aircraft:'',cards:'practice',quiz:'practice'}[p]??p;
  document.querySelectorAll('nav a').forEach(n=>n.getAttribute('href')==='#/'+top?n.setAttribute('aria-current','page'):n.removeAttribute('aria-current'));
  const h=main.querySelector('h1'); document.title=(p&&h?h.textContent+' | ':'')+'Boeing study hangar';
  if(keep!==true&&!(p==='compare'&&prev==='compare')){scrollTo(0,0);$('page').scrollTop=0;if(!first)main.focus({preventScroll:true});} first=false; prev=p;
}
$('units').onclick=()=>{store.units=us()?'metric':'us';save();if(/^#\/model/.test(location.hash)){$('units').textContent=us()?'US units':'Metric';Model3D.refresh();}else if(!/^#\/(quiz|cards)/.test(location.hash))route(true);else $('units').textContent=us()?'US units':'Metric';};
document.querySelector('.skip').onclick=e=>{e.preventDefault();main.focus();};
addEventListener('hashchange',route); route();

/* Offline support */
const off=t=>{$('off').textContent=t;};
if(location.protocol==='file:') off('Opened from a file, so it already works offline.');
else if('serviceWorker' in navigator){
  // When a new version takes over, show it at once unless the reader has already started
  const had=!!navigator.serviceWorker.controller;let used=false;for(const e of ['pointerdown','keydown'])addEventListener(e,()=>{used=true;},{once:true});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!used)location.reload();});
  navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>off('Saved on this device. It works without internet.')).catch(()=>off('Offline storage isn’t available in this browser.'));}
else off('Offline storage isn’t available in this browser.');
