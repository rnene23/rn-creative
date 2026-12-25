type SectionHeadingProps = {
  id: string;
  title: string;
  intro?: string;
};

/** Centred section title (text-heading) with an optional intro paragraph. */
export function SectionHeading({ id, title, intro }: SectionHeadingProps) {
  return (
    <div className="mx-auto w-[calc(100%-2rem)] max-w-content text-center">
      <h2 id={id} className="text-heading">
        {title}
      </h2>
      {intro ? (
        <p className="mx-auto mt-6 max-w-[42rem] text-body text-muted-foreground">{intro}</p>
      ) : null}
    </div>
  );
}
