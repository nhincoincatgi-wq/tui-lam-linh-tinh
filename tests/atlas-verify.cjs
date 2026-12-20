const fs=require("node:fs");const ATLAS=fs.readFileSync("atlas.js","utf8"),VIEW=fs.readFileSync("atlas-view.js","utf8");

const assert=require("node:assert/strict"),vm=require("node:vm");
let state={}; const window={}; Object.assign(window,{window,STUDY_DATA:{days:Array.from({length:7},(_,i)=>['Lesson '+(i+1),'','','gp0'+(i+1)])},localStorage:{getItem:k=>state[k],setItem:(k,v)=>{state[k]=v}},location:{hash:'#atlas/gp01/photo'},gpViewer:()=>Promise.resolve()});
window.ATLAS_INVENTORY={gp03:[['Test structure','ligament'],['Missing structure','nerve']]};
window.ATLAS_SUPPLEMENT={photos:[{day:'gp03',x:20,y:40,src:'atlas/valid.png',answer:'Test structure',type:'ligament',credit:'Source'}]};
function fixture(){
 const btn={setAttribute(){}},form={querySelector:()=>btn},result={hidden:true},mark={hidden:true},img={complete:true,naturalWidth:300},msg={hidden:false};
 const visual={querySelector:q=>({'img':img,'i':mark,'.av-load':msg})[q]}, card={classList:{add(){}}, querySelector:q=>({'form':form,'#av-answer':result,'.av-visual':visual})[q],querySelectorAll:()=>[{},{}]};
 const root={querySelector:()=>card,querySelectorAll:()=>[]};return{root,card,mark,result,form};
}
vm.runInNewContext(ATLAS,window);
let ui=fixture();window.openAtlas(ui.root,'gp01');assert.match(ui.root.innerHTML,/Ngày 6/);assert.match(ui.card.innerHTML,/Ổ cối/);assert.match(ui.card.innerHTML,/--av-mark:#fff0ca/);assert.equal(ui.mark.hidden,false);ui.form.onsubmit({preventDefault(){}});assert.equal(ui.result.hidden,false);
window.location.hash='#atlas/gp02/photo';state['cqm.atlas.2.photo']='1';ui=fixture();window.openAtlas(ui.root,'gp02');assert.match(ui.card.innerHTML,/Thần kinh tọa/);assert.match(ui.card.innerHTML,/#ffdd51/);assert.equal(state['cqm.atlas.2.photo'],'1');
window.location.hash='#atlas/gp03/photo';ui=fixture();window.openAtlas(ui.root,'gp03');assert.match(ui.root.innerHTML,/1\/2 có ảnh/);assert.match(ui.root.innerHTML,/Missing structure/);assert.match(ui.card.innerHTML,/atlas\/valid.png/);assert.match(ui.card.innerHTML,/#4cd8b7/);assert.doesNotMatch(ui.card.innerHTML,/Missing structure/);
window.location.hash='#atlas/gp03/model';ui=fixture();window.openAtlas(ui.root,'gp03');assert.match(ui.card.innerHTML,/Chưa có mô hình 3D/);
window.location.hash='#atlas/gp07/photo';ui=fixture();window.openAtlas(ui.root,'gp07');assert.match(ui.card.innerHTML,/1 \/ 19/);
new vm.Script(VIEW);console.log('atlas VM routes, storage, palette, availability, quiz reveal: passed');

(async()=>{
 const triangle=wide=>{
  const n=3,f=1,offset=8+(wide?12:6)*n,idxOffset=offset+3*n+n%2,buffer=new ArrayBuffer(idxOffset+6*f);
  new Uint32Array(buffer,0,2).set([wide?0x80000003:3,1]);
  const start=wide?35000:0,height=wide?-55000:0;
  const coords=[start,0,height,start+1000,0,height,start,0,height+1000];
  new (wide?Int32Array:Int16Array)(buffer,8,9).set(coords);
  new Int8Array(buffer,offset,9).set([0,-127,0,0,-127,0,0,-127,0]);
  new Uint16Array(buffer,idxOffset,3).set([0,1,2]);
  return buffer;
 };
 let pixels=null,events={};const controls=['left','right','in','out','solo','reset'].map(value=>({disabled:true,dataset:{view:value},setAttribute(){}}));
 const canvas={getContext:()=>({createImageData:(a,b)=>({data:new Uint8ClampedArray(a*b*4)}),putImageData:image=>{pixels=image.data}})};
 const message={hidden:false};const node={isConnected:true,querySelector:q=>({'canvas':canvas,'.av-load':message,'[data-view=solo]':controls[4]})[q],querySelectorAll:()=>controls};
 window.fetch=async url=>({ok:true,arrayBuffer:async()=>triangle(url.includes('42.bin'))});window.cancelAnimationFrame=()=>{};window.requestAnimationFrame=fn=>{fn();return 1}
 vm.runInNewContext(VIEW,window);
 for(const id of [41,42]){
  await window.gpViewer(node,{id,angle:0,others:[],typeById:{[id]:'muscle'},types:window.GP_ATLAS_TYPES});
  assert(message.hidden);assert(controls.every(b=>!b.disabled));
  assert(pixels.some((s,i)=>i%4===3&&s===255),'Int16 / Int32 render nonempty');
  let darkBurgundy=false;
  for(let i=0;i<pixels.length;i+=4)if(pixels[i+3]===255&&pixels[i]>2*pixels[i+1]&&pixels[i]>1.5*pixels[i+2])darkBurgundy=true;
  assert(darkBurgundy,'target uses muscle palette, not legacy orange');
 }
 controls[4].onclick();assert.equal(controls[4].textContent,'Hiện xung quanh');console.log('atlas Int16/Int32 decode and visual palette: passed');
})().catch(error=>{console.error(error);process.exitCode=1;});

// Use the live inventory, including every approved day-one plate.
{
 const data=fs.readFileSync('anatomy-days3-7.js','utf8');
 const dayOne=JSON.parse(data.split('"gp01":')[1].split(',"gp02"')[0]);
 const real={};vm.runInNewContext(fs.readFileSync('atlas-supplement.js','utf8'),{window:real});
 const all=real.ATLAS_SUPPLEMENT.photos.filter(p=>p.day==='gp01');
 for(const p of all){
  assert(fs.existsSync(p.src)&&p.credit&&p.x>0&&p.y>0&&p.x<100&&p.y<100,p.answer);
 }
 window.ATLAS_INVENTORY={gp01:dayOne};
 window.ATLAS_SUPPLEMENT=real.ATLAS_SUPPLEMENT;
 window.location.hash='#atlas/gp01/photo';
 const q=fixture();window.openAtlas(q.root,'gp01');
 assert(q.root.innerHTML.includes(dayOne.length+'/'+dayOne.length+' có ảnh'));
 for(const [name] of dayOne)assert(q.root.innerHTML.includes('>'+name+'</button>'),name);
 console.log('Day 1 full photo inventory:',dayOne.length,'structures,',all.length,'supplemental cards');
}
