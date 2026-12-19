const skills=['Compréhension orale','Vocabulaire en contexte','Grammaire écrite']
const banks=[listening,words,writing]
const normalize=s=>s.toLowerCase().trim().replace(/[’‘]/g,"'").replace(/[.!?]+$/,'').replace(/\s+/g,' ')
const matches=(s,keys)=>keys.split('|').some(k=>normalize(k)===normalize(s))
const clampLevel=n=>Math.min(4,Math.max(0,n))
function beginTest(){
  data.test={answers:[],level:2}
  save()
  testStep()
}
function placement(){
  if(data.test)return testStep()
  if(data.profile)return results()
  render(`<header>${button('← Accueil','home()')}<small>ANGLAIS</small></header>
  <div class="art"></div><h1>Où en es-tu ?</h1>
  <p>15 défis · 5 à 10 minutes. Mets le son pour les cinq premières questions.</p>
  <section class="panel"><h2>On démarre à B1</h2>
  <p>Chaque partie s’adapte à tes réponses. Écoute sans sous-titres, repère les nuances et complète des répliques de mémoire.</p>
  <p>Pas de chrono. Tu peux reprendre plus tard sur cet appareil.</p></section>
  ${button('Commencer le test →','beginTest()','primary')}`)
}
function testStep(){
  const {answers,level}=data.test
  const n=answers.length, skill=Math.floor(n/5)
  const pool=banks[skill][level]
  const available=[0,1,2].filter(id=>!answers.some(a=>a.skill===skill&&a.level===level&&a.id===id))
  const id=available[Math.floor(Math.random()*available.length)]
  const q=pool[id], written=skill===2
  const correct=skill===0?q[2]:q[1]
  const options=q.slice(-3)
  for(let i=2;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[options[i],options[j]]=[options[j],options[i]]
  }
  render(`<header>${button('Pause','home()')}<progress value="${n+1}" max="15"></progress>${n+1}/15</header>
  <small>PARTIE ${skill+1} / 3</small><h1>${skills[skill]}</h1>
  ${skill===0?'<div class="art inside"></div><button id="listen" class="gold">'+icon('sound')+'Écouter la réplique</button>':''}
  <h2>${skill===0?q[1]:q[0]}</h2>
  ${written?`<p>Complète le blanc en anglais. Indice · ${q[2]}</p><input id="entry" aria-label="Mots manquants" placeholder="Ta réponse" autocomplete="off" autocapitalize="off" spellcheck="false">`:
  options.map(t=>`<button class="choice">${t}</button>`).join('')}
  <button id="next" class="primary" disabled>Valider</button>
  <button class="bare" id="skip">Je ne sais pas</button>`)
  const next=document.querySelector('#next'), input=document.querySelector('#entry')
  let value=''
  if(!skill)document.querySelector('#listen').onclick=()=>say(q[0],1)
  if(input){
    input.oninput=()=>{value=input.value;next.disabled=!value.trim()}
    input.onkeydown=e=>{if(e.key==='Enter')next.click()}
  }
  const buttons=main.querySelectorAll('.choice')
  buttons.forEach(b=>b.onclick=()=>{
    buttons.forEach(v=>v.classList.toggle('selected',v===b))
    value=b.textContent
    next.disabled=false
  })
  next.onclick=()=>submit(value)
  document.querySelector('#skip').onclick=()=>submit('')
  function submit(response){
    const ok=matches(response,correct)
    answers.push({skill,level,id,ok,response})
    const after=clampLevel(level+(ok?1:-1))
    data.test.level=answers.length%5?after:2
    if(answers.length===15){
      const scores=skills.map((_,i)=>{
        const group=answers.filter(a=>a.skill===i)
        // Centre des dernières difficultés réussies ou juste manquées.
        const estimates=group.slice(-3).map(a=>a.level-(a.ok?0:1))
        return clampLevel(Math.round(estimates.reduce((x,y)=>x+y)/3))
      })
      data.profile={scores,answers}
      data.index=recommended(scores)
      delete data.test
      save()
      results()
    }else{
      save()
      testStep()
    }
  }
}
function recommended([audio,vocab,grammar]){
  return Math.round((audio+vocab+2*grammar)/4)
}
function results(){
  const {scores,answers}=data.profile
  const level=recommended(scores)
  render(`<header>${button('← Accueil','home()')}<small>TON BILAN</small></header>
    <h1>Parcours ${levels[level]}</h1>
    <section class="panel">${scores.map((v,i)=>`<div class="row">${skills[i]}<strong class="gold end">${levels[v]}</strong></div>`).join('')}</section>
    <p>Estimation sur cinq questions adaptatives par domaine. La grammaire compte double pour choisir ta scène. Ta parole spontanée et ta prononciation restent à tester.</p>
    <p>${scores[0]>scores[2]?'Tu comprends des dialogues plus complexes que les phrases que tu complètes. Essaie de répondre sans aide.':'Écoute, puis formule ta réponse à voix haute avant de valider.'}</p>
    ${focusOral()?button('Travailler ma fluidité →','practice()','primary'):button(course.scenes[level].title+' →','data.index='+level+';save();start()','primary')}
    <details><summary>Revoir mes 15 réponses</summary><div id="corrections"></div></details>
    ${button('Refaire le test','beginTest()')}`,'book')
  for(const a of answers){
    const q=banks[a.skill][a.level][a.id]
    const row=document.createElement('p')
    row.style.marginTop='16px'
    row.textContent=[a.ok?'✓':'✗',levels[a.level],q[0],a.skill===0?q[1]:'',a.response||'Passé',a.ok?'':'→ '+q[a.skill===0?2:1].split('|')[0]].join(' ')
    document.querySelector('#corrections').append(row)
  }
}
