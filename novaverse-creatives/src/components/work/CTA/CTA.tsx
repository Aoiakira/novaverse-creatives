import "./CTA.css";

export default function CTA() {
    return (
        <section className="workCTA">

            <div className="workCTAContainer">

                <span className="ctaLabel">
                    THE NEXT CHAPTER
                </span>

                <h2>
                    Let's Build
                    <br />
                    Something
                    <br />
                    Worth Remembering.
                </h2>

                <p>
                    Every meaningful project begins with a conversation.
                    Whether it's a product, an interface, a visualization,
                    or an immersive experience, let's create something that
                    leaves a lasting impression.
                </p>

                <div className="ctaActions">

                    <a
                        href="/contact"
                        className="primaryButton"
                    >
                        Start a Project
                    </a>

                    <a
                        href="/lab"
                        className="secondaryButton"
                    >
                        Explore the Laboratory
                    </a>

                </div>

            </div>

        </section>
    );
}