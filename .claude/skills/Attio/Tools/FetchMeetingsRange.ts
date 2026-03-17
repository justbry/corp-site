#!/usr/bin/env bun
/**
 * Fetch all meetings for a company in a date range and write .md files with full transcripts.
 * Skips files that already exist (unless --overwrite is set).
 * Usage: bun FetchMeetingsRange.ts --company "Telelink" --from 2025-08-01 --output-dir "Docs/Internal/Customers/Telelink"
 */
import { parseArgs } from "util";
import { fetchFullTranscript, segmentsToMarkdown } from "./attio-transcript";
import * as fs from "fs";
import * as path from "path";

const { values } = parseArgs({
  args: Bun.argv.slice(2),
  options: {
    company: { type: "string" },
    from: { type: "string" },
    to: { type: "string" },
    "output-dir": { type: "string" },
    overwrite: { type: "boolean", default: false },
  },
  strict: true,
});

const apiKey = process.env.ATTIO_API_KEY;
if (!apiKey) { console.error("ATTIO_API_KEY required"); process.exit(1); }
const companyName = values.company ?? "";
const fromDate = values.from ?? "";
const outputDir = values["output-dir"] ?? "";
if (!companyName || !fromDate || !outputDir) {
  console.error('Usage: bun FetchMeetingsRange.ts --company "Telelink" --from 2025-08-01 --output-dir "path/to/dir"');
  process.exit(1);
}
const toDate = values.to ?? new Date().toISOString().slice(0, 10);

const BASE = "https://api.attio.com/v2";
const headers = { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" };

async function attioGet(path: string, searchParams?: Record<string, string>) {
  const url = searchParams ? `${BASE}${path}?${new URLSearchParams(searchParams).toString()}` : `${BASE}${path}`;
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`Attio ${path} failed: ${res.status} ${await res.text()}`);
  return res.json();
}
async function attioPost(path: string, body: object) {
  const res = await fetch(`${BASE}${path}`, { method: "POST", headers, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`Attio ${path} failed: ${res.status} ${await res.text()}`);
  return res.json();
}

// Find company
const companyQuery = await attioPost("/objects/companies/records/query", { filter: { name: { $contains: companyName } } });
const company = companyQuery.data?.[0];
if (!company) { console.error(`Company "${companyName}" not found`); process.exit(1); }
const companyId = company.id?.record_id ?? company.id;
const shortName = (company.values?.name?.[0]?.value ?? companyName).replace(/ (Inc\.|LLC|Ltd\.|Corp\.|Call Centre|Call Center)$/i, "").trim();

// Fetch all meetings in range
let meetings: any[] = [];
let cursor: string | null = null;
do {
  const params: Record<string, string> = {
    linked_object: "companies",
    linked_record_id: companyId,
    sort: "start_asc",
    limit: "50",
    ends_from: fromDate,
    starts_before: toDate + "T23:59:59Z",
  };
  if (cursor) params.cursor = cursor;
  const res = await attioGet("/meetings", params);
  meetings = meetings.concat(res.data ?? []);
  cursor = res.pagination?.next_cursor ?? null;
} while (cursor);

// Only past meetings
const now = new Date();
const past = meetings.filter((m: any) => new Date(m.start?.datetime ?? m.start?.date) <= now);
console.error(`Found ${past.length} past meetings from ${fromDate} to ${toDate}`);

// Assign slugs (handle duplicate dates)
const slugCounts = new Map<string, number>();
for (const m of past) {
  const date = (m.start?.datetime ?? m.start?.date ?? "").slice(0, 10);
  const base = `${date}-Meeting`;
  const count = (slugCounts.get(base) ?? 0) + 1;
  slugCounts.set(base, count);
  m._slug = count > 1 ? `${base}-${count}` : base;
}

const meetingsDir = path.join(outputDir, "Meetings");
fs.mkdirSync(meetingsDir, { recursive: true });

for (const m of past) {
  const meetingId = m.id?.meeting_id;
  const slug = m._slug;
  const safeSlug = slug.replace(/[<>:"/\\|?*]/g, "-");
  const filePath = path.join(meetingsDir, `${safeSlug}.md`);

  if (fs.existsSync(filePath) && !values.overwrite) {
    console.error(`Skipping ${safeSlug}.md (already exists)`);
    continue;
  }

  const dt = m.start?.datetime?.slice(0, 16).replace("T", " ") ?? m.start?.date ?? "—";
  const date = (m.start?.datetime ?? m.start?.date ?? "").slice(0, 10);
  const title = m.title ?? "Meeting";
  const attendees = (m.participants ?? []).map((p: any) => p.email_address).filter(Boolean);
  let meetingUrl = `https://app.attio.com/relay-hawk/calls/${meetingId}`;

  // Fetch recording
  let transcriptMd = "_No recording available for this meeting._";
  try {
    const recRes = await attioGet(`/meetings/${meetingId}/call_recordings?limit=1`);
    const rec = recRes.data?.[0];
    if (rec?.status === "completed") {
      const recordingId = rec.id?.call_recording_id;
      if (rec.web_url) meetingUrl = rec.web_url;
      else if (recordingId) meetingUrl = `https://app.attio.com/relay-hawk/calls/${meetingId}/${recordingId}`;
      try {
        const segments = await fetchFullTranscript(attioGet, meetingId, recordingId);
        transcriptMd = segments.length > 0 ? segmentsToMarkdown(segments) : "_Transcript not available_";
      } catch (e) {
        transcriptMd = `_Error fetching transcript: ${e}_`;
      }
    }
  } catch {}

  const content = [
    "---",
    `date: ${date}`,
    `type: meeting`,
    `company: "[[${shortName}]]"`,
    `attio: ${meetingUrl}`,
    "---",
    "",
    `# ${title}`,
    "",
    `**Date:** ${dt}`,
    `**Attendees:** ${attendees.join(", ")}`,
    `**Attio:** [Open in Attio](${meetingUrl})`,
    "",
    "## Transcript",
    "",
    transcriptMd,
    "",
  ].join("\n");

  fs.writeFileSync(filePath, content, "utf8");
  console.error(`Wrote ${safeSlug}.md`);
}

console.log("Done.");
