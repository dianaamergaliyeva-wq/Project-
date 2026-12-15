"use strict";

const ustazCopy={
 ru:{
   titles:["КСП по приказу № 130","Образец рабочего листа","Интерактивная презентация урока"],
   subject:"Физика · 7 класс · Плотность вещества", source:"Пример Ustaz Sandbox · оригинал на казахском языке",
   open:"Открыть пример", back:"Назад", next:"Далее", slide:"Слайд",
   labels:["Плотность вещества и единицы измерения","Тела одинакового объёма","Что показывает плотность","Смысл единиц измерения","Сравнение плотности","Итоговое задание"],
   question:"Какое тело плотнее при одинаковом объёме 10 см³?",
   answers:["Тело А · 20 г","Тело Ә · 50 г"],
   feedback:["Сравните массы при одинаковом объёме. Попробуйте ещё раз.","Верно. При одинаковом объёме тело Ә тяжелее, поэтому его плотность больше."]
 },
 kk:{
   titles:["№ 130 бұйрық бойынша ҚМЖ","Жұмыс парағының үлгісі","Сабақтың интерактивті презентациясы"],
   subject:"Физика · 7-сынып · Заттың тығыздығы", source:"Ustaz Sandbox үлгісі · қазақ тіліндегі түпнұсқа",
   open:"Үлгіні ашу", back:"Артқа", next:"Алға", slide:"Слайд",
   labels:["Заттың тығыздығы және өлшем бірліктері","Көлемдері бірдей денелер","Тығыздық нені көрсетеді","Өлшем бірліктерінің мағынасы","Тығыздықтарды салыстыру","Қорытынды тапсырма"],
   question:"Көлемі 10 см³ болатын екі дененің қайсысы тығыз?",
   answers:["А денесі · 20 г","Ә денесі · 50 г"],
   feedback:["Көлем бірдей болғанда массаларды салыстырыңыз. Қайта көріңіз.","Дұрыс. Көлемдері бірдей болғанда Ә денесінің массасы үлкен, сондықтан оның тығыздығы да үлкен."]
 }
};
const ut=()=>ustazCopy[state.lang];
const ustazImages=["plan","worksheet","slide-1"];
let ustazSlide=0;

function ustazCards(){
 const t=ut();
 return '<div class="ustaz-cards">'+t.titles.map((title,i)=>'<button type="button" class="ustaz-card" data-action="ustazExample" data-index="'+i+'">'+
   '<img src="ustaz/'+ustazImages[i]+'.webp" alt="" loading="lazy" class="'+(i===2?"ustaz-slide-cover":"")+'">'+
   '<strong>'+esc(title)+'</strong><span>'+esc(t.open)+' <span aria-hidden="true">↗</span></span></button>').join("")+'</div>';
}

function ustazSlides(){
 const t=ut();
 return '<img class="ustaz-example-image" src="ustaz/slide-'+(ustazSlide+1)+'.webp" alt="'+esc(t.labels[ustazSlide])+'">'+
  '<div class="ustaz-slide-controls">'+button(t.back,"ustazSlide","secondary",'data-index="'+(ustazSlide-1)+'"'+(ustazSlide===0?' disabled':''))+
  '<span aria-live="polite">'+esc(t.slide)+' '+(ustazSlide+1)+' / '+t.labels.length+'</span>'+
  button(t.next,"ustazSlide","secondary",'data-index="'+(ustazSlide+1)+'"'+(ustazSlide===t.labels.length-1?' disabled':''))+'</div>'+
  (ustazSlide===1?'<section class="ustaz-quiz"><h3>'+esc(t.question)+'</h3><div class="actions">'+t.answers.map((answer,i)=>
    button(answer,"ustazAnswer","secondary",'data-index="'+i+'" aria-pressed="false"')).join("")+'</div><p id="ustaz-answer" role="status"></p></section>':'');
}

function ustazAction(action,target){
 if(action==="ustazExample"){
   const i=Number(target.dataset.index), t=ut(), dialog=$("#hub-tools");
   if(!t.titles[i])return true;
   toolReturn=target;
   ustazSlide=0;
   dialog.classList.remove("hub-chat-dialog","sample-report-dialog");
   dialog.innerHTML='<div class="hub-dialog-wrap"><div class="hub-dialog-head"><div><h2 id="hub-tools-title">'+esc(t.titles[i])+'</h2><p>'+
     esc(t.subject)+'<br>'+esc(t.source)+'</p></div>'+button(pc().close,"hubClose","plain")+'</div>'+
     (i===2?'<div id="ustaz-slides">'+ustazSlides()+'</div>':'<img class="ustaz-example-image ustaz-document" src="ustaz/'+ustazImages[i]+'.webp" alt="'+esc(t.titles[i]+" · "+t.subject)+'">')+'</div>';
   dialog.showModal();
   return true;
 }
 if(action==="ustazSlide"){
   const next=Number(target.dataset.index), slides=$("#ustaz-slides");
   if(!slides||!ut().labels[next])return true;
   ustazSlide=next;
   slides.innerHTML=ustazSlides();
   const buttons=[...slides.querySelectorAll('[data-action="ustazSlide"]:not([disabled])')];
   (buttons.find(b=>Number(b.dataset.index)>next)||buttons[0])?.focus({preventScroll:true});
   return true;
 }
 if(action==="ustazAnswer"){
   const index=Number(target.dataset.index), feedback=$("#ustaz-answer");
   if(!feedback||!ut().feedback[index])return true;
   document.querySelectorAll("[data-action=ustazAnswer]").forEach(b=>b.setAttribute("aria-pressed",String(b===target)));
   feedback.textContent=ut().feedback[index];
   feedback.className=index===1?"ustaz-correct":"ustaz-retry";
   return true;
 }
 return false;
}
