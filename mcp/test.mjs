import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createCatalog } from "./catalog.mjs";
import { createHttpServer } from "./server.mjs";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
const root=new URL("../dist/",import.meta.url);
const fixture=async(url)=>{
  const u=new URL(url);assert.equal(u.origin,"https://empv.it");
  assert.match(u.pathname,/^\/agent\/[a-zA-Z0-9_/-]*index\.json$/);
  return new Response(await readFile(new URL("."+u.pathname,root)),{headers:{"content-type":"application/json"}});
};
test("real production export: locale, notes, canonical allowlist and no arbitrary fetch",async()=>{
  const catalog=createCatalog({fetcher:fixture});
  const all=await catalog.list();
  for(const language of ["it","en"]){
    const notes=await catalog.search({language,types:["note"],limit:25});
    assert.ok(notes.total>=35);
    const item=await catalog.document(notes.results[0].url);
    assert.equal(item.language,language);assert.equal(item.type,"note");assert.ok(item.markdown.length>100);
    assert.equal((await catalog.company(language)).type,"home");
    assert.ok(all.some(p=>p.language===language&&p.type==="project"));
  }
  const profiles=all.filter(p=>p.type==="businessCard");
  assert.deepEqual(profiles.map(p=>p.url).sort(),["https://empv.it/enrico/","https://empv.it/michele/"]);
  for(const p of profiles) {
    const doc=await catalog.document(p.url);
    assert.equal(doc.language,"it");assert.equal(doc.type,"businessCard");
    assert.ok(doc.markdown.length>0);
  }
  await assert.rejects(catalog.document("https://example.com/secret"));
  await assert.rejects(catalog.document("https://empv.it/it/../../private/"));
});
test("reject malformed or non-public catalog paths before fetching any document",async()=>{
  const base=JSON.parse(await readFile(new URL("agent/index.json",root),"utf8"));
  const profile=base.pages.find(p=>p.type==="businessCard");
  assert.ok(profile);
  const variants=[
    {...profile,url:"https://empv.it/private/",jsonUrl:"https://empv.it/agent/private/index.json",markdownUrl:"https://empv.it/agent/private/index.md"},
    {...profile,type:"note"},
    {...profile,language:"en"},
    {...profile,url:"https://empv.it/it/../enrico/"},
    {...profile,url:"https://empv.it/enrico/?x=1"},
    {...profile,url:"https://empv.it/enrico/#x"},
    {...profile,url:"https://user@empv.it/enrico/"},
    {...profile,url:"https://example.com/enrico/"},
    {...profile,jsonUrl:"https://example.com/agent/enrico/index.json"},
    {...profile,markdownUrl:"https://empv.it/agent/private/index.md"},
    {...profile,jsonUrl:"https://empv.it/agent/enrico/../private/index.json"}
  ];
  for(const record of variants){
    let requests=0;
    const invalid=createCatalog({fetcher:async url=>{
      requests++;assert.equal(url,"https://empv.it/agent/index.json");
      return Response.json({...base,pages:[record]});
    }});
    await assert.rejects(invalid.document(record.url),/Invalid document URL/);
    assert.equal(requests,1);
  }
});
test("official client over HTTP, public tools and rejected requests",async()=>{
  const server=createHttpServer({catalog:createCatalog({fetcher:fixture})});
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const endpoint=new URL("http://127.0.0.1:"+server.address().port+"/mcp");
  const client=new Client({name:"empv-ci",version:"1.0.0"});
  try{
    await client.connect(new StreamableHTTPClientTransport(endpoint));
    const {tools}=await client.listTools();
    assert.equal(tools.length,6);assert.ok(tools.every(t=>t.annotations?.readOnlyHint===true));
    const result=await client.callTool({name:"search_research",arguments:{language:"en",limit:2}});
    assert.ok(!result.isError);
    const found=JSON.parse(result.content[0].text);assert.equal(found.results.length,2);
    const doc=await client.callTool({name:"get_document",arguments:{url:found.results[0].url}});
    assert.ok(!doc.isError);assert.equal(JSON.parse(doc.content[0].text).url,found.results[0].url);
    const denied=await client.callTool({name:"get_document",arguments:{url:"https://example.com/private"}});
    assert.equal(denied.isError,true);
    const origin=await fetch(endpoint,{method:"POST",headers:{origin:"https://untrusted.example","content-type":"application/json"},body:"{}"});assert.equal(origin.status,403);
    const large=await fetch(endpoint,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({x:"a".repeat(70000)})});assert.equal(large.status,413);
  }finally{await client.close();server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
});
