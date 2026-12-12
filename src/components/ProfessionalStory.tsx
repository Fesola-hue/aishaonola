import {useAutoRail} from "../hooks/useAutoRail";
import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import {HandwrittenFooterQuote} from "./HandwrittenIntro";
import "../styles/attention.css";
import "../styles/practice-cards.css";

const experience = [
 { number:"01", organisation:"HRA Systems", role:"Operations & Programme Lead", period:"Dec 2026 – present", intro:"After a year working alongside the founder, I stepped into a role with broader responsibility for how the company operates and how its initiatives move forward.", responsibilities:[
  ["Building an operating rhythm","I coordinate team priorities, working meetings and follow-through across the business, making sure decisions become clear next steps with owners."],
  ["Connecting people and programmes","I help align stakeholders and workstreams across HRA’s build, advise and invest activities, keeping the practical requirements of each initiative visible."],
  ["Moving work forward","I maintain operating documentation and track dependencies, commitments and issues so that the founder and team have a clearer view of what needs attention."]
 ]},
 { number:"02", organisation:"HRA Systems", role:"Founder’s Associate", period:"2025 – Nov 2026", intro:"Much of my work began with an open-ended question or an idea that needed structure. I worked directly with the founder to turn those priorities into research, decisions and coordinated execution.", responsibilities:[
  ["Research to decision","I researched markets, competitors, vendors and opportunities, then distilled findings into briefs, comparisons and recommendations that could inform business decisions."],
  ["Business and programme operations","I coordinated cross-functional deliverables, tracked timelines and dependencies, supported stakeholder communication and followed up on open items across concurrent initiatives."],
  ["People and internal systems","I supported recruitment, candidate communication, interview coordination and onboarding while building practical documentation, trackers and knowledge systems in Notion and Trello."]
 ]},
 { number:"03", organisation:"Proten International", role:"Outsourcing Intern", period:"Jul – Oct 2025", intro:"This was where I first worked closely with the day-to-day systems that support a workforce. I learned that operational reliability is often built through small, consistent acts of follow-through.", responsibilities:[
  ["Recruitment and onboarding","I supported hiring coordination, onboarding and employee communication for outsourced staff, helping keep each step moving."],
  ["Workforce administration","I maintained HR documentation and supported operational workflows using Zoho and SeamlessHR."],
  ["Employee support","I served as a day-to-day point of contact, helping resolve employee issues and coordinating with internal teams when action was needed."]
 ]}
];

const practices = [
 {label:"01 / Research & judgement", title:"Make the unclear, clear.", copy:"I start by understanding what problem we’re actually trying to solve. I gather the relevant information, compare options and turn it into something the people making decisions can use.", output:"Research briefs · recommendations · opportunity mapping"},
 {label:"02 / Execution & coordination", title:"Give the idea a way forward.", copy:"I break priorities into workable steps, establish who owns what, identify dependencies and make sure follow-ups don’t disappear between meetings.", output:"Work plans · ownership · stakeholder follow-through"},
 {label:"03 / Systems & people", title:"Build for the next time, too.", copy:"I look for recurring friction and document the way work gets done. The goal is not more processes for their own sake, but fewer things that depend on one person remembering everything.", output:"Workflows · knowledge systems · hiring & onboarding"}
];

const questions=["What are we trying to do?","Who needs what, by when?","What’s still getting in the way?"];
const questionLabels=["THE BRIEF","THE NEXT STEP","THE FOLLOW-THROUGH"];
function PracticeCards(){
 const [flipped,setFlipped]=useState<boolean[]>([false,false,false]);
 const rail=useRef<HTMLDivElement>(null);
 useAutoRail(rail);
 return <div className="practice-deck" aria-label="The questions I come back to">
  <div className="practice-deck-header"><span>THE QUESTIONS I COME BACK TO</span><span className="practice-handnote">small questions, useful answers.</span></div>
  <div className="practice-deck-rail" ref={rail} tabIndex={0} aria-label="Swipe through the three flip cards">
  {questions.map((question,i)=><div className={"practice-cut-card paper-"+i} key={question}>
   <button type="button" className={"practice-flip"+(flipped[i]?" is-flipped":"")} aria-pressed={flipped[i]} aria-label={flipped[i]?question+" "+practices[i].title+" "+practices[i].copy+" "+practices[i].output+". Turn back to question.":"Reveal answer: "+question} onClick={()=>setFlipped(prev=>prev.map((v,j)=>i===j?!v:v))}>
    <span className="practice-card-face practice-card-front" aria-hidden={flipped[i]}><span className="practice-card-index">0{i+1} / {questionLabels[i]}</span><span className="practice-card-question">{question}</span><span className="practice-card-action">TURN ME OVER <span aria-hidden="true">↻</span></span></span>
    <span className="practice-card-face practice-card-back" aria-hidden={!flipped[i]}><span className="practice-back-question">{question}</span><strong>{practices[i].title}</strong><span className="practice-answer">{practices[i].copy}</span><span className="practice-output">{practices[i].output}</span><span className="practice-card-action">BACK TO QUESTION <span aria-hidden="true">↻</span></span></span>
   </button>
  </div>)}
  </div>

 </div>
}
function IntroHeading(){return <h2 className="lm-inline-headline" aria-label="What happens between the idea and the outcome?">What happens <span className="lm-inline-symbol" aria-hidden="true"><svg viewBox="0 0 34 24" fill="none"><path d="M2 13c6-11 12 9 19-3 3-5 7-6 11-2M25 4l7 4-3 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></span> <em>between</em> the idea <span className="lm-inline-photo lm-inline-art" aria-hidden="true"><svg viewBox="0 0 50 32" fill="none"><rect width="50" height="32" rx="3" fill="#3e2934"/><rect x="5" y="5" width="17" height="21" rx="1" transform="rotate(-7 5 5)" fill="#f4e9d8"/><path d="M9 10h8M9 14h8M9 18h5" stroke="#725566" strokeWidth="1"/><rect x="25" y="6" width="20" height="20" rx="1" transform="rotate(7 25 6)" fill="#d2ef68"/><path d="m29 17 4 4 8-10" stroke="#43542e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></span> and the outcome?</h2>}
function IntroCopy(){return <><p className="lm-small-lead">That’s the part of building a business I’m particularly interested in.</p><p>I work with <mark>early-stage businesses</mark> where priorities change quickly and the processes to support them are still being figured out. I’m drawn to the work of making sense of those moving parts, <mark>connecting people</mark>, and turning decisions into action.</p><p>My experience spans <mark>research</mark>, <mark>programme coordination</mark>, <mark>internal operations</mark> and people processes. I’m currently an <mark className="lm-job-highlight">Operations &amp; Programme Lead at HRA Systems</mark>, where I work across the business and its initiatives.</p></>}
function ExperienceIndex(){
 const [selected,setSelected]=useState<number|null>(null);const dialog=useRef<HTMLDialogElement>(null);const trigger=useRef<HTMLButtonElement|null>(null);
 const job=selected===null?null:experience[selected];
 useEffect(()=>{const el=dialog.current;if(selected===null||!el)return;const previous=document.body.style.overflow;document.body.style.overflow="hidden";el.showModal();return()=>{if(el.open)el.close();document.body.style.overflow=previous;trigger.current?.focus({preventScroll:true})}},[selected]);
 return <><p className="experience-handnote">↳ tap any experience to read the full story</p><div className="ao-career-index">{experience.map((item,i)=><button type="button" key={item.role} onClick={e=>{trigger.current=e.currentTarget;setSelected(i)}} aria-haspopup="dialog"><span className="experience-date">{item.period}</span><span className="experience-title"><strong>{item.organisation}</strong><small>{item.role}</small></span><span className="experience-arrow"><ArrowIcon/></span></button>)}</div><dialog ref={dialog} className="experience-dialog" aria-labelledby="experience-dialog-title" onClose={()=>setSelected(null)} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}>{job&&<div className="experience-dialog-inner"><div className="experience-dialog-top"><span>EXPERIENCE / 0{selected!+1}</span><button type="button" aria-label="Close experience" onClick={()=>dialog.current?.close()} autoFocus>×</button></div><span className="experience-dialog-org">{job.organisation} · {job.period}</span><h2 id="experience-dialog-title">{job.role}</h2><p className="experience-dialog-intro">{job.intro}</p><h3>Responsibilities</h3><div className="experience-dialog-responsibilities">{job.responsibilities.map(([title,copy],i)=><section key={title}><span>0{i+1}</span><div><h4>{title}</h4><p>{copy}</p></div></section>)}</div><button className="experience-dialog-done" onClick={()=>dialog.current?.close()}>Close experience</button></div>}</dialog></>
}
type Props={onOpenContact:(trigger:HTMLButtonElement,reason?:string)=>void};
function ContactAscii(){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{const canvas=ref.current;if(!canvas)return;const ctx=canvas.getContext("2d");if(!ctx)return;let frame=0,last=0,visible=true,w=0,h=0,dpr=1;let dead=false;const mq=matchMedia("(prefers-reduced-motion: reduce)");
 const glyph=" .·:;+=*#%@";function resize(){const r=canvas!.getBoundingClientRect();w=r.width;h=r.height;dpr=Math.min(devicePixelRatio||1,2);canvas!.width=Math.round(w*dpr);canvas!.height=Math.round(h*dpr);draw(0)}
 function draw(t:number){if(!w||!h||!ctx)return;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);const step=w<720?5:7,dy=step*1.22;ctx.font=step*1.13+"px monospace";ctx.textAlign="center";ctx.textBaseline="middle";const scale=Math.min(w*.44,h*.45);const phase=t*.00028;for(let y=0;y<h;y+=dy){for(let x=0;x<w;x+=step){const u=(x-w*.5)/scale,v=(y-h*.48)/scale;let a=u*Math.cos(.35)-v*Math.sin(.35),b=u*Math.sin(.35)+v*Math.cos(.35);const r1=Math.hypot(a+.43,b*1.25),r2=Math.hypot(a-.43,b*1.25);const band=Math.min(Math.abs(r1-.76),Math.abs(r2-.76));const ring=Math.exp(-band*band*45);const wave=.58+.42*Math.sin(9*a-7*b+phase);const grain=((Math.sin(x*12.9898+y*78.233)*43758.5453)%1+1)%1;const strength=Math.min(1,ring*(.42+wave*.55)+grain*.06);if(strength<.11)continue;const g=glyph[Math.min(glyph.length-1,Math.floor(strength*(glyph.length-1)))];ctx.fillStyle="rgba(220,135,166,"+((.17+strength*.69)*(.68+.32*grain))+")";ctx.fillText(g,x,y)}}}
 const tick=(t:number)=>{if(dead)return;if(visible&&t-last>67){draw(t);last=t}frame=requestAnimationFrame(tick)};const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting});io.observe(canvas);const ro=new ResizeObserver(resize);ro.observe(canvas);resize();if(!mq.matches)frame=requestAnimationFrame(tick);const motion=()=>{cancelAnimationFrame(frame);draw(0);if(!mq.matches)frame=requestAnimationFrame(tick)};mq.addEventListener("change",motion);return()=>{dead=true;cancelAnimationFrame(frame);io.disconnect();ro.disconnect();mq.removeEventListener("change",motion)}},[]);
 return <canvas ref={ref} className="contact-ascii-art" aria-hidden="true"/>
}
function ContactClosing({onOpenContact}:Props){return <section className="contact-finale" id="contact"><ContactAscii/><div className="contact-finale-shade" aria-hidden="true"/><div className="contact-finale-inner"><span className="contact-finale-label"><i/> LET’S WORK TOGETHER</span><h2>Have something <em>in mind?</em></h2><p>Let’s talk about a role, a speaking invitation or an idea worth exploring.</p><div className="contact-finale-actions"><div><button onClick={e=>onOpenContact(e.currentTarget,"Job opportunity")}>Have a role in mind? <ArrowIcon/></button><p>Operations, programmes and early-stage teams.</p></div><div><button onClick={e=>onOpenContact(e.currentTarget,"Speaking / media")}>Have a room in mind? <ArrowIcon/></button><p>Talks, panels, workshops and podcasts.</p><a className="speaker-home-link" href="/speaking">Speaking topics & past talks ↗</a></div></div><a className="contact-finale-mail" href="mailto:contact@aishaonola.me">contact@aishaonola.me <ArrowIcon/></a></div></section>}

function DesktopProfessionalStory({onOpenContact}:Props){

 return <div className="professional-story">
  <section className="pro-section pro-intro" id="work">
   <div className="pro-label"><span>01</span><span>THE WORK BEHIND THE WORK</span></div>
   <div className="pro-intro-grid">
    <IntroHeading/>
    <div className="pro-prose"><IntroCopy/></div>
   </div>
   <div className="practice-desktop"><div className="pro-label"><span>✳</span><span>HOW I THINK</span></div><PracticeCards/></div>
  </section>
  <section className="pro-section pro-career" id="experience">
   <div className="pro-label"><span>02</span><span>EXPERIENCE / THE LONG VERSION</span></div>
   <div className="pro-career-heading"><div><h2>Where I’ve done the work.</h2><p>Not just the titles, but what I was responsible for and how I approached it.</p></div><a className="pro-text-link" href="/Aisha_Onola_CV.pdf" target="_blank" rel="noopener">Download my résumé <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12 12 4M4 4h8v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a></div>
   <ExperienceIndex/>
  </section>
  <ContactClosing onOpenContact={onOpenContact}/>
  <footer className="pro-footer pro-footer-quote"><HandwrittenFooterQuote onOpenContact={onOpenContact}/></footer>
 </div>
}


const mobileQuery="(max-width: 719px)";
function subscribeMobile(callback:()=>void){const m=matchMedia(mobileQuery);m.addEventListener("change",callback);return()=>m.removeEventListener("change",callback)}
function useMobile(){return useSyncExternalStore(subscribeMobile,()=>matchMedia(mobileQuery).matches,()=>false)}
function ArrowIcon(){return <svg viewBox="0 0 24 24" width="19" height="19" fill="none" aria-hidden="true"><path d="M6 18 18 6M7 6h11v11" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"/></svg>}
function MobileProfessionalStory({onOpenContact}:Props){
 const rootRef=useRef<HTMLDivElement>(null);
 useEffect(()=>{const root=rootRef.current;if(!root)return;const media=matchMedia("(prefers-reduced-motion: reduce)");root.classList.add("att-can-animate");const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("att-seen");reveal.unobserve(e.target)}}),{threshold:.08});root.querySelectorAll(".att-reveal").forEach(el=>reveal.observe(el));let frame=0;const paint=()=>{frame=0;root.querySelectorAll<HTMLElement>(".att-section").forEach(el=>{const r=el.getBoundingClientRect();const v=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)));el.style.setProperty("--section-progress",media.matches?"1":String(v))})};const queue=()=>{if(!frame)frame=requestAnimationFrame(paint)};window.addEventListener("scroll",queue,{passive:true});window.addEventListener("resize",queue);paint();return()=>{reveal.disconnect();cancelAnimationFrame(frame);window.removeEventListener("scroll",queue);window.removeEventListener("resize",queue)}},[]);
 return <div className="attention-page live-mobile-edition" ref={rootRef}>
 <section id="work" className="att-section att-intro lm-intro">
 <div className="att-section-note att-reveal"><span>01 / THE WORK BEHIND THE WORK</span><span className="att-hand">the work in between.</span></div>
 <div className="att-intro-copy att-reveal"><IntroHeading/><IntroCopy/></div>
 </section>
 <section className="att-section att-operations lm-work"><div className="att-ops-heading att-reveal"><span className="att-eyebrow">HOW I THINK</span><h2>How that shows up <em>at work.</em></h2></div>
 <PracticeCards/>
 </section>
 <section className="att-section lm-experience" id="experience"><div className="att-reveal"><span className="att-eyebrow">02 / EXPERIENCE / THE LONG VERSION</span><h2>Where I’ve<br/><em>done the work.</em></h2><p>Not just the titles, but what I was responsible for and how I approached it.</p><a className="att-text-link" href="/Aisha_Onola_CV.pdf" target="_blank" rel="noopener">Download my résumé <ArrowIcon/></a></div>
 <ExperienceIndex/>
 </section>
 <ContactClosing onOpenContact={onOpenContact}/>
 <footer className="att-footer lm-footer pro-footer-quote"><HandwrittenFooterQuote onOpenContact={onOpenContact}/></footer>
 </div>
}
export function ProfessionalStory(props:Props){const mobile=useMobile();return mobile?<MobileProfessionalStory {...props}/>:<DesktopProfessionalStory {...props}/>}
