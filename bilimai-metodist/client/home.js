const roles=['AI-методолог','Методист отдела образования','Заместитель директора школы']
const desc=['Выберите диагностику или перейдите к годовому плану и документам.','Планируйте мероприятия, приглашайте школы и рассматривайте заявки.','Получайте приглашения, подавайте заявки от школы и скачивайте документы.']
const links=['ai','methodist','organization']
const backBtn=buttonHome()
function buttonHome(){return '<button class=returnHome onclick="location.hash=\'home\';if(page!==9)go(9)">'+icon(7)+'На главную</button>'}
function frame(i){document.body.classList.remove('start');portal.hidden=true;document.title=roles[i]+' · BilimAI'}
function routeHome(){if(dlg.open)dlg.close();hint='';aiPage=0;let h=location.hash.slice(1);document.body.classList.remove('aiDiagnostic')
if(Object.hasOwn(diagnosticRoutes,h)){aiPage=5;go(8);return}
if(['ai','ai-plan','ai-documents','ai-procedures'].includes(h)){
 aiPage=({'ai':-1,'ai-plan':0,'ai-documents':1,'ai-procedures':4})[h]
 go(8);return
}
if(h==='methodist-dashboard'){go(12);return}
if(h==='events')openFlow(0);else if(h==='organization'){orgView()}else go(h==='ai'?8:h==='methodist'?0:9)}
function art(i){
let motifs=[
'<g transform="rotate(-10 140 80)"><rect x="100" y="30" width="88" height="108" rx="10" fill="url(#g0)"/><rect x="91" y="21" width="88" height="107" rx="10" fill="white" stroke="#c8baff"/><path d="M108 47h48m-48 15h33m-33 15h47m-47 15h23" stroke="#b5a1fa" stroke-width="6" stroke-linecap="round"/></g><path d="M178 53Q182 91 219 96Q183 100 178 139Q172 101 137 96Q172 91 178 53" fill="url(#g0)"/><path d="M209 32l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" fill="#9c7bfc"/>',
'<g transform="rotate(-7 150 80)"><rect x="88" y="36" width="124" height="98" rx="15" fill="url(#g1)"/><rect x="88" y="30" width="120" height="98" rx="13" fill="white"/><path d="M88 57V43q0-13 13-13h94q13 0 13 13v14" fill="url(#g1)"/><path d="M115 23v16m65-16v16" stroke="#2449bb" stroke-width="8" stroke-linecap="round"/>'+Array.from({length:8},(_,k)=>'<rect x="'+(103+k%4*24)+'" y="'+(71+Math.floor(k/4)*23)+'" width="14" height="13" rx="3" fill="#b3caff"/>').join('')+'</g><circle cx="195" cy="108" r="29" fill="url(#g1)" stroke="white" stroke-width="4"/><path d="M182 108l9 9 17-19" stroke="white" stroke-width="6" stroke-linecap="round" fill="none"/>',
'<path d="M150 54V15l30 8-27 10" fill="#16998d" stroke="#16998d" stroke-width="3"/><rect x="73" y="71" width="154" height="60" rx="4" fill="#8cdacd"/><path d="M70 73h160l-10-15H80Z" fill="url(#g2)"/><path d="M116 131V65l34-24 34 24v66" fill="white"/><path d="M110 68l40-30 40 30" stroke="url(#g2)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="150" cy="73" r="12" fill="#c6f5ee" stroke="#159d91" stroke-width="3"/><path d="M150 66v8l5 2" stroke="#147e77" stroke-width="2" fill="none"/><path d="M137 131V97h26v34" fill="url(#g2)"/>'+[84,100,190,206].map(x=>'<path d="M'+x+' 82v14m0 9v14" stroke="white" stroke-width="9"/>').join('')+'<path d="M68 132h164" stroke="#178c84" stroke-width="6" stroke-linecap="round"/>']
return `<svg viewBox="0 0 300 164" aria-hidden="true"><defs><linearGradient id="g${i}" x2=".7" y2="1"><stop stop-color="${['#bd9fff','#82bbff','#46d9bc'][i]}"/><stop offset="1" stop-color="var(--tone)"/></linearGradient></defs><ellipse cx="150" cy="137" rx="89" ry="7" fill="var(--tone)" opacity=".09"/><g fill="var(--tone)" opacity=".32"><circle cx="64" cy="99" r="4"/><circle cx="234" cy="53" r="3"/><path d="M73 30l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/></g>${motifs[i]}</svg>`}
function home(){
document.body.classList.add('start');portal.hidden=false;document.title='Методический кабинет · BilimAI'
portal.innerHTML=`<div class=topbar><div class=inner><div class=brand>${brandMark}</div><span class=demo>Демоверсия</span></div></div><div class=inner><div class=intro><h1>Методический кабинет</h1><div class=scopePick><div><small>Направление</small><div class=scopeTabs>${['ОШ','ТиПО'].map((n,i)=>`<button aria-pressed="${i===mode}" onclick="setScope(${i},learner)">${n}</button>`).join('')}<button type="button" class="gardenSoon" disabled><b>Детский сад<small>Вход через KidsBilim</small></b><span>В разработке</span></button></div></div></div><p>Выберите свою роль для входа</p></div><div class=choices>${scopeRoles().map((r,i)=>`<a class=choice href="#${links[i]}" style="--tone:${['#7042dc','#2855da','#007e73'][i]};--tint:${['#f1edff','#e7f1ff','#def8f3'][i]}"><div class=art>${art(i)}</div><div class=words><strong>${r}</strong><p>${mode?desc[i].replace('школы','колледжи').replace('от колледжи','от колледжа'):desc[i]}</p><span class=enter>${i===2?(mode?'Вход для ТиПО':'Вход через BilimClass'):'Войти в кабинет'} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h17m-7-7 7 7-7 7"/></svg></span></div></a>`).join('')}</div><div class=privacy>Демовход без авторизации · Данные сохраняются в этом браузере</div></div>`
}
let groupIndex=0
const note=g=>localStorage.getItem(scopeKey('bilim-guide-')+g)||''
function guidelines(){
frame(0);side.innerHTML='<div class=brand>'+brandMark+'</div><nav><div class=label>Процедуры</div>'+tracks.map((t,i)=>button(icon(13)+['Семинары','Конкурсы','Конференции'][i],'groupIndex='+i+';go(8)',i===groupIndex?'active':'')).join('')+'</nav>'
head.innerHTML='<div class=flex><button class=plain id=menu aria-label="Меню" onclick="side.classList.toggle(\'open\')">'+icon(9)+'</button><strong>AI-методолог</strong></div>'+backBtn
let t=tracks[groupIndex]
app.innerHTML=`<div class="flow expert"><h1>Процедуры мероприятий</h1><div class=box><div class=between><h2>${t[0].join(' · ')}</h2><button class=primary onclick="orderStudio.open()">${icon(6)}Создать приказ</button></div><p>${stages.join(' → ')}</p><div class=grid>${[1,2].map(k=>'<div><h2>'+(k===1?'До мероприятия':'По итогам')+'</h2><ul>'+t[k].map(v=>'<li>'+v+'</li>').join('')+'</ul></div>').join('')}</div><p>После QR-регистрации формируется фактический список участников.</p>${orderStudio.actions(null,groupIndex)}<div id=docShelf></div></div><form class=box id=guide><h2>Рекомендация для методиста</h2><p>Текст появится в разделе «Мероприятия и заявки» для этой группы мероприятий.</p><textarea name=advice aria-label="Рекомендация" maxlength=2000 placeholder="Введите рекомендацию…">${esc(note(groupIndex))}</textarea><div class=actions><button class=primary>Сохранить</button><span role=status></span></div></form></div>`
orderStudio.shelf();guide.onsubmit=e=>{e.preventDefault();localStorage.setItem(scopeKey('bilim-guide-')+groupIndex,guide.advice.value.trim());guide.querySelector('span').textContent='Сохранено'}
}
const brandMark='<svg viewBox="0 0 36 36"><rect width="36" height="36" rx="10" fill="#345aec"/><path d="M6 10Q12 9 17 13V27Q12 23 6 24M30 10Q24 9 19 13V27Q24 23 30 24" fill="white"/><path d="M25 3l1.6 4L31 8l-4.4 1.5L25 14l-1.5-4.5L19 8l4.5-1z" fill="#8eeaff"/></svg><span>Bilim<span class=blue>AI</span></span>'

function scopeRoles(){return [roles[0],roles[1],mode?'Заместитель директора колледжа':roles[2]]}
function scopeLabel(){return (mode?'ТиПО':'ОШ')+' · '+(learner?(mode?'Студенты':'Ученики'):'Преподаватели')}
function scopeKey(k){return k+(mode?'-college':'')+(learner?'-learners':'')}
function setScope(m,l){
mode=m;learner=l;localStorage.bilimAudience=l?'learners':'staff';localStorage.bilimSector=m?'college':'school'
data=loadMethods();annual=loadAnnual();flowId=school=opened=step=inboxTab=planFilter=0;hint=''
if(page===9)home();else go(page>=6?page:0)
}

function pickCreator(){
dlg.innerHTML=`<div class=between><h2>Создать мероприятие</h2>${button('Закрыть','dlg.close()')}</div><p>${scopeLabel()} · Выберите, в чей план добавить мероприятие</p><div class=creatorRoles>${roles.slice(0,2).map((name,i)=>button(icon(i?1:6)+name,'createFromHome('+i+')')).join('')}</div>`
dlg.showModal()
}
function createFromHome(i){
dlg.close()
history.pushState(null,'#',i?'#methodist':'#ai-plan')
routeHome()
if(i)edit(undefined,false);else editAI()
}
function createShortcut(ai){
head.insertAdjacentHTML('beforeend',button(icon(6)+'Создать мероприятие',ai?'editAI()':'edit(undefined,false)','primary extraCreate'))
}
function aiSections(){
document.body.classList.add('start');portal.hidden=false
document.title='AI-методолог · BilimAI'
const cards=[
 ['ai-diagnostics','Диагностика',mode?'Откройте дашборд педагогов и результаты мероприятий по колледжам.':'Откройте дашборд педагогов, сравните оснащение школ и педсостав.','#118263','#e6f8f2'],
 ['ai-plan','Планирование и документация','Откройте годовой план, конструктор документов и процедуры проведения мероприятий.','#345aec','#eaf0ff']]
const bars='<svg viewBox="0 0 280 164" aria-hidden="true"><ellipse fill="#c5eee3" cx="140" cy="140" rx="88" ry="8"/><rect x="69" y="21" width="142" height="116" rx="16" fill="white" stroke="#beeadc" stroke-width="2"/><path d="M87 118h105" stroke="#c4ded9" stroke-width="2"/><rect x="93" y="86" width="22" height="31" rx="4" fill="#89e2c5"/><rect x="129" y="72" width="22" height="45" rx="4" fill="#4bc4a7"/><rect x="165" y="54" width="22" height="63" rx="4" fill="#119c82"/><path d="m92 69 28-19 21 5 39-24m-16 0h16v15" stroke="#197866" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>'
portal.innerHTML=`<div class=topbar><div class=inner><div class=brand>${brandMark}</div>${backBtn}</div></div>
<div class="inner aiSections"><div class=intro><h1>AI-методолог</h1><p>${mode?'ТиПО':'ОШ'} · 2026/2027 учебный год</p></div>
<div class=choices>${cards.map(([path,title,text,tone,tint],i)=>`<a class=choice href="#${path}" style="--tone:${tone};--tint:${tint}"><div class=art>${i?art(1):bars}</div><div class=words><strong>${title}</strong><p>${text}</p><span class=enter>${i?"Открыть раздел":"Открыть дашборд"} ${icon(8)}</span></div></a>`).join('')}</div></div>`
}
function audienceSelect(){
return `<label class="audienceSelect"><span>${mode?'ТиПО':'ОШ'} · Аудитория</span><select onchange="setScope(mode,this.value==='learners')"><option value="learners" ${learner?'selected':''}>${mode?'Студенты':'Ученики'}</option><option value="staff" ${!learner?'selected':''}>Преподаватели</option></select></label>`
}
