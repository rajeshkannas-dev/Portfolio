type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: Props) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      {eyebrow ? (
        <div className="mb-3">
          <span className="badge">{eyebrow}</span>
        </div>
      ) : null}
      <h2 className="text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      {description ? <p className="mt-3 text-pretty text-muted">{description}</p> : null}
    </div>
  );
}

