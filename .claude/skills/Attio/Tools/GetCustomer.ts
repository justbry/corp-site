#!/usr/bin/env bun

/**
 * GetCustomer — Fetches company record, notes, and tasks from Attio CRM.
 *
 * Usage:
 *   bun GetCustomer.ts --company "Acme Corp"
 *
 * Requires ATTIO_API_KEY environment variable.
 * Output: Markdown summary to stdout.
 */

import { parseArgs } from "util";
import { fetchFullTranscript, segmentsToMarkdown } from "./attio-transcript";

const { values } = parseArgs({
  args: Bun.argv.slice(2),
  options: {
    company: { type: "string" },
    meetings: { type: "boolean", default: false },
    "output-dir": { type: "string" },
  },
  strict: true,
});

const apiKey = process.env.ATTIO_API_KEY;
if (!apiKey) {
  console.error(
    "Error: ATTIO_API_KEY not set. Add it to .env or ~/.claude/settings.json under env."
  );
  process.exit(1);
}

const companyName = values.company;
if (!companyName) {
  console.error("Error: --company flag is required.");
  process.exit(1);
}

const BASE = "https://api.attio.com/v2";
const headers = {
  Authorization: `Bearer ${apiKey}`,
  "Content-Type": "application/json",
};

async function attioPost(path: string, body: object) {
  const res = await fetch(`${BASE}${path}`, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Attio API ${path} failed (${res.status}): ${text}`);
  }
  return res.json();
}

async function attioGet(path: string, searchParams?: Record<string, string>) {
  const url = searchParams
    ? `${BASE}${path}?${new URLSearchParams(searchParams).toString()}`
    : `${BASE}${path}`;
  const res = await fetch(url, { headers });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Attio API ${path} failed (${res.status}): ${text}`);
  }
  return res.json();
}

// --- Resolve workspace members ---

type Member = { id: string; name: string };
const membersRes = await attioGet("/workspace_members");
const members: Member[] = (membersRes.data ?? []).map((m: any) => ({
  id: m.id?.workspace_member_id ?? m.id,
  name: `${m.first_name} ${m.last_name}`.trim(),
}));

function memberName(actorId: string | null): string {
  if (!actorId) return "—";
  return members.find((m) => m.id === actorId)?.name ?? actorId;
}

// --- Find company ---

const companyQuery = await attioPost("/objects/companies/records/query", {
  filter: { name: { $contains: companyName } },
});

const records = companyQuery.data ?? [];
if (records.length === 0) {
  console.error(`Company "${companyName}" not found in Attio.`);
  process.exit(1);
}

const company = records[0];
const companyId = company.id?.record_id ?? company.id;
const v = company.values;

// --- Attribute helpers ---

function textVal(slug: string): string {
  const entry = v[slug]?.[0];
  if (!entry) return "—";
  if (entry.value !== undefined) return String(entry.value);
  if (entry.option?.title) return entry.option.title;
  if (entry.domain) return entry.domain;
  return "—";
}

function selectVal(slug: string): string {
  const entry = v[slug]?.[0];
  return entry?.option?.title ?? "—";
}

function multiSelectVal(slug: string): string {
  const entries = v[slug] ?? [];
  const titles = entries.map((e: any) => e.option?.title).filter(Boolean);
  return titles.length > 0 ? titles.join(", ") : "—";
}

function actorVal(slug: string): string {
  const entry = v[slug]?.[0];
  if (!entry) return "—";
  return memberName(entry.referenced_actor_id);
}

function interactionVal(slug: string): { date: string; type: string; owner: string } | null {
  const entry = v[slug]?.[0];
  if (!entry?.interacted_at) return null;
  return {
    date: new Date(entry.interacted_at).toISOString().split("T")[0],
    type: entry.interaction_type ?? "—",
    owner: memberName(entry.owner_actor?.id ?? null),
  };
}

// --- Extract fields ---

const name = textVal("name");
const description = textVal("description");
const domain = textVal("domains");
const arrRange = selectVal("estimated_arr_usd");
const employees = selectVal("employee_range");
const connectionStrength = selectVal("strongest_connection_strength");
const strongestConnection = actorVal("strongest_connection_user");
const categories = multiSelectVal("categories");

const lastInteraction = interactionVal("last_interaction");
const nextInteraction = interactionVal("next_interaction");
const lastEmail = interactionVal("last_email_interaction");
const nextMeeting = interactionVal("next_calendar_interaction");

// --- Fetch notes ---

let notes: any[] = [];
try {
  const notesRes = await attioGet(
    `/notes?parent_object=companies&parent_record_id=${companyId}`
  );
  notes = (notesRes.data ?? []).slice(0, 10);
} catch {
  // Notes endpoint may not be available
}

// --- Fetch meetings (paginate to get all for company) ---

let meetings: any[] = [];
try {
  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 86400000).toISOString();
  const sixtyDaysOut = new Date(now.getTime() + 60 * 86400000).toISOString();
  let nextCursor: string | null = null;
  do {
    const params: Record<string, string> = {
      linked_object: "companies",
      linked_record_id: companyId,
      sort: "start_desc",
      limit: "50",
      ends_from: thirtyDaysAgo,
      starts_before: sixtyDaysOut,
    };
    if (nextCursor) params.cursor = nextCursor;
    const meetingsRes = await attioGet("/meetings", params);
    const page = meetingsRes.data ?? [];
    meetings = meetings.concat(page);
    nextCursor = meetingsRes.pagination?.next_cursor ?? null;
  } while (nextCursor);

  // Fetch call recordings for past meetings to find which have transcripts
  const pastOnly = meetings.filter((m: any) => new Date(m.start?.datetime ?? m.start?.date) <= new Date());
  await Promise.all(
    pastOnly.map(async (m: any) => {
      try {
        const recRes = await attioGet(`/meetings/${m.id.meeting_id}/call_recordings?limit=1`);
        const rec = recRes.data?.[0];
        if (rec?.status === "completed") {
          m._recording_url = rec.web_url;
          m._call_recording_id = rec.id.call_recording_id;
        }
      } catch {}
    })
  );
} catch {
  // Meetings endpoint may not be available
}

// --- Fetch tasks ---

let tasks: any[] = [];
try {
  const tasksRes = await attioGet(
    `/tasks?linked_object=companies&linked_record_id=${companyId}`
  );
  tasks = (tasksRes.data ?? []).filter(
    (t: any) => !t.is_completed && t.status !== "completed"
  );
} catch {
  // Tasks endpoint may not be available
}

// --- Build markdown ---

// --- Derive short name (strip common suffixes) and filename ---

const suffixes = [" Inc.", " Inc", " LLC", " Ltd.", " Ltd", " Corp.", " Corp", " Co.", " Co", " Limited", " GmbH", " AG", " S.A.", " PLC"];
let shortName = name;
for (const s of suffixes) {
  if (shortName.endsWith(s)) {
    shortName = shortName.slice(0, -s.length).trim();
    break;
  }
}
// Filename: collapse spaces, keep it clean
const fileName = shortName.replace(/\s+/g, "");

const lines: string[] = [];

// Frontmatter with full name as alias (if different from short name)
lines.push("---");
if (name !== shortName) {
  lines.push("aliases:");
  lines.push(`  - ${name}`);
}
lines.push("---");
lines.push("");
lines.push(`# ${name}`);
lines.push("");
if (description !== "—") {
  lines.push(`> ${description.slice(0, 300)}`);
  lines.push("");
}

// Status
lines.push("## Status");
lines.push("");
lines.push("| Field | Value |");
lines.push("|-------|-------|");
lines.push(`| **Domain** | ${domain} |`);
lines.push(`| **Estimated ARR** | ${arrRange} |`);
lines.push(`| **Employees** | ${employees} |`);
lines.push(`| **Categories** | ${categories} |`);
lines.push(`| **Connection Strength** | ${connectionStrength} (${strongestConnection}) |`);
if (lastInteraction) {
  lines.push(`| **Last Interaction** | ${lastInteraction.type} on ${lastInteraction.date} (${lastInteraction.owner}) |`);
}
if (lastEmail) {
  lines.push(`| **Last Email** | ${lastEmail.date} (${lastEmail.owner}) |`);
}
if (nextMeeting) {
  lines.push(`| **Next Meeting** | ${nextMeeting.date} (${nextMeeting.owner}) |`);
}
lines.push("");

// Meetings
const now = new Date();
const pastMeetings = meetings.filter((m: any) => new Date(m.start?.datetime ?? m.start?.date) <= now);
const upcomingMeetings = meetings.filter((m: any) => new Date(m.start?.datetime ?? m.start?.date) > now);

function meetingDate(m: any): string {
  return (m.start?.datetime?.slice(0, 10) ?? m.start?.date ?? "unknown");
}

const slugCounts = new Map<string, number>();
function meetingNoteSlug(m: any): string {
  const base = `${meetingDate(m)}-Meeting`;
  const count = (slugCounts.get(base) ?? 0) + 1;
  slugCounts.set(base, count);
  return count > 1 ? `${base}-${count}` : base;
}

// Pre-assign slugs for all meetings so they're stable
for (const m of [...meetings]) {
  (m as any)._slug = meetingNoteSlug(m);
}

function formatMeeting(m: any): string {
  const dt = m.start?.datetime?.slice(0, 16).replace("T", " ") ?? m.start?.date ?? "—";
  const attendees = (m.participants ?? [])
    .map((p: any) => p.email_address)
    .filter(Boolean)
    .join(", ");
  const title = m.title ?? "Meeting";
  const slug = m._slug ?? meetingNoteSlug(m);
  const meetingUrl = `https://app.attio.com/relay-hawk/calls/${m.id.meeting_id}`;
  const recording = m._recording_url ? ` · [transcript](${m._recording_url})` : "";
  return `- **${dt}** — [[${slug}|${title}]]${recording} (${attendees})`;
}

if (upcomingMeetings.length > 0) {
  lines.push("## Upcoming Meetings");
  lines.push("");
  for (const m of upcomingMeetings.reverse()) {
    lines.push(formatMeeting(m));
  }
  lines.push("");
}

if (pastMeetings.length > 0) {
  lines.push("## Recent Meetings");
  lines.push("");
  for (const m of pastMeetings) {
    lines.push(formatMeeting(m));
  }
  lines.push("");
}

// Recent Notes
if (notes.length > 0) {
  lines.push("## Notes");
  lines.push("");
  for (const note of notes) {
    const date = note.created_at
      ? new Date(note.created_at).toISOString().split("T")[0]
      : "—";
    const title = note.title || "Note";
    const bodyPreview = (note.content_plaintext || note.body || "")
      .slice(0, 200)
      .replace(/\n/g, " ");
    lines.push(`### ${date} — ${title}`);
    lines.push("");
    lines.push(bodyPreview || "_No content_");
    lines.push("");
  }
}

// Open Tasks
if (tasks.length > 0) {
  lines.push("## Open Tasks");
  lines.push("");
  for (const task of tasks) {
    const due = task.deadline
      ? new Date(task.deadline).toISOString().split("T")[0]
      : "no due date";
    const assignee = task.assignees?.[0]?.full_name ?? "unassigned";
    lines.push(
      `- [ ] ${task.content ?? task.title ?? "Task"} (${assignee}, ${due})`
    );
  }
  lines.push("");
}

if (meetings.length === 0 && notes.length === 0 && tasks.length === 0) {
  lines.push("## Activity");
  lines.push("");
  lines.push("_No recent meetings, notes, or open tasks found._");
  lines.push("");
}

lines.push("---");
lines.push(`_Last updated: ${new Date().toISOString().split("T")[0]}_`);

console.log(lines.join("\n"));

// --- Generate meeting note files when --meetings flag is set ---

if (values.meetings) {
  for (const m of pastMeetings) {
    const slug = m._slug ?? meetingNoteSlug(m);
    const dt = m.start?.datetime?.slice(0, 16).replace("T", " ") ?? m.start?.date ?? "—";
    const title = m.title ?? "Meeting";
    const meetingUrl = `https://app.attio.com/relay-hawk/calls/${m.id.meeting_id}`;
    const attendees = (m.participants ?? [])
      .map((p: any) => p.email_address)
      .filter(Boolean);

    // Fetch transcript if recording exists (full pagination via cursor)
    let transcriptSection = "";
    if (m._call_recording_id) {
      let transcriptText = "_Transcript not available_";
      try {
        const segments = await fetchFullTranscript(attioGet, m.id.meeting_id, m._call_recording_id);
        if (segments.length > 0) transcriptText = segmentsToMarkdown(segments);
      } catch {}

      transcriptSection = "\n## Transcript\n\n" + transcriptText;
    } else {
      transcriptSection = "\n## Transcript\n\n_No recording available for this meeting._";
    }

    const noteLines: string[] = [];
    noteLines.push("---");
    noteLines.push(`date: ${meetingDate(m)}`);
    noteLines.push(`type: meeting`);
    noteLines.push(`company: "[[${shortName}]]"`);
    noteLines.push(`attio: ${meetingUrl}`);
    noteLines.push("---");
    noteLines.push("");
    noteLines.push(`# ${title}`);
    noteLines.push("");
    noteLines.push(`**Date:** ${dt}`);
    noteLines.push(`**Attendees:** ${attendees.join(", ")}`);
    noteLines.push(`**Attio:** [Open in Attio](${meetingUrl})`);
    noteLines.push(transcriptSection);
    noteLines.push("");

    const content = noteLines.join("\n");
    const outputDir = values["output-dir"];
    if (outputDir) {
      const fs = await import("fs");
      const pathMod = await import("path");
      const meetingsDir = pathMod.join(outputDir, "Meetings");
      fs.mkdirSync(meetingsDir, { recursive: true });
      const safeSlug = slug.replace(/[<>:"/\\|?*]/g, "-");
      const filePath = pathMod.join(meetingsDir, `${safeSlug}.md`);
      fs.writeFileSync(filePath, content, "utf8");
      console.error(`Wrote ${filePath}`);
    } else {
      console.error(JSON.stringify({ slug, content }));
    }
  }
}
