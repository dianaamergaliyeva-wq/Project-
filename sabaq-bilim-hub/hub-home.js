"use strict";

let hubView="landing";
let hubCheckpoint=0;

const hubData={
  ru:{
    home:"Главная Sabaq Bilim Hub",demo:"Демо для школы",in:"Войти в демо",workspace:"Открыть кабинет",sample:"Посмотреть пример",constructorLabel:"Конструктор",
    nav:["Наблюдение","Отчёт","Роли"],
    hero:["Анализ урока.","План развития."],
    intro:"Sabaq Bilim Hub помогает учителю увидеть, как прошёл урок, выбрать изменение для следующего занятия и проверить его результат.",
    preview:"Урок математики",topic:"7 класс · Сложение дробей",demoLabel:"Учебный пример",phase:["1-й урок","5-й урок","10-й урок"],
    answer:"времени — ответы учащихся",time:"Распределение времени урока",unit:"мин",parts:["Речь учителя","Ответы учащихся","Пары и группы","Другое"],
    notes:["После объяснения учителя учащиеся кратко отвечают на вопросы о знаменателе.","Учащиеся объясняют выбор знаменателя в парах, затем делятся ответами с классом.","Учащиеся сравнивают два решения и объясняют, какое из них верно."],
    previewFoot:"Доля считается от размеченного времени урока.",
    seeTitle:"Что фиксируем на уроках?",seeLead:"Учитель сам вносит наблюдения и сверяет их с материалами и расшифровкой.",
    resultTitle:"Аналитический отчёт по уроку",resultLead:"Пример отчёта по уроку биологии «Строение цветка. Виды опыления» для 7 класса.",
    outcomes:[
      ["Карта урока","Распределение времени по этапам и видам деятельности."],
      ["Готовый анализ","Методические наблюдения и рекомендации к следующему занятию."],
      ["План развития","Одно выбранное изменение и способ проверить его на следующем уроке."]
    ],
    rolesTitle:"Три кабинета пилота",roleCards:[
      ["Учитель","Работает с материалами, делает заметки, формирует и передаёт готовый анализ."],
      ["Координатор","Проверяет, какие анализы переданы по контрольным точкам, и открывает готовые отчёты."],
      ["Директор","Видит сводку по переданным анализам и при необходимости открывает готовый отчёт."]
    ],
    ending:"Попробуйте на примере урока",endingText:"В демо есть учебные данные и отдельные входы для учителя, координатора и директора.",
    footer:"Sabaq Bilim Hub · Демо пилота BilimLand"
  },
  kk:{
    home:"Sabaq Bilim Hub басты беті",demo:"Мектепке арналған демо",in:"Демоға кіру",workspace:"Кабинетті ашу",sample:"Мысалды көру",constructorLabel:"Құрастырғыш",
    nav:["Бақылау","Есеп","Рөлдер"],
    hero:["Сабақты талдау.","Даму жоспары."],
    intro:"Sabaq Bilim Hub мұғалімге сабақтың қалай өткенін көруге, келесі сабаққа өзгеріс таңдауға және оның нәтижесін тексеруге көмектеседі.",
    preview:"Математика сабағы",topic:"7-сынып · Бөлшектерді қосу",demoLabel:"Оқу мысалы",phase:["1-сабақ","5-сабақ","10-сабақ"],
    answer:"уақыт — оқушылардың жауабы",time:"Сабақ уақытының бөлінуі",unit:"мин",parts:["Мұғалім сөзі","Оқушылар жауабы","Жұптар мен топтар","Басқа уақыт"],
    notes:["Мұғалім түсіндіргеннен кейін оқушылар бөлім туралы сұрақтарға қысқа жауап береді.","Оқушылар бөлімді таңдауды жұпта түсіндіріп, жауаптарын сыныппен бөліседі.","Оқушылар екі шешімді салыстырып, қайсысы дұрыс екенін түсіндіреді."],
    previewFoot:"Үлес сабақтың белгіленген уақытынан есептеледі.",
    seeTitle:"Сабақта нені тіркейміз",seeLead:"Мұғалім бақылау деректерін өзі енгізіп, оларды материалдармен және аудиомәтінмен салыстырады.",
    resultTitle:"Сабақтың талдау есебі",resultLead:"7-сыныптағы «Гүлдің құрылысы. Тозаңдану түрлері» биология сабағы бойынша есеп үлгісі. Есеп орыс тілінде.",
    outcomes:[
      ["Сабақ картасы","Уақыттың сабақ кезеңдері мен әрекет түрлеріне бөлінуі."],
      ["Дайын талдау","Әдістемелік бақылаулар мен келесі сабаққа арналған ұсынымдар."],
      ["Даму жоспары","Таңдалған бір өзгеріс және оны келесі сабақта тексеру тәсілі."]
    ],
    rolesTitle:"Пилоттың үш кабинеті",roleCards:[
      ["Мұғалім","Материалдармен жұмыс істейді, жазба жасайды және дайын талдауды қалыптастырып жібереді."],
      ["Үйлестіруші","Бақылау нүктелері бойынша қандай талдау жіберілгенін тексеріп, дайын есептерді ашады."],
      ["Директор","Жіберілген талдаулардың жиынтық есебін көреді және қажет болса дайын есепті ашады."]
    ],
    ending:"Сабақ мысалында байқап көріңіз",endingText:"Демода оқу деректері және мұғалімге, үйлестірушіге, директорға арналған бөлек кіру мүмкіндігі бар.",
    footer:"Sabaq Bilim Hub · BilimLand пилотының демосы"
  }
};

const ht=()=>hubData[state.lang];
const hubMinutes=[[23,10,9,3],[18,13,10,4],[14,17,10,4]];
function hubButton(label,style="hub-action") {
  return button(label,"hubLogin",style);
}
function hubPreviewDetails(){
  const d=ht(), values=hubMinutes[hubCheckpoint];
  const sum=values.reduce((a,b)=>a+b,0);
  let elapsed=0;
  const segments=values.map((minutes,i)=>{
    const start=elapsed;
    elapsed+=minutes;
    return 'var(--hub-tone-'+i+') '+start/sum*100+'% '+elapsed/sum*100+'%';
  });
  return '<div class="hub-report-data"><div><strong class="hub-report-n">'+Math.round(values[1]/sum*100)+'%</strong><span class="hub-report-label">'+esc(d.answer)+'</span></div>'+
    '<p>'+esc(d.notes[hubCheckpoint])+'</p></div><figure class="hub-time"><figcaption class="hub-source">'+esc(d.time)+'</figcaption>'+
    '<div class="hub-time-layout"><div class="hub-donut" style="--hub-segments:'+segments.join(", ")+'"><span>'+sum+' '+esc(d.unit)+'</span></div>'+
    '<ul class="hub-key">'+d.parts.map((part,i)=>'<li style="--hub-key-tone:var(--hub-tone-'+i+')"><span><i aria-hidden="true"></i>'+esc(part)+'</span><b>'+values[i]+' '+esc(d.unit)+'</b></li>').join("")+
    '</ul></div></figure>';
}
function hubPreview(){
  const d=ht();
  return '<aside class="hub-preview" id="hub-preview"><div class="hub-preview-top"><div><h2>'+esc(d.preview)+'</h2><p>'+esc(d.topic)+'</p></div><span class="hub-badge">'+esc(d.demoLabel)+'</span></div>'+
    '<div class="hub-switch" role="group" aria-label="'+esc(tx().pointSelect)+'">'+d.phase.map((p,i)=>button(p,"hubPoint","plain",'data-index="'+i+'" aria-pressed="'+(hubCheckpoint===i)+'"')).join("")+
    '</div><div id="hub-preview-content" aria-live="polite">'+hubPreviewDetails()+'</div><p class="hub-preview-foot">'+esc(d.previewFoot)+'</p></aside>';
}
function renderHub(){
  const d=ht(),t=tx();
  document.documentElement.lang=state.lang;
  $("#sidebar").replaceChildren();
  $("#controls").innerHTML='<nav class="hub-header-nav" aria-label="'+esc(t.workspace)+'">'+d.nav.map((label,i)=>'<a href="#'+["hub-observe","hub-report","hub-roles"][i]+'">'+esc(label)+'</a>').join("")+'</nav>'+
    '<div class="language" role="group" aria-label="'+esc(t.lang)+'"><button data-action="language" data-lang="ru" aria-pressed="'+(state.lang==="ru")+'">РУС</button><button data-action="language" data-lang="kk" aria-pressed="'+(state.lang==="kk")+'">ҚАЗ</button></div>'+
    hubButton(loggedIn?d.workspace:d.in);
  $("#content").innerHTML='<section class="hub-hero-space"><div class="hub-shell hub-hero"><div><p class="hub-kicker">'+esc(d.demo)+'</p><h1>'+esc(d.hero[0])+'<br><em>'+esc(d.hero[1])+'</em></h1><p class="hub-hero-copy">'+esc(d.intro)+'</p>'+
    '<div class="hub-hero-actions">'+hubButton(loggedIn?d.workspace:d.in)+'<a class="hub-quiet" href="#hub-preview">'+esc(d.sample)+'</a>'+'<a class="hub-quiet" href="lesson-plan-builder.html" target="_blank" rel="noopener">'+esc(d.constructorLabel)+'</a></div></div>'+hubPreview()+'</div></section>'+
    '<section class="hub-shell hub-section hub-capture" id="hub-observe"><div><h2>'+esc(d.seeTitle)+'</h2><p>'+esc(d.seeLead)+'</p></div>'+captureOptions()+'</section>'+
    '<div class="hub-outcome"><section class="hub-shell hub-section hub-outcome-layout" id="hub-report"><div><h2>'+esc(d.resultTitle)+'</h2><p>'+esc(d.resultLead)+'</p>'+
    '<div class="hub-report-cta">'+reportExampleLink(pc().reportOpen)+'</div>'+reportCardsHome()+'</div>'+
    reportExamplePreview(pc().reportOpen)+'</section></div>'+assistantSection()+
    '<section class="hub-shell hub-section hub-roles" id="hub-roles"><h2>'+esc(d.rolesTitle)+'</h2><div class="hub-use">'+d.roleCards.map(([r,b])=>'<article><h3>'+esc(r)+'</h3><p>'+esc(b)+'</p></article>').join("")+'</div></section>'+
    '<section class="hub-end"><div class="hub-shell"><div><h2>'+esc(d.ending)+'</h2><p>'+esc(d.endingText)+'</p></div>'+hubButton(loggedIn?d.workspace:d.in)+'</div></section>'+
    '<footer class="hub-footer"><div class="hub-shell">'+esc(d.footer)+'</div></footer>';
}
function hubAction(action,target){
  if(action==="hubHome"){
    if(loggedIn==="teacher")stopMicrophone();
    hubView="landing"; render();window.scrollTo(0,0);return true;
  }
  if(action==="hubLogin"){
    hubView=loggedIn?"workspace":"login";
    render();window.scrollTo(0,0);
    if(!loggedIn)$("#login-name")?.focus();
    return true;
  }
  if(action==="hubPoint"&&hubView==="landing"){
    hubCheckpoint=Number(target.dataset.index);
    document.querySelectorAll("[data-action=hubPoint]").forEach((b,i)=>b.setAttribute("aria-pressed",String(i===hubCheckpoint)));
    $("#hub-preview-content").innerHTML=hubPreviewDetails();
    return true;
  }
  return false;
}
