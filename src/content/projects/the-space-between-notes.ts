import type { Exhibit } from "../../types/exhibit";

export const piano: Exhibit = {
  id: "NV-MA-009",
  slug: "the-space-between-notes",
  title: "The Space Between Notes",
  category: "3D Animation · Product Visualization",
  year: 2026,
  descriptions: {
    short: "A cinematic Blender animation celebrating the craftsmanship, form and quiet drama of a grand piano.",
    medium: "A grand piano becomes the subject of a cinematic 3D study, exploring polished surfaces, exposed mechanics, warm gold detailing and the expressive relationship between light, camera and movement.",
    long: "The Space Between Notes is an independent 3D animation project built around a grand piano. The instrument is presented as both a crafted object and a vessel for emotion: a glossy dark body frames the warm soundboard and strings, ornate gold details catch the light, and a vivid red velvet bench adds a single contrasting accent. Through close-up studies and a cinematic camera sequence, the animation moves from the piano's exterior silhouette into its inner construction and back to a composed hero view."
  },
  hero: {
    type: "image",
    src: "/images/projects/piano/piano-hero.webp",
    alt: "Cinematic three-quarter view of a glossy black grand piano with its lid open, warm strings exposed and a red upholstered bench"
  },
  thesis: {
    id: "THESIS 009",
    label: "Visual Principle",
    statement: "An instrument is more than the notes it plays. It is the silence, craftsmanship and anticipation surrounding them."
  },
  metadata: {
    role: "3D Artist · Animator · Visual Storyteller",
    software: ["Blender", "Cycles"],
    focus: ["Hard-Surface Modeling", "Material Development", "Lighting & Look Development", "Camera Animation", "Cinematic Rendering"],
    duration: "Independent animation project",
    status: "Personal Project",
    year: 2026
  },
  studies: []
};

export default piano;
