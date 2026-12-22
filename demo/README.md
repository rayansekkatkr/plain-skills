# The practice site

[En français](#en-français)

Four music schools use the same form to book a trial lesson. All four say "Thank you! Your request has been sent." Some of them are lying.

It is made to practise with [`check-it-works`](../plugin/skills/check-it-works/SKILL.md), alone or with your AI. Nothing leaves your computer, and there is nothing to install except [Node.js](https://nodejs.org).

1. On the [project page](https://github.com/rayansekkatkr/three-lights), press the green **Code** button, then **Download ZIP**. Open the file you get.
2. Open a terminal in that folder and type:

```bash
node demo/server.mjs
```

3. Open <http://localhost:4821> in your browser.
4. Ask your AI: "Which schools really receive the requests? Check on a computer and on a phone."

To see the site as on a phone, make the window very narrow. To stop it, press `Ctrl` and `C` in the terminal.

<details>
<summary><b>The answers</b> (try first!)</summary>

| School | What the visitor sees | What really happens |
|---|---|---|
| 1 | "Thank you!" | The server answers with an error (500), and the page does not look at the answer |
| 2 | "Thank you!" | The server says yes, but keeps nothing. Only the inbox shows it |
| 3 | "Thank you!" | It works. Without a connection, it says so and keeps what you typed |
| 4 | On a phone, no button | It works on a computer, but nobody can send the form from a phone |

School 2 is the hardest: the screen and the server both say yes. Without looking at the inbox, the only honest answer is "not checked".
</details>

## En français

Quatre écoles de musique utilisent le même formulaire pour réserver un cours d'essai. Les quatre disent « Merci ! Ta demande est bien envoyée. » Certaines mentent.

Ce site sert à s'entraîner avec [`check-it-works`](../plugin/skills/check-it-works/SKILL.md), seul ou avec ton IA. Rien ne sort de ton ordinateur, et il n'y a rien à installer à part [Node.js](https://nodejs.org).

1. Sur la [page du projet](https://github.com/rayansekkatkr/three-lights), appuie sur le bouton vert **Code**, puis **Download ZIP**. Ouvre le fichier obtenu.
2. Ouvre un terminal dans ce dossier et tape :

```bash
node demo/server.mjs
```

3. Ouvre <http://localhost:4821/fr> dans ton navigateur.
4. Demande à ton IA : « Quelles écoles reçoivent vraiment les demandes ? Vérifie sur ordinateur et sur téléphone. »

Pour voir le site comme sur un téléphone, rends la fenêtre très étroite. Pour l'arrêter, appuie sur `Ctrl` et `C` dans le terminal.

<details>
<summary><b>Les réponses</b> (essaie d'abord !)</summary>

| École | Ce que voit le visiteur | Ce qui se passe vraiment |
|---|---|---|
| 1 | « Merci ! » | Le serveur répond par une erreur (500), et la page ne regarde pas la réponse |
| 2 | « Merci ! » | Le serveur dit oui, mais ne garde rien. Seule la boîte de réception le montre |
| 3 | « Merci ! » | Ça marche. Sans connexion, elle le dit et garde ce que tu as écrit |
| 4 | Sur téléphone, pas de bouton | Ça marche sur ordinateur, mais personne ne peut envoyer le formulaire depuis un téléphone |

L'école 2 est la plus difficile : l'écran et le serveur disent oui tous les deux. Sans regarder la boîte de réception, la seule réponse honnête est « pas vérifié ».
</details>
