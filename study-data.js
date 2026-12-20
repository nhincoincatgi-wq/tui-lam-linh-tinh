// Remove only this app's retired data. Settings reset once per browser.
for(const area of ["sessionStorage","localStorage"])try{
 const db=window[area],mark="cqm-reset-dec20";
 for(const k of Object.keys(db)){
  if(/^(cau-qua-mon-nhi-|nhi-y6-(login|unsent|roadmap)-)/.test(k))db.removeItem(k);
 }
 if(!db.getItem(mark)){
  for(const k of ["cqm-appearance-v1","cqm-quiz-feedback-v1","cau-qua-mon-music-v2","cau-qua-mon-pomodoro-v1","nhi-y6-prayer-bell","nhi-player-layout-v1","nhi-break-game-y6-38","nhi-break-difficulty-1"])db.removeItem(k);
  db.setItem(mark,"1");
 }
}catch{}
// Empty course is intentional. Keep lesson and question IDs unique across subjects.
window.STUDY_DATA = {
  version: "empty-20261220", categories: [], primary: [], lessons: [], sources: [],
  axes: ["Kiến thức", "Nhận diện", "Liên hệ", "Ứng dụng", "Ca trắc nghiệm", "Ca tự luận"],
  practice: [], orders: {}
};
