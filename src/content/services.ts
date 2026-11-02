export interface ServiceWork {
  title: string;
  href: string;
  desc: string;
}

export interface ServiceDefinition {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  description: string;
  intro: string;
  focus: string;
  approach: string;
  deliverables: string[];
  work: ServiceWork[];
  keywords: string[];
}

export const services: ServiceDefinition[] = [
  {
    "slug": "ux-ui-design",
    "name": "UX/UI & Experience Design",
    "eyebrow": "01 / DIGITAL EXPERIENCES",
    "title": "UX/UI Design for Digital Products",
    "description": "Research-led UX/UI design for digital products and services across Delhi NCR and India, shaping clear user flows, interfaces and interactions.",
    "intro": "Digital experiences should feel clear before they feel clever. We explore the people, context and tasks behind a product, then translate those findings into usable flows, considered interfaces and coherent interaction systems.",
    "focus": "UX research and synthesis; information architecture; user flows and wireframes; interface and interaction design; design systems and prototypes; usability-focused refinement.",
    "approach": "Understand the people and the problem. Map the experience. Explore interface directions. Prototype the important interactions. Refine the system so the product feels coherent from screen to screen.",
    "deliverables": [
      "Research synthesis and experience principles",
      "User journeys, flows and wireframes",
      "UI design and responsive screen systems",
      "Interactive prototypes and design documentation"
    ],
    "work": [
      {
        "title": "TheraSim",
        "href": "/projects/therasim/",
        "desc": "An immersive learning experience concept for psychology education."
      },
      {
        "title": "The Hidden Polaroid",
        "href": "/projects/hidden-polaroid/",
        "desc": "A travel discovery experience focused on overlooked places in Chandigarh."
      },
      {
        "title": "BSNL Rebranding",
        "href": "/projects/bsnl-redesign/",
        "desc": "A speculative brand and digital experience redesign."
      }
    ],
    "keywords": [
      "UI UX design agency India",
      "UX design studio",
      "digital product design",
      "UI UX design Delhi NCR"
    ]
  },
  {
    "slug": "3d-visualization",
    "name": "3D Visualization & CGI",
    "eyebrow": "02 / SPATIAL & VISUAL DESIGN",
    "title": "3D Visualization, Product CGI & Spatial Design",
    "description": "3D visualization and product CGI for businesses across Delhi NCR and India, combining detailed modeling, materials, lighting and visual storytelling.",
    "intro": "A convincing image is built through more than geometry. Form, material, light and composition work together to make a product or space understandable, desirable and memorable. We create 3D visuals that give ideas a tangible visual language.",
    "focus": "Product visualization and CGI; hard-surface and object modeling; material and lighting development; architectural and interior visualization; spatial scenes and visual studies; look development and rendering.",
    "approach": "Define the visual objective. Establish form and scale. Develop materials and lighting. Compose the scene around the subject. Refine the render for its intended platform or presentation.",
    "deliverables": [
      "3D models and visual studies",
      "Product and object renders",
      "Material, lighting and look-development studies",
      "Spatial and architectural visualization",
      "Presentation-ready stills and sequences"
    ],
    "work": [
      {
        "title": "Luminance",
        "href": "/projects/luminance/",
        "desc": "A cosmetic product visualization study."
      },
      {
        "title": "Rivage PM Series",
        "href": "/projects/yamaha-sound-mixer/",
        "desc": "A detailed digital recreation of a professional mixing console."
      },
      {
        "title": "Motherboard Reconstruction",
        "href": "/projects/motherboard/",
        "desc": "A procedural 3D reconstruction and material study."
      }
,
      {
        "title": "The Space Between Notes",
        "href": "/projects/the-space-between-notes/",
        "desc": "A cinematic grand piano study exploring detailed 3D modeling, reflective materials and controlled lighting."
      }
    ],
    "keywords": [
      "3D visualization services India",
      "3D rendering services",
      "3D product visualization",
      "3D visualization Delhi NCR"
    ]
  },
  {
    "slug": "branding-identity",
    "name": "Branding & Identity",
    "eyebrow": "03 / BRAND SYSTEMS",
    "title": "Brand Identity & Visual Design",
    "description": "Brand identity and visual design for businesses across Delhi NCR and India, building clear visual languages and consistent brand systems.",
    "intro": "A brand is experienced through every point of contact. We shape visual identities that connect purpose with perception, then build the elements that help a brand communicate consistently across its applications.",
    "focus": "Visual identity exploration; logo and symbol development; typography and color systems; graphic language and art direction; brand applications; digital identity touchpoints.",
    "approach": "Understand the brand and its audience. Establish strategic and visual direction. Explore identity concepts. Build a flexible visual system. Test the system across relevant applications.",
    "deliverables": [
      "Visual direction and moodboards",
      "Logo and identity explorations",
      "Typography and color systems",
      "Graphic elements and brand applications",
      "Digital identity assets and guidelines"
    ],
    "work": [
      {
        "title": "IKARUS 3D",
        "href": "/projects/ikarus-3d/",
        "desc": "An independent homepage redesign concept exploring visual direction, brand expression and a clearer digital experience for a 3D production studio."
      },
      {
        "title": "BSNL Rebranding",
        "href": "/projects/bsnl-redesign/",
        "desc": "A speculative exploration of brand identity and digital experience."
      }
    ],
    "keywords": [
      "branding agency India",
      "brand identity design studio",
      "branding agency Delhi NCR",
      "visual identity design"
    ]
  },
  {
    "slug": "motion-design",
    "name": "Motion & Media",
    "eyebrow": "04 / MOVING IMAGE",
    "title": "Motion Design, 3D Animation & Visual Media",
    "description": "Motion design and 3D animation for products, identities and visual stories across Delhi NCR and India.",
    "intro": "Movement changes how information is noticed, understood and remembered. From product-focused animation to graphic motion and visual storytelling, we use timing and composition to give ideas a clear sense of rhythm and presence.",
    "focus": "3D product animation; motion graphics; logo and identity motion; title and visual sequences; cinematic product films; animation look development and storyboarding.",
    "approach": "Clarify the message and audience. Develop a visual concept and sequence. Plan camera, movement and timing. Build and animate the scene. Refine the edit and final presentation.",
    "deliverables": [
      "Motion concepts and storyboards",
      "3D product animation",
      "Motion graphics and identity sequences",
      "Cinematic visual sequences",
      "Edited video deliverables"
    ],
    "work": [
      {
        "title": "ALVORA — The Ritual, Refined",
        "href": "/projects/alvora-coffee-machine/",
        "desc": "A cinematic product commercial using deliberate camera movement, material storytelling and coffee fluid simulation."
      }
,
      {
        "title": "The Space Between Notes",
        "href": "/projects/the-space-between-notes/",
        "desc": "A cinematic 3D animation of a grand piano, built around material detail, lighting and camera choreography."
      }
    ],
    "keywords": [
      "motion design studio India",
      "3D animation studio",
      "motion graphics studio",
      "product animation"
    ]
  },
  {
    "slug": "product-design",
    "name": "Product & Industrial Design",
    "eyebrow": "05 / OBJECTS & SYSTEMS",
    "title": "Product & Industrial Design",
    "description": "Product and industrial design exploration across Delhi NCR and India, connecting form, function, material and user experience.",
    "intro": "Good product design balances the way an object works with the way it is understood and experienced. We explore form, proportion, interaction and material language to help product ideas become clearer and more resolved.",
    "focus": "Product concept exploration; form and proportion studies; user-centered product thinking; industrial and hard-surface modeling; material and finish exploration; CAD-oriented visualization and presentation.",
    "approach": "Understand the use context and constraints. Explore form and interaction. Refine proportion and detail. Investigate materials and construction logic. Communicate the concept through models and visualizations.",
    "deliverables": [
      "Product concept and form studies",
      "Proportion and detail exploration",
      "3D models and product visualization",
      "Material and finish studies",
      "Concept presentation visuals"
    ],
    "work": [
      {
        "title": "ALVORA Coffee Machine",
        "href": "/projects/alvora-coffee-machine/",
        "desc": "A product design and cinematic 3D commercial developed from dimensional references through modeling, materials and animation."
      },
      {
        "title": "Rivage PM Series",
        "href": "/projects/yamaha-sound-mixer/",
        "desc": "An industrial product visualization study of a professional audio console."
      }
    ],
    "keywords": [
      "product design studio India",
      "industrial design studio India",
      "product design agency",
      "industrial product design"
    ]
  },
  {
    "slug": "xr-immersive",
    "name": "XR & Immersive Experiences",
    "eyebrow": "06 / EXTENDED REALITY",
    "title": "XR, VR & Immersive Experience Design",
    "description": "Immersive XR and VR experience design for teams across Delhi NCR and India, connecting spatial interaction, 3D environments and interfaces.",
    "intro": "Immersive technology is most useful when the experience has a clear purpose. We explore how people navigate, understand and interact within spatial environments, connecting interface logic with 3D worlds and meaningful interaction.",
    "focus": "Immersive experience concepts; VR interaction and interface design; spatial flows and navigation; 3D environment and asset planning; interaction prototypes; experience storytelling.",
    "approach": "Define the purpose and user context. Map the spatial experience. Establish interaction patterns. Prototype key moments. Evaluate comfort, clarity and continuity across the experience.",
    "deliverables": [
      "Experience concepts and spatial flows",
      "VR interface and interaction design",
      "3D environment and asset direction",
      "Interactive prototypes and experience studies",
      "Visual documentation and presentation"
    ],
    "work": [
      {
        "title": "TheraSim",
        "href": "/projects/therasim/",
        "desc": "A research-driven immersive learning concept for psychology education."
      }
    ],
    "keywords": [
      "AR VR experience design India",
      "immersive experience design",
      "VR experience design",
      "spatial experience design"
    ]
  }
];

export const getService = (slug: string) =>
  services.find((service) => service.slug === slug);
