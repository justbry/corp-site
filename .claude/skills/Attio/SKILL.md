---
name: Attio
description: Pull customer status, activity, and todos from Attio CRM. USE WHEN customer status OR check on [company] OR customer summary OR attio summary OR pull customer.
---

# Attio Skill

Pull customer status, activity, and open tasks from Attio CRM and write summaries to `Docs/Customers/[CompanyName].md`.

## Triggers

USE WHEN: customer status, check on [company], customer summary, attio summary, pull customer

## Workflows

| Workflow | Trigger | File |
|----------|---------|------|
| CustomerSummary | check on [company], customer summary, pull customer | `Workflows/CustomerSummary.md` |
| InsightsImport | import insights, update [company] insights, analyze [company] | `Workflows/InsightsImport.md` |

## Tools

| Tool | Purpose |
|------|---------|
| `Tools/GetCustomer.ts` | Fetches company record, notes, meetings, and tasks from Attio. Use `--meetings --output-dir <path>` to generate meeting notes with full transcripts in `Meetings/` subdir. |
| `Tools/FetchMeetingTranscript.ts` | Fetches transcript for one meeting by company + date and adds/updates `## Transcript` in an existing markdown file. Use for backfilling. |
| `Tools/ImportInsights.ts` | Imports Attio Insights (summary, key points, pain points, action items, use cases) into customer profiles |

## Setup

### Requirements

1. An Attio API key with scopes: `record_permission:read`, `object_configuration:read`, `task:read`, `note:read`, `user_management:read`
2. Go to **Attio Settings > Developers > API Keys** (or `https://app.attio.com/settings/developers`)

### Token Configuration

Add to `.env` in the project root:
```
ATTIO_API_KEY=your-key-here
```

Or add to `~/.claude/settings.json`:
```json
{
  "env": {
    "ATTIO_API_KEY": "your-key-here"
  }
}
```

## Known Limitations

- **Emails/calls not available via API** — Email subjects, bodies, and call logs shown on the Attio Activity tab are not exposed through the REST API. The tool pulls **meetings** (via `/v2/meetings` beta endpoint) and interaction **timestamps** from record attributes, but cannot retrieve email content or call recordings.
- **Transcript pagination** — The transcript API returns ~1000 segments per page. Use the `cursor` query param (value from `response.pagination.next_cursor`) for the next page. Our tools fetch full transcripts via cursor pagination.
- **No Insights API endpoint (yet)** — Attio's Insights feature (AI-generated summaries, key points, pain points, action items, use cases) is available in the UI but not documented in the API. Manual copy-paste workflow required until API endpoint is available.
- **No deals for all companies** — Deal data is only available if deals have been created and linked to the company record.

## Examples

```
User: "check on Acme Corp"
→ Runs CustomerSummary workflow → writes to Docs/Customers/AcmeCorp.md

User: "pull Smiledog meetings to Docs/Internal/Customers/Smiledog"
→ GetCustomer --company "Smiledog" --meetings --output-dir Docs/Internal/Customers/Smiledog
→ Writes meeting notes with full transcripts to Meetings/ subdir

User: "import insights for Smiledog"
→ Runs InsightsImport workflow → prompts for Insights text or file → updates Docs/Customers/Smiledog/Smiledog.md

User: "update Acme insights"
→ Runs InsightsImport workflow → imports Attio Insights data → adds Summary, Key Points, Pain Points, Use Cases sections
```
