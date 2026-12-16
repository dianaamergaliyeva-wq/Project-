"use strict";

const interfaceText = {
  ru: {
    files:"Папки уроков",newLesson:"Новый урок",topic:"Тема урока",topicSave:"Сохранить тему",topicRequired:"Укажите тему урока.",closed:"Пока нет сохранённых папок.",zip:"Загрузить ZIP с материалами",zipReplace:"Заменить ZIP с материалами",zipHint:"Архив сохраняется в папке урока в этом браузере. Поддержка текстового импорта: DOCX, TXT и MD.",zipOk:"ZIP сохранён в папке урока.",zipBad:"Не удалось открыть ZIP. Выберите обычный ZIP-архив до 64 МБ.",zipEmpty:"В ZIP нет файлов.",entryImport:"Добавить текст",entryBad:"Этот файл не удалось прочитать. Вы можете вставить текст вручную.",download:"Скачать ZIP",archiveTitle:"Содержимое ZIP",imported:"Текст добавлен в материалы урока.",saveFailed:"Не удалось сохранить данные в браузере. Проверьте доступное место и настройки хранилища.",renamed:"Тема сохранена.",
    audioStart:"Записать аудио урока",audioStop:"Остановить запись",audioPending:"Ожидание разрешения…",recording:"Идёт запись",audioOk:"Аудио сохранено в папке урока.",micDenied:"Браузер не дал доступ к микрофону. Проверьте разрешение или выберите готовый аудиофайл.",micUnsupported:"Запись с микрофона недоступна в этом браузере.",micFailed:"Не удалось записать аудио.",downloadAudio:"Скачать запись",untitled:"Без темы",
    loginTitle:"Вход в демо",loginHint:"Используйте демонстрационные данные. Папки уроков хранятся в этом браузере. Учётные записи предназначены для показа ролей.",login:"Логин",password:"Пароль",signIn:"Войти",signOut:"Выйти",wrong:"Неверный демонстрационный логин или пароль.",creds:"Логины по ролям",commonPass:"Пароль для всех ролей",loginChoose:"Подставить логин",publish:"Передать готовый анализ",published:"Анализ доступен координатору и директору.",publishInfo:"Координатор и директор получат только готовый анализ.",reports:"Готовые анализы уроков",reportsSub:"Доступны только анализы, переданные педагогом. Материалы, аудиозаписи и исходные расшифровки доступны в кабинете учителя.",reportsEmpty:"Пока педагог не передал ни одного готового анализа.",reportDate:"Передан",openFolder:"Открыть",analysed:"Передан анализ"
  },
  kk: {
    files:"Сабақ қалталары",newLesson:"Жаңа сабақ",topic:"Сабақ тақырыбы",topicSave:"Тақырыпты сақтау",topicRequired:"Сабақ тақырыбын енгізіңіз.",closed:"Сақталған қалталар әлі жоқ.",zip:"Материалдары бар ZIP жүктеу",zipReplace:"Материалдардың ZIP файлын ауыстыру",zipHint:"Архив осы браузердегі сабақ қалтасында сақталады. Мәтінді импорттау пішімдері: DOCX, TXT және MD.",zipOk:"ZIP сабақ қалтасына сақталды.",zipBad:"ZIP ашылмады. Көлемі 64 МБ-тан аспайтын қалыпты ZIP архивін таңдаңыз.",zipEmpty:"ZIP ішінде файл жоқ.",entryImport:"Мәтінді қосу",entryBad:"Бұл файл оқылмады. Мәтінді қолмен енгізуге болады.",download:"ZIP жүктеп алу",archiveTitle:"ZIP мазмұны",imported:"Мәтін сабақ материалдарына қосылды.",saveFailed:"Деректер браузерде сақталмады. Бос орын мен сақтау баптауларын тексеріңіз.",renamed:"Тақырып сақталды.",
    audioStart:"Сабақ аудиосын жазу",audioStop:"Жазуды тоқтату",audioPending:"Рұқсат күтілуде…",recording:"Жазылып жатыр",audioOk:"Аудио сабақ қалтасына сақталды.",micDenied:"Браузер микрофонға рұқсат бермеді. Рұқсатты тексеріңіз немесе дайын аудиофайлды таңдаңыз.",micUnsupported:"Бұл браузерде микрофоннан жазу мүмкін емес.",micFailed:"Аудио жазылмады.",downloadAudio:"Жазбаны жүктеп алу",untitled:"Тақырыпсыз",
    loginTitle:"Демоға кіру",loginHint:"Демонстрациялық деректерді қолданыңыз. Сабақ қалталары осы браузерде сақталады. Тіркелгілер рөлдерді көрсетуге арналған.",login:"Логин",password:"Құпиясөз",signIn:"Кіру",signOut:"Шығу",wrong:"Демо логин немесе құпиясөз қате.",creds:"Рөлдер бойынша логиндер",commonPass:"Барлық рөлге ортақ құпиясөз",loginChoose:"Логинді қою",publish:"Дайын талдауды жіберу",published:"Талдау үйлестіруші мен директорға қолжетімді.",publishInfo:"Үйлестіруші мен директорға дайын талдау ғана жіберіледі.",reports:"Сабақтардың дайын талдаулары",reportsSub:"Педагог жіберген талдаулар ғана қолжетімді. Материалдар, аудиожазбалар және бастапқы мәтіндер педагог кабинетінде ашылады.",reportsEmpty:"Педагог әзірге дайын талдау жібермеді.",reportDate:"Жіберілді",openFolder:"Ашу",analysed:"Талдау жіберілді"
  }
};
const roles = ["teacher","coordinator","director"];
const previewPassword = "Pilot2026";
const demoSessionKey = "bilimland-demo-role";
const lessonNumbers = {A:1,B:5,C:10};
const lessonFolders = new Map();
const topicDrafts = new Map();
let libraryReady = false;
let storageError = false;
let microphone = null;
let pendingMic = null;
let loadedAudio = null;
let currentArchiveRequest = 0;
let loggedIn = readRole();

function readRole() {
  try {
    const role = sessionStorage.getItem(demoSessionKey);
    return roles.includes(role) ? role : null;
  } catch { return null; }
}
function storeRole(role) {
  try {
    if (role) sessionStorage.setItem(demoSessionKey, role);
    else sessionStorage.removeItem(demoSessionKey);
  } catch {}
}
const dl = () => interfaceText[state.lang];
const currentFolder = () => lessonFolders.get(state.lessonNo);
const folderName = (id, topic) => state.lang === "ru" ? "Урок "+id+" — "+topic : id+"-сабақ — "+topic;

async function loadFolders() {
  try {
    for (const row of await LessonStorage.all()) lessonFolders.set(row.id, row);
  } catch { storageError = true; }
  libraryReady = true;
  if (loggedIn) render();
}
async function saveFolder(id, fields) {
  const row = await LessonStorage.update(id, fields);
  lessonFolders.set(id, row);
  return row;
}
function readTopic() {
  return ($("#lesson-topic")?.value ?? topicDrafts.get(state.lessonNo) ?? currentFolder()?.topic ?? "").trim().slice(0, 160);
}
function topicFromFile(name) {
  return name.replace(/\.zip$/i, "")
    .replace(/^(?:урок|lesson)\s*\d+\s*[-—_. ]*|^\d+[- ]?сабақ\s*[-—_. ]*/iu, "")
    .replace(/[_]+/g, " ").trim().slice(0, 160);
}
function typeButtons(label, action, className, extra) { return button(label,action,className,extra); }

function folderPicker() {
  const z = dl();
  return '<section class="card folders"><h2>'+esc(z.files)+'</h2><div class="actions">'+
    typeButtons(z.newLesson,"newFolder","secondary",libraryReady?"":"disabled")+'</div>'+
    (!lessonFolders.size ? '<p class="sub">'+esc(z.closed)+'</p>' :
     '<ul class="file-list">'+[...lessonFolders.values()].sort((a,b)=>a.id-b.id).map(row=>
       '<li><button type="button" class="folder-link" data-action="openFolder" data-lesson="'+row.id+'" '+
       (row.id===state.lessonNo?'aria-current="true"':'')+'>'+esc(folderName(row.id,row.topic))+'</button></li>').join("")+'</ul>')+
    (storageError?'<p class="notice">'+esc(z.saveFailed)+'</p>':'')+'</section>';
}
function lessonTopicField(){
  const z=dl(), folder=currentFolder();
  return '<div class="field"><label for="lesson-topic">'+esc(z.topic)+'</label>'+
    '<input type="text" id="lesson-topic" maxlength="160" value="'+esc(topicDrafts.get(state.lessonNo)??folder?.topic??"")+'"></div>';
}
function archivePanel() {
  const z=dl(), f=currentFolder();
  const rows=f?.files??[];
  return lessonTopicField()+
    '<div class="actions"><input type="file" id="archive-input" class="visually-hidden" tabindex="-1" accept=".zip,application/zip,application/x-zip-compressed">'+
    button(f?.zip?z.zipReplace:z.zip,"selectZip","primary",libraryReady?"":"disabled")+
    (f?button(z.topicSave,"renameFolder","plain"):"")+
    (f?.zip?button(z.download,"downloadZip","secondary"):"")+'</div>'+
    '<p class="small archive-note">'+esc(z.zipHint)+'</p>'+
    (f?.zip?'<div class="archive-info"><strong>'+esc(z.archiveTitle)+'</strong><p class="small">'+esc(f.zipName)+'</p>'+
      '<ul class="file-list">'+rows.map((entry,index)=>'<li><span>'+esc(entry.name)+'</span>'+
      (LessonZip.readable(entry)?button(z.entryImport,"importEntry","plain",'data-entry="'+index+'"'):"")+'</li>').join("")+'</ul></div>':"");
}
function audioControls() {
  const z=dl(), active=microphone?.id===state.lessonNo;
  return '<div class="actions">'+button(active?z.audioStop:pendingMic?z.audioPending:z.audioStart,active?"stopMic":"startMic",active?"secondary":"primary",pendingMic?"disabled":"")+
    (currentFolder()?.audio?button(z.downloadAudio,"downloadAudio","plain"):"")+'</div>'+
    (active?'<p class="recording-status" role="status">'+esc(z.recording)+'</p>':"");
}
function syncAudio() {
  if (!loggedIn || state.role!=="teacher" || state.view!=="lesson") { releaseAudio(); loadedAudio=null; return; }
  const audio = currentFolder()?.audio;
  if (loadedAudio === audio && state.audio) return;
  releaseAudio();
  loadedAudio = audio??null;
  if (audio) state.audio=URL.createObjectURL(audio);
}
function selectLesson(id) {
  stopMicrophone();
  state.lessonNo=id;
  state.point=points.find(p=>lessonNumbers[p]===id)??null;
  go("lesson");
}
async function receiveZip(file) {
  if (!file) return;
  const id=state.lessonNo, request=++currentArchiveRequest;
  const topic=readTopic()||topicFromFile(file.name);
  let files;
  if (!/\.zip$/i.test(file.name) || file.size>64*1024*1024) { toast(dl().zipBad); return; }
  if (!topic) { toast(dl().topicRequired); return; }
  try { files=await LessonZip.entries(file); }
  catch { if (request===currentArchiveRequest) toast(dl().zipBad); return; }
  if (request!==currentArchiveRequest || loggedIn!=="teacher") return;
  if (!files.length) { toast(dl().zipEmpty); return; }
  try {
    await saveFolder(id,{topic,zip:file,zipName:file.name,files});
    topicDrafts.delete(id);
    render();toast(dl().zipOk);
  } catch { toast(dl().saveFailed); }
}
async function addArchiveText(index) {
  const f=currentFolder(), target=record(), id=state.lessonNo, lang=state.lang;
  if (!f?.zip || !f.files[index]) return;
  try {
    const value=await LessonZip.text(f.zip,f.files[index]);
    if (!value) throw Error("empty");
    if(loggedIn!=="teacher"||state.view!=="lesson"||state.lessonNo!==id||state.lang!==lang)return;
    target.lesson=[target.lesson.trim(),value.slice(0,60000)].filter(Boolean).join("\n\n");
    invalidate(target);
    persistRecord(target);
    render();toast(dl().imported);
  } catch { toast(dl().entryBad); }
}
async function renameCurrent() {
  const id=state.lessonNo, topic=readTopic();
  if(!topic){toast(dl().topicRequired);return;}
  try { await saveFolder(id,{topic});topicDrafts.delete(id);render();toast(dl().renamed); }
  catch { toast(dl().saveFailed); }
}
function downloadLocal(blob,name) {
  if (!blob) return;
  const url=URL.createObjectURL(blob), a=document.createElement("a");
  a.href=url;a.download=name;
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function audioName(type,id){
  const format=type.includes("ogg")?"ogg":type.includes("mp4")?"m4a":"webm";
  return "lesson-"+id+"."+format;
}
async function saveAudio(id,topic,file,name) {
  try {
    await saveFolder(id,{topic,audio:file,audioName:name});
    if (loggedIn==="teacher") {render();toast(dl().audioOk);}
  } catch { if (loggedIn==="teacher") toast(dl().saveFailed); }
}
async function startMicrophone(){
  if(microphone||pendingMic)return;
  if(!navigator.mediaDevices?.getUserMedia||!globalThis.MediaRecorder){toast(dl().micUnsupported);return;}
  const id=state.lessonNo;
  const topic=readTopic()||(state.point?tx().sampleTitle:dl().untitled);
  const attempt={id};
  pendingMic=attempt;
  render();
  let stream;
  try {
    stream=await navigator.mediaDevices.getUserMedia({audio:true});
    if(pendingMic!==attempt||loggedIn!=="teacher"||state.lessonNo!==id||state.view!=="lesson"){stream.getTracks().forEach(t=>t.stop());return;}
    pendingMic=null;
    const device=new MediaRecorder(stream);
    const session={id,topic,device,failed:false};
    const chunks=[];
    device.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
    device.onerror=()=>{session.failed=true;stopMicrophone();toast(dl().micFailed);};
    device.onstop=()=>{
      stream.getTracks().forEach(t=>t.stop());
      if(microphone===session)microphone=null;
      if(!session.failed&&chunks.length){
        const mime=device.mimeType||chunks[0].type||"audio/webm";
        saveAudio(id,topic,new Blob(chunks,{type:mime}),audioName(mime,id));
      } else if(loggedIn==="teacher"){render();if(!session.failed)toast(dl().micFailed);}
    };
    microphone=session;
    device.start(1000);
    render();
  } catch (error) {
    stream?.getTracks().forEach(t=>t.stop());
    if(pendingMic!==attempt&&pendingMic!==null)return;
    pendingMic=null;microphone=null;
    render();
    if (loggedIn==="teacher") toast(error?.name==="NotAllowedError"?dl().micDenied:dl().micFailed);
  }
}
function stopMicrophone(){
  pendingMic=null;
  if(microphone?.device.state==="recording") microphone.device.stop();
}
function persistRecord(value=record()){
  const id=state.lessonNo, lang=state.lang;
  if(!currentFolder())return;
  saveFolder(id,{["record_"+lang]:structuredClone(value)}).catch(()=>toast(dl().saveFailed));
}
async function shareAnalysis(){
  const d=record();
  const observation=obsSnapshot(currentFolder()?.observation);
  if(!observation&&(!d.confirmed||!d.result))return;
  const id=state.lessonNo, topic=readTopic()||(state.point?tx().sampleTitle:dl().untitled);
  const lang=state.lang;
  const ready={rows:d.confirmed&&d.result?d.result.rows.map(row=>[...row]):[],date:new Date().toISOString(),observation};
  const folder=currentFolder();
  try {
    await saveFolder(id,{topic,["report_"+lang]:ready,...(!folder?{["record_"+lang]:structuredClone(d)}:{})});
    render();toast(dl().published);
  } catch { toast(dl().saveFailed); }
}
function renderLogin(){
  const z=dl(), t=tx();
  document.documentElement.lang=state.lang;
  $("#controls").innerHTML='<div class="language" role="group" aria-label="'+esc(t.lang)+'"><button data-action="language" data-lang="ru" aria-pressed="'+(state.lang==="ru")+'">РУС</button><button data-action="language" data-lang="kk" aria-pressed="'+(state.lang==="kk")+'">ҚАЗ</button></div>';
  $("#sidebar").innerHTML="";
  $("#content").innerHTML='<div class="login-wrap grid"><section class="card"><h1>'+esc(z.loginTitle)+'</h1><p class="sub">'+esc(z.loginHint)+'</p><form id="demo-login"><div class="field"><label for="login-name">'+esc(z.login)+'</label><input type="text" id="login-name" name="username" autocapitalize="none" autocomplete="off" required></div><div class="field"><label for="login-password">'+esc(z.password)+'</label><input type="password" id="login-password" name="password" autocomplete="off" required></div><div class="actions"><button class="primary" type="submit">'+esc(z.signIn)+'</button></div><p role="alert" class="sub" id="login-error"></p></form></section><aside class="card"><h2>'+esc(z.creds)+'</h2><ul class="file-list">'+roles.map(role=>'<li><span><b>'+esc(t[role])+'</b><br><code>'+role+'</code></span>'+button(z.loginChoose,"pickLogin","plain",'data-role="'+role+'"')+'</li>').join("")+'</ul><p class="notice"><b>'+esc(z.commonPass)+':</b> <code>'+previewPassword+'</code></p></aside></div>';
}
function chooseRole(role){
  loggedIn=role;state.role=role;hubView="workspace";storeRole(role);
  state.view=role==="teacher"?"home":"summary";
  reportFilter="all";
  render();
}
document.addEventListener("submit",event=>{
  if(event.target.id!=="demo-login")return;
  event.preventDefault();
  const role=$("#login-name").value.trim().toLowerCase();
  if(!roles.includes(role)||$("#login-password").value!==previewPassword){
    $("#login-error").textContent=dl().wrong;return;
  }
  chooseRole(role);
});
