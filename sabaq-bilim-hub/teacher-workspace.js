"use strict";

const teacherWorkspaceCopy={
  ru:{
    dynamics:"Динамика урока", indicators:"Показатели анализа", chronology:"Приложение А. Хронология",
    material:"Приложение Б. Материалы", report:"Образец аналитического отчёта",
    sections:"Разделы анализа", current:"Выбранный урок",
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
    dynamics:"Сабақ барысы", indicators:"Талдау көрсеткіштері", chronology:"А қосымшасы. Хронология",
    material:"Б қосымшасы. Материалдар", report:"Талдамалық есеп үлгісі",
    sections:"Талдау бөлімдері", current:"Таңдалған сабақ",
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
  return [["home","⌂",tx().home],...teacherReportSections(),["progress","↗",tx().progress]];
}

function currentLessonTitle(){
  return folderName(state.lessonNo,currentFolder()?.topic||(state.point?tx().sampleTitle:dl().untitled));
}

function observationHeading(){
  return teacherReportSections().find(([view])=>view===state.view)?.[2]??tw().dynamics;
}

function teacherHome(){
  const t=tx(), w=tw();
  return '<section class="card teacher-overview"><div><h1>'+esc(rt().teacherTitle)+'</h1>'+
    '<p class="teacher-lesson-label">'+esc(w.current)+'</p><p class="teacher-lesson-title">'+esc(currentLessonTitle())+'</p>'+
    '<div class="actions">'+button(at().passport,"navigate","primary",'data-view="passport"')+reportExampleLink(w.report)+'</div></div>'+
    '<div><h2>'+esc(t.checkpoints)+'</h2>'+pointButtons()+'</div></section>'+
    '<div class="grid space-top"><section class="card"><h2>'+esc(w.sections)+'</h2><ol class="teacher-sections">'+
    teacherReportSections().map(([key,icon,label],i)=>'<li><button type="button" data-action="navigate" data-view="'+key+'">'+
      '<span class="nav-icon" aria-hidden="true">'+icon+'</span><span><strong>'+esc(label)+'</strong><small>'+esc(w.descriptions[i])+'</small></span></button></li>').join("")+
    '</ol></section><div class="stack">'+folderPicker()+flow()+'</div></div>';
}
