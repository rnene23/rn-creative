import type { Metadata } from "next";
import { projectCategories, projects } from "@/content/projects";
import { PageHeader } from "@/components/pages/page-header";
import { WorkGrid } from "@/components/pages/work-grid";
import { ContactCta } from "@/components/sections/contact-cta";
import { PageTransition } from "@/components/motion/page-transition";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected UX/UI, web and branding projects by Randy Nene.",
};

export default function WorkPage() {
  return (
    <PageTransition>
      <PageHeader
        id="work-title"
        eyebrow="Work"
        title="Selected work"
        intro="A selection of my UX/UI, web and branding work. Filter by type, or open a project for the full case study."
      />
      <section aria-labelledby="work-title" className="mt-12">
        <WorkGrid projects={projects} categories={projectCategories} />
      </section>
      <ContactCta />
    </PageTransition>
  );
}
