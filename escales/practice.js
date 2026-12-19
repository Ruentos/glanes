const focusOral=()=>data.profile&&recommended(data.profile.scores)>=3
const sessionNumber=()=> (data.rounds||0)%practiceSets.length
const categories=['Conversation','Expression','Expression','Grammaire','Conversation','Expression','Grammaire','Conversation','Écoute','Conversation']
function practiceHome(){
  const p=data.practice
  return `<small>ORAL · B2 → C1</small><h2>${sessionTitles[sessionNumber()]}</h2>
  <p>4 échanges libres, 3 expressions, 2 défis de grammaire et 1 écoute.</p>
  ${button(icon('mic')+(p?'Reprendre · '+(p.pos+1)+'/10':'Parler maintenant →'),'practice()','primary')}
  ${data.weak?.length?button('Revoir mes hésitations · '+data.weak.length,'practice(true)'):''}
  ${button('Conversation avec ChatGPT','practiceCoach()')}`
}
const drill=id=>practiceSets[Math.floor(id/10)][id%10]
let reviewing=false, currentDrill
function practice(revise=false){
  reviewing=revise
  const store=revise?'retry':'practice'
  if(!data[store]){
    data[store]={ids:revise?[...data.weak]:practiceSets[sessionNumber()].map((_,i)=>10*sessionNumber()+i),pos:0,missed:[]}
    save()
  }
  showDrill()
}
function showDrill(){
  const p=reviewing?data.retry:data.practice
  const id=p.ids[p.pos]
  currentDrill=drill(id)
  const [line,task,example,tip]=currentDrill
  const listen=id%10===8
  render(`<header>${button('Pause','home()')}<progress value="${p.pos+1}" max="${p.ids.length}"></progress>${p.pos+1}/${p.ids.length}${button('Voix','voicesMenu()')}</header>
    <small>${listen?'C1':'B2'} · ${categories[id%10].toUpperCase()}</small>
    <h1>${listen?'Entre les lignes':'À toi de parler'}</h1>
    ${button(icon('sound')+'Écouter la réplique','say(currentDrill[0],1)','gold')}
    ${listen?'<p>Utilise « Voix » pour comparer les accents disponibles sur ton appareil.</p>':''}
    <details><summary>Lire la réplique</summary><p>${line}</p></details>
    <h2>${task}</h2><p>Réponds à voix haute avec tes mots. Le micro sert à te réécouter.</p>
    ${recordControls()}
    <details><summary>Un indice</summary><p>${tip}</p></details>
    <button class="primary" id="reveal">Comparer avec un exemple</button>
    <section class="panel" id="compare" hidden style="display:none">
      ${button(icon('sound')+example,'say(currentDrill[2])','gold')}
      <p>${tip}</p><h2>Comment ça s’est passé ?</h2>
      <p>Une autre formulation peut être juste. Évalue ta facilité à trouver tes mots.</p>
      ${button('Réponse fluide','rateDrill(true)','primary')}
      ${button('J’ai cherché mes mots','rateDrill(false)')}
    </section>`)
  document.querySelector('#reveal').onclick=e=>{
    stopTake()
    e.target.remove()
    const area=document.querySelector('#compare')
    area.hidden=false
    area.style.display='grid'
    area.scrollIntoView({block:'nearest'})
  }
}
function rateDrill(easy){
  const key=reviewing?'retry':'practice'
  const p=data[key],id=p.ids[p.pos++]
  const weak=new Set(data.weak)
  if(easy)weak.delete(id)
  else{weak.add(id);p.missed.push(id)}
  data.weak=[...weak]
  if(!data.days.includes(today()))data.days.push(today())
  if(p.pos<p.ids.length){save();showDrill();return}
  if(!reviewing){
    data.lastSession=sessionNumber()
    data.rounds=(data.rounds||0)+1
  }
  delete data[key]
  save()
  render(`<small>AUTOÉVALUATION</small><h1>${p.ids.length-p.missed.length} / ${p.ids.length} réponses fluides</h1>
    <p>${p.missed.length?'Reprends ces répliques avec tes propres mots.':'Essaie maintenant de tenir la conversation sans modèle.'}</p>
    ${p.missed.map(i=>button(icon('sound')+drill(i)[2],'say(drill('+i+')[2])')).join('')}
    ${data.weak.length?button('Revoir mes hésitations','practice(true)','primary'):''}
    ${button('Prolonger avec ChatGPT','practiceCoach()')}${button('Accueil','home()')}`,'home')
}
function practiceCoach(){
  coach(3)
  const idx=data.practice?sessionNumber():data.lastSession??sessionNumber()
  main.querySelector('h1').textContent=sessionTitles[idx]
  document.querySelector('#prompt').value=[
    "Joue une amie anglophone, chaleureuse et naturelle. Fais-moi parler en anglais pendant 15 à 20 minutes autour du thème "+sessionTitles[idx]+". Mon parcours est B2. Je comprends bien les séries mais je cherche mes mots.",
    "Une question à la fois. Laisse-moi finir, même si j’hésite. Ne donne pas la réponse. Si je bloque, encourage-moi à paraphraser, puis donne un indice. Fais évoluer la situation selon mes réponses.",
    "Pour un court défi d’écoute C1, joue une seconde personne avec un accent "+['britannique','australien','américain'][idx%3]+" si possible et demande-moi de reformuler le sous-entendu.",
    "Amène-moi à réutiliser ces tournures sans les lire à ma place : "+sessionSetsForCoach(idx),
    "Quand je dis bilan, donne en français deux reformulations utiles et un objectif pour demain. Pas de note de prononciation.",
    data.notes?'Notes de la séance précédente : '+data.notes:''
  ].join('\n')
}
function sessionSetsForCoach(idx){
  return [...new Set([...(data.weak||[]).slice(-4).map(i=>drill(i)[2]),...sessionSetsExamples(idx)])].join(' / ')
}
function sessionSetsExamples(idx){
  return [1,2,3,5,6].map(i=>practiceSets[idx][i][2])
}
