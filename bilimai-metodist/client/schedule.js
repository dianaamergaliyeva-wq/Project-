function teacherSchedule(e){
const f=document.getElementById('eventSheet'),day=f.elements.date,start=f.elements.time
const plus=t=>pad(Math.min(23,+t.slice(0,2)+1))+':'+(t.slice(0,2)==='23'?'59':t.slice(3,5))
start.parentElement.firstChild.textContent='Начало'
start.parentElement.insertAdjacentHTML('afterend',fieldBox('Окончание','endTime',e.endTime||plus(start.value),'time')+`<div class="wide teacherWeek">
<div class=between><button type=button data-toggle aria-expanded=true>${icon(0)} Календарь <span>⌃</span></button><small>Время Астаны · UTC+5</small></div>
<div data-view>
<div class=weekBar><div><button type=button data-n="-1" aria-label="Назад">‹</button><b></b><button type=button data-n="1" aria-label="Вперёд">›</button></div>
<button type=button data-today>Сегодня</button><select aria-label="Вид календаря"><option>Неделя</option><option>Месяц</option></select></div>
<div class=weekGrid></div><div class=weekEvents></div></div>
<div role=status></div></div>`)
const end=f.elements.endTime,box=f.querySelector('.teacherWeek'),view=box.querySelector('[data-view]'),grid=box.querySelector('.weekGrid'),kind=box.querySelector('select'),today=box.querySelector('[data-today]')
start.parentElement.parentElement.classList.add('withWeek')
const wrap=document.createElement('div');wrap.className='wide clockRange';day.parentElement.before(wrap);wrap.append(day.parentElement,start.parentElement,end.parentElement)
const iso=d=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')
const valid=s=>s>=day.min&&s<=day.max
const shift=(s,n)=>{let d=date(s);d.setDate(d.getDate()+n);return iso(d)}
let focus=day.value,custom=!!e.endTime
const events=aiList().filter(x=>x.id!==e.id)
const timed=x=>x.endTime||plus(x.time)
const schedule=s=>events.filter(x=>x.date===s)
const month=()=>!!kind.selectedIndex
const move=n=>{if(!month())return shift(focus,n*7);let d=date(focus);d.setDate(1);d.setMonth(d.getMonth()+n);return iso(d)}
function draw(){
const first=month()?focus.slice(0,8)+'01':focus,from=shift(first,-((date(first).getDay()+6)%7))
const count=month()?Math.ceil(((date(first).getDay()+6)%7+new Date(date(first).getFullYear(),date(first).getMonth()+1,0).getDate())/7)*7:7
box.querySelector('b').textContent=month()?fmt(first,{month:'long',year:'numeric'}):fmt(from,{day:'numeric',month:'short'})+' – '+fmt(shift(from,6),{day:'numeric',month:'short',year:'numeric'})
box.querySelectorAll('[data-n]').forEach(b=>{let n=+b.dataset.n;b.disabled=month()?!valid(move(n)):n<0?from<=day.min:shift(from,6)>=day.max})
today.disabled=!valid(todayAI)
const dates=Array.from({length:count},(_,i)=>shift(from,i))
let body=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(k=>'<small>'+k+'</small>').join('')
body+=dates.map(s=>`<button type=button data-date="${s}" aria-label="${short(s)}, мероприятий — ${schedule(s).length}" class="${s===todayAI?'now ':''}${schedule(s).length?'busy':''}" aria-pressed="${s===day.value}" ${valid(s)?'':'disabled'}>${+s.slice(-2)}</button>`).join('')
if(!month()){
body='<small></small>'+body.slice(0,body.indexOf('<button'))+'<small></small>'+body.slice(body.indexOf('<button'))
for(let h=0;h<24;h++){
let t=pad(h)+':00'
body+='<small>'+t+'</small>'+dates.map(s=>{
let occupied=schedule(s).filter(x=>x.time<pad(h+1)+':00'&&timed(x)>t)
let chosen=day.value===s&&start.value<pad(h+1)+':00'&&end.value>t
return `<button type=button data-date="${s}" data-time="${t}" class="slot ${occupied.length?'taken':''}" aria-pressed="${chosen}" title="${esc(occupied.map(x=>x.time+' '+x.title).join(', ')||short(s)+' '+t)}" aria-label="${short(s)} в ${t}${occupied.length?', занято':''}" ${valid(s)?'':'disabled'}>${occupied.length?esc(occupied[0].title):chosen?'✓':''}</button>`
}).join('')
}}
grid.classList.toggle('monthly',month())
grid.innerHTML=body
if(!month())grid.scrollTop=Math.max(0,(+start.value.slice(0,2)-2)*30)
const same=schedule(day.value)
box.querySelector('.weekEvents').innerHTML=day.value?'<b>'+short(day.value)+'</b> · '+(same.map(x=>x.time+'–'+timed(x)+' '+esc(x.title)).join(' · ')||'Других мероприятий нет'):''
const bad=end.value&&start.value&&end.value<=start.value
end.setCustomValidity(bad?'Окончание должно быть позже начала.':'')
const overlap=same.filter(x=>x.time<end.value&&timed(x)>start.value)
box.querySelector('[role=status]').textContent=bad?'Окончание должно быть позже начала.':overlap.length?'Совпадение по времени — '+overlap.map(x=>x.title).join(', '):''
}
grid.onclick=ev=>{let b=ev.target.closest('[data-date]');if(!b)return;focus=day.value=b.dataset.date;if(b.dataset.time){start.value=b.dataset.time;custom=false;end.value=plus(start.value)}draw()}
box.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{focus=move(+b.dataset.n);draw()})
today.onclick=()=>{focus=day.value=todayAI;draw()}
kind.onchange=draw
day.oninput=()=>{if(valid(day.value))focus=day.value;draw()}
start.oninput=()=>{if(!custom&&start.value)end.value=plus(start.value);draw()}
end.oninput=()=>{custom=true;draw()}
const toggle=box.querySelector('[data-toggle]')
toggle.onclick=()=>{view.hidden=!view.hidden;toggle.setAttribute('aria-expanded',!view.hidden);toggle.querySelector('span').textContent=view.hidden?'⌄':'⌃';if(!view.hidden)draw()}
draw()
}
