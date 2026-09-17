import "./KeyFeatures.css";

const features = [
  {
    number: "01",
    title: "Procedural Reconstruction",
    description:
      "Rebuilt the motherboard using layered procedural systems instead of relying on photographic textures, allowing greater control over surface complexity and scalability.",
  },
  {
    number: "02",
    title: "Material Development",
    description:
      "Developed physically based materials for silicon, anodized aluminium, painted metal and gold contacts with subtle roughness and micro-surface variation.",
  },
  {
    number: "03",
    title: "Cinematic Lighting",
    description:
      "Explored multiple lighting setups to evaluate how reflections, depth and material separation changed under different environments.",
  },
  {
    number: "04",
    title: "Modular Workflow",
    description:
      "Built the scene through independent modelling, material and lighting stages, making the project easier to iterate and refine.",
  },
];

export default function KeyFeatures() {
  return (
    <section className="technical-highlights">

      <div className="technical-header">

        <span className="section-label">
          KEY FEATURES
        </span>

        <h2>
          Core principles behind the reconstruction.
        </h2>

      </div>

      <div className="technical-grid">

        {features.map((feature) => (

          <article
            className="technical-card"
            key={feature.number}
          >

            <span className="technical-number">
              {feature.number}
            </span>

            <div className="technical-content">

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

            </div>

          </article>

        ))}

      </div>

    </section>
  );
}