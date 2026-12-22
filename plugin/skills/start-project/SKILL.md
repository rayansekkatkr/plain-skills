---
name: start-project
description: Starts a new app or website with a simple, tidy structure, a small version of hexagonal architecture. Use when someone who does not code begins a new project or asks how to organise one.
---

# start-project

A project that is tidy from the first day is easier to change, for the person and for you. AI tools forget early decisions as a conversation grows, so the structure has to live in the project, not in the chat.

## 1. Know the minimum

You need three things: who will use it, the first thing those people must be able to do, and whether it needs accounts, payments or saved information. Ask only for what they have not told you, in one message, with choices.

## 2. Pick the structure

Read [architecture.md](architecture.md) and choose the smallest size that fits. Set it up without asking them to choose an architecture: they cannot judge that, and it is your job. Explain it afterwards with their own project.

## 3. Show the plan

Before the first file, in ten lines or less:

> **Your project: online orders for the bakery**
>
> Think of a restaurant.
> - **The dining room** (`app/`): the pages your customers see
> - **The kitchen** (`features/`): your rules, like "order before the day of pickup"
> - **The suppliers** (`services/`): the database and the emails
>
> If you change email provider one day, the kitchen does not change.
>
> **Steps**
> 1. An empty site you can open on your screen
> 2. The order form
> 3. Orders saved, and an email for each one
> 4. A page where you see the orders of the day

Each step ends with something they can open or try. The first one should take minutes, because seeing something real is what tells them they are on the right track.

## 4. Create the base

1. The project, with the framework's own tool. Prefer a popular, well-documented one: you make fewer mistakes with it, and a developer will know it.
2. The folders from architecture.md.
3. A `.gitignore` that contains `.env*` and `node_modules`, with `!.env.example` after it. Do this before the first save, so that no key is ever saved by accident.
4. `PROJECT.md` and `AGENTS.md`, from [templates.md](templates.md). `PROJECT.md` is for the person. `AGENTS.md` is for the AI: it brings the rules back in every new conversation.
5. A first save point: `git init`, then a commit named "Empty project that opens".

On a platform such as Lovable or Bolt, skip what the platform already does (the project, the saves) and keep its folders. Add `features/`, `services/`, `PROJECT.md` and `AGENTS.md`. Tell the person to paste the rules into the platform's own project instructions as well, since not every platform reads `AGENTS.md`.

## 5. Build the first step, then check the structure

Build step 1 and open it. When you add the first feature, write one test for each rule the person gave you, then run the check at the end of architecture.md.

If the project already has code, do not use this skill to rearrange it. Follow the structure that is there.

## How to talk

Reply in the person's language, in everyday words. Keep folder names in English, because that is what they will meet in tutorials. Use the restaurant for the whole project rather than a new comparison each time. Never say something works unless you checked it.
