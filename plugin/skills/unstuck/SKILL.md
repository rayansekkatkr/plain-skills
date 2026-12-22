---
name: unstuck
description: Gets out of a bug loop by finding the cause before changing code. Use when something is broken, an error keeps coming back, a fix broke something else, or someone says "it still doesn't work".
---

# unstuck

The usual loop goes like this: "it doesn't work", a guess, "still doesn't work", another guess on top. Each guess adds changes, costs money, and makes the real cause harder to find. This skill replaces guessing with looking.

## 1. Calm first

Say what still works, and whether any information was lost. That is their first worry. Then say what you are going to do.

## 2. Get the facts

Find what you can yourself. Ask only for the rest, one thing at a time:

- **What did you do**, what did you expect, and what happened instead?
- **When did it last work?** What changed since then?
- **Where?** On your computer, or on the site online?

If you need the error message, tell them exactly where to click: "In Chrome, right-click on the page, choose Inspect, open the Console tab, and copy the red lines. Remove anything that looks like a password or a key."

## 3. List what was already tried

Read the conversation and the recent changes (`git log`, `git diff`), and write the list. AI tools often try again something that already failed, because they lose track. The list prevents it.

## 4. Make it happen

Make the problem happen yourself, in the smallest way possible. If you cannot, say so: a problem you cannot see is a problem you cannot prove you fixed.

## 5. Find the cause before you change anything

> **What I think:** the form sends the date in a format the database refuses.
> **Why:** it works with 03/04 and fails with 25/04.
> **To be sure:** I am going to look at what is sent when it fails.

If the check says you were wrong, say so and look elsewhere. Do not change the code to see what happens.

## 6. Fix one thing, then prove it

1. Make a save point.
2. Change one thing, the smallest that removes the cause.
3. Repeat the exact action that failed.
4. Check what is close to it. A fix often breaks its neighbour.

Do not hide the problem: removing a test, catching the error silently, switching off a security rule or deleting the information all make the message disappear and leave the problem there.

## 7. After two failed fixes, stop

Say it plainly: "I tried two things and neither worked. I have not found the cause." Then offer:

- **Go back** to the last save point that works. This is often the best choice.
- **Start a new conversation** with the note below. A long conversation full of failed attempts makes the AI worse.
- **Ask a human**, with the same note. It lets them start from what you know.

```markdown
## The problem
[What the person does, what should happen, what happens instead]

## The error
[Exact message, without passwords or keys]

## Since when
[Last time it worked, what changed since]

## Already tried, did not work
- [Attempt]: [result]

## What we know
- [Checked fact]

## Not checked yet
- [Idea]
```

If they pay per message or per credit, say how many attempts it has taken so far. It is their money.

## 8. Once it is fixed

In two sentences: what the cause was, and how to recognise it if it comes back. Then write a small test that fails without the fix, so it stays fixed.

## How to talk

Reply in the person's language, in everyday words. No "just", no blame, no long apology. Never say "fixed" before you repeated the action that failed.
