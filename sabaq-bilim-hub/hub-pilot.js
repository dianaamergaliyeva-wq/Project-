"use strict";

let toolReturn=null;
let materialDraft="";
let promptDraft="";

const pilotCopy={
 ru:{
  captureGroups:["Действия учителя","Действия учеников"],
  captures:[
   ["Объяснение и обратная связь","Объяснение, вопросы, паузы на обдумывание и обратная связь.","В примере учитель просит обосновать выбор общего знаменателя."],
   ["Вовлечённость учащихся","Ученики отвечают, задают вопросы, объясняют решения и обсуждают задания в парах и группах.","На 5-м уроке ученики объясняют выбор общего знаменателя в парах и делятся ответами с классом."],
   ["Время и структура урока","Длительность начала, объяснения, практики и подведения итогов.","Разметку времени учитель может уточнить после урока."],
   ["Корректировки хода урока","Какое изменение учитель внёс между уроками и что наблюдал после этого.","Учитель добавил обсуждение в парах и проверил, изменилось ли время ответов."],
   ["Материалы наблюдения","КСП, ZIP с заданиями, аудиозапись и личные заметки в папке урока.","Координатор и директор получают готовый анализ, который передал учитель."],
   ["Время речи","Сколько времени говорит учитель и сколько времени занимают ответы учащихся.","В учебном примере на 1-м уроке речь учителя заняла 23 минуты, ответы учащихся — 10 минут."],
   ["Связь с целями обучения","Какие вопросы и задания помогают достичь цели из КСП и по каким ответам это видно.","Чтобы проверить цель «объяснять выбор общего знаменателя», ученики обосновывают, почему для 1/3 и 1/4 подходит 12."],
   ["Анализ использованных слов","Какие предметные термины использует учитель и какие появляются в ответах учащихся.","Примеры учебной лексики по теме сложения дробей.",[
     ["Учитель","Общий знаменатель, равные дроби, значение дроби"],
     ["Учащиеся","Две седьмых, двенадцатые"]
   ]],
   ["Анализ вопросов","Какие вопросы требуют объяснения, какие проверяют короткий ответ и сколько времени дано на обдумывание.","Примеры вопросов по теме сложения дробей.",[
     ["Открытый вопрос","Почему для 1/3 и 1/4 подходит знаменатель 12?"],
     ["Закрытый вопрос","Можно ли привести 1/3 и 1/4 к знаменателю 12?"]
   ]],
   ["Конкретная похвала","Отмечаем обратную связь, в которой учитель называет конкретное удачное действие ученика.","Пример: «Ты верно выбрал общий знаменатель 12 и объяснил, почему он подходит для обеих дробей.»"]
  ],
  reportOpen:"Открыть пример отчёта",
  print:"Распечатать / сохранить PDF",close:"Закрыть",
  aiTitle:"ИИ-помощник для материалов урока",aiOpen:"Открыть ИИ-помощника",builderOpen:"Открыть конструктор КСП",aiIntro:"Соберите черновик КСП, рабочего листа или формативного оценивания по теме и цели обучения.",
  aiLocal:"Демо собирает черновик по правилам. Для генерации с ИИ скопируйте готовый запрос и откройте его в ChatGPT.",
  aiKinds:["Краткосрочный план (КСП)","Рабочий лист","Формативное оценивание (ФО)","Интерактивная презентация урока"],
  aiLabels:["Предмет","Класс","Тема урока","Цель обучения","Язык материала","Формат"],
  defaultValues:["Математика","7","Сложение дробей с разными знаменателями","Складывать дроби с разными знаменателями и объяснять выбор общего знаменателя."],
  generate:"Собрать черновик",copy:"Скопировать материал",copyPrompt:"Скопировать запрос для ИИ",openChat:"Открыть ChatGPT",paste:"Вставить в материалы урока",
  output:"Черновик материала",copied:"Скопировано.",failed:"Выделите текст и скопируйте его вручную.",inserted:"Материал добавлен в выбранный урок."
 },
 kk:{
  captureGroups:["Мұғалімнің әрекеттері","Оқушылардың әрекеттері"],
  captures:[
   ["Түсіндіру және кері байланыс","Түсіндіру, сұрақтар, ойлануға берілген уақыт және кері байланыс.","Мысалда мұғалім ортақ бөлімнің таңдалуын негіздеуді сұрайды."],
   ["Оқушылардың қатысуы","Оқушылар жауап береді, сұрақ қояды, шешімдерін түсіндіреді және тапсырмаларды жұпта, топта талқылайды.","5-сабақта оқушылар ортақ бөлімді неге таңдағанын жұпта түсіндіріп, жауаптарын сыныппен бөліседі."],
   ["Сабақ уақыты мен құрылымы","Бастапқы кезең, түсіндіру, практика және қорытындының ұзақтығы.","Мұғалім сабақтан кейін уақыт белгілеулерін нақтылай алады."],
   ["Сабақ барысындағы өзгерістер","Мұғалім сабақтар арасында нені өзгертті және кейін нені байқады.","Мұғалім жұптық талқылау қосып, жауап беру уақытының өзгерісін тексерді."],
   ["Бақылау материалдары","ҚМЖ, тапсырмалардың ZIP архиві, аудио мен жеке жазбалар сабақ қалтасында сақталады.","Үйлестіруші мен директор мұғалім жіберген дайын талдауды алады."],
   ["Сөйлеу уақыты","Мұғалімнің сөзі мен оқушылардың жауаптарына қанша уақыт бөлінгенін белгілейміз.","Оқу мысалындағы 1-сабақта мұғалім 23 минут сөйледі, оқушылардың жауаптары 10 минутқа созылды."],
   ["Оқу мақсаттарымен байланыс","Қандай сұрақтар мен тапсырмалар ҚМЖ-дағы мақсатқа жетуге көмектесетінін және оны қандай жауаптар көрсететінін қараймыз.","«Ортақ бөлімнің таңдалуын түсіндіру» мақсатын тексеру үшін оқушылар 1/3 пен 1/4 бөлшектеріне 12 саны неге ортақ бөлім болатынын негіздейді."],
   ["Қолданылған сөздерді талдау","Мұғалім қолданған және оқушылардың жауаптарында кездескен пәндік терминдерді белгілейміз.","Бөлшектерді қосу тақырыбы бойынша пәндік лексика мысалдары.",[
     ["Мұғалім","Ортақ бөлім, тең бөлшектер, бөлшектің мәні"],
     ["Оқушылар","Жетіден екі, он екіден үлес"]
   ]],
   ["Сұрақтарды талдау","Қай сұрақ түсіндіруді, қайсысы қысқа жауапты қажет ететінін және ойлануға қанша уақыт берілгенін қараймыз.","Бөлшектерді қосу тақырыбы бойынша сұрақ үлгілері.",[
     ["Ашық сұрақ","Неліктен 12 саны 1/3 және 1/4 бөлшектеріне ортақ бөлім болады?"],
     ["Жабық сұрақ","1/3 және 1/4 бөлшектерін 12 бөліміне келтіруге бола ма?"]
   ]],
   ["Нақты мақтау","Мұғалім оқушының қай әрекеті сәтті болғанын нақты айтқан сәттерді белгілейміз.","Мысал: «Сен 12 санын ортақ бөлім ретінде дұрыс таңдадың және оның екі бөлшекке де неге сәйкес келетінін түсіндірдің.»"]
  ],
  reportOpen:"Есеп үлгісін ашу",
  print:"Басып шығару / PDF сақтау",close:"Жабу",
  aiTitle:"Сабақ материалдарына арналған ЖИ көмекшісі",aiOpen:"ЖИ көмекшісін ашу",builderOpen:"ҚМЖ құрастырғышын ашу",aiIntro:"Тақырып пен оқу мақсаты бойынша ҚМЖ, жұмыс парағы немесе қалыптастырушы бағалау жобасын дайындаңыз.",
  aiLocal:"Демо нобайды ережелер бойынша құрастырады. ЖИ арқылы әзірлеу үшін дайын сұрауды көшіріп, ChatGPT-ге енгізіңіз.",
  aiKinds:["Қысқа мерзімді жоспар (ҚМЖ)","Жұмыс парағы","Қалыптастырушы бағалау (ҚБ)","Сабақтың интерактивті презентациясы"],
  aiLabels:["Пән","Сынып","Сабақ тақырыбы","Оқу мақсаты","Материал тілі","Пішімі"],
  defaultValues:["Математика","7","Бөлімдері әртүрлі бөлшектерді қосу","Бөлімдері әртүрлі бөлшектерді қосу және ортақ бөлімнің таңдалуын түсіндіру."],
  generate:"Нобай құрастыру",copy:"Материалды көшіру",copyPrompt:"ЖИ сұрауын көшіру",openChat:"ChatGPT ашу",paste:"Сабақ материалдарына қосу",
  output:"Материал нобайы",copied:"Көшірілді.",failed:"Мәтінді белгілеп, қолмен көшіріңіз.",inserted:"Материал таңдалған сабаққа қосылды."
 }
};
const pc=()=>pilotCopy[state.lang];
function captureCard([title,description,example,details], marker, open){
 const comparison=details?'<dl class="capture-comparison">'+details.map(([label,value])=>
   '<div><dt>'+esc(label)+'</dt><dd>'+esc(value)+'</dd></div>').join("")+'</dl>':"";
 return '<details class="capture-option"'+(open?' open':'')+'><summary><span class="capture-marker" aria-hidden="true">'+marker+'</span>'+
   '<span>'+esc(title)+'</span><span class="capture-chevron" aria-hidden="true">⌄</span></summary>'+
   '<div class="capture-copy" tabindex="0"><p>'+esc(description)+'</p><p class="capture-example">'+esc(example)+'</p>'+comparison+'</div></details>';
}
function captureOptions(){
 const {captureGroups,captures}=pc();
 const markers=["✦","◉","◷","↻","▤","◴","◎","А","?","✓"];
 const groups=[captures.slice(0,5),captures.slice(5)];
 return groups.map((cards,group)=>'<section class="capture-group"><h3>'+esc(captureGroups[group])+'</h3>'+
   '<div class="capture-options">'+cards.map((card,i)=>captureCard(card,markers[group*5+i],group===0&&i===0)).join("")+'</div></section>').join("");
}
function assistantSection(){
 const d=pc();
 return '<section class="hub-ai" id="hub-assistant"><div class="hub-shell"><div class="ustaz-intro"><div><h2>'+esc(d.aiTitle)+'</h2><p>'+esc(ut().subject)+' · '+esc(ut().source)+'</p></div><div class="hub-ai-cta"><a class="hub-action" href="lesson-plan-builder.html" target="_blank" rel="noopener">'+esc(d.builderOpen)+'</a></div></div>'+ustazCards()+'</div></section>';
}
function openAssistantDialog(trigger){
 const dialog=$("#hub-tools");
 if(dialog.open)dialog.close();
 toolReturn=trigger;
 materialDraft="";
 promptDraft="";
 dialog.classList.remove("sample-report-dialog");
 dialog.classList.add("hub-chat-dialog");
 resetAssistantChat();
 dialog.innerHTML=assistantChat();
 dialog.showModal();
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
 else if(kind===3){
   const frames=kaz?["Мақсат және бастапқы сұрақ","Түсіндіру және үлгі","Өздік тапсырма","Жұптық талқылау","Қорытынды тексеру"]:
     ["Цель и стартовый вопрос","Объяснение и пример","Самостоятельное задание","Обсуждение в паре","Итоговая проверка"];
   body=frames.map((frame,i)=>(i+1)+". "+frame+" · "+(i<2?core[i+1]:activities[i-2]));
 }
 else body=[activities[0],activities[2],'',kaz?'Дескрипторлар':'Дескрипторы',...criteria.map(x=>'• '+x)];
 return [headings[kind],...core,'',...body,'',kaz?'Қолдау: сөйлемнің басын немесе үлгі беріңіз. Қосымша: жауапты жаңа жағдайға қолданыңыз.':'Поддержка: дайте начало фразы или пример. Усложнение: предложите применить ответ в новой ситуации.'].join('\n');
}
const assistantCopy={
 ru:{
   open:"Какой материал вы хотите создать?", send:"Отправить", input:"Введите сообщение",
   questions:["Какой предмет?","Для какого класса?","Какая тема урока?","Укажите цель обучения.","На каком языке подготовить материал? Напишите «русский» или «казахский»."],
   format:"Уточните формат: КСП, рабочий лист или интерактивная презентация.",
   language:"Напишите «русский» или «казахский».", restart:"Новый материал"
 },
 kk:{
   open:"Қандай материал дайындағыңыз келеді?", send:"Жіберу", input:"Хабарлама жазыңыз",
   questions:["Қай пән бойынша?","Қай сыныпқа?","Сабақтың тақырыбы қандай?","Оқу мақсатын жазыңыз.","Материалды қай тілде дайындайын? «Қазақша» немесе «орысша» деп жазыңыз."],
   format:"Материал түрін нақтылаңыз: ҚМЖ, жұмыс парағы немесе интерактивті презентация.",
   language:"«Қазақша» немесе «орысша» деп жазыңыз.", restart:"Жаңа материал"
 }
};
let assistantChatState;
const act=()=>assistantCopy[state.lang];

function resetAssistantChat(){
 assistantChatState={kind:null,fields:[]};
 materialDraft="";
 promptDraft="";
}
function assistantChat(){
 const t=act();
 return '<div class="assistant-chat"><h2 id="hub-tools-title" class="visually-hidden">'+esc(pc().aiTitle)+'</h2>'+
   '<div class="assistant-chat-top">'+button("×","hubClose","plain",'aria-label="'+esc(pc().close)+'"')+'</div>'+
   '<div id="assistant-messages" class="assistant-messages" role="log" aria-live="polite"><p class="assistant-message">'+esc(t.open)+'</p></div>'+
   '<form id="hub-ai-form" class="assistant-composer"><input type="text" name="message" maxlength="650" required autofocus autocomplete="off" aria-label="'+esc(t.input)+'">'+
   '<button class="primary" type="submit">'+esc(t.send)+'</button></form></div>';
}
function assistantFormat(message){
 if(/презентац|слайд/iu.test(message))return 3;
 if(/(?:^|[^\p{L}])(?:ксп|қмж)(?=$|[^\p{L}])|план\s+(?:урока|занятия)|краткосрочн|қысқа\s*мерзімд|сабақ\s+жоспар/iu.test(message))return 0;
 if(/рабочий\s+лист|рабочего\s+листа|жұмыс\s+пара[ғқ]/iu.test(message))return 1;
 if(/форматив|қалыптастырушы|(?:^|[^\p{L}])(?:фо|қб)(?=$|[^\p{L}])/iu.test(message))return 2;
 return null;
}
function assistantLanguage(message){
 if(/русск|орыс|^ru$/iu.test(message))return "ru";
 if(/казах|қазақ|^kk$/iu.test(message))return "kk";
 return null;
}
function addAssistantMessage(text,fromTeacher=false){
 const log=$("#assistant-messages"), message=document.createElement("p");
 message.className=fromTeacher?"assistant-message assistant-message-user":"assistant-message";
 message.textContent=text;
 log.append(message);
 log.scrollTop=log.scrollHeight;
}
function showAssistantDraft(lang){
 const d=pc(), t=act(), {kind,fields}=assistantChatState;
 const [subject,level,topic,goal]=fields;
 materialDraft=materialContent(lang,kind,subject,level,topic,goal);
 const kindName=pilotCopy[lang].aiKinds[kind];
 promptDraft=lang==="kk"?
  'Қазақстан мектебінің мұғаліміне арналған '+kindName+' құрастыр. Жауап қазақ тілінде болсын. Пән: '+subject+'. Сынып: '+level+'. Тақырып: '+topic+'. Оқу мақсаты: '+goal+'. Тапсырмалар оқу мақсатына сай болсын. Нақты нұсқау, саралау және нәтижені тексеру тәсілін көрсет. Бағдарлама кодын ойдан шығарма.':
  'Подготовь «'+kindName+'» для учителя школы Казахстана на русском языке. Предмет: '+subject+'. Класс: '+level+'. Тема: '+topic+'. Цель обучения: '+goal+'. Согласуй содержание с целью. Добавь понятные инструкции, дифференциацию и проверку результата. Не выдумывай коды учебной программы.';
 const log=$("#assistant-messages");
 log.insertAdjacentHTML("beforeend",'<section class="assistant-message assistant-result"><h3>'+esc(d.output)+'</h3><p>'+esc(d.aiLocal)+'</p><pre>'+esc(materialDraft)+'</pre>'+
   '<div class="actions">'+button(d.copy,"copyMaterial","plain")+button(d.copyPrompt,"copyAIPrompt","secondary")+
   '<a class="hub-quiet" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">'+esc(d.openChat)+'</a>'+
   (loggedIn==="teacher"?button(d.paste,"appendMaterial","primary"):"")+button(t.restart,"assistantRestart","plain")+'</div></section>');
 $("#hub-ai-form").hidden=true;
 const result=log.lastElementChild;
 result.setAttribute("tabindex","-1");
 result.focus({preventScroll:true});
 result.scrollIntoView({block:"nearest"});
}
document.addEventListener("submit",event=>{
 if(event.target.id!=="hub-ai-form")return;
 event.preventDefault();
 const input=event.target.elements.message, answer=input.value.trim(), chat=assistantChatState, t=act();
 if(!answer)return;
 addAssistantMessage(answer,true);
 input.value="";
 if(chat.kind===null){
   chat.kind=assistantFormat(answer);
   addAssistantMessage(chat.kind===null?t.format:t.questions[0]);
 }else if(chat.fields.length<4){
   chat.fields.push(answer);
   addAssistantMessage(t.questions[chat.fields.length]);
 }else{
   const lang=assistantLanguage(answer);
   if(lang){showAssistantDraft(lang);return;}
   addAssistantMessage(t.language);
 }
 input.focus();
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
 if(ustazAction(a,b))return true;

 if(a==="hubAssistant"){openAssistantDialog(b);return true;}
 if(a==="assistantRestart"){
   resetAssistantChat();
   $("#hub-tools").innerHTML=assistantChat();
   $("#hub-ai-form input").focus();
   return true;
 }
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
