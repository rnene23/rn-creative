import { Suspense } from "react";
import { EditorSkeleton } from "@/components/dashboard/editor-skeleton";
import { Overview } from "@/components/dashboard/overview";
import { getDashboardStats } from "@/lib/dashboard/stats";

export const metadata = { title: "Overview · Dashboard" };

async function Loaded() {
  const stats = await getDashboardStats();
  return <Overview stats={stats} now={new Date()} />;
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<EditorSkeleton />}>
      <Loaded />
    </Suspense>
  );
}
