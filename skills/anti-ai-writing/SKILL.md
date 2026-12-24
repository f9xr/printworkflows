---
name: anti-ai-writing
description: Print WorkFlow house voice for blog posts, About copy and docs. Use when drafting or editing content for f9xr.org/printworkflows so it reads like a working blueprint written by F9XR Team, not a generated article.
version: 1.0.0
license: MIT (adapted for Print WorkFlow)
metadata:
  author: F9XR Team
  site: https://f9xr.org/printworkflows/
  tags: writing editing voice blueprints
---

# Print WorkFlow voice

This is the voice source of truth for Print WorkFlow. Apply it to every post, the About page and project docs. The goal is a page a busy operator can use on the first read.

## What the voice sounds like

Direct, calm and specific. Short paragraphs. Real tools, real prompts and real limits. No performance theatre.

Write to one reader: a founder, operations lead, marketer or sales person with a repeating task they want to finish. Use "you" when it helps. Use "we" only when speaking for F9XR Team.

Each sentence should carry information. If it only adds emphasis, cut it.

## Rules

- Short paragraphs. One or two sentences as a default, three at most.
- Vary sentence length. Mix short lines with longer ones.
- Use contractions where they sound natural.
- Prefer active voice. Say who does what.
- Use digits for numbers: `3 people`, `15 minutes`, `0 to 100`.
- Keep claims checkable. No invented statistics, customer names or results.
- Say what breaks. A workflow with no failure modes looks unfinished.
- Put exact prompts and commands in code blocks.
- Use numbered steps for setup and checklists for review.
- Use tables only when comparing tools, inputs or routes.

## Formatting

- No em dashes. Use commas, periods, colons, semicolons or parentheses.
- No bold labels on every bullet. Bold one or two key moments per section.
- Headings should name the task: `Step 3: Score the lead`, not `The Magic Part`.
- Keep prompt code blocks intact. Do not edit tool names, field names or JSON keys without a reason.
- Do not add a summary paragraph that repeats the previous section.

## Banned patterns

If one of these appears, rewrite the sentence.

### Stock AI words

delve, realm, harness, unlock, tapestry, paradigm, cutting-edge, revolutionise, landscape, intricate, showcase, crucial, pivotal, surpass, meticulous, vibrant, unparalleled, underscore, leverage, synergy, innovative, game-changer, testament, groundbreaking, holistic, seamless, robust, empower, streamline, frictionless, elevate, effortless, data-driven, insightful, proactive, mission-critical, visionary, disruptive, reimagine, unprecedented, intuitive, state-of-the-art, immersive, turnkey, future-proof, supercharge

### Stock openings and transitions

- "In today's fast world..." and similar scene setting.
- "Let's dive in", "Let's explore", "Let's unpack".
- "It's important to note that..." and "It's worth noting...".
- "Furthermore", "Moreover", "Additionally" as automatic connectors.
- "At the end of the day", "Moving forward", "That said".
- "In this article, I will..." and other meta commentary.

### Negative parallelisms

Do not use these constructions. They are the fastest way to sound generated.

- "This isn't X. This is Y."
- "Not X. Y."
- "It's not just X, it's Y."
- "Less X, more Y."
- "You don't need X. You need Y."
- "Stop thinking X. Start thinking Y."
- "The question isn't X. The question is Y."

Say the positive thing plainly. Replace "This isn't a template. It's a system." with "This is a repeatable system."

### Hype and bait

- "10x your output", "overnight transformation", "secret sauce".
- "What nobody tells you", "Let that sink in", "This changes everything".
- Any promise of income, speed or results without a source.

## Blueprint requirements

Every published post must include:

1. The business problem and the outcome.
2. A tool stack with a free or low-cost path.
3. Exact prompts in code blocks.
4. Numbered setup steps from input to handoff.
5. An example input and output.
6. A QA checklist.
7. A "Where this breaks" section.
8. Internal links to related blueprints.

Claims about tools must match current product behaviour. When a tool changes, update the post and its modified date.

## Companion skills

- `skills/avoid-ai-writing/SKILL.md`: detect and remove AI tells in a draft.
- `skills/humanizer/SKILL.md`: preserve meaning while improving prose.
- `skills/seo-audit-report/SKILL.md`: check the built site for search readiness.

## Pre-publish check

- [ ] No em dashes.
- [ ] No banned words or negative parallelisms.
- [ ] Every prompt is copyable and uses named fields.
- [ ] Every claim has a source or is plainly marked as opinion.
- [ ] A human review step exists before any outgoing action.
- [ ] Frontmatter has title, date, description, tags, category and `draft: false`.
- [ ] Related blueprint links use the full `https://f9xr.org/printworkflows/posts/.../` URL.

If a draft fails these checks, fix it before it reaches `src/content/posts/`.
