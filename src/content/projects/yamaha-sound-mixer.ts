import type { Exhibit } from "../../types/exhibit";

export const soundMixer: Exhibit = {

  id: "NV-IP-003",

  slug: "yamaha-sound-mixer",

  title: "Rivage PM Series",

  category: "Industrial Product Visualization",

  year: 2026,

  descriptions: {

    short:
      "A high-fidelity recreation of Yamaha's flagship digital mixing console.",

    medium:
      "An industrial product visualization exploring precision hard-surface modeling, mechanical detailing, realistic materials and production-quality rendering.",

    long:
      "This project recreates the Yamaha Rivage PM Series digital mixing console through meticulous hard-surface modeling and physically based rendering. Every control surface, connector, display and mechanical component was recreated individually to capture the complexity of a real-world industrial product while maintaining clean topology and production-ready geometry."

  },

  hero: {

    type: "image",

    src: "/images/exhibits/sound-mixer/hero.webp",

    alt: "Yamaha Rivage PM Series Hero"

  },

  thesis: {

    id: "THESIS 003",

    label: "Observation",

    statement:
      "Precision is experienced through interaction long before it is understood through engineering."

  },

  metadata: {

    role: "3D Artist",

    software: [

      "Blender"

    ],

    focus: [

      "Hard Surface Modeling",
      "Industrial Design",
      "Product Visualization",
      "Mechanical Detailing",
      "Physically Based Rendering"

    ],

    duration: "2 Weeks",

    status: "Permanent Collection",

    year: 2026

  },

  studies: []

};

export default soundMixer;