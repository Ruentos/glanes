// Sept thèmes par mois. Chaque thème revient quatre fois avec une nouvelle réplique.
// Les astérisques délimitent la tournure à retrouver.
const chapters = [
  {
    topic: ["Le bagage échangé","retrouver ta valise avant un mariage","Une étiquette suffit-elle à identifier un bagage ?"],
    rounds: [
      ["What makes you think this case is yours?","Décris un signe distinctif.","I can *tell it apart* by the torn handle.","Distinguer deux objets semblables."],
      ["Why didn't you report it straight away?","Explique le délai.","I only *noticed the mix-up* when I got home.","Découvrir une confusion."],
      ["The other passenger is already abroad.","Propose de transmettre un message.","Could you *pass on* my number with my permission?","Transmettre à un tiers."],
      ["We can deliver it sometime next week.","Obtiens une solution provisoire.","What can you offer *in the meantime*?","Entre-temps."]
    ]
  },
  {
    topic: ["Un voisin musicien","négocier des horaires de répétition","La tranquillité doit-elle primer sur la pratique artistique ?"],
    rounds: [
      ["Can you hear the piano from upstairs?","Décris le son sans exagérer.","The bass notes *carry through* the ceiling.","Un son se propage à travers une surface."],
      ["I have an audition in ten days.","Reconnais l’enjeu.","I know there's a lot *at stake* for you.","Ce qui est en jeu."],
      ["I thought we'd agreed on evenings.","Rectifie le malentendu.","I meant early evenings, *as opposed to* late nights.","Par opposition à."],
      ["The practice room is fully booked.","Propose un arrangement temporaire.","I can *put up with* it until Friday.","Tolérer une gêne."]
    ]
  },
  {
    topic: ["La recette perdue","reconstituer une recette familiale à deux","Une recette peut-elle rester authentique si on la modifie ?"],
    rounds: [
      ["How much flour did she usually add?","Décris une quantité approximative.","She measured everything *by eye*.","Estimer à vue d’œil."],
      ["What did she use instead of cream?","Évoque un souvenir incertain.","She used yoghurt, *if memory serves*.","Si mes souvenirs sont bons."],
      ["The mixture looks far too thin.","Propose une correction graduelle.","Let's add flour *a little at a time*.","Petit à petit."],
      ["It tastes nothing like hers.","Sauve le plat sans nier la différence.","It's a different cake *in its own right*.","À part entière."]
    ]
  },
  {
    topic: ["Le billet en trop","revendre une place à un ami sans malaise","Est-il juste de revendre un billet au prix du marché ?"],
    rounds: [
      ["How much do you want for it?","Propose le prix initial.","You can have it at *face value*.","Prix imprimé sur le billet."],
      ["Why aren't you going anymore?","Évoque un imprévu.","Something *came up* at work.","Survenir à l’improviste."],
      ["Can I pay you next month?","Accorde un délai.","I'm happy to *hold on to* it until payday.","Garder quelque chose."],
      ["Someone offered you twice as much, didn't they?","Maintiens ton engagement.","I already *gave you my word*.","Donner sa parole."]
    ]
  },
  {
    topic: ["Le sentier fermé","réorganiser une randonnée avec des amis","Qui doit choisir le rythme d’un groupe ?"],
    rounds: [
      ["How much further is the lake?","Estime la distance restante.","It's *roughly* three miles from here.","Environ."],
      ["Why can't we take the shortcut?","Explique une fermeture.","The bridge is *out of bounds* after the storm.","Accès interdit."],
      ["I don't think I can keep walking.","Propose de rentrer ensemble.","We can *turn back* whenever you like.","Faire demi-tour."],
      ["We'll miss the sunset at this rate.","Défends une autre priorité.","Getting everyone home *comes first*.","Passer avant tout."]
    ]
  },
  {
    topic: ["La séance photo","obtenir des portraits naturels malgré la pluie","Une photo mise en scène peut-elle sembler sincère ?"],
    rounds: [
      ["Where should I stand?","Donne un repère spatial.","Stand *just beyond* the archway.","Juste au-delà."],
      ["I look awkward in every picture.","Rassure sans flatter.","It takes time to *loosen up* in front of a camera.","Se détendre."],
      ["The weather's getting worse.","Transforme le problème en avantage.","Let's *make the most of* the reflections.","Tirer le meilleur parti."],
      ["Can you remove everyone in the background?","Propose une retouche limitée.","I could *crop out* the crowd on the left.","Éliminer par recadrage."]
    ]
  },
  {
    topic: ["L’invité de dernière minute","accueillir un proche sans bouleverser tes plans","Peut-on refuser l’hospitalité à un ami ?"],
    rounds: [
      ["Could I stay with you tonight?","Accepte pour une seule nuit.","I can *put you up* until tomorrow.","Héberger quelqu’un."],
      ["I hope I'm not causing trouble.","Explique une contrainte gentiment.","I'll need to *head out* early tomorrow.","Partir, se mettre en route."],
      ["Could my brother come along too?","Pose une limite matérielle.","We're already *short of space*.","Manquer de place."],
      ["Now my train's been cancelled again.","Trouve une solution de repli.","Let's see if the hotel has a *spare room*.","Une chambre disponible."]
    ]
  },
  {
    topic: ["La vente à l’étranger","convaincre un distributeur de tester une gamme artisanale","Faut-il adapter un produit à chaque marché ?"],
    rounds: [
      ["Why would our customers switch brands?","Défends un avantage concret.","Our smaller batches *give us an edge* on freshness.","Donner un avantage."],
      ["Your minimum order is too high.","Propose une exception limitée.","We could *waive the minimum* for a trial run.","Lever exceptionnellement un minimum."],
      ["What if the goods don't sell?","Partage le risque sans promettre de reprise totale.","We could *split the cost* of a promotion.","Se répartir la dépense."],
      ["We'd want exclusive rights nationwide.","Subordonne l’exclusivité aux résultats.","That would *hinge on* your first quarter sales.","Dépendre de façon décisive de."]
    ]
  },
  {
    topic: ["Le festival sans sponsor","sauver une programmation avec un budget réduit","L’argent privé menace-t-il la liberté artistique ?"],
    rounds: [
      ["How much funding have we lost?","Présente un déficit chiffré.","We're *facing a shortfall* of twelve thousand pounds.","Faire face à un manque de financement."],
      ["Could the artists perform for free?","Défends leur rémunération.","We shouldn't ask them to *foot the bill*.","Payer la note pour les autres."],
      ["The sponsor wants to approve the programme.","Refuse un droit de regard.","Editorial control is *off the table*.","Exclu de la négociation."],
      ["Which events would you cancel first?","Priorise en explicitant un critère.","I'd *give priority to* shows with no alternative venue.","Donner la priorité à."]
    ]
  },
  {
    topic: ["Le collègue invisible","rétablir la contribution oubliée d’un collègue","Qui mérite d’être cité dans un projet collectif ?"],
    rounds: [
      ["Was the prototype entirely your idea?","Attribue une part du mérite.","I can't *take all the credit* for it.","S’attribuer tout le mérite."],
      ["Why wasn't her name in the slides?","Reconnais une omission.","I *overlooked* her contribution when I edited them.","Omettre par inadvertance."],
      ["Would a private apology be enough?","Propose une réparation équivalente.","We need to *set the record straight* publicly.","Rétablir les faits."],
      ["How can we prevent this next time?","Propose un contrôle collectif.","Let's get everyone to *sign off on* the credits.","Donner son accord final."]
    ]
  },
  {
    topic: ["Le magasin de quartier","défendre les commerçants face à une nouvelle plateforme","La livraison rapide vaut-elle son coût local ?"],
    rounds: [
      ["Why don't you just sell online?","Explique un obstacle de rentabilité.","Delivery fees would *eat into* our margins.","Réduire progressivement une marge."],
      ["Don't customers expect same-day delivery?","Distingue deux clientèles.","It *depends on* whether they're buying gifts or groceries.","Dépendre du contexte."],
      ["What could independent shops do together?","Propose une mutualisation.","We could *pool our resources* and hire a driver.","Mettre en commun."],
      ["Would you support a ban on deliveries?","Défends une restriction proportionnée.","A blanket ban would *go too far*.","Aller trop loin."]
    ]
  },
  {
    topic: ["La formation accélérée","négocier du temps pour former une nouvelle recrue","Apprend-on mieux en observant ou en faisant ?"],
    rounds: [
      ["Can she start on her own tomorrow?","Demande un accompagnement initial.","She still needs someone to *show her the ropes*.","Montrer les ficelles du métier."],
      ["We can't afford to slow down.","Explique le coût d’une erreur.","One mistake could *set us back* a week.","Faire perdre du temps."],
      ["How would you measure her progress?","Définis un indicateur observable.","I'd *keep track of* tasks she completes unaided.","Suivre dans le temps."],
      ["What if she learns faster than expected?","Prévois une sortie anticipée.","We can *phase out* supervision sooner.","Supprimer par étapes."]
    ]
  },
  {
    topic: ["Un marché de nuit","concilier riverains et organisateurs","Qui doit payer les nuisances d’un événement ?"],
    rounds: [
      ["Why are residents opposed to the market?","Distingue activité et nuisance.","They *object to* the noise rather than the stalls.","S’opposer à, suivi d’un nom ou de -ing."],
      ["Would an earlier closing time help?","Donne une réponse nuancée.","It would help *to some extent*.","Dans une certaine mesure."],
      ["The clean-up crews need more time.","Propose une répartition différente.","We could *stagger* the departures.","Échelonner les départs."],
      ["What would make you withdraw your objection?","Énonce une garantie concrète.","I'd want a promise we could *hold them to*.","Exiger que quelqu’un tienne parole."]
    ]
  },
  {
    topic: ["Le prototype secret","convaincre une équipe de montrer un produit imparfait","À quel moment faut-il demander un avis extérieur ?"],
    rounds: [
      ["What's the point of showing unfinished work?","Défends le retour précoce.","It lets us *spot flaws* before we commit.","Repérer des défauts."],
      ["What if people copy the concept?","Limite l’exposition.","We can *keep the mechanism under wraps*.","Garder le mécanisme secret."],
      ["Who should we invite to the trial?","Évite un échantillon trop favorable.","Let's *reach beyond* our usual supporters.","Aller au-delà de son cercle habituel."],
      ["What if the feedback is contradictory?","Propose une méthode d’analyse.","Let's *look for patterns* across different groups.","Chercher des tendances récurrentes."]
    ]
  },
  {
    topic: ["La biographie contestée","défendre un portrait sans prétendre connaître toutes les intentions","Peut-on raconter honnêtement une vie sans l’accord de la personne ?"],
    rounds: [
      ["Did she ever explain why she left?","Sépare la trace écrite de ton interprétation.","Her letters *hint at* a disagreement.","Laisser entendre indirectement."],
      ["You make her sound rather selfish.","Reconnais une lecture possible.","I can see how it might *come across that way*.","Donner cette impression."],
      ["Her brother tells a different story.","Réconcilie deux récits.","The accounts aren't *mutually exclusive*.","Pas nécessairement incompatibles."],
      ["Why leave the ending unresolved?","Défends une limite volontaire.","Anything more would be *pure conjecture*.","Une supposition sans fondement vérifiable."]
    ]
  },
  {
    topic: ["La bibliothèque numérique","arbitrer entre accès rapide et conservation","Numériser suffit-il à préserver une œuvre ?"],
    rounds: [
      ["Why keep the original once it's scanned?","Décris ce que perd une copie.","The scan *fails to capture* the texture of the paper.","Ne pas parvenir à restituer."],
      ["But hardly anyone visits the archive.","Distingue fréquence et importance.","Low demand doesn't *rule out* scholarly value.","Ne pas exclure."],
      ["Our files will last forever, won't they?","Interroge une hypothèse cachée.","That *presupposes* we'll still be able to read the format.","Supposer comme condition préalable."],
      ["What would you save first?","Propose un critère défendable.","I'd favour items *at greatest risk* of decay.","Les plus exposés à un risque."]
    ]
  },
  {
    topic: ["La ville en chiffres","expliquer pourquoi deux indicateurs racontent des histoires différentes","Une moyenne peut-elle décrire la vie quotidienne ?"],
    rounds: [
      ["Rents have fallen, so why are people complaining?","Distingue moyenne et expérience individuelle.","The average *masks* sharp increases in certain streets.","Masquer un contraste."],
      ["Surely the survey speaks for itself?","Questionne la représentativité.","Tenants who moved away were *left out* of the survey.","Ne pas être inclus."],
      ["Are you saying the council manipulated the figures?","Évite une accusation non démontrée.","I wouldn't *ascribe* any particular motive to them.","Attribuer une intention."],
      ["What would settle the disagreement?","Demande une comparaison homogène.","We'd need to *compare like with like*.","Comparer des éléments comparables."]
    ]
  },
  {
    topic: ["Le rire enregistré","analyser l’influence d’une bande sonore","Une comédie doit-elle guider la réaction du public ?"],
    rounds: [
      ["Did the audience really laugh that much?","Exprime une réserve technique.","The reaction may have been *played up* in the edit.","Amplifier l’importance."],
      ["Why does the silence feel awkward?","Explique une attente acquise.","We've *grown accustomed to* hearing a reaction.","S’être habitué à."],
      ["Does that make the show dishonest?","Distingue mise en scène et tromperie.","There's a *fine line* between emphasis and manipulation.","Frontière ténue."],
      ["Would you remove every laugh?","Défends une exception.","I'd keep the laughter *where it serves a purpose*.","Quand un élément remplit une fonction."]
    ]
  },
  {
    topic: ["Le jury partagé","départager originalité et maîtrise technique","Faut-il récompenser une œuvre audacieuse mais imparfaite ?"],
    rounds: [
      ["Why pick a film with such obvious flaws?","Défends la prise de risque.","Its ambition *outweighs* its shortcomings.","Peser davantage que."],
      ["You seem to dismiss technical skill.","Reconnais une qualité indépendante.","The camera work is impressive *in its own right*.","Pour sa valeur propre."],
      ["The audience walked out halfway through.","Conteste une généralisation.","A handful of departures *hardly amounts to* a verdict.","Ne suffit guère à constituer."],
      ["How would you justify the prize publicly?","Fais ressortir une innovation précise.","It *breaks new ground* in visual storytelling.","Ouvrir une voie nouvelle."]
    ]
  },
  {
    topic: ["La semaine silencieuse","évaluer une expérience de travail sans réunions","Le silence numérique bénéficie-t-il à tout le monde ?"],
    rounds: [
      ["Productivity went up, didn't it?","Délimite le résultat.","Output rose *in the short term*.","À court terme."],
      ["Who found the experiment hardest?","Oppose deux expériences.","New staff struggled *whereas* veterans welcomed the quiet.","Alors que, pour marquer un contraste."],
      ["What did the weekly totals miss?","Nomme un coût différé.","The backlog only *came to light* later.","Devenir apparent."],
      ["Should we repeat the experiment?","Conditionne ta réponse à un changement.","I'd repeat it *on the understanding that* support stays available.","À condition qu’il soit entendu que."]
    ]
  },
  {
    topic: ["Le témoin hésitant","présenter un souvenir dont certains détails sont incertains","La précision du récit garantit-elle sa fiabilité ?"],
    rounds: [
      ["Are you certain the coat was blue?","Limite la portée de ton souvenir.","It was dark blue *as far as I recall*.","Autant que je m’en souvienne."],
      ["Why did you change your account?","Reconnais une confusion spécifique.","I *mixed up* the dates of the two visits.","Confondre deux choses."],
      ["Did your friend influence your memory?","Admets une possibilité rétrospective.","His description may have *coloured* my recollection.","Influencer la perception."],
      ["What can you say with confidence?","Distingue observation et conclusion.","I can *vouch for* her presence, not her intentions.","Attester ce qu’on sait personnellement."]
    ]
  },
  {
    topic: ["Le prix du silence","interpréter un accord tacite dans une équipe internationale","Le silence vaut-il consentement ?"],
    rounds: [
      ["Nobody raised a single objection.","Distingue silence et approbation.","Silence *needn't imply* consent.","N’implique pas nécessairement."],
      ["We gave everyone a chance to speak.","Souligne le poids de la hiérarchie.","Few would *risk contradicting* the chair in public.","Risk prend le verbe en -ing."],
      ["Why ask again behind closed doors?","Défends une consultation confidentielle.","Anonymity may *elicit* a more candid response.","Susciter une réponse."],
      ["Would you overturn a unanimous vote?","Reformule la prémisse avec tact.","I *take issue with* the word unanimous.","Contester un point précis."]
    ]
  },
  {
    topic: ["L’ironie en traduction","traduire un compliment ambigu sans le rendre insultant","Peut-on garder une ambiguïté volontaire en changeant de langue ?"],
    rounds: [
      ["She called the proposal interesting. That's praise, right?","Propose une lecture sceptique.","It might be *a polite way of* withholding approval.","Façon polie de ne pas se prononcer."],
      ["Wouldn't a literal translation do?","Nomme un sous-entendu culturel.","We'd lose the *understated* criticism.","Critique formulée avec retenue."],
      ["Why not spell out what she meant?","Défends l’ambiguïté intentionnelle.","That would *rob the line of* its ambiguity.","Priver une réplique de sa nuance."],
      ["Which reading would you endorse?","Justifie une préférence sans certitude.","I'd *lean towards* irony given the pause.","Pencher pour une interprétation."]
    ]
  },
  {
    topic: ["La promesse électorale","interroger une formulation volontairement vague","Une promesse sans date engage-t-elle son auteur ?"],
    rounds: [
      ["We aim to deliver improvements in due course.","Demande une échéance mesurable.","Could you *pin down* a date for the first change?","Préciser ce qui reste flou."],
      ["Our direction of travel is clear.","Distingue intention et engagement.","An aspiration *falls short of* a commitment.","Ne pas atteindre le seuil."],
      ["The details are still under discussion.","Demande ce qui est déjà décidé.","What, *if anything*, has been agreed?","Incise qui laisse ouverte la possibilité de rien."],
      ["Isn't your criticism a little premature?","Ramène la discussion au choix des mots.","My concern *lies with* the wording, not the outcome.","Situer précisément le problème."]
    ]
  },
  {
    topic: ["Le restaurant étoilé","rédiger une critique exigeante et équitable","Le service peut-il compenser un plat décevant ?"],
    rounds: [
      ["Was the meal worth the journey?","Donne un verdict en demi-teinte.","The setting *almost made up for* the disappointing food.","Compenser presque entièrement."],
      ["Everyone raves about the dessert.","Exprime une déception mesurée.","It didn't quite *live up to* the hype.","Être à la hauteur des attentes."],
      ["The chef says simplicity was the point.","Accorde l’intention et critique l’exécution.","Simplicity *need not come at the expense of* flavour.","Ne doit pas forcément se faire au détriment de."],
      ["Would you give them another chance?","Formule un éloge avec réserve.","I'd return for the service *if nothing else*.","Ne serait-ce que pour cela."]
    ]
  },
  {
    topic: ["L’histoire effacée","arbitrer la réécriture d’un panneau de musée","Une exposition doit-elle montrer ses propres incertitudes ?"],
    rounds: [
      ["Why replace a familiar description?","Explique le parti pris d’un terme.","The old label *glosses over* how the object was acquired.","Passer rapidement sur un point gênant."],
      ["Won't visitors find two accounts confusing?","Présente un désaccord éclairant.","The contrast *sheds light on* the gaps in our records.","Éclairer un point."],
      ["Do we really need another qualification?","Défends une réserve importante.","That caveat *has a bearing on* who can claim ownership.","Avoir une incidence sur."],
      ["What if the original account turns out to be true?","Propose une réponse révisable.","We should *leave room for* new evidence.","Laisser une place à."]
    ]
  },
  {
    topic: ["Une excuse de trop","analyser puis améliorer une déclaration de crise","Une excuse peut-elle être crédible sans réparation ?"],
    rounds: [
      ["They regret that offence was caused.","Identifie ce que le passif dissimule.","The wording *sidesteps* the question of responsibility.","Éviter habilement une question."],
      ["At least they acknowledged the incident.","Accorde un progrès minimal.","It's *a step in the right direction*, albeit a small one.","Un premier pas, avec réserve."],
      ["Why do you doubt their sincerity?","Distingue attitude et effets observables.","I'm judging their actions *rather than* their motives.","Plutôt que, pour corriger une opposition."],
      ["What would a meaningful response entail?","Exige un engagement suivi d’effet.","They need to *follow through on* their promises.","Tenir concrètement ses engagements."]
    ]
  },
  {
    topic: ["Le bénéfice du doute","défendre une décision impopulaire prise dans l’urgence","Peut-on juger une décision au seul vu de ses résultats ?"],
    rounds: [
      ["The outcome was disastrous. What else matters?","Distingue jugement rétrospectif et contexte.","It's easy to criticise *with hindsight*.","Avec le recul."],
      ["They ignored a warning, though.","Distingue négligence et arbitrage.","They *weighed it against* conflicting advice.","Mettre en balance."],
      ["Would you absolve them of all blame?","Refuse une opposition binaire.","Context *doesn't let them off the hook*.","N’efface pas leur responsabilité."],
      ["How should the review be framed?","Propose une règle d’évaluation.","Judge the decision *in light of* what was known then.","À la lumière de."]
    ]
  },
  {
    topic: ["L’accord de dernière minute","élaborer un compromis public qui ne trahisse aucune des parties","Un accord volontairement ambigu peut-il durer ?"],
    rounds: [
      ["Both sides say they've won. Which one is wrong?","Distingue gains immédiats et enjeux à long terme.","The two claims *can be reconciled* over different time horizons.","Rendre compatibles deux affirmations."],
      ["Isn't the ambiguity deliberate?","Reconnais l’ambiguïté sans prêter d’intention.","The wording *lends itself to* conflicting interpretations.","Se prêter à plusieurs lectures."],
      ["Why not settle the dispute once and for all?","Explique la fonction du compromis.","The clause *buys us time* without resolving the dispute.","Gagner du temps sans résoudre le fond."],
      ["Give me a sentence both sides can sign.","Construis une clause qui préserve deux positions.","We'll proceed *without prejudice to* either party's position.","Sans préjuger de la position de chacun."]
    ]
  },
  {
    topic: ["Le portrait radiophonique","restituer un témoignage à la radio sans en imiter les défauts","Corriger les hésitations dénature-t-il la parole ?"],
    rounds: [
      ["Why leave such a long pause in the recording?","Défends la valeur narrative du silence.","The pause *speaks volumes* about her reluctance.","En dire long."],
      ["You cut several repetitions, though.","Explique une distinction éditoriale.","I drew *a distinction between* hesitation and emphasis.","Distinguer deux fonctions."],
      ["Her family says she sounds cold.","Accueille une lecture divergente.","I wouldn't *discount* their reading of her tone.","Ne pas écarter une interprétation."],
      ["How would you introduce the clip?","Contextualise sans dicter une émotion.","What follows *was recorded in the wake of* her resignation.","Dans le sillage immédiat de."]
    ]
  },
  {
    topic: ["Le procès d’une idée","réfuter une thèse après en avoir formulé la meilleure défense","Faut-il privilégier les projets dont les résultats se mesurent facilement ?"],
    rounds: [
      ["What's the strongest argument for measurement?","Formule honnêtement la position adverse.","It makes spending *open to scrutiny*.","Soumettre à un examen attentif."],
      ["Then why not rank every project by its score?","Dénonce une confusion de catégories.","That *conflates* ease of measurement with importance.","Confondre deux critères distincts."],
      ["Surely an imperfect measure beats none at all.","Expose une conséquence paradoxale.","A poor measure may *skew* the very behaviour it tracks.","Fausser ou orienter artificiellement."],
      ["Where would you draw the line?","Propose un principe avec une limite.","Use scores to inform decisions, *not to pre-empt* them.","Éclairer sans décider par avance."]
    ]
  },
  {
    topic: ["Le droit au dernier mot","animer un débat entre experts aux conclusions incompatibles","L’équilibre du temps de parole garantit-il l’équité ?"],
    rounds: [
      ["Should each side get exactly ten minutes?","Distingue égalité et proportion.","Equal time *is no guarantee of* fair treatment.","Ne garantit nullement."],
      ["Are you questioning my expertise?","Recentre la critique sur son domaine.","I'm asking where the *limits of your expertise* lie.","Interroger le champ de compétence."],
      ["My opponent hasn't answered my point.","Reformule la divergence sans accusation.","You seem to be *talking past each other*.","Parler sans répondre au même problème."],
      ["What can listeners take away from this?","Dégage un accord minimal.","The dispute *centres on* timing, not necessity.","Se concentrer sur le cœur du différend."]
    ]
  },
  {
    topic: ["Un héritage encombrant","présenter un hommage qui reconnaît aussi les torts de son sujet","Une cérémonie peut-elle conjuguer mémoire et critique ?"],
    rounds: [
      ["Is today really the time for criticism?","Défends une évocation honnête.","An honest tribute *need not gloss over* difficult truths.","Un hommage n’exige pas de passer sous silence."],
      ["How can you honour someone you disagree with?","Dissocie relation et assentiment.","Affection *doesn't amount to* unconditional approval.","Ne revient pas à approuver."],
      ["Some guests want that passage removed.","Propose une reformulation fidèle.","We could *temper the language* without altering the substance.","Modérer les termes sans changer le fond."],
      ["What should the final line convey?","Compose une conclusion qui maintient la tension.","We owe her both our gratitude and *an honest reckoning* with her legacy.","Un examen lucide du bilan laissé."]
    ]
  },
  {
    topic: ["La chute inattendue","défendre deux lectures opposées d’une même scène","Une œuvre doit-elle trancher ses ambiguïtés ?"],
    rounds: [
      ["Surely the last smile proves he knew all along.","Désamorce une certitude interprétative.","That reading *rests on the assumption* that the smile is sincere.","Reposer sur une hypothèse."],
      ["What else could it possibly mean?","Défends une interprétation moins évidente.","It could *just as easily* be a sign of relief.","Tout aussi bien."],
      ["But the director confirmed my theory.","Distingue intention et effet produit.","Her explanation *doesn't exhaust* the possibilities of the scene.","Ne pas épuiser les lectures possibles."],
      ["Can you sum up both readings in one sentence?","Construis un parallèle équilibré.","What looks like triumph to one viewer *strikes another as* surrender.","Produire une impression différente selon le regard."]
    ]
  },
  {
    topic: ["Le grand oral","prononcer un discours puis le défendre devant un public sceptique","Peut-on convaincre sans simplifier à l’excès ?"],
    rounds: [
      ["What's the one thing we should remember?","Énonce ta thèse avec une antithèse.","Clarity *is not synonymous with* certainty.","Ne pas prendre deux qualités pour des synonymes."],
      ["Isn't that a convenient excuse for being vague?","Distingue prudence et esquive.","Precision sometimes *calls for* an explicit admission of uncertainty.","Exiger dans certaines circonstances."],
      ["Name a fact that would change your mind.","Énonce une condition qui invaliderait ton argument.","I'd *reconsider my position* if clearer warnings consistently led to worse decisions.","Préciser ce qui ferait réviser une position."],
      ["You have twenty seconds left. Why should we listen?","Conclue par une image et un appel à agir.","A map can mark unknown territory. Let's *do the same* with our claims.","Transposer une image à une action."]
    ]
  }
]
