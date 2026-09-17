import "./Hero.css";
import Blueprint from "../../../assets/HeroBlueprint.svg";

export default function Hero() {

    return (

        <section className="methodHero">

            <div className="methodHero__blueprint">

                <img
                    src={Blueprint.src}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                />

            </div>

            <div className="methodHero__container">

                <aside className="methodHero__meta">

                    <div className="metaItem">
                        <span>ORIGIN</span>
                        <p>Novaverse Creatives</p>
                    </div>

                    <div className="metaItem">
                        <span>DISCIPLINE</span>
                        <p>Design Process</p>
                    </div>

                    <div className="metaItem">
                        <span>STATUS</span>
                        <p>Active</p>
                    </div>

                </aside>

                <div className="methodHero__content">

                    <p className="sectionLabel">

                        THE METHOD

                    </p>

                    <h1>

                        Designing
                        <br/>
                        With
                        <br/>
                        Intention.

                    </h1>

                    <p className="heroDescription">
                        
                        Every memorable experience begins
                        with understanding people before
                        understanding pixels.

                    </p>

                </div>

                <div className="scrollHint">

                <span />

                <p>Explore projects</p>

            </div>

            </div>

        </section>

    );

}