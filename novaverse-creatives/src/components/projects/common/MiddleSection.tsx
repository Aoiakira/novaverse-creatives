import "./MiddleSection.css";

interface Props {
  title: React.ReactNode;
  text: React.ReactNode;
}

export default function MiddleSection({ title, text }: Props) {
  return (
    <section className="overview-block">

      <span className="overview-label">
        {title}
      </span>

      

      <p>{text}</p>

    </section>
  );
}