const checkin=(()=>{
const joinId=new URLSearchParams(location.search).get('join')
async function api(action,id,fields={}){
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
if(d.active)wire(target.querySelector('form'),joinId)}catch(err){target.textContent=err.message}}
function draw(canvas,url){
const qr=new QRCode(8,1);qr.addData(url);qr.make()
let n=qr.getModuleCount(),scale=16;canvas.width=canvas.height=(n+8)*scale
let c=canvas.getContext('2d');c.fillStyle='white';c.fillRect(0,0,canvas.width,canvas.height);c.fillStyle='black'
for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))c.fillRect((x+4)*scale,(y+4)*scale,scale,scale)}
function timeOf(t){return new Date(t).toLocaleString('ru-RU',{timeZone:'Asia/Almaty'})}
function download(rows,e){
const cell=v=>'"'+String(v).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"'
const csv=[['№','Мероприятие','Дата мероприятия','ФИО','Организация','Должность','Дата и время регистрации (РК)','Способ'],...rows.map((r,i)=>[i+1,e.title,e.date,r.person,r.org,r.job,timeOf(r.added),r.source])].map(row=>row.map(cell).join(';')).join('\r\n')
fileOut('Участники — '+e.title+'.csv',csv)}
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
let link=location.origin+'/?join='+e.qrKey
body.innerHTML=`<div class=regLayout><div class=regCode><canvas aria-label="QR-код регистрации"></canvas><a class=primary download="QR-${e.id}.png">Скачать QR-код PNG</a><p><a target="_blank" rel=noopener href="${link}">Открыть форму участника</a></p><button id=copyLink>Копировать ссылку</button><small>Для регистрации нужен доступ к закрытому демо.</small></div><div><h3 id=regLabel></h3><p>После сканирования участник заполняет форму. Список обновляется каждые 10 секунд.</p><div class="flex wrap"><button id=regToggle></button><button id=regRefresh>Обновить</button></div><details><summary>Добавить участника вручную</summary>${form()}</details><p role=status id=roomMsg></p></div></div><div class="between wrap"><h2 id=peopleCount></h2><button class=primary id=regFile>Скачать список участников (CSV)</button></div><div id=peopleTable></div>`
const el=s=>body.querySelector(s)
draw(el('canvas'),link);el('a').href=el('canvas').toDataURL()
el('#copyLink').onclick=async()=>{try{await navigator.clipboard.writeText(link);el('#copyLink').textContent='Ссылка скопирована'}catch{el('#roomMsg').textContent=link}}
let active,rows,version=0
function paint(d){active=d.active;rows=d.rows
el('#regToggle').textContent=active?'Закрыть регистрацию':'Открыть регистрацию';el('details').hidden=!active;el('#regLabel').textContent=active?'Регистрация открыта':'Регистрация закрыта'
el('#peopleCount').textContent='Участники · '+rows.length;el('#regFile').disabled=!rows.length
el('#peopleTable').innerHTML=rows.length?'<table><thead><tr><th>ФИО</th><th>Организация</th><th>Должность</th><th>Время регистрации</th><th>Способ</th></tr></thead><tbody>'+rows.map(r=>'<tr>'+[r.person,r.org,r.job,timeOf(r.added),r.source].map(t=>'<td>'+esc(t)+'</td>').join('')+'</tr>').join('')+'</tbody></table>':'<p>Пока никто не зарегистрировался.</p>'}
async function refresh(op='list'){let v=++version;try{let d=await api(op,e.qrKey,{active:!active});if(run===seq&&v===version){paint(d);el('#roomMsg').textContent=''}return d}catch(err){el('#roomMsg').textContent=err.message}}
paint(data);el('#regRefresh').onclick=()=>refresh();el('#regToggle').onclick=()=>refresh('toggle')
el('#regFile').onclick=async()=>{let d=await refresh();if(d)download(d.rows,e)}
wire(el('form'),e.qrKey,()=>refresh());timer=setInterval(()=>{if(!document.hidden&&modal.open)refresh()},10000)
}catch(err){body.textContent='Не удалось открыть регистрацию. '+err.message}}
async function exportList(id){
const e=findAI(id)
try{const d=await api('list',e.qrKey);if(d.rows.length)download(d.rows,e);else alert('В списке пока нет участников. Откройте «QR и участники» для регистрации.')}catch(err){alert(err.message)}}
return {show,sync,joinId,join,exportList}
})()
