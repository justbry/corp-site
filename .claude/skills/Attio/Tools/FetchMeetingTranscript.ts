#!/usr/bin/env bun
/**
 * Fetch transcript for one meeting and add/update ## Transcript in an existing markdown file.
 * Usage: bun FetchMeetingTranscript.ts --company "Smiledog" --date 2026-01-13 --file "path/to/Meeting.md"
 */
import { parseArgs } from "util";
import { fetchFullTranscript, segmentsToMarkdown } from "./attio-transcript";
import * as fs from "fs";
import * as path from "path";

const { values } = parseArgs({
  args: Bun.argv.slice(2),
  options: {
    company: { type: "string" },
    date: { type: "string" },
    file: { type: "string" },
  },
  strict: true,
});

const apiKey = process.env.ATTIO_API_KEY;
if (!apiKey) {
  console.error("ATTIO_API_KEY required");
  process.exit(1);
}
const companyName = values.company ?? "";
const meetingDate = values.date ?? "";
const filePath = values.file ?? "";
if (!companyName || !meetingDate || !filePath) {
  console.error("Usage: bun FetchMeetingTranscript.ts --company \"Smiledog\" --date 2026-01-13 --file \"path/to/Meeting.md\"");
  process.exit(1);
}

const BASE = "https://api.attio.com/v2";
const headers = { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" };

async function attioGet(path: string, searchParams?: Record<string, string>) {
  const url = searchParams
    ? `${BASE}${path}?${new URLSearchParams(searchParams).toString()}`
    : `${BASE}${path}`;
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`Attio ${path} failed: ${res.status}`);
  return res.json();
}

async function attioPost(path: string, body: object) {
  const res = await fetch(`${BASE}${path}`, { method: "POST", headers, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`Attio ${path} failed: ${res.status}`);
  return res.json();
}

// Find company
const companyQuery = await attioPost("/objects/companies/records/query", {
  filter: { name: { $contains: companyName } },
});
const company = companyQuery.data?.[0];
if (!company) {
  console.error(`Company "${companyName}" not found`);
  process.exit(1);
}
const companyId = company.id?.record_id ?? company.id;

// Meetings range: year of requested date
const year = meetingDate.slice(0, 4);
const from = `${year}-01-01`;
const to = `${year}-12-31`;
let meetings: any[] = [];
let nextCursor: string | null = null;
do {
  const params: Record<string, string> = {
    linked_object: "companies",
    linked_record_id: companyId,
    sort: "start_desc",
    limit: "50",
    ends_from: from,
    starts_before: to,
  };
  if (nextCursor) params.cursor = nextCursor;
  const res = await attioGet("/meetings", params);
  meetings = meetings.concat(res.data ?? []);
  nextCursor = res.pagination?.next_cursor ?? null;
} while (nextCursor);

const targetDate = meetingDate.replace(/-/g, "");
const meeting = meetings.find((m: any) => {
  const d = (m.start?.datetime ?? m.start?.date ?? "").slice(0, 10).replace(/-/g, "");
  return d === targetDate;
});

if (!meeting) {
  console.error(`No meeting found for ${companyName} on ${meetingDate}`);
  process.exit(1);
}

const meetingId = meeting.id?.meeting_id;
let recordingId: string | null = null;
let meetingUrl = `https://app.attio.com/relay-hawk/calls/${meetingId}`;
try {
  const recRes = await attioGet(`/meetings/${meetingId}/call_recordings?limit=1`);
  const rec = recRes.data?.[0];
  if (rec?.status === "completed") {
    recordingId = rec.id?.call_recording_id ?? null;
    // Use web_url for the deep link if available (includes recording ID)
    if (rec.web_url) meetingUrl = rec.web_url;
    else if (recordingId) meetingUrl = `https://app.attio.com/relay-hawk/calls/${meetingId}/${recordingId}`;
  }
} catch {}

let transcriptMarkdown: string;
if (recordingId) {
  const segments = await fetchFullTranscript(attioGet, meetingId, recordingId);
  transcriptMarkdown = segments.length > 0 ? segmentsToMarkdown(segments) : "_Transcript not available_";
} else {
  transcriptMarkdown = "_No recording available for this meeting._";
}

const transcriptSection = "\n## Transcript\n\n" + transcriptMarkdown + "\n";

// Update file: fix attio URL if broken, insert or replace ## Transcript section
let content = fs.readFileSync(filePath, "utf8");

// Fix empty or wrong attio URL in frontmatter and in **Attio:** link
content = content.replace(/attio: https:\/\/app\.attio\.com\/relay-hawk\/calls\/[^\s\n]*/g, `attio: ${meetingUrl}`);
content = content.replace(/\(\s*https:\/\/app\.attio\.com\/relay-hawk\/calls\/[^)]*\)/g, `(${meetingUrl})`);
// Fix stray "at" on its own line after frontmatter
content = content.replace(/\n---\n(at\n)?# /, "\n---\n\n# ");

// Replace or add Transcript section (lookahead allows end of file without trailing newline)
if (content.includes("## Transcript")) {
  content = content.replace(/\n## Transcript\n\n[\s\S]*?(?=\n## [A-Z]|\n## Notes|$)/, transcriptSection.trimEnd() + "\n");
} else {
  // Insert after **Attio:** line
  const attioLine = content.indexOf("**Attio:**");
  const afterAttio = content.indexOf("\n", attioLine) + 1;
  content = content.slice(0, afterAttio) + transcriptSection + content.slice(afterAttio);
}

fs.writeFileSync(filePath, content, "utf8");
console.log("Updated", filePath, "with transcript from", meetingUrl);
