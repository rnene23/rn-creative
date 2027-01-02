import { DocumentPage } from "@/components/dashboard/document-page";

export const metadata = { title: "Settings · Dashboard" };

export default function SettingsEditorPage({ searchParams }: PageProps<"/dashboard/settings">) {
  return <DocumentPage docKey="site" crumbs={["Settings"]} searchParams={searchParams} />;
}
