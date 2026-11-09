import type { Exhibit } from "../../types/exhibit";

export const enodeb: Exhibit = {
  id: "NV-XR-007",
  slug: "enodeb",
  title: "eNodeB: Inside the Network",
  category: "XR Training & Technical Visualization",
  year: 2025,
  descriptions: {
    short:
      "A standalone VR training experience commissioned by BSNL, exploring 4G eNodeB installation, equipment familiarisation and troubleshooting.",
    medium:
      "An immersive technical training experience developed for BSNL and presented at India Mobile Congress 2025.",
    long:
      "Commissioned by Bharat Sanchar Nigam Limited, eNodeB: Inside the Network is a standalone virtual reality training experience focused on 4G telecom infrastructure. It introduces antenna systems, Remote Radio Heads, Baseband Units, cabling and equipment indicators, then guides users through common fault scenarios and corrective procedures. The experience was presented at India Mobile Congress 2025 at a dedicated BSNL exhibition booth."
  },
  hero: {
    type: "image",
    src: "/images/exhibits/enodeb/imc-2025-booth.webp",
    alt: "BSNL's Metaverse Classroom showcase at India Mobile Congress 2025"
  },
  thesis: {
    id: "THESIS 007",
    label: "Experience",
    statement:
      "A network is built from connections. Understanding it begins with seeing how they work together."
  },
  metadata: {
    role: "3D Artist & Animator · XR Production",
    software: ["Blender", "Unity", "Standalone VR"],
    focus: [
      "3D Modelling",
      "Environment Design",
      "3D Animation",
      "Technical Visualization",
      "VR Integration"
    ],
    duration: "Not specified",
    status: "Commissioned by BSNL · Presented at IMC 2025",
    year: 2025
  },
  studies: []
};

export default enodeb;
