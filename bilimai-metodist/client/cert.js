const certificates=(()=>{
const modal=document.createElement('dialog')
modal.id='certGen';modal.setAttribute('aria-label','Генератор сертификатов');document.body.append(modal)
const $=id=>modal.querySelector('#'+id)
const report=(id,text,error=false)=>{const el=$(id);el.textContent=text;el.classList.toggle('certError',error)}
const val=k=>$(k).value.trim()
let people=[],art=null,model=null,working=false
function csv(text){
const delimiter=text.split(/\r?\n/)[0].includes('\t')?'\t':text.split(/\r?\n/)[0].includes(';')?';':','
let rows=[],r=[],s='',quoted=false
for(let i=0;i<=text.length;i++){
let c=text[i]??'\n'
if(c==='"'){if(quoted&&text[i+1]==='"'){s+='"';i++}else quoted=!quoted}
else if(!quoted&&(c===delimiter||c==='\n')){r.push(s.trim());s='';if(c==='\n'){rows.push(r);r=[]}}
else if(c!=='\r')s+=c}
return rows}
async function workbook(buf){
const part=p=>uploads.xmlPart(buf,'xl/'+p)
let strings=await part('sharedStrings.xml'),sheet=await part('worksheets/sheet1.xml')
if(!sheet)throw Error('Не удалось открыть первый лист. Сохраните его в CSV.')
const all=(d,n)=>[...d.getElementsByTagNameNS('*',n)]
const texts=strings?all(strings,'si').map(s=>s.textContent):[]
return all(sheet,'row').map(row=>{
let r=[]
for(let cell of all(row,'c')){
let ref=cell.getAttribute('r')?.match(/^[A-Z]+/)?.[0]
let idx=ref?[...ref].reduce((a,l)=>a*26+l.charCodeAt(0)-64,0)-1:r.length
if(idx<0||idx>512)continue
let type=cell.getAttribute('t'),v=all(cell,'v')[0]?.textContent||''
r[idx]=type==='s'?texts[+v]:type==='inlineStr'?cell.textContent:v
}return r})}
function names(rows){
let clean=v=>String(v??'').trim().replace(/\s+/g,' ')
rows=rows.filter(r=>r.some(x=>clean(x)))
const norm=v=>clean(v).toLowerCase().replace(/[.\s_\-]/g,'')
let h=rows.findIndex(r=>r.some(x=>/^(фио|фамилияимя|атыжөні|fullname|участник|name|фамилия)/.test(norm(x))))
let cols=h<0?[]:rows[h].map(norm)
let full=cols.findIndex(c=>/^(фио|фамилияимя|атыжөні|fullname|участник|name)/.test(c)),org=cols.findIndex(c=>/организац|школ|местоработы|мекеме|ұйым|school/.test(c)),split=['фамилия','имя','отчество'].map(v=>cols.indexOf(v))
return rows.slice(h+1).map(r=>clean(full>=0?r[full]:split[0]>=0?split.map(i=>r[i]).filter(Boolean).join(' '):r.find(x=>clean(x)&&!/^\d+$/.test(clean(x))))+'\t'+clean(r[org])).filter(s=>s[0]!=='\t').join('\n')}
function checkRoster(){
 const seen=new Map(),issues=[]
 $('certNames').value.split(/\r?\n/).forEach((line,i)=>{
  if(!line.trim())return
  const fields=line.split(/[;\t]/).map(x=>x.trim().replace(/\s+/g,' '))
  const name=fields[0],key=name.normalize().toLowerCase()
  if(!/\p{L}/u.test(name)||/\d|@/.test(name)||/^(фио|участник|аты-жөні|фамилия имя отчество)$/i.test(name)||fields.slice(2).some(Boolean))issues.push('Строка '+(i+1)+': проверьте ФИО и организацию.')
  else if(seen.has(key))issues.push('Строки '+seen.get(key)+' и '+(i+1)+': совпадают ФИО.')
  else seen.set(key,i+1)
 })
 if(!people.length)issues.unshift('Добавьте участников, по одному на строку.')
 report('checkMsg',issues.length?issues.slice(0,4).join(' ')+(issues.length>4?' Ещё замечаний — '+(issues.length-4):''):'Проверено записей — '+people.length+'. Ошибок формата и повторов ФИО нет.',!!issues.length)
 return !issues.length
}
function participantButtons(){
 const field=$('certNames')
 let saved=null
 function finish(){
  saved=null;field.rows=3;$('editTools').hidden=true;$('participantActions').hidden=false
  for(const id of ['listBtn','fromQR','certSource'])$(id).disabled=false
  setPeople()
 }
 $('certEdit').onclick=()=>{
  saved=field.value;field.rows=9;$('editTools').hidden=false;$('participantActions').hidden=true
  for(const id of ['listBtn','fromQR','certSource'])$(id).disabled=true
  field.focus()
 }
 $('editSave').onclick=()=>{finish();checkRoster()}
 $('editCancel').onclick=()=>{field.value=saved;finish()}
 $('certCheck').onclick=checkRoster
 $('certBuild').onclick=async()=>{
  if(working)return
  if(!checkRoster())return
  if(val('certLayout')==='full'&&!val('certEvent')){
   report('checkMsg','Укажите название мероприятия или выберите «Только ФИО».',true)
   $('certEvent').focus();report('pdfMsg','Для полного шаблона укажите название мероприятия.',true);return
  }
  report('checkMsg','Формируем PDF…')
  await generate('all')
  report('checkMsg',$('pdfMsg').textContent,$('pdfMsg').classList.contains('certError'))
 }
}

function setPeople(){
report('checkMsg','');report('pdfMsg','')
const idx=$('certWho').selectedIndex
people=$('certNames').value.split(/\r?\n/).map(l=>l.split(/[;\t]/).map(v=>v.trim())).filter(r=>r[0])
$('certWho').replaceChildren(...(people.length?people.map((p,i)=>new Option((i+1)+'. '+p[0],i)):[new Option('Пример оформления','0')]))
$('certWho').selectedIndex=Math.max(0,Math.min(idx,people.length-1))
$('certCount').textContent='Участников — '+people.length
draw()
}
async function roster(file){
if(!file)return
try{
if(file.size>8000000)throw Error('Выберите файл до 8 МБ.')
let buf=await file.arrayBuffer(),rows
if(/\.xlsx$/i.test(file.name))rows=await workbook(buf)
else if(/\.(csv|txt)$/i.test(file.name)){let t=new TextDecoder().decode(buf);if(t.includes('�'))t=new TextDecoder('windows-1251').decode(buf);rows=csv(t)}
else throw Error('Выберите XLSX или CSV.')
let s=names(rows);if(!s)throw Error('Не найден столбец ФИО. Проверьте первый лист.')
$('certNames').value=s;setPeople();report('listMsg',file.name+' · Проверьте имена перед выгрузкой.')
}catch(e){report('listMsg',e.message,true)}}
async function background(file){
if(!file)return
try{
if(file.size>12000000)throw Error('Выберите шаблон до 12 МБ.')
let next
if(/\.pdf$/i.test(file.name)){
let pdf=await import('./pdf-lib.js');pdf.GlobalWorkerOptions.workerSrc=new URL('./pdf-worker.js',document.baseURI).href
let doc=await pdf.getDocument({data:await file.arrayBuffer(),isEvalSupported:false}).promise
try{let p=await doc.getPage(1),v=p.getViewport({scale:1}),viewport=p.getViewport({scale:2100/Math.max(v.width,v.height)})
next=document.createElement('canvas');next.width=viewport.width;next.height=viewport.height
await p.render({canvasContext:next.getContext('2d'),viewport}).promise}finally{doc.destroy()}
}else if(/\.(jpe?g|png)$/i.test(file.name))next=await createImageBitmap(file)
else throw Error('Выберите шаблон PDF, JPG или PNG.')
if(Math.min(next.width,next.height)/Math.max(next.width,next.height)<.35)throw Error('Выберите шаблон стандартных пропорций.')
art?.close?.();art=next;$('certLayout').value='name';$('certOffset').value=50;$('resetArt').hidden=false
report('artMsg',file.name+' · На шаблон добавлено ФИО. Положение можно изменить.');draw()
}catch(e){report('artMsg',e.message,true)}}
function draw(index=+$('certWho').value){
const c=$('certCanvas'),p=people[index]||['Имя участника',''],ctx=c.getContext('2d')
let ratio=art?art.width/art.height:1.414
c.width=ratio>=1?1800:Math.round(1800*ratio);c.height=ratio>=1?Math.round(1800/ratio):1800
const w=c.width,h=c.height,s=Math.min(w,h)/1273
ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h)
if(art)ctx.drawImage(art,0,0,w,h)
else{
ctx.strokeStyle='#142f59';ctx.lineWidth=15*s;ctx.strokeRect(40*s,40*s,w-80*s,h-80*s)
ctx.strokeStyle='#ba913a';ctx.lineWidth=3*s;ctx.strokeRect(63*s,63*s,w-126*s,h-126*s)
for(let a of [0,1])for(let b of [0,1]){ctx.save();ctx.translate(a*w,b*h);ctx.scale(a?-s:s,b?-s:s);ctx.fillStyle='#b38a39';ctx.beginPath();ctx.moveTo(78,78);ctx.lineTo(225,78);ctx.lineTo(78,225);ctx.fill();ctx.restore()}
}
ctx.textAlign='center';ctx.textBaseline='middle'
function line(t,y,size,bold=false,color='#142f59',serif=false){
ctx.fillStyle=color;ctx.font=(bold?'bold ':'')+size*s+'px '+(serif?'Georgia,serif':'Arial')
ctx.fillText(t,w/2,h*y,w*.83)}
const offset=+$('certOffset').value/100
if(!art){line('С Е Р Т И Ф И К А Т',.20,83,true,'#142f59',true);line('Настоящим подтверждается участие',.315,39);ctx.fillStyle='#b38a39';ctx.fillRect(w*.3,h*.495,w*.4,3*s)}
line(p[0],offset,+$('certSize').value,true,val('certColor'),true)
if(val('certLayout')==='full'){
const txt=val('certText').replaceAll('{{Название}}',val('certEvent')).replaceAll('{{ФИО}}',p[0]).replaceAll('{{Организация}}',p[1]||'')
if(p[1])line(p[1],offset+.065,31)
const lines=[];ctx.font=40*s+'px Arial'
for(let block of txt.split('\n')){let current='';for(let word of block.split(/\s+/)){if(current&&ctx.measureText(current+' '+word).width>w*.8){lines.push(current);current=''}current+=(current?' ':'')+word}lines.push(current)}
lines.forEach((t,i)=>line(t,.63+(i-(lines.length-1)/2)*Math.min(.05,.19/lines.length),Math.min(40,190/lines.length)))
line(val('certIssuer'),.795,33,true);line(val('certDate').split('-').reverse().join('.'),.87,33,false,'#806023')
}
for(const key of ['pdfNow','pdfAll','zipAll'])$(key).disabled=working||!people.length||(val('certLayout')==='full'&&!val('certEvent'))
}
function makePDF(images,w,h){
const enc=new TextEncoder(),chunks=[],offsets=[0]
let pos=0
function add(v){let bytes=typeof v==='string'?enc.encode(v):v;chunks.push(bytes);pos+=bytes.length}
function obj(n,v){offsets[n]=pos;add(n+' 0 obj\n'+v+'\nendobj\n')}
add('%PDF-1.4\n%âãÏÓ\n')
obj(1,'<< /Type /Catalog /Pages 2 0 R >>')
obj(2,'<< /Type /Pages /Count '+images.length+' /Kids ['+images.map((_,i)=>(3+3*i)+' 0 R').join(' ')+'] >>')
const x=Math.round(w*842/Math.max(w,h)),y=Math.round(h*842/Math.max(w,h))
images.forEach((img,i)=>{
const n=3+i*3
obj(n,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+x+' '+y+'] /Resources << /XObject << /Cert '+(n+1)+' 0 R >> >> /Contents '+(n+2)+' 0 R >>')
offsets[n+1]=pos
add((n+1)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+w+' /Height '+h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+img.length+' >>\nstream\n')
add(img);add('\nendstream\nendobj\n')
let stream='q '+x+' 0 0 '+y+' 0 0 cm /Cert Do Q'
obj(n+2,'<< /Length '+stream.length+' >>\nstream\n'+stream+'\nendstream')
})
let start=pos;add('xref\n0 '+offsets.length+'\n0000000000 65535 f \n')
for(let i=1;i<offsets.length;i++)add(String(offsets[i]).padStart(10,'0')+' 00000 n \n')
add('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF')
return new Blob(chunks,{type:'application/pdf'})}
async function generate(mode){
if(working||!people.length)return
working=true;const c=$('certCanvas'),zip=new WordZip(),images=[],chosen=+$('certWho').value
try{
$('certFields').inert=true;$('certWho').disabled=true
const indices=mode==='one'?[chosen]:people.map((_,i)=>i)
for(let i of indices){
report('pdfMsg','Формирование PDF · '+(mode==='one'?1:i+1)+' из '+indices.length)
draw(i)
let jpg=await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',.94))
const bytes=new Uint8Array(await jpg.arrayBuffer())
if(mode==='zip')zip.file('Certificate-'+String(i+1).padStart(3,'0')+'.pdf',new Uint8Array(await makePDF([bytes],c.width,c.height).arrayBuffer()))
else images.push(bytes)
}
const result=mode==='zip'?zip.generateAsync({mimeType:'application/zip'}):makePDF(images,c.width,c.height)
let a=document.createElement('a');a.href=URL.createObjectURL(result);a.download=mode==='zip'?'Сертификаты.zip':mode==='one'?'Сертификат - '+people[chosen][0]+'.pdf':'Сертификаты.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
const eventId=+$('certSource').value
if(eventId&&indices.length===people.length){
 try{orderStudio.setReady(eventId,'Сертификат',null,true)}catch{report('pdfMsg','PDF сформирован. Отметьте готовность вручную.');return}
}
report('pdfMsg','Готово. Сертификатов — '+indices.length+'.')
}catch{report('pdfMsg','Не удалось собрать файл. Попробуйте выгрузить список частями.',true)}
finally{working=false;$('certFields').inert=false;$('certWho').disabled=false;draw()}}
async function suggest(){
const message=val('aiRequest')
if(!val('certEvent'))return report('aiReply','Укажите название мероприятия.',true)
let content=''
$('aiGenerate').disabled=true
try{
if(model){
report('aiReply','Подготовка текста…')
const session=await LanguageModel.create(model)
try{content=await session.prompt('Составь на русском языке одну короткую фразу для сертификата, продолжение после слов «Настоящим подтверждается участие» и имени участника. Используй маркер {{Название}} для названия события. Без имени, даты и подписи. Не придумывай результаты или награды. Запрос: '+message.slice(0,400))}finally{session.destroy()}}
}catch{model=null}
finally{$('aiGenerate').disabled=false}
if(content){$('certText').value=content.trim().slice(0,450);report('aiReply','Локальная модель предложила текст. Проверьте его перед скачиванием.')}
else{
const kind=val('certType'),cases={'Семинар':'семинаре','Вебинар':'вебинаре','Конференция':'конференции','Конкурс':'конкурсе','Форум':'форуме','Круглый стол':'круглом столе'}
let t='в '+(cases[kind]||'мероприятии')+' «{{Название}}»'
if(/доклад|спикер|выступ/i.test(message))t+=' в качестве докладчика'
else if(/организатор/i.test(message))t+=' в качестве организатора'
else if(/слушател/i.test(message))t+=' в качестве слушателя'
if(/благодар|тепл|тёпл/i.test(message))t+='. Благодарим за вклад в обмен опытом'
$('certText').value=t+'.';report('aiReply','Использован готовый шаблон. Текст можно изменить ниже.')}
$('certLayout').value='full';draw()}
function open(id,registered){
const e=findAI(id)||{}
people=[];model=null;art?.close?.();art=null
modal.innerHTML=`<div class="between certHead"><h2>Генератор сертификатов</h2><button id=certClose>Закрыть</button></div>
<div class=certGrid><div class=certInputs id=certFields>
<div class="box certGroup"><label>Мероприятие<select id=certSource><option value=0>Заполнить вручную</option>${aiList().map(x=>`<option value="${x.id}" ${x.id===id?'selected':''}>${esc(x.title)} · ${short(x.date)}</option>`).join('')}</select></label>
<label>Название мероприятия<input id=certEvent value="${esc(e.title)}" placeholder="Введите название" maxlength=200></label><div class=certPair><label>Тип<select id=certType>${opts(['Мероприятие',...allowedTypes(e.type)],e.type)}</select></label><label>Дата<input type=date id=certDate value="${esc(e.date||todayAI)}"></label></div>
<button class=uploadCert id=artBtn>${icon(6)}Загрузить шаблон сертификата</button><input hidden type=file id=artFile accept=".png,.jpg,.jpeg,.pdf">
<small id=artMsg>PNG, JPG или первая страница PDF. Можно оставить встроенный шаблон.</small><button id=resetArt hidden>Вернуть встроенный шаблон</button>
<button class=uploadCert id=listBtn>${icon(6)}Загрузить список участников</button><input type=file hidden id=listFile accept=".xlsx,.csv,.txt">
<small id=listMsg>Excel (.xlsx) или CSV. Первый лист, столбцы «ФИО» и «Организация». Можно вставить список вручную.</small>
<button id=fromQR ${e.qrKey?'':'hidden'}>Взять участников из QR-регистрации</button>
<label>Участники<textarea id=certNames rows=3 placeholder="ФИО каждого участника с новой строки" aria-describedby="checkMsg"></textarea></label>
<div class=participantRow id=participantActions><button type=button id=certBuild class=primary title="Скачать сертификаты одним PDF">Сгенерировать</button><button type=button id=certCheck>Проверить</button><button type=button id=certEdit>Редактировать</button></div>
<div class=participantRow id=editTools hidden><button type=button class=primary id=editSave>Сохранить</button><button type=button id=editCancel>Отмена</button></div>
<div id=checkMsg class=certMsg role=status></div>
</div>
<div class="box certGroup certAI"><h3>✦ ИИ-ассистент</h3><small id=aiStatus>Проверяем доступность локальной модели…</small>
<label>Как оформить текст сертификата?<textarea id=aiRequest rows=2 placeholder="Например, поблагодари докладчика за обмен опытом"></textarea></label>
<div class="flex wrap">${['Слушатель','Докладчик','С благодарностью'].map(t=>`<button data-tip="${t}">${t}</button>`).join('')}</div>
<button id=aiGenerate class=primary>Предложить текст</button><div class=certMsg id=aiReply role=status></div>
<label>Текст под именем<textarea id=certText rows=3 maxlength=450>в мероприятии «{{Название}}».</textarea></label>
<label>Организатор<input id=certIssuer placeholder="Название организации"></label></div>
</div><div class=certPreview><div class="box certGroup"><div class=between><h3>Предпросмотр</h3><strong id=certCount></strong></div>
<select aria-label="Участник для предпросмотра" id=certWho></select><canvas id=certCanvas></canvas>
<label>Что добавить на шаблон<select id=certLayout><option value=full>ФИО, организация, текст и дата</option><option value=name>Только ФИО</option></select></label>
<details><summary>Положение и оформление имени</summary>
<label>Положение по высоте<input type=range id=certOffset min=5 max=95 value=42></label>
<div class=certPair><label>Размер шрифта<input id=certSize type=range min=22 max=115 value=71></label><label>Цвет имени<input type=color id=certColor value="#163966" style="height:42px"></label></div></details>
<div class="flex wrap certActions"><button id=pdfNow>Скачать один PDF</button><button class=primary id=pdfAll>Скачать все в PDF</button></div>
<button id=zipAll>Скачать отдельные PDF в ZIP</button>
<div class=certMsg role=status id=pdfMsg></div><small>Для выгрузки добавьте имена. В режиме полного текста укажите название мероприятия. Файлы обрабатываются в браузере.</small></div></div></div>`
$('certClose').onclick=()=>{if(!working)modal.close()};modal.oncancel=event=>{if(working)event.preventDefault()}
$('certSource').onchange=()=>{const x=findAI(+$('certSource').value)||{};$('certType').value=x.type||'Мероприятие';$('certEvent').value=x.title||'';$('certDate').value=x.date||todayAI;$('fromQR').hidden=!x.qrKey;$('certNames').value='';report('listMsg','Добавьте список для выбранного мероприятия.');setPeople()}
$('fromQR').onclick=async()=>{let x=findAI(+$('certSource').value);try{const data=await checkin.list(x.qrKey)
if(x.id!==+$('certSource').value)return
$('certNames').value=data.rows.map(p=>p.person+'\t'+p.org).join('\n');report('listMsg','По данным QR-регистрации · '+data.rows.length);setPeople()}catch{report('listMsg','Не удалось получить список. Загрузите файл или проверьте доступ организатора.',true)}}
for(let [id,fn] of [['art',background],['list',roster]]){
const file=$(id+'File');$(id+'Btn').onclick=()=>file.click();file.onchange=()=>{fn(file.files[0]);file.value=''}}
$('resetArt').onclick=()=>{art?.close?.();art=null;$('certLayout').value='full';$('certOffset').value=42;$('resetArt').hidden=true;report('artMsg','Встроенный шаблон');draw()}
participantButtons();$('certNames').oninput=setPeople
for(const id of ['certEvent','certWho','certDate','certLayout','certOffset','certSize','certColor','certText','certIssuer'])$(id).oninput=()=>draw()
modal.querySelectorAll('[data-tip]').forEach(b=>b.onclick=()=>{$('aiRequest').value=b.dataset.tip;suggest()})
$('aiGenerate').onclick=suggest;$('pdfNow').onclick=()=>generate('one');$('pdfAll').onclick=()=>generate('all');$('zipAll').onclick=()=>generate('zip')
if(registered){$('certNames').value=registered.map(p=>p.person+'\t'+p.org).join('\n');report('listMsg','По данным QR-регистрации · '+registered.length)}
setPeople();modal.showModal();modal.scrollTop=0
;(async()=>{try{let config={expectedInputs:[{type:'text',languages:['ru']}],expectedOutputs:[{type:'text',languages:['ru']}]};if(window.LanguageModel&&await LanguageModel.availability(config)==='available')model=config}catch{}
$('aiStatus').textContent=model?'Используется локальная модель браузера.':'Локальная модель недоступна. Работают готовые формулировки для слушателя, докладчика и организатора.'})()
}
return {open,workbook}
})()
