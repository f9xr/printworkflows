---
title: Customer support triage agent
published: 2026-12-12
description: Label support messages, draft replies from your knowledge base and escalate risky tickets with exact prompts, routing rules and QA checks.
tags: [Support Systems, Automation, Prompts]
category: Operations Systems
draft: false
---

# Customer support triage agent

A shared support inbox mixes billing questions, bugs, feature requests and noise. This workflow labels each message, drafts a reply from your own knowledge base and sends risky tickets to a person. The agent never sends a reply on its own.

## The outcome

For every new message you get:

- A category and urgency label.
- A short summary written from the customer's own words.
- A reply draft based only on approved help articles.
- A flag that says whether a human must review before send.
- A row in your ticket sheet with the evidence behind the label.

## Tool stack

| Job | Tool | Free or low-cost path |
| --- | --- | --- |
| Inbox | Gmail, Help Scout, Zoho Desk | Gmail |
| Knowledge base | Notion, Help Scout Docs, Google Docs | Notion |
| Automation | Make, Zapier, n8n | Make free plan |
| Model | ChatGPT, Claude, Gemini | Gemini free tier |
| Ticket store | Google Sheets, Airtable, Linear | Google Sheets |
| Escalation | Slack or email | Email |

## Step 1: Write your rules first

Write the categories yourself. Give each one a plain definition.

```text
billing: invoices, refunds, card failures, plan changes
bug: something that used to work now fails
how_to: customer needs instructions for an existing feature
feature_request: customer asks for something new
feedback: opinion about the product with no action requested
spam: sales pitches, job offers, unrelated links
```

Write an escalation list too. Mine looks like this:

```text
Refund requests over $100.
Any message that mentions a lawyer, chargeback or regulator.
Any bug that blocks all users.
Any request for another customer's data.
Any message where the draft uses no approved article.
```

Your list will be different. Write it before you write a single prompt.

## Step 2: Redact the message

Remove card numbers, full addresses and passwords before the text reaches a model. Keep names only when your privacy notice allows it.

Store the knowledge base articles in one plain text block. Add an article ID and title above each one.

```text
[KB-014] Resetting your password
Open the sign-in page. Choose "Forgot password". Enter the email on your account. The link expires in 30 minutes.

[KB-021] Changing your plan
Open Settings, then Billing. Choose Change plan. The new plan starts at the next billing date.
```

## Step 3: Classify the message

Use this prompt with the redacted message.

```text
You are a support triage assistant.

Use only the message and knowledge base below. Do not invent policy, pricing, refunds or fixes.

Return valid JSON only with exactly these keys:
category, urgency, summary, evidence, matched_articles, needs_human, reason

category must be one of: billing, bug, how_to, feature_request, feedback, spam

urgency must be one of: low, normal, high

summary must be under 25 words and use the customer's own wording where possible.

evidence must be a short exact quote from the message.

matched_articles must be an array of article IDs from the knowledge base. Use an empty array when nothing matches.

needs_human must be true when any escalation rule applies, when no article matches, or when the message asks for another person's data.

Escalation rules:
{{escalation_rules}}

reason must be one short sentence explaining the needs_human value.

Message:
{{message}}

Knowledge base:
{{knowledge_base}}
```

## Step 4: Draft the reply

Run a second prompt only when `matched_articles` is not empty.

```text
Write a support reply using only the matched articles below.

Keep it under 120 words. Address the customer by first name when it is present.
Use short paragraphs and plain language. No em dashes. No apology for things that are not confirmed.
Do not promise a fix, refund, date or feature that is not in the articles.
If an article does not answer the question, write exactly: "A team member will take this from here."

Matched articles:
{{matched_articles}}

Customer message:
{{message}}

Draft:
```

Send this draft to a human queue. The reviewer edits and sends from your support mailbox.

## Step 5: Route the ticket

| Condition | Route |
| --- | --- |
| `needs_human` is `true` | Assign to a named person and alert the team channel. |
| `urgency` is `high` | Alert the on-call person even when a draft exists. |
| `category` is `spam` | Archive. Keep one row for reporting. |
| Everything else | Put the draft in the review queue with the article IDs attached. |

Log the article IDs in the ticket row. When a reply gets a "did not help" response, you know which article to fix.

## Example output

Message:

```text
Hi, my invoice shows $49 but I was charged $59. Can you check? I need this sorted before my trip on Friday.
```

Output:

```json
{
  "category": "billing",
  "urgency": "normal",
  "summary": "Customer was charged $59 while the invoice shows $49.",
  "evidence": "my invoice shows $49 but I was charged $59",
  "matched_articles": [],
  "needs_human": true,
  "reason": "No approved article covers a billing mismatch."
}
```

No draft gets written here. A person checks the payment record and replies with the facts.

## QA checklist

- [ ] Card numbers, passwords and addresses are removed before extraction.
- [ ] Every category has a written definition.
- [ ] Escalation rules are tested with at least five real messages.
- [ ] No draft contains a promise that is missing from the knowledge base.
- [ ] `needs_human` is true when no article matches.
- [ ] No message is sent without human approval.
- [ ] Article IDs appear in the ticket row.
- [ ] One person reviews the escalation queue each working day.

## Where this breaks

The agent fails when your help articles are vague. "Contact support for billing issues" gives the model nothing safe to say. Write the answer in the article or accept that a human will handle the ticket.

It also fails when you let it send. A confident wrong reply costs more than a slow right one. Keep the final send in human hands until you have months of clean logs.

## Related blueprints

- [AI lead qualification blueprint](https://f9xr.org/printworkflows/posts/ai-lead-qualification-blueprint/)
- [Weekly content engine](https://f9xr.org/printworkflows/posts/weekly-content-engine/)
- [Meeting notes to actions](https://f9xr.org/printworkflows/posts/meeting-notes-to-actions/)
