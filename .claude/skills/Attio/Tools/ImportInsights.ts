#!/usr/bin/env bun

/**
 * ImportInsights — Import Attio Insights and update customer documentation.
 *
 * Usage:
 *   bun ImportInsights.ts --company "Smiledog" --insights-file ./Data/insights/2026-01-29-proposal.txt
 *   bun ImportInsights.ts --company "Smiledog" --meeting-id "bf7b3c60-1284-4299-9fd2-c45acdf41825"
 *
 * Requires ATTIO_API_KEY environment variable if using --meeting-id.
 * Insights file should contain structured text with sections: Summary, Key Points, Pain Points, Action Items, Use Cases.
 */

import { parseArgs } from "util";
import { readFile, writeFile } from "fs/promises";
import { existsSync } from "fs";
import { join } from "path";

const { values } = parseArgs({
  args: Bun.argv.slice(2),
  options: {
    company: { type: "string" },
    "insights-file": { type: "string" },
    "meeting-id": { type: "string" },
    "meeting-date": { type: "string" },
  },
  strict: true,
});

const companyName = values.company;
if (!companyName) {
  console.error("Error: --company flag is required.");
  process.exit(1);
}

// --- Data structures ---

interface Insights {
  summary: string;
  keyPoints: string[];
  painPoints: string[];
  actionItems: string[];
  useCases: {
    primaryUseCase?: string;
    additionalUseCases?: string[];
    currentSolution?: string;
    painPoints?: string[];
    currentUsage?: string;
    expectedUsage?: string;
    volumeExpectations?: string;
    timeline?: string;
    workflows?: string[];
  };
}

interface Meeting {
  id: string;
  date: string;
  title: string;
}

// --- Fetch Insights from API (if endpoint exists) ---

async function fetchInsights(meetingId: string): Promise<Insights | null> {
  const apiKey = process.env.ATTIO_API_KEY;
  if (!apiKey) {
    console.error("Warning: ATTIO_API_KEY not set. Cannot fetch insights from API.");
    return null;
  }

  const BASE = "https://api.attio.com/v2";
  const headers = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  };

  try {
    // Try undocumented insights endpoint
    const res = await fetch(`${BASE}/meetings/${meetingId}/insights`, { headers });
    if (!res.ok) {
      console.error(`Insights API endpoint not available (${res.status}). Use --insights-file instead.`);
      return null;
    }
    const data = await res.json();
    return parseInsightsJSON(data);
  } catch (e: any) {
    console.error(`Failed to fetch insights: ${e.message}`);
    return null;
  }
}

// --- Parse Insights from JSON (if API returns structured data) ---

function parseInsightsJSON(data: any): Insights {
  return {
    summary: data.summary || "",
    keyPoints: data.key_points || data.keyPoints || [],
    painPoints: data.pain_points || data.painPoints || [],
    actionItems: data.action_items || data.actionItems || [],
    useCases: {
      primaryUseCase: data.use_cases?.primary || data.useCases?.primary,
      additionalUseCases: data.use_cases?.additional || data.useCases?.additional || [],
      currentSolution: data.use_cases?.current_solution || data.useCases?.currentSolution,
      painPoints: data.use_cases?.pain_points || data.useCases?.painPoints || [],
      currentUsage: data.use_cases?.current_usage || data.useCases?.currentUsage,
      expectedUsage: data.use_cases?.expected_usage || data.useCases?.expectedUsage,
      volumeExpectations: data.use_cases?.volume_expectations || data.useCases?.volumeExpectations,
      timeline: data.use_cases?.timeline || data.useCases?.timeline,
      workflows: data.use_cases?.workflows || data.useCases?.workflows || [],
    },
  };
}

// --- Parse Insights from text file ---

function parseInsightsText(text: string): Insights {
  const insights: Insights = {
    summary: "",
    keyPoints: [],
    painPoints: [],
    actionItems: [],
    useCases: {},
  };

  const lines = text.split("\n");
  let currentSection = "";
  let currentContent: string[] = [];

  const finishSection = () => {
    if (currentSection && currentContent.length > 0) {
      const content = currentContent.join("\n").trim();

      if (currentSection === "summary") {
        insights.summary = content;
      } else if (currentSection === "key points") {
        insights.keyPoints = parseListItems(content);
      } else if (currentSection === "pain points") {
        insights.painPoints = parseListItems(content);
      } else if (currentSection === "action items") {
        insights.actionItems = parseListItems(content);
      } else if (currentSection === "use cases" || currentSection === "use cases & usage") {
        insights.useCases = parseUseCases(content);
      }
    }
    currentContent = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();

    // Detect section headers
    const lowerLine = trimmed.toLowerCase();
    if (lowerLine.startsWith("## ") || lowerLine.startsWith("# ")) {
      finishSection();
      currentSection = lowerLine.replace(/^#+\s*/, "");
      continue;
    }

    // Skip empty lines at section boundaries
    if (!trimmed && currentContent.length === 0) continue;

    currentContent.push(line);
  }

  finishSection();

  return insights;
}

function parseListItems(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("-") || line.startsWith("•") || line.startsWith("*"))
    .map((line) => line.replace(/^[-•*]\s*/, "").trim())
    .filter(Boolean);
}

function parseUseCases(text: string): Insights["useCases"] {
  const useCases: Insights["useCases"] = {};

  // Simple keyword extraction
  const lines = text.split("\n");
  let currentKey = "";
  let currentValue: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    const lowerLine = trimmed.toLowerCase();

    // Detect subsection headers
    if (lowerLine.startsWith("**") || lowerLine.startsWith("###")) {
      if (currentKey && currentValue.length > 0) {
        const value = currentValue.join(" ").trim();
        assignUseCaseValue(useCases, currentKey, value);
      }
      currentKey = lowerLine.replace(/^[*#\s]+/, "").replace(/[*:]+$/, "").toLowerCase();
      currentValue = [];
      continue;
    }

    if (trimmed) {
      currentValue.push(trimmed);
    }
  }

  if (currentKey && currentValue.length > 0) {
    const value = currentValue.join(" ").trim();
    assignUseCaseValue(useCases, currentKey, value);
  }

  return useCases;
}

function assignUseCaseValue(useCases: Insights["useCases"], key: string, value: string) {
  if (key.includes("primary") || key.includes("main use case")) {
    useCases.primaryUseCase = value;
  } else if (key.includes("additional") || key.includes("other use cases")) {
    useCases.additionalUseCases = parseListItems(value);
  } else if (key.includes("current solution") || key.includes("existing solution")) {
    useCases.currentSolution = value;
  } else if (key.includes("current usage")) {
    useCases.currentUsage = value;
  } else if (key.includes("expected usage") || key.includes("volume")) {
    useCases.expectedUsage = value;
  } else if (key.includes("volume expectations")) {
    useCases.volumeExpectations = value;
  } else if (key.includes("timeline") || key.includes("rollout")) {
    useCases.timeline = value;
  } else if (key.includes("workflow") || key.includes("features")) {
    useCases.workflows = parseListItems(value);
  }
}

// --- Format Insights as Markdown ---

function formatInsightsMarkdown(insights: Insights, meeting?: Meeting): string {
  const lines: string[] = [];
  const meetingRef = meeting ? ` — [[${meeting.date}-Meeting]]` : "";

  if (insights.summary) {
    lines.push("## Summary");
    lines.push("");
    lines.push(insights.summary);
    if (meeting) {
      lines.push("");
      lines.push(`_Last updated from [[${meeting.date}-Meeting]]_`);
    }
    lines.push("");
  }

  if (insights.keyPoints.length > 0) {
    lines.push("## Key Points");
    lines.push("");
    for (const point of insights.keyPoints) {
      lines.push(`- ${point}`);
    }
    lines.push("");
  }

  if (insights.painPoints.length > 0) {
    lines.push("## Pain Points");
    lines.push("");
    for (const point of insights.painPoints) {
      lines.push(`- ${point}`);
    }
    lines.push("");
  }

  if (Object.keys(insights.useCases).length > 0) {
    lines.push("## Use Cases & Usage");
    lines.push("");

    if (insights.useCases.primaryUseCase) {
      lines.push("### Primary Use Case");
      lines.push(insights.useCases.primaryUseCase);
      lines.push("");
    }

    if (insights.useCases.expectedUsage || insights.useCases.volumeExpectations || insights.useCases.timeline) {
      lines.push("### Expected Usage");
      lines.push("");
      lines.push("| Metric | Estimate | Source |");
      lines.push("|--------|----------|--------|");

      if (insights.useCases.volumeExpectations) {
        lines.push(`| Volume | ${insights.useCases.volumeExpectations} |${meetingRef} |`);
      }
      if (insights.useCases.timeline) {
        lines.push(`| Timeline | ${insights.useCases.timeline} |${meetingRef} |`);
      }
      if (insights.useCases.expectedUsage && !insights.useCases.volumeExpectations) {
        lines.push(`| Usage | ${insights.useCases.expectedUsage} |${meetingRef} |`);
      }
      lines.push("");
    }

    if (insights.useCases.workflows && insights.useCases.workflows.length > 0) {
      lines.push("### Workflows & Features");
      for (const workflow of insights.useCases.workflows) {
        lines.push(`- ${workflow}`);
      }
      lines.push("");
    }

    if (insights.useCases.currentSolution) {
      lines.push("### Current Solution");
      lines.push(insights.useCases.currentSolution);
      lines.push("");
    }
  }

  if (insights.actionItems.length > 0) {
    lines.push("## Action Items");
    lines.push("");
    for (const item of insights.actionItems) {
      lines.push(`- [ ] ${item}${meetingRef}`);
    }
    lines.push("");
    lines.push("_Action items from Attio meeting insights_");
    lines.push("");
  }

  return lines.join("\n");
}

// --- Update customer profile ---

async function updateCustomerProfile(companyName: string, insights: Insights, meeting?: Meeting): Promise<void> {
  // Determine customer file path
  const customerFilePath = join(
    "/Users/rmac/repos/nest/Docs/Internal/Customers",
    companyName,
    `${companyName}.md`
  );

  if (!existsSync(customerFilePath)) {
    console.error(`Error: Customer file not found at ${customerFilePath}`);
    process.exit(1);
  }

  // Read existing file
  const existingContent = await readFile(customerFilePath, "utf-8");

  // Find where to insert insights (after frontmatter and Status/Meetings sections)
  const lines = existingContent.split("\n");
  let insertIndex = 0;
  let inFrontmatter = false;
  let foundStatus = false;
  let foundMeetings = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    // Track frontmatter
    if (line === "---") {
      if (!inFrontmatter) {
        inFrontmatter = true;
      } else {
        inFrontmatter = false;
      }
      continue;
    }

    // Track sections
    if (line.startsWith("## Status")) foundStatus = true;
    if (line.startsWith("## Recent Meetings") || line.startsWith("## Upcoming Meetings")) foundMeetings = true;

    // Find insertion point after Status and Meetings
    if (foundStatus && foundMeetings && line.startsWith("## ")) {
      insertIndex = i;
      break;
    }
  }

  // If we didn't find a good insertion point, insert before "---" footer
  if (insertIndex === 0) {
    for (let i = lines.length - 1; i >= 0; i--) {
      if (lines[i].trim() === "---") {
        insertIndex = i;
        break;
      }
    }
  }

  // Remove existing Insights sections to avoid duplication
  const sectionsToRemove = ["## Summary", "## Key Points", "## Pain Points", "## Use Cases & Usage", "## Action Items"];
  const filteredLines: string[] = [];
  let skipUntilNextSection = false;

  for (const line of lines) {
    if (sectionsToRemove.some((s) => line.trim().startsWith(s))) {
      skipUntilNextSection = true;
      continue;
    }

    if (skipUntilNextSection && line.trim().startsWith("## ")) {
      skipUntilNextSection = false;
    }

    if (!skipUntilNextSection) {
      filteredLines.push(line);
    }
  }

  // Insert new insights
  const insightsMarkdown = formatInsightsMarkdown(insights, meeting);
  const updatedLines = [
    ...filteredLines.slice(0, insertIndex),
    insightsMarkdown,
    ...filteredLines.slice(insertIndex),
  ];

  const updatedContent = updatedLines.join("\n");
  await writeFile(customerFilePath, updatedContent, "utf-8");

  console.log(`✅ Updated ${customerFilePath}`);
  console.log("");
  console.log("Sections added:");
  if (insights.summary) console.log("  - Summary");
  if (insights.keyPoints.length > 0) console.log(`  - Key Points (${insights.keyPoints.length})`);
  if (insights.painPoints.length > 0) console.log(`  - Pain Points (${insights.painPoints.length})`);
  if (Object.keys(insights.useCases).length > 0) console.log("  - Use Cases & Usage");
  if (insights.actionItems.length > 0) console.log(`  - Action Items (${insights.actionItems.length})`);
}

// --- Main ---

async function main() {
  let insights: Insights | null = null;
  let meeting: Meeting | undefined;

  // Try API first if meeting ID provided
  if (values["meeting-id"]) {
    console.log(`Attempting to fetch insights from API for meeting ${values["meeting-id"]}...`);
    insights = await fetchInsights(values["meeting-id"]);

    if (insights) {
      meeting = {
        id: values["meeting-id"],
        date: values["meeting-date"] || new Date().toISOString().split("T")[0],
        title: "Meeting",
      };
    }
  }

  // Fall back to file if API failed or not attempted
  if (!insights && values["insights-file"]) {
    console.log(`Reading insights from file: ${values["insights-file"]}...`);
    const text = await readFile(values["insights-file"], "utf-8");
    insights = parseInsightsText(text);

    // Extract date from filename if not provided
    if (values["meeting-date"]) {
      meeting = {
        id: "",
        date: values["meeting-date"],
        title: "Meeting",
      };
    } else {
      const dateMatch = values["insights-file"].match(/(\d{4}-\d{2}-\d{2})/);
      if (dateMatch) {
        meeting = {
          id: "",
          date: dateMatch[1],
          title: "Meeting",
        };
      }
    }
  }

  if (!insights) {
    console.error("Error: No insights available. Provide --insights-file or --meeting-id.");
    process.exit(1);
  }

  // Update customer profile
  await updateCustomerProfile(companyName, insights, meeting);
}

main();
