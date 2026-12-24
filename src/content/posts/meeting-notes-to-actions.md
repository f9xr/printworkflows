---
title: Meeting notes to actions
published: 2026-12-15
description: Turn a call transcript into decisions, owned tasks, open questions and a team update. Exact prompts, routing steps and QA checks included.
tags: [Operations, Automation, Prompts]
category: Operations Systems
draft: false
---

# Meeting notes to actions

A call ends and the transcript lands in a folder. Three days later nobody remembers who agreed to what. This workflow turns that transcript into decisions, owned tasks and a short update the team can read.

## The outcome

From one transcript you get:

- Decisions with the line that proves them.
- Tasks with an owner, a due date and a confidence flag.
- Open questions that need a human answer.
- Risks the team should watch.
- A 120 word update for Slack or email.

Nothing gets created in your task tool until a person reviews the output.

## Tool stack

| Job | Tool | Free or low-cost path |
| --- | --- | --- |
| Recording | Zoom, Google Meet | Google Meet |
| Transcript | Zoom transcript, Otter, Whisper | Built-in transcript or local Whisper |
| Extraction | ChatGPT, Claude, Gemini | Gemini free tier |
| Task store | Notion, Linear, Trello, Google Sheets | Google Sheets |
| Team update | Slack, email, Teams | Email |

## Step 1: Get a clean transcript

Download the transcript as plain text. If it has timestamps, keep them. They help when you need to check a claim.

Remove phone numbers, card details and addresses before the text reaches a model. Most transcription tools let you redact these in settings. If yours does not, do a quick find and replace.

## Step 2: Extract the structure

Use this prompt. Replace `{{transcript}}` with the cleaned text.

```text
You are a meeting operations assistant.

Use only the transcript below. Do not add decisions, names, dates or tasks that are not in it.

Return valid JSON only with exactly these keys:
decisions, tasks, open_questions, risks, next_meeting

decisions: array of objects with text and evidence
tasks: array of objects with title, owner, due, confidence and evidence
open_questions: array of strings
risks: array of strings
next_meeting: string or null

Owner rules:
Use the named person when the transcript clearly assigns the task.
Use "unassigned" when no owner is named.
Do not guess an owner from job titles.

Due rules:
Use an ISO date only when the transcript states one.
Use "not stated" otherwise.

Confidence rules:
high: the task and owner are said out loud.
medium: the task is clear but the owner or date is missing.
low: the task is implied only.

Evidence must be a short exact quote from the transcript.
For open_questions and risks, quote the wording when you can.

Transcript:
{{transcript}}
```

## Step 3: Review before you create tasks

Open the JSON in a sheet or a simple viewer. Check three things first:

1. Every `high` confidence task has a real quote in `evidence`.
2. Every `unassigned` task gets a name before it enters your task tool.
3. Every stated due date matches the calendar, including the year.

Delete low confidence tasks unless someone confirms them in the call. A task with a shaky owner costs more than a task written five minutes later by hand.

## Step 4: Push tasks to your tool

In Make or Zapier, add one step per task object:

```text
Create item in Notion / Linear / Sheets
title      = tasks[].title
assignee   = tasks[].owner
due        = tasks[].due
status     = "Needs confirmation"
source     = meeting name and date
evidence   = tasks[].evidence
```

The `Needs confirmation` status matters. It forces a human to accept the task before it enters a live sprint.

For a manual run, copy the task table into your tool and keep the evidence column. Future you will want to know why a task exists.

## Step 5: Write the team update

Use a second prompt with the reviewed JSON.

```text
Write a 120 word update for the team.

Use only the reviewed data below. Mention decisions first, then tasks with owners, then open questions.
Use short sentences. No em dashes. No hype. No bullet points.
End with one line asking for corrections by a named date.

Reviewed data:
{{reviewed_json}}
```

Post the update in the same channel where the meeting was announced. Add a link to the task list and the transcript.

## Example output

A short transcript section like this:

```text
Maya: Let's move the quote form to a two-step flow. I'll have a draft by Friday the 19th.
Dev: I can test it if the fields are final by Wednesday.
```

Produces a task like this:

```json
{
  "title": "Draft two-step quote form",
  "owner": "Maya",
  "due": "2026-12-19",
  "confidence": "high",
  "evidence": "I'll have a draft by Friday the 19th."
}
```

The year comes from the meeting date, which you supply outside the prompt. If the call happened in another year, write the full date in the transcript header before extraction.

## QA checklist

- [ ] Phone numbers, card details and addresses are removed before extraction.
- [ ] Every task has evidence from the transcript.
- [ ] Every owner is a real person or marked `unassigned`.
- [ ] Due dates include the correct year.
- [ ] Open questions are assigned to someone before the update is posted.
- [ ] Tasks enter the tool with `Needs confirmation`.
- [ ] The team update includes a correction deadline.

## Where this breaks

Bad audio makes bad tasks. If the transcript confuses two speakers, the model will assign work to the wrong person. Fix the recording setup first.

It also breaks on meetings with no decisions. A long status call produces a long list of nothing. In that case, skip extraction and write a three line recap yourself.

## Related blueprints

- [AI lead qualification blueprint](https://f9xr.org/printworkflows/posts/ai-lead-qualification-blueprint/)
- [Weekly content engine](https://f9xr.org/printworkflows/posts/weekly-content-engine/)
- [Build an AI Support Triage Agent That Never Hits Send](https://f9xr.org/printworkflows/posts/ai-support-inbox-triage-workflow-human-approval/)
