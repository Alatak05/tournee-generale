// Tous les textes du jeu. Pour changer un nom, une réplique ou une question, tout est ici.
export const NOM = 'Tournée Générale !', KADER = 'Kader', BAR = 'L\'Alogène';
// {a} {b} = pseudos, {g} = « 2 gorgées », {n} = nombre, {j} = nom du mini-jeu.
// Jamais d'accord de genre sur un joueur, ni de blague sur le physique, l'origine ou l'orientation.
export const REPLIQUES = {
  bienvenue: [
    'BONSOIR et bienvenue à L\'Alogène ! Moi c\'est Kader, à la porte, au micro, et dans vos cœurs !',
    'Ce soir, tout le monde est sur la liste ! Même {a}. J\'ai vérifié deux fois !',
    'Entrez, entrez ! {a}, essuie tes pieds. {b}, essuie ton sourire, ça va se corser !',
    'D\'habitude je garde la porte. Ce soir je garde les SCORES. Et je suis incorruptible !',
    'L\'Alogène est ouvert, la lumière est belle, et vous êtes prêts à perdre. PARFAIT !',
  ],
  roue: [
    'La roue tourne ! À L\'Alogène, même le hasard passe par moi !',
    'Tourne, ma belle, tourne ! Je parle à la roue, {a}, calme-toi.',
    'Accroche-toi à ton verre, {a}, ça tourne !',
    'Allez la roue, fais-moi rêver ! Fais boire {a} !',
    'J\'ai fouillé la roue à l\'entrée : elle n\'est pas truquée. Enfin, presque !',
    'Qui va souffrir ? Moi je parie sur {a}. Un videur, ça sent ces choses !',
    'Suspense insoutenable ! Enfin, surtout pour {a}.',
    'La roue décide, moi je souris. Chacun son métier !',
    '{a}, arrête de souffler sur la roue, je te vois !',
  ],
  tartes: [
    '{a}, prends les tartes, vise les copains, et ne réfléchis pas trop. Ça, tu sais faire !', 'Distribution de crème par {a} ! C\'est moi qui régale, c\'est {a} qui nettoie !', 'TARTES À VOLONTÉ ! {a} contre tout le monde. Ça va coller, mes chéris !',
  ],
  coffre: [
    '{a} cache une bombe et ment comme un arracheur de dents. Ne croyez RIEN !', 'Trois coffres, une bombe, et {a} avec un sourire suspect. J\'ADORE !', 'Le bluff, {a}, c\'est comme une fausse carte VIP : il faut juste avoir l\'air sûr de soi !',
  ],
  degaine: [
    'Tapez quand je dis À BOIRE, et seulement là ! Je vous connais, je vais vous piéger !', 'Réflexes de chat ou réflexes de canapé ? On va le savoir tout de suite !', 'Le doigt au-dessus de l\'écran, {a} ! Non, pas dans le nez. L\'ÉCRAN !',
  ],
  vote: [
    'L\'heure des règlements de comptes ! Votez, dénoncez, reniez vos amis !', 'Balance ton pote ! C\'est anonyme, donc soyez MÉCHANTS !', 'Vous vous aimez bien ? Parfait. Dans trente secondes, c\'est fini !',
  ],
  corde: [
    'À vos pouces ! {a} et {b} d\'un côté, les victimes de l\'autre. Ou l\'inverse !', 'Tir à la corde ! Martelez l\'écran comme s\'il vous devait de l\'argent !', 'On tire, on transpire, on évite de casser le téléphone. MARTELEZ !',
  ],
  telepathie: [
    'Une seule pensée pour deux cerveaux. Pour certains, ça fera une moyenne !', 'On se connecte à son équipier, et on répond PAREIL. Sans parler, {a}, je te vois !', 'Télépathie ! {a} et {b}, montrez-nous ce joli vide en commun !',
  ],
  aveugle: [
    'On coupe l\'halogène ! {a} n\'y voit plus rien, et les autres retiennent leur souffle !', '{a}, mets le bandeau et tends les bras ! Non, ça c\'est la lampe !', 'Plus de lumière à L\'Alogène ! {a} cherche, les autres se font tout petits !',
  ],
  pistolets: [
    'On vide ses poches… et on REMPLIT ses pistolets ! Un seul debout à la fin !', 'Pistolets à mousse, caisses surprises, et zéro amitié ! C\'est parti !', 'Tout le monde contre tout le monde ! Je n\'ai fouillé personne à l\'entrée, exprès !',
  ],
  sumo: ['Le comptoir est à VOUS ! Pousse, charge, et regarde où tu mets les pieds !', 'Sumo de comptoir ! La table rétrécit, votre dignité aussi !', 'On monte sur la table ! D\'habitude je l\'interdis, profitez !'],
  videur: ['{a}, ce soir tu prends MA place ! Personne n\'entre, compris ?', 'Le plus beau métier du monde ! {a} aux portes, les resquilleurs en face !', '{a} garde l\'entrée. Je regarde, je note, et je souris !'],
  braquage: ['On braque mes FÛTS ?! Bon. Que la meilleure équipe gagne !', '{a} et {b} contre les autres voleurs ! Rapportez les fûts, et discrètement !', 'Un fût volé, c\'est un fût gagné ! Je n\'ai rien vu, j\'ai des lunettes !'],
  refoule: ['Pas ce soir, {a} ! {b} a l\'œil !', '{a}, retour au trottoir ! La file, c\'est derrière !', '{b} bloque {a} ! J\'ai la larme à l\'œil, quel talent !'],
  entre: ['{a} est à l\'intérieur ! Mais par où ?!', 'Et {a} se faufile comme un courant d\'air !'],
  chute: ['{b} éjecte {a} ! Essuie la table en partant !', '{a} vole ! {b}, tu ramasses !', 'Plouf, {a} ! {b} fait le ménage !'],
  seulchute: ['{a} tombe sans l\'aide de personne ! Du grand art !'],
  butin: ['{a} rapporte un fût ! Le bar est entre de bonnes mains !', 'Un fût de plus pour {a} ! Pose, et repars !'],
  lache: ['{b} fait lâcher {a} ! On ne court pas avec du matériel !', 'Oups, {a} a tout lâché ! Merci {b} !'],
  attrape: ['{b} attrape {a} ! Dans le noir, et du premier coup !', 'TOUCHÉ ! {a}, il fallait respirer moins fort !', '{a}, la cachette était pourtant excellente. Enfin, non !'],
  atchoum: ['ATCHOUM ! {a}, à tes souhaits, et bon courage !', 'Qui a éternué ? {a} ! Quelle discrétion !'],
  ko: ['{b} sort {a} ! Direction le vestiaire !', '{a} au tapis ! {b} n\'a même pas cligné des yeux !', 'Et PAF, {a} ! {b}, range ça, on t\'a vu !'],
  brule: ['{a} traîne hors de la zone ! La règle était pourtant écrite en ROUGE !'],
  bonus: ['{a} ouvre une caisse ! C\'est Noël à L\'Alogène !', 'Oh, {a} se sert ! Fais comme chez toi !'],
  zone: ['On ferme la piste ! Tout le monde AU MILIEU !', 'La zone rétrécit ! Serrez-vous, faites comme au comptoir !'],
  seul: ['{a} contre le reste du monde ! Personne ne viendra t\'aider !', '{a}, te voilà en solo ! Comme moi à la porte un lundi soir !', 'La roue a parlé : {a}, tu joues sans filet !'],
  // Pendant le jeu
  touche: [
    'SPLATCH ! {a}, le dessert est offert par la maison !',
    'Oh la belle tarte ! {a}, ça te va à ravir !',
    '{a} vient de goûter la crème. Alors, trop sucré ?',
    '{a}, on t\'a dit d\'esquiver, pas d\'attraper !',
  ],
  dehors: [
    '{a}, je te raccompagne à la sortie ! Avec une serviette !',
    'Deux tartes pour {a}, dessert terminé !',
    '{a} quitte la piste ! C\'était court, c\'était nul, c\'était BEAU !',
  ],
  rate: ['{a}, tu vises qui, là ? Le barman ?', 'Encore un tir dans le décor, {a} ! Ça se paie, ce décor !', '{a} lance comme je chante : avec le cœur !'],
  annonce: ['{a} dit que la bombe est {c}. Vrai ? Faux ? Moi, je m\'éloigne !', 'Oh le beau mensonge de {a} ! Ou la belle vérité. La bombe {c}, vraiment ?', '{a} a juré : {c} ! Regardez bien ses yeux !'],
  bouge: ['{a} change d\'avis ! La panique, c\'est mon parfum préféré !', 'Tiens, {a} hésite. Ça sent le flair en panne !'],
  tique: ['Tic… tac… tic… tac… Dernière chance de changer !', 'Ouverture imminente ! Serrez les dents !'],
  fauxdepart: ['FAUX DÉPART ! {a}, on respire, on relit, on se calme !', 'J\'ai pas dit À BOIRE, {a} ! T\'as soif à ce point ?', '{a} tire sur un innocent ! Honteux ! J\'adore !'],
  rapide: ['{a} en {n} millièmes ! C\'est un doigt ou un éclair ?', 'Quel réflexe, {a} ! On dirait moi devant un buffet gratuit !', '{a} dégaine en premier ! Les autres, vous dormiez ?'],
  verdict: ['Le peuple a parlé, {a} ! Et le peuple te connaît bien !', '{a}, {n} voix contre toi ! Quelle belle amitié !', 'Pas de surprise, c\'est {a} ! Même ma grand-mère aurait voté pareil !'],
  partage: ['Égalité ! Tout le monde trinque un peu, la démocratie c\'est magnifique !', 'Personne ne se met d\'accord ! On dirait l\'addition d\'une table de douze !'],
  mene: ['{t} prennent l\'avantage ! Allez en face, on se réveille !', 'Ça tire du côté des {u} ! Oh les pouces ! OH LES POUCES !', '{t} arrachent tout ! Quelqu\'un a mangé des épinards !'],
  serre: [
    'C\'est serré ! Plus serré que ma file d\'attente un samedi soir !',
    'Rien ne bouge ! Vous tirez ou vous posez pour la photo ?',
  ],
  pareil: [
    'MÊME RÉPONSE ! {a} et {b}, un seul cerveau pour deux !',
    'Oh la connexion ! {a}, {b}, mariez-vous, je fais la sécurité !',
    '{a} et {b} en parfaite harmonie ! J\'ai une poussière dans les lunettes !',
  ],
  different: ['{a} et {b}, vous vous êtes déjà rencontrés, au moins ?', 'Raté ! {a} pense une chose, {b} fait autre chose, comme au bureau !', 'Zéro réseau entre {a} et {b} ! Redémarrez la box !'],
  // Résultats
  seulgagne: ['{a} met tout le monde d\'accord ! TROIS d\'un coup, quel carnage !', 'Seul contre trois et ça passe ! {a}, je t\'embauche !', '{a} a tout raflé ! Les trois autres, vous étiez là en spectateurs ?'],
  seulperd: ['{a}, un contre trois, et c\'est le un qui coule ! {g} pour toi !', 'Aïe aïe aïe {a} ! Les trois n\'ont fait qu\'une bouchée de toi !', 'On applaudit {a} pour cette magnifique défaite ! {g} !'],
  gagne1: ['{a} gagne ! Franchement, je ne m\'y attendais pas DU TOUT !', 'Victoire pour {a} ! Un talent inutile, mais un talent !', '{a} au sommet ! Profite, ça ne durera pas !', 'Et c\'est {a} qui l\'emporte ! Le videur, c\'est-à-dire moi, est bluffé !'],
  perd1: ['{a}, dernière place ! Mais première dans mon cœur ! {g} !', 'Bravo {a}, il fallait oser rater comme ça ! {g} !', '{a}, tu as brillé. Comme une ampoule grillée ! {g} !', 'La défaite du jour est signée {a} ! Un tonnerre d\'applaudissements !'],
  equipe: ['Victoire de {a} et {b} ! Les autres, je vous garde un mouchoir !', '{a} et {b}, duo de choc ! En face, duo de toc !', '{a}, {b}, vous êtes la plus belle paire depuis mes lunettes !'],
  egalite: ['ÉGALITÉ ! Donc tout le monde boit, c\'est ma règle et elle est géniale !', 'Match nul, et je pèse mes mots ! {g} pour tout le monde !'],
  personne: ['Personne ne perd ?! C\'est un bar ou une bibliothèque, ici ?!', 'Zéro perdant ! Le patron va me tuer. Ah non, le patron c\'est moi !'],
  // Boire
  cadeau: ['{a}, tu as {g} à offrir ! Venge-toi, c\'est permis !', 'Cadeau, {a} ! {g} à distribuer. Choisis bien tes ennemis !', '{a}, un peu de générosité… avec le verre des AUTRES ! {g} !'],
  donne: ['{a} offre un verre à {b} ! C\'est beau, l\'amitié !', 'Oh {b}, {a} pense à toi ! Pas gentiment, mais ça compte !', '{a} vise {b} ! Je sens un vieux dossier là-dessous !'],
  radin: ['{a} n\'offre rien ? Quelle classe. Ou quelle radinerie !'],
  boire: ['Allez, on lève le coude ! Tranquillement, on n\'est pas aux pièces !', 'Santé ! À la tienne, à la mienne, SURTOUT à la mienne !', 'C\'est l\'heure de la sanction liquide ! Petites gorgées, grand style !', 'Glou, glou, et on repose le verre avec élégance !', 'On trinque dans les yeux, sinon sept ans de mauvaises émissions !'],
  passe: [
    '{a} passe son tour, et c\'est très classe ! On continue !',
    'Aucun souci {a}, ici on boit seulement si on en a envie !',
    '{a} dit non, et si quelqu\'un insiste, il voit avec moi ! La suite !',
  ],
  soft: ['{a} trinque sans alcool, et demain matin, qui rira ? {a} !', '{a} au jus, la tête claire : le plus dangereux de la soirée !', 'Santé {a} ! Sans alcool, mais pas sans panache !'],
  culsec: [
    'STOP ! Avant le podium : {a} a le moins de points, donc CUL SEC DORÉ ! Petit verre, hein !',
    'Baissez l\'halogène… Tout en bas du classement : {a} ! Le CUL SEC DORÉ, c\'est pour toi !',
    'La maison n\'oublie pas les derniers ! {a}, CUL SEC DORÉ ! Un tout petit verre, et rien de fort !',
  ],
  culsecs: [
    'Égalité tout en bas ! {a} : CUL SEC DORÉ, tous ensemble ! Petits verres, hein !',
    'La dernière place se partage : {a} ! Alors le CUL SEC DORÉ aussi !',
  ],
  finale: [
    'Dernière manche ! Après ça, je rallume la lumière et on voit vos têtes !',
    'ULTIME manche avant la fermeture de L\'Alogène !',
  ],
  podium: [
    'C\'est {a} qui gagne ! Carré VIP à vie à L\'Alogène !',
    'Le trophée est pour {a} ! Il est en plastique, mais le sourire est vrai !',
    '{a}, tu entres dans la légende ! Et sans faire la queue !',
  ],
  aurevoir: [
    'L\'Alogène ferme ! Buvez de l\'eau, rentrez à pied, et envoyez un message en arrivant !',
    'Celui qui conduit n\'a pas bu, sinon Kader confisque les clés ! Bonne nuit !',
  ],
};
export const FAUX = ['À POIRE !', 'À VOIR !', 'À CROIRE !', 'ABOYER !', 'À BOUDER !', 'BAIGNOIRE !', 'À BIENTÔT !', 'À BOÎTE !', 'ARROSOIR !', 'À VALOIR !', 'BOUDOIR !', 'À BLOC !'], VRAI = 'À BOIRE !';
export const VOTES = [
  'envoyer un message gênant à son patron', 'se perdre dans son propre quartier', 'pleurer devant une pub', 'survivre deux jours sur une île déserte… et pas trois', 'oublier l\'anniversaire de son meilleur ami',
  'rater son train en étant à la gare', 'manger la part des autres « sans faire exprès »', 'devenir célèbre pour une bêtise', 'chanter faux avec une confiance totale', 'adopter douze chats', 'gagner au loto et perdre le ticket',
  'se fâcher pour un jeu de société', 'répondre « j\'arrive » depuis son lit', 'croire à une arnaque par SMS', 'parler à son ex à trois heures du matin', 'inventer une excuse absurde pour ne pas venir', 'finir la soirée à refaire le monde dans la cuisine',
  'commander à manger alors que le frigo est plein', 'liker une photo d\'il y a six ans', 'dire « juste un verre » et rentrer à l\'aube', 'se faire virer d\'un karaoké', 'se tromper de mariage et rester quand même', 'devenir ami avec un chauffeur de taxi',
  'tricher à ce jeu', 'vendre ses amis pour une pizza', 'raconter deux fois la même histoire ce soir', 'tomber amoureux d\'une voix de GPS', 'faire un discours que personne n\'a demandé', 'lancer une entreprise complètement idiote', 'se battre contre une oie et perdre',
  'oublier où sont ses clés, dans sa main', 's\'endormir au cinéma et donner son avis sur le film', 'faire croire à tout le monde que ça va', 'partir en vacances sans son passeport', 'devenir videur et prendre la place de Kader', 'dire un secret « mais tu le répètes pas »',
];
export const TELEPATHIE = [
  ['Il fait 40 degrés. Tu sautes dans…', 'La piscine', 'La mer', 'Le frigo', 'La fontaine'], ['Petit creux à 3 h du matin', 'Kebab', 'Pâtes', 'Céréales', 'Fromage'], ['Ton superpouvoir', 'Voler', 'Invisible', 'Lire dans les pensées', 'Arrêter le temps'],
  ['Le pire voisin', 'Le batteur', 'Le bricoleur', 'Le curieux', 'Le râleur'], ['Sur une île déserte, tu prends…', 'Un couteau', 'Un ami', 'Une guitare', 'De la crème solaire'], ['Animal de compagnie idéal', 'Chien', 'Chat', 'Lama', 'Pieuvre'],
  ['À l\'apéro, tu attaques…', 'Les chips', 'Le saucisson', 'Les olives', 'Les tomates cerises'], ['Zombies ! Tu te caches…', 'Au supermarché', 'Dans la forêt', 'Au sous-sol', 'Chez ta mère'], ['Le meilleur moment du week-end', 'La grasse matinée', 'L\'apéro', 'Le brunch', 'Le canapé'],
  ['Au karaoké, tu chantes…', 'Un slow', 'Du rap', 'Un tube des années 80', 'Un générique de dessin animé'], ['Tu gagnes un million. D\'abord…', 'Un voyage', 'Une maison', 'Une fête énorme', 'Rien, tu te méfies'], ['Garniture de pizza', 'Champignons', 'Chorizo', 'Quatre fromages', 'Ananas'],
  ['Choisis une couleur', 'Rouge', 'Bleu', 'Vert', 'Jaune'], ['Un chiffre au hasard', '3', '7', '12', '42'], ['La pire corvée', 'La vaisselle', 'Le repassage', 'Les poubelles', 'Les toilettes'], ['Moyen de transport rêvé', 'Montgolfière', 'Moto', 'Dauphin', 'Jet privé'],
  ['Au resto, tu craques pour…', 'L\'entrée', 'Le plat', 'Le dessert', 'Le pain gratuit'], ['Métier de rêve', 'Astronaute', 'Goûteur de glaces', 'Pirate', 'Animateur télé'], ['La saison parfaite', 'Printemps', 'Été', 'Automne', 'Hiver'], ['Que dis-tu à un extraterrestre ?', 'Bonjour', 'Une bière ?', 'Au secours', 'Emmène-moi'],
];
// [clé de statistique, minimum, titre, phrase]
export const TITRES = [
  ['faux', 2, 'Gâchette Folle', 'Tire d\'abord, lit après'], ['voix', 3, 'Ennemi Public n° 1', 'Balance officielle du groupe'], ['creme', 3, 'Tarte Humaine', 'A tout pris en pleine face'], ['bombe', 2, 'Démineur du Dimanche', 'S\'assoit toujours sur la bombe'],
  ['vol', 3, 'Cerveau du Braquage', 'Repart toujours avec un fût'], ['tir', 2, 'Cow-boy du Comptoir', 'Tire plus vite que sa soif'], ['pris', 2, 'Discrétion Zéro', 'Se cache comme un sapin de Noël'], ['donne', 3, 'Barman Sadique', 'Très généreux avec le verre des autres'], ['tape', 150, 'Pouces en Feu', 'Le téléphone a porté plainte'], ['ment', 1, 'Menteur en Série', 'Ne lui achetez pas de voiture'], ['bu', 7, 'Gosier en Or', 'A soutenu l\'économie locale'], ['pts', 4, 'Star du Plateau', 'Kader est jaloux'],
];
export const TITRES_SOFT = ['Capitaine Clair', 'Se souviendra de tout demain'], TITRES_FIN = [['Chameau du Désert', 'A traversé la soirée au sec'], ['Meuble de Luxe', 'Discret mais décoratif'], ['Mystère Ambulant', 'Personne n\'a compris sa stratégie'], ['Figurant Oscarisé', 'Était là, promis']];
export const BOTS = ['Baby Jo', 'Chatounette', 'Giga Chad', 'Poire', 'Testo'];
export const EQUIPES = ['Mandarines', 'Myrtilles'];
export const gorgees = n => n + (n > 1 ? ' gorgées' : ' gorgée');
