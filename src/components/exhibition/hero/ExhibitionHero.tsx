import "./ExhibitionHero.css";
import type { Exhibit } from "../../../types/exhibit";

interface Props {
  exhibit: Exhibit;
}

export default function ExhibitionHero({ exhibit }: Props) {
  return (
    <section className="exhibit-hero">

      <a href="/work" className="hero-back">
        &larr; Return to Archive
      </a>

      <div className="hero-header">

        <span className="hero-id">
          {exhibit.id}
        </span>

        <h1 className="hero-title">
          {exhibit.title}
        </h1>

        <div className="hero-meta">

          <span>{exhibit.category}</span>

          <span>•</span>

          <span>{exhibit.year}</span>

        </div>

        <p className="hero-description">

          {exhibit.descriptions.medium}

        </p>

      </div>

    </section>
  );
}