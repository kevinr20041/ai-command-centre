export interface AgentTypeDef {
  type: string;
  label: string;
  icon: string;
  description: string;
}

/**
 * A starter catalogue for the "New Agent" wizard dropdown. `Agent.type` is a
 * free-form string, not an enum backed by this list — picking "Custom" (or
 * typing a new type) works with zero code changes elsewhere in the app.
 */
export const AGENT_TYPE_CATALOGUE: AgentTypeDef[] = [
  { type: "youtube", label: "YouTube Agent", icon: "youtube", description: "Researches, scripts and tracks video production." },
  { type: "social", label: "Social Media Agent", icon: "share-2", description: "Drafts and schedules social posts." },
  { type: "research", label: "Research Agent", icon: "search", description: "Scans markets and sources for opportunities." },
  { type: "business-idea", label: "Business Idea Agent", icon: "lightbulb", description: "Explores and validates new venture ideas." },
  { type: "marketing", label: "Marketing Agent", icon: "megaphone", description: "Plans campaigns and marketing copy." },
  { type: "sales", label: "Sales Agent", icon: "handshake", description: "Tracks leads and outreach opportunities." },
  { type: "finance", label: "Finance Agent", icon: "banknote", description: "Monitors revenue, costs and cash flow." },
  { type: "learning", label: "Learning Agent", icon: "graduation-cap", description: "Curates learning material toward a goal." },
  { type: "personal-assistant", label: "Personal Assistant Agent", icon: "user-cog", description: "Handles day-to-day admin and reminders." },
  { type: "custom", label: "Custom Agent", icon: "sparkles", description: "Define your own purpose from scratch." },
];

export function getAgentTypeDef(type: string): AgentTypeDef {
  return (
    AGENT_TYPE_CATALOGUE.find((t) => t.type === type) ?? {
      type,
      label: type,
      icon: "bot",
      description: "",
    }
  );
}
