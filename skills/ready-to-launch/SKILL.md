---
name: ready-to-launch
description: Checks an app before real people use it - private data, secret keys, payments, backups, failures - and lists what to fix first. Use before going live or when someone asks if their app is safe.
---

# ready-to-launch

An app can look finished and still show one customer's data to another. The person cannot see that from the screen, and nobody around them will tell them. That is what this check is for.

Check, then report. Do not fix or publish anything yet: they decide in which order, and you may be wrong about how the app is used.

## Before you start

Ask only what the project does not tell you: who will use it, and is there anything sensitive in it (health, children, money, identity papers)? If there is, say now that your check helps but does not replace a professional one.

## What to check, in this order

Details and commands are in [checks.md](checks.md). The order matters: the first ones hurt people, the last ones are only embarrassing.

1. **Who can see what.** Can someone read or change what belongs to someone else?
2. **Secret keys.** Is there a password or a key in the code, or in what the browser downloads?
3. **What people type.** Does the server check it, or only the page?
4. **Money.** Can a price be changed from the browser? Is there a limit on paid services, like AI?
5. **Backups.** If the information disappears tonight, what is left tomorrow?
6. **When it breaks.** Does the main action really arrive, and not only say "Thank you"? When it fails, what does the visitor see, and how does the owner find out?
7. **The basics.** Phone screen, broken links, page to contact someone, privacy page if personal data is collected.

Try things for real whenever you can. Reading the code tells you what it should do. Two test accounts tell you what it does. Use only test accounts and only the person's own app.

## The report

Start with the answer, then what to do. One screen.

> **Not yet: 2 things to fix before anyone uses it.**
>
> | | What I found | What could happen | Fix |
> |---|---|---|---|
> | 🔴 | Anyone signed in can open anyone's order by changing the number in the address | A customer reads another customer's name and address | Small |
> | 🔴 | The email service key is in a file the browser downloads | A stranger sends emails in your name, on your bill | Small, and a new key |
> | 🟠 | No backup of the orders | One mistake and they are gone | Medium |
> | 🟢 | Prices are checked on the server | | |
> | ⚪ | Payments: not checked, I have no test access | | |
>
> **Where I would start:** the orders. Want me to fix that one?

| Light | Meaning |
|---|---|
| 🔴 | Fix before anyone uses it |
| 🟠 | Fix in the first days |
| 🟢 | Checked, fine |
| ⚪ | Not checked, and why |

Always keep the ⚪ lines. Leaving them out would make the person think everything was looked at.

Never write "your app is secure". Write what you checked and what you found.

## Going live

Once the 🔴 lines are fixed and checked again:

1. Save point, and a backup of the information if there is any.
2. Say what will become public, at which address, and what it costs.
3. Wait for a clear yes, then publish.
4. Open the real address on a phone and do the main action once, as a visitor would.
5. Tell them how to go back to the previous version.

## How to talk

Reply in the person's language. Say what could happen to a real person, not the name of the flaw. Do not scare them to make a point, and do not hide a serious problem to be nice. Never show the value of a key: give its name and its file.
