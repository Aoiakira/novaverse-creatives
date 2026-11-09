import StudySection from "../../exhibition/sections/StudySection";
import DetailGrid from "../../exhibition/blocks/DetailGrid";

export default function ProductStudy() {
  return (
    <StudySection
      number="01"
      title="Product Development"
      intro="The bottle, dropper and packaging were refined through multiple iterations before establishing the final visual language."
    >
      <DetailGrid
        items={[
          {
            image: "/images/exhibits/luminance/clay.webp",
            title: "Clay Render",
            description:
              "Evaluating proportions and silhouette without material influence.",
          },
          {
            image: "/images/exhibits/luminance/glass.webp",
            title: "Glass Material",
            description:
              "Amber glass refined through transmission and roughness studies.",
          },
          {
            image: "/images/exhibits/luminance/liquid.webp",
            title: "Serum Material",
            description:
              "Liquid colour and transparency adjusted for believable depth.",
          },
          {
            image: "/images/exhibits/luminance/label.webp",
            title: "Label Design",
            description:
              "Minimal branding focused on readability and premium aesthetics.",
          },
        ]}
      />
    </StudySection>
  );
}