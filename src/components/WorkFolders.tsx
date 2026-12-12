import {useEffect,useRef,useState} from "react";
import "../styles/work-folders.css";

const folders = [
 {title:"Inside the business.",description:"Operations, research and business building.",tone:"lilac",files:[
 {name:"On the ground",title:"Getting a mobility business off the ground",category:"Operations / workforce development",color:"gold",paragraphs:[
 "When I started working on an early-stage mobility business, one of the things I was involved in was figuring out how its workforce would operate.",
 "The business had a model it wanted to pursue, but there were several practical decisions to make before people could come in and start working.",
 "Recruitment, for instance, involved more than finding drivers. We had to consider their working arrangements, compensation, performance expectations, training and the people responsible for managing them.",
 "As the business evolved, so did some of those decisions. I worked on different programme proposals, coordinated recruitment activities, researched potential training partners and supported the development of the documentation needed to formalise these arrangements.",
 "I also had to work across different functions. A decision concerning drivers could require input from management, HR and fleet operations, and part of my work was getting those conversations to a point where something could actually move forward.",
 "What I found particularly interesting was seeing how a business model translates into the everyday experiences of the people working within it.",
 "There is the business as it exists on paper, and then there is the business you have to get people to operate every day. Much of my work happens somewhere between the two."
 ]},
 {name:"Finding a market",title:"Finding a place in the market",category:"Research / business development",color:"sage",paragraphs:[
 "I also worked on the development of an early-stage wellness marketplace, which exposed me to a different side of building a business.",
 "At this point, much of the work involved understanding the opportunity. We had to consider what was already available in the market, the people the platform could serve and what would make them interested in using it.",
 "I contributed to audience research, competitive analysis, customer journey mapping and conversations around the product’s value proposition.",
 "What made this particularly interesting was that we weren’t just thinking about the customer. A marketplace has another side to it: the people providing the services. Understanding what would make the platform valuable to both groups was part of understanding the business itself.",
 "There were several questions to consider. How do people currently discover wellness services? What might make that experience better? What would encourage service providers to participate? And how could the business communicate its value to both?",
 "I enjoyed this stage because the work was exploratory. Research wasn’t happening in isolation; it was informing conversations about the product, its positioning and how the business could eventually function.",
 "Working on this alongside other initiatives gave me an opportunity to experience businesses at different stages of development, sometimes within the same working week."
 ]}]},
 {title:"Outside the job.",description:"My independent projects and experiments.",tone:"rose",files:[
 {name:"Starting over",title:"Building a publication, then starting over",category:"The OffScript / media building",color:"cream",paragraphs:[
 "When I started The OffScript, I wanted to build a publication that helped young Nigerians understand the news and why it mattered to their lives.",
 "I started with a newsletter because it was a format I could realistically manage. I built the website, developed the editorial direction, researched stories, wrote them and figured out how to distribute them.",
 "Getting the first hundred subscribers was exciting. I spent time introducing the publication to people, exploring communities and reaching out to potential partners.",
 "But after publishing seven editions, I decided to pause.",
 "One of the things I had to confront was that consistently putting out a newsletter and building a sustainable media organisation were two very different challenges.",
 "During the pause, I began reconsidering what I wanted The OffScript to become. I explored other ways of presenting information, built an interactive editorial product, revisited the website and started putting together a team.",
 "I’m now exploring how the publication can extend beyond written content into community, conversations and media literacy initiatives.",
 "I’ve had to think about editorial quality, distribution, team structure, audience engagement and eventually, how the organisation could sustain itself.",
 "Building The OffScript has been an interesting complement to my professional work. I get to occupy the other side of the founder-operator relationship and experience some of the decisions I’ve helped other people navigate."
 ]},
 {name:"Building with AI",title:"Building things without an engineering background",category:"Technology / independent experiments",color:"blue",paragraphs:[
 "I don’t have an engineering background, but some of the ideas I’ve wanted to explore have required me to build digital products.",
 "For a long time, that would have meant stopping at the idea itself, writing down what I imagined and hoping I could eventually find someone to help me build it.",
 "Working with AI changed that for me.",
 "One of the things I experimented with was OffScript Check, an interactive product that extends the publication’s work beyond traditional articles. I’ve also built websites for my independent ventures and explored different ways of presenting information online.",
 "Interestingly, the technical implementation isn’t always the part I spend the most time on.",
 "I spend a considerable amount of time deciding what the experience should look like, what information belongs where, how someone might interact with it and whether the thing I’ve built actually communicates what I intended.",
 "My personal website, for instance, went through several iterations. Each version helped me understand something about how I wanted to present myself, and how I could use the internet to do that.",
 "I’m still exploring what becomes possible when people whose backgrounds are in business, research, writing or operations can participate more directly in building technology.",
 "And, quite honestly, I enjoy being able to turn a random thought into something that exists."
 ]}]}
];

export function WorkFolders(){
 const [opened,setOpened]=useState<number|null>(null);
 const [reading,setReading]=useState<{folder:number;file:number}|null>(null);
 const dialog=useRef<HTMLDialogElement>(null);
 const previousFocus=useRef<HTMLButtonElement|null>(null);
 const story=reading===null?null:folders[reading.folder].files[reading.file];
 const folder=reading===null?null:folders[reading.folder];
 useEffect(()=>{
  const element=dialog.current;
  if(!element||!reading)return;
  const old=document.body.style.overflow;
  document.body.style.overflow="hidden";
  element.showModal();
  element.scrollTop=0;
  return()=>{if(element.open)element.close();document.body.style.overflow=old;previousFocus.current?.focus({preventScroll:true});};
 },[reading]);
 return <div className="work-folders">
  <p className="wf-note">A few stories from the businesses I’ve worked in and the things I’ve built independently.</p>
  <div className="wf-grid">
  {folders.map((item,i)=><div className={`wf-item wf-${item.tone}${opened===i?" wf-open":""}`} key={item.title}>
    <div className="wf-shell">
      <div className="wf-back" aria-hidden="true"/>
      <div className="wf-preview" aria-hidden={opened===i}><span>{item.files[0].name}</span><span>{item.files[1].name}</span></div>
      {opened===i&&<div className="wf-files" id={`work-files-${i}`}>
       {item.files.map((file,j)=><button key={file.name} type="button" className={`wf-file wf-file-${file.color}`} onClick={e=>{previousFocus.current=e.currentTarget;setReading({folder:i,file:j})}}>
        <span className="wf-file-fold" aria-hidden="true"/><span className="wf-file-no">0{j+1}</span><strong>{file.name}</strong><span className="wf-file-arrow" aria-hidden="true">↗</span>
       </button>)}
      </div>}
      <button type="button" className="wf-front" aria-expanded={opened===i} aria-controls={opened===i?`work-files-${i}`:undefined} onClick={()=>setOpened(opened===i?null:i)}>
       <span><strong>{item.title}</strong><small>{item.description}</small></span><span className="wf-open-icon" aria-hidden="true">{opened===i?"−":"+"}</span>
      </button>
    </div>
  </div>)}
  </div>
  <p className="wf-handnote">a little more behind each folder ↗</p>
  {story&&folder&&<dialog className="wf-reader" ref={dialog} aria-labelledby="wf-story-title" onCancel={e=>{e.preventDefault();setReading(null)}} onClick={e=>{if(e.target===e.currentTarget)setReading(null)}}>
   <div className="wf-reader-paper">
    <header className="wf-reader-top"><span>FROM THE WORK FOLDERS</span><button type="button" onClick={()=>setReading(null)} aria-label="Close story">×</button></header>
    <div className={`wf-reader-mast wf-file-${story.color}`}><span>{folder.title} / {story.category}</span><h2 id="wf-story-title">{story.title}.</h2><small>BY AISHA ONOLA</small></div>
    <article className="wf-reader-body">{story.paragraphs.map((p,i)=><p key={i}>{p}</p>)}</article>
    <footer className="wf-reader-footer"><span>END OF FILE</span><button type="button" onClick={()=>setReading(null)}>← Back to folder</button></footer>
   </div>
  </dialog>}
 </div>
}
