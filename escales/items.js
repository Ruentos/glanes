// Chaque ligne contient le stimulus, la réponse attendue et deux leurres ou une indication.
const listening=[
[
["My sister lives in London, but I live in Leeds.","Où habite la personne qui parle ?","Leeds","Londres","Liverpool"],
["I'd like two tickets for Friday, please.","Pour quel jour ?","Vendredi","Jeudi","Samedi"],
["There's a red bag under the chair.","Où est le sac ?","Sous la chaise","Sur la chaise","Dans la voiture"]
],[
["The shop opens at nine on weekdays, but an hour later on Sundays.","À quelle heure ouvre-t-on le dimanche ?","10 h","9 h","8 h"],
["I usually walk to work, but it was pouring this morning, so I took the bus.","Comment cette personne est-elle allée travailler ce matin ?","En bus","À pied","En voiture"],
["We were going to eat out, but Mum made dinner instead.","Qu’ont-ils finalement fait ?","Ils ont mangé à la maison","Ils ont invité leur mère au restaurant","Ils ont commandé à emporter"]
],[
["I was about to call it a night when the next episode started, and before I knew it, it was two in the morning.","Que s’est-il passé ?","La personne a veillé plus tard que prévu","Elle s’est réveillée à deux heures","Elle a téléphoné toute la nuit"],
["I can pick you up after work unless my meeting runs over. If it does, take the train.","Quand faut-il prendre le train ?","Si la réunion se prolonge","Si la réunion est annulée","Si le travail finit en avance"],
["I thought the tickets had sold out, but it turns out a few people cancelled.","Que vient-on d’apprendre ?","Il reste quelques places","Le spectacle est annulé","Tous les billets ont été vendus"]
],[
["I wouldn't put it past Alex to have leaked the script, but that's a far cry from saying he actually did.","Quelle est sa position ?","Alex en serait capable, sans certitude sur sa culpabilité","Alex a forcément divulgué le scénario","Alex est au-dessus de tout soupçon"],
["By the time I got round to ringing them back, they'd all but given up on hearing from me.","Que pensaient-ils juste avant l’appel ?","Ils n’espéraient presque plus de réponse","Ils avaient décidé de ne plus répondre","Ils attendaient un deuxième appel"],
["It's not that I minded the subtitles. I just wish they'd kept the jokes intact.","Quel est le reproche ?","L’humour s’est perdu dans la traduction","Les sous-titres étaient absents","La personne aurait préféré un doublage"]
],[
["Far be it from me to question the panel's impartiality, but awarding the prize to the chair's nephew hardly helped appearances.","Que suggère la personne ?","Même sans preuve, ce choix donne une impression de favoritisme","Le jury est incontestablement corrompu","La parenté a été tenue secrète"],
["What little goodwill the network had managed to claw back was squandered the minute it billed the rerun as a premiere.","Quel effet a eu cette annonce ?","Elle a anéanti un début de retour en grâce","Elle a enfin rétabli la confiance","Elle n’a rien changé à une réputation déjà intacte"],
["To hear him tell it, you'd think the deal was as good as signed. The lawyers, on the other hand, were conspicuously noncommittal.","Quel contraste ressort ?","Son assurance tranche avec la réserve des juristes","Les juristes ont confirmé la signature malgré ses doutes","Les deux parties ont rejeté l’accord"]
]]
const writing=[
[
["She ___ my sister.","is|'s","être au présent"],
["They ___ two dogs.","have|have got|'ve got","avoir au présent"],
["I ___ from France.","am|'m","être au présent"]
],[
["Yesterday we ___ to the cinema.","went","go au passé simple anglais"],
["She ___ like spicy food.","doesn't|does not","mettre au présent négatif"],
["This book is ___ than that one.","cheaper|less expensive","moins cher"]
],[
["I ___ here since 2020.","have lived|'ve lived|have been living|'ve been living","live, j’y habite toujours"],
["I look forward to ___ you.","seeing","voir, avec see"],
["We missed the bus, so we ___ walk home.","had to|were forced to","avons dû"]
],[
["If only I ___ his advice yesterday!","had taken|'d taken|had followed|'d followed","regretter de ne pas avoir suivi son conseil"],
["It took me a while to get used to ___ on the left.","driving","drive"],
["By the time we arrived, the film ___.","had already started|had already begun|had started already|had begun already","avait déjà commencé"]
],[
["Not until the credits rolled ___ the significance of the opening shot.","did I realise|did I realize|did I understand|did I grasp","ai-je compris, avec inversion"],
["No sooner had we sat down ___ the lights went out.","than","conjonction"],
["I'd sooner you ___ that to yourself last night.","had kept|'d kept","keep, regret à propos du passé"]
]]
const words=[
[
["a library","une bibliothèque","une librairie","une papeterie"],
["a sibling","un frère ou une sœur","un enfant","un voisin"],
["cheap","bon marché","cher","gratuit"]
],[
["Actually, I agree.","En fait, je suis d’accord.","Actuellement, je suis d’accord.","Je suis presque d’accord."],
["I missed the train.","J’ai raté le train.","Le train me manque.","Je me suis trompé de train."],
["He borrowed my bike.","Il m’a emprunté mon vélo.","Il m’a prêté son vélo.","Il a acheté mon vélo."]
],[
["We eventually made it.","On a fini par y arriver.","On y arrivera peut-être.","On vient de commencer."],
["I'm running out of time.","Le temps commence à me manquer.","Je cours de temps en temps.","Je prends de l’avance."],
["She's sensible.","Elle est raisonnable.","Elle est susceptible.","Elle est sensible."]
],[
["I'll take a rain check.","Ce sera pour une autre fois.","Je vais vérifier la météo.","Je vais régler l’addition."],
["It grew on me.","J’ai fini par apprécier.","J’ai grandi avec.","Ça m’a vite lassé."],
["Don't take it for granted.","Ne considère pas ça comme acquis.","Ne l’accepte pas gratuitement.","Ne le prends pas mal."]
],[
["His apology rang hollow.","Ses excuses sonnaient faux.","Ses excuses sont passées inaperçues.","Ses excuses ont fait scandale."],
["She's not above bending the rules.","Elle ne se prive pas de contourner les règles.","Elle refuse de faire une exception.","Elle n’a pas le pouvoir de modifier les règles."],
["The point is moot now.","La question n’a plus d’intérêt pratique.","La question est désormais urgente.","La question fait désormais l’unanimité."]
]]
