import type { Exhibit } from "../../types/exhibit";

export const polaroid: Exhibit = {

  id: "NV-ED-005",

  slug: "hidden-polaroid",

  title: "The Hidden Polaroid",

  category: "Experience Design",

  year: 2024,

  descriptions: {

    short:
      "A research-driven travel experience designed to help people discover the overlooked places that give Chandigarh its character.",

    medium:
      "An experiential tourism platform that transforms Chandigarh's hidden places into curated journeys, combining discovery, personalized itineraries and memory-making into one cohesive experience.",

    long:
      "The Hidden Polaroid is a speculative UX project exploring how overlooked places can become meaningful travel experiences. Grounded in research into Chandigarh's lesser-known cultural, architectural and everyday destinations, the project investigates how digital experiences can encourage people to look beyond conventional tourist routes. The experience combines personalized itinerary generation, contextual place discovery and a digital memory feature that allows travelers to preserve their journey as a visual keepsake. Rather than treating tourism as a checklist of destinations, the project reframes exploration as a personal collection of moments, stories and discoveries."

  },

  hero: {

    type: "image",

    src: "/images/exhibits/hidden-polaroid/hero.webp",

    alt: "The Hidden Polaroid Hero"

  },

  thesis: {

    id: "THESIS 005",

    label: "Observation",

    statement:
      "Some journeys become memories only when we choose to remember them."

  },

  metadata: {

    role: "UX/UI Designer",

    software: [

      "Figma",
      "Unity",
      "Blender",
      "Miro"

    ],

    focus: [

      "UX Research",
      "Research Analysis",
      "Experience Design",
      "Tourism and Travel"

    ],

    duration: "10 Weeks",

    status: "Permanent Collection",

    year: 2024

  },

  studies: []

};

export default polaroid;