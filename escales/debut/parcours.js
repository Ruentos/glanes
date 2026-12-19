// Une semaine = un thème, deux repères linguistiques et sept dialogues.
// Chaque ligne contient les deux répliques en français, espagnol puis italien.
const debutWeeks=[]
const beginnerMonths=[
  ['Premiers mots','Départ de zéro','Salue quelqu’un, présente-toi, commande une boisson et demande de répéter.'],
  ['Ma vie quotidienne','Vers A1','Décris ta journée, tes goûts et ton quartier en phrases simples.'],
  ['En voyage','Objectif A1','Achète un billet, réserve une chambre et commande un repas sans lire.'],
  ['Hier et demain','Vers A2','Raconte ta journée d’hier et propose une sortie pour demain.'],
  ['Décider ensemble','Vers A2','Compare deux options, demande un service et explique un problème.'],
  ['Prendre la parole','Objectif A2','Raconte une sortie, donne ton avis et relance ton interlocuteur.']
]
const beginnerStages=['Découvrir le dialogue','Retrouver les mots','Construire une phrase','Conversation guidée','Dictée et écoute','Inverser les rôles','Écrire un message','Relire les dialogues','Imprévu en voyage','Réécrire de mémoire','Mon défi oral']
function beginnerUnit(n){
  const {week,lines}=debutWeeks[Math.floor(n/7)]
  const row=lines[n%7],offset=lang==='es'?2:4
  return {title:week[0],tip:week[offset/2],fr:row.slice(0,2),text:row.slice(offset,offset+2)}
}
function hear(n,side,slow=false){
  say(beginnerUnit(n).text[side],slow ? .69 : .92,'debut/'+lang+'/'+(2*n+side)+'.mp3')
}
function beginnerPlan(){
  if(data.daily?.date===today())return data.daily
  const last=data.daily
  if(last){
    data.journal??={}
    data.journal[last.date]=last
  }
  const done=last?.step>=4
  const cycle=(last?.cycle??-1)+1
  const next=last?last.lesson+Number(done):0
  const revision=!!last?.revision||next>=168
  const weak=data.toRecall||[]
  const lesson=revision&&done?(weak.length?weak[cycle%weak.length]:cycle*23%168):next
  data.daily={date:today(),cycle,lesson,revision,goal:30,step:0,elapsed:0,notes:{}}
  save()
  return data.daily
}
function beginnerHome(){
  const d=dayPlan(),n=d.lesson,month=monthOf(n),done=minutesAt(d.step),finished=done>=d.goal
  const [name,level,objective]=beginnerMonths[month]
  render(`<header><strong>${icon('plane')}Escales</strong>${button(courses[lang].name+' ⌄','languages()')}</header>
    <div class="art inside"></div>
    <small>${lang==='es'?'MADRID':'ROME'} · MOIS ${month+1}/6 · ${level}</small>
    <h1>${beginnerUnit(n).title}</h1>
    <p>${d.revision?'Révision':"Séance "+(n+1)+" / 168"} · ${name}</p>
    ${durationPicker(d)}
    <progress class="track" aria-label="Programme validé" value="${Math.min(done,d.goal)}" max="${d.goal}"></progress>
    <p>${d.step} activités terminées · ${Math.floor(((d.tracked||0)+d.elapsed)/60000)} min chronométrées</p>
    ${finished?(lang==='it'?'<h2>Complimenti!</h2>':'<h2>¡Bravo!</h2>'):button((d.step||d.elapsed?'Reprendre':'Commencer')+' · '+beginnerStages[d.step]+' →','dailyStep()','primary')}
    ${finished&&done<120?button('Continuer jusqu’à '+(done<60?'1 h':'2 h')+' →','extendDay()','primary'):''}
    ${d.step>=4&&!d.revision&&n%28===27?`<section class="panel"><h2>Bilan du mois</h2><p>${objective}</p>${recordControls()}${['Avec de l’aide','Seul, avec des hésitations','À l’aise sans notes'].map((t,j)=>button((d.rating===j?'✓ ':'')+t,'rateMonth('+j+')')).join('')}</section>`:''}
    <details><summary>Programme du jour</summary>${beginnerStages.map((label,i)=>minutesAt(i)<d.goal?`<p class="agenda">${i<d.step?'✓ ':''}${label}<span>${stages[i][0]} min</span></p>`:'').join('')}</details>
    ${button(icon('book')+'Explorer les 6 mois','beginnerMenu()')}`,'home')
}
function beginnerMenu(){
  const current=dayPlan().lesson
  render(`<header>${button('← Accueil','home()')}<small>${courses[lang].name}</small></header>
    <h1>Mes six mois</h1><p>Ouvre une semaine pour écouter ses sept dialogues sans déplacer ta séance du jour.</p>
    ${beginnerMonths.map(([name,level,goal],m)=>`<details class="panel" ${monthOf(current)===m?'open':''}>
      <summary>Mois ${m+1} · ${name}</summary><small>${level}</small><p>${goal}</p>
      ${debutWeeks.slice(m*4,m*4+4).map(({week},i)=>button((Math.floor(current/7)===m*4+i?'✦ ':'')+week[0]+' →','beginnerWeek('+(m*4+i)+')')).join('')}</details>`).join('')}`,'bag')
}
function beginnerWeek(w){
  render(`<header>${button('← Parcours','beginnerMenu()')}${button('Voix','voicesMenu()')}</header>
    <h1>${debutWeeks[w].week[0]}</h1><p>${beginnerUnit(7*w).tip}</p>
    ${debutWeeks[w].lines.map((_,j)=>'<small>JOUR '+(7*w+j+1)+'</small>'+dialogue(7*w+j)).join('')}${recordControls()}`,'bag')
}
function beginnerBook(){
  const seen=[...new Set([...(data.toRecall||[]),...data.done.slice().reverse()])]
  render(`<h1>Carnet · ${courses[lang].name}</h1>
    ${button(icon('book')+'Journal de bord','journal()')}${button(icon('sound')+'Choisir la voix','voicesMenu()')}
    <p>${data.done.length} / 168 dialogues terminés · ${data.toRecall?.length||0} à revoir</p>
    ${seen.map(n=>`<details><summary>${data.toRecall?.includes(n)?'✦ ':''}${beginnerUnit(n).fr[1]}</summary>${dialogue(n)}</details>`).join('')}`,'book')
}
function dialogue(n){
  const u=beginnerUnit(n)
  return `<section class="panel">${u.text.map((line,i)=>`<div class="row">
    ${button(icon('sound')+'<span lang="'+lang+'">'+line+'</span>','hear('+n+','+i+')','gold')}
    <button class="bare" onclick="hear(${n},${i},true)" aria-label="Ralenti ${i+1}">0,75×</button></div><p>${u.fr[i]}</p>`).join('')}
    <label class="criterion"><input type="checkbox" ${data.toRecall?.includes(n)?'checked':''} onchange="markExchange(${n},this.checked)">À revoir</label></section>`
}

function beginnerMission(d,task){
  const n=d.lesson,m=monthOf(n),u=beginnerUnit(n)
  const examples=[...new Set([n,Math.max(0,n-1),...(data.toRecall||[]).slice(-2)])]
  return [
    'Sois ma partenaire de conversation en '+(lang==='es'?'espagnol d’Espagne':'italien')+'. Ton ton est doux et encourageant. Je suis francophone, niveau '+beginnerMonths[m][1]+'.',
    'Pendant '+stages[d.step][0]+' minutes, travaille ce thème : '+u.title+'. '+task,
    m===0?'Je pars de zéro. Donne le sens en français, prononce quelques mots lentement et laisse-moi répéter. Fais varier un seul mot à la fois.':'Ajuste la difficulté à mes réponses. Aide-moi en français si je bloque.',
    'Une réplique à la fois puis attends ma réponse. Corrige une seule chose et invite-moi à réessayer. Ne suppose pas que je connais d’autres langues.',
    'Dialogues étudiés : '+examples.map(id=>beginnerUnit(id).text.join(' / ')).join(' ; '),
    'Quand je dis bilan, donne en français un acquis, une correction et une phrase à revoir.',
    data.notes?'Dernier bilan : '+data.notes:''
  ].join('\n')
}
function cleanAnswer(s){
  return normalize(s).normalize('NFC').replace(/[¿¡.,!?;:«»…]/g,'').trim()
}
function checkBeginner(){
  const field=document.querySelector('#typed')
  const target=beginnerUnit(activeDay.lesson).text[activeDay.step===4?0:1]
  const actual=cleanAnswer(field.value),expected=cleanAnswer(target)
  const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  document.querySelector('#verdict').textContent=!actual?'Essaie quelques mots.':actual===expected?'Exact ! Répète à voix haute.':plain(actual)===plain(expected)?'Presque ! Regarde les accents. '+target:'Compare avec le modèle puis réessaie. '+target
}
function wordHelp(answer,open){
  const words=answer.split(' ')
  if(words.length<2)return ''
  for(let i=words.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[words[i],words[j]]=[words[j],words[i]]
  }
  if(words.join(' ')===answer)words.push(words.shift())
  return `<details ${open?'open':''}><summary>Construire avec les mots</summary>
    <div class="word-help">${words.map(w=>`<button onclick="addWord(this)" lang="${lang}">${w}</button>`).join('')}</div>
    ${button('Repartir de zéro','resetWords()','bare')}</details>`
}
function addWord(btn){
  const input=document.querySelector('#typed')
  input.value=(input.value.trim()+' '+btn.textContent).trim()
  btn.disabled=true
  document.querySelector('#verdict').textContent=''
}
function resetWords(){
  document.querySelector('#typed').value=''
  document.querySelector('#verdict').textContent=''
  main.querySelectorAll('.word-help button').forEach(btn=>btn.disabled=false)
}
function beginnerStep(d){
  const n=d.lesson,i=d.step,u=beginnerUnit(n),m=monthOf(n)
  const weak=(data.toRecall||[]).filter(id=>id!==n)
  const previous=weak.length?weak[n%weak.length]:n>0?n-(n>=7?7:1):null
  const promptTasks={
    3:'Joue le dialogue du jour avec moi, puis change un détail.',
    5:'Inverse nos rôles. Aide-moi à poser la question, puis réponds.',
    8:'Introduis un imprévu simple lié au thème, comme un changement de lieu. Propose deux choix.',
    10:'Fais-moi réutiliser les expressions vues sans afficher les réponses. Termine par une mise en situation.'
  }
  let task='',prompt=null
  if(i===0){
    task='<p>Touche les phrases en couleur. Écoute deux fois, puis répète les deux rôles.</p>'+dialogue(n)+recordControls()+
      (previous!=null?'<details><summary>Rappel · '+beginnerUnit(previous).fr[1]+'</summary>'+dialogue(previous)+'</details>':'')
  }else if(i===1){
    const choices=[...new Set([n,...Array.from({length:7},(_,j)=>n-n%7+j)])]
      .filter((id,j,arr)=>arr.findIndex(x=>beginnerUnit(x).fr[1]===beginnerUnit(id).fr[1])===j).slice(0,3)
    const pick=Math.floor(Math.random()*choices.length)
    choices.splice(pick,0,choices.shift())
    task=`<p>Que signifie cette réponse ?</p>${button(icon('sound')+u.text[1],'hear('+n+',1)','gold')}
      ${choices.map(id=>button(beginnerUnit(id).fr[1],'chooseMeaning(this,'+id+')','choice')).join('')}
      <p role="status" id="verdict"></p><details><summary>Revoir le dialogue</summary>${dialogue(n)}</details>`
  }else if(i===2||i===4){
    task=`<section class="panel"><h2>${i===2?'Le repère de la semaine':'Écrire ce que tu entends'}</h2><p>${i===2?u.tip:'Écoute la première réplique autant de fois que nécessaire.'}</p></section>
      ${button(icon('sound')+(i===2?'Retrouve cette réponse · '+u.fr[1]:'Écouter au ralenti'),'hear('+n+','+(i===2?1:0)+',true)')}
      <input id="typed" lang="${lang}" autocomplete="off" spellcheck="false" placeholder="Ta phrase" aria-label="Ta phrase">
      ${wordHelp(u.text[i===2?1:0],i===2&&m<2)}
      ${button('Vérifier','checkBeginner()')}<p role="status" id="verdict"></p>
      <details><summary>Voir le modèle</summary>${dialogue(n)}</details>`
  }else if(promptTasks[i]){
    prompt=beginnerMission(d,promptTasks[i])
    task=`<p>${promptTasks[i]}</p>
      <section class="panel"><h2>En solo</h2><p>Écoute, réponds de mémoire puis compare. Inverse les rôles et change un détail.</p>
      ${button(icon('sound')+'Écouter','hear('+n+','+(i===5?1:0)+')')}
      <details><summary>Voir les deux rôles</summary>${dialogue(n)}</details>${recordControls()}</section>
      <details><summary>Avec ChatGPT Plus</summary><p>Copie la mission, colle-la dans ChatGPT et active la voix. Le minuteur continue.</p>
      <textarea id="prompt" aria-label="Mission"></textarea>${button('Copier la mission','copyMission(this)')}
      <a target="_blank" rel="noopener noreferrer" href="https://chatgpt.com/">Ouvrir ChatGPT ↗</a>
      ${dayNotes('report'+i,'Coller le bilan facultatif')}</details>`
  }else if(i===7){
    const ids=[...new Set([Math.max(0,n-2),Math.max(0,n-1),n])]
    task='<p>Cache les traductions avec ta main. Lis à haute voix, traduis, puis change les rôles.</p>'+ids.map(dialogue).join('')+recordControls()
  }else{
    task=(i===9?'<p>Sans regarder, réécris ton message puis compare les deux versions.</p><details><summary>Mon premier texte</summary><p id="previous"></p></details>':
      '<p>Écris '+(m===0?'une réponse très courte en reprenant le modèle':(m+1)+' phrases sur le thème de la semaine')+'.</p>')+
      dayNotes(i,'Ton texte · '+courses[lang].name)+'<details><summary>Un exemple</summary>'+dialogue(n)+'</details>'
  }
  showTimedStep(d,beginnerStages[i],courses[lang].name,u.title+' · Jour '+(n+1),task,prompt)
  const field=document.querySelector('#typed')
  if(field)field.onkeydown=e=>{if(e.key==='Enter')checkBeginner()}
}
function chooseMeaning(btn,id){
  const ok=activeDay.lesson===id
  for(const el of main.querySelectorAll('.choice'))el.classList.toggle('selected',el===btn)
  document.querySelector('#verdict').textContent=ok?'Exact ! Redis la réponse de mémoire.':'Réécoute et essaie encore.'
}
