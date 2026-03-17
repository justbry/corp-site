# Customer Summary Workflow

Pull a customer's status, recent activity, and open tasks from Attio CRM.

## Steps

1. **Parse company name** from the user's request (e.g., "check on Acme Corp" → `Acme Corp`)
2. **Run the tool:**
   ```bash
   bun .claude/skills/Attio/Tools/GetCustomer.ts --company "CompanyName"
   ```
3. **Write output** to `Docs/Customers/{ShortName}/{ShortName}.md` as a folder note (the tool strips suffixes like Inc./LLC/Ltd. and collapses spaces for the filename; full name goes into frontmatter `aliases`). Meeting notes go into the same folder as sibling files (e.g., `Docs/Customers/{ShortName}/2026-01-29-Meeting.md`).

### Idempotent file update rules

- If the file **does not exist**, write the tool output as-is
- If the file **already exists**, preserve any existing frontmatter keys (e.g., `share_link`, `share_updated`, custom properties) and merge with the tool's frontmatter output:
  - Tool-generated keys (`aliases`) replace existing values
  - Existing keys not in tool output are preserved
  - Body content (everything after the closing `---`) is fully replaced with tool output body
- This ensures repeated runs update data without losing manually added frontmatter

4. **Report summary** to the user with key highlights (stage, owner, open task count, last activity date, upcoming meetings)

## Error Handling

- If the company is not found, inform the user and suggest checking the name
- If `ATTIO_API_KEY` is missing, direct the user to the Setup section in SKILL.md
