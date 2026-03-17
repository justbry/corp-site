# Corp Site

RelayHawk corporate marketing site.

## Stack

Next.js 14 / Node 24

## Entry Points

| Command | Phase | Script |
|---|---|---|
| `just plan "task"` | 1 - Plan | `.agents/scripts/plan.sh` |
| `just research "task"` | 2 - Research | `.agents/scripts/research.sh` |
| `just build "task"` | 3 - Build | `.agents/scripts/build.sh` |
| `just eval` | 4 - Eval | `.agents/scripts/eval.sh` |
| `just report` | 5 - Report | `.agents/scripts/report.sh` |

## Outputs

| Phase | Path |
|---|---|
| Plan | `.agents/plans/YYYY-MM-DD-{title}-plan.md` |
| Research | `.agents/plans/YYYY-MM-DD-{title}-research.md` |
| Build - active | `.agents/builds/current/` |
| Build - last passing | `.agents/builds/previous/` |
| Eval report | `.agents/outputs/YYYY-MM-DD-{title}/eval-report.md` |
| Artifacts | `.agents/outputs/YYYY-MM-DD-{title}/artifacts/` |
| Report log | `.agents/outputs/YYYY-MM-DD-{title}/report-log.md` |

## Skills

- `.agents/skills/build/SKILL.md` - how to build this project (required)
- `.agents/skills/test/SKILL.md` - how to run tests (required)
- `.agents/skills/release/SKILL.md` - tag, changelog, publish (optional)

---

RelayHawk corporate marketing site. Next.js 14, Tailwind CSS, MUI.

## Build

```bash
npm run build    # production build
npm run dev      # dev server on :3000
npm run lint     # ESLint
```

Node: `24.x` (see `engines` in `package.json`)

### Build Output

| Path | Contents |
|------|----------|
| `.next/` | Compiled Next.js output (server + static chunks) |
| `.next/static/` | Client-side JS, CSS, and media chunks (hashed filenames) |
| `.next/server/` | Server-side render bundles and API routes |
| `public/` | Static assets served as-is (images, fonts, icons) |

`.next/` is gitignored. Never commit it.

## Vercel Deployments

Project: `relay-hawk/corp-site` (`prj_DJqSn5OT5s6zocYbpf9TyrfZcJYE`)
Org: `relay-hawk` (`team_8Nl6CQqFHr7yy80a8EGQGioX`)

| Environment | URL | Age |
|-------------|-----|-----|
| Production (current) | https://corp-site-6o8f3skew-relay-hawk.vercel.app | 50d |
| Production (previous) | https://corp-site-b7tpa1eee-relay-hawk.vercel.app | 208d |
| Preview (latest) | https://corp-site-dm1t74jsa-relay-hawk.vercel.app | 50d |

Production domain is configured in the Vercel dashboard.

### Preview Deploys (CI)

PRs and branch pushes trigger staging previews via `.github/workflows/vercel-preview.yml`.
Required GitHub secrets: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.

To manually deploy a preview:
```bash
vercel --scope team_8Nl6CQqFHr7yy80a8EGQGioX
```

## Skills

| Skill | Trigger | Purpose |
|-------|---------|---------|
| `Attio` | "check on [company]", "customer summary" | Pull customer status and meeting notes from Attio CRM |

## Customer Docs

Customer summaries written to `Docs/Customers/{CompanyName}/{CompanyName}.md`.
Meeting notes written to `Docs/Customers/{CompanyName}/Meetings/`.
