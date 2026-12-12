import {createContext,useContext,useLayoutEffect,useState,type ReactNode} from "react";
import {useLocation} from "react-router-dom";
type Mode="light"|"dark";
type ThemeToggleProps={mode?:Mode;onToggle?:()=>void};
type Preferences=Record<string,Mode>;
const KEY="aisha-page-themes-v2";
const ThemeContext=createContext<{mode:Mode;toggle:()=>void}>({mode:"light",toggle:()=>{}});
function readPreferences():Preferences{
 try{const raw=JSON.parse(localStorage.getItem(KEY)||"{}");return Object.fromEntries(Object.entries(raw).filter(([,v])=>v==="light"||v==="dark")) as Preferences}catch{return {}}
}
export function ThemeProvider({children}:{children:ReactNode}){
 const {pathname}=useLocation();
 const [preferences,setPreferences]=useState<Preferences>(readPreferences);
 const defaultMode:Mode=pathname==="/"||pathname==="/calendar"?"dark":"light";
 const selected=pathname==="/"?undefined:preferences[pathname];
 const mode=selected??defaultMode;
 useLayoutEffect(()=>{
  // The original home composition is deliberately mixed: black hero, cream editorial body.
  document.documentElement.dataset.mode=pathname==="/"?"original":mode;
  document.documentElement.dataset.heroMode=mode;
  document.documentElement.style.colorScheme=pathname==="/"?"light":mode;
  try{localStorage.setItem(KEY,JSON.stringify(preferences))}catch{}
 },[pathname,mode,selected,preferences]);
 return <ThemeContext.Provider value={{mode,toggle:()=>setPreferences(p=>({...p,[pathname]:mode==="dark"?"light":"dark"}))}}>{children}</ThemeContext.Provider>
}
export function usePageTheme(){return useContext(ThemeContext).mode}
export function ThemeToggle({mode:localMode,onToggle}:ThemeToggleProps={}){
 const pageTheme=useContext(ThemeContext);
 const mode=localMode??pageTheme.mode;
 const toggle=onToggle??pageTheme.toggle;
 return <button className="theme-toggle" type="button" onClick={toggle} aria-label={mode==="dark"?"Switch to light mode":"Switch to dark mode"} title={mode==="dark"?"Light mode":"Dark mode"}>
 <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{mode==="dark"?<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/></>:<path d="M20.8 15.2A9 9 0 0 1 8.8 3.2a9 9 0 1 0 12 12Z"/>}</svg>
 </button>;
}
