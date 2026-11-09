export default function Validation() {
  return (
    <section className="hp-section hp-validation">
      <div className="hp-section-number">VALIDATION</div>

      <div className="hp-section-intro">
        <p className="hp-eyebrow">USABILITY TESTING</p>

        <h2>
          Does the concept work
          <br />
          outside the design file?
        </h2>
      </div>

      <div className="hp-test-columns">
        <article className="hp-test-website">
          <span>WEBSITE</span>

          <ul>
            <li>Can users book an architecture package?</li>
            <li>Can users create a Mix Bag package?</li>
            <li>Can users book a Memory Flip Book?</li>
            <li>Is the navigation understandable?</li>
            <li>Are the clickables apparent?</li>
            <li>Is the typography readable?</li>
          </ul>
        </article>

        <article className="hp-test-app">
          <span>APP</span>

          <ul>
            <li>Is onboarding smooth?</li>
            <li>Can users download an itinerary?</li>
            <li>Is the information helpful?</li>
            <li>Can users create a Flip Book?</li>
            <li>Is the typography legible?</li>
            <li>Are the sections understandable?</li>
          </ul>
        </article>
      </div>

      <div className="hp-validation-results">
        <span>WHAT USERS SAID</span>

        <div className="hp-result-grid">
          <p>Navigation is easy.</p>
          <p>The polaroid concept was liked.</p>
          <p>Colors were considered suitable.</p>
          <p>No major readability issues.</p>
          <p>The Flip Book idea was well received.</p>
          <p>The app felt soothing and clean.</p>
          <p>Step-by-step revelation helped.</p>
          <p>Some screens contained too much text.</p>
        </div>
      </div>
    </section>
  );
}