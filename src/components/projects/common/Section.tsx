import "./Section.css";

interface Props {
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export default function Section({
  id,
  className = "",
  children,
}: Props) {
  return (
    <section
      id={id}
      className={`exhibition-section ${className}`}
    >
      <div className="section-container">
        {children}
      </div>
    </section>
  );
}