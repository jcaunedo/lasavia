<!--
Created: Nov 9, 2026
Created by: Julio Caunedo
Last updated: Dec 15, 2026
Latest update: "IDs" now defines the project's requirement IDs: what gets one, the list of prefixes, how IDs are kept, how to trace one, and how an outside system's IDs are cited, whether it's there at setup or added later. "Creation header" describes the three update lines, and "Descriptions" says how to judge its trial conventions. Why: people and coding agents can find a requirement, what depends on it and what proves it, with no extra files to maintain, and a convention stays only if it helps an agent use the package.
Recent updates: On Dec 8, the PRD profile ("PRD writing" → "This project") was added; it starts from BRIEF.md and lets a PRD that defines more win. Before that, "Descriptions" set how component descriptions and token comments are written, on trial until the first agent-readiness run.
Scope: how this repo's work is branched, committed, versioned, tagged and traced, how component descriptions and token comments are written, and how docs under `prds/` are written.
Purpose: keep the team's workflow and writing rules in the repo, so they're the same on every machine and for every person or assistant.
-->

# Conventions

How we branch, commit, version and trace work in this repo, and how component descriptions, token comments and PRDs are written. These rules add to the build rules in [CLAUDE.md](CLAUDE.md); where the two overlap, CLAUDE.md wins.

## Branches

One branch per unit of work, named by type:

| Prefix    | For                                                                  |
| --------- | -------------------------------------------------------------------- |
| `feat/`   | A new component, layout, token or capability                         |
| `fix/`    | A bug or a visual correction                                         |
| `chore/`  | Tooling, hygiene, config, repo housekeeping                          |
| `design/` | A design-system change driven by Figma (tokens, component visuals)   |
| `docs/`   | Documentation, PRDs, conventions                                     |

## Commits

Format: `type(scope): summary [ID…]`

- `type` is one of the branch prefixes above (`feat`, `fix`, `chore`, `design`, `docs`), plus `ci` for CI config.
- `scope` is the area touched: a component (`button`), a layout or flow, `theme`, `motion`, `prds`, `repo`…
- `[ID…]` cites the requirement or ticket IDs the change serves, each in its own brackets (see "IDs"). Leave it out when the work has none.

Examples:

- `feat(button): add the xs size` — `src/components/buttons/button/button.tsx`
- `fix(theme): darken muted-foreground for contrast` — `src/styles/theme.css`
- `docs(prds): add the sign-in PRD` — `prds/sign-in.md`
- `feat(sign-in): end the session after 8 hours [SIGN-004]` — a layout that builds a requirement

## IDs

Stable IDs let people and coding agents name an objective, a requirement or a decision, find it with one search, and follow it through the PRDs, commits, stories and tests. These rules live here only: CLAUDE.md, the README and the skills point to this section.

### What gets an ID

| Item | ID | Example | Defined in |
| --- | --- | --- | --- |
| Product objective | `OBJ-` | `OBJ-001` | BRIEF.md → "Objectives and success criteria" |
| Requirement, functional or not | The PRD's prefix | `SIGN-001` | Its PRD |
| Acceptance criterion | The prefix + `AC-` | `SIGN-AC-01` | Its PRD |
| Use case, when the PRD lists them | The prefix + `UC-` | `SIGN-UC-01` | Its PRD |
| Open decision | The prefix + `OD-` | `SIGN-OD-01` | Its PRD |

- **Give one to** a statement someone could build, test or question on its own. Not to every paragraph, UI element, design detail or implementation note.
- **No other types** without a need these don't cover.

In a PRD, the ID opens the item, in bold, in a list or in a table's first cell. When a requirement fills a section, its ID opens the section's heading instead:

```markdown
**Traces to:** OBJ-001, ACME-123 (Jira)

- **SIGN-004** The session ends after 8 hours.
- **SIGN-AC-03** (SIGN-004) After 8 hours, the next click opens Sign in.
- **SIGN-OD-01** 🙋 Does "Remember me" extend the session?
- **SIGN-002** **Retired:** merged into SIGN-004.

## SIGN-005 — Forgotten password
```

- **An ID on a heading** stands for the whole section, so it isn't repeated on a line inside it. Links to the section carry it (`sign-in.md#sign-005--forgotten-password`), so update them when the ID is added, or the section is renamed or retired.
- **An acceptance criterion names its requirement** in parentheses when it isn't obvious which one it checks.
- **`Traces to`** is an optional line in the PRD's details block: the objectives and outside requirements the PRD serves. When only one requirement serves it, cite it there instead: `(OBJ-001)`. Leave it out when no relationship is known; never guess one. Security, accessibility, infrastructure and regulatory requirements often come from another source: name that source.
- **References go one way:** PRDs cite the brief's objectives, and the brief never lists PRDs. Citing an objective doesn't confirm it: its status is the one the brief gives.

### Prefixes

This is the only list of the project's prefixes.

⚠️ **Set at setup:** whether the project also tracks work or requirements in an outside system (Jira, Azure DevOps, a requirements spec…). `ucl-setup` asks and, if it does, adds that system's prefixes to the reserved line below. With none, or no answer yet, the project's own IDs are enough, and a system can be added later ("IDs from other systems").

**Reserved, never minted by a PRD:**

`OBJ-` (objectives, BRIEF.md)

**PRD prefixes,** one per PRD. Row format: `` | `SIGN-` | Sign-in (`prds/sign-in.md`) | Dec 15, 2026 | ``

| Prefix | PRD | Created |
| --- | --- | --- |

ℹ️ `ucl-generate-prd`'s check script reads this section: keep the reserved prefixes on one line, right below their heading, and each PRD's row as shown. Once a PRD has its row, it reports an ID defined twice, one under another PRD's prefix, and one whose line is gone since the last commit. Citing an ID elsewhere doesn't count as keeping it; a "was SIGN-007" note does.

### Creating and keeping IDs

1. **A new PRD reserves its prefix first,** with its row above, in the same change: two to four capital letters that suggest the PRD's name, in neither list.
2. **A new item takes the next unused number** in its own sequence, counting retired ones: three digits for objectives and requirements, two for the rest. Gaps are fine.
3. **An ID is never renumbered or reused.** Rewording, refining or renaming an item keeps its ID. Renaming a PRD keeps its prefix: update its row.
4. **An ID never changes meaning.** A new value, limit or wording for the same rule keeps the ID: a session of 12 hours instead of 8 is still SIGN-004, and its criteria are updated with it. A different rule gets its own ID, and the old one is retired: a session that ends when the browser closes isn't SIGN-004 any more. A retired requirement's criteria are retired too, or name the new ID when they still hold.
5. **A retired item keeps its line:** its text is replaced, not struck, by `**Retired:**` and the reason, naming what replaced it. A retired section is replaced, heading included, by one such line (`- **SIGN-005** **Retired:** …`). Never delete the line, and never strike through an ID: cleaning up struck text would remove it.
6. **An item that moves** within its PRD keeps its ID. One that moves to another PRD takes an ID there, since the prefix says where to look, and notes the old one ("was SIGN-007"); the old line is retired, naming the new ID.
7. **Cite, don't copy:** elsewhere, use the ID with a link to its PRD, `([sign-in.md](sign-in.md), SIGN-004)`, never the requirement's text.
8. **A resolved open decision keeps its line and ID:** strike the question through, write the answer after `✅ **Resolved:**`, and name the requirement it became, if any. A question that no longer applies is resolved the same way, saying why.

### IDs from other systems

Optional, for projects whose work or requirements also live in Jira, Azure DevOps or another system. One can be added at any time, and no existing ID changes because of it.

- **Cite the ID exactly as that system writes it,** as a reference, and name the system the first time in each PRD: `ACME-123 (Jira)`.
- **That system stays the authority** for what it owns. Don't restate, renumber or retire its requirements here. A PRD requirement that details one has its own ID and cites the outside one.
- **Reserve its prefixes** on the line above, so no PRD takes them. If a PRD already uses one, the PRD keeps it and the prefix stays off that line: name the system every time the outside ID is cited.
- **References only:** no integration, no sync and no `trace/` folder unless the project explicitly needs one.

### IDs in commits, pull requests and tests

- **Commits** that build or change a requirement cite it (see "Commits"). The pull request's description lists every ID it touches.
- **Stories and tests** name an ID when they check one criterion or requirement in particular.
- **Never required** in every source file, component, story or test.

### Tracing

How to answer "trace SIGN-004" or "what would changing SIGN-004 affect?". It's worked out when asked, from what the repo already holds. Nothing is stored, and nothing changes unless asked.

1. **Find it:** search the repo for the ID. The PRD line or heading that opens with it is the original; the IDs in this file and the README are examples. An outside ID's original is in its own system: say so when you can't open it.
2. **Why it exists:** the objectives and outside requirements it or its PRD cites.
3. **What depends on it:** its acceptance criteria, its open decisions, and the other PRDs that cite it. Follow each citing item to its own criteria, which may depend on the rule without naming its ID.
4. **What builds it:** the PRD's **Source:** files, the commits that cite it (`git log --grep='SIGN-004'`) and any mention in the code. Then read the code: a citation only says where to look.
5. **What checks it:** the stories and tests that cite it, or that exercise its criteria.

Report each of these apart, with its evidence (a PRD line, `file:line`, a story's name, what was run):

- **Requirement specified:** a PRD defines it, and it isn't retired.
- **Implementation located:** the code that does it was found and read. Say when it does only part of it, or **contradicts** it.
- **Validation coverage located:** a story, test or check that exercises it was found. Say when it covers only part: a story that shows a state may not check the criterion.
- **Behavior verified:** it was run against its criteria, on the current code, and it held. Say what ran.
- **Behavior unverified:** everything else. This is the default.

Code, a test, a commit or a story that exists doesn't prove the requirement is met. A relationship found by name or by reading, not by an ID, is **inferred**: say so, and report it as unverified. List what's missing, and what contradicts the PRD.

For a change's impact, trace the ID, then list what the change would make wrong: criteria, other PRDs, code, stories and tests, open decisions.

### Expanded traceability (optional)

A project whose size, organization, regulation or verification process calls for it may add a `trace/` folder: a README and a `traceability.csv` that relate outside requirements, PRD requirements, reference implementations, files and versions, validation evidence, and delivery records kept elsewhere. The project defines its structure, who owns it and how it's kept current, and its rows use the IDs above unchanged. The template doesn't include it.

## Versioning

SemVer, as CLAUDE.md → "Release & Publishing" defines it: patch = fix or visual tweak; minor = new component, prop, variant or token; major = removing or renaming a component, prop or token, or changing a default. Below 1.0.0, a minor bump is treated as breaking by package managers.

A version bump in `package.json` on `main` **publishes** the package. Bump only through the release scripts (`npm run release:patch|minor|major`), never by hand.

## Tags

- `vX.Y.Z`: a published package version (the release scripts create these).

## Descriptions

How a component's description and a token's comment are written. A component's description is the JSDoc above the exported component, and above a prop when the prop needs one. A token's comment sits in `src/styles/theme.css`.

**Why:** both ship with the package (the types file and the stylesheet), so they're what a developer's editor and a coding agent read in the app that installs it. CLAUDE.md, DESIGN.md, the PRDs and Storybook don't travel with the package.

These rules live here only: CLAUDE.md and the skills point to this section. `ucl-generate-component` and `ucl-ds-sync` apply them, and `ucl-agent-readiness` checks the result.

⚠️ **On trial:** these conventions were adopted on Dec 4, 2026, have been checked on one project only, and are kept provisionally. After this project's first `ucl-agent-readiness` run, judge each one by what it adds in practice: whether an agent picks the right components, tokens and keyboard keys, and uses them correctly, from the package alone.

- **Keep** what helps, **refine** what leaves room for doubt, and **remove** what adds complexity without better results.
- **One failure isn't a reason to remove a convention.** Find its root cause first, then confirm it across representative scenarios.
- **How the agent performs is the test,** not the readiness percentage or how complete the descriptions are.
- **A confirmed improvement goes into master-ucl too,** so every UCL project can benefit from it.

**Every component:** the description starts with what the component is for or when to pick it, not what it looks like. A simple component keeps one line. Add a convention below only when its condition is true for the component, and never add a sentence only to raise a readiness score.

| Convention | Applies when | What to write |
| --- | --- | --- |
| Look-alikes name each other | Another exported component could be picked for the same job: the same shape, or one built on the other | A sentence that names the other by its export name and says what decides between them ("Use Badge instead when the count comes with a label"). Both components get their side in the same change. One built on another says when to use the generic one; the generic one names its ready-made versions, and doesn't list their job among its own uses |
| Keys are listed | The component handles keys, in its own code or through a primitive of the base library (CLAUDE.md → "Stack"). A native element's own keys, such as a `<button>`'s Enter and Space, don't count | A "Keyboard:" paragraph that names each key and what it does. One built on another UCL component names only the keys it adds |
| Rules show how firm they are | The description states a rule about how to use the component | "must", "never", "always" for a requirement: something breaks without it (accessibility, the HTML, the component). "should", "usually" for the expected way. "can", "optional" for an option. A component made of parts says which parts are required |
| Props that don't combine say so | A prop only works with another one, or does nothing beside one | On the prop or in the description, what happens: "Only with `details`", "does nothing on a link". A component with two modes says which props belong to each |
| Tokens say what they're for | Every token in `theme.css` | A comment that says what the token is for: beside it, right above it, or opening its group (a run of tokens with no blank line between them). A label ("Icons"), a color value or a Figma path isn't one. A token no component uses says so |

**Write them from the code:**

- **Keys:** read the component's own handlers and the primitive's installed source in `node_modules`, not the ARIA pattern from memory. Update the paragraph with the behavior, and check it after upgrading the base library.
- **Rule strength:** check what the code does before writing "must". Don't raise a rule for emphasis, and give the reason after a requirement when it isn't obvious.
- **Props that don't combine:** look for a prop read only when another is set, a `compoundVariants` entry, an inline style that beats `className`, and a controlled prop that makes its `default…` twin ignored. When the combination should work, fix the code instead of describing it.
- **Tokens:** a new token gets its comment in the same change, and a comment that says "no component uses it yet" is updated when one does. The mappings in `@theme inline` (`--color-primary: var(--primary)`) and the dark block's overrides need none: the token is described once, where it's declared.

**Keep them:** a resync from Figma or from the base library changes values and structure, never these descriptions and comments. The base library's source has no description, so pasting it over a component drops ours.

## PRD writing

Conventions for every doc under `prds/`. When a change settles a product decision, CLAUDE.md → "Keeping PRDs Current" says which PRD to update and how.

### This project

What a PRD writer needs to know about this project before starting. Keep it current when a PRD or a shared rule is added. What the product is, who uses it and what they're called start in [BRIEF.md](BRIEF.md), not here.

- **What the project is, its products, users and roles, and what to call them:** start from BRIEF.md → "Executive summary", "Users and stakeholders", "Product ecosystem", "Roles and permissions", and use its names; don't repeat them here. Once a PRD defines a product, user type or role more precisely, or differently, that PRD wins, and the brief isn't updated to match. When the brief hasn't started or doesn't cover what a PRD needs, say so and suggest `/project-discovery` (CLAUDE.md → "Project Discovery").
- **PRD folder:** `prds/`, flat. No category folders and no glossary files yet.
- **PRDs that own shared rules:** none yet. Roles and permissions get one once several screens follow them: it starts from the brief's role model and owns it from then on.
- **Copywriting skill:** `project-copywriter`, loaded before writing any UI copy. It reads DESIGN.md → "Brand voice".
- **Building decisions:** nothing is built yet, so PRD work changes PRDs only. Once a layout exists under `src/layouts/<app>/`, a decision about it is built in the same change (CLAUDE.md → "Keeping PRDs Current"), tried in Storybook (`npm run storybook`) and checked with `npm run lint` and `npm run build`.
- **Explorations:** claude.ai artifacts with their source in `explorations/`, indexed in [explorations/index.md](explorations/index.md). Never in `prds/`.
- **Screen sizes:** the breakpoints are in `src/styles/theme.css`. Which devices each app supports: BRIEF.md → "Technical requirements and constraints".
- **Models:** none yet.

### Status labels

Every inline prose note that flags a gap, risk, decision, confirmation or fix gets an emoji **plus a bold word label**, right after the emoji:

- ⚠️ for anything unresolved or needing attention: `**Gap:**`, `**Constraint:**`, `**Risk:**`, `**Decision needed:**`, `**Accessibility:**`, `**Conflict:**`, or a more specific word that fits. Use `**Conflict:**` when new information contradicts a decision a spec already made; `**Gap:**` is for something never resolved.
- 🙋 for an open question: something nobody has answered yet. Each bullet in an "Open questions" list starts with it (right after the ID, when the item has one), and an open question written inline reads `🙋 **Open question:**`. It's a question for someone to answer, where ⚠️ flags a known problem. A table of open questions or decisions keyed by ID needs no emoji.
- ✅ for anything resolved, decided or confirmed. The tag is always `✅ **Resolved:**`, and only that: no date, no who decided, no requirement ID, no other word (`Decision`, `Built`, `Confirmed in Figma`, `Copy fix`…). The note follows the tag; its design rationale, functionality and rules go in that text or in the PRD's sections, never in the tag.
- ℹ️ for purely informative notes, with **no bold label**.

Lists where every line already starts with the same emoji don't need labels.

Each of these tags becomes `✅ **Resolved:**`:

- `✅ **Decision (Nov 9, 2026, user's call):**`
- `✅ **Built in the prototype (Nov 4, 2026):**`
- `✅ **Resolved (Nov 4, 2026, user's call; SIGN-012):**`
- `✅ **Shown only after sign-in (Nov 5, 2026, user's call):**`

**Why:** specs must be scannable for status at a glance. The word names the status, so a reader doesn't rely on the icon alone and doesn't mistake framing text for an open risk. A ✅ tag only has to say that the item is resolved.

### Superseded decisions

When a new decision replaces an earlier one, don't delete the earlier one: strike it through, whether it's a ✅ note (tag and all) or the rule's old text, and write the new decision right after it with `✅ **Resolved:**`. The struck text shows what changed; what follows it is what holds now.

> ~~✅ **Resolved:** the password rules show under the field from the start.~~ ✅ **Resolved:** the password rules show only after a failed attempt.
>
> ~~The session ends after 30 minutes without activity.~~ ✅ **Resolved:** the session ends after 8 hours, whatever the activity.

If that decision is replaced too, strike it as well and add the newest after it, so they read oldest to newest.

When the item has an ID, strike its text, never the ID. A decision that makes it a different requirement retires the ID instead ("IDs" → "Creating and keeping IDs").

**Why:** the PRD keeps track of the decisions that were replaced, next to the rule they changed, so an old decision isn't brought back by mistake.

### Creation header

New docs open with this comment block:

```html
<!--
Created: Oct 15, 2026
Created by: <name>
Last updated: Oct 15, 2026
Latest update: Created.
Scope: one or two lines on which spec doc(s) this file governs.
Purpose: one or two lines on why the file exists.
-->
```

Whenever the content changes, rewrite the three update lines (never append to them):

- **Last updated:** the date only.
- **Latest update:** what changed, and what it improves (when it does), then `Why:` and the rationale or decision behind it (when there is one). A sentence or two.
- **Recent updates:** a short paragraph (two to four sentences) on the most recent earlier updates, for context beyond the latest one. Leave it out until there is an earlier update.

The latest update moves into "Recent updates" when the next one comes, and what's older drops out. Several changes in a day share one "Latest update".

**Why:** the header says at a glance what changed last and why, with a little context. A list that grows with every edit buries that, and repeats what the ✅ notes (decisions) and git (history) already keep.
