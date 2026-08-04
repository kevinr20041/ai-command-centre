"use client";

import { useState } from "react";
import Tabs from "@/components/ui/Tabs";
import IdentitySection from "@/components/agents/sections/IdentitySection";
import IntelligenceSection from "@/components/agents/sections/IntelligenceSection";
import OperationsSection from "@/components/agents/sections/OperationsSection";
import AnalyticsSection from "@/components/agents/sections/AnalyticsSection";
import ConnectionsSection from "@/components/agents/sections/ConnectionsSection";
import { getExtension } from "@/components/agents/extensions/registry";
import type { Agent, MemoryEntry, PerformanceMetric, ScheduleEntry, Task } from "@/lib/types";

interface AgentProfileTabsProps {
  agent: Agent;
  tasks: Task[];
  schedule: ScheduleEntry[];
  memory: MemoryEntry[];
  metrics: PerformanceMetric[];
}

export default function AgentProfileTabs({ agent, tasks, schedule, memory, metrics }: AgentProfileTabsProps) {
  const extension = getExtension(agent.type);
  const baseTabs = [
    { key: "operations", label: "Operations" },
    { key: "identity", label: "Identity" },
    { key: "intelligence", label: "Intelligence" },
    { key: "analytics", label: "Analytics" },
    { key: "connections", label: "Connections" },
  ];
  const tabs = extension?.configTabComponent
    ? [{ key: "config", label: extension.configTabLabel ?? "Config" }, ...baseTabs]
    : baseTabs;

  const [active, setActive] = useState(tabs[0].key);
  const ConfigTab = extension?.configTabComponent;

  return (
    <div>
      <Tabs tabs={tabs} active={active} onChange={setActive} layoutId="agent-profile-tab" />
      <div className="mt-5">
        {active === "config" && ConfigTab && <ConfigTab agent={agent} />}
        {active === "operations" && (
          <OperationsSection agent={agent} tasks={tasks} schedule={schedule} ExtensionComponent={extension?.operationsExtra} />
        )}
        {active === "identity" && <IdentitySection agent={agent} />}
        {active === "intelligence" && <IntelligenceSection agent={agent} memory={memory} />}
        {active === "analytics" && <AnalyticsSection metrics={metrics} memory={memory} />}
        {active === "connections" && <ConnectionsSection connections={agent.connections} />}
      </div>
    </div>
  );
}
