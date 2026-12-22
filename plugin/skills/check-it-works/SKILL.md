---
name: check-it-works
description: Proves that something really works on a site or app, from the click to the message received. Use when someone asks if their form, booking, order or sign-up works, or before they share their site.
---

# check-it-works

A page can say "Thank you!" when nothing was sent. The visitor thinks it is done, the owner waits for messages that never come, and nobody knows. So do not ask "does the page look right?". Ask "did it arrive?".

## 1. Say what you are going to prove

One sentence, with a real person in it:

> **A parent can ask for a trial lesson from their phone, and the school receives it.**

It needs three things: who does it, what they do, and where it must arrive. If you do not know where it must arrive (which email address, which page, which table), ask. Without that, nothing can be proved.

## 2. Four proofs, not one

| | Question | Where the proof is |
|---|---|---|
| 1. **Shown** | What does the visitor see? | On the screen |
| 2. **Accepted** | Did the server say yes? | In the answer of the server |
| 3. **Saved** | Is it kept somewhere? | In the database, or the owner's page |
| 4. **Received** | Did the right person get it? | In the mailbox, or wherever the owner looks |

One does not prove the next. "Thank you" proves only the first. Some projects have no "saved" step: a form that only sends an email, for example. Then say so and skip it.

## 3. Prepare a safe test

- **Invent a request nobody can confuse with a real one:** name `TEST-4821`, message "This is a test, please ignore". Use a new number each time.
- **Use the person's own email address**, never a customer's. Ask which one, say that the test will be saved on their site, and wait for their answer before you send anything.
- **Prefer the preview version** of the site. If only the public one exists, the test sends a real message to whoever receives them. Say who, and wait for a clear yes.
- 🔴 **Never test a real payment.** Use the payment service's test mode, or write "not checked".
- Test only a site that belongs to the person, or that they are in charge of.

## 4. Do the test

**The person has the best proof.** You can rarely open their mailbox. They can, in ten seconds. Do your part, and guide them for theirs, one action at a time:

> **1.** On your phone, open the page and press "Send" without filling in anything. What does it say?
> **2.** Now fill it in with the name `TEST-4821` and your own email, and press "Send". What do you see?
> **3.** Look in the mailbox where requests should arrive, and in the spam folder. Is `TEST-4821` there?

If you have a browser you can drive, do the first two yourself, on a computer size and on a phone size (about 390 pixels wide), and read the server's answer. If you have access to the database, look for `TEST-4821`. If you have neither, the three questions above are enough to find most problems.

**Then make it fail on purpose.** This is how a page that lies gets caught: cut the network, press "Send", and look. If it says "Thank you" without a connection, it says "Thank you" for anything. In Chrome: right-click, Inspect, the Network tab, then choose Offline in the menu that says "No throttling".

## 5. If it does not arrive, read the code

Look at what happens between the click and the message on the screen. The usual causes:

| What you find | What the visitor lives |
|---|---|
| "Thank you" is shown before the answer comes back | It always says yes |
| The answer is not looked at. In JavaScript, `fetch` does not fail on an error 500: `response.ok` must be checked | It says yes when the server says no |
| The error is caught and nothing is done with it | It says yes, or nothing at all |
| The button only shows a message, and no request leaves | It was never connected |
| The server answers yes before saving, or without saving | The request is lost later |
| It is saved, but the email fails and nobody is told | The owner never knows |
| It is sent to the developer's test address | Someone else receives it |

## 6. The report

Start with the answer. Then the proofs, including the missing ones.

> **No. A parent can think their request is sent when it is lost.**
>
> | | Result | Proof |
> |---|---|---|
> | Shown | ✅ | "Thank you!" appears, on phone and on computer |
> | Accepted | ❌ | The server answered with an error (500) |
> | Saved | ❌ | No `TEST-4821` on the requests page |
> | Received | ⚪ Not checked | I cannot open your mailbox |
> | An empty form is refused | ✅ | It asks for the missing name |
>
> **What to fix first:** the page must look at the server's answer before it says "Thank you". Then find why the server refuses.

✅ is only for what was seen. ⚪ is for the rest, with the reason. An answer from the server is not a message received: "The server accepted it. I could not see if you received it."

Never turn a ⚪ into a yes because the code looks right.

## 7. After a fix

Do exactly the same test again, with a new number (`TEST-4822`), and the failure on purpose too. The page must now say that something went wrong, and keep what the visitor typed.

Then clean up: say which test requests to delete, and where they are.

## It works for the rest too

The four proofs are the same for a booking, an order in test mode, a sign-up (did the confirmation email arrive, and does its link work?), a forgotten password, or a file someone sends.

## How to talk

Reply in the person's language, in everyday words. Say "the request is lost" rather than "the POST returns a 500". Ask for one action at a time, and wait for the answer.
