import type { ComponentType } from "react";
import type { Agent, Task } from "@/lib/types";
import YoutubePipelineView from "@/components/agents/extensions/youtube/YoutubePipelineView";
import YoutubeConfigPanel from "@/components/agents/extensions/youtube/YoutubeConfigPanel";

export interface AgentTypeExtension {
  type: string;
  /** Rendered above the standard task lists inside the Operations tab. */
  operationsExtra?: ComponentType<{ agent: Agent; tasks: Task[] }>;
  /** If set, an extra tab is added to the agent profile for type-specific config. */
  configTabLabel?: string;
  configTabComponent?: ComponentType<{ agent: Agent }>;
}

export const agentTypeExtensions: Record<string, AgentTypeExtension> = {
  youtube: {
    type: "youtube",
    operationsExtra: YoutubePipelineView,
    configTabLabel: "Pipeline & Config",
    configTabComponent: YoutubeConfigPanel,
  },
};

export function getExtension(type: string): AgentTypeExtension | undefined {
  return agentTypeExtensions[type];
}
