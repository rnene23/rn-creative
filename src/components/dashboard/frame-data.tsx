import { cache } from "react";
import { Rail } from "@/components/dashboard/rail";
import { Sidebar, type SidebarData } from "@/components/dashboard/sidebar";
import { documents } from "@/lib/dashboard/schema";
import { getDashboardStats } from "@/lib/dashboard/stats";
import { getUnreadCount } from "@/lib/inbox";

const editorPath = { site: "settings", home: "home", about: "about", contact: "contact", projects: "projects" } as const;

/** Once per request: the rail and the sidebar share it. */
const loadFrame = cache(async () => {
  const [stats, unread] = await Promise.all([getDashboardStats(), getUnreadCount()]);
  const commands: SidebarData["commands"] = [
    { id: "overview", label: "Overview", group: "Page", href: "/dashboard" },
    { id: "projects", label: "Projects", group: "Page", href: "/dashboard/projects", hint: "All work, order and publishing" },
    { id: "inbox", label: "Inbox", group: "Page", href: "/dashboard/inbox", hint: "Messages from the site's forms" },
    ...(["home", "about", "contact", "site"] as const).flatMap((key) =>
      documents[key].sections.map((section) => ({
        id: `${key}-${section.id}`,
        label: `${documents[key].title} · ${section.title}`,
        group: "Section",
        href: `/dashboard/${editorPath[key]}?tab=${section.id}`,
        hint: section.fields.map((field) => field.label).join(", "),
      })),
    ),
    ...stats.projects.map((project) => ({ id: `project-${project.slug}`, label: project.title, group: "Project", href: `/dashboard/projects/${project.slug}`, hint: project.slug })),
  ];
  return {
    stats,
    sidebar: {
      projects: stats.projects.length,
      unread,
      todos: stats.todos.length,
      notes: stats.notes.length,
      showWorkDetails: stats.showWorkDetails,
      lastSaved: stats.lastSaved,
      byService: stats.byService,
      commands,
    } satisfies SidebarData,
  };
});

export async function RailData() {
  const { stats } = await loadFrame();
  return <Rail fill={stats.fields} />;
}

export async function SidebarLoaded() {
  const { sidebar } = await loadFrame();
  return <Sidebar data={sidebar} />;
}
