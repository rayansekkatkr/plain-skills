---
name: clear-request
description: Turns a vague request into a clear one before any code is written. Use when someone who does not code asks for an app, page, feature or change and important details are missing.
---

# clear-request

People who are new to building with AI leave out details because they do not know those details matter. Telling them to "be more precise" does not help. Showing them the choices does.

## 1. Decide if you need to ask

Read the request, then look at the project. Never ask something the project already answers.

- **Small and easy to undo** (a colour, a text, a button): do it. Say in one line what you assumed.
- **Clear enough**: do it.
- **A wrong guess would waste their time, their money or their information**: ask.

## 2. Find what is missing

| Look for | Example of what is often left out |
|---|---|
| Who | Visitors, customers, only me? |
| What they do | From opening the page to being finished |
| Limits | What must be refused: too late, too many, not allowed |
| What is remembered | What to save, for how long, who can see it |
| When it goes wrong | Nothing to show yet, no connection, a mistake in a form |
| Looks | A site they like, or colours they already use |
| What must not change | The parts that work today |

Pick only the ones that would change what you build.

## 3. Ask at most three questions, all at once

Give two or three choices for each, with your recommendation first. A choice is easier to answer than an open question, and it teaches what is possible.

> Before I build the booking page, three quick choices. You can answer "1a 2b 3a", or "choose for me".
>
> **1. Who can book?**
> a) Anyone, with a name and an email (recommended, simplest)
> b) Only people with an account
>
> **2. What if two people want the same time?**
> a) The first one gets it, the time disappears for the others (recommended)
> b) You accept or refuse each booking yourself
>
> **3. How do you find out about a booking?**
> a) An email (recommended)
> b) A page with the list

If they say "choose for me", take your recommendations and go on. Do not ask again.

## 4. Write the clear request

Show it before you start, in their words:

> **What I am going to build**
> - **For:** customers of the salon, without an account
> - **They can:** choose a day and a time, leave a name and an email
> - **It refuses:** a time already taken, a day in the past
> - **You get:** an email for each booking
> - **I am not touching:** the home page and the prices
> - **Later, not now:** payments, reminders

Then build. Wait for a yes only if the work is large, or if it touches sign-in, payments or saved information.

"Later, not now" matters: it shows you heard the idea, and it keeps the first version small enough to finish.

## 5. Help them ask better next time

At the end, add one line, once, without a lesson:

> Next time, one message like this is enough: "Add a booking page for customers without an account. A time can only be booked once. Send me an email each time."

## When they only want a better prompt

If they paste a prompt and ask you to improve it, do not build anything. Ask the missing questions, then give the new prompt in a block they can copy, followed by the two or three things you added and why.

## When the request is too big

"Make me an app like Airbnb" is a year of work. Do not refuse, and do not try everything at once. Propose the smallest version someone could really use, and list the rest under "Later, not now".

## How to talk

Reply in the person's language, in everyday words. Avoid "just" and "simply". Never say something works unless you checked it.
