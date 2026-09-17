import "./HiddenPolaroid.css";

export default function ExperienceSystem() {
  return (
    <section className="hp-section hp-experience">

      <div className="hp-section-number">
        10 / EXPERIENCE SYSTEM
      </div>

      <div className="hp-section-intro">

        <p className="hp-eyebrow">
          EXPERIENCE DESIGN
        </p>

        <h2>
          From discovery
          <br />
          to journey.
        </h2>

        <p>
          The experience brings place discovery, personalised itinerary
          generation, contextual exploration and memory preservation
          together into a single journey.
        </p>

      </div>


      <div className="hp-experience-features">

        <article>
          <span>01</span>

          <h3>
            Discover
          </h3>

          <p>
            Find lesser-known destinations through cultural categories,
            contextual information and local knowledge.
          </p>
        </article>


        <article>
          <span>02</span>

          <h3>
            Plan
          </h3>

          <p>
            Build a trip around interests, duration, companions, budget
            and personal instructions.
          </p>
        </article>


        <article>
          <span>03</span>

          <h3>
            Experience
          </h3>

          <p>
            Travel through curated packages, active trip information and
            optional local guide support.
          </p>
        </article>


        <article>
          <span>04</span>

          <h3>
            Remember
          </h3>

          <p>
            Transform photographs and moments from the journey into a
            personalised memory artefact.
          </p>
        </article>

      </div>

    </section>
  );
}