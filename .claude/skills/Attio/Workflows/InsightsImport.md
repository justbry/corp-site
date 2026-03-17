# InsightsImport Workflow

**Trigger phrases:** import insights, update [company] insights, analyze [company], pull insights

**Purpose:** Import Attio Insights (AI-generated summaries, key points, pain points, action items, and use cases) into customer markdown files.

## Overview

Attio's **Insights** feature automatically generates structured analysis of customer meetings:
- Summary
- Key Points
- Pain Points
- Action Items
- Use Cases & Usage (including volume expectations, workflows, timeline)

This workflow imports that data and updates the customer profile markdown file.

## Workflow Steps

### 1. Check for Insights Source

**Option A: API (Preferred, if available)**
- Try fetching from undocumented endpoint: `GET /v2/meetings/{meeting_id}/insights`
- If successful, parse JSON response
- If fails (404/403), fall back to manual import

**Option B: Manual Import (Current approach)**
- User pastes Insights text from Attio UI
- Save to `.claude/skills/Attio/Data/insights/{date}-{title}.txt`
- Parse structured text

### 2. Parse Insights Data

Extract sections:
- **Summary:** Overview paragraph
- **Key Points:** Bulleted list of main takeaways
- **Pain Points:** Customer problems/challenges mentioned
- **Action Items:** Follow-up tasks
- **Use Cases & Usage:** Detailed breakdown including:
  - Primary use case
  - Volume expectations (credits, calls, etc.)
  - Timeline/rollout schedule
  - Workflows and features needed
  - Current solution/workarounds

### 3. Update Customer Profile

**Target file:** `Docs/Customers/{CompanyName}/{CompanyName}.md` (relative to repo root)

**Preserve existing sections:**
- Frontmatter
- Status
- Meetings
- Context
- Integrations
- Open Tasks

**Add/Update Insights sections:**
- Summary (with meeting reference)
- Key Points
- Pain Points
- Use Cases & Usage
  - Primary Use Case
  - Expected Usage (table format)
  - Workflows & Features
  - Current Solution
- Action Items (as checklist with meeting reference)

**Placement:** Insert after Meetings section, before Context/Notes

### 4. Report Results

Show user:
- Sections added/updated
- Number of items in each section
- Path to updated file

## Manual Collection Process

Since the Insights API endpoint is not documented, use this manual process:

1. **Open meeting in Attio**
   - Go to: `https://app.attio.com/relay-hawk/calls/{meeting-id}`

2. **Apply Insights template**
   - In Attio UI, click "Insights" or apply relevant template
   - Wait for AI generation to complete

3. **Copy Insights text**
   - Select all generated text
   - Copy to clipboard

4. **Save to file**
   - Create file: `.claude/skills/Attio/Data/insights/{date}-{title}.txt`
   - Paste Insights text
   - Example: `2026-01-29-proposal.txt`

5. **Run import tool**
   ```bash
   bun .claude/skills/Attio/Tools/ImportInsights.ts \
     --company "Smiledog" \
     --insights-file ./Data/insights/2026-01-29-proposal.txt
   ```

## Example Output Format

```markdown
## Summary

Smiledog is exploring AI voice agents to enhance their virtual receptionist service...

_Last updated from [[2026-01-29-Meeting]]_

## Key Points

- Targeting 200-300 message-taking clients for AI rollout
- One-year commitment starting Feb 2026
- Monthly credit allotment model (1,000 credits/month)

## Pain Points

- Manual call handling limits scalability
- Current solution requires live operators for all calls

## Use Cases & Usage

### Primary Use Case
AI-powered virtual receptionist for appointment setting and call routing.

### Expected Usage
| Metric | Estimate | Source |
|--------|----------|--------|
| Volume | 1,000 credits/month | [[2026-01-29-Meeting]] |
| Timeline | One-year commitment starting Feb 2026 | [[2026-01-29-Meeting]] |

### Workflows & Features
- Appointment scheduling integration
- Call routing to appropriate departments
- Message taking and forwarding

### Current Solution
Live operators handle all calls manually, limiting scale.

## Action Items

- [ ] Schedule kickoff call with Brandon — [[2026-01-29-Meeting]]
- [ ] Build first AI voice agent for testing — [[2026-01-29-Meeting]]

_Action items from Attio meeting insights_
```

## Tool Reference

**Tool:** `Tools/ImportInsights.ts`

**Flags:**
- `--company` (required): Company name
- `--insights-file` (optional): Path to Insights text file
- `--meeting-id` (optional): Attio meeting ID (tries API fetch)
- `--meeting-date` (optional): Meeting date for references (YYYY-MM-DD)

**Examples:**
```bash
# From file
bun ImportInsights.ts --company "Smiledog" --insights-file ./Data/insights/2026-01-29-proposal.txt

# From API (if available)
bun ImportInsights.ts --company "Smiledog" --meeting-id "bf7b3c60-1284-4299-9fd2-c45acdf41825"

# With explicit date
bun ImportInsights.ts --company "Smiledog" --insights-file ./Data/insights/proposal.txt --meeting-date "2026-01-29"
```

## Known Limitations

- **No documented Insights API:** Must manually copy Insights from Attio UI
- **Unstructured text parsing:** Parser expects consistent section headers
- **Single meeting per import:** Tool processes one meeting at a time
- **Overwrites existing sections:** Previous Insights sections are replaced, not merged

## Future Enhancements

- **API endpoint discovery:** Check if Attio adds `/meetings/{id}/insights` endpoint
- **Multi-meeting aggregation:** Combine insights from multiple meetings
- **Incremental updates:** Merge new insights with existing data
- **Auto-sync:** Poll for new meetings and auto-import insights
