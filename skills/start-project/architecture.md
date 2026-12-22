# The structure: three places, one rule

This is hexagonal architecture (also called ports and adapters) in a size that fits a first project. It is a small version of [Explicit Architecture](https://herbertograca.com/2017/11/16/explicit-architecture-01-ddd-hexagonal-onion-clean-cqrs-how-i-put-it-all-together/) by Herberto Graça. It keeps the ideas that help a small project: separate what the app does from the tools it uses, make dependencies point toward the rules, and group code by feature. It leaves out what only pays off in large systems.

## How to explain it

Think of a restaurant.

| Place | In the restaurant | In the app | Folder |
|---|---|---|---|
| **Screens** | The dining room | What people see and click | `app/`, or the folder the framework uses |
| **Features** | The kitchen and its recipes | What the app does, and its rules | `features/`, one folder per feature |
| **Services** | The storeroom and the suppliers | Database, payments, email, AI | `services/`, one file per tool |

**The rule: changing supplier must not change the recipe.** Files in `features/` never import a tool or anything from `services/`. The day they leave one email provider for another, one file changes and the rest of the app does not notice.

Always explain it with the person's own project: "your rule that orders close the day before goes in the kitchen".

## Choose the size

**Small: screens, and services if needed.** A landing page, a portfolio, a contact form, a prototype to show around. There are no business rules yet, so do not create `features/`. Say why: "there is nothing to cook yet".

**App: all three.** Choose it as soon as one of these is true: people have accounts, information is saved, money moves, or the person states a rule ("only members can...", "no more than three per...").

If in doubt, start small. Moving up later means creating one folder.

## Folders

Next.js, with the `src` folder option:

```
src/
├── app/                   screens
│   └── api/orders/route.ts
├── features/
│   └── orders/
│       ├── place-order.ts        the rules
│       └── place-order.test.ts   checks the rules
└── services/
    ├── database.ts
    └── email.ts
```

With another framework, or on a platform such as Lovable or Bolt, keep the folders it creates for pages and components, and add `features/` and `services/` next to them. Never move or rename the platform's own folders: it may stop recognising the project.

A file that uses a secret key must run on the server, never in code the browser downloads. On those platforms, that means a server function.

## The code

A feature says what it needs, in its own words, and receives it:

```ts
// src/features/orders/place-order.ts
export type Order = { customerEmail: string; items: string[]; pickupDay: string };

export type OrderTools = {
  saveOrder(order: Order): Promise<void>;
  sendConfirmation(order: Order): Promise<void>;
};

export type Result = { ok: true } | { ok: false; reason: string };

export async function placeOrder(order: Order, today: string, tools: OrderTools): Promise<Result> {
  if (order.items.length === 0) return { ok: false, reason: "Choose at least one item." };
  if (order.pickupDay <= today) return { ok: false, reason: "Choose tomorrow or later." };

  await tools.saveOrder(order);
  await tools.sendConfirmation(order);
  return { ok: true };
}
```

The screen side connects the two:

```ts
// src/app/api/orders/route.ts
import { placeOrder } from "../../../features/orders/place-order";
import { saveOrder } from "../../../services/database";
import { sendConfirmation } from "../../../services/email";

const result = await placeOrder(order, today, { saveOrder, sendConfirmation });
```

Before that call, check that what the browser sent has the right shape. Read prices and permissions on the server, never from the browser.

Because the tools are handed over, the rules can be tested without a database or a real email. Write one test per rule the person states: it is the proof that a later change did not break it.

Two features should not import each other. When one needs another, connect them in the screen side.

In the vocabulary of hexagonal architecture, `OrderTools` is the port and the files in `services/` are the adapters. Use those words with a developer, not with the person.

## Check the rule

When there is a terminal, run this after each feature. It should print nothing:

```bash
grep -rnE "(from|import|require)[ (]*['\"][^'\"]*services/" src/features
```

Also look for a tool's own package imported in `src/features`, such as a payment or database library. If you find one, move that call to `services/`.

## What not to add

No command bus, event bus, repository classes, dependency injection container or empty folders "for later". Each one adds files that a beginner has to walk past. Herberto Graça presents his model as a guide to adapt to the project, not as a form to fill in.

Go further only when there is a real reason: several developers on the project, features that keep reacting to each other, or a part that must run on its own. Then read the article with them, and add one idea at a time.
