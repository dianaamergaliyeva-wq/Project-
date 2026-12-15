"use strict";

const schoolCopy={
  ru:{
    detail:"Подробный отчёт по восьми разделам", edit:"Показатели полного отчёта",
    help:"Отмечайте только то, что подтверждается КСП, наблюдением или работами учащихся. Пояснение остаётся у учителя. В готовый отчёт входят статус и тип источника.",
    statuses:["Нет данных","Точка роста","Сильная сторона","Требует внимания","Неприменимо к уроку"],
    chooseSource:"Тип источника", sources:["Не указан","КСП","Наблюдение урока","Работы учащихся","Ответы учащихся","Расшифровка"],
    note:"Личное пояснение к наблюдению", indicator:"Показатель", mark:"Статус", evidence:"Основание",
    coverage:"Показателей с отметкой", overview:"Статусы по всем разделам",
    strengths:"Подтверждённые сильные стороны", priorities:"Приоритеты развития", empty:"Пока нет отметок в этой категории.",
    takeaway:"Методический комментарий", next:"Что попробовать", measure:"Как проверить",
    conclusion:"Аналитическое заключение", horizons:["На следующем уроке","В течение четверти","Долгосрочно"],
    medium:"Повторите сопоставимое задание на контрольных уроках. Сверьте долю работ по одному критерию и отметьте, кому ещё нужна учебная опора.",
    long:"Обсудите обезличенные примеры работ и наблюдения с коллегой. Выберите один устойчивый приём и проверьте его на другой теме.",
    pending:"Сначала отметьте наблюдаемый показатель в полном отчёте. Рекомендации появятся, когда есть зафиксированная точка роста.",
    appendix:"Приложение А. Хронология наблюдения", noEvents:"Ключевые события с отметками времени не внесены.",
    material:"Приложение Б. Расшифровка и материалы", materialOpen:"Открыть материалы и расшифровку",
    passport:["Дата урока","В классе","Присутствовало","Код педагога","Код наблюдателя"],
    classError:"Проверьте численность класса и присутствующих. Число присутствующих не должно превышать численность класса.",
    demo:"Учебный пример"
  },
  kk:{
    detail:"Сегіз бөлім бойынша толық есеп", edit:"Толық есептің көрсеткіштері",
    help:"ҚМЖ, сабақ бақылауы немесе оқушы жұмысы растайтын белгіні ғана белгілеңіз. Түсініктеме мұғалімде қалады. Дайын есепке мәртебе мен дерек түрі кіреді.",
    statuses:["Дерек жоқ","Дамыту бағыты","Күшті тұсы","Назар аудару қажет","Бұл сабаққа қолданылмайды"],
    chooseSource:"Дерек түрі", sources:["Көрсетілмеген","ҚМЖ","Сабақты бақылау","Оқушылар жұмыстары","Оқушылардың жауаптары","Аудиомәтін"],
    note:"Бақылауға арналған жеке түсініктеме", indicator:"Көрсеткіш", mark:"Мәртебе", evidence:"Дерек негізі",
    coverage:"Белгі қойылған көрсеткіштер", overview:"Барлық бөлімдер бойынша мәртебелер",
    strengths:"Расталған күшті тұстар", priorities:"Дамытудың басым бағыттары", empty:"Бұл санатта әзірге белгі жоқ.",
    takeaway:"Әдістемелік түсініктеме", next:"Не істеп көруге болады", measure:"Қалай тексеруге болады",
    conclusion:"Талдау қорытындысы", horizons:["Келесі сабақта","Тоқсан ішінде","Ұзақ мерзімде"],
    medium:"Бақылау сабақтарында салыстырмалы тапсырманы қайта беріңіз. Бір критерийге сай жұмыстардың үлесін салыстырып, оқу тірегі әлі кімге қажет екенін белгілеңіз.",
    long:"Аты-жөні көрсетілмеген жұмыс үлгілері мен бақылауды әріптеспен талқылаңыз. Бір тәсілді таңдап, оны басқа тақырыпта тексеріңіз.",
    pending:"Алдымен толық есепте бақыланған көрсеткішті белгілеңіз. Дамыту бағыты тіркелгенде ұсыным көрсетіледі.",
    appendix:"А қосымшасы. Бақылау хронологиясы", noEvents:"Уақыты белгіленген маңызды оқиғалар енгізілмеген.",
    material:"Б қосымшасы. Аудиомәтін және материалдар", materialOpen:"Материалдар мен аудиомәтінді ашу",
    passport:["Сабақ күні","Сыныптағы оқушы саны","Қатысқан оқушы саны","Педагог коды","Бақылаушы коды"],
    classError:"Сыныптағы және қатысқан оқушы санын тексеріңіз. Қатысқандар саны сыныптағы оқушы санынан аспауы тиіс.",
    demo:"Оқу мысалы"
  }
};
const schoolOrder=[3,1,2,0,4];
const schoolPassportKeys=["lessonDate","classSize","present","teacherCode","observerCode"];
const school=T=>T[state.lang==="kk"?1:0];
const sr=()=>schoolCopy[state.lang];
const schoolFieldId=(section,row)=>section+"-"+row;

function schoolSnapshot(data){
  const indicators={};
  schoolRubric.forEach(({indicators:rows},s)=>rows.forEach((_,r)=>{
    const key=schoolFieldId(s,r), entry=data.schoolRatings?.[key];
    if(!entry||(!entry.status&&!entry.source))return;
    indicators[key]={status:schoolOrder.includes(entry.status)?entry.status:0,source:sr().sources[entry.source]?entry.source:0};
  }));
  const passport=Object.fromEntries(schoolPassportKeys.map(key=>[key,String(data.schoolPassport?.[key]??"").trim()]).filter(([,value])=>value));
  return {indicators,passport};
}

function schoolPassportValid(data){
  const {classSize,present}=data.schoolPassport??{};
  const total=asCounter(classSize), attended=asCounter(present);
  return (total===null||(Number.isInteger(total)&&total>0&&total<=1000))&&
    (attended===null||(Number.isInteger(attended)&&attended>=0&&attended<=1000))&&
    (total===null||attended===null||attended<=total);
}

function schoolPassportEditor(data){
  return '<section class="card"><h2>'+esc(at().passport)+'</h2><div class="obs-field-grid">'+schoolPassportKeys.map((key,i)=>{
    const type=i===0?'type="date"':i===1||i===2?'type="text" inputmode="numeric" maxlength="4"':'type="text" maxlength="25"';
    return '<div class="field"><label for="school-'+key+'">'+esc(sr().passport[i])+'</label><input id="school-'+key+'" '+type+
      ' data-obs="schoolPassport" data-key="'+key+'" value="'+esc(data.schoolPassport?.[key])+'"></div>';
  }).join("")+'</div></section>';
}

function schoolOptions(labels, selected){
  return labels.map((label,i)=>'<option value="'+i+'"'+(i===(selected??0)?' selected':'')+'>'+esc(label)+'</option>').join("");
}

function schoolRubricEditor(data){
  const t=sr();
  return '<section class="card school-editor space-top"><h2>'+esc(t.edit)+'</h2><p class="sub">'+esc(t.help)+'</p>'+
    schoolRubric.map((section,s)=>'<details class="school-section"><summary>'+(s+1)+'. '+esc(school(section.title))+' · '+section.indicators.length+'</summary>'+
      '<div class="school-edit-rows">'+section.indicators.map((pair,r)=>{
        const key=schoolFieldId(s,r), entry=data.schoolRatings?.[key], id="rubric-"+key;
        return '<fieldset><legend>'+(r+1)+'. '+esc(school(pair))+'</legend><div class="school-edit-fields">'+
          '<div class="field"><label for="'+id+'-status">'+esc(t.mark)+'</label><select id="'+id+'-status" data-obs="schoolRating" data-key="'+key+'" data-prop="status">'+schoolOptions(t.statuses,entry?.status)+'</select></div>'+
          '<div class="field"><label for="'+id+'-source">'+esc(t.chooseSource)+'</label><select id="'+id+'-source" data-obs="schoolRating" data-key="'+key+'" data-prop="source">'+schoolOptions(t.sources,entry?.source)+'</select></div>'+
          '<div class="field"><label for="'+id+'-note">'+esc(t.note)+'</label><input id="'+id+'-note" data-obs="schoolRating" data-key="'+key+'" data-prop="note" maxlength="220" value="'+esc(entry?.note)+'"></div>'+
          '</div></fieldset>';
      }).join("")+'</div></details>').join("")+'</section>';
}

function schoolApplyInput(draft, element){
  const {obs,key,prop}=element.dataset;
  if(obs==="schoolPassport"){
    (draft.data.schoolPassport??={})[key]=element.value;
  }
  if(obs==="schoolRating"){
    const entry=(draft.data.schoolRatings??={})[key]??={};
    entry[prop]=prop==="note"?element.value:Number(element.value);
  }
}

function schoolReportPassport(passport){
  if(!passport||!Object.keys(passport).length)return "";
  return '<dl class="analytics-passport">'+schoolPassportKeys.map((key,i)=>passport[key]?
    '<div><dt>'+esc(sr().passport[i])+'</dt><dd>'+esc(passport[key])+'</dd></div>':"").join("")+'</dl>';
}

function schoolRows(section,s,indicators){
  return section.indicators.map((label,r)=>{
    const key=schoolFieldId(s,r);
    return {key,label:school(label),status:indicators[key]?.status??0,source:indicators[key]?.source??0};
  });
}

function schoolCount(rows){
  return schoolOrder.map(status=>[status,rows.filter(row=>row.status===status).length]);
}

function schoolCountMarkup(rows){
  return '<ul class="school-totals">'+schoolCount(rows).map(([status,n])=>
    '<li class="growth-status-'+status+'"><strong>'+n+'</strong> '+esc(sr().statuses[status])+'</li>').join("")+'</ul>';
}

function schoolList(rows){
  return rows.length?'<ul>'+rows.map(row=>'<li>'+esc(row.label)+'</li>').join("")+'</ul>':'<p class="small">'+esc(sr().empty)+'</p>';
}

function schoolDetails(snapshot={}, {notes={},editable=false,recommendations=[]}={}){
  const t=sr(), indicators=snapshot?.indicators??{};
  const sections=schoolRubric.map((section,s)=>({section,rows:schoolRows(section,s,indicators),s}));
  const all=sections.flatMap(x=>x.rows);
  const priority=sections.flatMap(({rows,s})=>rows.filter(x=>x.status===1||x.status===3).map(x=>({...x,s})))
    .sort((a,b)=>b.status-a.status);
  const confirmed=all.filter(x=>[1,2,3].includes(x.status)).length;
  return '<section class="school-report"><h3>'+esc(t.detail)+'</h3><h4>'+esc(t.overview)+'</h4>'+
    '<p class="sub">'+esc(t.coverage)+' <strong>'+confirmed+' / '+all.length+'</strong></p>'+schoolCountMarkup(all)+
    sections.map(({section,rows,s})=>{
      const growth=rows.filter(row=>row.status===3||row.status===1).sort((a,b)=>b.status-a.status);
      const [step,measure]=school(section.steps);
      const detail=rows.map(row=>'<tr><th scope="row">'+esc(row.label)+'</th><td><span class="growth-status growth-status-'+row.status+'">'+
        esc(t.statuses[row.status])+'</span></td><td>'+esc(t.sources[row.source])+
        (notes[row.key]?.note?'<br>'+esc(notes[row.key].note):"")+'</td></tr>').join("");
      return '<details class="school-section report-disclosure" data-report-section="rubric-'+s+'"><summary>'+(s+1)+'. '+esc(school(section.title))+'</summary>'+
        '<div class="school-section-body">'+reportStatusChart({school:snapshot},[s])+'<div class="school-takeaways">'+
        '<section><h5>'+esc(t.strengths)+'</h5>'+schoolList(rows.filter(row=>row.status===2))+'</section>'+
        '<section><h5>'+esc(t.priorities)+'</h5>'+schoolList(growth)+'</section></div>'+
        (growth.length?'<div class="school-action"><h5>'+esc(t.takeaway)+'</h5><b>'+esc(t.next)+'</b><p>'+esc(step)+
          '</p><b>'+esc(t.measure)+'</b><p>'+esc(measure)+'</p>'+
          (editable?button(gt().plan,"useSchoolStep","secondary",'data-index="'+s+'"'):"")+'</div>':"")+
        '<div class="tablewrap"><table class="school-report-table"><thead><tr><th scope="col">'+esc(t.indicator)+'</th><th scope="col">'+esc(t.mark)+
        '</th><th scope="col">'+esc(t.evidence)+'</th></tr></thead><tbody>'+detail+'</tbody></table></div></div></details>';
    }).join("")+
    '<section class="school-conclusion" data-report-section="development-plan"><h3>'+esc(t.conclusion)+'</h3><h4>'+esc(t.priorities)+'</h4>'+
    schoolList(priority.slice(0,3))+(priority.length?'<div class="school-horizons">'+[school(schoolRubric[priority[0].s].steps).join(" "),t.medium,t.long]
      .map((text,i)=>'<section><h4>'+esc(t.horizons[i])+'</h4><p>'+esc(text)+'</p></section>').join("")+'</div>':'<p class="sub">'+esc(t.pending)+'</p>')+
    (recommendations.length?'<h4>'+esc(at().recommendations)+'</h4><div class="results">'+recommendations.map(([label,value])=>
      '<section class="rec"><h5>'+esc(label)+'</h5><p>'+esc(value)+'</p></section>').join("")+'</div>':"")+
    '</section></section>';
}

function schoolAppendices(report, teacher=false){
  const t=sr();
  return '<details class="school-section report-disclosure" data-report-section="appendix"><summary>'+esc(t.appendix)+'</summary><div class="school-section-body">'+
    (analyticsEventRows(report?.events)||'<p class="sub">'+esc(t.noEvents)+'</p>')+'</div></details>'+
    (teacher?'<div class="school-private"><h4>'+esc(t.material)+'</h4>'+button(t.materialOpen,"start","secondary")+'</div>':"");
}

function schoolDemoObservation(){
  const marks=[
    [2,2,2,1,2,2,1,2,1,2],
    [2,2,2,2,2,2,0,4,2,1,1,1,2,4,2,0,2,1,2,1],
    [1,3,1,0,1,0,0,2,2,1],
    [2,2,4,4,2,1,1,1,4,2],
    [2,2,2,1,2,1,2,1,0,3,1,0,2,1,1,1,1,2,2,2],
    [2,2,1,0,2,2,2,1,2,1,2,2,2,1,2],
    [2,2,2,2,2,0,1,1,2,2,2,0,2,2,2,2,0,2,1,2],
    [2,1,2,1,2,0,2,1,3,1]
  ];
  return {
    schoolRatings:Object.fromEntries(marks.flatMap((rows,s)=>rows.map((status,r)=>[
      schoolFieldId(s,r),{status,source:status===0||status===4?0:s===0?1:s===2||s===4?3:2}
    ]))),
    schoolPassport:{classSize:"24",present:"24"}
  };
}
