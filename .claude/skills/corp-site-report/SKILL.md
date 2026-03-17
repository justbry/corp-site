---
name: corp-site-report
description: Report RelayHawk corp site and docs site deployment status to Slack #dev-chat. USE THIS SKILL whenever a deploy to relayhawk-site or relayhawk-docs completes and you need to notify the team - including after wrangler deploys, after tests pass on a branch, or when the user says "report", "post to slack", "notify dev-chat", or "send links". Automatically includes dev preview, staging, and prod links based on what was actually deployed.
---

# Corp Site Report

Post a deployment status message to #dev-chat with all current links for the corp site and docs site.

## Slack target

Channel: `#dev-chat` | ID: `C0A2BJU2CQ0`

```bash
slackcli messages send --recipient-id C0A2BJU2CQ0 --message "<message>"
```

## Step 1 - Gather context

Collect the following before composing the message:

**Branch:**
```bash
git branch --show-current
```

**What was deployed** (check which CF Pages projects were touched this session - corp site, docs, or both):
- Corp site project: `relayhawk-site`
- Docs project: `relayhawk-docs`

**Which link tiers are live** - include a tier only if it was actually deployed:

| Tier | Corp site URL | Docs URL | When to include |
|------|--------------|----------|-----------------|
| Dev preview | `https://<branch>.relayhawk-site.pages.dev` | `https://<branch>.relayhawk-docs.pages.dev` | Always when a branch deploy ran |
| Prod/main | `https://relayhawk-site.pages.dev` | `https://relayhawk-docs.pages.dev` | Only if deploying `main` branch |

Note: CF Pages branch preview URLs use the branch name with slashes replaced by hyphens (e.g. `feat/dark-light-mode-sync` -> `feat-dark-light-mode-sync`).

**Test signal** - include whatever was verified (curl result, build status, etc.):
```bash
# Example: verify search endpoint
curl -s -o /dev/null -w "%{http_code}" https://<branch>.relayhawk-docs.pages.dev/orama-static-search.json
```

## Step 2 - Compose the message

Use this template, omitting any section whose links weren't deployed:

```
<task title> - preview ready

Corp site:  <corp-site-url>
Docs:       <docs-url>

- <what changed - 1 to 3 bullets>
- <verification result, e.g. "Search: 200 OK">
```

**If only one site was deployed**, omit the other line entirely.

**If prod was also deployed**, add a prod section after the preview section:

```
<task title> - shipped

Preview
  Corp site:  https://feat-<branch>.relayhawk-site.pages.dev
  Docs:       https://feat-<branch>.relayhawk-docs.pages.dev

Prod
  Corp site:  https://relayhawk-site.pages.dev
  Docs:       https://relayhawk-docs.pages.dev

- <what changed>
- <verification>
```

**Formatting rules:**
- Use hyphens, not em dashes
- Keep bullets tight - one line each
- Lead bullets with what changed, end with test signal
- No trailing punctuation on URLs

## Step 3 - Send

```bash
slackcli messages send --recipient-id C0A2BJU2CQ0 --message "$(cat <<'EOF'
<composed message here>
EOF
)"
```

## Example (branch preview only, both sites)

```
Dark/light mode sync - preview ready

Corp site:  https://feat-dark-light-mode-sync.relayhawk-site.pages.dev
Docs:       https://feat-dark-light-mode-sync.relayhawk-docs.pages.dev

- Logo swaps blue/white with theme on both sites
- ?theme= param applied on load, URL cleaned, no FOUC
- Search: 200 OK
```

## Example (docs only, branch preview)

```
Docs nav logo - preview ready

Docs:  https://feat-dark-light-mode-sync.relayhawk-docs.pages.dev

- Added RelayHawk logo to docs sidebar header
- Search: 200 OK
```
