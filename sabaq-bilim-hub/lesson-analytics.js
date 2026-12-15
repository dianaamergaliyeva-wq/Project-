"use strict";

const analyticsCopy = {
  ru: {
    title:"Аналитика урока", passport:"Паспорт урока", subject:"Предмет", grade:"Класс",
    reportTitle:"Аналитический отчёт об уроке", dynamics:"Динамика урока", jump:"Перейти к разделу",
    eventTitle:"Ключевые события урока", eventTime:"Время с начала (мм:сс)", eventType:"Событие",
    eventTypes:["Объяснение учителя","Вопрос учителя","Ответ учащихся","Вопрос учащихся","Обратная связь","Парная или групповая работа","Корректировка задания","Рефлексия"],
    addEvent:"Добавить событие", removeEvent:"Удалить событие", eventTotal:"Событий", eventEmpty:"Отметьте время и тип события. Записи появятся на карте в хронологическом порядке.",
    eventError:"Укажите время каждого события в формате мм:сс (от 0:00 до 599:59).",
    criteria:["Проверка понимания","Уместность учебных ресурсов","Участие учащихся","Поддержка и доступность"],
    analysisHint:"Показатели строятся по сохранённому наблюдению. В сводку входят только зафиксированные минуты, счётчики, отметки и типы событий.",
    noData:"Пока нет показателей. Сохраните наблюдение или загрузите учебный пример в разделе «Наблюдение».",
    open:"Открыть аналитику", export:"Печать / PDF", unset:"Не указано",
    nextByCriterion:["Проверьте один ответ на выходе из класса и используйте его для планирования следующего урока.",
      "Предложите учащимся объяснить, как выбранный ресурс помог выполнить задание.",
      "Дайте каждому учащемуся время обдумать ответ и обсудить его в паре.",
      "Подготовьте опору для задания и проверьте, кому она помогла выполнить первый шаг."],
    recommendations:"Рекомендации к следующему уроку", choose:"Закрыть"
  },
  kk: {
    title:"Сабақ аналитикасы", passport:"Сабақ паспорты", subject:"Пән", grade:"Сынып",
    reportTitle:"Сабақтың талдамалық есебі", dynamics:"Сабақ барысы", jump:"Бөлімге өту",
    eventTitle:"Сабақтың маңызды оқиғалары", eventTime:"Сабақ басынан бергі уақыт (мм:сс)", eventType:"Оқиға",
    eventTypes:["Мұғалімнің түсіндіруі","Мұғалімнің сұрағы","Оқушылардың жауабы","Оқушылардың сұрағы","Кері байланыс","Жұптық немесе топтық жұмыс","Тапсырманы түзету","Рефлексия"],
    addEvent:"Оқиға қосу", removeEvent:"Оқиғаны алып тастау", eventTotal:"Оқиға саны", eventEmpty:"Оқиғаның уақыты мен түрін белгілеңіз. Жазбалар картада уақыт ретімен көрсетіледі.",
    eventError:"Әр оқиғаның уақытын мм:сс пішімінде енгізіңіз (0:00–599:59).",
    criteria:["Түсінуді тексеру","Оқу ресурстарының орындылығы","Оқушылардың қатысуы","Қолдау және қолжетімділік"],
    analysisHint:"Көрсеткіштер сақталған бақылауға негізделеді. Жиынтыққа тіркелген уақыт, сандық деректер, белгілер және оқиға түрлері кіреді.",
    noData:"Әзірге көрсеткіш жоқ. «Бақылау» бөлімінде бақылауды сақтаңыз немесе оқу мысалын қойыңыз.",
    open:"Аналитиканы ашу", export:"Басып шығару / PDF", unset:"Көрсетілмеген",
    nextByCriterion:["Сабақ соңында бір жауапты тексеріп, нәтижесін келесі сабақты жоспарлауға пайдаланыңыз.",
      "Оқушылардан қолданған ресурс тапсырманы орындауға қалай көмектескенін түсіндіруді сұраңыз.",
      "Әр оқушыға жауапты ойластыруға және оны жұпта талқылауға уақыт беріңіз.",
      "Тапсырмаға тірек дайындап, оның алғашқы қадамды орындауға кімге көмектескенін тексеріңіз."],
    recommendations:"Келесі сабаққа арналған ұсынымдар", choose:"Жабу"
  }
};
const demoLessonEvents=[
  {time:"5:00",type:0},{time:"16:00",type:1},{time:"20:00",type:5},{time:"40:00",type:2},{time:"44:00",type:7}
];
const at=()=>analyticsCopy[state.lang];
const rubricLabels=()=>[...ot().criteria,...at().criteria,...gt().extra];

function eventSeconds(value){
  const match=/^(\d{1,3}):([0-5]\d)$/.exec(String(value).trim());
  return match&&Number(match[1])<600?Number(match[1])*60+Number(match[2]):null;
}
function eventTime(seconds){
  return Math.floor(seconds/60)+":"+String(seconds%60).padStart(2,"0");
}
function analyticsDraftFields(data){
  const t=at(), events=data.events??[];
  return '<section class="card"><h2>'+esc(t.passport)+'</h2><div class="obs-field-grid">'+
    ["subject","grade"].map(key=>'<div class="field"><label for="obs-'+key+'">'+esc(t[key])+'</label><input id="obs-'+key+'" data-obs="'+key+'" maxlength="60" value="'+esc(data[key])+'"></div>').join("")+
    '</div></section><section class="card"><h2>'+esc(t.eventTitle)+'</h2>'+
    (events.length?'':'<p class="sub">'+esc(t.eventEmpty)+'</p>')+
    events.map((item,i)=>'<div class="analytics-event"><div class="field"><label for="evt-time-'+i+'">'+esc(t.eventTime)+'</label><input id="evt-time-'+i+'" data-obs="eventTime" data-row="'+i+'" inputmode="text" maxlength="6" placeholder="5:30" value="'+esc(item.time)+'"></div>'+
      '<div class="field"><label for="evt-type-'+i+'">'+esc(t.eventType)+'</label><select id="evt-type-'+i+'" data-obs="eventType" data-row="'+i+'">'+
      t.eventTypes.map((label,j)=>'<option value="'+j+'" '+(item.type===j?"selected":"")+'>'+esc(label)+'</option>').join("")+'</select></div>'+
      button("×","obsEventRemove","plain",'data-row="'+i+'" aria-label="'+esc(t.removeEvent+" "+(i+1))+'"')+'</div>').join("")+
    '<div class="actions">'+button(t.addEvent,"obsEventAdd","secondary",events.length>=40?"disabled":"")+'</div></section>';
}
function analyticsEventRows(events){
  if(!events?.length)return "";
  const t=at();
  return '<h3>'+esc(t.eventTitle)+' <span class="analytics-meta">· '+esc(t.eventTotal)+' '+events.length+'</span></h3><ol class="analytics-events">'+
    events.map(({seconds,type})=>'<li><time>'+eventTime(seconds)+'</time><span>'+esc(t.eventTypes[type])+'</span></li>').join("")+'</ol>';
}
function criterionNextStep(data){
  const marks=data?.criteria.slice(ot().criteria.length,ot().criteria.length+at().criteria.length)??[];
  const urgent=marks.indexOf(3);
  const index=urgent>=0?urgent:marks.indexOf(1);
  return index<0?[]:[[at().criteria[index],at().nextByCriterion[index]]];
}
function analyticsReport(topic, report, rows=[], {editable=false,notes={},learners=[],example=false,goal="",comparison=""}={}){
  const t=at(), r=rvt(), schoolText=sr();
  const sections=[
    ["overview",t.passport],["lesson-map",t.dynamics],["teacher-data",r.teacher],["learner-data",r.learners],
    ...schoolRubric.map((section,i)=>["rubric-"+i,school(section.title)]),
    ["development-plan",schoolText.conclusion],["appendix",schoolText.appendix]
  ];
  const brand='<span class="report-brand"><span class="hub-symbol" aria-hidden="true"><span><i></i><i></i><i></i></span></span>Sabaq Bilim Hub</span>';
  return '<article class="lesson-analytics-report'+(example?' hub-sample-report':'')+'">'+
    '<div class="lesson-report-hero">'+brand+'<h2>'+esc(t.reportTitle)+'</h2>'+
    (report?'<p>'+esc(report.sample?ot().sample:ot().manual)+'</p>':"")+'</div>'+
    '<div class="lesson-report-nav" data-report-screen-only><label>'+esc(t.jump)+' <select data-report-jump><option value="">—</option>'+
    sections.map(([key,label])=>'<option value="'+key+'">'+esc(label)+'</option>').join("")+'</select></label></div>'+
    '<section class="lesson-report-panel" data-report-section="overview"><h3>'+esc(t.passport)+'</h3><p><strong>'+esc(topic)+'</strong></p>'+
    (goal?'<p>'+esc(goal)+'</p>':"")+
    (report?.subject||report?.grade?'<dl class="analytics-passport">'+["subject","grade"].map(key=>'<div><dt>'+esc(t[key])+'</dt><dd>'+esc(report[key]||t.unset)+'</dd></div>').join("")+'</dl>':"")+
    schoolReportPassport(report?.school?.passport)+'</section>'+
    '<section class="lesson-report-panel" data-report-section="lesson-map"><h3>'+esc(t.dynamics)+'</h3>'+
    (report?obsReport(report,false,false)+analyticsEventRows(report.events):'<p class="notice">'+esc(t.noData)+'</p>')+comparison+'</section>'+
    reportInfographics(report,{learners,showIndividual:editable||learners.length>0})+
    (report?growthMap(report,editable):"")+
    schoolDetails(report?.school,{editable,notes,recommendations:rows})+schoolAppendices(report,editable)+'</article>';
}

document.addEventListener("change",event=>{
  if(!event.target.matches("[data-report-jump]"))return;
  const select=event.target;
  if(!select.value)return;
  const section=select.closest(".lesson-analytics-report").querySelector('[data-report-section="'+select.value+'"]');
  if(!section)return;
  select.value="";
  if(section.matches("details"))section.open=true;
  const target=section.querySelector(":scope > summary")??section;
  target.setAttribute("tabindex",target.matches("summary")?"0":"-1");
  target.focus({preventScroll:true});
  target.scrollIntoView({block:"start"});
});

function openAnalyticsReport(trigger){
  const action=trigger.dataset.action;
  let snapshot, topic, rows, learners=[];
  if(action==="analyticsPrintDraft"&&loggedIn==="teacher"){
    topic=folderName(state.lessonNo,currentFolder()?.topic||(state.point?tx().sampleTitle:dl().untitled));
    snapshot=obsSnapshot(currentFolder()?.observation);
    rows=record().result?.rows;
    learners=currentFolder()?.observation?.learners??[];
  }else if(action==="analyticsPrintShared"&&["coordinator","director"].includes(loggedIn)){
    const entry=publishedReports().find(row=>row.id===Number(trigger.dataset.lesson));
    if(!entry)return;
    topic=folderName(entry.id,entry.topic);
    snapshot=entry.report.observation;
    rows=entry.report.rows;
  }else{return;}
  const dialog=$("#hub-tools"), t=at();
  toolReturn=trigger;
  dialog.classList.remove("hub-chat-dialog");
  dialog.classList.add("sample-report-dialog");
  dialog.innerHTML='<div class="hub-dialog-wrap"><div class="hub-dialog-head"><h2 id="hub-tools-title">'+esc(t.export)+'</h2>'+button(t.choose,"hubClose","plain")+'</div>'+
    analyticsReport(topic,snapshot,rows,{learners})+'<div class="actions">'+button(t.export,"hubPrint")+'</div></div>';
  dialog.querySelectorAll(".growth-point").forEach(point=>{point.open=true;});
  dialog.showModal();
}
