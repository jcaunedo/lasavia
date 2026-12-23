# UCL template

Starting point for a project's UCL (Unified Component Library): a React component library that lives in its own repo, ships design tokens as CSS, and is reviewed in Storybook before any app uses it.

## Start a new project

1. Copy this repo to a new one named for the project (e.g. `acme-ucl`), then give the new project its own copy of the Claude Code files. `.claude/` is gitignored and synced between machines by claude-sync (`~/.claude/README.md`), so it doesn't come with the copy:

   ```bash
   git clone https://github.com/jcaunedo/master-ucl.git ~/development/acme-ucl
   cd ~/development/acme-ucl && git remote set-url origin <the new repo's URL>
   mkdir -p .claude/commands && cp -RH ~/development/master-ucl/.claude/skills .claude/
   ln -s ~/.claude/commands/*.md .claude/commands/
   mkdir -p ~/.claude/sync/projects/development/acme-ucl && ln -s ~/.claude/templates/ucl/AGENTS.md ~/.claude/sync/projects/development/acme-ucl/
   claude-sync adopt ~/development/acme-ucl agents commands skills root:AGENTS.md
   ```

   `AGENTS.md` comes with the clone and is committed: it's the entry point for any coding agent, and every UCL repo shares the same copy. The `ln` line and `root:AGENTS.md` keep it equal to that shared copy: when it changes, `claude-sync link` updates the file here, and you review and commit it.

   `cp -RH` copies the template's own skills as real files, not as a link to the template's folder: setup renames and edits skills in the new project (e.g. `project-copywriter`), which must not change the template's. Personal skills that the template links from `~/.claude/skills/` (e.g. `prd-to-slack`, `ucl-generate-prd`, `ucl-agent-readiness`) stay links, so the new repo shows them without a copy that could drift. Don't use `cp -RL`: it turns those links into copies. Commands work like the personal skills: `ln -s` links your personal commands in `~/.claude/commands/` (e.g. `/switch-mcp-figma`), so the repo shows them without a copy that could drift. `adopt` moves both into claude-sync, so the project has the same skills and commands on every machine.
2. Open it in Claude Code and ask for anything. CLAUDE.md tells Claude to run `ucl-setup` first, or run `/ucl-setup` yourself.
3. Setup asks for the **stack** first (base component library, icons, forms), then the project details (name, Figma file, brand, and whether work or requirements are also tracked in an outside system such as Jira). Only the name is required. Package (`@jcaunedo/ucl`), registry (GitHub Packages), repo URL and control sizes have preset defaults it shows for you to confirm. Apps are asked at the first layout. It updates `package.json`, the build config, the docs and CLAUDE.md/DESIGN.md to match.
4. Review the changes and commit.
5. Define the product with `/project-discovery`, which builds the project brief (`BRIEF.md`) in conversation. It doesn't depend on setup, so it can come first. See [Project discovery](#project-discovery-briefmd).

The template defaults to shadcn/ui on Radix, `lucide-react` icons and react-hook-form + zod.

## How UCL works

The component library lives in its own repo, separate from the apps that use it. It holds the shared UI components plus one CSS file with the design tokens (colors, type, spacing).

| Piece             | What it does                                                                                       | In this repo                                    | Common alternatives                                   |
| ----------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------------- | ----------------------------------------------------- |
| Bundler           | Compiles the library into a package with three parts: the compiled JS, type definitions and the stylesheet | tsup → `dist/index.js`, `dist/index.d.ts`, `dist/styles.css` | Vite, Rollup                                          |
| Component workbench | Builds and reviews components in isolation. Each component has stories for its states, so design and engineering review the same thing before any app touches it | Storybook 10, hosted on Netlify                 | Ladle                                                 |
| Package registry  | Stores the built package. Each app installs it like any other dependency                           | GitHub Packages                                 | Private npm org, Artifactory, self-hosted Verdaccio   |
| CI pipeline       | Publishes a new package when the version changes                                                   | GitHub Actions (`.github/workflows/publish.yml`) | GitLab CI, CircleCI                                   |

An app only needs a small registry config pointing the package scope at the registry, plus a read-only access token (see [Using UCL in an App](#using-ucl-in-an-app)).

## Tech stack

- React 19, TypeScript (strict)
- Tailwind CSS 4, tokens in `src/styles/theme.css`
- Base components: shadcn/ui on Radix (default)
- Motion for React (`motion/react`)
- Storybook 10 with MDX docs
- tsup (ESM bundle + types + CSS)

## Using UCL in an App

ℹ️ The snippets use the placeholder package `@your-org/ucl`. `ucl-setup` replaces it with the project's package and scope.

### 1. Point the app at GitHub Packages

UCL is published to GitHub Packages, not the public npm registry. Add an `.npmrc` at the app's root so npm fetches the `@your-org` scope from there:

```ini
@your-org:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NPM_TOKEN}
```

`NPM_TOKEN` is a GitHub personal access token (classic) with the `read:packages` scope. GitHub Packages asks for a token even to install public packages.

- **Locally:** create the token at GitHub → Settings → Developer settings → Personal access tokens, and export it in your shell (`export NPM_TOKEN=…`). Never commit it: the `.npmrc` only names the variable.
- **In the app's CI and hosting:** add the same token as a secret named `NPM_TOKEN`.

### 2. Install

```bash
npm install @your-org/ucl
```

`react` and `react-dom` 19 are peer dependencies: the app provides them, so it doesn't get two copies of React. Form components also need `react-hook-form`, `zod` and `@hookform/resolvers`, which are optional peer dependencies.

### 3. Import the styles

In the app's global CSS:

```css
@import "tailwindcss";
@import "@your-org/ucl/styles";
@source "../node_modules/@your-org/ucl/dist";
```

`@source` makes Tailwind scan UCL's compiled JS for class names. **Without it, component styles go missing without any error.** Adjust the path so it's relative to the stylesheet.

### 4. Load the fonts

UCL declares the font tokens (`--font-sans`, `--font-mono` in `theme.css`) but doesn't load the webfonts. Each app loads the fonts those tokens name, for example with `next/font/google` or a Google Fonts `<link>`. Without them, text falls back to the system font.

### 5. Use components

```tsx
import { Button } from "@your-org/ucl";

export function Example() {
	return <Button>Continue</Button>;
}
```

Add the `dark` class to a parent element (usually `<html>`) to switch every token to its dark value.

ℹ️ The build marks the bundle `"use client"` (`scripts/add-use-client.mjs`), so apps with server-side rendering, like Next.js Server Components, can import UCL directly. Client-only apps ignore it.

## Development workflow

1. **Build or update the component in Storybook**, with stories for every state (default, hover, disabled, error, loading, empty, etc.).
2. **Export it from `src/index.ts`**, the library's public entry file, so apps can import it.
3. **Get it reviewed:** design review in Storybook, code review in the PR. Then merge it to `main`.
4. **Bump the version** with one of the [release scripts](#releasing) and push the commit and tag. CI publishes the new version.
5. **In each app**, update the UCL dependency to the new version, check the screens that use it, and ship the app through its normal deploy process.

Production only changes when an app picks up the new version and deploys. Publishing a UCL version never changes a live site by itself.

**Try unpublished changes in an app:** link the library locally first, with `npm link`, [yalc](https://github.com/wclr/yalc), or a local file path dependency (`"@your-org/ucl": "file:../ucl"`).

## Releasing

### Publishing is automated but opt-in

`.github/workflows/publish.yml` watches `main` and publishes a new package **only when the version in `package.json` changes**. Merging normal work releases nothing. A release happens only when someone deliberately bumps the version, which keeps the registry clean and every release intentional.

The workflow also never publishes while `package.json` has `"private": true` (the unconfigured template; `ucl-setup` removes it) or on a first commit with no previous version to compare, so the first release always comes from `npm run release:*`.

### Helper scripts

These scripts in `package.json` make a release one command:

| Script                                                  | What it does                                                                 |
| ------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `"preversion": "npm run lint"`                          | Runs the type check first and blocks the release if it fails                 |
| `"postversion": "npm run build"`                        | Rebuilds the package after the bump                                          |
| `"release:patch": "npm version patch"`                  | Bumps the version, creates the commit and tags the release (e.g. `v1.4.3`)   |
| `"release:minor": "npm version minor"`                  | Same, for a minor bump                                                       |
| `"release:major": "npm version major"`                  | Same, for a major bump                                                       |

The release flow:

1. Commit your work. The working tree must be clean.
2. Run `npm run release:patch` (or `release:minor` / `release:major`).
3. Run `git push && git push --tags`. CI takes it from there.

ℹ️ Other package managers have equivalent version commands (`yarn version`, `pnpm version`).

### Which version to bump (semantic versioning)

- **Patch** (1.4.2 → 1.4.3): bug fixes and visual tweaks that don't change how the component is used, like fixing padding, a color or an accessibility issue.
- **Minor** (1.4.2 → 1.5.0): new things that don't break existing usage: a new component, a new optional prop, a new variant or a new design token.
- **Major** (1.4.2 → 2.0.0): anything that could break an app: removing or renaming a component, prop or token, changing a default behavior, or requiring a newer framework version.

⚠️ **Below 1.0.0:** package managers treat a minor bump (0.7 → 0.8) as breaking, so apps won't pick it up automatically. That's fine early on, but worth knowing.

## Why it's set up this way

- **Design tokens ship as a CSS file in the package** (`@your-org/ucl/styles`), so apps never copy colors by hand.
- **Apps using Tailwind must scan UCL's built files** for class names (the `@source` line in [Import the styles](#3-import-the-styles)), or styles silently go missing.
- **The bundle is marked as client-side code** in a post-build step, so apps with server-side rendering (e.g. Next.js Server Components) import it cleanly.
- **Peer dependencies stay peers.** React (and the forms libraries) are peer dependencies, not bundled, so apps don't end up with two copies.

## Project discovery (BRIEF.md)

[`BRIEF.md`](BRIEF.md) is the project brief: why the product exists, how things work today, who it serves and in what context, what it has to accomplish and how success is measured, its priorities and non-negotiables, the experience it aims for (principles and key scenarios), the conceptual structure it starts from (apps or portals, functional modules, user types, roles and permissions, core workflows), integrations, scope, rollout and how the project is delivered. It's the project's initial input, so specs, design and code start from the same understanding instead of each guessing it.

**When:** at the start of a project, before the first PRDs. The template's copy is empty, with the discovery status "Not started".

**Start it:**

```text
/project-discovery
```

You don't need to prepare a brief. The skill asks you to describe the project in your own words, then asks one focused question at a time, starting with what unblocks the most. You can also hand it what you have (an idea, a client's brief, meeting notes, documents, an existing product) and it fills what they answer before asking about the rest. Skip or defer any question: it's kept as an open question. Plain requests work too: "define the roles and permissions", "show discovery progress", "review the scope", "validate the brief".

**What it does:** besides collecting answers, it connects them (who uses which module, which role approves what), points out gaps and inconsistencies, and drafts proposals for you to confirm, change or drop: module inventories, role × permission matrices, MVP scope. Everything in the brief shows how firm it is: plain text is confirmed, `*Proposed*` awaits approval, ⚠️ **Assumption:** was inferred, 🙋 is an open question.

**Resume it:** run `/project-discovery` again, or ask to continue discovery, in any session. The skill writes the brief after every meaningful exchange and resumes from it, not from the conversation's memory.

**How it evolves:** during discovery, the status moves from Not started → In discovery → Needs clarification → Ready for review → Validated. The skill tracks whose input was requested; the brief is ready for review once every one of them has contributed and no blocking question is left. Only an explicit approval validates it.

Then the brief is the project's baseline, not a living document. It stays unchanged as the project moves on: progress, functional refinements, design decisions and implementation changes go in the PRDs, DESIGN.md and the other docs, and the PRDs win where they differ. It changes only to correct something wrong, to add critical foundational information that was missing, or for a fundamental change of direction, and only with your explicit approval.

**How it relates to the other docs:**

- **BRIEF.md:** the project's intent, users and their context, the experience it aims for, and the structure, scope, requirements and delivery it starts from.
- **PRDs (`prds/`):** what the product does, screen by screen, flow by flow and rule by rule: interactions, states, exceptions, acceptance criteria. They start from the brief, link to it for context, don't repeat it, and own whatever goes past it.
- **DESIGN.md:** design system rules and the reasons behind fragile design decisions.
- **ARCHITECTURE.md:** how each app's layouts are wired.
- **CONVENTIONS.md:** branches, commits, IDs and writing rules.
- **CLAUDE.md:** how Claude works in the repo, including when to read the brief and when to suggest discovery. Routine work (components, layouts, fixes) never triggers discovery.

## Product specs (PRDs)

The [`prds/`](prds/) folder holds the product's specs (PRDs): one per screen, flow or component. CLAUDE.md and DESIGN.md say how the library is built. A PRD says what the product should do, for whom, and why: its states and rules, its copy, the decisions made (marked ✅) and what's still open (marked ⚠️ or 🙋). When a layout and its PRD disagree, the PRD says what was intended: fix the code, or update the PRD if the decision changed.

### Keeping PRDs current

When you work on a component or layout with Claude Code, the design decisions you make are added to the related PRD automatically. You don't have to ask. The rule lives in [CLAUDE.md → Keeping PRDs Current](CLAUDE.md), and the `ucl-generate-component` and `ucl-generate-layout` skills check it before they finish.

**What triggers an update:** a change that settles or changes a product decision, meaning what the user sees or can do: a state, a rule (validation, statuses, limits), copy, the steps of a flow, or what's shown or hidden and when.

**What doesn't:** visual or implementation fixes (spacing, tokens, a Figma value, a bug, a refactor) that don't change what the user sees or can do. Those go to DESIGN.md when they could easily be undone, and nowhere otherwise.

**What Claude Code does:**

1. **Finds the PRD that covers the work.** It searches `prds/` for the file's path, the component's name or the screen it belongs to. A component is often covered by the PRD of the screen that uses it. There's no rule that every component gets its own PRD.
2. **Updates it in the same change:** rewrites the rule where it's described, adds a ✅ note tagged just `✅ **Resolved:**` (no date, no who decided, no ID; see [CONVENTIONS.md → PRD writing](CONVENTIONS.md)), strikes through any earlier decision it replaces, closes or rewords any ⚠️ note or open question the decision answers, and rewrites the header's update lines.
3. **Asks when no PRD covers the work:** create a dedicated PRD, or add a section to an existing one. It never creates a PRD on its own.
4. **Names the PRD it updated** in its reply, so you can review the change.

ℹ️ When you edit code without Claude Code, follow the same steps by hand.

## Requirements traceability

Requirements traceability means being able to follow a requirement both ways: back to the objective behind it, and forward to the code that builds it and the checks that test it. Here it rests on one thing, a short, permanent ID on each objective, requirement, acceptance criterion and open decision.

**Why it's worth it:** "the session rule" can mean three things; `SIGN-004` means one. People and AI agents can name a requirement exactly, find it with one search, and see what else depends on it before changing it.

**The IDs:**

- `OBJ-001`: a product objective, in BRIEF.md
- `SIGN-001`: a requirement. Each PRD has its own prefix, here a sign-in PRD's
- `SIGN-AC-01`: an acceptance criterion
- `SIGN-UC-01`: a use case
- `SIGN-OD-01`: an open decision

A project whose work or requirements also live in Jira, Azure DevOps or another system can cite those IDs as they are. That system stays the authority for them, and nothing syncs. It can be added at setup or later, and the project's own IDs don't change.

**How they connect what's already here:** the brief defines the objectives. PRDs cite them, and define the requirements and their criteria. Commits and pull requests cite the requirements they build, and a story or test can name the criterion it checks. There's no matrix or database to maintain: the links are worked out from these files when someone asks.

**How to use it:** you don't number anything by hand. `/project-discovery` and `ucl-generate-prd` assign the IDs and keep them. Then ask in plain words:

- "Trace SIGN-004": where it's defined, why it exists, what builds it and what checks it
- "What would changing SIGN-004 affect?": the criteria, PRDs, code and stories the change would make wrong
- "Which sign-in requirements aren't verified?": what's missing, conflicting or untested

`/ucl-handoff-readiness` runs the same trace for a whole app before developers take over.

**Traceability isn't verification.** A trace finds the code and the test for a requirement. It doesn't show that the product behaves as it should: only running it against its acceptance criteria does. So a trace reports separately what's specified, what's implemented, what has a check, and what was actually verified. Anything not run is unverified.

**When a project needs more:** regulated work, several teams or formal sign-off may call for a `trace/` folder that records these relationships and their evidence explicitly. A project can add one later without changing its IDs. The template leaves it out because a matrix has to be kept current by hand, and most projects get the same answers from a search.

The rules are in [CONVENTIONS.md](CONVENTIONS.md) → "IDs".

## Commands

| Command                   | Description                                            |
| ------------------------- | ------------------------------------------------------ |
| `npm run storybook`       | Launch Storybook at http://localhost:6150              |
| `npm run build`           | Build the library to `dist/`                           |
| `npm run dev`             | Build in watch mode                                    |
| `npm run lint`            | Type-check with TypeScript                             |
| `npm run build-storybook` | Build the static Storybook site                        |
| `npm run release:patch`   | Bump the version, tag and build (also `minor`/`major`) |

## Project structure

```text
.claude/                    # Gitignored; synced by claude-sync (links)
  skills/                   # ucl-setup, project-discovery, ucl-ds-sync,
                            # ucl-generate-component, ucl-generate-layout,
                            # ucl-agent-readiness, project-copywriter, …
.github/workflows/
  publish.yml               # Publishes when the package.json version changes
scripts/
  add-use-client.mjs        # Marks the bundle "use client" after the build
src/
  index.ts                  # Public API exports
  lib/                      # cn(), breakpoints, motion system, hooks
  styles/
    theme.css               # Design tokens shipped to consumers
    globals.css             # Storybook styles
  docs/                     # Storybook MDX pages (Introduction, Foundations)
  components/
    <category>/             # buttons, forms, cards, feedback, overlays…
      <component-name>/
        <component-name>.tsx
        <component-name>.stories.tsx
        index.ts            # Re-exports the component, variants and types
AGENTS.md                   # Entry point for any coding agent (same in every UCL repo)
BRIEF.md                    # The project brief, built by /project-discovery
CLAUDE.md                   # How things are built here (stack, conventions)
ARCHITECTURE.md             # How each app's layouts are wired
CONVENTIONS.md              # Branches, commits, IDs, PRD writing rules
DESIGN.md                   # Design contracts and brand rules
MOTION.md                   # Motion system rules
SIZE-SCALE.md               # The control height scale
netlify.toml                # Hosts the Storybook site on Netlify
```

The rules for building components, tokens and releases are in [CLAUDE.md](CLAUDE.md) and [DESIGN.md](DESIGN.md), and the motion rules are in [MOTION.md](MOTION.md). How each app's layouts are wired (the shell, pages and flows, and which files are sample data to replace) is in [ARCHITECTURE.md](ARCHITECTURE.md). Control heights are in [SIZE-SCALE.md](SIZE-SCALE.md), and branch, commit and PRD writing rules in [CONVENTIONS.md](CONVENTIONS.md). The skills read CLAUDE.md and DESIGN.md before they start, plus MOTION.md when the work involves animation. Any coding agent (Claude Code, Codex, Cursor, Copilot…) starts from [AGENTS.md](AGENTS.md), which maps these files and routes each task to them; CLAUDE.md imports it, so Claude Code reads both.
