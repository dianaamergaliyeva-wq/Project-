const planTools=(()=>{
function detect(place){return /https?:\/\/|онлайн|online|zoom\.|meet\.google|teams\.microsoft/i.test(place||'')?'Онлайн':'Офлайн'}
const format=e=>e.format||detect(e.place)
const status=e=>e.statusAI||(e.report?'Проведено':'Запланировано')
function bucket(e){return status(e)==='Проведено'?3:e.date<todayAI?4:1}
function analytics(list){
const summary=(name,i,style)=>{
const a=list.filter(e=>bucket(e)===i),online=a.filter(e=>format(e)==='Онлайн').length
return `<button class="box planStat ${style}" onclick="planFilter=${i};render()"><span>${name}<strong>${a.length}</strong></span><span class=statBar><i style="width:${a.length?online/a.length*100:0}%"></i></span><span class=breakdown><span>Онлайн <b>${online}</b></span><span>Офлайн <b>${a.length-online}</b></span></span></button>`}
return `<div class=planSummary><div class="box statTotals">${[['В плане',list.length,'planFilter=0;render()'],['Готовые отчёты',list.filter(e=>e.report).length,'moveAI(3)'],['Рассылки',notices().length,'moveAI(2)']].map(([name,n,fn])=>button(name+'<b>'+n+'</b>',fn,'plain')).join('')}</div>${summary('Проведено',3,'past')}${summary('Предстоит провести',1,'future')}</div>${list.some(e=>bucket(e)===4)?button('Уточнить статус прошедших мероприятий · '+list.filter(e=>bucket(e)===4).length,'planFilter=4;render()','clarify'):''}`}
function fields(e){return `<label>Формат<select name=format>${opts(['Онлайн','Офлайн'],format(e))}</select></label><label>Статус мероприятия<select name=statusAI>${opts(['Запланировано','Проведено'],status(e))}</select></label>`}
function hook(e){
const f=document.getElementById('eventSheet'),a=f.elements;let automatic=!e.format
a.format.onchange=()=>automatic=false
a.place.oninput=()=>{if(automatic)a.format.value=detect(a.place.value)}
const b=document.createElement('button');b.type='button';b.textContent='Копировать приглашение'
b.onclick=()=>{if(f.reportValidity())copy({...e,...Object.fromEntries(new FormData(f))},b)}
f.querySelector('.actions').append(b)}
function message(e){
return ['Уважаемые коллеги!', 'Приглашаем вас на мероприятие «'+e.title+'».',e.type+' · '+e.level+' · '+format(e),'Дата и время — '+e.date.split('-').reverse().join('.')+', '+e.time+(e.endTime?'–'+e.endTime:'')+' (время Астаны)',(format(e)==='Онлайн'?'Подключение':'Место проведения')+' — '+e.place,e.description?.trim(),e.qrKey?'Регистрация — '+location.origin+'/?join='+e.qrKey+' (нужен доступ к демо)':'','Ответственный — '+e.owner].filter(Boolean).join('\n')}
async function copy(e,b){
const s=message(e)
try{await navigator.clipboard.writeText(s);b.textContent='Скопировано ✓';setTimeout(()=>b.textContent='Копировать приглашение',2200)}
catch{const pop=document.createElement('dialog');pop.innerHTML='<h2>Приглашение</h2><p>Скопируйте выделенный текст вручную.</p><textarea readonly rows=12 style="width:100%"></textarea><button>Закрыть</button>';document.body.append(pop);pop.querySelector('textarea').value=s;pop.querySelector('button').onclick=()=>pop.close();pop.onclose=()=>pop.remove();pop.showModal();pop.querySelector('textarea').select()}}
return {format,status,bucket,analytics,fields,hook,copy,message}
})()
const uploads=(()=>{
const store='bilim-user-templates-v1'
const read=()=>JSON.parse(localStorage.getItem(store)||'[]')
const get=id=>read().find(t=>t.id===id)
const tags=['Название','Тип','Дата','Время','Место','Ответственный','Организация','Номер','Подписант']
function merge(body,v){
const a=[v.title,v.type,v.day?.split('-').reverse().join('.'),v.time,v.place,v.owner,v.org,v.num,v.person]
return body.replace(/\{\{([^{}]+)\}\}/g,(all,t)=>{let i=tags.indexOf(t.trim());return i<0?all:a[i]||'________'})}
async function xmlPart(buf,part){
const view=new DataView(buf),u16=i=>view.getUint16(i,true),u32=i=>view.getUint32(i,true)
let end=buf.byteLength-22
while(end>=0&&u32(end)!==0x06054b50)end--
if(end<0)throw Error('Не удалось прочитать DOCX.')
let pos=u32(end+16),dec=new TextDecoder()
for(let i=0;i<u16(end+10);i++){
const n=u16(pos+28),entry=dec.decode(new Uint8Array(buf,pos+46,n))
if(entry===part){
let off=u32(pos+42),start=off+30+u16(off+26)+u16(off+28),size=u32(pos+24)
if(size>6000000)throw Error('Документ слишком большой.')
let raw=new Uint8Array(buf,start,u32(pos+20)),xml
if(u16(pos+10)===8){
const stream=new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw')),r=stream.getReader();let total=0;xml=''
while(true){const part=await r.read();if(part.done)break;total+=part.value.length;if(total>6000000){await r.cancel();throw Error('Слишком большой документ.')}xml+=dec.decode(part.value,{stream:true})}xml+=dec.decode()
}else xml=dec.decode(raw)
if(/<!DOCTYPE/i.test(xml))throw Error('Недопустимая структура документа.')
const doc=new DOMParser().parseFromString(xml,'application/xml')
return doc
}
pos+=46+n+u16(pos+30)+u16(pos+32)}
return null}
async function wordText(buf){
const doc=await xmlPart(buf,'word/document.xml')
if(!doc)throw Error('Не найден текст документа Word.')
return [...doc.getElementsByTagNameNS('*','p')].map(p=>[...p.getElementsByTagNameNS('*','t')].map(t=>t.textContent).join('')).join('\n')
}
async function extract(file){
if(file.size>20*1024*1024)throw Error('Размер файла больше 20 МБ.')
const ext=file.name.split('.').pop().toLowerCase()
if(ext==='txt')return file.text()
if(ext==='docx')return wordText(await file.arrayBuffer())
if(ext!=='pdf')throw Error('Выберите DOCX, PDF или TXT.')
const pdf=await import('./pdf-lib.js');pdf.GlobalWorkerOptions.workerSrc=new URL('./pdf-worker.js',document.baseURI).href
const doc=await pdf.getDocument({data:await file.arrayBuffer(),isEvalSupported:false,disableFontFace:true}).promise
try{if(doc.numPages>50)throw Error('Выберите PDF до 50 страниц.')
let result=[]
for(let i=1;i<=doc.numPages;i++){const p=await doc.getPage(i);let items=(await p.getTextContent()).items;result.push(items.map(x=>(x.str||'')+(x.hasEOL?'\n':' ')).join(''))}
return result.join('\n')}finally{doc.destroy()}}
function library(){
const root=document.getElementById('userTemplates');if(!root)return
root.replaceChildren()
if(!read().length)return
root.innerHTML='<h2>Загруженные шаблоны</h2><div class=moreDocs></div>'
for(let t of read()){
let b=document.createElement('button');b.textContent=t.name+' · '+t.type;b.onclick=()=>orderStudio.useTemplate(t.id);root.lastChild.append(b)}}
function upload(kinds,initial='Приказ'){
const box=document.createElement('dialog');document.body.append(box)
box.innerHTML=`<div class=between><h2>Загрузить шаблон</h2><button type=button>Закрыть</button></div><form class=uploadForm><label>Файл до 20 МБ<input required type=file accept=".docx,.txt,.pdf"></label><small>DOCX, текстовый PDF или TXT. Импортируется текст без оформления, изображений и структуры таблиц. Сканированные страницы не распознаются.</small>
<label>Название шаблона<input required name=label maxlength=100></label><label>Тип документа<select name=category>${opts(kinds,initial)}</select></label>
<label>Текст шаблона<textarea required rows=8 maxlength=70000></textarea></label><small>Поставьте курсор в нужное место и выберите поле для автозаполнения.</small><div class="flex wrap"></div><div role=status></div><button class=primary>Сохранить шаблон</button></form>`
box.querySelector('button').onclick=()=>box.close();box.onclose=()=>box.remove()
const f=box.querySelector('form'),file=f.querySelector('[type=file]'),body=f.querySelector('textarea'),msg=f.querySelector('[role=status]'),save=f.querySelector('.primary')
tags.forEach(t=>{let b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{body.setRangeText('{{'+t+'}}',body.selectionStart,body.selectionEnd,'end');body.focus()};f.querySelector('.flex').append(b)})
file.onchange=async()=>{const source=file.files[0];if(!source)return
save.disabled=true;file.disabled=true;msg.textContent='Читаем файл…';body.value=''
try{let text=(await extract(source)).trim();if(!text)throw Error('Текст не найден. Загрузите документ с выделяемым текстом.');if(text.length>70000)throw Error('Допускается до 70 000 символов.');body.value=text;f.elements.label.value=source.name.replace(/\.[^.]*$/,'').slice(0,100);msg.textContent='Проверьте текст и добавьте поля для автозаполнения.'}
catch(err){msg.textContent=err.message;file.value=''}finally{save.disabled=false;file.disabled=false}}
f.onsubmit=event=>{event.preventDefault();if(save.disabled||!body.value.trim()||!f.elements.label.value.trim())return
const item={id:'tpl-'+crypto.randomUUID(),name:f.elements.label.value.trim(),type:f.elements.category.value,text:body.value}
try{localStorage.setItem(store,JSON.stringify([item,...read()]))}catch{msg.textContent='Не хватает места в браузере.';return}
box.close();library();orderStudio.useTemplate(item.id)}
box.showModal()}
return {read,get,merge,library,upload,xmlPart}
})()
