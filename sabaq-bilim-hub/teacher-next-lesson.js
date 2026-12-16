"use strict";

const nextLessonCopy={
  ru:{
    title:"Как смоделировать следующий урок", priority:"Что изменить", use:"Вставить в план урока",
    baseline:"В предыдущем уроке критерию соответствовали {met} из {checked} проверенных работ.",
    start:"Быстрая диагностика · 3–5 мин", startText:"Сформулируйте наблюдаемый результат урока. Дайте всем короткое задание по этой цели и определите, какой шаг нужно разобрать.",
    model:"Показ способа · 5–7 мин",
    modelDefault:"Разберите один пример и покажите, как выглядит ответ, который соответствует критерию.",
    practice:"Практика · 10–15 мин", practiceText:"Предложите аналогичное задание. Тем, кто затрудняется, дайте схему или подсказку. Затем попросите каждого выполнить похожий шаг самостоятельно.",
    verify:"Проверка результата · 3–5 мин", verifyText:"Дайте новое индивидуальное задание сопоставимой сложности. Используйте тот же критерий, чтобы сравнить результаты двух уроков.",
    measure:"Посчитайте, сколько работ соответствует критерию, и разделите на число проверенных работ."
  },
  kk:{
    title:"Келесі сабақты қалай жоспарлауға болады", priority:"Нені өзгерту керек", use:"Сабақ жоспарына енгізу",
    baseline:"Алдыңғы сабақта тексерілген {checked} жұмыстың {met}-і критерийге сай болды.",
    start:"Жедел диагностика · 3–5 мин", startText:"Сабақтың бақыланатын нәтижесін тұжырымдаңыз. Сол мақсатқа сай қысқа тапсырма беріп, қай қадамды түсіндіру қажет екенін анықтаңыз.",
    model:"Тәсілді көрсету · 5–7 мин",
    modelDefault:"Бір мысалды талдап, критерийге сай жауаптың қандай болатынын көрсетіңіз.",
    practice:"Практика · 10–15 мин", practiceText:"Ұқсас тапсырма беріңіз. Қиналған оқушыларға сызба немесе нұсқау ұсыныңыз. Содан кейін әр оқушыдан ұқсас қадамды өздігінен орындауды сұраңыз.",
    verify:"Нәтижені тексеру · 3–5 мин", verifyText:"Күрделілігі ұқсас жаңа жеке тапсырма беріңіз. Екі сабақтың нәтижесін салыстыру үшін сол критерийді қолданыңыз.",
    measure:"Критерийге сай жұмыстар санын есептеп, оны тексерілген жұмыстардың жалпы санына бөліңіз."
  }
};

function nextLessonModel(observation,saved){
  const t=nextLessonCopy[state.lang];
  const snapshot=obsSnapshot(observation);
  const marked=snapshot?.school?.indicators??{};
  const ratings=Object.entries(marked);
  const priority=ratings.find(([,entry])=>entry.status===3)??ratings.find(([,entry])=>entry.status===1);
  const rubric=priority?schoolRubric[Number(priority[0].split("-")[0])]:null;
  const strategy=rubric?school(rubric.steps):[];
  const fromObservation=criterionNextStep(observation)[0]??obsNextSteps(observation)[0];
  const fromTranscript=saved?.confirmed?saved.result?.rows?.[0]:null;
  return {
    action:strategy[0]??fromObservation?.[1]??fromTranscript?.[1]??t.modelDefault,
    measure:strategy[1]?strategy[1]+" "+t.measure:t.measure,
    outcome:snapshot?.outcome
  };
}

function nextLessonRecommendations(folder){
  const t=nextLessonCopy[state.lang];
  const {action,measure,outcome}=nextLessonModel(folder.observation,folder["record_"+state.lang]);
  const steps=[[t.start,t.startText],[t.model,t.modelDefault],[t.practice,t.practiceText],[t.verify,t.verifyText+" "+measure]];
  const baseline=outcome?t.baseline.replace("{met}",outcome.met).replace("{checked}",outcome.checked):"";
  return '<section class="teacher-next-lesson"><h3>'+esc(t.title)+'</h3>'+
    (baseline?'<p class="sub">'+esc(baseline)+'</p>':"")+'<p class="sub"><strong>'+esc(t.priority)+'</strong> · '+esc(action)+'</p>'+
    '<ol>'+steps.map(([label,text])=>'<li><strong>'+esc(label)+'</strong><p>'+esc(text)+'</p></li>').join("")+'</ol>'+
    '<div class="actions">'+button(t.use,"useLessonModel","secondary",'data-lesson="'+folder.id+'"')+'</div></section>';
}

function applyLessonModel(id){
  const folder=lessonFolders.get(id);
  if(!folder||loggedIn!=="teacher")return;
  const model=nextLessonModel(folder.observation,folder["record_"+state.lang]);
  selectLesson(id,"analysis");
  const d=record();
  d.goal=model.action;
  d.measure=model.measure;
  render();
  $("#goal")?.focus();
}
