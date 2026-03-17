/**
 * Shared Attio transcript helpers: cursor pagination and segment-to-markdown.
 * Used by GetCustomer.ts and FetchMeetingTranscript.ts.
 */

export type AttioGet = (
  path: string,
  searchParams?: Record<string, string>
) => Promise<{ data?: { transcript?: any[] }; pagination?: { next_cursor?: string | null } }>;

/** Fetch all transcript segments via cursor pagination (query param is `cursor`). */
export async function fetchFullTranscript(
  attioGet: AttioGet,
  meetingId: string,
  callRecordingId: string
): Promise<any[]> {
  const path = `/meetings/${meetingId}/call_recordings/${callRecordingId}/transcript`;
  const segments: any[] = [];
  let cursor: string | null = null;
  do {
    const res = cursor ? await attioGet(path, { cursor }) : await attioGet(path);
    segments.push(...(res.data?.transcript ?? []));
    cursor = res.pagination?.next_cursor ?? null;
  } while (cursor);
  return segments;
}

/** Convert word-level segments to speaker-turn markdown. */
export function segmentsToMarkdown(segments: any[]): string {
  const turns: { speaker: string; start: number; words: string[] }[] = [];
  for (const s of segments) {
    const speaker = s.speaker?.name ?? "Unknown";
    const last = turns[turns.length - 1];
    if (last && last.speaker === speaker) {
      last.words.push(s.speech);
    } else {
      turns.push({ speaker, start: s.start_time ?? 0, words: [s.speech] });
    }
  }
  const fmtTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };
  return turns
    .map((t) => `**${t.speaker}** [${fmtTime(t.start)}]\n${t.words.join(" ")}`)
    .join("\n\n");
}
