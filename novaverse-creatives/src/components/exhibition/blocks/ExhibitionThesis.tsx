import type { Exhibit } from "../../../types/exhibit";
import "./ExhibitionThesis.css";

interface Props {
  exhibit: Exhibit;
}

export default function ExhibitionThesis({ exhibit }: Props) {
  return (
    <section className="exhibition-thesis">

      <div className="thesis-id">
        {exhibit.thesis.id}
      </div>

      <div className="thesis-label">
        {exhibit.thesis.label}
      </div>

      <blockquote>
        “{exhibit.thesis.statement}”
      </blockquote>

    </section>
  );
}