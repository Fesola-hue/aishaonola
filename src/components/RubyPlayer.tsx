import {useEffect,useRef,useState} from "react";
import {createPortal} from "react-dom";
import {ThemeToggle} from "./ThemeToggle";
import "../styles/ruby-player.css";

const tracks=[
 {title:"like JENNIE",id:"JSFG-IE8n_c"},
 {title:"ExtraL (feat. Doechii)",id:"eWAdpUyzCkI"},
 {title:"Mantra",id:"V5bVtAej1hs"}
];
type Player={playVideo:()=>void;pauseVideo:()=>void;loadVideoById:(id:string)=>void;cueVideoById:(id:string)=>void;setVolume:(n:number)=>void;mute:()=>void;unMute:()=>void;isMuted:()=>boolean;getVolume:()=>number;destroy:()=>void;getPlayerState:()=>number};
type YTApi={Player:new(el:HTMLElement,options:Record<string,unknown>)=>Player};
let apiPromise:Promise<YTApi>|undefined;
function getApi(){
 const existing=(window as Window&{YT?:YTApi}).YT;
 if(existing?.Player)return Promise.resolve(existing);
 if(!apiPromise)apiPromise=new Promise((resolve,reject)=>{
  const w=window as Window&{YT?:YTApi;onYouTubeIframeAPIReady?:()=>void};
  const old=w.onYouTubeIframeAPIReady;w.onYouTubeIframeAPIReady=()=>{old?.();if(w.YT)resolve(w.YT)};
  const script=document.createElement("script");script.src="https://www.youtube.com/iframe_api";script.async=true;script.onerror=()=>{apiPromise=undefined;reject(new Error("Video player unavailable"))};document.head.append(script);
 });
 return apiPromise;
}
type RubyIconName="prev"|"next"|"play"|"pause"|"mute"|"sound"|"back"|"gem"|"external";
function RubyIcon({name}:{name:RubyIconName}){
 return <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
 {name==="prev"?<><path d="M6 5v14M18 5 8 12l10 7Z" fill="currentColor" strokeWidth="1.2"/></>:name==="next"?<><path d="M18 5v14M6 5l10 7-10 7Z" fill="currentColor" strokeWidth="1.2"/></>:name==="play"?<path d="m8 5 12 7-12 7Z" fill="currentColor"/>:name==="pause"?<><path d="M8 5v14M16 5v14" strokeWidth="3"/></>:name==="back"?<path d="M19 12H5m6-6-6 6 6 6"/>:name==="gem"?<><path d="m6 4-4 6 10 12 10-12-4-6ZM2 10h20M6 4l6 18 6-18M6 4l6 6 6-6"/></>:name==="external"?<path d="M8 16 17 7M9 7h8v8"/>:<><path d="M3 9h4l5-4v14l-5-4H3Z"/>{name==="mute"?<path d="m16 9 5 6m0-6-5 6"/>:<path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>}</>}
 </svg>
}
export function RubyPlayer({onClose}:{onClose:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null),host=useRef<HTMLDivElement>(null),player=useRef<Player|null>(null),indexRef=useRef(0);
 const device=useRef<HTMLElement>(null);
 const isIOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
 const [rubyMode,setRubyMode]=useState<"light"|"dark">("light");
 const [muted,setMuted]=useState(false);
 const [index,setIndex]=useState(0),[playing,setPlaying]=useState(false),[ready,setReady]=useState(false),[volume,setVolume]=useState(65),[status,setStatus]=useState("Loading the record player…");
 useEffect(()=>{
  const el=dialog.current;const previous=document.body.style.overflow;document.body.style.overflow="hidden";el?.showModal();let disposed=false;
  const mount=document.createElement("div");host.current?.appendChild(mount);
  const timeout=window.setTimeout(()=>{if(!disposed)setStatus("Player taking longer than expected. You can listen on YouTube below.")},12000);
  getApi().then(api=>{if(disposed)return;player.current=new api.Player(mount,{height:"100%",width:"100%",videoId:tracks[0].id,playerVars:{playsinline:1,controls:1,rel:0,origin:location.origin},events:{
   onReady:(e:{target:Player})=>{clearTimeout(timeout);if(disposed)return;if(!isIOS)e.target.setVolume(65);setReady(true);setStatus("Ready when you are. Press play!")},
   onStateChange:(e:{data:number})=>{if(disposed)return;setPlaying(e.data===1);if(e.data===1)setStatus("Now playing");if(e.data===2)setStatus("Paused");if(e.data===0){const next=(indexRef.current+1)%tracks.length;indexRef.current=next;setIndex(next);player.current?.loadVideoById(tracks[next].id)}},
   onError:()=>{setPlaying(false);setStatus("This track may not be available to embed here. Open it on YouTube below.")},
   onAutoplayBlocked:()=>setStatus("Press play to start listening.")
  }});}).catch(()=>{setStatus("Player unavailable. Open the track on YouTube below.")});
  return()=>{disposed=true;clearTimeout(timeout);player.current?.destroy();player.current=null;mount.remove();document.body.style.overflow=previous};
 },[]);
 function select(i:number,show=false){const next=(i+tracks.length)%tracks.length;indexRef.current=next;setIndex(next);setPlaying(false);if(ready){player.current?.loadVideoById(tracks[next].id);setStatus("Loading track…")}if(show)requestAnimationFrame(()=>device.current?.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}))}
 function toggleMute(){if(!player.current)return;const next=!muted;if(next)player.current.mute();else{player.current.unMute();if(!isIOS&&volume===0){setVolume(65);player.current.setVolume(65)}}setMuted(next)}
 function changeVolume(n:number){if(!player.current)return;setVolume(n);player.current.setVolume(n);if(n===0){player.current.mute();setMuted(true)}else{player.current.unMute();setMuted(false)}}

 return createPortal(<dialog ref={dialog} className="ruby-screen" data-mode={rubyMode} onCancel={e=>{e.preventDefault();onClose()}} aria-label="Aisha’s Ruby pocket player">
  <div className="ruby-inner"><header className="ruby-header"><button type="button" onClick={onClose}><RubyIcon name="back"/> Back to About</button><span>NOW PLAYING</span><ThemeToggle mode={rubyMode} onToggle={()=>setRubyMode(mode=>mode==="dark"?"light":"dark")}/></header>
  <div className="ruby-story"><span>THE RECORD THAT STARTED IT ALL</span><h1>Before there was Ruby…</h1><p>I stumbled upon <em>SOLO</em> six years ago, and something about that song felt really comforting to young me. I listened every day, convinced the artist had stopped singing. I hoped she’d somehow know that a little girl somewhere was still listening, and maybe she’d sing again.</p><p>Imagine my surprise when I found out she was in BLACKPINK and was, in fact, still very much singing! Jennie ended up introducing me to K-pop, and eventually K-dramas too.</p><span className="ruby-signature">so yes, it's always been Jennie ♡</span></div>
  <section className="ruby-pocket" ref={device} aria-label="Vintage portable video player">
   <div className="ruby-pocket-top"><span>ruby<span className="ruby-pocket-dot">.</span></span><span className="ruby-pocket-led"><i className={playing?"active":""}/> DIGITAL MEDIA</span></div>
   <div className="ruby-pocket-bezel"><div className="ruby-video" ref={host}/><div className="ruby-lcd"><div><small>0{index+1} / 0{tracks.length} · JENNIE</small><strong>{tracks[index].title}</strong></div><span role="status">{status}</span></div></div>
   <div className="ruby-pocket-controls">
    <button type="button" disabled={!ready} onClick={()=>select(index-1)} aria-label="Previous song"><RubyIcon name="prev"/><small>PREV</small></button>
    <button type="button" className="ruby-pocket-play" disabled={!ready} onClick={()=>playing?player.current?.pauseVideo():player.current?.playVideo()} aria-label={playing?"Pause":"Play"}><RubyIcon name={playing?"pause":"play"}/><small>{playing?"PAUSE":"PLAY"}</small></button>
    <button type="button" disabled={!ready} onClick={()=>select(index+1)} aria-label="Next song"><RubyIcon name="next"/><small>NEXT</small></button>
    <button type="button" disabled={!ready} onClick={toggleMute} aria-label={muted?"Unmute":"Mute"} aria-pressed={muted}><RubyIcon name={muted?"mute":"sound"}/><small>{muted?"UNMUTE":"MUTE"}</small></button>
   </div>
   <div className="ruby-pocket-bottom"><span className="ruby-jack"><i/> <span>PHONES</span></span>{isIOS?<small>Use your phone’s volume buttons</small>:<label>VOL <input disabled={!ready} aria-label="Volume" type="range" min="0" max="100" value={volume} onChange={e=>changeVolume(Number(e.target.value))}/></label>}<span className="ruby-pocket-grille" aria-hidden="true"/></div>
  </section>
  <section className="ruby-playlist" aria-label="Choose a song"><div className="ruby-playlist-heading"><span>MY LITTLE PLAYLIST</span><span>03 TRACKS</span></div>{tracks.map((t,i)=><button key={t.id} type="button" aria-pressed={i===index} disabled={!ready} onClick={()=>select(i,true)}><span className="ruby-track-number">0{i+1}</span><span>{t.title}</span><span className="ruby-track-icon">{i===index&&playing?<span className="ruby-equalizer"><i/><i/><i/></span>:<RubyIcon name="play"/>}</span></button>)}<a className="ruby-source" href={"https://www.youtube.com/watch?v="+tracks[index].id} target="_blank" rel="noopener noreferrer">Watch on YouTube <RubyIcon name="external"/></a>
  </section><p className="ruby-footnote">Three songs I keep coming back to. Official YouTube playback.</p></div>
 </dialog>,document.body);
}
