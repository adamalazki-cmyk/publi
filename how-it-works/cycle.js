import {section,temperaturePlot} from './sections.js'
import {makeRenderer} from './engine.js'
import {assemble,paths} from './machine.js'
import data from './propane.js'
const $=id=>document.getElementById(id),{min,max,round,sin,cos,PI,hypot}=Math
const clamp=(x,a,b)=>min(b,max(a,x)),mix=(a,b,f)=>a+(b-a)*f,frac=x=>x-Math.floor(x)
const icons={
 fluid:'M12 2C10 6 5 10 5 15a7 7 0 1 0 14 0c0-5-5-9-7-13M8 15q0 3 3 3',model:'M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
 diagram:'M3 3v18h18M6 16l4-9h6l4 9zM6 16h14',
 labels:'M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 full:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',close:'M5 5l14 14M5 19L19 5',
 play:'M7 4l12 8-12 8z',pause:'M8 5v14M16 5v14',plus:'M5 12h14M12 5v14',minus:'M5 12h14',home:'M4 5v5h5M4 10a8.4 8.4 0 1 1 .8 6',
 right:'M9 6l6 6-6 6',back:'M15 6l-6 6 6 6',
 evap:'M2 18h3V6a2 2 0 0 1 4 0v12a2 2 0 0 0 4 0V6a2 2 0 0 1 4 0v12h5',
 comp:'M3 6l14 3v6L3 18zM17 12h5M8 7v10M12 9v6M3 4v16',
 cond:'M5 19V4h14v16H5zM8 7h8L8 10h8l-8 4h8l-8 3h8M2 7h3M19 17h3',
 valve:'M3 9l18 11V9L3 20zM12 14V8M7 8h10a5 5 0 0 0-10 0z',
 balance:'M2 17a10 10 0 0 1 20 0M12 17l5-7M5 17h1M12 10v1M18 17h1',
 drag:'M5 7C-2 10 3 16 12 16s14-6 7-9M8 12l4 4-4 4M12 3v9'
}
function icon(name){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[name]+'" '+(name==='play'?'fill="currentColor"':name==='pause'?'stroke-width="3.5"':'')+'/></svg>'}
for(let id of ['model','fluid','diagram','labels','full','plus','minus','home','back'])$(id).insertAdjacentHTML('afterbegin',icon(id))
$('balance').innerHTML=icon('balance')+'Energy balance &amp; COP'
$('start').insertAdjacentHTML('afterbegin',icon('play'))
const names=['Evaporator','Compressor','Condenser','Expansion valve'],verbs=['Absorb heat','Raise pressure','Deliver heat','Reduce pressure'],colors=['#49d7ff','#b99bff','#ff9950','#669aff']
let showProfile=false,step=-1,scenario=data.cases[1],ph=false,scope=false,expanded=false,showLabels=true
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let running=!reduce,speed=1,t=0,last=0,dirty=true
const stage=$('stage'),world=$('world')
function button(parent,name,i,fn){
 const b=document.createElement('button');b.style.setProperty('--tone',colors[i]);b.innerHTML=name;b.onclick=fn;$(parent).append(b);return b
}
const pins=[],points=[]
names.forEach((n,i)=>{
 const fn=()=>select(i)
 const b=button('chapters',icon(['evap','comp','cond','valve'][i])+'<span>'+n+'<small>'+verbs[i]+'</small></span>'+icon('right'),i,fn);b.className='row'
 let pin=button('pins',n,i,fn)
 if(i===0||i===2){
  pin.innerHTML='<span>'+n+'<small>'+(i===0?'Heat from source':'Heat to network')+'</small></span>'
  pin.setAttribute('aria-label',n)
 }
 pins.push(pin);points.push(button('points',n,i,fn))
})
assemble()
const R=makeRenderer($('solid')),project=R.project
const layer=id=>$(id).getContext('2d'),flow=layer('flow'),lines=layer('lines'),chart=layer('chart')
const origin=()=>({yaw:.265,pitch:.387,zoom:1,focus:[0,2.27,0]})
let view=origin(),tween=null,W,H,moving=false
function canvasSize(ctx,w,h){
 let d=min(2,devicePixelRatio||1);ctx.canvas.width=round(w*d);ctx.canvas.height=round(h*d);ctx.setTransform(d,0,0,d,0,0)
}
function drawView(quick=false){
 if(ph||scope)return
 R.render(W,H,view,quick)
 lines.clearRect(0,0,W,H)
 let small=W<660,phone=innerWidth<=850
 const placed=[];const anchors=[[-4.04,3.51,1.36],[.34,3.22,-1.48],[4.04,3.51,1.36],[0,.83,2.94]]
 pins.forEach((b,i)=>{
 let [x,y]=project(anchors[i])
 let chosen=step===i
 b.hidden=!showLabels||x<0||x>W||y<0||y>H||(step>=0&&step<4&&!chosen)
 if(b.hidden)return
 const bw=b.offsetWidth/2+9,top=phone?85:104,bot=H-(phone?120:151)
 let px=x,py=y
 if(i===0||i===2){px=x+(i-1)*R.scale*.7;py=y-R.scale*1.8-20}
 if(i===1)py=y-R.scale*1.92-21
 if(i===3)py=y+R.scale*1.04+24
 if(small&&(step<0||step===4)){px=[bw,W/2,W-bw,W/2][i];if(i===1||i===3)py=i===1?Math.max(top,py-20):Math.min(bot,py+12);else py=max(top+37,py)}
 if(chosen) {px=W/2;py=i===3?bot:top}
 if(small&&i===1&&(step<0||step===4))py=top;
 px=clamp(px,bw,W-bw);py=clamp(py,top,max(bot,top))
 const clear=y=>placed.every(a=>Math.abs(a[0]-px)>a[2]+bw-12||Math.abs(a[1]-y)>40)
 if(!clear(py)){let pos=[py+42,py-42,py+84,py-84].find(y=>y>=top&&y<=bot&&clear(y));if(pos===undefined){b.hidden=true;return}py=pos}
 placed.push([px,py,bw])
 b.style.left=px+'px';b.style.top=py+'px'
 lines.lineWidth=1;lines.strokeStyle=colors[i]+'bd';lines.beginPath();lines.moveTo(x,y);lines.lineTo(x,y+(py-y)*.45);lines.lineTo(px,py);lines.stroke()
 circle(lines,x,y,8,colors[i]+'42');circle(lines,x,y,4,colors[i]);circle(lines,x,y,1.85,'#fff')
 })
 const tips=[
 [['Source in · 15 °C',[-5.6,3.29,-.45]],['Source out · 9 °C',[-5.6,1.05,-.45]]],
 [['Suction',[-1.08,3.73,-1.85]],['Discharge',[1.08,3.73,-1.85]]],
 [['Flow · '+(scenario.t-5)+' °C',[5.6,3.29,-.45]],['Return · '+(scenario.t-15)+' °C',[5.6,1.05,-.45]]],
 [['Filter-drier',[2.12,1.01,2.69]],['Actuator',[0,2.04,2.69]]]
 ]
 $('details').replaceChildren()
 if(showLabels&&tips[step]&&!quick&&view.zoom>1.15){
 for(let [name,p] of tips[step]){
 let [x,y]=project(p)
 if(x<14||x>W-14||y<65||y>H-88)continue
 let el=document.createElement('span');el.textContent=name;$('details').append(el)
 let dx=x<W/2?-1:1
 let px=clamp(x+dx*min(W*.14,100),el.offsetWidth/2+6,W-el.offsetWidth/2-6),py=clamp(y+(step===3?-1:y>H/2?1:-1)*min(75,H*.12),phone?92:110,H-126)
 let overlaps=[...$('pins').children,...$('details').children].some(b=>b!==el&&!b.hidden&&Math.abs(parseFloat(b.style.left)-px)<(b.offsetWidth+el.offsetWidth)*.5+5&&Math.abs(parseFloat(b.style.top)-py)<40)
 if(overlaps){el.remove();continue}
 el.style.left=px+'px';el.style.top=py+'px'
 lines.strokeStyle='#b9d0e2b0';lines.beginPath();lines.moveTo(x,y);lines.lineTo(px,py);lines.stroke();circle(lines,x,y,3,'#fff')
 }}
 dirty=true
}
function circle(c,x,y,r,col){c.beginPath();c.arc(x,y,r,0,PI*2);c.fillStyle=col;c.fill()}
function change(v){
 v.yaw+=2*PI*round((view.yaw-v.yaw)/(2*PI))
 if(reduce){view=v;drawView();return}
 tween={start:performance.now(),a:{...view},b:v}
}
function frameView(){
 let v=origin()
 if(step>=0&&step<4){
 v.focus=[[-4,2.22,.4],[0,2.55,-1.8],[4,2.22,.4],[0,1.34,2.69]][step]
 v.yaw=[-.48,.58,.48,-.38][step];v.pitch=[.22,.29,.22,.2][step]
 v.zoom=[1.37,1.85,1.37,2.32][step]*(W<620?1.33:1)
 }
 change(v)
}
function resize(){
 W=stage.clientWidth;H=stage.clientHeight;canvasSize(lines,W,H);canvasSize(flow,W,H)
 dirty=true;if(ph)drawChart();else drawView()
}
new ResizeObserver(resize).observe(stage)
const fingers=new Map()
let dragged=0,gap=0
function zoom(f){view.zoom=clamp(view.zoom*f,.54,4.2)}
function dist(){let [a,b]=fingers.values();return hypot(a[0]-b[0],a[1]-b[1])}
world.onpointerdown=e=>{
 if(e.target.closest('button'))return
 tween=null;world.setPointerCapture(e.pointerId);fingers.set(e.pointerId,[e.clientX,e.clientY])
 if(fingers.size===1)dragged=0
 if(fingers.size===2){gap=dist();dragged=20}
}
world.onpointermove=e=>{
 let p=fingers.get(e.pointerId);if(!p)return
 let x=e.clientX-p[0],y=e.clientY-p[1];dragged+=hypot(x,y)
 fingers.set(e.pointerId,[e.clientX,e.clientY])
 if(fingers.size===2){let d=dist();zoom(d/(gap||d));gap=d}
 else {view.yaw-=x*.008;view.pitch=clamp(view.pitch+y*.007,.045,1.44)}
 moving=true
}
world.onpointerup=world.onpointercancel=e=>{
 if(!fingers.delete(e.pointerId))return
 if(fingers.size)return
 moving=false;drawView()
 if(dragged<5&&e.type==='pointerup'){
 let r=world.getBoundingClientRect(),id=R.hit(e.clientX-r.x,e.clientY-r.y)
 if(id)select(id===5?3:id-1)
 }
}
let settle
function adjust(f=1,x=0,y=0){
 tween=null;zoom(f);view.yaw+=x;view.pitch=clamp(view.pitch+y,.045,1.44);drawView(true);clearTimeout(settle);settle=setTimeout(()=>drawView(),140)
}
world.onwheel=e=>{e.preventDefault();adjust(Math.exp(-clamp(e.deltaY,-130,130)*.0016))}
world.onkeydown=e=>{
 let acts={ArrowLeft:()=>adjust(1,-.15),ArrowRight:()=>adjust(1,.15),ArrowDown:()=>adjust(1,0,-.1),ArrowUp:()=>adjust(1,0,.1),'+':()=>adjust(1.2),'=':()=>adjust(1.2),'-':()=>adjust(.83),Home:()=>change(origin())}
 if(acts[e.key]){e.preventDefault();acts[e.key]()}
}
$('plus').onclick=()=>adjust(1.22);$('minus').onclick=()=>adjust(1/1.22)
$('home').onclick=()=>{if(step>=0)select(-1);else change(origin())}
$('labels').onclick=()=>{showLabels=!showLabels;$('labels').setAttribute('aria-pressed',showLabels);drawView()}
function expand(){
 expanded=!expanded;stage.classList.toggle('expanded',expanded);$('full').innerHTML=icon(expanded?'close':'full')
 $('full').title=expanded?'Exit expanded view':'Expand viewer';$('full').setAttribute('aria-label',$('full').title);document.body.style.overflow=expanded?'hidden':'';resize()
}
$('full').onclick=expand
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(expanded)expand();else if(step>=0)select(-1)}})
function play(){let b=$('play');b.innerHTML=icon(running?'pause':'play');b.title=running?'Pause flow':'Play flow';b.setAttribute('aria-label',b.title)}
play();$('play').onclick=()=>{running=!running;play()}
$('speed').onclick=()=>{speed=speed===1?2:speed===2?.5:1;$('speed').textContent=speed+'×'}
function mode(d,fluid=false){
 scope=fluid;showProfile=false;$('profile').hidden=true;stage.classList.toggle('scope',scope);$('scope').hidden=!scope
 $('fluid').setAttribute('aria-pressed',scope)
 if(scope&&(step<0||step===4)){document.querySelector('aside').scrollTop=0;step=0;$('lesson').hidden=false;$('overview').hidden=true;lesson()}
 if(scope){scopeLabels();for(let j=0;j<4;j++)for(let b of [pins[j],points[j]])b.setAttribute('aria-pressed',j===step)}

 if(!scope)$('hint').hidden=false;ph=d;stage.classList.toggle('ph',d);world.hidden=$('labels').hidden=$('zoom').hidden=d||scope;$('plot').hidden=!d
 $('model').setAttribute('aria-pressed',!d&&!scope);$('diagram').setAttribute('aria-pressed',d);$('hint').textContent=scope?'Schematic section · R290':d?'Select a process to inspect it':'Drag to rotate · Scroll to zoom'
 resize();if(!d&&!scope)frameView()
 else tween=null
}
$('fluid').onclick=()=>mode(false,true)
const sw=names.map((n,i)=>button('switches',n,i,()=>select(i)))
const namesLong=['Plate evaporator','Reciprocating compressor','Plate condenser','Electronic expansion valve']
const phases=['Liquid + vapour','Superheated vapour','Hot vapour','Subcooled liquid']
function caption(i){
 const {points:p,t:T,quality}=scenario
 return [
 'Source water cools from 15 to 9 °C as R290 boils at 5 °C.',
 'Motor work raises the pressure of the trapped vapour. Pressure differences open the reeds.',
 'R290 condenses at '+T+' °C as network water warms from '+(T-15)+' to '+(T-5)+' °C.',
 'A pressure drop at nearly constant enthalpy flashes '+quality+'% of the refrigerant mass into vapour.'
 ][i]
}
$('profile').onclick=()=>{showProfile=!showProfile;scopeLabels();dirty=true}
function scopeLabels(){
 const hx=step===0||step===2
 if(!hx)showProfile=false
 $('profile').hidden=!hx
 $('profile').textContent=showProfile?'Component cutaway':'Temperature profile'
 $('profile').setAttribute('aria-pressed',showProfile)
 $('hint').hidden=hx

 const a=scenario.points[step],b=scenario.points[(step+1)%4]
 $('inside').textContent=namesLong[step]
 $('duty').textContent=step===3?'h ≈ constant':Math.abs(b[0]-a[0]).toFixed(1)+' kJ/kg '+['absorbed','work input','released'][step]
 $('exchange').textContent=caption(step)
 $('ends').innerHTML=[step,(step+1)%4].map((j,k)=>{
 let [,p,T]=scenario.points[j]
 return `<div><strong style="--tone:${['#71bcff','#6de5ff','#ff996c','#ffd479'][j]}">R290 ${k?'out':'in'} · ${phases[j]}</strong><small>${T} °C · ${p.toFixed(2)} bar abs</small></div>`
 }).join('')
 $('macro').setAttribute('aria-label',namesLong[step]+'. '+caption(step)+' Refrigerant enters as '+phases[step].toLowerCase()+' and leaves as '+phases[(step+1)%4].toLowerCase()+'.')
 if(showProfile){
 const water=step===0?scenario.source:scenario.sink
 let summary='Minimum temperature difference '+water.approach.toFixed(1)+' K · '+water.ratio.toFixed(2)+' kg of water per kg of R290'
 $('exchange').textContent=summary
 $('macro').setAttribute('aria-label','Counterflow temperature profile from the cold end to the hot end, by fraction of total heat duty. '+caption(step)+' '+summary)
 }
 sw.forEach((b,i)=>b.setAttribute('aria-pressed',step===i))
}
$('model').onclick=()=>mode(false);$('diagram').onclick=()=>mode(true)
$('temp').onchange=()=>{scenario=data.cases[$('temp').selectedIndex];lesson();dirty=true;drawChart()}
$('start').onclick=()=>select(0);$('back').onclick=()=>select(-1);$('balance').onclick=()=>select(4)
$('prev').onclick=()=>select(step-1);$('next').onclick=()=>select(step===4?-1:step+1)
function select(i){
 if(expanded&&!scope)expand()
 step=i;lesson();$('overview').hidden=i>=0;$('lesson').hidden=i<0
 document.querySelector('aside').scrollTop=0
 for(let j=0;j<4;j++)for(let b of [pins[j],points[j]])b.setAttribute('aria-pressed',j===i)
 if(i===4)mode(true);else if(i===-1)mode(false);else if(scope)scopeLabels();else if(!ph)frameView();else drawChart()
 if(innerWidth<=850&&!expanded)(i<0?document.querySelector('header'):stage).scrollIntoView({block:'start',behavior:reduce?'instant':'smooth'})
 dirty=true
}
function sources(){
 return `<details class="method"><summary>Sources</summary>
 <a href="https://coolprop.org/fluid_properties/fluids/n-Propane.html" target="_blank" rel="noopener">CoolProp · propane properties</a>
 <a href="https://www.swepgroup.com/content/dam/swep/swepweb/support/swep-library/handbooks/SWEP-refrigeration-handbook-EN.pdf#page=87" target="_blank" rel="noopener">SWEP · refrigeration handbook (PDF)</a>
 <a href="https://media.copeland.com/d77c4664-49aa-4b08-b0fb-b16d00375c17/AE102-Refrigeration%20System%20Components.pdf#page=5" target="_blank" rel="noopener">Copeland · compressor operation (PDF)</a>
 <a href="https://www.danfoss.com/en-gb/products/dcs/valves/electric-expansion-valves/ets-electric-expansion-valves/" target="_blank" rel="noopener">Danfoss · electronic expansion valves</a></details>`
}
function lesson(){
 if(step<0)return
 const {points:p,cop,quality,t:T}=scenario
 $('step').textContent=step<4?'Stage '+(step+1)+' of 4':'Cycle summary'
 $('prev').textContent=step===0?'Overview':'Previous'
 $('next').textContent=step===4?'Finish':step===3?'Energy balance':'Next stage'
 const read=$('reading');read.style.setProperty('--tone',colors[step]||colors[0])
 if(step===4){
 read.innerHTML=`<h2>Energy balance</h2><p>For every 1 kWh of work supplied to the refrigerant, the evaporator collects ${(cop-1).toFixed(2)} kWh from the source.</p>
 <div id="energy"><strong>${cop} kWh</strong> of heat delivered<div><b style="width:${100-100/cop}%"></b><i></i></div><span style="color:#50d2fc">Source heat · ${(cop-1).toFixed(2)} kWh</span><span style="color:#c7adff">Compression work · 1 kWh</span></div>
 <h3>Heating COP = ${cop}</h3><p>The coefficient of performance (COP) is the heat delivered divided by the work supplied. Try changing the condensing temperature. A greater temperature lift requires more work per unit of heat delivered.</p>
 <small class="note">Illustrative R290 (propane) cycle</small>${sources()}`
 return
 }
 const descriptions=[
 'Source water cools from 15 to 9 °C. Heat passes through thin metal plates to the colder R290 in alternating channels. The fluids travel in opposite directions and stay separate.',
 'An electric motor turns the crankshaft. On the downstroke, gas left in the cylinder expands before the inlet reed opens. On the upstroke, the piston compresses the trapped vapour until the discharge reed opens.',
 `Network water enters at ${T-15} °C and leaves at ${T-5} °C. Across the plates, hot R290 cools to ${T} °C, condenses at that temperature and releases latent heat to the water.`,
 'Subcooled liquid passes through a filter-drier. The controller uses evaporator outlet pressure and temperature to estimate superheat. A stepper motor adjusts the needle opening to regulate refrigerant flow.'
 ]
 const detail=[
 ['Why does it boil at 5 °C?',`At 5.51 bar absolute, R290 boils at 5 °C. As the liquid boils, it absorbs latent heat at nearly constant temperature. After the last liquid evaporates, another 5 K of heating gives dry, superheated vapour.`],
 ['Why compress a vapour?',`Vapour compresses readily. Liquid entering the compressor can damage it. At the higher pressure, the refrigerant condenses at ${T} °C, hot enough to heat the network water. The vapour leaves the compressor at ${p[2][2]} °C.`],
 ['Why keep cooling the liquid?',`The liquid cools a further 3 K below ${T} °C. This subcooling helps keep vapour bubbles out of the liquid line feeding the expansion valve.`],
 ['Where does the cooling come from?',`Pressure falls at nearly constant specific enthalpy. About ${quality}% of the mass flashes into vapour. The energy for evaporation comes from the refrigerant itself, cooling the mixture to 5 °C.`]
 ][step]
 let a=p[step],b=p[(step+1)%4],states=['Liquid + vapour','Cool vapour','Hot vapour','Liquid']
 read.innerHTML=`<div class="kicker">${verbs[step]}</div><h2>${names[step]}</h2><p>${descriptions[step]}</p>
 <figure><button id="glassButton" title="Explore component cutaway" aria-label="Explore component cutaway"><canvas id="glass" aria-label="Component section showing the change from ${states[step]} to ${states[(step+1)%4]}"></canvas>${icon("full")}</button><figcaption><span>${states[step]}</span><span>${states[(step+1)%4]}</span></figcaption></figure>
 <table><thead><tr><th>R290</th><th>Inlet</th><th>Outlet</th></tr></thead>
 <tbody>${['Temperature (°C)','Pressure (bar abs)','Enthalpy (kJ/kg)'].map((n,i)=>'<tr><td>'+n+'</td><td>'+a[2-i].toFixed(i===1?2:1)+'</td><td>'+b[2-i].toFixed(i===1?2:1)+'</td></tr>').join('')}</tbody></table>
 <small class="note">Illustrative R290 cycle</small>
 <h3>${detail[0]}</h3><p>${detail[1]}</p>`
 $('glassButton').onclick=()=>{mode(false,true);if(innerWidth<=850&&!expanded)stage.scrollIntoView({block:'start'})}
}
// Resample the centre lines by arc length so that flow follows each bend.
for(let route of paths){
 let {path}=route,len=0,d=[0]
 for(let i=1;i<path.length;i++){len+=hypot(...path[i].map((x,k)=>x-path[i-1][k]));d.push(len)}
 route.sample=f=>{let i=1,x=clamp(f,0,1)*len;while(i<d.length-1&&d[i]<x)i++
 return path[i].map((z,k)=>mix(path[i-1][k],z,(x-d[i-1])/(d[i]-d[i-1])))}
 route.len=len
}
function animateFlow(){
 flow.clearRect(0,0,W,H);let s=R.scale
 flow.globalCompositeOperation='lighter'
 for(let {sample,len,r,kind} of paths){
 let vap=kind==='suction'||kind==='discharge',cold=kind==='suction'||kind==='flash'
 let utility=kind==='source'||kind==='network'
 let count=round(len*(vap?9:17))
 for(let i=0;i<count;i++){
 let f=frac(i*.618034+t*(vap?1.18:.73)/len),a=project(sample(f))
 let rad=(vap?.011:.018)+.021*frac(i*.293)
 if(!R.visible(a,r+.025))continue
 let x=a[0]+sin(i*27+t*2)*s*r*.62,y=a[1]+cos(i*47+t*2)*s*r*.62
 circle(flow,x,y,max(.72,s*rad),utility?'#fff9':cold?'#c1e9ff95':'#ffdfa88f')
 }
 for(let i=0;i<(utility?1:5);i++){
 let f=frac(i/5+t*(utility?.34:.94)/len),a=project(sample(f)),b=project(sample(f+.19/len))
 if(!R.visible(a,r+.025))continue
 let theta=Math.atan2(b[1]-a[1],b[0]-a[0])
 flow.save();flow.translate(a[0],a[1]);flow.rotate(theta)
 flow.strokeStyle='#fffc';flow.lineWidth=max(1.3,s*.035);flow.lineJoin='round';flow.beginPath();flow.moveTo(-s*.08,-s*.077);flow.lineTo(s*.035,0);flow.lineTo(-s*.08,s*.077);flow.stroke();flow.restore()
 }
 }
 for(let side of [-1,1]){
 let x=side*4.04,cold=side<0
 for(let j=-3;j<=3;j++)for(let i=0;i<21;i++){
 let wet=j%2!==0,a=frac(i*.618+j*.173-t*side*(wet?-.24:.336)),p=project([x+.176*j+.022*sin(i*64+t*4),.99+2.49*a,1.35])
 if(!R.visible(p,.058))continue
 let rad=(.013+frac(i*.414+j*.18)*.027)*s
 if(wet){
  if(i%2===0)circle(flow,p[0],p[1],max(.64,rad*.48),'#c9ffff80')
  continue
 }
 if(a<.52&&cold){flow.strokeStyle='#a4faffbb';flow.lineWidth=max(.7,s*.012);flow.beginPath();flow.arc(p[0],p[1],rad*1.3,0,PI*2);flow.stroke()}
 else circle(flow,p[0],p[1],max(.64,rad*(cold?.61:a<.42?.35:.47+(.98-a)*2)),a<.42?'#fff6':'#ffffffa6')
 }
 for(let j=-3;j<=3;j++){
  const sign=j%2!==0?side:-side
  const a=frac(t*(j%2!==0?.24:.336))
  let pos=[x+.176*j,2.24+sign*(a-.5)*2.1,1.346],p=project(pos)
  if(!R.visible(p,.035))continue
  const p1=project([pos[0]-.046,pos[1]-.09*sign,pos[2]]),p2=project([pos[0]+.046,pos[1]-.09*sign,pos[2]])
  flow.strokeStyle='#fff';flow.lineWidth=max(1,s*.022)
  flow.beginPath();flow.moveTo(...p1.slice(0,2));flow.lineTo(...p.slice(0,2));flow.lineTo(...p2.slice(0,2));flow.stroke()
 }
 }
 flow.globalCompositeOperation='source-over'
}
function sight(){
 if(!scope&&$('glass'))section($('glass'),t,step,scenario,true)
 if(scope)(showProfile?temperaturePlot:section)($('macro'),t,step,scenario)
}
function drawChart(){
 const w=$('chart').clientWidth,h=$('chart').clientHeight
 if(!w||!h)return
 const c=chart,compact=w<550
 if(c.canvas.width!==round(w*min(2,devicePixelRatio||1))||c.canvas.height!==round(h*min(2,devicePixelRatio||1)))canvasSize(c,w,h);else c.clearRect(0,0,w,h)
 let l=compact?30:60,r=w-(compact?14:28),top=compact?28:44,base=h-(compact?38:55)
 const X=x=>l+(x-110)/650*(r-l),Y=y=>base-(base-top)*Math.log(y/2.8)/Math.log(50/2.8)
 function trace(ps,col,lw,fill){
 c.beginPath();for(let [x,y] of ps)c.lineTo(x,y);c.strokeStyle=col;c.lineWidth=lw;c.stroke();if(fill){c.fillStyle=fill;c.fill()}
 }
 function label(s,x,y,a='center',color='#adbcc7'){c.font=(compact?11:13)+'px system-ui';c.fillStyle=color;c.textAlign=a;c.fillText(s,x,y)}
 for(let x=200;x<760;x+=100){trace([[X(x),top],[X(x),base]],'#ffffff19',1);label(x,X(x),base+15)}
 for(let y of [3,5,10,20,40]){trace([[l,Y(y)],[r,Y(y)]],'#ffffff19',1);label(y,l-6,Y(y)+4,'right')}
 label('Pressure (bar abs, log scale)',l,top-11,'left');label('Specific enthalpy (kJ/kg)',(l+r)/2,h-3)
 c.save();c.beginPath();c.rect(l,top,r-l,base-top);c.clip();trace([...data.sat.map(([p,a])=>[X(a),Y(p)]),...data.sat.map(([p,a,b])=>[X(b),Y(p)]).reverse()],'#96aab8',1.5,'#7b98bd1c')
 c.restore();if(!compact){label('Liquid',X(189),Y(30));label('Liquid + vapour',X(485),Y(9.7));label('Vapour',X(710),Y(5))}
 const p=scenario.points.map(([x,y])=>[X(x),Y(y)])
 if(dirty)$('cop').textContent='COP '+scenario.cop
 for(let i=0;i<4;i++){
 let a=p[i],b=p[(i+1)%4],col=colors[i]
 trace([a,b],col,step===i?5:2.6)
 let mid=a.map((v,k)=>mix(v,b[k],.5)),button=points[i]
 if(dirty){button.textContent=compact?['Heat in','Compress','Heat out','Expand'][i]:['Evaporator · source heat in','Compressor','Condenser · heat to network','Expansion valve'][i];button.setAttribute('aria-label',names[i])
 button.style.left=clamp(mid[0]+[0,compact?48:69,0,compact?-43:-80][i],button.offsetWidth/2,w-button.offsetWidth/2)+$('chart').offsetLeft+'px'
 button.style.top=mid[1]+[compact?15:24,0,compact?-15:-24,0][i]+$('chart').offsetTop+'px'
 }
 let dot=frac(t*.27)
 circle(c,...a,5,'#e3f0ff')
 circle(c,mix(a[0],b[0],dot),mix(a[1],b[1],dot),4,col)
 }
}
function tick(now){
 let dt=min(.08,(now-last)/1000);last=now
 if(running)t+=dt*speed
 if(tween){
 let {a,b,start}=tween,f=clamp((now-start)/650,0,1),e=f*f*(3-2*f)
 for(let k of ['yaw','pitch','zoom'])view[k]=mix(a[k],b[k],e)
 view.focus=a.focus.map((x,i)=>mix(x,b.focus[i],e))
 drawView(f<1);if(f===1)tween=null
 }else if(moving){drawView(true);moving=false}
 if(dirty||running){if(ph)drawChart();else if(!scope)animateFlow();sight();dirty=false}
 requestAnimationFrame(tick)
}
resize();requestAnimationFrame(tick)
