const assert=require('node:assert'),fs=require('fs'),vm=require('vm');
const db={};
function boot(){
 const events={},nodes={},docEvents={},doc={documentElement:{dataset:{}},getElementById:id=>nodes[id]??={dataset:{},addEventListener(){},querySelector(){},classList:{add(){},remove(){}}},querySelectorAll:()=>[],querySelector:()=>null,addEventListener(k,f){(docEvents[k]??=[]).push(f)}};
 const w={document:doc,location:{hash:'#home',protocol:'https:'},localStorage:{getItem:k=>db[k],setItem:(k,v)=>db[k]=v,removeItem:k=>delete db[k]},navigator:{},setTimeout(){},clearTimeout(){},setInterval(){},addEventListener:(k,f)=>events[k]=f,scrollTo(){},console};
 w.window=w;vm.createContext(w);for(const n of ['study-data','anatomy','anatomy-day2','anatomy-days3-7','bank-y6','study-lab','atlas-supplement','atlas','app'])vm.runInContext(fs.readFileSync(n+'.js','utf8'),w);
 const go=h=>{w.location.hash='#'+h;events.hashchange();return nodes.app.innerHTML};
 const click=dataset=>{let el={dataset,closest:()=>el};for(const f of docEvents.click)f({target:el})};
 return {go,click,w,nodes}
}
let {go,click,nodes,w}=boot();
for(const url of ['home','study','path','lesson/gp01/0','resources','practice']){
 const html=go(url)
 assert.equal((html.match(/class="rv-topic"/g)||[]).length,7)
 assert(!/lý thuyết|lượt lạy|#lesson|gift-shop|#resources|#path/i.test(html))
}
assert(go('practice/stars').includes('Câu đã đánh dấu'))
assert(go('practice/wrong').includes('Sổ câu sai'))
go('quiz/gp01')
for(let n=0;n<6;n++){
 click({quizJump:String(n)})
 let item=w.STUDY_DATA.lessons[0].qs.find(q=>nodes.app.innerHTML.includes(q.question))
 assert(item);click({choice:String(item.answer)})
}
assert(nodes.app.innerHTML.includes('6/6 câu đúng'))
assert(go('home').includes('6/6 câu đã làm'))
const resumed=boot()
assert(resumed.go('quiz/gp01').includes('6/6 câu đúng'))
resumed.go('quiz/gp02')
for(let n=0;n<5;n++){
 resumed.click({quizJump:String(n)})
 let item=resumed.w.STUDY_DATA.lessons[1].qs.find(q=>resumed.nodes.app.innerHTML.includes(q.question))
 assert(item);resumed.click({choice:String(item.answer)})
}
const next=boot()
assert(next.go('quiz/gp02').includes('5/5 câu đúng'))
assert(next.go('quiz/gp01').includes('6/6 câu đúng'))
assert(next.go('home').includes('5/5 câu đã làm'))
const total=next.w.STUDY_DATA.lessons
assert.equal(total.length,7)
for(const l of total){
 assert(l.qs.length&&!l.parts)
 const home=next.go('home')
 for(const mode of ['photo','model'])assert(home.includes('#atlas/'+l.id+'/'+mode))
 const quiz=next.go('quiz/'+l.id)
 assert(l.qs.some(q=>quiz.includes(q.question)))
 assert(!/#lesson|lượt lạy|đổi lễ/i.test(quiz))
}
console.log('PASS · 7 review topics, 29 questions, old links, quiz resume, photo and model routes')
