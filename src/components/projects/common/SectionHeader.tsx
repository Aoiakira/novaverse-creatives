import "./SectionHeader.css";

interface Props {
  eyebrow?: string;
  title: string;
  description?: React.ReactNode;
  align?: "left" | "center";
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: Props) {
  return (
    <header className={`section-header ${align}`}>
      {eyebrow && (
        <span className="section-eyebrow">
          {eyebrow}
        </span>
      )}

      <h2>{title}</h2>

      {description && (
        <p>{description}</p>
      )}
    </header>
  );
}