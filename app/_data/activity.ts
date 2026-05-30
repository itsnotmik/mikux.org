export type ActivityType = "project" | "deployment" | "lab" | "article" | "update";

export interface ActivityItem {
  id: string;
  type: ActivityType;
  description: string;
  date: string;
  link?: string;
}

export const activity: ActivityItem[] = [
  { id: "1", type: "deployment", description: "Deployed mikux.org v1.0.0", date: "2026-05-28", link: "/live/mikux-org" },
  { id: "2", type: "lab", description: "Added Homelab v2 to lab", date: "2026-05-20", link: "/lab" },
  { id: "3", type: "project", description: "Updated LLM Experiments with new prompting tests", date: "2026-05-25", link: "/projects/llm-experiments" },
  { id: "4", type: "update", description: "Homelab Monitor v0.4.1 — fixed WebSocket reconnect", date: "2026-05-10", link: "/live/homelab" },
  { id: "5", type: "lab", description: "Started planning Terminal Portfolio feature", date: "2026-05-01", link: "/lab" },
  { id: "6", type: "project", description: "CLI Toolkit — added new batch rename utility", date: "2026-04-22", link: "/projects/cli-tools" },
  { id: "7", type: "lab", description: "Started AI Commit Helper in development", date: "2026-04-10", link: "/lab" },
];
