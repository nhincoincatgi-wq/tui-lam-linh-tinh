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
