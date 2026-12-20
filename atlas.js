(() => {
'use strict';
let pack;
const photos=[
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
const models=[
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
const controls=[['left','↶','Xoay trái'],['right','↷','Xoay phải'],['out','−','Thu nhỏ'],['in','+','Phóng to'],['solo','Tách riêng'],['reset','Đặt lại']];
window.openAtlas=(root,param)=>{
 const day=param==='gp02'?2:1,model=location.hash.split('/')[2]==='model';
 const set=(model?models:photos)[day-1],key='cqm.atlas.'+day+(model?'.model':'.photo');
 let i=0;
 try{const n=Number(localStorage.getItem(key));if(Number.isInteger(n)&&set[n])i=n}catch{}
 const link=(d,m,title)=>`<a class="${day===d&&model===m?'btn':'secondary'}" ${day===d&&model===m?'aria-current="true"':''} href="#atlas/gp0${d}/${m?'model':'photo'}">${title}</a>`;
 root.innerHTML=`<section class="gp av">
 <div class="gp-head"><div class="gp-over">Thực hành · Chi dưới</div><a class="crumb" href="#lesson/gp0${day}">Về bài ngày ${day} ›</a></div>
 <h1>Nhận diện ${day===1?'xương và khớp háng':'vùng mông'}</h1>
 <div class="av-tabs"><div>${link(1,model,'Ngày 1')}${link(2,model,'Ngày 2')}</div><div>${link(day,false,'Ảnh')}${link(day,true,'Mô hình 3D')}</div></div>
 <div class="av-card article"></div>
 ${model?`<p class="gp-hint"><a href="https://github.com/Kevin-Mattheus-Moerman/BodyParts3D">BodyParts3D</a>, (c) The Database Center for Life Science licensed under <a href="https://creativecommons.org/licenses/by-sa/2.1/jp/">CC Attribution-Share Alike 2.1 Japan</a>. Lưới đã chuyển định dạng và tô màu, cùng giấy phép.</p>`:''}</section>`;
 const card=root.querySelector('.av-card');
 if(!model&&!pack){
  card.innerHTML=`<div><h2>Mở bộ ảnh riêng</h2><p>Chọn tệp Anh-chi-duoi-1-2.json đã tải về. Ảnh chỉ mở trong thẻ này và không gửi lên máy chủ.</p>
   <label class="btn">Chọn bộ ảnh<input type="file" accept=".json,application/json" hidden></label><p role="status"></p></div>
   <div><p>Chưa có tệp ảnh?</p>${link(day,true,'Luyện 3D ngay')}</div>`;
  const status=card.querySelector('[role=status]');
  card.querySelector('input').onchange=async e=>{
   const file=e.target.files[0];if(!file)return;
   try{
    if(file.size>1500000)throw Error();
    const data=JSON.parse(await file.text());
    for(const [id] of photos.flat())if(typeof data[id]!=='string'||!/^UklGR[A-Za-z0-9+/]+=*$/.test(data[id]))throw Error();
    pack={};
    for(const [id] of photos.flat()){
     if(pack[id])continue;
     const bytes=Uint8Array.from(atob(data[id]),c=>c.charCodeAt(0));
     pack[id]=URL.createObjectURL(new Blob([bytes],{type:'image/webp'}));
    }
    render();
   }catch{status.textContent='Không đọc được bộ ảnh. Chọn lại tệp JSON ngày 1 và 2.'}
  };
  return;
 }
 function render(){
  const [id,x,y,answer,pages]=set[i];
  try{localStorage.setItem(key,String(i))}catch{}
  card.innerHTML=`<div class="av-visual">
   ${model?`<canvas width="760" height="760" aria-label="Mô hình xoay được, tìm cấu trúc màu cam"></canvas>
    <div class="av-tools">${controls.map(([action,label,aria])=>`<button disabled class="secondary" data-view="${action}" ${aria?'aria-label="'+aria+'"':''}>${label}</button>`).join('')}</div>`:
    `<div class="av-frame"><img src="${pack[id]}" alt="Ảnh thực hành có vòng chỉ điểm"><i hidden style="left:${x}%;top:${y}%"></i></div>`}
    <span class="av-load" role="status">Đang tải…</span></div>
   <div class="av-panel"><div class="gp-over" aria-live="polite">Ngày ${day} · ${model?'3D':'Ảnh'} · ${i+1} / ${set.length}</div>
   <h2>${model?'Cấu trúc màu cam là gì?':'Vòng tròn đánh dấu gì?'}</h2>
   ${model?'<p>Kéo để xoay hoặc chọn Tách riêng.</p>':''}
   <form><input maxlength="100" aria-label="Tên cấu trúc" placeholder="Nhập tên hoặc tự nhẩm" autocomplete="off">
   <button class="btn" aria-expanded="false" aria-controls="av-answer">Xem đáp án</button></form>
   <div aria-live="polite"><div id="av-answer" hidden><b>${answer}</b><small>Giải phẫu chi dưới 2026 · Tr. ${pages}</small></div></div>
   <div class="av-nav"><button class="secondary">‹ Trước</button><button class="secondary">${i===set.length-1?'Về đầu':'Tiếp'} ›</button></div></div>`;
  const form=card.querySelector('form'),result=card.querySelector('#av-answer');
  form.onsubmit=e=>{
   e.preventDefault();result.hidden=!result.hidden;
   form.querySelector('button').textContent=result.hidden?'Xem đáp án':'Ẩn đáp án';
   form.querySelector('button').setAttribute('aria-expanded',String(!result.hidden));
  };
  card.querySelectorAll('.av-nav button').forEach((b,j)=>b.onclick=()=>{
   i=(i+(j?1:-1)+set.length)%set.length;render();
   if(card.getBoundingClientRect().top<0)card.scrollIntoView({block:'start'});
  });
  const visual=card.querySelector('.av-visual'),msg=visual.querySelector('.av-load');
  function failed(){msg.innerHTML='<button class="secondary">Tải lại hình</button>';msg.querySelector('button').onclick=render}
  if(model)window.gpViewer(visual,{id,angle:x,others:day===2?[...y,16202,16586,24474]:y}).catch(failed);
  else{
   const img=visual.querySelector('img');
   img.onload=()=>{msg.hidden=true;visual.querySelector('i').hidden=false};
   img.onerror=failed;
   if(img.complete)img.naturalWidth?img.onload():failed();
  }
 }
 render();
};
})();
