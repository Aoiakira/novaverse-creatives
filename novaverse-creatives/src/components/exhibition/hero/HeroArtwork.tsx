import type { Exhibit } from "../../../types/exhibit";
import "./HeroArtwork.css";

interface Props {
  exhibit: Exhibit;
}

export default function HeroArtwork({ exhibit }: Props) {
  return (
<section className="hero-artwork">

    <div className="hero-frame">

        <div className="hero-scroll">

            <div className="hero-mouse">

                <div className="hero-camera">

                     <img
                          src={exhibit.hero.src}
                          alt={exhibit.hero.alt}
                       />

                </div>

            </div>

        </div>

    </div>

<div className="hero-meta">

    <span>{exhibit.metadata.software.join(" • ")}</span>

    <span>•</span>

    <span>{exhibit.year}</span>

</div>

    </section>
  );
}