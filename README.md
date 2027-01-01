# Tournée Générale !

Jeu télé d'ambiance pour 4 adultes, chacun sur son téléphone, dans la même pièce. Présenté par Kader, le videur souriant du bar L'Alogène. Tout se joue aussi sans alcool.

Le site publié est à la racine. Le code est dans `source/` ; les chemins ci-dessous partent de là.

- `src/textes.js` : **tous les textes** : nom du jeu, nom du présentateur, répliques, questions, titres
- `src/minijeux.js` : les règles des 17 mini-jeux (un bloc par jeu ; en ajouter un l'ajoute aussi à la roue)
- `src/jeu.js` : le déroulement (roue, manches, gorgées, cul sec, podium) ; durées et limites en haut du fichier
- `src/modeles.js`, `src/rendu.js` : personnages, plateau et effets 3D (three.js)
- `src/sons.js` : bruitages et musique, générés par le code (Kader parle seulement dans ses bulles)
- `src/net.js` : liaison entre téléphones (WebRTC, sinon deux relais MQTT publics)
- `src/charge.js`, `src/sw.js` : chargement qui insiste sur un mauvais réseau, copie gardée dans le téléphone
- `src/test.html` : page de diagnostic (`/test.html`) à ouvrir sur un téléphone qui n'arrive pas à jouer
- `src/apero.js` : la planche apéro, forme des aliments et calcul des parts
- `src/roue.js` : la roue, ses dessins et son cadre
- `src/affiches.js` : les 7 différences, deux scènes et leurs détails
- `src/main.js` : écrans, commandes, salon

`node icone.mjs` redessine l'icône d'application (`src/icones/`).

`npm install`, puis `node build.mjs` fabrique le site à la racine et `solo/` (essai contre des bots).

- `node tests/regles.mjs` : 400 parties simulées (durée, équilibre, limites de gorgées)
- `node tests/multi.mjs` : partie à 4 téléphones simulés, plus un 5e (`MODE=relais` pour couper WebRTC)
- `node tests/coupures.mjs` : lien direct muet, hôte qui quitte l'écran, code mal tapé
- `node tests/defile.mjs` : une partie entière en accéléré, tous les écrans
- `node tests/cout.mjs` : images par seconde et coût de chaque écran (`HZ=120` pour un écran à 120 Hz)
- `node tests/photos.mjs dossier` : une image de chaque écran

Pour la batterie : environ 60 images par seconde dans l'action, 30 quand on lit ou qu'on attend (« cadence » dans `src/main.js`). Un nouveau mini-jeu a la pleine cadence, sauf s'il est ajouté à `POSES`.

Un téléphone (l'hôte) calcule la partie et envoie tout l'état aux autres ; s'il part, un autre reprend.
Police Lilita One (OFL), QR code par Kazuhiko Arase (MIT), three.js (MIT).
