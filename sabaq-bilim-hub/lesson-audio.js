"use strict";

const audioUrls=new Map();
let microphone=null;
let pendingMic=null;

function canUseLessonAudio(){
  return loggedIn==="teacher"&&hubView==="workspace"&&["home","lesson"].includes(state.view);
}

function lessonAudioEntries(folder){
  if(Array.isArray(folder?.recordings))return folder.recordings;
  return folder?.audio?[{id:"legacy",file:folder.audio,name:folder.audioName||"lesson-audio"}]:[];
}

function lessonAudioList(folder){
  const z=dl(), entries=lessonAudioEntries(folder);
  if(!entries.length)return '<p class="sub">'+esc(z.audioEmpty)+'</p>';
  return '<ul class="lesson-audio-list">'+entries.map(({id,file,name})=>{
    const key=folder.id+"/"+id;
    if(!audioUrls.has(key))audioUrls.set(key,URL.createObjectURL(file));
    const url=esc(audioUrls.get(key));
    return '<li><strong>'+esc(name)+'</strong><audio controls preload="none" data-lesson-audio src="'+url+'" aria-label="'+esc(name)+'"></audio>'+
      '<div class="lesson-audio-actions"><a class="lesson-audio-download" href="'+url+'" download="'+esc(name)+'">'+esc(z.downloadAudio)+'</a>'+
      button(z.audioDelete,"deleteAudio","plain lesson-audio-delete",'data-lesson="'+folder.id+'" data-recording="'+esc(id)+'" aria-label="'+esc(z.audioDelete+' '+name)+'"')+
      '</div></li>';
  }).join("")+'</ul>';
}

async function deleteLessonAudio(trigger){
  if(!canUseLessonAudio())return;
  const folderId=Number(trigger.dataset.lesson), recordingId=trigger.dataset.recording;
  const recording=lessonAudioEntries(lessonFolders.get(folderId)).find(entry=>entry.id===recordingId);
  if(!recording||!window.confirm(dl().audioDeleteConfirm.replace("{name}",()=>recording.name)))return;
  trigger.disabled=true;
  try {
    await saveFolder(folderId,previous=>{
      if(!previous)return {};
      return {
        recordings:lessonAudioEntries(previous).filter(entry=>entry.id!==recordingId),
        audio:null,audioName:null
      };
    });
    const key=folderId+"/"+recordingId;
    const url=audioUrls.get(key);
    if(url)URL.revokeObjectURL(url);
    audioUrls.delete(key);
    if(loggedIn==="teacher"){render();toast(dl().audioDeleted);}
  } catch {
    if(loggedIn==="teacher")toast(dl().saveFailed);
  } finally { trigger.disabled=false; }
}

function releaseAudio(){
  audioUrls.forEach(url=>URL.revokeObjectURL(url));
  audioUrls.clear();
}

function audioControls(){
  const z=dl(), active=microphone?.id===state.lessonNo;
  return '<div class="actions"><input type="file" id="audio" class="visually-hidden" tabindex="-1" accept="audio/*,.m4a,.ogg,.opus,.flac,.wav,.mp3,.aac,.webm" multiple>'+
    button(z.audioUpload,"chooseAudio","secondary",libraryReady?"":"disabled")+
    button(active?z.audioStop:pendingMic?z.audioPending:z.audioStart,active?"stopMic":"startMic",active?"secondary":"primary",
      !libraryReady||pendingMic||(!active&&microphone)?"disabled":"")+'</div>'+
    (active?'<p class="recording-status" role="status">'+esc(z.recording)+'</p>':"");
}

function audioTarget(){
  return {id:state.lessonNo,topic:readTopic()||(state.point?tx().sampleTitle:dl().untitled)};
}

async function saveLessonAudio({id,topic},files,skipped=false){
  const recordings=files.map(({file,name})=>({id:crypto.randomUUID(),file,name}));
  try {
    await saveFolder(id,previous=>({
      topic:previous?.topic||topic,
      recordings:[...lessonAudioEntries(previous),...recordings],
      audio:null,audioName:null
    }));
    if(loggedIn==="teacher"){
      teacherOpenFolders.set(id,true);
      teacherOpenAnalyses.add(id);
      render();toast(skipped?dl().audioPartial:dl().audioOk);
    }
  } catch { if(loggedIn==="teacher"){render();toast(dl().saveFailed);} }
}

function uploadLessonAudio(files){
  if(!canUseLessonAudio()||!files.length)return;
  const valid=files.filter(file=>file.size>0&&(file.type.startsWith("audio/")||
    /\.(m4a|ogg|oga|opus|flac|wav|mp3|aac|webm)$/i.test(file.name)));
  if(!valid.length){toast(tx().invalidAudio);return;}
  saveLessonAudio(audioTarget(),valid.map(file=>({file,name:file.name})),valid.length!==files.length);
}

function audioName(type,id){
  const format=type.includes("ogg")?"ogg":type.includes("mp4")?"m4a":"webm";
  const stamp=new Date().toISOString().replace(/[:.]/g,"-");
  return "lesson-"+id+"-"+stamp+"."+format;
}

async function startMicrophone(){
  if(!canUseLessonAudio()||!libraryReady||microphone||pendingMic)return;
  if(!navigator.mediaDevices?.getUserMedia||!globalThis.MediaRecorder){toast(dl().micUnsupported);return;}
  const target=audioTarget();
  const attempt={id:target.id};
  pendingMic=attempt;
  render();
  let stream;
  try {
    stream=await navigator.mediaDevices.getUserMedia({audio:true});
    if(pendingMic!==attempt||!canUseLessonAudio()||state.lessonNo!==target.id){
      stream.getTracks().forEach(track=>track.stop());
      return;
    }
    const device=new MediaRecorder(stream);
    const session={id:target.id,device,failed:false};
    const chunks=[];
    device.ondataavailable=event=>{if(event.data.size)chunks.push(event.data);};
    device.onerror=()=>{
      session.failed=true;
      if(device.state==="recording")device.stop();
      if(loggedIn==="teacher")toast(dl().micFailed);
    };
    device.onstop=()=>{
      stream.getTracks().forEach(track=>track.stop());
      if(microphone===session)microphone=null;
      if(!session.failed&&chunks.length){
        const mime=device.mimeType||chunks[0].type||"audio/webm";
        saveLessonAudio(target,[{file:new Blob(chunks,{type:mime}),name:audioName(mime,target.id)}]);
      } else if(loggedIn==="teacher"){
        render();
        if(!session.failed)toast(dl().micFailed);
      }
    };
    device.start(1000);
    microphone=session;
    pendingMic=null;
    render();
  } catch (error) {
    stream?.getTracks().forEach(track=>track.stop());
    if(pendingMic!==attempt)return;
    pendingMic=null;
    render();
    if(loggedIn==="teacher")toast(error?.name==="NotAllowedError"?dl().micDenied:dl().micFailed);
  }
}

function stopMicrophone(){
  pendingMic=null;
  if(microphone?.device.state==="recording")microphone.device.stop();
}
