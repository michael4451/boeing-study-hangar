/* The 3D page: component views, part explanations and controls. */
const VIEWS={
 whole:{name:'Whole aircraft',yaw:38,pitch:13,cut:0,move:['gear','flap','brake','pitch','roll','yaw','fold','rat','spin'],intro:a=>`The ${a.name}, built from its real length, span, wing area and sweep. Tap any part to see what it is. Use “Open the skin” to look inside.`},
 engine:{name:'Engine',yaw:58,pitch:12,cut:1,move:['spin'],intro:(a,c)=>`The ${a.eng}, cut open. Air enters at the fan. About ${Math.round(a.bpr/(a.bpr+1)*100)}% goes around the core and makes most of the thrust. The rest is squeezed, burned, and drives the turbines that turn the fan.`},
 wing:{name:'Wing',yaw:28,pitch:36,cut:.55,move:['flap','brake','roll','fold'],intro:()=>'The right wing. Two spars and many ribs form a sealed box that carries the bending load and holds the fuel. Everything that moves is attached to its front and back edges.'},
 gear:{name:'Main gear',yaw:42,pitch:9,cut:0,move:['gear'],intro:(a,c)=>`The right main landing gear${a.upper?', the wing leg. A 747 has two more legs under the body':''}. It has ${c.bog*2} wheels and takes the landing load through an oil and gas shock strut.`},
 nosegear:{name:'Nose gear',yaw:42,pitch:9,cut:0,move:['gear'],intro:()=>'The nose gear steers the aircraft on the ground and carries only a small share of the weight, usually around a tenth or less.'},
 body:{name:'Fuselage',yaw:64,pitch:12,cut:.62,move:[],intro:(a,c)=>`The fuselage is a pressure vessel: a thin skin held in shape by hoop frames and lengthwise stringers. ${c.comp?'Here they are carbon fibre.':'Here they are mostly aluminium.'}`},
 deck:{name:'Flight deck',yaw:52,pitch:18,cut:1,move:[],intro:()=>'The nose section: weather radar, pressure bulkhead, flight deck and the electronics bay below the floor.'},
 tail:{name:'Tail',yaw:128,pitch:14,cut:1,move:['pitch','yaw'],intro:()=>'The tail keeps the aircraft pointing into the airflow, like the feathers of an arrow, and gives the pilots control in pitch and yaw. The auxiliary power unit sits in the tail cone.'}
};
const st=n=>n===1?'1 stage':n+' stages', RP=(a,k)=>a.parts[k];
const INFO={
 radome:['Radome','The nose cone is a glass-fibre composite shell rather than metal, so radar waves can pass through it. Metal strips on the outside lead lightning back to the airframe.'],
 skin:['Fuselage skin',(a,c)=>`${RP(a,'body')} The skin itself carries load: cabin pressure stretches it, and it resists the bending and twisting of the whole aircraft.`],
 apucone:['Tail cone','The end of the fuselage, outside the pressurised cabin. It houses the auxiliary power unit and its exhaust.'],
 fairing:['Belly fairing','A light, unpressurised cover that smooths the joint between wing and body. It hides the air-conditioning packs and helps enclose the wheels when they retract.'],
 windows:['Cabin windows',(a,c)=>`Rounded corners matter: square corners concentrate stress, a lesson learned from the de Havilland Comet. ${c.comp?'The 787’s windows are larger than usual because its composite body tolerates the openings well, and they dim electronically instead of using shades.':'Each has several panes. One carries the pressure, another is a backup, and a small hole balances the pressure between them.'}`],
 doors:['Doors','Most are plug-type doors. Cabin pressure pushes them against their frame, so nobody can open one in cruise.'],
 windscreen:['Flight deck windows','Thick layers of glass and plastic, heated to stop ice and to keep them tough enough to survive a bird strike.'],
 frames:['Frames','Hoops that hold the fuselage round and stop its skin buckling. Real frames are roughly half a metre apart. Fewer are drawn here so you can see between them.'],
 stringers:['Stringers','Lengthwise stiffeners attached to the skin. They carry bending loads along the body and help stop cracks from spreading.'],
 floor:['Cabin floor and beams','Floor beams tie the two sides of the fuselage together and carry seats and passengers. Vents let air pass between cabin and hold, so a sudden pressure loss below does not collapse the floor.'],
 upper:['Upper deck floor','The 747’s upper deck sits inside the hump. The flight deck is at its front.'],
 seats:['Passenger seats',a=>`Drawn ${a.abreast} throughout, as in economy. Airline seats are tested to withstand a forward load of 16 times gravity.`],
 cargo:['Cargo hold',a=>a.w>4.5?'Containers shaped to fit the curve of the lower fuselage roll in on powered tracks. The hold is pressurised like the cabin.':'Narrow-body holds are often loaded by hand, bag by bag. They are drawn here as simple blocks. The hold is pressurised like the cabin.'],
 fwdbulk:['Forward pressure bulkhead','The front wall of the pressurised cabin. The radar and radome ahead of it are at outside pressure.'],
 aftbulk:['Rear pressure bulkhead','The dome that closes the back of the pressure cabin. A dome carries pressure mostly as tension, so it can be thin. A bad repair to one caused the Japan Airlines 123 accident.'],
 radar:['Weather radar','A flat antenna that sweeps from side to side and senses rain and hail ahead, so the crew can fly around storms.'],
 panel:['Instrument panel',a=>['787-9','777-9'].includes(a.id)?'Large displays show attitude, speed, navigation, engines and system status. Layout simplified.':a.id==='737-8'?'Four 15-inch displays show attitude, speed, navigation and engine data. Layout simplified.':'Displays show attitude, speed, navigation, engines and system status. Layout simplified.'],
 crewseats:['Pilot seats','The captain sits on the left and the first officer on the right. Both have a full set of controls.'],
 controls:['Control columns and thrust levers',a=>`Boeing airliners keep a control column and wheel in front of each pilot, unlike the sidesticks on Airbus aircraft. ${['787','777','777X'].includes(a.family)?'Here they send electronic signals, and computers move the surfaces.':'Here they are linked by cables to hydraulic actuators.'}`],
 avionics:['Electronics bay',a=>`Racks of computers for flight control, navigation and communication, cooled by a flow of air.${a.family==='787'?' The 787’s main battery is in the forward bay, now inside a sealed steel box.':''} Position simplified.`],
 apu:['Auxiliary power unit',(a,c)=>`A small gas turbine that supplies power on the ground and as a backup in flight. ${c.comp?'On the 787 it makes only electricity, from two 225 kVA generators.':'It makes electricity and compressed air for cabin cooling and engine starting.'}`],
 packs:['Air-conditioning packs',(a,c)=>c.comp?'They cool and condition cabin air. On the 787, electric compressors take in outside air, so nothing is tapped from the engines.':'They take hot compressed air from the engines, then cool it by passing it through heat exchangers and expanding it through a turbine.'],
 wingskin:['Wing skin',(a,c)=>`${RP(a,'wing')} In flight the lower skin is stretched and the upper skin is squeezed.`],
 spars:['Spars',(a,c)=>`Beams running from root to tip near the front and back of the wing. They carry the upward pull of lift and form the front and back walls of the fuel tank. ${c.comp||c.cwing?'Made of carbon fibre here.':'Made of aluminium here.'}`],
 ribs:['Ribs','They hold the skin in its curved aerofoil shape, stop it buckling, and act as baffles that keep fuel from surging along the wing.'],
 tank:['Wing fuel tank',a=>`The wing box itself is sealed to hold fuel. This aircraft carries up to ${fmt.vol(a.fuel)} in all its tanks. Fuel weight in the wing also pushes down against lift, which reduces bending at the root. Drawn slightly smaller than the box around it.`],
 centretank:['Centre fuel tank','Fuel between the wings, usually burned first so that weight stays out in the wings. Nitrogen-enriched air is fed in to prevent an explosion, a lesson from TWA 800.'],
 slats:['Slats','They slide forward and down for take-off and landing. Air passing over them stays attached at higher angles, so the wing can fly slower before it stalls.'],
 flaps:['Flaps','They extend back and down, adding area and curve. That gives more lift at low speed, and at large settings more drag for the approach. Drawn as single panels; the real ones have more segments.'],
 aileron:['Aileron','Ailerons move in opposite directions on the two wings to roll the aircraft.'],
 spoilers:['Spoilers','Panels that rise to spoil lift. Raised on both sides they act as speedbrakes, and after touchdown they put weight on the wheels. Raised on one side they help the ailerons roll.'],
 tracks:['Flap track fairings','Streamlined covers over the mechanisms that carry the flaps. They hide the tracks from the airflow.'],
 tip:['Wing tip',a=>RP(a,'tip')],
 stab:['Horizontal stabiliser','It usually pushes down, to balance the aircraft around its centre of gravity. The whole surface can tilt to trim, which keeps the aircraft in balance as speed and fuel change.'],
 elevator:['Elevator','Hinged panels on the horizontal stabiliser that pitch the nose up or down.'],
 fin:['Vertical fin',a=>`${RP(a,'tail')} The fin must be large enough to hold the aircraft straight if an engine fails at take-off.`],
 rudder:['Rudder','It swings the nose left or right. Its hardest job is countering the uneven push after an engine failure.'],
 inlet:['Engine inlet','It slows the incoming air to about half the speed of sound before it reaches the fan. The metal lip is heated by engine air to prevent ice.'],
 cowl:['Fan case and cowl','The case around the fan must contain a broken blade at full speed. The cowl over it opens for maintenance.'],
 reverser:['Thrust reverser and bypass duct',(a,c)=>`Bypass air leaves through this duct. After landing, a sleeve slides back and doors block the duct, so the air is turned forward to slow the aircraft.${c.chev?' The sawtooth edge mixes the airflows more gently, which cuts noise.':''}`],
 fan:['Fan',(a,c)=>`${c.eng[0]} blades, ${fmt.fan(a.fan)} across. It pushes a very large mass of air by a small amount, which is the efficient way to make thrust.${a.id==='777-9'?' The GE9X uses fewer blades than any earlier engine in its class.':''}`],
 spinner:['Spinner','It guides air smoothly into the fan and throws ice outwards, away from the core. The painted spiral shows ground crew that the engine is turning.'],
 ogv:['Outlet guide vanes','Fixed vanes that remove the swirl left by the fan, turning it into useful thrust.'],
 booster:[(a,c)=>c.three?'Intermediate-pressure compressor':'Low-pressure compressor',(a,c)=>`${st(c.eng[1])}. ${c.three?'Rolls-Royce uses a third shaft for this compressor, so each part can turn nearer its best speed.':'Also called the booster. It turns with the fan and starts to squeeze the air entering the core.'}`],
 hpc:['High-pressure compressor',(a,c)=>`${st(c.eng[2])}. Each stage is a ring of spinning blades followed by a ring of fixed vanes. By the last stage the air is at about ${Math.round(a.opr)} times inlet pressure at the design point.`],
 combustor:['Combustor','Fuel is sprayed in and burned continuously. The gas is hotter than the melting point of the metal around it, so the walls are protected by a film of cooler air.'],
 hpt:['High-pressure turbine',(a,c)=>`${st(c.eng[3])}. It drives the high-pressure compressor. The blades are often single metal crystals, with air passages inside to keep them cool.${a.id==='777-9'?' Several fixed parts here are ceramic composites.':''}`],
 lpt:[(a,c)=>c.three?'Intermediate and low-pressure turbines':'Low-pressure turbine',(a,c)=>c.three?`One intermediate stage and ${st(c.eng[4])} of low-pressure turbine, drawn here as a single group of ${c.eng[4]}.`:`${st(c.eng[4])}. It takes most of the energy left in the gas and uses it to turn the fan through the long central shaft.`],
 shafts:['Shafts',(a,c)=>c.three?'Three shafts run one inside another, each at its own speed. Two are drawn.':'Two shafts, one inside the other. The inner one joins the low-pressure turbine to the fan, and the outer one joins the high-pressure turbine to its compressor.'],
 casing:['Core casing','The strong outer wall of the engine core. It holds the fixed vanes and contains the high pressure inside.'],
 corecowl:['Core cowl','The smooth inner wall of the bypass duct. It covers the hot core.'],
 plug:['Exhaust plug','It shapes the exit for the hot core gas, so the gas speeds up smoothly.'],
 gearbox:['Accessory gearbox',(a,c)=>`Driven by the high-pressure shaft. It turns the fuel and oil pumps${c.comp?' and two large starter-generators':', the generator and hydraulic pump'}. Position simplified.`],
 pylon:['Pylon','It carries thrust and engine weight into the wing, along with the fuel, air and electrical lines.'],
 tyres:['Tyres','Filled with nitrogen to about 200 psi, roughly six times a car tyre. They have grooves only around the circumference, to clear water.'],
 wheels:['Wheels','Forged aluminium. Plugs in the wheel melt if the brakes get too hot, letting the tyre deflate safely instead of bursting.'],
 brakes:['Brakes',(a,c)=>`A stack of discs, some turning with the wheel and some fixed, squeezed together. ${c.comp?'They are carbon, pressed by electric actuators.':'Pressure comes from the hydraulic system, and many aircraft of this type use carbon discs.'} They turn the energy of motion into heat.`],
 bogie:['Bogie beam and axles',(a,c)=>`The beam joins ${c.bog*2} wheels to one strut, spreading the weight over more runway surface.`],
 axle:['Axle','Carries the two wheels at the foot of the strut.'],
 strut:['Shock strut','The upper cylinder of the landing gear leg. It holds oil and compressed nitrogen.'],
 piston:['Sliding piston','On landing it pushes up into the cylinder. The gas acts as a spring, and oil forced through small holes absorbs the energy.'],
 links:['Torque links','A hinged pair of arms that lets the piston slide but stops it twisting, so the wheels stay pointed forward.'],
 brace:['Brace','It locks the leg in position when the gear is down, and folds when it retracts.'],
 geardoor:['Gear door',a=>a.family.startsWith('737')?'The 737 has only partial doors on its main gear. The outer wheels sit flush in the belly, uncovered.':'It covers the leg when retracted, for low drag. Only one door is drawn.'],
 rat:['Ram air turbine','A small propeller that drops into the airflow if main power is lost. It drives a hydraulic pump, a generator or both. Position simplified.']
};
const MOVES={gear:['Landing gear','Up','Down'],flap:['Flaps and slats','In','Full'],brake:['Speedbrakes','Down','Up'],pitch:['Pitch','Nose down','Nose up',-1],roll:['Roll','Left','Right',-1],yaw:['Yaw','Left','Right',-1],fold:['Folding wing tips','Flying','Folded'],rat:['Ram air turbine'],spin:['Turn the engines']};

const Model3D=(()=>{
  let V=null,M=null,view='whole',S=null,only=null,hidden=new Set();
  const val=x=>typeof x==='function'?x(M.a,M.c):x, inView=n=>view==='whole'||(n.vs||(n.vs=n.views.split(' '))).includes(view), clamp=x=>Math.max(0,Math.min(1,x));
  const open=()=>S.cut>0||S.xray||S.pull>0;
  const show=n=>inView(n)&&!hidden.has(n.id)&&(!only||(n.id===only&&(view!=='whole'||!n.engine||n.views)))&&(!n.ratOnly||S.rat||view!=='whole')&&(!n.hideSolid||open()||only===n.id);
  const place=n=>{const e=S.pull,q=view==='whole'?n.gx:n.ex,f=view==='whole'?M.a.len/63*1.1:1,o=n.at||[0,0,0];let m=M4.move(o[0]+q[0]*e*f,o[1]+q[1]*e*f,o[2]+q[2]*e*f);
    if(n.move)m=M4.mul(m,n.move(S));if(n.rot)m=M4.mul(m,M4.spin([0,0,0],[0,0,1],(S.spin||0)*n.rot*2.4));return m;};
  const look=n=>{const k={alpha:1};if(n.cut&&!only){const [x,y,z,a,b,f,t]=n.cut,q=clamp((S.cut-f)/(t-f));if(q>0)k.clip=[x,y,z,a+(b-a)*q];}if(n.skin&&S.xray&&!only)k.alpha=.16;return k;};
  const fit=(now)=>{const v=VIEWS[view];V.fit(undefined,{yaw:v.yaw,pitch:v.pitch},1.1,now);};
  function info(){
    const id=V.sel,box=$('m3i'),I=id&&INFO[id];$('m3t').textContent=I?val(I[0]):VIEWS[view].name;$('m3s').value=id||'';
    box.innerHTML=I?`<h2>${val(I[0])}</h2><p>${val(I[1])}</p>`:`<h2>${VIEWS[view].name}</h2><p>${VIEWS[view].intro(M.a,M.c)}</p>`;
    $('m3a').hidden=!I;$('m3only').textContent=only?'Show the rest':'Show only this';$('m3all').hidden=!hidden.size;
  }
  function select(id,zoom){V.sel=id;if(only&&only!==id)only=null;info();if(zoom&&id)V.fit(V.nodes.filter(n=>n.id===id&&show(n)&&(view!=='whole'||!n.at||n.views)),{},1.5);V.draw();}
  function parts(){const ids=[...new Set(M.nodes.filter(inView).map(n=>n.id))].map(i=>[i,val(INFO[i][0])]).sort((a,b)=>a[1].localeCompare(b[1]));$('m3s').innerHTML='<option value="">Choose a part</option>'+ids.map(([i,t])=>`<option value="${i}">${t}</option>`).join('');}
  function moves(){
    const list=VIEWS[view].move.filter(k=>(k!=='fold'||M.a.fold)&&(k!=='rat'||M.c.rat));
    $('m3m').innerHTML=(list.length?'<h3>Make it move</h3>':'')+list.map(k=>{const m=MOVES[k];return m.length<3?'':`<label class="sl" for="mv-${k}"><span>${m[0]}</span><input type="range" id="mv-${k}" data-mv="${k}" min="${m[3]||0}" max="1" step=".01" value="${S[k]}" aria-valuetext=""><small><span>${m[1]}</span><span>${m[2]}</span></small></label>`;}).join('')+`<div class="chips">${list.filter(k=>MOVES[k].length<3).map(k=>`<button type="button" data-tg="${k}" aria-pressed="${k==='spin'?V.spinning:!!S.rat}">${MOVES[k][0]}</button>`).join('')}</div>`;
  }
  function setView(v,now){view=v;only=null;hidden.clear();V.sel=null;S.cut=VIEWS[v].cut;S.pull=0;S.xray=0;V.ground=['whole','gear','nosegear'].includes(v);if(!VIEWS[v].move.includes('spin'))V.spinning=false;
    if(!VIEWS[v].move.includes('gear'))S.gear=1;$('m3cut').value=S.cut;$('m3pull').value=0;$('m3x').setAttribute('aria-pressed',false);$('m3cutl').hidden=$('m3x').hidden=v.endsWith('gear');
    document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===v));parts();moves();info();fit(now);}
  function page(id,v,part){
    const a=byId(id||'787-9');if(!a)return missing();if(!VIEWS[v])v='whole';
    main.innerHTML=`<section class="m3"><div class="stage"><canvas id="m3c" tabindex="0" role="application" aria-label="3D model of the ${a.name}. Drag to turn, pinch or scroll to zoom. Arrow keys turn, plus and minus zoom. Use the part list to choose parts."></canvas><p class="m3t" id="m3t"></p>
      <div class="m3v" role="group" aria-label="Camera"><button type="button" data-ang="90,2">Side</button><button type="button" data-ang="0,4">Front</button><button type="button" data-ang="90,88">Top</button><button type="button" data-ang="60,-35">Below</button><button type="button" id="m3r">Reset</button><button type="button" id="m3p" aria-label="Zoom in">+</button><button type="button" id="m3n" aria-label="Zoom out">−</button></div></div>
     <div class="m3s"><h1>${a.name} in 3D</h1><label class="sl" for="m3air"><span>Aircraft</span><select id="m3air">${AIRCRAFT.map(x=>`<option value="${x.id}"${x===a?' selected':''}>${x.name}</option>`).join('')}</select></label>
      <div class="chips" role="group" aria-label="What to examine">${Object.entries(VIEWS).map(([k,x])=>`<button type="button" data-view="${k}">${x.name}</button>`).join('')}</div>
      <div id="m3i" class="m3i" aria-live="polite"></div><div class="chips" id="m3a" hidden><button type="button" id="m3z">Zoom to it</button><button type="button" id="m3only"></button><button type="button" id="m3h">Hide it</button></div><div class="chips"><button type="button" id="m3all" hidden>Bring back hidden parts</button></div>
      <label class="sl" for="m3s"><span>Parts in this view</span><select id="m3s"></select></label>
      <h3>Look inside</h3><label class="sl" for="m3cut" id="m3cutl"><span>Open the skin</span><input type="range" id="m3cut" min="0" max="1" step=".01"></label><label class="sl" for="m3pull"><span>Pull it apart</span><input type="range" id="m3pull" min="0" max="1" step=".01" value="0"></label><div class="chips"><button type="button" id="m3x" aria-pressed="false">See-through skin</button></div>
      <div id="m3m"></div>
      <p class="note">Drag to turn, pinch to zoom, and use two fingers to slide. Outside dimensions are real. Shapes, positions inside and blade counts past the fan are simplified for study.</p><p><a href="#/aircraft/${a.id}">Specifications and systems of the ${a.name}</a></p></div></section>`;
    S={gear:1,flap:0,brake:0,pitch:0,roll:0,yaw:0,fold:0,rat:0,spin:0,cut:0,pull:0,xray:0};only=null;hidden.clear();
    try{V=new GLV($('m3c'),{onPick:n=>select(n?n.id:null)});}catch(e){console.error(e);V=null;main.innerHTML=`<section class="wrap quiz"><h1>3D isn’t available here</h1><p>This browser can’t show 3D graphics (WebGL 2). Update it, or open the drawings instead.</p><div class="acts"><a class="btn" href="#/aircraft/${a.id}">See the ${a.name}</a></div></section>`;return;}
    M=buildModel(a);V.load(M.nodes,M.groundY);V.state=S;V.show=show;V.place=place;V.look=look;setView(v,true);if(part&&INFO[part]&&M.nodes.some(n=>n.id===part&&inView(n)))select(part,true);
    const on=(i,e,f)=>$(i).addEventListener(e,f),root=main.querySelector('.m3');
    on('m3air','change',e=>{location.hash=`#/model/${e.target.value}/${view}`;});
    on('m3s','change',e=>select(e.target.value||null,true));on('m3cut','input',e=>{S.cut=+e.target.value;V.draw();});on('m3pull','input',e=>{S.pull=+e.target.value;V.draw();});on('m3pull','change',()=>V.fit(undefined,{},1.1));
    on('m3x','click',e=>{S.xray=S.xray?0:1;e.target.setAttribute('aria-pressed',!!S.xray);V.draw();});on('m3r','click',()=>{Object.assign(S,{gear:1,flap:0,brake:0,pitch:0,roll:0,yaw:0,fold:0,rat:0});setView(view);});on('m3p','click',()=>V.zoom(.8));on('m3n','click',()=>V.zoom(1.25));
    on('m3z','click',()=>select(V.sel,true));on('m3only','click',()=>{only=only?null:V.sel;info();V.fit(undefined,{},1.3);});on('m3h','click',()=>{hidden.add(V.sel);only=null;select(null);});on('m3all','click',()=>{hidden.clear();info();V.draw();});
    root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.view){history.replaceState(null,'',`#/model/${a.id}/${d.view}`);setView(d.view);}else if(d.ang){const [y,p]=d.ang.split(',').map(Number);V.fit(undefined,{yaw:y,pitch:p},1.1);}
      else if(d.tg==='spin'){V.spinning=!V.spinning;b.setAttribute('aria-pressed',V.spinning);V.draw();}else if(d.tg==='rat'){S.rat=S.rat?0:1;b.setAttribute('aria-pressed',!!S.rat);if(S.rat)select('rat',true);V.draw();}});
    root.addEventListener('input',e=>{const k=e.target.dataset.mv;if(k){let x=+e.target.value;if(MOVES[k][3]&&Math.abs(x)<.06)x=0;S[k]=x;V.draw();}});
  }
  return {page,close(){if(V){V.destroy();V=null;}},refresh(){if(V)info();},get v(){return V;},get m(){return M;}};
})();
// The view that best shows each part, used by search
const PART_VIEW=Object.fromEntries(Object.entries({engine:'inlet cowl reverser fan spinner ogv booster hpc combustor hpt lpt shafts casing corecowl plug gearbox pylon',wing:'wingskin spars ribs tank slats flaps aileron spoilers tracks tip',gear:'tyres wheels brakes bogie strut piston links brace geardoor',body:'skin fairing windows doors frames stringers floor seats cargo packs centretank rat',deck:'radome windscreen fwdbulk radar panel crewseats controls avionics',tail:'apucone aftbulk apu stab elevator fin rudder'}).flatMap(([v,l])=>l.split(' ').map(p=>[p,v])));
