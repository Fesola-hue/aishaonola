import {RubyPlayer} from "../components/RubyPlayer";
import {useAutoRail} from "../hooks/useAutoRail";
import {createPortal} from "react-dom";
import {ThemeToggle} from "../components/ThemeToggle";
import {useEffect,useLayoutEffect,useRef,useState,type PointerEvent as ReactPointerEvent,type RefObject} from "react";
import {useSearchParams} from "react-router-dom";
import {HomeDock} from "../components/HomeDock";
import {usePageMetadata} from "../hooks/usePageMetadata";
import {projects} from "../data/ventures";
import {articles} from "../data/reading";
import "../styles/side-editorial.css";
import "../styles/about-camera.css";
function SmallArrow(){return <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true"><path d="M4 12 12 4M4 4h8v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
function CoverMark({index}:{index:number}){return <svg viewBox="0 0 50 50" width="42" height="42" fill="none" aria-hidden="true">{index===0?<path d="M25 4v42M4 25h42M10 10l30 30M40 10 10 40" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>:index===1?<><circle cx="25" cy="25" r="18" stroke="currentColor" strokeWidth="2"/><path d="M25 7a18 18 0 0 0 0 36Z" fill="currentColor"/></>:index===2?<path d="M25 4 46 25 25 46 4 25Z" stroke="currentColor" strokeWidth="2.5"/>:index===3?<><rect x="7" y="7" width="36" height="36" stroke="currentColor" strokeWidth="2"/>{[13,20,27,34].map(x=><path key={x} d={"M"+x+" 9v32"} stroke="currentColor" strokeWidth="2"/>)}</>:index===4?<path d="M9 41 41 9M9 9h32v32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>:<><circle cx="25" cy="25" r="20" stroke="currentColor" strokeWidth="2"/><circle cx="25" cy="25" r="11" stroke="currentColor" strokeWidth="2"/><circle cx="25" cy="25" r="3" fill="currentColor"/></>}</svg>}
type ReadingArticle=(typeof articles)[number];
type Source={publication:string;title:string;url:string;date?:string};
const politicalCitations:Record<string,Record<number,number[]>>={
 "003":{0:[0,2],3:[1,2],4:[0],5:[3,4],7:[2],8:[5]},
 "002":{1:[0],2:[0],3:[2],4:[2,4],5:[3],6:[1]},
 "005":{0:[0],1:[0],2:[0],3:[0,4,5],4:[1],6:[3],7:[2],10:[0]}
};
function sourceDomain(url:string){try{return new URL(url).hostname.replace(/^www\./,"")}catch{return url}}
function OffScriptReading({article,onRecommend}:{article:ReadingArticle;onRecommend:(id:string)=>void}){
 const sources=("sources" in article&&article.sources?article.sources:[]) as Source[];
 const related=articles.filter(a=>a.category==="Political writings"&&a.id!==article.id);
 return <div className="offscript-article-content">{article.body.split(/\n\s*\n/).map((p,i)=><p key={i}>{p}{(politicalCitations[article.id]?.[i]??[]).map(n=>sources[n]&&<a className="offscript-citation" key={n} href={sources[n].url} target="_blank" rel="noopener" title={sources[n].publication+": "+sources[n].title}><span>{n+1}</span>{sourceDomain(sources[n].url)}</a>)}</p>)}
 <section className="offscript-research"><details className="offscript-source-tray"><summary><span className="source-bubbles" aria-hidden="true">{sources.slice(0,3).map((s,i)=><i key={i} style={{background:["#37736a","#6981ae","#b88b43"][i]}}>{s.publication.replace(/^U\.S\. /,"").charAt(0)}</i>)}</span><span>{sources.length} sources</span><svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg></summary><ol>{sources.map((source,i)=><li key={source.url}><a href={source.url} target="_blank" rel="noopener"><span className="source-number">{i+1}</span><span><strong>{source.publication}</strong><span>{source.title}</span><small>{source.date?source.date+" · ":""}{sourceDomain(source.url)}</small></span><SmallArrow/></a></li>)}</ol></details><div className="offscript-keep-going"><h3>KEEP GOING</h3><div>{related.map(item=><button type="button" key={item.id} onClick={()=>onRecommend(item.id)}>{item.title}<SmallArrow/></button>)}</div></div></section></div>
}
function StoryInline({text}:{text:string}){
 return <>{text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\(https?:\/\/[^)]+\))/g).map((part,i)=>{
  if(part.startsWith("**")&&part.endsWith("**"))return <strong key={i}>{part.slice(2,-2)}</strong>;
  if(part.startsWith("*")&&part.endsWith("*"))return <em key={i}>{part.slice(1,-1)}</em>;
  const link=part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
  return link?<a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">{link[1]}</a>:part;
 })}</>
}
function PersonalReading({body}:{body:string}){
 return <>{body.split(/\n\s*\n/).map((p,i)=>{
  if(/^#{2,3} /.test(p))return <h3 className="personal-reading-heading" key={i}><StoryInline text={p.replace(/^#{2,3} /,"")}/></h3>;
  const img=p.match(/^!\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
  if(img)return <figure className="story-moodboard" key={i}><a href={img[2]} target="_blank" rel="noopener noreferrer"><img src={img[2]} alt={img[1]} loading="lazy" onError={e=>{e.currentTarget.hidden=true}}/></a><figcaption><a href={img[2]} target="_blank" rel="noopener noreferrer">View the mood board ↗︎</a></figcaption></figure>;
  return <p key={i}><StoryInline text={p}/></p>
 })}</>
}
function VenturesArchive(){
 return <div className="venture-archive"><div className="venture-intro"><p>My independent ventures are also where I get to test what I know about building and operating things.</p><span>INDEPENDENT WORK<br/>01 — 02</span></div>

 {projects.map((project,i)=><article className={"venture-feature venture-"+i} id={"venture-"+i} key={project.name}>
  <div className="venture-art"><img src={i===0?"/assets/editorial/offscript-logo.png":"/assets/editorial/fesola-logo.jpeg"} alt={project.name}/><span className="venture-art-tab">0{i+1} / 02</span></div>
  <div className="venture-info"><div className="venture-kicker"><span>{project.role}</span><span>0{i+1}</span></div><h2>{project.name}<span>.</span></h2><p className="venture-question">{project.question}</p>
  <div className="venture-notes">{project.stages.map(([title,copy],j)=><details key={title} name={"venture-notes-"+i} open={j===0}><summary><span className="venture-note-number">0{j+1}</span><span>{title}</span><span className="venture-toggle" aria-hidden="true">+</span></summary><p>{copy}</p></details>)}</div>
  <a className="venture-link" href={project.href} target="_blank" rel="noopener noreferrer">Visit {project.name}<SmallArrow/></a></div>
 </article>)}
 </div>
}
const aboutPhotos=[
 {name:"portrait",alt:"Aisha in a red top",caption:"01 / Me"},
 {name:"sunset",alt:"Aisha looking out over the water at sunset",caption:"02 / A quiet moment"},
 {name:"venture-stack",alt:"A panel at Venture Stack",caption:"03 / Venture Stack"},
 {name:"friends",alt:"A mirror photo with friends",caption:"04 / With friends"},
 {name:"event",alt:"An audience listening to a talk",caption:"05 / In the room"},
 {name:"panel",alt:"An evening panel discussion",caption:"06 / Conversations"}
];
const aboutInterests=[{"name": "K-dramas", "example": "Royal Nemesis", "image": "https://dnm.nflximg.net/api/v6/Fd6HRR9aR42h7t8wvzeXtFryWKk/AAAAQWgCXbTmOftvrpqYUoO7OJ5czGoND69qKBeien6ullKwogrjHxVcRMg8tmpNrEy_Mv5wLRGEbUu54fmVAolIVc7kqLs2lq229JZvjXS8xA64eJ4dyGRoy2gQ-TI5NmuoYXMrmqu2EKJ8fwm6CWLeHmCSLjlJj26P89GstcHg2pIASFtFe-p2rQUudTBgdQlrslQxMyAKMUOdCb4PX68PQI6ZlRC1WDC0peFsz6UKxKseUt0istWi.jpg?r=e12", "source": "https://www.netflix.com/tudum/articles/my-royal-nemesis-release-date-news", "color": "#e9cbbb", "symbol": "✳"}, {"name": "K-dramas", "example": "Can This Love Be Translated?", "image": "https://static.promediateknologi.id/crop/0x0%3A0x0/x/photo/p2/13/2026/01/05/SnapInstato_610677080_18375351685082607_1892763892727972548_n-2828042150.jpg", "source": "https://www.metrojambi.com/film/137058469/sinopsis-dan-jumlah-episode-can-this-love-be-translated-drakor-terbaru-kim-seon-ho", "color": "#e9cbbb", "symbol": "✳"}, {"name": "K-dramas", "example": "Dynamite Kiss", "image": "https://images.ctfassets.net/4cd45et68cgf/1Wm9O43BHRrzKT0RmFwAWb/270bf0300009ccafbb58e1e7476e327b/en_US_DMK_Main_KA_Vertical_27x40_RGB_PRE.jpg", "source": "https://about.netflix.com/news/dynamite-kiss-main-trailer", "color": "#e9cbbb", "symbol": "✳"}, {"name": "K-dramas", "example": "Perfect Crown", "image": "https://s.yimg.com/ny/api/res/1.2/MKj2xyErNgNoCzXtC6uhjg--/YXBwaWQ9aGlnaGxhbmRlcjt3PTk2MDtoPTEzNjk7Y2Y9d2VicA--/https%3A/media.zenfs.com/en/the_independent_577/a5a13b0dd4ebe1e9201996b525dc67de", "source": "https://nz.news.yahoo.com/korean-drama-perfect-crown-faces-130105046.html", "color": "#e9cbbb", "symbol": "✳"}, {"name": "K-dramas", "example": "Our Universe", "image": "https://cdn2.tuoitre.vn/471584752817336320/2026/2/10/z75203158524532d83a4742ca433f652ed826ede0a08f4-1770714336299721007993.jpg", "source": "https://muctim.tuoitre.vn/4-phim-han-ngot-ngao-len-song-mua-valentine-101260210162129435.htm", "color": "#e9cbbb", "symbol": "✳"}, {"name": "K-pop", "example": "Jennie · Ruby", "image": "https://pbs.twimg.com/media/G-MNlhLWMAAWovC.jpg", "source": "https://open.spotify.com/search/Jennie%20Ruby", "color": "#a43245", "symbol": "♪"}, {"name": "Bollywood", "example": "Jab We Met", "image": "https://sunsetcinemaclub.in/img/admin/events/posters/fmLbIjmGkE_jab%20we%20met.jpg", "source": "https://sunsetcinemaclub.in/bangalore/events/1996/scc-open-air-cinema-jab-we-met", "color": "#e3c56c", "symbol": "✦"}, {"name": "BL / Yaoi", "example": "Sasaki and Miyano", "image": "https://www.hachette.com.au/content/books/9781975320331.jpg", "source": "https://www.hachette.com.au/shou-harusono-dayeun-kim-leighann-harvey/sasaki-and-miyano-vol-1", "color": "#a9a9ca", "symbol": "◇"}];
const cameraPhotos=[aboutPhotos[0],aboutPhotos[2],aboutPhotos[1],aboutPhotos[4],aboutPhotos[3],aboutPhotos[5]];
function Digicam(){return <span className="digicam" aria-hidden="true">
 <span className="digicam-top"><i/><i/></span><span className="digicam-shell"><span className="digicam-mark">aisha<span>®</span></span><span className="digicam-flash"><i/><i/><i/></span><span className="digicam-sensor"/><span className="digicam-grip"/><span className="digicam-lens"><span><i/><b/></span></span><span className="digicam-model">DIGITAL / 06</span><span className="digicam-light"/></span>
 </span>}
function CameraPrint({photo,index,active=2,style}:{photo:typeof aboutPhotos[number];index:number;active?:number;style?:React.CSSProperties}){const distance=index-active;return <figure className={"camera-print camera-print-"+index+(distance===0?" is-current":"")} style={{"--photo-tilt":Math.max(-14,Math.min(14,distance*6))+"deg","--photo-rise":Math.min(28,Math.abs(distance)*10)+"px","--photo-depth":6-Math.min(5,Math.abs(distance)),...style} as React.CSSProperties}><div className="camera-print-image"><img src={"/assets/about/"+photo.name+".webp"} alt={photo.alt}/></div></figure>}
function CameraGallery({onComplete}:{onComplete:()=>void}){
 const rail=useRef<HTMLDivElement>(null);
 const [phase,setPhase]=useState<"camera"|"flight"|"exit"|"done">("camera"),[active,setActive]=useState(2);
 useAutoRail(rail,phase==="done");
 const [targets,setTargets]=useState<{x:number;y:number;w:number;h:number}[]>([]);
 const done=useRef(onComplete);done.current=onComplete;
 const skip=useRef<()=>void>(()=>{});
 useLayoutEffect(()=>{
  const r=rail.current;if(!r)return;
  r.scrollLeft=0;
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){setPhase("done");done.current();return;}
  const previous=document.body.style.overflow;document.body.style.overflow="hidden";
  const start=window.setTimeout(()=>{
   r.scrollLeft=0;
   setTargets(Array.from(r.children).map(child=>{const el=child as HTMLElement;const rect=el.getBoundingClientRect();return {x:rect.left+rect.width/2,y:rect.top+rect.height/2,w:el.offsetWidth,h:el.offsetHeight}}));
   setPhase("flight");
  },550);
  const leave=window.setTimeout(()=>setPhase("exit"),2050);
  const finish=window.setTimeout(()=>{setPhase("done");done.current();document.body.style.overflow=previous},2490);
  const cleanup=()=>{clearTimeout(start);clearTimeout(leave);clearTimeout(finish);document.body.style.overflow=previous};
  skip.current=cleanup;return cleanup;
 },[]);
 function finishEarly(){skip.current();setPhase("done");done.current()}
 function onScroll(){const r=rail.current;if(!r)return;const center=r.getBoundingClientRect().left+r.clientWidth/2;let best=0,d=Infinity;Array.from(r.children).forEach((child,i)=>{const rect=child.getBoundingClientRect();const delta=Math.abs(rect.left+rect.width/2-center);if(delta<d){best=i;d=delta}});setActive(best)}
 return <section className={"camera-gallery camera-"+phase} aria-label="Aisha's camera roll">
 <div className="camera-scene"><div className="camera-photo-rail" ref={rail} onScroll={onScroll} tabIndex={phase==="done"?0:-1} aria-label="Swipe through my camera roll">{cameraPhotos.map((photo,i)=><CameraPrint key={photo.name} photo={photo} index={i} active={active}/>)}</div></div>

 {phase!=="done"&&createPortal(<div className={"camera-opening opening-"+phase} role="presentation" onClick={finishEarly}><Digicam/>{targets.map((t,i)=><CameraPrint key={cameraPhotos[i].name} photo={cameraPhotos[i]} index={i} active={active} style={{"--flight-x":t.x+"px","--flight-y":t.y+"px","--flight-w":t.w+"px","--flight-h":t.h+"px","--photo-index":i} as React.CSSProperties}/>)}<button className="camera-skip" type="button" onClick={finishEarly}>Skip opening</button></div>,document.body)}
 </section>
}
function AboutArchive(){
 const [film,setFilm]=useState(2);
 const [cameraDone,setCameraDone]=useState(false);
 const dramaRail=useRef<HTMLDivElement>(null);
 const dragStart=useRef<{x:number;scrollLeft:number}|null>(null);
 const dragged=useRef(false);
 const [rubyOpen,setRubyOpen]=useState(false);
 const watch=aboutInterests.filter(item=>(item.name==="K-dramas"||item.name==="Bollywood")&&item.example!=="Jab We Met");
 const music=aboutInterests.find(item=>item.name==="K-pop")!;const reading=[
 {title:"Sasaki and Miyano",country:"Japan · Manga",author:"Shou Harusono",image:aboutInterests.find(item=>item.example==="Sasaki and Miyano")!.image,source:aboutInterests.find(item=>item.example==="Sasaki and Miyano")!.source,color:"#e9cadb"},
 {title:"Our Dining Table",country:"Japan · Manga",author:"Mita Ori",image:"https://sevenseasentertainment.com/wp-content/uploads/2019/09/OUR_DINING_TABLE_coverFRONT.jpg",source:"https://sevenseasentertainment.com/books/our-dining-table/",color:"#b9cfad"},
 {title:"My Ride, I Love You",country:"Thailand · Novel",author:"Patrick Rangsimant",image:"https://cdn-local.mebmarket.com/meb/server1/117039/Thumbnail/book_detail_large.gif?2=",source:"https://en.mebmarket.com/ebook-117039-My-ride-I-love-you",color:"#f4d097"},
 {title:"2gether",country:"Thailand · Novel",author:"JittiRain",image:"https://play.google.com/books/publisher/content/images/frontcover/phPeDwAAQBAJ?fife=w240-h345",source:"https://play.google.com/store/books/details?id=phPeDwAAQBAJ",color:"#b7d5df"}
 ];
 function centerFilm(index:number,behavior:ScrollBehavior="smooth"){const rail=dramaRail.current;const card=rail?.children[index] as HTMLElement|undefined;if(!rail||!card)return;rail.scrollTo({left:rail.scrollLeft+card.getBoundingClientRect().left+card.getBoundingClientRect().width/2-rail.getBoundingClientRect().left-rail.clientWidth/2,behavior});}
 function selectFilm(index:number){setFilm(index);centerFilm(index,window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth");}
 function onDramaScroll(){const rail=dramaRail.current;if(!rail)return;const center=rail.getBoundingClientRect().left+rail.clientWidth/2;let closest=0,distance=Infinity;Array.from(rail.children).forEach((card,i)=>{const r=card.getBoundingClientRect();const d=Math.abs(r.left+r.width/2-center);if(d<distance){closest=i;distance=d}});setFilm(closest);}
 function beginDramaSwipe(event:ReactPointerEvent<HTMLDivElement>){if(event.pointerType!=="mouse")return;dragStart.current={x:event.clientX,scrollLeft:event.currentTarget.scrollLeft};}
 function moveDramaSwipe(event:ReactPointerEvent<HTMLDivElement>){const start=dragStart.current;if(!start)return;const distance=event.clientX-start.x;if(Math.abs(distance)<5)return;dragged.current=true;event.currentTarget.scrollLeft=start.scrollLeft-distance;event.preventDefault();}
 function endDramaSwipe(){dragStart.current=null;if(dragged.current)window.setTimeout(()=>{dragged.current=false},0);}
 useLayoutEffect(()=>{if(cameraDone)centerFilm(film,"instant")},[cameraDone]);

 function cover(item:typeof aboutInterests[number]){return <img key={item.name} src={item.image} alt={item.example+" artwork"} loading="lazy" referrerPolicy="no-referrer" onError={e=>{const img=e.currentTarget;img.hidden=true}}/>}
 return <div className="about-archive about-inline-edition">
 <CameraGallery onComplete={()=>setCameraDone(true)}/>
 <div className={"about-reveal-content"+(cameraDone?" is-visible":"")} inert={!cameraDone}>
 <section className="about-bio about-story-new">
 <div className="about-bio-label"><span>01 / A LITTLE ABOUT ME</span></div>
 <h2 className="about-again">Hi, Aisha again! <span className="about-handnote">↳ this time, the other side :)</span></h2>
 <p>I talk a lot. So growing up, everyone thought I’d end up as a lawyer or a journalist. I’m studying <mark>Business Administration</mark> <span className="about-inline-note">I’ll be done soon, promise.</span> I still like asking questions and telling stories, though.</p>
 <p>A lot of my teenage years were spent <mark>reading novels</mark> and <mark>making friends on the internet.</mark> I still love the internet for that reason. You can find people who are just as excited about something as you are, even when they live halfway across the world.</p>
 <p>I like <mark>going to events</mark>, hearing what people are working on and having conversations about everything and nothing. I also <mark className="about-pink-mark">build little things on the internet</mark> just to see if I can. <span className="about-inline-note">Turns out, I can!</span></p>
 <p>And when I’m not doing any of that, I’m probably <mark>watching a drama</mark>, <mark>listening to Jennie</mark>, reading something or hanging out with my friends. One day I’ll learn how to rap. I’m very serious about that.</p>
 </section>
 <section className="about-objects">
 <div className="about-objects-heading"><span>02 / OFF THE CLOCK</span><h2>A few of my favourite things<span>.</span></h2><p>What I’m listening to, what I’m watching, and what is probably keeping me up at night.</p></div>
 <div className="about-object-room">
 <figure className="about-music-object"><figcaption><span>01 / K-POP</span><strong>On repeat. Obviously.</strong></figcaption><button type="button" className="music-sleeve record-out" aria-label="Open Aisha’s Ruby record player" onClick={()=>setRubyOpen(true)}><span className="music-disc" aria-hidden="true"><i/></span><span className="music-cover">{cover(music)}</span></button><div className="object-bottom"><span>Jennie · Ruby</span><button type="button" className="ruby-open-link" onClick={()=>setRubyOpen(true)}>Play my favourites</button></div></figure>
 <figure className="about-drama-gallery"><figcaption><span>02 / SCREEN TIME</span><strong>Dramas I’d def recommend</strong></figcaption><div ref={dramaRail} className="drama-rail" onScroll={onDramaScroll} onPointerDown={beginDramaSwipe} onPointerMove={moveDramaSwipe} onPointerUp={endDramaSwipe} onPointerCancel={endDramaSwipe} onPointerLeave={()=>{dragStart.current=null}} tabIndex={0} aria-label="Swipe through drama posters">{watch.map((item,i)=><button type="button" className={"drama-card "+(film===i?"is-active":"")} key={item.example} aria-label={item.example} aria-pressed={film===i} onClick={()=>{if(dragged.current){dragged.current=false;return}selectFilm(i)}}><span className="drama-poster"><strong>{item.example}</strong>{cover(item)}</span><span className="drama-card-caption"><strong>{item.example}</strong><small>{item.name}</small></span></button>)}</div><div className="drama-gallery-controls"><button aria-label="Previous drama" type="button" disabled={film===0} onClick={()=>selectFilm(film-1)}>←</button><span>{String(film+1).padStart(2,"0")} / {String(watch.length).padStart(2,"0")} · SWIPE TO EXPLORE</span><button aria-label="Next drama" type="button" disabled={film===watch.length-1} onClick={()=>selectFilm(film+1)}>→</button></div></figure>
 <figure className="about-manhwa-object yaoi-object"><figcaption><span>03 / READING</span><strong>My little yaoi corner</strong></figcaption><div className="yaoi-shelf" aria-label="Yaoi bookshelf">{reading.map(book=><a className="yaoi-book" key={book.title} href={book.source} target="_blank" rel="noopener noreferrer" aria-label={book.title+" by "+book.author}><span className="yaoi-cover" style={{backgroundColor:book.color}}><span className="yaoi-cover-fallback"><strong>{book.title}</strong><small>{book.author}</small></span><img src={book.image} alt="" loading="lazy" referrerPolicy="no-referrer" onError={e=>{e.currentTarget.hidden=true}}/></span><strong>{book.title}</strong><small>{book.country}</small></a>)}</div><div className="object-bottom yaoi-note"><span>A little manga, a little Thai fiction.</span><span>Tap a book ↗︎</span></div></figure>
 </div><p className="about-object-caption">Just a few things I love. The list could be much, much longer.</p>
 </section>
 {rubyOpen&&<RubyPlayer onClose={()=>setRubyOpen(false)}/>}
 <div className="about-contact-line"><span>ALWAYS HAPPY TO TALK</span><a href="https://instagram.com/aishaonola" target="_blank" rel="noopener noreferrer">Instagram <SmallArrow/></a><a href="https://x.com/aishaonola" target="_blank" rel="noopener noreferrer">X <SmallArrow/></a><a href="mailto:contact@aishaonola.me">Email <SmallArrow/></a></div>
 </div>
 </div>
}
type Page="ventures"|"about"|"writing"|"things";
export function SidePages({page,pageRef,onOpenContact}:{page:Page;pageRef:RefObject<HTMLDivElement|null>;onOpenContact:(trigger:HTMLButtonElement,reason?:string)=>void}){
 const [params,setParams]=useSearchParams();const chosen=articles.find(a=>a.id===params.get("piece"));const reader=useRef<HTMLDialogElement>(null);const trigger=useRef<HTMLButtonElement|null>(null);const paper=useRef<HTMLDivElement>(null);const [progress,setProgress]=useState(0);
 useEffect(()=>{const el=reader.current;if(page!=="writing"||!chosen||!el)return;if(!el.open){el.showModal();const overflow=document.body.style.overflow;document.body.style.overflow="hidden";return()=>{if(el.open)el.close();document.body.style.overflow=overflow;trigger.current?.focus({preventScroll:true})}}},[page,!!chosen]);
 useEffect(()=>{if(chosen){paper.current?.scrollTo(0,0);setProgress(0)}},[chosen]);
 function closeReader(){setParams({});}
 function nextStory(dir:number){if(!chosen)return;const i=articles.findIndex(a=>a.id===chosen.id);const next=articles[i+dir];if(next)setParams({piece:next.id})}
 const titles={ventures:"Ventures",about:"About me",writing:"Writing",things:"Things"};
 usePageMetadata({title:titles[page]+" | Aisha Onola",description:titles[page]+" on Aisha Onola’s side of the internet.",canonical:"https://aishaonola.me/"+page,image:"https://aishaonola.me/aisha-onola.jpeg"});
 return <div ref={pageRef} className={"side-page "+(page==="things"?"things-edition":page==="writing"?"writing-edition":page==="ventures"?"ventures-edition":page==="about"?"about-edition":"")}><header><a href="/">aisha.</a><span>MY SIDE OF THE INTERNET / {titles[page].toUpperCase()}</span><ThemeToggle/></header><main tabIndex={-1} className="side-inner"><h1 className={page==="about"?"about-camera-heading":undefined}>{titles[page]}.</h1>
 {page==="ventures"&&<VenturesArchive/>}
 {page==="about"&&<AboutArchive/>}
 {page==="writing"&&<><p className="library-intro">Some are reflections. Others are attempts to make sense of the world.</p>{["Reflective writings","Political writings"].map((category,i)=><section className="library-shelf" key={category}><div className="library-shelf-heading"><div><h2>{i===0?"Personal":"The OffScript"}</h2><span>{category}</span></div><span>{String(articles.filter(a=>a.category===category).length).padStart(2,"0")} VOLUMES</span></div><div className={"library-books "+(i===0?"personal-shelf":"offscript-shelf")} aria-label={category}>{articles.filter(a=>a.category===category).map((a,j)=><button className={"library-book book-tone-"+(i===0?(j===3?6:j):3+j)} key={a.id} aria-haspopup="dialog" onClick={e=>{trigger.current=e.currentTarget;setParams({piece:a.id})}}><span className="book-upper"><small>{i===0?"PERSONAL":"THE OFFSCRIPT"}</small><span className="book-cover-art" aria-hidden="true"><CoverMark index={i===0?(j===3?6:j):3+j}/></span><small>0{j+1} / {a.date.slice(0,4)}</small></span><span className="book-lower"><strong>{a.title}</strong><small>AISHA ONOLA <SmallArrow/></small></span></button>)}</div><div className="library-shelf-edge"/></section>)}
 <section className="library-shelf" aria-labelledby="case-studies-heading">
  <div className="library-shelf-heading"><div><h2 id="case-studies-heading">Case studies</h2><span>OPERATIONS</span></div><span>01 VOLUME</span></div>
  <div className="library-books offscript-shelf">
   <a href="/offscript-desk" className="library-book book-tone-3">
    <span className="book-upper"><small>THE OFFSCRIPT</small><span className="book-cover-art" aria-hidden="true"><CoverMark index={3}/></span><small>01 / 2026</small></span>
    <span className="book-lower"><strong>The OffScript Desk</strong><small>AISHA ONOLA <SmallArrow/></small></span>
   </a>
  </div>
  <div className="library-shelf-edge"/>
 </section>
 <dialog ref={reader} className={"notebook-reader "+(chosen?.category==="Political writings"?"offscript-reader":"")} aria-labelledby="notebook-title" onClose={()=>{if(!reader.current?.open&&chosen)closeReader()}} onClick={e=>{if(e.target===e.currentTarget)closeReader()}}>{chosen&&<><header className="notebook-header"><div><h2 id="notebook-title">{chosen.title}</h2><p>AISHA ONOLA · {chosen.date} · {chosen.body.trim().split(/\s+/).length} WORDS</p></div><button type="button" onClick={closeReader} aria-label="Close story" autoFocus>×</button></header><div className="notebook-paper" ref={paper} onScroll={e=>{const el=e.currentTarget;setProgress(el.scrollHeight>el.clientHeight?el.scrollTop/(el.scrollHeight-el.clientHeight):1)}}>{chosen.category==="Political writings"?<OffScriptReading article={chosen} onRecommend={id=>setParams({piece:id})}/>:<PersonalReading body={chosen.body}/>}</div><div className="notebook-progress" aria-hidden="true"><span style={{width:progress*100+"%"}}/></div><footer className="notebook-footer"><button disabled={articles[0].id===chosen.id} onClick={()=>nextStory(-1)}>← Previous</button><span>{Math.round(progress*100)}% read</span><button disabled={articles[articles.length-1].id===chosen.id} onClick={()=>nextStory(1)}>Next →</button></footer></>}</dialog>
 <section className="library-current"><div className="library-shelf-heading"><div><h2>Currently reading & learning</h2><span>ON MY NIGHTSTAND</span></div></div><div className="library-current-grid"><article className="current-book current-pink"><span>READING</span><strong>To Sell<br/>Is Human</strong><small>Daniel H. Pink</small></article><article className="current-book current-yellow"><span>READING</span><strong>How to<br/>Be Happy</strong></article><article className="current-book current-course"><span>LEARNING / COURSE</span><strong>Explanatory<br/>Journalism</strong><small>Knight Center</small></article></div></section></>}
 {page==="things"&&<><p className="things-intro">Okay, enough about work. Let’s be a little unserious.</p><div className="things-patchwork"><button type="button" className="things-tile friend-tile" onClick={e=>onOpenContact(e.currentTarget,"Be my friend")}><span className="tile-index">01</span><span className="tile-art" aria-hidden="true"><svg viewBox="0 0 80 80" fill="none"><path d="M40 66C29 55 10 42 10 25a16 16 0 0 1 30-7 16 16 0 0 1 30 7c0 17-19 30-30 41Z" stroke="currentColor" strokeWidth="2.5"/><path d="M23 27l5 6m25-7-5 6" stroke="currentColor" strokeWidth="2"/></svg></span><strong>Be my friend.</strong><small>We could be mutuals. Or actual friends. <SmallArrow/></small></button><a className="things-tile malt-tile" href="https://buymeamalt.com/@aishaonola" target="_blank" rel="noopener noreferrer"><span className="tile-index">02</span><span className="tile-art" aria-hidden="true"><svg viewBox="0 0 80 80" fill="none"><rect x="23" y="10" width="34" height="60" rx="7" stroke="currentColor" strokeWidth="2.5"/><path d="M26 19h28M26 62h28M36 14h8" stroke="currentColor" strokeWidth="2"/><circle cx="40" cy="40" r="12" fill="#fff" stroke="currentColor" strokeWidth="1.5"/><path d="M28 38a12 12 0 0 1 24-1c-8 7-15 3-24 1Z" fill="#d9414a"/><path d="M28 42c9 2 16 4 24-2a12 12 0 0 1-24 2Z" fill="#225fa7"/></svg></span><strong>Buy me a Pepsi.</strong><small>My love language is Pepsi. <SmallArrow/></small></a><a className="things-tile ngl-tile" href="https://ngl.link/fesola" target="_blank" rel="noopener noreferrer"><span className="tile-index">03</span><span className="tile-art" aria-hidden="true">?!</span><strong>Tell me something unhinged.</strong><small>Anonymity is a form of art. Use it creatively. <SmallArrow/></small></a><a className="things-tile yap-tile" href="/calendar"><span className="tile-index">04</span><span className="tile-art" aria-hidden="true"><svg viewBox="0 0 80 80" fill="none"><path d="M15 19h50v32H39L25 64V51H15z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round"/><circle cx="29" cy="35" r="2.5" fill="currentColor"/><circle cx="40" cy="35" r="2.5" fill="currentColor"/><circle cx="51" cy="35" r="2.5" fill="currentColor"/></svg></span><strong>Let's yap.</strong><small>A whole 30 minutes to talk about whatever’s on your mind. <SmallArrow/></small></a></div></>}

 </main><HomeDock/></div>
}

