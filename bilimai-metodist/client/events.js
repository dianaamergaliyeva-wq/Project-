const methodDash=(()=>{
const topics=[
['Цель урока и ожидаемые результаты',60,21,16,'Сформулируйте результат через действие ученика, которое можно проверить к концу урока.','Предложите коллегам переписать три цели урока и подобрать к каждой проверочное задание.'],
['Структура и этапы урока',82,22,1,'Свяжите каждый этап урока с ожидаемым результатом.','Разберите КСП на заседании методического объединения. Отметьте, где ученик пробует новый способ самостоятельно.'],
['Цель урока, задания и проверка результата',69,30,12,'Проверьте, измеряет ли итоговое задание заявленное умение.','Сопоставьте цель, задание и критерий на примере двух ученических работ.'],
['Выбор метода под цель и класс',75,23,11,'Подбирайте метод с учётом подготовки класса.','Сравните два способа изучения одной темы и обсудите, кому подходит каждый.'],
['Объяснение, показ и практика',84,29,2,'При показе образца проговаривайте ход рассуждения. Во время практики постепенно сокращайте помощь.','Проведите открытый фрагмент урока с показом образца и самостоятельной практикой.'],
['Вопросы и организация обсуждения',73,19,7,'Дайте классу время на обдумывание ответа.','Подготовьте три открытых вопроса и обсудите ответы учеников в парах.'],
['Совместная работа учеников',76,32,9,'Заранее распределите роли и договоритесь об общем результате.','Проверьте вклад каждого участника группы с помощью индивидуального задания.'],
['Дифференциация: адаптация заданий и помощи',82,23,1,'Адаптируйте помощь к конкретному затруднению ученика, сохраняя общую цель урока.','Подготовьте к одному заданию три варианта подсказок и опробуйте их в классе.'],
['Правила и порядок работы',67,13,8,'Договоритесь с классом о нескольких понятных правилах.','Отработайте короткую инструкцию для перехода к групповой работе.'],
['Время и темп урока',64,12,12,'Оставьте время на самостоятельную работу и проверку результата.','Проведите хронометраж урока и скорректируйте длительность этапов.'],
['Наблюдение за работой класса',78,25,4,'Фиксируйте, на каком шаге ученики испытывают трудности.','Используйте лист наблюдения и обсудите с коллегой подходящие подсказки.'],
['Поддерживающее общение с учениками',72,24,13,'Сохраняйте уважительный тон и помогайте ученику самостоятельно сделать следующий шаг.','Разыграйте ситуации обратной связи после ошибки и сравните формулировки.'],
['Реакция на нарушения поведения',53,7,17,'Соотносите меру с ситуацией. При единичном нарушении напомните правило. Если кто-то в опасности, сначала остановите действие.','На встрече с коллегами разберите три ситуации и составьте последовательность действий педагога.'],
['Безопасные отношения между учениками',76,23,7,'Обсудите с классом границы допустимого общения.','Проведите разбор ситуации исключения из группы и отработайте обращение за помощью.']]
const domains=['Планирование и организация урока','Планирование и методы обучения','Организация работы класса']
const groups=[['1. '+domains[1],0,8,75],['1.1. Цель и структура урока',0,3,70],['1.2. Методы и приёмы обучения',3,8,78],['2. '+domains[2],8,14,68],['2.1. Правила, время и ход урока',8,11,70],['2.2. Поддерживающая и безопасная среда',11,14,67]]
const ids=topics.map((_,i)=>i),code=i=>'C'+String(i+1).padStart(2,'0'),mean=a=>Math.round(a.reduce((s,n)=>s+n,0)/a.length)
const level=n=>n>=80?'Высокий':n>=60?'Средний':'Низкий'
const tally=a=>[a.filter(n=>n>=80).length,a.filter(n=>n<60).length]
function summarize(rows){
let s=rows.map(mean)
return {score:mean(s),levels:tally(s),parts:ids.map(i=>{
let a=rows.map(r=>r[i]),bins=Array(10).fill(0)
a.forEach(n=>bins[Math.min(9,Math.floor(n/10))]++)
return [mean(a),...tally(a),bins]})}
}
const sample={completedAt:'2026-12-10T11:08:54+05:00',title:'Первичная диагностика',date:'2026-12-10',total:45,n:45,demo:true,
sets:[[72,25,10],[75,26,9],[68,18,12]].map(([score,h,l])=>({score,levels:[h,l],parts:topics.map(([,v,a,b],i)=>{
let bins=[0,0,0,0,0,0,0,0,0,0],m=45-a-b
for(let j=0;j<b;j++)bins[[2,4,5,3,5][j%5]]++
bins[6]=Math.ceil(m/2);bins[7]=Math.floor(m/2);bins[8]=Math.ceil(a*.65);bins[9]=a-bins[8]
return [v,a,b,i?bins:[2,0,7,0,7,0,8,0,16,5]]})}))}
let org=0,domain=0,run=0,focus=0,compare=-1,expanded=false,lastMode,records,active,set,subset,good,weak
const key=(i=org)=>'bilimDash1-'+mode+'-'+i
const heading=()=>mode?'колледжа':'школы'
const select=(label,list,value,action)=>`<label>${label}<select onchange="methodDash.change('${action}',+this.value)">${list.map(([v,t])=>`<option value="${v}" ${v===value?'selected':''}>${esc(t)}</option>`).join('')}</select></label>`
const items=a=>a.map((x,i)=>[i,x])
const labels=['Высокий','Средний','Низкий'],colors=['#009b72','#ef9e0b','#ed394c']
const legend=a=>'<div class=mdLegend>'+labels.map((t,i)=>`<span><i style="background:${colors[i]}"></i>${t} <b>${a?a[i]:''}</b></span>`).join('')+'</div>'
function bar([h,l],full=false,count=active.n){
let a=[h,count-h-l,l],desc=labels.map((t,i)=>t+' '+a[i]).join(', ')
return `<div class=mdBar role=img aria-label="${desc}" title="${desc}">${a.map((n,i)=>`<i style="width:${100*n/count}%;background:${colors[i]}"></i>`).join('')}</div>`+(full?legend(a):'')
}
const badge=n=>`<span class="mdTag md${n>=80?2:n>=60?1:0}">${level(n)}</span>`
const link=i=>`<button class=mdLink onclick="methodDash.detail(${i})"><small>${code(i)}</small>${topics[i][0]}</button>`
const box=(title,body,side='')=>`<section class="box"><div class="between wrap"><h2>${title}</h2>${side}</div>${body}</section>`
function highlights(strong){
let list=strong?good:weak
return box(strong?'Сильные стороны '+(onMap()&&chosen<0?'территории':heading()):'Требуют внимания',list.slice(0,expanded||strong?list.length:3).map(i=>`<button class="mdCard ${strong?'positive':''}" onclick="methodDash.detail(${i})"><b>${topics[i][0]}<span>${set.parts[i][strong?1:2]} из ${active.n} на ${strong?'высоком':'низком'} уровне</span></b><span>${topics[i][4]}</span><strong>›</strong></button>`).join('')+(!list.length?'<p>Нет компонентов по этому критерию.</p>':'')+(!strong&&list.length>3?button(expanded?'Свернуть':'Показать все','methodDash.toggle()'):''),'<small>Компонентов · '+list.length+'</small>')
}
function radar(){
const point=(j,v)=>{let a=j*2*Math.PI/subset.length;return [150+v*Math.sin(a),150-v*Math.cos(a)]}
const poly=f=>subset.map((i,j)=>point(j,f(i)).join(',')).join(' ')
return `<svg class=mdRadar viewBox="0 0 300 300" role=img aria-label="Профиль компонентов от 0 до 100 процентов">${[20,40,60,80,100].map(n=>`<polygon points="${poly(()=>n)}" fill="none" stroke="#d8deea"/>`).join('')}${subset.map((i,j)=>`<path d="M150 150L${point(j,100)}" stroke="#d8deea"/><text x="${point(j,120)[0]}" y="${point(j,120)[1]+4}" text-anchor="middle" font-size="11">${code(i)}</text>`).join('')}<polygon points="${poly(i=>set.parts[i][0])}" fill="#345aec33" stroke="#345aec"/>${subset.map((i,j)=>`<circle cx="${point(j,set.parts[i][0])[0]}" cy="${point(j,set.parts[i][0])[1]}" r="3" fill="#345aec"><title>${topics[i][0]} · ${set.parts[i][0]}%</title></circle>`).join('')}</svg><details><summary>Коды компонентов и результаты</summary>${subset.map(i=>link(i)+' '+set.parts[i][0]+'%').join('<br>')}</details>`
}
function distribution(i){
let a=set.parts[i][3],label=j=>j*10+'–'+(j+1)*10+'%'
return '<div class=mdHist>'+a.map((v,j)=>`<div><b>${v||''}</b><i style="height:${v/Math.max(...a)*80}%"></i><span>${label(j)}</span></div>`).join('')+'</div><details><summary>Данные распределения</summary>'+a.map((n,j)=>label(j)+' · '+n).join('<br>')+'</details>'
}
const sections=()=>groups.filter((g,i)=>!domain||Math.floor(i/3)===domain-1).map(([t,a,b,v])=>[t,active.demo?v:mean(ids.slice(a,b).map(i=>set.parts[i][0])),b-a>3])
const runName=r=>r.date.split('-').reverse().join('.')+' · '+r.title
function comparison(){
let previous=records[compare]?.sets[domain]
return select('Сравнить с проведением',[[-1,'Выберите проведение'],...records.flatMap((r,i)=>i===run||!r.n?[]:[[i,runName(r)]])],compare,'compare')+(previous?[[null,'Средний результат'],...subset.map(i=>[i,topics[i][0]])].map(([i,t])=>{
let now=i==null?set.score:set.parts[i][0],then=i==null?previous.score:previous.parts[i][0],delta=now-then
return `<div class=mdRow>${t}<b>${then}% → ${now}% · ${delta>0?'+':''}${delta} п. п.</b></div>`}).join(''):'<p>Выберите другое завершённое проведение по этой организации. После повторной диагностики здесь появится динамика.</p>')
}
let schoolFilter=-1,statusFilter=0,historyPage=0,historyMode
function readRuns(i){
const list=JSON.parse(localStorage.getItem(key(i))||'[]')
if(!i)list.push(sample)
return list.sort((a,b)=>b.date.localeCompare(a.date))
}
const endTime=r=>r.completedAt?new Date(r.completedAt).toLocaleString('ru-RU',{timeZone:'Asia/Almaty',dateStyle:'short',timeStyle:'medium'}):r.n?'Не зафиксировано':'—'
function historyView(){
if(historyMode!==mode){schoolFilter=-1;statusFilter=historyPage=0;historyMode=mode}
const schools=namesWithCity(),status=['Все статусы','Запланировано','Завершено']
const rows=schools.flatMap((_,i)=>schoolFilter!==-1&&schoolFilter!==i?[]:readRuns(i).map((r,j)=>({r,i,j}))).filter(({r})=>!statusFilter||statusFilter===(r.n?2:1)).sort((a,b)=>b.r.date.localeCompare(a.r.date))
const pages=Math.max(1,Math.ceil(rows.length/10))
historyPage=Math.min(historyPage,pages-1)
const body=rows.slice(historyPage*10,historyPage*10+10).map(({r,i,j})=>`<tr>
<td><b>${esc(r.title)}</b><small>${esc(r.date.split('-').reverse().join('.'))}${r.demo?' · Демо':''}</small></td>
<td>${esc(schools[i])}</td><td><span class="mdTag md${r.n?2:1}">${status[r.n?2:1]}</span></td>
<td>${r.n} из ${r.total}</td><td>${endTime(r)}</td><td><button class="plain" onclick="methodDash.openRun(${i},${j})">Открыть ${icon(8)}</button></td></tr>`).join('')
app.innerHTML=`<div class="mdash runHistory"><div class="between wrap"><div><h1>История диагностик</h1><small>${mode?'Колледжи':'Школы'} · Данные этого браузера · Время Астаны</small></div>${button(icon(6)+'Создать проведение','methodDash.create(true)','primary')}</div>
<div class="runFilters">${select(mode?'Колледж':'Школа',[[-1,mode?'Все колледжи':'Все школы'],...items(schools)],schoolFilter,'schoolFilter')}${select('Статус',items(status),statusFilter,'statusFilter')}</div>
<section class=box><h2>Проведения диагностики</h2>
<div class=runScroll><table><thead><tr><th>Название и дата</th><th>${mode?'Колледж':'Школа'}</th><th>Статус</th><th>Участие</th><th>Окончание</th><th>Действие</th></tr></thead><tbody>${body||'<tr><td colspan="6">Нет проведений по выбранным условиям.</td></tr>'}</tbody></table></div>
<div class="between wrap"><span>Всего · ${rows.length}</span><div class=flex><button aria-label="Предыдущая страница" ${historyPage?'':'disabled'} onclick="methodDash.turn(-1)">←</button><span>${historyPage+1} из ${pages}</span><button aria-label="Следующая страница" ${historyPage+1<pages?'':'disabled'} onclick="methodDash.turn(1)">→</button></div></div></section></div>`
}
function turn(n){historyPage=Math.max(0,historyPage+n);historyView()}
// Regions with regional districts and cities [name, parent district, city districts].
// Administrative counts: https://stat.gov.kz/ru/industries/social-tatistics/demography/publications/335821/
const directory=[["Область Абай",["Абайский район","Аксуатский район","Аягозский район","Бескарагайский район","Бородулихинский район","Жанасемейский район","Жарминский район","Кокпектинский район","Маканчинский район","Урджарский район"],[["Семей",null,[]],["Курчатов",null,[]],["Аягоз","Аягозский район",[]],["Шар","Жарминский район",[]]]],
["Акмолинская область",["Аккольский район","Аршалынский район","Астраханский район","Атбасарский район","Район Биржан сал","Буландынский район","Бурабайский район","Егиндыкольский район","Ерейментауский район","Есильский район","Жаксынский район","Жаркаинский район","Зерендинский район","Коргалжынский район","Сандыктауский район","Целиноградский район","Шортандинский район"],[["Кокшетау",null,[]],["Косшы",null,[]],["Степногорск",null,[]],["Акколь","Аккольский район",[]],["Атбасар","Атбасарский район",[]],["Степняк","Район Биржан сал",[]],["Макинск","Буландынский район",[]],["Щучинск","Бурабайский район",[]],["Ерейментау","Ерейментауский район",[]],["Есиль","Есильский район",[]],["Державинск","Жаркаинский район",[]]]],
["Актюбинская область",["Айтекебийский район","Алгинский район","Байганинский район","Иргизский район","Каргалинский район","Мартукский район","Мугалжарский район","Темирский район","Уилский район","Хобдинский район","Хромтауский район","Шалкарский район"],[["Актобе",null,["Район Астана","Район Алматы"]],["Алга","Алгинский район",[]],["Кандыагаш","Мугалжарский район",[]],["Жем","Мугалжарский район",[]],["Эмба","Мугалжарский район",[]],["Темир","Темирский район",[]],["Хромтау","Хромтауский район",[]],["Шалкар","Шалкарский район",[]]]],
["Алматинская область",["Балхашский район","Енбекшиказахский район","Жамбылский район","Илийский район","Карасайский район","Кегенский район","Райымбекский район","Талгарский район","Уйгурский район"],[["Конаев",null,[]],["Алатау",null,[]],["Есик","Енбекшиказахский район",[]],["Каскелен","Карасайский район",[]],["Талгар","Талгарский район",[]]]],
["Атырауская область",["Жылыойский район","Индерский район","Исатайский район","Кзылкогинский район","Курмангазинский район","Макатский район","Махамбетский район"],[["Атырау",null,[]],["Кульсары","Жылыойский район",[]]]],
["Восточно-Казахстанская область",["Алтайский район","Глубоковский район","Зайсанский район","Катон-Карагайский район","Курчумский район","Маркакольский район","Самарский район","Тарбагатайский район","Уланский район","Район Үлкен Нарын","Шемонаихинский район"],[["Усть-Каменогорск",null,[]],["Риддер",null,[]],["Алтай","Алтайский район",[]],["Серебрянск","Алтайский район",[]],["Зайсан","Зайсанский район",[]],["Шемонаиха","Шемонаихинский район",[]]]],
["Жамбылская область",["Байзакский район","Жамбылский район","Жуалынский район","Кордайский район","Меркенский район","Мойынкумский район","Район имени Турара Рыскулова","Сарысуский район","Таласский район","Шуский район"],[["Тараз",null,["Район Әулиеата","Район Жібек жолы"]],["Жанатас","Сарысуский район",[]],["Каратау","Таласский район",[]],["Шу","Шуский район",[]]]],
["Область Жетісу",["Аксуский район","Алакольский район","Ескельдинский район","Каратальский район","Кербулакский район","Коксуский район","Панфиловский район","Саркандский район"],[["Талдыкорган",null,[]],["Текели",null,[]],["Ушарал","Алакольский район",[]],["Уштобе","Каратальский район",[]],["Жаркент","Панфиловский район",[]],["Саркан","Саркандский район",[]]]],
["Западно-Казахстанская область",["Акжаикский район","Район Бәйтерек","Бокейординский район","Бурлинский район","Жангалинский район","Жанибекский район","Казталовский район","Каратобинский район","Сырымский район","Таскалинский район","Теректинский район","Чингирлауский район"],[["Уральск",null,[]],["Аксай","Бурлинский район",[]]]],
["Карагандинская область",["Абайский район","Актогайский район","Бухар-Жырауский район","Каркаралинский район","Нуринский район","Осакаровский район","Шетский район"],[["Караганда",null,["Район имени Казыбек би","Район имени Алихана Бокейхана"]],["Балхаш",null,[]],["Приозерск",null,[]],["Сарань",null,[]],["Темиртау",null,[]],["Шахтинск",null,[]],["Абай","Абайский район",[]],["Каркаралинск","Каркаралинский район",[]]]],
["Костанайская область",["Алтынсаринский район","Амангельдинский район","Аулиекольский район","район Беимбета Майлина","Денисовский район","Джангельдинский район","Житикаринский район","Камыстинский район","Карабалыкский район","Карасуский район","Костанайский район","Мендыкаринский район","Наурзумский район","Сарыкольский район","Узункольский район","Фёдоровский район"],[["Костанай",null,[]],["Аркалык",null,[]],["Лисаковск",null,[]],["Рудный",null,[]],["Житикара","Житикаринский район",[]],["Тобыл","Костанайский район",[]]]],
["Кызылординская область",["Аральский район","Жалагашский район","Жанакорганский район","Казалинский район","Кармакшинский район","Сырдарьинский район","Шиелийский район"],[["Кызылорда",null,[]],["Байконур",null,[]],["Аральск","Аральский район",[]],["Казалинск","Казалинский район",[]]]],
["Мангистауская область",["Бейнеуский район","Каракиянский район","Мангистауский район","Мунайлинский район","Тупкараганский район"],[["Актау",null,[]],["Жанаозен",null,[]],["Форт-Шевченко","Тупкараганский район",[]]]],
["Павлодарская область",["Актогайский район","Баянаульский район","Железинский район","Иртышский район","Район Тереңкөл","Район Аққулы","Майский район","Павлодарский район","Успенский район","Щербактинский район"],[["Павлодар",null,[]],["Аксу",null,[]],["Экибастуз",null,[]]]],
["Северо-Казахстанская область",["Айыртауский район","Акжарский район","Аккайынский район","Есильский район","Жамбылский район","Район Магжана Жумабаева","Кызылжарский район","Мамлютский район","Район имени Габита Мусрепова","Тайыншинский район","Тимирязевский район","Уалихановский район","Район Шал акына"],[["Петропавловск",null,[]],["Булаево","Район Магжана Жумабаева",[]],["Мамлютка","Мамлютский район",[]],["Тайынша","Тайыншинский район",[]],["Сергеевка","Район Шал акына",[]]]],
["Туркестанская область",["Байдибекский район","Жетысайский район","Казыгуртский район","Келесский район","Мактааральский район","Ордабасинский район","Отырарский район","Сайрамский район","Сарыагашский район","Сауранский район","Сузакский район","Толебийский район","Тюлькубасский район","Шардаринский район"],[["Туркестан",null,[]],["Арыс",null,[]],["Кентау",null,[]],["Жетысай","Жетысайский район",[]],["Сарыагаш","Сарыагашский район",[]],["Ленгер","Толебийский район",[]],["Шардара","Шардаринский район",[]]]],
["Область Ұлытау",["Жанааркинский район","Улытауский район"],[["Жезказган",null,[]],["Сатпаев",null,[]],["Каражал",null,[]]]],
["г. Астана",[],[["Астана",null,["Район Алматы","Район Байқоңыр","Район Есіл","Район Нұра","Район Сарайшық","Район Сарыарқа"]]]],
["г. Алматы",[],[["Алматы",null,["Алатауский район","Алмалинский район","Ауэзовский район","Бостандыкский район","Жетысуский район","Медеуский район","Наурызбайский район","Турксибский район"]]]],
["г. Шымкент",[],[["Шымкент",null,["Абайский район","Аль-Фарабийский район","Енбекшинский район","Каратауский район","Туранский район"]]]]]
const kokSchools=[
'Школа-гимназия № 1','Школа-лицей № 2','Школа-гимназия № 3 им. Малика Габдуллина','Общеобразовательная школа № 4','Многопрофильная гимназия № 5 «Таңдау»','Школа-лицей № 6','Общеобразовательная школа № 7 (Станционный)','Общеобразовательная школа № 8','Общеобразовательная школа № 9','Общеобразовательная школа № 10','Школа-гимназия № 11','Общеобразовательная школа № 12','Школа-гимназия № 13 «ЭКОС»','Общеобразовательная школа № 14','Основная средняя школа № 15 (Чайкино)','Общеобразовательная школа № 16','Школа-гимназия № 17','Школа-лицей № 18 им. Сакена Жунусова','Общеобразовательная школа № 19','Школа-гимназия № 20','Школа-лицей № 21','Общеобразовательная школа № 22',
'Техническая школа-лицей','IT-школа-лицей им. аль-Фараби','Кокшетауский гуманитарно-технический лицей-школа','Назарбаев Интеллектуальная школа ФМН','Лицей-интернат «Білім-инновация»','Областная специализированная школа-интернат № 3 им. Абая','Специальная школа-интернат № 1','Специальная школа-интернат № 4','Advanced Junior School']
// Retain the four original indices for diagnostics already stored in this browser.
const schoolCities=['Петропавловск','Тайынша','Щучинск','Атбасар',...kokSchools.map(()=>'Кокшетау')]
const schoolDirectory=()=>mode?orgs():[...orgs(),...kokSchools]
const namesWithCity=()=>schoolDirectory().map((t,i)=>mode?t:schoolCities[i]+' · '+t)
const towns=[],districts=[]
directory.forEach(([region,areas,cities],r)=>{
 for(const name of areas)districts.push({name,r,city:null})
 for(const [name,parent,parts] of cities){
  towns.push({name,r,parent})
  for(const part of parts)districts.push({name:part,r,city:name})
 }
})
const locations=schoolCities.map(c=>{const t=towns.find(x=>x.name===c);return [directory[t.r][0],t.parent||'Город областного значения',c]})
const geoNames=['Область','Район','Город']
let geo=[-1,-1,-1]
const sorted=a=>a.sort((a,b)=>a[1].localeCompare(b[1],'ru',{numeric:true}))
const belongs=(t,d)=>t.r===d.r&&(d.city?d.city===t.name:t.parent===d.name)
function matches(t){
 return (geo[0]<0||geo[0]===t.r)&&(geo[1]<0||belongs(t,districts[geo[1]]))
}
function schoolOptions(){
 return items(schoolDirectory()).filter(([i])=>{
 const t=towns.find(x=>x.name===schoolCities[i])
 return matches(t)&&(geo[2]<0||t===towns[geo[2]])
 }).map(([i,t])=>[i,geo[2]<0?schoolCities[i]+' · '+t:t])
}
function geoControls(area=false){
 const regionOptions=directory.map(([name],i)=>[i,name])
 const districtOptions=sorted(districts.flatMap((d,i)=>geo[0]>=0&&d.r!==geo[0]?[]:[[i,d.name+(d.city?' · '+d.city:geo[0]<0?' · '+directory[d.r][0]:'')]]))
 const cityOptions=sorted(towns.flatMap((t,i)=>matches(t)?[[i,t.name]]:[]))
 const choices=schoolOptions()
 const pick=(j,list,empty)=>select(geoNames[j],[[-1,empty],...list],geo[j],'geo'+j)
 const school=choices.length?select('Школа',area?[[-1,'Все школы'],...choices]:choices,area?chosen:org,'org'):'<label>Школа<select disabled><option>Нет школ в демо</option></select></label>'
 return '<div class="mdFilters mdGeo">'+pick(0,regionOptions,'Все области и города')+pick(1,districtOptions,'Все районы')+pick(2,cityOptions,cityOptions.length?'Все города':'Нет городов в районе')+school+'</div>'+
 '<div class="between wrap mdGeoNote"><small>'+(geo[2]===kok?'Кокшетау · '+kokSchools.length+' школа · Справочный список': 'Справочник РК · 17 областей и 3 города республиканского значения · 195 районов · 90 городов')+'</small>'+button('Сбросить','methodDash.change(\'geo0\',-1)','plain')+'</div>'
}
const kok=towns.findIndex(t=>t.name==='Кокшетау')
function filterGeo(j,v,area=false){
 const before=geo;if(area)geo=territory
 geo[j]=v;geo.fill(-1,j+1)
 if(j===1&&v>=0){
  const d=districts[v];geo[0]=d.r
  if(d.city)geo[2]=towns.findIndex(t=>t.name===d.city)
 }
 if(j===2&&v>=0){
  const t=towns[v];geo[0]=t.r
  if(!districts[geo[1]]||!belongs(t,districts[geo[1]]))geo[1]=districts.findIndex(d=>d.r===t.r&&d.name===t.parent)
 }
 if(area){geo=before;chosen=-1;expanded=false;return areaMap()}
 const options=schoolOptions()
 if(!options.some(([i])=>i===org)){org=options[0]?.[0]??-1;run=focus=0;compare=-1;expanded=false}
 show()
}
function openRun(i,j){
geo.fill(-1)
if(!mode){geo[2]=towns.findIndex(t=>t.name===schoolCities[i]);geo[0]=towns[geo[2]].r;geo[1]=districts.findIndex(d=>d.r===geo[0]&&d.name===towns[geo[2]].parent)}
lastMode=mode;org=i;run=j;domain=focus=0;compare=-1;expanded=false
if(page===8)location.hash=cabinetPath('ai-diagnostics')
else go(12)
}

const onMap=()=>!mode&&page===8&&aiPage===5&&isMethodCabinet()&&diagnosticPage()===3
let territory=[-1,-1,-1],chosen=-1,onlyEntered=0,areaRows=[],mapDomain=0
const examplesBySchool=new Map()
function exampleFor(i){
 if(i===0)return sample
 if(i%6===0)return null
 if(!examplesBySchool.has(i)){
  const total=28+i*13%49,n=total-i%7
  const rows=Array.from({length:n},(_,j)=>ids.map(k=>Math.min(100,Math.max(0,topics[k][1]+(i*11%25)-12+(j*13%39)-19+((k*7+j*9+i)%23)-11))))
  const full=summarize(rows)
  const sets=[full,...[ids.slice(0,8),ids.slice(8)].map(ix=>{
   const scores=rows.map(row=>mean(ix.map(k=>row[k])))
   return {parts:full.parts,score:mean(scores),levels:tally(scores)}
  })]
  examplesBySchool.set(i,{demo:true,date:'2026-12-10',n,total,sets})
 }
 return examplesBySchool.get(i)
}
function combine(list){
 const results=list.map(o=>o.r).filter(Boolean)
 const sum=fn=>results.reduce((v,r)=>v+fn(r,r.sets[domain]),0)
 const n=sum(r=>r.n),total=sum(r=>r.total)
 if(!n)return null
 const score=fn=>Math.round(sum((r,s)=>r.n*fn(s))/n)
 const levels=[0,1].map(j=>sum((r,s)=>s.levels[j]))
 const parts=ids.map(i=>[score(s=>s.parts[i][0]),sum((r,s)=>s.parts[i][1]),sum((r,s)=>s.parts[i][2]),Array.from({length:10},(_,j)=>sum((r,s)=>s.parts[i][3][j]))])
 return {n,total,score:score(s=>s.score),levels,parts,schools:results.length}
}
function areaTable(rows){
 const split=territory[0]<0?'Область':'Район или город'
 const grouped=new Map()
 for(const row of rows){
  const [region,district,city]=locations[row.i]
  const name=territory[0]<0?region:district=== 'Город областного значения'?city:district
  if(!grouped.has(name))grouped.set(name,[])
  grouped.get(name).push(row)
 }
 const rollup=grouped.size<2?'':box('Сравнение территорий',tableOf([split,'Школ с результатами','Участие','Средний результат'],Array.from(grouped,([name,list])=>{
  const s=combine(list)
  return [name,(s?.schools||0)+' из '+list.length,s?s.n+' из '+s.total:'—',s?s.score+'%':'—']
 })))
 const lines=rows.map(({i,r,planned})=>{
  const s=r?.sets[domain]
  return `<tr><td>${button(esc(schoolDirectory()[i]),"methodDash.change('org',"+i+")",'plain mapSchool')}<small>${esc(locations[i].join(' · '))}</small></td>
  <td>${r?fmt(r.date)+(r.demo?' · Демо':''):planned?'Запланировано':'Нет данных'}</td>
  <td>${r?r.n+' из '+r.total:'—'}</td><td>${s?'<b>'+s.score+'%</b> '+badge(s.score):'—'}</td>
  <td>${s?bar(s.levels,false,r.n)+legend([s.levels[0],r.n-s.levels[0]-s.levels[1],s.levels[1]]):'—'}</td></tr>`
 }).join('')
 return rollup+box('Школы · '+rows.length,'<small>Нажмите на название школы, чтобы открыть её профиль.</small><div class="runScroll"><table><thead><tr><th>Школа</th><th>Диагностика</th><th>Участие</th><th>Результат</th><th>Педагоги по уровням</th></tr></thead><tbody>'+lines+'</tbody></table></div>')
}
function areaMap(){
 const prev=geo;geo=territory
 const options=schoolOptions(),controls=geoControls(true)
 geo=prev
 domain=mapDomain
 subset=domain===1?ids.slice(0,8):domain===2?ids.slice(8):ids
 if(!subset.includes(focus))focus=subset[0]
 areaRows=options.filter(([i])=>chosen<0||chosen===i).map(([i])=>{
  const runs=readRuns(i).filter(r=>!r.demo)
  const r=runs.find(r=>r.n)||(!onlyEntered&&!runs.length?exampleFor(i):null)
  return {i,r,planned:!r&&runs.length>0}
 })
 active=combine(areaRows)
 const demoCount=areaRows.filter(o=>o.r?.demo).length
 const title=chosen>=0?schoolDirectory()[chosen]:towns[territory[2]]?.name||districts[territory[1]]?.name||directory[territory[0]]?.[0]||'Все области'
 const top=`<div class="between wrap"><div><h1>Карта педагогических знаний</h1><small>Дашборд методиста · ${esc(title)}</small></div>
 <div class="flex wrap">${button('Показатели по направлениям','schoolStats.directions()')}${active?button('Печать / PDF','methodDash.printArea()'):''}${areaRows.length?button('Скачать CSV','methodDash.areaCSV()','primary'):''}</div></div>
 ${controls}
 <div class="mdFilters mdPeriod">${select('Домен',items(domains),domain,'domain')}${select('Данные',[[0,'С демопримерами'],[1,'Только внесённые результаты']],onlyEntered,'source')}${chosen>=0?button('Все школы территории',"methodDash.change('org',-1)") :''}</div>
 <small>Школы из справочника демо · С результатами ${active?.schools||0} из ${areaRows.length} · Без результатов ${areaRows.length-(active?.schools||0)} · Демо ${demoCount}. Учтена последняя завершённая диагностика каждой школы. Среднее взвешено по числу участников. Школы без результатов в расчёт не входят.</small>`
 const paint=s=>app.innerHTML='<div class="mdash areaMap">'+top+s+'</div>'
 if(!areaRows.length)return paint(box('В справочнике нет школ этой территории','Выберите другую территорию или сбросьте фильтры.'))
 const table=chosen<0?areaTable(areaRows):''
 if(!active)return paint(box(areaRows[0].planned&&chosen>=0?'Диагностика запланирована':'Нет завершённых диагностик','В выбранной группе пока нет результатов.')+table)
 set=active
 renderProfile(paint,table,true)
}
function areaCSV(){
 const rows=[['Карта педагогических знаний',domains[domain]],['Область','Район','Город','Школа','Источник','Дата','Участники','Приглашены','Результат',...labels,...subset.map(i=>code(i)+' '+topics[i][0])]]
 const values=(r,s)=>[r.n,r.total,s.score+'%',s.levels[0],r.n-s.levels[0]-s.levels[1],s.levels[1],...subset.map(i=>s.parts[i][0]+'%')]
 for(const {i,r,planned} of areaRows)rows.push([...locations[i],schoolDirectory()[i],...(r?[r.demo?'Демо':'Внесено',r.date,...values(r,r.sets[domain])]:[planned?'Запланировано':'Нет данных'])])
 if(active)rows.push(['','','','Итого','','',...values(active,active)])
 fileOut('Карта педагогических знаний.csv',rows.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(';')).join('\r\n'))
}
function printArea(){
 if(!active)return
 const print=document.createElement('div')
 print.id='printed'
 print.className='areaPaper'
 const title=chosen<0?'Профиль территории':'Профиль школы'
 const place=chosen<0?(towns[territory[2]]?.name||districts[territory[1]]?.name||directory[territory[0]]?.[0]||'Все области'):namesWithCity()[chosen]
 const header='<div class=paperHead><b>BilimAI</b>Карта педагогических знаний</div>'
 const notes=(title,list)=>'<h3>'+title+'</h3>'+list.slice(0,3).map(i=>'<p><b>'+code(i)+' · '+topics[i][0]+' · '+set.parts[i][0]+'%</b><br>'+topics[i][4]+'</p>').join('')+(list.length?'':'Нет компонентов по этому критерию.')
 print.innerHTML=header+`<h1>${title}</h1><h2>${esc(place)}</h2><p>${domains[domain]} · Школ с результатами — ${active.schools} из ${areaRows.length} · Демо — ${areaRows.filter(o=>o.r?.demo).length}</p>
 <div class=paperScores><b>${set.score}%</b> Средний результат <b>${active.n} / ${active.total}</b> Участие</div>
 <h3>Педагоги по уровням</h3>${bar(set.levels,true)}
 ${notes('Сильные стороны · '+good.length,good)}${notes('Требуют внимания · '+weak.length,weak)}
 <div style="break-before:page">${header}</div><h2>Профиль компонентов</h2><p>${esc(place)} · ${domains[domain]}</p>
 ${subset.map(i=>'<div class=paperPart><span>'+code(i)+' · '+topics[i][0]+'</span><span>'+set.parts[i][1]+' / '+(active.n-set.parts[i][1]-set.parts[i][2])+' / '+set.parts[i][2]+'</span>'+bar(set.parts[i].slice(1))+'<b>'+set.parts[i][0]+'%</b></div>').join('')}
 <p>Число педагогов по уровням — высокий / средний / низкий.</p>
 <h3>Разделы и темы</h3>${sections().map(([name,v])=>'<div class=paperPart><span>'+name+'</span><b>'+v+'%</b></div>').join('')}`
 document.body.append(print)
 try{window.print()}finally{print.remove()}
}

function show(){
if(lastMode!==mode){geo.fill(-1);lastMode=mode;org=run=domain=0;compare=-1}
if(!mode&&org===-1){
app.innerHTML='<div class=mdash><h1>Дашборд</h1>'+geoControls()+box('Школы не добавлены','Для этой территории в демоверсии пока нет списка школ. Выберите другой город или сбросьте фильтры.')+'</div>'
return
}
records=readRuns(org)
active=records[run]
subset=domain===1?ids.slice(0,8):domain===2?ids.slice(8):ids
if(!subset.includes(focus))focus=subset[0]
let top=`<div class="between wrap"><div><h1>Дашборд</h1><small>Результаты ${heading()} и направления развития по выбранному домену</small></div>${button(icon(6)+'Создать проведение','methodDash.create()','primary')}</div>
<h2>${!active?'Диагностика':!active.n?'Запланированное проведение':run===records.findIndex(r=>r.n)?'Результаты последнего проведения':'Результаты проведения'}</h2>
${mode?'':geoControls()}
<div class="mdFilters ${mode?'':'mdPeriod'}">${mode?select('Колледж',items(namesWithCity()),org,'org'):''}${select('Домен',items(domains),domain,'domain')}${active?select('Проведение',items(records.map(r=>runName(r)+(r.n?'':' · ожидает результатов'))),run,'run'):''}${active?.n?button('↓ Скачать отчёт','methodDash.download()'):''}</div>`
const paint=s=>app.innerHTML='<div class=mdash>'+top+s+'</div>'
if(!active)return paint(box('Нет проведений','Создайте первое проведение для выбранной организации.'))
if(!active.n)return paint(box(esc(active.title),'<p>Планируемое число участников · '+active.total+'</p>'+button('Внести результаты','methodDash.enter()','primary')))
set=active.sets[domain]
renderProfile(paint,'',false)
}
function renderProfile(paint,table,area){
good=subset.filter(i=>set.parts[i][0]>=80).sort((a,b)=>set.parts[b][1]-set.parts[a][1])
weak=subset.filter(i=>set.parts[i][2]/active.n>=.25).sort((a,b)=>set.parts[b][2]-set.parts[a][2])
paint(`<small>${active.demo?'Демонстрационные данные · ':''}Высокий уровень от 80%, средний от 60%. Сильная сторона — результат от 80%, требуют внимания — низкий уровень у четверти участников или более.</small>
<section class="box mdStats"><div>Средний результат<strong>${set.score}%</strong>${badge(set.score)}</div><div>Участие<strong>${active.n} <small>из ${active.total}</small></strong>${Math.round(active.n/active.total*100)}% педагогов участвовали</div><div>Педагоги по уровням${bar(set.levels,true)}</div><div><div class=between>Сильные стороны <b>${good.length}</b></div><div class=between>Требуют внимания <b>${weak.length}</b></div></div></section>`+
(area?'<div class="mdGrid regionStrengths">'+highlights(true)+highlights(false)+'</div>'+table:highlights(true)+highlights(false))+
box('Результаты по компонентам','<small>Выберите компонент, чтобы увидеть распределение результатов и рекомендации.</small>'+subset.map(i=>`<div class=mdComponent>${link(i)}${bar(set.parts[i].slice(1))}<b>${set.parts[i][0]}%</b></div>`).join(''),legend())+
box('Результаты по разделам и темам',sections().map(([t,v,b])=>`<div class=mdRow>${b?'<b>'+t+'</b>':'<span>　'+t+'</span>'}<span>${v}%　${badge(v)}</span></div>`).join(''))+
`<div class=mdGrid><div>${box('Распределение результатов педагогов',select('Компонент',subset.map(i=>[i,code(i)+' · '+topics[i][0]]),focus,'focus')+distribution(focus))}${area?'':box('Сравнение с другим проведением',comparison())}</div><div>${box('Профиль компонентов',radar())}${box('План развития',weak.map((i,j)=>`<details ${j?'':'open'}><summary>${j+1}. ${topics[i][0]}</summary><p>${topics[i][5]}</p></details>`).join('')||'Нет приоритетных компонентов.')}</div></div>`)
}
function dialog(title,body){
dlg.innerHTML='<div class="between wrap"><h2>'+title+'</h2>'+button('Закрыть','dlg.close()')+'</div><div class="mdash">'+body+'</div>'
if(!dlg.open)dlg.showModal()
}
function detail(i){dialog(code(i)+' · '+topics[i][0],'<h2>Результат · '+set.parts[i][0]+'%</h2>'+bar(set.parts[i].slice(1),true)+distribution(i)+'<p>'+topics[i][4]+'</p><h2>План развития</h2>'+topics[i][5])}
function save(r,fromHistory=false){
records.sort((a,b)=>b.date.localeCompare(a.date))
localStorage.setItem(key(),JSON.stringify(records.filter(x=>!x.demo)))
run=records.indexOf(r)
compare=-1;dlg.close()
if(fromHistory){schoolFilter=org;statusFilter=historyPage=0;historyView()}else show()
}
function create(fromHistory=false){
dialog('Создать проведение',`<form class=mdash>${fromHistory?'<label>'+(mode?'Колледж':'Школа')+'<select name="org">'+namesWithCity().map((t,i)=>'<option value="'+i+'" '+(i===Math.max(0,schoolFilter)?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select>':'<b>'+esc(namesWithCity()[org])+'</b>'}<b>${domains[0]}</b><small>14 компонентов по двум разделам. Проведение сохраняется в этом браузере.</small><label>Название<input name="title" required maxlength="80" pattern=".*\\S.*" value="Диагностика педагогов"></label><label>Дата<input type=date name=date required value="${todayAI}"></label><label>Количество педагогов<input type=number min=1 max=5000 required name=total value="45"></label><button class=primary>Создать проведение</button></form>`)
dlg.querySelector('form').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target),r={title:f.get('title').trim(),date:f.get('date'),total:+f.get('total'),n:0};if(fromHistory){geo.fill(-1);lastMode=mode;org=+f.get('org');records=readRuns(org)}records.unshift(r);save(r,fromHistory)}
}
function enter(){
dialog('Внести результаты',`<form class=mdash><p>Вставьте из Excel 14 столбцов C01–C14 без заголовков и имён. Одна строка на педагога, целые баллы от 0 до 100. Сохраняются только сводные показатели.</p><details><summary>Порядок компонентов</summary>${topics.map((t,i)=>code(i)+' · '+t[0]).join('<br>')}</details><textarea required rows=7 placeholder="75 80 60 90 75 80 65 70 85 90 80 60 75 85"></textarea><span role=alert></span><button class=primary>Сохранить результаты</button></form>`)
dlg.querySelector('form').onsubmit=e=>{
e.preventDefault()
let rows=e.target.querySelector('textarea').value.trim().split(/\r?\n/).map(l=>l.trim().split(/\t|;|,| +/)),bad=rows.findIndex(r=>r.length!==14||r.some(x=>!/^\d{1,3}$/.test(x)||+x>100))
if(bad>=0||rows.length>active.total){e.target.querySelector('[role=alert]').textContent=bad>=0?'Проверьте строку '+(bad+1)+'. Нужно 14 целых баллов от 0 до 100.':'Участников больше, чем запланировано.';return}
rows=rows.map(r=>r.map(Number));active.completedAt=new Date().toISOString();active.n=rows.length;const full=summarize(rows)
active.sets=[full,...[ids.slice(0,8),ids.slice(8)].map(ii=>{
const scores=rows.map(r=>mean(ii.map(i=>r[i])))
return {parts:full.parts,score:mean(scores),levels:tally(scores)}
})];save(active)
}
}
function download(){
let a=[...(mode?[]:geoNames.map((label,i)=>[label,locations[org][i]])),['Организация',schoolDirectory()[org]],['Домен',domains[domain]],[active.demo?'Демонстрационные данные':'Проведение',runName(active)],['Средний результат',set.score+'%'],['Участие',active.n,active.total],['Код','Компонент','Результат',...labels,'Приоритет','Рекомендация','План развития',...ids.slice(0,10).map(i=>i*10+'–'+(i+1)*10+'%')]]
subset.forEach(i=>{let [v,h,l,b]=set.parts[i];a.push([code(i),topics[i][0],v+'%',h,active.n-h-l,l,good.includes(i)?'Сильная сторона':weak.includes(i)?'Требует внимания':'',...topics[i].slice(4),...b])})
a.push([],['Раздел','Результат','Уровень'],...sections().map(([t,v])=>[t,v+'%',level(v)]))
fileOut('Дашборд-'+active.date+'.csv',a.map(r=>r.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(';')).join('\r\n'))
}
function change(k,v){
if(onMap()){
 if(k.startsWith('geo'))return filterGeo(+k[3],v,true)
 if(k==='org')chosen=v
 if(k==='domain')mapDomain=v
 if(k==='source')onlyEntered=v
 if(k==='focus')focus=v
 if(k!=='focus')expanded=false
 areaMap()
 if(k==='org')window.scrollTo(0,0)
 return
}
if(k.startsWith('geo'))return filterGeo(+k[3],v)
if(k==='schoolFilter'||k==='statusFilter'){if(k==='schoolFilter')schoolFilter=v;else statusFilter=v;historyPage=0;historyView();return}
if(k==='focus')focus=v
else if(k==='compare')compare=v
else{if(k==='org'){org=v;run=0}else if(k==='domain')domain=v;else run=v;compare=-1;expanded=false}
show()
}
return {printArea,areaMap,areaCSV,onMap,show,historyView,turn,openRun,change,detail,create,enter,download,toggle(){expanded=!expanded;onMap()?areaMap():show()}}
})()
document.head.insertAdjacentHTML('beforeend',`<style>
.mdash,.mdGrid>div{display:grid;gap:18px;min-width:0;grid-template-columns:minmax(0,1fr);align-content:start;font-size:14px;line-height:1.55}
dialog .mdash{margin-top:18px}.mdash h1,.mdash h2,.mdash p,.mdash small{margin:0}.mdash h2{font-size:18px}.mdash small,.mdLegend{color:#586782;font-size:13px;font-weight:400}.mdash .box{padding:21px;min-width:0;width:100%;max-width:none;margin:0;justify-self:stretch}.mdash section>.between:first-child{margin-bottom:15px}
.mdFilters,.mdStats,.mdGrid,.mdComponent,.mdCard{display:grid;gap:16px;align-items:center;min-width:0}
.mdFilters{grid-template-columns:1fr 1.6fr 1.5fr auto;align-items:end}.mdash label{display:grid;gap:5px;min-width:0;font-size:13px;font-weight:bold}.mdash :is(select,input,textarea){width:100%;font-weight:400}.mdFilters button{height:44px}
.mdStats{grid-template-columns:1fr 1fr 1.55fr 1fr;font-size:13px}.mdStats>div+div{border-left:1px solid var(--line);padding-left:16px}.mdStats strong{display:block;font-size:29px}.mdStats>div:first-child strong{font-size:42px;line-height:1.3}.mdStats .between b{font-size:22px;color:#00805b}.mdStats .between+.between b,.mdash [role=alert]{color:#bb2934}
.mdTag{font-size:12px;display:inline-block;padding:2px 8px;border-radius:5px}.md1{background:#fff6db;color:#885100}.md0{background:#ffeded;color:#a82a2a}.md2{background:#e1f6ef;color:#00664a}
.mdBar,.mdLegend,.mdLegend span{display:flex;align-items:center}.mdBar{height:10px;border-radius:10px;overflow:hidden;margin:10px 0}.mdBar i{height:100%}.mdLegend{flex-wrap:wrap;gap:9px;font-size:12px}.mdLegend span{gap:4px}.mdLegend i{width:7px;height:7px;border-radius:50%}
.mdCard{width:100%;grid-template-columns:minmax(0,32fr) minmax(0,63fr) auto;overflow-wrap:anywhere;text-align:left;align-items:start;background:#fff2f0;border:none;border-left:3px solid #be5247;border-radius:0;padding:16px;margin-bottom:10px;line-height:1.55}.mdCard>*{min-width:0}.mdCard b span{display:block;color:#b12832;font-size:13px}.mdCard.positive{background:#edf7f3;border-color:#098666}.mdCard.positive b span{color:#007758}.mdCard:hover{box-shadow:inset 0 0 0 1px #90a8ef}
.mdComponent{grid-template-columns:42% 1fr 48px}.mdComponent b{text-align:right}.mdComponent,.mdRow,.mdash details{padding:12px 0;border-top:1px solid var(--line)}.mdRow{display:flex;justify-content:space-between;gap:10px}.mdRow>:last-child{white-space:nowrap}.mdLink{padding:0;border:0;background:none;display:inline-flex;text-align:left;text-decoration:underline;text-underline-offset:3px;line-height:1.5}
.mdGrid{grid-template-columns:1.45fr 1fr;align-items:start}.mdash summary{cursor:pointer;font-weight:bold}.mdash details p{margin-top:12px}.mdRadar{width:100%;height:auto;max-height:350px;display:block}.mdHist{height:185px;display:flex;background:repeating-linear-gradient(0deg,#e6eaf1 0 1px,transparent 1px 25%);margin:18px 0 52px}.mdHist>div{position:relative;width:10%;display:flex;align-items:center;justify-content:flex-end;flex-direction:column}.mdHist i{width:60%;background:#859abd;border-radius:4px 4px 0 0}.mdHist span{position:absolute;top:105%;font-size:10px;transform:rotate(-35deg);white-space:nowrap}
.mdGeo{grid-template-columns:1.18fr 1.1fr .86fr 1.35fr}.mdGeoNote small{flex:1 1 250px}.mdGeoNote button{font-size:13px;padding:8px 11px}.mdash .mdGeoNote{margin-top:-10px}.mdPeriod{grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto}
@media(max-width:1240px){.mdStats,.mdFilters{grid-template-columns:1fr 1fr}.mdStats>div:nth-child(3){border:0;padding:0}}
@media(max-width:990px){.mdGrid{grid-template-columns:100%}}
@media(min-width:651px) and (max-width:1240px){.mdPeriod button{justify-self:start}}
@media(max-width:780px){.mdCard{grid-template-columns:100%;gap:9px}.mdCard strong{display:none}}
@media(max-width:650px){.mdFilters,.mdCard,.mdStats{grid-template-columns:100%;gap:9px}.mdCard strong{display:none}.mdStats>div+div{border:0;padding:0}.mdComponent{grid-template-columns:1fr auto;gap:2px}.mdLink{grid-column:1/-1}.mdash .box{padding:13px}.mdRow{flex-wrap:wrap}.mdHist span{transform:rotate(-60deg);top:110%}.mdHist{margin-bottom:66px}}
.runFilters{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(245px,100%),1fr));gap:16px;max-width:720px}
.runScroll{overflow:auto;margin:16px 0}.runHistory table{border-collapse:collapse;width:100%;min-width:760px}.runHistory th,.runHistory td{text-align:left;padding:16px 10px;border-bottom:1px solid #e3e9f2;white-space:normal;font-size:14px}.runHistory th{color:#50627e;font-size:13px}.runHistory td:first-child{width:28%;overflow-wrap:anywhere}.runHistory td small{display:block;margin-top:4px}.runHistory td button{color:#244eca;font-weight:600}.runHistory button:disabled{opacity:.45;cursor:default}.runHistory tbody tr:hover{background:#f8faff}
@media print{
 #printed.areaPaper{white-space:normal;font:10pt/1.35 Arial;color:#152540;print-color-adjust:exact;-webkit-print-color-adjust:exact}
 .areaPaper .paperHead,.areaPaper .paperScores,.areaPaper .paperPart{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid #dadfeb;break-inside:avoid}
 .areaPaper .paperHead{color:#345aec}
 .areaPaper .paperScores b{font-size:23pt}
 .areaPaper .paperPart .mdBar{width:20%;margin:0}
 .areaPaper .paperPart span:first-child{flex:1}
 .areaPaper p{margin:8px 0;break-inside:avoid}
 .areaPaper h3{margin:15px 0 6px}
}
.areaMap .regionStrengths{grid-template-columns:repeat(2,minmax(0,1fr));align-items:stretch}
.areaMap .regionStrengths .mdCard{grid-template-columns:minmax(0,1fr) auto;gap:6px}
.areaMap .regionStrengths .mdCard>span{grid-column:1/-1}
.areaMap .regionStrengths .mdCard>strong{grid-area:1/2}
.areaMap table{width:100%;min-width:840px;border-collapse:collapse}
.areaMap :is(th,td){text-align:left;padding:12px 10px;border-bottom:1px solid #e3e9f2;white-space:normal}
.areaMap td:first-child{width:32%}.areaMap td:last-child{min-width:242px}
.areaMap .mapSchool{display:block;text-align:left;padding:3px 0;color:#244eca;font-weight:600;white-space:normal}
.areaMap .runScroll{max-height:440px}
.areaMap th{position:sticky;top:0;background:#f6f8fc}
.areaMap tbody tr:hover{background:#f7f9ff}
@media(max-width:1000px){.areaMap .regionStrengths{grid-template-columns:100%}}
</style>`)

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
function schoolRequestExamples(){
 if(mode||learner||data[0].some(x=>x.flow?.schoolExamples))return
 const title='Цифровые инструменты на уроке'
 let x=data[0].find(e=>e.id===1&&e.type==='Семинар'&&e.title===title&&e.date==='2026-12-23')
 if(!x)return
 const old=x.flow
 const separate=done(x)||old?.prepared||old?.stage||old?.invites.length||old?.apps.length||Object.keys(old?.docs||{}).length
 if(old&&!separate)x.flow={...old}
 if(separate){
  x={...seed(0)[0],title:title+' · Демопример',id:Date.now(),num:Math.max(0,...data[0].map(y=>+y.num||0))+1}
  data[0].push(x)
 }
 const f=init(x)
 f.schoolExamples=true
 f.prepared=true
 f.message='Приглашаем педагогов на практический семинар. Возьмите с собой ноутбук и пример задания для своего класса.'
 f.docs={'Приказ или письмо-приглашение':f.message+' '+when(x)+' · '+f.place,'Программа':'10:00 — Инструменты обратной связи. 10:30 — Создание интерактивного задания. 11:15 — Обсуждение.'}
 f.options=[0,1]
 f.questions=['Что хотите освоить на семинаре?']
 f.apps=[
  ['Айдана Нурланова','Математика','Педагог-модератор','Создавать интерактивные задания для 7 класса.',0,''],
  ['Сергей Орлов','Информатика','Педагог-эксперт','Проводить опросы с автоматической проверкой.',1,'Участие подтверждено. QR-билет доступен в кабинете школы.'],
  ['Мадина Ермекова','Биология','Педагог','Цифровые инструменты.',2,'Уточните, для какого класса и темы вы хотите подготовить задание.']
 ].map(([person,field0,field1,question0,status,note],org)=>({org,person,job:'Учитель',email:'teacher'+(org+1)+'@example.org',field0,field1,question0,status,note,code:crypto.randomUUID().slice(0,8).toUpperCase(),arrived:false,files:[],demo:true}))
 f.invites=f.apps.map(({org})=>({org,read:true,stamp:Date.parse('2026-12-21T09:00:00+05:00'),message:f.message,deadline:f.deadline,place:f.place,docs:{...f.docs}}))
 try{save()}catch{if(separate)data[0].pop();else x.flow=old;hint='Не удалось сохранить демонстрационные заявки.'}
}
let requestsOnly=false
function openFlow(id,k=0){requestsOnly=k===2;if(requestsOnly)schoolRequestExamples();flowId=id||eligible().find(x=>x.flow?.apps.some(a=>!a.status))?.id||(requestsOnly?eligible().find(x=>x.flow?.apps.length)?.id:0)||0;step=k;go(6)}
function orgView(n=school){schoolRequestExamples();journalDay='';correcting='';school=n;opened=0;inboxTab=mode?1:0;go(7)}
function redraw(t=''){hint=t;render()}
function eventNav(){
let org=page===7;frame(org?2:1)
if(school>=orgs().length)school=0
let pending=eligible().reduce((v,x)=>v+(x.flow?.apps.filter(a=>a.status===0).length||0),0)
let nav=side.querySelector('nav')
let navBtn=`<div class=entry>${button(icon(2)+'Заявки'+(pending?`<span class=badge>${pending}</span>`:''),'openFlow(0,2)',page===6?'active':'')}</div>`
if(org){
side.replaceChildren()
head.querySelector('#menu').remove()
head.querySelector('b').textContent=scopeRoles()[2]
head.querySelector('.profile').innerHTML=`<b>${orgs()[school]}</b><small>Заместитель директора</small>`
head.querySelector('.avatar').innerText=mode?'КО':'ОШ'
}else nav.insertAdjacentHTML('beforeend',navBtn)
head.querySelectorAll('.switch button').forEach((b,i)=>b.onclick=()=>setScope(i,learner))

head.querySelector('.avatar').insertAdjacentHTML('beforebegin',backBtn)
if(org)head.querySelector('.switch').hidden=true
if(!org){
nav.insertAdjacentHTML('afterbegin',button(icon(13)+'От AI-методолога '+(newCount()?'<span class=badge>'+newCount()+'</span>':''),'go(10)',page===10?'active':''))
nav.insertAdjacentHTML('afterbegin',button(icon(0)+'Кабинет методиста',"location.hash='methodist';if(page!==8)routeHome()"))
head.querySelector('b').textContent=roles[1]
nav.querySelector('.entry').insertAdjacentHTML('beforebegin',button(icon(4)+'Аналитика','go(11)',page===11?'active':''))
nav.querySelector('button[onclick="go(11)"]').insertAdjacentHTML('beforebegin',button(icon(0)+'Дашборд','go(12)',page===12?'active':''))
nav.querySelector('button[onclick="go(12)"]').insertAdjacentHTML('afterend',button(icon(11)+'История диагностик','go(13)',page===13?'active':''))
if(page===13){methodDash.historyView();return true}
if(page===12){methodDash.show();return true}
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
let top=`<div class=between><div><h1>Заявки</h1><small>Кабинет методиста · ${mode?'ТиПО':'ОШ'}</small></div>${button(icon(6)+'Создать мероприятие','edit()','primary')}</div>`
if(!x)return top+'<div class="box">Создайте семинар, конкурс или конференцию.</div>'
flowId=x.id
let f=init(x),g=route(x),a=f.apps
return top+`<div class=box><div class=between><select class=evtitle aria-label="Мероприятие" onchange="openFlow(+this.value,requestsOnly?2:0)">${list.map(y=>`<option value="${y.id}" ${y===x?'selected':''}>${y.type} · ${esc(y.title)} · ${fmt(y.date)}</option>`).join('')}</select>${button('Карточка','edit(flowId)')}</div>
<small>${x.type} · ${when(x)} · ${esc(x.owner)}</small>
${note(g)?`<div class=info><b>Рекомендация AI-методолога</b><br>${lines(note(g))}</div>`:""}${dash(f)}${requestsOnly?'':`<div class=steps>${stages.map((v,i)=>button(`<span>${i+1}</span>${v}${i===2?' ('+a.length+')':''}`,`step=${i};render()`,i===step?'here':lock(x,f,i)?'blocked':i===0&&reviewed(x,f)||i===1&&f.invites.length||i===2&&accepted(f).length||i===3&&present(f).length||i===4&&f.approved?'ready':'')).join('')}</div>`}</div>
${hint?`<div role=status class=info>${esc(hint)}</div>`:''}
<div class=box>${requestsOnly?requestList(x,f):stageBody(x,f,g)}</div>`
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
school=ids[0];save();redraw('Приглашение доставлено в кабинеты организаций • '+ids.length+'. Для подачи заявки войдите с главной страницы как заместитель директора.');window.scrollTo(0,0)
}
const statuses=['На рассмотрении','Подтверждена','На исправлении']
function statusOf(a){return labelTag(a.arrived?'Участие отмечено':statuses[a.status],a.status===1?'good':'warn')}
function bcChoices(){
 const available=msgs().filter(x=>!done(x)&&!x.flow.stage&&x.flow.invites.find(i=>i.org===school).deadline>='2026-12-23')
 const incoming=[]
 for(const {e,m} of schoolMail()){
  if(!m.snapshot||m.snapshot.date<'2026-12-23'||route(m.snapshot)==null||e.statusAI==='Проведено')continue
  const key='notice-'+m.id+'-'+school
  if(eligible().some(x=>x.bcKey===key))continue
  incoming.push(makeSchoolEvent(m.snapshot,key,m.msg))
 }
 if(available.length||incoming.length)return [...available,...incoming]
 if(eligible().some(x=>x.bcKey==='example-'+school))return []
 return [makeSchoolEvent({title:learner?(mode?'Исследовательские проекты студентов':'Исследовательские проекты школьников'):'Практики цифрового обучения',type:'Конференция',date:'2027-01-15',time:'10:00',place:'Методический центр'},'example-'+school,'Демонстрационное приглашение для проверки подачи заявки.')]
}
function makeSchoolEvent(info,key,message){
 const x={...info,id:Date.now(),bcKey:key,source:sources[0],owner:'Методист отдела образования',level:levels[0],s:1,num:'',goal:message,result:''}
 const f=init(x),g=route(x)
 f.place=x.place||'Место уточняется';f.prepared=true
 f.docs=Object.fromEntries(tracks[g][1].map(k=>[k,[k,x.title,when(x),message].join('\n')]))
 if(g===1){f.jury=['Председатель жюри'];f.criteria=['Содержание','Практическая ценность']}
 f.invites=[{org:school,read:true,stamp:Date.now(),message,deadline:f.deadline,place:f.place,docs:{...f.docs}}]
 return x
}
let journalDay=''
function journalOpen(tab=0){
 inboxTab=tab;opened=0;correcting='';render()
}
function journalSelect(day){
 if(!day)return
 journalDay=day
 document.getElementById('journalDates').innerHTML=bcScreen()
}
function journalShift(day,n){
 const d=date(day);d.setDate(d.getDate()+n)
 return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')
}
function bcScreen(){
 const choices=bcChoices()
 const items=choices.map((x,i)=>({x,i}))
 for(const x of msgs())if(!choices.includes(x))items.push({x,i:-1})
 items.sort((a,b)=>(a.x.date+a.x.time).localeCompare(b.x.date+b.x.time))
 const first=items.find(a=>a.i>=0)?.x.date||items.at(-1)?.x.date||'2026-12-23'
 const day=journalDay||first,start=journalShift(day,-((date(day).getDay()+6)%7))
 const days=Array.from({length:7},(_,j)=>{
  const d=journalShift(start,j),n=items.filter(a=>a.x.date===d).length
  return '<button type=button aria-pressed="'+(day===d)+'" aria-label="'+short(d)+', мероприятий — '+n+'" onclick="journalSelect(\''+d+'\')"><span>'+fmt(d,{weekday:'short'})+'</span><b>'+date(d).getDate()+'</b><i '+(n?'class=hasEvents':'')+'></i></button>'
 }).join('')
 const cards=items.filter(a=>a.x.date===day).map(({x,i})=>{
 const apply=i>=0?button('Подать заявку на участие','bcApply('+i+')'):button('Открыть приглашение','readMsg('+x.id+')')
 return '<div class=bcInvite><div><small>'+(x.bcKey?.startsWith('example-')?'Демопример · ':'')+(i>=0?'Приглашение от методиста':'Приём заявок завершён')+'</small><strong>'+esc(x.title)+'</strong><span>'+esc(x.type)+' · '+esc(when(x))+'</span></div>'+apply+'</div>'
 }).join('')
 return `<div class="between journalTools"><h2>Календарь мероприятий</h2><div class=flex>
 <button type=button aria-label="Предыдущая неделя" onclick="journalSelect('${journalShift(day,-7)}')">‹</button>
 <input type=date aria-label="Дата мероприятия" value="${day}" onchange="journalSelect(this.value)">
 <button type=button aria-label="Следующая неделя" onclick="journalSelect('${journalShift(day,7)}')">›</button></div></div>
 <div class=journalWeek>${days}</div>
 <div class=journalDay aria-live=polite><b>${fmt(day,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</b>
 ${cards||'<div class=box>На эту дату мероприятий нет. '+(items.length?button('К мероприятию · '+short(first),"journalSelect('"+first+"')"):'')+'</div>'}</div>`
}
function journalLayout(content,calendar){
 const img='<img alt="" src="bilimclass-schedule.webp" width="2047" height="727">'
 const link=(t,i)=>'<button type=button '+((calendar&&i===0||!calendar&&(inboxTab||3)===i)?'aria-current="page"':'')+' onclick="journalOpen('+i+')">'+t+'</button>'
 return `<div class=bcScreen><div class=journalSide><div class=journalLogo>${img}</div>
 <nav aria-label="Меню журнала">${link(icon(2)+'<span>Календарь мероприятий</span>',0)}
 <details ${calendar?'':'open'}><summary>Моё участие</summary>${link('Приглашения',3)}${link('Заявки',1)}${link('Документы',2)}</details></nav>
 <div class=journalRest>${img}</div></div>
 <div class=journalMain><div class=journalBanner>${img}</div><div class=journalContent>${calendar?'<div id=journalDates>'+bcScreen()+'</div>':content}</div></div></div>`
}
function bcApply(index=0){
 const choices=bcChoices()
 if(!choices.length)return
 correcting=''
 dlg.innerHTML=`<div class="between"><h2>Заявка на участие</h2>${button('Закрыть','dlg.close()')}</div>
 <form class="bcForm"><label>Мероприятие<select id=bcEvent>${choices.map((x,i)=>`<option value="${i}">${esc(x.title)} · ${short(x.date)}</option>`).join('')}</select></label>
 <div class=info id=bcDetails></div><div class=fields></div><div id=err role=alert class=danger></div>
 <small>Деморежим. Используйте тестовые данные. Заявка появится у методиста в этом браузере.</small>
 <div class=actions>${button('Отмена','dlg.close()')}<button class=primary>Подать заявку</button></div></form>`
 const form=dlg.querySelector('form'),select=form.querySelector('#bcEvent')
 let x
 select.onchange=()=>{
  const old=new FormData(form)
  x=choices[+select.value]
  const f=x.flow,i=f.invites.find(a=>a.org===school)
  form.querySelector('#bcDetails').textContent=x.type+' · '+when(x)+' · '+i.place+' · Заявки до '+fmt(i.deadline)
  form.querySelector('.fields').innerHTML=orgFields(x,f,route(x))
  for(const k of ['person','job','email'])if(old.has(k))form.elements[k].value=old.get(k)
  form.querySelector('#err').textContent=''
 }
 select.selectedIndex=index
 select.onchange()
 form.onsubmit=ev=>applyOrg(ev,x)
 dlg.showModal();dlg.scrollTop=0
}

function collegeApply(){
 if(bcChoices().length)return bcApply()
 dlg.innerHTML='<h2>Приём заявок закрыт</h2><p>Для выбранного колледжа нет мероприятий с открытым приёмом заявок.</p>'+button('Закрыть','dlg.close()')
 dlg.showModal()
}
function collegeCabinet(list,x){
 const tab=inboxTab, name=['Приглашения','Заявки','Мои документы'][tab]
 const link=(label,n)=>'<button type=button '+(tab===n?'aria-current="page"':'')+' onclick="journalOpen('+n+')">'+label+'</button>'
 const rows=list.flatMap(item=>item.flow.apps.filter(a=>a.org===school).map(a=>({a,item})))
 const table=`<div class="between wrap"><button onclick="document.getElementById('snFilter').hidden=!document.getElementById('snFilter').hidden">Фильтры ⌄</button>
 <button class=snNew onclick="collegeApply()">＋ Подать заявку</button></div>
 <label id=snFilter hidden>Поиск по ФИО, мероприятию или статусу<input type=search oninput="collegeFilter(this.value)"></label>
 <p>Количество заявок — <b id=snCount>${rows.length}</b></p>
 <div class=snTable><table><thead><tr><th>№</th><th>ФИО</th><th>Мероприятие</th><th>Дата мероприятия</th><th>Статус</th><th>Операции</th></tr></thead>
 <tbody>${rows.map(({a,item},i)=>`<tr><td>${i+1}</td><td>${esc(a.person)}</td><td>${esc(item.title)}</td><td>${short(item.date)}</td><td>${statusOf(a)}</td><td>${button('Просмотреть','readMsg('+item.id+')')}</td></tr>`).join('')}</tbody></table></div>
 <div id=snEmpty ${rows.length?'hidden':''}><div class=snEmptyArt></div><div><strong>По выбранным данным нет записей</strong><p>Здесь появятся заявки вашего колледжа.</p></div></div>`
 return `<div class=snCollege><div class=snTop><strong>SmartNation COLLEGE</strong><span>ТиПО　 ·　 Русский</span></div>
 <div class=snGrid><div class=snMenu>
 <div class=snStatic>Профиль</div><div class=snStatic>Заявки на просмотр данных</div><div class=snStatic>Мой колледж</div><div class=snStatic>Образовательный процесс</div><div class=snStatic>Мониторинг</div><div class=snStatic>Дистанционное обучение</div>
 <details open><summary>Документооборот</summary>
 ${link('Приглашения ('+unread()+')',0)}${link('Заявки',1)}
 <button type=button class=snApply onclick="collegeApply()">Подать заявку на участие в мероприятии</button>
 ${link('Мои документы',2)}</details>
 <div class=snStatic>Экзамены</div><div class=snStatic>Архив учебного года</div></div>
 <div class=snBody><small>Главная　›　Документооборот　›　${name}</small>
 <div class="between wrap"><h1>${name}</h1><select aria-label="Колледж" onchange="orgView(+this.value)">${opts(orgs(),orgs()[school])}</select></div>
 <p class=muted>Демоверсия ТиПО · Заявки сохраняются только в этом браузере.</p>
 ${hint?`<div class=info role=status>${esc(hint)}</div>`:''}
 ${x?button('← Назад','journalOpen('+tab+')'):''}
 ${tab===1&&!x?table:journalBody(list,x,tab)}</div></div><div class=snBottom>SmartNation College　 ·　 Демонстрационный кабинет ТиПО</div></div>`
}
function collegeFilter(value){
 const text=value.trim().toLowerCase()
 let n=0
 document.querySelectorAll('.snTable tbody tr').forEach(row=>{
  row.hidden=!row.textContent.toLowerCase().includes(text)
  if(!row.hidden)n++
 })
 document.getElementById('snCount').textContent=n
 document.getElementById('snEmpty').hidden=!!n
}
function organization(){
let list=msgs(),x=list.find(x=>x.id===opened)
if(mode)return collegeCabinet(list,x)
let top=`<div class=between><div><h1>Кабинет заместителя директора</h1><small>Демонстрационные данные · 23 декабря 2026 г.</small></div><select aria-label="Организация" onchange="orgView(+this.value)">${opts(orgs(),orgs()[school])}</select></div>${mode?`<div class=flex>${button('Уведомления ('+unread()+')','orgView()',!inboxTab?'primary':'')}${button('Мои заявки','inboxTab=1;opened=0;render()',inboxTab===1?'primary':'')}${button('Мои документы','inboxTab=2;opened=0;render()',inboxTab===2?'primary':'')}</div>`:''}${hint?`<div class=info role=status>${esc(hint)}</div>`:''}`
if(!mode){
 const calendar=!inboxTab&&!x
 return top+journalLayout(calendar?'':journalBody(list,x,inboxTab===3?0:inboxTab),calendar)
}
return top+journalBody(list,x,inboxTab)
}
function journalBody(list,x,inboxTab){
const top=''
if(inboxTab===2)return top+myDocs(list)
if(!x){
let cards=list.map(x=>{let f=x.flow,i=f.invites.find(b=>b.org===school),a=f.apps.filter(b=>b.org===school)
if(inboxTab&&!a.length)return ''
return `<div class=box><div class=between>${labelTag(x.type)}${!i.read?labelTag('Новое','good'):''}</div><h2 style="margin:12px 0 4px">${esc(x.title)}</h2><p class=muted>${when(x)} · ${esc(i.place)}</p>${inboxTab?'':`<div class=info>${lines(i.message)}</div>`}${a.map(b=>`<div class="between item">${esc(b.person)} ${statusOf(b)}</div>`).join('')}<div class=between style="margin-top:16px"><small>Заявки до ${fmt(i.deadline)}</small>${button(inboxTab?'Посмотреть заявку':'Открыть приглашение',`readMsg(${x.id})`,'primary')}</div></div>`}).join('')
if(!inboxTab)cards=schoolMail().map(({m})=>mailItem(m)).join("")+cards

return top+(cards||`<div class=box><h2>${inboxTab?'Пока нет заявок':'Пока нет приглашений'}</h2><p class=muted>${inboxTab?'Откройте приглашение в уведомлениях и заполните форму.':'В демо можно отправить приглашение этой организации от имени методиста.'}</p>${button(inboxTab?'К уведомлениям':'Перейти к приглашениям',inboxTab?(mode?'orgView()':'journalOpen(3)'):'openFlow(flowId,1)')}</div>`)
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
function orgFields(x,f,g,record){
let a=record||f.apps.find(a=>a.code===correcting&&a.org===school&&a.status===2)||{}
return `<input type=hidden name=previous value="${a.code||''}"><label>Организация<input readonly value="${esc(orgs()[record?.org??school])}"></label>${fieldBox('ФИО участника','person',a.person)}${fieldBox('Должность','job',a.job)}${fieldBox('Электронная почта','email',a.email,'email')}
${(f.options||[]).map(i=>fieldBox(formFields[i],'field'+i,a['field'+i])).join('')}
${g===1?fieldBox(x.type==='Хакатон'?'Название команды':'Номинация','part',a.part)+(x.type==='Хакатон'?textarea('Состав команды','team',a.team)+fieldBox('Наставник','mentor',a.mentor,'text',false)+textarea('Описание проекта','project',a.project):'')+fieldBox('Реквизиты решения (при наличии)','protocol',a.protocol,'text',false)+upload('Протокольное решение')+upload('Конкурсная работа'):g===2?`<label>Роль<select name=part>${opts(['Слушатель','Докладчик','Модератор'],a.part)}</select></label>`+fieldBox('Тема для докладчика','topic',a.topic,'text',false)+upload('Статья')+upload('Презентация'):''}
${(f.questions||[f.extra].filter(Boolean)).map((v,i)=>fieldBox(esc(v),'question'+i,a['question'+i])).join('')}
${a.code?'<div class="wide info">Ранее загруженные файлы сохранятся, если не выбрать новые.</div>':''}`
}
async function applyOrg(e,selected){
e.preventDefault();let el=e.target,fd=new FormData(el),x=selected||current(),f=x.flow,org=school,a=Object.fromEntries([...fd].filter(([k,v])=>typeof v==='string').map(([k,v])=>[k,v.trim()]))
if([...el.querySelectorAll('[required]')].some(q=>!q.value.trim())||a.part==='Докладчик'&&!a.topic)return errorMsg('Заполните обязательные поля. Для докладчика укажите тему.')
if(f.apps.some(b=>b.org===org&&b.email.toLowerCase()===a.email.toLowerCase()&&b.status!==2))return errorMsg('Заявка с такой почтой уже подана.')
let old=f.apps.find(b=>b.code===a.previous&&b.org===org&&b.status===2)
e.submitter.disabled=true
try{let files=await keepFiles(fd);if(!el.isConnected||selected&&!dlg.open)return
files.push(...(old?.files||[]).filter(b=>!files.some(k=>k.kind===b.kind)))
let rec={...a,status:0,org,code:old?.code||crypto.randomUUID().slice(0,8).toUpperCase(),arrived:false,files}
if(old)Object.assign(old,rec,{note:'Повторная подача'});else f.apps.push(rec)
const added=selected&&!data[mode].includes(x)
if(added){x.id=Date.now();x.num=Math.max(0,...data[mode].map(i=>+i.num||0))+1;data[mode].push(x)}
const inv=f.invites.find(i=>i.org===org),wasRead=inv?.read
if(inv)inv.read=true
try{save()}catch(error){if(added)data[mode].pop();if(!old)f.apps.pop();if(inv)inv.read=wasRead;throw error}
if(selected){dlg.close();flowId=x.id}
correcting='';inboxTab=1;opened=0;redraw('Заявка отправлена методисту. После подтверждения появится QR-билет.');window.scrollTo(0,0)
}catch{errorMsg('Не удалось сохранить заявку. Проверьте свободное место в браузере.');e.submitter.disabled=false}
}
function detail(a,f){
return `<small>${[a.job,a.email,a.part,a.topic,a.protocol,a.team,a.mentor,a.project,a.answer,...(f.options||[]).map(i=>formFields[i]+': '+(a['field'+i]||'—')),...(f.questions||[]).map((t,i)=>t+': '+(a['question'+i]||'—'))].filter(Boolean).map(esc).join(' · ')}</small><div class=actions>${filesOf(a.files)}</div>`
}
function requestList(x,f){
 const rows=f.apps.map((a,i)=>`<div class=requestRow>
 <div><small>Организация</small><strong>${esc(orgs()[a.org])}</strong>${a.demo?'<small>Демопример</small>':''}</div>
 <div><small>Участник</small>${esc(a.person)}</div>
 ${statusOf(a)}
 <div class=actions>${button('Просмотреть заявку','reviewRequest('+i+')','primary')}${button('Редактировать заявку','reviewRequest('+i+',true)')}</div>
 </div>`).join('')
 return '<h2>Заявки организаций · '+f.apps.length+'</h2>'+(rows||'<p class=muted>По этому мероприятию пока нет заявок.</p>')
}
function reviewRequest(i,editing=false){
 const x=current(),f=x.flow,a=f.apps[i]
 if(!a)return
 const content=editing?orgFields(x,f,route(x),a):''
 const decisions=!a.status&&!f.stage?button('Подтвердить','dlg.close();decide('+i+',1)','primary')+button('Вернуть на исправление','dlg.close();decide('+i+',2)'):''
 dlg.innerHTML=`<div class=between><h2>${editing?'Редактировать заявку':'Заявка на участие'}</h2>${button('Закрыть','dlg.close()')}</div>
 <p>${esc(x.title)} · ${esc(when(x))}</p>${a.demo?'<small>Демонстрационная заявка</small>':''}${statusOf(a)}
 ${editing?`<form class=bcForm><div class=fields>${content}</div>${filesOf(a.files)}
 <div id=err role=alert class=danger></div><div class=actions>${button('Отмена','dlg.close()')}<button type=submit class=primary>Сохранить изменения</button></div></form>`:
 `<div class=requestView><small>Организация</small><strong>${esc(orgs()[a.org])}</strong>
 <small>ФИО участника</small><strong>${esc(a.person)}</strong>
 ${detail(a,f)}<p>${esc(a.note)}</p></div>
 <div class=actions>${decisions}${a.status===1?button('QR-билет',"dlg.close();ticket('"+a.code+"')"):''}${button('Редактировать заявку','reviewRequest('+i+',true)')}</div>`}`
 if(editing)dlg.querySelector('form').onsubmit=e=>saveRequest(e,x,i)
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
async function saveRequest(e,x,i){
 e.preventDefault()
 const form=e.target,fd=new FormData(form),f=x.flow,a=f.apps[i]
 const values=Object.fromEntries([...fd].filter(([k,v])=>typeof v==='string'&&k!=='previous').map(([k,v])=>[k,v.trim()]))
 if([...form.querySelectorAll('[required]')].some(q=>!q.value.trim())||values.part==='Докладчик'&&!values.topic)return errorMsg('Заполните обязательные поля. Для докладчика укажите тему.')
 if(f.apps.some(b=>b!==a&&b.org===a.org&&b.status!==2&&b.email.toLowerCase()===values.email.toLowerCase()))return errorMsg('Заявка с такой почтой уже подана.')
 const submit=form.querySelector('button[type=submit]')||e.submitter
 submit.disabled=true
 try{
  const files=await keepFiles(fd)
  if(!form.isConnected||!dlg.open)return
  if(current()!==x||f.apps[i]!==a)return errorMsg('Данные обновились. Откройте заявку заново.')
  files.push(...(a.files||[]).filter(b=>!files.some(k=>k.kind===b.kind)))
  f.apps[i]={...a,...values,files}
  try{save()}catch(err){f.apps[i]=a;throw err}
  dlg.close();redraw('Изменения в заявке сохранены.')
 }catch{errorMsg('Не удалось сохранить изменения. Проверьте свободное место в браузере.')}
 finally{submit.disabled=false}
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
