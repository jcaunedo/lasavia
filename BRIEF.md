<!--
Created: ⚠️ Set when discovery starts
Created by: ⚠️ Set when discovery starts
Scope: the project's initial input: why the product exists, who it serves and how they work today, what it has to accomplish and how success is proven, the experience it aims for, its first conceptual structure (environments, modules, roles), and the scope, delivery and boundaries it starts within.
Purpose: the project's starting point and reference, for everyone who defines, designs and builds the product, people and AI alike. Product specs (`prds/`) start from it and link to it; they don't repeat it.

A starting point, then a baseline:
- Discovery fills it until every party asked for input (the client, stakeholders, the team) has given their information, knowledge and specs, and it's validated.
- Once validated (or once work on screens and PRDs starts), it's the project's baseline and stays unchanged. Progress, refinements, design and implementation changes go in their own artifacts; the project can evolve beyond the brief, and the PRDs hold what the product becomes, winning where they differ.
- After that it changes only to correct something wrong, to add critical foundational information that was missing, or for an approved fundamental change of direction, and always with explicit approval.
- The update lines in the metadata follow discovery as it's collected, refined and validated; after validation they record only those changes.

How this file works:
- Filled in conversation by the `project-discovery` skill (`/project-discovery`), and editable by hand. Nobody needs to prepare it first.
- Status of what's written: plain text is confirmed by a stakeholder. `*Proposed*` marks a recommendation nobody has approved yet. `⚠️ **Assumption:**` marks something inferred from context. 🙋 marks an open question. A section that doesn't apply keeps its heading and says "Not applicable" and why, in one line. No heading is left empty.
- When several sources contribute, a confirmed item that someone might question names its source in brackets, e.g. "(Owner, kickoff)". Sources are listed in "Supporting materials".
- Names: one name per concept, as defined in "Key terms", used in every section.
- Detail belongs elsewhere: screens, states, exceptions and acceptance criteria go in `prds/`; design rules in DESIGN.md; code wiring in ARCHITECTURE.md.
- Discovery status: Not started → In discovery → Needs clarification → Ready for review → Validated. Ready for review needs every requested party's input. Only an explicit approval sets Validated, which closes discovery and makes the brief the project's baseline.
- The guidance comments under each heading can stay or go once the section is filled.
-->

# Project brief

ℹ️ Discovery hasn't started. Run `/project-discovery` and describe the project in your own words: what you know so far, in any order.

## Project metadata

- **Project:** ⚠️ Not set
- **Project type:** ⚠️ Not set <!-- e.g. a new product, a redesign, an internal tool, a platform extension -->
- **Discovery status:** Not started
- **Stakeholders:** ⚠️ Not set <!-- one line per party whose input is requested: name, role, what they contribute or approve, and whether their input is in (input received / waiting) -->
- **Last updated:** ⚠️ Not set
- **Latest update:** Created.

<!-- Recent updates: a short paragraph on the most recent earlier updates. Add it at the second update. -->

## 1. Executive summary

<!-- Three to five sentences: what the project is, why it exists, who it's for, and the value it's expected to bring. Write it last, from the sections below. -->

## 2. Business context

<!--
The organization and its background; the market and operational context; the business model, where it matters; the strategic opportunity.

- **Alternatives:** what people use instead today, including spreadsheets, phone calls, a competitor or doing nothing; reference products worth learning from.
- **Differentiation:** why someone would choose this product over those alternatives.
-->

## 3. Current state

<!--
How things work today, before the product: the process, who does what, the tools and systems used, the workarounds.

- **Scale:** how many users, locations, records and transactions, and how often; known peaks.
- **Baselines:** today's numbers for what the objectives will improve (errors, time, cost, volume). An unknown baseline is an open question.

A product with no current way of working: say so in one line.
-->

## 4. Problem definition

<!-- The problems to solve, the current pain points, unmet needs and existing limitations, and what happens if nothing changes. Name who has each problem and what it rests on (data, research, a stakeholder's account). -->

## 5. Product vision

<!-- The product's purpose, value proposition and positioning; the future state it creates; the outcomes it's expected to bring. -->

## 6. Objectives and success criteria

<!--
Business objectives and user objectives. For each: the metric, its baseline (Current state), the target when one is known, and how and when it's measured. A metric can be *Proposed*; a target nobody gave is an open question, never invented.

Each objective, confirmed or *Proposed*, gets an ID that PRDs can cite; it never changes or gets reused (CONVENTIONS.md → "IDs"). A proposal is marked *Proposed* in its Objective cell.

| ID | Objective | Metric | Baseline | Target | Measured how and when |
| --- | --- | --- | --- | --- | --- |
| OBJ-001 | | | | | |
-->

## 7. Priorities and non-negotiables

<!--
- **Trade-offs:** what the project optimizes for, and what gives first when time, budget or complexity push back (scope, date, polish, cost).
- **Non-negotiables:** what must never happen in the product (the failures that would break trust or the business), and the legal, ethical or brand lines it won't cross.
-->

## 8. Users and stakeholders

<!--
One subsection per user type: who they are, not what they're allowed to do (that's "Roles and permissions"). One user type may hold several roles, and one role may serve several user types. List them in priority order: the first is who the product is designed for first when needs conflict.

### <User type>
Name each one as PRDs and UI copy will call it: one name per user type, used everywhere.
- **Definition:**
- **Priority:** primary or secondary
- **Responsibilities:**
- **Goals and needs:**
- **Pain points today:** what's hard for them now (Current state)
- **Context of use:** where they use it, on which devices, under which conditions (connectivity, interruptions, hands busy), how often, their digital skill, accessibility and language needs
- **Primary activities:**
- **Capabilities:** what they need to be able to do
- **Adoption:** what would make them switch, and what could stop them
- **Represented by:** who gave input for this user type, and whether they are one (a sponsor speaking for users is noted)
- **Environments:** ("Product ecosystem")
- **Modules:** ("Product modules and functional areas")
- **Relationships:** with other user types

Stakeholders who don't use the product (sponsors, regulators, partners) get one line each: who they are and what they need from it. So do people the product contacts who have no screen of their own (e.g. someone who only gets an email), so they aren't mistaken for users.
-->

## 9. Experience principles

<!--
How the product should feel and behave, at the level design decisions are made from. DESIGN.md turns these into design rules; this section doesn't replace it.

- **Principles:** three to six commitments, each tied to a user need or pain point above (e.g. "Never show availability we aren't sure of, because a wrong booking costs a customer").
- **Design tensions:** where two needs pull against each other and design has to resolve it (e.g. information density and clarity, speed and safety, flexibility and consistency).

Drafted from the users' context and pain points as *Proposed* until confirmed.
-->

## 10. Product ecosystem

<!--
The applications, portals, workspaces or platforms that make up the solution. One environment is a valid answer: say so and move on.

For each: name, purpose, target users, platform and devices (web, mobile, desktop, kiosk…), primary capabilities, modules ("Product modules and functional areas"), and relationships or dependencies with the other environments.
-->

## 11. Product modules and functional areas

<!--
Meaningful functional areas, not pages, screens or navigation items.

| Module | Purpose | Environment | Users | Priority |
| --- | --- | --- | --- | --- |

Each MVP module gets a short subsection, enough to start its PRD without inventing a decision: its main capabilities (three to six), the business rules that govern it, what it depends on (other modules, integrations), and its open questions. Other modules get one when they need it.

- **Shared capabilities:** what several modules rely on: notifications and the channels they use (email, SMS, push, in-app), history and audit trail, search, reporting and exports, help and support. Name each one that applies and who it serves; say which don't apply.
-->

## 12. Roles and permissions

<!--
The operational roles and what each is authorized to do, as distinct from what a user type needs to accomplish ("Users and stakeholders").

Per role: responsibilities, the user types that hold it, the environments and modules it reaches, restrictions, data ownership and visibility, organization or tenant boundaries, approval authority, administrative capabilities.

A role × module matrix when there are several roles. Use only the permissions that apply: view, create, edit, delete, approve, assign, publish, export, manage, configure.

| Module | <Role> | <Role> |
| --- | --- | --- |

- **Access:** how each user type gets in (self sign-up, invitation, single sign-on, guest access), and how customer organizations are structured (one person, or an organization with several people and roles of its own).
-->

## 13. Core workflows

<!--
The end-to-end processes the product has to support, kept conceptual. Per workflow: purpose, participating users and roles, what starts it, the expected outcome, the modules it crosses, and the approvals or handoffs in it.
Detailed steps, states, exceptions and acceptance criteria belong in the PRDs.
-->

## 14. Key scenarios

<!--
Three to six concrete stories that must work end to end: a fictional person of a named user type, their situation, what triggers it, what they do, the outcome. Pick the stories that show the product's value, and the ones most likely to break something: the edge of a business rule, a handoff between roles, something going wrong.

Each scenario is walked through the brief: every step needs a module, a role, a rule and the data it uses. A step that has none is a gap, reported as an open question.

They become the first prototype and demo scripts; the PRDs detail them.
-->

## 15. Business rules

<!--
The policies, conditions, restrictions and dependencies that shape product behavior. Confirmed rules are plain text; rules still to validate are *Proposed* or ⚠️ **Assumption:**.

- **Settings:** for each rule, whether it's fixed or a setting, and who can change it.
- **Variation:** what differs per customer, site, region or plan, if anything.
-->

## 16. Data and core entities

<!--
The main business objects: purpose, who owns them, how they relate, where the data comes from, who can see it, and how much of it there is (Current state). Conceptual only: no schemas or data models.

- **Lifecycle:** the main states of each core entity, including the unhappy ones (cancelled, expired, damaged, disputed), and what's never deleted.
- **Content:** the content the product needs (catalog, help, policies, templates, translations), and who produces and keeps it up to date.
-->

## 17. Integrations and external dependencies

<!--
A required capability isn't a required provider: "payment processing" doesn't make Stripe a requirement. Name a provider only when it's mandated or already in use.

| Capability | Provider | Purpose | Modules and workflows | Information exchanged | Status |
| --- | --- | --- | --- | --- | --- |

Status: Required, Existing, Preferred, *Proposed* or 🙋 Open. Known constraints go below the table.
-->

## 18. Technical requirements and constraints

<!--
What's known that shapes the product, grouped by how firm it is:
- **Mandatory:** requirements the product must meet (platforms, devices, hosting, authentication, deployment).
- **Existing dependencies:** systems, backends, legacy or stacks already in place.
- **Preferences:** what the client would like, but doesn't require.
- **Proposed:** solutions suggested and not yet decided.
- **Unresolved:** technical decisions still open.
Detailed architecture belongs in the architecture docs, not here.
-->

## 19. AI and automation capabilities

<!--
Only for AI that serves a user or business need named above; otherwise "Not applicable".
The capabilities and what agents are responsible for; automation opportunities; how much an agent may do on its own (suggest, act with review, act and report); where a human reviews, approves or can step in; what an agent may never do alone; the knowledge and data it uses; transparency and explanation; how reliability is evaluated; AI-specific risks and regulatory limits.
-->

## 20. Non-functional requirements

<!-- Each is asked about once; list only those with a known requirement: accessibility, security, privacy, performance, scalability, reliability, availability, offline or low connectivity, localization, regulatory compliance, auditability. If none applies, "Not applicable" and why. -->

## 21. Scope and priorities

<!--
- **MVP:** what the first release must include, and why.
- **Next:** the release priorities after it.
- **Later:** future capabilities.
- **Out of scope:** what the product won't do, so it isn't assumed.
- **Dependencies:** what the scope depends on.
- **Rollout and transition:** how the product replaces today's way of working: data to move and who moves it, a pilot or a full launch, old and new running side by side, training, and what must be true to go live.
-->

## 22. Delivery and project constraints

<!--
- **This phase delivers:** what the team commits to in this phase or engagement (discovery, design, prototype, build…), as distinct from the product's scope; milestones and dates; how each deliverable is reviewed and accepted.
- **Decision rights:** who decides product, design and technical questions; who approves deliverables; how scope changes are requested.
- **Team and resources:** who works on it, and how much of their time.
- **Guardrails:** working rules the team follows (data handling, what may be shown outside the project, tools that are allowed or ruled out).
- **After launch:** who owns, runs, supports and maintains the product and its data.
- **Constraints:** budget, timeline, organizational, operational and technical limits, external dependencies.
-->

## 23. Assumptions, risks and open questions

<!--
- **Blocking:** 🙋 questions that must be answered before product specs can start. Discovery isn't Ready for review while one is open.
- **Can wait:** 🙋 questions that can be answered during product definition.
  Each question names who can answer it and what it holds up, when known: "🙋 How much is the deposit? Ask: the owner. Blocks: the reservation PRD."
- **Assumptions to validate:** each ⚠️ **Assumption:** above, listed once here.
- **Risks:** ⚠️ **Risk:** what could go wrong, how likely, its impact, how it's reduced, and who watches it.
- **Conflicts:** ⚠️ **Conflict:** where two sources or stakeholders disagree.
-->

## 24. Key terms

<!-- One name and a one-line definition per concept the project relies on: business terms, product terms, statuses, anything two people might call differently. Every section uses these names. When the repo has a product glossary (`prds/glossary.md` or similar), it starts from this list. -->

## 25. Supporting materials

<!--
Links to the sources discovery used (documents, meeting notes, research, screenshots, existing products), with one line on what each contributed. Link to them; don't copy them in.

- **Source of truth:** when sources disagree, which one wins, as agreed with the user. Without an agreement, a disagreement is a ⚠️ **Conflict:**.
-->
