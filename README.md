![Three Lights: build with AI, understand every step](docs/images/banner.png)

<p align="center"><b>English</b> · <a href="README.fr.md">Français</a></p>

You tell an AI what you want, and it builds it. But what did it change? Is it safe? Can you go back?

**Three Lights is ten AI skills for people who don't code.** They teach your AI to ask the right questions, explain what it does, and warn you before anything risky. You do not need to know how to code. You keep talking to your AI as usual.

![Without the skills, the AI answers with technical words. With them, it says what it does, what to check and what is risky.](docs/images/before-after.png)

## Pick what you need

### 🌱 I'm starting

| You want to… | Skill | Say something like |
|---|---|---|
| Explain your idea without forgetting anything | [`clear-request`](plugin/skills/clear-request/SKILL.md) | "Add a booking page to my site" |
| Start with a tidy project | [`start-project`](plugin/skills/start-project/SKILL.md) | "I want an app for my bakery" |
| Understand what the AI is doing | [`plain-steps`](plugin/skills/plain-steps/SKILL.md) | "I'm new to this, explain as you go" |

### 🔨 I'm building

| You want to… | Skill | Say something like |
|---|---|---|
| Save, and go back if it breaks | [`save-point`](plugin/skills/save-point/SKILL.md) | "Go back to when it worked" |
| Get out of a bug that keeps coming back | [`unstuck`](plugin/skills/unstuck/SKILL.md) | "It still doesn't work!" |
| Be sure it really works, not only on the screen | [`check-it-works`](plugin/skills/check-it-works/SKILL.md) | "Do I really receive the messages from my form?" |
| Know if you can put it online | [`ready-to-launch`](plugin/skills/ready-to-launch/SKILL.md) | "Is my app safe to share?" |

### 🧹 I already have a project

| You want to… | Skill | Say something like |
|---|---|---|
| Understand how your app holds together | [`project-tour`](plugin/skills/project-tour/SKILL.md) | "Show me around my project" |
| Tidy it without breaking it | [`tidy-up`](plugin/skills/tidy-up/SKILL.md) | "Every change breaks something else" |
| Make it faster | [`speed-up`](plugin/skills/speed-up/SKILL.md) | "My site is slow" |

**Not sure? Start with three:** `clear-request`, `plain-steps` and `save-point`.

## The three lights

🟢 **Easy to undo.** The AI goes ahead.

🟠 **Touches something important**, like sign-in, payments or your data. It saves first and tells you what could break.

🔴 **No way back, costs money, or goes public.** It stops and waits for your yes.

## Install

A skill is a small text file your AI reads before it works. Choose the tool you use:

<details>
<summary><b>Lovable</b></summary>

1. Open your workspace settings, then **Skills**. You need to be the owner or an admin of the workspace.
2. Choose to import from GitHub.
3. Paste the link of the skill you want. For example:

```
https://github.com/rayansekkatkr/three-lights/tree/main/plugin/skills/clear-request
```

For another skill, replace `clear-request` at the end with its name.
</details>

<details>
<summary><b>Bolt</b></summary>

1. Open the **Skills library**, then **Add skill** and **From GitHub**.
2. Paste this link, then pick the skills you want:

```
https://github.com/rayansekkatkr/three-lights
```
</details>

<details>
<summary><b>Claude (app or website)</b></summary>

1. Download the skills you want: [clear-request](https://github.com/rayansekkatkr/three-lights/releases/latest/download/clear-request.zip) · [start-project](https://github.com/rayansekkatkr/three-lights/releases/latest/download/start-project.zip) · [plain-steps](https://github.com/rayansekkatkr/three-lights/releases/latest/download/plain-steps.zip) · [save-point](https://github.com/rayansekkatkr/three-lights/releases/latest/download/save-point.zip) · [unstuck](https://github.com/rayansekkatkr/three-lights/releases/latest/download/unstuck.zip) · [check-it-works](https://github.com/rayansekkatkr/three-lights/releases/latest/download/check-it-works.zip) · [ready-to-launch](https://github.com/rayansekkatkr/three-lights/releases/latest/download/ready-to-launch.zip) · [project-tour](https://github.com/rayansekkatkr/three-lights/releases/latest/download/project-tour.zip) · [tidy-up](https://github.com/rayansekkatkr/three-lights/releases/latest/download/tidy-up.zip) · [speed-up](https://github.com/rayansekkatkr/three-lights/releases/latest/download/speed-up.zip)
2. In **Settings > Capabilities**, check that code execution and file creation is on.
3. Open **Customize > Skills**, press **+**, then **Create skill** and **Upload a skill**.
4. Choose the file you downloaded, without opening it. Do it once for each skill.

The names of the menus can change a little from one version to the next.
</details>

<details>
<summary><b>Claude Code</b></summary>

Paste these two lines in your terminal. You get all ten skills:

```bash
claude plugin marketplace add rayansekkatkr/three-lights
claude plugin install three-lights@three-lights
```
</details>

<details>
<summary><b>Cursor, Codex, Copilot and others</b></summary>

With [Node.js](https://nodejs.org) installed, paste this in your terminal and follow the questions:

```bash
npx skills@1.12.2 add rayansekkatkr/three-lights
```
</details>

Then talk to your AI as usual. It picks the right skill by itself. You can also name one: "use unstuck".

## Try it: some of these forms are lying

A page can say "Thank you!" when the message is lost. The [practice site](demo/README.md) has four music schools with the same form. They all look fine. Can you, or your AI, find which ones really receive the requests?

## Questions

**Is it free?** Yes. The tool you use them in may have its own price.

**Do the skills send my project somewhere?** Not to me, and never without your yes. They are text files with no program inside. Some steps use an outside service: a private copy on GitHub, a speed test by Google. Your AI asks you first, and the [privacy page](plugin/PRIVACY.md) lists them all. `project-tour` can suggest [wiredmap](https://www.npmjs.com/package/@rayansekkat/wiredmap), and `tidy-up` can suggest [jscpd](https://www.npmjs.com/package/jscpd) and [knip](https://www.npmjs.com/package/knip). These free tools are downloaded from npm and read your project on your own computer. Your AI tells you before it uses one.

**Do you know who uses them?** No. There is no tracker in the skills. I only see totals, like how many times a file was downloaded from GitHub or how many people added the plugin.

**In which language?** The AI answers in yours. The skills themselves are written in English.

**Can the AI still make mistakes?** Yes. A skill guides it, it does not control it. For an app with payments, health data or children, ask a professional to check it too.

**Why these ten?** They come from studies of what beginners struggle with. [Here is the summary](docs/why-these-skills.md).

## This is a first version

The commands inside the skills have been tested. The skills now need people. If something is unclear, or if your AI did not follow a skill, [tell me here](https://github.com/rayansekkatkr/three-lights/issues). "I didn't understand this sentence" is a very useful message.

Made by [Rayan Sekkat](https://github.com/rayansekkatkr), who also makes [wiredmap](https://github.com/rayansekkatkr/wiredmap), a map of your app. Free to use and change, under the [MIT licence](LICENSE).
