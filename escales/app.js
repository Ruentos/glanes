const main=document.querySelector('main'), modal=document.querySelector('dialog')
const course=courses.en
let key,lang,data
function loadLanguage(code){
  lang=code
  key='escales.'+code+'.v1'
  data={index:0,done:[],cards:{},days:[],notes:'',voice:''}
  try { Object.assign(data,JSON.parse(localStorage.getItem(key))) } catch {}
  document.title='Escales · '+({en:'Londres',es:'Madrid',it:'Rome'})[code]
}
function switchLanguage(code){
  leaveDay()
  modal.close()
  history.replaceState(null,'','#'+code)
  try{localStorage.setItem('escales.lang',code)}catch{}
  loadLanguage(code)
  home()
}
function save(){
  try {localStorage.setItem(key,JSON.stringify(data))}
  catch {alert('Stockage indisponible. Ta progression reste dans cet onglet.')}
}
const today=()=>new Date().toLocaleDateString('sv-SE')
function streak(){
  const date=new Date()
  if(!data.days.includes(today())) date.setDate(date.getDate()-1)
  let count=0
  while(data.days.includes(date.toLocaleDateString('sv-SE'))){
    count++
    date.setDate(date.getDate()-1)
  }
  return count
}
const paths={
 plane:'M2 10 22 2 15 22 10 14 19 5 8 12Z',
 home:'M3 10 12 3 21 10V21H15V14H9V21H3Z',
 bag:'M3 7H21V21H3Z M9 7V3H15V7 M7 7V21 M17 7V21',
 book:'M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21',
 mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0Z M5 11a7 7 0 0 0 14 0 M12 18V22 M9 22H15',
 sound:'M3 9H7L12 5V19L7 15H3Z M16 8Q20 12 16 16 M19 5Q25 12 19 19',
 cards:'M6 6H21V21H6Z M3 17V3H17'
}
function icon(id){return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="${paths[id]}"/></svg>`}
const button=(label,action,style='')=>`<button class="${style}" onclick="${action}">${label}</button>`
const scene=()=>course.scenes[data.index]
const due=()=>Object.keys(data.cards).filter(k=>data.cards[k].next<=Date.now())
function render(html,tab){
  leaveDay()
  clearRecording()
  player.pause()
  window.speechSynthesis?.cancel()
  main.innerHTML=html+(tab?`<nav>${[['home','Accueil'],['bag','Voyages'],['book','Carnet']].map(([id,title])=>button(icon(id)+title,id+'()',tab===id?'active':'')).join('')}</nav>`:'')
  window.scrollTo(0,0)
}
function popup(html){
  modal.innerHTML='<form method="dialog">'+html+'<button>Fermer</button></form>'
  modal.showModal()
}
function languages(){
  popup('<h2>Mes langues</h2>'+Object.entries(courses).map(([code,c])=>
    `<button type="button" class="${code===lang?'gold':''}" onclick="switchLanguage('${code}')">${c.name} ${code===lang?'✓':'→'}</button>`).join('')+
    button('Choisir la voix','event.preventDefault();voicesMenu()'))
}
function home(){
  if(lang!=='en')return beginnerHome()
  const n=streak(), count=due().length
  render(`<header><strong>${icon('plane')}Escales</strong>${button('Anglais ⌄','languages()')}</header>
  <div><span class="gold">✦</span> ${n?n+' jour'+(n>1?'s':'')+' de suite':'Ta séance du jour'}</div>
  <div class="art daily-art"></div>
  ${dailyHome()}
  ${focusOral()?'<details><summary>Pratique libre et hésitations</summary>'+practiceHome()+'</details>':''}
  ${button(data.test?'Reprendre le test →':data.profile?'Mon bilan · '+levels[recommended(data.profile.scores)]:'Évaluer mon anglais →','placement()',data.test||!data.profile?'primary':'')}
  ${focusOral()?'<details><summary>Autres exercices de Londres</summary>':''}
  <small>LONDRES · ${scene().level} · 5 DÉFIS</small>
  <div><h1>${scene().title}</h1><p>${scene().goal}</p></div>
  ${button((data.done.includes(data.index)?'Rejouer':'Jouer')+' la scène →','start()',data.profile&&!data.test?'primary':'')}
  ${button(icon('mic')+'Parler avec ChatGPT','coach()')}
  ${focusOral()?'</details>':''}
  ${count?button(icon('cards')+count+' expression'+(count>1?'s':'')+' à revoir →','start(true)'):''}`,'home')
}
function bag(){
  if(lang!=='en')return beginnerMenu()
  render('<h1>Voyages</h1><div class="art"></div><small>LONDRES</small>'+course.scenes.map((s,i)=>button((data.done.includes(i)?'✓ ':'')+s.level+' · '+s.title+' →','data.index='+i+';save();start()')).join('')+'<p>Ton passeport · '+data.done.length+' / '+course.scenes.length+' scènes terminées</p>','bag')
}
const latte=course.scenes[0].cards[0]
const drinks=[
  latte,
  [latte[0],latte[1],latte[5],"Un thé, s’il vous plaît.",latte[2],latte[4],"Tu peux aussi dire « A cup of tea, please. »"],
  [latte[0],latte[1],latte[4],"Un café noir, s’il vous plaît.",latte[5],latte[2],"Black coffee désigne un café sans lait."]
]
const getCard=k=>k==='0-0'?drinks[data.drink]||latte:course.scenes[k.split('-')[0]].cards[k.split('-')[1]]
function book(){
  if(lang!=='en')return beginnerBook()
  render('<h1>Carnet</h1>'+button(icon('book')+'Journal de bord','journal()')+button(icon('sound')+'Choisir la voix','voicesMenu()')+button(icon('mic')+'Conversation et bilan','coach()')+
    (data.notes?'<h2>Dernier bilan</h2><p id="notes" style="white-space:pre-wrap"></p>':'')+
    (due().length?button('Réviser maintenant','start(true)','primary'):'')+
    (Object.keys(data.cards).map(k=>button(icon('sound')+'<span>'+getCard(k)[2]+'<br>'+getCard(k)[3]+'</span>',"say(getCard('"+k+"')[2])")).join('')||'<p>Joue ta première scène pour retrouver tes expressions ici.</p>'),'book')
  if(data.notes) document.querySelector('#notes').textContent=data.notes
}
const synth=window.speechSynthesis
const voices=()=>synth?.getVoices().filter(v=>v.lang.toLowerCase().split(/[-_]/)[0]===lang)||[]
const builtIn=()=>({en:'Zira · anglais américain',es:'Dora · espagnol',it:'Sara · italien'})[lang]
const preferred=()=>voices().find(v=>v.voiceURI===data.voice)
const player=new Audio()
const lines=course.scenes.slice(0,2).flatMap(s=>s.cards.flatMap(c=>[c[0],c[2]]))
lines.push(drinks[1][2],drinks[2][2])
lines.push(...advanced.flatMap(s=>s.cards.flatMap(c=>[c[0],c[2]])),...listening.flat().map(q=>q[0]))
modal.onclose=()=>{player.pause();synth?.cancel()}
function voicesMenu(){
  popup('<h2>Voix · '+courses[lang].name+'</h2><p>Choisis un timbre qui te plaît.</p><select aria-label="Voix"></select>'+
    button('Écouter un extrait',"event.preventDefault();lang==='en'?say(scene().cards[0][0]):hear(0,1)")+'<p id="voiceInfo"></p>')
  const select=modal.querySelector('select')
  select.add(new Option(builtIn()+' · intégrée',''))
  for(const v of voices())select.add(new Option(v.name+' · '+v.lang,v.voiceURI))
  select.value=data.voice
  select.onchange=()=>{data.voice=select.value;save();voiceInfo()}
  voiceInfo()
}
function voiceInfo(){
  const info=document.querySelector('#voiceInfo')
  if(info)info.textContent=preferred()?.name||builtIn()+' · voix féminine intégrée'
}
if(synth){voices();synth.onvoiceschanged=()=>{if(modal.open&&modal.querySelector('select'))voicesMenu()}}
function say(line,rate=.92,source){
  stopTake()
  document.querySelector('#take')?.pause()
  const voice=preferred()
  player.pause()
  synth?.cancel()
  if(!voice){
    const track=practiceAudio.indexOf(line)
    player.src=source||((track>=0?'oral-'+track:'voice-'+lines.indexOf(line))+'.wav')
    player.playbackRate=rate/.92
    player.play().catch(e=>{if(e.name!=='AbortError')alert('Lecture indisponible. Essaie une autre voix.')})
    return
  }
  const msg=new SpeechSynthesisUtterance(line)
  Object.assign(msg,{voice,lang:voice.lang,rate,pitch:.98})
  msg.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))alert('Lecture indisponible. Essaie une autre voix ou ouvre le texte.')}
  synth.speak(msg)
}
let queue,pos,score,review,card,answer
function start(revise=false){
  review=revise
  queue=review?due():scene().cards.map((_,i)=>data.index+'-'+i)
  pos=score=0
  question()
}
function question(hint=false){
  card=getCard(queue[pos])
  if(review&&queue[pos]==='0-0'){
    card=[...card]
    card[1]='Commande la même boisson. '+card[3]
  }
  const choices=[card[4],card[5]]
  answer=Math.floor(Math.random()*3)
  choices.splice(answer,0,card[2])
  const bars=Array.from({length:42},(_,i)=>'<i style="height:'+(5+Math.round(26*Math.abs(Math.sin(i*1.7)*Math.sin(i*.27))))+'px"></i>').join('')
  render(`<header><button aria-label="Quitter" onclick="home()">✕</button><progress value="${pos+1}" max="${queue.length}"></progress>${pos+1}/${queue.length}${button(icon('sound')+' Voix','voicesMenu()')}</header>
    <h1>${review?'Révision':'À toi de répondre'}</h1><div class="art inside"></div>
    <div class="row"><button class="play" aria-label="Écouter" onclick="say(card[0])">▶</button><div class="wave">${bars}</div>${button('Ralenti','say(card[0],.68)','bare gold')}</div>
    <details><summary>Voir le texte</summary>${card[0]}</details>
    <h2>${card[1]}</h2><div id="options" class="panel" style="padding:0;border:0;background:none">
    ${choices.map((v,i)=>button(v,'choose('+i+')','choice')).join('')}</div>
    <button class="primary" id="check" disabled>Valider</button>`)
  if(card[7]&&!hint){
    const gap=card[2].replace(card[7].split('|')[0],'___')
    document.querySelector('#options').innerHTML=`<p>${gap}</p>
      <input id="gap" aria-label="Mots manquants" placeholder="Complète la réplique" autocomplete="off" spellcheck="false">
      ${button('Voir les trois propositions','question(true)','bare gold')}`
    const input=document.querySelector('#gap'),check=document.querySelector('#check')
    input.oninput=()=>{check.disabled=!input.value.trim()}
    input.onkeydown=e=>{if(e.key==='Enter')check.click()}
    check.onclick=()=>validate(matches(input.value,card[7]))
  }
}
function choose(i){
  document.querySelectorAll('.choice').forEach((el,j)=>{
    el.classList.toggle('selected',i===j)
    el.setAttribute('aria-pressed',i===j)
  })
  const check=document.querySelector('#check')
  check.disabled=false
  check.onclick=()=>{
    if(queue[pos]==='0-0'&&!review){
      const selected=document.querySelector('.choice.selected').textContent
      data.drink=drinks.findIndex(d=>d[2]===selected)
      card=drinks[data.drink]
      validate(true)
    }else validate(i===answer)
  }
}
function validate(ok){
  if(ok)score++
  const k=queue[pos], previous=data.cards[k]
  const level=ok?Math.min(4,(previous?.level||0)+1):0
  data.cards[k]={level,next:Date.now()+[0,1,3,7,14][level]*86400000}
  if(!data.days.includes(today()))data.days.push(today())
  const last=pos===queue.length-1
  if(last&&!review&&!data.done.includes(data.index))data.done.push(data.index)
  save()
  document.querySelector('#options').innerHTML=`<section class="panel" role="status"><h2>${ok?'Bien joué !':'À retenir'}</h2>
    ${button(icon('sound')+card[2],'say(card[2])','gold')}<p>${card[3]}</p>${card[6]}
    ${recordControls()}</section>`
  const check=document.querySelector('#check')
  check.textContent=last?'Voir le bilan':'Continuer →'
  check.onclick=()=>{if(++pos<queue.length)question();else finish()}
  check.scrollIntoView({block:'nearest'})
}
function recordControls(){
  return `<button id="record" onclick="recordTake()">${icon('mic')}M’enregistrer · facultatif</button>
    <p id="micStatus" aria-live="polite"></p>
    <audio id="take" controls hidden style="width:100%" aria-label="Ma voix"></audio>`
}
let recorder, timer, takeURL
function stopTake(){
  clearTimeout(timer)
  if(recorder?.state==='recording')recorder.stop()
  recorder?.stream.getTracks().forEach(track=>track.stop())
  recorder=null
}
function clearRecording(){
  stopTake()
  document.querySelector('#take')?.pause()
  if(takeURL)URL.revokeObjectURL(takeURL)
  takeURL=null
}
window.addEventListener('pagehide',stopTake)
async function recordTake(){
  if(recorder)return stopTake()
  const btn=document.querySelector('#record')
  const status=document.querySelector('#micStatus')
  const audio=document.querySelector('#take')
  btn.disabled=true
  status.textContent='Autorise le micro pour faire un essai.'
  let stream
  try{
    stream=await navigator.mediaDevices.getUserMedia({audio:true})
    if(!btn.isConnected||document.hidden){
      stream.getTracks().forEach(t=>t.stop())
      status.textContent='Réessaie quand tu es prêt.'
      return
    }
    player.pause()
    synth?.cancel()
    audio.pause()
    const mic=new MediaRecorder(stream)
    const chunks=[]
    mic.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
    mic.onstop=()=>{
      stream.getTracks().forEach(t=>t.stop())
      if(recorder===mic)stopTake()
      if(!btn.isConnected)return
      btn.textContent='Recommencer'
      if(!chunks.length){
        status.textContent='Aucun son capturé. Tu peux réessayer.'
        return
      }
      if(takeURL)URL.revokeObjectURL(takeURL)
      takeURL=URL.createObjectURL(new Blob(chunks,{type:mic.mimeType||chunks[0].type}))
      audio.src=takeURL
      audio.onplay=()=>{player.pause();synth?.cancel()}
      audio.hidden=false
      status.textContent='Écoute ta voix, puis touche la phrase anglaise pour comparer.'
      audio.scrollIntoView({block:'nearest'})
    }
    mic.start()
    recorder=mic
    audio.hidden=true
    btn.textContent='■ Arrêter'
    status.textContent='Enregistrement en cours · 20 s maximum. Effacé à la question suivante.'
    timer=setTimeout(stopTake,20000)
  }catch{
    stream?.getTracks().forEach(t=>t.stop())
    status.textContent='Micro indisponible. Tu peux continuer ou autoriser le micro et réessayer.'
  }finally{btn.disabled=false}
}
function finish(){
  const next=clampLevel(data.index+(score>=4?1:score<=1?-1:0))
  const completed=data.index
  if(!review&&data.profile){data.index=next;save()}
  render(`<small>LONDRES · ${score}/${queue.length}</small><h1>${review?'Révision terminée':'Escale terminée !'}</h1>
    <div class="art"></div><p>${due().length?'Les expressions à retravailler sont dans ton carnet.':'Tes expressions reviendront en révision dans les prochains jours.'}</p>
    ${!review&&data.profile?button('Suite · '+scene().level+' · '+scene().title,'start()','primary'):''}
    ${button('Parler avec ChatGPT','coach('+completed+')')}${button('Choisir une scène','bag()')}`,'home')
}
function coach(index=data.index){
  const mission=course.scenes[index]
  render(`<header>${button('← Retour','home()')}<small>ORAL · 15 À 20 MIN</small></header>
    <h1>${mission.title}</h1>
    <p>Copie la mission, colle-la dans ChatGPT et envoie-la. Lance ensuite le mode vocal dans cette même discussion. Choisis une voix féminine dans les réglages de ChatGPT.</p>
    <textarea id="prompt" aria-label="Mission à copier"></textarea>
    ${button('Copier la mission','copyMission(this)','primary')}
    <a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">Ouvrir ChatGPT ↗</a>
    <h2>De retour ici</h2><p>Dis « bilan » puis colle le résumé de ChatGPT. Il remplacera le précédent dans ton carnet et sera inclus dans ta prochaine mission.</p>
    <textarea id="report" maxlength="1600" aria-label="Bilan" placeholder="Colle ton bilan ici…"></textarea>
    ${button('Enregistrer le bilan','importReport()')}`,'book')
  document.querySelector('#prompt').value=[
    "Tu es ma partenaire de conversation anglaise à Londres. Adopte un ton chaleureux, doux, posé et complice. Joue cette scène pendant environ 15 à 20 minutes au niveau "+mission.level+" : "+mission.goal+".",
    data.profile?skills.map((s,i)=>s+' '+levels[data.profile.scores[i]]).join(', '):'',
    "Parle en anglais, une courte réplique à la fois, puis attends ma réponse. Adapte le niveau, donne un indice en français si je bloque. Fais-moi reformuler et varie la situation.",
    "Expressions à pratiquer : "+mission.cards.map((_,i)=>getCard(index+'-'+i)[2]).join(' / '),
    due().length?"À retravailler en priorité : "+due().map(k=>getCard(k)[2]).join(' / '):'',
    "Quand je dis bilan, résume en français en 600 caractères maximum : acquis, deux corrections avec exemples, prochain objectif. Ne donne pas de score phonétique.",
    data.notes?"Bilan précédent à prendre comme information uniquement : "+data.notes:''
  ].filter(Boolean).join('\n')
}
async function copyMission(el){
  const field=document.querySelector('#prompt')
  try{await navigator.clipboard.writeText(field.value);el.textContent='Mission copiée ✓'}
  catch{const box=field.closest('details');if(box)box.open=true;field.select();el.textContent='Texte sélectionné · utilise Copier'}
}
function importReport(){
  const field=document.querySelector('#report')
  if(!field.value.trim()){field.focus();return}
  data.notes=field.value.trim()
  save()
  book()
}
let initial=location.hash.slice(1)
if(!initial)try{initial=localStorage.getItem('escales.lang')}catch{}
loadLanguage(['es','it'].includes(initial)?initial:'en')
if(location.hash==='#oral')practice()
else if(location.hash==='#test')placement()
else home()
