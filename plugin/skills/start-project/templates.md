# Templates

Fill these in with the real project. Remove every line that does not apply. Write `PROJECT.md` in the person's language.

## PROJECT.md

For the person. It is the page they open when they come back after two weeks, or send to a developer. One screen, no more.

```markdown
# [Project name]

[One sentence: who it is for and what it lets them do.]

## Where things are
| Part of the app | What it does | Folder |
|---|---|---|

## Works today
- [Something a person can do, checked on DATE]

## Choices made
- [Choice]: [why, in one sentence]

## My accounts
- [Service]: [what it is used for, free or paid, whose account it is]

## Before going live
- [ ] [What is missing]

## Words
- **[word]**: [ten words]
```

Never write a password, key or token in it: this page gets shared. Write where the key is kept instead.

## AGENTS.md

For the AI. Many coding tools read this file at the start of every conversation. Keep it short: a long one is ignored.

```markdown
# Rules for this project

The owner does not write code. Explain each step in plain words and say how to check it.

## Structure
- `src/app/`: screens, what people see
- `src/features/`: what the app does and its rules, one folder per feature
- `src/services/`: outside tools (database, payments, email), one file per tool
- Files in `features/` never import a tool or anything from `services/`. They receive what they need as an argument.
- No `features/` folder until there is a rule to put in it.

## Before saying a change is done
- Run the tests: `[command]`
- Run the structure check: `grep -rnE "(from|import|require)[ (]*['\"][^'\"]*services/" src/features` prints nothing
- Update `PROJECT.md`

## Ask for a clear yes before
- deleting information, going live, spending money, or sending messages to real people
```

For Claude Code, also create a `CLAUDE.md` whose only line is `@AGENTS.md`. It makes Claude Code read the same file, so there is only one to keep up to date.
