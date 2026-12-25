const tracks=[
[['Семинар','Вебинар','Круглый стол'],['Приказ или письмо-приглашение','Программа'],['Справка','Протокол','Фото- и видеоотчёт','Сертификаты']],
[['Конкурс','Олимпиада','Олимпиада (Онлайн)','Олимпиада (Офлайн)','Фестиваль','Хакатон','Чемпионат'],['Приказ','Положение','Состав жюри'],['Справка','Листы оценивания','Протокол','Фото- и видеоотчёт','Сертификаты','Дипломы']],
[['Конференция','Саммит','Форум'],['Письмо-приглашение','Концепция','Программа'],['Справка','Протокол','Фото- и видеоотчёт','Сертификаты','Дипломы (при наличии)','Материалы для публикации сборника']]]
const route=x=>{if(['Гранд-турнир','Конкурс профессионального мастерства','Дебаты','Олимпиадная школа'].includes(x.type))return x.type==='Олимпиадная школа'?0:1
if(['Встреча','Интервью','Экскурсия'].includes(x.type))return 0
let i=tracks.findIndex(t=>t[0].includes(x.type));return i<0?null:i}
let flowId=0,step=0,school=0,inboxTab=0,opened=0,hint=''
const orgs=()=>mode?['Колледж технологий','Политехнический колледж','Колледж сервиса']:['Школа № 12','Гимназия № 9','Школа-лицей № 3','Школа № 28']
const eligible=()=>all().filter(x=>route(x)!=null)
const current=()=>eligible().find(x=>x.id===flowId)
const save=()=>localStorage.setItem(methodKey(),JSON.stringify(data))
const init=x=>x.flow??={invites:[],apps:[],docs:{},place:x.type==='Вебинар'?'Онлайн':'Методический центр',deadline:x.date,extra:'',stage:0}
const lines=(s)=>esc(s).replaceAll('\n','<br>')
const when=x=>fmt(x.date,{day:'numeric',month:'long',year:'numeric'})+' · '+x.time
const button=(t,fn,c='')=>`<button type="button" class="${c}" onclick="${fn}">${t}</button>`
const fieldBox=(t,k,v='',type='text',req=true)=>`<label>${t}<input type="${type}" name="${k}" value="${esc(v)}" ${req?'required':''} maxlength="180"></label>`
const labelTag=(s,c='')=>`<span class="tag ${c}">${esc(s)}</span>`
const stages=['Документы','Приглашения','Заявки','Регистрация QR','Проведение','Итоги']
const msgs=()=>eligible().filter(x=>x.flow?.invites.some(i=>i.org===school)).sort((a,b)=>b.flow.invites.find(i=>i.org===school).stamp-a.flow.invites.find(i=>i.org===school).stamp)
const unread=()=>schoolMail().filter(({m})=>!m.read.includes(school)).length+msgs().filter(x=>!x.flow.invites.find(i=>i.org===school).read).length
function openFlow(id,k=0){flowId=id||eligible().find(x=>x.flow?.apps.some(a=>!a.status))?.id||0;step=k;go(6)}
function orgView(n=school){correcting='';school=n;opened=0;inboxTab=0;go(7)}
function redraw(t=''){hint=t;render()}
function eventNav(){
let org=page===7;frame(org?2:1)
if(school>=orgs().length)school=0
let n=unread(),counter=n?`<span class=badge>${n}</span>`:''
let pending=eligible().reduce((v,x)=>v+(x.flow?.apps.filter(a=>a.status===0).length||0),0)
let nav=side.querySelector('nav')
let navBtn=`<div class=entry>${button(icon(2)+'Мероприятия и заявки'+(pending?`<span class=badge>${pending}</span>`:''),'openFlow(0)',page===6?'active':'')}${button(icon(13)+'Кабинет организации'+counter,'orgView()')}</div>`
if(org){
nav.innerHTML=`<div class=label>Организация</div>${button(icon(13)+'Уведомления'+counter,'orgView()',inboxTab===0?'active':'')}${button(icon(3)+'Мои заявки','inboxTab=1;opened=0;render()',inboxTab===1?'active':'')}${button(icon(5)+'Мои документы','inboxTab=2;opened=0;render()',inboxTab===2?'active':'')}<div class=entry>${button(icon(0)+'Кабинет методиста','openFlow(flowId,2)')}</div>`
head.querySelector('b').textContent=scopeRoles()[2]
head.querySelector('.profile').innerHTML=`<b>${orgs()[school]}</b><small>Заместитель директора</small>`
head.querySelector('.avatar').innerText=mode?'КО':'ОШ'
}else nav.insertAdjacentHTML('beforeend',navBtn)
head.querySelectorAll('.switch button').forEach((b,i)=>b.onclick=()=>setScope(i,learner))

head.querySelector('.avatar').insertAdjacentHTML('beforebegin',backBtn)
side.querySelector('nav').insertAdjacentHTML('afterbegin','<div class=scopeTag>'+scopeLabel()+'</div>')
if(org)head.querySelector('.switch').hidden=true
if(!org){
nav.insertAdjacentHTML('afterbegin',button(icon(13)+'От АИ-методолога '+(newCount()?'<span class=badge>'+newCount()+'</span>':''),'go(10)',page===10?'active':''))
head.querySelector('b').textContent=roles[1]
nav.querySelector('.entry').insertAdjacentHTML('beforebegin',button(icon(4)+'Аналитика','go(11)',page===11?'active':''))
if([3,4,5,10,11].includes(page))createShortcut(false)
if(page===11){insights.show(false);return true}
if(page===10){inboxAI();return true}
}
if(page<6)return false
app.innerHTML=`<div class=flow>${org?organization():method()} </div>`
hint=''
return true
}
function method(){
let list=eligible(),x=current()||list.find(x=>x.date>='2026-12-23'&&!done(x)&&!x.flow?.stage)||list.at(-1)
let top=`<div class=between><div><h1>Мероприятия и заявки</h1><small>Кабинет методиста · ${mode?'ТиПО':'ОШ'}</small></div>${button(icon(6)+'Создать мероприятие','edit()','primary')}</div>`
if(!x)return top+'<div class="box">Создайте семинар, конкурс или конференцию.</div>'
flowId=x.id
let f=init(x),g=route(x),a=f.apps
return top+`<div class=box><div class=between><select class=evtitle aria-label="Мероприятие" onchange="openFlow(+this.value)">${list.map(y=>`<option value="${y.id}" ${y===x?'selected':''}>${y.type} · ${esc(y.title)} · ${fmt(y.date)}</option>`).join('')}</select>${button('Карточка','edit(flowId)')}</div>
<small>${x.type} · ${when(x)} · ${esc(x.owner)}</small>
${note(g)?`<div class=info><b>Рекомендация АИ-методолога</b><br>${lines(note(g))}</div>`:""}${dash(f)}<div class=steps>${stages.map((v,i)=>button(`<span>${i+1}</span>${v}${i===2?' ('+a.length+')':''}`,`step=${i};render()`,i===step?'here':lock(x,f,i)?'blocked':i===0&&reviewed(x,f)||i===1&&f.invites.length||i===2&&accepted(f).length||i===3&&present(f).length||i===4&&f.approved?'ready':'')).join('')}</div></div>
${hint?`<div role=status class=info>${esc(hint)}</div>`:''}
<div class=box>${stageBody(x,f,g)}</div>`
}
function fileOut(name,t){let link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['\ufeff'+t],{type:'text/plain;charset=utf-8'}));link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1500)}
function invitePanel(x,f,g){
let stop=done(x)||f.stage>0
return `<h2>Приглашение организациям</h2>${tracks[g][1].map(k=>paper(k,f.docs[k])).join('')}<div class=muted>Сообщение появится в выбранных демо-кабинетах. Внешней рассылки нет.</div>
${stop?'<p>Приём заявок закрыт.</p>':`<form onsubmit="sendInv(event)"><div class=fields>
<div class="wide info">${esc(f.place)} · Приём до ${fmt(f.deadline)}</div><label class=wide>Сообщение<textarea required name=msg rows=3>${esc(f.message||'Приглашаем принять участие в мероприятии «'+x.title+'». Просим направить заявку от вашей организации.')}</textarea></label>
${builder(f,g)}<div class="wide between"><b>Получатели</b>${button('Выбрать все',"this.form.querySelectorAll('[name=recipient]').forEach(c=>c.checked=true)",'plain link')}</div>
${orgs().map((o,i)=>`<label class=org><input name=recipient type=checkbox value="${i}">${o}</label>`).join('')}</div><p class=danger id=err role=alert></p><button class=primary>Отправить приглашение</button></form>`}
${f.invites.length?'<hr><h3>Отправленные приглашения</h3>'+f.invites.map(i=>`<div class="between item"><div>${orgs()[i.org]}<small>${i.read?'Прочитано':'Доставлено'} · ${esc(i.place)} · до ${fmt(i.deadline)}</small></div>${button('Открыть кабинет',`orgView(${i.org})`)}</div>`).join(''):''}`
}
function sendInv(e){
e.preventDefault();let fd=new FormData(e.target),x=current(),f=x.flow,ids=fd.getAll('recipient').map(Number),m=fd.get('msg').trim(),p=f.place,d=f.deadline
if(!reviewed(x,f)||f.stage||done(x))return errorMsg('Проверьте документы и статус мероприятия.');if(!ids.length||!p||!m||d>x.date||d<'2026-12-23'||x.date<'2026-12-23')return document.getElementById('err').textContent='Выберите получателей и укажите сообщение, место и срок от 23.12.2026 до даты мероприятия.'
if(!f.invites.length){f.questions=fd.get('questions').split('\n').map(v=>v.trim()).filter(Boolean);f.options=fd.getAll('opt').map(Number)}f.message=m
for(let org of ids){let i=f.invites.find(a=>a.org===org);if(!i){i={org};f.invites.push(i)}Object.assign(i,{read:false,stamp:Date.now(),message:m,place:p,deadline:d,docs:{...f.docs}})}
school=ids[0];save();redraw('Приглашение доставлено в кабинеты организаций • '+ids.length+'. Откройте «Кабинет организации», чтобы подать заявку.');window.scrollTo(0,0)
}
const statuses=['На рассмотрении','Подтверждена','На исправлении']
function statusOf(a){return labelTag(a.arrived?'Участие отмечено':statuses[a.status],a.status===1?'good':'warn')}
function organization(){
let list=msgs(),x=list.find(x=>x.id===opened)
let top=`<div class=between><div><h1>Кабинет заместителя директора</h1><small>Демонстрационные данные · 23 декабря 2026 г.</small></div><select aria-label="Организация" onchange="orgView(+this.value)">${opts(orgs(),orgs()[school])}</select></div><div class=flex>${button('Уведомления ('+unread()+')','orgView()',!inboxTab?'primary':'')}${button('Мои заявки','inboxTab=1;opened=0;render()',inboxTab===1?'primary':'')}${button('Мои документы','inboxTab=2;opened=0;render()',inboxTab===2?'primary':'')}</div>${hint?`<div class=info role=status>${esc(hint)}</div>`:''}`
if(inboxTab===2)return top+myDocs(list)
if(!x){
let cards=list.map(x=>{let f=x.flow,i=f.invites.find(b=>b.org===school),a=f.apps.filter(b=>b.org===school)
if(inboxTab&&!a.length)return ''
return `<div class=box><div class=between>${labelTag(x.type)}${!i.read?labelTag('Новое','good'):''}</div><h2 style="margin:12px 0 4px">${esc(x.title)}</h2><p class=muted>${when(x)} · ${esc(i.place)}</p>${inboxTab?'':`<div class=info>${lines(i.message)}</div>`}${a.map(b=>`<div class="between item">${esc(b.person)} ${statusOf(b)}</div>`).join('')}<div class=between style="margin-top:16px"><small>Заявки до ${fmt(i.deadline)}</small>${button(inboxTab?'Посмотреть заявку':'Открыть приглашение',`readMsg(${x.id})`,'primary')}</div></div>`}).join('')
if(!inboxTab)cards=schoolMail().map(({m})=>mailItem(m)).join("")+cards
return top+(cards||`<div class=box><h2>${inboxTab?'Пока нет заявок':'Пока нет приглашений'}</h2><p class=muted>${inboxTab?'Откройте приглашение в уведомлениях и заполните форму.':'В демо можно отправить приглашение этой организации от имени методиста.'}</p>${button(inboxTab?'К уведомлениям':'Перейти к приглашениям',inboxTab?'orgView()':'openFlow(flowId,1)')}</div>`)
}
let f=x.flow,g=route(x),i=f.invites.find(b=>b.org===school),a=f.apps.filter(b=>b.org===school)
return top+`<div class=box><h2>${esc(x.title)}</h2><p class=muted>${x.type} · ${when(x)} · ${esc(i.place)}<br>Отправитель — ${esc(x.owner)} · Заявки до ${fmt(i.deadline)}</p><p class=info>${lines(i.message)}</p>
${tracks[g][1].filter(k=>i.docs?.[k]).map(k=>`<details class=item><summary>${k}</summary>${lines(i.docs[k])}</details>`).join('')}
${a.map(b=>`<div class=item><div class=between><b>${esc(b.person)}</b>${statusOf(b)}</div>${detail(b,f)}${awards(x,b)}${b.status===2&&!f.stage?button('Исправить заявку',`correcting='${b.code}';render();document.getElementById('applyForm').scrollIntoView()`):''}<small>${esc(b.note||'')}</small>${b.status===1?button('Показать QR-код',`ticket('${b.code}')`):''}</div>`).join('')}</div>
${done(x)||f.stage||i.deadline<'2026-12-23'?'<div class=box>Приём заявок завершён.</div>':`<details id=applyForm class=box ${a.length&&!correcting?'':'open'}><summary>${a.length?'Добавить участника':'Заявка на участие'}</summary><form onsubmit="applyOrg(event)"><div class=fields>
${orgFields(x,f,g)}</div><div id=err class=danger role=alert></div><button class=primary>Подать заявку</button></form></details>`}`
}
function readMsg(id){correcting='';opened=flowId=id;current().flow.invites.find(i=>i.org===school).read=true;save();render()}
function decide(j,status){let f=current().flow,a=f.apps[j],note=status===2?prompt('Что следует исправить?')?.trim():'Заявка подтверждена методистом'
if(!note)return
Object.assign(a,{status,note});Object.assign(f.invites.find(i=>i.org===a.org),{read:false,stamp:Date.now()});school=a.org;save();redraw('Статус обновлён в кабинете организации.')}
function ticket(code){
let a=current().flow.apps.find(a=>a.code===code),qr=new QRCode(1,1);qr.addData(code);qr.make()
let path=''
for(let i=0;i<21;i++)for(let j=0;j<21;j++)if(qr.isDark(i,j))path+=`M${j} ${i}h1v1h-1z`
dlg.innerHTML=`<div class=between><h2>Билет участника</h2>${button(icon(10),'dlg.close()')}</div><center><p>${esc(current().title)}</p><small>${esc(a.person)} · ${orgs()[a.org]}</small><svg class=ticket viewBox="-4 -4 29 29" shape-rendering="crispEdges"><path d="${path}"/></svg><b>${code}</b><small>Покажите QR-код на регистрации или назовите код.</small></center>`;dlg.showModal()
}
function attendance(x,f){
let a=f.apps.filter(b=>b.status===1)
return `<div class=between><h2>Список участников</h2>${labelTag('Пришли '+a.filter(b=>b.arrived).length+' из '+a.length)}</div><p class=muted>Наведите камеру на QR-код или введите код с билета. Для демонстрации можно отметить явку вручную.</p>
${!done(x)&&!f.stage?`<form class=flex onsubmit="event.preventDefault();mark(this.code.value.trim().toUpperCase())"><input class=grow name=code placeholder="Код с билета" required><button class=primary>Зарегистрировать</button>${button('Камера','scanQR()')}</form>`:''}
${a.map(b=>`<div class="between item"><div>${esc(b.person)}<small>${orgs()[b.org]}</small></div><div class=flex>${button('QR-код',`ticket('${b.code}')`)}${b.arrived?labelTag('Присутствует','good'):!done(x)&&!f.stage?button('Отметить явку',`mark('${b.code}')`):'Не отмечен'}</div></div>`).join('')||'<p>Сначала подтвердите заявки.</p>'}
${a.length?button('Скачать список CSV','roster()'):''}`
}
function roster(){let f=current().flow,rows=[['Организация','ФИО','Должность','Роль / номинация','Тема','Явка',...(f.options||[]).map(i=>formFields[i]),...(f.questions||[])],...accepted(f).map(a=>[orgs()[a.org],a.person,a.job,a.part||'',a.topic||'',a.arrived?'Да':'Нет',...(f.options||[]).map(i=>a['field'+i]||''),...(f.questions||[]).map((v,i)=>a['question'+i]||'')])];fileOut('Участники.csv',rows.map(r=>r.map(v=>'"'+v.replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(';')).join('\r\n'))}
function mark(code){let b=current().flow.apps.find(a=>a.status===1&&a.code===code)
if(current().flow.stage)return;if(!b)return redraw('Код не найден среди подтверждённых заявок.')
if(b.arrived)return redraw('Участник уже зарегистрирован.')
b.arrived=true;save();redraw('Явка отмечена. '+b.person)}

const present=f=>f.apps.filter(a=>a.status===1&&a.arrived)
const accepted=f=>f.apps.filter(a=>a.status===1)
const pendingCount=f=>f.apps.filter(a=>!a.status).length
const reviewed=(x,f)=>f.prepared&&tracks[route(x)][1].every(k=>f.docs[k]?.trim())&&(route(x)!==1||f.jury?.length)
const showStep=n=>{step=n;redraw();window.scrollTo(0,0)}
const nextBtn=(n,t)=>button(t,`showStep(${n})`,'primary')
function dash(f){
return '<div class=stats>'+[[f.invites.length,'Приглашено организаций'],[f.apps.length,'Подано заявок'],[accepted(f).length,'Подтверждено'],[present(f).length,'Присутствуют']].map(([v,t])=>`<div><b>${v}</b>${t}</div>`).join('')+'</div>'
}
function lock(x,f,i){
if(!i)return ''
if(i===4&&(f.stage===2||done(x)))return ''
if(i===5)return f.stage===2||done(x)?'':'Сначала завершите мероприятие.'
if(i>=1&&!reviewed(x,f)&&!done(x)&&f.stage!==2)return 'Подготовьте и сохраните документы на первом этапе.'
if(i>=2&&!f.invites.length)return 'Сначала пригласите организации.'
if(i>=3&&!accepted(f).length)return 'Сначала подтвердите хотя бы одну заявку.'
if(i===4&&pendingCount(f))return 'Рассмотрите все поступившие заявки.'
if(i===4&&!present(f).length)return 'Сначала отметьте явку хотя бы одного участника.'
return ''
}
function stageBody(x,f,g){
let warn=lock(x,f,step)
if(warn){let back=step===5?4:step===1||!reviewed(x,f)?0:!f.invites.length?1:pendingCount(f)||!accepted(f).length?2:3
return `<h2>${stages[step]}</h2><div class=info>${warn}</div>${nextBtn(back,stages[back])}`}
return [prepare,invitePanel,applications,attendance,conduct,results][step](x,f,g)
}
const textarea=(t,k,v='',req=true,r=3)=>`<label class=wide>${esc(t)}<textarea name="${k}" rows="${r}" ${req?'required':''}>${esc(v)}</textarea></label>`
const errorMsg=t=>{let b=document.getElementById('err');if(b){b.textContent=t;b.scrollIntoView({block:'center'})}else alert(t)}
const headerOf=x=>[x.type+' «'+x.title+'»',when(x),x.flow.place,'Ответственный: '+x.owner].join('\n')
function prepare(x,f,g){
let ks=tracks[g][1],frozen=f.prepared&&f.invites.length||f.stage===2||done(x)
if(frozen)return `<h2>Документы мероприятия</h2>${ks.map(k=>paper(k,f.docs[k]||'Документ отсутствует в прежней версии демо.')).join('')}${!done(x)&&!f.stage?nextBtn(1,'К приглашениям'):''}`
let fields=[['Основание, цель и условия участия','Порядок выступлений и обсуждения'],['Основание и ответственные','Правила допуска, сроки и порядок оценки','Члены жюри'],['Условия участия','Тема, аудитория и цель','Пленарная часть и работа секций']][g]
let v=f.inputs||[g===2?'Приглашаем выступить с докладом или принять участие в качестве слушателя.':g===1?'Организовать мероприятие в указанный срок. Утвердить положение и состав жюри.':'Приглашаем педагогов принять участие. Цель — '+x.goal,g===1?'К участию допускаются зарегистрированные участники. Каждый член жюри оценивает работы по критериям. Итог — среднее арифметическое сумм баллов. При равенстве баллов присуждается одинаковое место.':g===2?x.goal:x.time+' — открытие и выступления.\nПрактическая часть, вопросы и обратная связь.',g===2?x.time+' — открытие.\nРабота секций и обсуждение материалов.\nПринятие резолюции.':'']
return `<div class=between><h2>Подготовка документов</h2>${labelTag(f.prepared?'Комплект сохранён':'Черновик',f.prepared?'good':'warn')}</div>
<p class=muted>Данные из карточки уже заполнены. Проверьте текст перед отправкой. После первой рассылки комплект фиксируется.</p>
<form onsubmit="prepSave(event)"><div class=fields>${fieldBox('Место или ссылка','place',f.place)}${fieldBox('Срок подачи заявки','deadline',f.deadline,'date')}
${ks.map((k,i)=>g===1&&i===2?'':textarea(k+' — '+fields[i].toLowerCase(),'v'+i,v[i])).join('')}
${g===1?textarea('Состав жюри • по одному ФИО в строке','jury',(f.jury||[]).join('\n'))+textarea('Критерии • по одному в строке, каждый от 0 до 10 баллов','crit',(f.criteria||['Содержание','Практическая ценность','Презентация']).join('\n')):''}
</div><p id=err role=alert class=danger></p><div class=actions><button class=primary>Сохранить комплект и продолжить</button></div></form>${f.prepared?ks.map(k=>paper(k,f.docs[k])).join(''):''}`
}
function prepSave(e){
e.preventDefault();let x=current(),f=x.flow,g=route(x),d=Object.fromEntries([...new FormData(e.target)].map(([k,v])=>[k,v.trim()]))
if(Object.values(d).some(v=>!v)||d.deadline>x.date||d.deadline<'2026-12-23')return errorMsg('Заполните поля. Укажите срок с 23.12.2026 по дату события.')
let split=v=>v.split('\n').map(k=>k.trim()).filter(Boolean)
if(g===1){let j=split(d.jury),c=split(d.crit);if(new Set(j).size!==j.length||new Set(c).size!==c.length)return errorMsg('Уберите повторяющиеся имена или критерии.');f.jury=j;f.criteria=c}
Object.assign(f,{place:d.place,deadline:d.deadline,inputs:[d.v0,d.v1,d.v2||d.jury],prepared:true})
tracks[g][1].forEach((k,i)=>f.docs[k]=[k.toUpperCase(),headerOf(x),'Заявки до '+fmt(f.deadline),f.inputs[i],g===1&&i===1?'Критерии (0–10 баллов): '+f.criteria.join(', '):''].filter(Boolean).join('\n\n'))
for(let i of f.invites)i.docs={...f.docs};save();showStep(f.stage===1?4:1)
}
const formFields=['Предмет','Квалификационная категория','Телефон','Район и населённый пункт','БИН организации']
function builder(f,g){
return `<div class="wide panel"><h3>Форма регистрации</h3><small>Обязательные поля — организация, ФИО, должность и почта. ${g===1?'Предусмотрена загрузка работы и протокольного решения.':g===2?'Докладчики могут приложить статью и презентацию.':''}</small><p style="margin:12px 0">Дополнительные поля</p><div class=fieldrow>${formFields.map((k,i)=>`<label class=org><input type=checkbox name=opt value="${i}" ${f.options?.includes(i)?'checked':''} ${f.invites.length?'disabled':''}>${k}</label>`).join('')}</div>
${textarea('Свои вопросы • по одному в строке','questions',(f.questions||[f.extra]).join('\n'),false,2).replace('name="questions"',f.invites.length?'name="questions" readonly':'name="questions"')}</div>`
}
function dbFile(file,key){
return new Promise((resolve,reject)=>{let req=indexedDB.open('bilimai-demo-files',1)
req.onupgradeneeded=()=>req.result.createObjectStore('files')
req.onerror=()=>reject(req.error)
req.onsuccess=()=>{let db=req.result,tx=db.transaction('files',file?'readwrite':'readonly'),store=tx.objectStore('files'),q=file?store.put(file,key):store.get(key);tx.oncomplete=()=>{resolve(q.result);db.close()};tx.onabort=()=>reject(tx.error)}})
}
async function keepFiles(fd){
let arr=[]
for(let [k,v] of fd)if(v instanceof File&&v.size){let key=crypto.randomUUID();await dbFile(v,key);arr.push({key,name:v.name,kind:k})}
return arr
}
async function fetchFile(key){
let b=await dbFile(null,key).catch(()=>null);if(!b)return alert('Файл недоступен в этом браузере.')
let l=document.createElement('a');l.href=URL.createObjectURL(b);l.download=b.name;l.click();setTimeout(()=>URL.revokeObjectURL(l.href),5000)
}
const filesOf=(a=[])=>a.map(o=>button(esc(o.kind+' · '+o.name),`fetchFile('${o.key}')`,'plain link')).join('')
const upload=(name,multi=false)=>`<label>${name}<input type=file name="${name}" ${multi?'multiple accept="image/*,video/*"':''}></label>`
let correcting=''
function orgFields(x,f,g){
let a=f.apps.find(a=>a.code===correcting&&a.org===school&&a.status===2)||{}
return `<input type=hidden name=previous value="${a.code||''}"><label>Организация<input readonly value="${orgs()[school]}"></label>${fieldBox('ФИО участника','person',a.person)}${fieldBox('Должность','job',a.job)}${fieldBox('Электронная почта','email',a.email,'email')}
${(f.options||[]).map(i=>fieldBox(formFields[i],'field'+i,a['field'+i])).join('')}
${g===1?fieldBox(x.type==='Хакатон'?'Название команды':'Номинация','part',a.part)+(x.type==='Хакатон'?textarea('Состав команды','team',a.team)+fieldBox('Наставник','mentor',a.mentor,'text',false)+textarea('Описание проекта','project',a.project):'')+fieldBox('Реквизиты решения (при наличии)','protocol',a.protocol,'text',false)+upload('Протокольное решение')+upload('Конкурсная работа'):g===2?`<label>Роль<select name=part>${opts(['Слушатель','Докладчик','Модератор'],a.part)}</select></label>`+fieldBox('Тема для докладчика','topic',a.topic,'text',false)+upload('Статья')+upload('Презентация'):''}
${(f.questions||[f.extra].filter(Boolean)).map((v,i)=>fieldBox(esc(v),'question'+i,a['question'+i])).join('')}
${a.code?'<div class="wide info">При повторной подаче ранее загруженные файлы сохраняются, если не выбраны новые.</div>':''}`
}
async function applyOrg(e){
e.preventDefault();let el=e.target,fd=new FormData(el),x=current(),f=x.flow,org=school,a=Object.fromEntries([...fd].filter(([k,v])=>typeof v==='string').map(([k,v])=>[k,v.trim()]))
if([...el.querySelectorAll('[required]')].some(q=>!q.value.trim())||a.part==='Докладчик'&&!a.topic)return errorMsg('Заполните обязательные поля. Для докладчика укажите тему.')
if(f.apps.some(b=>b.org===org&&b.email.toLowerCase()===a.email.toLowerCase()&&b.status!==2))return errorMsg('Заявка с такой почтой уже подана.')
let old=f.apps.find(b=>b.code===a.previous&&b.org===org&&b.status===2)
e.submitter.disabled=true
try{let files=await keepFiles(fd);if(!el.isConnected)return
files.push(...(old?.files||[]).filter(b=>!files.some(k=>k.kind===b.kind)))
let rec={...a,status:0,org,code:old?.code||crypto.randomUUID().slice(0,8).toUpperCase(),arrived:false,files}
if(old)Object.assign(old,rec,{note:'Повторная подача'});else f.apps.push(rec)
save();correcting='';inboxTab=1;opened=0;redraw('Заявка отправлена методисту. После подтверждения появится QR-билет.');window.scrollTo(0,0)
}catch{errorMsg('Не удалось сохранить заявку. Проверьте свободное место в браузере.');el.querySelector('button').disabled=false}
}
function detail(a,f){
return `<small>${[a.job,a.email,a.part,a.topic,a.protocol,a.team,a.mentor,a.project,a.answer,...(f.options||[]).map(i=>formFields[i]+': '+(a['field'+i]||'—')),...(f.questions||[]).map((t,i)=>t+': '+(a['question'+i]||'—'))].filter(Boolean).map(esc).join(' · ')}</small><div class=actions>${filesOf(a.files)}</div>`
}
function applications(x,f){
return `<div class=between><h2>Заявки организаций</h2>${nextBtn(3,'К регистрации')}</div>`+(f.apps.map((a,i)=>`<div class=item><div class=between><b>${esc(a.person)} · ${orgs()[a.org]}</b>${statusOf(a)}</div>${detail(a,f)}<small>${esc(a.note)}</small><div class=actions>${!a.status&&!f.stage?button('Подтвердить',`decide(${i},1)`,'primary')+button('Вернуть на исправление',`decide(${i},2)`):''}${a.status===1?button('QR-билет',`ticket('${a.code}')`):''}${button('Открыть кабинет',`orgView(${a.org})`)}</div></div>`).join('')||'<div class=info>Заявок пока нет. Переключитесь в кабинет приглашённой организации.</div>')
}

function scanQR(){
dlg.innerHTML=`<div class=between><h2>Регистрация по QR</h2>${button('Закрыть','dlg.close()')}</div><video playsinline muted autoplay></video><p id=cameraHint>Разрешите доступ к камере для чтения билета.</p>`;dlg.showModal()
let msg=dlg.querySelector('p'),video=dlg.querySelector('video'),stream,active=true
let end=()=>{active=false;stream?.getTracks().forEach(t=>t.stop())}
dlg.addEventListener('close',end,{once:true})
;(async()=>{try{
let detector=new BarcodeDetector({formats:['qr_code']})
stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}}})
if(!active)return end()
video.srcObject=stream;await video.play();msg.textContent='Наведите камеру на QR-код билета.'
while(active){let codes=await detector.detect(video);if(active&&codes.length){let v=codes[0].rawValue;end();dlg.close();mark(v.trim().toUpperCase());return}await new Promise(r=>setTimeout(r,250))}
}catch{end();msg.textContent='Камера или распознавание QR недоступны. Закройте окно и введите код билета вручную.'}})()
}
const marks=(a,f)=>f.scores?.[a.code]||[]
const total=(a,f)=>marks(a,f).reduce((v,r)=>v+r.reduce((n,b)=>n+b,0),0)
const points=(a,f)=>(total(a,f)/f.jury.length).toFixed(2)
const rank=(a,f)=>1+present(f).filter(b=>total(b,f)>total(a,f)).length
const placeOf=(a,f)=>f.approved?(f.jury?.length&&f.scores?rank(a,f)<=3?rank(a,f)+' место':'':a.distinction||''):''
const tableOf=(cols,rows)=>`<div class=scroll><table><thead><tr>${cols.map(t=>'<th>'+esc(t)+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>'<tr>'+r.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`
function judge(f){
if(!f.jury?.length)return '<p>Для оценки требуется заполнить состав жюри в документах.</p>'
return `<h2>Оценивание работ</h2><div class=info>Методист переносит оценки каждого члена жюри. Итог — среднее сумм баллов. При равенстве баллов участники делят место. Дипломы получают участники на местах 1–3.</div>
<form onsubmit="scoreSave(event)">${present(f).map(a=>`<div class=panel><b>${esc(a.person)} · ${esc(a.part)}</b>${detail(a,f)}
${f.jury.map((j,n)=>`<h3>${esc(j)}</h3><div class=fieldrow>${f.criteria.map((k,m)=>`<label>${esc(k)}<input type=number required min=0 max=10 step=1 name="${a.code}-${n}-${m}" value="${marks(a,f)[n]?.[m]??''}"></label>`).join('')}</div>`).join('')}</div>`).join('')}
<button class=primary>Рассчитать результаты</button></form>`
}
function scoreSave(e){
e.preventDefault();let fd=new FormData(e.target),f=current().flow
f.scores=Object.fromEntries(present(f).map(a=>[a.code,f.jury.map((j,n)=>f.criteria.map((k,m)=>Number(fd.get(a.code+'-'+n+'-'+m))))]));f.scored=true;save();redraw('Проверьте сводную ведомость перед утверждением.')
}
function ranking(f){return tableOf(['Участник','Организация','Номинация / команда','Баллы','Место'],present(f).sort((a,b)=>total(b,f)-total(a,f)).map(a=>[a.person,orgs()[a.org],a.part,points(a,f),rank(a,f)]))}
function conduct(x,f,g){
if(done(x)||f.stage===2)return `<h2>Мероприятие проведено</h2><p class=info>${lines(f.summary||x.result)}</p>${nextBtn(5,'К итоговым документам')}`
if(!f.stage)return `<h2>Начало мероприятия</h2><p class=muted>Приём заявок и регистрация закроются. Проверьте список присутствующих.</p>${tableOf(['Участник','Организация','Явка'],accepted(f).map(a=>[a.person,orgs()[a.org],a.arrived?'Присутствует':'Не отмечен']))}<hr>${button('Начать мероприятие','startMeeting()','primary')}`
if(g===1&&!f.scored)return judge(f)
return `<h2>${g===1?'Сводная ведомость':'Итоги проведения'}</h2>${g===1?ranking(f)+button('Изменить оценки','current().flow.scored=false;save();render()'):''}
<form onsubmit="finishMeeting(event)">${g===2?'<h3>Дипломы по решению организатора</h3><small>Оставьте пустым, если диплом не предусмотрен.</small>'+present(f).map(a=>fieldBox(esc(a.person)+' · номинация','award'+a.code,'','text',false)).join(''):''}
${textarea('Содержание и результаты мероприятия','summary') }${textarea('Решение для протокола','decision')}
<p class=muted>После утверждения состав участников и оценки фиксируются. Именные документы появятся в кабинетах организаций.</p>
<button class=primary>Утвердить протокол и завершить</button></form>`
}
function startMeeting(){let x=current(),f=x.flow;if(lock(x,f,4)||f.stage)return;f.stage=1;x.s=1;save();redraw('Регистрация завершена. Мероприятие началось.')}
function finishMeeting(e){
e.preventDefault();let x=current(),f=x.flow,d=new FormData(e.target)
if(f.stage!==1||!present(f).length||!d.get('summary').trim()||!d.get('decision').trim()||route(x)===1&&!f.scored)return alert('Заполните результаты и решение.')
Object.assign(f,{approved:true,stage:2,decision:d.get('decision').trim(),summary:d.get('summary').trim()})
for(let a of present(f)){a.distinction=d.get('award'+a.code)?.trim()||'';let i=f.invites.find(b=>b.org===a.org);if(i){i.read=false;i.stamp=Date.now()}}
x.result=f.summary;x.s=2;save();step=5;redraw('Протокол утверждён в демо. Документы участников доступны организациям. Результат направлен на проверку.')
}
function paper(k,v){
return `<details class=panel><summary>${esc(k)}</summary><div class=paper>${esc(v)}</div><div class=actions>${button('Скачать TXT','saveText(this)')}${button('Печать / PDF','printPaper(this)')}</div></details>`
}
function saveText(b){let e=b.closest('details');fileOut(e.querySelector('summary').textContent+'.txt',e.querySelector('.paper').textContent)}
function printPaper(b){let n=b.closest('details').querySelector('.paper').cloneNode(true);n.id='printed';document.body.append(n);window.print();n.remove()}
function award(x,a,diploma){
let f=x.flow,kind=diploma?'Диплом':'Сертификат',pl=diploma?placeOf(a,f):'за участие'
return `<details class=panel><summary>${kind} · ${esc(a.person)} ${diploma?'· '+esc(pl):''}</summary><div class="paper award"><small>BilimAI · Демонстрационный образец</small><h2>${kind}</h2><h3>${esc(a.person)}</h3><p>${orgs()[a.org]}</p><b>${esc(pl)}</b><p>${x.type} «${esc(x.title)}»</p><p>${esc(a.part||'')}</p><small>${short(x.date)} ${x.date.slice(0,4)} · ${esc(x.owner)} · № ${diploma?'D':'C'}-${a.code}</small></div>${button('Печать / PDF','printPaper(this)')}</details>`
}
function awards(x,a){return x.flow.approved&&a.arrived?award(x,a,false)+(placeOf(a,x.flow)?award(x,a,true):''):''}
function results(x,f,g){
let people=present(f),h=headerOf(x),summary=f.summary||x.result,ranked=g===1&&f.scores&&f.approved
let list=people.map((a,i)=>`${i+1}. ${a.person}, ${orgs()[a.org]}${ranked?' — '+points(a,f)+' балла, место '+rank(a,f):a.topic?' — '+a.topic:''}`).join('\n')
let report=`СПРАВКА\n${h}\n\nЦель: ${x.goal}\nОрганизаций приглашено: ${f.invites.length}\nЗаявок: ${f.apps.length}\nПодтверждено: ${accepted(f).length}\nПрисутствовали: ${people.length}\n\nРезультаты\n${summary}`
let protocol=`ПРОТОКОЛ\n${h}\n${ranked?'Жюри: '+f.jury.join(', '):''}\nУчастники и результаты\n${list}\n\nРешили: ${f.decision||'Решение не внесено'}\nОтветственный за оформление: ${x.owner}`
let collection=people.filter(a=>a.topic||a.files?.length)
return `<h2>Итоговые документы</h2><div class=between><small>${f.approved?'Демонстрационный протокол утверждён':'Архивная запись без утверждённого протокола'}</small>${button(done(x)?'Карточка':'Проверить результат','edit(flowId)')}</div>
${paper('Справка',report)}${paper('Протокол',protocol)}
${ranked?ranking(f)+f.jury.map((j,i)=>paper('Лист оценивания · '+j,h+'\nЧлен жюри: '+j+'\n'+people.map(a=>a.person+' — '+f.criteria.map((c,m)=>c+': '+marks(a,f)[i][m]).join(', ')+'; сумма '+marks(a,f)[i].reduce((v,b)=>v+b,0)).join('\n'))).join(''):''}
${g===2?`<div class=panel><h3>Материалы для публикации сборника</h3>${collection.map(a=>`<div class=item>${esc(a.person)} · ${esc(a.topic)}${filesOf(a.files)}</div>`).join('')||'<small>Материалы от участников не поступали.</small>'}${paper('Содержание сборника',h+'\n'+collection.map(a=>a.person+' — '+(a.topic||'Без темы')+' · '+orgs()[a.org]).join('\n'))}</div>`:''}
<div class=panel><h3>Фото- и видеоотчёт</h3>${filesOf(f.media)}<form onsubmit="mediaSave(event)">${upload('Фотографии и видео',true)}${textarea('Описание','caption',f.caption||'',false,2)}<button>Сохранить отчёт</button></form></div>
<h3>Именные документы</h3>${people.map(a=>awards(x,a)).join('')||'<small>Нет выданных документов.</small>'}`
}
async function mediaSave(e){e.preventDefault();let f=current().flow,d=new FormData(e.target);try{f.media=[...(f.media||[]),...await keepFiles(d)];f.caption=d.get('caption');save();redraw('Отчёт сохранён в браузере.')}catch{alert('Не удалось сохранить файлы. Проверьте доступное место.')}}
function myDocs(list){
return list.map(x=>{let v=x.flow.apps.filter(a=>a.org===school&&a.arrived&&x.flow.approved).map(a=>awards(x,a)).join('');return v?`<div class=box><h2>${esc(x.title)}</h2>${v}</div>`:''}).join('')||'<div class=box>Документы появятся после регистрации участия и утверждения протокола.</div>'
}
window.addEventListener('storage',e=>{if(e.key===methodKey()&&e.newValue){data=JSON.parse(e.newValue);if(!dlg.open&&!document.activeElement.closest('form,textarea'))render()}})

if(checkin.joinId)checkin.join();else{window.addEventListener('hashchange',routeHome);routeHome()}
