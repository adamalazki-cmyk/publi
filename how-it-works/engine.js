// Orthographic software renderer. Redraw opaque geometry only on a view change.
// The live flow pass shares its depth buffer, so a pipe behind a plate stays hidden.
const {cos,sin,sqrt,PI,round,min,max,abs,pow}=Math
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,n)=>a.map(x=>x*n)
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d]
const unit=a=>mul(a,1/(Math.hypot(...a)||1))
const basis=n=>{let u=unit(cross(n,abs(n[1])<.9?[0,1,0]:[1,0,0]));return [u,cross(n,u)]}
const verts=[],faces=[],mats=[]
let group=0
export function part(id){group=id}
function vertex(p,n){verts.push(...p,...n);return verts.length/6-1}
function quad(a,b,c,d,m){faces.push(a,b,c,m,group,a,c,d,m,group)}
export function box(p,size,m,rot=0){
 const spin=([x,y,z])=>[x,y*cos(rot)-z*sin(rot),y*sin(rot)+z*cos(rot)]
 for(let k=0;k<3;k++)for(let sign of [-1,1]){
 let ix=verts.length/6
 for(let [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
 let q=[],n=[0,0,0];q[k]=n[k]=sign;q[(k+1)%3]=a;q[(k+2)%3]=b*sign
 vertex(add(p,spin(q.map((v,i)=>v*size[i]*.5))),spin(n))
 }quad(ix,ix+1,ix+2,ix+3,m)
 }
}
export function tube(path,r,m,N=18,cap=true,flat=false){
 let u,v,last,st
 for(let j=0;j<path.length;j++){
 let p=path[j],n=unit(sub(path[min(j+1,path.length-1)],path[max(0,j-1)]))
 if(!j) [u,v]=basis(n)
 else {v=unit(cross(n,u));u=cross(v,n)}
 st=verts.length/6
 for(let i=0;i<N;i++){
 let a=2*PI*i/N,dir=add(mul(u,cos(a)),mul(v,sin(a)))
 vertex(add(p,mul(dir,r)),dir)
 }
 if(j)for(let i=0;i<N;i++){
 let b=(i+1)%N
 quad(last+i,last+b,st+b,st+i,m)
 }
 if(cap&&(j===0||j===path.length-1)){
 let nn=mul(n,j?1:-1),center=vertex(p,nn)
 for(let i=0;i<N;i++)vertex(verts.slice((st+i)*6,(st+i)*6+3),nn)
 for(let i=0;i<N;i++)faces.push(center,center+1+(j?i:(i+1)%N),center+1+(j?(i+1)%N:i),m,group)
 }last=st
 }
}
export function cyl(p,axis,len,r,m,N=22){
 let a=[0,0,0];a[axis]=len/2;tube([sub(p,a),add(p,a)],r,m,N)
}
export function bend(ps,r=.39){
 const path=[ps[0]]
 for(let i=1;i<ps.length-1;i++){
 let p=ps[i],a=sub(ps[i-1],p),b=sub(ps[i+1],p),d=min(r,Math.hypot(...a)*.47,Math.hypot(...b)*.47)
 for(let j=0;j<=10;j++){let t=j/10;path.push(add(p,add(mul(unit(a),d*(1-t)**2),mul(unit(b),d*t*t))))}
 }path.push(ps.at(-1));return path
}
// Studio-light lookup indexed by the view-space surface normal.
export function paint(hex,metal=.4,glow=0){
 let rgb=hex.match(/../g).map(s=>parseInt(s,16)),lut=new Uint32Array(256*256)
 for(let i=0;i<65536;i++){
 let x=((i&255)-127)/127,y=((i>>8)-127)/127,z=sqrt(max(0,1-x*x-y*y))
 let a=2*z*x,b=2*z*y,c=2*z*z-1
 let soft=.29+.47*max(0,y)+.33*max(0,z-.6*x)+.16*max(0,-x)+.23*max(0,x)
 let strip=pow(max(0,-.8*a+.58*b+.13*c),12)+pow(max(0,.9*a+.35*b-.22*c),24)
 let bars=pow(max(0,1-abs(b-.55)),12)+.87*pow(max(0,1-abs(a+.65)),14)+.45*pow(max(0,1-abs(b+.66)),16)
 let spec=metal*(.67*strip+.62*bars+.55*(1-z)**3)
 let light=soft*(1-metal*.48)+metal*(.13+.27*b+.14*sin(7*b+2*a)) +glow
 let val=0xff000000
 for(let k=0;k<3;k++){let base=rgb[k];let col=base*light+spec*(base*.4+160+k*14)+k*3*metal
 val|=min(255,max(0,round(col)))<<(8*k)}
 lut[i]=val
 }
 mats.push(lut);return mats.length-1
}
export function makeRenderer(canvas){
 const ctx=canvas.getContext('2d'),V=new Float32Array(verts),F=new Uint32Array(faces),S=new Float32Array(V.length)
 let X,Y,Z,scale,ox,oy,depth,ids,w,h,dpr
 function project(p){return [ox+dot(p,X)*scale,oy-dot(p,Y)*scale,dot(p,Z)]}
 function render(width,height,view,quick){
 let {yaw,pitch,focus,zoom}=view
 Z=[sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch)];X=[cos(yaw),0,-sin(yaw)];Y=cross(Z,X)
 const mobile=width<660
 scale=min(width/(mobile?13.9:14.7),(height-(mobile?144:185))/8.45)*zoom
 ox=width/2-dot(focus,X)*scale;oy=height*.48+dot(focus,Y)*scale
 dpr=min(quick?.78:2.1,sqrt((quick?460000:3000000)/(width*height)))
 w=canvas.width=round(width*dpr);h=canvas.height=round(height*dpr)
 const im=ctx.createImageData(w,h),pix=new Uint32Array(im.data.buffer)
 depth=new Float32Array(w*h).fill(-999);ids=new Uint8Array(w*h)
 for(let i=0;i<V.length;i+=6){
 let x=V[i],y=V[i+1],z=V[i+2],a=V[i+3],b=V[i+4],c=V[i+5]
 S[i]=(ox+(x*X[0]+z*X[2])*scale)*dpr;S[i+1]=(oy-(x*Y[0]+y*Y[1]+z*Y[2])*scale)*dpr
 S[i+2]=x*Z[0]+y*Z[1]+z*Z[2];S[i+3]=127+127*(a*X[0]+c*X[2]);S[i+4]=127+127*(a*Y[0]+b*Y[1]+c*Y[2])
 }
 for(let i=0;i<F.length;i+=5){
 let j=F[i]*6,k=F[i+1]*6,l=F[i+2]*6,x=S[j],y=S[j+1],xx=S[k],yy=S[k+1],xxx=S[l],yyy=S[l+1]
 let u=xx-x,v=yy-y,m=xxx-x,n=yyy-y,A=u*n-v*m
 if(A>=-.00001)continue
 let left=max(0,Math.ceil(min(x,xx,xxx))),right=min(w-1,Math.floor(max(x,xx,xxx))),top=max(0,Math.ceil(min(y,yy,yyy))),bot=min(h-1,Math.floor(max(y,yy,yyy)))
 if(right<left||top>bot)continue
 let dx=n/A,dy=-m/A,ex=-v/A,ey=u/A
 let z=S[j+2],dz=S[k+2]-z,ez=S[l+2]-z,a=S[j+3],da=S[k+3]-a,ea=S[l+3]-a,b=S[j+4],db=S[k+4]-b,eb=S[l+4]-b
 const mat=mats[F[i+3]],id=F[i+4]
 for(let row=top;row<=bot;row++){
 let f=dx*(left-x)+dy*(row-y),g=ex*(left-x)+ey*(row-y),index=row*w+left
 for(let col=left;col<=right;col++,index++,f+=dx,g+=ex){
 if(f<-.0001||g<-.0001||f+g>1.0001)continue
 let D=z+f*dz+g*ez;if(D<depth[index])continue
 depth[index]=D;ids[index]=id
 pix[index]=mat[(a+f*da+g*ea+.5|0)+((b+f*db+g*eb+.5|0)<<8)]
 }
 }
 }
 if(!quick){
 const offsets=[]
 for(let k=0;k<20;k++){let r=(.017+.38*((k+1)/20)**2)*scale*dpr;offsets.push(round(r*cos(k*2.4))+round(r*sin(k*2.4))*w)}
 for(let i=0;i<pix.length;i++){
 if(!pix[i])continue
 let oc=0
 for(let j=0;j<20;j++){let diff=depth[i+offsets[j]]-depth[i];if(diff>.025&&diff<.93)oc+=1-diff*.7}
 let light=max(.46,1-oc*.046),p=pix[i]
 pix[i]=0xff000000|((p&255)*light)|(((p>>8&255)*light)<<8)|(((p>>16&255)*light)<<16)
 }
 }
 ctx.putImageData(im,0,0)
 ctx.globalCompositeOperation='destination-over'
 for(let i=-32;i<=32;i++){
 ctx.strokeStyle=i%5?'#8ec5ea0d':'#8ec5ea18';ctx.lineWidth=dpr*.75
 for(let a of [true,false]){
 ctx.beginPath()
 for(let b of [-38,38]){let p=project([a?i:b,-.09,a?b:i]);ctx.lineTo(p[0]*dpr,p[1]*dpr)}
 ctx.stroke()
 }
 }
 for(let [x,y,z,rx,ry,color] of [[0,0,0,6.7,3.9,'#000c'],[-4,0,0,3,2.5,'#008cff28'],[4,0,0,3,2.5,'#fe5b1329'],[0,0,0,5.8,3,'#000b']]){
 let p=project([x,y,z]);ctx.save();ctx.translate(p[0]*dpr,p[1]*dpr);ctx.transform(X[0],-Y[0],X[2],-Y[2],0,0);ctx.scale(rx*scale*dpr,ry*scale*dpr)
 let gr=ctx.createRadialGradient(0,0,0,0,0,1);gr.addColorStop(0,color);gr.addColorStop(.64,color);gr.addColorStop(1,'transparent')
 ctx.fillStyle=gr;ctx.fillRect(-1,-1,2,2);ctx.restore()
 }
 ctx.globalCompositeOperation='source-over'
 }
 function index(x,y){return round(y*dpr)*w+round(x*dpr)}
 return {render,project,get scale(){return scale},hit:(x,y)=>ids[index(x,y)],visible:([x,y,z],t)=>depth[index(x,y)]<=z+t}
}
