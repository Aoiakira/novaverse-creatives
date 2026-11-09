export type ServiceSlug =
  | "ux-ui-design"
  | "3d-visualization"
  | "branding-identity"
  | "motion-design"
  | "product-design"
  | "xr-immersive";

export interface CatalogueProject {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  image: string;
  href: string;
  services: ServiceSlug[];
}

export const projectCatalogue: CatalogueProject[] = [
  {
    id: "NV-SP-001",
    title: "Motherboard",
    category: "Technical 3D Visualization",
    year: "2024",
    description: "A procedural 3D reconstruction exploring complex geometry, material response and cinematic lighting.",
    image: "/images/work/motherboard.webp",
    href: "/projects/motherboard/",
    services: ["3d-visualization"],
  },
  {
    id: "NV-PV-002",
    title: "Luminance",
    category: "Luxury Product Visualization",
    year: "2025",
    description: "A cosmetic product visualization study built around material realism, light and visual atmosphere.",
    image: "/images/work/luminance.webp",
    href: "/projects/luminance/",
    services: ["3d-visualization"],
  },
  {
    id: "NV-IP-003",
    title: "Yamaha Sound Mixer",
    category: "Technical Product Visualization",
    year: "2026",
    description: "A detailed digital recreation of a professional mixing console, with a focus on complex geometry and materials.",
    image: "/images/work/sound-mixer.webp",
    href: "/projects/yamaha-sound-mixer/",
    services: ["3d-visualization", "product-design"],
  },
  {
    id: "NV-VR-004",
    title: "TheraSim",
    category: "Virtual Reality UX",
    year: "2023",
    description: "A research-driven immersive learning experience concept for psychology education.",
    image: "/images/work/therasim.webp",
    href: "/projects/therasim/",
    services: ["ux-ui-design", "xr-immersive"],
  },
  {
    id: "NV-ED-005",
    title: "The Hidden Polaroid",
    category: "Travel & Tourism Experience Design",
    year: "2024",
    description: "A travel discovery experience focused on helping people find overlooked places in Chandigarh.",
    image: "/images/work/polaroid.webp",
    href: "/projects/hidden-polaroid/",
    services: ["ux-ui-design"],
  },
  {
    id: "NV-BI-006",
    title: "BSNL Brand Identity",
    category: "Identity & Digital Experience Redesign",
    year: "2024",
    description: "An independent brand identity and digital experience redesign for BSNL.",
    image: "/images/work/bsnl.webp",
    href: "/projects/bsnl-redesign/",
    services: ["ux-ui-design", "branding-identity"],
  },
  {
  id: "NV-XR-007",
  title: "eNodeB: Inside the Network",
  category: "Standalone VR Training Experience",
  year: "2025",
  description: "A BSNL-commissioned immersive training experience for 4G eNodeB installation and troubleshooting, presented at IMC 2025.",
  image: "/images/work/enodeb.webp",
  href: "/projects/enodeb/",
  services: ["3d-visualization", "motion-design", "xr-immersive"],
},
  {
    id: "NV-PD-008",
    title: "ALVORA — The Ritual, Refined",
    category: "Product Design & 3D Commercial",
    year: "2026",
    description: "A coffee machine product study and cinematic commercial using material storytelling, camera movement and coffee fluid simulation.",
    image:"/images/projects/alvora/alvora-machine-final.webp",
    href: "/projects/alvora-coffee-machine/",
    services: ["3d-visualization", "motion-design", "product-design"],
  },
  {
    id: "NV-UX-009",
    title: "IKARUS 3D",
    category: "UX/UI & Brand Experience Redesign",
    year: "2026",
    description: "An independent homepage redesign for a 3D production studio, bringing its services, portfolio and company story into a clearer digital experience.",
    image: "/images/projects/ikarus-3d/hero.webp",
    href: "/projects/ikarus-3d/",
    services: ["ux-ui-design", "branding-identity"],
  },
  {
    id: "NV-MO-010",
    title: "The Space Between Notes",
    category: "3D Product Visualization & Animation",
    year: "2026",
    description: "A cinematic grand piano study exploring detailed 3D modelling, reflective materials, controlled lighting and camera choreography.",
    image: "/images/projects/piano/piano-hero.webp",
    href: "/projects/the-space-between-notes/",
    services: ["3d-visualization", "motion-design"],
  },
];

export const getProjectsForService = (service: ServiceSlug) =>
  projectCatalogue.filter((project) => project.services.includes(service));
