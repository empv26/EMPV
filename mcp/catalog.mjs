// Public, fixed-origin data source. Never fetch caller-supplied URLs.
const ORIGIN = "https://empv.it";
const TYPES = new Set(["home","businessCard","servicesPage","commercial","processPage","aiActPage","aiConsultingPage","project","lab","note","notesIndex","sectionIndex"]);
const validPath = /^\/(?:it|en)(?:\/[a-zA-Z0-9_-]+)*\/$/;
const PUBLIC_PROFILE_PATHS = new Set(["/enrico/","/michele/"]);
const MAX_BYTES = 2_000_000;
const norm = s => s.normalize("NFD").replace(/\p{Diacritic}/gu,"").toLowerCase();
function checkedRecord(p) {
  if (!p || typeof p.url !== "string" || !["it","en"].includes(p.language) || !TYPES.has(p.type) || typeof p.title !== "string" || typeof p.description !== "string") throw Error("Invalid catalog record");
  const u = new URL(p.url);
  // Public profile cards have stable, non-localized URLs, unlike editorial pages.
  const pathAllowed = p.type === "businessCard"
    ? p.language === "it" && PUBLIC_PROFILE_PATHS.has(u.pathname)
    : validPath.test(u.pathname) && u.pathname.startsWith("/"+p.language+"/");
  // Compare the original input too: URL normalization must not hide dot segments,
  // credentials, query strings, fragments, explicit ports, or other aliases.
  if (u.origin !== ORIGIN || !pathAllowed || p.url!==ORIGIN+u.pathname || u.href!==p.url || p.jsonUrl!==ORIGIN+"/agent"+u.pathname+"index.json" || p.markdownUrl!==ORIGIN+"/agent"+u.pathname+"index.md") throw Error("Invalid document URL");
  return {url:p.url,language:p.language,type:p.type,title:p.title,description:p.description,updated:p.updated??null,jsonUrl:p.jsonUrl,markdownUrl:p.markdownUrl};
}
async function readJson(response) {
  if (!response.ok || !response.body) throw Error("Public source unavailable");
  const reader=response.body.getReader(), chunks=[];let total=0;
  try {
    while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>MAX_BYTES)throw Error("Public source too large");chunks.push(value);}
  } finally {await reader.cancel().catch(()=>{});}
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}
export function createCatalog({fetcher=globalThis.fetch,ttl=60_000}={}) {
  let snapshot, expires=0, inflight;
  async function get(url) {
    return readJson(await fetcher(url,{redirect:"error",signal:AbortSignal.timeout(8000),headers:{accept:"application/json"}}));
  }
  async function list(){
    if(snapshot&&Date.now()<expires)return snapshot;
    if(!inflight)inflight=(async()=>{
      const data=await get(ORIGIN+"/agent/index.json");
      if(data.schemaVersion!==1||data.siteUrl!==ORIGIN||!Array.isArray(data.pages)||!data.pages.length||data.pages.length>2000)throw Error("Invalid public catalog");
      const records=data.pages.map(checkedRecord);
      if(new Set(records.map(p=>p.url)).size!==records.length)throw Error("Duplicate catalog URL");
      snapshot=records;expires=Date.now()+ttl;return records;
    })().finally(()=>{inflight=undefined;});
    return inflight;
  }
  async function search({language="it",types,query="",limit=10,offset=0}={}){
    const words=norm(query).trim().split(/\s+/).filter(Boolean);
    const matches=(await list()).filter(p=>p.language===language&&(!types||types.includes(p.type))&&words.every(w=>norm(p.title+" "+p.description+" "+p.url).includes(w)));
    return {total:matches.length,offset,results:matches.slice(offset,offset+limit)};
  }
  async function document(url){
    const p=(await list()).find(record=>record.url===url);
    if(!p)throw Error("Document not found in the public catalog");
    const d=await get(p.jsonUrl);
    if(d.url!==p.url||d.language!==p.language||d.type!==p.type||typeof d.markdown!=="string")throw Error("Document metadata mismatch");
    return {...p,markdown:d.markdown};
  }
  async function company(language="it"){
    const p=(await list()).find(r=>r.type==="home"&&r.language===language);
    if(!p)throw Error("Company document unavailable");
    return document(p.url);
  }
  return {list,search,document,company};
}
