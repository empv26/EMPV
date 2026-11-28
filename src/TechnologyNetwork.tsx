import { useEffect, useRef } from "react";
import type { SiteLang } from "./detailContent";
import { networkMarkup, networkCopy, technologies } from "./technologyNetworkContent";
import "./technologyNetwork.css";

export default function TechnologyNetwork({lang}:{lang:SiteLang}){
  const root=useRef<HTMLElement>(null);
  useEffect(()=>{
    const section=root.current;
    if(!section)return;
    const c=networkCopy[lang];
    const nodes=Array.from(section.querySelectorAll<HTMLButtonElement>(".tech-node"));
    const details=section.querySelector<HTMLElement>(".tech-details")!;
    const pause=section.querySelector<HTMLButtonElement>(".tech-pause")!;
    const reduce=matchMedia("(prefers-reduced-motion: reduce)");
    let selected:number|null=null,manualPaused=false;
    const show=(index:number|null)=>{
      if(index===null){details.textContent=c.hint;return;}
      const t=technologies[index],strong=document.createElement("strong");
      strong.textContent=t.name;
      details.replaceChildren(strong,document.createTextNode(" / "+t[lang]));
    };
    const sync=()=>{
      const stopped=reduce.matches||manualPaused;
      section.dataset.paused=String(stopped);
      pause.setAttribute("aria-pressed",String(stopped));
      pause.disabled=reduce.matches;
      pause.textContent=reduce.matches?c.reduced:stopped?c.resume:c.pause;
    };
    const cleanups:(()=>void)[]=[];
    nodes.forEach((node,index)=>{
      const enter=()=>show(index);
      const leave=()=>{show(selected);node.style.setProperty("--rx","0deg");node.style.setProperty("--ry","0deg");};
      const click=()=>{selected=selected===index?null:index;nodes.forEach((n,j)=>n.setAttribute("aria-pressed",String(j===selected)));show(selected);};
      const move=(e:PointerEvent)=>{
        if(reduce.matches||manualPaused||e.pointerType!=="mouse")return;
        const r=node.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
        node.style.setProperty("--sx",x*100+"%");node.style.setProperty("--sy",y*100+"%");
        node.style.setProperty("--rx",(.5-y)*10+"deg");node.style.setProperty("--ry",(x-.5)*10+"deg");
      };
      node.addEventListener("pointerenter",enter);node.addEventListener("pointerleave",leave);node.addEventListener("focus",enter);node.addEventListener("blur",leave);node.addEventListener("click",click);node.addEventListener("pointermove",move);
      cleanups.push(()=>{node.removeEventListener("pointerenter",enter);node.removeEventListener("pointerleave",leave);node.removeEventListener("focus",enter);node.removeEventListener("blur",leave);node.removeEventListener("click",click);node.removeEventListener("pointermove",move);});
    });
    const toggle=()=>{manualPaused=!manualPaused;sync()};
    const move=(e:PointerEvent)=>{if(reduce.matches||manualPaused||e.pointerType!=="mouse")return;const r=section.getBoundingClientRect();section.style.setProperty("--px",e.clientX-r.left+"px");section.style.setProperty("--py",e.clientY-r.top+"px");section.style.setProperty("--glow","1");};
    const leave=()=>section.style.setProperty("--glow","0");
    const observer=new IntersectionObserver(([entry])=>{section.dataset.visible=String(entry.isIntersecting)},{threshold:0});
    observer.observe(section);
    pause.addEventListener("click",toggle);reduce.addEventListener("change",sync);section.addEventListener("pointermove",move);section.addEventListener("pointerleave",leave);sync();
    return()=>{observer.disconnect();cleanups.forEach(fn=>fn());pause.removeEventListener("click",toggle);reduce.removeEventListener("change",sync);section.removeEventListener("pointermove",move);section.removeEventListener("pointerleave",leave);};
  },[lang]);
  // Only trusted, versioned SVG and bilingual content; no remote markup or user input.
  return <section ref={root} className="technology-network section-pad" id="technologies" aria-labelledby="technologies-title" dangerouslySetInnerHTML={{__html:networkMarkup(lang)}} />;
}
