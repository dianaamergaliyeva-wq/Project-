const regions='Область Абай|Акмолинская область|Актюбинская область|Алматинская область|Атырауская область|Восточно-Казахстанская область|Жамбылская область|Область Жетісу|Западно-Казахстанская область|Карагандинская область|Костанайская область|Кызылординская область|Мангистауская область|Павлодарская область|Северо-Казахстанская область|Туркестанская область|Область Ұлытау|г. Астана|г. Алматы|г. Шымкент'.split('|')
const aiTabs=['Годовой план','Конструктор документов','Уведомления','Отчёты','Процедуры','Аналитика']
const todayAI=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Almaty'})
let planFilter=0,aiPage=0,focusDay=todayAI>='2026-09-01'&&todayAI<='2027-08-31'?todayAI:'2026-12-24',district=Number(localStorage.bilimRegion||0)
const windowLearner=()=>learner
function loadAnnual(learner=windowLearner()){
const original=localStorage.getItem('bilimAnnual'+(mode?'-college':'')+(learner?'-learners':''))
if(original)return JSON.parse(original)
if(learner||mode){
let rows=learner?(mode?[['Хакатон студенческих проектов','Хакатон'],['Мастерство будущего специалиста','Конкурс']]:[['Олимпиада для школьников','Олимпиада (Онлайн)'],['Школьные научные проекты','Конкурс']]):[['Подготовка экспертов WorldSkills','Семинар'],['Практика наставничества в колледжах','Круглый стол']]
return rows.map(([title,type],i)=>({id:1000+100*mode+10*Number(learner)+i,title,type,date:i?'2027-01-15':'2026-12-25',place:i?'Астана':'Онлайн',time:'10:00',owner:'АИ-методолог',level:'Республиканский',messages:[]}))
}
return [
['Цифровые инструменты в работе методиста','Вебинар','2026-12-23','Онлайн'],
['Практика применения ИИ на уроках','Семинар','2026-12-25','Астана'],
['Методическая поддержка школ','Круглый стол','2027-01-15','Онлайн'],
['Современные подходы к оцениванию','Конференция','2026-12-10','Алматы']].map(([title,type,date,place],i)=>({id:i+1,title,type,date,place,time:'10:00',owner:'АИ-методолог',level:'Республиканский',messages:[],report:i===3?{count:'86',schools:'34',result:'Подготовлены рекомендации по формативному оцениванию.',next:'Провести вебинар для методистов.'}:null}))
}
let annual=loadAnnual()
const findAI=id=>annual.find(e=>e.id===id)
const saveAI=()=>localStorage.setItem(scopeKey('bilimAnnual'),JSON.stringify(annual))
const aiList=()=>annual.slice().sort((x,y)=>(x.date+x.time).localeCompare(y.date+y.time))
const notices=()=>annual.flatMap(e=>e.messages.map(m=>({e,m}))).sort((a,b)=>b.m.id-a.m.id)
const received=()=>notices().filter(({m})=>m.target==="area"?m.region===district&&m.to.includes(mailArea):!m.target&&m.to.includes(district))
const newCount=()=>received().filter(({m})=>!m.read.includes(readIndex(m))).length
const moveAI=i=>{aiPage=i;go(8)}
const fullAI=e=>when(e)+(e.endTime?"–"+esc(e.endTime):"")+' · '+esc(e.place)
const aiInfo=e=>`<strong>${esc(e.title)}</strong><small>${esc(e.type)} · ${fullAI(e)}</small>`
function expert(){
frame(0)
if(aiPage===4)guidelines()
side.innerHTML='<div class=brand>'+brandMark+'</div><nav><div class=label>'+scopeLabel()+'</div>'+aiTabs.map((v,i)=>button(icon([1,13,11,4,5,4][i])+v,'moveAI('+i+')',i===aiPage?'active':'')).join('')+'</nav><div class=foot><b>Деморежим</b><small>Данные сохраняются в этом браузере</small></div>'
head.innerHTML='<div class=flex><button class=plain id=menu aria-label="Меню" onclick="side.classList.toggle(\'open\')">'+icon(9)+'</button><strong>АИ-методолог</strong></div>'+backBtn
if([1,4,5].includes(aiPage))createShortcut(true)
if(aiPage===4){app.querySelector('h1').insertAdjacentHTML('afterend','<div class="flex wrap">'+['Семинары','Конкурсы','Конференции'].map((v,i)=>button(v,'groupIndex='+i+';render()',groupIndex===i?'primary':'')).join('')+'</div>');return}
if(aiPage===5){insights.show(true);return}
if(aiPage===1){orderStudio.catalog();return}
let list=aiList()
app.innerHTML=`<div class="flow national"><div class=between><div><h1>${aiTabs[aiPage]}</h1><small>2026/2027 учебный год · ${scopeLabel()} · Республика Казахстан</small></div>${button(icon(6)+'Создать мероприятие','editAI()','primary')}</div>
${aiPage===0?planDashboard(list):aiPage===2?historyAI():`<div class=box><h2>Отчёт о мероприятии</h2>${list.map(aiRow).join('')}</div>`}</div>`
}
function aiRow(e){return `<div class="between itemAI"><div class=grow>${aiInfo(e)}<small>${esc(e.owner)} · ${esc(e.level)} · ${planTools.format(e)} · ${planTools.bucket(e)===4?'Уточнить статус':planTools.status(e)}${e.report?' · Отчёт готов':e.messages.length?' · Уведомление отправлено':''}</small></div><div class=flex>${aiPage===3?'':button('Карточка','editAI('+e.id+')')+button('Копировать приглашение','planTools.copy(findAI('+e.id+'),this)')+button('QR и участники','checkin.show('+e.id+')','attendBtn')+(e.qrKey?button('Скачать список','checkin.exportList('+e.id+')'):'')+(!e.report?button('Уведомить','sendAI('+e.id+')'):'')}${button(e.report?'Открыть отчёт':aiPage===3?'Создать отчёт':'Отчёт','reportAI('+e.id+')',aiPage===3?'primary':'')}</div></div>`}
function slideAI(n){let d=date(focusDay);d.setDate(1);d.setMonth(d.getMonth()+n);let v=d.getFullYear()+'-'+pad(d.getMonth()+1)+'-01';if(v>='2026-09-01'&&v<='2027-08-01'){focusDay=v;render()}}
function dialogAI(title,html,action,submit){
dlg.innerHTML=`<div class=between><h2>${title}</h2>${button('Закрыть','dlg.close()')}</div><form class=national>${html}<div class=actions><button class=primary>${action}</button></div></form>`
dlg.querySelector('form').onsubmit=ev=>{ev.preventDefault();if(submit(new FormData(ev.target),ev.submitter)===false)return;saveAI();dlg.close();render()};dlg.showModal();dlg.scrollTop=0}
function editAI(id){
let e=findAI(id)||{id:Date.now(),date:focusDay,time:'10:00',owner:'АИ-методолог',level:'Республиканский',messages:[],type:learner?allowedTypes()[0]:'Семинар'}
dialogAI(id?'Карточка мероприятия':'Создать мероприятие',`<div class=fields>${audienceField(id?e.type:null)}<label class=wide>Название<input name=title required pattern=".*\\S.*" maxlength=180 value="${esc(e.title)}"></label><label>Тип<select name=type>${opts(allowedTypes(id?e.type:null),e.type)}</select></label><label>Уровень<select name=level>${opts(['Республиканский','Областной','Региональный','Городской','Районный','Международный'],e.level)}</select></label><label>Дата<input name=date type=date min=2026-09-01 max=2027-08-31 required value="${e.date}"></label>${fieldBox('Время','time',e.time,'time')}${planTools.fields(e)}${fieldBox('Место или ссылка','place',e.place)}${fieldBox('Ответственный','owner',e.owner)}<label class=wide>Программа или описание<textarea name=description>${esc(e.description)}</textarea></label></div>${e.messages.length?'<p>Об изменениях можно сообщить повторной рассылкой.</p>':''}`,id?'Сохранить в плане':'Создать мероприятие',(fd,submitter)=>{Object.assign(e,Object.fromEntries(fd));if(!id)annual.push(e);focusDay=e.date;aiPage=0;planFilter=0
if(submitter?.id==='makeQR')queueMicrotask(()=>checkin.show(e.id))
else if(e.qrKey)checkin.sync(e).catch(()=>alert('Изменения сохранены в плане. Откройте «QR и участники» для синхронизации.'))})
planTools.hook(e);dlg.querySelector('.actions').insertAdjacentHTML('beforeend','<button type=submit id=makeQR>'+(e.qrKey?'Сохранить и открыть QR':'Сохранить и сгенерировать QR-код')+'</button>')
mailControl(e);if(!learner)teacherSchedule(e)
}
function sendAI(id){let e=findAI(id)
dialogAI('Уведомить методистов',`<p>${aiInfo(e)}</p>${postedDocs(e)}<label>Сообщение<textarea name=msg required>Приглашаем методистов отделов образования принять участие в мероприятии. ${esc(e.description)}</textarea></label><p><b>Методисты отделов образования РК</b></p><label class=checkAI><input type=checkbox onchange="this.form.querySelectorAll('[name=region]').forEach(b=>b.checked=this.checked)" id=everyAI>Вся Республика Казахстан</label><div class=regionAI>${regions.map((v,i)=>`<label class=checkAI><input type=checkbox name=region value="${i}" onchange="everyAI.checked=this.form.querySelectorAll('[name=region]:checked').length===20">${v}</label>`).join('')}</div><small>Деморассылка внутри браузера. Внешние сообщения не отправляются.</small><p role=alert id=alertAI></p>`,'Отправить уведомление',fd=>{let to=fd.getAll('region').map(Number);if(!to.length||!fd.get('msg').trim()){alertAI.textContent='Выберите регион и заполните сообщение.';return false}e.messages.push({id:Date.now(),docs:e.docs||[],to,read:[],msg:fd.get('msg'),snapshot:{title:e.title,type:e.type,date:e.date,time:e.time,endTime:e.endTime,place:e.place}});district=to[0];localStorage.bilimRegion=district;aiPage=2})}
function historyAI(){return `<div class=box><h2>Отправленные уведомления</h2>${notices().map(({m})=>mailDetail(m)).join('')||'<p>Рассылок пока нет. В годовом плане выберите «Уведомить» рядом с мероприятием.</p>'}</div>`}
function inboxAI(){app.innerHTML=`<div class="flow national"><h1>Уведомления от АИ-методолога</h1><label>Регион отдела образования<select onchange="district=this.selectedIndex;mailArea=0;localStorage.mailArea=0;localStorage.bilimRegion=district;render()">${opts(regions,regions[district])}</select></label><label>Район<select onchange="mailArea=this.selectedIndex;localStorage.mailArea=mailArea;render()">${opts(mailAreas(district),mailAreas(district)[mailArea])}</select></label>${received().map(({m})=>mailItem(m)).join('')||'<div class=box>В выбранном регионе пока нет уведомлений.</div>'}</div>`}
function markAI(id){const m=notices().find(({m})=>m.id===id).m;m.read.push(readIndex(m));saveAI();render()}
function reportAI(id){let e=findAI(id),r=e.report||{}
dialogAI('Отчёт о мероприятии',`<p>${aiInfo(e)}</p><div class=fields><label>Участников<input type=number min=0 required name=count value="${esc(r.count)}"></label><label>Организаций<input type=number min=0 required name=schools value="${esc(r.schools)}"></label><label class=wide>Итоги мероприятия<textarea name=result required>${esc(r.result)}</textarea></label><label class=wide>Рекомендации и дальнейшие действия<textarea name=next>${esc(r.next)}</textarea></label></div>${e.report?button('Скачать сохранённый отчёт','exportAI('+id+')'):''}`,'Сохранить отчёт',fd=>{e.report=Object.fromEntries(fd);e.statusAI="Проведено";aiPage=3})}
function exportAI(id){let e=findAI(id),r=e.report;fileOut('Отчёт — '+e.title+'.txt',['Отчёт о мероприятии',e.title,e.type,when(e),e.place,'Ответственный — '+e.owner,'Участников — '+r.count,'Организаций — '+r.schools,'Итоги',r.result,'Рекомендации',r.next].join('\n'))}
window.addEventListener('storage',ev=>{if(ev.key===scopeKey('bilimAnnual')&&ev.newValue){annual=JSON.parse(ev.newValue);if(!dlg.open&&[8,10].includes(page))render()}})
function planDashboard(list){
const completed=list.filter(e=>planTools.bucket(e)===3).length,percent=Math.round(100*completed/(list.length||1))
if(planFilter===4&&!list.some(e=>planTools.bucket(e)===4))planFilter=0
const subset=list.filter(e=>planFilter===0||(planFilter===2?e.date===todayAI:planTools.bucket(e)===planFilter))
let p=focusDay.slice(0,7),first=date(p+'-01'),days=new Date(first.getFullYear(),first.getMonth()+1,0).getDate(),chosen=list.filter(e=>e.date===focusDay)
return `${planTools.analytics(list)}${insights.summary(true)}
<div class="grid aiGrid"><div class=box><h2>Мероприятия</h2><div class="tabs flex">${['Все','Предстоящие','Сегодня','Проведено',...(list.some(e=>planTools.bucket(e)===4)?['Уточнить статус']:[])].map((v,i)=>button(v,'planFilter='+i+';render()',i===planFilter?'current':'')).join('')}</div>
${subset.map(aiRow).join('')||'<p>В этой категории пока нет мероприятий.</p>'}</div>
<div class=flow><div class=box><h2>Календарь</h2><div class=between><h3 style="text-transform:capitalize">${fmt(focusDay,{month:'long',year:'numeric'})}</h3><div class=flex>${[-1,1].map(n=>`<button class=plain aria-label="${n<0?'Предыдущий':'Следующий'} месяц" onclick="slideAI(${n})" ${(n<0?p==='2026-09':p==='2027-08')?'disabled':''}>${icon(n<0?7:8)}</button>`).join('')}</div></div>
<div class=cal>${'Пн Вт Ср Чт Пт Сб Вс'.split(' ').map(s=>'<small>'+s+'</small>').join('')}${'<i></i>'.repeat((first.getDay()+6)%7)}${Array.from({length:days},(_,i)=>{let d=p+'-'+pad(i+1);return button(i+1,"focusDay='"+d+"';render()",'day '+(d===focusDay?'sel ':'')+(list.some(e=>e.date===d)?'dot':''))}).join('')}</div><hr><h3>${short(focusDay)}</h3>${chosen.map(e=>button('<b class=blue>'+e.time+'</b>'+esc(e.title),'editAI('+e.id+')','mini')).join('')||'<small>На этот день мероприятий нет</small>'}
${button(icon(6)+'Добавить на эту дату','editAI()','plain link addDay')}</div>
<div class=box><div class=between><h3>Выполнение плана</h3><b class=blue>${percent}%</b></div><div class=bar><div style="width:${percent}%"></div></div><small>Проведено мероприятий — ${completed} из ${list.length}</small></div></div></div>`
}
