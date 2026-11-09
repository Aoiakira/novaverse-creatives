import "./Gallery.css";
import GalleryIntro from "./GalleryIntro";
import Exhibit from "./Exhibit";

export default function Gallery() {

  return (

    <>
      <GalleryIntro />

      <Exhibit
        index="001"
        category="Engineering Visualization"
        title="Motherboard"
        note="A study in engineering precision where every capacitor, trace and processor was reconstructed to celebrate the beauty hidden beneath everyday technology."
        image="/images/gallery/motherboard.webp"
        link="/projects/motherboard/"
        focus="Hard Surface • Rendering • Technical Accuracy"
        software="Blender • Cycles"
        year="2025"
      />
      
      <Exhibit
        index="002"
        category="Luxury Product Visualization"
        title="Luminance"
        note="Every reflection was intentionally composed to transform an everyday skincare bottle into an object of quiet luxury. Material, proportion and lighting became the primary storytelling tools."
        image="/images/gallery/luminance.webp"
        link="/projects/luminance/"
        focus="Lighting • Materials • Composition"
        software="Blender • Cycles"
        year="2025"
      />

      <Exhibit
        index="003"
        category="Complex Modeling"
        title="Yamaha Sound Mixer"
        note="Yamaha Sound Mixer was modeled to exacting specifications, with every knob, button and slider recreated to celebrate the beauty of functional design."
        image="/images/gallery/sound-mixer.webp"
        link="/projects/yamaha-sound-mixer/"
        focus="3D Modeling • Materials • Rendering"
        software="Blender"
        year="2026"
      />

      <Exhibit
        index="004"
        category="Immersive Experience Design"
        title="TheraSim"
        note="A VR therapeutic experience designed to help patients confront, process and gradually reshape difficult memories through immersive environments."
        image="/images/gallery/therasim.webp"
        link="/projects/therasim/"
        focus="VR • Interaction • UX"
        software="Figma • Blender • Unity"
        year="2023"
      />

        <Exhibit
        index="005"
        category="UX/UI Deesign"
        title="Hidden Polaroid"
        note="Hidden Polaroid began with a simple question: why do we remember journeys through moments rather than destinations? The experience was designed to preserve memories first."
        image="/images/gallery/polaroid.webp"
        link="/projects/hidden-polaroid/"
        focus="UX Research • Storytelling • Interaction"
        software="Figma • Blender"
        year="2024"
      />

        <Exhibit
        index="006"
        category="Digital Product Design"
        title="BSNL Brand Identity"
        note="A redesign focused on clarity, accessibility and trust rather than decoration."
        image="/images/gallery/bsnl.webp"
        link="/projects/bsnl-redesign/"
        focus="UX • UI Systems • Accessibility"
        software="Figma"
        year="2025"
      />

    </>
  );
}