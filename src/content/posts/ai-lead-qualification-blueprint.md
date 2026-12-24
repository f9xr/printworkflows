---
title: AI lead qualification blueprint
published: 2026-12-20
description: Score inbound leads, route hot ones to sales and draft a follow-up from one repeatable workflow. Exact prompts, tool stack and QA checks included.
tags: [Sales Systems, Automation, Prompts]
category: Sales Systems
draft: false
---

# AI lead qualification blueprint

An inbound form usually gives you a list of names. Someone still reads each one, guesses which leads matter and writes the first reply. This workflow handles the first pass and leaves the send to a person.

## The outcome

For every new lead, you get:

- A score from 0 to 100 with the reason behind it.
- A routing label: `hot`, `warm`, `nurture` or `junk`.
- A follow-up draft written from the lead's own words.
- A row in your sheet or CRM with all of it attached.

The model prepares the work. A human approves every outgoing message.

## Tool stack

| Job | Tool | Free or low-cost path |
| --- | --- | --- |
| Form | Tally, Google Forms | Google Forms |
| Automation | Make, Zapier, n8n | Make free plan or self-hosted n8n |
| Model | ChatGPT, Claude, Gemini | Gemini free tier for testing |
| Store | Google Sheets, HubSpot, Airtable | Google Sheets |
| Alert | Slack, email, Telegram | Email |

You can run the first version manually. Copy a lead into the prompt, paste the JSON into a sheet, then decide the route yourself. Automate it after the scoring rules feel right.

## Step 1: Capture the fields that matter

Add these fields to your form. Keep them short so people finish the form.

```text
name
email
company
role
company_size
need
timeline
budget
source
```

`need`, `timeline` and `budget` do most of the work. If your form only has a message box, add one line asking about timing and one about budget range.

## Step 2: Normalise the entry

Put the form answers into a single JSON object. In Make or Zapier, map each form field to a key. For a manual run, write it like this:

```json
{
  "name": "Riya Sharma",
  "email": "riya@example.com",
  "company": "Northline Studio",
  "role": "Founder",
  "company_size": "24",
  "need": "We need a faster quote flow and follow-up emails.",
  "timeline": "This month",
  "budget": "Under $2,000",
  "source": "Website form"
}
```

## Step 3: Score and label the lead

Use this prompt. Replace `{{lead_json}}` with the object from step 2.

```text
You are a sales operations assistant for a B2B service firm.

Score the lead from 0 to 100 using only the fields provided.

Scoring rules:
+30 if timeline says this week or this month.
+25 if a budget is stated.
+20 if role is owner, founder, director, head or managing partner.
+15 if company size is between 10 and 200.
+10 if the need mentions web design, SEO, AI automation, lead generation or sales operations.
-25 if the message is a job application, student project, press request or unrelated service.
Cap the score at 100. Never invent a value. If a field is blank or vague, put it in missing_fields.

Band rules:
hot: 80 to 100
warm: 55 to 79
nurture: 30 to 54
junk: 0 to 29

Return valid JSON only. Use exactly these keys:
score, band, reasons, missing_fields, follow_up

reasons and missing_fields must be arrays of short strings.
follow_up must be under 90 words, address the lead by first name, refer to their stated need, ask one clear question and include no invented claims.

Lead:
{{lead_json}}
```

Keep the scoring rules inside the prompt. Change the numbers to match your own sales history after two weeks of data.

## Step 4: Route the result

Use simple rules after the model returns JSON. Fancy logic is not needed here.

| Band | Action |
| --- | --- |
| `hot` | Create a task, send a Slack or email alert, reply within the same working day. |
| `warm` | Add to a nurture list with a useful resource. |
| `nurture` | Add to a monthly email list. Review the score again if they reply. |
| `junk` | Archive the entry. Keep it for reporting, send no reply. |

Parse the JSON before anyone sees it. If the model returns text around the JSON, reject the run and log the raw output. Your automation should never route on a broken response.

## Step 5: Draft the follow-up

The prompt in step 3 already writes `follow_up`. Add this as a second prompt only when you want a softer or more formal tone.

```text
Rewrite this follow-up for a small business owner.

Keep it under 80 words. Use plain language. Mention one detail from the lead's message. Ask one question about timing. Do not add pricing, case studies or claims that are not in the source text.

Lead message: {{need}}
Current draft: {{follow_up}}
```

Send the draft to a human inbox. Put the lead name and score in the subject line so the reviewer sees the priority before opening it.

## Example output

Input from step 2 produces output like this:

```json
{
  "score": 90,
  "band": "hot",
  "reasons": [
    "Timeline is this month",
    "Budget is stated",
    "Role is Founder",
    "Company has 24 staff",
    "Need matches sales operations"
  ],
  "missing_fields": [],
  "follow_up": "Hi Riya, thanks for the note. A faster quote flow usually starts with the fields your team fills in today and where the handoff stalls. What part takes the most time right now?"
}
```

A person reads that draft, changes one line if needed, then sends it from a real mailbox.

## QA checklist

Run this list before you automate the workflow.

- [ ] Every scoring rule has a clear trigger in the form data.
- [ ] The model returns valid JSON on 20 test leads, including blank fields.
- [ ] No lead gets a reply without human approval.
- [ ] Email addresses and phone numbers stay out of model logs where possible.
- [ ] The `junk` band still gets logged for reporting.
- [ ] The score reasons appear next to the lead in your sheet or CRM.
- [ ] One named person owns the hot lead queue.

## Where this breaks

Lead scoring fails when the form gives the model nothing to work with. A single `message` field with "I need help" will produce a confident guess. Fix the form first.

It also drifts when your ideal customer changes. Review 20 scored leads every month. If the model keeps marking your best clients as `warm`, rewrite the scoring rules and note the date in your sheet.

## Related blueprints

- [Weekly content engine](https://f9xr.org/printworkflows/posts/weekly-content-engine/)
- [Meeting notes to actions](https://f9xr.org/printworkflows/posts/meeting-notes-to-actions/)
- [Build an AI Support Triage Agent That Never Hits Send](https://f9xr.org/printworkflows/posts/ai-support-inbox-triage-workflow-human-approval/)
