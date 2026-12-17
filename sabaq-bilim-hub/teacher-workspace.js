"use strict";

const teacherWorkspaceCopy={
  ru:{
    dynamics:"Динамика урока", indicators:"Анализ", chronology:"Приложение А. Хронология",
    material:"Приложение Б. Материалы", report:"Образец аналитического отчёта",
    analyticalReport:"Аналитический отчёт", selectedReportSections:"Разделы выбранного урока",
    reportContents:[
      ["Паспорт урока","Тема, класс и сведения об участниках."],
      ["Статистика","Сводные данные наблюдения."],
      ["Карта активности","Динамика и ключевые события урока."],
      ["Методический анализ","Оценка по восьми направлениям."],
      ["Выводы и рекомендации ИИ","Практические шаги для развития."]
    ],
    sections:"Разделы анализа", current:"Выбранный урок",
    planBuilder:"Конструктор КСП",
    planBuilderDescription:"Выберите этапы урока, добавьте задания и материалы, затем просмотрите готовый КСП.",
    planBuilderOpen:"Открыть конструктор", planBuilderClose:"Свернуть конструктор", planBuilderNewTab:"Открыть в новой вкладке",
    sectionNav:"Переход между разделами", back:"Назад", forward:"Вперёд",
    selectAudio:"Выбрать для записи", folderAnalysis:"Анализ урока", editAnalysis:"Перейти к анализу",
    exampleNote:"Образец по уроку биологии «Строение цветка. Виды опыления».",
    openExample:"Открыть образец в новой вкладке", lessonAnalysis:"Анализ выбранного урока",
    savedReport:"Показать сохранённый отчёт",
    folderReport:"Аналитический отчёт урока", draftReport:"Черновик отчёта",
    emptyAnalysis:"Добавьте наблюдения или подтвердите расшифровку и сформируйте рекомендации. Показатели появятся после сохранения данных.",
    descriptions:[
      "Тема, предмет, класс, дата и присутствие.",
      "Этапы урока, время речи, формы работы и вопросы.",
      "Восемь разделов оценки, наблюдения и результаты учащихся.",
      "Сильные стороны, приоритеты развития и план следующего урока.",
      "Ключевые события с отметками времени.",
      "КСП, файлы урока, аудиозапись и расшифровка."
    ]
  },
  kk:{
    dynamics:"Сабақ барысы", indicators:"Талдау", chronology:"А қосымшасы. Хронология",
    material:"Б қосымшасы. Материалдар", report:"Талдамалық есеп үлгісі",
    analyticalReport:"Талдамалық есеп", selectedReportSections:"Таңдалған сабақтың бөлімдері",
    reportContents:[
      ["Сабақ паспорты","Тақырып, сынып және қатысушылар туралы мәлімет."],
      ["Статистика","Бақылау деректерінің жиынтығы."],
      ["Белсенділік картасы","Сабақ барысы мен негізгі оқиғалар."],
      ["Әдістемелік талдау","Сегіз бағыт бойынша бағалау."],
      ["ЖИ қорытындылары мен ұсынымдары","Дамуға арналған практикалық қадамдар."]
    ],
    sections:"Талдау бөлімдері", current:"Таңдалған сабақ",
    planBuilder:"ҚМЖ құрастырғышы",
    planBuilderDescription:"Сабақ кезеңдерін таңдаңыз, тапсырмалар мен материалдарды қосыңыз, содан кейін дайын ҚМЖ-ны қарап шығыңыз.",
    planBuilderOpen:"Құрастырғышты ашу", planBuilderClose:"Құрастырғышты жинау", planBuilderNewTab:"Жаңа қойындыда ашу",
    sectionNav:"Бөлімдер арасында өту", back:"Артқа", forward:"Алға",
    selectAudio:"Жазу үшін таңдау", folderAnalysis:"Сабақты талдау", editAnalysis:"Талдауға өту",
    exampleNote:"«Гүлдің құрылысы. Тозаңдану түрлері» биология сабағы бойынша орыс тіліндегі есеп үлгісі.",
    openExample:"Үлгіні жаңа қойындыда ашу", lessonAnalysis:"Таңдалған сабақты талдау",
    savedReport:"Сақталған есепті көрсету",
    folderReport:"Сабақтың талдамалық есебі", draftReport:"Есеп нобайы",
    emptyAnalysis:"Бақылауды қосыңыз немесе аудиомәтінді бекітіп, ұсынымдар дайындаңыз. Көрсеткіштер деректерді сақтағаннан кейін пайда болады.",
    descriptions:[
      "Тақырып, пән, сынып, күн және қатысу.",
      "Сабақ кезеңдері, сөйлеу уақыты, жұмыс түрлері мен сұрақтар.",
      "Бағалаудың сегіз бөлімі, бақылаулар мен оқушылардың нәтижелері.",
      "Күшті тұстар, даму басымдықтары және келесі сабақтың жоспары.",
      "Уақыты көрсетілген маңызды оқиғалар.",
      "ҚМЖ, сабақ файлдары, аудиожазба және аудиомәтін."
    ]
  }
};
const tw=()=>teacherWorkspaceCopy[state.lang];
const observationViews=["passport","observation","indicators","chronology"];

function teacherReportSections(){
  const t=tw();
  return [
    ["passport","▤",at().passport],["observation","◷",t.dynamics],["indicators","▥",t.indicators],
    ["analysis","✧",sr().conclusion],["chronology","≡",t.chronology],["lesson","▧",t.material]
  ];
}

function teacherWorkspaceNav(){
  return [["home","⌂",tx().home],["indicators","▥",tw().indicators],["progress","↗",tx().progress]];
}

function teacherStepNavigation(){
  const t=tw(), [home, analysis, progress]=teacherWorkspaceNav();
  const pages=[home,analysis,...teacherReportSections().filter(([view])=>view!=="indicators"),progress];
  const index=pages.findIndex(([view])=>view===state.view);
  if(index<0)return "";
  const back=pages[index-1], next=pages[index+1];
  return '<nav class="teacher-step-nav" aria-label="'+esc(t.sectionNav)+'">'+
    button("← "+t.back,"navigate","secondary",back?'data-teacher-step data-view="'+back[0]+'" title="'+esc(back[2])+'"':"disabled")+
    '<span id="teacher-current-section" tabindex="-1" aria-current="step">'+esc(pages[index][2])+'</span>'+
    button(t.forward+" →","navigate","secondary",next?'data-teacher-step data-view="'+next[0]+'" title="'+esc(next[2])+'"':"disabled")+
    '</nav>';
}

function currentLessonTitle(){
  return folderName(state.lessonNo,currentFolder()?.topic||(state.point?tx().sampleTitle:dl().untitled));
}

function observationHeading(){
  return teacherReportSections().find(([view])=>view===state.view)?.[2]??tw().dynamics;
}

const teacherOpenFolders=new Map();
const teacherOpenAnalyses=new Set();
let creatingTeacherFolder=false;

async function createTeacherFolder(){
  if(creatingTeacherFolder||!libraryReady)return;
  creatingTeacherFolder=true;
  const current=state.lessonNo;
  const id=Math.max(current,...lessonFolders.keys())+1;
  try {
    await saveFolder(id,previous=>previous?{}:{topic:dl().untitled});
    if(loggedIn==="teacher"&&state.view==="home"&&state.lessonNo===current){
      teacherOpenFolders.set(id,true);
      selectLesson(id,"home");
    }
  } catch { if(loggedIn==="teacher")toast(dl().saveFailed); }
  finally { creatingTeacherFolder=false; }
}

function teacherFolderAnalysis(folder){
  const observation=folder.observation;
  const snapshot=obsSnapshot(observation);
  const saved=folder["record_"+state.lang];
  const rows=saved?.confirmed?saved.result?.rows??[]:[];
  const learners=observation?.learners??[];
  const w=tw(), arg='data-lesson="'+folder.id+'"';
  const content=snapshot||rows.length||learners.length?
    '<details class="teacher-folder-analysis"><summary>'+esc(w.savedReport)+'</summary><div class="teacher-analysis-body">'+
      analyticsReport(folderName(folder.id,folder.topic),snapshot,rows,{learners,notes:observation?.schoolRatings})+'</div></details>':
    '<p class="small">'+esc(w.draftReport)+'</p><p class="sub">'+esc(w.emptyAnalysis)+'</p>'+
    '<div class="actions">'+button(sr().materialOpen,"openFolder","secondary",arg)+button(w.dynamics,"openFolderObservation","plain",arg)+'</div>';
  return '<section class="teacher-folder-report"><h3>'+esc(w.folderReport)+'</h3>'+content+
    '<div class="actions">'+button(w.editAnalysis,"openFolderAnalysis","plain",arg)+'</div></section>'+
    nextLessonRecommendations(folder);

}

function newLessonButton(){
  return button(dl().newLesson,"newFolder","secondary",libraryReady?"":"disabled");
}

function teacherFolderLibrary(){
  const z=dl(), w=tw();
  const folders=[...lessonFolders.values()].sort((a,b)=>a.id-b.id);
  return '<section class="card teacher-folder-library"><div class="section-head"><h2>'+esc(z.files)+'</h2>'+
    newLessonButton()+'</div>'+
    (storageError?'<p class="notice">'+esc(z.saveFailed)+'</p>':"")+
    (folders.length?'<div class="stack">'+folders.map(folder=>{
      const selected=folder.id===state.lessonNo;
      const open=teacherOpenFolders.get(folder.id)??selected;
      const analysisOpen=teacherOpenAnalyses.has(folder.id);
      const arg='data-lesson="'+folder.id+'"';
      return '<details class="teacher-lesson-folder" data-teacher-folder="'+folder.id+'"'+(open?' open':'')+'>'+
        '<summary>'+esc(folderName(folder.id,folder.topic))+'</summary><div class="teacher-folder-body">'+
        '<div class="actions">'+(selected?'<span class="tag">'+esc(w.current)+'</span>':button(w.selectAudio,"selectAudioLesson","secondary",arg))+
        button(z.openFolder,"openFolder","plain",arg)+'</div><h3>'+esc(z.audioTitle)+'</h3>'+lessonAudioList(folder)+
        '<details class="teacher-folder-analysis" data-teacher-analysis="'+folder.id+'"'+(analysisOpen?' open':'')+'>'+
        '<summary>'+esc(w.folderAnalysis)+'</summary><div class="teacher-analysis-body">'+(analysisOpen?teacherFolderAnalysis(folder):"")+'</div></details></div></details>';
    }).join("")+'</div>':'<p class="sub">'+esc(z.closed)+'</p>')+'</section>';
}

document.addEventListener("toggle",event=>{
  const disclosure=event.target;
  if(loggedIn!=="teacher"||!disclosure.isConnected)return;
  if(disclosure.dataset.teacherFolder){
    teacherOpenFolders.set(Number(disclosure.dataset.teacherFolder),disclosure.open);
    if(!disclosure.open)disclosure.querySelectorAll("audio").forEach(player=>player.pause());
  }
  if(disclosure.dataset.teacherAnalysis){
    const id=Number(disclosure.dataset.teacherAnalysis);
    if(disclosure.open){
      teacherOpenAnalyses.add(id);
      const body=disclosure.querySelector(".teacher-analysis-body");
      const folder=lessonFolders.get(id);
      if(folder&&!body.hasChildNodes())body.innerHTML=teacherFolderAnalysis(folder);
    } else teacherOpenAnalyses.delete(id);
  }
},true);

function teacherAnalysisSections(){
  const w=tw();
  return '<section class="card space-top"><h2>'+esc(w.sections)+'</h2><ol class="teacher-sections">'+
    teacherReportSections().slice(0,3).map(([key,icon,label],i)=>{
      const linkText='<span class="nav-icon" aria-hidden="true">'+icon+'</span>'+
        '<span><strong>'+esc(label)+'</strong><small>'+esc(w.descriptions[i])+'</small></span>';
      return '<li>'+(key==="indicators"?'<a href="#analysis-indicators">'+linkText+'</a>':
        '<button type="button" data-action="navigate" data-view="'+key+'">'+linkText+'</button>')+'</li>';
    }).join("")+'</ol></section>';
}

function teacherAnalysisReport(){
  const w=tw();
  const anchors=["overview","overview","dynamics","section-1","assessment"];
  const icons=["▤","▥","↗","◉","✧"];
  const reportLinks=w.reportContents.map(([title,description],i)=>
    '<li><a href="'+reportExampleFile+'#'+anchors[i]+'" target="_blank" rel="noopener"><span class="nav-icon" aria-hidden="true">'+icons[i]+'</span>'+
    '<span><strong>'+esc(title)+'</strong><small>'+esc(description)+'</small></span></a></li>'
  ).join("");
  const selectedLinks=teacherReportSections().slice(3).map(([view,,label])=>
    button(label,"navigate","secondary",'data-view="'+view+'"')
  ).join("");
  return '<section class="card space-top teacher-analysis-report" aria-labelledby="teacher-analysis-report-title">'+
    '<h2 id="teacher-analysis-report-title">'+esc(w.analyticalReport)+'</h2><p class="sub">'+esc(w.exampleNote)+'</p>'+
    '<div class="teacher-report-showcase"><ul class="teacher-sections">'+reportLinks+'</ul>'+reportExamplePreview(w.openExample)+
    '</div><div class="teacher-report-selected"><h3>'+esc(w.selectedReportSections)+'</h3><div class="actions">'+selectedLinks+'</div></div></section>';
}

function teacherHome(){
  const t=tx(), w=tw(), z=dl();
  return '<div class="teacher-home-layout"><div class="teacher-home-main">'+
    '<section class="card teacher-overview"><div><h1>'+esc(rt().teacherTitle)+'</h1>'+
    '<p class="teacher-lesson-label">'+esc(w.current)+'</p><p class="teacher-lesson-title">'+esc(currentLessonTitle())+'</p>'+
    '<div class="actions">'+button(at().passport,"navigate","primary",'data-view="passport"')+reportExampleLink(w.report)+'</div></div>'+
    '<div><h2>'+esc(t.checkpoints)+'</h2>'+pointButtons()+'</div></section>'+
    '<section class="card space-top teacher-plan-builder" aria-labelledby="teacher-plan-builder-title">'+
    '<h2 id="teacher-plan-builder-title">'+esc(w.planBuilder)+'</h2><p class="sub">'+esc(w.planBuilderDescription)+'</p>'+
    '<details><summary class="hub-action"><span class="plan-builder-open">'+esc(w.planBuilderOpen)+'</span>'+
    '<span class="plan-builder-close">'+esc(w.planBuilderClose)+'</span></summary>'+
    '<div class="actions"><a href="lesson-plan-builder.html" target="_blank" rel="noopener">'+esc(w.planBuilderNewTab)+'</a></div>'+
    '<iframe src="lesson-plan-builder.html" title="'+esc(w.planBuilder)+'" loading="lazy"></iframe></details></section>'+
    '<section class="card space-top"><div class="section-head"><div><h2>'+esc(z.audioTitle)+'</h2><p class="sub">'+esc(z.audioLocal)+'</p></div>'+
    newLessonButton()+'</div>'+audioControls()+'</section>'+
    teacherFolderLibrary()+'</div><aside class="teacher-home-workflow">'+flow()+'</aside></div>';
}
