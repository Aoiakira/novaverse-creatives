import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader"; 
import ImageSection from "../common/ImageSection";
import KeyFeatures from "../common/KeyFeatures";

import { useGSAP } from "@gsap/react";
import { fadeSection } from "../../../animations/fadeSection";



export default function ExplorationsBR() {

useGSAP(() => {

    fadeSection(".material-language");

    gsap.from(".material-card",{

        y:60,
        opacity:0,

        duration:1,

        stagger:.18,

        ease:"power3.out",

        scrollTrigger:{
            trigger:".material-language",
            start:"top 70%"
        }

    });

});

    return (
        <Section className="Explorations">

            <SectionHeader
                eyebrow="Chapter 03"
                title="Explorations"
                description=""
            />

                      <figure className="study-figure">
                        <ImageSection
                          image="/images/exhibits/bsnl-redesign/logo-explorations.webp"
                          alt="Logo Explorations"
                        />

                      </figure>

                        <SectionHeader
                eyebrow="Chapter 04"
                title="Final Identity"
                description=""
            />

                      <figure className="study-figure">
                        <ImageSection
                          image="/images/exhibits/bsnl-redesign/final-identity.webp"
                          alt="Final Identity"
                        />

                      </figure>

<KeyFeatures
eyebrow="Chapter 05"
title="Symbol Breakdown"
description="Every Element Has a Purpose.

The redesigned BSNL identity is built upon familiar visual cues that have long represented the organization while refining them into a cohesive, contemporary system. Each component contributes to a larger narrative of connectivity, national reach, and technological progress."
items={[
    {
      title: "01 — The Globe",
      heading: "A Network Without Boundaries",
      description:
        "The globe represents BSNL's role in enabling communication across geographical boundaries. It symbolizes nationwide coverage while acknowledging the growing importance of global digital connectivity. More than a visual motif, it reflects the organization's responsibility to keep people connected regardless of distance.",
    },
    {
      title: "02 — The India Silhouette",
      heading: "Rooted in the Nation",
      description:
        "At the center of the identity lies the map of India—a reminder that BSNL is not simply a telecommunications provider but a national institution. It reinforces the brand's commitment to serving communities across the country, from metropolitan cities to the most remote regions.\n The silhouette preserves one of the most recognizable aspects of the original identity, ensuring continuity and immediate public recognition.",
    },
    {
      title: "03 — The Orbiting Arrows",
      heading: "Connection in Motion",
      description:
        "The orbiting arrows symbolize the continuous exchange of information, people, and ideas. Their circular movement represents communication as an ongoing process rather than a one-way transmission.\n They also introduce a stronger sense of momentum, reflecting BSNL's transition toward next-generation technologies such as fiber broadband, digital services, and 5G connectivity.",
    },
    {
      title: "04 — The Orange Sphere",
      heading: "The Human Connection",
      description:
        "Positioned at the heart of the identity, the orange sphere represents people—the purpose behind every connection BSNL enables.\n Its warm color introduces optimism, accessibility, and energy, balancing the technical nature of telecommunications with the human relationships the network supports every day.",
    },
    {
      title: "05 — The Wordmark",
      heading: "A Voice of Confidence",
      description:
        "The typography has been refined to improve clarity, balance, and legibility across digital and physical applications.\n Its clean, contemporary structure reflects reliability and professionalism while allowing the symbol to remain the primary visual identifier.",
    },
    {
      title: "06 — The Color System",
      heading: "Trust Meets Progress",
      description:
        "The identity retains BSNL's familiar blue and orange palette while modernizing their application.\n 1. Blue represents trust, reliability, technology, and stability.\n 2. Orange represents optimism, accessibility, innovation, and human connection.\n Together, they preserve existing brand recognition while giving the identity a more contemporary visual presence.",
    },
    {
      title: "07 — The Tagline",
      heading: "Connecting Bharat",
      description:
        "The tagline reinforces BSNL's purpose in a simple and memorable way.\n Rather than describing products or technology, it communicates the organization's larger mission: connecting people, communities, and opportunities across the nation.\n It transforms the identity from a visual mark into a statement of intent.",
    },
      ]}
/>

<figure className="study-figure">
    <ImageSection
      image=""
      alt=""
    />
    <figcaption className="study-caption">
      <span className="study-label">What Happens?</span>

      <p>
        Together, these elements create an identity that balances heritage with progress. Rather than introducing unfamiliar symbolism, the redesign refines recognizable forms into a clearer, more adaptable system—one that reflects BSNL's role as a trusted national institution preparing for the future of digital connectivity.
      </p>
    </figcaption>
  </figure>

        </ Section>
  );
}