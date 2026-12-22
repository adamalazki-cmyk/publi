// Component sections. Coordinates are deliberately magnified to show the flow paths.
// Tracers indicate direction, not speed, density, mass quality or void fraction.
const {abs,cos,sin,PI,max,min,sqrt}=Math
const frac=x=>x-Math.floor(x),sat=x=>min(1,max(x,0))
const chrome=['#354656','#91a7b9','#e6f3fd','#9eafbf','#526475','#23303d','#7b92a6']
const steel=['#253241','#5b7085','#92a6b8','#445668','#222e3b','#3a4d60']
const brass=['#6b370f','#d99c49','#ffe2a3','#ce863d','#904b1f','#603116','#c18750']
const ice='#63deff',flame='#ff9462',gold='#ffd479',mint='#61f0cb',rose='#ff928e',silver='#dbe7ef'
const dark='#0a111a'
function draw(c,t,step,example,small,mini){
 const {t:T,points:p,quality}=example
 const fs=mini?0:small?27:21
 function grad(x,y,X,Y,colors){
  let g=c.createLinearGradient(x,y,X,Y)
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
  return g
 }
 function rect(x,y,w,h,color,r=0,outline){
  c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
  if(outline){c.strokeStyle=outline;c.lineWidth=1.3;c.stroke()}
 }
 function metal(x,y,w,h,palette=chrome,vertical=false,r=2){
  rect(x,y,w,h,grad(x,y,vertical?x+w:x,vertical?y:y+h,palette),r,'#030911bd')
 }
 function line(a,color,width=1,closed=false){
  c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  if(closed){c.closePath();c.fillStyle=color;c.fill()}else{c.strokeStyle=color;c.lineWidth=width;c.stroke()}
 }
 function disc(x,y,r,col){c.beginPath();c.arc(x,y,r,0,2*PI);c.fillStyle=col;c.fill()}
 function bolt(x,y,r=8){
  disc(x,y,r+2,dark);disc(x,y,r,grad(x-r,y-r,x+r,y+r,chrome))
  const q=[];for(let i=0;i<6;i++)q.push(x+r*.51*cos(i*PI/3),y+r*.51*sin(i*PI/3))
  line(q,'#1a2736',0,true)
 }
 function text(str,x,y,col=silver,k=1,align='center',weight=550){
  if(mini)return
  c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.font=weight+' '+fs*k+'px Arial, sans-serif';c.fillText(str,x,y)
 }
 function leader(str,x,y,ax,ay,side,col=silver){
  if(mini)return
  const d=side==='left'?1:-1
  line([x,y+fs*.72,ax-24*d,y+fs*.72,ax,ay],'#a5bfd08c',1.6)
  disc(ax,ay,4,col);text(str,x,y,col,.96,side)
 }
 function arrow(x,y,angle,col='#fff',scale=1){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale)
  line([-12,-9,3,0,-12,9],col,4);c.restore()
 }
 function bubble(x,y,r){
  disc(x,y,r,'#c2eeff26');c.strokeStyle='#ddfaffb5';c.lineWidth=1.1;c.stroke()
  disc(x-r*.32,y-r*.42,r*.21,'#fff')
 }
 function port(x1,x2,y,palette,dir,gas,openness=1){
  let a=min(x1,x2),b=max(x1,x2),len=b-a
  metal(a,y-28,len,56,chrome)
  rect(a,y-20,len,40,grad(a,y-20,a,y+20,palette))
  for(let i=0;i<38;i++){
   let x=a+frac(i*.618+dir*(openness?t*.42:0))*len,dy=frac(i*.3134)*34-17
   if(gas===2&&i%3===0)bubble(x,y+dy*.85,2+frac(i*.327)*3)
   else if(gas===1)disc(x,y+dy,1+frac(i*.374)*1.25,'#fff9')
   else rect(x,y+dy,4+i%6,1.8,'#ffffff66')
  }
  let j=x1<x2?1:-1
  rect(a,y-20,len,40,'rgba(5,14,26,'+(1-openness)*.42+')')
  for(let [d,w,h] of [[5,8,30],[15,8,33],[24,8,35],[36,7,35],[49,5,30]]){
   let x=x1+j*d;metal(x-w/2,y-h,w,2*h,d===36?steel:chrome)
  }
  if(openness>.01)for(let i=0;i<2;i++){
   // Port geometry is measured from x1, which may be the right-hand end.
   // Convert the absolute fluid direction into that local axis for both motion and heading.
   let f=frac(t*.62*dir*j+i*.5)
   arrow(x1+j*(63+f*(len-74)),y,dir>0?0:PI,'#fffffff0',.91)
  }
 }
 const blue=['#00467f','#139ae0','#0961aa'],mist=['#0a3655','#25789e','#103c61'],hot=['#5c2115','#d85124','#77321c'],liquid=['#a9540e','#ffac26','#a34b0a'],water=['#075553','#1aa598','#15494d'],network=['#711e2b','#da5150','#8c3039']
 function exchanger(evap){
  // One neighbouring pair of channels. Both header plenums are outside this section.
  const wall=y=>410+5*Math.cos((y-40)*PI/20)
  const left=evap?water:hot,right=evap?mist:network
  const head=evap?mint:flame,tail=evap?ice:rose
  metal(249,12,322,456,steel,false,16)
  rect(260,19,300,442,'#101b26',13,'#afc1cc')
  for(let s of [-1,1]){
   for(let k=0;k<6;k++)metal(410+s*(106+k*9)-4,23,8,434,k%2?chrome:steel,true,4)
   metal(s<0?226:568,37,26,406,steel,true,5)
   for(let y of [60,155,240,325,420])bolt(410+s*171,y,7)
  }
  for(let y of [33,447]){
   metal(243,y-12,334,24,chrome)
   for(let x of [265,305,515,555])bolt(x,y,7)
  }
  port(37,344,99,left,1,evap?0:1)
  port(37,344,381,evap?water:liquid,-1,0)
  port(783,476,99,right,1,evap?1:0)
  port(783,476,381,evap?blue:network,-1,evap?2:0)
  // Inlet on upper left and lower right. The water and R290 never share a path.
  for(let s of [-1,1]){
   const ref=evap?s>0:s<0,x=s<0?310:410,xc=x+50,dir=-s
   c.save()
   c.beginPath();c.moveTo(xc+s*50,79);c.lineTo(xc+s*50,401)
   for(let y=401;y>=79;y-=2)c.lineTo(wall(y)+s*9,y)
   c.closePath();c.clip()
   let colors=ref?(evap?['#0b3349','#145b7b','#0987cb','#0561c2']:['#802a15','#ad3913','#e67314','#ffa31a']):(evap?['#189f90','#066562']:['#d94344','#923d45'])
   rect(x,77,100,326,grad(0,79,0,401,colors))
   // Chevron corrugations behind the section.
   for(let y=64;y<408;y+=21){
    line([x,y,xc,y+21*s,x+100,y],'#05152738',6)
    line([x,y-3,xc,y+21*s-3,x+100,y-3],'#e2f7ff33',2)
   }
   if(ref){
    // Liquid films wet the metal walls, thinning as the liquid boils.
    for(let d of [-1,1]){
     let edge=xc+d*50,a=[edge,410,edge,70]
     for(let y=70;y<=410;y+=3){
      let f=sat((y-(evap?134:151))/(evap?267:206))
      let width=(evap?42:65)*f**1.55
      a.push(edge-d*(width+f*(4*sin(y*.13-dir*t*6)+3*cos(y*.19-dir*t*7))),y)
     }
     line(a,evap?'#159effb8':'#ffb720d9',0,true)
    }
   }
   for(let j=0;j<155;j++){
    let v=frac(j*.618+t*(.2+.11*frac(j*.75))),y=79+322*(dir>0?v:1-v)
    let x0=xc+41*sin(j*61.3)+sin(7*v+j)*4
    if(!ref){rect(x0,y,2,5+j%10,'#e8ffff55');continue}
    let f=sat((y-130)/230)
    if(y<131||frac(j*.374)>f)disc(x0,y,.9+frac(j*.739)*1.7,'#fff9')
    else if(evap)bubble(x0,y,2+frac(j*.724)*(8-5*f))
    else if(y<358)disc(x0,y,1+frac(j*.821)*4*f,'#ffe9a8ca')
    else rect(x0,y,2,7,'#fff7')
   }
   rect(x,77,100,326,grad(x,0,x+100,0,['#00111f88','#fff0','#fff0','#00111f70']))
   for(let j=0;j<2;j++){
    let f=frac(t*.36+j/2),y=111+258*(dir>0?f:1-f)
    arrow(xc+5*s,y,dir*PI/2,'#fff',1.2)
   }
   c.restore()
   for(let y of [61,419])metal(x,y-17,100,34,steel)
   metal(s<0?298:510,119,12,242,chrome,true)
  }
  for(let [off,width,col] of [[0,21,'#243447'],[0,15,'#9bacbc'],[-4,4,'#ecf7ff'],[5,3,'#4a5b6d']]){
   let a=[];for(let y=46;y<=434;y+=2)a.push(wall(y)+off,y);line(a,col,width)
  }
  // Heat arrows across the separating plate. These are energy, not fluid tracers.
  for(let y of [167,240,313]){
   let a=[];for(let x=380;x<439;x++)a.push(x,y+4*sin((x-380)*.25-t*5)*sin(PI*(x-380)/59))
   line(a,'#412404b0',8);line(a,'#ffdf83',4);arrow(440,a.at(-1),0,'#ffdf83',.88)
  }
  const ends=evap?[
   ['Source water in','15 °C'],['Source water out','9 °C'],['R290 vapour out','10 °C'],['R290 mixture in','5 °C']
  ]:[['R290 vapour in',p[2][2]+' °C'],['R290 liquid out',p[3][2]+' °C'],['Network flow',T-5+' °C'],['Network return',T-15+' °C']]
  for(let [i,[name,temp]] of ends.entries()){
   let x=i<2?115:705,y=i%2?444:34
   text(name,x,y-15,i<2?head:tail,small?.92:.97)
   text(temp,x,y+14,'#f3f9ff',1.04)
  }
  leader('Metal plate',16,202,408,197,'left')
  leader('Heat transfer',804,252,437,240,'right',gold)
 }
 function compressor(){
  // Single cylinder example with a slider-crank and passive suction/discharge reeds.
  // Approximate valve timing uses a polytropic pV^n in the trapped gas only.
  const theta=frac(t/6.8+.18)*PI*2,throwR=51,L=133,cy=394
  const cx=410+throwR*sin(theta),y=cy-throwR*cos(theta)
  const pin=y-sqrt(L*L-(cx-410)**2),crown=pin-68
  const down=theta<PI,V=crown-135,Vmin=7,Vmax=109
  const ratio=p[2][1]/p[1][1],n=1.15
  const raw=down?ratio*(Vmin/V)**n:(Vmax/V)**n
  const fill=down&&raw<1,deliver=!down&&raw>ratio,z=sat((raw-1)/(ratio-1))
  const state=down?(fill?'Suction':'Re-expansion'):(deliver?'Discharge':'Compression')
  const liftIn=fill?min(1,abs(sin(theta))*3,(1-raw)*6):0
  const liftOut=deliver?min(1,abs(sin(theta))*3,(raw-ratio)*3):0
  rect(251,43,318,306,'#0e1721',20,'#6a859c')
  for(let i=0;i<11;i++)metal(242,140+i*15,336,11,steel)
  metal(258,38,304,278,steel,true,20)
  rect(278,62,264,248,'#0a1722',12)
  metal(235,32,350,25,chrome,false,7)
  for(let x of [258,304,516,562])bolt(x,44)
  port(36,367,91,mist,1,1,liftIn);port(784,453,91,hot,1,1,liftOut)
  metal(397,57,26,60,steel,true)
  for(let [x,a,col,open] of [[350,1,'#1974a8',liftIn],[470,-1,'#b5411d',liftOut]]){
   rect(x-29,71,58,66,col,6)
   if(open)for(let j=0;j<24;j++)disc(x+sin(j*167)*14,83+frac(t*a*1.83+j*.618)*54,1.5,'#fffc')
  }
  rect(300,135,220,181,'#09121b')
  const hue=[0,0,0].map((_,i)=>Math.round([24,142,199][i]*(1-z)+[244,85,32][i]*z))
  const gas='rgb('+hue.join(',')+')'
  rect(300,135,220,V,gas)
  rect(300,135,220,V,grad(300,0,520,0,['#08131d99','#fff2','#08131d88']))
  c.save();c.beginPath();c.rect(301,135,218,V);c.clip()
  for(let j=0;j<110;j++){
   let x=306+208*frac(j*.617+sin(t*1.5+j)*.047)
   let py=135+V*frac(j*.361+cos(j+t*2)*.11)
   disc(x,py,1.1+frac(j*.279)*1.7,'#fff9')
  }
  c.restore()
  for(let x of [279,520])metal(x,135,21,176,chrome,true)
  for(let [a,b] of [[250,333],[367,453],[487,570]])metal(a,117,b-a,18,chrome)
  for(let [x,d,opening] of [[350,1,liftIn],[470,-1,liftOut]]){
   let py=d>0?136:116
   line([x-d*38,py,x-d*14,py+d*opening*6,x+d*30,py+d*opening*17],'#132230',7)
   line([x-d*38,py,x-d*14,py+d*opening*6,x+d*30,py+d*opening*17],'#f5e4bc',4)
   bolt(x-d*38,py,4)
   if(opening>.08)arrow(x,126+d*5,d*PI/2,'#fff',.77)
  }
  // Crankcase, piston rings, connecting rod and crank pin.
  rect(278,308,264,165,'#0a111b',32,'#415368')
  disc(410,cy,80,'#14202d');disc(410,cy,74,grad(340,335,485,460,steel));disc(410,cy,66,'#101c27')
  for(let i=0;i<6;i++)bolt(410+54*cos(theta+i*PI/3),cy+54*sin(theta+i*PI/3),6)
  line([410,cy,cx,y],'#9aafc3',34);bolt(410,cy,20)
  metal(301,crown,218,84,chrome,true,5)
  for(let a of [9,18,27]){rect(302,crown+a,216,5,'#1c252e');rect(302,crown+a,216,1,'#e1f2ff')}
  rect(348,crown+42,124,43,'#172431',12)
  line([410,pin,cx,y],'#243545',38);line([410,pin,cx,y],'#b9ccdc',30);line([410,pin,cx,y],'#526276',17)
  for(let [a,b] of [[410,pin],[cx,y]]){disc(a,b,24,grad(a-23,b-18,a+23,b+18,chrome));bolt(a,b,16)}
  for(let s of [-1,1])for(let b of [333,449])bolt(410+s*110,b)
  text('Suction',115,31,ice,1.06);text('Discharge',705,31,flame,1.06)
  leader('Inlet reed',18,165,338,136+liftIn*6,'left',ice)
  leader('Outlet reed',802,165,482,116-liftOut*6,'right',flame)
  leader('Piston',18,272,329,crown+34,'left')
  leader('Connecting rod',802,308,(410+cx)/2,(pin+y)/2,'right')
  leader('Crankshaft',18,410,410,cy,'left')
  text(state,693,413,'#decfff',1.02)
  for(let j=0;j<4;j++)rect(605+j*45,442,39,5,['Re-expansion','Suction','Compression','Discharge'][j]===state?'#bd9eff':'#485161',2)
 }
 function valve(){
  // Fixed opening at a steady operating point. The controller varies lift with load.
  const brass2=['#492b10','#bf7f30','#f8c978','#9c591b','#563213']
  metal(298,180,224,266,brass,true,25)
  metal(270,226,280,198,brass2,false,24)
  metal(318,20,184,162,steel,true,17)
  for(let i=0;i<10;i++)metal(314,32+i*13,192,9,steel)
  metal(299,157,222,33,chrome,false,7)
  for(let x of [316,504])bolt(x,173)
  metal(329,194,162,32,brass,true)
  rect(346,38,128,119,dark,5)
  for(let k of [-1,1]){
   for(let j=0;j<11;j++)metal(391+k*44,48+j*9,38,8,brass)
  }
  metal(389,49,42,166,chrome,true)
  for(let j=0;j<13;j++)line([389,60+j*7,431,55+j*7],'#334756',3)
  metal(373,144,74,70,steel,true,8)
  // Seat above the outlet plenum. The needle divides the flow around its tip.
  rect(328,222,164,91,grad(328,225,491,225,liquid),8)
  rect(327,343,165,62,grad(318,345,318,405,blue),12)
  rect(391,296,38,68,grad(0,300,0,356,['#ffaf32','#ffd990','#87e4ff','#139fff']))
  port(43,350,265,liquid,1,0);port(777,471,374,blue,1,2)
  for(let [x,y] of [[253,265],[567,374]])metal(x-20,y-40,40,80,brass)
  for(let s of [-1,1]){
   const poly=[410+s*86,302,410+s*36,302,410+s*19,322,410+s*19,346,410+s*86,346]
   line(poly,grad(0,301,0,347,chrome),0,true)
  }
  metal(388,190,44,95,chrome,true)
  line([382,257,438,257,438,282,410,328,382,282],grad(382,0,438,0,chrome),0,true)
  for(let j=0;j<95;j++){
   let f=frac(j*.618+t*.51),s=j%2?1:-1
   let y=246+f*143
   const a=frac(j*.631)
   // Bound each streamline to the clearance between the cone and both seat edges.
   const inner=y<282?29:max(0,(328-y)*28/46)
   const outer=y<=302?36+30*sat((302-y)/24):max(19,36-(y-302)*.85)
   let r=inner+4+(outer-inner-8)*a
   if(y>345)r*=1-sat((y-345)/40)
   const x=410+s*r+max(0,y-346)**1.35*.42
   if(y<328)rect(x-1,y-1,2,2.5,'#fffc')
   else bubble(x,y,1+max(0,y-344)*(.027+.078*a))
  }
  for(let [x,y] of [[301,399],[519,250],[302,326],[518,326]])bolt(x,y,10)
  text('Liquid in',113,207,gold);text('Mixture out',705,435,ice)
  leader('Stepper motor',18,67,370,96,'left')
  leader('Needle',801,143,419,249,'right')
  leader('Valve seat',18,373,379,321,'left')
  leader('Flash gas',801,264,441,373,'right',ice)
  text(quality+'% vapour by mass',410,469,ice,.95)
 }
 if(step===0||step===2)exchanger(step===0)
 else if(step===1)compressor()
 else valve()
}
export function section(canvas,t,step,example,mini=false){
 const w=canvas.clientWidth,h=canvas.clientHeight,d=min(devicePixelRatio||1,2.5)
 if(!w||!h)return
 const c=canvas.getContext('2d')
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h)
 const s=min(w/(mini?780:820),h/480)
 c.translate(w/2-410*s,h/2-240*s);c.scale(s,s);c.lineJoin='round';c.lineCap='round'
 draw(c,t,step,example,w<600,mini)
}
// Counterflow temperature profile against fraction of heat duty.
export function temperaturePlot(canvas,t,step,scenario){
 const evap=step===0
 const {profile,approach}=evap?scenario.source:scenario.sink
 const c=canvas.getContext('2d'),w=canvas.clientWidth,h=canvas.clientHeight,d=min(2,devicePixelRatio||1)
 if(!w||!h)return
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h)
 const small=w<510||h<280,fs=small?12:15,l=small?30:51,r=w-(small?12:24),top=small?34:53,bot=h-(small?41:63)
 const cols=evap?[mint,ice]:[rose,gold],titles=[evap?'Source water':'Network water','R290']
 const low=evap?3:scenario.t-20,high=evap?17:scenario.t+25
 const X=i=>l+i/1000*(r-l),Y=v=>top+(bot-top)*(high-v)/(high-low)
 function label(txt,x,y,col=silver,align='left'){
  c.fillStyle=col;c.font='500 '+fs+'px Arial, sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillText(txt,x,y)
 }
 function line(pts,col,width=1){
  c.strokeStyle=col;c.lineWidth=width;c.beginPath()
  for(let xy of pts)c.lineTo(...xy)
  c.stroke()
 }
 const series=[1,2].map(k=>profile.map(row=>[X(row[0]),Y(row[k])]))
 line([...series[0],...series[1].slice().reverse()],'transparent');c.fillStyle='#a7dfff10';c.fill()
 for(let v=evap?5:low;v<high;v+=evap?5:10){
  line([[l,Y(v)],[r,Y(v)]],'#d0ebff2b')
  label(v,l-7,Y(v),'#b8c8d3','right')
 }
 label('°C',l-6,top-14,silver,'right')
 for(let i=0;i<=1000;i+=250){
  line([[X(i),top],[X(i),bot]],'#d0ebff22')
  label(i/10+'%',X(i),bot+14,silver,i===0?'left':i===1000?'right':'center')
 }
 label('Heat duty from cold end to hot end',(l+r)/2,h-8,'#c3d3df','center')
 for(let j=0;j<2;j++){
  const dir=(evap?1:-1)*(j===1?1:-1),col=cols[j]
  label(titles[j]+(dir>0?'  →':'  ←'),l+j*(r-l)*.57,top*.34,col)
  line(series[j],col,small?2.6:3.4)
  for(let k=0;k<3;k++){
   let f=(.04+.92*frac(t*.13*dir+k/3))*1000,i=profile.findIndex(pt=>pt[0]>=f)
   const [a,b]=[series[j][i-1],series[j][i]],u=(X(f)-a[0])/(b[0]-a[0])
   c.save();c.translate(X(f),a[1]+u*(b[1]-a[1]));c.rotate(Math.atan2(b[1]-a[1],b[0]-a[0])+(dir<0?PI:0))
   line([[-5,-5],[2,0],[-5,5]],'#fff',2.4);c.restore()
  }
 }
 const pinch=profile.reduce((a,b)=>abs(a[1]-a[2])<abs(b[1]-b[2])?a:b)
 const x=X(pinch[0]),y1=Y(pinch[1]),y2=Y(pinch[2])
 c.setLineDash([3,3]);line([[x,y1],[x,y2]],'#fff',1.8);c.setLineDash([])
 for(let y of [y1,y2]){c.beginPath();c.arc(x,y,3,0,PI*2);c.fillStyle='#fff';c.fill()}
 if(!small)label('Minimum ΔT '+approach.toFixed(1)+' K',x+(evap?10:-10),(y1+y2)/2,'#fff',evap?'left':'right')
}
