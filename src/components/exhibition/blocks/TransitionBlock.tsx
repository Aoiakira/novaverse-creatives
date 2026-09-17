import "./TransitionBlock.css";

interface Props {
  label: string;
  statement: string;
}

export default function TransitionBlock({
  label,
  statement,
}: Props) {
  return (
    <section className="transition-block">

      <div className="transition-line" />

      <span>{label}</span>

      <blockquote>

        {statement}

      </blockquote>

      <div className="transition-line" />

    </section>
  );
}