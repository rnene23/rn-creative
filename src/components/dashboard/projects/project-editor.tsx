"use client";

import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { DocumentEditor } from "@/components/dashboard/editor/document-editor";
import type { ImageFile } from "@/components/dashboard/editor/image-picker";
import { DashButton } from "@/components/dashboard/ui";
import { projectSections } from "@/lib/dashboard/schema";

type StoredProjects = { showWorkDetails: boolean; items: ({ slug: string; title: string } & Record<string, unknown>)[] };

/** One project: the projects file, edited at this entry. Delete saves at once; a new slug moves to its new address. */
export function ProjectEditor({ initial, hash, index, images, tab, published }: { initial: StoredProjects; hash: string; index: number; images: ImageFile[]; tab?: string; published: boolean }) {
  const router = useRouter();
  const project = initial.items[index];

  const onSaved = useCallback(
    (value: unknown) => {
      const slug = (value as StoredProjects).items[index]?.slug;
      if (slug && slug !== project.slug) router.replace(`/dashboard/projects/${slug}`);
    },
    [index, project.slug, router],
  );

  return (
    <DocumentEditor
      docKey="projects"
      initial={initial}
      hash={hash}
      base={["items", index]}
      sections={projectSections}
      crumbs={["Projects", project.slug]}
      title={project.title}
      description={`Entry ${index + 1} of ${initial.items.length} on the Work page`}
      initialTab={tab}
      images={images}
      viewHref={published ? `/work/${project.slug}` : "/work"}
      onSaved={onSaved}
      actions={({ draft, saveNow, pending }) => (
        <DashButton
          tone="ghost"
          disabled={pending}
          onClick={async () => {
            if (!window.confirm(`Delete ${project.title}? It is removed from the Work page when you save. Your other unsaved changes here are dropped.`)) return;
            const current = draft as StoredProjects;
            const saved = { ...initial, showWorkDetails: current.showWorkDetails, items: initial.items.filter((_, itemIndex) => itemIndex !== index) };
            const outcome = await saveNow(saved);
            if (outcome.ok) router.push("/dashboard/projects");
          }}
        >
          <Trash2 className="size-4" />
          <span className="max-sm:sr-only">Delete</span>
        </DashButton>
      )}
    />
  );
}
