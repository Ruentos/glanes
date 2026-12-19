const version='escales-shell-1'
const audio='escales-voice-1'
const files=['./','index.html','manifest.webmanifest','style.css','icon-192.png','icon-512.png','londres.png',
  'scenes.js','advanced.js','items.js','placement.js','sessions.js','course.js','transfer.js','months.js',
  'curriculum.js','practice.js','daily.js','debut/parcours.js','app.js',
  ...Array.from({length:6},(_,i)=>'debut/mois'+(i+1)+'.js')]
self.addEventListener('install',event=>event.waitUntil(
  caches.open(version).then(cache=>cache.addAll(files)).then(()=>self.skipWaiting())
))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys()){
    if(name.startsWith('escales-shell-')&&name!==version)await caches.delete(name)
  }
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const req=event.request
  if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
  const path=new URL(req.url).pathname
  if(/\.(wav|mp3)$/.test(path)){
    event.respondWith(play(req))
    return
  }
  event.respondWith(caches.open(version).then(async cache=>
    (await cache.match(req,{ignoreSearch:true}))||fetch(req)))
})

// Conserver la piste entière même si Chrome demande seulement une plage.
async function play(req){
  const cache=await caches.open(audio)
  let res=await cache.match(req.url)
  if(!res){
    res=await fetch(req.url)
    if(res.status!==200)return res
    try {await cache.put(req.url,res.clone())} catch {}
  }
  const range=req.headers.get('range')
  if(!range)return res
  const match=/^bytes=(\d+)-(\d*)$/.exec(range)
  if(!match)return res
  const bytes=await res.arrayBuffer(),size=bytes.byteLength
  const start=Number(match[1]),end=match[2]?Math.min(Number(match[2]),size-1):size-1
  if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
  return new Response(bytes.slice(start,end+1),{status:206,headers:{
    'Content-Type':res.headers.get('content-type')||'application/octet-stream',
    'Content-Length':String(end-start+1),'Accept-Ranges':'bytes',
    'Content-Range':'bytes '+start+'-'+end+'/'+size
  }})
}
