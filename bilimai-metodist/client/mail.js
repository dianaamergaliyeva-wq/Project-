const mailAreas=r=>r===14?['Кызылжарский район','Есильский район','Тайыншинский район','Аккайынский район']:['Район № 1','Район № 2','Район № 3']
let mailArea=Number(localStorage.mailArea||0)
const schoolMail=()=>notices().filter(({m})=>m.target==='school'&&m.to.includes(school))
const readIndex=m=>m.target==='school'?school:m.target==='area'?mailArea:district
const postedDocs=m=>m.docs?.length?'<div class=postDocs>'+filesOf(m.docs)+'</div>':''
function mailControl(e){
const f=document.getElementById('eventSheet'),actions=f.querySelector('.actions')
let docs=[...(e.docs||[])],target='',busy=false
actions.insertAdjacentHTML('beforebegin',`<section class=dispatch>
<button type=button data-files><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11 12 20A6 6 0 0 1 3.5 11.5L13 2a4 4 0 0 1 6 6l-9 9a2 2 0 0 1-3-3l8-8"/></svg>Приложить документы</button>
<input type=file multiple hidden accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.png,.jpg,.jpeg,.zip,.txt,.csv">
<div data-docs></div><small role=status></small>
<div class=mailBtns><button type=button data-to=area>Отправить уведомление районам</button><button type=button data-to=school>Отправить уведомление ${mode?'колледжам':'школам'}</button></div>
<div data-compose hidden></div></section>`)
const box=f.querySelector('.dispatch'),u=box.querySelector('input'),list=box.querySelector('[data-docs]'),note=box.querySelector('small'),panel=box.querySelector('[data-compose]')
function showDocs(){
list.innerHTML=docs.map((d,i)=>`<div class=between>${filesOf([d])}<button type=button class=plain data-del="${i}">Убрать</button></div>`).join('')
list.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{docs.splice(+b.dataset.del,1);showDocs()})
}
showDocs()
box.querySelector('[data-files]').onclick=()=>u.click()
u.onchange=async()=>{
if(!u.files.length)return
busy=true;u.disabled=true;note.textContent='Загрузка…'
try{let data=new FormData()
for(const file of u.files){if(!file.size)throw Error();data.append('Скачать',file)}
docs.push(...await keepFiles(data));showDocs();note.textContent='Документы будут сохранены в карточке и приложены к уведомлению.'}
catch{note.textContent='Не удалось добавить документы. Проверьте размер файлов и доступное место.'}
finally{u.value='';busy=false;u.disabled=false}}
let region=district
function choose(kind){
const prev=panel.querySelector('textarea')?.value
target=kind
box.querySelectorAll('[data-to]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.to===kind))
panel.hidden=!kind
if(!kind){panel.innerHTML='';return}
const area=kind==='area'
panel.innerHTML=`<b>${area?'Районные отделы образования':mode?'Колледжи':'Школы'}</b>
${area?'<label>Регион<select>'+opts(regions,regions[region])+'</select></label>':''}
<label class=checkAI><input type=checkbox>Выбрать всех</label><div class=regionAI></div>
<label>Текст уведомления<textarea rows=4></textarea></label><small>Название, дата, время, место и все приложенные документы войдут в уведомление. Демоадресаты видны только в этом браузере.</small>
<div role=alert class=danger></div><div class=flex><button class=primary type=button id=postNow>Сохранить и отправить</button><button type=button data-cancel>Отмена</button></div>`
panel.querySelector('textarea').value=prev??('Приглашаем принять участие в мероприятии. '+(f.elements.description.value||'')).trim()
const all=panel.querySelector('input'),grid=panel.querySelector('.regionAI')
function recipients(){
all.checked=all.indeterminate=false
grid.innerHTML=(area?mailAreas(region):orgs()).map((name,i)=>`<label class=checkAI><input type=checkbox value="${i}">${esc(name)}</label>`).join('')
}
recipients()
if(area)panel.querySelector('select').onchange=ev=>{region=ev.target.selectedIndex;recipients()}
all.onchange=()=>grid.querySelectorAll('input').forEach(c=>c.checked=all.checked)
grid.onchange=()=>{const n=grid.querySelectorAll(':checked').length;all.checked=n===grid.children.length;all.indeterminate=n>0&&!all.checked}
panel.querySelector("#postNow").onclick=()=>{confirmed=true;try{f.requestSubmit()}finally{confirmed=false}}
panel.querySelector('[data-cancel]').onclick=()=>choose('')
panel.scrollIntoView({block:'nearest'})
}
box.querySelectorAll('[data-to]').forEach(b=>b.onclick=()=>choose(b.dataset.to))
let confirmed=false;const save=f.onsubmit
f.onsubmit=ev=>{
ev.preventDefault()
if(busy){note.textContent='Дождитесь загрузки файлов.';return}
const posting=confirmed
if(posting){
const to=Array.from(panel.querySelectorAll('.regionAI input:checked'),c=>+c.value),msg=panel.querySelector('textarea').value.trim()
if(!to.length||!msg){panel.querySelector('[role=alert]').textContent='Выберите получателей и заполните текст уведомления.';return}
const {title,type,date,time,endTime,place}=Object.fromEntries(new FormData(f))
e.messages.push({id:Date.now(),target,region,to,msg,docs:docs.slice(),read:[],snapshot:{title,type,date,time,endTime,place}})
if(target==='area'){district=region;mailArea=to[0];localStorage.mailArea=mailArea;localStorage.bilimRegion=region}else school=to[0]
}
e.docs=docs;save(ev)
if(posting)moveAI(2)
}
}
function mailDetail(m){
const area=m.target==='area',org=m.target==='school',names=area?mailAreas(m.region):org?orgs():regions
return `<div class=itemAI>${aiInfo(m.snapshot)}<p>${lines(m.msg)}</p>${postedDocs(m)}<details open><summary>${area?'Районы · '+regions[m.region]:org?(mode?'Колледжи':'Школы'):'Регионы'} · Доставлено в демо — ${m.to.length} · Прочитано — ${m.read.length}</summary>${m.to.map(i=>'<p>'+names[i]+(m.read.includes(i)?' · Прочитано':' · Доставлено')+'</p>').join('')}</details></div>`
}
function mailItem(m){
return `<div class=box><small>От AI-методолога</small>${aiInfo(m.snapshot)}<p>${lines(m.msg)}</p>${postedDocs(m)}${m.read.includes(readIndex(m))?'Прочитано':button('Отметить прочитанным','markAI('+m.id+')','primary')}</div>`
}
