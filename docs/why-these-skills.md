# Why these ten skills

Each skill answers a problem found in studies of people who build with AI. The evidence is not equally strong everywhere, so the last column says how solid it is.

| Skill | The problem | What the studies show | Evidence |
|---|---|---|---|
| `clear-request` | People leave out details without knowing it | Leaving out key details was the dominant error in 1,286 failed first prompts by programming students [1]. Non-developers report giving less context than others [2] | Good |
| `plain-steps` | People do not know what the AI did | Non-developers report more confusion when it is time to check the result [2]. All groups ask for clearer explanations [2] | Good |
| `unstuck` | One fix breaks something else | Non-developers ask again instead of debugging more often than professionals do [2]. AI tools repeat approaches that already failed [3] | Good |
| `ready-to-launch` | The app looks finished but is not safe | 91% of the deployed apps that were audited had at least one vulnerability, first of all in who can access what [4] | Good |
| `save-point` | No way back | Changes spread over many files and go unsaved [3]. One non-programmer went back 28 times in 104 days [5] | Medium |
| `start-project` | The project grows without a plan | Long chats lose early decisions, so people advise planning the structure first [3] | Medium |
| `project-tour` | People lose track of their own app | People advise keeping a clear picture of the project [3] | Medium |
| `tidy-up` | Changes get harder and harder | For AI tools, the extra cost of later changes comes from tests that were already failing, not from the code itself [6] | Medium |
| `check-it-works` | It looks like it works, but nothing arrives | 29% of people who built work tools without a programming background report incorrect or unusable results [7]. No study found here says how often a form loses requests in silence | Light |
| `speed-up` | The app is slow | People describe generated code that works but is heavy and slow [3] | Light |

## What this does not prove

- None of these studies tested these skills.
- In [2], once people's experience is taken into account, being a non-developer no longer explains the difference in checking. Practice does.
- [7] asked US workers who had already built a tool that works. People who gave up are not in it.
- The students in [1] solved small exercises. They were not building a product.
- [5] follows a single project.
- No study here shows that one architecture is better than another for beginners. The three-folder structure in `start-project` is a choice. It is a small version of [Explicit Architecture](https://herbertograca.com/2017/11/16/explicit-architecture-01-ddd-hexagonal-onion-clean-cqrs-how-i-put-it-all-together/) by Herberto Graça.

## Sources

1. [Understanding Student Perceptions, Mistakes, and Debugging](https://arxiv.org/abs/2607.05034), 2026
2. [From Prompting to Verification: How Experience Shapes Vibe Coding Practices](https://arxiv.org/abs/2605.24521), 2026
3. [Good Vibrations? A Qualitative Study of Co-Creation, Communication, Flow, and Trust in Vibe Coding](https://arxiv.org/abs/2509.12491), 2026
4. [Understanding the (In)Security of Vibe-Coded Applications](https://arxiv.org/abs/2606.23130), 2026
5. [Vibe Coding in Production: A 104-Day Repository Study](https://www.preprints.org/manuscript/202610.1871), 2026
6. [Do Modifications Made by Coding Agents Make Subsequent Software Maintenance Harder?](https://arxiv.org/abs/2610.14768), 2026
7. [34% of people shipping software using AI tools have no formal programming background](https://zapier.com/blog/building-business-software/), Zapier, 2026
