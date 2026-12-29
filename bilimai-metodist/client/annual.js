const regions='Область Абай|Акмолинская область|Актюбинская область|Алматинская область|Атырауская область|Восточно-Казахстанская область|Жамбылская область|Область Жетісу|Западно-Казахстанская область|Карагандинская область|Костанайская область|Кызылординская область|Мангистауская область|Павлодарская область|Северо-Казахстанская область|Туркестанская область|Область Ұлытау|г. Астана|г. Алматы|г. Шымкент'.split('|')
const aiTabs=['Годовой план','Конструктор документов','Уведомления','Отчёты','Процедуры','Аналитика']
const todayAI=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Almaty'})
let planFilter=0,aiPage=0,focusDay=todayAI>='2026-09-01'&&todayAI<='2027-08-31'?todayAI:'2026-12-24',district=Number(localStorage.bilimRegion||0)
const windowLearner=()=>learner
function readAnnual(text){return JSON.parse(text,(key,value)=>key==='owner'&&value==='АИ-методолог'?'AI-методолог':value).map(e=>e.id===4&&e.title==='Современные подходы к оцениванию'&&e.type==='Конференция'&&!e.seminarUpdated?{...e,type:'Семинар',seminarUpdated:true}:e)}
function loadAnnual(learner=windowLearner()){
const original=localStorage.getItem('bilimAnnual'+(mode?'-college':'')+(learner?'-learners':''))
if(original)return readAnnual(original)
if(learner||mode){
let rows=learner?(mode?[['Хакатон студенческих проектов','Хакатон'],['Мастерство будущего специалиста','Конкурс']]:[['Олимпиада для школьников','Олимпиада (Онлайн)'],['Школьные научные проекты','Конкурс']]):[['Подготовка экспертов WorldSkills','Семинар'],['Практика наставничества в колледжах','Круглый стол']]
return rows.map(([title,type],i)=>({id:1000+100*mode+10*Number(learner)+i,title,type,date:i?'2027-01-15':'2026-12-25',place:i?'Астана':'Онлайн',time:'10:00',owner:'AI-методолог',level:'Республиканский',messages:[]}))
}
return [
['Цифровые инструменты в работе методиста','Вебинар','2026-12-23','Онлайн'],
['Практика применения ИИ на уроках','Семинар','2026-12-25','Астана'],
['Методическая поддержка школ','Круглый стол','2027-01-15','Онлайн'],
['Современные подходы к оцениванию','Семинар','2026-12-10','Алматы']].map(([title,type,date,place],i)=>({id:i+1,title,type,date,place,time:'10:00',owner:'AI-методолог',level:'Республиканский',messages:[],report:i===3?{count:'86',schools:'34',result:'Подготовлены рекомендации по формативному оцениванию.',next:'Провести вебинар для методистов.'}:null}))
}
let annual=loadAnnual()
const findAI=id=>annual.find(e=>e.id===id)
const saveAI=()=>localStorage.setItem(scopeKey('bilimAnnual'),JSON.stringify(annual))
const aiList=()=>annual.slice().sort((x,y)=>(x.date+x.time).localeCompare(y.date+y.time))
const notices=()=>annual.flatMap(e=>e.messages.map(m=>({e,m}))).sort((a,b)=>b.m.id-a.m.id)
const received=()=>notices().filter(({m})=>m.target==="area"?m.region===district&&m.to.includes(mailArea):!m.target&&m.to.includes(district))
const newCount=()=>received().filter(({m})=>!m.read.includes(readIndex(m))).length
const moveAI=i=>{
const path=({0:'#ai-plan',1:'#ai-documents',4:'#ai-procedures'})[i]?.replace(/^#ai/,isMethodCabinet()?'#methodist':'#ai')
if(path&&location.hash!==path)history.pushState(null,'',path)
aiPage=i;go(8)
}
function inlineStats(b){
 const target=document.getElementById('planInsights')
 target.hidden=!target.hidden
 b.setAttribute('aria-expanded',String(!target.hidden))
 b.textContent=target.hidden?'Подробнее':'Свернуть'
 if(!target.hidden)insights.show(true)
}
const fullAI=e=>when(e)+(e.endTime?"–"+esc(e.endTime):"")+' · '+meetingPlace(e.place)
const aiInfo=e=>`<strong>${esc(e.title)}</strong><small>${esc(e.type)} · ${fullAI(e)}</small>`
const diagnosticRoutes={'ai-history':-2,'ai-diagnostics':-1,'ai-dashboard':-1,'ai-facilities':1,'ai-staff':2,'ai-knowledge':3,'ai-college-events':0}
function diagnosticPage(){
const n=diagnosticRoutes[location.hash.slice(1).replace(/^methodist-/,'ai-')]??-1
if(n===-2)return n
return mode?(n===0?0:-1):(n===0?-1:n)
}
function aiMenu(){
 const method=isMethodCabinet(),role=roles[method?1:0]
 const diagnosis=aiPage===5
 const current=diagnosis?diagnosticPage():[2,3].includes(aiPage)?0:aiPage
 const diagnostics=[
  [-1,'ai-diagnostics','Дашборд',0],[-2,'ai-history','История диагностик',11],
  ...(mode?[[0,'ai-college-events','Мероприятия',2]]:[[1,'ai-facilities','Оснащение школ','school'],[2,'ai-staff','Состав работников школ','people'],[3,'ai-knowledge','Карта педагогических знаний','book']])]
 const archive=[[6,'ai-archive','Архив мероприятий',5],[7,'ai-registry','Реестр',1]]
 const planning=[[8,'ai-strategy','Стратегические документы','book'],[0,'ai-plan','Годовой план',2],[1,'ai-documents','Конструктор документов',13],[4,'ai-procedures','Процедуры',3]]
 const shapes={
 school:'M2 9 12 3l10 6M4 8v13h16V8M10 21v-6h4v6M7 11h1m8 0h1M12 8v2',
 people:'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M16 4a3.5 3.5 0 0 1 0 7m1 3a5 5 0 0 1 5 5v2',
 book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21'
 }
 const glyph=i=>'<span class="navSymbol" aria-hidden="true">'+(shapes[i]?icon(0).replace(paths[0],shapes[i]):icon(i))+'</span>'
 const links=(list,selected)=>list.map(([id,path,title,img])=>`<a href="#${cabinetPath(path)}" ${selected&&current===id?'aria-current="page"':''}>${glyph(img)}<span>${title}</span></a>`).join('')
 const pending=mode?'':`<button type="button" disabled>${glyph(4)}<span>Мониторинг обучающихся<small>В разработке</small></span></button>`
 const group=(key,title,items,expanded=false,pinned='')=>`
 <div role=group aria-labelledby="${key}Label">
  <button class="groupToggle" type="button" id="${key}Label" aria-expanded="${expanded}" aria-controls="${key}Links">${title}</button>
  ${pinned}<div id="${key}Links" ${expanded?'':'hidden'}>${items}</div>
 </div>`
 side.innerHTML=`<div class="between aiBrand"><div class=brand>${brandMark}</div><button class=plain id=aiHide aria-label="Закрыть меню">${glyph(10)}</button></div>
 <nav class="diagMenu aiNav" aria-label="Разделы кабинета">
 ${group('diagnostic','Диагностика · '+(mode?'ТиПО':'ОШ'),links(diagnostics.slice(1),diagnosis)+pending,diagnosis&&current!==-1,links(diagnostics.slice(0,1),diagnosis))}
 ${group('planning','Планирование и документация',links(planning,!diagnosis),!diagnosis&&(aiPage<6||aiPage===8))}
 ${method?group('organizations','Работа с организациями','<a href="#methodist-apps">'+glyph(3)+'<span>Заявки</span></a>'):''}
 <div class=archiveNav>${links(archive,aiPage===6||aiPage===7)}
 ${mode?[['Аналитика',4],['Аттестация',12],['Курсы','book']].map(([title,img])=>`<button type="button" disabled>${glyph(img)}<span>${title}<small>В разработке</small></span></button>`).join(''):''}
 </div>
 </nav><div class=foot>Деморежим<small>Данные сохраняются в этом браузере</small></div>`
 side.querySelectorAll('.groupToggle').forEach(control=>{
  const list=side.querySelector('#'+control.getAttribute('aria-controls'))
  control.onclick=()=>{
   list.hidden=!list.hidden
   control.setAttribute('aria-expanded',String(!list.hidden))
  }
 })
 head.innerHTML=`<button class=plain id=menu aria-expanded="false" aria-controls="side">${glyph(9)} Меню</button><strong class=aiRole>${role}</strong>${diagnosis?'':audienceSelect()}${backBtn}`
 const toggle=head.querySelector('#menu')
 const panel=on=>{
  side.classList.toggle('open',on)
  toggle.setAttribute('aria-expanded',String(on))
  if(on){
   const active=side.querySelector('[aria-current]')
   const folded=active.closest?.('[hidden]')
   const target=folded?side.querySelector('[aria-controls="'+folded.id+'"]'):active
   target.focus()
  }
  else toggle.focus()
 }
 toggle.onclick=()=>panel(true)
 side.querySelector('#aiHide').onclick=()=>panel(false)
 side.querySelector('.aiNav').onkeydown=e=>{if(e.key==='Escape'&&side.classList.contains('open'))panel(false)}
 side.querySelectorAll('.aiNav a').forEach(a=>a.onclick=e=>{
  if(side.classList.contains('open'))panel(false)
  if(a.hash===location.hash){e.preventDefault();routeHome()}
 })
 document.title=(diagnosis?diagnostics:planning.concat(archive)).find(x=>x[0]===current)[2]+' · '+role+' · BilimAI'
}
const registryFilters=new Map()
function eventStatusText(e){
 const state=planTools.status(e)
 if(state==='Внеплановое')return state+(planTools.bucket(e)===4?' · Уточнить статус':'')
 if(state==='Проведено'&&e.unplanned)return 'Проведено · Внеплановое'
 return planTools.bucket(e)===4?'Уточнить статус':state
}
function eventRegistry(){
 const list=aiList(),key=scopeKey(cabinetPath('ai-registry'))
 const state=registryFilters.get(key)||{search:'',type:'',status:'',month:''}
 registryFilters.set(key,state)
 const status=e=>eventStatusText(e)
 const headers=['№','Мероприятие','Дата и время','Тип','Формат','Ответственный','Статус']
 const values=(e,i)=>[String(i+1),e.title,e.date.split('-').reverse().join('.')+' · '+e.time,e.type,planTools.format(e),e.owner,status(e)]
 const select=(id,title,all,get,label=String)=>{
  const choices=[...new Set(list.map(get))].sort((a,b)=>a.localeCompare(b,'ru'))
  if(!choices.includes(state[id]))state[id]=''
  return `<label>${title}<select name="${id}"><option value="">${all}</option>${choices.map(v=>`<option value="${esc(v)}" ${v===state[id]?'selected':''}>${esc(label(v))}</option>`).join('')}</select></label>`
 }
 app.innerHTML=`<div class="flow registry"><div class="between wrap"><div><h1>Реестр мероприятий</h1><small>${scopeLabel()} · Годовой план</small></div><button class=primary id=registryExport>Скачать CSV</button></div>
 <div class=box><form id=registryForm><label>Поиск<input name=search type=search value="${esc(state.search)}" placeholder="Название или ответственный"></label>
 ${select('month','Месяц','Все месяцы',e=>e.date.slice(0,7),x=>fmt(x+'-01',{month:'long',year:'numeric'}))}
 ${select('type','Тип мероприятия','Все типы',e=>e.type)}
 ${select('status','Статус','Все статусы',status)}
 <button type=button class="plain link" id=registryClear>Сбросить</button></form>
 <p id=registryCount role=status></p><div class=registryScroll><table><thead><tr>${headers.map(t=>'<th>'+t+'</th>').join('')}</tr></thead><tbody></tbody></table></div></div></div>`
 const form=app.querySelector('#registryForm'),save=app.querySelector('#registryExport')
 let filtered
 function update(){
  const search=state.search.trim().toLowerCase()
  filtered=list.filter(e=>(!state.month||e.date.startsWith(state.month))&&(!state.type||e.type===state.type)&&(!state.status||status(e)===state.status)&&[e.title,e.owner].join(' ').toLowerCase().includes(search))
  save.disabled=!filtered.length
  app.querySelector('#registryCount').textContent='Показано мероприятий — '+filtered.length+' из '+list.length
  app.querySelector('.registry tbody').innerHTML=filtered.map((e,i)=>'<tr>'+values(e,i).map((v,j)=>'<td>'+(j===1?button(esc(v),'registryEvent('+e.id+')','plain link'):esc(v))+'</td>').join('')+'</tr>').join('')||'<tr><td colspan=7>Мероприятий не найдено.</td></tr>'
 }
 form.onsubmit=ev=>ev.preventDefault()
 form.oninput=ev=>{state[ev.target.name]=ev.target.value;update()}
 app.querySelector('#registryClear').onclick=()=>{for(const k of Object.keys(state))form.elements.namedItem(k).value=state[k]='';update()}
 save.onclick=()=>{
  const cell=v=>'"'+String(v??'').replace(/^\s*[=+@-]/,"'$&").replaceAll('"','""')+'"'
  fileOut('Реестр мероприятий — '+scopeLabel()+'.csv',[headers,...filtered.map(values)].map(row=>row.map(cell).join(';')).join('\r\n'))
 }
 update()
}
function registryEvent(id){
 history.pushState({registry:location.hash},'','#'+cabinetPath('ai-event-'+id))
 routeHome()
}
function eventArchive(){
 const base=cabinetPath('ai-archive')
 const route=location.hash.match(/-archive-(\d{4})(?:-(0[1-9]|1[0-2]))?$/)
 const yearOf=date=>Number(date.slice(0,4))-(!mode&&Number(date.slice(5,7))<9?1:0)
 const yearLabel=y=>mode?String(y):y+'–'+(y+1)
 const monthNames='Январь Февраль Март Апрель Май Июнь Июль Август Сентябрь Октябрь Ноябрь Декабрь'.split(' ')
 const list=aiList().filter(e=>[3,4].includes(planTools.bucket(e)))
 const years=[...new Set([2026,...list.map(e=>yearOf(e.date))])].sort((a,b)=>b-a)
 const year=route&&years.includes(Number(route[1]))?Number(route[1]):0
 const month=year&&route[2]?Number(route[2]):0
 const months=Array.from({length:12},(_,i)=>{
  const pos=i+(mode?0:8),m=pos%12+1,y=year+Math.floor(pos/12)
  return {m,label:monthNames[m-1]+' '+y,stamp:y+'-'+String(m).padStart(2,'0')}
 })
 const selected=months.find(x=>x.m===month)
 const href=(y,m)=>'#'+base+(y?'-'+y:'')+(m?'-'+String(m).padStart(2,'0'):'')
 const folder=(title,rows,path)=>{
  const count=rows.filter(e=>planTools.bucket(e)===3).length
  return `<a class="box archiveFolder" href="${path}"><svg aria-hidden="true" viewBox="0 0 40 32"><path fill="#365edb" d="M1 7q0-4 4-4h10l5 5h15q4 0 4 4v14q0 4-4 4H5q-4 0-4-4z"/><path fill="#829ff9" d="M1 14q0-3 3-3h32q3 0 3 3v12q0 4-4 4H5q-4 0-4-4z"/></svg><span><strong>${title}</strong><small>Проведено · ${count}</small>${rows.length>count?'<small class=archivePending>Уточнить статус · '+(rows.length-count)+'</small>':''}</span></a>`
 }
 const trail=year?`<nav class=archiveTrail aria-label="Путь в архиве"><a href="${href()}">Архив мероприятий</a> / ${month?'<a href="'+href(year)+'">'+yearLabel(year)+'</a> / '+selected.label:yearLabel(year)}</nav>`:''
 let content
 if(!year)content='<div class=archiveFolders>'+years.map(y=>folder(yearLabel(y),list.filter(e=>yearOf(e.date)===y),href(y))).join('')+'</div>'
 else if(!month)content='<div class=archiveFolders>'+months.map(x=>folder(x.label,list.filter(e=>e.date.startsWith(x.stamp+'-')),href(year,x.m))).join('')+'</div>'
 else{
  const rows=list.filter(e=>e.date.startsWith(selected.stamp+'-'))
  content=[3,4].map(k=>{
   const items=rows.filter(e=>planTools.bucket(e)===k)
   return items.length?'<div class=box><h2>'+(k===3?'Проведено':'Уточнить статус')+' · '+items.length+'</h2>'+items.map(e=>aiRow(e).replace('editAI(','archiveEvent(')).join('')+'</div>':''
  }).join('')||'<div class=box>За этот месяц в архиве нет мероприятий.</div>'
 }
 app.innerHTML=`<div class="flow archiveView"><div class="between wrap"><div><h1>Архив мероприятий</h1><small>${scopeLabel()} · ${mode?'Календарный год':'Учебный год'}</small></div><div class=scopeTabs>${['ОШ','ТиПО'].map((name,i)=>`<button aria-pressed="${mode===i}" onclick="switchArchive(${i})">${name}</button>`).join('')}</div></div>${trail}${content}</div>`
}
function switchArchive(next){
 if(mode===next)return
 history.replaceState(null,'','#'+cabinetPath('ai-archive'))
 setScope(next,learner)
}
function archiveEvent(id){
 history.pushState({archive:location.hash},'','#'+cabinetPath('ai-event-'+id))
 routeHome()
}
function strategySets(){
 const org=mode?'колледжа':'школы',unit=mode?'учебных групп':'классов'
 const focus=mode?'практические задания по специальности вместе с наставниками предприятий':'задания по читательской грамотности вместе с учителями разных предметов'
 const target=mode?'студентов, выполнивших практическое задание по критериям':'учеников, которые обосновывают ответ примерами из текста'
 const dev='https://adilet.zan.kz/rus/docs/P2300000249',inc='https://adilet.zan.kz/rus/docs/P2400001143'
 return [
 ['Стратегия развития','Концепция развития образования на 2023–2029 годы',dev,[
 ['Стратегия развития '+org,'Цель — увеличить долю '+target+'.\nИсходные данные — результаты входной диагностики за [период]. Базовый показатель [ ] %, целевой [ ] %.\nКоманда — заместитель директора, методист и руководители методических объединений.\nПлан работы — разработать '+focus+'. Провести апробацию, сопоставить результаты и скорректировать задания.\nКонтроль — раз в квартал обсуждать динамику на методическом совете. Ответственный [ФИО].'],
 ['Карта показателей развития','Показатель — доля '+target+'.\nРасчёт — число достигших критерия разделить на число участников диагностики и умножить на 100 %.\nИсточник — обезличенные результаты сопоставимых заданий.\nБазовое значение [ ] %. План [ ] %. Факт [ ] %.\nПричины отклонения [ ]. Корректирующие меры [ ]. Следующее измерение [дата].']]],
 ['Адал азамат','Направления воспитательной работы · Министерство просвещения','https://www.gov.kz/org/edu/press/news/details/1267749?lang=ru',[
 ['План воспитательной работы «Адал азамат»','Цель — развивать ответственность и уважение к общему труду.\n1. Провести обсуждение «Что значит поступать честно?» на примерах из жизни '+org+'. Ответственные — руководители '+unit+'. Срок [дата].\n2. Организовать проект «Полезное дело» — выбрать проблему, согласовать решение и распределить роли. Срок [дата].\n3. Представить результат проекта и собрать отзывы участников.\nИтоги — число инициатив [ ], завершённых проектов [ ], предложения на следующий период [ ].'],
 ['Паспорт проекта «Полезное дело»','Проблема [ ]. Кому поможет проект [ ].\nКоманда [ ]. Куратор [ ]. Сроки [ ].\nЭтапы — собрать предложения, выбрать одно решение, распределить обязанности, провести мероприятие.\nКак проверим результат — сравним ситуацию до и после проекта и обсудим отзывы.\nВклад участников [ ]. Что изменим в следующий раз [ ].']]],
 ['Инклюзия','Концепция инклюзивной политики на 2025–2030 годы',inc,[
 ['План развития инклюзивной среды','Цель — устранить препятствия для участия в занятиях и мероприятиях '+org+'.\n1. Собрать анонимные отзывы о доступности помещений и материалов.\n2. Определить приоритетные барьеры, назначить ответственных и установить сроки.\n3. Подготовить инструкции в текстовом и наглядном форматах, предложить несколько способов ответа.\n4. Провести повторную проверку с участниками.\nПоказатели — устранено [ ] барьеров из [ ]. Следующий пересмотр [дата].'],
 ['Чек-лист доступности мероприятия','Отметка для каждого пункта — выполнено / нужна доработка / неприменимо.\n[ ] Доступны вход и маршрут до аудитории.\n[ ] В приглашении указан контакт для запросов о поддержке.\n[ ] Материалы доступны в читаемом электронном формате.\n[ ] Для видео есть субтитры или расшифровка.\n[ ] Участники могут задать вопрос устно или письменно.\nДоработки [ ]. Ответственный [ ]. Срок [ ].']]],
 ['Дорожные карты','План действий по реализации концепции развития образования',dev,[
 ['Дорожная карта реализации стратегии','Направление — качество обучения. Период [ ].\nЭтап 1 · Диагностика. Методист собирает исходные показатели до [дата]. Результат — аналитическая справка.\nЭтап 2 · Апробация. Педагоги разрабатывают '+focus+'. Срок [ ]. Результат — комплект заданий.\nЭтап 3 · Оценка. Заместитель директора сопоставляет показатели до [дата]. Результат — решение методического совета.\nРиски [ ]. Необходимые ресурсы [ ]. Статус [ ].'],
 ['Дорожная карта по инклюзии','Задача — обеспечить доступность мероприятий '+org+'.\n1. До [дата] координатор проверяет доступность площадки. Результат — перечень барьеров.\n2. До [дата] администрация согласует ресурсы и план устранения барьеров. Результат — утверждённый график.\n3. До [дата] методист проверяет материалы и организует пробное занятие. Результат — заполненный чек-лист.\n4. До [дата] команда собирает обратную связь и обновляет план. Статус [ ].']]]
 ]
}
async function strategyWord(title,body){
 const zip=new WordZip(),ns='http://schemas.openxmlformats.org/'
 zip.file('[Content_Types].xml','<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>')
 zip.file('_rels/.rels','<Relationships xmlns="'+ns+'package/2006/relationships"><Relationship Id="rId1" Type="'+ns+'officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>')
 const lines=[title,...body.split('\n')].map((v,i)=>'<w:p><w:pPr><w:spacing w:after="180"/></w:pPr><w:r><w:rPr>'+(i?'':'<w:b/>')+'<w:sz w:val="'+(i?24:32)+'"/></w:rPr><w:t xml:space="preserve">'+esc(v.replace(/[\x00-\x08\x0B-\x1F]/g,''))+'</w:t></w:r></w:p>').join('')
 zip.file('word/document.xml','<w:document xmlns:w="'+ns+'wordprocessingml/2006/main"><w:body>'+lines+'</w:body></w:document>')
 const a=document.createElement('a')
 a.download=title+'.docx';a.href=URL.createObjectURL(await zip.generateAsync({mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function strategyDocuments(){
 const sector=mode?'ТиПО':'ОШ',key='bilim-strategy-'+mode,sets=strategySets()
 const read=()=>JSON.parse(localStorage.getItem(key)||'[]')
 let folder=0
 app.innerHTML=`<div class="flow national"><div><h1>Стратегические документы</h1><small>${sector} · Файлы и изменения сохраняются в этом браузере</small></div>
 <div class=archiveFolders id=strategyFolders></div>
 <div class="box flow"><div class="between wrap"><h2 id=strategyTitle></h2><button class=primary id=strategyAdd>${icon(6)}Добавить документы</button></div>
 <a class=blue id=strategySource target=_blank rel=noopener></a>
 <input type=file multiple hidden accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx" id=strategyFiles>
 <label>Поиск в папке<input type=search id=strategySearch placeholder="Введите название документа"></label>
 <div role=status id=strategyNote></div><div id=strategyList></div></div></div>`
 const find=id=>app.querySelector('#strategy'+id),add=find('Add'),input=find('Files'),search=find('Search'),list=find('List'),note=find('Note')
 function paint(){
  const docs=read(),[name,source,href,items]=sets[folder]
  find('Title').textContent=name
  find('Source').href=href;find('Source').textContent=source+' ↗'
  find('Folders').innerHTML=sets.map(([t,,,templates],i)=>`<button type=button data-folder="${i}" aria-pressed="${i===folder}" class="box archiveFolder">${icon(5)}<span><strong>${t}</strong><small>Документов · ${templates.length+docs.filter(d=>(d.folder??0)===i).length}</small></span></button>`).join('')
  find('Folders').querySelectorAll('button').forEach(b=>b.onclick=()=>{folder=+b.dataset.folder;note.textContent=search.value='';paint()})
  const match=t=>t.toLowerCase().includes(search.value.trim().toLowerCase())
  const filtered=docs.filter(x=>(x.folder??0)===folder&&match(x.name))
  const id=i=>key+'-draft-'+folder+'-'+i
  list.innerHTML=items.map(([title],i)=>!match(title)?'':`<div class="between wrap item"><div><strong>${title}</strong><small>${localStorage.getItem(id(i))?'Мой черновик':'Редактируемый образец'}</small></div><div class="flex wrap"><button data-open="${i}">Открыть</button><button class="plain link" data-word="${i}">Скачать DOCX</button></div></div>`).join('')+filtered.map((x,i)=>`<div class="between wrap item"><div style="min-width:0;overflow-wrap:anywhere"><strong>${esc(x.name)}</strong><small>Добавлено ${esc(x.date)}</small></div><button data-index="${i}" class="plain link">Скачать</button></div>`).join('')||'<p>По этому запросу документов нет.</p>'
  list.querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>fetchFile(filtered[+b.dataset.index].key))
  const text=i=>localStorage.getItem(id(i))||'Проект · '+sector+'\nОрганизация [название]     Период [указать]\n\n'+items[i][1]
  list.querySelectorAll('[data-word]').forEach(b=>b.onclick=()=>{const i=+b.dataset.word;strategyWord(items[i][0],text(i))})
  list.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{
   const i=+b.dataset.open,title=items[i][0]
   dlg.innerHTML=`<div class="between wrap"><h2>${title}</h2><button onclick="dlg.close()">Закрыть</button></div><label>Редактируемый образец<textarea rows=16 style="width:100%;line-height:1.55">${esc(text(i))}</textarea></label><div class="actions"><button class=primary data-save>Сохранить</button><button data-export>Скачать DOCX</button></div><p role=status></p>`
   const value=()=>dlg.querySelector('textarea').value
   dlg.querySelector('[data-save]').onclick=()=>{if(!value().trim())return;try{localStorage.setItem(id(i),value());paint();dlg.close()}catch{dlg.querySelector('p').textContent='Не удалось сохранить изменения.'}}
   dlg.querySelector('[data-export]').onclick=()=>strategyWord(title,value())
   dlg.showModal()
  })
 }
 add.onclick=()=>input.click()
 search.oninput=paint
 input.onchange=async()=>{
  const destination=folder,files=Array.from(input.files)
  if(!files.length)return
  input.value=''
  if(files.some(f=>!f.size||!/[.](pdf|docx?|xlsx?|pptx?)$/i.test(f.name))){note.textContent='Выберите непустые файлы PDF, Word, Excel или PowerPoint.';return}
  add.disabled=true;note.textContent='Сохраняем документы…'
  try{
   const form=new FormData()
   for(const f of files)form.append('Документ',f)
   const date=new Date().toLocaleDateString('ru-RU'),newDocs=(await keepFiles(form)).map(d=>({...d,date,folder:destination}))
   localStorage.setItem(key,JSON.stringify([...newDocs,...read()]))
   search.value='';paint();note.textContent='Добавлено документов — '+newDocs.length
  }catch{note.textContent='Не удалось сохранить документы. Проверьте доступ к хранилищу браузера.'}
  finally{add.disabled=false}
 }
 paint()
}
function expert(){
document.body.classList.toggle('aiDiagnostic',aiPage===5)
frame(isMethodCabinet()?1:0)
aiMenu()
if(aiPage===8)return strategyDocuments()
if(aiPage===6)return eventArchive()
if(aiPage===7)return eventRegistry()
const match=location.hash.match(/^#(?:ai|methodist)-(event|documents)-(new|[0-9]+)$/)
if(match&&aiPage===(match[1]==='event'?0:1)){
 const id=match[2]==='new'?0:+match[2],event=findAI(id)
 if(!event&&(id||aiPage===1)){app.innerHTML='<h1>Мероприятие не найдено</h1>'+button('К годовому плану','moveAI(0)');return}
 if(aiPage===1)orderStudio.eventDocs(event);else renderEvent(id)
 return
}
if(aiPage===5){
const current=diagnosticPage()
if(current===-2){methodDash.historyView();return}
if(current===-1){methodDash.show();return}
insights.show(true);return
}
if(aiPage===4)guidelines()
if([1,4].includes(aiPage))createShortcut(true)
if(aiPage===4){app.querySelector('h1').insertAdjacentHTML('afterend','<div class="flex wrap">'+['Семинары','Конкурсы','Конференции'].map((v,i)=>button(v,'groupIndex='+i+';render()',groupIndex===i?'primary':'')).join('')+'</div>');return}

if(aiPage===1){orderStudio.catalog();return}
let list=aiList()
app.innerHTML=`<div class="flow national"><div class=between><div>${[2,3].includes(aiPage)?button('← К годовому плану','moveAI(0)','plain link'):''}<h1>${aiTabs[aiPage]}</h1><small>2026/2027 учебный год · ${scopeLabel()} · Республика Казахстан</small></div>${button(icon(6)+'Создать мероприятие','editAI()','primary')}</div>
${aiPage===0?planDashboard(list):aiPage===2?historyAI():`<div class=box><h2>Отчёт о мероприятии</h2>${list.map(aiRow).join('')}</div>`}</div>`
}
function aiRow(e){
 const url=conferenceURL(e.place)
 const place=url?(url.includes('meet.google.com/')?'Google Meet':'Zoom'):esc(e.place)
 const info=`<span class=grow><strong>${esc(e.title)}</strong><small>${esc(e.type)} · ${when(e)}${e.endTime?'–'+esc(e.endTime):''} · ${place}</small><small>${esc(e.owner)} · ${esc(e.level)} · ${planTools.format(e)} · ${eventStatusText(e)}${e.report?' · Отчёт готов':e.messages.length?' · Уведомление отправлено':''}</small></span>`
 return `<button type=button class="itemAI planEvent" onclick="editAI(${e.id})" title="Открыть карточку мероприятия">${info}</button>`
}
function eventTools(e){
 const form=document.getElementById('eventSheet'),actions=form.querySelector('.actions')
 const tools=document.createElement('div')
 tools.className='eventTools'
 tools.setAttribute('role','group')
 tools.setAttribute('aria-label','Действия с мероприятием')
 tools.append(actions.querySelector('button[type=button]'))
 const url=conferenceURL(e.place)
 if(url)tools.insertAdjacentHTML('beforeend',meetingPlace(url))
 const state=()=>JSON.stringify([...new FormData(form)])+form.querySelector('[data-docs]').innerHTML
 const original=state()
 function add(title,action,needsSave=true){
  const b=document.createElement('button')
  b.type='button';b.textContent=title
  b.onclick=()=>{
   if(needsSave&&state()!==original){
    if(!form.reportValidity()||!confirm('Сохранить изменения в карточке перед продолжением?'))return
    form.requestSubmit()
    if(form.isConnected)return
   }
   action(e.id)
  }
  tools.append(b)
 }
 add('QR-регистрация',id=>checkin.show(id))
 add('Скачать список Excel',id=>checkin.exportList(id),false)
 if(!e.report)add('Уведомить',sendAI)
 add(e.report?'Открыть отчёт':'Отчёт',reportAI)
 actions.before(tools)
}
function slideAI(n){let d=date(focusDay);d.setDate(1);d.setMonth(d.getMonth()+n);let v=d.getFullYear()+'-'+pad(d.getMonth()+1)+'-01';if(v>=(mode?'2026-01-01':'2026-09-01')&&v<='2027-08-01'){planDay(v)}}
function dialogAI(title,html,action,submit){
dlg.innerHTML=`<div class=between><h2>${title}</h2>${button('Закрыть','dlg.close()')}</div><form class=national>${html}<div class=actions><button class=primary>${action}</button></div></form>`
dlg.querySelector('form').onsubmit=ev=>{ev.preventDefault();if(submit(new FormData(ev.target),ev.submitter)===false)return;saveAI();dlg.close();render()};dlg.showModal();dlg.scrollTop=0}
function editAI(id){
 location.hash=cabinetPath('ai-event-'+(id||'new'))
}
function eventPage(title,html,action,submit){
 const fromRegistry=history.state?.registry==='#'+cabinetPath('ai-registry')
 const fromArchive=/^#(?:methodist|ai)-archive-\d{4}-\d{2}$/.test(history.state?.archive||'')?history.state.archive:''
 app.innerHTML=`<div class="flow eventPage"><div class="between wrap"><h1>${title}</h1>${fromRegistry?button('← К реестру','history.back()','plain link'):fromArchive?button('← К архиву мероприятий','history.back()','plain link'):button('← К годовому плану','moveAI(0)','plain link')}</div>
 <form class="national box" id=eventSheet>${html}
 <div class=actions><button class=primary>${action}</button><button type=submit id=eventBuilder>${icon(13)} Конструктор документов</button></div>
 <small>При переходе в конструктор изменения сохраняются в годовом плане.</small></form></div>`
 const form=document.getElementById('eventSheet')
 form.onsubmit=ev=>{
  ev.preventDefault()
  const id=submit(new FormData(form),ev.submitter)
  saveAI()
  const path=ev.submitter?.id==='eventBuilder'?'ai-documents-'+id:fromRegistry?'ai-registry':fromArchive?fromArchive.slice(1):'ai-plan'
  if(path.startsWith('ai-documents-')){
   history.replaceState(null,'','#'+cabinetPath('ai-event-'+id))
   location.hash=cabinetPath(path)
  }else{
   history.replaceState(null,'','#'+cabinetPath(path))
   routeHome()
  }
 }
 document.title=title+' · BilimAI'
}
function renderEvent(id){

let e=findAI(id)||{id:Date.now(),date:focusDay,time:'10:00',owner:roles[isMethodCabinet()?1:0],level:'Республиканский',messages:[],type:learner?allowedTypes()[0]:'Семинар'}
eventPage(id?'Карточка мероприятия':'Создать мероприятие',`<div class=fields>${audienceField(id?e.type:null)}<label class=wide>Название<input name=title required pattern=".*\\S.*" maxlength=180 value="${esc(e.title)}"></label><label>Тип<select name=type>${opts(allowedTypes(id?e.type:null),e.type)}</select></label><label>Уровень<select name=level>${opts(['Республиканский','Областной','Региональный','Городской','Районный','Международный'],e.level)}</select></label><label>Дата<input name=date type=date min="${mode?'2026-01-01':'2026-09-01'}" max=2027-08-31 required value="${e.date}"></label>${fieldBox('Время','time',e.time,'time')}${planTools.fields(e)}${fieldBox('Место или ссылка','place',e.place)}${fieldBox('Ответственный','owner',e.owner)}<label class=wide>Программа или описание<textarea name=description>${esc(e.description)}</textarea></label></div>${e.messages.length?'<p>Об изменениях можно сообщить повторной рассылкой.</p>':''}`,id?'Сохранить в плане':'Создать мероприятие',(fd,submitter)=>{Object.assign(e,Object.fromEntries(fd));if(e.statusAI!=='Проведено')e.unplanned=e.statusAI==='Внеплановое';if(e.id===4)e.seminarUpdated=true;if(!id)annual.push(e);focusDay=e.date;aiPage=0;planFilter=0
if(submitter?.id==='makeQR')queueMicrotask(()=>checkin.show(e.id))
else if(e.qrKey)checkin.sync(e).catch(()=>alert('Изменения сохранены в плане. Откройте «QR-регистрация» для синхронизации.'))
return e.id})
planTools.hook(e);if(!id)app.querySelector('.actions').insertAdjacentHTML('beforeend','<button type=submit id=makeQR>'+(e.qrKey?'Сохранить и открыть QR':'Сохранить и сгенерировать QR-код')+'</button>')
mailControl(e);if(!learner)teacherSchedule(e);conferencePicker()
if(id)eventTools(e)
}
function sendAI(id){let e=findAI(id)
dialogAI('Уведомить методистов',`<p>${aiInfo(e)}</p>${postedDocs(e)}<label>Сообщение<textarea name=msg required>Приглашаем методистов отделов образования принять участие в мероприятии. ${esc(e.description)}</textarea></label><p><b>Методисты отделов образования РК</b></p><label class=checkAI><input type=checkbox onchange="this.form.querySelectorAll('[name=region]').forEach(b=>b.checked=this.checked)" id=everyAI>Вся Республика Казахстан</label><div class=regionAI>${regions.map((v,i)=>`<label class=checkAI><input type=checkbox name=region value="${i}" onchange="everyAI.checked=this.form.querySelectorAll('[name=region]:checked').length===20">${v}</label>`).join('')}</div><small>Деморассылка внутри браузера. Внешние сообщения не отправляются.</small><p role=alert id=alertAI></p>`,'Отправить уведомление',fd=>{let to=fd.getAll('region').map(Number);if(!to.length||!fd.get('msg').trim()){alertAI.textContent='Выберите регион и заполните сообщение.';return false}e.messages.push({id:Date.now(),docs:e.docs||[],to,read:[],msg:fd.get('msg'),snapshot:{title:e.title,type:e.type,date:e.date,time:e.time,endTime:e.endTime,place:e.place}});district=to[0];localStorage.bilimRegion=district;aiPage=2})}
function historyAI(){return `<div class=box><h2>Отправленные уведомления</h2>${notices().map(({m})=>mailDetail(m)).join('')||'<p>Рассылок пока нет. В годовом плане откройте карточку мероприятия и нажмите «Уведомить».</p>'}</div>`}
function inboxAI(){app.innerHTML=`<div class="flow national"><h1>Уведомления от AI-методолога</h1><label>Регион отдела образования<select onchange="district=this.selectedIndex;mailArea=0;localStorage.mailArea=0;localStorage.bilimRegion=district;render()">${opts(regions,regions[district])}</select></label><label>Район<select onchange="mailArea=this.selectedIndex;localStorage.mailArea=mailArea;render()">${opts(mailAreas(district),mailAreas(district)[mailArea])}</select></label>${received().map(({m})=>mailItem(m)).join('')||'<div class=box>В выбранном регионе пока нет уведомлений.</div>'}</div>`}
function markAI(id){const m=notices().find(({m})=>m.id===id).m;m.read.push(readIndex(m));saveAI();render()}
function reportAI(id){let e=findAI(id),r=e.report||{}
dialogAI('Отчёт о мероприятии',`<p>${aiInfo(e)}</p><div class=fields><label>Участников<input type=number min=0 required name=count value="${esc(r.count)}"></label><label>Организаций<input type=number min=0 required name=schools value="${esc(r.schools)}"></label><label class=wide>Итоги мероприятия<textarea name=result required>${esc(r.result)}</textarea></label><label class=wide>Рекомендации и дальнейшие действия<textarea name=next>${esc(r.next)}</textarea></label></div>${orderStudio.actions(id,null)}${e.report?button('Скачать сохранённый отчёт','exportAI('+id+')'):''}`,'Сохранить отчёт',fd=>{e.report=Object.fromEntries(fd);e.statusAI="Проведено";aiPage=document.getElementById('eventSheet')?0:3})}
function exportAI(id){let e=findAI(id),r=e.report;fileOut('Отчёт — '+e.title+'.txt',['Отчёт о мероприятии',e.title,e.type,when(e),e.place,'Ответственный — '+e.owner,'Участников — '+r.count,'Организаций — '+r.schools,'Итоги',r.result,'Рекомендации',r.next].join('\n'))}
window.addEventListener('storage',ev=>{if(ev.key===scopeKey('bilimAnnual')&&ev.newValue){annual=readAnnual(ev.newValue);if(!dlg.open&&!document.getElementById('eventSheet')&&[8,10].includes(page))render()}})
let planPeriod='all'
function planRange(day,period=planPeriod){
 const d=new Date(day+'T00:00:00Z'),year=d.getUTCFullYear(),month=d.getUTCMonth()
 const iso=t=>new Date(t).toISOString().slice(0,10)
 let start=day,end=day
 if(period==='week'){
  const monday=d.getTime()-((d.getUTCDay()+6)%7)*86400000
  start=iso(monday);end=iso(monday+6*86400000)
 }else if(period==='month'){
  start=iso(Date.UTC(year,month,1));end=iso(Date.UTC(year,month+1,0))
 }else if(period==='year'){
  const y=year-Number(!mode&&month<8)
  start=mode?y+'-01-01':y+'-09-01';end=mode?y+'-12-31':(y+1)+'-08-31'
 }else if(period==='all')return null
 return {start,end}
}
const planTabs=[[0,'Все'],[5,'Требуют внимания'],[2,'Сегодня'],[6,'На этой неделе'],[4,'Просроченные'],[7,'Избранные'],[3,'Проведено']]
function bookmarkKey(id){return scopeKey(cabinetPath('ai-favorite-')+id)}
function toggleBookmark(id){
 const key=bookmarkKey(id)
 try{
  if(localStorage.getItem(key))localStorage.removeItem(key)
  else localStorage.setItem(key,'1')
 }catch{alert('Не удалось сохранить закладку в браузере.');return}
 render()
 const target=document.getElementById('bookmark-'+id)||document.getElementById('planTab-7')
 target?.focus({preventScroll:true})
}
function planWarning(e){
 const state=planTools.bucket(e)
 if(state===4)return 'Дата прошла · Уточните статус'
 if(state===3)return e.report?'':'Нет отчёта'
 const days=(Date.parse(e.date)-Date.parse(todayAI))/86400000
 return days>=0&&days<=7&&!e.messages?.length?'До мероприятия не более 7 дней · Нет рассылки':''
}
function planMatches(e,filter){
 if(filter===0)return true
 if(filter===2)return e.date===todayAI
 if(filter===5)return !!planWarning(e)
 if(filter===6){const week=planRange(todayAI,'week');return e.date>=week.start&&e.date<=week.end}
 if(filter===7)return !!localStorage.getItem(bookmarkKey(e.id))
 return planTools.bucket(e)===filter
}
function bookmarkedRow(e){
 const active=!!localStorage.getItem(bookmarkKey(e.id)),warning=planWarning(e)
 const label=active?'Убрать из избранного':'Добавить в избранное'
 return `<div class=bookmarkRow><div>${aiRow(e)}${warning?'<span class="planNotice '+(planTools.bucket(e)===4?'late':'')+'">'+warning+'</span>':''}</div>
 <button type=button class=planMark id="bookmark-${e.id}" aria-label="${label} · ${esc(e.title)}" title="${label}" aria-pressed="${active}" onclick="toggleBookmark(${e.id})"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1Z"/></svg></button></div>`
}
function planDay(day){
 if(planFilter===2||planFilter===6)planFilter=0
 focusDay=day;render()
}
function planStatus(i){
 if(planFilter===2||planFilter===6)planPeriod='all'
 planFilter=i
 if(i===2||i===6){focusDay=todayAI;planPeriod=i===2?'day':'week'}
 render()
}
function changePeriod(value){
 planPeriod=value
 if(planFilter===2||planFilter===6)planFilter=0
 render()
}
function periodControls(range,count){
 const choices=[['all','Все периоды'],['day','День'],['week','Неделя'],['month','Месяц'],['year','Год']]
 const select='<select id="planPeriod" aria-label="Период мероприятий" onchange="changePeriod(this.value)">'+choices.map(([v,t])=>'<option value="'+v+'" '+(v===planPeriod?'selected':'')+'>'+t+'</option>').join('')+'</select>'
 if(!range)return {select,bar:''}
 const {start,end}=range,lo=mode?'2026-01-01':'2026-09-01',hi='2027-08-31'
 const label=planPeriod==='month'?fmt(start,{month:'long',year:'numeric'}):planPeriod==='year'?(mode?start.slice(0,4)+' год':start.slice(0,4)+'–'+end.slice(0,4)+' учебный год'):[...new Set([start,end])].map(x=>x.split('-').reverse().join('.')).join(' — ')
 const step=n=>{
  let v=new Date((n<0?start:end)+'T00:00:00Z').getTime()+n*86400000
  const next=new Date(v).toISOString().slice(0,10)
  return `<button class=plain aria-label="${n<0?'Предыдущий':'Следующий'} период" onclick="planDay('${next}')" ${next<lo||next>hi?'disabled':''}>${icon(n<0?7:8)}</button>`
 }
 return {select,bar:`<div class=periodBar><div>${step(-1)}<strong aria-live=polite>${label}</strong>${step(1)}</div><span>Мероприятий · ${count}</span><button class="plain link" onclick="changePeriod('all')">Сбросить период</button></div>`}
}
function planDashboard(list){
const minDay=mode?"2026-01-01":"2026-09-01"
if(focusDay<minDay&&planFilter!==2)focusDay=minDay
const completed=list.filter(e=>planTools.bucket(e)===3).length,percent=Math.round(100*completed/(list.length||1))
const range=planRange(focusDay)
const subset=list.filter(e=>(!range||e.date>=range.start&&e.date<=range.end)&&planMatches(e,planFilter))
const controls=periodControls(range,subset.length)
let p=focusDay.slice(0,7),first=date(p+'-01'),days=new Date(first.getFullYear(),first.getMonth()+1,0).getDate(),chosen=list.filter(e=>e.date===focusDay)
return `${planTools.analytics(list)}${insights.summary(true)}<section id=planInsights hidden></section>
<div class="grid aiGrid"><div class=box><h2>Мероприятия</h2><div class=planControls><div class="tabs flex" role=group aria-label="Фильтр мероприятий">${planTabs.map(([id,title])=>`<button type=button id="planTab-${id}" aria-pressed="${id===planFilter}" onclick="planStatus(${id})" class="${id===planFilter?'current':''}">${title}</button>`).join('')}</div>${controls.select}</div>${controls.bar}
${planFilter===1?button('Предстоящие ×','planStatus(0)','attendBtn'):''}
${subset.map(bookmarkedRow).join('')||(planFilter===7&&!list.some(e=>planMatches(e,7))?'<p class=muted>Чтобы добавить мероприятие в избранное, нажмите значок закладки справа от его названия.</p>':'<p>По выбранным фильтрам мероприятий нет.</p>')}</div>
<div class=flow><div class=box><h2>Календарь</h2><div class=between><h3 style="text-transform:capitalize">${fmt(focusDay,{month:'long',year:'numeric'})}</h3><div class=flex>${[-1,1].map(n=>`<button class=plain aria-label="${n<0?'Предыдущий':'Следующий'} месяц" onclick="slideAI(${n})" ${(n<0?p===minDay.slice(0,7):p==='2027-08')?'disabled':''}>${icon(n<0?7:8)}</button>`).join('')}</div></div>
<div class=cal>${'Пн Вт Ср Чт Пт Сб Вс'.split(' ').map(s=>'<small>'+s+'</small>').join('')}${'<i></i>'.repeat((first.getDay()+6)%7)}${Array.from({length:days},(_,i)=>{let d=p+'-'+pad(i+1);return button(i+1,"planDay('"+d+"')",'day '+(d===focusDay?'sel ':range&&d>=range.start&&d<=range.end?'inPeriod ':'')+(list.some(e=>e.date===d)?'dot':''))}).join('')}</div><hr><h3>${short(focusDay)}</h3>${chosen.map(e=>button('<b class=blue>'+e.time+'</b>'+esc(e.title),'editAI('+e.id+')','mini')).join('')||'<small>На этот день мероприятий нет</small>'}
${button(icon(6)+'Добавить на эту дату','editAI()','plain link addDay')}</div>
<div class=box><div class=between><h3>Выполнение плана</h3><b class=blue>${percent}%</b></div><div class=bar><div style="width:${percent}%"></div></div><small>Проведено мероприятий — ${completed} из ${list.length}</small></div></div></div>`
}

function conferenceURL(value,provider=''){
const input=String(value||'').trim()
for(const match of input.matchAll(/https:\/\/[^\s<>"«»]+/gi)){
try{
let url=new URL(match[0].replace(/[.,;)\]]+$/,''))
if(url.username||url.password||url.port)continue
if(provider!=='zoom'&&url.hostname==='meet.google.com'&&/^\/[a-z]{3}-[a-z]{4}-[a-z]{3}\/?$/i.test(url.pathname))return url.origin+url.pathname.toLowerCase().replace(/\/$/,'')
if(provider!=='meet'&&/(^|\.)zoom\.(us|com)$/.test(url.hostname)&&/^\/(?:j\/\d{9,11}|my\/[\w.-]+)\/?$/.test(url.pathname)){
const pwd=url.searchParams.get('pwd')
return url.origin+url.pathname+(pwd?'?'+new URLSearchParams({pwd}):'')
}
}catch{}
}
if(provider==='zoom'&&/^\d{9,11}$/.test(input.replace(/[\s-]/g,'')))return 'https://zoom.us/j/'+input.replace(/[\s-]/g,'')
if(provider==='meet'&&/^[a-z]{3}-?[a-z]{4}-?[a-z]{3}$/i.test(input))return 'https://meet.google.com/'+input.toLowerCase().replaceAll('-','').replace(/^(.{3})(.{4})(.{3})$/,'$1-$2-$3')
return ''
}
function meetingPlace(place){
const url=conferenceURL(place)
return url&&String(place).trim().startsWith('https://')?`<a class=joinRoom href="${esc(url)}" target="_blank" rel="noopener noreferrer">Подключиться · ${url.includes('meet.google.com/')?'Google Meet':'Zoom'}</a>`:esc(place)
}
function conferencePicker(){
const form=document.getElementById('eventSheet'),{format,place}=form.elements
let selected=conferenceURL(place.value).includes('meet.google.com')?'meet':'zoom'
let venue=format.value==='Офлайн'?place.value:'',online=format.value==='Онлайн'?place.value:''
place.maxLength=2048
place.parentElement.insertAdjacentHTML('beforebegin',`<section class="wide videoPicker">
<div class=videoHead><strong>Видеовстреча</strong><div><button type=button data-v="zoom">Zoom</button><button type=button data-v="meet">Google Meet</button></div></div>
<div data-room hidden>
<div class=videoCreate><a target="_blank" rel="noopener noreferrer"></a><small></small></div>
<label><span></span><input autocomplete="off" maxlength="4096"></label>
<div class=videoActions><button type=button data-build>Сформировать ссылку</button><button type=button data-copy>Копировать ссылку</button></div>
<div role=status aria-live=polite></div>
</div></section>`)
const root=form.querySelector('.videoPicker'),q=s=>root.querySelector(s),box=q('[data-room]'),input=q('input'),status=q('[role=status]'),copy=q('[data-copy]')
function refresh(){
let url=conferenceURL(place.value,selected)
copy.disabled=!url
status.textContent=url?'Ссылка добавлена в приглашение. Сохраните мероприятие.':''
}
function draw(){
const active=format.value==='Онлайн',zoom=selected==='zoom'
box.hidden=!active
root.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',active&&b.dataset.v===selected))
q('a').href=zoom?'https://zoom.us/meeting/schedule':'https://meet.google.com/'
q('a').textContent=zoom?'Создать встречу в Zoom ↗':'Создать встречу в Google Meet ↗'
q('small').textContent=zoom?'Запланируйте встречу в Zoom и вставьте ссылку для участников. Если нужен пароль, используйте полную ссылку.':'В Google Meet выберите «Новая встреча» и создайте встречу на будущее. Вставьте полученную ссылку или код.'
q('label span').textContent=zoom?'ID конференции или приглашение Zoom':'Код или ссылка Google Meet'
input.placeholder=zoom?'Введите ID или вставьте ссылку':'abc-defg-hij'
input.setCustomValidity('');input.value=conferenceURL(place.value,selected)
place.parentElement.firstChild.textContent=active?'Ссылка для участников':'Место или ссылка'
place.placeholder=active?'https://…':'Город, адрес или зал'
refresh()
}
function change(){
if(format.value==='Онлайн'){venue=place.value;place.value=online||conferenceURL(venue)||'';if(conferenceURL(place.value))selected=place.value.includes('meet.google.com')?'meet':'zoom'}
else{online=place.value;place.value=venue}
draw()
}
format.addEventListener('change',change)
place.addEventListener('input',()=>{
const url=conferenceURL(place.value)
if(url){selected=url.includes('meet.google.com')?'meet':'zoom';format.value='Онлайн';place.value=url}
draw()
})
root.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{
const next=b.dataset.v
if(format.value==='Офлайн'){format.value='Онлайн';format.dispatchEvent(new Event('change'))}
if(conferenceURL(place.value)&&!conferenceURL(place.value,next)){
if(!confirm('Заменить текущую ссылку в карточке? Сама встреча останется в сервисе.'))return
place.value='';online=''
}
selected=next;draw();input.focus()
})
function apply(){
const url=conferenceURL(input.value,selected)
if(!url){status.textContent=selected==='zoom'?'Введите ID Zoom из 9–11 цифр или ссылку участника.':'Введите код Meet из 10 букв или ссылку meet.google.com.';return}
online=place.value=url
input.setCustomValidity('');input.value=url;refresh()
if(selected==='zoom'&&!url.includes('pwd='))status.textContent='Ссылка добавлена. Если требуется код доступа, передайте его отдельно.'
}
q('[data-build]').onclick=apply
input.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();apply()}}
input.oninput=ev=>{input.setCustomValidity(input.value.trim()?'Нажмите «Сформировать ссылку» или очистите поле.':'');copy.disabled=true;status.textContent='Нажмите «Сформировать ссылку».';if(conferenceURL(input.value,selected)&&input.value.includes('https://')&&ev.inputType==='insertFromPaste')apply()}
copy.onclick=async()=>{try{await navigator.clipboard.writeText(conferenceURL(place.value,selected));status.textContent='Ссылка скопирована.'}catch{place.select();status.textContent='Ссылка выделена. Скопируйте её вручную.'}}
draw()
}
