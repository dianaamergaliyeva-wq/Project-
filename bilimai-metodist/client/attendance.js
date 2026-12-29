const checkin=(()=>{
const joinId=new URLSearchParams(location.search).get('join')
const local=location.protocol==='file:'||location.hostname.endsWith('.github.io')
const roomKey=id=>'bilim.checkin.'+id
const readRoom=id=>JSON.parse(localStorage.getItem(roomKey(id))||'null')
const clean=s=>String(s??'').replace(/[;\s]+/g,' ').trim().slice(0,160)
function putRow(d,fields,source){
 const person=clean(fields.person),org=clean(fields.org),job=clean(fields.job)
 if(!person||!org)throw Error('Укажите ФИО и организацию.')
 if(d.rows.some(r=>r.person.toLowerCase()===person.toLowerCase()&&r.org.toLowerCase()===org.toLowerCase()))return false
 d.rows.push({person,org,job,source,added:Date.now()});return true
}
function roomURL(e){
 const u=new URL(location.protocol==='file:'?'https://dianaamergaliyeva-wq.github.io/Project-/bilimai-metodist/client/':location.href)
 u.search='';u.searchParams.set('join',e.qrKey)
 u.hash=local?btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify([e.title,e.date,e.time])))):''
 return u.href
}
function staticRoom(action,id,fields){
 let d=readRoom(id)
 if(action==='save'){
  d={active:true,rows:[],...d,...fields}
 }else if(!d&&action==='info'){
  const [title,day,clock]=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(location.hash.slice(1)),c=>c.charCodeAt(0))))
  return {title,day,clock,active:true,remote:true}
 }else if(!d)throw Error('Сначала откройте QR-регистрацию в карточке мероприятия.')
 else if(action==='toggle')d.active=fields.active
 else if(action==='manual'||action==='join'){
  if(!d.active)throw Error('Регистрация закрыта.')
  if(!putRow(d,fields,action==='manual'?'Вручную':'QR'))throw Error('Участник уже есть в списке.')
 }else return d
 localStorage.setItem(roomKey(id),JSON.stringify(d))
 return {...d,message:'Участие зарегистрировано'}
}
async function loadForms(files,e){
 const pending=[]
 for(const file of files){
  if(file.size>8000000)throw Error('Размер файла превышает 8 МБ.')
  const rows=await certificates.workbook(await file.arrayBuffer())
  if(rows[0]?.[1]!=='ФИО'||rows[0]?.[7]!=='Код мероприятия')throw Error('Выберите Excel-файл из формы QR-регистрации.')
  for(const row of rows.slice(1)){
   if(!row[1]&&!row[2])continue
   if(row[7]!==e.qrKey)throw Error('Выбран файл другого мероприятия.')
   pending.push({person:row[1],org:row[2],job:row[3]})
  }
 }
 const d=readRoom(e.qrKey)
 const n=pending.filter(r=>putRow(d,r,'Excel')).length
 localStorage.setItem(roomKey(e.qrKey),JSON.stringify(d))
 return 'Добавлено участников — '+n+'. Повторных записей — '+(pending.length-n)+'.'
}
async function api(action,id,fields={}){
if(local)return staticRoom(action,id,fields)
const res=await fetch('/attendance/'+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,...fields})})
if(!res.headers.get('content-type')?.includes('application/json'))throw Error('Проверьте доступ к демо и подключение к сети.')
const data=await res.json();if(!res.ok)throw Error(data.error);return data}
function sync(e){if(!e.qrKey){e.qrKey=crypto.randomUUID();saveAI()}return api('save',e.qrKey,{title:e.title,day:e.date,clock:e.time})}
const form=()=>`<form class=attForm><label>ФИО участника<input name=person required maxlength=160 autocomplete=name></label><label>Организация<input name=org required maxlength=160 autocomplete=organization></label><label>Должность (необязательно)<input name=job maxlength=160></label><small>Данные будут доступны организатору в списке участников. Для проверки демо используйте условные данные.</small><button class=primary>Зарегистрировать участие</button><div role=status></div></form>`
function wire(f,id,onDone){
f.onsubmit=async ev=>{ev.preventDefault();let b=f.querySelector('button'),msg=f.querySelector('[role=status]');b.disabled=true
try{const r=await api(onDone?'manual':'join',id,Object.fromEntries(new FormData(f)));msg.textContent=r.message;f.reset();if(onDone){b.disabled=false;await onDone()}else f.innerHTML='<h2>'+esc(r.message)+'</h2><p>Можно закрыть страницу.</p>'}catch(err){msg.textContent=err.message;b.disabled=false}}}
async function join(){
document.title='Регистрация участника · BilimAI'
document.body.className='start';portal.hidden=false
portal.innerHTML='<div class=joinWrap><div class=brand>'+brandMark+'</div><div class="box pad" id=entryForm>Загрузка мероприятия…</div></div>'
const target=document.getElementById('entryForm')
try{let d=await api('info',joinId);target.innerHTML='<h2>'+esc(d.title)+'</h2><p>'+esc(d.day.split('-').reverse().join('.')+' · '+d.clock)+'</p>'+(d.active?form():'Регистрация закрыта')
if(d.remote){
 const f=target.querySelector('form')
 f.querySelector('small').textContent='Деморежим на другом устройстве. Скачайте заполненную форму Excel и передайте её организатору. Автоматической отправки нет.'
 f.querySelector('button').textContent='Скачать заполненную форму Excel'
 f.onsubmit=async ev=>{
  ev.preventDefault()
  const msg=f.querySelector('[role=status]')
  try{const record={rows:[]};putRow(record,Object.fromEntries(new FormData(f)),'QR')
  await download(record.rows,{title:d.title,date:d.day,qrKey:joinId});msg.textContent='Передайте файл организатору для включения в список.'}catch(err){msg.textContent=err.message}
 }
}else if(d.active)wire(target.querySelector('form'),joinId)}catch(err){target.textContent=err.message}}
function draw(canvas,url){
const qr=new QRCode(0,1);qr.addData(url);qr.make()
let n=qr.getModuleCount(),scale=16;canvas.width=canvas.height=(n+8)*scale
let c=canvas.getContext('2d');c.fillStyle='white';c.fillRect(0,0,canvas.width,canvas.height);c.fillStyle='black'
for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))c.fillRect((x+4)*scale,(y+4)*scale,scale,scale)}
function timeOf(t){return new Date(t).toLocaleString('ru-RU',{timeZone:'Asia/Almaty'})}
async function book(rows,e){
 const z=new WordZip(),ns='http://schemas.openxmlformats.org/',rel=ns+'officeDocument/2006/relationships',main=ns+'spreadsheetml/2006/main'
 const xml=s=>String(s??'').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const lines=[['№','ФИО','Организация','Должность','Мероприятие','Дата','Время регистрации (РК)','Код мероприятия','Способ'],...rows.map((r,i)=>[i+1,r.person,r.org,r.job,e.title,e.date,timeOf(r.added),e.qrKey,r.source])]
 const links=(kind,target)=>'<Relationships xmlns="'+ns+'package/2006/relationships"><Relationship Id="rId1" Type="'+rel+'/'+kind+'" Target="'+target+'"/></Relationships>'
 z.file('[Content_Types].xml','<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>')
 z.file('_rels/.rels',links('officeDocument','xl/workbook.xml'))
 z.file('xl/workbook.xml','<workbook xmlns="'+main+'" xmlns:r="'+rel+'"><sheets><sheet name="Участники" sheetId="1" r:id="rId1"/></sheets></workbook>')
 z.file('xl/_rels/workbook.xml.rels',links('worksheet','worksheets/sheet1.xml'))
 z.file('xl/worksheets/sheet1.xml','<worksheet xmlns="'+main+'"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" state="frozen"/></sheetView></sheetViews><cols>'+[6,36,36,26,48,16,28,42,16].map((w,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>').join('')+'</cols><sheetData>'+lines.map((line,i)=>'<row r="'+(i+1)+'">'+line.map((v,j)=>'<c r="'+String.fromCharCode(65+j)+(i+1)+'" t="inlineStr"><is><t>'+xml(v)+'</t></is></c>').join('')+'</row>').join('')+'</sheetData><autoFilter ref="A1:I'+lines.length+'"/></worksheet>')
 return z.generateAsync({mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})
}
async function download(rows,e){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(await book(rows,e));a.download='Участники — '+e.title+'.xlsx';a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
const modal=document.createElement('dialog');document.body.append(modal);modal.id='qrRoom'
let timer,seq=0
modal.onclose=()=>{clearInterval(timer);seq++}
async function show(id){
const e=findAI(id),run=++seq;clearInterval(timer)
modal.innerHTML=`<div class=between><h2>QR-регистрация</h2><button onclick="this.closest('dialog').close()">Закрыть</button></div><h3>${esc(e.title)}</h3><small>${fullAI(e)}</small><div id=roomBody>Подготовка регистрации…</div>`
if(!modal.open)modal.showModal()
let body=modal.querySelector('#roomBody')
try{
const data=await sync(e);if(run!==seq)return
let link=roomURL(e)
body.innerHTML=`<div class=regLayout><div class=regCode><canvas aria-label="QR-код регистрации"></canvas><a class=primary download="QR-${e.id}.png">Скачать QR-код PNG</a><p><a target="_blank" rel=noopener href="${esc(link)}">Открыть форму участника</a></p><button id=copyLink>Копировать ссылку</button><small>${local?'Деморежим · При регистрации с другого устройства передайте организатору заполненный файл Excel.':'Для регистрации нужен доступ к демо.'}</small></div><div><h3 id=regLabel></h3><p>После сканирования участник заполняет форму. Список обновляется каждые 10 секунд.</p><div class="flex wrap"><button id=regToggle></button><button id=regRefresh>Обновить</button></div><details><summary>Добавить участника вручную</summary>${form()}</details><p role=status id=roomMsg></p></div></div><div class="between wrap"><h2 id=peopleCount></h2><button class=primary id=regFile>Скачать список Excel</button><button id=regCert>Передать в генератор сертификатов</button>${local?'<button id=regImport>Загрузить формы Excel</button><input type=file hidden multiple accept=".xlsx" id=regForms><small class=wide>В этом браузере записи добавляются автоматически. С других устройств загрузите полученные файлы .xlsx. Статус регистрации на других устройствах не синхронизируется.</small><div id=importNote role=status></div>':''}</div><div id=peopleTable></div>`
const el=s=>body.querySelector(s)
draw(el('canvas'),link);el('a').href=el('canvas').toDataURL()
el('#copyLink').onclick=async()=>{try{await navigator.clipboard.writeText(link);el('#copyLink').textContent='Ссылка скопирована'}catch{el('#roomMsg').textContent=link}}
let active,rows,version=0
function paint(d){active=d.active;rows=d.rows
el('#regToggle').textContent=active?'Закрыть регистрацию':'Открыть регистрацию';el('details').hidden=!active;el('#regLabel').textContent=active?'Регистрация открыта':'Регистрация закрыта'
el('#peopleCount').textContent='Участники · '+rows.length;el('#regCert').disabled=!rows.length
el('#peopleTable').innerHTML=rows.length?'<table><thead><tr><th>ФИО</th><th>Организация</th><th>Должность</th><th>Время регистрации</th><th>Способ</th></tr></thead><tbody>'+rows.map(r=>'<tr>'+[r.person,r.org,r.job,timeOf(r.added),r.source].map(t=>'<td>'+esc(t)+'</td>').join('')+'</tr>').join('')+'</tbody></table>':'<p>Пока никто не зарегистрировался.</p>'}
async function refresh(op='list'){let v=++version;try{let d=await api(op,e.qrKey,{active:!active});if(run===seq&&v===version){paint(d);el('#roomMsg').textContent=''}return d}catch(err){el('#roomMsg').textContent=err.message}}
paint(data);el('#regRefresh').onclick=()=>refresh();el('#regToggle').onclick=()=>refresh('toggle')
el('#regFile').onclick=async()=>{let d=await refresh();if(d)download(d.rows,e)}
el('#regCert').onclick=async()=>{const d=await refresh();if(d?.rows.length&&modal.open&&run===seq){modal.close();certificates.open(id,d.rows)}}
if(local){
 el('#regImport').onclick=()=>el('#regForms').click()
 el('#regForms').onchange=async ev=>{
  try{el('#importNote').textContent=await loadForms([...ev.target.files],e);await refresh()}catch(err){el('#importNote').textContent=err.message}finally{ev.target.value=''}
 }
}
wire(el('form'),e.qrKey,()=>refresh());timer=setInterval(()=>{if(!document.hidden&&modal.open)refresh()},10000)
}catch(err){body.textContent='Не удалось открыть регистрацию. '+err.message}}
async function exportList(id){
const e=findAI(id)
try{const d=await sync(e);await download(d.rows,e)}catch(err){alert(err.message)}}
return {show,roomURL,sync,joinId,join,exportList,list:id=>api('list',id)}
})()
