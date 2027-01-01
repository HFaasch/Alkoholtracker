/* Ersetzt den Speicher von claude.ai durch den Speicher dieses Browsers. Es gibt keine Verbindung nach außen. */
{
const K='alkoholtracker.daten.v1',subs=new Set();
const read=()=>{const t=localStorage.getItem(K);return t?JSON.parse(t):{}};
let tm;const fire=()=>{clearTimeout(tm);tm=setTimeout(()=>subs.forEach(f=>f()),20)};
const change=async f=>{const s=read();f(s);localStorage.setItem(K,JSON.stringify(s));fire()};
const metadata={fromCache:false,hasPendingWrites:false};
const watch=(f,err)=>{const g=()=>{try{f(read())}catch(e){err?.(e)}};subs.add(g);setTimeout(g);return()=>subs.delete(g)};
const db={
 doc:p=>({set:v=>change(s=>{s[p]=v}),delete:()=>change(s=>{delete s[p]}),onSnapshot:(n,e)=>watch(s=>n({exists:p in s,data:()=>s[p],metadata}),e)}),
 collection:p=>({onSnapshot:(n,e)=>watch(s=>n({docs:Object.keys(s).filter(k=>k.startsWith(p+'/')).map(k=>({id:k.slice(p.length+1),data:()=>s[k]})),metadata}),e)})};
const downloads={save:async({filename,data})=>{
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:filename.endsWith('.csv')?'text/csv':'application/json'}));a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}};
window.claude={use:async n=>({db,downloads,user:{id:async()=>'ich'}})[n]??null};
addEventListener('storage',e=>{if(e.key===K)fire()});
navigator.storage?.persist?.().catch(()=>{});
addEventListener('DOMContentLoaded',()=>{document.getElementById('bhint').textContent='Deine Einträge liegen nur auf diesem Gerät. Gehen das Handy oder die Browserdaten verloren, sind auch sie weg. Speichere deshalb ab und zu eine Sicherung: Sie enthält alle Einträge, Getränke und Einstellungen.'});
if('serviceWorker'in navigator&&location.protocol.startsWith('http')){
 const sw=navigator.serviceWorker,alt=!!sw.controller;let neu=false;
 /* Neue Version übernehmen, sobald kein Formular offen und nichts eingetippt ist */
 const laden=()=>{if(neu&&!document.querySelector('dialog[open]')&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)&&!document.getElementById('b-text').value){neu=false;location.reload()}};
 sw.addEventListener('controllerchange',()=>{if(alt){neu=true;laden()}});setInterval(laden,3000);
 sw.register('sw.js').then(r=>document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})).catch(()=>{});
}
}
