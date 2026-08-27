# Mallorca — le site de votre film 🎬🏝️

## 🎬 La structure du site

Le site est construit comme un film, en scènes :

1. **Hero** — le titre, l'accroche, le bouton "Regarder le film"
2. **Scène 01 — L'histoire** — le texte du voyage
3. **Scène 02 — Le film** — la vidéo, avec un bouton vers le livre d'or
4. **Scène 03 — Un petit mot** — le formulaire pour laisser un message
5. **Scène 04 — Souvenirs** — la galerie photo
6. **Scène 05 — Le livre d'or** — le mur des messages déjà reçus
7. **Scène 06 — L'île de Mallorca** — la petite carte
8. **Scène 07 — Merci** — les remerciements
9. **Générique de fin** — le générique qui défile

## 📁 Les fichiers

```
mallorca-site/
├── index.html      → la structure du site
├── style.css       → les couleurs, polices, mise en page
├── script.js       → les animations et interactions
└── assets/         → vos photos (et une musique si vous voulez)
```

Copiez ces 4 éléments tels quels sur votre ordinateur : c'est votre site complet.

## 🎬 Votre vidéo

La vidéo du film est déjà intégrée depuis YouTube (en mode "non répertoriée").
Pour la changer un jour, voir la section **"Comment remplacer la vidéo"** en
bas de ce document, qui explique toute la démarche.

Vous pouvez aussi ajouter une image de vignette pour le fond de la page d'accueil :

```
assets/hero.jpg
```

## 📸 Où mettre vos photos

Toujours dans `assets/`, avec ces noms :

```
assets/photo-01.jpg
assets/photo-02.jpg
assets/photo-03.jpg
...
```

Il y a déjà 6 photos prévues dans la galerie. Pour en ajouter, ouvrez `index.html`,
repérez la section `<!-- MODIFIER ICI : galerie photo -->` et dupliquez un bloc qui
ressemble à ceci :

```html
<figure class="gallery__item reveal">
  <img src="assets/photo-07.jpg" alt="Description de la photo" loading="lazy" />
  <figcaption>
    <span class="gallery__time">01:02:14</span
    ><span class="gallery__caption">Votre légende</span>
  </figcaption>
</figure>
```

Astuce : ajoutez `gallery__item--tall` ou `gallery__item--wide` à la classe pour varier
les tailles dans la galerie (effet carnet de voyage, pas de grille Instagram).

Ajoutez aussi une photo pour le fond de la page d'accueil :

```
assets/hero.jpg
```

## 🖼️ Où modifier les textes

Tous les textes à personnaliser sont signalés par un commentaire dans `index.html`,
du type :

```html
<!-- MODIFIER ICI : titre du film -->
```

Vous pouvez modifier directement le texte juste en dessous, sans toucher au reste.
Les endroits prévus : le titre, l'accroche, la description du film, l'histoire du
voyage, les remerciements, et le générique de fin.

## 🔤 Les polices

Le site utilise **Poppins** pour les titres et les grands textes, **Work Sans**
pour le texte courant, et **IBM Plex Mono** pour les petits labels façon
pellicule de film ("Scène 01", les timecodes de la galerie...). Pour changer
la police des titres, modifiez la ligne `--font-display` en haut de
`style.css`, et mettez à jour le lien Google Fonts dans le `<head>` de
`index.html` en conséquence.

## 🎨 Où modifier les couleurs

Tout est en haut du fichier `style.css`, dans le bloc `:root`. Par exemple :

```css
--sun: #e5aa3c; /* jaune soleil */
```

Changez la valeur hexadécimale et la couleur change partout sur le site.

## 🎵 Musique d'ambiance (optionnel)

Déposez un fichier `assets/musique.mp3`. Le petit bouton "🎵 Musique" en bas à droite
permet de la lancer ou de la mettre en pause. Elle ne se lance jamais toute seule.

## 💬 Le livre d'or ("Un petit mot")

Une section permet à vos proches de laisser leur prénom et un message, sans avoir
besoin de créer de compte. Ça fonctionne grâce à **Netlify Forms**, une fonction
gratuite et automatique de Netlify : aucune configuration à faire de votre côté,
le formulaire est déjà prêt dans `index.html`.

**Où lire les messages reçus :**

1. Connectez-vous à votre tableau de bord Netlify.
2. Ouvrez votre site, puis l'onglet **"Forms"** dans le menu de gauche.
3. Vous y verrez tous les messages ("mot-doux"), avec le prénom et le texte de
   chaque personne, classés par date.

**Important :**

- Le formulaire ne fonctionne **qu'une fois le site déployé sur Netlify** — il ne
  fonctionnera pas si vous ouvrez simplement `index.html` sur votre ordinateur.
- Un champ invisible ("bot-field") protège automatiquement le formulaire contre
  les robots spammeurs. Ne le supprimez pas.
- Pour changer le texte au-dessus du formulaire ou le message de confirmation
  affiché après l'envoi, cherchez les commentaires `<!-- MODIFIER ICI -->` autour
  de la section `id="petit-mot"` dans `index.html`, et `MODIFIER ICI` dans
  `script.js`.

## 📌 Le mur du livre d'or (Scène 05)

Le formulaire "Un petit mot" (Scène 03) envoie les messages dans votre tableau
de bord Netlify, mais **Netlify ne les affiche pas automatiquement sur le
site** — c'est volontaire, pour des raisons de sécurité (afficher les messages
en direct nécessiterait d'exposer une clé d'accès à votre compte, ce qu'on
évite absolument). La Scène 05 ("Le livre d'or") est donc un mur que vous
alimentez vous-même, à la main, avec les messages que vous avez envie de
montrer.

**Comment ajouter un message au mur :**

1. Repérez le message dans l'onglet **"Forms"** de votre tableau de bord Netlify.
2. Ouvrez `index.html`, repérez la section `id="livre-d-or"`.
3. Dupliquez un bloc comme celui-ci, et remplacez le texte :

```html
<article class="wall__note reveal">
  <p class="wall__message">Le message de la personne, tel quel.</p>
  <p class="wall__name">Son prénom</p>
</article>
```

4. Pour retirer un message, supprimez simplement son bloc `<article>`.

Les quatre messages actuellement présents sont des exemples à remplacer par
les vrais messages de vos proches dès que vous en recevez.

## 🚀 Mettre le site en ligne sur Netlify

1. Allez sur [netlify.com](https://www.netlify.com) et créez un compte gratuit.
2. Une fois connectée, cherchez l'option **"Deploy manually"** / **glisser-déposer**
   (sur la page d'accueil de votre tableau de bord Netlify, un grand encart l'indique).
3. Faites glisser tout le dossier `mallorca-site` (celui qui contient `index.html`,
   `style.css`, `script.js` et `assets/`) dans cet encart.
4. Netlify publie le site en quelques secondes et vous donne un lien du type
   `https://nom-au-hasard.netlify.app`.
5. Vous pouvez renommer ce lien dans les réglages du site ("Site settings" →
   "Change site name") pour quelque chose comme `mallorca-2026.netlify.app`.

C'est tout : partagez le lien à vos proches, et votre film devient un vrai souvenir
à ouvrir.

## 🎥 Comment remplacer la vidéo (démarche YouTube)

Un film de 1h17 fait souvent plusieurs centaines de Mo, parfois plusieurs Go —
trop lourd pour le plan gratuit de Netlify. C'est pourquoi la vidéo est
hébergée sur YouTube, en mode **"non répertoriée"** (unlisted) : invisible
dans les recherches et sur votre chaîne, accessible uniquement via le lien
direct, gratuit et sans limite de poids réaliste pour un usage personnel.

_(Vimeo, qui semblait une alternative naturelle, a réduit son plan gratuit à
1 Go de stockage à vie environ — beaucoup trop peu pour 1h17 de film. Mieux
vaut éviter cette option pour ce projet.)_

Si vous voulez remplacer la vidéo actuelle par une nouvelle version du film :

### Étape par étape

1. **Créez un compte Google** si vous n'en avez pas, puis allez sur
   [youtube.com](https://www.youtube.com) et connectez-vous.
2. Cliquez sur l'icône caméra en haut à droite → **"Mettre en ligne une
   vidéo"**, puis sélectionnez votre fichier vidéo.
3. Remplissez un titre (ex : "Mallorca — le film"). Les autres champs
   (description, miniature) ne sont pas obligatoires.
4. À l'étape **"Visibilité"**, choisissez impérativement **"Non répertoriée"**
   (unlisted) — pas "Public" (visible par tout le monde) ni "Privé" (visible
   uniquement par des comptes Google que vous invitez un par un).
5. Terminez la mise en ligne. Le temps de traitement dépend de la taille du
   fichier et de votre connexion (souvent 10 à 40 minutes pour 1h17).
6. Une fois la vidéo prête, cliquez sur **"Partager"** puis **"Intégrer"**
   (Embed). Vous obtenez un lien du type :
   `https://www.youtube.com/embed/AbCdEfGhIjK`
   Le code après `/embed/` (ici `AbCdEfGhIjK`) est l'identifiant de votre vidéo.
7. Ouvrez `index.html`, repérez le commentaire
   `<!-- MODIFIER ICI : vidéo du film -->` dans la section Film, et remplacez
   `VOTRE_ID_VIDEO` dans l'adresse de l'iframe par cet identifiant.
8. Enregistrez, puis redéployez le site sur Netlify (glissez à nouveau le
   dossier du site, sans le fichier vidéo cette fois — il n'est plus
   nécessaire dans `assets/`).

La vidéo reste alors intégrée directement dans votre page, dans le même
cadre 16:9 arrondi que prévu ; vos proches n'ont pas besoin de quitter le
site ni de créer de compte pour la regarder.

### Si votre vidéo est plus légère

Si vous arrivez à compresser votre film sous la barre des 100 Mo environ (par
exemple avec [HandBrake](https://handbrake.fr/), gratuit), vous pouvez la
garder en local dans `assets/` et utiliser le lecteur vidéo natif du site
plutôt que YouTube. Le bloc alternatif est déjà présent, en commentaire, juste
sous l'iframe dans `index.html` — il suffit de le décommenter et de retirer
l'iframe.
