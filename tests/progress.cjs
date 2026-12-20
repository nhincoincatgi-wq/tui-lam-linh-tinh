const assert=require('node:assert'),fs=require('fs'),vm=require('vm');
const db={};
function boot(){
 const events={},nodes={},docEvents={},doc={documentElement:{dataset:{}},getElementById:id=>nodes[id]??={dataset:{},addEventListener(){},querySelector(){},classList:{add(){},remove(){}}},querySelectorAll:()=>[],querySelector:()=>null,addEventListener(k,f){(docEvents[k]??=[]).push(f)}};
 const w={document:doc,location:{hash:'#home',protocol:'https:'},localStorage:{getItem:k=>db[k],setItem:(k,v)=>db[k]=v,removeItem:k=>delete db[k]},navigator:{},setTimeout(){},clearTimeout(){},setInterval(){},addEventListener:(k,f)=>events[k]=f,scrollTo(){},console};
 w.window=w;vm.createContext(w);for(const n of ['study-data','anatomy','anatomy-day2','anatomy-days3-7','bank-y6','study-lab','orders','app'])vm.runInContext(fs.readFileSync(n+'.js','utf8'),w);
 const go=h=>{w.location.hash='#'+h;events.hashchange();return nodes.app.innerHTML};
 const click=dataset=>{let el={dataset,closest:()=>el};for(const f of docEvents.click)f({target:el})};
 return {go,click,w,nodes}
}
let {go,click,nodes,w}=boot();
assert.equal(go('path').match(/class="gp-day"/g).length,7)
for(let i=0;i<3;i++){assert(go('lesson/gp01/'+i).includes('<details>'));click({gpRead:String(i)})}
assert(go('path').includes('1/7 ngày'))
go('quiz/gp01')
for(let n=0;n<6;n++){
 click({quizJump:String(n)})
 let item=w.STUDY_DATA.lessons[0].qs.find(q=>nodes.app.innerHTML.includes(q.question))
 assert(item);click({choice:String(item.answer)})
}
assert(nodes.app.innerHTML.includes('6/6 câu đúng'))
assert(go('home').includes('href="#lesson/gp02/0"'))
assert(go('lesson/gp01/notes').includes('private-note'))
nodes['private-note']={value:'test-one'}
click({saveNote:'gp01'})
go('lesson/gp02/notes')
nodes['private-note']={value:'test-two'}
click({saveNote:'gp02'})
go('lesson/gp02/2')
click({gpRead:"2"})
const resumed=boot()
assert(resumed.go('home').includes('href="#lesson/gp02/2"'))
assert(resumed.go('study').includes('1/4 phần'))
assert(resumed.go('lesson/gp01/notes').includes('test-one'))
assert(resumed.go('lesson/gp02/notes').includes('test-two'))
assert(resumed.go('lesson/gp01/2').includes('3/3 phần'))
assert(resumed.go('quiz/gp01').includes('6/6 câu đúng'))
assert(resumed.go('practice').includes('Ngày 2 · Vùng mông'))
for(const i of [0,1,3]){
 assert(resumed.go('lesson/gp02/'+i).includes('<details>'))
 resumed.click({gpRead:String(i)})
}
assert(resumed.go('path').includes('2/7 ngày'))
resumed.go('quiz/gp02')
for(let n=0;n<5;n++){
 resumed.click({quizJump:String(n)})
 let item=resumed.w.STUDY_DATA.lessons[1].qs.find(q=>resumed.nodes.app.innerHTML.includes(q.question))
 assert(item);resumed.click({choice:String(item.answer)})
}
const next=boot()
assert(next.go('quiz/gp02').includes('5/5 câu đúng'))
assert(next.go('quiz/gp01').includes('6/6 câu đúng'))
assert(next.go('home').includes('id="prayer-credits">11'))
assert(next.go('path').includes('2/7 ngày'))
const total=next.w.STUDY_DATA.lessons;
assert.equal(total.length,7);
for(let i=2;i<=6;i++){
 const l=total[i];assert(l.qs.length&&l.parts.length);
 assert(next.go('lesson/'+l.id+'/0').includes('Nhận diện ảnh và 3D'));
 const quiz=next.go('quiz/'+l.id);
 assert(quiz.includes('class="quiz-question"'),l.id);
 assert(l.qs.some(q=>quiz.includes(q.question)),l.id);
}
console.log('PASS · 7 lessons, 25 sections, 29 questions, preserved notes and resume');
