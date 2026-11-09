import StudySection from "../../exhibition/sections/StudySection";
import TransitionBlock from "../../exhibition/blocks/TransitionBlock";

import "./BrandEvolution.css";

const brands = [
  {
    number: "01",
    name: "Pilgrim",
    image: "/images/exhibits/luminance/pilgrim.webp",
    observation:
      "The initial identity explored an earthy visual language with heavier typography and a handcrafted aesthetic.",
  },

  {
    number: "02",
    name: "Luminance",
    image: "/images/exhibits/luminance/luminance.webp",
    observation:
      "The branding shifted toward cleaner typography and restrained colour, improving readability and premium perception.",
  },

  {
    number: "03",
    name: "Aurora",
    image: "/images/exhibits/luminance/aurora.webp",
    observation:
      "The final direction balances minimal packaging with refined materials, allowing lighting and glass to become the primary visual focus.",
  },
];

export default function BrandEvolution() {
  return (
    <StudySection
      number="02"
      title="Brand Evolution"
      intro="Multiple branding concepts were explored before arriving at the final visual language. Each iteration refined the relationship between typography, packaging and material presentation."
    >
      <div className="brand-grid">

        {brands.map((brand) => (

          <article
            key={brand.number}
            className="brand-card"
          >

            <img
              src={brand.image}
              alt={brand.name}
            />

            <span className="brand-number">
              {brand.number}
            </span>

            <h3>{brand.name}</h3>

            <p>{brand.observation}</p>

          </article>

        ))}

      </div>

      <TransitionBlock
        label="THESIS 002"
        statement="Branding should support the product,
not compete with it."
      />

    </StudySection>
  );
}