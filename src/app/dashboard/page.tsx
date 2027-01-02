import { Suspense } from "react";
import { EditorSkeleton } from "@/components/dashboard/editor-skeleton";
import { Overview } from "@/components/dashboard/overview";
import { getDashboardStats } from "@/lib/dashboard/stats";
import { getInbox } from "@/lib/inbox";

export const metadata = { title: "Overview · Dashboard" };

async function Loaded() {
  const [stats, inbox] = await Promise.all([getDashboardStats(), getInbox()]);
  return <Overview stats={stats} now={new Date()} inbox={inbox} />;
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<EditorSkeleton />}>
      <Loaded />
    </Suspense>
  );
}
