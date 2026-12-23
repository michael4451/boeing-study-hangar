/* Lessons. `lab` names an interactive in labs.js. `q` = [question, answer, wrong, wrong, wrong, why]. */
const LESSONS = [
{id:'lift',title:'How a wing makes lift',group:'Aerodynamics',lab:'lift',
 key:'A wing turns air downwards. Pushing air down pushes the wing up.',
 body:`<p>A lifting wing changes the direction of a huge mass of air. By Newton’s third law, the air pushes back with an equal upward force. The same effect shows up as pressure: lower above the wing, higher below. These are two descriptions of one event, not rival explanations.</p>
 <p class="eq">L = ½ ρ V² S C<sub>L</sub></p>
 <p>ρ is air density, V is true airspeed, S is wing area and C<sub>L</sub> is the lift coefficient. In level flight lift equals weight, so if speed halves, C<sub>L</sub> must be four times larger. The pilot gets it by raising the angle of attack.</p>
 <p>That works up to about 15°. Beyond it the air can no longer follow the upper surface. The flow separates and lift falls, which is a stall. A stall depends on angle, so it can happen at any speed.</p>
 <p><strong>A common myth:</strong> air over the top does not have to “catch up” with air underneath. Measurements show the upper flow reaches the trailing edge first.</p>`,
 q:[['If airspeed halves in level flight, what must happen to the lift coefficient?','It must be four times larger','It must double','It stays the same','It must halve','Lift varies with V², so halving V quarters the lift unless C_L rises fourfold.'],
 ['What directly causes a wing to stall?','Too high an angle of attack','Too low an engine speed','Flying above the clouds','Too much fuel in the wings','Stall is flow separation at the critical angle of attack, whatever the speed.'],
 ['Why does take-off need a longer run on a hot day at a high airport?','The air is less dense','Gravity is much weaker','The wing gets smaller','Bypass ratio falls to zero','Lower ρ means more true airspeed for the same lift, and the engines also make less thrust.']]},
{id:'drag',title:'Drag and the best speed',group:'Aerodynamics',lab:'drag',
 key:'One kind of drag rises with speed and the other falls, so there is a speed where the total is lowest.',
 body:`<p><strong>Parasitic drag</strong> comes from skin friction and shape. It rises with the square of speed. <strong>Induced drag</strong> is the price of lift. High pressure under the wing leaks around the tip and forms a vortex, which tilts the lift force slightly backwards. It is greatest when flying slowly.</p>
 <p class="eq">C<sub>D</sub> = C<sub>D0</sub> + C<sub>L</sub>² ⁄ (π e AR)</p>
 <p>AR is aspect ratio (span² ÷ area) and e is an efficiency factor, about 0.8 for an airliner. A larger span lowers induced drag. That is why the 787 has long slim wings, and why the 777-9 folds its tips on the ground.</p>
 <p>The two curves cross at the speed for best lift-to-drag ratio (L/D). A modern jet reaches an L/D of about 20: each tonne of drag supports 20 tonnes of aircraft.</p>`,
 q:[['What happens to induced drag as an aircraft slows down in level flight?','It increases','It decreases','It stays constant','It becomes zero','Slower flight needs a higher C_L, and induced drag grows with C_L².'],
 ['Which change most directly lowers induced drag?','A longer wingspan','A wider fuselage','A heavier aircraft','A larger tail fin','For a given lift and speed, induced drag varies with 1 ÷ span².'],
 ['What do winglets and raked tips both do?','Weaken the tip vortex','Generate thrust from fuel','Store landing gear','Raise the stall speed','Both spread or shift the tip vortex, reducing induced drag.']]},
{id:'mach',title:'Flying near the speed of sound',group:'Aerodynamics',lab:'mach',
 key:'Swept wings let an airliner cruise at Mach 0.85 before shock waves make drag soar.',
 body:`<p>Air speeds up over a wing. At a cruise of Mach 0.85, the flow on the upper surface goes supersonic, then slows abruptly through a shock wave. The shock wastes energy and can separate the flow. Drag climbs steeply past the <strong>drag divergence</strong> Mach number.</p>
 <p>Sweep delays this. To a first approximation, the wing responds only to the part of the airflow at right angles to its leading edge.</p>
 <p class="eq">M<sub>effective</sub> ≈ M × cos Λ</p>
 <p>Sweep has costs: less lift at low speed, a tendency to stall at the tips first, and a heavier structure. Supercritical wing sections weaken the shock directly, so newer wings can use less sweep. Compare 37.5° on the 747 with about 32° on the 787 at almost the same Mach number.</p>
 <p>The speed of sound depends only on temperature. At −56.5 °C in the high cruise it is about 295 m/s, compared with 340 m/s at sea level.</p>`,
 q:[['Why are airliner wings swept back?','To delay the drag rise near Mach 1','To make landing slower','To make room for fuel pumps','To cool the engines','Sweep reduces the effective Mach number seen by the wing section.'],
 ['What does the speed of sound in air depend on?','Temperature','Humidity only','Aircraft weight','Wing area','a = √(γRT), so colder air has a lower speed of sound.'],
 ['What does a supercritical wing section do?','Weakens the shock wave on the upper surface','Makes the wing fly supersonic','Removes induced drag','Replaces the flaps','Its flatter top limits how much the air accelerates, so the shock is weaker.']]},
{id:'highlift',title:'Flaps, slats and spoilers',group:'Aerodynamics',
 key:'A wing shaped for cruise is too small for landing, so it changes shape.',
 body:`<p>A wing sized for efficient cruise would need a very fast landing. High-lift devices fix this by changing the wing’s shape for a few minutes per flight.</p>
 <ul><li><strong>Flaps</strong> slide back and down from the trailing edge. They add area and curvature, so the wing makes more lift at the same angle.</li>
 <li><strong>Slats</strong> move forward from the leading edge. The slot feeds fresh, energetic air over the top, which delays stall to a higher angle.</li>
 <li><strong>Spoilers</strong> rise from the top surface. In flight they slow the aircraft or help it roll. On touchdown they dump lift, putting weight on the wheels so the brakes can work.</li></ul>
 <p>Take-off uses a small flap setting, for more lift with little extra drag. Landing uses a large one, because drag is then useful. Approach speed is about 1.23 times the stall speed in the landing setting.</p>
 <p>The trend is towards simplicity. Early 747s had triple-slotted flaps. The 787 uses single-slotted flaps with computers drooping the spoilers to control the gap.</p>`,
 q:[['Why do spoilers rise straight after touchdown?','To dump lift so the wheels carry weight and brakes grip','To create extra lift','To cool the brakes','To warn passengers','Brake force depends on the weight pressing on the tyres.'],
 ['How do slats help a wing?','They delay stall to a higher angle of attack','They increase cruise Mach number','They store fuel','They reduce cabin altitude','Air through the slot energises the boundary layer.'],
 ['Why use less flap for take-off than for landing?','Large flap settings add too much drag for climbing','Flaps cannot move on the ground','Slats and flaps never work together','The engines block them','Take-off needs lift with low drag, while landing can use the drag.']]},
{id:'stability',title:'Stability, trim and control',group:'Aerodynamics',
 key:'The tail keeps the nose where the pilot wants it, and usually pushes down to do so.',
 body:`<p>An aircraft rotates about its centre of gravity (CG) on three axes:</p>
 <ul><li><strong>Pitch</strong>, nose up or down: elevators and the movable tailplane.</li><li><strong>Roll</strong>, wing up or down: ailerons and spoilers.</li><li><strong>Yaw</strong>, nose left or right: the rudder.</li></ul>
 <p>For stability in pitch, the CG sits ahead of the <strong>neutral point</strong>. If a gust raises the nose, the extra lift acts behind the CG and pushes the nose back down. In cruise the tail usually provides a small download to balance this. That download is extra weight the wing must carry, so a CG further aft saves fuel but reduces stability.</p>
 <p>On airliners the whole tailplane tilts to trim. It is far more powerful than the elevator alone, which is why a trim system that misbehaves, as MCAS did on the original 737 MAX, is so serious.</p>
 <p>Swept wings also need a <strong>yaw damper</strong>, which makes small rudder movements to stop Dutch roll, a coupled swaying and rolling motion.</p>`,
 q:[['Where must the centre of gravity be for positive pitch stability?','Ahead of the neutral point','Behind the neutral point','Exactly at the tail','At the wing tip','Extra lift from a gust then acts behind the CG and restores the nose.'],
 ['Which control surface mainly controls yaw?','Rudder','Aileron','Elevator','Slat','The rudder on the fin moves the nose left and right.'],
 ['What does a yaw damper prevent?','Dutch roll','Engine surge','Tyre wear','Cabin leaks','It makes small automatic rudder inputs to damp the oscillation.']]},
{id:'turbofan',title:'Inside a turbofan',group:'Propulsion',lab:'fan',
 key:'Moving a lot of air slowly makes the same thrust as moving a little air fast, for less fuel.',
 body:`<p>Air enters through the fan. A small part goes into the core, where it is compressed, mixed with fuel and burned. The hot gas spins turbines that drive the compressor and the fan. Most of the air skips the core and goes around it. That is the <strong>bypass</strong> air, and it provides most of the thrust.</p>
 <p class="eq">Thrust = ṁ (V<sub>jet</sub> − V<sub>0</sub>)&emsp;&emsp;η<sub>p</sub> = 2 ⁄ (1 + V<sub>jet</sub>⁄V<sub>0</sub>)</p>
 <p>Thrust depends on mass flow times the change in speed. The energy left behind in the jet depends on the square of that change. So a larger, slower stream wastes less. η<sub>p</sub> is the propulsive efficiency.</p>
 <p>The other half is <strong>thermal efficiency</strong>, how well the core turns heat into work. It improves with a higher overall pressure ratio and hotter turbines. Turbine blades run in gas hotter than their own melting point, protected by internal cooling air and ceramic coatings.</p>
 <p>Bigger fans have limits: weight, nacelle drag, ground clearance and blade tip speed.</p>`,
 q:[['Why is a high bypass ratio efficient?','It accelerates more air by a smaller amount','It burns fuel at a lower pressure','It makes the jet supersonic','It removes the need for a turbine','Less kinetic energy is left behind in the jet for the same thrust.'],
 ['Where does most of a modern airliner engine’s thrust come from?','Bypass air pushed by the fan','The hot core exhaust alone','The APU','Bleed air','With a bypass ratio near 9, about nine-tenths of the air goes around the core.'],
 ['What does the turbine do?','Extracts energy to drive the fan and compressor','Compresses incoming air','Mixes fuel with bypass air','Provides cabin lighting only','It takes power from the hot gas and passes it forward through the shafts.']]},
{id:'range',title:'What sets range',group:'Performance',lab:'range',
 key:'Range depends on aerodynamics, engine efficiency and how much of the take-off weight is fuel.',
 body:`<p>The Breguet equation joins three branches of engineering in a single line:</p>
 <p class="eq">R = (V ⁄ c) × (L ⁄ D) × ln(W<sub>start</sub> ⁄ W<sub>end</sub>)</p>
 <p>c is fuel consumption per unit of thrust: the engine maker’s share. L/D is the aerodynamicist’s. The weight ratio is the structural engineer’s, because a lighter airframe leaves more room for fuel.</p>
 <p>The logarithm matters. Early in a long flight, fuel is burned to carry other fuel. Each extra tonne therefore buys less distance than the one before.</p>
 <p>As fuel burns off, the aircraft gets lighter and its best altitude rises. Airliners follow this with <strong>step climbs</strong>, usually of 2,000 ft.</p>
 <p>A full load of passengers and full tanks often exceed maximum take-off weight. The airline must then choose between payload and range.</p>`,
 q:[['Which term in the Breguet equation represents aerodynamics?','Lift-to-drag ratio','Fuel consumption','Weight ratio','Cabin altitude','L/D measures how little drag the airframe makes for its lift.'],
 ['Why do airliners climb in steps during a long flight?','The best altitude rises as fuel burns off','To warm the fuel','To avoid all wind','To reduce oxygen use','A lighter aircraft needs less dense air to fly at its best C_L.'],
 ['Why does each extra tonne of fuel add less range?','Fuel must be burned to carry fuel','Fuel gets thicker','The tanks leak','Engines slow down automatically','That is the effect of the logarithm in the range equation.']]},
{id:'etops',title:'ETOPS and losing an engine',group:'Performance',lab:'etops',
 key:'A twin can cross an ocean because it can fly for hours on one engine.',
 body:`<p>Twins used to be kept within 60 minutes of an airport. <strong>ETOPS</strong> approval extends that to 120, 180, or even 330 minutes, measured at one-engine speed in still air. It requires proven engine reliability, extra backup systems and strict maintenance.</p>
 <p>If an engine fails in cruise, the remaining one cannot hold altitude. The crew sets maximum continuous thrust and lets the aircraft <strong>drift down</strong> to a lower level it can hold, often 20,000–25,000 ft.</p>
 <p>The rudder must cancel the sideways twist from uneven thrust. This is hardest at low speed after take-off, and it sets the size of the fin.</p>
 <p>Every twin must also be able to continue a take-off if an engine fails after <strong>V<sub>1</sub></strong>, the decision speed. That is why twins have more spare thrust than four-engine aircraft.</p>
 <p>If all engines stop, an airliner becomes a glider. Distance is roughly height × L/D, less in practice because stopped engines add drag.</p>`,
 q:[['What does an ETOPS-180 approval allow?','Flying up to 180 minutes from a suitable airport at one-engine speed','Flying 180 passengers','Gliding for 180 minutes','Holding for 180 minutes before landing','The limit is a diversion time with one engine out, in still air.'],
 ['What is V1?','The take-off decision speed','The best glide speed','The maximum flap speed','The landing speed','After V1 the crew continues the take-off even if an engine fails.'],
 ['What does “drift down” mean?','Descending to an altitude one engine can hold','Sideways movement in wind','A failed landing','Fuel leaking from a tank','The remaining engine has too little thrust at high altitude.']]},
{id:'pressure',title:'Pressurising the cabin',group:'Structure and systems',lab:'pressure',
 key:'At cruise, each square metre of fuselage skin is pushed outwards with the weight of several cars.',
 body:`<p>At 40,000 ft the air pressure is less than a fifth of that at sea level. The cabin is held at the pressure found at 6,000–8,000 ft, so the fuselage works as a pressure vessel.</p>
 <p class="eq">σ<sub>hoop</sub> = Δp × r ⁄ t</p>
 <p>Hoop stress grows with radius r and falls with skin thickness t. Lengthwise stress is half as large, which is why a sausage splits along its length. The circle is the ideal shape, because it carries the load in pure tension.</p>
 <p>Each flight is one pressure cycle. In aluminium, repeated cycles grow tiny cracks, known as <strong>fatigue</strong>. Tear straps and frames are there to stop a crack from running. Windows have rounded corners because stress concentrates at sharp ones, a lesson from the de Havilland Comet in the 1950s.</p>
 <p>Plug-type doors are larger than their opening from the inside, so cabin pressure holds them shut. No one could pull one open in cruise.</p>`,
 q:[['Why do airliner windows have rounded corners?','Sharp corners concentrate stress','They are cheaper to clean','They reduce engine noise','They improve the view','Stress concentration at cut-outs helped cause the Comet failures.'],
 ['In a pressurised tube, how does hoop stress compare with lengthwise stress?','Twice as large','Half as large','Equal','Ten times smaller','Hoop stress is Δp·r/t and lengthwise stress is Δp·r/2t.'],
 ['How can the 787 keep a lower cabin altitude?','Composite resists the fatigue caused by higher pressure','It flies much lower','It has no windows','It carries oxygen tanks for the cabin','Carbon fibre tolerates repeated pressure cycles better than aluminium.']]},
{id:'materials',title:'Aluminium, titanium and carbon fibre',group:'Structure and systems',lab:'materials',
 key:'Carbon fibre is strong only along its fibres, so engineers choose where the strength goes.',
 body:`<p>For decades airliners were mostly <strong>aluminium</strong>: light, cheap, easy to inspect and predictable. Its weaknesses are fatigue and corrosion.</p>
 <p><strong>Carbon-fibre composite</strong> has a far better ratio of stiffness to weight along its fibres. Engineers stack layers at different angles, putting strength where the load runs. It does not corrode and hardly fatigues under airliner loads.</p>
 <p>It has drawbacks. Impacts can cause hidden damage between layers. It conducts electricity poorly, so copper or bronze mesh is embedded to spread lightning strikes. Repairs also need different skills.</p>
 <p><strong>Titanium</strong> costs more but handles heat and does not react with carbon fibre. Aluminium in contact with carbon corrodes like a battery, so titanium is used at many joints. That explains why the 787 contains so much of it.</p>`,
 q:[['Why does the 787 use so much titanium?','It does not corrode next to carbon fibre','It is the cheapest metal','It is lighter than carbon fibre','It is transparent to radar','Aluminium touching carbon suffers galvanic corrosion.'],
 ['Why is metal mesh embedded in composite skins?','To spread lightning current','To make them magnetic','To hold paint','To heat the cabin','Composite conducts poorly, so the mesh carries the current safely.'],
 ['What is a drawback of composite structure?','Impact damage can be hidden inside','It rusts quickly','It cannot carry tension','It melts at cruise altitude','Layers can separate with little visible sign on the surface.']]},
{id:'electric',title:'Bleed air or electricity',group:'Structure and systems',lab:'bleed',
 key:'The 787 takes shaft power from its engines rather than hot compressed air.',
 body:`<p>On most airliners, valves tap <strong>bleed air</strong> from the engine compressor. It leaves very hot and at high pressure. Coolers and valves reduce both before the air reaches the cabin packs, so some of the work done by the engine is thrown away.</p>
 <p>The 787 leaves that air in the engine. Large generators driven by the engine shafts supply electric compressors that bring in outside air and raise it only to the pressure needed. Electricity also starts the engines, heats the wing leading edges and powers the brakes.</p>
 <p>Boeing credited this design with fuel savings of about 3% and the removal of heavy hot-air ducts. The price is a very large electrical system with its own cooling, power electronics and failure modes.</p>
 <p>It is a trade-off, not a clear winner. The later 777X and 737 MAX both kept bleed air.</p>`,
 q:[['How is outside air supplied to a 787 cabin?','By electrically driven compressors','By engine bleed air','By oxygen bottles','Through opening windows','The 787 has dedicated cabin air compressors.'],
 ['Why does bleed air waste energy?','It is compressed more than needed, then throttled and cooled','It contains fuel','It is colder than outside air','It cannot be controlled','The engine does work on the air that is then discarded.'],
 ['Which aircraft kept engine bleed air after the 787?','777X','No later aircraft','Only gliders','787-10','The 777X and 737 MAX both use bleed air.']]},
{id:'controls',title:'Hydraulics and fly-by-wire',group:'Structure and systems',
 key:'Critical systems are duplicated, kept apart and built differently, so one fault cannot take them all.',
 body:`<p>Air loads on a large control surface can reach tonnes, far beyond a pilot’s strength. <strong>Hydraulics</strong> supply the force: fluid at 3,000 psi (5,000 psi on the 787) pushes pistons at each surface.</p>
 <p>In older designs, cables run from the control column to hydraulic valves. In <strong>fly-by-wire</strong>, sensors read the pilot’s input, computers work out the response and electrical signals drive the actuators. This saves weight, smooths the ride and allows envelope protection.</p>
 <p>Boeing keeps large, linked control columns and lets pilots push past the protections with extra force. Airbus uses sidesticks and hard limits in normal operation. Both approaches have good safety records.</p>
 <p>Three ideas make it safe:</p><ul><li><strong>Redundancy:</strong> several independent copies.</li><li><strong>Separation:</strong> they are routed apart, so one event cannot cut them all.</li><li><strong>Dissimilarity:</strong> different hardware, so they do not share a design flaw. Each 777 flight computer contains three types of processor.</li></ul>`,
 q:[['Why do the 777’s flight computers use three different processors?','So one design flaw cannot disable them all','To save money','To run passenger screens','To cool each other','This is dissimilar redundancy.'],
 ['What advantage does higher hydraulic pressure give?','Smaller, lighter actuators for the same force','Slower controls','No need for fluid','Quieter engines','Force = pressure × area, so more pressure allows less area.'],
 ['How does Boeing’s fly-by-wire philosophy treat envelope limits?','Pilots can override them with extra force','They can never be exceeded','There are no computers','Only the autopilot can turn','Boeing keeps the pilot’s final authority through soft limits.']]}
];
if (typeof module!=='undefined') module.exports={LESSONS};
