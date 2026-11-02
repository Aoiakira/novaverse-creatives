import type { Exhibit } from "../../types/exhibit";

export const alvora: Exhibit = {
  id: "NV-PM-008",
  slug: "alvora-coffee-machine",
  title: "ALVORA Coffee Machine",
  category: "Product Design · 3D Motion",
  year: 2026,
  descriptions: {
    short: "A product design and cinematic 3D commercial exploring the ALVORA coffee machine through form, engineering and the ritual of coffee.",
    medium: "From dimensional references and product modeling to materials, fluid simulation and a cinematic commercial, ALVORA turns a coffee machine into a sensory product story.",
    long: "ALVORA is a self-directed product design and 3D motion project. The coffee machine was developed from sketches, dimensions and construction references, then modeled and presented through a cinematic commercial in Blender. The film follows coffee from origin to the final pour, using product detail, warm lighting, controlled camera movement and fluid simulation to make the everyday ritual feel considered."
  },
  hero: {
    type: "image",
    src: "/images/projects/alvora/alvora-machine-final.webp",
    alt: "Final ALVORA coffee machine product render with dark housing, warm timber and champagne accents"
  },
  thesis: {
    id: "THESIS 008",
    label: "Design Principle",
    statement: "A product becomes desirable when its engineering and the experience it creates feel inseparable."
  },
  metadata: {
    role: "Product Designer · 3D Artist · Motion Designer",
    software: ["Blender", "AutoCAD", "FLIP Fluids"],
    focus: ["Product Design", "Dimensional Modeling", "Material & Lighting", "3D Animation", "Fluid Simulation"],
    duration: "Concept and commercial production",
    status: "Independent Project",
    year: 2026
  },
  studies: []
};

export default alvora;
