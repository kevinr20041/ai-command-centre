import type { LucideProps } from "lucide-react";
import { getAgentIcon } from "@/components/ui/icon-map";

interface AgentIconProps extends LucideProps {
  icon: string | undefined;
}

/**
 * Renders an agent's icon by key. Centralizing the ICON_MAP lookup here (instead
 * of `const Icon = getAgentIcon(...)` at each call site) is required, not just
 * tidiness — react-hooks/static-components flags a locally-assigned component
 * variable used as a JSX tag as "created during render" everywhere it appears,
 * even though the lookup always resolves to the same stable module-level
 * component. Contained to this one file instead of disabled at every call site.
 */
export default function AgentIcon({ icon, ...props }: AgentIconProps) {
  const Icon = getAgentIcon(icon);
  // eslint-disable-next-line react-hooks/static-components -- stable lookup from a static, module-level icon map, not a fresh component
  return <Icon {...props} />;
}
