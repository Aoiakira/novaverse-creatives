import "./HiddenPolaroid.css";

export default function ReflectionP() {
  return (
    <section className="hp-section hp-reflection">
      <div className="hp-section-number">REFLECTION</div>

      <div className="hp-reflection-content">
        <p className="hp-eyebrow">LOOKING BACK</p>

        <h2>
          Designing the journey
          <br />
          changed how I see the destination.
        </h2>

        <p>
          Hidden Polaroid began as an exploration of tourism and gradually
          became a much larger exercise in understanding behaviour, service
          ecosystems and the relationship between experience and memory.
        </p>
      </div>

      <div className="hp-reflection-grid">
        <article>
          <span>LEARNING</span>
          <p>
            Managing a long-form thesis required balancing research, project
            planning and execution over an extended period.
          </p>
        </article>

        <article>
          <span>DESIGN</span>
          <p>
            The project strengthened my understanding of UI design and
            translating research into a complete digital experience.
          </p>
        </article>

        <article>
          <span>DOMAIN</span>
          <p>
            Tourism was a relatively new domain, which made the research and
            synthesis process an important part of the learning experience.
          </p>
        </article>

        <article>
          <span>FUTURE</span>
          <p>
            The pilot is currently centred on Chandigarh, with the possibility
            of expanding the hidden-gem model to other states.
          </p>
        </article>
      </div>

      <div className="hp-closing">
        <span>NEXT POSSIBILITY</span>

        <h3>
          From one city's hidden gems
          <br />
          to many.
        </h3>

        <p>
          Hidden Polaroid could eventually expand beyond Chandigarh, using the
          same model to uncover and promote lesser-known destinations elsewhere.
        </p>
      </div>
    </section>
  );
}