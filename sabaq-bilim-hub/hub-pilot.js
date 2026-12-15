"use strict";

let captureSelection=0;
let toolReturn=null;
let materialDraft="";
let promptDraft="";

const pilotCopy={
 ru:{
  captures:[
   ["Действия учителя","Объяснение, вопросы, паузы на обдумывание и обратная связь.","В примере учитель просит обосновать выбор общего знаменателя."],
   ["Вовлечённость учащихся","Ответы, вопросы учеников и участие в работе в парах и группах.","На 5-м уроке ответы учащихся заняли 13 из 45 минут."],
   ["Время и структура урока","Длительность начала, объяснения, практики и подведения итогов.","Разметку времени учитель может уточнить после урока."],
   ["Корректировки хода урока","Какое изменение учитель внёс между уроками и что наблюдал после этого.","Учитель добавил обсуждение в парах и проверил, изменилось ли время ответов."],
   ["Материалы наблюдения","КСП, ZIP с заданиями, аудиозапись и личные заметки в папке урока.","Координатор и директор получают готовый анализ, который передал учитель."]
  ],
  reportTitle:"Пример аналитического отчёта",reportOpen:"Открыть пример отчёта",reportOnly:"Разбор учебного примера для профессионального развития.",reportPassport:"Паспорт урока",reportTopic:"Математика · 7 класс · Сложение дробей с разными знаменателями",reportGoal:"Цель — объяснить выбор общего знаменателя и сложить две дроби.",
  reportMap:"Карта урока",reportCompare:"Динамика ответов учащихся",reportMethod:"Методический вывод",reportNext:"Следующий шаг",
  reportNote:"На 5-м уроке учащиеся объясняли выбор знаменателя в парах. В примере время ответов выросло с 10 до 13 минут относительно 1-го урока. Это показатель участия в разговоре.",
  reportAction:"Дать парам две дроби и попросить по очереди объяснить общий знаменатель. В конце собрать самостоятельный ответ, чтобы отдельно проверить понимание.",
  print:"Распечатать / сохранить PDF",close:"Закрыть",
  aiTitle:"ИИ-помощник для материалов урока",aiOpen:"Открыть ИИ-помощника",aiIntro:"Соберите черновик КСП, рабочего листа или формативного оценивания по теме и цели обучения.",
  aiLocal:"Демо собирает черновик по правилам. Для генерации с ИИ скопируйте готовый запрос и откройте его в ChatGPT.",
  aiKinds:["Краткосрочный план (КСП)","Рабочий лист","Формативное оценивание (ФО)"],
  aiLabels:["Предмет","Класс","Тема урока","Цель обучения","Язык материала","Формат"],
  defaultValues:["Математика","7","Сложение дробей с разными знаменателями","Складывать дроби с разными знаменателями и объяснять выбор общего знаменателя."],
  generate:"Собрать черновик",copy:"Скопировать материал",copyPrompt:"Скопировать запрос для ИИ",openChat:"Открыть ChatGPT",paste:"Вставить в материалы урока",
  output:"Черновик материала",copied:"Скопировано.",failed:"Выделите текст и скопируйте его вручную.",inserted:"Материал добавлен в выбранный урок."
 },
 kk:{
  captures:[
   ["Мұғалім әрекеттері","Түсіндіру, сұрақтар, ойлануға берілген уақыт және кері байланыс.","Мысалда мұғалім ортақ бөлімнің таңдалуын негіздеуді сұрайды."],
   ["Оқушылардың қатысуы","Оқушылардың жауаптары, сұрақтары және жұптық, топтық жұмысқа қатысуы.","5-сабақта оқушылардың жауаптары 45 минуттың 13 минутын алды."],
   ["Сабақ уақыты мен құрылымы","Бастапқы кезең, түсіндіру, практика және қорытындының ұзақтығы.","Мұғалім сабақтан кейін уақыт белгілеулерін нақтылай алады."],
   ["Сабақ барысындағы өзгерістер","Мұғалім сабақтар арасында нені өзгертті және кейін нені байқады.","Мұғалім жұптық талқылау қосып, жауап беру уақытының өзгерісін тексерді."],
   ["Бақылау материалдары","ҚМЖ, тапсырмалардың ZIP архиві, аудио мен жеке жазбалар сабақ қалтасында сақталады.","Үйлестіруші мен директор мұғалім жіберген дайын талдауды алады."]
  ],
  reportTitle:"Талдау есебінің үлгісі",reportOpen:"Есеп үлгісін ашу",reportOnly:"Кәсіби дамуға арналған оқу мысалының талдауы.",reportPassport:"Сабақ паспорты",reportTopic:"Математика · 7-сынып · Бөлімдері әртүрлі бөлшектерді қосу",reportGoal:"Мақсат — ортақ бөлімнің таңдалуын түсіндіріп, екі бөлшекті қосу.",
  reportMap:"Сабақ картасы",reportCompare:"Оқушылар жауаптарының өзгерісі",reportMethod:"Әдістемелік қорытынды",reportNext:"Келесі қадам",
  reportNote:"5-сабақта оқушылар бөлімнің таңдалуын жұпта түсіндірді. Мысалда жауап беру уақыты 1-сабақтағы 10 минуттан 13 минутқа өсті. Бұл талқылауға қатысу көрсеткіші.",
  reportAction:"Жұптарға екі бөлшек беріп, ортақ бөлімді кезекпен түсіндіруді сұраңыз. Түсінуді бөлек тексеру үшін сабақ соңында өздік жауап алыңыз.",
  print:"Басып шығару / PDF сақтау",close:"Жабу",
  aiTitle:"Сабақ материалдарына арналған ЖИ көмекшісі",aiOpen:"ЖИ көмекшісін ашу",aiIntro:"Тақырып пен оқу мақсаты бойынша ҚМЖ, жұмыс парағы немесе қалыптастырушы бағалау жобасын дайындаңыз.",
  aiLocal:"Демо нобайды ережелер бойынша құрастырады. ЖИ арқылы әзірлеу үшін дайын сұрауды көшіріп, ChatGPT-ге енгізіңіз.",
  aiKinds:["Қысқа мерзімді жоспар (ҚМЖ)","Жұмыс парағы","Қалыптастырушы бағалау (ҚБ)"],
  aiLabels:["Пән","Сынып","Сабақ тақырыбы","Оқу мақсаты","Материал тілі","Пішімі"],
  defaultValues:["Математика","7","Бөлімдері әртүрлі бөлшектерді қосу","Бөлімдері әртүрлі бөлшектерді қосу және ортақ бөлімнің таңдалуын түсіндіру."],
  generate:"Нобай құрастыру",copy:"Материалды көшіру",copyPrompt:"ЖИ сұрауын көшіру",openChat:"ChatGPT ашу",paste:"Сабақ материалдарына қосу",
  output:"Материал нобайы",copied:"Көшірілді.",failed:"Мәтінді белгілеп, қолмен көшіріңіз.",inserted:"Материал таңдалған сабаққа қосылды."
 }
};
const pc=()=>pilotCopy[state.lang];
function captureBody(){
 const [title,description,example]=pc().captures[captureSelection];
 return '<h3>'+esc(title)+'</h3><div><p>'+esc(description)+'</p><small>'+esc(example)+'</small></div>';
}
function captureOptions(){
 return '<div class="capture-options" role="group" aria-label="'+esc(ht().seeTitle)+'">'+pc().captures.map(([title],i)=>
  '<button type="button" class="capture-option" data-action="capture" data-index="'+i+'" aria-pressed="'+(captureSelection===i)+'" aria-controls="capture-detail"><span class="capture-marker" aria-hidden="true">'+["✦","◉","◷","↻","▤"][i]+'</span>'+esc(title)+'</button>').join("")+
  '</div><div class="capture-detail" id="capture-detail" aria-live="polite">'+captureBody()+'</div>';
}
function assistantSection(){
 const d=pc();
 return '<section class="hub-ai" id="hub-assistant"><div class="hub-shell"><div><h2>'+esc(d.aiTitle)+'</h2><p>'+esc(d.aiIntro)+'</p><div class="hub-ai-cta">'+button(d.aiOpen,"hubAssistant","hub-action")+'</div></div><ul class="hub-ai-formats">'+d.aiKinds.map(k=>'<li>'+esc(k)+'</li>').join("")+'</ul></div></section>';
}
function reportExample(){
 const d=pc(), h=ht(), values=hubMinutes[1];
 const demo=schoolSnapshot(schoolDemoObservation());
 const events=demoLessonEvents.map(({time,type})=>({seconds:eventSeconds(time),type}));
 return '<article class="hub-sample-report"><span class="tag">'+esc(h.demoLabel)+'</span><h3>'+esc(d.reportPassport)+'</h3><p><b>'+esc(d.reportTopic)+'</b></p><p>'+esc(d.reportGoal)+'</p>'+schoolReportPassport(demo.passport)+
 reportInfographics({total:45,values,outcome:demoGrowthOutcome,school:demo},{learners:exampleReportLearners(),showIndividual:true})+
 growthMap({criteria:demoGrowthCriteria,outcome:demoGrowthOutcome})+'<h3>'+esc(d.reportMap)+'</h3><div class="hub-track" aria-hidden="true">'+values.map((v,i)=>'<i class="hub-tone-'+i+'" style="width:'+v/45*100+'%"></i>').join("")+'</div><p>'+h.parts.map((x,i)=>esc(x)+' '+values[i]+' '+esc(h.unit)).join(' · ')+'</p>'+
 schoolDetails(demo)+schoolAppendices({events})+
 '<h3>'+esc(d.reportCompare)+'</h3><div class="tablewrap"><table class="hub-report-table"><thead><tr>'+h.phase.map(x=>'<th scope="col">'+esc(x)+'</th>').join("")+'</tr></thead><tbody><tr>'+hubMinutes.map(m=>'<td>'+m[1]+' / 45 '+esc(h.unit)+' ('+Math.round(m[1]/45*100)+'%)</td>').join("")+'</tr></tbody></table></div>'+
 '<h3>'+esc(d.reportMethod)+'</h3><p>'+esc(d.reportNote)+'</p><h3>'+esc(d.reportNext)+'</h3><p>'+esc(d.reportAction)+'</p><footer>Sabaq Bilim Hub · '+esc(d.reportOnly)+'</footer></article>';
}
function openHubDialog(kind,trigger){
 const d=pc(),dialog=$("#hub-tools");
 if(dialog.open)dialog.close();
 toolReturn=trigger;
 materialDraft="";
 promptDraft="";
 const report=kind==="report";
 const inputs=d.aiLabels.slice(0,3).map((name,i)=>'<div class="field '+(i===2?'wide':'')+'"><label for="ai-'+i+'">'+esc(name)+'</label><input type="text" id="ai-'+i+'" name="p'+i+'" maxlength="180" required value="'+esc(d.defaultValues[i])+'"></div>').join("");
 const body=report?reportExample()+'<div class="actions">'+button(d.print,"hubPrint","secondary")+'</div>':
  '<form id="hub-ai-form"><div class="hub-dialog-form">'+inputs+'<div class="field wide"><label for="ai-3">'+esc(d.aiLabels[3])+'</label><textarea id="ai-3" name="p3" maxlength="650" required>'+esc(d.defaultValues[3])+'</textarea></div>'+
  '<div class="field"><label for="ai-language">'+esc(d.aiLabels[4])+'</label><span class="select"><select id="ai-language" name="lang"><option value="ru" '+(state.lang==="ru"?"selected":"")+'>Русский</option><option value="kk" '+(state.lang==="kk"?"selected":"")+'>Қазақша</option></select></span></div>'+
  '<div class="field"><label for="ai-kind">'+esc(d.aiLabels[5])+'</label><span class="select"><select id="ai-kind" name="kind">'+d.aiKinds.map((x,i)=>'<option value="'+i+'">'+esc(x)+'</option>').join("")+'</select></span></div></div>'+
  '<div class="actions"><button class="primary" type="submit">'+esc(d.generate)+'</button></div></form>'+
  '<section id="hub-ai-result" hidden><div class="output" aria-live="polite"><h3>'+esc(d.output)+'</h3><pre id="ai-draft"></pre></div><div class="actions">'+button(d.copy,"copyMaterial","plain")+button(d.copyPrompt,"copyAIPrompt","secondary")+
  '<a class="hub-quiet" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">'+esc(d.openChat)+'</a>'+
  (loggedIn==="teacher"?button(d.paste,"appendMaterial","primary"):"")+'</div></section>';
 dialog.classList.toggle("sample-report-dialog",report);
 dialog.innerHTML='<div class="hub-dialog-wrap"><div class="hub-dialog-head"><div><h2 id="hub-tools-title">'+esc(report?d.reportTitle:d.aiTitle)+'</h2><p>'+esc(report?d.reportOnly:d.aiLocal)+'</p></div>'+ '<div class="report-dialog-actions">'+(report?reportDownloadButton("dialog"):"")+button(d.close,"hubClose","plain")+'</div></div>'+body+'</div>';
 dialog.showModal();
 if(report&&reportAnchors.includes(trigger.dataset.section)){
   const section=dialog.querySelector('[data-report-section="'+trigger.dataset.section+'"]');
   section?.setAttribute("tabindex","-1");
   section?.focus({preventScroll:true});
   section?.scrollIntoView({block:"start"});
 }
}
function materialContent(lang,kind,subject,level,topic,goal){
 const kaz=lang==="kk", headings=pilotCopy[lang].aiKinds;
 const core=kaz?
   [subject+' · '+level+'-сынып','Тақырып: '+topic,'Оқу мақсаты: '+goal]:
   [subject+' · '+level+' класс','Тема: '+topic,'Цель: '+goal];
 const activities=kaz?[
    'Өздік жұмыс: «'+topic+'» тақырыбынан бір ұғымды таңдап, оны мысал арқылы түсіндір.',
    'Жұптық жұмыс: мысалдарыңды салыстырыңдар. Қай түсіндіру мақсатын жақсы көрсетеді? Бір дәлел келтір.',
    'Қорытынды: оқу мақсатына сай бір жаңа тапсырма ұсын және оны қалай тексеретініңді жаз.'
   ]:[
    'Самостоятельно: выбери понятие по теме «'+topic+'» и поясни его на примере.',
    'В паре: сравните примеры. Какое объяснение лучше раскрывает цель урока? Приведите один аргумент.',
    'В конце: предложи новое задание под цель урока и напиши, как проверить ответ.'
   ];
 const criteria=kaz?['Мысал тақырыпқа сәйкес.','Түсіндіру оқу мақсатына сүйенеді.','Жауапты нақты мысалмен немесе дәлелмен негіздейді.']:
   ['Пример соответствует теме.','Объяснение опирается на цель урока.','Ответ обоснован конкретным примером или аргументом.'];
 let body;
 if(kind===0) body=(kaz?
   ['Басы · 5 мин: оқу мақсатын таныстырып, алдыңғы білімді бір қысқа сұрақпен тексеріңіз.','Түсіндіру · 10 мин: бір үлгіні көрсетіп, оқушылардан шешім қадамын түсіндіруді сұраңыз.','Практика · 23 мин','Қорытынды · 7 мин']:
   ['Начало · 5 мин: назовите цель и проверьте исходные знания одним коротким вопросом.','Объяснение · 10 мин: разберите пример и попросите учащихся объяснить один шаг решения.','Практика · 23 мин','Итог · 7 мин']).flatMap((x,i)=>i===2?[x,"• "+activities[0],"• "+activities[1]]:i===3?[x,"• "+activities[2]]:[x]);
 else if(kind===1) body=activities.map((x,i)=>(i+1)+'. '+x);
 else body=[activities[0],activities[2],'',kaz?'Дескрипторлар':'Дескрипторы',...criteria.map(x=>'• '+x)];
 return [headings[kind],...core,'',...body,'',kaz?'Қолдау: сөйлемнің басын немесе үлгі беріңіз. Қосымша: жауапты жаңа жағдайға қолданыңыз.':'Поддержка: дайте начало фразы или пример. Усложнение: предложите применить ответ в новой ситуации.'].join('\n');
}
document.addEventListener("submit",event=>{
 if(event.target.id!=="hub-ai-form")return;
 event.preventDefault();
 const form=new FormData(event.target);
 const fields=[0,1,2,3].map(i=>String(form.get("p"+i)??"").trim());
 if(fields.some(x=>!x))return;
 const [subject,level,topic,goal]=fields,lang=form.get("lang")==="kk"?"kk":"ru";
 const kind=Number(form.get("kind"));
 materialDraft=materialContent(lang,kind,subject,level,topic,goal);
 const kindName=pilotCopy[lang].aiKinds[kind];
 promptDraft=lang==="kk"?
  'Қазақстан мектебінің мұғаліміне арналған '+kindName+' құрастыр. Жауап қазақ тілінде болсын. Пән: '+subject+'. Сынып: '+level+'. Тақырып: '+topic+'. Оқу мақсаты: '+goal+'. Тапсырмалар оқу мақсатына сай болсын. Нақты нұсқау, саралау және нәтижені тексеру тәсілін көрсет. Бағдарлама кодын ойдан шығарма.':
  'Подготовь «'+kindName+'» для учителя школы Казахстана на русском языке. Предмет: '+subject+'. Класс: '+level+'. Тема: '+topic+'. Цель обучения: '+goal+'. Согласуй содержание с целью. Добавь понятные инструкции, дифференциацию и проверку результата. Не выдумывай коды учебной программы.';
 $("#ai-draft").textContent=materialDraft;
 $("#hub-ai-result").hidden=false;
});
async function copyHubText(text){
 if(!text)return;
 try{await navigator.clipboard.writeText(text);toast(pc().copied);}
 catch{
  const area=document.createElement("textarea");
  area.value=text;area.style.position="fixed";area.style.opacity="0";
  $("#hub-tools").append(area);area.select();
  try{toast(document.execCommand("copy")?pc().copied:pc().failed);}
  catch{toast(pc().failed);}
  finally{area.remove();}
 }
}
function pilotAction(a,b){
 if(a==="capture"){
   captureSelection=Number(b.dataset.index);
   document.querySelectorAll("[data-action=capture]").forEach((node,i)=>node.setAttribute("aria-pressed",String(i===captureSelection)));
   $("#capture-detail").innerHTML=captureBody();
   return true;
 }
 if(a==="hubReport"||a==="hubAssistant"){openHubDialog(a==="hubReport"?"report":"assistant",b);return true;}
 if(a==="hubClose"){ $("#hub-tools")?.close();return true;}
 if(a==="hubDownloadReport"){downloadReportPdf(b);return true;}
 if(a==="hubPrint"){
   const closed=[...$("#hub-tools").querySelectorAll(".growth-point:not([open]), .report-disclosure:not([open])")];
   closed.forEach(point=>{point.open=true;});
   document.body.classList.add("hub-print");
   try{window.print();}finally{document.body.classList.remove("hub-print");closed.forEach(point=>{point.open=false;});}
   return true;
 }
 if(a==="copyMaterial"||a==="copyAIPrompt"){copyHubText(a==="copyMaterial"?materialDraft:promptDraft);return true;}
 if(a==="appendMaterial"&&loggedIn==="teacher"&&materialDraft){
   const d=record();
   d.lesson=[d.lesson.trim(),materialDraft].filter(Boolean).join("\n\n");
   invalidate(d);persistRecord(d);$("#hub-tools").close();hubView="workspace";go("lesson");toast(pc().inserted);return true;
 }
 return false;
}
document.addEventListener("close",event=>{
 if(event.target.id==="hub-tools"){
  document.body.classList.remove("hub-print");
  toolReturn?.focus();
 }
},true);
