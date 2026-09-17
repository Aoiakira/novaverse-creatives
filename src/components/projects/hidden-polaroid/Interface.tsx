import ImageSection from "../common/ImageSection";
import "./HiddenPolaroid.css";

export default function Interface() {
  return (
    <section className="hp-section hp-interface">

      <div className="hp-section-number">
        12 / INTERFACE
      </div>

      <div className="hp-section-intro">

        <p className="hp-eyebrow">
          DIGITAL EXPERIENCE
        </p>

        <h2>
          A quieter way
          <br />
          to explore.
        </h2>

        <p>
          The interface brings discovery, itinerary planning and memory-making
          into a cohesive experience designed around exploration rather than
          navigation alone.
        </p>

      </div>


      <div className="hp-interface-media">

        {/* MOBILE APP */}

        <figure className="hp-interface-panel hp-interface-panel--mobile">

          <figcaption>
            <span>01</span>
            <strong>Mobile application</strong>
          </figcaption>

          <div className="hp-interface-image">
            <ImageSection
              image="/images/exhibits/hidden-polaroid/mobile-ui.webp"
              alt="Hidden Polaroid mobile application interface"
            />
          </div>

        </figure>


        {/* WEBSITE */}

        <figure className="hp-interface-panel hp-interface-panel--web">

          <figcaption>
            <span>02</span>
            <strong>Website experience</strong>
          </figcaption>

          <div className="hp-interface-image">
            <ImageSection
              image="/images/exhibits/hidden-polaroid/website-ui.webp"
              alt="Hidden Polaroid website interface"
            />
          </div>

        </figure>

      </div>

    </section>
  );
}