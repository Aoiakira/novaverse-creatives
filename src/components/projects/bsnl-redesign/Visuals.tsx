import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader"; 
import ImageSection from "../common/ImageSection";
import KeyFeatures from "../common/KeyFeatures";

import { useGSAP } from "@gsap/react";
import { fadeSection } from "../../../animations/fadeSection";



export default function VisualsBR() {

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
        <Section className="Visuals">

            <SectionHeader
                eyebrow="Chapter 06"
                title="Visual Identity"
                description=""
            />

                      <figure className="study-figure">
                        <ImageSection
                          image="/images/exhibits/bsnl-redesign/visuals.webp"
                          alt="Visual Identity"
                        />

                      </figure>

                        <SectionHeader
                eyebrow="Chapter 07"
                title="Brand in Use"
                description=""
            />

                      <figure className="study-figure">
                        <ImageSection
                          image="/images/exhibits/bsnl-redesign/brand-in-use.webp"
                          alt="Brand in Use"
                        />

                      </figure>

        <SectionHeader
                eyebrow="Chapter 08"
                title="Digital Identity"
                description=""
            />

                      <figure className="study-figure">
                        <ImageSection
                          image="/images/exhibits/bsnl-redesign/digital-identity.webp"
                          alt="Digital Identity"
                        />

                      </figure>


                    <SectionHeader
                eyebrow="Chapter 09"
                title="Before vs After"
                description="Evolution Through Refinement

The redesign was never intended to replace BSNL's identity. Instead, it focused on preserving the visual familiarity that generations recognize while improving the clarity, flexibility, and consistency required for today's digital-first ecosystem.

Each refinement addresses a specific limitation observed in the previous identity, resulting in a system that is more adaptable without losing its heritage."
            />

                      <figure className="study-figure">
                        <ImageSection
                          image="/images/exhibits/bsnl-redesign/before-after.webp"
                          alt="Before vs After"
                        />

                      </figure>

        </ Section>
  );
}