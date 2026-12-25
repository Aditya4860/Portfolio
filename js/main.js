{
let FB=getComputedStyle(document.body).fontFamily;
// canvases read the same colour slots as the stylesheet
let PAL={},LIT={},DC=[];const loadPal=()=>{const g=getComputedStyle(document.documentElement),hex=v=>{const h=g.getPropertyValue('--'+v).trim().slice(1);return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};for(const v of['a','b','c','d','bg'])PAL[v]=hex(v);for(const v of['a','b','c','d'])LIT[v]=PAL[v][0]*.21+PAL[v][1]*.72<60?PAL.b:PAL[v];PAL.n=[170,170,170];const same=(p,q)=>PAL[p].join()===PAL[q].join();DC=['b',same('c','a')?'n':'c',same('d','b')?'n':'d'];DC=[...DC,...DC]};loadPal();
const tint=(c,o=1)=>`rgba(${(Array.isArray(c)?c:PAL[c]).map(Math.round)},${o})`,onBg=(c,p)=>tint(PAL.bg.map((v,i)=>v+(c[i]-v)*p));
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches;

// Intro: types a line, holds it, erases it and writes the next one. Each new line sends a ripple through the dots, which lights up the tools behind that project.
let pulse=()=>{};
{const SAY=[['cites its','sources.'],['explains its','decisions.'],['finds your','next film.']],ln=[...document.querySelectorAll('#say .ln')],tabs=[...document.querySelectorAll('#jumps a')],caret=document.createElement('i');caret.className='caret';
let at=0,n=0,timer,held=false,seen=true;
const paint=()=>{const[p,q]=SAY[at],one=n<=p.length;ln[0].textContent=p.slice(0,n);ln[1].textContent=q.slice(0,Math.max(0,n-p.length));if(!still)ln[one?0:1].append(caret)};
const all=()=>SAY[at].join('').length,wait=(f,ms)=>{clearTimeout(timer);timer=setTimeout(f,ms)};
const turn=(i,late=0)=>{at=i;$('top').style.setProperty('--k',`var(--${'abc'[i]})`);tabs.forEach((j,k)=>{j.classList.toggle('on',k===i);j.style.setProperty('--dur',late+3280+all()*99+'ms')});pulse(i)};
const type=()=>{n++;paint();if(n<all())wait(type,n===SAY[at][0].length?170:52+Math.random()*46);else rest()};
const rest=()=>wait(()=>held||!seen||$('about').open?rest():erase((at+1)%SAY.length),2900);
const erase=to=>{if(n>0){n--;paint();wait(()=>erase(to),24)}else{turn(to);paint();wait(type,260)}};
const pick=i=>{if(still){turn(i);n=all();return paint()}if(i!==at)erase(i)};
tabs.forEach((j,i)=>{for(const e of['pointerenter','focus'])j.addEventListener(e,()=>{held=true;pick(i)});for(const e of['pointerleave','blur'])j.addEventListener(e,()=>{held=false})});
if(still)requestAnimationFrame(()=>{turn(0);n=all();paint()});else{paint();Promise.resolve(window.LOADING).then(()=>requestAnimationFrame(()=>{turn(0,440);wait(type,700)}));new IntersectionObserver(([e])=>{seen=e.isIntersecting}).observe($('say'))}}

// Intro sphere: 60 plain dots on a ball. Point at one and it grows, while lines run out from it to its neighbours. The neighbours come from the smallest shell that holds every dot (a convex hull).
{const hero=$('top'),cv=$('shape'),g=cv.getContext('2d'),tip=$('tip'),TAU=Math.PI*2,N=60;
// kind: p project, s skill, m milestone. Every dot carries one of these for hover, and RUN names the ones that light up with each line of the heading.
const D=[
['p','DocSense','Answers questions about your PDFs and cites the exact page. It finds the right page for 94.9% of its test questions.'],
['s','Python','Used in DocSense, the Loan Approval Predictor, CineMatch and the Expense Tracker.'],
['p','Loan Approval Predictor','Catches 90.3% of risky applicants, on synthetic data, and explains each decision.'],
['m','MPOnline Limited','Software Development Intern, May 20 to July 31, 2026.'],
['s','RAG','DocSense looks up the right pages first, then answers and cites them.'],
['p','CineMatch','Recommends films from a library of 4,803, about three times as precisely as a simple baseline.'],
['s','FastAPI','Used in DocSense, the Loan Approval Predictor, CineMatch and the Expense Tracker.'],
['m','AWS Certified Cloud Practitioner','Earned in August 2026.'],
['s','Qdrant','The vector database behind DocSense’s search.'],
['p','HealthSync','Clinic appointments, with separate portals for patients, doctors and admins.'],
['s','LightGBM','The model that won the comparison for predicting loan risk.'],
['s','Reranker','Puts the best passages first. Adding it took DocSense from 83.7% to 94.9%.'],
['s','SHAP','Gives the top three reasons behind each loan decision.'],
['m','Oracle Agentic AI Foundations','Certified in August 2026 with a score of 98%.'],
['s','TF-IDF','How CineMatch compares films, one field at a time.'],
['s','Claude API','Turns a doctor’s notes into a report the patient can understand.'],
['s','Optuna','Tuned the loan model.'],
['s','Streamlit','The interface for the Loan Approval Predictor and CineMatch.']].map(([kind,name,say])=>({kind,name,say}));
const RUN=[['RAG','Qdrant','Reranker','FastAPI'],['LightGBM','SHAP','Optuna','FastAPI'],['TF-IDF','Python','Streamlit','FastAPI']].map(r=>r.map(n=>D.find(d=>d.name===n)));
const lim=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(p,q,t)=>p.map((v,i)=>v+(q[i]-v)*t),dot=(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2];
let seed=11;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647-.5};
const V=Array.from({length:N},(_,i)=>{const y=lim(1-2*(i+.5)/N+rnd()*.1,-.995,.995),a=i*2.39996+rnd()*.62,r=Math.sqrt(1-y*y);return[r*Math.cos(a),y,r*Math.sin(a)]});
const E=[],near=V.map(()=>[]),link=(i,j)=>{if(!near[i].includes(j)){near[i].push(j);near[j].push(i);E.push([i,j])}};
for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(let k=j+1;k<N;k++){const u=V[j].map((v,c)=>v-V[i][c]),w=V[k].map((v,c)=>v-V[i][c]);let m=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],d=dot(m,V[i]);if(d<0){m=m.map(v=>-v);d=-d}if(V.every((p,q)=>q===i||q===j||q===k||dot(m,p)<=d)){link(i,j);link(j,k);link(i,k)}}
const M=V.map((p,i)=>({p,i,hub:0,e:D[i*7%D.length],tool:null,lit:0,glow:0,k:'a',far:0,tag:'',ta:0,x:0,y:0,z:0}));
const T=.36,mask=document.createElement('canvas'),mg=mask.getContext('2d');
let W=0,H=0,cx=0,cy=0,R=0,spin=.4,vel=1,cur=null,vis=true,last=0,n=0,clock=0,t0=-1e9,grow=still?1:0,text=[],key='',box=[0,0,0,0],wide=true,drag=null,font=15,run0=0,ct=Math.cos(T),st=Math.sin(T),swell=0,over=null,lean=0,yaw=0,calm,hue='a';
// Text sits on top of the sphere, so the dots fade out softly behind it.
const size=()=>{const b=cv.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,2);W=b.width;H=b.height;if(cv.width!==Math.round(W*k)||cv.height!==Math.round(H*k)){cv.width=Math.round(W*k);cv.height=Math.round(H*k);key=''}g.setTransform(k,0,0,k,0,0);
 const rect=(e,a)=>{const r=document.createRange();r.selectNodeContents(e);const q=r.getBoundingClientRect();return[q.left-b.left,q.top-b.top,q.right-b.left,q.bottom-b.top,a]},head=rect($('say').firstElementChild,.5),say=$('say').getBoundingClientRect();head[3]=say.bottom-b.top;
 wide=!matchMedia('(max-width:640px),(max-width:860px) and (orientation:portrait)').matches;const nt=innerWidth>720?72:112,top=say.top-b.top;
 [cx,cy,R]=wide?[W*.655,nt+(H-nt)*.5,Math.min(W*.35,H*.66)]:[W*.62,nt+(top-nt)*.5,Math.min(W*.56,(top-nt)*.72)];font=wide?lim(W*.0118,15,19):14;
 box=wide?[Math.max(head[2]+24,W*.44),nt+64,W-120,H-84]:[20,nt+44,W-88,top-26];
 text=[head,...[...hero.querySelectorAll('.about1,.act .btn,.jumps')].map(e=>rect(e,.9))];const id=text.flat().map(Math.round).join()+W+H;
 if(id!==key){key=id;mask.width=cv.width;mask.height=cv.height;mg.shadowOffsetX=9999;for(const[x,y,X,Y,a]of text){mg.shadowColor=`rgba(0,0,0,${a})`;mg.shadowBlur=(wide?46:26)*k;mg.fillRect((x-10)*k-9999,(y-6)*k,(X-x+20)*k,(Y-y+12)*k)}}};
const under=(x,y)=>text.some(r=>x>r[0]-8&&x<r[2]+8&&y>r[1]-4&&y<r[3]+4);
const view=(p,s)=>{const c=Math.cos(s+yaw),q=Math.sin(s+yaw),x=p[0]*c+p[2]*q,z=p[2]*c-p[0]*q,Y=p[1]*ct-z*st,Z=p[1]*st+z*ct,k=6/(6-Z),r=R*(.9+.1*(1-(1-grow)**3))*(1+.11*swell);return[cx+x*r*k,cy-Y*r*k,Z]};
// Picks dots at the front, clear of the text and of each other, for the names that go with line i. The ripple starts beside the heading and spreads dot to dot.
pulse=i=>{size();run0=i;for(const m of M){[m.x,m.y,m.z]=view(m.p,spin);m.old=m.tool;m.tool=null}
 const inside=q=>q[0]>box[0]&&q[0]<box[2]&&q[1]>box[1]&&q[1]<box[3]&&q[2]>.08,open=M.filter(m=>inside([m.x,m.y,m.z])),stay=open.filter(m=>still||inside(view(m.p,spin+.42))),got=[];
 for(const d of RUN[i].slice(0,wide?4:3)){let best=null;for(const list of[stay,open]){if(best)break;let far=wide?96:62;for(const m of list)if(!got.includes(m)){const s=got.length?Math.min(...got.map(o=>Math.hypot((o.x-m.x)*.62,(o.y-m.y)*1.7))):300+m.z*200;if(s>far){far=s;best=m}}}if(best){best.tool=d;got.push(best)}}
 const y0=(text[0][1]+text[0][3])/2,src=M.filter(m=>m.z>0).reduce((a,m)=>m.x+Math.abs(m.y-y0)*.6<a.x+Math.abs(a.y-y0)*.6?m:a);M.forEach(m=>m.far=99);src.far=0;const q=[src];while(q.length){const m=q.shift();for(const j of near[m.i])if(M[j].far===99){M[j].far=m.far+1;q.push(M[j])}}
 t0=clock;if(still)draw(16)};
const draw=dt=>{if(n++%20===0)size();clock+=dt;g.clearRect(0,0,W,H);const e=1-(1-grow)**3,s=R/420;
 // under the pointer the sphere swells a little and leans toward it
 if(!still){const z=Math.min(1,dt*.005);swell+=((over?1:0)-swell)*z;lean+=((over?over[1]*.2:0)-lean)*z*.6;yaw+=((over?over[0]*.16:0)-yaw)*z*.6;ct=Math.cos(T+lean);st=Math.sin(T+lean)}
 for(const m of M){[m.x,m.y,m.z]=view(m.p,spin);const age=still?999:clock-t0-m.far*105;let want=m.old?1:0,tag=m.old;if(age>=0){m.k='abc'[run0];tag=m.tool;want=age<300||m.tool?1:0}
  m.lit=still?want:m.lit+(want-m.lit)*Math.min(1,dt*(want>m.lit?.014:.0032));const name=tag?tag.name:'',show=name&&m.tag===name;if(name&&!show&&m.ta<.03)m.tag=name;m.ta=still?+!!name:m.ta+((show?1:0)-m.ta)*Math.min(1,dt*.006);if(still)m.tag=name;
  const glow=cur?m===cur?1:near[cur.i].includes(m.i)?.45:0:0;m.glow=still?glow:m.glow+(glow-m.glow)*Math.min(1,dt*.011);if(glow)m.g=hue;const heat=lim((m.z+1)/2,0,1),plain=heat<.62?mix(PAL.a,PAL.b,heat/.62):mix(PAL.b,PAL.c,lim((heat-.62)/.3,0,1));m.hub=still?+(m===cur):m.hub+((m===cur?1:0)-m.hub)*Math.min(1,dt*(m===cur?.0075:.0065));if(m.hub<.004)m.hub=0;if(m.glow<.004)m.glow=0;m.c=mix(mix(plain,LIT[m.k],m.lit),PAL[m.g||m.k],Math.min(1,m.glow*2.2));m.w=mix(m.c,PAL.c,m.hub)}
 // lines exist only around the dot under the pointer: out to its neighbours, then faintly between them
 const stroke=(a,x,y,o,w,c)=>{g.strokeStyle=tint(c,o*e);g.lineWidth=w;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(x,y);g.stroke()};
 for(const m of M){if(!m.hub)continue;const c=PAL[m.g||m.k],go=1-(1-m.hub)**2,ring=near[m.i];
  for(const i of ring){const b=M[i];stroke(m,m.x+(b.x-m.x)*go,m.y+(b.y-m.y)*go,.85*m.hub,1.8*lim(s,.8,1.2),c);for(const j of ring)if(j>i&&near[i].includes(j))stroke(b,M[j].x,M[j].y,.34*Math.max(0,m.hub*1.6-.6),1,c)}}
 // plain flat dots: larger and lighter at the front, smaller and dimmer at the back. The glow and the ring show only around the dot under the pointer
 for(const m of [...M].sort((a,b)=>a.z-b.z)){const deep=lim((m.z+1)/2,0,1),on=Math.max(m.glow,m.lit*(m.ta>.1?1:.5)),r=(1.9+1.5*deep+1.6*on+2.4*m.glow+6.5*m.hub)*lim(s,.75,1.15);
  if(m.glow>.02){const h=r*(2.3+1.5*m.hub)+6,q=g.createRadialGradient(m.x,m.y,r*.6,m.x,m.y,h),o=(.26+.34*m.hub)*m.glow**.6*(.35+.65*deep)*e;q.addColorStop(0,tint(m.c,o));q.addColorStop(1,tint(m.c,0));g.fillStyle=q;g.beginPath();g.arc(m.x,m.y,h,0,TAU);g.fill()}
  g.fillStyle=onBg(m.w,lim(.2+.75*deep**1.3+on*.4*deep,0,1)*e);g.beginPath();g.arc(m.x,m.y,r,0,TAU);g.fill();if(m.hub>.02){g.strokeStyle=tint(m.c,.8*m.hub*e);g.lineWidth=1.5;g.beginPath();g.arc(m.x,m.y,r+3+4*m.hub,0,TAU);g.stroke()}}
 g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-out';g.drawImage(mask,0,0);g.restore();
 g.font=`600 ${font}px ${FB}`;g.textBaseline='middle';g.lineJoin='round';
 for(const m of M){const a=m.ta*lim(m.z*5,0,1)*e*(cur&&cur!==m?.35:cur?0:1);if(a<.02||!m.tag)continue;const w=g.measureText(m.tag).width,off=16*lim(s,.75,1.2),r=m.x+off+w<W-12;g.textAlign=r?'left':'right';const x=m.x+(r?off:-off);g.globalAlpha=a;g.strokeStyle=tint('bg',.8);g.lineWidth=4;g.strokeText(m.tag,x,m.y);const c=LIT[m.k];g.fillStyle=tint(c);g.fillText(m.tag,x,m.y);g.globalAlpha=1}
 if(cur)label()};
const label=()=>{const w=tip.offsetWidth,h=tip.offsetHeight,right=cur.x+26+w<W-10,side=right||cur.x-26-w>(wide?text[0][2]:10);let x,y;if(side){x=right?cur.x+26:cur.x-26-w;y=Math.max(74,lim(cur.y-h/2,10,H-h-10))}else{x=lim(cur.x-w/2,10,W-w-10);y=cur.y+26+h<H-10?cur.y+26:cur.y-26-h}tip.style.translate=`${Math.round(x)}px ${Math.round(y)}px`;tip.style.transformOrigin=side?right?'0 50%':'100% 50%':'50% 0'};
const show=m=>{if(m===cur)return;cur=m;hero.classList.toggle('near',!!m);tip.classList.toggle('on',!!m);if(m){const d=m.tool||m.e;hue='b';tip.style.setProperty('--k',`var(--${hue})`);tip.firstElementChild.textContent=d.name;tip.lastElementChild.textContent=d.say;label()}if(still)draw(16)};
const aim=e=>{const b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top,u=(x-cx)/R,v0=(y-cy)/R;over=Math.hypot(u,v0)<1.04&&!e.target.closest('a,button')?[u,v0]:null;clearTimeout(calm);if(e.pointerType==='touch')calm=setTimeout(()=>{over=null},1600);if(drag?.moved||e.target.closest('a,button'))return show(null);let m=null,d=e.pointerType==='touch'?56:68;for(const c of M)if(c.z>.02&&!under(c.x,c.y)){const v=Math.hypot(c.x-x,c.y-y)*(c===cur?.7:1);if(v<d){d=v;m=c}}show(m)};
if(still)document.fonts?.load('600 16px "Chakra Petch"').then(()=>draw(16));
// Drag sideways to spin it. Let go and it eases back to its own pace.
cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,moved:false};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(!drag.moved&&Math.abs(dx)<5)return;if(!drag.moved)show(null);drag.moved=true;drag.x=e.clientX;spin+=dx/R;vel=lim(dx/R/.0021,-9,9);if(still)draw(16)});
for(const t of['pointerup','pointercancel'])cv.addEventListener(t,()=>setTimeout(()=>{drag=null}));
hero.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')aim(e)});hero.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch'){over=null;show(null)}});hero.addEventListener('click',e=>{if(e.pointerType==='touch')aim(e)});
addEventListener('scroll',()=>{if(cur&&scrollY>H*.6)show(null)},{passive:true});
const run=t=>{if(!vis)return;const dt=Math.min(50,t-last);last=t;grow=Math.min(1,grow+dt/1400);if(!drag?.moved){vel+=((cur?0:1)-vel)*Math.min(1,dt*(cur?.006:.0022));spin+=dt*.00013*vel}draw(dt);requestAnimationFrame(run)};
if(still){draw(16);new ResizeObserver(()=>{n=0;pulse(run0)}).observe(hero);}
else{new IntersectionObserver(([e])=>{const was=vis;vis=e.isIntersecting;if(vis&&!was){last=performance.now();requestAnimationFrame(run)}}).observe(cv);last=performance.now();requestAnimationFrame(run)}}

const PROJECTS=[
{name:'Loan Approval Predictor',slot:'b',focus:'34%',kicker:'Machine Learning · ROC-AUC 0.925',desc:'A calibrated, cost-aware loan risk model that explains every decision in plain language and audits fairness across applicant groups. Cuts expected cost per applicant by 37%, on synthetic data.',tags:['Python','scikit-learn','FastAPI','Streamlit'],image:'img/loan-approval-predictor.jpg',github:'https://github.com/Aditya4860/Loan-Approval-Predictor',live:'https://loan-approval-predictor-8p7kwsfdj5l8wbymj9y3nx.streamlit.app/',more:'#loan-model'},
{name:'DocSense',slot:'a',focus:'0%',kicker:'RAG · Retrieval 65% → 95%',desc:'Ask questions about your PDFs and get streamed answers that cite the exact page, with retrieval quality measured on a test set instead of assumed.',tags:['FastAPI','Next.js','Qdrant','Docker'],image:'img/docsense-sources.jpg',github:'https://github.com/Aditya4860/DocSense',live:'https://doc-sense-beryl.vercel.app',more:'#docsense'},
{name:'Expense Tracker',slot:'c',focus:'14%',kicker:'Full-Stack · AI Insights',desc:'A personal finance app for tracking expenses, income and budgets, with cash-flow analytics and a Gemini-powered assistant that reviews your spending.',tags:['React','FastAPI','PostgreSQL','Gemini API'],image:'img/expense-tracker.jpg',github:'https://github.com/Aditya4860/smart-expense-tracker',live:'https://smart-expense-tracker-blush-seven.vercel.app',more:''},
{name:'CarbonTrack',slot:'d',focus:'0%',kicker:'Full-Stack · Team Project',desc:'A team project that turns travel, food, energy and shopping into a carbon footprint.',tags:['Java','Spring Boot','React','PostgreSQL'],image:'img/carbontrack-home.jpg',github:'https://github.com/Aditya4860/CarbonTrack',live:'https://carbon-track-beta.vercel.app/',more:''}
];
const GITHUB_PROFILE='https://github.com/Aditya4860';

(()=>{
const root=document.querySelector('[data-projects]'),box=root.querySelector('.pj-box'),countEl=root.querySelector('.pj-count'),bar=root.querySelector('.pj-progress span'),dotsEl=root.querySelector('.pj-dots'),prevBtn=root.querySelector('[data-prev]'),nextBtn=root.querySelector('[data-next]'),stops=[...root.querySelectorAll('.pj-stop')],navEl=document.querySelector('nav');
const ICON_GITHUB='<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>';
const ICON_LIVE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const pad=n=>String(n).padStart(2,'0'),clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v)),initials=name=>name.split(/\s+/).map(w=>w[0]).join('').slice(0,3).toUpperCase(),external='target="_blank" rel="noopener noreferrer"';
const projectCard=p=>`<article class="pj-card" data-slot="${p.slot}" style="--slot:var(--${p.slot});--pj-focus:${p.focus}" aria-label="${esc(p.name)}">
${p.image?`<div class="pj-media"><img src="${esc(p.image)}" alt="Screenshot of ${esc(p.name)}" decoding="async"></div>`:`<div class="pj-media pj-media--empty" aria-hidden="true"><span>${esc(initials(p.name))}</span></div>`}
<div class="pj-shade"></div>
<div class="pj-body"><p class="pj-kicker">${esc(p.kicker)}</p><h3 class="pj-name">${esc(p.name)}</h3><p class="pj-desc">${esc(p.desc)}</p><ul class="pj-tags">${p.tags.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
<div class="pj-actions">${p.live?`<a class="pj-btn pj-btn--live" href="${esc(p.live)}" ${external}>${ICON_LIVE}Live demo</a>`:''}${p.github?`<a class="pj-btn" href="${esc(p.github)}" ${external}>${ICON_GITHUB}GitHub</a>`:''}${p.more?`<a class="pj-btn pj-btn--ghost" href="${esc(p.more)}">Know more</a>`:''}</div></div></article>`;
const githubCard=url=>`<a class="pj-card pj-card--gh" data-slot="a" style="--slot:var(--a)" href="${esc(url)}" ${external}><div class="pj-shade"></div><div class="pj-gh">${ICON_GITHUB}<h3 class="pj-name">More projects</h3><p>Everything else is on GitHub</p><span class="pj-btn pj-btn--live">View profile <span class="pj-gh-arrow" aria-hidden="true">→</span></span></div></a>`;

box.innerHTML=PROJECTS.map(projectCard).join('')+githubCard(GITHUB_PROFILE);
const cards=[...box.children],total=cards.length;
root.style.setProperty('--pj-n',total);
dotsEl.innerHTML=cards.map((_,i)=>`<button class="pj-dot" type="button" aria-label="${i<PROJECTS.length?'Go to '+esc(PROJECTS[i].name):'Go to more projects'}"></button>`).join('');
const dots=[...dotsEl.children];

const HOLD=.18,EASE=.12,TILT=5,step=360/total,reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
let is3d=false,radius=0,reach=0,target=0,current=0,active=-1,raf=0,goal=null,lastY=scrollY,direction=1,lastInput=0,touching=false,idle=0;

const range=()=>({top:natural(root),len:Math.max(1,root.offsetHeight-innerHeight)});
const readProgress=()=>{const {top,len}=range();return clamp((scrollY-top)/len,0,1)};
const toIndex=p=>{const f=p*(total-1),i=Math.min(Math.floor(f),total-2),t=clamp((f-i-HOLD)/(1-2*HOLD),0,1);return i+t*t*(3-2*t)};

const layout=()=>{
radius=cards[0].offsetWidth/2/Math.tan(Math.PI/total);
reach=radius/Math.cos(Math.PI/total)-radius;
cards.forEach((card,i)=>{card.style.transform=`translate(-50%,-50%) rotateY(${i*step}deg) translateZ(${radius}px)`});
};

const setActive=i=>{
if(i===active)return;
active=i;
cards.forEach((card,k)=>{card.classList.toggle('is-active',k===i);card.inert=k!==i});
dots.forEach((dot,k)=>{dot.classList.toggle('is-active',k===i);k===i?dot.setAttribute('aria-current','true'):dot.removeAttribute('aria-current')});
root.style.setProperty('--pj-accent',`var(--${cards[i].dataset.slot})`);
countEl.innerHTML=`<b>${pad(i+1)}</b> / ${pad(total)}`;
prevBtn.disabled=i===0;
nextBtn.disabled=i===total-1;
};

const render=()=>{
const delta=target-current;
current=Math.abs(delta)<.0008?target:current+delta*EASE;
const lift=Math.sin((current-Math.floor(current))*Math.PI);
box.style.transform=`translateZ(${.5-radius-reach*1.2*lift}px) rotateX(${TILT*lift}deg) rotateY(${-current*step}deg)`;
root.style.setProperty('--pj-lift',lift.toFixed(3));
setActive(clamp(Math.round(current),0,total-1));
raf=current===target?0:requestAnimationFrame(render);
};

const goTo=i=>{const {top,len}=range();goal=clamp(i,0,total-1);scrollTo({top:top+goal/(total-1)*len,behavior:reduceMotion.matches?'auto':'smooth'})};
const finishTurn=()=>{if(is3d&&!touching&&performance.now()-lastInput<1600&&target%1)goTo(direction>0?Math.ceil(target):Math.floor(target))};

const onScroll=()=>{
const {top,len}=range(),y=scrollY-top;
if(scrollY!==lastY)direction=Math.sign(scrollY-lastY);
lastY=scrollY;
if(!is3d)return;
const p=readProgress();
bar.style.transform=`scaleX(${p})`;
target=toIndex(p);
if(!raf)raf=requestAnimationFrame(render);
clearTimeout(idle);
idle=setTimeout(finishTurn,170);
};

const placeStops=()=>{const top=root.getBoundingClientRect().top;stops.forEach((stop,i)=>{stop.style.top=is3d?'':cards[i].getBoundingClientRect().top-top-90+'px'})};

const setMode=()=>{
root.style.setProperty('--pj-nav-h',navEl.offsetHeight+'px');
const want=!reduceMotion.matches&&innerHeight>=460;
if(want!==is3d){
is3d=want;
root.classList.toggle('is-3d',is3d);
cancelAnimationFrame(raf);
raf=0;
active=-1;
if(!is3d){
box.style.transform='';
root.style.removeProperty('--pj-accent');
cards.forEach(card=>{card.style.transform='';card.classList.remove('is-active');card.inert=false});
}
}
if(is3d){layout();current=target=toIndex(readProgress());render()}
placeStops();
onScroll();
};

const onInput=()=>{goal=null;lastInput=performance.now()};
prevBtn.addEventListener('click',()=>goTo((goal??active)-1));
nextBtn.addEventListener('click',()=>goTo((goal??active)+1));
dots.forEach((dot,i)=>dot.addEventListener('click',()=>goTo(i)));
for(const type of['wheel','touchmove'])addEventListener(type,onInput,{passive:true});
addEventListener('keydown',e=>{if(/^(Arrow(Up|Down)|Page(Up|Down)| )$/.test(e.key))onInput()});
addEventListener('touchstart',()=>{touching=true},{passive:true});
for(const type of['touchend','touchcancel'])addEventListener(type,()=>{touching=false;clearTimeout(idle);idle=setTimeout(finishTurn,170)},{passive:true});
addEventListener('scroll',onScroll,{passive:true});
addEventListener('resize',setMode);
addEventListener('load',setMode);
reduceMotion.addEventListener('change',setMode);
new IntersectionObserver((entries,io)=>{if(entries.some(e=>e.isIntersecting)){root.classList.add('is-in');io.disconnect()}},{rootMargin:'0px 0px -25% 0px'}).observe(root);
setMode();
})();

// Page map: one dot per page of the six sample PDFs in the DocSense repository.
const docs=[['Authentication',129,-.05],['Generative AI profile',64,.62],['Incident response',48,-.62],['AI risk framework',48,.25],['Secure development',36,-.38],['Cybersecurity framework',32,.45]];
const spot=[[.17,-.13,.05],[-.15,-.02,.12],[.07,.17,-.1],[-.1,-.19,-.08]]; // where the four lit pages sit in their cluster
const found=[98,83,101,25]; // pages DocSense returned for this question
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,gauss=()=>(rnd()+rnd()+rnd()+rnd()-2)*.9;
const pts=[],mids=[];
docs.forEach(([name,n,y],d)=>{const a=d*Math.PI*2/6*(d%2?1:2.2)+.6,c=[Math.cos(a)*.66,y,Math.sin(a)*.66],w=.13+n/1000;mids.push({name,p:[c[0],c[1]-w-.12,c[2]]});
for(let i=1;i<=n;i++){const hit=d?-1:found.indexOf(i);pts.push({p:c.map((v,k)=>v+(hit<0?gauss()*w*1.35:spot[hit][k])),hit,page:i,d})}});
const cv=$('sky'),cx=cv.getContext('2d');let W=0,H=0,ang=.5,tilt=.18,start=-1e5,drag=null,seen=false,begun=false,last=0;
const size=()=>{const k=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*k;cv.height=H*k;cx.setTransform(k,0,0,k,0,0);draw(performance.now())};
const proj=([x,y,z])=>{const c=Math.cos(ang),s=Math.sin(ang),X=x*c-z*s,Z=x*s+z*c,ct=Math.cos(tilt),st=Math.sin(tilt),Y=y*ct-Z*st,D=y*st+Z*ct,f=2.9/(2.9-D),R=Math.min(W*.44,H*.47);return[W/2+X*R*f,H/2+Y*R*f,f]};
function draw(t){
 const e=still?9e3:Math.max(0,t-start);cx.clearRect(0,0,W,H);
 const q=[W/2,H/2],sweep=Math.min(1,e/1100);
 if(e<1500){cx.strokeStyle=`rgba(255,255,255,${.5*(1-e/1500)})`;cx.lineWidth=2;cx.beginPath();cx.arc(q[0],q[1],sweep*Math.max(W,H)*.6,0,7);cx.stroke()}
 const hits=[];
 for(const o of pts){const[x,y,f]=proj(o.p);if(o.hit>=0){hits.push([o,x,y,f]);continue}
  cx.fillStyle=tint(DC[o.d],Math.max(.16,Math.min(.85,(f-.62)*.95)));cx.beginPath();cx.arc(x,y,1.5*f*f+.4,0,7);cx.fill()}
 cx.font='500 13px '+FB;cx.textAlign='center';
 for(const m of mids){const[x,y,f]=proj(m.p);if(f<1.02)continue;cx.fillStyle=`rgba(230,230,230,${Math.min(.85,(f-1.02)*9)})`;const hw=cx.measureText(m.name).width/2;cx.fillText(m.name,Math.max(hw+4,Math.min(W-hw-4,x)),Math.max(14,y))}
 cx.fillStyle='#fff';cx.beginPath();cx.arc(q[0],q[1],5,0,7);cx.fill();
 hits.sort((a,b)=>a[0].hit-b[0].hit);const used=hits.map(([,x,y])=>[x-9,y-9,18,18]),grow=o=>Math.max(0,Math.min(1,(e-900-o.hit*260)/420));
 for(const[o,x,y]of hits){const k=grow(o);cx.fillStyle=k?tint('a'):'rgba(222,222,222,.7)';
  if(k){cx.strokeStyle=tint('a',.8);cx.lineWidth=1.5;cx.beginPath();cx.moveTo(...q);cx.lineTo(q[0]+(x-q[0])*k,q[1]+(y-q[1])*k);cx.stroke()}
  cx.beginPath();cx.arc(x,y,k?2+6*k:2,0,7);cx.fill()}
 cx.font='600 14px '+FB;cx.textAlign='left';
 for(const[o,x,y]of hits){if(grow(o)<1)continue;const s='Page '+o.page,w=cx.measureText(s).width+16,h=26;
  const free=([a,b])=>a>=2&&a+w<=W-2&&b>=2&&b+h<=H-2&&!used.some(u=>a<u[0]+u[2]+2&&u[0]<a+w+2&&b<u[1]+u[3]+2&&u[1]<b+h+2);
  const[bx,by]=[[x+13,y-13],[x-w-13,y-13],[x-w/2,y-40],[x-w/2,y+14],[x+13,y-42],[x-w-13,y-42],[x+13,y+16],[x-w-13,y+16]].find(free)||[x+13,y-13];used.push([bx,by,w,h]);
  cx.fillStyle='#fff';cx.beginPath();cx.roundRect(bx,by,w,h,5);cx.fill();cx.fillStyle='#000';cx.fillText(s,bx+8,by+18)}
}
const loop=t=>{if(!seen)return;if(!drag)ang+=Math.min(50,t-last)*.00011;last=t;draw(t);requestAnimationFrame(loop)};
const run=()=>{start=performance.now();if(still)draw(start)};
new ResizeObserver(size).observe(cv);size();
// drawn only once with reduced motion, so draw again when the label font arrives
if(still)document.fonts?.load('600 14px "Chakra Petch"').then(()=>draw(0));
if(!still){const io=new IntersectionObserver(([e])=>{const was=seen;seen=e.isIntersecting;if(seen&&!was){if(!begun){begun=true;run()}last=performance.now();requestAnimationFrame(loop)}},{threshold:.35});io.observe(cv)}
$('ask').addEventListener('click',run);
cv.addEventListener('pointerdown',e=>{drag=[e.clientX,ang];cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(drag){ang=drag[1]-(e.clientX-drag[0])*.006;if(still)draw(0)}});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>drag=null);

// DocSense test chart: counts are exact, which dot is which question is illustrative.
const D=$('dots'),order=[...Array(98).keys()].sort((a,b)=>(a*37+11)%98-(b*37+11)%98),S=[[64,'65.3%'],[82,'83.7%'],[93,'94.9%']];
D.innerHTML='<i></i>'.repeat(98);
// numbers roll from one value to the next, keeping their own decimals and signs
const roll=(el,to,ms=1100,from=0)=>{const m=to.match(/[\d,.]+/);if(still||!m){el.textContent=to;return}const v=+m[0].replace(/,/g,''),d=(m[0].split('.')[1]||'').length,c=m[0].includes(','),t0=performance.now(),id=el._r=(el._r||0)+1;const f=t=>{if(el._r!==id)return;const k=Math.min(1,Math.max(0,(t-t0)/ms)),q=from+(v-from)*(1-(1-k)**4),n=c?Math.round(q).toLocaleString('en-US'):q.toFixed(d);el.textContent=k<1?to.replace(m[0],n):to;if(k<1)requestAnimationFrame(f)};f(t0)};
let lit=0;const show=k=>{const[n,p]=S[k],was=parseFloat($('pct').textContent)||0;order.forEach((d,r)=>{const e=D.children[d];e.style.setProperty('--w',lit?Math.abs(n>lit?r-lit:lit-r)*14:r*9);e.classList.toggle('on',r<n)});roll($('pct'),p,lit?600:1100,lit?was:0);lit=n;$('cnt').textContent=n+' of 98 questions found the right page';S.forEach((_,i)=>$('s'+i).setAttribute('aria-pressed',i===k))};
S.forEach((_,i)=>$('s'+i).addEventListener('click',()=>show(i)));if(still)show(2);else{$('pct').textContent='0%';S.forEach((_,i)=>$('s'+i).setAttribute('aria-pressed',i===2));$('cnt').textContent='93 of 98 questions found the right page'}
const bar=([l,w,v,me])=>`<div class="bar${me?' mine':''}"><span>${l}</span><span><u style="width:${w}%"></u></span><b>${v}</b></div>`,grp=([t,...r])=>`<div><h4>${t}</h4>${r.map(bar).join('')}</div>`;
$('loan').innerHTML=[['Risky applicants caught',['Original model',63.1,'63.1%'],['My model',90.3,'90.3%',1]],['Expected cost per applicant, lower is better',['Original model',36.8,'0.368'],['My model',23.1,'0.231',1]],['Accuracy',['Original model',89.2,'89.2%'],['My model',83.7,'83.7%',1]]].map(grp).join('')+'<figcaption>1,000 held-out applicants. The data is synthetic, so these figures say nothing about real borrowers.</figcaption>';
$('cine').innerHTML=grp(['Average share of the top 10 that viewers also liked',['Word-count baseline',5.7*4,'5.7%'],['Most liked films',11.2*4,'11.2%'],['CineMatch',18*4,'18.0%',1]])+'<figcaption>244 films held back from tuning. Bars run from 0 to 25%.</figcaption><img src="img/cinematch.jpg" width="1400" height="653" alt="CineMatch dashboard with library totals, a genre chart and a film search box">';

const SL=[...document.querySelectorAll('.pj-card')].slice(2,4),toApp=i=>$(['expense-tracker','carbontrack'][i]).scrollIntoView();

// About card: grows out of the button that opened it. Search and the Ask box open it too.
const openAbout=from=>{const d=$('about');if(d.open)return;d.showModal();d.scrollTop=0;const r=d.getBoundingClientRect(),b=from?.getBoundingClientRect();d.style.setProperty('--ox',b?b.left+b.width/2-d.offsetLeft+'px':'50%');d.style.setProperty('--oy',b?b.top+b.height/2-d.offsetTop+'px':'50%')};
$('meet').addEventListener('click',e=>openAbout(e.currentTarget));$('aboutx').addEventListener('click',()=>$('about').close());$('about').addEventListener('click',e=>{if(e.target===$('about'))$('about').close()});

// Navigation bar: each section owns a stretch of one bar. The fill shows how much of the page is covered.
// Words in the bar that roll over to a hot copy under the pointer. Skipped on touch screens and with reduced motion, where only the color changes.
if(!still&&matchMedia('(hover:hover)').matches)for(const a of document.querySelectorAll('#links a,.tbar .cta,.me')){if(!a.ariaLabel)a.ariaLabel=(a.querySelector('.lg')||a).textContent.trim();
 for(const t of[...a.querySelectorAll('span'),a].flatMap(e=>[...e.childNodes].filter(n=>n.nodeType===3&&n.data.trim()))){const w=document.createElement('span'),c=[...t.data.trim()];w.className='roll';w.ariaHidden='true';w.style.setProperty('--n',Math.max(1,c.length-1));w.append(...c.map((x,i)=>{const l=document.createElement('span');l.textContent=l.dataset.c=x;l.style.setProperty('--i',i);return l}));t.replaceWith(w)}}
{const nav=$('nav'),track=$('links'),bar=[...track.querySelectorAll('a:not(.last)')],ends=document.querySelectorAll('.cta[href="#contact"],#links .last'),END=bar.length+1;
let due=false,was=-1;
const read=()=>{due=false;const all=document.documentElement.scrollHeight-innerHeight,near=Math.min(innerHeight*.45,230),y=[0,...bar.map(a=>natural($(a.hash.slice(1)))-near)];y.push(Math.max(y[END-1]+1,Math.min(natural($('contact'))-near,all-4)));
 let i=0;while(i<END&&scrollY>=y[i+1])i++;
 // the first stretch starts at the top of the page, so it moves from the first scroll
 const p=Math.max(i,1),from=p===1?0:y[p],part=i===END?1:Math.max(0,(scrollY-from)/(y[p+1]-from)),a=bar[Math.min(p,bar.length)-1];
 track.style.setProperty('--fill',(i===END?track.offsetWidth:a.offsetLeft+a.offsetWidth*part).toFixed(1)+'px');track.style.setProperty('--at',a.offsetLeft+'px');track.style.setProperty('--span',(i&&i<END?a.offsetWidth:0)+'px');if(i&&i<END)a.querySelector('em').textContent=Math.round(part*100)+'%';nav.classList.toggle('tight',scrollY>(nav.offsetHeight<60?52:24));
 if(i!==was){was=i;nav.classList.toggle('end',i===END);bar.forEach((a,n)=>{a.classList.toggle('past',n<i-1);n===i-1?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});ends.forEach(a=>i===END?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}};
addEventListener('scroll',()=>{if(!due){due=true;requestAnimationFrame(read)}},{passive:true});addEventListener('resize',read);addEventListener('load',read);new ResizeObserver(read).observe(track);read();
// jump-to box
const pal=$('pal'),find=$('find'),app=i=>()=>toApp(i),go=id=>()=>$(id).scrollIntoView(),web=u=>()=>{const a=document.createElement('a');a.href=u;document.body.append(a);a.click();a.remove()};
const J=[['Ask about my work','Search this page','question chat rag',()=>{$('qa').scrollIntoView();$('qin').focus({preventScroll:true})}],['Tech stack','What I build with','tools skills python docker',go('stack')],['Projects','Things I’ve built','overview list work',go('projects')],['DocSense','Answers from PDFs, with the page','rag retrieval ai python qdrant',go('docsense')],['Loan Approval Predictor','Decisions with reasons','ml lightgbm shap credit',go('loan-model')],['CineMatch','Film recommender','ml movie python streamlit',go('cinematch')],['Expense Tracker','Personal finance app','zenith react fastapi postgresql gemini',app(0)],['CarbonTrack','Carbon footprint tracker','java spring boot react',app(1)],['HealthSync','Clinic appointments, on GitHub','next medibook claude',web('https://github.com/Aditya4860/HealthCare-Appoinment')],['Library Management System','Internship project','c# asp.net lms mponline',go('experience')],['Experience','Section','internship mponline education clubs',go('experience')],['Certificates & Awards','Section','certification credential recognition oracle aws google cloud',go('certificates')],['AWS badge','Verify it on Credly','certificate cloud practitioner',web('https://www.credly.com/badges/777da66c-0cec-477f-974d-48dc54480a59/public_url')],['Oracle badge','Verify it with Oracle','certificate agentic ai',web('https://catalog-education.oracle.com/pls/certview/sharebadge?id=4BDD9C4E295173A3E0CF310DF8E3F872DD2656BCB22FCCC6A8FF25979D98DADF')],['Resume','Open the PDF','cv download pdf hire',web('Aditya-Jain-Resume.pdf')],['About me','Skills and tools','stack',()=>openAbout()],['Terminal','Type commands to explore','console shell',()=>{$('contact').scrollIntoView();$('cmd').focus({preventScroll:true})}],['Email','adityaj0315@gmail.com','contact hire mail',web('mailto:adityaj0315@gmail.com')],['GitHub','Aditya4860','code',web('https://github.com/Aditya4860')],['LinkedIn','aditya-jain0315','contact hire',web('https://www.linkedin.com/in/aditya-jain0315/')],['Credly','All my verified badges','certificate certification badge aws ibm',web('https://www.credly.com/users/aditya-jain.3eb55b74')]];
let list=[],sel=0;const mark=()=>{[...$('hits').children].forEach((l,i)=>l.setAttribute('aria-selected',i===sel));const l=$('hits').children[sel];if(l){find.setAttribute('aria-activedescendant',l.id);l.scrollIntoView({block:'nearest',behavior:'instant'})}else find.removeAttribute('aria-activedescendant')};
const look=()=>{const q=find.value.toLowerCase().trim().split(/\s+/);list=J.filter(j=>{const t=j.slice(0,3).join(' ').toLowerCase();return q.every(w=>t.includes(w))});if(q[0])list.sort((a,b)=>b[0].toLowerCase().startsWith(q[0])-a[0].toLowerCase().startsWith(q[0]));sel=0;$('hits').innerHTML=list.map((j,i)=>`<li role="option" id="hit${i}" data-i="${i}"><b>${j[0]}</b><span>${j[1]}</span></li>`).join('');$('none').hidden=list.length>0;$('hits').hidden=!list.length;mark()};
const show=()=>{if(pal.open)return;find.value='';pal.showModal();look();find.focus()},pickOne=i=>{const j=list[i];if(j){pal.close();$('jump').blur();j[3]()}};
if(/Mac|iPhone|iPad/.test(navigator.platform))$('key').textContent='⌘ K';
$('jump').addEventListener('click',show);$('shut').addEventListener('click',()=>pal.close());pal.addEventListener('click',e=>{if(e.target===pal)pal.close()});
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();pal.open?pal.close():show()}});
find.addEventListener('input',look);find.addEventListener('keydown',e=>{const n=list.length;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(n){sel=(sel+(e.key==='ArrowDown'?1:n-1))%n;mark()}}else if(e.key==='Enter'){e.preventDefault();pickOne(sel)}});
$('hits').addEventListener('click',e=>{const l=e.target.closest('li');if(l)pickOne(+l.dataset.i)});$('hits').addEventListener('pointermove',e=>{const l=e.target.closest('li');if(l&&+l.dataset.i!==sel){sel=+l.dataset.i;mark()}})}

// Terminal
const G='https://github.com/Aditya4860/',P={docsense:['DocSense','PDF question answering with page citations',G+'DocSense'],loan:['Loan Approval Predictor','Cost-aware credit-risk model',G+'Loan-Approval-Predictor'],cinematch:['CineMatch','Film recommender',G+'Movie_Recommender'],expenses:['Expense Tracker','Personal finance app',G+'smart-expense-tracker'],healthsync:['HealthSync','Clinic appointments',G+'HealthCare-Appoinment'],carbontrack:['CarbonTrack','Carbon footprint tracker, a team project',G+'CarbonTrack']};
const out=$('out'),put=(...n)=>{const d=document.createElement('div');d.append(...n);out.append(d);out.scrollTop=out.scrollHeight},pair=(k,d)=>{put(...[k,d].map(t=>Object.assign(document.createElement('span'),{textContent:t})));out.lastChild.className='pair'},link=(t,u)=>Object.assign(document.createElement('a'),{textContent:t,href:u});
// Last page. The title types its second half and leaves the caret waiting. A grid of dots glows red, orange and white where the pointer passes, like metal under a torch, and cools down again. The dots keep clear of the words.
let heatAt=()=>{};
{const foot=$('contact'),cv=$('heat'),g=cv.getContext('2d'),STEP=26,HOT=Array.from({length:33},(_,i)=>{const t=i/32,s=[[46,46,46],PAL.a,PAL.b,PAL.c],k=Math.min(2,Math.floor(t*3)),f=t*3-k;return tint(s[k].map((v,j)=>v+(s[k+1][j]-v)*f))});
let D=[],W=0,H=0,raf=0,last=0,rings=[];
const size=()=>{const b=cv.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,2);W=cv.offsetWidth;H=cv.offsetHeight;cv.width=W*k;cv.height=H*k;g.setTransform(k,0,0,k,0,0);const spot=e=>{let x=0,y=0,n=e;while(n&&n!==foot){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent}return[x-14,y-10,x+e.offsetWidth+14,y+e.offsetHeight+10]},keep=foot.querySelectorAll('.next,.ways>p,.mailrow,.ways .row,.term,.sign'),R=[...keep].map(spot);D=[];
 for(let y=STEP/2+4;y<H;y+=STEP)for(let x=(W%STEP)/2+STEP/2;x<W;x+=STEP)if(!R.some(r=>x>r[0]&&x<r[2]&&y>r[1]&&y<r[3]))D.push([x,y,0]);draw(0)};
const draw=dt=>{g.clearRect(0,0,W,H);const cool=Math.exp(-dt/750);let hot=rings.length>0;rings=rings.filter(r=>(r[2]+=dt*.9)<Math.hypot(W,H));
 for(const d of D){d[2]*=cool;for(const[x,y,r]of rings){const v=1-Math.abs(Math.hypot(d[0]-x,d[1]-y)-r)/70;if(v>0)d[2]=Math.max(d[2],v*.95*Math.max(.25,1-r/1100))}if(d[2]>.02)hot=true;else d[2]=0;const h=Math.min(1,d[2]);g.fillStyle=HOT[Math.round(h*32)];g.beginPath();g.arc(d[0],d[1],1.15+2.5*h,0,7);g.fill()}return hot};
const tick=t=>{raf=0;const dt=Math.min(50,t-last||16);last=t;if(draw(dt))kick()},kick=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
new ResizeObserver(size).observe(foot);document.fonts?.ready.then(size);
if(!still){const spotOf=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]},touch=e=>{const[x,y]=spotOf(e);for(const d of D){const v=1-Math.hypot(d[0]-x,d[1]-y)/150;if(v>0)d[2]=Math.max(d[2],v**.8*1.05)}kick()};
 foot.addEventListener('pointermove',touch,{passive:true});foot.addEventListener('pointerdown',touch,{passive:true});
 heatAt=e=>{const a=e.getBoundingClientRect(),b=cv.getBoundingClientRect();rings.push([a.left-b.left+a.width/2,a.top-b.top+a.height/2,20]);kick()};
 const hot=foot.querySelector('.hot'),caret=foot.querySelector('.next .caret'),text=hot.textContent,on=document.createElement('u'),off=document.createElement('u');off.className='off';
 const at=n=>{on.textContent=text.slice(0,n);off.textContent=text.slice(n);on.after(caret)};hot.replaceChildren(on,off);at(0);let typed=false;
 new IntersectionObserver(([e],o)=>{if(!e.isIntersecting||typed)return;typed=true;o.disconnect();let n=0;const type=()=>{at(++n);if(n<text.length)setTimeout(type,75+Math.random()*60);else setTimeout(()=>heatAt(caret),180)};setTimeout(type,650)},{threshold:.8}).observe(hot)}
const mailText='adityaj0315@gmail.com',copy=$('copy');let back;
copy.addEventListener('click',async()=>{let ok=true;try{await navigator.clipboard.writeText(mailText)}catch{ok=false;const r=document.createRange();r.selectNodeContents(document.querySelector('.mail'));const s=getSelection();s.removeAllRanges();s.addRange(r)}copy.classList.toggle('done',ok);$('copied').textContent=ok?'Email address copied':'Email address selected. Press Ctrl+C to copy it.';clearTimeout(back);back=setTimeout(()=>{copy.classList.remove('done');$('copied').textContent=''},2600)})}
const C={help:()=>[['whoami','who I am'],['projects','list my projects'],['open NAME','get a code link, such as open docsense'],['skills','what I work with'],['certs','my certificates'],['contact','how to reach me'],['clear','empty the screen']].forEach(x=>pair(...x)),
whoami:()=>put('Aditya Jain, AI and ML engineer. B.Tech. Computer Science and Engineering, VIT Bhopal University, 2023 to 2027.'),
projects:()=>Object.entries(P).forEach(([k,[n,d]])=>pair(k,d)),
open:a=>{const p=P[a];p?put(p[0]+': ',link(p[2],p[2])):put(a?`No project called ${a}. Type projects to see the names.`:'Add a project name, such as open docsense.')},
skills:()=>document.querySelectorAll('dl div').forEach(d=>put(d.children[0].textContent+': '+d.children[1].textContent)),
certs:()=>put(CERTIFICATES.filter(c=>c.file).map(c=>`${c.title}, ${c.issuer}, ${c.meta}`).join('\n')),
contact:()=>{put('Email: ',link('adityaj0315@gmail.com','mailto:adityaj0315@gmail.com'));put('LinkedIn: ',link('aditya-jain0315','https://www.linkedin.com/in/aditya-jain0315/'))},
clear:()=>out.replaceChildren()};
const past=[];let at=0;
$('wipe').addEventListener('click',()=>{settle();out.replaceChildren();$('cmd').focus()});
const exec=s=>{s=s.trim();if(!s)return;past.push(s);at=past.length;const q=document.createElement('span');q.className='q';q.textContent='› '+s;put(q);out.lastChild.className='q-row';heatAt($('form'));const[c,...a]=s.toLowerCase().split(/\s+/);Object.hasOwn(C,c)?C[c](a.join(' ')):put(`Unknown command: ${c}. Type help to see what works.`)};
$('form').addEventListener('submit',e=>{e.preventDefault();exec($('cmd').value);$('cmd').value=''});
$('cmd').addEventListener('keydown',e=>{const d={ArrowUp:-1,ArrowDown:1}[e.key];if(d&&past.length){e.preventDefault();at=Math.max(0,Math.min(past.length,at+d));$('cmd').value=past[at]||''}});
$('chips').append(...['help','projects','open docsense','skills','contact'].map(c=>{const b=document.createElement('button');b.textContent=c;b.type='button';b.addEventListener('click',()=>exec(c));return b}));

let demo=[];const settle=()=>{if(!demo.length)return;demo.forEach(clearTimeout);demo=[];out.replaceChildren();exec('whoami');exec('projects')};
exec('whoami');exec('projects');out.scrollTop=0;
for(const e of['submit','click','input'])$('contact').addEventListener(e,q=>{if(q.target.closest?.('.term'))settle()},true);

{const STACK=[
[{name:'Python',color:'#3776AB'},{name:'SQL',color:'#4479A1'},{name:'NumPy',color:'#013243'},{name:'Pandas',color:'#150458'},{name:'scikit-learn',color:'#F7931E',dark:true},{name:'Jupyter',color:'#F37626',dark:true}],
[{name:'HTML5',color:'#E34F26'},{name:'CSS3',color:'#1572B6'},{name:'JavaScript',color:'#F7DF1E',dark:true},{name:'React',color:'#61DAFB',dark:true},{name:'Streamlit',color:'#FF4B4B'},{name:'FastAPI',color:'#009688'},{name:'Git',color:'#F05032'},{name:'GitHub',color:'#3f3f46'},{name:'Docker',color:'#2496ED'},{name:'Vercel',color:'#3f3f46'}]];
const rows=$('stack-rows'),badge=({name,color,dark})=>`<li class="badge${dark?' dark':''}" style="--tech:${color}">${name}</li>`,list=(items,copy)=>`<ul class="stack-list"${copy?' aria-hidden="true"':''}>${items.map(badge).join('')}</ul>`;
rows.innerHTML=STACK.map(items=>`<div class="marquee"><div class="track">${list(items)}</div></div>`).join('');
const fillRows=()=>{if(still)return;STACK.forEach((items,i)=>{const track=rows.children[i].firstElementChild,repeat=Math.max(1,Math.ceil(innerWidth/track.firstElementChild.offsetWidth));if(track.children.length===repeat*2)return;track.innerHTML=Array.from({length:repeat*2},(_,k)=>list(items,k>0)).join('');track.style.setProperty('--loop',items.length*3.5*repeat+'s')})};
fillRows();document.fonts?.ready.then(fillRows);addEventListener('resize',fillRows)}

// Ask: BM25 search over the text of this page. No model and no server, so it can only quote.
{const DOCS=[],clean=e=>{const c=e.cloneNode(true);c.querySelectorAll('a').forEach(a=>a.remove());return[...c.childNodes].map(n=>n.textContent).join(' ').replace(/\s+/g,' ').replace(/ \./g,'.').trim()};
const KW={DocSense:'rag retrieval augmented generation llm chatbot pdf question answering search hallucination','Loan Approval Predictor':['credit risk machine learning classification threshold','explain bias biased fair fairness ethical responsible'],CineMatch:'recommender recommendation movie nlp content-based evaluate evaluation','Expense Tracker':'zenith llm chatbot frontend backend database money',CarbonTrack:'climate sustainability team java backend frontend'};
const tok=s=>(s.toLowerCase().replace(/[’']s\b/g,'').match(/[a-z0-9][a-z0-9+#.%-]*/g)||[]).flatMap(w=>{w=w.replace(/[.-]+$/,'');return w.includes('-')?[w,...w.split('-')]:[w]}).map(w=>w.length>5&&/ing$/.test(w)?w.slice(0,-3):w.length>4&&/[^e]ed$/.test(w)?w.slice(0,-2):w.length>3&&/[^s]s$/.test(w)?w.slice(0,-1):w);
const add=(el,src,k,text,extra='')=>DOCS.push({el,src,k,text,t:[...tok(src+' '+text),...tok(extra)]});
document.querySelectorAll('.proj').forEach((p,i)=>{const n=p.querySelector('h3').textContent;p.querySelectorAll('p:not(.small)').forEach((e,j)=>add(e,n,'abc'[i],(e.className==='tools'?'Built with ':'')+clean(e)+(e.className==='tools'?'.':''),[].concat(KW[n])[j]||''));p.querySelectorAll('figcaption').forEach(e=>add(e,n,'abc'[i],clean(e)))});
add(document.querySelector('#loan-model h3'),'Loan Approval Predictor','b','353 automated tests cover 95% of the code.','test testing tested quality');
add(document.querySelector('#docsense h3'),'DocSense','a','243 hand-checked questions test how well it answers.','test testing evaluate evaluation quality');
document.querySelectorAll('.stats li').forEach((e,i)=>add(e,'Headline numbers','abcd'[i],clean(e),['accuracy accurate','loan','cinematch','grade gpa marks college'][i]));
add(document.querySelector('.facts'),'Details card','b','CGPA 8.28 out of 10, with Dean’s List recognition.','grade gpa marks college academic score');
SL.forEach((s,i)=>{const n=s.querySelector('h3').textContent,text=s.querySelector('.pj-desc'),tags=s.querySelector('.pj-tags');add(text,n,'cd'[i],clean(text),KW[n]);add(tags,n,'cd'[i],'Built with '+[...tags.children].map(e=>e.textContent).join(', ')+'.')});
document.querySelectorAll('.xp-card').forEach(e=>{const part=q=>e.querySelector(q).textContent,kind=e.dataset.kind;add(e,part('.xp-open')+', '+part('.xp-place'),{work:'a',study:'b',club:'c'}[kind],part('.xp-text')+' '+part('.xp-date')+'.',{work:'mponline mponline internship job company industry employer',study:'college degree university graduate graduation student study education year',club:'club leadership lead volunteer extracurricular'}[kind])});
document.querySelectorAll('.cert-card:not(.is-empty)').forEach(e=>add(e,e.querySelector('.cert-title').textContent,{certification:'b',hackathon:'c',opensource:'d'}[e.dataset.type]||'a',e.querySelector('.cert-meta').textContent.replace(' · ',', ')+'.','certificate certification certified cert course award '+e.dataset.type));
document.querySelectorAll('dl>div').forEach((e,i)=>add(e,e.querySelector('dt').textContent,'abcd'[i],e.querySelector('dd').textContent+'.',['ml','program programming code coding','frontend backend','database devops deploy'][i]));
add(document.querySelector('.about p'),'About me','b',clean(document.querySelector('.about p')));add(document.querySelector('.mail'),'Get in touch','a','Email adityaj0315@gmail.com, or find me on LinkedIn, GitHub and Credly.','contact hire reach phone call message mail interview');
document.querySelectorAll('.track').forEach((e,i)=>add($('stack-title'),'Tech stack','c',[...e.firstElementChild.children].map(b=>b.textContent).join(', ')+'.',i?'web tools deploy':'languages ml'));
const N=DOCS.length,avg=DOCS.reduce((a,d)=>a+d.t.length,0)/N,df={};DOCS.forEach(d=>new Set(d.t).forEach(w=>df[w]=(df[w]||0)+1));const idf=w=>Math.log(1+(N-(df[w]||0)+.5)/((df[w]||0)+.5));
const STOP=new Set(tok('a an the is are was were am do does did you your i my me have has had can could would will of in on to for with and or but what how when where which who why it its this that at by from be been about any some tell show give know much many there aditya jain he she they their please ever as')),SOFT=new Set(tok('experience work worked working built build building made make making use used using project projects skill skills good best system systems tool tools thing things kind well check checked ensure handle'));
const ask=s=>{const all=[...new Set(tok(s))].filter(w=>!STOP.has(w)),hard=all.filter(w=>!SOFT.has(w)),w=hard.length?hard:all,tot=w.reduce((a,x)=>a+idf(x),0),hit=w.reduce((a,x)=>a+(df[x]?idf(x):0),0);
 const sc=DOCS.map(d=>w.reduce((a,x)=>{const f=d.t.filter(y=>y===x).length;return a+(f?idf(x)*f*2.4/(f+1.4*(.4+.6*d.t.length/avg)):0)},0));return{w,sc,ok:tot>0&&hit/tot>=.34}};
$('hay').innerHTML=DOCS.map((d,i)=>`<i style="--k:var(--${d.k});--n:${i}"></i>`).join('');
const el=(n,o={},...k)=>{const e=Object.assign(document.createElement(n),o);e.append(...k);return e},tone=(e,k)=>{e.style.setProperty('--k',`var(--${k})`);return e};
const goTo=d=>{if($('about').contains(d.el))openAbout();const i=SL.findIndex(s=>s.contains(d.el));if(i>=0)toApp(i);else d.el.scrollIntoView({block:'center'});tone(d.el,d.k);setTimeout(()=>{d.el.classList.add('found');setTimeout(()=>d.el.classList.remove('found'),2800)},still?0:650)};
const marked=(s,w)=>{const p=el('p');s.split(/(\s+)/).forEach(x=>{const t=tok(x);p.append(t.some(y=>w.includes(y))?el('mark',{textContent:x}):x)});p.normalize();return p};
const show=s=>{const r=ask(s),top=Math.max(...r.sc),rank=DOCS.map((d,i)=>[d,r.sc[i]]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);[...$('hay').children].forEach((b,i)=>b.style.setProperty('--h',r.ok&&top?(r.sc[i]/top).toFixed(3):0));
 [...$('qs').children].forEach(b=>b.setAttribute('aria-pressed',b.textContent===s));
 if(!r.ok||!rank.length){$('hayn').textContent=`Searched ${N} passages. None of them match.`;$('ans').replaceChildren(tone(el('div',{className:'hit'},el('h3',{textContent:'This page doesn’t say'}),el('p',{textContent:'Nothing here answers that, so this box won’t guess. I can tell you by email.'}),el('a',{className:'btn main',href:'mailto:adityaj0315@gmail.com',textContent:'Email me'})),'a'));return}
 const put=d=>{const b=el('button',{className:'btn main',type:'button',textContent:'Show it on the page'});b.addEventListener('click',()=>goTo(d));const rest=rank.filter(x=>x[0]!==d).slice(0,2);const h=tone(el('div',{className:'hit'},el('h3',{textContent:d.src}),marked(d.text,r.w),b),d.k),m=el('div',{className:'more2'},el('h4',{textContent:'Next best matches'}));rest.forEach(([o])=>{const x=tone(el('button',{type:'button'},o.src,el('span',{textContent:o.text})),o.k);x.addEventListener('click',()=>put(o));m.append(x)});$('ans').replaceChildren(h,...(rest.length?[m]:[]));if(!still)h.animate([{opacity:0,translate:'0 14px'},{opacity:1,translate:'0 0'}],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'})};
 $('hayn').textContent=`Searched ${N} passages. ${rank.length===1?'One matches':rank.length+' match'}, and taller bars match better.`;put(rank[0][0])};
const QS=['How do you test your models?','Have you built a RAG system?','How do you check for bias?','What did you do at MPOnline?','Can you cook?'];
const near=()=>{if(innerWidth<861)$('qpanel').scrollIntoView({block:'start'})};
$('qs').append(...QS.map(s=>{const b=el('button',{type:'button',textContent:s});b.addEventListener('click',()=>{$('qin').value=s;show(s);near()});return b}));
$('qform').addEventListener('submit',e=>{e.preventDefault();const s=$('qin').value.trim();if(s){show(s);near()}});
$('hayn').textContent=`${N} passages on this page, one bar each.`;let first=true;if(still)show(QS[0]);else new IntersectionObserver(([e],o)=>{if(e.isIntersecting&&first){first=false;o.disconnect();if(!$('qin').value)show(QS[0])}},{threshold:.35}).observe($('qpanel'));
window.askPage=s=>{const r=ask(s);return r.ok?DOCS[r.sc.indexOf(Math.max(...r.sc))].src:'none'}}

// Motion. Everything here is skipped when the visitor asks for reduced motion.
if(document.documentElement.classList.contains('js')){
const all=(q,r=document)=>[...r.querySelectorAll(q)],when=(els,fn,o={threshold:.25})=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);fn(e.target)}}),o);els.forEach(e=>io.observe(e))},enter=e=>e.classList.add('in'),low={rootMargin:'0px 0px -40px 0px'};
// 1. headings are revealed by a scan line, and scanned again when a link brings you to them
const heads=all('h2:not(.next),.proj h3,.sub');heads.forEach(h=>h.classList.add('scan'));when(heads,enter,low);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]'),t=a&&a.hash.length>1&&document.querySelector(a.hash);const h=t?.querySelector('h3,h2');if(!h||!h.classList.contains('in')||t.id==='top')return;setTimeout(()=>{h.classList.remove('in');void h.offsetWidth;h.classList.add('in')},450)});
// 2. text rises in reading order
const rise=(els,gap=80,base=0)=>els.forEach((e,i)=>{e.classList.add('rise');e.style.setProperty('--dl',base+i*gap)});
rise(all('.about1,.act,.jumps'),110,150);all('.intro .rise').forEach(e=>requestAnimationFrame(()=>requestAnimationFrame(()=>enter(e))));
all('.proj').forEach(p=>{const t=all('p,.txt',p.firstElementChild);rise(t,90,120);when(t,enter,low)});
rise([$('stack')]);when([$('stack')],enter,{threshold:.15});
for(const q of['.cert-grid>li','.xp-item','#qa .duo>div:first-child>*:not(h2)','.about p','dl>div','.ways>p,.mailrow,footer .row,.term']){const t=all(q);rise(t,q.startsWith('dl')?0:90);when(t,enter,low)}
// 3. charts tip up into place, then count
all('.stats b').forEach((b,i)=>{const t=b.textContent;b.style.fontVariantNumeric='tabular-nums';b.textContent=t.replace(/\d/g,'0');setTimeout(()=>roll(b,t,1500),350+i*140)});
all('.proj figure.panel,.proj .map').forEach(f=>f.classList.add('flip'));when(all('.flip'),enter,{threshold:.15});when([$('dots')],()=>show(2),{threshold:.4});
all('.bars').forEach(f=>all('.bar',f).forEach((b,i)=>b.querySelector('u').style.setProperty('--dl',250+i*110)));
when(all('.bars'),f=>{enter(f);all('.bar b',f).forEach((b,i)=>{const t=b.textContent;b.textContent=t.replace(/\d/g,'0');setTimeout(()=>roll(b,t,1100),250+i*110)})},{threshold:.3});
// 4. panels light up under the pointer
if(matchMedia('(hover:hover)').matches){ all('.panel').forEach(c=>c.addEventListener('pointermove',e=>{const b=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-b.left+'px');c.style.setProperty('--my',e.clientY-b.top+'px')}));
 all('.btn,.cta').forEach(c=>{c.addEventListener('pointermove',e=>{const b=c.getBoundingClientRect();c.style.setProperty('--bx',((e.clientX-b.left)/b.width-.5)*9+'px');c.style.setProperty('--by',((e.clientY-b.top)/b.height-.5)*7+'px')});c.addEventListener('pointerleave',()=>{c.style.setProperty('--bx','0px');c.style.setProperty('--by','0px')})})}
// 5. skills arrive one at a time
all('dl dd').forEach((d,k)=>{const w=d.textContent.split(/(?<=, )/);d.replaceChildren(...w.map((t,i)=>{const n=document.createElement('span');n.textContent=t;n.style.setProperty('--dl',250+i*70);return n}))});
// 6. the address hops, and the terminal types its first commands
const mail=document.querySelector('.mail'),txt=mail.textContent;mail.replaceChildren(...[...txt].map((c,i)=>{const n=document.createElement('span');n.textContent=c;n.ariaHidden='true';n.style.setProperty('--n',i);return n}));
const hop=()=>{mail.classList.remove('go');void mail.offsetWidth;mail.classList.add('go')};when([mail],()=>setTimeout(hop,350),{threshold:.6});mail.closest('a').addEventListener('pointerenter',hop);
when([out],()=>{if(past.length>2)return;out.replaceChildren();let ms=300;for(const c of['whoami','projects']){let row;demo.push(setTimeout(()=>{row=document.createElement('div');row.className='q q-row';row.textContent='› ';out.append(row)},ms));[...c].forEach((k,i)=>demo.push(setTimeout(()=>row.append(k),ms+250+i*75)));ms+=450+c.length*75;demo.push(setTimeout(()=>{row.remove();exec(c)},ms));ms+=500}demo.push(setTimeout(()=>{demo=[]},ms))},{threshold:.5});
}
document.documentElement.dataset.ok=1;
}
