// BodyParts3D v3 STL mirror by Kevin M. Moerman. See atlas/LICENSE.md.
// Indexed positions in hundredths of a millimetre, common origin z=700 mm.
// A small orthographic z-buffer keeps the same viewer usable without WebGL.
(() => {
'use strict';
const cache=new Map();
function decode(buf,id){
 if(buf.byteLength<8)throw Error('mesh header');
 const [head,f]=new Uint32Array(buf,0,2),n=head&0x7fffffff,wide=Boolean(head>>>31);
 const off=8+(wide?12:6)*n,indexOff=off+3*n+(n%2);
 if(!n||n>65535||!f||buf.byteLength!==indexOff+6*f)throw Error('mesh length');
 const pos=wide?new Int32Array(buf,8,3*n):new Int16Array(buf,8,3*n);
 const norm=new Int8Array(buf,off,3*n),idx=new Uint16Array(buf,indexOff,3*f);
 for(let i=0;i<idx.length;i++)if(idx[i]>=n)throw Error('mesh index');
 const lo=[Infinity,Infinity,Infinity],hi=lo.map(x=>-x);
 for(let i=0;i<pos.length;i++){const j=i%3;lo[j]=Math.min(lo[j],pos[i]);hi[j]=Math.max(hi[j],pos[i])}
 return {id,pos,norm,idx,tmp:new Float32Array(4*n),center:lo.map((v,i)=>(v+hi[i])/2),size:Math.max(...lo.map((v,i)=>hi[i]-v))};
}
function mesh(id){
 if(!cache.has(id))cache.set(id,fetch('./atlas/'+id+'.bin').then(r=>{if(!r.ok)throw Error('mesh fetch');return r.arrayBuffer()}).then(b=>decode(b,id)).catch(e=>{cache.delete(id);throw e}));
 return cache.get(id)
}
function raster(models,id,yaw,pitch,zoom,solo,side,pixels,typeById,types){
 const zbuf=new Float32Array(side*side),mask=new Uint8Array(side*side);zbuf.fill(-Infinity);
 const focus=models.find(m=>m.id===id);
 const [cx,cy,cz]=focus.center;
 const span=solo?focus.size*1.22:id===24474?52000:id===16586?32000:id===16202?34000:id===22328?34500:Math.max(id>=22300&&id<=22340?19800:900,focus.size*1.56);
 const scale=side*zoom/span,ca=Math.cos(yaw),sa=Math.sin(yaw),ct=Math.cos(pitch),st=Math.sin(pitch);
 for(const m of models){
  const target=m.id===id;
  if(solo&&!target)continue;
  const {pos,norm,idx,tmp}=m;
  const rgb=(types[typeById[m.id]]??types.other).rgb;
  const [r,g,b]=target?rgb:rgb.map((v,j)=>v*.38+[88,104,107][j]*.62);
  for(let i=0,k=0;i<pos.length;i+=3,k+=4){
   const x=pos[i]-cx,y=pos[i+1]-cy,z=pos[i+2]-cz,d=sa*x-ca*y;
   tmp[k]=side/2+(ca*x+sa*y)*scale;
   tmp[k+1]=side/2-(ct*z-st*d)*scale;
   tmp[k+2]=ct*d+st*z;
   const u=norm[i],v=norm[i+1],w=norm[i+2],q=sa*u-ca*v;
   tmp[k+3]=.44+.65*Math.max(0,(-.35*(ca*u+sa*v)+.46*(ct*w-st*q)+.81*(ct*q+st*w))/127);
  }
  for(let i=0;i<idx.length;i+=3){
   const a=idx[i]*4,b1=idx[i+1]*4,c=idx[i+2]*4;
   const x=tmp[a],y=tmp[a+1],x1=tmp[b1],y1=tmp[b1+1],x2=tmp[c],y2=tmp[c+1];
   const dx=x1-x,dy=y1-y,ex=x2-x,ey=y2-y,det=dx*ey-dy*ex;
   if(det>=-1e-8)continue;
   const left=Math.max(0,Math.ceil(Math.min(x,x1,x2))),right=Math.min(side-1,Math.max(x,x1,x2));
   const top=Math.max(0,Math.ceil(Math.min(y,y1,y2))),bottom=Math.min(side-1,Math.max(y,y1,y2));
   const z=tmp[a+2],dz=tmp[b1+2]-z,ez=tmp[c+2]-z,h=tmp[a+3],dh=tmp[b1+3]-h,eh=tmp[c+3]-h;
   for(let row=top;row<=bottom;row++){
    for(let col=left;col<=right;col++){
     const u=((col-x)*ey-(row-y)*ex)/det,v=((row-y)*dx-(col-x)*dy)/det;
     if(u<0||v<0||u+v>1)continue;
     const at=row*side+col,depth=z+u*dz+v*ez;
     if(depth<=zbuf[at])continue;
     zbuf[at]=depth;mask[at]=target?1:0;
     const light=h+dh*u+eh*v,j=at*4;
     pixels[j]=r*light;pixels[j+1]=g*light;pixels[j+2]=b*light;pixels[j+3]=255;
    }
   }
  }
 }
 if(!solo){
  for(let y=1;y<side-1;y++)for(let x=1;x<side-1;x++){
   const j=y*side+x;
   if(!mask[j]&&!(mask[j-1]||mask[j+1]||mask[j-side]||mask[j+side]))continue;
   if(mask[j]&&(mask[j-1]&&mask[j+1]&&mask[j-side]&&mask[j+side]))continue;
   if(mask[j])continue;
   const p=4*j;
   pixels[p]=255;pixels[p+1]=248;pixels[p+2]=232;pixels[p+3]=255;
  }
 }
}
window.gpViewer=async(el,item)=>{
 const canvas=el.querySelector('canvas'),message=el.querySelector('.av-load'),ctx=canvas.getContext('2d');
 const {id,angle,others,typeById,types}=item;
 let yaw=angle,pitch=0,zoom=1,solo=false,drag=null,frame=0;
 const [focus,nearby]=await Promise.all([mesh(id),Promise.allSettled([...new Set(others)].filter(n=>n!==id).map(mesh))]);
 const models=[focus,...nearby.filter(m=>m.status==='fulfilled').map(m=>m.value)];
 if(!el.isConnected)return;
 function draw(){
  if(!el.isConnected)return;
  const size=drag?330:760;
  const image=ctx.createImageData(size,size);
  raster(models,id,yaw,pitch,zoom,solo,size,image.data,typeById,types);
  if(canvas.width!==size)canvas.width=canvas.height=size;
  ctx.putImageData(image,0,0);
 }
 function schedule(){cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)}
 canvas.onpointerdown=e=>{if(drag)return;canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch,e.pointerId]};
 canvas.onpointermove=e=>{
  if(!drag||drag[4]!==e.pointerId)return;
  yaw=drag[2]-(e.clientX-drag[0])*.012;
  pitch=Math.min(1.5,Math.max(-1.5,drag[3]+(e.clientY-drag[1])*.012));schedule()
 };
 canvas.onlostpointercapture=()=>{drag=null;schedule()};
 el.querySelectorAll('[data-view]').forEach(btn=>{
  btn.onclick=()=>{
   switch(btn.dataset.view){
    case 'left':yaw-=Math.PI/6;break;
    case 'right':yaw+=Math.PI/6;break;
    case 'in':zoom=Math.min(3,zoom*1.25);break;
    case 'out':zoom=Math.max(.35,zoom/1.25);break;
    case 'solo':solo=!solo;break;
    case 'reset':yaw=angle;pitch=0;zoom=1;solo=false;break;
   }
   const toggle=el.querySelector('[data-view=solo]');
   toggle.textContent=solo?'Hiện xung quanh':'Tách riêng';toggle.setAttribute('aria-pressed',String(solo));schedule()
  };
  btn.disabled=false;
 });
 draw();message.hidden=true;
};
})();
