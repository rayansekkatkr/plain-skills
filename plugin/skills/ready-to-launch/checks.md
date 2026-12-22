# How to check

Use what fits the project. Every search below gives leads: open the file before you report anything.

## 1. Who can see what

**Try it.** Create two test accounts, A and B. As A, create something. As B, try to open, change and delete it: by its address, and by calling the same request directly. Then try again signed out.

**Read it.** For each request that returns or changes information, look for two separate checks on the server: is this person signed in, and does this thing belong to them? The second one is the one that is usually missing. Hiding a button protects nothing.

**Supabase, or another database the browser talks to directly.** Row Level Security must be on for every table that is exposed. This lists the tables where it is off:

```sql
select tablename from pg_tables where schemaname = 'public' and not rowsecurity;
```

Then read the rules themselves. A rule that says `true` lets everyone in:

```sql
select tablename, policyname, cmd, roles, qual, with_check from pg_policies where schemaname = 'public';
```

**File storage.** Invoices, photos of documents and private pictures should not open from a public link.

## 2. Secret keys

Show file names only, never the values:

```bash
grep -rlE "sk_live_|sk_test_|sk-[A-Za-z0-9_-]{20,}|AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{36}|-----BEGIN [A-Z ]*PRIVATE KEY" . --exclude-dir=node_modules --exclude-dir=.git
```

Was a `.env` file ever saved in the history? This should print nothing:

```bash
git log --all --oneline -- ".env" ".env.local" ".env.production"
```

Names that start with `NEXT_PUBLIC_`, `VITE_` or `PUBLIC_` are sent to every visitor. Only public values belong there. A Supabase `anon` or publishable key is public by design, as long as Row Level Security is right. A `service_role` or secret key is not.

If a real key was exposed, removing it from the code is not enough: it may already have been copied. Create a new one at the service, replace it, then delete the old one.

## 3. What people type

The server checks everything again: required fields, length, format, allowed values. Look for database requests or pages built by gluing text together with what someone typed. Uploads need a size limit and a list of accepted types.

## 4. Money

- The price comes from the server, never from the page.
- A payment is confirmed by the message from the payment service, and its signature is checked. Reaching the "thank you" page proves nothing.
- Paid services called by visitors (AI, SMS, email) need a limit per person, and a spending cap at the provider when it offers one.
- Pay once in test mode, refuse once, and look at what the app does.

## 5. Backups

Find out whether the database plan includes backups, how often, and for how long. Then ask the real question: has one ever been restored? A backup nobody has tried is a hope. Restore it in a separate test project, never over the real one.

## 6. When it breaks

- Send a test request with a name nobody can confuse, like `TEST-4821`, then find it where it must arrive. "Thank you" on the screen proves nothing.
- Turn off the network and submit the main form: does the person keep what they typed?
- Open an address that does not exist.
- Look for error pages that show code, file names or database details.
- Is there any alert if the site goes down, even a free one?

## 7. The basics

- The main action works on a phone.
- Links work, and no "Lorem ipsum" or test text is left.
- Emails arrive, and not in spam.
- If personal data is collected: a page that says what, why, and how to ask for its removal. The exact rules depend on the country, so point them to the official site rather than inventing a legal text.
