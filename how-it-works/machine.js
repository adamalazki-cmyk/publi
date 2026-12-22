import {paint,part,cyl,tube,bend,box} from './engine.js'
const {sin,cos,PI}=Math
const silver=paint('c7d7e4',.94),alloy=paint('8095a6',.86),dark=paint('263540',.45),black=paint('101820',.16),iron=paint('445361',.57),white=paint('d9e4ef',.4),bronze=paint('ca772e',.74),gold=paint('f4ae4d',.86),navy=paint('154563',.48),cool=paint('0083dc',.43,.65),hot=paint('ff5116',.38,.58),ice=paint('17b5fa',.54,.47),amber=paint('ff8d18',.5,.53),purple=paint('9f82e9',.35,.3)
const source=paint('0ab995',.31,.44),network=paint('e94754',.3,.48)
export const paths=[]
function pipe(ps,r,m,kind){
 const path=bend(ps);tube(path,r,m,26)
 if(kind)paths.push({path,r,kind})
}
function flange(p,axis,r,finish=silver,n=8){
 function at(d){let a=[...p];a[axis]+=d;return a}
 cyl(p,axis,r*1.3,r*1.17,alloy)
 cyl(p,axis,r*.68,r*1.68,black,28)
 for(let s of [-1,1]){
 cyl(at(s*r*.23),axis,r*.37,r*1.72,finish,28)
 cyl(at(s*r*.63),axis,r*.11,r*1.21,finish)
 for(let i=0;i<n;i++){
 let q=at(s*r*.49),a=2*PI*i/n
 q[(axis+1)%3]+=cos(a)*r*1.43;q[(axis+2)%3]+=sin(a)*r*1.43
 cyl(q,axis,r*.17,r*.152,dark,6)
 }
 }
}
function bolt(x,y,z,r=.07){
 cyl([x,y,z],2,.08,r*1.26,black,12);cyl([x,y,z+.046],2,.1,r,silver,6);cyl([x,y,z+.098],2,.014,r*.45,dark,6)
}
function gauge(x,y,z,m){
 cyl([x,y-.32,z],1,.35,.052,bronze)
 cyl([x,y,z],2,.15,.249,black,36);cyl([x,y,z+.075],2,.074,.238,silver,36);cyl([x,y,z+.117],2,.015,.201,white,36)
 for(let j=0;j<13;j++){
 let a=(j-6)*.37;tube([[x+sin(a)*.148,y+cos(a)*.148,z+.133],[x+sin(a)*.18,y+cos(a)*.18,z+.133]],.009,dark,5)
 }
 tube([[x,y,z+.144],[x+(x<0?-.09:.096),y+.083,z+.144]],.013,m,8);cyl([x,y,z+.145],2,.03,.033,black)
}
export function assemble(){
 part(0)
 // Skid with longitudinal channels, isolated feet and cross members
 for(let z of [-2.38,1.31]){
 box([0,.18,z],[10.2,.27,.25],dark)
 for(let y of [.055,.313])box([0,y,z],[10.24,.05,.38],iron)
 for(let x of [-4.68,-1.22,1.22,4.68]){
 cyl([x,.01,z],1,.16,.19,black);bolt(x,.18,z+.118,.052)
 }}
 for(let x of [-4.85,-3.38,-1.37,1.37,3.38,4.85]){
 box([x,.35,-.5],[.19,.18,4.13],iron)
 box([x,.445,-.5],[.28,.035,4.15],alloy)
 }
 // Two gasketed plate heat exchangers, cutaways facing forward
 for(let s of [-1,1]){
 part(s<0?1:3)
 let circuit=s<0?source:network,x=s*4.04,tone=s<0?ice:hot,water=s<0?cool:amber
 box([x,2.25,.06],[1.75,3.48,1.84],black)
 for(let j=0;j<24;j++){
 let z=-.85+j*.076
 box([x,2.25,z],[1.83,3.53,.052],j%2?silver:alloy)
 box([x,2.25,z+.029],[1.8,3.5,.01],dark)
 }
 for(let z of [-1.04,1.04]){
 box([x,2.24,z],[2.02,3.63,.21],iron)
 box([x,2.24,z+.109],[1.94,3.53,.033],alloy)
 box([x,2.24,z+.132],[1.85,3.44,.025],dark)
 }
 for(let i of [-1,1]){
 for(let y of [.68,1.51,2.96,3.81]){
 cyl([x+i*.916,y,.05],2,2.52,.062,silver,10)
 bolt(x+i*.916,y,1.26,.102)
 }
 for(let y of [.73,3.76])bolt(x+i*.55,y,1.19,.071)
 }
 // Unfolded section through alternating water and refrigerant channels
 box([x,2.24,1.205],[1.39,2.86,.075],silver)
 box([x,2.24,1.25],[1.31,2.77,.046],black)
 for(let j=-3;j<=3;j++){
 let xx=x+j*.176
 let secondary=j%2!==0
 box([xx,2.24,1.286],[.15,2.57,.085],secondary?circuit:tone)
 if(!secondary)box([xx,1.48,1.288],[.15,1.078,.086],water)
 if(j<3)box([xx+.088,2.24,1.285],[.024,2.59,.108],silver)
 }
 for(let y of [.95,3.53]){
 box([x,y,1.312],[1.31,.084,.089],alloy)
 box([x,y+(y<2?-.116:.116),1.32],[1.43,.056,.095],alloy)
 }
 for(let y of [1.14,2.24,3.34])for(let q of [-1,1])bolt(x+q*.714,y,1.215,.05)
 // Primary / secondary water ports, separate from the refrigerant circuit
 for(let y of [1.05,3.29]){
 cyl([s*5.52,y,-.45],0,1.18,.178,alloy)
 flange([s*5.25,y,-.45],0,.18)
 cyl([s*5.7,y,-.45],0,.52,.185,circuit)
 let line=[[s*5.41,y,-.45],[s*5.96,y,-.45]]
 paths.push({path:(s<0)===(y>2)?line.reverse():line,r:.185,kind:s<0?'source':'network'})
 flange([s*6,y,-.45],0,.18)
 cyl([s*6.124,y,-.45],0,.019,.151,black)
 }
 // Upper vapour line
 let hi=[[x,4,.03],[x,4.75,.03],[s*2.58,4.75,.03],[s*2.58,4.75,-1.85],[s*1.08,4.75,-1.85],[s*1.08,3.19,-1.85]]
 pipe(s<0?hi:hi.reverse(),.173,tone,s<0?'suction':'discharge')
 flange([x,4.19,.03],1,.174)
 flange([s*2.58,4.75,-.91],2,.173)
 flange([s*1.08,3.68,-1.85],1,.175)
 for(let a of [2.99,3.57])cyl([s*a,4.75,.03],0,.087,.192,silver)
 // Liquid line and flash mixture
 let lo=[[s*.42,1.01,2.69],[x,1.01,2.69],[x,1.01,1.38]]
 pipe(s<0?lo:lo.reverse(),.143,water,s<0?'flash':'liquid')
 flange([x,1.01,1.72],2,.148)
 flange([s*3.31,1.01,2.69],0,.142)
 for(let a of [.69,1.24,2.96])cyl([s*a,1.01,2.69],0,.094,.164,silver)
 }
 // Hermetic motor and compression housing
 part(2)
 for(let x of [-1.2,1.2]){
 for(let z of [-2.35,-1.32]){
 box([x,1,z],[.24,1.13,.23],iron);box([x,.56,z],[.47,.16,.44],black);box([x,.68,z],[.45,.08,.43],alloy)
 }
 box([x,1.5,-1.85],[.54,.38,1.6],dark)
 }
 cyl([0,2.44,-1.85],0,3.11,.981,dark,44)
 for(let j=0;j<36;j++){
 let a=2*PI*j/36
 box([-.73,2.44+cos(a),-1.85+sin(a)],[1.35,.172,.055],iron,a)
 }
 for(let i=0;i<14;i++)cyl([.31+i*.076,2.44,-1.85],0,.046,1.018,alloy,42)
 for(let x of [-1.57,-.025,1.48]){
 cyl([x,2.44,-1.85],0,.19,1.072,alloy,48)
 for(let s of [-1,1]){
 cyl([x+s*.081,2.44,-1.85],0,.05,1.082,silver,44)
 for(let j=0;j<16;j++){let a=2*PI*j/16;cyl([x+s*.137,2.44+cos(a)*1.005,-1.85+sin(a)*1.005],0,.08,.062,iron,6)}
 }}
 for(let s of [-1,1]){
 cyl([s*1.72,2.44,-1.85],0,.23,.89,iron,36);cyl([s*1.854,2.44,-1.85],0,.045,.75,alloy,32)
 cyl([s*1.899,2.44,-1.85],0,.052,.52,dark)
 cyl([s*1.08,3.38,-1.85],1,.39,.31,iron)
 box([s*1.08,2.09,-.92],[.44,.57,.31],iron)
 gauge(s*1.07,2.82,-.644,s<0?cool:hot)
 }
 box([-.37,2.33,-.819],[1.03,.66,.22],dark);box([-.37,2.33,-.686],[.95,.56,.08],alloy)
 box([-.37,2.33,-.642],[.65,.27,.021],black)
 for(let i=0;i<7;i++)box([-.617+i*.083,2.33,-.627],[.042,.127,.012],i<5?ice:dark)
 for(let i of [-1,1])for(let j of [-1,1])bolt(-.37+i*.4,2.33+j*.2,-.65,.032)
 for(let r of [.16,.23])pipe([[1.75,2.34,-1.85],[2.05+r,2.34,-1.85],[2.05+r,1,-1.85],[1,1,-1.85],[1,1.52,-1.85]],.048,bronze)
 // Inline filter-drier with flared unions
 part(5)
 cyl([2.12,1.01,2.69],0,1.022,.25,iron)
 for(let s of [-1,1]){
 cyl([2.12+s*.49,1.01,2.69],0,.083,.267,silver)
 cyl([2.12+s*.59,1.01,2.69],0,.12,.196,gold,6)}
 cyl([2.12,1.01,2.69],0,.56,.255,alloy)
 // Electronic valve body and stepper head
 part(4)
 cyl([0,1.01,2.69],0,1.12,.214,bronze)
 for(let s of [-1,1]){
 cyl([s*.426,1.01,2.69],0,.193,.276,gold,6)
 cyl([s*.57,1.01,2.69],0,.059,.203,silver)}
 for(let [y,r,l,m] of [[.865,.276,.25,bronze],[1.11,.345,.37,gold],[1.35,.247,.22,bronze],[1.45,.325,.14,gold],[1.79,.327,.565,dark],[2.095,.346,.06,silver],[2.15,.285,.076,iron]]){
 cyl([0,y,2.69],1,l,r,m,32)
 }
 for(let i=0;i<6;i++)cyl([0,1.58+i*.075,2.69],1,.029,.346,iron)
 box([0,1.816,3.006],[.3,.37,.11],dark)
 box([0,1.825,3.07],[.17,.041,.02],ice)
}
