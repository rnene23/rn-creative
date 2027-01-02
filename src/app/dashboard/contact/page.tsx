import { DocumentPage } from "@/components/dashboard/document-page";

export const metadata = { title: "Contact · Dashboard" };

export default function ContactEditorPage({ searchParams }: PageProps<"/dashboard/contact">) {
  return <DocumentPage docKey="contact" crumbs={["Pages", "Contact"]} searchParams={searchParams} />;
}
