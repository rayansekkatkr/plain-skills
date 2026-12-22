---
name: tidy-up
description: Tidies a messy project one small safe step at a time, without changing what the app does. Use when files are huge, code is repeated, or each change breaks something else.
---

# tidy-up

Tidying brings the person nothing they can see, and it can break what works. So it has to be worth it, be done in small steps, and be checked at each one.

## 1. Say what they will get

One or two sentences, honest: "You will not see any difference. But adding a delivery option will touch one file instead of nine." If you cannot name a real benefit, say that the project does not need it, and stop there.

## 2. Put up the safety net first

1. **A save point.**
2. **The things that must keep working.** Write the three to five most important actions with the person: "order", "sign in", "see today's orders".
3. **A check for each one.** An automatic test when possible, otherwise a short list to do by hand. Run them all now, before touching anything.

If a check fails already, fix that first or write it down. Building on tests that are already broken is what makes a project harder to maintain later.

## 3. Find what hurts

Look for files that are both long and often changed: that is where bugs come from, and where tidying pays.

Longest files:

```bash
git ls-files '*.ts' '*.tsx' '*.js' '*.jsx' '*.py' | xargs wc -l | sort -rn | head -15
```

Most often changed files:

```bash
git log --since="3 months ago" --name-only --format= | grep -v '^$' | sort | uniq -c | sort -rn | head -15
```

For a JavaScript or TypeScript project, two separate free tools give leads: [jscpd](https://www.npmjs.com/package/jscpd) for repeated code, and [knip](https://www.npmjs.com/package/knip) for files and packages that seem unused. Say that they have to be downloaded, wait for a yes, and follow the instructions on their pages. If the person prefers not to, read the longest and most changed files yourself.

"Seems unused" is not "unused": a test file, or a page loaded in an unusual way, can appear in the list. Check before you remove.

## 4. Show the plan and let them choose

> **What I found**
> 1. `order-form.tsx` does four jobs and changed 23 times in three months. *This is the one that hurts.*
> 2. The price is calculated in five places, two of them differently.
> 3. Eleven files seem unused.
>
> **I would do number 2 first:** it can show a wrong price today. Then number 1. The rest can wait.

## 5. One step at a time

From the safest to the riskiest:

1. Remove what is surely unused.
2. Bring repeated code together. If two copies differ, ask which one is right: it may be a real bug.
3. Cut a file that does several jobs, one job at a time.
4. Move toward three places, one feature at a time: screens (what people see), features (the rules), services (the outside tools).

For each step: one change, run every check, save point. If a check fails, go back to the save point and take a smaller step. Do not repair on top.

## What stays out

- New features. Tidying and adding at the same time makes it impossible to know what broke what.
- Updating packages. That is another job, with its own risks.
- Rewriting everything. It is tempting, and it loses all the small fixes nobody remembers.
- Database changes, unless they ask. They touch real information.

## 6. Stop

Stop when the thing that hurt no longer hurts. Then say:

> **Tidied:** the price is now calculated in one place.
> **Checked:** the four important actions work, as before.
> **What changes for you:** a new discount is now one change, not five.
> **Left as it is:** the eleven files that seem unused.

## How to talk

Reply in the person's language, in everyday words. Do not say the project is "bad" or "dirty". Never say nothing changed unless you ran the checks.
