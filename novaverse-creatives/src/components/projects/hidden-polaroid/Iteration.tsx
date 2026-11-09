export default function Iteration() {
  return (
    <section className="hp-section hp-iteration">
      <div className="hp-section-number">ITERATION</div>

      <div className="hp-section-intro">
        <p className="hp-eyebrow">FROM TESTING TO IMPROVEMENT</p>

        <h2>
          The first interface
          <br />
          wasn't the final interface.
        </h2>
      </div>

      <div className="hp-iteration-grid">
        <article>
          <span>01</span>
          <h3>Navigation consistency</h3>
          <p>
            Testing identified inconsistencies in menu placement across
            screens.
          </p>
          <strong>→ Refined navigation system</strong>
        </article>

        <article>
          <span>02</span>
          <h3>Typography</h3>
          <p>
            Minor font-size issues were identified during testing.
          </p>
          <strong>→ Improved hierarchy and readability</strong>
        </article>

        <article>
          <span>03</span>
          <h3>Content density</h3>
          <p>
            Some app screens contained too much information.
          </p>
          <strong>→ More structured step-by-step disclosure</strong>
        </article>

        <article>
          <span>04</span>
          <h3>Interaction clarity</h3>
          <p>
            The improved interface made actions and progression more explicit.
          </p>
          <strong>→ Clearer interaction cues</strong>
        </article>
      </div>

      <div className="hp-iteration-note">
        <span>FINAL ITERATION</span>
        <p>
          The improved UI retained the strongest parts of the concept —
          polaroid imagery, hidden-gem discovery, structured itineraries and
          the Memory Flip Book — while improving hierarchy and flow.
        </p>
      </div>
    </section>
  );
}