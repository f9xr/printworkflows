# Print WorkFlow

Print WorkFlow is a curated library of actionable AI systems for modern businesses, published by [F9XR Team](https://f9xr.org). Each post gives you the exact prompts, tool stack and step-by-step instructions needed to automate operations, marketing or sales.

Live site: [https://f9xr.org/printworkflows/](https://f9xr.org/printworkflows/)

The site is built with [Astro](https://astro.build) and the [Fuwari](https://github.com/saicaca/fuwari) template. The template structure is kept intact so upgrades remain straightforward.

## Local development

Requirements: Node 20+ and pnpm 9+.

```sh
pnpm install
pnpm dev
```

The dev server runs at `http://localhost:4321/printworkflows/` because `astro.config.mjs` sets `base: "/printworkflows/"`.

```sh
pnpm build       # builds dist/ and runs Pagefind
pnpm preview     # previews the production build
pnpm check       # Astro type checks
```

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml` and publish the built `dist/` directory to GitHub Pages. The custom domain is configured at `https://f9xr.org/printworkflows/`.

Key files:

- `astro.config.mjs`: `site`, `base`, integrations and Markdown plugins.
- `src/config.ts`: site title, description, keywords, navigation, profile and socials.
- `src/layouts/Layout.astro`: global metadata, canonical URL, Open Graph, Twitter cards and site JSON-LD.
- `src/pages/posts/[...slug].astro`: post metadata and `BlogPosting` JSON-LD.
- `src/pages/rss.xml.ts` and `src/pages/robots.txt.ts`: feed and crawler directives.

## Publishing a blueprint

Create a post with the project script:

```sh
pnpm new-post my-blueprint
```

Then edit the file in `src/content/posts/`. Use this frontmatter shape:

```yaml
---
title: AI lead qualification blueprint
published: 2026-12-19
description: Score inbound leads, route hot ones to sales and draft follow-ups from one repeatable workflow.
tags: [Sales, Automation, Prompts]
category: Sales Systems
draft: false
---
```

Every published post must include:

1. The business problem and the outcome.
2. A concrete tool stack, including a free or low-cost path.
3. Exact prompts in code blocks.
4. Numbered setup steps from input to handoff.
5. Example input and expected output.
6. A QA checklist and the human review step.
7. Internal links to related blueprints.

The adapted skills in `skills/` are the source of truth for voice and SEO:

- `skills/anti-ai-writing/SKILL.md`: Print WorkFlow voice rules.
- `skills/avoid-ai-writing/SKILL.md`: detect and remove AI writing tells.
- `skills/humanizer/SKILL.md`: keep the meaning, improve the prose.
- `skills/seo-audit-report/SKILL.md`: audit this Astro site for search readiness.

## Content and attribution

Site content is published by F9XR Team under [F9XR Team terms](https://f9xr.org/legals/terms.html). The Fuwari template is MIT licensed; its attribution stays in the footer and in `LICENSE`.
