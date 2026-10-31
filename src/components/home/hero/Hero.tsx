import "./Hero.css";
import ResponsiveImage from "../../common/ResponsiveImage";

export default function Hero() {
  return (
    <section className="homeHero">

      <div className="heroGrid">

        <div className="heroContent">

          <span className="heroAct">
            ACT I
          </span>

          <p className="heroLabel">
            THE ARRIVAL
          </p>

          <h1 className="heroTitle">
            NOVAVERSE
          </h1>

          <h2 className="heroSubtitle">
            Where Vision
            <br />
            Becomes Experience.
          </h2>

          <p className="heroDescription">
            An independent design atelier crafting thoughtful digital
            experiences, spatial visualization and immersive worlds through
            design, engineering and storytelling.
          </p>

          <a href="#gallery" className="heroCTA">
            BEGIN THE EXHIBITION
            <span>&rarr;</span>
          </a>

        </div>

        <div className="heroVisual">

          <img
  src="/logo.webp"
  alt="novaverse logo"
  width="1302"
  height="1302"
  fetchPriority="high"
  decoding="async"
/>

        </div>

      </div>

    </section>
  );
}
