import "./CTA.css";
import Blueprint from "../../../assets/HeroBlueprint.svg";

export default function CTA() {
    return (
        <section className="cta">

            <div className="cta__container">

                <div className="ctaBlueprint">

                    <img src={Blueprint.src} alt="" aria-hidden="true" />

                </div>

                <p className="sectionLabel">
                    FINAL CHAPTER
                </p>

                <h2>
                    Let's Build
                    <br />
                    Something Worth
                    <br />
                    Remembering.
                </h2>

                <p className="ctaDescription">
                    Every meaningful collaboration begins with a conversation.
                    Whether you're building a product, redefining a brand,
                    or exploring something entirely new,
                    Novaverse is always open to the next challenge.
                </p>

                <nav className="ctaLinks">

                    <a href="mailto:novaversecreatives@gmail.com">
                        novaversecreatives@gmail.com
                    </a>

                    <a
                        href="https://www.linkedin.com/in/arushi-jain-b73600169/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        LinkedIn
                    </a>

                    <a
                        href="https://www.instagram.com/novaversecreatives/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Instagram
                    </a>

                    <a
                        href="https://x.com/novaverse_crtvs"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        X
                    </a>

                </nav>

            </div>

            <footer className="ctaFooter">

                <span>NOVAVERSE</span>

                <span>
                    Where Vision Becomes Experience.
                </span>

                <span>© 2026</span>

            </footer>

        </section>
    );
}