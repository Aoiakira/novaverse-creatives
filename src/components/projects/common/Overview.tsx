import "./Overview.css";

interface Props {
  title: React.ReactNode;
  text: React.ReactNode;
}

export default function Overview({ title, text }: Props) {
  return (
    <section className="overview-block">

      <span className="overview-label">
        Overview
      </span>

      <h3>{title}</h3>

      <p>{text}</p>

    </section>
  );
}