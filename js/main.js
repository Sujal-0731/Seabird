/* Seabird: The World After SEE — animation, explorer, reel and presentation controls.
   Content: data.js. Images: assets.js. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
gsap.registerPlugin(ScrollTrigger,ScrollToPlugin);
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
$$("[data-im]").forEach(e=>e.src=IM[e.dataset.im]);
$("#vid").src=IM.v;
function wrap(el){const t=el.textContent;el.setAttribute("aria-label",t);el.innerHTML=t.split(" ").map(w=>`<span class="w">${[...w].map(c=>`<span class="ch">${c}</span>`).join("")}</span>`).join(" ");return $$(".ch",el)}
function wds(el){el.innerHTML=el.textContent.split(" ").map(w=>`<span class="wd">${w}</span>`).join(" ");return $$(".wd",el)}
const li=s=>{const i=s.indexOf(": ");return i>0&&i<28?`<li><b>${s.slice(0,i)}:</b> ${s.slice(i+2)}</li>`:`<li>${s}</li>`};
const ORD=["bio","phy","mgt","oth"];let cf="bio",ci=0;
const tabs=$("#tabs"),tree=$("#tree"),dt=$("#dt");
ORD.forEach((k,i)=>{const b=document.createElement("button");b.role="tab";b.innerHTML=D[k].t;b.title="Key "+(i+1);b.onclick=()=>{b.blur();pick(k,0)};tabs.append(b)});
function lines(anim){const f=D[cf],tr=tree.getBoundingClientRect(),r=$(".root",tree).getBoundingClientRect(),sx=r.right-tr.left+10,sy=r.top+r.height/2-tr.top;
 const sv=$("svg",tree);sv.innerHTML=$$("li button",tree).map((b,i)=>{const q=b.getBoundingClientRect(),ex=q.left-tr.left,ey=q.top+q.height/2-tr.top,m=(sx+ex)/2;return `<path data-i="${i}" d="M${sx} ${sy}C${m} ${sy} ${m} ${ey} ${ex} ${ey}" stroke="${f.c}"/>`}).join("");
 const ps=$$("path",sv);ps.forEach((p,i)=>p.classList.toggle("on",i==ci));
 if(anim&&!RM){ps.forEach(p=>{const l=p.getTotalLength();p.style.strokeDasharray=l;gsap.fromTo(p,{strokeDashoffset:l},{strokeDashoffset:0,duration:.9,ease:"power2.out",delay:.1+p.dataset.i*.04,onComplete:()=>p.style.strokeDasharray="none"})})}}
function pick(k,i){const f=D[k],sw=k!=cf||!$(".root",tree);cf=k;ci=i;const col=f.c;$("#ex").style.setProperty("--fc",col);
 $$("button",tabs).forEach((b,j)=>b.classList.toggle("on",ORD[j]==k));
 if(sw){tree.innerHTML=`<div class="root" style="color:${col}">${f.t}<small>${f.n.length} directions</small></div><ul>${f.n.map((n,j)=>`<li><button data-i="${j}">${n.name}<span>${n.dur||""}</span></button></li>`).join("")}</ul><svg></svg>${f.fn?`<p class="fn" style="grid-column:1/3">${f.fn}</p>`:""}`;
  $$("li button",tree).forEach(b=>b.onclick=()=>{b.blur();pick(cf,+b.dataset.i)});
  if(!RM)gsap.from("#tree li button,.root",{x:-24,opacity:0,stagger:.04,duration:.5,ease:"power2.out",clearProps:"opacity,transform"});}
 $$("li button",tree).forEach((b,j)=>b.classList.toggle("on",j==i));
 requestAnimationFrame(()=>lines(sw));
 const n=f.n[i];dt.innerHTML=`<div class="hd"><h3>${n.name}</h3><div class="sub">${n.sub}</div><em>${n.tag}</em></div>${n.img?`<figure class="duo" style="--du:${col}"><img src="${IM[n.img]}" alt=""></figure>`:""}
 ${n.dur||n.fee?`<dl class="st">${n.dur?`<div><dt>Duration</dt><dd>${n.dur}</dd></div>`:""}${n.fee?`<div><dt>${n.fee[0]}</dt><dd>${n.fee[1]}</dd></div>`:""}</dl>`:""}${n.note?`<p class="nt">${n.note}</p>`:""}
 <div class="cols"><div><h4>Core work</h4><ul class="l">${n.work.map(li).join("")}</ul></div><div><h4>Key challenges</h4>${n.chal.length?`<ul class="l">${n.chal.map(li).join("")}</ul>`:`<p class="mu">Not covered in the counselling deck.</p>`}</div></div>`;
 if(!RM)gsap.from("#dt>*",{y:22,opacity:0,stagger:.06,duration:.55,ease:"power3.out"})}
pick("bio",0);addEventListener("resize",()=>{clearTimeout(window.__r);window.__r=setTimeout(()=>lines(0),200)});

$("#trk").innerHTML=R.map((r,i)=>`<article class="pn2${r[5]?" d":""}"><span class="nm">${String(i+1).padStart(2,"0")}</span>${r[2]?`<figure class="duo"><img src="${IM[r[2]]}" alt=""></figure>`:`<div class="gl" aria-hidden="true">${r[0][0]}</div>`}<div class="tx"><small>${r[1]}</small><h3>${r[0]}</h3><div class="cols${r[4]?"":" one"}"><div><h4>${r[4]||!r[5]?"Core work &amp; opportunities":"Why it matters"}</h4><ul class="l">${r[3].split("|").map(li).join("")}</ul></div>${r[4]?`<div><h4>Key challenges</h4><ul class="l">${r[4].split("|").map(li).join("")}</ul></div>`:""}</div>${r[6]?`<p class="tip">${r[6]}</p>`:""}</div></article>`).join("");
$("#gal").innerHTML=G.map((g,i)=>`<div class="tl" data-sp="${[-4,3,-6,2,-3,5,-5,2][i]}" style="grid-column:span ${g[4]};margin-top:${[0,6,0,8,4,0,6,2][i]}vh"><figure style="--ar:${g[3]}"><img src="${IM[g[2]]}" alt="${g[0]}"></figure><h3>${g[0]}</h3><small>${g[1]}</small></div>`).join("");
$("#tb").innerHTML=T.map(r=>`<tr><td>${r[0]} B.S.</td>${r.slice(1).map(v=>`<td class="cu" data-v="${v}">${v}%</td>`).join("")}</tr>`).join("");

/* hero canvas */
(function(){const c=$("#cv"),x=c.getContext("2d");let W,H,P=[],g=RM?1:0,t0=0,vis=1;const C=["#2878FF","#FF8A45","#A8E6CF"];
function build(){const d=Math.min(devicePixelRatio||1,1.5);W=c.width=innerWidth*d;H=c.height=innerHeight*d;P=[];for(let i=0;i<34;i++){const tx=W*(.42+Math.random()*.55),ty=H*(.05+Math.random()*.8),sx=W*.06,sy=H*.97;P.push({sx,sy,tx,ty,c1x:W*(.15+Math.random()*.25),c1y:sy-H*Math.random()*.6,c2x:tx-W*(.1+Math.random()*.2),c2y:ty+H*Math.random()*.4,l:Math.hypot(tx-sx,ty-sy)*1.25,o:Math.random()*2000,s:.12+Math.random()*.18,col:C[i%3]})}}
function draw(t){if(!vis){requestAnimationFrame(draw);return}x.clearRect(0,0,W,H);P.forEach(p=>{x.beginPath();x.moveTo(p.sx,p.sy);x.bezierCurveTo(p.c1x,p.c1y,p.c2x,p.c2y,p.tx,p.ty);x.strokeStyle=p.col;x.lineWidth=2;x.globalAlpha=.16;x.setLineDash([p.l*g,p.l*3]);x.stroke();
 x.globalAlpha=.9;x.lineWidth=3;x.setLineDash([90,p.l*3]);x.lineDashOffset=-((t*p.s+p.o)%(p.l+90));x.stroke();x.setLineDash([]);if(g>.98){x.globalAlpha=.8;x.beginPath();x.arc(p.tx,p.ty,5,0,7);x.fillStyle=p.col;x.fill()}});if(!RM)requestAnimationFrame(draw)}
build();if(RM){draw(0)}else{requestAnimationFrame(draw);gsap.to({v:0},{v:1,duration:3,delay:.4,ease:"power2.out",onUpdate:function(){g=this.targets()[0].v}})}
addEventListener("resize",build);new IntersectionObserver(e=>vis=e[0].isIntersecting).observe($("#hero"))})();

/* motion */
if(!RM){
 gsap.from("#hero h1 i",{yPercent:120,rotate:7,opacity:0,stagger:.09,duration:1.2,ease:"expo.out",delay:.2});
 gsap.from("#hero .sb",{opacity:0,y:30,duration:1,delay:1.4});
 gsap.to("#hero h1",{yPercent:-18,opacity:.1,ease:"none",scrollTrigger:{trigger:"#c1",start:"top top",end:"bottom top",scrub:true}});
 const FX={2:{x:-140,opacity:0,stagger:.025,duration:.9,ease:"power3.out"},3:{scale:0,rotation:-25,transformOrigin:"50% 100%",stagger:.03,duration:.8,ease:"back.out(2)"},4:{yPercent:130,skewX:-28,stagger:.03,duration:.8,ease:"back.out(2.2)"},5:{opacity:0,filter:"blur(22px)",y:30,stagger:.04,duration:1.1,ease:"power2.out"}};
 $$(".op").forEach(o=>{const k=o.dataset.c,h=$("h2",o);gsap.fromTo($(".pn",o),{clipPath:"circle(0% at 50% 100%)"},{clipPath:"circle(150% at 50% 100%)",ease:"none",scrollTrigger:{trigger:o,start:"top 95%",end:"top 25%",scrub:true}});
  gsap.from(wrap(h),{...FX[k],scrollTrigger:{trigger:o,start:"top 45%",toggleActions:"play none none reverse"}});
  gsap.from($(".no",o),{yPercent:30,ease:"none",scrollTrigger:{trigger:o,scrub:true}})});
 gsap.to("#mq",{xPercent:-50,ease:"none",duration:30,repeat:-1});
 wds($("#wcq"));wds($("#wca"));gsap.to(".wd",{opacity:1,stagger:.1,ease:"none",scrollTrigger:{trigger:"#wc",start:"top 60%",end:"bottom 70%",scrub:true}});
 gsap.to("#cfu .q",{rotation:18,y:-14,yoyo:true,repeat:-1,duration:.7,ease:"sine.inOut",stagger:.25});
 gsap.from("#cfu video",{xPercent:-12,opacity:0,duration:1.2,scrollTrigger:{trigger:"#cfu",start:"top 60%"}});
 gsap.from(".bd",{y:36,opacity:0,stagger:.12,duration:.8,ease:"power3.out",clearProps:"opacity,transform",scrollTrigger:{trigger:"#lbd",start:"top 55%",once:true}});
 gsap.from("#end .ch",{yPercent:110,opacity:0,stagger:.02,duration:.9,ease:"expo.out",scrollTrigger:{trigger:"#end",start:"top 50%"}});
 gsap.to("#end .rg circle",{scale:1.12,transformOrigin:"50% 50%",repeat:-1,yoyo:true,duration:3,stagger:.4,ease:"sine.inOut"});
 gsap.to(".lg span",{opacity:1,stagger:{each:.9,repeat:-1,yoyo:true},duration:.5});
 $$("[data-sp]").forEach(e=>gsap.to(e,{yPercent:+e.dataset.sp*2,ease:"none",scrollTrigger:{trigger:e,scrub:true}}));
}
wrap($("#end h2 .ln:nth-child(1)"));wrap($("#end h2 .ln:nth-child(2)"));wrap($("#end h2 .ln:nth-child(3)"));
$$(".cu").forEach(e=>{const v=+e.dataset.v,o={n:v};ScrollTrigger.create({trigger:e,start:"top 88%",once:true,onEnter:()=>{if(RM)return;o.n=0;gsap.to(o,{n:v,duration:1.4,ease:"power2.out",onUpdate:()=>e.textContent=Math.round(o.n)+"%"})}})});
gsap.to("#bar",{scaleX:1,ease:"none",scrollTrigger:{start:0,end:"max",scrub:.3}});
const NV=$$("nav a");["c1","c2","c3","c4","c5"].forEach((id,i,a)=>ScrollTrigger.create({trigger:"#"+id,start:"top 55%",endTrigger:a[i+1]?"#"+a[i+1]:"#end",end:a[i+1]?"top 55%":"bottom bottom",onToggle:s=>s.isActive&&NV.forEach((n,j)=>n.classList.toggle("on",j==i))}));
const QS=["What subjects do you enjoy?","Where is demand growing, and does that future excite you?","What are you good at, and what can your family plan for, budget and scholarships included?","Do you prefer working with people, technology, ideas, or practical activities?"];
const cs=$$("#vn circle"),pls=$$(".pl");let pa=-1,pST=null,rST=null,rN=R.length;
function setA(a){if(a==pa)return;pa=a;pls.forEach((p,i)=>p.classList.toggle("on",a==3||i==a));$("#vq").textContent=QS[a];
 cs.forEach((c,i)=>gsap.to(c,{scale:i<=Math.min(a,2)?1:.15,opacity:i<=Math.min(a,2)?.75:0,svgOrigin:[`300 215`,`215 365`,`385 365`][i],duration:RM?0:.7,ease:"back.out(1.5)"}));gsap.to("#vc",{opacity:a==3?1:0,duration:.5})}
setA(0);
ScrollTrigger.matchMedia({"(min-width:901px)":()=>{
 pST=ScrollTrigger.create({trigger:"#pil",pin:true,start:"top top",end:"+=320%",onUpdate:s=>setA(Math.min(3,Math.floor(s.progress*4)))});
 const trk=$("#trk");gsap.to(trk,{x:()=>-(trk.scrollWidth-innerWidth),ease:"none",scrollTrigger:{trigger:"#reel",pin:true,scrub:.6,start:"top top",end:()=>"+="+(trk.scrollWidth-innerWidth),invalidateOnRefresh:true,onRefresh:s=>rST=s}});
 return()=>{pST=rST=null}},"(max-width:900px)":()=>{pls.forEach(p=>p.classList.add("on"));setA(3)}});
const bs=$$(".bd");let bi=0,bt;const bo=i=>{bs.forEach((b,j)=>b.classList.toggle("on",j==i));bi=i};bs.forEach((b,i)=>b.onclick=()=>{clearInterval(bt);bo(i)});bt=setInterval(()=>bo((bi+1)%3),3800);

/* presentation controls */
let stops=[],lastTarget=null,navPrev=null,navNext=null;
function updateNav(){if(!navPrev||!navNext)return;const max=Math.max(0,document.documentElement.scrollHeight-innerHeight);const y=lastTarget!=null?Math.max(0,Math.min(lastTarget,max)):scrollY;navPrev.setAttribute("aria-disabled",y<=1?"true":"false");navNext.setAttribute("aria-disabled",y>=max-1?"true":"false")}
function calc(){stops=[];$$("[data-stop]").forEach(el=>{if(el.id=="pil"&&pST){for(let a=0;a<4;a++)stops.push(pST.start+(a?(a/4+.02):0)*(pST.end-pST.start))}
 else if(el.id=="reel"&&rST){for(let i=0;i<rN;i++)stops.push(rST.start+i/(rN-1)*(rST.end-rST.start))}
 else stops.push(el.getBoundingClientRect().top+scrollY)});stops.sort((a,b)=>a-b);updateNav()}
ScrollTrigger.addEventListener("refresh",calc);addEventListener("load",()=>{ScrollTrigger.refresh();calc()});document.fonts&&document.fonts.ready.then(()=>ScrollTrigger.refresh());{let w;new ResizeObserver(()=>{clearTimeout(w);w=setTimeout(()=>ScrollTrigger.refresh(),300)}).observe(document.body)}
function go(y){lastTarget=y;const tgt=y;gsap.to(window,{scrollTo:{y,autoKill:false},duration:RM?0:.9,ease:"power3.inOut",overwrite:true,onComplete:()=>{if(lastTarget===tgt)lastTarget=null;updateNav()}});updateNav()}
function step(d){calc();const y=lastTarget!=null?lastTarget:scrollY,vh=innerHeight,inP=s=>s&&y>=s.start-2&&y<=s.end+2;let t=d>0?stops.find(s=>s>y+10):[...stops].reverse().find(s=>s<y-10);if(t!=null&&Math.abs(t-y)>vh*1.15&&!inP(pST)&&!inP(rST))t=y+d*vh*.9;go(t!=null?t:(d>0?document.body.scrollHeight:0))}
NV.forEach((a,i)=>a.onclick=e=>{e.preventDefault();const el=$(a.getAttribute("href"));go(el.getBoundingClientRect().top+scrollY)});
const inEx=()=>{const r=$("#ex").getBoundingClientRect();return r.top<innerHeight*.4&&r.bottom>innerHeight*.6};
function nodeStep(d){const n=D[cf].n.length;let i=ci+d,k=cf;if(i>=n){k=ORD[(ORD.indexOf(cf)+1)%4];i=0}else if(i<0){k=ORD[(ORD.indexOf(cf)+3)%4];i=D[k].n.length-1}pick(k,i)}
const fs=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{});
const pm=on=>{document.body.classList.toggle("pm",on);if(on&&!document.fullscreenElement)document.documentElement.requestFullscreen?.().catch(()=>{});if(!on&&document.fullscreenElement)document.exitFullscreen()};
$("#bP").onclick=()=>pm(!document.body.classList.contains("pm"));$("#bR").onclick=()=>$("#rv").classList.toggle("on");
document.addEventListener("fullscreenchange",()=>{if(!document.fullscreenElement)document.body.classList.remove("pm")});
addEventListener("keydown",e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key,rv=$("#rv");
 if(k=="Escape"){rv.classList.remove("on");document.body.classList.remove("pm");return}
 if(rv.classList.contains("on")&&k!="r"&&k!="R")return;
 if(k==" "||k=="ArrowDown"||k=="PageDown"){e.preventDefault();step(1)}
 else if(k=="ArrowUp"||k=="PageUp"){e.preventDefault();step(-1)}
 else if(k=="ArrowRight"){e.preventDefault();inEx()?nodeStep(1):step(1)}
 else if(k=="ArrowLeft"){e.preventDefault();inEx()?nodeStep(-1):step(-1)}
 else if(k=="Home"){e.preventDefault();go(0)}else if(k=="End"){e.preventDefault();go(document.body.scrollHeight)}
 else if(k=="f"||k=="F")fs();else if(k=="p"||k=="P")pm(!document.body.classList.contains("pm"));else if(k=="r"||k=="R")rv.classList.toggle("on");
 else if("1234".includes(k)&&k.length==1&&inEx())pick(ORD[+k-1],0)});

/* On-screen Prev / Next slide buttons */
navPrev=$("#bPrev");navNext=$("#bNext");
if(navPrev&&navNext){
 const wireNav=(btn,d)=>{
  const press=()=>{if(btn.getAttribute("aria-disabled")==="true")return;step(d)};
  const touchPress=()=>{const now=Date.now();if(now-(btn._nvTouch||0)<100)return;btn._nvTouch=now;press()};
  btn.addEventListener("click",()=>{if(Date.now()-(btn._nvTouch||0)<350)return;press()});
  btn.addEventListener("touchend",e=>{e.preventDefault();touchPress()},{passive:false});
  btn.addEventListener("pointerup",e=>{if(e.pointerType==="touch"||e.pointerType==="pen")touchPress()});
  btn.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "||e.key==="Spacebar"){e.preventDefault();e.stopPropagation();if(!e.repeat)press()}});
 };
 wireNav(navPrev,-1);wireNav(navNext,1);
 addEventListener("scroll",updateNav,{passive:true});
 updateNav();
}

/* Seabird photos gallery (Career Explorer) — content comes from GALLERY in data.js */
(function(){
 const btn=document.createElement("button");
 btn.id="gbtn";btn.className="gbtn";btn.type="button";btn.hidden=true;
 btn.setAttribute("aria-haspopup","dialog");btn.setAttribute("aria-controls","gmod");
 btn.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 7h3l1.6-2h6.8L17 7h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Zm8 3.2a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z"/></svg><span class="gt"><b>Seabird photos</b><small id="gsub"></small></span><span class="gnum" id="gnum" aria-hidden="true"></span>`;
 document.body.append(btn);

 const mod=document.createElement("div");
 mod.id="gmod";mod.hidden=true;mod.tabIndex=-1;
 mod.setAttribute("role","dialog");mod.setAttribute("aria-modal","true");
 mod.innerHTML=`<div class="gbox">
  <button type="button" class="gx" aria-label="Close photos">×</button>
  <div class="gstage">
   <button type="button" class="gnav gprev" aria-label="Previous photo">‹</button>
   <figure class="gmedia"><img id="gimg" alt="" hidden><div class="gph" id="gph" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.6"/><path d="M4 17l5-5 4 4 3-3 4 4"/></svg><span>Photo coming soon</span></div><div class="gres" id="gres" hidden></div></figure>
   <button type="button" class="gnav gnext" aria-label="Next photo">›</button>
  </div>
  <div class="gcap">
   <div class="gcap-h"><span class="gstream" id="gstream"></span><span class="gcount" id="gcount" aria-live="polite"></span></div>
   <h3 id="gtitle"></h3>
   <p id="gdesc"></p>
  </div>
 </div>`;
 document.body.append(mod);

 const box=$(".gbox",mod),img=$("#gimg",mod),ph=$("#gph",mod),gres=$("#gres",mod),title=$("#gtitle",mod),desc=$("#gdesc",mod),stream=$("#gstream",mod),count=$("#gcount",mod),sub=$("#gsub"),num=$("#gnum"),prev=$(".gprev",mod),next=$(".gnext",mod),closeBtn=$(".gx",mod);
 let isOpen=false,list=[],idx=0,loadTok=0,anim=null,resAnim=null,touch=null,lastSwipe=0;

 function resultsInfo(){
  if(typeof T==="undefined"||!T.length||typeof RESULT_COL==="undefined"||RESULT_COL[cf]==null)return null;
  const col=RESULT_COL[cf],label=(typeof RESULT_LABEL!=="undefined"&&RESULT_LABEL[cf])||D[cf].t;
  return {col,label,rows:T.map(r=>({year:r[0],val:Number(r[col+1])})),first:T[0][0],last:T[T.length-1][0]};
 }
 function gallerySlides(){
  const out=(GALLERY[cf]||[]).map(p=>({...p}));
  const ri=resultsInfo();
  if(ri)out.push({result:true,title:"Results — "+ri.label+" stream",desc:"Grade XII results, "+ri.first+"–"+ri.last+" B.S.",info:ri});
  return out;
 }
 function syncBtn(){
  const color=(D[cf]&&D[cf].c)||"#2878FF",n=gallerySlides().length;
  btn.style.setProperty("--fc",color);
  num.textContent=n?String(n):"";
  sub.textContent=n?(n===1?"1 slide":n+" slides"):"No photos added yet";
  btn.disabled=!n;btn.classList.toggle("empty",!n);
  btn.setAttribute("aria-label",n?`Seabird photos, ${D[cf].t}, ${n} ${n===1?"slide":"slides"}`:`Seabird photos, ${D[cf].t}, no photos added yet`);
 }
 function renderResults(it){
  const info=it.info;if(!info)return;
  gres.innerHTML=`<div class="gres-hd"><h3>Seabird's Grade XII results</h3><p class="gres-sub">${info.label} stream</p></div><div class="gres-rows">${info.rows.map(r=>`<div class="gr" data-v="${r.val}"><span class="gr-y">${r.year} B.S.</span><div class="gr-bar"><i></i></div><span class="gr-v">${r.val}%</span></div>`).join("")}</div><p class="gres-ft">\u201cSeabird, your dream destination. Enroll soon to be the architect for yourself.\u201d</p>`;
  const rows=[...gres.querySelectorAll(".gr")];
  const finish=()=>rows.forEach(row=>{const v=row.dataset.v;row.querySelector(".gr-v").textContent=v+"%";row.querySelector(".gr-bar i").style.width=v+"%";});
  if(RM||!window.gsap){finish();return;}
  resAnim=gsap.timeline({delay:.16});
  rows.forEach((row,i)=>{
   const v=+row.dataset.v,el=row.querySelector(".gr-v"),bar=row.querySelector(".gr-bar i"),o={n:0};
   el.textContent="0%";bar.style.width="0%";
   resAnim.to(o,{n:v,duration:1.05,ease:"power2.out",onUpdate:()=>{el.textContent=Math.round(o.n)+"%";},onComplete:()=>{el.textContent=v+"%";}},i*.05)
    .fromTo(bar,{width:"0%"},{width:v+"%",duration:1.05,ease:"power2.out"},i*.05);
  });
  resAnim.eventCallback("onComplete",()=>{finish();resAnim=null;});
 }

 function render(){
  if(resAnim){resAnim.kill();resAnim=null;}
  const it=list[idx]||{};
  stream.textContent=D[cf].t;
  title.textContent=it.title||"";
  title.hidden=!it.title;
  desc.textContent=it.desc||"";
  desc.hidden=!it.desc;
  count.textContent=(idx+1)+" / "+list.length;
  const multi=list.length>1;
  prev.hidden=!multi;next.hidden=!multi;
  mod.setAttribute("aria-label","Seabird photos — "+D[cf].t);
  const tok=++loadTok;
  img.hidden=true;ph.hidden=true;gres.hidden=true;gres.innerHTML="";img.onload=null;img.onerror=null;img.removeAttribute("src");
  if(it.result){gres.hidden=false;renderResults(it);return;}
  const showPh=()=>{if(tok!==loadTok)return;img.hidden=true;img.removeAttribute("src");ph.hidden=false;};
  if(!it.file){showPh();return;}
  img.onload=()=>{if(tok!==loadTok)return;img.hidden=false;ph.hidden=true;};
  img.onerror=showPh;
  img.alt=it.title||"Seabird photo";
  img.src=it.file;
 }

 function go(dir){
  if(!isOpen||list.length<2)return;
  idx=(idx+dir+list.length)%list.length;
  if(RM){render();return;}
  if(anim)anim.kill();
  if(resAnim){resAnim.kill();resAnim=null;}
  gsap.killTweensOf([img,".gres",".gcap",box]);
  anim=gsap.timeline()
   .to([img,".gres",".gcap"],{opacity:0,x:dir*26,duration:.16,ease:"power1.in"})
   .add(()=>render())
   .to([img,".gres",".gcap"],{opacity:1,x:0,duration:.3,ease:"power2.out",clearProps:"opacity,transform"});
 }

 function openGallery(){
  if(isOpen)return;
  list=gallerySlides();
  if(!list.length)return;
  isOpen=true;idx=0;
  syncBtn();
  mod.style.setProperty("--fc",(D[cf]&&D[cf].c)||"#2878FF");
  box.style.setProperty("--fc",(D[cf]&&D[cf].c)||"#2878FF");
  document.documentElement.classList.add("gopen");document.body.classList.add("gopen");
  mod.hidden=false;
  render();
  if(anim){anim.kill();anim=null;}
  gsap.killTweensOf([mod,box,img,".gres",".gcap"]);
  if(RM){gsap.set(mod,{opacity:1});gsap.set(box,{opacity:1,y:0,scale:1});}
  else{
   gsap.fromTo(mod,{opacity:0},{opacity:1,duration:.25,ease:"power1.out"});
   gsap.fromTo(box,{opacity:0,y:24,scale:.97},{opacity:1,y:0,scale:1,duration:.32,ease:"power3.out",clearProps:"transform"});
  }
  closeBtn.focus({preventScroll:true});
 }

 function closeGallery(){
  if(!isOpen)return;
  isOpen=false;
  document.documentElement.classList.remove("gopen");document.body.classList.remove("gopen");
  if(anim){anim.kill();anim=null;}
  if(resAnim){resAnim.kill();resAnim=null;}
  const done=()=>{mod.hidden=true;gsap.set(mod,{clearProps:"opacity"});if(!isOpen&&document.activeElement!==btn)btn.focus({preventScroll:true});};
  if(RM){done();}
  else{
   gsap.killTweensOf([mod,box,img,".gres",".gcap"]);
   gsap.to(box,{opacity:0,y:18,scale:.98,duration:.2,ease:"power2.in"});
   gsap.to(mod,{opacity:0,duration:.22,ease:"power1.in",onComplete:done});
  }
  btn.focus({preventScroll:true});
 }

 document.addEventListener("fullscreenchange",()=>{if(!document.fullscreenElement&&isOpen){closeGallery();setTimeout(()=>{if(!isOpen)btn.focus({preventScroll:true});},80);}});
 btn.addEventListener("click",openGallery);
 closeBtn.onclick=e=>{e.stopPropagation();closeGallery()};
 prev.onclick=e=>{e.stopPropagation();go(-1)};
 next.onclick=e=>{e.stopPropagation();go(1)};

 mod.addEventListener("click",e=>{
  if(Date.now()-lastSwipe<400)return;
  if(e.target.closest(".gnav,.gx"))return;
  if(e.target.closest(".gmedia"))return;
  closeGallery();
 });

 mod.addEventListener("touchstart",e=>{
  if(e.touches.length!==1)return;
  touch={x:e.touches[0].clientX,y:e.touches[0].clientY,t:Date.now()};
 },{passive:true});
 mod.addEventListener("touchend",e=>{
  if(!touch)return;
  const t=e.changedTouches[0];if(!t){touch=null;return;}
  const dx=t.clientX-touch.x,dy=t.clientY-touch.y;
  if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)*1.2&&Date.now()-touch.t<700){lastSwipe=Date.now();go(dx<0?1:-1);}
  touch=null;
 },{passive:true});

 document.addEventListener("keydown",e=>{
  if(!isOpen)return;
  const k=e.key;
  if(k==="Escape"){e.preventDefault();e.stopPropagation();closeGallery();return;}
  if(k==="ArrowLeft"){e.preventDefault();e.stopPropagation();go(-1);return;}
  if(k==="ArrowRight"){e.preventDefault();e.stopPropagation();go(1);return;}
  if(k==="Tab"){
   const f=[...mod.querySelectorAll("button:not([disabled])")].filter(el=>!el.hidden&&el.offsetParent!==null);
   if(!f.length){e.preventDefault();e.stopPropagation();return;}
   const first=f[0],last=f[f.length-1],a=document.activeElement;
   if(e.shiftKey){if(a===first||!mod.contains(a)){e.preventDefault();last.focus();}}
   else{if(a===last||!mod.contains(a)){e.preventDefault();first.focus();}}
   e.stopPropagation();
   return;
  }
  e.preventDefault();e.stopPropagation();
 },true);

 const ex=$("#ex");
 let inView=false;
 if("IntersectionObserver" in window){
  new IntersectionObserver(es=>{inView=es[0].isIntersecting;btn.hidden=!inView;},{threshold:0}).observe(ex);
 }else{inView=true;btn.hidden=false;}
 new MutationObserver(syncBtn).observe(ex,{attributes:true,attributeFilter:["style"]});
 syncBtn();
})();

/* Confusion: three issues in #cfu and the wrong/right question slide (#qst). All text comes from CONFUSION in data.js. */
(function(){
 if(typeof CONFUSION==="undefined")return;
 const il=$("#cqIssues");
 if(il){
  CONFUSION.issues.forEach((txt,i)=>{
   const li=document.createElement("li");li.className="cq-issue";
   const n=document.createElement("span");n.className="cq-num";n.textContent=String(i+1);
   const t=document.createElement("span");t.className="cq-txt";t.textContent=txt;
   li.append(n,t);il.append(li);
  });
  if(!RM)gsap.from(".cq-issue",{y:26,opacity:0,stagger:.16,duration:.55,ease:"power3.out",clearProps:"opacity,transform",scrollTrigger:{trigger:"#cfu",start:"top 60%",once:true}});
 }
 const sec=$("#qst");if(!sec)return;
 const W=CONFUSION.wrong,R=CONFUSION.right;
 const halves=document.createElement("div");halves.className="cq-halves";
 const left=document.createElement("div");left.className="cq-half cq-wrong";
 const ll=document.createElement("p");ll.className="cq-label";ll.textContent=W.label;
 const lq=document.createElement("h2");lq.className="cq-question";lq.textContent=W.q;
 const st=document.createElement("span");st.className="cq-strike";st.setAttribute("aria-hidden","true");lq.append(st);
 const chips=document.createElement("div");chips.className="cq-chips";
 W.vehicles.forEach(v=>{const c=document.createElement("span");c.className="cq-chip";c.textContent=v;chips.append(c)});
 left.append(ll,lq,chips);
 const right=document.createElement("div");right.className="cq-half cq-right";
 const rl=document.createElement("p");rl.className="cq-label";rl.textContent=R.label;
 const rq=document.createElement("h2");rq.className="cq-question";rq.textContent=R.q;
 right.append(rl,rq);
 halves.append(left,right);
 const NS="http://www.w3.org/2000/svg";
 const svg=document.createElementNS(NS,"svg");svg.setAttribute("class","cq-route");svg.setAttribute("viewBox","0 0 1200 90");svg.setAttribute("aria-hidden","true");svg.setAttribute("focusable","false");
 svg.innerHTML='<defs><linearGradient id="cqGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2878FF"/><stop offset=".55" stop-color="#A8E6CF"/><stop offset="1" stop-color="#FF8A45"/></linearGradient></defs><path class="cq-path" pathLength="1" d="M70 68 C 250 12, 430 20, 590 56 S 950 86, 1130 82" fill="none" stroke="url(#cqGrad)" stroke-width="4" stroke-linecap="round"/><g class="cq-pin" transform="translate(1130 82)"><path d="M0 0C-6-8-22-20-22-38a22 22 0 1 1 44 0C22-20 6-8 0 0Z" fill="#FF8A45"/><circle cy="-38" r="8" fill="#101827"/></g><circle class="cq-start" cx="70" cy="68" r="7" fill="#2878FF"/><circle class="cq-start" cx="70" cy="68" r="13" fill="none" stroke="#2878FF" stroke-width="2" opacity=".5"/>';
 const tag=document.createElement("p");tag.className="cq-tagline";
 const tg=CONFUSION.tagline,k=tg.indexOf("destination");
 if(k>=0){tag.append(document.createTextNode(tg.slice(0,k)));const em=document.createElement("span");em.className="cq-dest";em.textContent="destination";tag.append(em,document.createTextNode(tg.slice(k+"destination".length)))}else tag.textContent=tg;
 sec.append(halves,svg,tag);
 if(RM)return;
 ScrollTrigger.create({trigger:sec,start:"top 62%",once:true,onEnter:()=>{
  const path=$(".cq-path",svg),pin=$(".cq-pin",svg),starts=$$(".cq-start",svg);
  gsap.timeline()
   .from([ll,lq,chips],{y:18,opacity:0,duration:.45,stagger:.05,ease:"power3.out",clearProps:"opacity,transform"},0)
   .fromTo(st,{scaleX:0},{scaleX:1,duration:.55,ease:"power2.inOut",clearProps:"transform"},.55)
   .fromTo(left,{opacity:1},{opacity:.66,duration:.5,ease:"power2.out",clearProps:"opacity"},.75)
   .from([rl,rq],{y:24,opacity:0,duration:.55,stagger:.06,ease:"power3.out",clearProps:"opacity,transform"},1.1)
   .fromTo(path,{strokeDashoffset:1},{strokeDashoffset:0,duration:.8,ease:"power2.inOut",clearProps:"strokeDashoffset"},1.55)
   .from([pin,...starts],{opacity:0,duration:.35,ease:"power1.out",clearProps:"opacity"},2.15)
   .from(tag,{y:20,opacity:0,duration:.55,ease:"power3.out",clearProps:"opacity,transform"},2.35);
 }});
})();
