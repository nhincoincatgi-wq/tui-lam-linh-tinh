(() => {
'use strict';
const originalPhotos=[
 [
  ['002',55,59,'Ổ cối','5–7'],['005',40,21,'Hố chậu','5–7'],
  ['011',84,5,'Chỏm xương đùi','10'],['014',57,93,'Hố gian lồi cầu','10'],
  ['015',29,51,'Dây chằng chậu đùi','8–9'],['002',23,85,'Ụ ngồi','5–7'],
  ['011',46,7,'Mấu chuyển lớn','10'],['016',66,73,'Lỗ bịt','5–7'],
  ['002',46,28,'Diện mông','5–7'],['011',36,92,'Diện bánh chè','10'],
  ['002',54,80,'Lỗ bịt','5–7'],['011',71,9.5,'Cổ xương đùi','10']
 ],
 [
  ['022',55,58,'Cơ hình lê','13'],['021',36,83,'Thần kinh tọa','16'],
  ['022',65,35,'Động mạch mông trên','14'],['023',94,25,'Thần kinh tọa','16'],
  ['021',39,68,'Cơ hình lê','13'],['022',46,82,'Thần kinh tọa','16']
 ]
];
const originalModels=[
 [
  [16586,-1.3,[16202],'Xương chậu phải','5–7'],
  [24474,0,[16586],'Xương đùi phải','10'],
  [16202,3.14,[16586],'Xương cùng','5–7']
 ],
 [
  [22328,-2.65,[],'Cơ mông lớn phải','12'],
  [22330,-1.85,[22332],'Cơ mông nhỡ phải','12'],
  [22332,-1.5,[],'Cơ mông bé phải','13'],
  [22340,-2.95,[22338,22324],'Cơ hình lê phải','13'],
  [22338,-2.95,[22340,22324],'Cơ vuông đùi phải','13'],
  [22324,-3.1,[22340,22338],'Cơ bịt trong phải','13']
 ]
];

const TYPES=window.GP_ATLAS_TYPES={
 bone:{label:'Xương',mark:'#fff0ca',rgb:[246,231,196]},
 joint:{label:'Khớp / sụn',mark:'#cd9bf5',rgb:[195,142,230]},
 muscle:{label:'Cơ',mark:'#c64b76',rgb:[172,49,84]},
 tendon:{label:'Gân / mạc',mark:'#bfc7cd',rgb:[176,188,196]},
 ligament:{label:'Dây chằng',mark:'#4cd8b7',rgb:[49,190,157]},
 artery:{label:'Động mạch',mark:'#ff5d58',rgb:[239,78,75]},
 vein:{label:'Tĩnh mạch',mark:'#67b7ff',rgb:[85,163,239]},
 nerve:{label:'Thần kinh',mark:'#ffdd51',rgb:[240,199,71]},
 other:{label:'Mốc vùng',mark:'#efb98c',rgb:[201,151,112]}
};
const controls=[['left','↶','Xoay trái'],['right','↷','Xoay phải'],['out','−','Thu nhỏ'],['in','+','Phóng to'],['solo','Tách riêng'],['reset','Đặt lại']];
const escape=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const normalized=s=>String(s??'').toLocaleLowerCase('vi').trim();
const knownNameType=(s,fallback='other')=>{
 const n=normalized(s);
 if(/^động mạch/.test(n))return 'artery';
 if(/^tĩnh mạch/.test(n))return 'vein';
 if(/^thần kinh/.test(n))return 'nerve';
 if(/^dây chằng/.test(n))return 'ligament';
 if(/^(gân |mạc |dải )/.test(n))return 'tendon';
 if(/^cơ /.test(n))return 'muscle';
 if(/^(khớp |sụn |sụn viền)/.test(n))return 'joint';
 if(/^xương /.test(n))return 'bone';
 return fallback;
};
const typeFor=(s,t,fallback)=>t==='region'?'other':Object.hasOwn(TYPES,t)?t:knownNameType(s,fallback);
const keyName=s=>normalized(s).replace(/ (phải|trái)$/u,'');
const defaultCredit={credit:'BodyParts3D, The Database Center for Life Science',creditUrl:'https://github.com/Kevin-Mattheus-Moerman/BodyParts3D',license:'CC BY-SA 2.1 Japan, lưới đã chuyển định dạng và tô màu',licenseUrl:'https://creativecommons.org/licenses/by-sa/2.1/jp/'};
const originalP=originalPhotos.flatMap((a,d)=>a.map(([id,x,y,answer,pages])=>({day:'gp0'+(d+1),src:'atlas/'+id+'.webp',x,y,answer,pages,type:knownNameType(answer,'bone'),credit:'Ảnh mô hình do người học cung cấp (bản đã duyệt)'})));
const originalM=originalModels.flatMap((a,d)=>a.map(([id,angle,others,answer,pages])=>({...defaultCredit,day:'gp0'+(d+1),id,angle,others:d?[...others,16202,16586,24474]:others,answer,pages,type:knownNameType(answer,'bone')})));
const posterSource=s=>typeof s==='string'&&/^atlas\/[a-z0-9/_-]+\.(webp|png|jpe?g|svg)$/i.test(s)&&!s.includes('//');
const modelSource=s=>/^\d+$/.test(String(s));
function credit(x){
 const http=s=>typeof s==='string'&&/^https:\/\/[a-z0-9]/i.test(s);
 const linked=(label,url)=>http(url)?'<a href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">'+escape(label)+'</a>':escape(label);
 return x?.credit?'<small class="av-credit">Nguồn: '+linked(x.credit,x.creditUrl)+(x.license?' · '+linked(x.license,x.licenseUrl):'')+(x.changes?' · '+escape(x.changes):'')+'</small>':'';
}
function arrays(){
 const extra=window.ATLAS_SUPPLEMENT??{};
 const photos=[...originalP,...(extra.photos??[]).filter(x=>posterSource(x.src)&&[x.x,x.y].every(y=>Number.isFinite(y)&&y>=0&&y<=100))];
 const meshes=[...originalM,...(extra.models??[]).filter(x=>modelSource(x.id)).map(x=>({...x,id:Number(x.id),angle:x.angle??0,others:(x.others??[]).filter(modelSource).map(Number)}))];
 return {photos,meshes};
}
window.atlasCounts=id=>{
 const {photos,meshes}=arrays();
 const match=item=>id==='gp07'||item.day===id;
 return {photo:photos.filter(match).length,model:meshes.filter(match).length};
};
const tone=(type)=>TYPES[typeFor('',type)];
function externalModels(id){
 const links=window.ATLAS_SUPPLEMENT?.external?.[id]??[];
 if(!links.length)return '';
 return '<details class="article av-external"><summary>Xem thêm mô hình 3D ở nguồn ngoài</summary><p>Các mô hình này mở ở Corps3D và không thuộc bộ câu hỏi của web.</p><ul>'+links.map(([title,url])=>'<li><a href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">'+escape(title)+'</a></li>').join('')+'</ul></details>';
}
function inventory(param,mode,set,all){
 const base=window.ATLAS_INVENTORY??{};
 const raw=param==='gp07'?Object.values(base).flat():base[param]??[];
 const byName=new Map();
 for(const [name,type] of [...raw,...all.map(i=>[i.answer,i.type])]){
  if(name&&!byName.has(keyName(name)))byName.set(keyName(name),{name,type:typeFor(name,type)});
 }
 if(!byName.size)return '';
 const inSet=new Set(set.map(i=>keyName(i.answer)));
 const percent=[...byName.values()].filter(x=>inSet.has(keyName(x.name))).length;
 const groups=Object.entries(TYPES).map(([k,t])=>{
  const entries=[...byName.values()].filter(i=>i.type===k);
  return entries.length?'<div><h3 style="--av-mark:'+t.mark+'"><i aria-hidden="true"></i>'+t.label+'</h3><ul>'+entries.map(i=>{
   const exists=inSet.has(keyName(i.name)),n=set.findIndex(x=>keyName(x.answer)===keyName(i.name));
   return '<li>'+(exists?'<button type="button" class="av-index-go" data-index="'+n+'">'+escape(i.name)+'</button>':escape(i.name))+'<span>'+ (exists?(mode?'Có 3D':'Có ảnh'):'Chưa có '+(mode?'3D':'ảnh'))+'</span></li>'
  }).join('')+'</ul></div>':'';
 }).join('');
 return '<details class="article av-inventory"><summary>Danh mục cấu trúc · '+percent+'/'+byName.size+' có '+(mode?'3D':'ảnh')+'</summary><p>Chọn tên để ôn từng cấu trúc.</p><div class="av-index">'+groups+'</div></details>';
}
window.openAtlas=(root,param)=>{
 const days=window.STUDY_DATA?.days??[];
 const n=/^gp0[1-7]$/.test(param)?Number(param.slice(3)):1;
 const idDay='gp0'+n,model=location.hash.split('/')[2]==='model';
 const {photos,meshes}=arrays();
 const forDay=x=>n===7||x.day===idDay;
 const set=(model?meshes:photos).filter(forDay).sort((a,b)=>a.day.localeCompare(b.day));
 const region=days[n-1]?.[0]??'Chi dưới';
 const typeById=Object.fromEntries(meshes.map(x=>[x.id,typeFor(x.answer,x.type)]));
 for(const [id,t] of Object.entries(window.ATLAS_SUPPLEMENT?.meshTypes??{}))if(modelSource(id)&&Object.hasOwn(TYPES,t))typeById[id]=t;
 const key='cqm.atlas.'+n+(model?'.model':'.photo');
 let i=0;
 try{const saved=Number(localStorage.getItem(key));if(Number.isInteger(saved)&&set[saved])i=saved}catch{}
 const link=(d,m,title,showCount=false)=>{const active=n===d&&model===m,count=(m?meshes:photos).filter(x=>d===7||x.day==='gp0'+d).length;
  return '<a class="'+(active?'btn':'secondary')+'" '+(active?'aria-current="page"':'')+' href="#atlas/gp0'+d+'/'+(m?'model':'photo')+'">'+title+(showCount?' <small>('+count+')</small>':'')+'</a>';
 };
 root.innerHTML='<section class="gp av"><div class="gp-head"><a class="crumb" href="#home">‹ Ôn tập</a>'
  +'<select aria-label="Ngày ôn tập">'+days.map(([title],i)=>'<option value="'+(i+1)+'" '+(n===i+1?'selected':'')+'>Ngày '+(i+1)+' · '+escape(title)+'</option>').join('')+'</select></div>'
  +'<div class="rv-switch">'+link(n,false,'Ảnh',true)+link(n,true,'3D',true)+'<a class="secondary" href="#quiz/'+idDay+'">Trắc nghiệm</a></div>'
  +'<div class="av-card article"></div>'+inventory(idDay,model,set,[...photos,...meshes].filter(forDay))
  +'<details class="rv-key"><summary>Chú giải màu</summary><div class="av-legend">'+Object.values(TYPES).map(t=>'<span style="--av-mark:'+t.mark+'"><i aria-hidden="true"></i>'+t.label+'</span>').join('')+'</div></details>'+(model?externalModels(idDay):'')+'</section>';
 const select=root.querySelector('select');
 select.onchange=()=>{location.hash='atlas/gp0'+select.value+'/'+(model?'model':'photo')};
 const card=root.querySelector('.av-card');
 root.querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>{i=Number(b.dataset.index);render();card.scrollIntoView({block:'start'});card.querySelector('input')?.focus({preventScroll:true})});
 function render(){
  if(!set.length){card.classList.add('av-empty');card.innerHTML='<div><h2>Chưa có '+(model?'mô hình 3D':'ảnh thực hành')+' được xác minh cho vùng này</h2><p>Không dùng hình sai hoặc gắn nhãn phỏng đoán. Em vẫn có thể học danh mục cấu trúc bên dưới hoặc đổi dạng hình.</p><div class="av-nav">'+link(n,!model,model?'Xem dạng ảnh':'Xem dạng 3D',true)+link(7,model,'Tổng ôn ảnh và mô hình')+'</div></div>';return}
  const current=set[i],{id,angle,others,answer,pages,x,y,src}=current;
  const type=typeFor(answer,current.type),t=tone(type);
  try{localStorage.setItem(key,String(i))}catch{}
  const mode=model?'3D':'Ảnh';
  const prompt=model?'Cấu trúc có viền sáng là gì?':'Vòng tròn đánh dấu gì?';
  const view=model?'<canvas width="760" height="760" aria-label="Mô hình xoay được; cấu trúc mục tiêu có viền sáng"></canvas><div class="av-tools">'+controls.map(([a,label,aria])=>'<button type="button" disabled class="secondary" data-view="'+a+'" '+(aria?'aria-label="'+aria+'"':'')+(a==='solo'?' aria-pressed="false"':'')+'>'+label+'</button>').join('')+'</div>':'<div class="av-frame"><img src="./'+escape(src)+'" alt="Ảnh thực hành có vòng chỉ điểm"><i aria-hidden="true" hidden style="left:'+x+'%;top:'+y+'%;--av-mark:'+t.mark+'"></i></div>';
  card.innerHTML='<div class="av-visual">'+view+'<span class="av-load" role="status">Đang tải…</span></div>'
   +'<div class="av-panel"><div class="gp-over" aria-live="polite">'+(n===7?'Tổng ôn, ngày '+escape(current.day.slice(3)):'Ngày '+n)+' · '+mode+' · '+(i+1)+' / '+set.length+'</div><h2>'+prompt+'</h2>'
   +(model?'<p>Kéo để xoay hoặc chọn Tách riêng.</p>':'')
   +'<form><input maxlength="100" aria-label="Tên cấu trúc" placeholder="Nhập tên hoặc tự nhẩm" autocomplete="off"><button class="btn" aria-expanded="false" aria-controls="av-answer">Xem đáp án</button></form>'
   +'<div aria-live="polite"><div id="av-answer" hidden><b>'+escape(answer)+'</b><small>'+t.label+(pages?' · Giải phẫu chi dưới 2026 · Tr. '+escape(pages):'')+'</small></div></div>'
   +'<div class="av-nav"><button class="secondary">‹ Trước</button><button class="secondary">'+(i===set.length-1?'Về đầu':'Tiếp')+' ›</button></div>'+credit(current)+'</div>';
  const form=card.querySelector('form'),result=card.querySelector('#av-answer');
  form.onsubmit=e=>{
   e.preventDefault();result.hidden=!result.hidden;
   form.querySelector('button').textContent=result.hidden?'Xem đáp án':'Ẩn đáp án';
   form.querySelector('button').setAttribute('aria-expanded',String(!result.hidden));
  };
  card.querySelectorAll('.av-nav button').forEach((b,j)=>b.onclick=()=>{
   i=(i+(j?1:-1)+set.length)%set.length;render();
   if(card.getBoundingClientRect().top<0)card.scrollIntoView({block:'start'});
   card.querySelectorAll('.av-nav button')[j]?.focus({preventScroll:true});
  });
  const visual=card.querySelector('.av-visual'),msg=visual.querySelector('.av-load');
  function failed(){msg.innerHTML='<button class="secondary">Tải lại hình</button>';msg.querySelector('button').onclick=render}
  if(model)window.gpViewer(visual,{id,angle,others,typeById,types:TYPES}).catch(failed);
  else{
   const img=visual.querySelector('img');
   img.onload=()=>{
    if(src.startsWith('atlas/d1-')&&img.naturalHeight){
     const frame=img.parentElement;
     frame.style.setProperty('--av-ratio',String(img.naturalWidth/img.naturalHeight));
     frame.classList.add('av-plate');
     img.style.width='100%';
    }
    msg.hidden=true;visual.querySelector('i').hidden=false;
   };
   img.onerror=failed;
   if(img.complete)img.naturalWidth?img.onload():failed();
  }
 }
 render();
};
})();
