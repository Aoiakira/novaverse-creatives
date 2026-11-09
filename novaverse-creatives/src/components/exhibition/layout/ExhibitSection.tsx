import "./StudySection.css";

interface StudySectionProps {
  number: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export default function StudySection({
  number,
  title,
  subtitle,
  children,
}: StudySectionProps) {
  return (
    <section className="study-section">

      <div className="study-header">

        <div className="study-number">
          EXHIBIT {number}
        </div>

        <h2>{title}</h2>

        <p>{subtitle}</p>

      </div>

      <div className="study-content">
        {children}
      </div>

    </section>
  );
}