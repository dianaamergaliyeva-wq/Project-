const insights=(()=>{
let ai=false,filter={},last=[],exportRows=[],request=0,qr=new Map()
const labels=()=>mode?['Студенты','Преподаватели']:['Ученики','Учителя']
const scope=()=>mode?'ТиПО':'ОШ'
const orgLabel=()=>mode?'Колледж':'Школа'
const orgsTitle=()=>mode?'колледжам':'школам'
const nameOf=(isAI,i)=>[isAI?'national':'district',mode,i].join('-')
const records=()=>JSON.parse(localStorage.getItem('bilimSchoolResults')||'{}')
function collect(isAI,planned=false){
const manual=records()
return [0,1].flatMap(i=>{
const list=isAI?loadAnnual(i===0):loadMethods(i===0)[mode].filter(e=>events(e)&&(!planned||plan(e)))
return list.map(e=>{
const k=nameOf(isAI,i)+'-'+e.id,complete=isAI?planTools.bucket(e)===3:done(e)
let rows=[],source='',total=null,contest=route(e)===1
const f=e.flow,registered=isAI?qr.get(e.qrKey):f?.apps?present(f):null
if(registered?.length){
let groups=new Map()
for(const person of registered){
let org=(isAI?person.org:orgs()[person.org])||'Без организации'
let v=groups.get(org)||{org,count:0,awards:[0,0,0],known:!!(contest&&f?.approved&&f.scores&&f.jury?.length)}
v.count++
if(v.known){let n=rank(person,f);if(n<=3)v.awards[n-1]++}
groups.set(org,v)}
rows=[...groups.values()];source='Регистрация';total=registered.length
}
if(isAI&&e.report?.count!=null){
total=Number(e.report.count);source='Отчёт'
if(rows.length&&registered.length!==total){rows=[];source='Отчёт · явка отличается'}
}
if(manual[k]?.length){rows=manual[k];total=rows.reduce((a,r)=>a+r.count,0);source='Сводка по организациям'}
return {k,i,e,complete,contest,rows,total,source,level:e.level||'Без уровня',type:e.type||'Без типа'}
})})}
function donut(a,small=false){
const count=a.length,n=a.filter(r=>r.complete).length,p=count?Math.round(100*n/count):0
return `<div class="resultPlot ${small?'miniPlot':''}"><div role=img aria-label="Выполнено ${n} из ${count}" class=resultRing style="--angle:${count?n/count*360:0}deg;--rest:${count?'#ffd68b':'#e9edf6'}"><b>${count?p+'%':'—'}</b></div><div class=resultLegend><span>Всего <b>${count}</b></span><span>Выполнено <b>${n}</b></span><span>Осталось <b>${count-n}</b></span></div></div>`}
function stats(a){
let known=a.filter(x=>x.total!==null),count=known.reduce((n,x)=>n+x.total,0)
let medals=a.flatMap(x=>x.rows).filter(r=>r.known)
return {people:known.length?count:'—',coverage:known.length,prizes:medals.length?medals.reduce((s,r)=>s+r.awards.reduce((v,w)=>v+w,0),0):'—'}}
function summary(national,planned=false){
const list=collect(national,planned)
return `<div class="box resultSummary"><div class=between><h2>${planned?'Выполнение плана':'Выполнение мероприятий'} · ${scope()}</h2>${national?'<button class="plain link" aria-expanded="false" aria-controls="planInsights" onclick="inlineStats(this)">Подробнее</button>':button('Аналитика мероприятий '+icon(8),'go(11)','plain link')}</div><div class=resultPair>${labels().map((label,i)=>{let a=list.filter(x=>x.i===i);return `<div class=resultCompact><div><h3>${label}</h3><small>Выполнено · ${a.filter(x=>x.complete).length} из ${a.length}</small></div>${donut(a,true)}</div>`}).join('')}</div></div>`}
function selectF(k,label,values){return `<label>${label}<select onchange="insights.set('${k}',this.value)"><option value="">Все</option>${values.map(([v,t])=>`<option value="${esc(v)}" ${filter[k]===String(v)?'selected':''}>${esc(t)}</option>`).join('')}</select></label>`}
function show(national){
schoolStats.reset(national&&aiPage===5);ai=national;filter={};qr.clear();const token=++request;paint()
if(ai){
const host=document.getElementById('planInsights')||app
const list=collect(true).filter(r=>r.e.qrKey)
if(!list.length)return
Promise.allSettled(list.map(async r=>{
let response=await fetch('/attendance/list',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:r.e.qrKey})})
if(!response.ok)throw Error()
let data=await response.json();if(token===request)qr.set(r.e.qrKey,data.rows)
})).then(result=>{if(token===request&&page===8&&host.isConnected&&(aiPage===5&&diagnosticPage()>=0||aiPage===0&&host!==app)){paint();if(document.getElementById("resultNote")&&result.some(r=>r.status==='rejected'))document.getElementById('resultNote').textContent+=' Часть QR-списков недоступна.'}})
}}
function paint(){
const allRows=collect(ai)
if(schoolStats.active())return schoolStats.view(allRows)
const unique=k=>[...new Set(allRows.map(r=>r[k]))].sort().map(v=>[v,v])
const months=[...new Set(allRows.map(r=>r.e.date.slice(0,7)))].sort().map(v=>[v,fmt(v+'-01',{month:'long',year:'numeric'})])
const list=allRows.filter(r=>(!filter.month||r.e.date.startsWith(filter.month))&&['level','type'].every(k=>!filter[k]||r[k]===filter[k])&&(!filter.status||r.complete===(filter.status==='yes')))
last=list
const schools=new Map()
for(let x of list)for(let r of x.rows){
let key=[x.i,r.org.trim().toLowerCase()].join('|'),s=schools.get(key)||{org:r.org,i:x.i,events:0,count:0,known:false,awards:[0,0,0]}
s.events++;s.count+=r.count
if(r.known){s.known=true;r.awards.forEach((n,i)=>s.awards[i]+=n)}
schools.set(key,s)
}
const orgRows=[...schools.values()].sort((a,b)=>b.count-a.count).map(r=>[r.org,labels()[r.i],r.events,r.count,...(r.known?r.awards:['—','—','—'])])
const orgHead=[orgLabel(),'Группа','Мероприятия','Участия','I место','II место','III место']
const headers=['Мероприятие','Дата','Группа','Статус','Участия','Призовые места','Источник']
const rows=list.map(x=>[x.e.title,fmt(x.e.date),labels()[x.i],x.complete?'Выполнено':'Осталось',x.total??'—',stats([x]).prizes,x.source||'Нет данных'])
exportRows=[headers,...rows,[],orgHead,...orgRows]
const inline=ai&&aiPage===0&&document.getElementById('planInsights')
const target=inline||app
target.innerHTML=`<div class="flow resultView"><div class=between><div>${inline?'<h2>Результаты мероприятий</h2>':ai?'<h1>Диагностика · ТиПО</h1>':'<h1>Аналитика мероприятий</h1>'}<small>${scope()} · ${ai&&!isMethodCabinet()?'AI-методолог':'Методист отдела образования'} · 2026/2027</small></div>${button('Скачать CSV','insights.csv()','primary')}</div>
${inline?'':schoolStats.nav()}<div class="box resultFilters">${selectF('month','Месяц',months)}${selectF('level','Уровень',unique('level'))}${selectF('type','Вид мероприятия',unique('type'))}${selectF('status','Выполнение',[['yes','Выполнено'],['no','Осталось']])}${button('Сбросить','insights.reset()')}</div>
<div class=resultPair>${labels().map((t,i)=>{let a=list.filter(x=>x.i===i),s=stats(a);return `<div class=box><h2>${t}</h2>${donut(a)}<div class=resultKPIs><span>Участия<strong>${s.people}</strong></span><span>Призовые места<strong>${s.prizes}</strong></span></div><small>Данные об участии есть для ${s.coverage} из ${a.length} мероприятий.</small></div>`}).join('')}</div>
<div class="box resultHelp" id=resultNote>Выполнено — ${ai?'мероприятия со статусом «Проведено»':'мероприятия со статусом «Завершено»'}. Осталось — все остальные, включая записи на проверке. Участие в двух мероприятиях считается дважды. Прочерк означает, что данных нет.</div>
<div class=box><div class=between><h2>Результаты по ${orgsTitle()}</h2>${button('Добавить результаты','insights.input(0)','attendBtn')}</div><small>Призовые места по конкурсам, олимпиадам и другим состязаниям учитываются по утверждённым результатам или сводке организатора.</small>${orgRows.length?tableOf(orgHead,orgRows):'<p>Нет разбивки по организациям. Она появится после регистрации участников или добавления результатов.</p>'}</div>
<div class=box><h2>Данные по мероприятиям</h2><div class=scroll><table><thead><tr>${headers.map(v=>'<th>'+v+'</th>').join('')}<th></th></tr></thead><tbody>${rows.map((r,i)=>'<tr>'+r.map(v=>'<td>'+esc(v)+'</td>').join('')+'<td>'+button('Результаты','insights.input('+i+')')+'</td></tr>').join('')}</tbody></table></div>${rows.length?'':'<p>Нет мероприятий по выбранным условиям.</p>'}</div></div>`
}
function input(index){
if(!last.length){alert('Сбросьте фильтры или добавьте мероприятие в план.');return}
const x=last[index]
dlg.innerHTML=`<div class=between><h2>Результаты по ${orgsTitle()}</h2>${button('Закрыть','dlg.close()')}</div><div class=flow><label>Мероприятие<select onchange="insights.input(+this.value)">${last.map((r,i)=>`<option value="${i}" ${i===index?'selected':''}>${labels()[r.i]} · ${esc(r.e.title)} · ${fmt(r.e.date)}</option>`).join('')}</select></label>
<small>Сводка заменяет данные регистрации и отчёта только в аналитике. Для возврата к исходным данным очистите строки и сохраните.</small>
<label>${orgLabel()} · Участия${x.contest?' · I место · II место · III место':''}
<textarea id=schoolValues rows=7 placeholder="${orgLabel()} № 1; 12${x.contest?'; 1; 2; 0':''}">${esc(x.rows.map(r=>[r.org,r.count,...(r.known?r.awards:[])].join('; ')).join('\n'))}</textarea></label>
<small>Одна организация на строку. Разделитель — точка с запятой или табуляция из Excel.${x.contest?' Если места неизвестны, оставьте только название и число участий.':''}</small><div id=resultError role=alert></div>${button('Сохранить результаты','insights.save('+index+')','primary')}</div>`
if(!dlg.open)dlg.showModal()
}
function save(index){
const x=last[index],db=records(),arr=[],seen=new Set()
for(let line of document.getElementById('schoolValues').value.split('\n')){
if(!line.trim())continue
let [org,...v]=line.trim().split(/[;\t]/).map(t=>t.trim()),[count,...awards]=v.map(Number)
if(!org||seen.has(org.toLowerCase())||!(v.length===1||x.contest&&v.length===4)||v.some(n=>!/^\d{1,7}$/.test(n))||awards.reduce((s,n)=>s+n,0)>count){
document.getElementById('resultError').textContent='Проверьте строку «'+line+'». Нужны разные организации, целые числа и не больше призовых мест, чем участий.';return}
seen.add(org.toLowerCase());arr.push({org,count,awards,known:awards.length===3})}
if(arr.length)db[x.k]=arr;else delete db[x.k]
localStorage.setItem('bilimSchoolResults',JSON.stringify(db));dlg.close();paint()
}
function csv(){fileOut('Аналитика мероприятий.csv',exportRows.map(r=>r.map(v=>'"'+String(v).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(';')).join('\r\n'))}
return {summary,show,repaint:paint,set:(k,v)=>{filter[k]=v;paint()},reset:()=>{filter={};paint()},csv,input,save}
})()
