import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EditorSkeleton } from "@/components/dashboard/editor-skeleton";
import { ProjectEditor } from "@/components/dashboard/projects/project-editor";
import { listImages, readDocument } from "@/lib/dashboard/store";

export const metadata = { title: "Project · Dashboard" };

type StoredProjects = Parameters<typeof ProjectEditor>[0]["initial"];
type Props = PageProps<"/dashboard/projects/[slug]">;

async function Editor({ params, searchParams }: Props) {
  const [{ slug }, query, stored, images] = await Promise.all([params, searchParams, readDocument<StoredProjects>("projects"), listImages()]);
  const index = stored.value.items.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  return (
    <ProjectEditor
      // A fresh editor per project, so moving between projects never carries a draft across.
      key={slug}
      initial={stored.value}
      hash={stored.hash}
      index={index}
      images={images}
      tab={typeof query.tab === "string" ? query.tab : undefined}
      published={stored.value.showWorkDetails}
    />
  );
}

/** params and searchParams are read inside Suspense (see "Read params inside Suspense" in docs/design-system.md). */
export default function ProjectEditorPage(props: Props) {
  return (
    <Suspense fallback={<EditorSkeleton />}>
      <Editor {...props} />
    </Suspense>
  );
}
