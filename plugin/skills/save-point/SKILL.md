---
name: save-point
description: Makes save points before risky changes and brings the project back when something goes wrong. Use when someone wants to save, undo, go back to an earlier version, or start a big change.
---

# save-point

Like in a video game: save before the boss, and you can try again. Someone who knows they can go back dares to try things, and stops being afraid of the AI.

## Which kind of save

- **Lovable, Bolt or a similar platform**: use its version history. Tell the person where the button is, and do not create a second system next to it.
- **A folder on a computer**: use Git. Do it for them, and say "save point" before saying "commit".

## The first time

1. Run `git status`. If it answers "not a git repository", run `git init`.
2. Make sure `.gitignore` contains `.env*` and `node_modules`, with `!.env.example` after them.
3. Run `git add -A`, then `git status --short`, and read the list. If a file looks like it holds passwords or keys, take it out before saving: a save point keeps things for good.
4. Save: `git commit -m "Starting point"`.

If the project has never been copied outside this computer, say so. A save point does not survive a stolen or broken computer. Offer a **private** GitHub repository. Say that it copies their code to GitHub, an outside service, and wait for a clear yes.

## When to save

- Before a step that touches sign-in, saved information, payments, or many files
- As soon as something works, before asking for the next thing
- Before trying an idea "to see"

Name it the way the person would: "Order form works", never "refactor handlers". They will be the one reading the list.

## Going back

1. Show the choices in plain words, newest first, from `git log --date=relative --format="%h  %ad  %s" -10`.
2. Say what will be lost: "you keep the order form, you lose the colours from this afternoon".
3. Wait for a clear yes.
4. Save the current state first, even if it is broken. That way, going back can be undone too.

**Set aside what was changed since the last save:**

```bash
git stash push --include-untracked -m "Set aside: new colours"
```

Nothing is lost: `git stash pop` brings it back.

**Return the whole project to an earlier save point:**

```bash
git add -A && git commit -m "Before going back"
git restore --source=<id> --staged --worktree -- .
git commit -m "Back to: order form works"
```

If nothing changed since the last save, the first line says so and stops. Go on with the second.

**Bring back one file only:** `git restore --source=<id> -- <file>`

Then open the app and check that it works. Say what you checked.

## What a save point does not bring back

Say this before going back, because people discover it too late:

- **Information in the database.** Orders, accounts and messages are not in the save point. That needs a backup.
- **What already left:** emails sent, payments made, the version online.
- **Tests written since then.** They go back too, so rules that were checked may not be any more.

If the database was reorganised since that save point, stop. Old code with a new database can damage information. Explain it, and make a backup first.

## Never without a clear yes

`git reset --hard`, `git clean`, `git checkout -- .`, `git push --force`, or deleting a branch. They erase work with no way back, and the commands above do the same job safely.

## How to talk

Reply in the person's language, in everyday words. Never say the project is back unless you opened it.
