import "./Hero.css";
import Blueprint from "../../../assets/HeroBlueprint.svg";

export default function Hero() {

    return (

        <section className="workHero">

            <div className="workHero__blueprint">

                <img
                    src={Blueprint.src}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                />

            </div>
            
            <div className="workHero__Container">

                <aside className="workHero__meta">

                    <div className="metaItem">
                        <span>ORIGIN</span>
                        <p>Novaverse Creatives</p>
                    </div>

                    <div className="metaItem">
                        <span>DISCIPLINE</span>
                        <p>Case Studies</p>
                    </div>

                    <div className="metaItem">
                        <span>STATUS</span>
                        <p>Active</p>
                    </div>

                </aside>

                <main className="workHero__content">

                    <p className="sectionLabel">
                        WORK ARCHIVE
                    </p>

                <h1>

                    Selected
                    <br />
                    Works.

                </h1>

                <p className="heroDescription">

                    A curated archive documenting interfaces,
                    visualizations, immersive experiences,
                    branding and digital craftsmanship.

                </p>

            </main>

            <div className="scrollHint">

                <span />

                <p>Explore projects</p>

            </div>

        </div>

    </section>

    );

}