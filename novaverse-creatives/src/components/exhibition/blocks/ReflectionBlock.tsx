import "./ReflectionBlock.css";

interface Props {
  title: string;
  text: string;
}

export default function ReflectionBlock({ title, text }: Props) {
  return (
    <section className="reflection-block">

      <span className="reflection-label">
        Reflection
      </span>

      <h3>{title}</h3>

      <p>{text}</p>

    </section>
  );
}
