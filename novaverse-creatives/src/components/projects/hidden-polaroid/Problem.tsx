import "./HiddenPolaroid.css";

export default function Problem() {
  return (
    <section className="hp-section hp-problem">

      <div className="hp-section-number">
        03 / THE PROBLEM
      </div>


      <div className="hp-split">

        <div>

          <p className="hp-eyebrow">
            THE INITIAL OBSERVATION
          </p>

          <h2>
            Planning a trip is one problem.
            <br />
            Remembering it is another.
          </h2>

        </div>


        <div className="hp-copy">

          <p>
            Tourists often have to navigate multiple sources while planning
            a trip — destinations, accommodation, transportation, activities,
            reviews, budgets and itineraries.
          </p>

          <p>
            At the same time, the experience does not necessarily end when
            the trip ends. Photographs, videos, souvenirs, journals and
            stories become the ways people reconstruct the experience
            afterwards.
          </p>

          <p>
            Hidden Polaroid began by looking at these two moments together:
            <strong> planning the journey and preserving the journey.</strong>
          </p>

        </div>

      </div>


      <div className="hp-problem-cards">

        <article>
          <span>01</span>
          <h3>Discovery</h3>
          <p>
            Lesser-known cultural, architectural and everyday destinations
            are often harder to discover than conventional tourist attractions.
          </p>
        </article>


        <article>
          <span>02</span>
          <h3>Planning</h3>
          <p>
            Trip planning requires people to combine information from several
            online and offline sources.
          </p>
        </article>


        <article>
          <span>03</span>
          <h3>Personalisation</h3>
          <p>
            Existing itinerary tools do not always capture the nuances of
            intent, context, flexibility and personal interests.
          </p>
        </article>


        <article>
          <span>04</span>
          <h3>Memory</h3>
          <p>
            Trip memories are usually scattered across photographs, videos,
            social platforms and physical keepsakes.
          </p>
        </article>

      </div>

    </section>
  );
}