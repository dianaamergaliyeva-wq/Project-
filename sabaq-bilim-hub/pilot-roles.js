"use strict";

const workspaceRoles={
  ru:{
    teacherTitle:"Кабинет учителя",coordinatorTitle:"Кабинет координатора",directorTitle:"Кабинет директора",
    coordinatorLead:"Проверяйте, какие готовые анализы переданы на 1-м, 5-м и 10-м уроках.",
    directorLead:"Сводка формируется по готовым анализам, переданным учителем в этом браузере.",
    progress:"Контрольные точки",received:"Анализ получен",pending:"Анализ ещё не передан",reports:"Передано анализов",covered:"Контрольных точек с анализом",
    measured:"Анализов с показателями",filter:"Показать отчёты",all:"Все уроки",other:"Вне контрольных точек",
    empty:"Для выбранной контрольной точки пока нет переданного анализа.",published:"Анализ передан",draft:"Анализ ещё не передан",
    latest:"Последняя передача",details:"Открыть готовые анализы",scope:"Отчёты в этом браузере",noDate:"Передач пока нет"
  },
  kk:{
    teacherTitle:"Мұғалім кабинеті",coordinatorTitle:"Үйлестіруші кабинеті",directorTitle:"Директор кабинеті",
    coordinatorLead:"1, 5 және 10-сабақтар бойынша қандай дайын талдаулар жіберілгенін тексеріңіз.",
    directorLead:"Жиынтық есеп мұғалім осы браузерде жіберген дайын талдаулар негізінде жасалады.",
    progress:"Бақылау нүктелері",received:"Талдау алынды",pending:"Талдау әлі жіберілмеді",reports:"Жіберілген талдау",covered:"Талдауы бар бақылау нүктесі",
    measured:"Көрсеткіштері бар талдау",filter:"Есептерді көрсету",all:"Барлық сабақ",other:"Бақылау нүктелерінен тыс",
    empty:"Таңдалған бақылау нүктесіне арналған талдау әлі жіберілмеді.",published:"Талдау жіберілді",draft:"Талдау әлі жіберілмеді",
    latest:"Соңғы жіберілген күн",details:"Дайын талдауларды ашу",scope:"Осы браузердегі есептер",noDate:"Әзірге талдау жіберілмеді"
  }
};
let reportFilter="all";
const rt=()=>workspaceRoles[state.lang];

function publishedReports() {
  return [...lessonFolders.values()].sort((a,b)=>a.id-b.id).flatMap(row=>{
    const variants=[row.report_ru,row.report_kk].filter(Boolean);
    if(!variants.length)return [];
    const report=row["report_"+state.lang]??variants[0];
    const updated=variants.reduce((date,item)=>item.date>date?item.date:date,"");
    return [{id:row.id,topic:row.topic,report,updated}];
  });
}
function reportDate(date) {
  return new Date(date).toLocaleDateString(state.lang==="kk"?"kk-KZ":"ru-RU");
}
function checkpointStatus(records) {
  const t=rt();
  const items=points.map((p,i)=>{
    const record=records.find(row=>row.id===lessonNumbers[p]);
    return '<li><span><b>'+esc(p+" · "+tx().labels[i])+'</b><small>'+esc(record?t.received:t.pending)+'</small></span>'+
      (record?'<time datetime="'+esc(record.updated)+'">'+esc(reportDate(record.updated))+'</time>':"")+'</li>';
  }).join("");
  return '<section class="card"><h2>'+esc(t.progress)+'</h2><ul class="role-checkpoints">'+items+'</ul></section>';
}
function reportCards(records, collapse) {
  const t=dl();
  if(!records.length)return '<section class="card"><p class="sub">'+esc(reportFilter!=="all"&&!collapse?rt().empty:t.reportsEmpty)+'</p></section>';
  const markup=records.map(({id,topic,report})=>{
    const title=folderName(id,topic);
    const body='<p class="sub">'+esc(t.reportDate)+' · '+esc(reportDate(report.date))+'</p>'+
      analyticsReport(title,report.observation,report.rows)+'<div class="actions">'+
      reportDownloadButton("shared")+button(at().export,"analyticsPrintShared","plain",'data-lesson="'+id+'"')+'</div>';
    return collapse?'<details class="card report-detail"><summary>'+esc(title)+'</summary>'+body+'</details>':
      '<section class="card"><h3>'+esc(title)+'</h3>'+body+'</section>';
  }).join("");
  return '<div class="stack">'+markup+'</div>';
}
function coordinatorWorkspace(records) {
  const t=rt(),z=dl();
  const visible=reportFilter==="all"?records:records.filter(row=>reportFilter==="other"?!Object.values(lessonNumbers).includes(row.id):row.id===lessonNumbers[reportFilter]);
  return section(t.coordinatorTitle,t.coordinatorLead)+checkpointStatus(records)+
    '<section class="space-top"><div class="section-head"><div><h2>'+esc(z.reports)+'</h2><p>'+esc(z.reportsSub)+'</p></div></div>'+
    '<div class="role-filter field"><label for="report-filter">'+esc(t.filter)+'</label><span class="select"><select id="report-filter">'+
      [["all",t.all],...points.map((point,i)=>[point,point+" · "+tx().labels[i]]),["other",t.other]].map(([id,label])=>
      '<option value="'+id+'" '+(reportFilter===id?"selected":"")+'>'+esc(label)+'</option>').join("")+'</select></span></div>'+
    reportCards(visible,false)+'</section>';
}
function directorWorkspace(records) {
  const t=rt(),z=dl();
  const checkpoints=points.filter(p=>records.some(row=>row.id===lessonNumbers[p])).length;
  const measured=records.filter(row=>Boolean(row.report.observation)).length;
  const metrics=[[records.length,t.reports],[checkpoints+"/"+points.length,t.covered],[measured,t.measured]];
  const latest=records.reduce((date,row)=>row.updated>date?row.updated:date,"");
  return section(t.directorTitle,t.directorLead)+'<div class="metrics">'+metrics.map(([value,label])=>
      '<article class="metric"><b>'+esc(value)+'</b><span>'+esc(label)+'</span></article>').join("")+'</div>'+
    '<div class="grid">'+checkpointStatus(records)+'<section class="card"><h3>'+esc(t.latest)+'</h3><p class="sub">'+esc(latest?reportDate(latest):t.noDate)+'</p></section></div>'+
    '<section class="space-top"><div class="section-head"><div><h2>'+esc(t.details)+'</h2><p>'+esc(z.reportsSub)+'</p></div></div>'+reportCards(records,true)+'</section>';
}
function roleReportWorkspace(){
  const reports=publishedReports();
  return loggedIn==="coordinator"?coordinatorWorkspace(reports):directorWorkspace(reports);
}
function teacherReportStatus() {
  const folder=currentFolder(),t=rt();
  return '<p class="small role-status">'+esc(folder?.report_ru||folder?.report_kk?t.published:t.draft)+'</p>';
}
document.addEventListener("change",event=>{
  if(loggedIn==="coordinator"&&event.target.id==="report-filter"){
    reportFilter=event.target.value;
    render();
    $("#report-filter")?.focus();
  }
});
