export default function Ideation() {
  return (
    <section className="hp-section hp-ideation">

      <div className="hp-section-number">
        07 / IDEATION
      </div>


      <div className="hp-section-intro">

        <p className="hp-eyebrow">
          EXPLORATION
        </p>

        <h2>
          Many directions.
          <br />
          Two ideas survived.
        </h2>

        <p>
          The ideation phase explored individual problems across travel
          planning, discovery, budgeting, food, accommodation and memory
          preservation before converging on a more complete service.
        </p>

      </div>


      <div className="hp-idea-list">

        {[
          "Hotel booking + budget comparison",
          "Hidden-gem discovery platform",
          "Cultural food discovery",
          "AI-budgeted tour packages",
          "Attraction information platform",
          "Personalised AI itinerary generator",
          "Digital travel scrapbook",
          "Documentary-style trip video",
          "Customised travel souvenirs",
          "Interactive memory flip book",
        ].map((idea, index) => (
          <div key={idea}>
            <span>
              {String(index + 1).padStart(2, "0")}
            </span>

            {idea}
          </div>
        ))}

      </div>


      <div className="hp-final-ideation">

        <span>
          FINAL DIRECTION
        </span>


        <div className="hp-final-idea">

          <h3>
            Hidden Gem Discovery
          </h3>

          <p>
            A platform providing information, history and directions to
            overlooked destinations.
          </p>

        </div>


        <div className="hp-final-idea">

          <h3>
            Interactive Memory Flip Book
          </h3>

          <p>
            A personalised interactive record of the trip that can be
            revisited after the journey.
          </p>

        </div>

      </div>

    </section>
  );
}