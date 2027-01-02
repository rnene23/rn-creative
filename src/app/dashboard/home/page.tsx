import { DocumentPage } from "@/components/dashboard/document-page";

export const metadata = { title: "Home · Dashboard" };

export default function HomeEditorPage({ searchParams }: PageProps<"/dashboard/home">) {
  return <DocumentPage docKey="home" crumbs={["Pages", "Home"]} searchParams={searchParams} />;
}
