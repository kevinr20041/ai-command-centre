import {
  Bot,
  Clapperboard,
  Search,
  Share2,
  Lightbulb,
  Megaphone,
  Handshake,
  Banknote,
  GraduationCap,
  UserCog,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

/**
 * Maps the free-form `Agent.icon` string to an actual icon component.
 * lucide-react has no YouTube brand icon, so 'youtube' maps to Clapperboard.
 * Unknown keys fall back to a generic Bot icon — new agent types always render something.
 */
export const ICON_MAP: Record<string, LucideIcon> = {
  youtube: Clapperboard,
  search: Search,
  "share-2": Share2,
  lightbulb: Lightbulb,
  megaphone: Megaphone,
  handshake: Handshake,
  banknote: Banknote,
  "graduation-cap": GraduationCap,
  "user-cog": UserCog,
  sparkles: Sparkles,
  bot: Bot,
};

export function getAgentIcon(key: string | undefined): LucideIcon {
  return (key && ICON_MAP[key]) || Bot;
}
