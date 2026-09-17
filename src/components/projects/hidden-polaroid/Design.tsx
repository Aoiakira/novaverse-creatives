import "./HiddenPolaroid.css";
import ImageSection from "../common/ImageSection";

export default function Design() {
  return (
    <section className="hp-section hp-design">
      <div className="hp-section-number">DESIGN</div>

      <div className="hp-section-intro">
        <p className="hp-eyebrow">FROM STRUCTURE TO INTERFACE</p>

        <h2>
          Designing a visual language
          <br />
          around discovery and memory.
        </h2>

        <p>
          The visual system used a warm orange, deep navy and muted beige
          palette, supported by a polaroid-inspired image treatment and a
          structured travel interface.
        </p>
      </div>

      <div className="hp-design-system">
        <div className="hp-color-card hp-orange">
          <span>#F89B10</span>
          <strong>Discovery</strong>
        </div>

        <div className="hp-color-card hp-navy">
          <span>#0E223B</span>
          <strong>Depth</strong>
        </div>

        <div className="hp-color-card hp-beige">
          <span>#D7C9AA</span>
          <strong>Memory</strong>
        </div>

        <div className="hp-color-card hp-brown">
          <span>#762B00</span>
          <strong>Warmth</strong>
        </div>
      </div>

      <div className="hp-design-media">
        
                {/* WIREFRAMES */}
        
                <figure className="hp-design-panel hp-design-panel--wireframe">
        
                  <figcaption>
                    <span>01 </span>
                    <strong>Wireframes</strong>
                  </figcaption>
        
                  <div className="hp-design-image">
                    <ImageSection
                      image="/images/exhibits/hidden-polaroid/wireframes.webp"
                      alt="Hidden Polaroid Wireframes"
                    />
                  </div>
        
                </figure>
        
        
                {/* DESIGN SYSTEM */}
        
                <figure className="hp-design-panel hp-design-panel--designsystem">
        
                  <figcaption>
                    <span>02 </span>
                    <strong>Design System</strong>
                  </figcaption>
        
                  <div className="hp-design-image">
                    <ImageSection
                      image="/images/exhibits/hidden-polaroid/design-system.webp"
                      alt="Hidden Polaroid website interface"
                    />
                  </div>
        
                </figure>
        
              </div>
        

      <div className="hp-design-story">
        <div>
          <span>THE POLAROID</span>
          <h3>
            The visual metaphor became part of the interaction model.
          </h3>
        </div>

        <p>
          Rather than treating photographs as ordinary content cards, the
          project used the physical language of photographs and polaroids to
          reinforce discovery, collecting and remembering.
        </p>
      </div>
    </section>
  );
}