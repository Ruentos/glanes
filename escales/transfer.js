// Deuxième passage : rappel sans modèle, réaction à une objection et synthèse.
const transfer=[
["Nous avons prévenu trop tard. Complète avec un nom composé.","We should have given you a ___ before you left.","heads-up|heads up","Si les taxis étaient disponibles, nous en réserverions un.","If taxis ___ available, we'd book one.","were","Why should my train wait for someone else's mistake?","Réponds au voyageur puis rédige une annonce de quai en 40 mots.","Le premier récit compte les voyageurs aidés. Le second met en lumière ceux que le retard pénalise."],
["Propose de participer aux frais.","We can all ___ in for dessert.","chip","Tu préférerais que ton ami ne paie pas.","I'd rather you ___ pay for everyone.","didn't|did not","So now we have to justify every drink we ordered?","Protège la vie privée de chacun dans un message au groupe.","L’un mise sur la réciprocité future. L’autre conteste le coût immédiat de cette convention."],
["Promets une enquête avec look.","I'll look ___ the missing parcel.","into","Transforme la question directe en demande polie.","Could you confirm where the driver ___ it?","left|delivered|put|dropped off","How do I know you won't lose the replacement too?","Formule une promesse vérifiable sans promettre l’impossible.","Une photo réduit le nombre de litiges mais ne suffit pas à identifier la bonne porte."],
["Propose un compromis avec meet.","Can we meet ___ on the schedule?","halfway|half way","Pose une condition de durée avec as.","You can stay here ___ you keep the noise down.","as long as|so long as","Why should I tiptoe around my own kitchen?","Négocie un créneau puis rédige une règle avec une exception.","Le premier voit une courte plage de calme. Le second décrit son extension tacite."],
["Refuse de sacrifier la qualité avec cut.","We can't afford to cut ___ on safety.","corners","Commence l’offre conditionnelle par une inversion.","___ you to pay in advance, we could lower the fee.","Were","Why am I paying for your years of training twice?","Défends le devis sans dévaloriser un concurrent moins cher.","Détailler les heures rassure, mais peut masquer la valeur d’un savoir-faire qui fait gagner du temps."],
["Mets le sujet en attente avec park.","Let's ___ that issue for now.","park","Rétablis l’inversion négative.","Under no circumstances ___ we rush the launch.","should|must|can|will","If nobody objects, why are we still talking?","Réclame une minute pour entendre un avis minoritaire puis propose un vote.","Le délai a un coût commercial, mais le silence public peut masquer un risque sérieux."],
["Demande de reporter une tâche avec hold.","Which project can we put on ___?","hold","Complète avec work après get used to.","I'm getting used to ___ compressed hours.","working","If you're really motivated, why do you need fixed hours?","Refuse le présupposé avec tact puis reformule ta demande.","Les deux témoignages évaluent la maîtrise du temps, selon le trajet et les obligations familiales."],
["Annonce le suivi avec follow.","I'll follow ___ once the carrier replies.","up","Reformule au passif avec should.","You should ___ informed of the delay.","have been","Are you apologising because you care or because this is public?","Distingue excuses, responsabilité et solution en trois phrases.","L’entreprise cherche à rassurer les lecteurs. Le client veut surtout que son affaire reste privée."],
["Décris une blague sans succès avec fall au passé.","My joke ___ flat.","fell","Inverse la condition passée sans if.","___ I known, I would have kept quiet.","Had","Why are we talking about your intentions instead of what happened?","Reformule les excuses sans employer if ou but.","Intention et effet ne s’excluent pas. La réaction du groupe explique le malaise."],
["Reporte la publication avec hold.","Let's hold ___ on publishing this.","off","Rapporte une rumeur avec said.","The minister is said ___ considering retirement.","to be","Aren't you giving the rumour more publicity by correcting it?","Donne deux titres possibles et justifie le plus prudent.","La correction limite une erreur sur la page mais risque de ne jamais atteindre les premiers lecteurs."],
["Atténue le ton avec tone.","Can you tone it ___ a little?","down","Complète le double comparatif avec short.","The ___ the line, the easier it is to dub.","shorter","If you replace the reference, whose joke is it now?","Propose une adaptation à un enfant et défends-la devant l’auteur.","La réaction du public et la cohérence du personnage sont deux critères de fidélité différents."],
["Réserve des places avec set.","Let's set ___ ten seats for local residents.","aside","Utilise run au futur antérieur.","By May, we ___ three events.","will have run|'ll have run","Why spend money on late openings when entry is already free?","Réponds à la mairie avec une mesure de succès et sa limite.","Une fréquentation accrue peut cacher l’exclusion de ceux qui ne peuvent pas attendre."],
["Réduis progressivement le projet avec wind.","We need to wind things ___.","down","Conséquence présente d’une décision passée.","If we'd stopped earlier, we ___ more time now.","would have|'d have|might have|could have","Are you really going to throw away a year's work?","Évite de confondre dépenses passées et bénéfices futurs.","Le premier texte défend la valeur d’une expérience supplémentaire. Le second demande un critère d’arrêt."],
["Reconnais une erreur avec own.","We ought to own ___ to our mistake.","up","Place l’auxiliaire du present perfect après Never.","Never ___ I felt so unprepared.","have","How can we believe you when your figures keep changing?","Réponds en direct puis écris une version officielle avec la même nuance.","Le premier discours utilise l’assurance pour capter l’attention. Le second privilégie un aveu pour restaurer la confiance."]
]
// Le contraste entre deux formulations sert de modèle, pas de réponse unique.
const precision=[
  ["Annonce un retard probable sans le présenter comme certain.","The train is late.","The train looks set to miss its connection.","Looks set to signale une prévision fondée sur les indices actuels."],
  ["Décline une dépense sans faire culpabiliser les autres.","That's too expensive.","I might sit this one out, but I'd love to join you afterwards.","Sit this one out permet de décliner une activité tout en gardant le lien."],
  ["Conteste une preuve sans accuser son auteur.","That photo proves nothing.","The photo alone doesn't establish where the parcel was left.","Alone limite précisément ce que tu contestes."],
  ["Énonce une limite sans généraliser le comportement de l’autre.","You're always taking over the kitchen.","It's the unpredictability of the calls that makes it hard to share the space.","La phrase clivée cible une difficulté modifiable."],
  ["Tiens ta position tout en ouvrant une autre négociation.","We won't lower the price.","There's little scope for a reduction on that specification, though we could revisit the finish.","Little scope laisse une marge étroite. No scope la ferme."],
  ["Interromps avec tact pour contester une prémisse.","That's not the point.","Could I challenge the assumption behind that question?","Challenge the assumption déplace le débat vers le raisonnement."],
  ["Sonde une possibilité sans en faire une condition.","I need Fridays off.","How much latitude would there be around Friday hours?","Latitude désigne la marge de liberté. Le conditionnel atténue la demande."],
  ["Réponds au nom d’une équipe sans éluder la responsabilité.","Mistakes were made.","We should have spotted the discrepancy before the order went out.","Le sujet we nomme le responsable. Should have situe l’action manquée."],
  ["Reconnais un effet involontaire sans minimiser la gêne.","I didn't mean it like that.","I can see how that put you on the spot, whatever my intentions were.","Whatever concède que l’intention ne change pas l’effet."],
  ["Distingue absence de preuve et preuve du contraire.","That never happened.","We've yet to see anything that corroborates that account.","Have yet to borne l’affirmation à ce qui est connu aujourd’hui."],
  ["Décris ce que gagne et perd une adaptation.","The translation is wrong.","What the line gains in comic timing, it loses in local colour.","La construction parallèle exprime un arbitrage."],
  ["Accorde une réussite avant de contester sa portée.","The scheme failed.","Attendance rose, granted, but whose access actually improved?","Granted concède le fait sans accepter la conclusion."],
  ["Réfute un argument sans caricaturer le camp adverse.","We're wasting money.","The question isn't what we've spent, but what another trial would tell us.","Le contraste recentre l’échange sur la valeur d’une information future."],
  ["Rectifie une déclaration officielle sans esquiver l’erreur.","The numbers were wrong.","I overstated the increase. The revised figure leaves the overall trend unchanged.","Sépare la correction de son effet sur la conclusion."]
]
function precisionTask(unit){
  const [goal,original,model,tip]=precision[unit]
  return `<section class="panel"><small>NUANCE C2</small><h2>${goal}</h2><p lang="en">${original}</p>
    <p>Reformule à voix haute. Explique ensuite ce que ton choix de mots change pour l’autre personne.</p>
    <details><summary>Comparer les nuances</summary><p lang="en">${model}</p>${tip}</details></section>`
}
const unitOf=d=>d.lesson%lessons.length
const secondPass=d=>d.lesson>=lessons.length
const baseOf=d=>10*(d.lesson==null?d.cycle%3:firstLesson+unitOf(d))
function setupLesson(d,index){
  d.lesson=Math.min(index,totalDays-1)
  if(longCourse(d.lesson)){
    d.recent=[...(data.weak||[]).slice(-1),firstLesson*10+(d.lesson%lessons.length)*10]
    return
  }
  const base=baseOf(d)
  const weak=(data.weak||[]).filter(id=>Math.floor(id/10)!==base/10)
  const review=weak.length?[weak[index%weak.length]]:[]
  d.recent=[...review,base,base+(secondPass(d)?9:4),base+7].slice(0,3)
}
function courseIndex(){
  const d=dayPlan()
  render(`<header>${button('← Parcours','monthMenu()')}<small>MOIS 1</small></header>
    <h1>28 séances</h1><p>Deux passages sur 14 situations. D’abord, trouve tes mots. Au retour, change de rôle et réponds aux objections.</p>
    <p>Explore les dialogues librement. Ta séance du jour reste en place.</p>
    ${lessons.map(({topic},i)=>button((d.lesson!=null&&unitOf(d)===i?'✦ ':'')+(i+1)+' · '+topic[0],'previewLesson('+i+')')).join('')}`,'bag')
}
function previewLesson(i){
  const {topic}=lessons[i]
  const base=(firstLesson+i)*10
  render(`<header>${button('← Parcours','courseIndex()')}${button('Voix','voicesMenu()')}</header>
    <h1>${topic[0]}</h1><p>Ta mission · ${topic[1]}</p>
    <h2>Dialogue</h2>${dailyCards([base,base+4,base+7,base+9])}
    <h2>Expressions</h2>${dailyCards([base+1,base+2,base+5])}
    <h2>Grammaire</h2>${dailyCards([base+3,base+6])}
    <h2>Sous-entendu</h2>${dailyCards([base+8])}
    <h2>À toi de défendre un avis</h2><p>${topic[2]}</p>${recordControls()}`,'bag')
}
function recall(i,stage){
  const [hint,sentence,keys]=transfer[i].slice(stage===1?0:3,stage===1?3:6)
  return `<section class="panel"><h2>De mémoire</h2><p>${hint}</p><p lang="en">${sentence}</p>
    <input id="recall" placeholder="Mots manquants" aria-label="Mots manquants" autocomplete="off" spellcheck="false">
    ${button('Vérifier','checkRecall('+i+','+stage+')')}
    <p role="status" id="feedback"></p><details><summary>Une solution</summary>${sentence.replace('___',keys.split('|')[0])}</details></section>`
}
function checkRecall(i,stage){
  const keys=transfer[i][stage===1?2:5]
  const input=document.querySelector('#recall')
  const value=input.value.trim()
  document.querySelector('#feedback').textContent=!value?'Essaie un mot ou ouvre la solution.':matches(value,keys)?'Oui ! Redis la phrase entière sans regarder.':'Autre formulation ? Compare avec la solution puis réessaie.'
}
