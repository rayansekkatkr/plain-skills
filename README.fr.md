![Three Lights, construis avec l'IA et comprends chaque étape](docs/images/banner-fr.png)

<p align="center"><a href="README.md">English</a> · <b>Français</b></p>

Tu dis à une IA ce que tu veux, et elle le construit. Mais qu'a-t-elle changé ? Est-ce que c'est sûr ? Peux-tu revenir en arrière ?

**Three Lights, ce sont dix skills IA pour ceux qui ne codent pas.** Ils apprennent à ton IA à poser les bonnes questions, à expliquer ce qu'elle fait et à te prévenir avant tout ce qui est risqué. Pas besoin de savoir coder. Tu continues à lui parler comme d'habitude.

![Sans les skills, l'IA répond avec des mots techniques. Avec eux, elle dit ce qu'elle fait, quoi vérifier et ce qui est risqué.](docs/images/before-after-fr.png)

## Choisis ce qu'il te faut

### 🌱 Je démarre

| Tu veux… | Skill | Dis par exemple |
|---|---|---|
| Expliquer ton idée sans rien oublier | [`clear-request`](plugin/skills/clear-request/SKILL.md) | « Ajoute une page de réservation à mon site » |
| Partir sur un projet bien rangé | [`start-project`](plugin/skills/start-project/SKILL.md) | « Je veux une app pour ma boulangerie » |
| Comprendre ce que fait l'IA | [`plain-steps`](plugin/skills/plain-steps/SKILL.md) | « Je débute, explique-moi au fur et à mesure » |

### 🔨 Je construis

| Tu veux… | Skill | Dis par exemple |
|---|---|---|
| Sauvegarder, et revenir en arrière si ça casse | [`save-point`](plugin/skills/save-point/SKILL.md) | « Reviens à quand ça marchait » |
| Sortir d'un bug qui revient sans cesse | [`unstuck`](plugin/skills/unstuck/SKILL.md) | « Ça ne marche toujours pas ! » |
| Être sûr que ça marche vraiment, pas seulement à l'écran | [`check-it-works`](plugin/skills/check-it-works/SKILL.md) | « Est-ce que je reçois vraiment les messages de mon formulaire ? » |
| Savoir si tu peux mettre en ligne | [`ready-to-launch`](plugin/skills/ready-to-launch/SKILL.md) | « Est-ce que je peux partager mon app sans risque ? » |

### 🧹 J'ai déjà un projet

| Tu veux… | Skill | Dis par exemple |
|---|---|---|
| Comprendre comment ton app est faite | [`project-tour`](plugin/skills/project-tour/SKILL.md) | « Fais-moi visiter mon projet » |
| La ranger sans la casser | [`tidy-up`](plugin/skills/tidy-up/SKILL.md) | « Chaque changement casse autre chose » |
| La rendre plus rapide | [`speed-up`](plugin/skills/speed-up/SKILL.md) | « Mon site est lent » |

**Tu hésites ? Commence par trois :** `clear-request`, `plain-steps` et `save-point`.

## Les trois couleurs

🟢 **Facile à annuler.** L'IA avance.

🟠 **Touche à quelque chose d'important**, comme la connexion, le paiement ou tes données. Elle sauvegarde d'abord et te dit ce qui pourrait casser.

🔴 **Impossible à annuler, payant ou public.** Elle s'arrête et attend ton oui.

## Installer

Un skill est un petit fichier de texte que ton IA lit avant de travailler. Choisis l'outil que tu utilises :

<details>
<summary><b>Lovable</b></summary>

1. Ouvre les réglages de ton espace de travail (*workspace*), puis **Skills**. Il faut en être propriétaire ou administrateur.
2. Choisis l'import depuis GitHub.
3. Colle le lien du skill que tu veux. Par exemple :

```
https://github.com/rayansekkatkr/three-lights/tree/main/plugin/skills/clear-request
```

Pour un autre skill, remplace `clear-request` à la fin par son nom.
</details>

<details>
<summary><b>Bolt</b></summary>

1. Ouvre la **Skills library**, puis **Add skill** et **From GitHub**.
2. Colle ce lien, puis choisis les skills que tu veux :

```
https://github.com/rayansekkatkr/three-lights
```
</details>

<details>
<summary><b>Claude (application ou site web)</b></summary>

1. Télécharge les skills que tu veux : [clear-request](https://github.com/rayansekkatkr/three-lights/releases/latest/download/clear-request.zip) · [start-project](https://github.com/rayansekkatkr/three-lights/releases/latest/download/start-project.zip) · [plain-steps](https://github.com/rayansekkatkr/three-lights/releases/latest/download/plain-steps.zip) · [save-point](https://github.com/rayansekkatkr/three-lights/releases/latest/download/save-point.zip) · [unstuck](https://github.com/rayansekkatkr/three-lights/releases/latest/download/unstuck.zip) · [check-it-works](https://github.com/rayansekkatkr/three-lights/releases/latest/download/check-it-works.zip) · [ready-to-launch](https://github.com/rayansekkatkr/three-lights/releases/latest/download/ready-to-launch.zip) · [project-tour](https://github.com/rayansekkatkr/three-lights/releases/latest/download/project-tour.zip) · [tidy-up](https://github.com/rayansekkatkr/three-lights/releases/latest/download/tidy-up.zip) · [speed-up](https://github.com/rayansekkatkr/three-lights/releases/latest/download/speed-up.zip)
2. Dans **Settings > Capabilities** (Paramètres), vérifie que l'exécution de code et la création de fichiers sont activées.
3. Ouvre **Customize > Skills**, appuie sur **+**, puis **Create skill** et **Upload a skill**.
4. Choisis le fichier téléchargé, sans l'ouvrir. Recommence pour chaque skill.

Le nom des menus peut changer un peu d'une version à l'autre.
</details>

<details>
<summary><b>Claude Code</b></summary>

Colle ces deux lignes dans ton terminal. Tu obtiens les dix skills :

```bash
claude plugin marketplace add rayansekkatkr/three-lights
claude plugin install three-lights@three-lights
```
</details>

<details>
<summary><b>Cursor, Codex, Copilot et les autres</b></summary>

Avec [Node.js](https://nodejs.org) installé, colle ceci dans ton terminal et réponds aux questions :

```bash
npx skills@1.12.2 add rayansekkatkr/three-lights
```
</details>

Ensuite, parle à ton IA comme d'habitude. Elle choisit le bon skill toute seule. Tu peux aussi en nommer un : « utilise unstuck ».

## Essaie : des formulaires qui mentent

Une page peut dire « Merci ! » alors que le message est perdu. Le [site d'entraînement](demo/README.md#en-français) contient quatre écoles de musique avec le même formulaire. Tout a l'air normal. Sauras-tu, toi ou ton IA, trouver lesquelles reçoivent vraiment les demandes ?

## Questions

**C'est gratuit ?** Oui. L'outil dans lequel tu les utilises peut avoir son propre prix.

**Est-ce que les skills envoient mon projet quelque part ?** Pas à moi, et jamais sans ton accord. Ce sont des fichiers de texte, sans programme à l'intérieur. Certaines étapes passent par un service extérieur : une copie privée sur GitHub, un test de vitesse de Google. Ton IA te demande d'abord, et la [page de confidentialité](plugin/PRIVACY.md) (en anglais) les liste tous. `project-tour` peut proposer [wiredmap](https://www.npmjs.com/package/@rayansekkat/wiredmap), et `tidy-up` peut proposer [jscpd](https://www.npmjs.com/package/jscpd) et [knip](https://www.npmjs.com/package/knip). Ces outils gratuits se téléchargent depuis npm et lisent ton projet sur ton propre ordinateur. Ton IA te prévient avant de s'en servir.

**Est-ce que tu sais qui les utilise ?** Non. Il n'y a aucun traqueur dans les skills. Je vois seulement des totaux, comme le nombre de fois où un fichier a été téléchargé sur GitHub ou le nombre de personnes qui ont ajouté le plugin.

**Dans quelle langue ?** L'IA te répond dans la tienne. Les skills eux-mêmes sont écrits en anglais.

**L'IA peut-elle encore se tromper ?** Oui. Un skill la guide, il ne la contrôle pas. Pour une app avec des paiements, des données de santé ou des enfants, fais aussi vérifier par un professionnel.

**Pourquoi ces dix-là ?** Ils viennent d'études sur ce qui bloque les débutants. [Voici le résumé](docs/why-these-skills.md) (en anglais).

## C'est une première version

Les commandes contenues dans les skills ont été testées. Il leur manque maintenant des utilisateurs. Si quelque chose n'est pas clair, ou si ton IA n'a pas suivi un skill, [dis-le-moi ici](https://github.com/rayansekkatkr/three-lights/issues). « Je n'ai pas compris cette phrase » est un message très utile.

Fait par [Rayan Sekkat](https://github.com/rayansekkatkr), qui fait aussi [wiredmap](https://github.com/rayansekkatkr/wiredmap), une carte de ton app. Libre d'utilisation et de modification, sous [licence MIT](LICENSE).
