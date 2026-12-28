const schoolStats=(()=>{
const tabs=['Мероприятия','Оснащение школ','Состав работников школ','Карта педагогических знаний','Мониторинг обучающихся']
const groups=[
['Учебные кабинеты','Спортзалы','Компьютеры','Интерактивные панели','STEM-кабинеты','Лаборатории'],
['Педагог','Педагог-модератор','Педагог-эксперт','Педагог-исследователь','Педагог-мастер','Без категории / другие'],
['Участвовали в мероприятиях','Всего участий','Состоят в сообществах','Педагогические мастерские','Педагогические ассоциации','Творческие группы','Методические объединения','Группы Lesson Study','Другие сообщества']]
const tests=[['PISA','Математическая грамотность · 15 лет',2022,'баллы'],['МОДО','Читательская грамотность · 4 класс',2026,'% верных ответов'],['МОДО','Математическая грамотность · 9 класс',2026,'% верных ответов'],['TIMSS','Математика · 8 класс',2023,'баллы'],['PIRLS','Чтение · 4 класс',2021,'баллы']]
const seed=[
[[864,34,28,2,108,18,2,4],[12,19,16,11,2,4],[48,96,37,15,12,17,28,8,3],true,[[36,428],[77,76],[69,67],[38,482],[39,506]]],
[[1120,42,38,2,164,27,3,6],[14,22,24,17,4,3],[71,156,65,28,27,33,48,16,6],true,[[42,471],[92,84],[86,79],[44,521],null]],
[[726,29,25,1,92,14,1,3],[11,15,15,9,1,3],[39,73,32,14,10,12,22,6,2],false,[null,[64,74],[57,71],[29,494],[32,485]]],
[[540,23,20,1,58,10,1,2],[10,14,9,5,1,3],[26,47,22,8,7,11,15,4,1],false,[[26,414],[43,69],[46,62],null,[23,477]]]]
const roomTabs=['Учебные кабинеты','Актовые залы','Спортзалы','Медиаоборудование']
const extras=['Лингафонные кабинеты','Компьютерные классы','Места в учебных кабинетах','Места в компьютерных классах','Актовые залы','Места в актовых залах','Вместимость спортзалов','Занимаются одновременно','Мячи','Гимнастические маты','Тренажёры','Спортивные сетки','Экраны','Микрофоны без петличек','Камеры','Петличные микрофоны']
const examples=[
[2,3,756,60,1,220,72,56,36,18,6,4,12,8,5,4],
[3,4,1020,96,1,320,84,68,54,24,10,6,19,12,8,6],
[1,2,650,36,1,180,36,28,24,12,4,2,9,6,4,2],
[1,2,500,32,1,140,32,25,18,10,3,2,8,5,3,2]]
const areas=['Предметные знания','Методика преподавания','Оценивание','Цифровые инструменты']
const assessed=[[40,36,32,28,34],[55,50,47,43,49],[32,28,26,22,25],[26,21,19,17,20]]
const staffTabs=['Качественный состав педагогов','Квалификационные категории','Активность учителей']
const profiles=[
 ['Образование',['Техническое и профессиональное','Высшее','Послевузовское']],
 ['Педагогический стаж',['Менее 3 лет','3–5 лет','6–10 лет','11–20 лет','21 год и более']]
]
const profileExamples=[
 [[5,48,11],[7,9,13,21,14]],
 [[4,60,20],[6,12,17,28,21]],
 [[6,40,8],[8,6,11,17,12]],
 [[7,30,5],[5,7,9,11,10]]
]
const advanced=d=>total(d[1].slice(2,5))
const higher=d=>total(d[7][0].slice(1))
const countShare=(v,n)=>fmtN(v)+' · '+pct(v,n)
let room=0,staffView=0
const key='bilimSchoolProfiles26'
let tab=0,schoolId=-1,test=0,source=[]
function data(){
const ds=JSON.parse(localStorage.getItem(key)||'null')||structuredClone(seed)
return ds.map((d,i)=>{
if(d[0].length===8)d[0]=d[0].slice(2)
d[5]??=examples[i].slice()
d[6]??=assessed[i][0]<=total(d[1])?assessed[i].slice():[0,0,0,0,0]
d[7]??=d[1].every((n,j)=>n===seed[i][1][j])?structuredClone(profileExamples[i]):profiles.map(([,labels])=>labels.map(()=>0))
return d
})
}
const names=()=>orgs()
const total=a=>a.reduce((s,x)=>s+x,0)
const fmtN=x=>typeof x==='number'?x.toLocaleString('ru-RU',{maximumFractionDigits:1}):x
const pct=(a,b)=>b?fmtN(100*a/b)+'%':'—'
const colors=['#355bea','#12a68b','#8656d8','#db9329','#398acd','#7586a7']
function nav(){
if(mode||page!==11)return ''
const anchor=side.querySelector('button[onclick="go(11)"]')
if(!anchor)return ''
side.querySelector('.analysisMenu')?.remove()
anchor.insertAdjacentHTML('afterend','<div class="analysisMenu diagMenu">'+button(tabs[0],'schoolStats.open(0)','active')+'</div>')
return ''
}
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
function open(i){if(i===4)return;side.classList.remove('open');tab=i;insights.repaint()}
const subTabs=(items,chosen)=>`<div class=roomNav>${items.map((v,i)=>`<button aria-pressed="${i===chosen}" onclick="schoolStats.section(${i})">${v}</button>`).join('')}</div>`
function section(i){if(tab===1)room=i;else staffView=i;insights.repaint()}
function view(rows){source=rows
const ds=data(),ids=ds.map((_,i)=>i).filter(i=>schoolId<0||schoolId===i)
const sum=f=>total(ids.map(i=>f(ds[i],i))),col=g=>groups[g].map((_,j)=>sum(d=>d[g][j]))
const a=col(0),b=col(1),c=col(2),staff=total(b),mob=sum(d=>+d[3])
const by=(f)=>ids.map(i=>[names()[i],f(ds[i],i)])
const grid=(title,head,fn,note='')=>`<div class="box schoolTable"><h2>${title}</h2>${note?'<small>'+note+'</small>':''}${tableOf(['Школа',...head],ids.map(i=>[names()[i],...fn(ds[i],i)]))}</div>`
let body=''
const x=extras.map((_,j)=>sum(d=>d[5][j]))
const byExtra=j=>by(d=>d[5][j])
const pairs=(a,b)=>'<div class=resultPair>'+a+b+'</div>'
if(tab===1){
body=metrics([['Учебные кабинеты',a[0],fmtN(x[2])+' мест'],['Компьютеры',a[2],a[5]+' лаб. · '+a[4]+' STEM-каб.'],['Актовые залы',x[4],fmtN(x[5])+' мест'],['Спортзалы',a[1],'Вместимость · '+x[6]+' чел.']])+subTabs(roomTabs,room)
if(room===0)body+=pairs(columns('Учебные кабинеты по школам',by(d=>d[0][0])),columns('Специализированные кабинеты',[['Лингафонные',x[0]],['Компьютерные',x[1]],['STEM',a[4]],['Лаборатории',a[5]]]))+
grid('Учебные кабинеты и посадочные места',['Кабинеты','Всего мест','Лингафонные','Компьютерные классы','Места в компьютерных классах','STEM','Лаборатории'],d=>[d[0][0],d[5][2],d[5][0],d[5][1],d[5][3],d[0][4],d[0][5]],'Специализированные кабинеты и их места включены в общее количество.')+
grid('Цифровое оснащение',['Компьютеры','Интерактивные панели','Экраны'],d=>[d[0][2],d[0][3],d[5][12]],'Количество единиц по всей школе.')
if(room===1)body+=pairs(columns('Актовые залы по школам',byExtra(4)),columns('Посадочные места в актовых залах',byExtra(5)))+grid('Вместимость актовых залов',['Актовые залы','Посадочные места','В среднем на зал'],d=>[d[5][4],d[5][5],d[5][4]?fmtN(d[5][5]/d[5][4]):'—'])
if(room===2)body+=pairs(columns('Спортзалы по школам',by(d=>d[0][1])),columns('Спортивный инвентарь',[['Мячи',x[8]],['Маты',x[9]],['Тренажёры',x[10]],['Сетки',x[11]]]))+
grid('Загрузка спортзалов',['Спортзалы','Вместимость, чел.','Занимаются одновременно','Загрузка'],d=>[d[0][1],d[5][6],d[5][7],pct(d[5][7],d[5][6])],'По выбранным школам одновременно занимаются '+x[7]+' из '+x[6]+' человек. Загрузка — '+pct(x[7],x[6])+'.')+
grid('Оснащение спортзалов',extras.slice(8,12),d=>d[5].slice(8,12))
if(room===3)body+=pairs(columns('Медиатехника по всем помещениям',[['Экраны',x[12]],['Микрофоны',x[13]],['Камеры',x[14]],['Петлички',x[15]]]),columns('Интерактивные панели по школам',by(d=>d[0][3])))+
grid('Оборудование и медиаподдержка',['Экраны','Интерактивные панели','Микрофоны без петличек','Камеры','Петлички','Мобилограф'],d=>[d[5][12],d[0][3],...d[5].slice(13),d[3]?'Есть':'Нет'],'Итоги по школе. Экраны и панели учитываются отдельно, петлички не входят в число остальных микрофонов.')
}
if(tab===2)body=subTabs(staffTabs,staffView)
if(tab===2&&staffView===0){
 const summary=(label,value)=>[label,pct(value,staff),fmtN(value)+' из '+fmtN(staff)+' педагогов']
 const breakdown=profiles.map(([title,labels],k)=>{
  const values=labels.map((label,j)=>[label,sum(d=>d[7][k][j])])
  const missing=staff-total(values.map(row=>row[1]))
  if(missing)values.push(['Нет данных',missing])
  return chart(title,values,staff)
 })
 body+=metrics([['Педагоги',staff,'Школ в выборке — '+ids.length],
  summary('Высшее и послевузовское образование',sum(higher)),
  summary('Эксперты, исследователи и мастера',sum(advanced)),
  summary('Стаж менее 3 лет',sum(d=>d[7][1][0]))])+
 pairs(...breakdown)+
 grid('Качественный состав по школам',['Педагоги','Высшее и послевузовское образование','Эксперты, исследователи и мастера','Стаж менее 3 лет','Стаж от 21 года'],d=>{
  const n=total(d[1])
  return [n,...[higher(d),advanced(d),d[7][1][0],d[7][1][4]].map(v=>countShare(v,n))]
 },'В каждой строке указаны число педагогов и их доля от всех педагогов школы. Один человек может входить в несколько столбцов.')+
 profiles.map(([title,labels],k)=>'<details class="box"><summary>'+title+' по школам</summary>'+grid(title,labels.concat('Нет данных'),d=>[...d[7][k],total(d[1])-total(d[7][k])])+'</details>').join('')
}
if(tab===2&&staffView===1){
body+=metrics([['Учителя',staff,'Всего в штате'],['Модераторы',b[1],pct(b[1],staff)+' от состава'],['Исследователи и мастера',b[3]+b[4],pct(b[3]+b[4],staff)+' от состава'],['Есть мобилограф',mob+' из '+ids.length,'По школам']])+
`<div class=resultPair>${chart('Квалификационные категории',groups[1].map((x,i)=>[x,b[i]]),staff)}${chart('Учителя по школам',by(d=>total(d[1])))}</div>`+
grid('Состав по школам',['Учителя','Педагог','Модераторы','Эксперты','Исследователи','Мастера','Прочие','Мобилограф'],d=>[total(d[1]),...d[1],d[3]?'Есть':'Нет'])
}
if(tab===3){
const [name,desc,year,unit]=tests[test],valid=ids.filter(i=>ds[i][4][test]),n=total(valid.map(i=>ds[i][4][test][0])),avg=n?total(valid.map(i=>{let [k,v]=ds[i][4][test];return k*v}))/n:'—'
const surveyed=sum(d=>d[6][0]),mastery=areas.map((v,j)=>[v,sum(d=>d[6][j+1])])
body=metrics([['Учителя',staff],['Прошли диагностику',surveyed],['Охват',pct(surveyed,staff)],['Не участвовали',staff-surveyed]])+
pairs(chart('Достигли целевого уровня',mastery,surveyed,'Доля от числа прошедших диагностику по каждому направлению.'),columns('Прошли диагностику по школам',by(d=>d[6][0])))+
grid('Карта педагогических знаний',['Прошли диагностику',...areas],d=>[d[6][0],...d[6].slice(1).map(v=>pct(v,d[6][0]))],'Демонстрационные показатели. Один педагог может достичь целевого уровня по нескольким направлениям.')+
`<details class="box scoreArchive"><summary>Архив исследований · PISA, МОДО, TIMSS, PIRLS</summary><label class="box testPick">Исследование и направление<select onchange="schoolStats.test(+this.value)">${tests.map(([x,y,z],i)=>`<option value="${i}" ${test===i?'selected':''}>${x} · ${z} · ${y}</option>`).join('')}</select></label>`+
metrics([['Исследование',name,year],['Школы с данными',valid.length+' из '+ids.length,'По выбранному направлению'],['Участники',n,'В школах с данными'],['Средний результат',avg,unit]])+
grid(desc,['Год','Участники','Средний результат · '+unit],d=>[year,...(d[4][test]||['—','—'])],'Среднее взвешено по числу участников. Прочерк означает отсутствие данных. Шкалы исследований различаются.')+
'<div class="box resultHelp">Демонстрация формата отчёта. Условные баллы не отражают официальные результаты школ и не предназначены для рейтинга.</div></details>'
}
if(tab===2&&staffView===2){
body+=metrics([['Учителя',staff,'Всего в штате'],['Участвовали',c[0],pct(c[0],staff)+' учителей'],['Участия',c[1],c[0]?fmtN(c[1]/c[0])+' на участника':''],['В сообществах',c[2],pct(c[2],staff)+' учителей']])+
`<div class=resultPair>${chart('Профессиональные сообщества',groups[2].slice(3).map((x,i)=>[x,c[i+3]]),staff,'Учитель может состоять в нескольких сообществах.')}${chart('Участники мероприятий по школам',by(d=>d[2][0]),null,'В каждой школе педагог учитывается один раз независимо от числа мероприятий.')}</div>`+
grid('Участие учителей за учебный год',['Учителя','Участники','Охват','Участия','Не участвовали','В сообществах'],d=>[total(d[1]),d[2][0],pct(d[2][0],total(d[1])),d[2][1],total(d[1])-d[2][0],d[2][2]])+
grid('Членство по школам',['Мастерские','Ассоциации','Творческие группы','Методобъединения','Lesson Study','Другие'],d=>d[2].slice(3))
const details=rows.filter(r=>r.i===1).flatMap(r=>r.rows.filter(v=>ids.some(i=>names()[i].toLowerCase()===v.org.trim().toLowerCase())).map(v=>[v.org,r.e.title,fmt(r.e.date),v.count]))
body+='<div class="box schoolTable"><h2>Участия по данным кабинета</h2><small>Отдельно от годовой сводки. Здесь учитываются записи мероприятий для учителей с указанием школы.</small>'+(details.length?tableOf(['Школа','Мероприятие','Дата','Участия'],details):'<p>Для выбранных школ нет записей. Добавьте результаты по школам в сводке мероприятий.</p>')+'</div>'
}
app.innerHTML=`<div class="flow resultView"><div class=between><div><h1>${tabs[tab]}</h1><small>ОШ · 2026/2027 учебный год</small></div>${button('Скачать CSV','schoolStats.csv()','primary')}</div>${nav()}<div class="box schoolPick"><label>Школа<select onchange="schoolStats.choose(+this.value)"><option value="-1">Все школы</option>${names().map((x,i)=>`<option value="${i}" ${schoolId===i?'selected':''}>${x}</option>`).join('')}</select></label><small>Демонстрационные данные · Изменения сохраняются в этом браузере</small>${button('Изменить данные','schoolStats.edit()','attendBtn')}</div>${body}</div>`
}
function edit(i=schoolId<0?0:schoolId){
const d=data()[i]
const field=(name,label,v,max=999999,step=1,req=true)=>`<label>${label}<input type=number min=0 max=${max} step=${step} ${req?'required':''} name="${name}" value="${v??''}"></label>`
dlg.innerHTML=`<div class=between><h2>Данные школы</h2>${button('Закрыть','dlg.close()')}</div><form class="flow schoolEdit"><label>Школа<select onchange="schoolStats.edit(this.selectedIndex)">${opts(names(),names()[i])}</select></label>${roomTabs.map((title,r)=>`<details ${tab===1&&room===r?'open':''}><summary>${title}</summary><div class=fields>${[[0,2,3,4,5],[],[1],[]][r].map(j=>field('0_'+j,groups[0][j],d[0][j])).join('')}${[[0,1,2,3],[4,5],[6,7,8,9,10,11],[12,13,14,15]][r].map(j=>field('extra'+j,extras[j],d[5][j])).join('')}${r===3?'<label>Мобилограф<select name=mob>'+opts(['Есть','Нет'],d[3]?'Есть':'Нет')+'</select></label>':''}</div></details>`).join('')}
<details data-profile ${tab===2&&staffView===0?'open':''}><summary>Качественный состав педагогов</summary><small>Укажите каждого педагога один раз по наивысшему уровню образования и один раз по стажу в полных годах. Разница с численностью по категориям попадёт в «Нет данных».</small>
${profiles.map(([title,labels],k)=>`<h3>${title}</h3><div class=fields>${labels.map((label,j)=>field('profile'+k+'_'+j,label,d[7][k][j])).join('')}</div>`).join('')}</details>
${[1,2].map(k=>`<details ${tab===2&&staffView===k?'open':''}><summary>${staffTabs[k]}</summary><div class=fields>${groups[k].map((x,j)=>field(k+'_'+j,x,d[k][j])).join('')}${k===1?'<small class=wide>Общее число учителей считается по сумме категорий.</small>':''}</div></details>`).join('')}
<details ${tab===3?'open':''}><summary>Карта педагогических знаний</summary><small>Укажите число прошедших диагностику, затем число достигших целевого уровня в каждом направлении.</small><div class=fields>${['Прошли диагностику',...areas].map((v,j)=>field('map'+j,v,d[6][j])).join('')}</div></details>
<details><summary>Архив исследований</summary><small>Если данных нет, оставьте оба поля пустыми.</small>${tests.map(([x,y,z,u],j)=>`<p>${x} · ${z} · ${y}</p><div class=fields>${field('n'+j,'Участники',d[4][j]?.[0],999999,1,false)}${field('v'+j,u,d[4][j]?.[1],j===1||j===2?100:1000,0.1,false)}</div>`).join('')}</details><div role=alert></div><button class=primary>Сохранить данные</button></form>`
const f=dlg.querySelector('form')
f.addEventListener('invalid',ev=>{let p=ev.target.closest('details');if(p)p.open=true},true)
f.onsubmit=ev=>{ev.preventDefault();let fd=new FormData(f),err=t=>f.querySelector('[role=alert]').textContent=t
const out=groups.map((g,k)=>g.map((_,j)=>+fd.get(k+'_'+j))),c=out[2],n=total(out[1])
const profile=profiles.map(([,labels],k)=>labels.map((_,j)=>+fd.get('profile'+k+'_'+j)))
const over=profile.findIndex(row=>total(row)>n)
if(over>=0){
 f.querySelector('[data-profile]').open=true
 return err('В разделе «'+profiles[over][0]+'» указано '+total(profile[over])+' чел. По категориям педагогов всего '+n+'. Проверьте данные.')
}
if(c[0]>n||c[2]>n||c[1]<c[0]||(!c[0]&&c[1]))return err('Проверьте число участников, участий и численность педагогов.')
if(c.slice(3).some(v=>v>c[2])||total(c.slice(3))<c[2])return err('Проверьте число педагогов в сообществах и разбивку по группам.')
const extra=extras.map((_,j)=>+fd.get('extra'+j)),ped=d[6].map((_,j)=>+fd.get('map'+j))
if(ped[0]>n||ped.slice(1).some(x=>x>ped[0]))return err('Проверьте количество прошедших диагностику и достигших целевого уровня.')
if(extra[3]>extra[2]||(!extra[1]&&extra[3]))return err('Проверьте количество мест в компьютерных классах и общее число мест.')
if(!extra[4]&&extra[5])return err('Добавьте актовый зал или обнулите число мест в нём.')
if(!out[0][1]&&(extra[6]||extra[7]))return err('Укажите количество спортзалов или обнулите их вместимость и загрузку.')
let scores=[]
for(let j=0;j<tests.length;j++){let a=fd.get('n'+j),b=fd.get('v'+j);if(a===''&&b===''){scores.push(null);continue}if(+a<1||b==='')return err('Укажите число участников и результат для '+tests[j][0]+', либо очистите оба поля.');scores.push([+a,+b])}
let ds=data();ds[i]=[...out,fd.get('mob')==='Есть',scores,extra,ped,profile];localStorage.setItem(key,JSON.stringify(ds));dlg.close();schoolId=i;insights.repaint()}
if(!dlg.open)dlg.showModal();dlg.scrollTop=0
}
function csv(){
const rows=[['Демонстрационные данные',tabs[tab],schoolId<0?'Все школы':names()[schoolId],'2026/2027']]
if(tab===1)rows.push([roomTabs[room]])
if(tab===2)rows.push([staffTabs[staffView]])
app.querySelectorAll('.schoolMetrics .box').forEach(b=>{if(!b.closest('.scoreArchive'))rows.push([...b.children].map(x=>x.textContent))})
app.querySelectorAll('.schoolTable').forEach(b=>{if(b.closest('.scoreArchive')){if(!b.closest('details').open)return;rows.push(tests[test])}rows.push([],[b.querySelector('h2').textContent]);b.querySelectorAll('tr').forEach(r=>rows.push([...r.cells].map(c=>c.textContent)))})
fileOut(tabs[tab]+'.csv',rows.map(r=>r.map(v=>'"'+String(v).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(';')).join('\r\n'))
}
return {nav,view,open,section,edit,csv,active:()=>!mode&&tab!==0,choose:i=>{schoolId=i;insights.repaint()},test:i=>{test=i;insights.repaint();app.querySelector('.scoreArchive').open=true},reset:diagnostic=>{tab=diagnostic&&!mode?Math.max(0,diagnosticPage()):0;room=staffView=0;schoolId=-1}}
})()

