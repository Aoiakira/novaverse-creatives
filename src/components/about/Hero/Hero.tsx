import "./Hero.css";
import Blueprint from "../../../assets/HeroBlueprint.svg";

export default function Hero() {
    return (
        <section className="aboutHero">

            <div className="aboutHero__blueprint">

                <img
                    src={Blueprint.src}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                />

            </div>

            <div className="aboutHero__container">

                <aside className="aboutHero__meta">

                    <div className="metaItem">
                        <span>ORIGIN</span>
                        <p>Novaverse Creatives</p>
                    </div>

                    <div className="metaItem">
                        <span>DISCIPLINE</span>
                        <p>Experience Design</p>
                    </div>

                    <div className="metaItem">
                        <span>STATUS</span>
                        <p>Active</p>
                    </div>

                </aside>

                <main className="aboutHero__content">

                    <p className="sectionLabel">
                        ABOUT THE CURATOR
                    </p>

                    <h1>

                        <span>Engineering</span>

                        <span>Experiences.</span>

                        <span>Curating</span>

                        <span>Possibilities.</span>

                    </h1>

                    <p className="heroDescription">

                        Every memorable experience begins long before
                        the first pixel is placed. Novaverse exists
                        where engineering precision meets thoughtful
                        interaction, visual storytelling and craft.

                    </p>

                </main>

            </div>

            <div className="scrollHint">

                <span />

                <p>Scroll to enter the studio</p>

            </div>

        </section>
    );
}