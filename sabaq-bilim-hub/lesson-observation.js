"use strict";

const observationCopy = {
  ru: {
    nav:"Наблюдение",title:"Карта наблюдения урока",lead:"Разметьте этапы урока и учебный диалог. Показатели рассчитываются по вашему вводу.",
    phase:"Этап",groups:["Речь учителя","Ответы учащихся","Парная и групповая работа","Другое время"],short:["Учитель","Учащиеся","Пары и группы","Другое"],
    minutes:"мин",time:"Время по этапам",total:"Размечено",empty:"Введите минуты хотя бы для одного этапа, чтобы увидеть карту.",balance:"Как распределилось время",
    stageNames:["Начало","Объяснение","Практика","Подведение итогов"],custom:"Этап",add:"Добавить этап",remove:"Удалить этап",
    demo:"Подставить учебные данные",sample:"Учебный пример",manual:"Ручное наблюдение",noAuto:"Время речи, вопросы и паузы вводятся вручную; по аудио демо их не измеряет.",
    save:"Сохранить наблюдение",saved:"Наблюдение сохранено.",sampleSaved:"Учебный пример подставлен. Сохраните его, чтобы включить в сравнение.",
    new:"Начать пустое наблюдение",change:"Изменения пока не сохранены.",dialog:"Вопросы и время на обдумывание",open:"Открытые вопросы",other:"Закрытые вопросы",wait:"Паузы на обдумывание",student:"Вопросы учащихся",
    unknown:"нет данных",optional:"Оставьте поле пустым, если показатель не наблюдали. Ноль означает, что его наблюдали, но таких случаев не было.",
    method:"Методические наблюдения",criteria:["Связь заданий с целью","Понятность этапов","Дифференциация","Обратная связь"],levels:["Нет наблюдения","Наблюдалось частично","Наблюдалось","Зафиксировано существенное затруднение"],note:"Личная заметка учителя",noteHint:"Остаётся в кабинете учителя.",
    compare:"Учебный диалог на уроках A, B и C",compareHint:"Доля ответов учащихся от размеченного времени. Учебные примеры и ручные наблюдения отмечены отдельно.",
    report:"Сводка наблюдений",brief:"Итог урока",next:"Следующий шаг",source:"Основание показателей",
    links:"Изученные подходы",timeError:"Заполните название каждого этапа с минутами. Минуты — неотрицательные числа, счётчики — целые числа не меньше нуля.",
    emptyError:"Добавьте минуты, отметки, счётчики или заметку.",go:"Открыть наблюдение",attach:"К передаваемому анализу приложится последнее сохранённое наблюдение. Личная заметка и названия этапов из ручного ввода остаются у учителя.",
    adjustment:"Что пробовали изменить", noNumbers:"По этому показателю данных пока нет."
  },
  kk: {
    nav:"Бақылау",title:"Сабақты бақылау картасы",lead:"Сабақ кезеңдері мен оқу диалогын белгілеңіз. Көрсеткіштер енгізілген деректерден есептеледі.",
    phase:"Кезең",groups:["Мұғалімнің сөзі","Оқушылардың жауаптары","Жұптық және топтық жұмыс","Басқа уақыт"],short:["Мұғалім","Оқушылар","Жұптар мен топтар","Басқа"],
    minutes:"мин",time:"Кезеңдер бойынша уақыт",total:"Белгіленген уақыт",empty:"Картаны көру үшін кемінде бір кезеңнің минуттарын енгізіңіз.",balance:"Уақыттың бөлінуі",
    stageNames:["Басы","Түсіндіру","Практика","Қорытынды"],custom:"Кезең",add:"Кезең қосу",remove:"Кезеңді алып тастау",
    demo:"Оқу деректерін қою",sample:"Оқу мысалы",manual:"Қолмен бақылау",noAuto:"Сөйлеу уақыты, сұрақтар мен ойлануға берілген үзілістер қолмен енгізіледі.",
    save:"Бақылауды сақтау",saved:"Бақылау сақталды.",sampleSaved:"Оқу мысалы қойылды. Салыстыруға қосу үшін сақтаңыз.",
    new:"Бос бақылауды бастау",change:"Өзгерістер әлі сақталмады.",dialog:"Сұрақтар және ойлануға берілген уақыт",open:"Ашық сұрақтар",other:"Жабық сұрақтар",wait:"Ойлануға берілген үзілістер",student:"Оқушылардың сұрақтары",
    unknown:"дерек жоқ",optional:"Көрсеткіш бақыланбаса, өрісті бос қалдырыңыз. Нөл бақыланғанымен, ондай жағдай болмағанын білдіреді.",
    method:"Әдістемелік бақылаулар",criteria:["Тапсырманың мақсатпен байланысы","Кезеңдердің түсініктілігі","Саралау","Кері байланыс"],levels:["Бақыланбады","Ішінара байқалды","Байқалды","Елеулі қиындық тіркелді"],note:"Мұғалімнің жеке жазбасы",noteHint:"Мұғалім кабинетінде қалады.",
    compare:"A, B, C сабақтарындағы оқу диалогы",compareHint:"Оқушы жауаптарының белгіленген уақыттағы үлесі. Оқу мысалы мен қолмен енгізілген бақылау бөлек белгіленеді.",
    report:"Бақылау қорытындысы",brief:"Сабақ қорытындысы",next:"Келесі қадам",source:"Көрсеткіштердің негізі",
    links:"Зерделенген тәсілдер",timeError:"Минуттары бар кезеңдердің атауын толтырыңыз. Минуттар теріс сан болмауы, ал есептегіштер нөлден кем емес бүтін сан болуы тиіс.",
    emptyError:"Минуттарды, белгілерді, есептегіштерді немесе жазбаны қосыңыз.",go:"Бақылауды ашу",attach:"Соңғы сақталған бақылау дайын талдауға қосылады. Жеке жазба мен қолмен енгізілген кезең атаулары мұғалімде қалады.",
    adjustment:"Қандай өзгеріс енгізілді",noNumbers:"Бұл көрсеткіш бойынша әзірге дерек жоқ."
  }
};

const observationDemo = {
 A:{duration:[[4,1,0,0],[12,2,0,1],[5,4,9,1],[2,3,0,1]],counts:[3,6,2,1],criteria:[2,2,1,1]},
 B:{duration:[[3,2,0,0],[9,3,0,1],[4,5,10,1],[2,3,0,2]],counts:[5,5,4,2],criteria:[2,2,2,1]},
 C:{duration:[[2,3,0,0],[7,4,0,1],[3,6,10,1],[2,4,0,2]],counts:[7,4,5,3],criteria:[2,2,2,2]}
};
const observationFields=["open","other","wait","student"];
const observationDrafts=new Map();
const ot=()=>observationCopy[state.lang];
const numbered=value=>String(value??"").trim();
const asMinutes=value=>{const s=numbered(value).replace(",",".");return s===""?0:/^\d+(?:\.\d{1,2})?$/.test(s)?Number(s):NaN;};
const asCounter=value=>{const s=numbered(value);return s===""?null:/^\d+$/.test(s)?Number(s):NaN;};
const decimal=value=>new Intl.NumberFormat(state.lang==="kk"?"kk-KZ":"ru-RU",{maximumFractionDigits:2}).format(value);
const emptyObservation=()=>({stages:[0,1,2,3].map(kind=>({kind,label:"",values:["","","",""]})),counts:["","","",""],criteria:Array(rubricLabels().length).fill(0),checked:"",met:"",events:[],subject:"",grade:"",note:"",adjustment:"",sample:false});
function observationDraft(){
  if(!observationDrafts.has(state.lessonNo))observationDrafts.set(state.lessonNo,{
    data:structuredClone(currentFolder()?.observation??emptyObservation()),dirty:false
  });
  return observationDrafts.get(state.lessonNo);
}
function observationStats(data){
  const offsets=[0,0,0,0];
  let before=0;
  const stages=data.stages.flatMap(stage=>{
    const values=stage.values.map(asMinutes);
    if(values.some(v=>!Number.isFinite(v)||v<0||v>600))return [];
    const duration=values.reduce((sum,v,i)=>{offsets[i]+=v;return sum+v;},0);
    if(!duration)return [];
    const start=before;
    before+=duration;
    return [{kind:stage.kind,label:stage.label,values,duration,start,end:before}];
  });
  return {total:before,values:offsets,stages,counts:data.counts.map(asCounter),criteria:data.criteria,outcome:readGrowthOutcome(data)||null,subject:data.subject??"",grade:data.grade??"",events:(data.events??[]).map(x=>({seconds:eventSeconds(x.time),type:x.type})).filter(x=>x.seconds!==null&&Number.isInteger(x.type)&&x.type>=0&&x.type<8).sort((a,b)=>a.seconds-b.seconds),sample:data.sample};
}
function obsPercent(n,total){return total?Math.round(n/total*100):null;}
function obsPhaseName(stage){
  return stage.label||(stage.kind>=0?ot().stageNames[stage.kind]:ot().custom);
}
function obsBars(stat,redact=false){
  const t=ot();
  if(!stat.total)return '<p class="sub">'+esc(t.empty)+'</p>';
  const legend='<ul class="obs-legend">'+t.short.map((x,i)=>'<li><i class="obs-color-'+i+'" aria-hidden="true"></i>'+esc(x)+'</li>').join("")+'</ul>';
  const metrics='<div class="obs-metrics">'+stat.values.map((v,i)=>'<div><b>'+decimal(v)+' '+esc(t.minutes)+'</b><span>'+esc(t.groups[i])+' · '+obsPercent(v,stat.total)+'%</span></div>').join("")+'</div>';
  const stages='<ul class="obs-timeline">'+stat.stages.map((s,i)=>{
    const label=redact?(s.kind>=0?t.stageNames[s.kind]:t.custom+" "+(i+1)):obsPhaseName(s);
    return '<li><div class="obs-stage-line"><b>'+esc(label)+'</b><span>'+decimal(s.start)+'–'+decimal(s.end)+' '+esc(t.minutes)+'</span></div>'+
      '<div class="obs-band" role="img" aria-label="'+esc(s.values.map((v,j)=>t.groups[j]+" "+decimal(v)+" "+t.minutes).join(", "))+'">'+
      s.values.map((v,j)=>v?'<i class="obs-color-'+j+'" style="width:'+(v/s.duration*100)+'%"></i>':"").join("")+'</div></li>';
  }).join("")+'</ul>';
  return '<h3>'+esc(t.balance)+'</h3>'+metrics+legend+'<h3>'+esc(t.time)+'</h3>'+stages+'<p class="small">'+esc(t.total)+' · '+decimal(stat.total)+' '+esc(t.minutes)+'</p>';
}
function obsReport(report,showCriteria=true,showEvents=true){
  if(!report)return "";
  const t=ot();
  const nums=observationFields.flatMap((key,i)=>Number.isFinite(report.counts[i])?['<li><span>'+esc(t[key])+'</span><b>'+report.counts[i]+'</b></li>']:[]);
  const checked=report.criteria.flatMap((level,i)=>level?['<li><span>'+esc(rubricLabels()[i])+'</span><b>'+esc(t.levels[level])+'</b></li>']:[]);
  return '<section class="obs-report"><h3>'+esc(t.report)+'</h3><p class="small">'+esc(t.source)+' · '+esc(report.sample?t.sample:t.manual)+'</p>'+
    (report.total?obsBars(report,true):"")+(nums.length?'<ul class="obs-stats">'+nums.join("")+'</ul>':"")+
    (showCriteria&&checked.length?'<h3>'+esc(t.method)+'</h3><ul class="obs-stats">'+checked.join("")+'</ul>':"")+(showEvents?analyticsEventRows(report.events):"")+'</section>';
}
function obsSnapshot(data){
  if(!data)return null;
  const s=observationStats(data);
  const school=schoolSnapshot(data);
  if(!s.total&&!s.counts.some(Number.isFinite)&&!s.criteria.some(Boolean)&&!s.events.length&&!s.outcome&&!s.subject&&!s.grade&&
    !Object.keys(school.indicators).length&&!Object.keys(school.passport).length)return null;
  return {...s,school,stages:s.stages.map(({label,...stage})=>stage)};
}
function obsTable(data){
  const t=ot();
  return '<div class="tablewrap obs-input"><table><thead><tr><th scope="col">'+esc(t.phase)+'</th>'+
    t.groups.map(x=>'<th scope="col">'+esc(x)+'<br><span class="small">'+esc(t.minutes)+'</span></th>').join("")+
    '<th scope="col"><span class="visually-hidden">'+esc(t.remove)+'</span></th></tr></thead><tbody>'+
    data.stages.map((stage,i)=>'<tr><td><input type="text" maxlength="70" data-obs="label" data-row="'+i+'" aria-label="'+esc(t.phase+" "+(i+1))+'" value="'+esc(stage.label)+'" placeholder="'+esc(obsPhaseName(stage))+'"></td>'+
    stage.values.map((v,j)=>'<td><input type="text" inputmode="decimal" maxlength="7" data-obs="time" data-row="'+i+'" data-col="'+j+'" aria-label="'+esc(obsPhaseName(stage)+": "+t.groups[j])+'" value="'+esc(v)+'" placeholder="0"></td>').join("")+
    '<td>'+button("×","obsRemove","plain",'data-row="'+i+'" aria-label="'+esc(t.remove+" "+(i+1))+'" '+(data.stages.length===1?"disabled":""))+'</td></tr>').join("")+'</tbody></table></div>';
}
function obsDynamics(data){
  const t=ot();
  return '<p class="notice neutral">'+esc(t.noAuto)+'</p><div class="grid space-top"><section class="card"><h2>'+esc(t.time)+'</h2>'+obsTable(data)+
    '<div class="actions">'+button(t.add,"obsAdd","secondary",data.stages.length>=16?"disabled":"")+'</div>'+
    '<div class="obs-chart" id="obs-chart">'+obsBars(observationStats(data))+'</div></section>'+
    '<section class="card"><h2>'+esc(t.dialog)+'</h2><p class="sub">'+esc(t.optional)+'</p><div class="obs-field-grid">'+
    observationFields.map((key,i)=>'<div class="field"><label for="obs-count-'+i+'">'+esc(t[key])+'</label><input id="obs-count-'+i+
      '" type="text" inputmode="numeric" maxlength="5" data-obs="count" data-row="'+i+'" value="'+esc(data.counts[i])+'"></div>').join("")+
    '</div></section></div><p class="foot">'+esc(t.links)+' · <a href="https://teachfx.com/" target="_blank" rel="noopener">TeachFX</a> · <a href="https://www.beyim.edu.kz/sabaq-track" target="_blank" rel="noopener">Sabaq Track AI</a></p>';
}

function obsIndicators(data){
  const t=ot();
  return schoolRubricEditor(data)+'<div class="grid space-top"><section class="card"><h2>'+esc(t.method)+'</h2>'+
    rubricLabels().map((label,i)=>'<div class="field"><label for="obs-criterion-'+i+'">'+esc(label)+'</label><span class="select"><select id="obs-criterion-'+i+'" data-obs="criterion" data-row="'+i+'">'+
      t.levels.map((l,j)=>'<option value="'+j+'" '+((data.criteria[i]??0)===j?"selected":"")+'>'+esc(l)+'</option>').join("")+'</select></span></div>').join("")+
    '<div class="field"><label for="obs-adjustment">'+esc(t.adjustment)+'</label><textarea id="obs-adjustment" data-obs="adjustment" maxlength="1200">'+esc(data.adjustment??"")+'</textarea></div>'+
    '<div class="field"><label for="obs-note">'+esc(t.note)+'</label><textarea id="obs-note" data-obs="note" maxlength="1200" placeholder="'+esc(t.noteHint)+'">'+esc(data.note)+'</textarea></div></section>'+
    '<div class="stack">'+growthInputs(data)+reportLearnerEditor(data)+'</div></div>';
}

function obsView(){
  const t=ot(), draft=observationDraft();
  const cards={passport:schoolPassportEditor, observation:obsDynamics, indicators:obsIndicators, chronology:analyticsEventEditor};
  return section(observationHeading(),currentLessonTitle())+
    '<div class="actions">'+button(t.save,"obsSave")+
    (state.view==="observation"?button(t.demo,"obsSample","secondary")+button(t.new,"obsNew","plain"):"")+
    (state.view==="indicators"?"":button(at().open,"toAnalysis","plain"))+'</div>'+
    '<p class="obs-state small" id="obs-state" role="status">'+esc((draft.data.sample?t.sample:t.manual)+(draft.dirty?" · "+t.change:""))+'</p>'+
    (state.view==="indicators"?teacherAnalysisSections()+teacherAnalysisReport():"")+
    '<div class="space-top"'+(state.view==="indicators"?' id="analysis-indicators"':"")+'>'+cards[state.view](draft.data)+'</div>';
}
function observeInput(element){
  if(!observationViews.includes(state.view)||loggedIn!=="teacher")return;
  const id=element.dataset.obs;
  if(!id)return;
  const draft=observationDraft(), i=Number(element.dataset.row), j=Number(element.dataset.col);
  if(id==="time")draft.data.stages[i].values[j]=element.value;
  if(id==="label")draft.data.stages[i].label=element.value;
  if(id==="count")draft.data.counts[i]=element.value;
  if(id==="criterion")draft.data.criteria[i]=Number(element.value);
  if(["note","adjustment","subject","grade","checked","met"].includes(id))draft.data[id]=element.value;
  if(id==="eventTime")draft.data.events[i].time=element.value;
  if(id==="eventType")draft.data.events[i].type=Number(element.value);
  schoolApplyInput(draft,element);
  if(id==="learner"){
    const key=element.dataset.prop;
    draft.data.learners[i][key]=key==="status"?Number(element.value):element.value;
  }
  draft.dirty=true;
  $("#obs-state").textContent=(draft.data.sample?ot().sample:ot().manual)+" · "+ot().change;
  if(id==="time"||id==="label")$("#obs-chart").innerHTML=obsBars(observationStats(draft.data));
}
document.addEventListener("input",event=>observeInput(event.target));

async function storeObservation(){
  const t=ot(), draft=observationDraft(), data=structuredClone(draft.data);
  const draftAtSave=JSON.stringify(draft.data);
  const enteredTopic=readTopic();
  const bad=data.stages.some(x=>x.values.some(v=>!Number.isFinite(asMinutes(v))||asMinutes(v)>600)||
      (x.kind<0&&!x.label.trim()&&x.values.some(v=>asMinutes(v)>0)))||
    data.counts.some(x=>Number.isNaN(asCounter(x)));
  if(bad){if(state.view!=="observation")go("observation");toast(t.timeError);return;}
  if(data.events?.some(item=>eventSeconds(item.time)===null)){if(state.view!=="chronology")go("chronology");toast(at().eventError);return;}
  data.subject=(data.subject??"").trim();
  data.grade=(data.grade??"").trim();
  if(readGrowthOutcome(data)===false){if(state.view!=="indicators")go("indicators");toast(gt().invalid);return;}
  if(!validateReportLearners(data.learners??[])){if(state.view!=="indicators")go("indicators");toast(rvt().invalid);return;}
  if(!schoolPassportValid(data)){if(state.view!=="passport")go("passport");toast(sr().classError);return;}
  const topicChanged=enteredTopic&&enteredTopic!==currentFolder()?.topic;
  if(!topicChanged&&!obsSnapshot(data)&&!data.learners?.length&&!data.note.trim()&&!data.adjustment.trim()&&!Object.values(data.schoolRatings??{}).some(item=>item.note?.trim())){toast(t.emptyError);return;}
  const id=state.lessonNo, topic=enteredTopic||(state.point?tx().sampleTitle:dl().untitled);
  try{
    await saveFolder(id,{topic,observation:data});
    if(JSON.stringify(draft.data)===draftAtSave)draft.dirty=false;
    if(topicDrafts.get(id)?.trim()===enteredTopic)topicDrafts.delete(id);
    render();toast(ot().saved);
  }catch{toast(dl().saveFailed);}
}
function observationAction(action,b){
  if(action==="openObservation"){go("observation");return true;}
  if(!["obsSample","obsNew","obsAdd","obsRemove","obsEventAdd","obsEventRemove","obsLearnerAdd","obsLearnerRemove","obsSave"].includes(action))return false;
  if(!observationViews.includes(state.view))return true;
  if(action==="obsSave"){storeObservation();return true;}
  const id=state.lessonNo, draft=observationDraft();
  if(action==="obsSample"){
    const s=observationDemo[state.point??"A"];
    const d=emptyObservation();
    d.sample=true;d.stages.forEach((row,i)=>{row.values=s.duration[i].map(String);});
    d.counts=s.counts.map(String);d.criteria=[...s.criteria,...demoGrowthCriteria.slice(s.criteria.length)];
    if(state.point){
      const [met,checked]=counts[state.point];
      d.checked=String(checked);
      d.met=String(met);
    }
    d.subject=tx().math;
    d.grade="7";
    d.events=structuredClone(demoLessonEvents);
    Object.assign(d,schoolDemoObservation(),{learners:exampleReportLearners()});
    observationDrafts.set(id,{data:d,dirty:true});
    render();toast(ot().sampleSaved);
  }else if(action==="obsNew"){
    observationDrafts.set(id,{data:emptyObservation(),dirty:true});render();
  }else{
    if(action==="obsAdd"&&draft.data.stages.length<16)draft.data.stages.push({kind:-1,label:"",values:["","","",""]});
    if(action==="obsRemove"&&draft.data.stages.length>1)draft.data.stages.splice(Number(b.dataset.row),1);
    if(action==="obsEventAdd")(draft.data.events??=[]).push({time:"",type:0});
    if(action==="obsEventRemove")draft.data.events.splice(Number(b.dataset.row),1);
    if(action==="obsLearnerAdd"&&(draft.data.learners?.length??0)<40)(draft.data.learners??=[]).push({code:"",criterion:"",status:0,next:""});
    if(action==="obsLearnerRemove")draft.data.learners.splice(Number(b.dataset.row),1);
    draft.dirty=true;render();
  }
  return true;
}
function observationComparison(){
  const t=ot();
  return '<section class="card"><h2>'+esc(t.compare)+'</h2><p class="sub">'+esc(t.compareHint)+'</p><ul class="obs-stats">'+
    points.map(p=>{
      const d=lessonFolders.get(lessonNumbers[p])?.observation;
      const snap=d?observationStats(d):null;
      const v=snap?obsPercent(snap.values[1],snap.total):null;
      return '<li><b>'+p+'</b><span>'+(v===null?esc(t.unknown):v+'% · '+esc(snap.sample?t.sample:t.manual))+'</span></li>';
    }).join("")+'</ul></section>';
}
function obsNextSteps(data){
  if(!data)return [];
  const s=observationStats(data);
  if(state.lang==="kk"){
    const out=[];
    if(s.total&&s.values[1]===0)out.push(["Оқушылардың жауабын тыңдаңыз","Келесі сабақта бір тапсырманың шешімін кемінде екі оқушыға түсіндіртіп, жауап беруге кеткен уақытты белгілеңіз."]);
    if(s.counts[2]===0)out.push(["Ойлануға уақыт беріңіз","Бір ашық сұрақтан кейін жауапқа дейін әдейі үзіліс жасап, оқушылардың жауабын бақылаңыз."]);
    if(s.counts[0]===0)out.push(["Ашық сұрақ қосыңыз","Жауапты түсіндіруді сұрайтын бір сұрақ жоспарлап, оған берілген жауаптарды белгілеңіз."]);
    return out.slice(0,2);
  }
  const out=[];
  if(s.total&&s.values[1]===0)out.push(["Выделите время на ответы учащихся","На следующем уроке попросите двух учащихся объяснить решение и отметьте время их ответов."]);
  if(s.counts[2]===0)out.push(["Дайте время подумать","После одного открытого вопроса выдержите осознанную паузу и послушайте, как учащиеся объясняют ответы."]);
  if(s.counts[0]===0)out.push(["Добавьте открытый вопрос","Запланируйте вопрос, который требует объяснения, и отметьте ответы учащихся."]);
  return out.slice(0,2);
}
