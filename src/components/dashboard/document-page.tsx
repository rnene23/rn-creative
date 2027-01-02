import { Suspense } from "react";
import { DocumentEditor } from "@/components/dashboard/editor/document-editor";
import { EditorSkeleton } from "@/components/dashboard/editor-skeleton";
import { documents, type DocumentKey } from "@/lib/dashboard/schema";
import { listImages, readDocument } from "@/lib/dashboard/store";

type Search = Promise<Record<string, string | string[] | undefined>>;

async function Loaded({ docKey, crumbs, searchParams }: { docKey: DocumentKey; crumbs: string[]; searchParams: Search }) {
  const [stored, images, params] = await Promise.all([readDocument(docKey), listImages(), searchParams]);
  const spec = documents[docKey];
  const tab = typeof params.tab === "string" ? params.tab : undefined;
  return (
    <DocumentEditor
      docKey={docKey}
      initial={stored.value}
      hash={stored.hash}
      sections={spec.sections}
      crumbs={crumbs}
      title={spec.title}
      description={spec.description}
      initialTab={tab}
      images={images}
      viewHref={spec.href}
    />
  );
}

/** A page editor: the file and the image list load on request, inside Suspense (Cache Components). */
export function DocumentPage({ docKey, crumbs, searchParams }: { docKey: DocumentKey; crumbs: string[]; searchParams: Search }) {
  return (
    <Suspense fallback={<EditorSkeleton />}>
      <Loaded docKey={docKey} crumbs={crumbs} searchParams={searchParams} />
    </Suspense>
  );
}
