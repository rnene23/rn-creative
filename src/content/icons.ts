import {
  Briefcase,
  ClipboardCheck,
  CodeXml,
  Compass,
  Globe,
  Grid2x2Plus,
  Handshake,
  Layers,
  LayoutDashboard,
  Lightbulb,
  Map as MapIcon,
  Megaphone,
  MessagesSquare,
  MonitorSmartphone,
  Palette,
  PenTool,
  Rocket,
  Search,
  Shapes,
  Smartphone,
  Sparkles,
  Target,
  Telescope,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/**
 * The icons content can name (content/data/*.json stores the name, e.g. "Palette"). The dashboard offers exactly
 * these, so add an icon here to make it available there.
 */
export const contentIcons = {
  Briefcase,
  ClipboardCheck,
  CodeXml,
  Compass,
  Globe,
  Grid2x2Plus,
  Handshake,
  Layers,
  LayoutDashboard,
  Lightbulb,
  Map: MapIcon,
  Megaphone,
  MessagesSquare,
  MonitorSmartphone,
  Palette,
  PenTool,
  Rocket,
  Search,
  Shapes,
  Smartphone,
  Sparkles,
  Target,
  Telescope,
  Users,
  Workflow,
} satisfies Record<string, LucideIcon>;

export type ContentIconName = keyof typeof contentIcons;

export const contentIconNames = Object.keys(contentIcons) as ContentIconName[];

/** The icon for a stored name; an unknown name falls back to Shapes rather than breaking the page. */
export function contentIcon(name: string): LucideIcon {
  return contentIcons[name as ContentIconName] ?? Shapes;
}
