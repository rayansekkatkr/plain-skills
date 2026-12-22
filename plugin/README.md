# Three Lights

Ten skills for people who build with AI and do not code. They teach Claude to ask the right questions, explain what it does in plain words, and warn you before anything risky.

You keep talking to Claude as usual. It picks the right skill by itself.

| You want to | Skill | Say something like |
|---|---|---|
| Explain your idea without forgetting anything | `clear-request` | "Add a booking page to my site" |
| Start with a tidy project | `start-project` | "I want an app for my bakery" |
| Understand what the AI is doing | `plain-steps` | "I'm new to this, explain as you go" |
| Save, and go back if it breaks | `save-point` | "Go back to when it worked" |
| Get out of a bug that keeps coming back | `unstuck` | "It still doesn't work!" |
| Be sure it really works | `check-it-works` | "Do I really receive the messages from my form?" |
| Know if you can put it online | `ready-to-launch` | "Is my app safe to share?" |
| Understand how your app holds together | `project-tour` | "Show me around my project" |
| Tidy it without breaking it | `tidy-up` | "Every change breaks something else" |
| Make it faster | `speed-up` | "My site is slow" |

## The three lights

- 🟢 **Easy to undo.** Claude goes ahead.
- 🟠 **Touches something important**, like sign-in, payments or your data. Claude saves first and tells you what could break.
- 🔴 **No way back, costs money, or goes public.** Claude stops and waits for your yes.

## What it runs and what it sends

This plugin holds only text instructions. It has no program, no server and no tracker, and it sends nothing anywhere.

Two skills can suggest a separate free tool: [wiredmap](https://www.npmjs.com/package/@rayansekkat/wiredmap) in `project-tour`, and [jscpd](https://www.npmjs.com/package/jscpd) or [knip](https://www.npmjs.com/package/knip) in `tidy-up`. They are not included. Claude asks you before downloading one.

A skill guides Claude, it does not control it. For an app with payments, health data or children, ask a professional to check it too.

## Install in Claude Code

```
/plugin install three-lights --marketplace rayansekkatkr/three-lights
```

## Help

[Tell me what was unclear](https://github.com/rayansekkatkr/three-lights/issues). "I didn't understand this sentence" is a very useful message.
