"use strict";

// A local, multi-page PDF. Canvas uses the same Cyrillic and Kazakh glyphs as
// the browser, and no report data or dependencies are fetched during export.
function makeReportPdf(pages){
  const encoder=new TextEncoder(), chunks=[], offsets=[0];
  let length=0;
  function write(value){
    const bytes=typeof value==="string"?encoder.encode(value):value;
    chunks.push(bytes);length+=bytes.length;
  }
  function object(id,content){
    offsets[id]=length;
    write(id+" 0 obj\n"+content+"\nendobj\n");
  }
  write("%PDF-1.4\n%âãÏÓ\n");
  object(1,"<< /Type /Catalog /Pages 2 0 R >>");
  object(2,"<< /Type /Pages /Count "+pages.length+" /Kids ["+pages.map((_,i)=>(3+i*3)+" 0 R").join(" ")+"] >>");
  pages.forEach(({bytes,width,height},i)=>{
    const id=3+i*3;
    const drawing="q 595.28 0 0 841.89 0 0 cm /P Do Q";
    object(id,"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /P "+(id+1)+" 0 R >> >> /Contents "+(id+2)+" 0 R >>");
    offsets[id+1]=length;
    write((id+1)+" 0 obj\n<< /Type /XObject /Subtype /Image /Width "+width+" /Height "+height+
      " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+bytes.length+" >>\nstream\n");
    write(bytes);
    write("\nendstream\nendobj\n");
    object(id+2,"<< /Length "+drawing.length+" >>\nstream\n"+drawing+"\nendstream");
  });
  const xref=length;
  write("xref\n0 "+offsets.length+"\n0000000000 65535 f \n");
  offsets.slice(1).forEach(offset=>write(String(offset).padStart(10,"0")+" 00000 n \n"));
  write("trailer\n<< /Size "+offsets.length+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF");
  return new Blob(chunks,{type:"application/pdf"});
}

function reportPdfPages(root){
  const W=840,H=1188,margin=55,bottom=H-64,width=W-2*margin,pages=[];
  const canvas=document.createElement("canvas");
  canvas.width=W;canvas.height=H;
  const g=canvas.getContext("2d");
  let y;
  function newPage(){
    g.fillStyle="#fff";g.fillRect(0,0,W,H);
    const stripe=g.createLinearGradient(0,0,W,0);
    stripe.addColorStop(0,"#354fbd");
    stripe.addColorStop(.56,"#6880ee");
    stripe.addColorStop(1,"#9bdce9");
    g.fillStyle=stripe;g.fillRect(0,0,W,12);
    g.fillStyle="#4e2e87";g.beginPath();g.roundRect(margin,25,29,29,7);g.fill();
    g.fillStyle="#e6deff";
    [7,12,17].forEach((height,i)=>{
      g.beginPath();g.roundRect(margin+7+i*5,47-height,3,height,1.5);g.fill();
    });
    g.font="bold 19px Arial, sans-serif";g.fillStyle="#172747";g.fillText("Sabaq Bilim Hub",margin+37,46);
    y=72;
  }
  function finish(){
    g.fillStyle="#6a5e78";g.font="15px Arial, sans-serif";g.textAlign="right";
    g.fillText(String(pages.length+1),W-margin,H-35);g.textAlign="left";
    const jpeg=canvas.toDataURL("image/jpeg",.91).split(",")[1];
    pages.push({width:W,height:H,bytes:Uint8Array.from(atob(jpeg),x=>x.charCodeAt(0))});
  }
  function room(height){
    if(y+height<=bottom)return;
    finish();newPage();
  }
  function text(value,{size=18,bold=false,color="#252036",background="",gap=8}={}){
    const clean=value.replace(/\s+/g," ").trim();
    if(!clean)return;
    const font=(bold?"bold ":"")+size+"px Arial, sans-serif", step=Math.ceil(size*1.33);
    g.font=font;
    const lines=[];
    let line="";
    for(const word of clean.split(" ")){
      const combined=line?line+" "+word:word;
      if(line&&g.measureText(combined).width>width-24){lines.push(line);line=word;}
      else line=combined;
      while(g.measureText(line).width>width-24){
        let limit=line.length-1;
        while(limit>1&&g.measureText(line.slice(0,limit)).width>width-24)limit--;
        lines.push(line.slice(0,limit));line=line.slice(limit);
      }
    }
    if(line)lines.push(line);
    if(lines.length*step<bottom-75)room(lines.length*step+gap);
    for(const row of lines){
      room(step);
      if(background){g.fillStyle=background;g.fillRect(margin,y,width,step);}
      g.font=font;g.fillStyle=color;g.fillText(row,margin+8,y+size);
      y+=step;
    }
    y+=gap;
  }
  function chart(node){
    const values=[...node.querySelectorAll("[data-chart-value]")];
    const sum=values.reduce((n,item)=>n+Number(item.dataset.chartValue),0);
    room(70);
    text(node.querySelector("figcaption").textContent,{bold:true,color:"#4e2a83"});
    let x=margin;
    for(const item of values){
      const w=Number(item.dataset.chartValue)/sum*width;
      g.fillStyle=item.dataset.chartColor;g.fillRect(x,y,w,16);x+=w;
    }
    y+=22;
    for(const item of values)text([...item.children].map(child=>child.textContent).join(" — "),{size:15,color:item.dataset.chartColor,gap:3});
    y+=7;
  }
  function walk(node){
    if(node.nodeType===3){text(node.textContent);return;}
    if(node.nodeType!==1||node.matches("button,[aria-hidden=true],[data-report-screen-only],.report-brand,style,script"))return;
    if(node.matches("[data-pdf-chart]")){chart(node);return;}
    if(node.matches("h1,h2,h3,h4,h5,summary")){
      room(90);
      const major=node.matches("h1,h2,h3,summary");
      text(node.textContent,{size:major?23:18,bold:true,color:"#4e2a83",background:major?"#f1ebfb":""});
      return;
    }
    if(node.matches("tr")){
      text([...node.cells].map(cell=>cell.textContent.trim()).join("   |   "),{size:15,bold:!!node.closest("thead"),background:"#f7f4fb"});
      return;
    }
    if(node.matches("p,li,blockquote,dd,dt,footer")&&!node.querySelector("p,ul,ol,dl,div")){
      const status=node.matches("[class*='growth-status-']")?reportColors.find((_,i)=>node.classList.contains("growth-status-"+i)):"";
      const contents=[...node.childNodes].filter(child=>child.nodeType===3||!child.matches?.("button,[aria-hidden=true]")).map(child=>child.textContent).join(" ");
      text(contents,{size:node.matches("dt,footer")?15:17,bold:!!status||node.matches("dt"),color:status||"#302541",gap:5});
      return;
    }
    for(const child of node.childNodes)walk(child);
  }
  newPage();
  walk(root);
  finish();
  return pages;
}

async function downloadReportPdf(trigger){
  const t=rvt(), mode=trigger.dataset.report;
  let content;
  if(mode==="example"){
    const template=document.createElement("template");
    template.innerHTML=reportExample();
    content=template.content.querySelector("article");
  }else if(mode==="dialog"){
    if(!$("#hub-tools").open)return;
    content=$("#hub-tools").querySelector(".hub-sample-report,.lesson-analytics-report");
  }else if(mode==="teacher"&&loggedIn==="teacher"&&state.view==="analysis"){
    content=$("#content").querySelector(".lesson-analytics-report");
  }else if(mode==="shared"&&["coordinator","director"].includes(loggedIn)){
    content=trigger.closest(".report-detail,.card")?.querySelector(".lesson-analytics-report");
  }
  if(!content)return;
  trigger.disabled=true;
  try{
    toast(t.preparing);
    await new Promise(resolve=>setTimeout(resolve,0));
    downloadLocal(makeReportPdf(reportPdfPages(content)),"Sabaq_Bilim_Hub_"+state.lang+".pdf");
  }catch(error){
    console.error(error);
    toast(t.failed);
  }finally{trigger.disabled=false;}
}
function reportDownloadButton(mode,className="secondary"){
  return button(rvt().download,"hubDownloadReport",className,'data-report="'+mode+'"');
}
