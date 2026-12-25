export default {async fetch(req,env){
const url=new URL(req.url),path=url.pathname
if(!path.startsWith('/attendance/')){
const key=path==='/'?'/index.html':path
if(!Object.hasOwn(assets,key))return new Response('404',{status:404})
return new Response(assets[key],{headers:{'Content-Type':(key.endsWith('.js')?'application/javascript':key.endsWith('.css')?'text/css':'text/html')+'; charset=utf-8','Cache-Control':'no-cache','Referrer-Policy':'no-referrer'}})
}
const answer=(obj,status=200)=>Response.json(obj,{status,headers:{'Cache-Control':'no-store'}})
const owner=req.headers.get('oai-authenticated-user-id')
if(!owner)return answer({error:'Войдите в аккаунт с доступом к демо.'},401)
if(req.method!=='POST'||req.headers.get('origin')!==url.origin||req.headers.get('content-type')!=='application/json')return answer({error:'Запрос отклонён'},403)
try{
let d=await req.json(),op=path.slice(12),id=d.id
const sql=(s,...args)=>env.DB.prepare(s).bind(...args)
if(!/^[a-f0-9-]{36}$/.test(id))return answer({error:'Неверная ссылка'},400)
if(op==='save'){
if(![d.title,d.day,d.clock].every(v=>typeof v==='string'&&v.trim()&&v.length<=200))return answer({error:'Проверьте данные мероприятия'},400)
await sql('INSERT INTO qr_sessions(id,owner,title,day,clock) VALUES(?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET title=excluded.title,day=excluded.day,clock=excluded.clock WHERE owner=excluded.owner',id,owner,d.title,d.day,d.clock).run()
}
const e=await sql('SELECT * FROM qr_sessions WHERE id=?',id).first()
if(!e)return answer({error:'Регистрация не найдена'},404)
if(op==='info')return answer({title:e.title,day:e.day,clock:e.clock,active:e.active})
if(op!=='join'&&e.owner!==owner)return answer({error:'Доступ только для организатора'},403)
if(op==='join'||op==='manual'){
if(!e.active)return answer({error:'Регистрация закрыта'},409)
let [person,org,job]=[d.person,d.org,d.job].map(v=>typeof v==='string'?v.trim().replace(/\s+/g,' '):'')
if(!person||!org||[person,org,job].some(v=>v.length>160))return answer({error:'Заполните ФИО и организацию'},400)
const k=JSON.stringify([person,org].map(v=>v.toLowerCase()))
const result=await sql('INSERT OR IGNORE INTO qr_people VALUES (?,?,?,?,?,?,?)',id,k,person,org,job,Date.now(),op==='join'?'QR':'Вручную').run()
return answer({message:result.meta.changes?'Регистрация прошла успешно':'Участник уже зарегистрирован'})
}
if(op==='toggle'){e.active=d.active?1:0;await sql('UPDATE qr_sessions SET active=? WHERE id=? AND owner=?',e.active,id,owner).run()}
const rows=await sql('SELECT person,org,job,added,source FROM qr_people WHERE session=? ORDER BY added',id).all()
return answer({active:e.active,rows:rows.results})
}catch{return answer({error:'Не удалось обновить данные. Повторите попытку.'},500)}
}}
