# My Life Calendar

🌐 [English](README.md) · [Русский](README.ru.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Türkçe](README.tr.md) · [Tiếng Việt](README.vi.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Bahasa Indonesia](README.id.md) · [Nederlands](README.nl.md)

Une vue de votre vie en semaines pour Obsidian : toute votre vie sous forme d'une grille de cellules en forme de cœur (52 colonnes = semaines de l'année, chaque ligne = une année), avec un journal intégré, des événements et une sauvegarde JSON (import/export) compatible avec l'application Android **Life Calendar**.

> Inspiré de l'idée [Life in Weeks](https://waitbutwhy.com/2014/05/life-weeks.html) de WaitButWhy. Style visuel identique : les semaines vécues sont des cœurs rouges ♥, les semaines à venir des cœurs gris ♡, les semaines d'anniversaire sont vertes, les événements sont des cœurs de leur propre couleur, et les semaines qui ont une entrée de journal reçoivent un point jaune.

## Installation

### Depuis le catalogue des modules complémentaires

1. Dans Obsidian : **Paramètres → Modules complémentaires → Parcourir**.
2. Recherchez **My Life Calendar** — le plugin est référencé dans le catalogue Obsidian sous ce nom, et non simplement Life Calendar — puis installez-le.
3. Activez le plugin et désactivez le **Mode restreint** si cela vous est demandé.

> Installation manuelle (si le plugin n'apparaît pas encore dans le catalogue — par exemple pendant que la soumission est en cours d'examen) :
>
> 1. Téléchargez la dernière version ou compilez depuis les sources (voir ci-dessous).
> 2. Copiez le dossier contenant `main.js`, `manifest.json`, `styles.css` dans votre coffre :
>    `<YourVault>/.obsidian/plugins/my-life-calendar/`
> 3. Dans Obsidian : **Paramètres → Modules complémentaires → Recharger les modules complémentaires** (ou redémarrez Obsidian), puis activez **My Life Calendar**.

## Premier lancement (prise en main)

Lorsque vous activez le plugin pour la première fois, il vous demande votre **date de naissance** (obligatoire — la grille commence à partir de cette date). Après l'enregistrement, le plugin crée ses propres dossiers afin qu'ils n'entrent jamais en conflit avec vos autres notes :

- `Life Calendar/Journal/` — les entrées de journal quotidiennes, un fichier par jour (`DD.MM.YYYY.md`) ;
- `Life Calendar/Events.md` — les événements au format YAML-frontmatter (`date`, `color`, `title`) ;
- `Life Calendar/backup.json` — le fichier de sauvegarde JSON (import/export).

Tous les chemins sont configurables dans les paramètres du plugin.

## Fonctionnalités

- **Grille de vie** : un cœur pour chaque semaine depuis votre date de naissance sur toute la durée de vie (100 ans par défaut, réglable de 50 à 120).
- **Légende** : date de naissance, aujourd'hui, âge (années + semaines), nombre de semaines avec des entrées.
- **Info-bulles** : survolez un cœur pour voir les entrées de la semaine. Pour les semaines avec des entrées, une info-bulle interactive apparaît avec une palette de couleurs (8 couleurs) et une palette d'anneaux (8 couleurs d'anneau) — cliquez sur une pastille pour recolorer le cœur, cliquez à nouveau (ou sur le bouton ✕) pour réinitialiser. Les réglages sont conservés et appliqués immédiatement.
- **Clic sur une semaine** : ouvre la fenêtre de la semaine avec les entrées de journal et les événements de cette semaine. Chaque entrée dispose de **📄 Open note** pour ouvrir le fichier du jour.
- **Plans et bilans annuels** : cliquez sur l'âge à gauche pour modifier le plan de l'année, ou sur l'année à droite pour rédiger son bilan. Les notes sont des fichiers Markdown `YYYY-plan.md` et `YYYY-summary.md` dans `Life Calendar/Years/`, et un point à côté du libellé indique une note remplie.
- **Mode grille annuelle 🗓** : le bouton **🗓 Years** de la barre d'outils remplace la grille des semaines par une grille d'une cellule par année (10 colonnes, 5 sur les écrans étroits), colorée selon les zones de vie (transitions de couleur en diagonale lorsque les zones changent au cours d'une année), avec l'année et le libellé de la zone en cours, ainsi que des points marqueurs pour les plans, les bilans, les entrées de journal et les événements. **📅 Weeks** ramène à la grille de cœurs standard. Cliquez sur une année pour ouvrir sa vue détaillée : plan et bilan avec boutons d'édition, zones de vie, entrées de journal (Markdown rendu avec des puces de tags et un bouton pour ouvrir la note du jour) et événements.
- **➕ Add journal entry** : date + texte → ajoute l'entrée au fichier du jour dans `Life Calendar/Journal/`.
- **Événements** : ajouter / modifier / supprimer (date, titre, couleur) via la fenêtre Events ou la palette de commandes. Les événements apparaissent comme des cœurs colorés sur la grille.
- **🎨 Zones de vie** : marquez des périodes de vie (par exemple école, université, carrière) avec un fond pastel sur les semaines qu'elles couvrent. Ouvrez via le bouton **Zones** de la barre d'outils ou la palette de commandes : ajoutez un titre, des dates de début et de fin, et choisissez une couleur pastel. En cas de chevauchement, la couleur de la zone la plus récente est affichée ; l'info-bulle liste toutes les zones qui se chevauchent. Les zones sont stockées dans les paramètres et incluses dans la sauvegarde.
- **📤 Export backup** : génère `Life Calendar/backup.json` avec toutes les données du plugin : `version`, `birthDate`, `lifespanYears`, `entries`, `events` (le format JSON exact que le BackupManager de l'application Android importe), plus des clés supplémentaires ignorées par l'application Android (`ignoreUnknownKeys`) : `zones`, `yearNotes` (plans et bilans annuels), `custom` (couleurs et anneaux par semaine) et `settings` (dossiers, chemins des fichiers d'événements et d'export, langue). Importez le fichier dans l'application Android (Profile → backup) ou dans un autre coffre Obsidian.
- **📥 Import backup** : restaure la sauvegarde comme un instantané complet du coffre source — date de naissance et durée de vie, paramètres (dossiers, chemins de fichiers, langue), entrées de journal, événements, plans et bilans annuels, zones et couleurs/anneaux des semaines sont tous reproduits à partir du fichier ; les jours de journal, événements, notes annuelles, zones et styles de semaine personnalisés existants sont remplacés. Les anciennes sauvegardes dépourvues des nouvelles clés supplémentaires (`zones`, `yearNotes`, `custom`, `settings`) restent prises en charge : ces sections sont laissées intactes, tandis que les entrées, les événements et la date de naissance/durée de vie sont restaurés. Utilisez cette fonction pour déplacer votre calendrier vers un nouveau compte Obsidian ou pour restaurer depuis un export Android.
- **📜 Feed** : tout le journal dans une seule liste — le bouton **Feed** de la barre d'outils ouvre une fenêtre avec toutes les entrées regroupées par année, mois et jour. Recherche textuelle, filtre par plage de dates, filtre « seulement avec images », bascule de tri (plus récentes d'abord / plus anciennes d'abord), ainsi que l'ouverture de la note du jour (**📄**), la modification, la suppression et la réorganisation des entrées directement depuis la liste.
- **Commandes** (palette de commandes) :
  - `My Life Calendar: Open Life Calendar`
  - `My Life Calendar: Add entry to journal`
  - `My Life Calendar: Events (add / edit / delete)`
  - `My Life Calendar: Zones (add / edit / delete)`
  - `My Life Calendar: Export backup (JSON)`
  - `My Life Calendar: Import from backup (JSON)`

## Zones de vie (périodes de vie)

Les zones de vie vous permettent de marquer des périodes de vie — école, université, travail, mariage, etc. — avec une bande pastel continue sur les semaines qu'elles couvrent, afin de voir d'un coup d'œil à quelle étape de la vie appartenait chaque semaine.

### Comment créer une zone

1. Ouvrez la vue **Life Calendar**.
2. Cliquez sur le bouton **🎨 Zones** de la barre d'outils, ou exécutez la commande `My Life Calendar: Zones (add / edit / delete)`.
3. Dans la fenêtre **Zones**, cliquez sur **➕** (Add).
4. Remplissez le formulaire :
   - **Name** — par exemple « Université » (obligatoire) ;
   - **Start date** — le jour où la période a commencé ;
   - **End date** — le jour où la période s'est terminée (ne doit pas être antérieur à la date de début) ;
   - **Color** — choisissez l'une des 8 couleurs pastel de la palette.
5. Cliquez sur **Save**. La zone est peinte sur la grille sous forme de bande pleine qui commence à la semaine contenant la date de début et se termine à la semaine contenant la date de fin.

### Modification et suppression

- **Modifier** : ouvrez la fenêtre Zones et cliquez sur la ligne de la zone — le formulaire d'édition s'ouvre avec les mêmes champs.
- **Supprimer** : dans la fenêtre Zones, cliquez sur **🗑** à côté de la zone.

### Apparence

- La bande est un **remplissage continu** derrière les cœurs : aucun espace entre les cellules de cœurs ni entre les années.
- Le remplissage se trouve sur la **couche la plus basse** — changer la couleur ou l'anneau d'un cœur ne masque jamais la zone située derrière.
- **Zones qui se chevauchent** : lorsque deux zones couvrent les mêmes semaines, la couleur de la zone dont la **date de début est la plus récente** est affichée au-dessus ; le survol d'une telle semaine liste **toutes** les zones qui se chevauchent dans l'info-bulle (avec leurs plages de dates).
- La bande de zone n'est qu'un repère visuel : elle ne crée ni notes ni événements.

### Où sont stockées les zones

Les zones sont enregistrées dans les paramètres du plugin. Lorsque vous **📤 exportez** une sauvegarde, les zones sont écrites dans `backup.json` sous la clé `zones` (couleur au format ARGB, comme pour les événements). **📥 L'import** remplace les zones du coffre par celles de la sauvegarde. L'application Android ignore la clé `zones`, le fichier reste donc compatible.

## 📜 Feed des entrées

Le Feed est une liste chronologique unique de toutes les entrées de journal de `Life Calendar/Journal/`. Il est pratique pour parcourir tout l'historique d'un seul coup, retrouver une entrée par son texte ou ses images, et la modifier sans ouvrir les fichiers manuellement.

### Comment l'ouvrir

1. Ouvrez la vue **Life Calendar**.
2. Cliquez sur le bouton **📜 Feed** de la barre d'outils.

### Ce qu'il permet de faire

- **Regroupement** : les entrées sont regroupées par année → mois → jour ; chaque en-tête de jour affiche la date et le jour de la semaine.
- **Recherche textuelle** : le champ de recherche filtre les entrées par leur contenu (les liens wiki et les légendes d'images sont inclus).
- **Filtre par plage de dates** : les champs **From** / **To** limitent la plage visible.
- **Seulement avec images** : une case à cocher ne conserve que les entrées contenant `![[images]]`.
- **Tri** : la bascule ⬇/⬆ alterne entre les plus récentes d'abord et les plus anciennes d'abord.
- **Actions sur les entrées** (en haut à droite de chaque carte) :
  - **📄** — ouvre la note du jour (le fichier `DD.MM.YYYY.md`) ;
  - **▲ / ▼** — déplace l'entrée vers le haut/bas dans la journée (réordonne les blocs dans le fichier du jour) ;
  - **✏️** — modifie la date et le texte (les liens wiki et les images sont conservés) ;
  - **🗑** — supprime l'entrée (avec confirmation).

Les entrées sont affichées en Markdown vivant : les liens wiki sont cliquables et les images sont visibles directement dans la liste.

## Paramètres

- Date de naissance
- Durée de vie (50–120 ans)
- Langue : auto (langue d'Obsidian) / Russian / English
- Dossier du journal, fichier des événements, chemins du fichier d'export
- Zones de vie (ajouter / modifier / supprimer via la fenêtre Zones)
- Réinitialiser les couleurs/anneaux des cœurs

## Développement

Prérequis : Node.js ≥ 18.

```
npm install
npm run dev     # watch mode
npm run build   # production build -> main.js
```

## Soutenir le projet

L'application est gratuite et sans publicité, développée pendant mon temps libre. Vous pouvez la soutenir en :

- ⭐ ajoutant une étoile au dépôt ;
- parlant du projet à vos amis ;
- signalant des bugs et des idées dans les Issues.

**Soutien financier :**

- ☕ **Boosty** — https://boosty.to/pws/donate
- 🍩 **DonationAlerts** — https://www.donationalerts.com/r/photowithoutstudio

**Cryptomonnaies :**

- USDT (TRC20) : `TRcWS42MhyFRGdGSc6LqTH8CdTy6pLUMn6`
- USDT (BEP20) : `0x0905134db34d8d54abf5b60a55406821ed7b8de0`
- BTC : `17hDrZL62DBpTjK6xNCGFFG682jN9PiVF1`
- TON : `UQCzoPJlYLHSoFGmRyh_-_ox1nOMCzx3LwG79xPR5pbjs3Aq`

## Contacts

- **Telegram :** [GraphiCoreOne](https://t.me/GraphiCoreOne) — questions, retours et idées.

## Licence

MIT
