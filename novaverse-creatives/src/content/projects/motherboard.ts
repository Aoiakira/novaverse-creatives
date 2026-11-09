import type { Exhibit } from "../../types/exhibit";

export const motherboard: Exhibit = {

  id: "NV-SP-001",

  slug: "motherboard",

  title: "Procedural Reconstruction - Motherboard",

  category: "Spatial Vizualization",

  year: 2023,

  descriptions: {

    short:
      "Rebuilding a manufactured electronic surface using procedural geometry, custom materials, and physically based lighting.",

    medium:
      "A reconstruction study exploring procedural surface generation, physically based materials, and cinematic lighting through a custom-built motherboard environment.",

    long:
      "This exhibit documents the process of revisiting an earlier motherboard visualisation, transforming it into a study of light, engineering precision and visual storytelling."

  },

  hero: {

    type: "image",

    src: "/images/exhibits/motherboard/hero.webp",

    alt: "Motherboard Hero"

  },

  thesis: {
  id: "THESIS 001",
  label: "Observation",
  statement: "Lighting is not decoration. It is structure."
},

  metadata: {

    role: "3D Artist",
    
    software: ["Blender"],

    focus: [ "Procedural Materials",
             "Lighting",
             "Hard Surface"
           ],

    duration: "1 Week",       

    status: "Permanent Collection",

    year: 2023

  },

  studies: []

};