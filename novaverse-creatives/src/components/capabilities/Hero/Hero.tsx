import "./Hero.css";
import Blueprint from "../../../assets/HeroBlueprint.svg";

export default function Hero() {
    return (
        <section className="capHero">

            <div className="capHero__blueprint">
                <img
                    src={Blueprint.src}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                />
            </div>

            <div className="capHero__container">

                <aside className="capHero__meta">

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

                <div className="capHero__content">

                    <p className="sectionLabel">
                        CAPABILITIES
                    </p>

                    <h1>

                        Designing

                        <br />

                        Experiences

                        <br />

                        Worth Remembering.

                    </h1>

                    <p className="heroDescription">

                        Every capability exists to solve a different kind of
                        problem. Together they form a multidisciplinary design
                        practice where engineering, interaction, visualization
                        and identity converge.

                    </p>

                </div>

            </div>

            <div className="scrollHint">

                <span />

                <p>Explore Capabilities</p>

            </div>

        </section>
    );
}