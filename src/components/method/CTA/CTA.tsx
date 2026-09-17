import "./CTA.css";

export default function CTA() {
    return (
        <section className="cta">

            <div className="cta__background" />

            <div className="cta__container">

                <p className="sectionLabel">
                    NEXT CHAPTER
                </p>

                <h2>

                    Ready to Begin
                    <br />
                    the First
                    <br />
                    Conversation?

                </h2>

                <p className="ctaDescription">

                    Every successful collaboration starts with a shared
                    understanding. If you have an idea, a challenge, or an
                    ambitious vision, let's explore how thoughtful design can
                    bring it to life.

                </p>

                <div className="ctaLinks">

                    <a href="/contact">
                        Start a Project
                    </a>

                    <a href="/work">
                        View Selected Work
                    </a>

                </div>

            </div>

            <footer className="ctaFooter">

                <span>METHOD 01</span>

                <span>Where Vision Becomes Experience.</span>

                <span>© 2026 NOVAVERSE</span>

            </footer>

        </section>
    );
}