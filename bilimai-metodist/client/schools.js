const schoolStats=(()=>{
const tabs=['Мероприятия','Оснащение школ','Педсостав','Внешний мониторинг','Активность учителей']
const groups=[
['Ученики','Классы-комплекты','Учебные кабинеты','Спортзалы','Компьютеры','Интерактивные панели','STEM-кабинеты','Лаборатории'],
['Педагог','Педагог-модератор','Педагог-эксперт','Педагог-исследователь','Педагог-мастер','Без категории / другие'],
['Участвовали в мероприятиях','Всего участий','Состоят в сообществах','Педагогические мастерские','Педагогические ассоциации','Творческие группы','Методические объединения','Группы Lesson Study','Другие сообщества']]
const tests=[['PISA','Математическая грамотность · 15 лет',2022,'баллы'],['МОДО','Читательская грамотность · 4 класс',2026,'% верных ответов'],['МОДО','Математическая грамотность · 9 класс',2026,'% верных ответов'],['TIMSS','Математика · 8 класс',2023,'баллы'],['PIRLS','Чтение · 4 класс',2021,'баллы']]
const seed=[
[[864,34,28,2,108,18,2,4],[12,19,16,11,2,4],[48,96,37,15,12,17,28,8,3],true,[[36,428],[77,76],[69,67],[38,482],[39,506]]],
[[1120,42,38,2,164,27,3,6],[14,22,24,17,4,3],[71,156,65,28,27,33,48,16,6],true,[[42,471],[92,84],[86,79],[44,521],null]],
[[726,29,25,1,92,14,1,3],[11,15,15,9,1,3],[39,73,32,14,10,12,22,6,2],false,[null,[64,74],[57,71],[29,494],[32,485]]],
[[540,23,20,1,58,10,1,2],[10,14,9,5,1,3],[26,47,22,8,7,11,15,4,1],false,[[26,414],[43,69],[46,62],null,[23,477]]]]
const key='bilimSchoolProfiles26'
let tab=0,schoolId=-1,test=0,source=[]
const data=()=>JSON.parse(localStorage.getItem(key)||'null')||structuredClone(seed)
const names=()=>orgs()
const total=a=>a.reduce((s,x)=>s+x,0)
const fmtN=x=>typeof x==='number'?x.toLocaleString('ru-RU',{maximumFractionDigits:1}):x
const pct=(a,b)=>b?fmtN(100*a/b)+'%':'—'
const colors=['#355bea','#12a68b','#8656d8','#db9329','#398acd','#7586a7']
const nav=()=>mode?'':`<div class=statTabs>${tabs.map((x,i)=>page===8&&aiPage===5&&!i?'':`<button aria-pressed="${tab===i}" onclick="schoolStats.open(${i})">${x}</button>`).join('')}</div>`
const metrics=items=>`<div class=schoolMetrics>${items.map(([label,n,sub],i)=>`<div class=box style="--tone:${colors[i]}"><small>${label}</small><strong>${fmtN(n)}</strong><span>${sub||''}</span></div>`).join('')}</div>`
const chart=(heading,items,den,foot='')=>`<div class="box schoolChart"><h2>${heading}</h2>${items.map(([name,n],i)=>`<div class=schoolMeasure><div><span>${esc(name)}</span><b>${fmtN(n)}${den!=null?' · '+pct(n,den):''}</b></div><div><i style="width:${100*n/(den??Math.max(...items.map(x=>x[1])))||0}%;background:${colors[i%6]}"></i></div></div>`).join('')}${foot?'<small>'+foot+'</small>':''}</div>`
function columns(title,items){
const max=Math.max(1,...items.map(x=>x[1]))
const unit=10**Math.floor(Math.log10(max/4))
const step=Math.max(1,Math.ceil(max/4/unit)*unit)
const top=4*step
return `<div class="box schoolChart"><h2>${title}</h2><div class=schoolPlot role=group aria-label="${esc(title)}">
<div class=schoolScale aria-hidden=true>${[4,3,2,1,0].map(n=>`<span>${fmtN(step*n)}</span>`).join('')}</div>
<div class=schoolColumns>${items.map(([name,n],i)=>`<div class=schoolColumn title="${esc(name)} · ${fmtN(n)}"><div style="height:${n/top*100}%;background:${colors[i%colors.length]}"><b>${fmtN(n)}</b></div><span>${esc(name)}</span></div>`).join('')}</div>
</div></div>`
}
function open(i){tab=i;insights.repaint()}
function view(rows){source=rows
const ds=data(),ids=ds.map((_,i)=>i).filter(i=>schoolId<0||schoolId===i)
const sum=f=>total(ids.map(i=>f(ds[i],i))),col=g=>groups[g].map((_,j)=>sum(d=>d[g][j]))
const a=col(0),b=col(1),c=col(2),staff=total(b),mob=sum(d=>+d[3])
const by=(f)=>ids.map(i=>[names()[i],f(ds[i],i)])
const grid=(title,head,fn,note='')=>`<div class="box schoolTable"><h2>${title}</h2>${note?'<small>'+note+'</small>':''}${tableOf(['Школа',...head],ids.map(i=>[names()[i],...fn(ds[i],i)]))}</div>`
let body=''
if(tab===1){
body=metrics([['Ученики',a[0],ids.length+' шк.'],['Классы-комплекты',a[1],a[1]?fmtN(a[0]/a[1])+' уч. на класс':''],['Учебные кабинеты',a[2],'Включая лаборатории'],['Спортзалы',a[3],'Отдельно от кабинетов']])+
`<div class=resultPair>${columns('Ученики по школам',by(d=>d[0][0]))}${columns('Оборудование и помещения',groups[0].slice(4).map((x,i)=>[x,a[i+4]]))}</div>`+
grid('Контингент и помещения',groups[0].slice(0,4),d=>d[0].slice(0,4))+grid('Оснащение и медиаподдержка',[...groups[0].slice(4),'Мобилограф'],d=>[...d[0].slice(4),d[3]?'Есть':'Нет'])
}
if(tab===2){
body=metrics([['Учителя',staff,'Всего в штате'],['Модераторы',b[1],pct(b[1],staff)+' от состава'],['Исследователи и мастера',b[3]+b[4],pct(b[3]+b[4],staff)+' от состава'],['Есть мобилограф',mob+' из '+ids.length,'По школам']])+
`<div class=resultPair>${chart('Квалификационные категории',groups[1].map((x,i)=>[x,b[i]]),staff)}${chart('Учителя по школам',by(d=>total(d[1])))}</div>`+
grid('Состав по школам',['Учителя','Педагог','Модераторы','Эксперты','Исследователи','Мастера','Прочие','Мобилограф'],d=>[total(d[1]),...d[1],d[3]?'Есть':'Нет'])
}
if(tab===3){
const [name,desc,year,unit]=tests[test],valid=ids.filter(i=>ds[i][4][test]),n=total(valid.map(i=>ds[i][4][test][0])),avg=n?total(valid.map(i=>{let [k,v]=ds[i][4][test];return k*v}))/n:'—'
body=`<label class="box testPick">Исследование и направление<select onchange="schoolStats.test(+this.value)">${tests.map(([x,y,z],i)=>`<option value="${i}" ${test===i?'selected':''}>${x} · ${z} · ${y}</option>`).join('')}</select></label>`+
metrics([['Исследование',name,year],['Школы с данными',valid.length+' из '+ids.length,'По выбранному направлению'],['Участники',n,'В школах с данными'],['Средний результат',avg,unit]])+
grid(desc,['Год','Участники','Средний результат · '+unit],d=>[year,...(d[4][test]||['—','—'])],'Среднее взвешено по числу участников. Прочерк означает отсутствие данных. Шкалы исследований различаются.')+
'<div class="box resultHelp">Демонстрация формата отчёта. Условные баллы не отражают официальные результаты школ и не предназначены для рейтинга.</div>'
}
if(tab===4){
body=metrics([['Учителя',staff,'Всего в штате'],['Участвовали',c[0],pct(c[0],staff)+' учителей'],['Участия',c[1],c[0]?fmtN(c[1]/c[0])+' на участника':''],['В сообществах',c[2],pct(c[2],staff)+' учителей']])+
`<div class=resultPair>${chart('Профессиональные сообщества',groups[2].slice(3).map((x,i)=>[x,c[i+3]]),staff,'Учитель может состоять в нескольких сообществах.')}${chart('Участники мероприятий по школам',by(d=>d[2][0]),null,'В каждой школе педагог учитывается один раз независимо от числа мероприятий.')}</div>`+
grid('Участие учителей за учебный год',['Учителя','Участники','Охват','Участия','Не участвовали','В сообществах'],d=>[total(d[1]),d[2][0],pct(d[2][0],total(d[1])),d[2][1],total(d[1])-d[2][0],d[2][2]])+
grid('Членство по школам',['Мастерские','Ассоциации','Творческие группы','Методобъединения','Lesson Study','Другие'],d=>d[2].slice(3))
const details=rows.filter(r=>r.i===1).flatMap(r=>r.rows.filter(v=>ids.some(i=>names()[i].toLowerCase()===v.org.trim().toLowerCase())).map(v=>[v.org,r.e.title,fmt(r.e.date),v.count]))
body+='<div class="box schoolTable"><h2>Участия по данным кабинета</h2><small>Отдельно от годовой сводки. Здесь учитываются записи мероприятий для учителей с указанием школы.</small>'+(details.length?tableOf(['Школа','Мероприятие','Дата','Участия'],details):'<p>Для выбранных школ нет записей. Добавьте разбивку по школам во вкладке «Мероприятия».</p>')+'</div>'
}
app.innerHTML=`<div class="flow resultView"><div class=between><div><h1>${page===8&&aiPage===5?'Диагностика школ':'Аналитика школ'}</h1><small>ОШ · 2026/2027 учебный год</small></div>${button('Скачать CSV','schoolStats.csv()','primary')}</div>${nav()}<div class="box schoolPick"><label>Школа<select onchange="schoolStats.choose(+this.value)"><option value="-1">Все школы</option>${names().map((x,i)=>`<option value="${i}" ${schoolId===i?'selected':''}>${x}</option>`).join('')}</select></label><small>Демонстрационные данные · Изменения сохраняются в этом браузере</small>${button('Изменить данные','schoolStats.edit()','attendBtn')}</div>${body}</div>`
}
function edit(i=schoolId<0?0:schoolId){
const d=data()[i]
const field=(name,label,v,max=999999,step=1,req=true)=>`<label>${label}<input type=number min=0 max=${max} step=${step} ${req?'required':''} name="${name}" value="${v??''}"></label>`
dlg.innerHTML=`<div class=between><h2>Данные школы</h2>${button('Закрыть','dlg.close()')}</div><form class="flow schoolEdit"><label>Школа<select onchange="schoolStats.edit(this.selectedIndex)">${opts(names(),names()[i])}</select></label>${groups.map((g,k)=>`<details ${[1,2,4][k]===tab?'open':''}><summary>${tabs[[1,2,4][k]]}</summary><div class=fields>${g.map((x,j)=>field(k+'_'+j,x,d[k][j])).join('')}${k===1?'<small class=wide>Общее число учителей считается по сумме категорий.</small>':''}${k===0?'<label>Мобилограф<select name=mob>'+opts(['Есть','Нет'],d[3]?'Есть':'Нет')+'</select></label>':''}</div></details>`).join('')}<details ${tab===3?'open':''}><summary>Внешний мониторинг</summary><small>Если данных нет, оставьте оба поля пустыми.</small>${tests.map(([x,y,z,u],j)=>`<p>${x} · ${z} · ${y}</p><div class=fields>${field('n'+j,'Участники',d[4][j]?.[0],999999,1,false)}${field('v'+j,u,d[4][j]?.[1],j===1||j===2?100:1000,0.1,false)}</div>`).join('')}</details><div role=alert></div><button class=primary>Сохранить данные</button></form>`
const f=dlg.querySelector('form')
f.addEventListener('invalid',ev=>{let p=ev.target.closest('details');if(p)p.open=true},true)
f.onsubmit=ev=>{ev.preventDefault();let fd=new FormData(f),err=t=>f.querySelector('[role=alert]').textContent=t
const out=groups.map((g,k)=>g.map((_,j)=>+fd.get(k+'_'+j))),c=out[2],n=total(out[1])
if(c[0]>n||c[2]>n||c[1]<c[0]||(!c[0]&&c[1]))return err('Проверьте число участников, участий и численность педагогов.')
if(c.slice(3).some(v=>v>c[2])||total(c.slice(3))<c[2])return err('Проверьте число педагогов в сообществах и разбивку по группам.')
let scores=[]
for(let j=0;j<tests.length;j++){let a=fd.get('n'+j),b=fd.get('v'+j);if(a===''&&b===''){scores.push(null);continue}if(+a<1||b==='')return err('Укажите число участников и результат для '+tests[j][0]+', либо очистите оба поля.');scores.push([+a,+b])}
let ds=data();ds[i]=[...out,fd.get('mob')==='Есть',scores];localStorage.setItem(key,JSON.stringify(ds));dlg.close();schoolId=i;insights.repaint()}
if(!dlg.open)dlg.showModal();dlg.scrollTop=0
}
function csv(){
const rows=[['Демонстрационные данные',tabs[tab],schoolId<0?'Все школы':names()[schoolId],'2026/2027']]
if(tab===3)rows.push(tests[test])
app.querySelectorAll('.schoolMetrics .box').forEach(b=>rows.push([...b.children].map(x=>x.textContent)))
app.querySelectorAll('.schoolTable').forEach(b=>{rows.push([],[b.querySelector('h2').textContent]);b.querySelectorAll('tr').forEach(r=>rows.push([...r.cells].map(c=>c.textContent)))})
fileOut(tabs[tab]+'.csv',rows.map(r=>r.map(v=>'"'+String(v).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(';')).join('\r\n'))
}
return {nav,view,open,edit,csv,active:()=>!mode&&tab!==0,choose:i=>{schoolId=i;insights.repaint()},test:i=>{test=i;insights.repaint()},reset:diagnostic=>{tab=diagnostic&&!mode?1:0;schoolId=-1}}
})()
