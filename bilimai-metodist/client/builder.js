const orderStudio=(()=>{
const dialog=document.createElement('dialog')
dialog.id='writer';dialog.setAttribute('aria-label','Конструктор документов');document.body.append(dialog)
const presets={
'Пресс-релиз':['Заголовок публикации','Что произошло и кто участвовал','Итоги и контакты для СМИ'],
'Отчёт':['Участники и организации','Итоги мероприятия','Рекомендации и дальнейшие действия'],
'Приказ':['Основание','Поручения (по одному на строку)','Контроль исполнения'],
'Письмо-приглашение':['Адресат','Текст приглашения','Срок и способ подачи заявки'],
'Программа':['Цель','Программа по времени','Ведущие'],
'Положение':['Цель и задачи','Условия и порядок участия','Критерии и подведение итогов'],
'Состав жюри':['Председатель','Члены жюри','Секретарь'],
'Концепция':['Цель','Основные направления','Ожидаемые результаты'],
'Справка':['Участники','Ход мероприятия','Выводы и рекомендации'],
'Протокол':['Председатель и секретарь','Повестка и выступления','Принятые решения'],
'Фото- и видеоотчёт':['Автор','Описание материалов','Ссылки на материалы'],
'Сертификат':['ФИО участника','Подтверждение участия','Организация участника'],
'Лист оценивания':['Участник или команда','Критерии и баллы','Итоговая оценка'],
'Диплом':['ФИО награждаемого','Место и номинация','Основание награждения'],
'Материалы для публикации сборника':['Автор и организация','Название и аннотация','Ссылка на рукопись']}
const mainKinds=['Сертификат','Справка','Протокол','Отчёт','Пресс-релиз','Положение']
const kinds=[...mainKinds,...Object.keys(presets).filter(k=>!mainKinds.includes(k))]
const key=()=>scopeKey('bilim-template-v1'),read=()=>{
 const db=JSON.parse(localStorage.getItem(key())||'{}')
 if(typeof findAI!=='undefined'&&findAI(4)?.type==='Семинар'&&findAI(4)?.title==='Современные подходы к оцениванию'){
  for(const k of ['Приказ','Письмо-приглашение','Программа','Справка','Протокол','Фото- и видеоотчёт','Сертификат']){
   const d=db['2-4-'+k]
   if(d&&!db['0-4-'+k])db['0-4-'+k]={...d,group:0,values:{...d.values,type:'Семинар'}}
  }
 }
 return db
}
let docGroup,ev,kind,values,stored=true
const q=s=>dialog.querySelector(s)
const docKey=()=>docGroup+'-'+ev+'-'+kind
function display(k){return uploads.get(k)?.name||k}
function shelf(){
const shelf=document.getElementById('docShelf');if(!shelf)return
const docs=Object.values(read()).filter(d=>aiPage===1||d.group===groupIndex)
shelf.innerHTML=docs.length?'<h2>Мои документы</h2>'+docs.map(d=>`<button><span>${esc(display(d.kind))} · ${esc(d.values.title)}</span>${icon(8)}</button>`).join(''):''
shelf.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>open(docs[i].ev,docs[i].kind,docs[i].group))}
function open(id,k='Приказ',g){
ev=id??aiList().find(x=>route(x)===groupIndex)?.id??0;docGroup=g??(aiPage===1?(route(findAI(ev)||{})??0):groupIndex);kind=k;loadDoc();dialog.showModal()}
const pack=document.createElement('dialog')
pack.id='docPack'
pack.setAttribute('aria-label','Генератор документов')
document.body.append(pack)
const pk=s=>pack.querySelector(s)
let packetEvent,packetGroup,packetReport
function actions(id,group){
 const args=(id??'null')+','+(group??'null')
 return '<div class="flex wrap packetButtons">'+button(icon(13)+'Генератор документов','orderStudio.packet('+args+',false)','attendBtn')+button('↓ Скачать пакет документов','orderStudio.packet('+args+',true)','primary')+'</div>'
}
function initial(e,kind,docGroup){
 const v={org:'',num:'',date:new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Almaty'}),city:'',title:e.title||'',type:e.type||tracks[docGroup][0][0],day:e.date||'',time:e.time||'',place:e.place||'',owner:e.owner||'',a:kind==='Приказ'?'В соответствии с годовым планом работы на 2026/2027 учебный год':'',b:kind==='Приказ'?'Подготовить программу и уведомить участников.\nОрганизовать регистрацию участников.\nПо итогам мероприятия подготовить отчёт.':kind==='Письмо-приглашение'?'Приглашаем вас принять участие в мероприятии.':kind==='Программа'?e.description||'':'',c:kind==='Приказ'?'Оставляю за собой.':'',post:'Руководитель',person:''}
 const r=e.report||{},participants=[r.count!==undefined&&r.count!==''?'Участников — '+r.count:'',r.schools!==undefined&&r.schools!==''?'Организаций — '+r.schools:''].filter(Boolean).join('. ')
 const summary=r.result||'',next=r.next||'',description=e.description||''
 const drafts={
 'Отчёт':[participants,summary,next],
 'Справка':[participants,[description,summary].filter(Boolean).join('\n'),next],
 'Пресс-релиз':[e.title,[description,participants].filter(Boolean).join('\n'),summary],
 'Протокол':['',[e.title,description].filter(Boolean).join('\n'),''],
 'Фото- и видеоотчёт':['',summary,''],
 'Программа':['',description,''],
 'Концепция':['',description,''],
 'Письмо-приглашение':['',e.title?'Приглашаем вас принять участие в мероприятии «'+e.title+'». '+description:v.b,''],
 'Сертификат':['',e.title?'За участие в мероприятии «'+e.title+'».':'','']
 }
 if(e.type==='Семинар'&&e.title==='Современные подходы к оцениванию'){
  drafts['Программа']=['Отработать формулировку критериев оценивания и обратной связи для ученика.',description||[e.time+' · Открытие семинара','Разбор примеров формативного оценивания','Практикум по разработке критериев и дескрипторов','Обсуждение рекомендаций и подведение итогов'].join('\n'),'']
  drafts['Протокол']=['',[e.title,description,summary].filter(Boolean).join('\n'),next?'Предлагается: '+next:'']
  drafts['Письмо-приглашение']=['','Приглашаем вас на семинар «'+e.title+'». Участники разберут примеры формативного оценивания и подготовят критерии для учебного задания.','']
  drafts['Сертификат']=['','За участие в семинаре «'+e.title+'».','']
 }
 if(drafts[kind])[v.a,v.b,v.c]=drafts[kind].map(x=>x||'')
 return v
}
const seminarKey=e=>scopeKey('seminar-first-'+e.id)
function seminarRows(e){
 const db=read(),k=localStorage.getItem(seminarKey(e))==='Письмо-приглашение'?'Письмо-приглашение':'Приказ'
 return [k,'Программа','Справка','Протокол','Фото- и видеоотчёт','Сертификат'].map((kind,i)=>{
  const d=db['0-'+e.id+'-'+kind]
  return {k:kind,label:kind,section:i<2?0:1,d,v:d?.values||initial(e,kind,0)}
 })
}
function seminarPicker(first){
 return `<select data-first aria-label="Документ до мероприятия"><option ${first==='Приказ'?'selected':''}>Приказ</option><option ${first==='Письмо-приглашение'?'selected':''}>Письмо-приглашение</option></select>`
}
function seminarCards(rows){
 const titles=['Приказ или письмо-приглашение','Программа','Справка','Протокол','Фото- и видеоотчёт','Сертификаты']
 const hints=['Выберите документ для подготовки семинара','Цель, расписание и ведущие','Выводы и рекомендации','Решения и поручения','Описание и ссылки на материалы','Генератор PDF по списку участников']
 const tones=[['#ecf0ff','#335dcc'],['#e1f6fc','#067699'],['#fff6dc','#966800'],['#f1ebff','#7746bd'],['#e0f7ef','#098160'],['#e9eeff','#354ed4']]
 const tile=(r,i)=>`<div class="box semTile"><button type=button class=kindTile data-doc="${i}"><span class=ico style="background:${tones[i][0]};color:${tones[i][1]}">${icon([13,2,13,1,5,12][i])}</span><strong>${titles[i]}</strong><span class=semHint>${hints[i]}</span><small>${i===5?'Открыть генератор':r.d?'Черновик сохранён':i===0?'Открыть · '+r.k:'Открыть шаблон'}</small></button>${i===0?seminarPicker(r.k):''}${fileButton(i,r.k)}${readyButton(i)}</div>`
 return ['До мероприятия','По итогам'].map((title,n)=>`<div class=semGroup><h2>${title}</h2><div class=semTiles>${rows.map((r,i)=>r.section===n?tile(r,i):'').join('')}</div></div>`).join('')
}
function packetRows(e,g){
 if(e.type==='Семинар')return seminarRows(e)
 const before=[['Приказ','Письмо-приглашение','Программа'],['Приказ','Положение','Состав жюри'],['Письмо-приглашение','Концепция','Программа']][g]
 const after=['Справка','Протокол','Отчёт','Пресс-релиз','Фото- и видеоотчёт','Сертификат']
 if(g===1)after.push('Лист оценивания','Диплом')
 if(g===2)after.push('Диплом','Материалы для публикации сборника')
 const db=read(),saved=Object.values(db).filter(d=>d.ev===e.id&&d.group===g)
 const rows=[...before,...after].map(k=>({k,section:before.includes(k)?0:1,d:db[g+'-'+e.id+'-'+k]}))
 for(const d of saved)if(!rows.some(row=>row.d===d))rows.push({k:d.kind,section:2,d})
 return rows.map(row=>({...row,v:row.d?.values||initial(e,row.k,g),label:display(row.k)+(row.d?.variant&&row.d.variant!=='blank'?' · '+row.d.variant:'')}))
}
function packet(id,group,download){
 const fixed=id!=null
 const list=aiList().filter(e=>fixed?e.id===id:group==null||route(e)===group)
 packetReport=fixed&&dlg.open&&dlg.querySelector('form [name=result]')?Object.fromEntries(new FormData(dlg.querySelector('form'))):null
 const chosen=group==null&&!fixed?+document.getElementById('docSelect')?.value:0
 pack.innerHTML=`<div class=between><h2>${download?'Скачать пакет документов':'Генератор документов'}</h2>${button('Закрыть',"this.closest('dialog').close()" )}</div>
 <label>Мероприятие из годового плана<select id=packEvent ${fixed||!list.length?'disabled':''}>${list.map(e=>`<option value="${e.id}" ${e.id===chosen?'selected':''}>${esc(e.title)} · ${short(e.date)}</option>`).join('')||'<option>Нет мероприятий этой группы</option>'}</select></label>
 <div id=packList></div>`
 if(!list.length){
 pk('#packList').innerHTML='<p>Сначала добавьте мероприятие этой группы в годовой план.</p>'+button('Открыть годовой план',"this.closest('dialog').close();location.hash=cabinetPath('ai-plan')",'primary')
 }else{
 pk('#packEvent').onchange=()=>{
 const e=findAI(+pk('#packEvent').value)
 packetEvent=packetReport?{...e,report:packetReport}:e
 packetGroup=group??route(e)??0
 renderPack()
 }
 pk('#packEvent').onchange()
 }
 pack.showModal();pack.scrollTop=0
}
function renderPack(){
 const e=packetEvent,g=packetGroup,rows=packetRows(e,g)
 const list=pk('#packList')
 list.innerHTML=`<small>${esc(e.type)} · ${esc(e.place)} · ${packetReport?'Используются текущие поля отчёта. Сам отчёт сохраните отдельно.':'Документы заполняются из карточки мероприятия и сохранённого отчёта.'} Сохранённые черновики имеют приоритет. Проверьте незаполненные поля до подписания.</small>
 ${e.type==='Семинар'?'<label>Приказ или письмо-приглашение'+seminarPicker(rows[0].k)+'</label>':''}
 <div class="flex wrap"><button type=button id=packToggle>Выбрать все</button><strong id=packCount></strong></div>
 ${['До мероприятия','По итогам','Дополнительные черновики'].map((title,n)=>rows.some(x=>x.section===n)?'<h3>'+title+'</h3>'+rows.map(({section,k,d,label},i)=>section===n?`<div class=packRow><label><input type=checkbox value="${i}" ${e.type==='Семинар'||d||!['Сертификат','Диплом','Материалы для публикации сборника','Фото- и видеоотчёт'].includes(k)&&!(g===0&&k==='Письмо-приглашение')?'checked':''}><span>${esc(label)}<small>${d?'Сохранённый черновик':k==='Сертификат'||k==='Диплом'?'Шаблон Word без персонализации':'Заполнить по данным мероприятия'}</small></span></label><button type=button data-edit="${i}">Редактировать</button></div>`:'').join(''):'').join('')}
 <label>Приложить готовые файлы к ZIP<input type=file multiple id=packFiles></label><small>Добавьте список участников, именные сертификаты PDF, фотографии или другие материалы. До 50 МБ суммарно.</small>
 <div class="flex wrap"><button type=button id=packCert>Сертификаты PDF</button><button type=button id=packMake>Сгенерировать</button><button type=button class=primary id=packZip>Скачать пакет документов</button></div><div role=status id=packMsg></div>`
 const first=list.querySelector('[data-first]')
 if(first)first.onchange=()=>{
  localStorage.setItem(seminarKey(e),first.value)
  rows[0]=seminarRows(e)[0]
  const label=list.querySelector('.packRow label span')
  label.firstChild.textContent=first.value
  label.querySelector('small').textContent=rows[0].d?'Сохранённый черновик':'Заполнить по данным мероприятия'
  const picker=app.querySelector('.semGroup [data-first]');if(picker&&location.hash.endsWith('-documents-'+e.id)){picker.value=first.value;picker.onchange()}
 }
 const checks=[...list.querySelectorAll('input[type=checkbox]')],selected=()=>checks.filter(x=>x.checked).map(x=>rows[+x.value])
 const msg=t=>pk('#packMsg').textContent=t
 function update(){
 const n=selected().length
 pk('#packCount').textContent='Выбрано · '+n+' из '+rows.length
 pk('#packToggle').textContent=n===rows.length?'Снять выделение':'Выбрать все'
 pk('#packMake').disabled=pk('#packZip').disabled=!n
 }
 function refresh(){
 const fresh=packetRows(e,g)
 rows.forEach((row,i)=>{
 const d=fresh.find(x=>x.k===row.k&&x.label===row.label)?.d
 if(d){row.d=d;row.v=d.values;checks[i].parentNode.querySelector('small').textContent='Сохранённый черновик'}
 })
 }
 checks.forEach(x=>x.onchange=update)
 pk('#packToggle').onclick=()=>{const flag=selected().length!==rows.length;checks.forEach(x=>x.checked=flag);update()}
 list.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{
 const i=+b.dataset.edit,row=rows[i]
 checks[i].checked=true;update()
 dialog.addEventListener('close',refresh,{once:true})
 open(e.id,row.k,g,row.d?.variant||'blank')
 })
 pk('#packCert').onclick=()=>certificates.open(e.id)
 pk('#packMake').onclick=()=>{
 try{
 const db=read();let n=0
 for(const {d,k,v} of selected())if(!d){db[g+'-'+e.id+'-'+k]={group:g,ev:e.id,kind:k,values:v,variant:k==='Положение'?'blank':undefined};n++}
 localStorage.setItem(key(),JSON.stringify(db));refresh();shelf()
 msg('Создано черновиков — '+n+'. Ранее сохранённые документы оставлены без изменений.')
 }catch{msg('Не удалось сохранить черновики. Проверьте свободное место в браузере.')}
 }
 pk('#packZip').onclick=async()=>{
 const files=Array.from(pk('#packFiles').files)
 if(files.reduce((n,f)=>n+f.size,0)>50*1024*1024)return msg('Суммарный размер приложений превышает 50 МБ.')
 pack.inert=true;msg('Подготовка архива…')
 try{
 const zip=await archive(selected(),files)
 const a=document.createElement('a')
 a.download='Документы — '+safe(e.title)+'.zip';a.href=URL.createObjectURL(zip);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 msg('ZIP подготовлен. Документов — '+selected().length+', приложений — '+files.length+'.')
 }catch{msg('Не удалось собрать архив. Проверьте документы и приложения.')}
 finally{pack.inert=false}
 }
 update()
}
const safe=t=>t.replace(/[\\/:*?"<>|]/g,'-').slice(0,145)
async function archive(rows,files){
 const zip=new WordZip()
 let n=0
 for(const {k,v,d,label,section} of rows){
 const lines=parts(v,k,d?.variant||'blank')
 const doc=wordBlob(lines)
 zip.file(['01 До мероприятия','02 По итогам','03 Черновики'][section]+'/'+String(++n).padStart(2,'0')+' '+safe(label)+'.docx',new Uint8Array(await doc.arrayBuffer()))
 }
 for(const f of files)zip.file('04 Приложения/'+(++n)+' '+safe(f.name),new Uint8Array(await f.arrayBuffer()))
 return zip.generateAsync({mimeType:'application/zip'})
}

document.head.insertAdjacentHTML('beforeend',`<style>
#docPack{width:760px;max-width:96vw;max-height:92dvh;padding:24px;color:#192942}
#docPack>label,#docPack #packList{display:grid;gap:12px;margin-top:16px}
#docPack select,#docPack input[type=file]{width:100%;min-width:0}
#docPack h3{font-size:16px;margin:10px 0 0;color:#2446a3}
#docPack small{display:block;font-weight:400;margin:3px 0;line-height:1.45;color:#596980}
#docPack .packRow,#docPack .packRow label{display:flex;align-items:center;gap:12px}
#docPack .packRow{justify-content:space-between;border-bottom:1px solid #e6eaf2;padding-bottom:10px}
#docPack .packRow label{cursor:pointer;font-weight:600;overflow-wrap:anywhere}
#docPack .packRow input{width:18px;height:18px;flex:none;accent-color:#345aec}
#docPack button{padding:10px 12px}
#docPack #packMsg{color:#2446a3}
.packetButtons{margin:15px 0}
@media(max-width:570px){#docPack .packRow{align-items:start;flex-direction:column}#docPack{padding:15px}.packetButtons button{width:100%;justify-content:center}}
</style>`)
function loadDoc(){
let e=findAI(ev)||{},saved=read()[docKey()],tpl=uploads.get(kind)
values=saved?.values||initial(pack.open&&packetEvent?.id===ev?packetEvent:e,kind,docGroup)
if(tpl&&!saved)values.body=tpl.text
stored=true
const field=(name,label,type='text')=>`<label>${label}${type==='area'?`<textarea rows=4 name="${name}">${esc(values[name])}</textarea>`:`<input type="${type}" name="${name}" value="${esc(values[name])}">`}</label>`
const pair=(a,b)=>'<div class=pairDoc>'+a+b+'</div>'
dialog.innerHTML=`<div class=barDoc><h2>Конструктор документов</h2><button aria-label="Закрыть конструктор" class=plain>${icon(10)}</button></div>
<div class=docColumns><form><label>Тип документа<select id=templateKind>${opts(kinds,kind)}${uploads.read().map(t=>`<option value="${esc(t.id)}" ${kind===t.id?'selected':''}>${esc(t.name)} · ${esc(t.type)}</option>`).join('')}</select></label>
<label>Мероприятие из годового плана<select id=templateEvent><option value=0>Заполнить вручную</option>${aiList().map(x=>`<option value="${x.id}" ${ev===x.id?'selected':''}>${esc(x.title)} · ${short(x.date)}</option>`).join('')}</select></label>
${kind==='Положение'||tpl?.type==='Положение'?'<div><button type=button class=attendBtn id=regUpload>Загрузить положение</button><small>DOCX, текстовый PDF или TXT · до 20 МБ</small></div>':''}
${field('org','Наименование организации')}${pair(field('date','Дата документа','date'),field('num','Номер документа'))}
${field('city','Населённый пункт')}${field('type','Вид мероприятия')}${field('title','Название мероприятия')}${pair(field('day','Дата проведения','date'),field('time','Время','time'))}${field('place','Место или ссылка')}${field('owner','Ответственный')}
${tpl?field('body','Текст шаблона','area'):presets[kind].map((v,i)=>field('abc'[i],v,i===1?'area':'text')).join('')}
${pair(field('post','Должность'),field('person','ФИО подписанта'))}</form>
<div class=previewDoc><div class=eyebrowDoc>Предпросмотр · Учебный шаблон</div><article></article></div></div>
<div class="barDoc bottomDoc"><span role=status>${saved?'Сохранено в этом браузере':'Новый документ'}</span><div class="flex wrap"><button id=printDoc>Печать</button><button id=wordDoc title="Word (.docx)">Скачать документ</button><button class=primary id=saveDoc>Сохранить черновик</button></div></div>`
if(q('#regUpload'))q('#regUpload').onclick=()=>{if(!stored)saveDoc();uploads.upload(kinds,'Положение')}
q('form').onsubmit=e=>e.preventDefault()
q('form').oninput=e=>{if(!e.target.name)return;values[e.target.name]=e.target.value;stored=false;q('[role=status]').textContent='Есть изменения';preview()}
q('#templateKind').onchange=e=>{if(!stored)saveDoc();kind=e.target.value;loadDoc()}
q('#templateEvent').onchange=e=>{if(!stored)saveDoc();ev=+e.target.value;if(aiPage===1||pack.open)docGroup=route(findAI(ev)||{})??0;loadDoc()}
q('#saveDoc').onclick=saveDoc;q('#wordDoc').onclick=word;q('#printDoc').onclick=()=>window.print()
q('.plain').onclick=()=>dialog.close();dialog.scrollTop=0;preview()}
dialog.onclose=()=>{if(!stored)saveDoc()}
function saveDoc(){
let db=read();db[docKey()]={ev,kind,group:docGroup,values};localStorage.setItem(key(),JSON.stringify(db));stored=true;shelf();q('[role=status]').textContent='Сохранено в этом браузере'}
function parts(data=values,type=kind,lang='blank'){return renderParts(data,type,lang)}
function renderParts(values,kind,variant){
if(values.body!==undefined)return uploads.merge(values.body,values).split('\n').map(t=>[t])

let v=values,f=k=>v[k]?.trim()||'________',dt=k=>v[k]?v[k].split('-').reverse().join('.'):'__.__.____'
let t=[[f('org'),1],[kind.toUpperCase(),1],[dt('date')+'     № '+f('num')+'      '+f('city')]]
let event=f('type')+' «'+f('title')+'»',when=dt('day')+' в '+f('time')+', '+f('place')
if(kind==='Пресс-релиз')return [[f('a'),1],[dt('date')+' · '+f('city')],[event+' · '+when],[f('b')],[f('c')],[f('org')]]
if(kind==='Приказ'){
t.push(['О проведении мероприятия «'+f('title')+'»',1],[f('a')],['ПРИКАЗЫВАЮ:',2],['1. Провести мероприятие «'+f('title')+'» ('+f('type')+') '+when+'.'],['2. Назначить ответственным за проведение мероприятия: '+f('owner')+'.'])
let items=f('b').split('\n').filter(x=>x.trim());items.forEach((s,i)=>t.push([(i+3)+'. '+s]));t.push([(items.length+3)+'. Контроль исполнения приказа: '+f('c')])
}else{t.push([event,1],[when],['Ответственный: '+f('owner')]);presets[kind].forEach((label,i)=>t.push([label,2],[f('abc'[i])]))}
t.push([f('post')+'     ____________     '+f('person')]);return t}
function preview(){q('article').innerHTML=parts().map(([s,b])=>`<p style="text-align:${b===1?'center':'left'};font-weight:${b?'bold':'normal'}">${esc(s)}</p>`).join('')}
function wordBlob(lines){
const zip=new WordZip()
zip.file('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>')
zip.file('_rels/.rels','<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>')
let body=lines.map(([s,b])=>`<w:p><w:pPr><w:spacing w:after="140"/><w:jc w:val="${b===1?'center':'left'}"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/>${b?'<w:b/>':''}<w:sz w:val="26"/></w:rPr><w:t xml:space="preserve">${esc(s).replaceAll('\n','</w:t><w:br/><w:t xml:space="preserve">')}</w:t></w:r></w:p>`).join('')
zip.file('word/document.xml','<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+body+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:bottom="1134" w:left="1417" w:right="850"/></w:sectPr></w:body></w:document>')
return zip.generateAsync({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})}
function word(){
let a=document.createElement('a');a.download=display(kind)+' '+values.date+'.docx';a.href=URL.createObjectURL(wordBlob(parts()));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
function singleFile(kind,data,variant='blank'){
 const link=document.createElement('a')
 link.download=safe(kind+' — '+(data.title||data.day||'Мероприятие'))+'.docx'
 link.href=URL.createObjectURL(wordBlob(parts(data,kind,variant)))
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
function fileButton(i,k){
 return `<button type=button class=oneFile data-file="${i}" aria-label="Скачать документ · ${esc(k)} · DOCX"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>${k==='Сертификат'?'Скачать шаблон DOCX':'Скачать документ'}</button>`
}
function attachVoice(root,el,generate){
 const mic=el('kitMic'),send=el('kitSend'),note=el('kitNotes'),message=el('voiceMsg')
 const Speech=window.SpeechRecognition||window.webkitSpeechRecognition
 let current
 send.onclick=()=>{if(!current&&!generate.disabled)generate.click()}
 mic.onclick=()=>{
  if(current){current.stop();return}
  if(!Speech){message.textContent='Голосовой ввод недоступен в этом браузере. Используйте диктовку клавиатуры или введите текст.';note.focus();return}
  if(note.value.length>=note.maxLength){message.textContent='Сократите текст перед диктовкой.';return}
  const original=note.value.trimEnd()
  let recognition,watch,limit,error='',spoken=''
  function finish(){
   if(!recognition||current!==recognition)return
   current=null;watch?.disconnect();clearTimeout(limit)
   window.removeEventListener('pagehide',leave)
   note.readOnly=generate.disabled=send.disabled=false
   mic.setAttribute('aria-pressed','false');mic.title='Голосовое сообщение';mic.setAttribute('aria-label',mic.title)
   message.textContent=error||(spoken?'Проверьте текст и нажмите стрелку для генерации.':'Речь не распознана. Попробуйте ещё раз.')
  }
  function leave(){finish();recognition.abort()}
  try{
   recognition=new Speech();current=recognition
   recognition.lang='ru-RU';recognition.interimResults=true;recognition.continuous=true
   recognition.onresult=event=>{
    if(current!==recognition)return
    spoken=Array.from(event.results,r=>r[0].transcript.trim()).filter(Boolean).join(' ')
    const text=[original,spoken].filter(Boolean).join('\n')
    note.value=text.slice(0,note.maxLength);note.scrollTop=note.scrollHeight
    if(text.length>note.maxLength){error='Достигнут предел в 5000 символов. Проверьте конец текста.';recognition.stop()}
   }
   recognition.onerror=ev=>{
    error=({'not-allowed':'Разрешите доступ к микрофону в настройках браузера.','audio-capture':'Микрофон недоступен.','no-speech':'Речь не распознана. Повторите диктовку.',network:'Служба распознавания речи недоступна. Проверьте подключение.'})[ev.error]||'Не удалось распознать речь. Повторите диктовку или введите текст.'
    finish()
   }
   recognition.onend=finish
   watch=new MutationObserver(()=>{if(!root.isConnected)leave()})
   watch.observe(document.body,{childList:true,subtree:true})
   window.addEventListener('pagehide',leave)
   note.readOnly=generate.disabled=send.disabled=true
   mic.title='Остановить запись';mic.setAttribute('aria-label',mic.title);mic.setAttribute('aria-pressed','true')
   message.textContent='Слушаю… Нажмите микрофон ещё раз, чтобы остановить запись.'
   limit=setTimeout(()=>recognition.stop(),120000)
   recognition.start()
  }catch{error='Не удалось включить микрофон. Проверьте разрешения браузера.';finish();message.textContent=error}
 }
}
function readyKey(id,k,variant){
 return scopeKey('bilim-ready-'+id+'-'+k+(variant&&variant!=='blank'?'-'+variant:''))
}
function setReady(id,k,variant,flag){
 const key=readyKey(id,k,variant)
 if(flag)localStorage.setItem(key,'1')
 else localStorage.removeItem(key)
 document.dispatchEvent(new CustomEvent('bilim-ready',{detail:id}))
}
function readyButton(i){
 return `<button class=readyFlag data-ready="${i}" type=button aria-pressed=false>Не готово</button>`
}
let refreshReady
document.addEventListener('bilim-ready',ev=>refreshReady?.(ev.detail))
function setupReady(e,rows){
 const buttons=app.querySelectorAll('[data-ready]'),summary=app.querySelector('#readySummary')
 refreshReady=id=>{
  if(id!==e.id||!summary.isConnected)return
  let count=0
  buttons.forEach(b=>{
   const r=rows[+b.dataset.ready],ready=localStorage.getItem(readyKey(id,r.k,r.d?.variant))==='1'
   if(ready)count++
   b.closest('.semTile,.kitRow').classList.toggle('needsDoc',!ready)
   b.setAttribute('aria-pressed',String(ready))
   b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+(ready?'M4 12l5 5L20 6':'M3 12h18')+'"/></svg>'
   b.title=ready?'Снять отметку о готовности':'Документ не готов. Нажмите, когда он будет готов.'
   b.setAttribute('aria-label',r.label+' · '+(ready?'Снять отметку о готовности':'Отметить готовым'))
   b.onclick=()=>{try{setReady(id,r.k,r.d?.variant,!ready)}catch{alert('Не удалось сохранить отметку в браузере.')}}
  })
  summary.textContent='Готово документов — '+count+' из '+rows.length+(count<rows.length?'. Красный минус — документ не готов. Нажмите на значок, чтобы изменить статус.':'')
 }
 refreshReady(e.id)
}
function eventDocs(e){
 const g=route(e)??0,rows=packetRows(e,g),after=rows.filter(r=>r.section===1)
 const done=planTools.status(e)==='Проведено'||!!e.report
 const group=(n,t)=>`<div class="box kitGroup"><h2>${t}</h2>${rows.map((r,i)=>r.section!==n?'':`<div class=kitRow><button type=button data-doc="${i}"><span>${esc(r.label)}<small>${r.d?'Черновик сохранён':'Открыть шаблон'}</small></span>${icon(8)}</button>${fileButton(i,r.k)}${readyButton(i)}</div>`).join('')}</div>`
 app.innerHTML=`<div class="flow docCatalog"><div class="between wrap"><h1>Конструктор документов</h1>${button('← К карточке мероприятия','editAI('+e.id+')','plain link')}</div>
 <div class="box kitHead"><h2>${esc(e.title)}</h2><small>${esc(e.type)} · ${esc(when(e))} · ${esc(planTools.status(e))}</small>
 <div class="flex wrap">${e.type==='Семинар'?button(icon(13)+'Генератор документов','orderStudio.packet('+e.id+',null,false)','attendBtn'):''}${button('Скачать пакет документов','orderStudio.packet('+e.id+',null,true)','primary')}${button('Сертификаты PDF','certificates.open('+e.id+')')}${button('Все шаблоны','moveAI(1)')}${done?button('ИИ-помощник',"document.getElementById('kitAI').scrollIntoView()",'attendBtn'):''}</div>
 <small id=readySummary role=status></small>
 ${route(e)==null?'<small>Для этого типа использован базовый комплект семинара.</small>':''}</div>
 ${e.type==='Семинар'?seminarCards(rows):`<div class=kitGrid>${group(0,'До мероприятия')}${group(1,'По итогам мероприятия')}</div>`}
 ${rows.some(r=>r.section===2)?group(2,'Дополнительные черновики'):''}
 <div class="box kitAI" id=kitAI><h2>ИИ-помощник · Итоговые документы</h2>
 ${done?`<p>Проверьте сведения из карточки и отчёта. Добавьте решения, рекомендации или другие факты для выбранного документа.</p>
 <label>Документ<select id=kitKind>${after.map((r,i)=>'<option value="'+i+'">'+esc(r.label)+'</option>').join('')}</select></label>
 <div><label for=kitNotes>Факты и итоги</label><div class=kitComposer><textarea rows=4 maxlength=5000 id=kitNotes placeholder="Какие вопросы обсудили, что решили и кому поручили следующий шаг?">${esc(e.report?.result||'')}</textarea><div class=voiceTools>
 <button type=button id=kitMic aria-pressed=false aria-label="Голосовое сообщение" title="Голосовое сообщение"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4m-3 0h6"/></svg></button>
 <button type=button id=kitSend aria-label="Отправить ИИ-помощнику и создать черновик" title="Отправить ИИ-помощнику и создать черновик"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V4m-7 7 7-7 7 7"/></svg></button>
 </div></div><small id=voiceMsg role=status>Голосовой ввод на русском языке. Браузер может передавать звук своей службе распознавания.</small>
</div>
 <div class="flex wrap"><button type=button id=kitGenerate class=primary>Сгенерировать черновик</button><small id=kitMode>Проверяем доступность локальной модели…</small></div>
 <div role=status id=kitStatus></div><div id=kitOutput hidden></div>`:'<p>Помощник станет доступен, когда вы отметите мероприятие как проведённое или сохраните отчёт.</p>'}</div></div>`
 if(e.type==='Семинар'){
  const first=app.querySelector('[data-first]')
  first.onchange=()=>{
   localStorage.setItem(seminarKey(e),first.value)
   rows[0]=seminarRows(e)[0]
   refreshReady(e.id)
   app.querySelector('[data-doc="0"] small').textContent=rows[0].d?'Черновик сохранён':'Открыть · '+rows[0].k
  }
 }
 setupReady(e,rows)
 const root=app.querySelector('#kitAI')
 const el=id=>root.querySelector('#'+id)
 app.querySelectorAll('[data-doc]').forEach(b=>b.onclick=()=>{
  const r=rows[+b.dataset.doc]
  if(e.type==='Семинар'&&r.k==='Сертификат')return certificates.open(e.id)
  open(e.id,r.k,g,r.d?.variant||'blank')
  dialog.addEventListener('close',()=>{if(b.isConnected&&packetRows(e,g).some(v=>v.label===r.label&&v.d))b.querySelector('small').textContent='Черновик сохранён'},{once:true})
 })
 app.querySelectorAll('[data-file]').forEach(b=>b.onclick=()=>{
  const row=rows[+b.dataset.file]
  const latest=packetRows(e,g).find(v=>v.k===row.k&&v.label===row.label)||row
  singleFile(latest.k,latest.v,latest.d?.variant||'blank')
 })
 if(!done)return
 const config={expectedInputs:[{type:'text',languages:['ru']}],expectedOutputs:[{type:'text',languages:['ru']}]}
 const available=(async()=>{try{return !!window.LanguageModel&&await LanguageModel.availability(config)==='available'}catch{return false}})()
 available.then(ok=>el('kitMode').textContent=ok?'Локальная ИИ-модель браузера':'Локальная модель недоступна. Черновик будет составлен по шаблону.')
 const output=el('kitOutput'),status=el('kitStatus'),generate=el('kitGenerate')
 attachVoice(root,el,generate)
 el('kitKind').onchange=()=>{output.hidden=true;status.textContent=''}
 generate.onclick=async()=>{
  const row=after[+el('kitKind').value],k=row.k,notes=el('kitNotes').value.trim()
  const source={...e,report:{...e.report,result:notes}}
  const v=initial(source,k,g),fields=presets[k]
  let draft=[v.a,v.b,v.c]
  if(k==='Протокол'||k==='Материалы для публикации сборника')draft[1]=[draft[1],notes].filter(Boolean).join('\n')
  if(k==='Лист оценивания')draft[1]='[Критерий] — [баллы]'

  let session,used=false
  el('kitMic').disabled=el('kitSend').disabled=generate.disabled=el('kitKind').disabled=el('kitNotes').disabled=true
  output.hidden=true;status.textContent='Готовим черновик…'
  try{
   if(await available){
    session=await LanguageModel.create(config)
    const facts={title:e.title,type:e.type,date:e.date,place:e.place,description:e.description,count:e.report?.count,schools:e.report?.schools,next:e.report?.next,notes}
    const response=await session.prompt('Составь на русском языке черновик документа «'+k+'». Верни только JSON-массив из трёх строк для полей '+JSON.stringify(fields)+'. Используй только факты из данных. Не придумывай имена, решения, баллы, ссылки или цифры. При отсутствии сведений оставь поле пустым. Данные: '+JSON.stringify(facts))
    const result=JSON.parse(response.trim().replace(/^\x60{3}(?:json)?|\x60{3}$/gi,''))
    if(Array.isArray(result)&&result.length===3&&result.every(t=>typeof t==='string')){draft=result;used=true}
   }
  }catch{}finally{session?.destroy?.();el('kitMic').disabled=el('kitSend').disabled=generate.disabled=el('kitKind').disabled=el('kitNotes').disabled=false}
  if(!root.isConnected)return
  const saved=read()[g+'-'+e.id+'-'+k]
  status.textContent=(used?'Черновик ИИ. ':'Черновик по шаблону. ')+'Проверьте текст и заполните пропуски.'+(saved?' Уже есть сохранённая версия.':'')
  output.innerHTML=fields.map((label,j)=>'<label>'+esc(label)+'<textarea rows=3 placeholder="Заполните вручную">'+esc(draft[j]||'')+'</textarea></label>').join('')+'<div class="flex wrap"><button type=button class=primary>Открыть в конструкторе</button><button type=button id=kitDownload>Скачать документ</button></div>'
  output.hidden=false
  el('kitDownload').onclick=()=>{
   const values={...v,...read()[g+'-'+e.id+'-'+k]?.values}
   delete values.body
   output.querySelectorAll('textarea').forEach((t,j)=>values['abc'[j]]=t.value)
   singleFile(k,values)
  }
  output.querySelector('button').onclick=()=>{
   const previous=read()[g+'-'+e.id+'-'+k]
   if(previous&&!confirm('Заменить три текстовых поля сохранённого черновика? Реквизиты останутся без изменений.'))return
   open(e.id,k,g,'blank')
   output.querySelectorAll('textarea').forEach((t,j)=>{
    const field=q('form').elements['abc'[j]]
    if(t.value.trim()){field.value=t.value;field.dispatchEvent(new Event('input',{bubbles:true}))}
   })
   dialog.addEventListener('close',()=>{const b=app.querySelector('[data-doc="'+rows.indexOf(row)+'"] small');if(b&&read()[g+'-'+e.id+'-'+k])b.textContent='Черновик сохранён'},{once:true})
  }
 }
}

function catalog(){
app.innerHTML=`<div class="flow docCatalog"><div class=between><div><h1>Конструктор документов</h1><small>Выберите тип документа, чтобы открыть шаблон.</small></div><button class=primary onclick="orderStudio.upload()">Загрузить шаблон</button></div>
<div class=box><label>Мероприятие из годового плана<select id=docSelect onchange="if(+this.value)location.hash=cabinetPath('ai-documents-'+this.value)"><option value=0>Заполнить вручную</option>${aiList().map(e=>`<option value="${e.id}">${esc(e.title)} · ${short(e.date)}</option>`).join('')}</select></label>${actions(null,null)}</div>
<div id=userTemplates class=box></div><div class=typeGrid>${mainKinds.map((v,i)=>`<button class="box kindTile" onclick="orderStudio.create(${i})"><span class=ico style="background:${bg[i]||'#e1f4fc'};color:${colors[i]||'#067699'}">${icon([12,13,1,4,3,5][i])}</span><strong>${['Сертификаты','Справки','Протоколы','Отчёты','Пресс-релиз','Положение'][i]}</strong><small>${['Генератор PDF по списку','Выводы и рекомендации','Решения и поручения','По итогам мероприятия','Новость для публикации','Условия и критерии участия'][i]}</small></button>`).join('')}</div>
<div class=box><h2>Другие шаблоны</h2><div class=moreDocs>${kinds.slice(mainKinds.length).map((v,i)=>button(icon(13)+v,'orderStudio.create('+(i+mainKinds.length)+')')).join('')}</div></div>
<div id=docShelf class=box></div></div>`;shelf();uploads.library()
}
function create(i){if(i===0)return certificates.open(+document.getElementById('docSelect').value);open(+document.getElementById('docSelect').value,kinds[i])}
return {setReady,eventDocs,open,shelf,catalog,create,packet,actions,upload:()=>uploads.upload(kinds),useTemplate:id=>open(+document.getElementById('docSelect').value,id)}
})()
class WordZip {
 entries=[]
 file(name,content){
 const enc=new TextEncoder(),data=content instanceof Uint8Array?content:enc.encode(content)
 let crc=-1
 for(const byte of data){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
 this.entries.push([enc.encode(name),data,~crc])
 }
 generateAsync({mimeType}){
 const u16=n=>[n&255,n>>>8&255],u32=n=>[...u16(n),...u16(n>>>16)]
 let offset=0,local=[],central=[]
 for(let [name,data,crc] of this.entries){
 const info=[20,0,0,8,0,0,0,0,33,0,...u32(crc),...u32(data.length),...u32(data.length),...u16(name.length),0,0]
 local.push(new Uint8Array([80,75,3,4,...info,...name]),data)
 central.push(new Uint8Array([80,75,1,2,20,0,...info,...Array(10).fill(0),...u32(offset),...name]))
 offset+=30+name.length+data.length
 }
 const n=u16(central.length),size=central.reduce((v,b)=>v+b.length,0)
 return new Blob([...local,...central,new Uint8Array([80,75,5,6,0,0,0,0,...n,...n,...u32(size),...u32(offset),0,0])],{type:mimeType})
 }
}
