import { FolderKanban, House, Inbox, LayoutGrid, Mail, Settings2, UserRound, type LucideIcon } from "lucide-react";

export type DashNavItem = { id: string; label: string; href: string; icon: LucideIcon; group: "workspace" | "pages" };

/** The dashboard's places, in order: the rail, the sidebar and the search menu all read this. */
export const dashNav: DashNavItem[] = [
  { id: "overview", label: "Overview", href: "/dashboard", icon: LayoutGrid, group: "workspace" },
  { id: "projects", label: "Projects", href: "/dashboard/projects", icon: FolderKanban, group: "workspace" },
  { id: "inbox", label: "Inbox", href: "/dashboard/inbox", icon: Inbox, group: "workspace" },
  { id: "home", label: "Home", href: "/dashboard/home", icon: House, group: "pages" },
  { id: "about", label: "About", href: "/dashboard/about", icon: UserRound, group: "pages" },
  { id: "contact", label: "Contact", href: "/dashboard/contact", icon: Mail, group: "pages" },
  { id: "settings", label: "Settings", href: "/dashboard/settings", icon: Settings2, group: "workspace" },
];

/** The nav item a path belongs to: the longest href it starts with. */
export function activeNav(pathname: string) {
  return [...dashNav].sort((a, b) => b.href.length - a.href.length).find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`))?.id ?? "overview";
}
