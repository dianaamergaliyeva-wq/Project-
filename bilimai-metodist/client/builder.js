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
const key=()=>scopeKey('bilim-template-v1'),read=()=>JSON.parse(localStorage.getItem(key())||'{}')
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
function loadDoc(){
let e=findAI(ev)||{},saved=read()[docKey()],tpl=uploads.get(kind)
values=saved?.values||{org:'',num:'',date:new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Almaty'}),city:'',title:e.title||'',type:e.type||tracks[docGroup][0][0],day:e.date||'',time:e.time||'',place:e.place||'',owner:e.owner||'',a:kind==='Приказ'?'В соответствии с годовым планом работы на 2026/2027 учебный год':'',b:kind==='Приказ'?'Подготовить программу и уведомить участников.\nОрганизовать регистрацию участников.\nПо итогам мероприятия подготовить отчёт.':kind==='Письмо-приглашение'?'Приглашаем вас принять участие в мероприятии.':kind==='Программа'?e.description||'':'',c:kind==='Приказ'?'Оставляю за собой.':'',post:'Руководитель',person:''}
if(tpl&&!saved)values.body=tpl.text
if(!saved&&kind==='Отчёт'&&e.report){values.a=e.report.count+' участников, организаций — '+e.report.schools;values.b=e.report.result;values.c=e.report.next}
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
<div class="barDoc bottomDoc"><span role=status>${saved?'Сохранено в этом браузере':'Новый документ'}</span><div class="flex wrap"><button id=printDoc>Печать</button><button id=wordDoc>Скачать Word</button><button class=primary id=saveDoc>Сохранить черновик</button></div></div>`
if(q('#regUpload'))q('#regUpload').onclick=()=>{if(!stored)saveDoc();uploads.upload(kinds,'Положение')}
q('form').onsubmit=e=>e.preventDefault()
q('form').oninput=e=>{if(!e.target.name)return;values[e.target.name]=e.target.value;stored=false;q('[role=status]').textContent='Есть изменения';preview()}
q('#templateKind').onchange=e=>{if(!stored)saveDoc();kind=e.target.value;loadDoc()}
q('#templateEvent').onchange=e=>{if(!stored)saveDoc();ev=+e.target.value;if(aiPage===1)docGroup=route(findAI(ev)||{})??0;loadDoc()}
q('#saveDoc').onclick=saveDoc;q('#wordDoc').onclick=word;q('#printDoc').onclick=()=>window.print()
q('.plain').onclick=()=>dialog.close();dialog.scrollTop=0;preview()}
dialog.onclose=()=>{if(!stored)saveDoc()}
function saveDoc(){
let db=read();db[docKey()]={ev,kind,group:docGroup,values};localStorage.setItem(key(),JSON.stringify(db));stored=true;shelf();q('[role=status]').textContent='Сохранено в этом браузере'}
function parts(){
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
async function word(){
const zip=new WordZip()
zip.file('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>')
zip.file('_rels/.rels','<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>')
let body=parts().map(([s,b])=>`<w:p><w:pPr><w:spacing w:after="140"/><w:jc w:val="${b===1?'center':'left'}"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/>${b?'<w:b/>':''}<w:sz w:val="26"/></w:rPr><w:t xml:space="preserve">${esc(s).replaceAll('\n','</w:t><w:br/><w:t xml:space="preserve">')}</w:t></w:r></w:p>`).join('')
zip.file('word/document.xml','<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+body+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:bottom="1134" w:left="1417" w:right="850"/></w:sectPr></w:body></w:document>')
let a=document.createElement('a');a.download=display(kind)+' '+values.date+'.docx';a.href=URL.createObjectURL(await zip.generateAsync({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
function catalog(){
app.innerHTML=`<div class="flow docCatalog"><div class=between><div><h1>Конструктор документов</h1><small>Выберите тип документа, чтобы открыть шаблон.</small></div><button class=primary onclick="orderStudio.upload()">Загрузить шаблон</button></div>
<div class=box><label>Мероприятие из годового плана<select id=docSelect><option value=0>Заполнить вручную</option>${aiList().map(e=>`<option value="${e.id}">${esc(e.title)} · ${short(e.date)}</option>`).join('')}</select></label></div>
<div id=userTemplates class=box></div><div class=typeGrid>${mainKinds.map((v,i)=>`<button class="box kindTile" onclick="orderStudio.create(${i})"><span class=ico style="background:${bg[i]||'#e1f4fc'};color:${colors[i]||'#067699'}">${icon([12,13,1,4,3,5][i])}</span><strong>${['Сертификаты','Справки','Протоколы','Отчёты','Пресс-релиз','Положение'][i]}</strong><small>${['Генератор PDF по списку','Выводы и рекомендации','Решения и поручения','По итогам мероприятия','Новость для публикации','Условия и критерии участия'][i]}</small></button>`).join('')}</div>
<div class=box><h2>Другие шаблоны</h2><div class=moreDocs>${kinds.slice(mainKinds.length).map((v,i)=>button(icon(13)+v,'orderStudio.create('+(i+mainKinds.length)+')')).join('')}</div></div>
<div id=docShelf class=box></div></div>`;shelf();uploads.library()
}
function create(i){if(i===0)return certificates.open(+document.getElementById('docSelect').value);open(+document.getElementById('docSelect').value,kinds[i])}
return {open,shelf,catalog,create,upload:()=>uploads.upload(kinds),useTemplate:id=>open(+document.getElementById('docSelect').value,id)}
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
 const info=[20,0,0,0,0,0,0,0,33,0,...u32(crc),...u32(data.length),...u32(data.length),...u16(name.length),0,0]
 local.push(new Uint8Array([80,75,3,4,...info,...name]),data)
 central.push(new Uint8Array([80,75,1,2,20,0,...info,...Array(10).fill(0),...u32(offset),...name]))
 offset+=30+name.length+data.length
 }
 const n=u16(central.length),size=central.reduce((v,b)=>v+b.length,0)
 return new Blob([...local,...central,new Uint8Array([80,75,5,6,0,0,0,0,...n,...n,...u32(size),...u32(offset),0,0])],{type:mimeType})
 }
}
