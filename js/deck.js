// Card deck, part 2: the next section is dealt onto the current one like a card, with a red, an orange and a white card fanned out behind it. The current section shrinks back underneath.
if(FX){const lim=v=>Math.max(0,Math.min(1,v)),set=(e,o)=>Object.assign(e.style,o);
const tidy=f=>{set(f.y,{transform:'',transformOrigin:'',opacity:'',clipPath:'',borderRadius:'',boxShadow:'',overflow:'',willChange:''});for(const c of[...f.cards,f.edge])c.style.display=''};
// text that fades in on scroll is shown at once, so the card doesn't arrive blank
const start=(O,I)=>{tidy(I);tidy(O);const top=I.y.getBoundingClientRect().top;I.s.querySelectorAll('.rise,.scan,.flip').forEach(e=>{if(e.getBoundingClientRect().top-top<FX.vh)e.classList.add('in')});
 set(O.edge,{display:'block',top:'auto',bottom:0});set(I.edge,{display:'block',top:0,bottom:'auto'});for(const c of I.cards)c.style.display='block';
 set(I.y,{overflow:'clip',boxShadow:'0 -4px 22px #0009',willChange:'transform'});O.y.style.willChange='transform,opacity'};
const deal=(O,I,q)=>{const v=FX.vh,e=1-(1-q)**1.7,left=1-e,round=lim(left*9)*30;
 set(O.y,{transformOrigin:`50% ${O.h-v/2}px`,transform:`scale(${1-.12*e}) rotate(${e*1.6}deg)`,opacity:1-.62*e,clipPath:`inset(${O.h-v}px 0 0 round ${30*lim(e*6)}px)`});O.edge.style.opacity=lim(e*6);I.edge.style.opacity=lim(left*9);
 [...I.cards,I.y].forEach((c,i,all)=>{const k=all.length-1-i;set(c,{transform:`translate3d(0,${(left*1.12-k*Math.sin(Math.PI*e)*.024)*v}px,0) rotate(${-left*(6+k*3)}deg)`,transformOrigin:`50% ${v/2}px`,borderRadius:round+'px'})})};
const apply=(i,fresh)=>{const O=FX[i-1],I=FX[i],to=I.q<=0?0:I.q>=1?1:.5,turn=fresh||I.on!==to;I.on=to;if(to===.5){if(turn)start(O,I);deal(O,I,I.q)}else if(turn){tidy(I);if(O.q>=1)tidy(O);if(!to)I.y.style.transform='translateX(-200vw)'}};
const all=()=>{for(let i=1;i<FX.length;i++)apply(i,true)},at=f=>lim((scrollY-f.top+FX.vh)/FX.vh);
// q follows the scroll position with a short glide, so the steps of a mouse wheel don't show
let raf=0,last=0,idle=0,held=false,y0=scrollY,way=1;
const frame=t=>{raf=0;const k=1-Math.exp(-Math.min(60,t-last||16)/85);last=t;let busy=false;const P=FX.map((f,i)=>i?at(f):1);
 for(let i=1;i<FX.length;i++){const f=FX[i],to=P[i],far=to>=1?P[i+1]>0||scrollY>f.top+FX.vh*.6:to<=0&&(P[i-1]<1||scrollY<f.top-FX.vh*1.6);let q=far?to:f.q+(to-f.q)*k;if(Math.abs(to-q)<.0012)q=to;if(q!==to)busy=true;if(q!==f.q){f.q=q;apply(i)}}
 if(busy)kick()},kick=()=>{raf=raf||requestAnimationFrame(frame)};
// stop halfway and it finishes in the direction you were going
const settle=()=>{if(held)return;const f=FX.find((f,i)=>i&&at(f)>.01&&at(f)<.99);if(f)scrollTo({top:way>0?f.top:f.top-FX.vh,behavior:'smooth'})};
addEventListener('scroll',()=>{if(scrollY!==y0)way=scrollY>y0?1:-1;y0=scrollY;kick();clearTimeout(idle);idle=setTimeout(settle,190)},{passive:true});
addEventListener('touchstart',()=>{held=true},{passive:true});for(const t of['touchend','touchcancel'])addEventListener(t,()=>{held=false;clearTimeout(idle);idle=setTimeout(settle,190)},{passive:true});
const fit=()=>{FX.measure();all();kick()};let w0=innerWidth,v0=FX.vh;addEventListener('resize',()=>{FX.measure();if(innerWidth!==w0||FX.vh!==v0){w0=innerWidth;v0=FX.vh;fit()}});
const grown=new ResizeObserver(()=>{if(FX.some(f=>Math.abs(f.y.offsetHeight-f.h)>1))fit()});FX.forEach(f=>grown.observe(f.y));
all();kick();const to=location.hash.length>1&&document.getElementById(location.hash.slice(1));if(to)addEventListener('load',()=>to.scrollIntoView({behavior:'instant'}))}
