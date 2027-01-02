/** The editor's place while the file loads. */
export function EditorSkeleton() {
  return (
    <div aria-hidden="true" className="mx-auto flex max-w-6xl flex-col gap-4">
      <span className="h-3 w-40 rounded-full bg-dash-inset" />
      <span className="h-8 w-64 rounded-md bg-dash-inset" />
      <span className="mt-4 h-9 w-full rounded-md bg-dash-inset/50" />
      <div className="grid gap-4 xl:grid-cols-2">
        <span className="h-64 rounded-card bg-white/60" />
        <span className="h-64 rounded-card bg-white/60" />
      </div>
    </div>
  );
}
