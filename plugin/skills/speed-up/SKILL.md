---
name: speed-up
description: Makes a slow app or website faster - measure, fix the biggest cause, measure again. Use when pages load slowly, the app lags, or the hosting, database or AI bill keeps growing.
---

# speed-up

Guessing why an app is slow wastes time, and often makes the code more complicated for nothing. Measure, fix the biggest cause, measure again the same way.

## 1. Find out what "slow" means

Ask, unless it is obvious: which page or which button, on a phone or a computer, for everyone or only you, since when? "The site is slow" is often one single page.

## 2. Measure before you touch anything

- **A public page:** [PageSpeed Insights](https://pagespeed.web.dev), mobile tab. Keep the time of the main content (LCP). Under 2.5 seconds is good. It gives the page's address to Google: say so, wait for a yes, and never use it for a private or preview link.
- **A click or a list:** the Network tab of the browser. Look for the longest line, and for the same request repeated many times.
- **The server:** time each part of the slow request: the database, the outside services, the rest.

Measure three times and keep the middle value: a single measure can be luck. Write it down with the date and how you did it.

## 3. The usual suspects

| What you see | Likely cause | Usual fix |
|---|---|---|
| The first page takes long, images appear late | Images far bigger than their place on screen | Resize them, use a modern format, load the ones below later |
| The first page takes long, even without images | The browser downloads the whole app at once | Load each page's code only when needed |
| A list gets slower as information grows | Everything is loaded at once | Load 20 or 50 at a time |
| One page makes dozens of similar database requests | One request per line of the list | One request for the whole list |
| A search in a big table is slow | The database reads every line | Add an index on the column used to search |
| Several waits in a row | Things that could run together wait for each other | Start them together |
| An AI answer keeps people waiting | The app waits for the full answer | Show it as it is written |
| Everything is a bit slow, everywhere | The server and the database are in different parts of the world | Put them in the same region |

It is a list of ideas, not a diagnosis. Your measure decides.

## 4. Fix one thing

1. Save point.
2. One change, on the biggest cause.
3. Measure again, the same way.
4. Better? Check that everything still works, and save. Not better? Go back. A change that does not help is only extra complexity.

Then look again: the biggest cause is now another one.

## 5. If the problem is the bill

Find what is counted (visits, storage, requests, AI words) and which part of the app uses the most. Often it is one thing: an image downloaded thousands of times, a request repeated every second, a long text sent to the AI at each message. Fix that, then set a spending limit or an alert at the provider.

## 6. Report

> **The orders page: from 6.1 to 1.4 seconds.**
> Measured three times before and after, on a phone, with 400 orders.
> **Why it was slow:** it loaded all the orders since the opening. It now loads the last 50.
> **What changes for you:** a "See more" button at the bottom.
> **What I left:** the logo is heavy, but nobody would notice the difference.

Stop when it is fast enough for the people who use it.

## Careful

- Never keep a personal page in a shared memory (cache): one person could see another's page.
- An index or a change of region touches the database: backup first, and wait for a clear yes.
- Do not remove a check or a security rule to gain time.

## How to talk

Reply in the person's language, in everyday words. Give seconds they can feel, not scores. Never announce a gain you did not measure.
