import { useEffect, useRef, useState, type RefObject } from "react";
import { usePageMetadata } from "../hooks/usePageMetadata";
import "../styles/ascii-hero.css";
import "../styles/professional-story.css";
import { HomeDock } from "../components/HomeDock";
import { ProfessionalStory } from "../components/ProfessionalStory";

type HomeProps={pageRef:RefObject<HTMLDivElement|null>;onOpenContact:(trigger:HTMLButtonElement,reason?:string)=>void};
const glyphs=" .·:;+=*#%@";
const clamp=(n:number,a=0,b=1)=>Math.max(a,Math.min(b,n));
function AsciiPortrait({paused}:{paused:boolean}){
 const light=false;
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=ref.current;if(!canvas)return;
  const ctx=canvas.getContext("2d");if(!ctx)return;
  const img=new Image();img.src="/aisha-onola.jpeg";
  let raf=0,dead=false,observer:ResizeObserver|undefined,visible=true,last=0,base:HTMLCanvasElement|undefined;
  let points:{x:number;y:number;g:string;v:number}[]=[],w=0,h=0,cellX=5,cellY=7,dpr=1;
  const media=matchMedia("(prefers-reduced-motion: reduce)");
  function setup(){
   if(dead||!img.complete||!img.naturalWidth)return;
   const box=canvas!.getBoundingClientRect();w=box.width;h=box.height;if(w<1||h<1)return;
   dpr=Math.min(2,devicePixelRatio||1);canvas!.width=Math.round(w*dpr);canvas!.height=Math.round(h*dpr);
   cellX=w<600?3.7:4.6;cellY=cellX*1.36;
   const cols=Math.ceil(w/cellX),rows=Math.ceil(h/cellY);
   const sample=document.createElement("canvas");sample.width=cols;sample.height=rows;const s=sample.getContext("2d",{willReadFrequently:true});if(!s)return;
   // Crop the original portrait, keeping the eyes in the upper part of the visual.
   const wide=w>600;const crop=light?{x:0,y:img.naturalHeight*.025,w:img.naturalWidth,h:img.naturalHeight*.93}:{x:img.naturalWidth*(wide?.05:.12),y:img.naturalHeight*.025,w:img.naturalWidth*(wide?.90:.76),h:img.naturalHeight*.75};
   const scale=light?Math.min(w/crop.w,h/crop.h):Math.max(w/crop.w,h/crop.h),sw=crop.w*scale,sh=crop.h*scale;
   const drawX=(w-sw)/2,drawY=(h-sh)*(light?.5:wide?.42:.14);
   s.fillStyle=light?"#f3efe5":"#0a0b0c";s.fillRect(0,0,cols,rows);s.drawImage(img,crop.x,crop.y,crop.w,crop.h,drawX/cellX,drawY/cellY,sw/cellX,sh/cellY);
   const data=s.getImageData(0,0,cols,rows).data;
   base=document.createElement("canvas");base.width=canvas!.width;base.height=canvas!.height;const b=base.getContext("2d");if(!b)return;b.scale(dpr,dpr);b.fillStyle=light?"#f3efe5":"#090b0c";b.fillRect(0,0,w,h);b.font="bold "+cellY*.98+"px monospace";b.textBaseline="middle";b.textAlign="center";
   points=[];
   for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
    const i=(y*cols+x)*4;const lum=(data[i]*.2126+data[i+1]*.7152+data[i+2]*.0722)/255;
    const px=(x+.5)*cellX,py=(y+.5)*cellY,xx=px/w,yy=py/h;
    const edge=clamp((1-Math.abs(xx-.5)*1.6)*1.1),fade=1-clamp((yy-.80)/.20)*.68;
    // Light paper requires a positive halftone: shadows are ink, highlights are paper.
    // Do not invert the already-rendered dark portrait, which produces a photographic negative.
    // Remove the dark studio backdrop only in the light edition so the person,
    // not the rectangular photograph, is the focus. Feather the silhouette.
    const sx=(crop.x+(px-drawX)/scale)/img.naturalWidth;
    const sy=(crop.y+(py-drawY)/scale)/img.naturalHeight;
    // Follow the photographed head, neck and shoulder contours continuously.
    const profile=[[.112,0],[.125,.07],[.145,.125],[.175,.165],[.22,.183],[.31,.186],[.40,.174],[.46,.154],[.505,.115],[.535,.17],[.57,.254],[.61,.33],[.68,.398],[.78,.451],[.90,.49],[1,.50]];
    let radius=0;for(let k=1;k<profile.length;k++){if(sy<=profile[k][0]){const [a,ra]=profile[k-1],[z,rz]=profile[k];const f=clamp((sy-a)/(z-a));radius=ra+(rz-ra)*f;break}}
    if(sy>1)radius=0;
    const subject=clamp((radius-Math.abs(sx-.5))/.043)*clamp((sy-.104)/.03)*clamp((1-sy)/.04);
    const v=light?(.34+.66*Math.pow(clamp((.88-lum)/.77),.76))*subject:Math.pow(clamp((lum-.17)/.62),.53)*edge*fade;
    const hash=((x*73856093 ^ y*19349663)>>>0)%100/100;
    const g=glyphs[Math.min(glyphs.length-1,Math.floor(v*(glyphs.length-1)+hash*.9))];
    if(g===" "||v<.035)continue;
    const value=Math.round(48+v*207);
    const tone=lum<.30?[64,22,48]:lum<.45?[113,35,70]:lum<.60?[149,40,74]:lum<.76?[192,77,104]:[209,118,54];
    b.fillStyle=light?"rgba("+tone.join(",")+","+Math.min(1,subject*.96)+")":"rgb("+value+","+(value+5)+","+(value+6)+")";
    b.fillText(g,px,py);
    if(v>.15)points.push({x:px,y:py,g,v});
   }
   paint(0);
  }
  function paint(t:number){
   if(!base||!ctx)return;ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(base,0,0);
   if(paused||media.matches)return;
   ctx.setTransform(dpr,0,0,dpr,0,0);ctx.font="bold "+cellY*.98+"px monospace";ctx.textBaseline="middle";ctx.textAlign="center";
   const phase=(Math.sin(t/2600)*.5+.5),center=h*(.20+phase*.38);
   for(const p of points){
    const band=Math.abs(p.y-center-Math.sin(p.x/w*5)*11);
    if(band>11||p.v<.25)continue;
    const f=(1-band/11)*p.v;ctx.fillStyle=light?"rgba(139,59,86,"+Math.min(.8,f*1.15)+")":"rgba(218,126,156,"+Math.min(.88,f*1.35)+")";ctx.fillText(p.g,p.x,p.y);
   }
  }
  function tick(t:number){if(dead)return;if(visible&&t-last>48){last=t;paint(t)}raf=requestAnimationFrame(tick)}
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting});io.observe(canvas);
  img.onload=setup;observer=new ResizeObserver(setup);observer.observe(canvas);if(img.complete)setup();if(!paused&&!media.matches)raf=requestAnimationFrame(tick);
  const onMedia=()=>{cancelAnimationFrame(raf);paint(0);if(!paused&&!media.matches)raf=requestAnimationFrame(tick)};media.addEventListener("change",onMedia);
  return()=>{dead=true;cancelAnimationFrame(raf);observer?.disconnect();io.disconnect();media.removeEventListener("change",onMedia);img.onload=null};
 },[paused,light]);
 return <canvas ref={ref} className="ascii-portrait" aria-hidden="true"/>;
}
export function Home({pageRef,onOpenContact}:HomeProps){
 const [paused,setPaused]=useState(false);
 usePageMetadata({title:"Aisha Onola | My side of the internet",description:"Aisha Onola works across early-stage businesses, operations and independent media.",canonical:"https://aishaonola.me/",image:"https://aishaonola.me/aisha-onola.jpeg"});
 return <div className="ascii-home" ref={pageRef}><a className="ascii-skip" href="#ascii-main">Skip to content</a><main id="ascii-main" tabIndex={-1} className="ascii-stage">
 <div className="ascii-art"><AsciiPortrait paused={paused}/></div><div className="ascii-shade" aria-hidden="true"/>
 <header className="ascii-header"><a href="/" className="ascii-wordmark" aria-label="Aisha Onola home">aisha<span>.</span></a><a className="ascii-hello" href="#contact">Say hello <svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M4 4h8v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a></header>
 <div className="ascii-composition"><div className="ascii-kicker"><span className="ascii-live"/> MY SIDE OF THE INTERNET</div><h1><span className="ascii-greeting">Hi, I'm</span><span className="ascii-name">Aisha Onola<span className="ascii-period">.</span></span></h1>
 <div className="ascii-copy"><p>My work revolves around early-stage businesses, particularly the people, processes and decisions that take them from an idea to something that works.</p><p>I'm also building independently in media and exploring the possibilities of the internet.</p></div>
 <div className="ascii-actions"><a href="#contact" className="ascii-primary">Let's talk <svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M4 4h8v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a><a href="/Aisha_Onola_CV.pdf" className="ascii-cv" target="_blank" rel="noopener">View résumé <svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M4 4h8v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a></div></div>
 <footer className="ascii-footer"><div className="ascii-social"><a href="https://www.linkedin.com/in/aishaonola/">LinkedIn</a><a href="https://x.com/aishaonola">X</a><a href="https://instagram.com/aishaonola">Instagram</a></div><button type="button" aria-pressed={paused} onClick={()=>setPaused(x=>!x)}><span className="ascii-motion-indicator" aria-hidden="true"/>{paused?"Resume motion":"Pause motion"}</button></footer>
 </main><ProfessionalStory onOpenContact={onOpenContact}/><HomeDock/></div>;
}

