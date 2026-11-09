import "./Studio.css";

export default function Studio() {

    return (

        <section className="studio">

            <div className="studio__container">

                <div className="studio__image">

                    <img
                        src="/images/about/studio-object.webp"
                        alt="Novaverse Design Studio"
                    />

                </div>

                <div className="studio__content">

                    <p className="sectionLabel">
                        THE STUDIO
                    </p>

                    <h2>

                        Quiet ideas.

                        <br />

                        Meticulous execution.

                    </h2>

                    <p>

                        Novaverse is an independent design studio built on one
                        belief: remarkable experiences are never accidental.
                        Every project begins with curiosity, evolves through
                        research, and is refined until every detail has a
                        purpose.

                    </p>

                    <p>

                        Whether designing digital products, immersive
                        environments or visual identities, the objective remains
                        unchanged—to create work that feels inevitable rather
                        than simply beautiful.

                    </p>

                    <blockquote>

                        "Craft is the quiet confidence behind every memorable
                        experience."

                    </blockquote>

                </div>

            </div>

        </section>

    );

}