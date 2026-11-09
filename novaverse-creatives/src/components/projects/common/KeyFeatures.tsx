import "./KeyFeatures.css";

interface Feature {
  title: string;
  heading: string;
  description?: React.ReactNode;
}

interface Props {
  eyebrow?: string;
  title?: string;
  description?: React.ReactNode;
  items: Feature[];
}

export default function KeyFeatures({
  eyebrow,
  title,
  description,
  items,
}: Props) {
  return (
    <section className="key-features">
      {(eyebrow || title || description) && (
        <div className="key-features-header">
          {eyebrow && (
            <span className="key-features-eyebrow">
              {eyebrow}
            </span>
          )}

          {title && <h2>{title}</h2>}

          {description && <p>{description}</p>}
        </div>
      )}

      <div className="key-features-grid">
        {items.map((item, index) => (
          <article
            className="key-feature-card"
            key={index}
          >
            

            <h3>{item.title}</h3>

            <h3>{item.heading}</h3>

            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}