import "./HiddenPolaroid.css";

export default function OverviewP() {
  return (
    <section className="hp-section hp-overview">

      <div className="hp-section-number">
        01 / OVERVIEW
      </div>

      <div className="hp-overview-grid">

        <div className="hp-overview-main">

          <p className="hp-eyebrow">
            UX / SERVICE DESIGN · 2024
          </p>

          <h1>
            Hidden
            <br />
            Polaroid.
          </h1>

          <p className="hp-lead">
            A travel experience designed around discovering what conventional
            tourism tends to overlook — and preserving what travellers
            experience along the way.
          </p>

        </div>

      </div>


      <div className="hp-overview-statement">

        <span>
          THE CENTRAL QUESTION
        </span>

        <h2>
          How might we help tourists make a well-planned trip and also aid
          them in recalling the trip memories after it is over?
        </h2>

      </div>

    </section>
  );
}