<p align="center">
  <img src="docs/images/banner-fr.png" alt="plain skills : des skills IA pour ceux qui ne codent pas" width="100%">
</p>

<p align="center"><a href="README.md">English</a> · <b>Français</b></p>

Tu dis à une IA ce que tu veux, et elle le construit. Mais qu'a-t-elle changé ? Est-ce que c'est sûr ? Peux-tu revenir en arrière ?

**Ces dix skills apprennent à ton IA à poser les bonnes questions, à expliquer ce qu'elle fait et à te prévenir avant tout ce qui est risqué.** Pas besoin de savoir coder. Tu continues à lui parler comme d'habitude.

<p align="center">
  <img src="docs/images/before-after-fr.png" alt="Sans les skills, l'IA répond avec des mots techniques. Avec eux, elle dit ce qu'elle fait, quoi vérifier et ce qui est risqué." width="100%">
</p>

## Choisis ce qu'il te faut

### 🌱 Je démarre

| Tu veux… | Skill | Dis par exemple |
|---|---|---|
| Expliquer ton idée sans rien oublier | [`clear-request`](skills/clear-request/SKILL.md) | « Ajoute une page de réservation à mon site » |
| Partir sur un projet bien rangé | [`start-project`](skills/start-project/SKILL.md) | « Je veux une app pour ma boulangerie » |
| Comprendre ce que fait l'IA | [`plain-steps`](skills/plain-steps/SKILL.md) | « Je débute, explique-moi au fur et à mesure » |

### 🔨 Je construis

| Tu veux… | Skill | Dis par exemple |
|---|---|---|
| Sauvegarder, et revenir en arrière si ça casse | [`save-point`](skills/save-point/SKILL.md) | « Reviens à quand ça marchait » |
| Sortir d'un bug qui revient sans cesse | [`unstuck`](skills/unstuck/SKILL.md) | « Ça ne marche toujours pas ! » |
| Être sûr que ça marche vraiment, pas seulement à l'écran | [`check-it-works`](skills/check-it-works/SKILL.md) | « Est-ce que je reçois vraiment les messages de mon formulaire ? » |
| Savoir si tu peux mettre en ligne | [`ready-to-launch`](skills/ready-to-launch/SKILL.md) | « Est-ce que je peux partager mon app sans risque ? » |

### 🧹 J'ai déjà un projet

| Tu veux… | Skill | Dis par exemple |
|---|---|---|
| Comprendre comment ton app est faite | [`project-tour`](skills/project-tour/SKILL.md) | « Fais-moi visiter mon projet » |
| La ranger sans la casser | [`tidy-up`](skills/tidy-up/SKILL.md) | « Chaque changement casse autre chose » |
| La rendre plus rapide | [`speed-up`](skills/speed-up/SKILL.md) | « Mon site est lent » |

**Tu hésites ? Commence par trois :** `clear-request`, `plain-steps` et `save-point`.

## Trois couleurs pour savoir où tu en es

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
https://github.com/rayansekkatkr/plain-skills/tree/main/skills/clear-request
```

Pour un autre skill, remplace `clear-request` à la fin par son nom.
</details>

<details>
<summary><b>Bolt</b></summary>

1. Ouvre la **Skills library**, puis **Add skill** et **From GitHub**.
2. Colle ce lien, puis choisis les skills que tu veux :

```
https://github.com/rayansekkatkr/plain-skills
```
</details>

<details>
<summary><b>Claude (application ou site web)</b></summary>

1. Télécharge les skills que tu veux : [clear-request](downloads/clear-request.zip?raw=true) · [start-project](downloads/start-project.zip?raw=true) · [plain-steps](downloads/plain-steps.zip?raw=true) · [save-point](downloads/save-point.zip?raw=true) · [unstuck](downloads/unstuck.zip?raw=true) · [check-it-works](downloads/check-it-works.zip?raw=true) · [ready-to-launch](downloads/ready-to-launch.zip?raw=true) · [project-tour](downloads/project-tour.zip?raw=true) · [tidy-up](downloads/tidy-up.zip?raw=true) · [speed-up](downloads/speed-up.zip?raw=true)
2. Dans **Settings > Capabilities** (Paramètres), vérifie que l'exécution de code et la création de fichiers sont activées.
3. Ouvre **Customize > Skills**, appuie sur **+**, puis **Create skill** et **Upload a skill**.
4. Choisis le fichier téléchargé, sans l'ouvrir. Recommence pour chaque skill.

Le nom des menus peut changer un peu d'une version à l'autre.
</details>

<details>
<summary><b>Claude Code</b></summary>

Colle ces deux lignes dans ton terminal. Tu obtiens les dix skills :

```bash
claude plugin marketplace add rayansekkatkr/plain-skills
claude plugin install plain-skills@plain-skills
```
</details>

<details>
<summary><b>Cursor, Codex, Copilot et les autres</b></summary>

Avec [Node.js](https://nodejs.org) installé, colle ceci dans ton terminal et réponds aux questions :

```bash
npx skills add rayansekkatkr/plain-skills
```
</details>

Ensuite, parle à ton IA comme d'habitude. Elle choisit le bon skill toute seule. Tu peux aussi en nommer un : « utilise unstuck ».

## Essaie : des formulaires qui mentent

Une page peut dire « Merci ! » alors que le message est perdu. Le [site d'entraînement](demo/README.md#en-français) contient quatre écoles de musique avec le même formulaire. Tout a l'air normal. Sauras-tu, toi ou ton IA, trouver lesquelles reçoivent vraiment les demandes ?

## Questions

**C'est gratuit ?** Oui. L'outil dans lequel tu les utilises peut avoir son propre prix.

**Est-ce que les skills envoient mon projet quelque part ?** Non. Ce sont des fichiers de texte, sans programme à l'intérieur. `tidy-up` et `project-tour` peuvent proposer de petits outils à télécharger, et ton IA te prévient avant de s'en servir.

**Dans quelle langue ?** L'IA te répond dans la tienne. Les skills eux-mêmes sont écrits en anglais.

**L'IA peut-elle encore se tromper ?** Oui. Un skill la guide, il ne la contrôle pas. Pour une app avec des paiements, des données de santé ou des enfants, fais aussi vérifier par un professionnel.

**Pourquoi ces dix-là ?** Ils viennent d'études sur ce qui bloque les débutants. [Voici le résumé](docs/why-these-skills.md) (en anglais).

## C'est une première version

Les commandes contenues dans les skills ont été testées. Il leur manque maintenant des utilisateurs. Si quelque chose n'est pas clair, ou si ton IA n'a pas suivi un skill, [dis-le-moi ici](https://github.com/rayansekkatkr/plain-skills/issues). « Je n'ai pas compris cette phrase » est un message très utile.

Fait par [Rayan Sekkat](https://github.com/rayansekkatkr), qui fait aussi [wiredmap](https://github.com/rayansekkatkr/wiredmap), une carte de ton app. Libre d'utilisation et de modification, sous [licence MIT](LICENSE).
