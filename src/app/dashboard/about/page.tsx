import { DocumentPage } from "@/components/dashboard/document-page";

export const metadata = { title: "About · Dashboard" };

export default function AboutEditorPage({ searchParams }: PageProps<"/dashboard/about">) {
  return <DocumentPage docKey="about" crumbs={["Pages", "About"]} searchParams={searchParams} />;
}
