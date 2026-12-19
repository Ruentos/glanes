// Par séance : quatre échanges libres, trois expressions, deux structures et une écoute.
const sessionTitles=['Soirée séries','Un week-end improvisé','Après la projection']
const practiceSets=[
[
["What have you been watching lately?","Recommande une série en deux phrases, sans spoiler.","I've been hooked on a crime drama. You never know who to trust.","Décris le genre puis ce qui te captive."],
["Fancy coming over for the finale tonight?","Décline et propose de remettre ça.","Can I take a rain check? How about Friday instead?","Take a rain check · remettre à une autre fois."],
["What did you think of the lead at first?","Dis que tu as fini par apprécier le personnage.","I wasn't keen on her at first, but she grew on me.","Grow on someone · plaire progressivement."],
["What are you excited about next week?","Dis que tu as hâte de retrouver tes amis avec look forward to.","I'm looking forward to seeing my friends.","Le to est une préposition. Fais-le suivre de seeing."],
["I thought the ending was a complete mess. What about you?","Nuance ton désaccord et donne une raison.","I see your point, but I liked how they left us guessing.","Reconnais son point de vue puis défends le tien."],
["Did you ever find out who sent the letter?","Explique que tu as découvert la vérité par hasard.","I came across the answer in an old interview.","Come across · tomber sur quelque chose par hasard."],
["When did you realise the narrator was lying?","Commence par Not until et évoque la scène finale.","Not until the final scene did I realise he was lying.","Après Not until en tête, inverse did et le sujet de la principale."],
["If you could rewrite one scene, which would you change?","Imagine une autre fin et explique ce que ça changerait.","I'd let her escape. That would make the sequel much more interesting.","Commence par ce que tu changerais, puis imagine la conséquence."],
["For a show that prides itself on subtlety, it certainly didn't leave much to the imagination.","Quel reproche ironique entends-tu ? Résume-le en anglais.","The show claims to be subtle, but it spells everything out.","La personne reproche à la série de tout expliquer."],
["You've got ten seconds to sell me on the next season. Go on!","Donne envie à ton ami de regarder la suite.","Remember the missing detective? She's back, and this time she's the suspect.","Utilise une question pour accrocher ton interlocuteur."]
],[
["We've got two days off and no plans. What do you fancy doing?","Propose une escapade et justifie ton choix.","How about Brighton? We could use some sea air.","Propose une destination et un avantage."],
["Why don't we book the hotel tomorrow?","Dis que tu préfères ne pas repousser la réservation.","I'd rather not put it off. Prices might go up.","Put off · reporter."],
["Are you still up for that hike?","Renonce à la randonnée et propose une autre date.","Could I take a rain check on the hike? Maybe next Sunday?","Take a rain check on · remettre une activité à plus tard."],
["Are you looking forward to the trip?","Dis que tu as hâte de découvrir la côte.","I'm looking forward to exploring the coast.","Après look forward to, utilise un nom ou un verbe en -ing."],
["The hotel looks lovely, but isn't it a bit pricey?","Propose un compromis sur le budget.","We could stay just one night and take a late train back.","Cherche un compromis concret."],
["Did the train journey go smoothly?","Dis que vous avez rencontré un problème.","We ran into trouble just outside London.","Run into trouble · rencontrer des difficultés."],
["Did you know about the strike before you left?","Exprime un regret avec If only.","If only I'd checked the trains before leaving.","Pour un regret passé, utilise had puis le participe passé."],
["I'm sorry, we seem to have lost your booking.","Négocie une solution en précisant que tu as déjà payé.","I've already paid. Could you find us a room nearby at the same rate?","Expose le problème et formule une demande précise."],
["Had I known the so-called sea view meant leaning out of the bathroom window, I'd have saved myself the upgrade.","Pourquoi regrette-t-elle son achat ? Réponds en anglais.","She paid extra for a view she could barely see.","Elle a payé un supplément pour une vue décevante."],
["Would you go back despite everything?","Donne ton verdict et pose une question en retour.","I'd give it another shot off season. What would you do?","Relance la conversation après ton avis."]
],[
["Everyone seems to love that director. Do you get the hype?","Donne un avis personnel sur un réalisateur.","I get the appeal, but his films tend to drag.","Distingue le succès public et ton avis."],
["Was the soundtrack any good?","Explique qu’il t’a fallu du temps pour l’aimer.","It took a while, but the soundtrack grew on me.","Grow on me · me plaire peu à peu."],
["Why did they cut the opening scene?","Explique qu’elle révélait trop de choses.","It gave too much away.","Give away · dévoiler."],
["When did the plot finally make sense?","Commence par Only then et dis que tu as compris.","Only then did I understand what was going on.","Only then en tête entraîne l’inversion de did et du sujet."],
["Do you think a remake could work?","Énonce une condition et défends-la.","It might work if they changed the setting. Otherwise, why bother?","Précise ce qui justifierait une nouvelle version."],
["How did you work out who the killer was?","Dis que tu as assemblé les indices.","I pieced the clues together during the last scene.","Piece together · reconstituer à partir d’indices."],
["What would you have done in her shoes?","Imagine ce que tu aurais fait à sa place dans le passé.","If I'd been in her shoes, I'd have told the truth.","If + past perfect, puis would have + participe passé."],
["I reckon subtitles ruin the experience. Agree?","Réagis en parlant de tes habitudes de cinéma.","Not really. I like hearing the actors' real voices.","Compare ta préférence avec celle de ton ami."],
["The critics were falling over themselves to praise the script. I can only assume they'd been shown a different film.","Que sous-entend la personne à propos du scénario ?","She thought the script was nowhere near as good as the critics claimed.","Elle tourne en dérision les éloges des critiques."],
["So, what should we watch next and why?","Propose deux options et demande à ton ami de trancher.","We could go for a thriller or keep it light with a comedy. Which sounds better?","Donne deux possibilités puis passe la parole."]
]]
const practiceAudio=practiceSets.flat().flatMap(c=>[c[0],c[2]])
