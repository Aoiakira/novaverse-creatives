import "./Hero.css";
import type { Exhibit } from "../../../types/exhibit";

interface Props {
  exhibit: Exhibit;
}

export default function Hero({ exhibit }: Props) {
  return (
    <section className="hero">

      <div className="hero-copy">

        <span className="hero-id">
          {exhibit.id}
        </span>

        <span className="hero-label">
          EXHIBIT
        </span>

        <h1>
          {exhibit.title}
        </h1>

        <p>
          {exhibit.category}
        </p>

      </div>

      <figure className="hero-image">

        <img
          src={exhibit.hero.src}
          alt={exhibit.hero.alt}
        />

      </figure>

    </section>
  );
}