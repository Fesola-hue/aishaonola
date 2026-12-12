import {ThemeToggle} from "../components/ThemeToggle";
import { useEffect, useRef, useState, type RefObject } from "react";
import { HomeDock } from "../components/HomeDock";
import { usePageMetadata } from "../hooks/usePageMetadata";
import { speakingAppearances } from "../data/speaking";
import slidesPdfUrl from "../../Aisha_Onola_SCA_Google_Slides_Safe_v3.pdf?url";
import "../styles/speaking-editorial.css";

type SpeakingProps = {pageRef: RefObject<HTMLDivElement | null>;onOpenContact: (trigger: HTMLButtonElement, reason?: string) => void};
const metadata={title:"Speaking | Aisha Onola",description:"Aisha Onola speaks about early-stage operations, careers, building on the internet, media and technology. Invite her for a talk, panel, workshop or podcast.",canonical:"https://aishaonola.me/speaking",image:"https://aishaonola.me/SCA-Speaker-flyer.jpeg"};
const badges=["CAREER EXPERIMENTS","OPERATIONS","BUILDING ON THE INTERNET","MEDIA","YOUNG PEOPLE + TECH","RESEARCH","AI FOR BEGINNERS","EXECUTION","POSITIONING"];
type Body={x:number;y:number;w:number;h:number;vx:number;vy:number;gustX:number;gustY:number;gustEnd:number;nextGust:number;el:HTMLElement};
function TopicPile(){
 const stage=useRef<HTMLDivElement>(null);const [reset,setReset]=useState(0);
 useEffect(()=>{
  const root=stage.current;if(!root)return;
  const els=Array.from(root.querySelectorAll<HTMLElement>(".speaker-badge"));let bodies:Body[]=[];let frame=0;let pointer:{id:number;b:Body;dx:number;dy:number;x:number;y:number}|null=null;let count=0;const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function setup(){cancelAnimationFrame(frame);pointer=null;count=0;let x=8,y=8,row=0;const width=root!.clientWidth;
   bodies=els.map((el,i)=>{const w=el.offsetWidth,h=el.offsetHeight;if(x+w>width-8){x=8;y+=row+6;row=0}const b={el,w,h,x,y:reduce?y:-h-8-(i%3)*16,vx:reduce?0:(i%3-1)*1.75,vy:reduce?0:10+(i%4)*3,gustX:0,gustY:0,gustEnd:0,nextGust:100+Math.random()*130};x+=w+7;row=Math.max(row,h);return b});
   if(reduce){const bottom=Math.max(...bodies.map(b=>b.y+b.h));bodies.forEach(b=>b.y+=Math.max(0,root!.clientHeight-bottom-8));draw()}else tick();
  }
  function draw(){bodies.forEach((b,i)=>{const angle=reduce?0:(i%5-2)*3;b.el.style.transform=`translate3d(${b.x}px,${b.y}px,0) rotate(${angle}deg)`})}
  function tick(){const width=root!.clientWidth,height=root!.clientHeight;count++;
   for(let step=0;step<(count<18?3:1);step++){
   for(let i=0;i<bodies.length;i++){const b=bodies[i];if(pointer?.b===b)continue;
    if(count<18){b.vy=Math.min(b.vy+1.2,32);b.vx*=.92}else{
     if(count>=b.nextGust){b.gustX=(Math.random()-.5)*.035;b.gustY=(Math.random()-.5)*.025;b.gustEnd=count+32+Math.random()*38;b.nextGust=b.gustEnd+120+Math.random()*220}
     const inGust=count<b.gustEnd;b.vx=(b.vx+(inGust?b.gustX:0))*.96;b.vy=(b.vy+(inGust?b.gustY:0))*.96;
    }
    b.x+=b.vx;b.y+=b.vy;if(b.x<4){b.x=4;b.vx*=-.35}if(b.x+b.w>width-4){b.x=width-b.w-4;b.vx*=-.35}if(b.y+b.h>height-5){b.y=height-b.h-5;b.vy*= -.12;b.vx*=.7}}
   for(let pass=0;pass<4;pass++)for(let i=0;i<bodies.length;i++)for(let j=i+1;j<bodies.length;j++){const a=bodies[i],b=bodies[j];const ox=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),oy=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);if(ox<=0||oy<=0)continue;const fixedA=pointer?.b===a,fixedB=pointer?.b===b;if(fixedA&&fixedB)continue;const wa=fixedA?0:fixedB?1:.5,wb=1-wa;if(oy<=ox){const dir=a.y+a.h/2<b.y+b.h/2?-1:1;a.y+=dir*(oy+.4)*wa;b.y-=dir*(oy+.4)*wb;if(!fixedA)a.vy*=.18;if(!fixedB)b.vy*=.18;}else{const dir=a.x+a.w/2<b.x+b.w/2?-1:1;a.x+=dir*(ox+.4)*wa;b.x-=dir*(ox+.4)*wb;}}
   for(const b of bodies){b.x=Math.max(4,Math.min(width-b.w-4,b.x));b.y=Math.min(height-b.h-5,count<18?b.y:Math.max(3,b.y))}}draw();frame=requestAnimationFrame(tick);
  }
  function down(e:PointerEvent){if(reduce)return;const el=(e.target as HTMLElement).closest<HTMLElement>(".speaker-badge");const b=bodies.find(k=>k.el===el);if(!b||!el)return;const r=root!.getBoundingClientRect();pointer={id:e.pointerId,b,dx:e.clientX-r.left-b.x,dy:e.clientY-r.top-b.y,x:e.clientX,y:e.clientY};el.setPointerCapture(e.pointerId);b.vx=b.vy=0;cancelAnimationFrame(frame);count=Math.max(count,18);frame=requestAnimationFrame(tick)}
  function move(e:PointerEvent){if(!pointer||e.pointerId!==pointer.id)return;const r=root!.getBoundingClientRect();pointer.b.x=Math.max(4,Math.min(root!.clientWidth-pointer.b.w-4,e.clientX-r.left-pointer.dx));pointer.b.y=Math.max(0,Math.min(root!.clientHeight-pointer.b.h-5,e.clientY-r.top-pointer.dy));pointer.b.vx=Math.max(-10,Math.min(10,(e.clientX-pointer.x)*.35));pointer.b.vy=Math.max(-10,Math.min(10,(e.clientY-pointer.y)*.35));pointer.x=e.clientX;pointer.y=e.clientY;draw()}
  function up(e:PointerEvent){if(pointer?.id===e.pointerId){pointer=null;count=Math.max(count,18)}}
  setup();const observer=new ResizeObserver(setup);observer.observe(root);root.addEventListener("pointerdown",down);root.addEventListener("pointermove",move);root.addEventListener("pointerup",up);root.addEventListener("pointercancel",up);return()=>{cancelAnimationFrame(frame);observer.disconnect();root.removeEventListener("pointerdown",down);root.removeEventListener("pointermove",move);root.removeEventListener("pointerup",up);root.removeEventListener("pointercancel",up)};
 },[reset]);
 return <div className="speaker-pile speaker-pile-free"><div className="speaker-pile-head"><span>TOPICS I BRING TO THE ROOM</span><button type="button" onClick={()=>setReset(x=>x+1)} aria-label="Reset topic badges">↻ Reset</button></div><div ref={stage} className="speaker-pile-stage" aria-label="Speaking topics">{badges.map((badge,i)=><span className={"speaker-badge speaker-badge-"+(i%5)} key={badge}>{badge}</span>)}</div><span className="pile-hint">THROW THEM AROUND ↗︎</span></div>
}
const topics=[
 ["01","Careers without a straight line","I started in teaching, moved into HR and recruitment, then into operations. At She Code Africa Lagos, I used that experience to teach a practical career-testing framework and how to build confidence through evidence."],
 ["02","Building what doesn’t exist yet","At HRA Systems, I turn open-ended priorities into research, decisions and coordinated execution. I also built Fesola, from defining the service to its positioning, website and delivery process."],
 ["03","Media, technology and the internet","I founded The OffScript to make news easier to understand. I research and write explanatory stories, build its editorial and distribution processes, and experiment with interactive tools such as The OffScript Check."],
 ["04","AI for beginners","As someone without a technical background, I use AI in my everyday work, from researching unfamiliar subjects and organising information to drafting documents, building websites and exploring new ideas. I can show beginners how to use these tools for tasks they already do, ask better questions and evaluate the results without needing to know how to code."]
];
export function Speaking({pageRef,onOpenContact}:SpeakingProps){
 usePageMetadata(metadata);const talk=speakingAppearances[0];
 const invite=(e:React.MouseEvent<HTMLButtonElement>)=>onOpenContact(e.currentTarget,"Speaking / media");
 return <div ref={pageRef} className="speaker-edition"><a className="skip-link" href="#speaker-main">Skip to content</a>
 <header className="speaker-top"><a href="/" aria-label="Aisha Onola home">aisha.</a><span>MY SIDE OF THE INTERNET / SPEAKING</span><ThemeToggle/></header>
 <main id="speaker-main" tabIndex={-1} className="speaker-main">
 <section className="speaker-hero-new"><TopicPile/><div className="speaker-proposition"><span className="speaker-kicker"><i/> SPEAKER · OPERATOR · FOUNDER</span><h1>I speak about building <em>careers, businesses and media.</em></h1><p>My work in early-stage operations and as founder of The OffScript informs how I speak about careers, execution, media and technology. I use real examples and practical frameworks to help audiences make sense of these subjects and put what they learn to work.</p><button className="speaker-cta" type="button" onClick={invite}>Invite me to speak <span>↗︎</span></button><a className="speaker-text-link" href="#appearances">See my previous talk ↓</a></div><span className="speaker-badge speaker-badge-4 speaker-late-badge">WRITING</span></section>
 <section className="speaker-proof" id="appearances"><div className="speaker-section-head-new"><span>01 / ON THE RECORD</span><h2>Speaking experience.</h2></div><article className="speaker-case"><figure><img src="/SCA-Speaker-flyer.jpeg" alt="She Code Africa Lagos flyer featuring Aisha Onola as speaker"/><figcaption>26 SEP 2026 · VIRTUAL COMMUNITY SESSION</figcaption></figure><div className="speaker-case-content"><span className="speaker-kicker">SHE CODE AFRICA LAGOS</span><h3>{talk.title}</h3><p>A practical session on navigating nonlinear careers in tech, testing a new direction, building confidence through evidence, and communicating the value of transferable skills.</p><details><summary>What the audience took away <span>+</span></summary><p>A career test that turns curiosity into evidence: define a question, complete a real task, document the work, and ask people who understand the field for feedback.</p></details><div className="speaker-resource-links"><a href={slidesPdfUrl} target="_blank" rel="noopener">View the session slides ↗︎</a><a href="/writing?piece=career-talk">Read my reflection ↗︎</a></div></div></article></section>
 <section className="speaker-topics-new" id="topics"><div className="speaker-section-head-new"><span>02 / TOPICS</span><h2>What I can speak on.</h2></div><p className="speaker-topics-note">Scroll to explore the topics and the work behind them. ↓</p><div className="speaker-topics-scroll" tabIndex={0} role="region" aria-label="Speaking topics and examples">{topics.map(([no,title,copy])=><article className="speaker-topic-entry" key={no}><span className="speaker-topic-no">{no}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></section>
 <section className="speaker-invite-new" id="invite"><span>03 / INVITATIONS</span><h2>Bring me into the conversation.</h2><p>Available for talks, panels, workshops, podcasts and community events. Tell me about your audience, the event and what you want them to take away.</p><button type="button" className="speaker-cta" onClick={invite}>Send a speaking invitation ↗︎</button></section>
 <footer className="speaker-footer-new"><span>© 2026 AISHA ONOLA</span><a href="#speaker-main">BACK TO TOP ↑</a></footer>
 </main><HomeDock/></div>
}
