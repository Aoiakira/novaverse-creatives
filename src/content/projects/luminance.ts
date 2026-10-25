import type { Exhibit } from "../../types/exhibit";

export const luminance: Exhibit = {

  id: "NV-PV-002",

  slug: "luminance",

  title: "Luminance",

  category: "Product Visualization",

  year: 2025,

  descriptions: {

    short:
      "A premium cosmetic visualization study focused on light, glass and material realism.",

    medium:
      "An exploration of luxury cosmetic rendering through physically based materials, cinematic studio lighting and refined product composition.",

    long:
      "Luminance documents the process of developing a premium cosmetic visualization from material exploration to final presentation. The project focuses on how lighting, transparency, reflections and composition influence the perception of luxury while maintaining physically believable rendering."

  },

  hero: {

    type: "image",

    src: "/images/exhibits/luminance/hero.webp",

    alt: "Luminance Hero"

  },

  thesis: {

    id: "THESIS 002",

    label: "Observation",

    statement:
      "Luxury is perceived through light before it is recognized through form."

  },

  metadata: {

    role: "3D Artist",

    software: [

      "Blender"

    ],

    focus: [

      "Product Visualization",
      "Glass Materials",
      "Studio Lighting",
      "Procedural Shading"

    ],

    duration: "1 Week",

    status: "Permanent Collection",

    year: 2026

  },

  studies: []

};

export default luminance;