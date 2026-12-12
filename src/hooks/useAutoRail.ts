import {useEffect,type RefObject} from "react";

/** Reversing, touch-friendly rail. Re-arm on Safari/WebKit page and tab restoration. */
export function useAutoRail(ref:RefObject<HTMLDivElement|null>,enabled=true){
 useEffect(()=>{
  const el=ref.current;if(!el||!enabled)return;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let direction=1,pauseUntil=Date.now()+650,holdUntil=0,timer:number|undefined;
  const pause=()=>{pauseUntil=Date.now()+3200};
  const down=()=>{holdUntil=Date.now()+8000;pause()};
  const move=()=>{if(holdUntil>Date.now())holdUntil=Date.now()+8000};
  const up=()=>{holdUntil=0;pause()};
  const tick=()=>{
   const now=Date.now(),rect=el.getBoundingClientRect(),max=Math.max(0,el.scrollWidth-el.clientWidth);
   if(document.hidden||now<holdUntil||now<pauseUntil||reduced.matches||rect.bottom<=0||rect.top>=window.innerHeight||max<2)return;
   const left=Math.round(el.scrollLeft);
   if(left>=max)direction=-1;
   else if(left<=0)direction=1;
   const next=Math.max(0,Math.min(max,left+direction*2));
   el.scrollTo({left:next,behavior:"instant"});
   if(next>=max||next<=0)pauseUntil=now+450;
  };
  const stop=()=>{if(timer!==undefined)window.clearInterval(timer);timer=undefined};
  const resume=()=>{stop();holdUntil=0;pauseUntil=Date.now()+350;if(!document.hidden){timer=window.setInterval(tick,40)}};
  const visibility=()=>{if(document.hidden){stop();holdUntil=0}else resume()};
  el.addEventListener("pointerdown",down);el.addEventListener("pointermove",move,{passive:true});window.addEventListener("pointerup",up);window.addEventListener("pointercancel",up);el.addEventListener("wheel",pause,{passive:true});el.addEventListener("focusin",pause);el.addEventListener("keydown",pause);el.addEventListener("touchstart",down,{passive:true});el.addEventListener("touchmove",move,{passive:true});el.addEventListener("touchend",up,{passive:true});el.addEventListener("touchcancel",up,{passive:true});
  document.addEventListener("visibilitychange",visibility);window.addEventListener("pageshow",resume);window.addEventListener("pagehide",stop);window.addEventListener("focus",resume);window.addEventListener("blur",up);
  resume();
  return()=>{stop();el.removeEventListener("pointerdown",down);el.removeEventListener("pointermove",move);window.removeEventListener("pointerup",up);window.removeEventListener("pointercancel",up);el.removeEventListener("wheel",pause);el.removeEventListener("focusin",pause);el.removeEventListener("keydown",pause);el.removeEventListener("touchstart",down);el.removeEventListener("touchmove",move);el.removeEventListener("touchend",up);el.removeEventListener("touchcancel",up);document.removeEventListener("visibilitychange",visibility);window.removeEventListener("pageshow",resume);window.removeEventListener("pagehide",stop);window.removeEventListener("focus",resume);window.removeEventListener("blur",up)};
 },[ref,enabled]);
}
