'use strict';
const $ = s => document.querySelector(s);
const langs = ['it','en','fr'];
const key = 'empv.brochure.language.v1';
let lang = 'it', mode = 'Corporate', page = 0, scrolling = false;
try { const saved = localStorage.getItem(key); if(langs.includes(saved)) lang = saved; } catch {}
const t = s => s.split('|')[langs.indexOf(lang)] || s.split('|')[0];
const number = n => String(n).padStart(2,'0');
const icon = name => `<i data-lucide="${name}"></i>`;
const logo = '<img class="brand" alt="EMPV" src="assets/v20-original-11.svg">';
const artwork = id => `assets/industria/${id}.webp`;
const pic = id => `<img class="photo" alt="" src="${artwork(id)}">`;
const ext = (href,label) => `<a class="out" target="_blank" rel="noopener" href="${href}">${label} ${icon('arrow-up-right')}</a>`;
const site = (it,en) => 'https://empv.it/' + (lang === 'it' ? 'it/'+it : 'en/'+en);
const cells = row => row.split('~');
const rows = (items,numbered=false) => `<div class="rows">${items.map((s,i)=>{
 const [head,text]=cells(s);
 return `<div>${numbered?'<em>'+number(i+1)+'</em>':''}<b>${head}</b><span>${text}</span></div>`;
}).join('')}</div>`;
const table = items => `<table>${items.map((line,i)=>`<tr>${cells(line).map(v=>i?`<td>${v}</td>`:`<th>${v}</th>`).join('')}</tr>`).join('')}</table>`;
function productView(id, topic) {
 const [heading,body,detail,action]=exhibits[id].split('\n').map(t);
 const expand=t('Ingrandisci|Enlarge|Agrandir');
 const caption=t({
  software:'CM-2604, disegno PS-04|CM-2604, drawing PS-04|CM-2604, plan PS-04',
  crm:'Offerta 412|Quote 412|Devis 412',
  flow:'Ordine di acquisto 1842|Purchase order 1842|Commande 1842',
  scadenze:'Situazione al 16 maggio 2026|As of 16 May 2026|Situation au 16 mai 2026',
  field:'Profili PR-042|Steel sections PR-042|Profilés PR-042',
  assistant:'Procedura spedizioni, revisione 4|Shipping procedure, revision 4|Procédure d’expédition, révision 4',
  dashboard:'15–19 giugno 2026|15–19 June 2026|15–19 juin 2026'
 }[id]);
 const text=`<article><div class="headline"><div class="eyebrow">${topic}</div><h2>${heading}</h2></div>
  <div class="annotation"><p>${body}</p><p>${detail}</p>
  <button class="more" data-action="details">${action} ${icon('arrow-right')}</button></div></article>`;
 const image=`<figure class="product">
  <button data-action="zoom" aria-label="${expand} — ${heading}">
   <img class="display" src="${artwork(id)}" alt="${heading}">
  </button>
  <figcaption><span>${caption}</span><button data-action="zoom">${expand} ${icon('expand')}</button></figcaption>
 </figure>`;
 return text+image;
}

function content(id) {
 const [topic,title,...d] = copy[id].split('\n').map(t);
 const replay = `<button data-action="replay">${icon('rotate-ccw')} ${t('Rivedi|Replay|Revoir')}</button>`;
 const zoom = `<button data-action="zoom" aria-label="${t('Ingrandisci|Enlarge|Agrandir')}">${icon('expand')}</button>`;
 const head = `<div class="eyebrow">${topic}</div><h2>${title}</h2>`;
 const link = (a,b,label) => ext(site(a,b),label);
 const app = (name,inside) => `<div class="screen"><div class="bar">${name}${zoom}</div>${inside}</div>`;
 const split = (a,b) => `<div class="split"><div>${a}</div><div>${b}</div></div>`;
 switch(id) {
 case 'cover':return `${logo}<div><h1>${title}</h1><p>${d[0]}</p></div>`;
 case 'before':return head+table(d.slice(0,5))+`<small>${d[5]}</small>`;
 case 'about':return pic('workshop')+`<div>${head}<p class="lead">${d[0]}</p><p>${d[1]}</p><b>${d[2]}</b></div>`;
 case 'team':return head+`<div class="people">${['Enrico Peruffo','Michele Valleri'].map((name,i)=>{
  const [role,bio]=cells(d[i]);
  return `<article><img src="../team/${name.toLowerCase().replace(' ','-')}.webp" alt="${name}"><h3>${name}</h3><b>${role}</b><p>${bio}</p>${ext('https://empv.it/'+name.split(' ')[0].toLowerCase()+'/',d[2])}</article>`;
 }).join('')}</div>`;
 case 'ai':return head+rows(d);
 case 'areas':return head+`<div class="areas">${d.map((line,i)=>{
  const [label,detail]=cells(line),dest=['assistant','software','discovery'][i];
  const hint=list().includes(dest)?'':' (Corporate)';
  return `<button data-go="${dest}"><em>${number(i+1)}</em><b>${label}</b><span>${detail}${hint}</span>${icon('arrow-up-right')}</button>`;
 }).join('')}</div><small>${t('Le schermate illustrano possibili configurazioni su misura.|The screens illustrate possible custom configurations. The interface is shown in Italian.|Les écrans en italien illustrent des configurations sur mesure.')}</small>`;
 case 'discovery':return split(head+`<p>${d[0]}</p>`+link('cosa-facciamo/#empv-discovery','what-we-do/#empv-discovery',d[6]),`<div class="paper"><h3>${d[1]}</h3>${rows(d.slice(2,6))}</div>`);
 case 'software':return split(head+`<p>${d[0]}</p>`+link('sviluppo-software-su-misura/','custom-software-development/',topic),app(d[1],table(d.slice(2))));
 case 'crm':return split(head+`<p class="lead">${d[0]}</p><p class="note">${d[1]}</p>${replay}`,app('WhatsApp / EMPV',`<div class="messages">${d.slice(2).map((s,i)=>`<p style="--step:${i}">${s}</p>`).join('')}</div>`));
 case 'flow':return head+`<p>${d[0]}</p><div class="flow">${d.slice(1,6).map((s,i)=>`<div style="--step:${i}">${icon(['mail','file-check','contact','users','database'][i])}<b>${cells(s)[0]}</b><span>${cells(s)[1]}</span></div>`).join('')}</div><div class="exception"><div><b>${cells(d[6])[0]}</b> ${cells(d[6])[1]}</div>${replay}</div>`;
 case 'scadenze': {
  const entries = d.slice(5,8).map((row,i)=>{
   const [item,when,state]=cells(row);
   const [kind,symbol]=[['due','clock'],['expired','alert-circle'],['valid','check-circle']][i];
   return `<li class="${kind}"><div><b>${item}</b><small>${when}</small></div><strong>${icon(symbol)} ${state}</strong></li>`;
  }).join('');
  const details=`<h3>${d[0]}</h3><p>${d[1]}</p><b class="notice">${icon('bell-ring')} ${d[2]}</b><p>${d[3]}</p>`;
  return head+split(details,app(d[4],`<ul class="renewals">${entries}</ul>`))+`<p class="scope">${d[8]}</p>`;
 }
 case 'field':return '<img class="photo" src="assets/v20-original-12.jpg" alt="">'+`<div>${head}${rows(d)}</div>`;
 case 'assistant':return head+app(d[0],`<div class="archive"><aside>${d.slice(1,4).map(s=>`<div>${icon('file-text')}<b>${cells(s)[0]}</b><small>${cells(s)[1]}</small></div>`).join('')}</aside><article><h3>${d[4]}</h3><p>${d[5]}</p><b>${icon('book-open')} ${cells(d[1]).join(', ')}, ${d[6]}</b></article></div>`)+`<small>${d[7]}</small>`;
 case 'dashboard':return split(head+`<p>${d[0]}</p>`+link('automazione-processi-aziendali/','business-process-automation/',topic),app('CRM / ERP',`<div class="stats"><h3>19 <span>${d[1]}</span></h3><div class="stack">${[4,9,6].map(n=>`<b style="flex:${n}">${n}</b>`).join('')}</div><div class="legend">${cells(d[2]).map(s=>`<span>${s}</span>`).join('')}</div><b>${d[3]}</b>${rows(d.slice(4).map(s=>s.replace(/~([^~]+)$/,' / $1')))}</div>`));
 case 'integration':return head+`<p>${d[0]}</p>`+table(d.slice(1));
 case 'verifica':return pic('cantiere')+`<div class="job-review">${head}<p>${d[0]}</p>
  ${rows(d.slice(1,4))}<p>${d[4]}</p>
  <button class="more" data-action="draft" aria-haspopup="dialog">${d[5]} ${icon('arrow-right')}</button></div>`;
 case 'local':return head+`<p>${d[0]}</p>${rows(d.slice(1))}`+link('intelligenza-artificiale-locale-aziende/','on-premise-ai-business/',topic);
 case 'lab':return pic('server')+`<div>${head}<p><b>${d[0]}</b>. ${d[1]}</p>${rows(d.slice(2,5),true)}${link('lab/local-ai/','lab/local-ai/',d[5])}</div>`;
 case 'benchmark':return head+`<p>${d[0]}</p><h3>${d[1]}</h3><div class="bench">${['Mistral Nemo 12B Q4_0','Qwen 2.5 32B Q4_K_M','Llama 3.1 70B Q4_K_M'].map((model,i)=>{const n=[158,56,27][i];return `<div><span>${model}</span><div><div style="width:${n/158*100}%"></div></div><b>${n}</b></div>`}).join('')}</div><small>${d[2]}</small><div>${ext('https://www.vaditaslim.com/blog/ai/local-llm-benchmarks-rtx-pro-6000',d[3])} ${ext('https://github.com/ggml-org/llama.cpp/blob/master/tools/llama-bench/README.md','llama-bench')}</div>`;
 case 'act':return head+split(rows(d.slice(0,3))+link('consulenza-ai-act/','ai-act-consulting/',d[5]),`<figure class="screen"><img src="assets/dossier.webp" alt="${d[3]}"><figcaption>${d[3]} ${zoom}</figcaption></figure>`)+`<small>${d[4]}</small>`;
 case 'method':return head+split(rows(d.slice(0,5),true),`<aside><h3>${d[5]}</h3>${cells(d[6]).map(s=>`<p>${icon('check')} ${s}</p>`).join('')}</aside>`);
 case 'contact':return `${logo}`+split(`<h2>${title}</h2><p>${d[0]}</p><a class="cta" href="mailto:hello@empv.it?subject=EMPV%20Discovery">${icon('mail')} ${d[1]}</a>`,`<div class="contact"><img src="assets/contatto.png" alt="QR mailto hello@empv.it"><small>${d[2]}</small><a href="mailto:hello@empv.it">hello@empv.it</a><a href="tel:+393792438705">+39 379 243 8705</a>${link('','','empv.it')}</div>`);
 }
}

const dialog = $('dialog');
const titles = {
 grid:'Indice|Contents|Sommaire',previous:'Precedente|Previous|Précédente',next:'Successiva|Next|Suivante',
 pdf:'Esporta PDF|Export PDF|Exporter en PDF',full:'Schermo intero|Full screen|Plein écran',
 exit:'Esci|Exit|Quitter',close:'Chiudi|Close|Fermer',back:'Precedente|Previous|Précédente',forward:'Successiva|Next|Suivante',
 edition:'Edizione|Edition|Édition',pageSelect:'Pagina|Page|Page'
};
const main=$('main');
const list=()=>editions[mode];
const nameOf=id=>t(copy[id].split('\n')[0]);
const frames=()=>[...main.querySelectorAll('.slide-frame')];
function status(){
 $('#count').value=number(page+1)+' / '+number(list().length);
 $('#pageSelect').value=page;
 $('#back').disabled=$('#previous').disabled=page===0;
 $('#forward').disabled=$('#next').disabled=page===list().length-1;
 const hash='#'+mode.toLowerCase()+'/'+list()[page];
 if(location.hash!==hash)try{history.replaceState(null,'',hash)}catch{location.hash=hash}
}
function move(n){
 page=Math.max(0,Math.min(list().length-1,n));
 frames().forEach((el,i)=>{
  el.classList.toggle('active',i===page);
  if(!scrolling && i!==page)el.classList.remove('detail-view');
 });
 status();
 if(scrolling) frames()[page].scrollIntoView(); else window.scrollTo(0,0);
}
function draw(){
 document.documentElement.lang=lang;
 document.title='EMPV '+mode+' — '+nameOf('cover');
 $('#edition').value=mode;
 document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',b.lang===lang));
 $('#pageSelect').innerHTML=list().map((id,i)=>`<option value="${i}">${number(i+1)}  ${nameOf(id)}</option>`).join('');
 main.innerHTML=list().map((id,i)=>{
  const dark=['cover','about','ai','discovery','flow','verifica','lab','contact'].includes(id);
  const feature=Object.hasOwn(exhibits,id);
  return `<section class="slide-frame ${id} ${dark?'bg-navy':''}" data-slide="${id}" aria-label="${nameOf(id)}">
  ${feature?`<div class="showcase">${productView(id,nameOf(id))}</div>`:''}
  <div class="body">${content(id)}${feature?`<button data-action="return" class="back-link">${icon('arrow-left')} ${t('Torna alla schermata|Back to screen|Retour à l’écran')}</button>`:''}</div><footer>${['cover','contact'].includes(id)?'<span></span>':logo}<span class="page-number">${number(i+1)} / ${number(list().length)}</span></footer></section>`;
 }).join('');
 lucide.createIcons();
 for(const [id,value] of Object.entries(titles)){
  const el=$('#'+id);el.title=t(value);el.setAttribute('aria-label',el.title);
 }
 setScroll(scrolling);
}
function route(){
 const [ed,slide]=location.hash.slice(1).split('/');
 mode=Object.keys(editions).find(x=>x.toLowerCase()===ed)||'Corporate';
 // Preserve old bookmarks for the case study replaced by the job review.
 page=Math.max(0,list().indexOf(slide==='case'?'verifica':slide));draw();
}
function setScroll(enabled){
 scrolling=enabled; document.body.classList.toggle('all',enabled);
 $('#all').setAttribute('aria-pressed',enabled);
 $('#all').title=enabled?t('Vista singola|Single slide|Vue simple'):t('Scorri tutte|Scroll all|Tout afficher');
 $('#all').setAttribute('aria-label',$('#all').title);
 move(page);
}
function go(id){
 if(!list().includes(id)){mode='Corporate';page=list().indexOf(id);draw()}
 else move(list().indexOf(id));
}
function modal(view){
 const grid=view==='index';
 dialog.className=view;
 $('.top strong').textContent=grid?t(titles.grid):nameOf(list()[page]);
 const overlay=$('#overlay');overlay.replaceChildren();
 if(grid) frames().forEach((el,i)=>{
  const button=document.createElement('button');
  button.dataset.go=el.dataset.slide;
  const thumb=el.cloneNode(true);thumb.classList.remove('detail-view');
  thumb.inert=true;thumb.setAttribute('aria-hidden','true');
  button.append(thumb,number(i+1)+'  '+nameOf(el.dataset.slide));overlay.append(button);
 });
 else if(view==='draft'){
  const [label,subject,...lines]=supplierDraft.split('\n').map(t);
  const review=lines.pop();
  $('.top strong').textContent=label;
  overlay.innerHTML=`<article><h3>${subject}</h3>${lines.map(line=>`<p>${line}</p>`).join('')}<small>${review}</small></article>`;
 }
 else {
  const frame=frames()[page];
  const image=frame.querySelector('.showcase .display');
  const useImage=image&&!frame.classList.contains('detail-view');
  dialog.classList.toggle('lightbox',!!useImage);
  overlay.append((useImage?image:frame.querySelector('.screen')).cloneNode(true));
 }
 dialog.showModal();dialog.scrollTop=0;overlay.scrollLeft=0;overlay.scrollTop=0;
}
dialog.onclose=()=>$('#overlay').replaceChildren();
$('#grid').onclick=()=>modal('index');
$('#close').onclick=()=>dialog.close();
$('#edition').onchange=e=>{mode=e.target.value;page=0;draw()};
$('#pageSelect').onchange=e=>move(+e.target.value);
$('#back').onclick=$('#previous').onclick=()=>move(page-1);
$('#forward').onclick=$('#next').onclick=()=>move(page+1);
$('#all').onclick=()=>setScroll(!scrolling);
$('#pdf').onclick=()=>window.print();
$('#full').onclick=async()=>{
 setScroll(false);document.body.classList.add('present');
 try{await document.documentElement.requestFullscreen()}catch{/* in-page mode */}
};
function leave(){
 document.body.classList.remove('present');
 if(document.fullscreenElement)document.exitFullscreen();
}
$('#exit').onclick=leave;
document.onfullscreenchange=()=>{if(!document.fullscreenElement)leave()};
document.addEventListener('click',e=>{
 const button=e.target.closest('button');
 if(!button)return;
 if(button.lang){lang=button.lang;try{localStorage.setItem(key,lang)}catch{}draw()}
 if(button.dataset.go){if(dialog.open)dialog.close();go(button.dataset.go);frames()[page].classList.remove('detail-view')}
 if(['details','return'].includes(button.dataset.action)){
  const frame=button.closest('.slide-frame');
  const detail=button.dataset.action==='details';
  frame.classList.toggle('detail-view',detail);
  frame.querySelector(detail?'.back-link':'.more').focus({preventScroll:true});
  if(scrolling)frame.scrollIntoView();else window.scrollTo(0,0);
 }
 if(button.dataset.action==='draft')modal('draft');
 if(button.dataset.action==='zoom'){
  page=frames().indexOf(button.closest('.slide-frame'));
  status();modal('zoom');
 }
 if(button.dataset.action==='replay'){
  const frame=button.closest('.slide-frame');
  frame.classList.remove('active');
  void frame.offsetWidth;
  frame.classList.add('active');
 }
});
window.addEventListener('hashchange',route);
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||dialog.open)return;
 if(e.key==='Escape'){
  const back=frames()[page].querySelector('.back-link');
  if(back && frames()[page].classList.contains('detail-view'))back.click();
  else leave();
 }
 if(e.target.matches('select'))return;
 if(e.key===' ' && !e.target.closest('button,a')){e.preventDefault();move(page+1);return}
 const jump={ArrowRight:page+1,PageDown:page+1,ArrowLeft:page-1,PageUp:page-1,Home:0,End:list().length-1};
 if(e.key in jump){e.preventDefault();move(jump[e.key])}
});
let start;
main.addEventListener('touchstart',e=>start=e.touches.length===1?e.touches[0]:null,{passive:true});
main.addEventListener('touchend',e=>{
 if(!start||scrolling||window.visualViewport?.scale>1)return;
 const dx=e.changedTouches[0].clientX-start.clientX;
 if(Math.abs(dx)>65&&Math.abs(dx)>2*Math.abs(e.changedTouches[0].clientY-start.clientY))move(page-Math.sign(dx));
 start=null;
},{passive:true});
window.addEventListener('scroll',()=>{
 if(!scrolling)return;
 const n=innerHeight+scrollY>=document.documentElement.scrollHeight-2 ? list().length-1 : frames().findLastIndex(el=>el.getBoundingClientRect().top<innerHeight*.45);
 if(n>=0&&page!==n){page=n;status()}
},{passive:true});
route();
