"use strict";

const reportViewsCopy={
  ru:{
    cards:["Карта урока","Показатели преподавания","Обучение учащихся","Аналитическое заключение"],
    cardText:["График и ключевые события","Показатели и методический комментарий","Результаты и зоны развития","Выводы и рекомендации"],
    download:"Скачать отчёт (PDF)", preparing:"Подготавливаю PDF…", failed:"PDF не удалось подготовить. Попробуйте ещё раз или воспользуйтесь печатью.",
    teacher:"Данные для учителя", learners:"Данные об учениках", skill:"Проверяемый критерий", privacy:"Индивидуальные записи доступны в кабинете учителя. В передаваемом отчёте выводятся сводные данные класса.",
    learnerCode:"Код ученика", codeHint:"Используйте коды без имён, например У-01.", next:"Следующий шаг ученика", add:"Добавить ученика", remove:"Удалить запись",
    results:["Нет данных","Частично","Достиг критерия","Нужна поддержка"], stage:"Время по видам деятельности",
    classChart:"Проверенные работы класса", success:"Соответствуют критерию", pending:"Пока не соответствуют",
    summary:"Статусы в разделе", missing:"По этому показателю пока нет данных.",
    invalid:"Для каждой записи нужен уникальный код ученика без пробелов.",
    demoLearners:[["У-01","Объясняет выбор общего знаменателя",2,"Применить способ в текстовой задаче."],["У-02","Объясняет выбор общего знаменателя",1,"Показать на схеме, почему дроби равны."],["У-03","Объясняет выбор общего знаменателя",3,"Найти общий знаменатель с опорной таблицей."]]
  },
  kk:{
    cards:["Сабақ картасы","Сабақ беру көрсеткіштері","Оқушылардың оқуы","Талдамалық қорытынды"],
    cardText:["График пен маңызды оқиғалар","Көрсеткіштер мен әдістемелік түсіндірме","Нәтижелер мен даму бағыттары","Қорытындылар мен ұсынымдар"],
    download:"Есепті жүктеп алу (PDF)", preparing:"PDF дайындалып жатыр…", failed:"PDF дайындалмады. Қайталап көріңіз немесе басып шығару пәрменін қолданыңыз.",
    teacher:"Мұғалімге арналған деректер", learners:"Оқушылар туралы деректер", skill:"Тексерілетін критерий", privacy:"Жеке жазбалар мұғалім кабинетінде қолжетімді. Жіберілген есепте сыныптың жиынтық деректері беріледі.",
    learnerCode:"Оқушы коды", codeHint:"Аты-жөнсіз код қолданыңыз, мысалы О-01.", next:"Оқушының келесі қадамы", add:"Оқушы қосу", remove:"Жазбаны алып тастау",
    results:["Дерек жоқ","Ішінара жетті","Критерийге жетті","Қолдау қажет"], stage:"Әрекет түрлеріне бөлінген уақыт",
    classChart:"Сыныптың тексерілген жұмыстары", success:"Критерийге сай", pending:"Әзірге критерийге сай емес",
    summary:"Бөлімдегі мәртебелер", missing:"Бұл көрсеткіш бойынша әзірге дерек жоқ.",
    invalid:"Әр жазбаға бос орынсыз, бірегей оқушы кодын енгізіңіз.",
    demoLearners:[["О-01","Ортақ бөлімді неге таңдағанын түсіндіреді",2,"Тәсілді мәтіндік есепте қолдан."],["О-02","Ортақ бөлімді неге таңдағанын түсіндіреді",1,"Бөлшектердің теңдігін сызбамен көрсет."],["О-03","Ортақ бөлімді неге таңдағанын түсіндіреді",3,"Тірек кестемен ортақ бөлімді тап."]]
  }
};
const rvt=()=>reportViewsCopy[state.lang];
const reportExampleFile="lesson-report.html";
const reportAnchors=["dynamics","section-2","section-5","assessment"];

function reportExampleLink(label){
  return '<a class="hub-action" href="'+reportExampleFile+'">'+esc(label)+'</a>';
}

function reportExamplePreview(label){
  const pages=["conclusion","planning","dynamics"];
  return '<div class="report-page-stack">'+
    pages.map(name=>'<img class="report-preview-'+name+'" src="report-preview/'+name+'.webp" alt="" loading="lazy" decoding="async">').join("")+
    '<iframe class="report-preview-overview" src="'+reportExampleFile+'?preview=overview" title="'+esc(label)+'" loading="lazy" tabindex="-1" aria-hidden="true"></iframe>'+
    '<a class="report-preview-link" href="'+reportExampleFile+'#overview" aria-label="'+esc(label)+'" target="_blank" rel="noopener"></a></div>';
}

const reportColors=["#746585","#a96e14","#24714f","#b23753","#647a99"];

function reportCardsHome(){
  const t=rvt();
  return '<div class="hub-report-cards">'+t.cards.map((title,i)=>
    '<a class="hub-report-card" href="'+reportExampleFile+'#'+reportAnchors[i]+'"><span class="hub-report-icon" aria-hidden="true">'+
    ["▥","◉","▦","↗"][i]+'</span><strong>'+esc(title)+'</strong><span>'+esc(t.cardText[i])+'</span><span class="hub-report-arrow" aria-hidden="true">↗</span></a>').join("")+'</div>';
}
function reportBar(title, items){
  const total=items.reduce((sum,item)=>sum+item[1],0);
  if(!total)return '<h4>'+esc(title)+'</h4><p class="sub">'+esc(rvt().missing)+'</p>';
  return '<figure class="report-figure" data-pdf-chart><figcaption>'+esc(title)+'</figcaption><div class="report-segments" aria-hidden="true">'+
    items.filter(([,amount])=>amount>0).map(([,amount,color])=>'<span style="--segment:'+amount/total*100+'%;--tone:'+color+'"></span>').join("")+
    '</div><ul>'+items.map(([label,amount,color,display])=>'<li data-chart-value="'+amount+'" data-chart-color="'+color+
      '"><span>'+esc(label)+'</span><b>'+esc(display??amount)+'</b></li>').join("")+'</ul></figure>';
}
function reportStatusChart(report,indices){
  const rows=indices.flatMap(s=>schoolRows(schoolRubric[s],s,report?.school?.indicators??{}));
  return reportBar(rvt().summary,schoolCount(rows).map(([level,count])=>[sr().statuses[level],count,reportColors[level]]));
}
function reportInfographics(report,{learners=[],showIndividual=false}={}){
  const t=rvt(), o=report?.outcome;
  const time=report?.total?reportBar(t.stage,ot().groups.map((label,i)=>
    [label,report.values[i],["#6742b2","#087f79","#ba691c","#7a7186"][i],decimal(report.values[i])+" "+ot().minutes])):"";
  const outcomes=o?reportBar(t.classChart,[
    [t.success,o.met,reportColors[2],o.met+" / "+o.checked+" ("+Math.round(o.met/o.checked*100)+"%)"],
    [t.pending,o.checked-o.met,reportColors[3],o.checked-o.met]
  ]):'<p class="sub">'+esc(t.missing)+'</p>';
  const headers=[t.learnerCode,t.skill,sr().mark,t.next];
  const studentRows=learners.map(({code,criterion,status,next})=>{
    const cells=[esc(code),esc(criterion||"—"),'<span class="growth-status growth-status-'+status+'">'+esc(t.results[status])+'</span>',esc(next||"—")];
    return '<tr>'+cells.map((value,i)=>'<'+(i===0?'th scope="row"':'td')+' data-cell-label="'+esc(headers[i])+'">'+value+'</'+(i===0?'th':'td')+'>').join("")+'</tr>';
  }).join("");
  const list=showIndividual?'<p class="small">'+esc(t.privacy)+'</p>'+
    (studentRows?'<div class="tablewrap learner-results"><table class="school-report-table"><thead><tr>'+headers.map(x=>'<th scope="col">'+esc(x)+'</th>').join("")+
      '</tr></thead><tbody>'+studentRows+'</tbody></table></div>':""):"";
  return '<div class="report-infographics"><section class="report-view" data-report-section="lesson-map"><h3>'+esc(t.cards[0])+'</h3>'+
    (time||'<p class="sub">'+esc(t.missing)+'</p>')+'</section><div class="report-view-grid">'+
    '<section class="report-view" data-report-section="teacher-data"><h3>'+esc(t.teacher)+'</h3>'+reportStatusChart(report,[0,1,2,3,6,7])+'</section>'+
    '<section class="report-view" data-report-section="learner-data"><h3>'+esc(t.learners)+'</h3>'+outcomes+reportStatusChart(report,[4,5])+list+'</section></div></div>';
}
function reportLearnerEditor(data){
  const t=rvt(), rows=data.learners??[];
  return '<section class="card school-editor space-top"><h2>'+esc(t.learners)+'</h2><p class="sub">'+esc(t.codeHint+" "+t.privacy)+'</p>'+
    rows.map((row,i)=>'<fieldset class="report-learner-field"><legend>'+esc(t.learnerCode)+' '+(i+1)+'</legend><div class="school-edit-fields">'+
      ["code","criterion","status","next"].map((key,j)=>{
        const id="learner-"+i+"-"+key, attr=' id="'+id+'" data-obs="learner" data-row="'+i+'" data-prop="'+key+'"';
        return '<div class="field"><label for="'+id+'">'+esc([t.learnerCode,t.skill,sr().mark,t.next][j])+'</label>'+
          (key==="status"?'<select'+attr+'>'+schoolOptions(t.results,row[key])+'</select>':'<input'+attr+' maxlength="'+(key==="code"?20:180)+'" value="'+esc(row[key])+'">')+'</div>';
      }).join("")+'</div>'+button(t.remove,"obsLearnerRemove","plain",'data-row="'+i+'"')+'</fieldset>').join("")+
    '<div class="actions">'+button(t.add,"obsLearnerAdd","secondary",rows.length>=40?"disabled":"")+'</div></section>';
}
function validateReportLearners(rows){
  const codes=new Set();
  return rows.every(({code})=>{
    const normalized=code.trim().toUpperCase();
    if(!/^[\p{L}\d_-]{1,20}$/u.test(normalized)||codes.has(normalized))return false;
    codes.add(normalized);
    return true;
  });
}
function exampleReportLearners(){
  return rvt().demoLearners.map(([code,criterion,status,next])=>({code,criterion,status,next}));
}
