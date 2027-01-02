import { Suspense } from "react";
import { EditorSkeleton } from "@/components/dashboard/editor-skeleton";
import { ProjectsBoard } from "@/components/dashboard/projects/projects-board";
import { getDashboardStats } from "@/lib/dashboard/stats";
import { readDocument } from "@/lib/dashboard/store";

export const metadata = { title: "Projects · Dashboard" };

type StoredProjects = Parameters<typeof ProjectsBoard>[0]["initial"];

async function Board({ searchParams }: { searchParams: PageProps<"/dashboard/projects">["searchParams"] }) {
  const [stored, stats, params] = await Promise.all([readDocument<StoredProjects>("projects"), getDashboardStats(), searchParams]);
  const service = typeof params.service === "string" ? params.service : null;
  return <ProjectsBoard initial={stored.value} hash={stored.hash} rows={stats.projects} service={service} />;
}

export default function ProjectsPage({ searchParams }: PageProps<"/dashboard/projects">) {
  return (
    <Suspense fallback={<EditorSkeleton />}>
      <Board searchParams={searchParams} />
    </Suspense>
  );
}
