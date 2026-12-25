const schoolLearnerTypes=["Конкурс","Дебаты","Олимпиада (Онлайн)","Олимпиада (Офлайн)","Фестиваль","Марафон","Мониторинг","Акция","Уроки","Хакатон","Стажировка","Олимпиадная школа","Диагностическая работа","Парад одарённых детей","Чемпионат"]
const collegeLearnerTypes=['Конкурс','Конкурс профессионального мастерства','Чемпионат','Хакатон','Дебаты','Олимпиада','Гранд-турнир','Встреча','Интервью','Мониторинг','Экскурсия']
const audienceName=()=>learner?(mode?'Студенты':'Ученики'):(mode?'Преподаватели':'Учителя')
function allowedTypes(existing,flowOnly=false){
let list=learner?(mode?collegeLearnerTypes:schoolLearnerTypes):types
if(flowOnly)list=learner?list.filter(type=>route({type})!==null):tracks.flatMap(t=>t[0])
return existing&&!list.includes(existing)?[...list,existing]:list
}
function audienceField(existing){
let extra=existing&&!allowedTypes().includes(existing)?'<small>Сохранён прежний тип мероприятия. Для новых записей доступен обновлённый список.</small>':''
return '<div class="wide audienceText">Для кого проводится мероприятие — <strong>'+audienceName()+'</strong>'+extra+'</div>'
}
