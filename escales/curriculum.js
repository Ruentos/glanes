const readings=[
  ["The tag matches my ticket. Surely that settles it.","Both cases went through the same desk. What if the clerk swapped the tags?"],
  ["Quiet hours begin at ten. I stop at nine.","My working day starts at four. By nine I'm already trying to sleep."],
  ["My grandmother never changed a single ingredient.","She used whatever was in season. The written version came much later."],
  ["I paid for the ticket. Why shouldn't I sell it to the highest bidder?","You bought the last two seats before I had a chance. Now I'm paying for that privilege."],
  ["The slowest walker sets the pace. That's how we stay together.","Staying together means little if we all reach the ridge after dark."],
  ["A portrait should show what the camera saw.","The camera never saw the three people telling me how to smile."],
  ["My friends know my door is always open.","A spare key is an invitation to ask, not permission to move in."],
  ["Changing the recipe would erase the reason people buy from us.","We tried smaller portions and sold twice as many. The recipe never changed."],
  ["The grant comes with a logo on the programme. That seems harmless enough.","The director dropped a controversial act before the sponsor even had to ask."],
  ["The prize recognises the person accountable for delivery.","The person who fixed the design was never invited to the ceremony."],
  ["Online orders kept our shop afloat through the winter.","The platform still owns the customer list. We have no way of reaching those buyers ourselves."],
  ["I learned more on my first solo shift than in a week of watching.","I spent the following week undoing mistakes nobody had warned me about."],
  ["The festival paid for the extra cleaning staff.","It paid for the market square. I swept my own doorstep at dawn."],
  ["Early feedback helped us abandon an expensive feature.","Our first testers never returned. They thought the unfinished version was the product."],
  ["She asked for her letters to be preserved. She clearly wanted to be heard.","She sealed the most personal letters and never specified when they should be opened."],
  ["The digital edition lets students compare pages that once lay oceans apart.","Binding marks reveal which pages were added later. The scan omits the spine entirely."],
  ["The median rent fell for the first time in years.","The cheapest neighbourhood lost most of its rental homes. Few of the former tenants still live there."],
  ["The laughter restores the communal experience of the theatre.","In a theatre I can hear when a joke divides the room. Here everyone sounds identical."],
  ["A prize should recognise what was achieved on screen, not the courage it took to try.","Choosing the safest entry sends a message to everyone deciding what to film next."],
  ["The team shipped more code and reported fewer interruptions.","My first week passed without a single interruption. Nobody had given me anything to work on."],
  ["She remembered the exact colour of his shoes. Her attention to detail impressed the jury.","A photograph of the shoes had appeared on every front page before she testified."],
  ["The minutes record no dissent, and everyone approved the minutes.","We approved the record of what was said. It accurately reflected how little we felt able to say."],
  ["The translator preserved every word of the compliment.","The original audience laughed. The translation earned a round of solemn applause."],
  ["A date announced before negotiations end would be a fiction.","Without an interim deadline, the negotiations themselves can be extended indefinitely."],
  ["The waiter noticed the problem before I said a word and replaced the dish.","Discretion is admirable. Being offered the same undercooked dish twice rather undermines it."],
  ["Visitors need a clear account, not a catalogue of every scholarly disagreement.","A single disputed verb turns a purchase into a gift. Leaving it unqualified takes sides."],
  ["The company refunded everyone without being asked. That matters more than a polished statement.","My refund arrived promptly. So did an advertisement making exactly the same misleading claim."],
  ["The warning looked decisive once the outcome was known. At the time it contradicted three independent reports.","Those reports relied on the same faulty instrument. The dissenting engineer had pointed that out."],
  ["We secured a commitment to review the border rules before June.","We promised to discuss whether a review is needed. No date was set for changing the rules."],
  ["Removing the pauses made the interview accessible to a wider audience.","The speaker had insisted on choosing her words carefully. We made her sound certain where she had been torn."],
  ["The scoring system revealed how often personal connections had shaped funding decisions.","Applications are now written by specialists who know the formula. The same institutions still win."],
  ["Each guest had ten minutes, uninterrupted, to put their case.","One guest got to challenge the evidence. The other spent nine minutes correcting a misleading introduction."],
  ["It is possible to remember a generous teacher without rehearsing every dispute she ever had.","For some pupils the dispute defined their education. Calling it incidental is itself a choice."],
  ["The smile repeats the opening shot, suggesting that the plan worked exactly as intended.","The camera repeats the framing but reverses the light. The resemblance makes the change harder to ignore."],
  ["A public warning should be short enough to remember under pressure.","The last warning left out the one exception that mattered. Brevity saved seconds and cost us hours."]
]
const pathMonths=[
  ['B2','Trouver ses mots','Répondre sans traduire'],
  ['B2 → C1','Parler sans script','Tiens une minute, paraphrase un mot qui te manque et pose une question en retour.'],
  ['Vers C1','Négocier avec tact','Tiens deux minutes. Reconnais une objection, propose une condition et obtiens un engagement concret.'],
  ['Bilan C1','Croiser les points de vue','Parle trois minutes. Distingue faits et interprétations, cite les deux points de vue et réponds à une objection.'],
  ['C1 → C2','Lire entre les lignes','Explicite un sous-entendu. Reprends ta réponse dans un registre diplomatique puis familier en préservant la nuance.'],
  ['Défis C2','Improviser avec précision','Soutiens une thèse pendant cinq minutes, traite deux interruptions puis résume loyalement le désaccord en vingt secondes.']
]
const grammarWeeks=[
  ['Raconte ce qui a changé depuis hier.','since','Things have changed since we last spoke.','Présent perfect pour le bilan, prétérit pour le point de départ.'],
  ['Demande une précision sans question directe.','whether','Could you tell me whether the offer still stands?','Après whether, garde l’ordre sujet puis verbe.'],
  ['Raconte ce qui avait déjà eu lieu à ton arrivée.','By the time','By the time I arrived, they had already left.','Le past perfect marque l’action antérieure.'],
  ['Exprime un regret lié à la situation.','wish','I wish I had asked sooner.','Wish et le past perfect évoquent un regret passé.'],
  ['Rends une demande plus diplomatique.','wondering','I was wondering if we could talk this over.','Le passé progressif atténue la demande.'],
  ['N’accepte qu’à une condition précise.','provided','We can go ahead provided everyone agrees.','Après provided, le présent peut viser une condition future.'],
  ['Exprime une préférence concernant ton interlocuteur.','rather',"I'd rather you gave us more notice.",'Après would rather et un autre sujet, utilise le prétérit pour un souhait présent.'],
  ['Présente une offre conditionnelle soutenue.','Were','Were we to agree, what would happen next?','Were + sujet + to remplace une condition avec if.'],
  ['Rapporte une affirmation sans la reprendre à ton compte.','said','The figures are said to be reliable.','Be said to distingue la source du locuteur.'],
  ['Formule une hypothèse sur une intention passée.','might','They might have underestimated the cost.','Might have suivi du participe passé évite une certitude injustifiée.'],
  ['Mets en relief la cause réelle du désaccord.','What','What concerns me is the lack of evidence.','Une proposition en what met la conclusion au premier plan.'],
  ['Insiste sur ce que tu as compris tardivement.','Not until','Not until I read both accounts did I see the problem.','Inverse l’auxiliaire dans la principale seulement.'],
  ['Concède un point avant de le relativiser.','though','Persuasive though it sounds, the case is incomplete.','Place un adjectif avant though pour une concession soutenue.'],
  ['Nuance une affirmation qui vaut seulement dans certains cas.','insofar as','I agree insofar as the policy protects new staff.','Insofar as limite la portée de ton accord.'],
  ['Évoque un choix passé qui a encore des conséquences.','had','If we had spoken up, we would be better informed now.','Condition passée, conséquence présente.'],
  ['Réfute une idée sans la caricaturer.','Far from','Far from settling the matter, it raised new questions.','Far from + -ing renverse une attente.'],
  ['Pose une restriction avant une inversion.','Only by','Only by hearing both sides can we judge fairly.','Only by + -ing entraîne l’inversion dans la principale.'],
  ['Relativise la portée d’un succès.','such as it is','Our progress, such as it is, owes much to luck.','Cette incise suggère un résultat modeste.'],
  ['Construis un parallèle qui fait ressortir un compromis.','gains','What it gains in speed, it loses in precision.','Conserve la même structure de part et d’autre de la virgule.'],
  ['Reviens sur une cause décisive par une inversion.','Had it not been for','Had it not been for that pause, I would have missed the irony.','Cette formule remplace if it had not been for.']
]
const totalDays=pathMonths.length*28
const monthOf=n=>Math.floor(n/28)
const chapterOf=n=>(monthOf(n)-1)*7+n%7
const roundOf=n=>Math.floor(n%28/7)
const roundNames=['Prendre position','Répondre à une objection','Changer de perspective','Improviser sous contrainte']
const roundTasks=['Expose ton avis et donne un exemple vécu.','Défends ta position face à un désaccord poli.','Incarne la personne qui soutient le point de vue opposé.','Réagis à une contrainte surprise et conclus sans notes.']
const longCourse=n=>n>=28&&n<totalDays
function exchange(n){
  const [line,task,marked,tip]=chapters[chapterOf(n)].rounds[roundOf(n)]
  return {line,task,marked,tip,model:marked.replaceAll('*',''),key:marked.split('*')[1]}
}
for(const {rounds} of chapters){
  for(const [line,,marked] of rounds)practiceAudio.push(line,marked.replaceAll('*',''))
}
function monthMenu(){
  const d=dayPlan()
  render(`<header>${button('← Accueil','home()')}<small>6 MOIS · 168 SÉANCES</small></header>
    <h1>Du B2 au C2</h1><p>Chaque mois compte quatre semaines de pratique. Explore un thème sans modifier ta séance du jour.</p>
    ${pathMonths.map(([level,title,desc],m)=>`<details class="panel" ${monthOf(d.lesson)===m?'open':''}><summary>Mois ${m+1} · ${level}</summary><h2>${title}</h2><p>${desc}</p>
    ${m?chapters.slice((m-1)*7,m*7).map(({topic},j)=>button(topic[0]+' →','previewChapter('+(m*28+j)+')')).join(''):button('Les 14 situations','courseIndex()')}</details>`).join('')}`,'bag')
}
function previewChapter(n){
  const [title,role,debate]=chapters[chapterOf(n)].topic
  render(`<header>${button('← Parcours','monthMenu()')}${button('Voix','voicesMenu()')}</header>
    <h1>${title}</h1><p>Ta mission · ${role}</p>
    ${roundNames.map((name,j)=>`<small>SEMAINE ${j+1} · ${name}</small>${audioCard(n+7*j)}`).join('')}
    <h2>${debate}</h2>${recordControls()}`,'bag')
}
function audioCard(n){
  const {line,task,tip,key,model}=exchange(n)
  return `<section class="panel">${button(icon('sound')+'Écouter','say(exchange('+n+').line,1)','gold')}
  <p>${task}</p><details><summary>Transcription</summary>${line}</details>
  <details><summary>Comparer après avoir parlé</summary>${button(icon('sound')+model,'say(exchange('+n+').model)')}<p>${key} · ${tip}</p></details>
  <label class="criterion"><input type="checkbox" ${data.toRecall?.includes(n)?'checked':''} onchange="markExchange(${n},this.checked)">À retravailler</label></section>`
}
function markExchange(n,on){
  const ids=new Set(data.toRecall)
  if(on)ids.add(n)
  else ids.delete(n)
  data.toRecall=[...ids]
  save()
}
function checkMissing(key){
  const value=document.querySelector('#missing').value
  document.querySelector('#answerHint').textContent=!value.trim()?'Essaie une formulation.':
    normalize(value)===normalize(key)?'Exact. Redis la phrase sans regarder.':'Compare avec le modèle. Une variante peut aussi convenir.'
}
function fillTask(sentence,key){
  return `<p lang="en">${sentence.replace(key,'___')}</p>
    <input id="missing" autocomplete="off" spellcheck="false" aria-label="Mots manquants" placeholder="À toi de compléter">
    <button id="verifyMissing">Vérifier</button><p id="answerHint" role="status"></p>
    <details><summary>Voir le modèle</summary>${sentence}</details>`
}
function advancedMission(d){
  const n=d.lesson,i=d.step,m=monthOf(n),week=roundOf(n),c=chapterOf(n)
  const [title,role,debate]=chapters[c].topic
  const {line,key}=exchange(n)
  const [task,structure]=grammarWeeks[(m-1)*4+week]
  const goal=i===3?role:i===5?'débattre puis inverser les positions sur cette question : '+debate:
    i===8?'négocier face à deux contraintes contradictoires pour '+role:'faire une synthèse critique en anglais de ces témoignages : '+readings[c].join(' / ')
  return [
    "Sois une interlocutrice anglophone chaleureuse. Séance de "+stages[i][0]+" minutes, thème "+title+". Mon objectif est de "+goal+".",
    "Parle anglais, une seule question à la fois, puis attends ma réponse. Ne me donne pas de modèle avant que j’aie essayé.",
    i===3?'Commence par cette réplique : '+line+' Consigne pour moi : '+roundTasks[week]:'',
    "Difficulté visée : "+pathMonths[m][0]+". Mon défi : "+pathMonths[m][2],
    "Fais-moi réutiliser naturellement "+key+". "+task+" Structure cible : "+structure+".",
    "Si je bloque, demande-moi de paraphraser avant de me souffler un mot. Au mot bilan, réponds en français avec une réussite précise, deux reformulations et un point à retravailler.",
    i===10?'Mes notes : '+[d.notes[6],d.notes[7],d.notes[9]].filter(Boolean).join(' / '):'',
    data.notes?'Dernier bilan comme contexte : '+data.notes:''
  ].filter(Boolean).join('\n')
}
function monthTask(d){
  const n=d.lesson,i=d.step,m=monthOf(n),week=roundOf(n),c=chapterOf(n)
  const [,role,debate]=chapters[c].topic
  const {model,key,tip,line}=exchange(n)
  const [task,structure,sample,explanation]=grammarWeeks[(m-1)*4+week]
  const [a,b]=readings[c]
  const review=(data.toRecall||[]).filter(id=>id!==n)
  const previous=review.length?review[n%review.length]:week?n-7:n>28?n-1:null
  const exam=d.revision==null&&n%28===27
  if(i===0)return `<p>${roundTasks[week]}</p>${audioCard(n)}${recordControls()}
    ${previous!=null?'<h2>Rappel sans notes</h2>'+audioCard(previous):dailyCards(d.recent.slice(0,1))}`
  if(i===1)return `<h2>Retrouve la tournure</h2><p>${tip}</p>${fillTask(model,key)}
    ${button(icon('sound')+'Réécouter le modèle','say(exchange('+n+').model)')}
    <p>Réutilise cette tournure à propos de ta propre vie. Puis explique la même idée sans elle.</p>${recordControls()}`
  if(i===2)return `<h2>${task}</h2><p>${explanation}</p>${fillTask(sample,structure)}
    <p>Applique cette structure au dialogue du jour. Donne deux réponses différentes.</p>
    ${button(icon('sound')+'Réécouter la question','say(exchange('+n+').line)')}${recordControls()}`
  if(i===4)return `<h2>Ce qu’on entend</h2>${button(icon('sound')+'Question','say(exchange('+n+').line,1)')}
    ${button(icon('sound')+'Réponse','say(exchange('+n+').model,1)')}
    <p>Résume la position de chacun. Redis la réponse en accentuant deux mots différents. Quel sens change ?</p>
    <details><summary>Lire le dialogue</summary><p>${line}</p><p>${model}</p></details>${recordControls()}`
  if([3,5,8,10].includes(i)){
    const goals={3:'Ta mission · '+role,5:debate,8:'Négocie une solution malgré deux nouvelles contraintes.',10:'Résume les deux avis et défends ta conclusion.'}
    return `<h2>${goals[i]}</h2>${exam&&i===3?'<p>Défi de fin de mois · réponds sans notes et demande un exemple précis de ce qui reste à améliorer.</p>':''}
      <details><summary>Deux avis pour préparer ta réponse</summary><p>${a}</p><p>${b}</p></details>
      ${voiceTask(d)}`
  }
  const assignment={
    6:['Rédige une réponse personnelle','Formule une objection argumentée','Défends la position opposée','Écris une conclusion qui rapproche les deux camps'][week]+'. Vise '+[0,80,100,120,140,160][m]+' mots.',
    7:'Identifie le présupposé de chaque témoignage. Résume leur désaccord sans prendre parti, puis propose une question qui permettrait de le trancher.',
    9:['Réécris ton avis pour un ami puis un responsable.','Transforme un refus direct en deux contre-propositions.','Passe d’un commentaire personnel à une note factuelle.','Réécris ton avis au second degré, puis lève toute ambiguïté.','Prépare un discours public puis une remarque confidentielle, sans changer les faits.'][m-1]
  }
  return `<h2>${debate}</h2><p>${assignment[i]}</p>
    ${i===7?'<section class="panel"><p lang="en">'+a+'</p><p lang="en">'+b+'</p></section>':''}
    ${i===9?'<details><summary>Mon premier texte</summary><p id="previous"></p></details>':''}
    ${dayNotes(i,'Ton texte en anglais')}<p>Relis ton texte. Peux-tu y intégrer « ${key} » sans forcer le sens ?</p>`
}
function monthlyReview(d){
  const m=monthOf(d.lesson)
  return `<section class="panel"><small>BILAN DU MOIS ${m+1}</small><h2>${pathMonths[m][1]}</h2>
    <p>${pathMonths[m][2]}</p><p>Sur un sujet inédit, où en es-tu ?</p>
    ${['Avec de l’aide','Seul, avec des hésitations','À l’aise sans notes'].map((t,j)=>button((d.rating===j?'✓ ':'')+t,'rateMonth('+j+')')).join('')}
    ${button('Mes critères C1 et C2','milestones()')}</section>`
}
function rateMonth(j){
  dayPlan().rating=j
  save()
  home()
}
