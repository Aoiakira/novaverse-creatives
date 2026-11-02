
export type ProjectSeo = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  keywords: string[];
};

export const projectSeo: Record<string, ProjectSeo> = {
  enodeb: {
    title: "eNodeB: Inside the Network | VR Training Experience | NOVAVERSE",
    description:
      "A standalone VR training experience for BSNL 4G eNodeB installation and troubleshooting, presented at IMC 2025. Explore the 3D assets, animation and immersive training journey.",
    image: "",
    imageAlt: "BSNL eNodeB immersive VR training experience",
    keywords: [
      "eNodeB VR training",
      "BSNL 4G training",
      "telecom infrastructure visualization",
      "VR training experience",
    ],
  },
};

export function getProjectSeo(
  slug: string,
  fallback: {
    title?: string;
    description?: string;
    image?: string;
    imageAlt?: string;
    keywords?: string[];
  },
): ProjectSeo {
  const known = projectSeo[slug];

  if (known) {
    return {
      ...known,
      image: known.image || fallback.image || "/images/hero/typewriter-hero.webp",
      imageAlt:
        known.imageAlt ||
        fallback.imageAlt ||
        `Project showcase for ${slug.replaceAll("-", " ")}`,
    };
  }

  const readableSlug = slug.replaceAll("-", " ");

  return {
    title: fallback.title || `${readableSlug} | NOVAVERSE CREATIVES`,
    description:
      fallback.description ||
      "Explore this multidisciplinary design project by NOVAVERSE CREATIVES.",
    image: fallback.image || "/images/hero/typewriter-hero.webp",
    imageAlt: fallback.imageAlt || `Project showcase for ${readableSlug}`,
    keywords: [],
  };
}
