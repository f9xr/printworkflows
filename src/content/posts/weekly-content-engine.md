---
title: Weekly content engine
published: 2026-12-18
description: Turn one customer problem into a week of posts, emails and captions with exact prompts, a source check and a human review step.
tags: [Marketing Systems, Content, Prompts]
category: Marketing Systems
draft: false
---

# Weekly content engine

One real customer problem can feed a week of useful content. This workflow turns a single source note into an outline, drafts and a posting queue. A person checks facts and tone before anything goes live.

## The outcome

From one source note you get:

- One pillar outline with a clear search intent.
- Three short posts your audience will actually read.
- Two email snippets.
- Five social captions.
- A source list that shows where each claim came from.

The source note can be a sales call summary, a support ticket, a Search Console query or your own notes from a client meeting.

## Tool stack

| Job | Tool | Free or low-cost path |
| --- | --- | --- |
| Source note | Notion, Google Docs, paper | Google Docs |
| Keyword check | Google Search Console, Ahrefs Free, Ubersuggest | Search Console |
| Drafting | ChatGPT, Claude, Gemini | Gemini free tier |
| Storage | Notion, Google Sheets | Google Sheets |
| Scheduling | Buffer, Typefully, LinkedIn native | LinkedIn native |
| Voice check | Your editor checklist | `skills/anti-ai-writing/SKILL.md` |

## Step 1: Write the source note

Keep it under 250 words. Include the exact words customers used.

```text
Customer question: "How do we keep follow-ups moving when three people share one inbox?"
Context: 18-person interior design studio, two sales people, one operations lead.
Current fix: A shared spreadsheet that nobody updates after 4pm.
What they want: A daily list of leads that need a reply, with owner names.
Source: Sales call on 2026-12-15.
```

Do not add statistics here. If you have a number, write where it came from.

## Step 2: Build the angle map

Use this prompt with the source note.

```text
You are a content planner for a small B2B firm.

Use only the source note below. Do not add facts, statistics or customer names that are not in it.

Create a markdown table with these columns:
asset | working title | audience | search intent | main point | call to action

Create these assets:
1. pillar_outline
2. linkedin_post
3. email_tip
4. faq_answer
5. short_thread
6. checklist
7. case_story_question

Search intent must be one of: learn, compare, decide, fix.
Main point must be one sentence under 20 words.
Call to action must invite a reply, a download or a booking. No hype.

Source note:
{{source_note}}
```

The table becomes your content calendar. Pick three assets for the week. Leave the rest for later.

## Step 3: Draft each asset

Run one prompt per asset. Batch drafting makes the output flat.

```text
Write the {{asset}} from the angle map.

Audience: {{audience}}
Main point: {{main_point}}
Length: {{length}}
Voice: direct, practical, short paragraphs, contractions, no em dashes, no hype.
Use the customer wording from the source note where it helps.
End with this call to action: {{call_to_action}}
Do not invent numbers, quotes, named customers or results.

Source note:
{{source_note}}
```

Suggested lengths:

| Asset | Length |
| --- | --- |
| `pillar_outline` | 700 to 1,000 words as an outline |
| `linkedin_post` | 120 to 180 words |
| `email_tip` | 90 to 130 words |
| `faq_answer` | 60 to 100 words |
| `short_thread` | 5 posts of 25 words each |
| `checklist` | 7 items, one line each |

## Step 4: Check every claim

Paste each draft into this prompt before editing.

```text
List every factual claim in the text below.

For each claim, write one of: supported by source, needs source, or opinion.
Quote the exact source line when a claim is supported.
Flag any number, percentage, customer name or result that does not appear in the source note.
Do not rewrite the draft.

Source note:
{{source_note}}

Draft:
{{draft}}
```

Delete claims marked `needs source`. Replace them with a plain statement you can defend or leave the line out. Never let a draft keep a number that came from the model.

## Step 5: Do the human pass

Read the draft out loud. Then check:

- Short paragraphs. Two sentences usually do the job.
- No stock openings such as "In today's fast world".
- No "not X, it's Y" constructions.
- One clear ask at the end.
- The customer's wording appears at least once.
- Every link opens and goes to a real page.

The adapted voice rules live in `skills/anti-ai-writing/SKILL.md`. Use them before you schedule anything.

## Step 6: Queue and measure

Put the three chosen assets into your scheduler with dates and owners. Add one tracking line to a sheet:

```text
date | asset | source_note | url | replies | bookings | owner
```

Review the sheet after four weeks. Keep making the assets that earn replies and bookings. Drop the ones that only earn impressions.

## QA checklist

- [ ] Source note uses real customer language.
- [ ] Angle map has one search intent per asset.
- [ ] Drafts contain no invented numbers, quotes or results.
- [ ] Claim check has been run on every draft.
- [ ] Voice check has been run on every draft.
- [ ] One person owns the final publish step.
- [ ] Tracking sheet has a row before anything is scheduled.

## Where this breaks

The engine goes thin when the source note is generic. "We want more traffic" gives the model nothing to work with. Spend five minutes getting the real question from a call or ticket.

It also breaks when you draft all seven assets at once. The posts start sounding the same. One prompt per asset keeps each piece distinct.

## Related blueprints

- [AI lead qualification blueprint](https://f9xr.org/printworkflows/posts/ai-lead-qualification-blueprint/)
- [Meeting notes to actions](https://f9xr.org/printworkflows/posts/meeting-notes-to-actions/)
- [Build an AI Support Triage Agent That Never Hits Send](https://f9xr.org/printworkflows/posts/ai-support-inbox-triage-workflow-human-approval/)
