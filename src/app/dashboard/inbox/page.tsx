import { Suspense } from "react";
import { EditorSkeleton } from "@/components/dashboard/editor-skeleton";
import { InboxView } from "@/components/dashboard/inbox/inbox-view";
import { getInbox } from "@/lib/inbox";
import { mailConfigured } from "@/lib/mail";

export const metadata = { title: "Inbox · Dashboard" };

async function Loaded({ searchParams }: { searchParams: PageProps<"/dashboard/inbox">["searchParams"] }) {
  const [result, params] = await Promise.all([getInbox(), searchParams]);
  const id = typeof params.m === "string" ? params.m : undefined;
  return <InboxView result={result} initialId={id} canSend={mailConfigured()} />;
}

/** The inbox (2027-01-03): the messages the site's forms saved to Supabase. Dev only, as the whole dashboard. */
export default function InboxPage({ searchParams }: PageProps<"/dashboard/inbox">) {
  return (
    <Suspense fallback={<EditorSkeleton />}>
      <Loaded searchParams={searchParams} />
    </Suspense>
  );
}
