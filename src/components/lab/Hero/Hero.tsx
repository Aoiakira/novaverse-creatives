import "./Hero.css";
import Blueprint from "../../../assets/HeroBlueprint.svg";

export default function Hero() {

    return (

        <section className="labHero">

            <div className="labHero__blueprint">

                <img
                    src={Blueprint.src}
                    alt=""
                    aria-hidden="true"
                />

            </div>

            <div className="labHero__container">

                <aside className="labHero__meta">

                    <div className="metaItem">

                        <span>ORIGIN</span>

                        <p>Novaverse Creatives</p>

                    </div>

                    <div className="metaItem">

                        <span>STATUS</span>

                        <p>Active</p>

                    </div>

                    <div className="metaItem">

                        <span>ENTRIES</span>

                        <p>Growing</p>

                    </div>

                </aside>

                <main className="labHero__content">

                    <p className="sectionLabel">

                       THE LABORATORY

                    </p>

                    <h1>

                        Ideas.

                        <br/>

                        Experiments.

                        <br/>

                        Observations.

                    </h1>

                    <p>

                        Not every exploration becomes a project.
                        But every project begins as one.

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