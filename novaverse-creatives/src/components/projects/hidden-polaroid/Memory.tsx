import "./HiddenPolaroid.css";
import ImageSection from "../common/ImageSection";

export default function Memory() {
  return (
    <section className="hp-section hp-memory-context">

      <div className="hp-section-number">
        14 / MEMORY
      </div>

      <div className="hp-memory-context-grid">

        <div>

          <p className="hp-eyebrow">
            THE EXPERIENCE AFTER THE EXPERIENCE
          </p>

          <h2>
            Every journey
            <br />
            leaves something behind.
          </h2>

        </div>


        <div>

          <p className="hp-copy">
            The Polaroid memory feature transforms exploration into something
            personal and tangible.
          </p>

          <p className="hp-copy">
            Travellers can preserve moments from their journey as visual
            keepsakes rather than simply completing a list of destinations.
          </p>

        </div>

      </div>


      <div className="hp-memory-card">

        <div className="hp-media-placeholder">
          <span>
            MEMORY CAPTURE
          </span>

          <p>
            <figure className="hp-memory-panel hp-memory-panel--ui">
  
                              <div className="hp-memory-image">
                                <ImageSection
                                  image="/images/exhibits/hidden-polaroid/memory.webp"
                                  alt="Hidden Polaroid Wireframes"
                                />
                              </div>
                    
                            </figure>
          </p>
        </div>

      </div>

    </section>
  );
}