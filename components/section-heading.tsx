type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
};

export function SectionHeading({ index, eyebrow, title, description, light = false }: SectionHeadingProps) {
  return (
    <div className={`section-heading ${light ? "section-heading--light" : ""}`}>
      <div className="section-index">{index}</div>
      <div className="section-heading__content">
        <div>
          <p className="kicker">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        {description ? <p>{description}</p> : null}
      </div>
    </div>
  );
}
