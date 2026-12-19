// Ordre stable : les identifiants du carnet et les pistes audio suivent celui des cartes.
const lessons = [
  {
    topic: ["Dernier train pour Bath","obtenir un autre trajet après avoir raté une correspondance","Faut-il garantir les correspondances même si cela retarde tout un train ?","We held the train for six minutes and spared thirty passengers a night on the platform. For them, it made all the difference.","Six minutes cost me the last bus home. Nobody counted the people who missed a connection further down the line.","Tu es responsable du réseau. Annonce la décision à deux groupes de voyageurs aux intérêts opposés.","Une famille voyage avec un enfant et le seul car disponible est presque plein."],
    cards: [
      ["Where were you headed?","Précise ta destination et l’urgence.","I'm due in Bath for a wedding rehearsal tonight.","Be due somewhere · être attendu quelque part."],
      ["Could you get off at Reading instead?","Demande comment poursuivre ton trajet.","How would I get from there to Bath?","Get off · descendre d’un véhicule."],
      ["Did they tell you about the delay?","Dis que personne ne t’a prévenu.","Nobody gave me a heads-up.","Give someone a heads-up · prévenir à l’avance."],
      ["When did the doors close?","Indique que le train était déjà parti à ton arrivée.","By the time I reached the platform, the train had already left.","Le past perfect situe le départ avant ton arrivée."],
      ["What would help right now?","Propose deux solutions acceptables.","Either a taxi or a seat on the next coach would work.","Either… or… présente deux possibilités."],
      ["Can you pay for the cab yourself?","Demande si tes frais seront remboursés.","Will you cover the cost of the cab?","Cover the cost · prendre les frais en charge."],
      ["Could you wait until tomorrow?","Explique la conséquence avec une hypothèse.","If I waited until tomorrow, I'd miss the ceremony.","If + prétérit puis would pour une hypothèse."],
      ["We only have one seat left.","Négocie pour deux passagers.","We're travelling together. Could you check for cancellations?","Commence par le contexte avant de demander."],
      ["Strictly speaking, we did make an announcement. Whether anyone could hear it over the drilling is another matter.","Quelle distinction fait l’agent ?","They announced it, but the noise may have drowned it out.","Drown out · couvrir un son. L’agent admet une limite."],
      ["Can I close the case now?","Confirme ce qui reste à régler.","Not quite. I still need a booking reference.","Not quite atténue le refus."]
    ]
  },
  {
    topic: ["Le dîner surprise","organiser une surprise sans exclure un ami au budget limité","Doit-on partager l’addition à parts égales ?","Splitting the bill saves us ten awkward minutes with a calculator. Next time, the person who ordered less might be the one who orders more.","I had soup and water. Subsidising three bottles of wine is an odd price to pay for avoiding an awkward conversation.","Tu es l’hôte. Réconcilie deux invités après une remarque sur l’argent sans révéler leur situation personnelle.","Le restaurant exige un menu unique et un acompte non remboursable."],
    cards: [
      ["How many people are coming?","Estime sans donner de chiffre définitif.","Roughly a dozen, including the birthday girl.","Roughly · environ."],
      ["Can everyone afford the tasting menu?","Dis que c’est au-dessus de ton budget.","It's a bit out of my price range.","Out of my price range · trop cher pour moi."],
      ["Who'll pay for the cake?","Propose une petite contribution de chacun.","Why don't we all chip in?","Chip in · participer aux frais."],
      ["Shall I tell her about the party?","Exprime une préférence avec un autre sujet.","I'd rather you kept it a surprise.","Après would rather + autre sujet, le prétérit exprime un souhait présent."],
      ["What if someone doesn't drink?","Propose une règle simple.","Let's keep drinks on a separate tab.","A tab · une note au restaurant."],
      ["I nearly told her yesterday!","Demande de ne pas vendre la mèche.","Please don't let the cat out of the bag.","Let the cat out of the bag · révéler un secret."],
      ["Is the booking final?","Pose une condition avec unless.","We'll lose the table unless we pay today.","Unless signifie « à moins que ». Évite la double négation."],
      ["How do we bring up the price?","Trouve une formule discrète pour le groupe.","Would everyone be comfortable with thirty pounds a head?","A head · par personne."],
      ["How thoughtful of them to choose somewhere affordable. I only had to cancel my holiday.","Que critique la personne ?","She's being sarcastic about how expensive the place is.","L’exagération inverse le compliment initial."],
      ["Will you send the invitation?","Dicte une invitation qui laisse une porte de sortie.","Join us for dinner or just drop by for cake.","Drop by · passer brièvement."]
    ]
  },
  {
    topic: ["Le colis introuvable","obtenir une solution quand une livraison est marquée comme reçue","Une photo suffit-elle à prouver la livraison ?","Drivers photograph the parcel and the doorway. It takes seconds and settles most disputes before the customer has to call.","The photograph shows a brown box against a blue door. There are forty identical doors in our building, and mine is green.","Tu gères les réclamations. Rédige une réponse qui reconnaît le problème sans accuser le livreur.","Le vendeur propose seulement un avoir et le cadeau est pour demain."],
    cards: [
      ["What seems to be the problem?","Expose la contradiction en une phrase.","It says delivered, but nothing's arrived.","Nothing est déjà négatif."],
      ["Have you checked with the neighbours?","Dis que tu as éliminé cette piste.","I've already ruled that out.","Rule out · écarter une possibilité."],
      ["Can you call again tomorrow?","Demande une réponse aujourd’hui.","Could you get back to me today?","Get back to someone · recontacter."],
      ["Where did the driver leave it?","Demande poliment où le colis a été déposé.","Could you tell me where it was left?","Dans une question indirecte, garde l’ordre sujet puis verbe."],
      ["What makes you think that's not your door?","Décris un détail qui invalide la photo.","For one thing, my door opens the other way.","For one thing introduit un premier argument."],
      ["Should I contact the courier?","Demande une enquête.","Yes, please look into it.","Look into · examiner un problème."],
      ["Did anyone sign for it?","Exprime une déduction négative sur le passé.","It can't have been me. I was at work.","Can't have + participe passé exprime une impossibilité passée."],
      ["Would a replacement do?","Accepte sous condition de délai.","Only if you can guarantee delivery by noon.","Only if · seulement si."],
      ["Your parcel is in a safe place. For security reasons, we can't disclose where that is.","Explique le paradoxe.","The security measure stops the recipient from finding the parcel.","Le moyen choisi contredit le but annoncé."],
      ["Anything else before we hang up?","Récapitule le délai convenu.","Just to confirm, you'll call before six, right?","Just to confirm introduit une vérification."]
    ]
  },
  {
    topic: ["Un toit à partager","convaincre un colocataire de revoir les règles de vie","Le télétravail donne-t-il la priorité sur les pièces communes ?","The kitchen is the only room with reliable Wi-Fi. Asking for an hour of quiet each morning seems a modest compromise.","An hour of quiet turns into an afternoon of whispered conversations. I pay for a home, not a desk in somebody else's office.","Joue le médiateur et rédige une règle qui prévoit une exception mesurable.","Un troisième colocataire travaille de nuit et dort le matin."],
    cards: [
      ["Is something bothering you?","Aborde le bruit sans accuser.","I've been finding it hard to concentrate lately.","Décris l’effet sur toi avant d’attribuer une faute."],
      ["Can you hear me from your room?","Demande de baisser le volume.","Could you keep it down after ten?","Keep it down · faire moins de bruit."],
      ["Who cleans the kitchen?","Propose d’alterner.","Let's take turns cleaning it.","Take turns + -ing · faire à tour de rôle."],
      ["How long has this been going on?","Décris une situation continue depuis ton arrivée.","I've been working from home since I moved in.","Since + événement passé situe le début."],
      ["Why can't you use the bedroom?","Donne une contrainte matérielle.","There's barely enough room for the bed.","Barely enough · tout juste assez."],
      ["Are we both happy with this?","Propose un compromis.","Could we meet halfway on the hours?","Meet halfway · faire chacun un pas."],
      ["Do you mind if I use the table?","Donne ton accord avec une réserve.","Not at all, as long as you clear it afterwards.","Pour accepter après Do you mind, réponds Not at all."],
      ["When should we review the rules?","Fixe une période d’essai.","Let's try this for a fortnight and compare notes.","A fortnight · deux semaines."],
      ["It's lovely having a home office. I just hadn't realised it would be yours.","Quelle est la cible de l’ironie ?","One flatmate has taken over a shared space.","Le possessif final change le sens du compliment."],
      ["What shall we put in writing?","Résume l’accord sans ambiguïté.","The kitchen is quiet from nine to ten on weekdays.","Précise les jours et les heures."]
    ]
  },
  {
    topic: ["Le devis impossible","défendre le prix d’une commande sur mesure","Un artisan doit-il détailler sa marge ?","A detailed quote shows the hours behind the finished piece. Clients who see the work involved are less likely to mistake a fair price for a random number.","Customers are buying a result. Listing every minute invites them to dispute the cost of skills that took years to acquire.","Inverse les rôles. Compare deux devis devant une commission en reconnaissant les limites de tes informations.","L’acheteur exige une remise de quinze pour cent sans changer la livraison."],
    cards: [
      ["Why is your quote higher?","Explique la différence de qualité.","We make each piece to order and finish it by hand.","To order · sur commande."],
      ["Can you lower the price?","Propose de réduire la prestation.","We could scale back the packaging.","Scale back · réduire la portée."],
      ["Is delivery included?","Précise que tu en as tenu compte.","I've factored shipping into the price.","Factor something in · intégrer au calcul."],
      ["What if we ordered twice as many?","Fais une offre hypothétique.","Were you to double the order, we could offer a discount.","Were you to est une variante formelle de if you were to."],
      ["How long is the quote valid?","Donne une limite et sa raison.","Until Friday, when our supplier revises prices.","Until précise la fin de validité."],
      ["Would cheaper materials work?","Refuse de rogner sur la qualité.","I won't cut corners on materials.","Cut corners · faire des économies au détriment de la qualité."],
      ["Can you promise a fixed price?","Ajoute une condition avec provided.","Yes, provided the specifications stay the same.","Provided signifie « à condition que »."],
      ["Your competitor charges less.","Demande une comparaison équitable.","Does their quote include the same level of support?","Vérifie le périmètre avant de défendre ton prix."],
      ["Your quote is refreshingly transparent. I can see exactly which extras I can't afford.","Qu’est-ce qui est apprécié et critiqué ?","The breakdown is clear, but the extras are too expensive.","Un compliment sincère peut précéder une objection."],
      ["What's the next step on your end?","Engage-toi sur une action vérifiable.","I'll send two options by close of business.","By close of business · avant la fin de la journée de travail."]
    ]
  },
  {
    topic: ["La réunion qui dérape","recadrer une réunion et faire décider une équipe","Faut-il décider même sans consensus ?","A delayed decision is still a decision. Every week we spend seeking agreement is a week our smallest competitor spends shipping a product.","People rarely challenge a deadline in a crowded room. A private objection after the meeting saved us from launching a product nobody could maintain.","Rédige le compte rendu du point de vue du seul membre en désaccord, puis de la présidente.","La personne qui décide quitte la réunion dans trois minutes."],
    cards: [
      ["What are we trying to achieve today?","Formule le résultat attendu.","We need to agree on a launch date.","Agree on porte sur l’objet de l’accord."],
      ["Can we discuss the logo first?","Ramène la discussion au sujet.","Can we get back to the timeline?","Get back to · revenir à."],
      ["Have we missed anything important?","Soulève un risque délicat.","I'd like to flag a staffing issue.","Flag an issue · signaler un problème."],
      ["Are you saying the plan is unrealistic?","Utilise une phrase clivée pour préciser le problème.","It's the deadline that worries me.","It is… that met un élément en relief."],
      ["Nobody else seems worried.","Invite un collègue à exprimer ses réserves.","Sam, how does this look from your side?","Une question ouverte évite de suggérer la réponse."],
      ["What about the budget question?","Propose de la reprendre plus tard.","Let's park that for now.","Park a question · laisser une question de côté provisoirement."],
      ["Should we go ahead without testing?","Marque une opposition forte avec inversion.","Under no circumstances should we skip testing.","Une expression négative placée en tête entraîne une inversion."],
      ["Who is going to own this?","Répartis les responsabilités.","I'll handle testing if you take care of training.","Own a task · en assumer la responsabilité."],
      ["I'm glad we all agree. Those of you who weren't invited can raise objections next year.","Pourquoi le consensus est-il douteux ?","The people most likely to disagree were left out.","L’unanimité dépend du choix des participants."],
      ["Could you sum that up for the minutes?","Résume l’action et l’échéance.","We agreed to test the release by Thursday.","The minutes · le compte rendu."]
    ]
  },
  {
    topic: ["L’entretien à rebours","évaluer une offre d’emploi et négocier tes conditions","Une semaine de quatre jours est-elle un avantage si les horaires s’allongent ?","I spend one less day commuting and finally have time to study. Longer shifts are a price I am willing to pay.","The extra day off sounds wonderful until you try to collect a child after a ten-hour shift. Flexibility depends on who controls the hours.","Conseille deux candidats aux priorités opposées sans imposer ton propre choix.","On t’offre un meilleur salaire mais aucune garantie sur tes horaires."],
    cards: [
      ["Why are you considering a move?","Explique ce que tu recherches sans critiquer ton employeur.","I'm ready to lead a small team.","Be ready to + verbe exprime une disponibilité."],
      ["Would you take on a second project?","Demande quelles tâches seraient reportées.","What would I have to put on hold?","Put on hold · suspendre provisoirement."],
      ["What sets you apart?","Mets en avant une compétence transférable.","I can break down complex ideas for clients.","Break down · décomposer pour rendre clair."],
      ["Have you ever managed a team?","Distingue expérience et événement daté.","I've led two teams. I joined the first one in May.","Present perfect pour le bilan, prétérit pour la date."],
      ["What did you learn from a mistake?","Parle d’un échec et de ce que tu as changé.","I underestimated demand, so I now plan for several scenarios.","Relie une action passée à une habitude présente."],
      ["Is the salary acceptable?","Demande une marge de négociation.","Is there any room for manoeuvre?","Room for manoeuvre · marge de manœuvre."],
      ["Are you comfortable with longer days?","Exprime une habitude en cours d’acquisition.","I'm still getting used to working longer shifts.","Get used to + -ing signifie s’habituer à."],
      ["What would make you say yes?","Énonce ta priorité et un point négociable.","I need predictable hours, but I'm flexible on location.","Flexible on · ouvert à la discussion sur."],
      ["We don't watch the clock here. In fact, most people forget what time it is until the last train has gone.","Quel risque se cache derrière cet argument ?","Long unpaid hours might be an unspoken expectation.","Might présente une hypothèse sans en faire une certitude."],
      ["Can you give us an answer today?","Gagne du temps sans fermer la porte.","Could I sleep on it and call tomorrow?","Sleep on it · prendre le temps de réfléchir."]
    ]
  },
  {
    topic: ["Une critique publique","répondre à un avis client injuste sans envenimer la situation","Faut-il répondre publiquement à toutes les critiques ?","Silence leaves a single account of events on public display. A brief factual reply can reassure readers who will never contact the business.","Every public reply gives the dispute another audience. My complaint was resolved privately, yet the company kept quoting me online.","Écris deux versions de la réponse, une pour le client et une pour les lecteurs, sans divulguer d’informations personnelles.","Le client ajoute une accusation nouvelle après tes excuses."],
    cards: [
      ["Have you read the review?","Résume la plainte sans prendre parti.","The customer says the order arrived damaged.","Attribue la déclaration à sa source."],
      ["Should we ignore it?","Propose une prise de contact.","Let's reach out to the customer first.","Reach out to · prendre contact avec."],
      ["How do we calm things down?","Propose de reconnaître le désagrément.","We can take the heat out of it by acknowledging the delay.","Take the heat out of · apaiser une tension."],
      ["Are you admitting fault?","Exprime un regret sans conclure sur la cause.","I'm sorry the parcel arrived in that condition.","Sorry + proposition reconnaît ce qui s’est produit."],
      ["What evidence do we have?","Sépare les faits des suppositions.","We know when it left, but not when it was damaged.","Une opposition explicite délimite ce que tu sais."],
      ["Can you resolve it by noon?","Propose de revenir vers le client.","I'll follow up as soon as I hear back.","Follow up · assurer le suivi."],
      ["What should we have done differently?","Évoque une occasion manquée à la voix passive.","The customer should have been notified sooner.","Should have been + participe passé pour une action attendue dans le passé."],
      ["What if they refuse a replacement?","Offre un autre choix.","In that case, we could refund the delivery fee.","In that case · dans ce cas."],
      ["Their apology was so personal that it began with the words, insert customer name here.","Pourquoi la personne est-elle vexée ?","The company sent an unfinished template instead of a personal reply.","Le détail concret contredit le mot personal."],
      ["How do we end the reply?","Invite à poursuivre en privé.","Please message us directly so we can sort this out.","Sort out · résoudre."]
    ]
  },
  {
    topic: ["Le mot de trop","réparer un malentendu après une plaisanterie","Qui décide si une plaisanterie est déplacée ?","The joke was about my own shortcomings. I wish someone had asked what I meant before deciding who the target was.","I knew exactly what the speaker meant. That did not stop everyone at the table turning to look at me.","Reformule la même excuse pour un ami puis pour une réunion formelle, sans effacer ta responsabilité.","La personne accepte tes excuses mais refuse que tu reparles de l’incident en public."],
    cards: [
      ["Did you notice how quiet it got?","Décris le changement d’ambiance.","The whole table went silent.","Go + adjectif décrit un changement d’état."],
      ["Was that supposed to be funny?","Reconnais que la blague est tombée à plat.","I know, the joke fell flat.","Fall flat · ne pas produire l’effet attendu."],
      ["What did you mean by that?","Explique que tu te moquais de toi-même.","I was poking fun at myself.","Poke fun at · se moquer de."],
      ["Why didn't you say something sooner?","Explique ce que tu aurais fait si tu avais compris.","Had I realised, I'd have apologised straight away.","Had I realised remplace if I had realised."],
      ["Are you sorry or just embarrassed?","Présente des excuses sans te justifier.","I'm sorry I put you in that position.","Évite les excuses conditionnelles du type sorry if."],
      ["Should I explain it to the others?","Propose de ne pas remuer le passé.","I'd rather not bring it up again.","Bring up · aborder un sujet."],
      ["Do you think she's still upset?","Formule une hypothèse sans certitude.","She may have taken it personally.","May have + participe passé indique une possibilité passée."],
      ["What can I do to help?","Demande un avis sincère.","Tell me honestly how it came across.","Come across · donner une impression."],
      ["Well, at least one person enjoyed the joke, and he's still telling it.","Qui trouve la blague drôle ?","Apparently only the person who told it.","Le dernier pronom identifie la cible de la pique."],
      ["Are we all right now?","Rassure tout en posant une limite.","We are, but let's leave my family out of it next time.","Leave someone out of it · ne pas mêler quelqu’un à l’affaire."]
    ]
  },
  {
    topic: ["La rumeur du jour","vérifier une information avant de la relayer","Une correction doit-elle être aussi visible que l’annonce initiale ?","We corrected the headline within minutes. Repeating the error in a separate post might have introduced it to thousands of new readers.","The first headline reached my phone as a notification. Unless I happened to reopen the article, the correction was invisible.","Présente les faits en trente secondes puis produis un rectificatif qui distingue erreur, incertitude et mensonge.","Ta source retire son témoignage juste avant ton intervention."],
    cards: [
      ["Where did you hear that?","Explique que l’information est indirecte.","I heard it from a colleague who was at the meeting.","Who introduit une relative portant sur la personne."],
      ["Can we trust the numbers?","Propose de les vérifier.","I'll double-check them against the original report.","Check against · comparer à une référence."],
      ["Who started the rumour?","Propose de remonter à la source.","Let's track down the first person who posted it.","Track down · retrouver après recherche."],
      ["Is the director resigning?","Rapporte une affirmation non confirmée au passif.","The director is said to be considering it.","Is said to permet de rapporter avec distance."],
      ["What do we know for sure?","Donne un fait et une question ouverte.","The meeting took place. Its purpose is still unclear.","Still marque la persistance du doute."],
      ["Should we publish the story now?","Demande de patienter avant publication.","Let's hold off until we have confirmation.","Hold off · attendre avant d’agir."],
      ["Did anyone deny the claim?","Rapporte les paroles passées d’une porte-parole.","She said she hadn't seen the figures.","Le past perfect situe la lecture avant la prise de parole."],
      ["How should we correct the story?","Propose une correction transparente.","I'd explain what changed and when we found out.","What changed désigne ce qui a changé."],
      ["The report has been independently confirmed by three websites, all quoting the same anonymous post.","Qu’est-ce qui fragilise la confirmation ?","The three sites rely on a single source.","Le nombre de reprises ne garantit pas des sources indépendantes."],
      ["What's your headline now?","Choisis un titre prudent en anglais.","Talks continue as questions remain over leadership.","Un titre factuel peut nommer l’incertitude."]
    ]
  },
  {
    topic: ["La voix du doublage","défendre une adaptation humoristique devant un réalisateur","Peut-on déplacer une référence culturelle pour préserver une plaisanterie ?","The original line names a television presenter nobody here has heard of. Substituting a local celebrity got a laugh at exactly the right moment.","The local reference made the audience laugh, but it also made a retired fisherman from a remote island sound like a London teenager.","Traduis l’intention d’une blague pour deux publics et justifie ce que tu sacrifies dans chaque version.","Le réalisateur exige une réplique de six mots maximum."],
    cards: [
      ["What makes the original line funny?","Décris le contraste entre ton et situation.","He sounds completely serious in a ridiculous situation.","Sounds suivi d’un adjectif exprime une impression."],
      ["Why doesn't the joke work in English?","Dis que le jeu de mots disparaît.","The pun gets lost in translation.","Get lost in translation · perdre son effet lors de la traduction."],
      ["Could we shorten the line?","Propose de supprimer la première partie.","We could cut out the opening phrase.","Cut out · supprimer."],
      ["Which version sounds more natural?","Comparaison progressive entre deux versions.","The shorter it is, the better it sounds.","The + comparatif répété relie deux évolutions."],
      ["Does the accent matter here?","Relie la voix à l’identité du personnage.","It tells us where he grew up.","Grow up · grandir."],
      ["How would you make it less harsh?","Propose d’atténuer la critique.","I'd tone down the insult.","Tone down · rendre moins fort."],
      ["Could you keep the original reference?","Formule une concession avec even if.","Even if we keep it, we'll need a visual clue.","Even if traite une hypothèse, even though un fait."],
      ["What would a younger viewer miss?","Imagine une référence devenue obscure.","They might not recognise the old advertising slogan.","Might laisse la place à d’autres interprétations."],
      ["The dubbed version is a triumph of timing. Every mouth closes precisely when the wrong word comes out.","Quelle qualité masque quelle faiblesse ?","The timing is excellent, but the translation misses the meaning.","Distingue synchronisation et fidélité."],
      ["What's your final recommendation?","Défends un choix en une phrase.","Keep the rhythm and change the reference.","Deux impératifs parallèles renforcent la concision."]
    ]
  },
  {
    topic: ["Le musée après minuit","convaincre un musée de tester des ouvertures nocturnes","La gratuité profite-t-elle à tous de la même façon ?","We removed the entrance fee and weekend attendance doubled. The queue now winds around the block before the doors even open.","I can afford the ticket. What I cannot afford is three hours in a queue on my only afternoon off.","Prépare un plaidoyer pour la mairie puis réponds à une objection sur les conditions de travail du personnel.","Le budget autorise une seule ouverture tardive par mois."],
    cards: [
      ["Who are we trying to attract?","Désigne un public précis.","People who work during normal opening hours.","During précède un groupe nominal."],
      ["How can we test the idea?","Propose un essai à petite échelle.","Let's try it out on a Friday.","Try out · mettre à l’essai."],
      ["Where will the money come from?","Propose de réserver une partie du budget.","We could set aside some of the events budget.","Set aside · mettre de côté."],
      ["Would staff have to volunteer?","Exprime une obligation future à la forme passive.","Extra hours will have to be paid.","Will have to be + participe passé."],
      ["What would success look like?","Propose un indicateur différent du nombre de billets.","I'd count first-time visitors, not just tickets.","First-time qualifie une première expérience."],
      ["How do we avoid long queues?","Propose d’étaler les arrivées.","We could spread arrivals out over the evening.","Spread out · répartir dans le temps ou l’espace."],
      ["When can we assess the impact?","Exprime une action achevée à une date future.","By June, we'll have run three trials.","Future perfect · will have + participe passé."],
      ["What if nobody turns up?","Prévois une solution de repli.","We could invite local schools to the next event.","Turn up · se présenter."],
      ["Admission is free, assuming your time is worth nothing and you happen to live next door.","Quels coûts implicites sont évoqués ?","Travel and waiting time still make the visit costly.","Assuming introduit ici deux conditions ironiques."],
      ["Can you pitch it in one sentence?","Résume l’intérêt de l’ouverture tardive.","Open later so more people can walk through the door.","So introduit ici le but."]
    ]
  },
  {
    topic: ["Le projet fantôme","défendre l’arrêt d’un projet qui a déjà coûté cher","Quand la persévérance devient-elle de l’obstination ?","We spent a year learning which approaches do not work. The next experiment will cost a fraction of the first one and could finally settle the question.","Every previous experiment was described as the last one. If the team cannot tell us what would count as failure, there is no real limit on spending.","Mène une audition contradictoire. Formule d’abord l’argument adverse dans sa version la plus convaincante.","Une démonstration réussit pour la première fois mais personne ne parvient à reproduire le résultat."],
    cards: [
      ["Are you really ready to walk away?","Justifie une décision difficile.","I am, unless we can show a clear benefit.","Unless pose ici la seule exception."],
      ["How much have we spent so far?","Explique le dépassement du budget.","We've gone over budget by a third.","Go over budget · dépasser le budget."],
      ["Can we recover any of that money?","Distingue perte financière et acquis.","We can write off the cost and keep the research.","Write off · considérer comme perdu."],
      ["Was the experiment a complete waste?","Fais une concession avec much as.","Much as I regret the expense, we did learn something.","Much as + proposition introduit une concession soutenue."],
      ["Would another month change anything?","Propose un critère d’arrêt.","Only if we agree in advance on what would count as success.","Count as · être considéré comme."],
      ["How do we tell the team?","Propose un arrêt progressif.","Let's wind the project down over two weeks.","Wind down · réduire progressivement une activité."],
      ["Why didn't we act earlier?","Exprime une hypothèse passée aux conséquences présentes.","If we'd stopped in March, we'd have more money now.","Conditionnel mixte · cause passée, conséquence présente."],
      ["What can we use elsewhere?","Donne un exemple de transfert concret.","The booking tool could help our support team.","Could suggère une possibilité réaliste."],
      ["We've nearly reached the finish line. Admittedly, it's the fourth finish line we've nearly reached this year.","Quelle promesse est mise en doute ?","The speaker doubts that the project is really close to completion.","Admittedly concède un fait qui fragilise la thèse initiale."],
      ["What do you need from the board?","Formule une demande nette.","I need approval to move the team to a new project.","Approval to · autorisation de."]
    ]
  },
  {
    topic: ["Le discours improvisé","remplacer au pied levé la personne qui devait prononcer un discours","Un discours doit-il rassurer ou dire toute la vérité ?","The audience needed to know someone was in charge. A confident opening bought us the attention we needed to explain what remained uncertain.","Confidence sounded hollow to the people who had been waiting all morning. One honest admission would have done more than another polished promise.","Fais deux interventions sur les mêmes faits, une allocution solennelle puis une conversation de couloir. Explique chaque changement de ton.","Un journaliste interrompt ton discours pour relever une contradiction dans les chiffres."],
    cards: [
      ["Can you step in at short notice?","Accepte tout en demandant un bref délai.","Give me five minutes to gather my thoughts.","Gather my thoughts · mettre de l’ordre dans mes idées."],
      ["How will you start?","Rends hommage à l’équipe.","I'd like to pay tribute to everyone behind the scenes.","Pay tribute to · rendre hommage à."],
      ["What if you lose your place?","Demande un instant pour reformuler.","Let me put that another way.","Put it another way · le dire autrement."],
      ["Has this ever happened before?","Commence par Never et souligne le caractère inédit.","Never have we faced a challenge quite like this.","Never en tête entraîne l’inversion de l’auxiliaire."],
      ["What can you promise the audience?","Promets une action sans garantir le résultat.","I can promise an update by noon, even if we have no answer yet.","Distingue l’engagement sur le processus du résultat."],
      ["Will you mention the mistake?","Propose de l’assumer franchement.","We need to own up to it.","Own up to · reconnaître sa responsabilité."],
      ["What matters most to people here?","Insiste avec une phrase en What.","What people need most is a straight answer.","What… is met la réponse en relief."],
      ["Someone says the figures don't match. What now?","Accueille l’objection et diffère la réponse.","That's a fair point. Let me check before I answer.","A fair point reconnaît la légitimité de la remarque."],
      ["The speech left no question unanswered, largely because no questions were allowed.","Que cache cette réussite apparente ?","The organisers avoided scrutiny by denying the audience a chance to speak.","Scrutiny · examen critique attentif."],
      ["How will you close the speech?","Termine par une consigne mémorable.","Before you leave, write down the one question we still owe you an answer to.","Une préposition finale est naturelle à l’oral."]
    ]
  }
]
const firstLesson=practiceSets.length
for(const lesson of lessons){
  sessionTitles.push(lesson.topic[0])
  practiceSets.push(lesson.cards)
  practiceAudio.push(...lesson.cards.flatMap(c=>[c[0],c[2]]))
}
