function teacherSchedule(e){
 const f=document.getElementById('eventSheet'),day=f.elements.date,start=f.elements.time
 const plus=t=>pad(Math.min(23,+t.slice(0,2)+1))+':'+(t.slice(0,2)==='23'?'59':t.slice(3,5))
 start.parentElement.firstChild.textContent='Начало'
 start.parentElement.insertAdjacentHTML('afterend',fieldBox('Окончание','endTime',e.endTime||plus(start.value),'time'))
 const end=f.elements.endTime,wrap=document.createElement('div'),notice=document.createElement('small')
 wrap.className='wide clockRange'
 day.parentElement.before(wrap)
 wrap.append(day.parentElement,start.parentElement,end.parentElement)
 notice.className='wide danger'
 notice.setAttribute('role','status')
 wrap.after(notice)
 let custom=!!e.endTime
 function validate(){
  const bad=end.value&&start.value&&end.value<=start.value
  const error=bad?'Окончание должно быть позже начала.':''
  end.setCustomValidity(error)
  const overlap=day.value&&start.value&&end.value&&!bad?aiList().filter(x=>x.id!==e.id&&x.date===day.value&&x.time<end.value&&(x.endTime||plus(x.time))>start.value):[]
  notice.textContent=error||(overlap.length?'Совпадение по времени — '+overlap.map(x=>x.title).join(', '):'')
  notice.hidden=!notice.textContent
 }
 day.oninput=validate
 start.oninput=()=>{if(!custom&&start.value)end.value=plus(start.value);validate()}
 end.oninput=()=>{custom=true;validate()}
 validate()
}
