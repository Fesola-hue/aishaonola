import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import "../styles/handwritten-intro.css";

// Original monoline lettering. Each path follows the movement of a pen.
// Separate printed letters: no joining strokes or cursive loops.
const glyphs: Record<string, [number, string[]]> = {
 S:[25,["M23 6 C17 1 4 2 4 10 C4 15 21 17 21 23 C21 31 8 33 2 27"]],
 G:[29,["M24 5 C13 -1 3 7 3 18 C3 29 15 33 24 26 L24 18 L15 18"]],
 A:[27,["M2 30 L12 2 Q13 0 14 3 L25 30","M7 21 L21 21"]],
 a:[22,["M16 14 C9 9 3 16 3 23 C3 31 13 32 17 24","M17 12 L17 29"]],
 b:[22,["M4 2 L4 29","M4 17 C11 8 20 12 20 21 C20 30 12 33 4 26"]],
 d:[22,["M17 15 C9 8 3 15 3 23 C3 32 12 32 17 25","M17 2 L17 30"]],
 e:[20,["M3 21 L17 20 Q17 12 10 12 C1 12 0 28 9 30 Q14 32 18 27"]],
 f:[16,["M12 5 C8 2 5 5 5 12 L5 30","M2 14 L12 14"]],
 g:[22,["M17 14 C10 9 3 15 3 23 C3 31 12 32 17 25","M17 12 L17 34 Q17 43 8 43 L3 39"]],
 h:[22,["M4 2 L4 30","M4 19 Q12 8 17 14 Q19 17 18 30"]],
 i:[11,["M5 13 L5 29","M5 5 L5.2 5.2"]],
 k:[22,["M4 2 L4 30","M18 13 L5 22","M11 19 L19 30"]],
 l:[11,["M5 2 L5 30"]],
 m:[31,["M4 13 L4 30","M4 18 Q10 9 14 14 Q16 17 15 30","M15 18 Q22 9 26 14 Q28 17 27 30"]],
 n:[22,["M4 13 L4 30","M4 19 Q12 8 17 14 Q19 17 18 30"]],
 o:[21,["M11 12 C0 11 0 29 10 30 C22 31 23 12 11 12"]],
 r:[18,["M4 13 L4 30","M4 19 Q9 11 16 13"]],
 s:[19,["M16 14 Q4 8 3 17 Q3 21 11 22 Q18 24 15 29 Q10 33 3 28"]],
 t:[15,["M7 5 L7 25 Q7 31 13 28","M2 14 L13 14"]],
 u:[22,["M4 13 L4 23 Q4 34 17 26","M17 13 L17 30"]],
 v:[22,["M3 13 L11 30 L19 13"]],
 w:[29,["M3 13 L8 30 L14 18 L20 30 L26 13"]],
 y:[22,["M3 13 L11 29","M19 13 L7 42"]],
 "'":[9,["M5 4 L3 11"]],
 ".":[9,["M4 29 L4.2 29.2"]],
 " ":[13,[]],
};
type Mark={d:string; x:number; y:number; delay:number; duration:number; tilt:number};
function lettering(text:string,y:number,delay:number,pace:number){
 let x=0;
 const marks:Mark[]=[];
 for(const [index,char] of [...text].entries()){
  const [advance,paths]=glyphs[char]??glyphs[" "];
  const weight=char===" "?0.28:1;
  paths.forEach((d,j)=>marks.push({d,x,y:y+Math.sin(index*1.6)*.65,delay:delay+pace*j/paths.length,duration:pace/paths.length*.92,tilt:Math.sin(index*2.3)*2.4}));
  delay+=pace*weight;x+=advance;
 }
 return {marks,width:x,delay};
}
const first=lettering("Good things rarely",6,320,142);
const second=lettering("build themselves.",59,first.delay+190,142);
const signature=lettering("Aisha.",4,second.delay+250,108);
const footerDesktopFirst=lettering("Some of my best work might be something",4,450,85);
const footerDesktopSecond=lettering("we haven't made yet.",57,footerDesktopFirst.delay+280,85);
const footerMobileFirst=lettering("Some of my best work",4,450,85);
const footerMobileSecond=lettering("might be something",57,footerMobileFirst.delay+240,85);
const footerMobileThird=lettering("we haven't made yet.",110,footerMobileSecond.delay+240,85);
const END=signature.delay+580;
function WrittenLine({line,width,className}:{line:ReturnType<typeof lettering>;width:number;className?:string}){
 const shift=(width-line.width)/2;
 return <g className={className} transform={`translate(${shift} 0)`}>{line.marks.map((mark,i)=><path key={i} d={mark.d} transform={`translate(${mark.x} ${mark.y}) rotate(${mark.tilt} 0 30)`} pathLength="1" style={{"--ink-delay":mark.delay+"ms","--ink-duration":mark.duration+"ms"} as CSSProperties}/>)}</g>;
}
function MoonDoodle({className}:{className:string}){return <svg className={className} viewBox="0 0 58 58" aria-hidden="true"><path pathLength="1" style={{"--ink-delay":"80ms","--ink-duration":"650ms"} as CSSProperties} d="M33 5 C15 4 5 18 7 32 C10 48 30 56 44 44 C29 46 17 33 19 20 C20 13 24 7 33 5Z"/><path pathLength="1" style={{"--ink-delay":"720ms","--ink-duration":"450ms"} as CSSProperties} d="M44 6 L46 14 L54 16 L46 18 L44 26 L42 18 L34 16 L42 14Z"/></svg>}
function StarsDoodle({className}:{className:string}){return <svg className={className} viewBox="0 0 70 70" aria-hidden="true"><path pathLength="1" style={{"--ink-delay":"3100ms","--ink-duration":"550ms"} as CSSProperties} d="M28 4 L30 20 L46 24 L31 29 L27 45 L23 29 L8 25 L23 20Z"/><path pathLength="1" style={{"--ink-delay":"3630ms","--ink-duration":"360ms"} as CSSProperties} d="M53 39 L55 48 L64 51 L55 53 L53 63 L50 53 L41 51 L50 48Z"/><path pathLength="1" style={{"--ink-delay":"4010ms","--ink-duration":"280ms"} as CSSProperties} d="M12 52 L11 61 M7 56 L16 57"/></svg>}
export function HandwrittenFooterQuote({onOpenContact}:{onOpenContact:(trigger:HTMLButtonElement,reason?:string)=>void}){
 const quote=useRef<HTMLDivElement>(null);
 const [writing,setWriting]=useState(false);
 useEffect(()=>{
  const element=quote.current;
  if(!element)return;
  if(!("IntersectionObserver" in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches){setWriting(true);return}
  const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){setWriting(true);observer.disconnect()}},{threshold:.2});
  observer.observe(element);
  return()=>observer.disconnect();
 },[]);
 return <div ref={quote} className={"pro-footer-quote-art"+(writing?" is-writing":"")}><div className="pro-footer-quote-doodles" aria-hidden="true"><MoonDoodle className="pro-footer-quote-moon"/><StarsDoodle className="pro-footer-quote-stars"/></div><svg className="pro-footer-quote-message pro-footer-quote-desktop" viewBox="0 0 800 112" role="img" aria-label="Some of my best work might be something we haven't made yet."><WrittenLine line={footerDesktopFirst} width={800}/><WrittenLine line={footerDesktopSecond} width={800} className="pro-footer-quote-emphasis"/></svg><svg className="pro-footer-quote-message pro-footer-quote-mobile" viewBox="0 0 430 160" role="img" aria-label="Some of my best work might be something we haven't made yet."><WrittenLine line={footerMobileFirst} width={430}/><WrittenLine line={footerMobileSecond} width={430}/><WrittenLine line={footerMobileThird} width={430} className="pro-footer-quote-emphasis"/></svg><button className="pro-footer-quote-script" type="button" onClick={event=>onOpenContact(event.currentTarget,"Something else")}>so, what should we make?</button></div>;
}
export function shouldShowIntro(){
 if(typeof window==="undefined"||window.location.pathname!=="/"||window.location.hash||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return false;
 try{return sessionStorage.getItem("aisha-intro-seen-v3")!=="yes"}catch{return true}
}
export function HandwrittenIntro({onDone}:{onDone:()=>void}){
 const [leaving,setLeaving]=useState(false);
 const done=useRef(onDone);done.current=onDone;
 const skip=useRef<HTMLButtonElement>(null);
 function finish(){setLeaving(true)}
 useLayoutEffect(()=>{
  const old=document.body.style.overflow;document.body.style.overflow="hidden";
  skip.current?.focus({preventScroll:true});
  return ()=>{document.body.style.overflow=old};
 },[]);
 useEffect(()=>{
  const timer=window.setTimeout(()=>setLeaving(true),END);
  const key=(e:KeyboardEvent)=>{if(e.key==="Escape")setLeaving(true)};
  window.addEventListener("keydown",key);
  return ()=>{clearTimeout(timer);window.removeEventListener("keydown",key)};
 },[]);
 useEffect(()=>{
  if(!leaving)return;
  try{sessionStorage.setItem("aisha-intro-seen-v3","yes")}catch{}
  const timer=window.setTimeout(()=>done.current(),420);
  return ()=>clearTimeout(timer)
 },[leaving]);
 return <div className={"handwritten-intro"+(leaving?" is-leaving":"")} role="dialog" aria-modal="true" aria-label="Good things rarely build themselves. Aisha." onClick={finish}>
   <div className="handwritten-intro-content">
    <MoonDoodle className="intro-doodle intro-moon"/>
    <StarsDoodle className="intro-doodle intro-stars"/>
    <svg className="handwritten-message" viewBox="-5 -5 350 110" aria-hidden="true">
     <WrittenLine line={first} width={340}/><WrittenLine line={second} width={340}/>
    </svg>
    <svg className="handwritten-signature" viewBox="-5 -5 130 50" aria-hidden="true">
     <WrittenLine line={signature} width={120}/>
    </svg>
   </div>
   <button className="handwritten-skip" ref={skip} onClick={finish} type="button">Skip intro <span aria-hidden="true">↗︎</span></button>
 </div>
}
