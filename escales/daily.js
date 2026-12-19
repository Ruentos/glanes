// Le parcours journalier est indépendant des scores du test et du mode libre.
const topics=[
  ['Le final qui divise','défendre la fin controversée d’une série','Le public mérite-t-il une fin heureuse ?','The ending was brave, if by brave we mean leaving every question unanswered.','A neat resolution would have betrayed the uncertainty at the heart of the story.'],
  ['Escale imprévue','convaincre une compagnie de te proposer une solution après une annulation','Un bon d’achat peut-il remplacer un remboursement ?','Passengers were offered a generous voucher, valid only on routes no longer served.','Refunds would leave little money to restore the routes passengers actually need.'],
  ['Le prix de la qualité','négocier le prix d’un produit artisanal avec un acheteur sceptique','Le prix est-il un bon indice de qualité ?','Our customers say they value craftsmanship until they see what it costs.','A premium price can be as much about distribution as it is about skill.'],
  ['Changer de vie','annoncer à un proche que tu envisages de vivre à l’étranger','Faut-il tout planifier avant de partir ?','I had every detail mapped out, except what I would do if I actually liked it there.','The best part of the move was discovering which plans I could afford to abandon.'],
  ['Au-delà des sous-titres','convaincre un ami de regarder un film en version originale','Une traduction peut-elle améliorer une blague ?','The translation was perfectly accurate. Nobody laughed.','Keeping the joke meant changing almost every word of it.'],
  ['Un pari risqué','obtenir le soutien d’un partenaire pour tester une idée nouvelle','Quelle place laisser à l’échec ?','We reward bold ideas, provided someone else has already proved they work.','A small trial costs less than another year spent debating the risks.'],
  ['La ville de demain','défendre la transformation d’une rue commerçante en zone piétonne','Qui doit décider du futur d’un quartier ?','The consultation was open to everyone who could attend at ten on a Tuesday morning.','Shopkeepers welcomed the extra foot traffic but wondered where deliveries would go.']
]
const stages=[
  [5,'Réveiller tes réflexes'],[5,'Expressions en situation'],[5,'Grammaire à voix haute'],[15,'Conversation libre'],
  [10,'Écoute et sous-entendus'],[10,'Défendre l’avis opposé'],[10,'Écrire avec précision'],
  [15,'Lecture croisée'],[15,'Négociation sous pression'],[15,'Changer de registre'],[15,'Synthèse et restitution']
]
const targets=[30,60,120]
const checkpoints={
  C1:['Parler trois minutes sans script et reformuler quand un mot manque','Repérer un sous-entendu et expliquer ce qui le révèle','Défendre une idée puis répondre à deux objections imprévues','Écrire un texte structuré et le corriger après relecture'],
  C2:['Nuancer une position sans perdre le fil sous les interruptions','Restituer fidèlement l’ironie et les réserves de deux sources','Passer du registre familier au registre diplomatique en gardant le sens','Synthétiser deux avis contradictoires dans un texte précis et fluide']
}
function stageName(){return data.aim||'C1'}
function dayPlan(){
  if(lang!=='en')return beginnerPlan()
  const date=today()
  if(data.daily?.date!==date){
    if(data.daily){
      data.journal??={}
      data.journal[data.daily.date]=data.daily
    }
    const cycle=(data.daily?.cycle??-1)+1
    const last=data.daily
    const finished=last?.step>=4
    const revising=last?.revision!=null||(last?.lesson===totalDays-1&&finished)
    const next=last?.lesson==null?0:last.lesson+(finished?1:0)
    data.daily={date,cycle,goal:30,step:0,elapsed:0,notes:{}}
    if(revising){
      const turn=last.revision==null?0:last.revision+Number(finished)
      const marked=(data.toRecall||[]).filter(longCourse)
      // Alterner les hésitations avec des sujets des deux derniers mois.
      const review=marked.length&&turn%2===0?marked[(turn/2)%marked.length]:
        totalDays-56+(turn*17)%56
      data.daily.revision=turn
      setupLesson(data.daily,finished?review:last.lesson)
    }else setupLesson(data.daily,next)
    save()
  }else if(data.daily.lesson==null&&!data.daily.step&&!data.daily.elapsed&&!data.daily.started){
    setupLesson(data.daily,0)
    save()
  }
  return data.daily
}
const minutesAt=n=>stages.slice(0,n).reduce((sum,s)=>sum+s[0],0)
const theme=d=>d.lesson==null?topics[d.cycle%topics.length]:longCourse(d.lesson)?chapters[chapterOf(d.lesson)].topic:lessons[unitOf(d)].topic
function durationPicker(d){
  return '<div class="durations" aria-label="Durée du jour">'+targets.map((m,i)=>
    `<button aria-pressed="${d.goal===m}" onclick="setDuration(${m})">${['30 min','1 h','2 h'][i]}</button>`).join('')+'</div>'
}
function setDuration(m){
  dayPlan().goal=m
  save()
  home()
}
function dailyHome(){
  const d=dayPlan(),done=minutesAt(d.step),finished=done>=d.goal
  const m=monthOf(d.lesson),advancedDay=longCourse(d.lesson)
  return `<header><small>${advancedDay?pathMonths[m][0]:'CAP '+stageName()} · MOIS ${(m||0)+1}/6</small>${button('Mes étapes','milestones()')}</header>
    <h2>${theme(d)[0]}</h2>
    ${d.lesson==null?'':`<small>${d.revision!=null?'RÉVISION '+(d.revision+1):'SÉANCE '+(d.lesson+1)+' / '+totalDays} · ${advancedDay?roundNames[roundOf(d.lesson)]:secondPass(d)?'CHANGEMENT DE RÔLE':'DÉCOUVERTE'}</small>`}
    ${durationPicker(d)}
    <progress class="track" aria-label="Programme validé" value="${Math.min(done,d.goal)}" max="${d.goal}"></progress>
    <p>${d.step} / ${Math.max(d.step,stages.filter((_,i)=>minutesAt(i)<d.goal).length)} activités · ${Math.floor(((d.tracked||0)+d.elapsed)/60000)} min chronométrées</p>
    ${finished?'<h2>Programme terminé !</h2>':button((d.step||d.elapsed?'Reprendre':'Commencer')+' · '+stages[d.step][1]+' →','dailyStep()','primary')}
    ${finished&&done<120?button('Continuer jusqu’à '+(done<60?'1 h':'2 h')+' →','extendDay()','primary'):''}
    <details><summary>Programme du jour</summary>${stages.map(([m,label],i)=>minutesAt(i)<d.goal?`<p class="agenda">${i<d.step?'✓ ':''}${label}<span>${m} min</span></p>`:'').join('')}</details>
    ${d.step>=4&&d.revision==null&&d.lesson%28===27?monthlyReview(d):''}
    ${button(icon('book')+'Explorer les 6 mois','monthMenu()')}`
}
function journal(){
  const d=dayPlan()
  render(`<header>${button('← Carnet','book()')}<small>MON PARCOURS</small></header><h1>Journal de bord</h1>`,'book')
  for(const entry of [d,...Object.values(data.journal||{}).reverse()]){
    const box=document.createElement('details')
    const title=document.createElement('summary')
    title.textContent=entry.date+' · '+(lang==='en'?theme(entry)[0]:beginnerUnit(entry.lesson).title)
    box.append(title)
    const stats=document.createElement('p')
    stats.textContent=entry.step+' activités · '+Math.floor(((entry.tracked||0)+entry.elapsed)/60000)+' min chronométrées'+(entry.rating==null?'':' · '+['Avec de l’aide','Seul, avec des hésitations','À l’aise sans notes'][entry.rating])
    box.append(stats)
    for(const [key,note] of Object.entries(entry.notes)){
      if(!note.trim())continue
      const label=document.createElement('h2'),body=document.createElement('p')
      const step=Number(key.replace('report',''))
      label.textContent=lang==='en'?stages[step][1]:beginnerStages[step]
      body.textContent=note
      body.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere'
      box.append(label,body)
    }
    main.querySelector('nav').before(box)
  }
}
function extendDay(){
  const d=dayPlan()
  d.goal=minutesAt(d.step)<60?60:120
  save()
  dailyStep()
}
function milestones(){
  render(`<header>${button('← Accueil','home()')}<small>OBJECTIF C2</small></header>
    <h1>Mes étapes</h1><p>Ton parcours commence au B2. Coche ce que tu réussis régulièrement sans aide sur plusieurs sujets. Ce bilan personnel ne change pas ton résultat au test.</p>
    ${Object.entries(checkpoints).map(([level,items])=>`<section class="panel"><h2>${level} · ${level==='C1'?'Autonomie':'Maîtrise'}</h2>
      ${items.map((item,i)=>`<label class="criterion"><input type="checkbox" ${data.criteria?.[level+i]?'checked':''} onchange="markCriterion('${level+i}',this.checked)">${item}</label>`).join('')}
      ${button(stageName()===level?'Objectif actuel ✓':'Travailler le '+level,"changeAim('"+level+"')",stageName()===level?'gold':'')}
      </section>`).join('')}`,'book')
}
function markCriterion(k,on){
  data.criteria??={}
  data.criteria[k]=on
  save()
}
function changeAim(level){data.aim=level;save();milestones()}
let activeDay, tick
function clockValue(d){
  return Math.min(stages[d.step][0]*60000,d.elapsed+(d.started?Math.max(0,Date.now()-d.started):0))
}
function pauseDay(){
  clearInterval(tick)
  if(activeDay?.started){
    activeDay.elapsed=clockValue(activeDay)
    delete activeDay.started
    save()
  }
}
function leaveDay(){pauseDay();activeDay=null}
function updateClock(){
  const d=activeDay
  if(!d)return
  const remain=Math.ceil((stages[d.step][0]*60000-clockValue(d))/1000)
  if(!remain){pauseDay()}
  document.querySelector('#clock').textContent=String(Math.floor(remain/60)).padStart(2,'0')+':'+String(remain%60).padStart(2,'0')
  const control=document.querySelector('#toggle')
  control.style.display=remain?'':'none'
  control.textContent=d.started?'Pause':d.elapsed?'Reprendre':'Démarrer'
  document.querySelector('#finishDayStep').textContent=remain?'Valider cette activité':'Temps écoulé · valider →'
}
function toggleDay(){
  const d=activeDay
  if(d.started)pauseDay()
  else{d.started=Date.now();save();tick=setInterval(updateClock,500)}
  updateClock()
}
function finishDayStep(){
  const d=activeDay
  if(!d)return
  leaveDay()
  d.tracked=(d.tracked||0)+d.elapsed
  d.step++
  if(lang!=='en'&&d.step===4&&!data.done.includes(d.lesson))data.done.push(d.lesson)
  d.elapsed=0
  if(!data.days.includes(d.date))data.days.push(d.date)
  if(d.notes['report'+(d.step-1)]?.trim())data.notes=d.notes['report'+(d.step-1)].trim()
  save()
  if(d.date!==today()||[30,60,120].includes(minutesAt(d.step)))home()
  else dailyStep()
}
window.addEventListener('pagehide',pauseDay)
window.addEventListener('pageshow',()=>{if(activeDay)updateClock()})
function dailyCards(ids){
  return ids.map(id=>{
    const [line,task,example,tip]=drill(id)
    return `<section class="panel">${button(icon('sound')+'Écouter','say(drill('+id+')[0],1)','gold')}
      <p>${task}</p><details><summary>Lire la réplique</summary>${line}</details>
      <details><summary>Comparer après avoir parlé</summary>${button(icon('sound')+example,'say(drill('+id+')[2])')}${tip}</details>
      <label class="criterion"><input type="checkbox" ${data.weak?.includes(id)?'checked':''} onchange="flagWord(${id},this.checked)">J’ai cherché mes mots</label></section>`
  }).join('')
}
function flagWord(id,checked){
  const set=new Set(data.weak)
  if(checked)set.add(id)
  else set.delete(id)
  data.weak=[...set]
  save()
}
function dayNotes(key,title){
  return `<label>${title}<textarea data-note="${key}" maxlength="5000" placeholder="Enregistré sur cet appareil"></textarea></label>`
}
function dailyMission(d){
  if(longCourse(d.lesson))return advancedMission(d)
  const [,role,debate]=theme(d)
  const i=d.step
  const assignment=i===3?(secondPass(d)?theme(d)[5]:role):i===5?'débattre de cette question en défendant ensuite le camp opposé. '+debate:
    i===8?role+' avec un interlocuteur réticent qui impose deux contraintes inattendues':
    'présenter une synthèse des arguments précédents et répondre à une objection. '+debate
  const base=baseOf(d)
  const models=[...new Set([...(data.weak||[]).slice(-3),base+1,base+3])]
  const topic=theme(d)
  return [
    "Joue une interlocutrice anglophone chaleureuse. Séance de "+stages[i][0]+" minutes. Objectif : "+assignment+".",
    topic[5]&&i===3&&secondPass(d)?'Interpelle-moi en anglais : '+transfer[unitOf(d)][6]:'',
    topic[5]&&stageName()==='C2'?'Consigne de précision à faire travailler dans cet échange : '+precision[unitOf(d)][0]:'',
    topic[6]&&i===8?'Introduis cette complication après deux échanges : '+topic[6]:'',
    topic[5]&&i===10?'Textes à synthétiser : '+topic[3]+' / '+topic[4]:'',
    stageName()==='C1'?"Je travaille du B2 vers le C1. Aide-moi à reformuler quand je cherche mes mots.":"Je vise le C2. Pousse-moi à préciser les sous-entendus et à changer de registre. Conteste mes arguments avec tact.",
    "Parle en anglais. Pose une seule question à la fois. Attends ma réponse, sans me souffler les mots. Fais-moi parler le plus possible.",
    "Crée des occasions de réutiliser ces tournures : "+models.map(id=>drill(id)[2]).join(' / '),
    "Au mot bilan, donne en français deux corrections, une expression utile et une priorité pour demain. Ne donne pas de score de prononciation.",
    data.notes?'Dernier bilan, comme contexte : '+data.notes:'',
    i===10?'Mes notes : '+[d.notes[6],d.notes[7],d.notes[9]].filter(Boolean).join(' / '):''
  ].join('\n')
}
function voiceTask(d){
  return `<p>Lance le minuteur, copie la mission et colle-la dans ChatGPT. Active le mode vocal. Le décompte continue pendant la conversation.</p>
    <details><summary>Lire ou modifier la mission</summary><textarea id="prompt" aria-label="Mission"></textarea></details>
    ${button('Copier la mission','copyMission(this)')}
    <a target="_blank" rel="noopener noreferrer" href="https://chatgpt.com/">Ouvrir ChatGPT ↗</a>
    ${dayNotes('report'+d.step,'Bilan facultatif · dis « bilan » puis colle la réponse')}
    <details><summary>M’entraîner en solo</summary><p>Alterne les deux rôles. Fais une proposition, invente une objection puis réponds sans reprendre les mêmes mots.</p>${recordControls()}</details>`
}
function dailyStep(){
  const d=dayPlan(),i=d.step
  if(minutesAt(i)>=d.goal)return home()
  if(lang!=='en')return beginnerStep(d)
  const [m,title]=stages[i],base=baseOf(d)
  const [topic,role,debate,a,b]=theme(d)
  const unit=unitOf(d),again=secondPass(d),extra=transfer[unit]
  const stretch=stageName()==='C2'
  const extended=longCourse(d.lesson)
  const challenge=extended?pathMonths[monthOf(d.lesson)][2]:stretch?'Varie le registre, rends l’implicite explicite puis reformule avec une nuance différente.':'Réponds sans script. Si un mot manque, décris ton idée autrement.'
  const oral=[3,5,8,10].includes(i)
  let task
  if(extended){
    task=monthTask(d)
  }else if(i<3){
    const ids=[d.recent,[base+1,base+2,base+5],[base+3,base+6]][i]
    task=(extra&&i===0&&(stretch||again)?precisionTask(unit):'')+
      (again&&i?recall(unit,i):'')+
      (again?`<p>Réponds cette fois du point de vue opposé. Trouve une autre formulation avant de réécouter le modèle.</p>`:'<p>Écoute, réponds à voix haute, puis compare. Rejoue chaque échange en changeant un détail.</p>')+
      dailyCards(ids)+recordControls()
  }else if(oral){
    const mission=i===5||i===10?debate:again&&i===3?theme(d)[5]:'Ta mission · '+role
    task='<h2>'+mission+'</h2>'+
      (again&&i===3?'<p lang="en">'+extra[6]+'</p>':'')+
      (i===8&&extra?'<p>Imprévu · '+theme(d)[6]+'</p>':'')+
      (i===3&&extra?'<details><summary>Échauffement en solo</summary>'+dailyCards([base+9])+'</details>':'')+voiceTask(d)
  }else if(i===4){
    task='<p>Écoute deux fois. Résume le sous-entendu en anglais, puis imite le rythme de la réplique. Change de voix si ton appareil le permet.</p>'+dailyCards([base+8])+button('Choisir la voix','voicesMenu()')+recordControls()
  }else{
    const instructions={
      6:'Rédige un avis de '+(stretch?'130 à 160':'80 à 100')+' mots. Donne un exemple et anticipe une objection.',
      7:'Compare les deux points de vue. Explique ce que chaque auteur laisse entendre puis résume leur désaccord en anglais.',
      9:'Réécris ton avis pour un ami puis pour un comité. Garde la même position et change le ton, les verbes et le degré de certitude.'
    }
    task=`<h2>${debate}</h2><p>${again&&i===6?extra[7]:instructions[i]}</p>${extra&&i===9?precisionTask(unit):''}
      ${i===7?`<section class="panel"><p lang="en">${a}</p><p lang="en">${b}</p>${extra?'<details><summary>Comparer mon analyse</summary>'+extra[8]+'</details>':''}</section>`:''}
      ${i===9?'<details><summary>Relire mon avis</summary><p id="previous"></p></details>':''}
      ${dayNotes(i,'Ton texte en anglais')}
      <details><summary>Relire et améliorer</summary>Vérifie les temps et les prépositions. Remplace un mot vague par un verbe précis et lis le texte à voix haute.</details>`
  }
  showTimedStep(d,title,extended?pathMonths[monthOf(d.lesson)][0]:stageName(),topic+' · '+challenge,task,oral?dailyMission(d):null)
  const verify=document.querySelector('#verifyMissing')
  if(verify)verify.onclick=()=>checkMissing(i===1?exchange(d.lesson).key:grammarWeeks[(monthOf(d.lesson)-1)*4+roundOf(d.lesson)][1])
}
function showTimedStep(d,title,level,description,task,prompt){
  render(`<header>${button('← Accueil','home()')}<small>${level} · ${stages[d.step][0]} MIN</small></header>
    <h1>${title}</h1><p>${description}</p>
    <div class="row stopwatch"><strong id="clock"></strong><button id="toggle" onclick="toggleDay()"></button></div>
    ${task}<button class="primary" id="finishDayStep" onclick="finishDayStep()"></button>`)
  activeDay=d
  for(const field of main.querySelectorAll('[data-note]')){
    const name=field.dataset.note
    field.value=d.notes[name]||''
    field.oninput=()=>{d.notes[name]=field.value;save()}
  }
  const previous=document.querySelector('#previous')
  if(previous)previous.textContent=d.notes[6]||'Aucun texte saisi.'
  if(prompt)document.querySelector('#prompt').value=prompt
  updateClock()
}
