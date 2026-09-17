import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader"; 
import KeyFeatures from "../common/KeyFeatures";
import "./DesignStrategy.css"; 

import { useGSAP } from "@gsap/react";
import { fadeSection } from "../../../animations/fadeSection";
import ImageSection from "../common/ImageSection";


export default function DesignStrategyBR() {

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
        <Section className="Design-Strategy">

            <SectionHeader
                eyebrow="Chapter 02"
                title="Design Strategy"
                description="Designing Evolution, Not Reinvention.

Rebranding an institution as established as BSNL is fundamentally different from creating a new identity. The objective was never to replace decades of public recognition, but to evolve the visual language in a way that reflects the organization's technological progress while preserving the trust it has earned over generations.

Every design decision was guided by a set of principles intended to balance familiarity with modernity."
            />

            <KeyFeatures
                            eyebrow=""
                            title=""
                            description=""
                            items={[
                                {
                                  title: "Principle 01",
                                  heading: "Preserve Recognition",
                                  description:
                                    "A familiar identity builds trust.\n BSNL's visual identity has become deeply embedded in India's communication landscape. Rather than discarding recognizable elements, the redesign focuses on refining them, allowing existing brand equity to carry forward into a modern system.\n Design Response\n 1.Preserve the core symbolism\n 2. Maintain national association\n 3. Respect visual familiarity",
                                },
                                {
                                  title: "Principle 02",
                                  heading: "Simplify for Clarity",
                                  description:
                                    "The strongest identities communicate with less.\n Modern brands must perform consistently across applications ranging from mobile icons to large-scale signage. Simplifying visual forms improves recognition, scalability, and adaptability without reducing meaning.\n Design Response\n 1. Cleaner geometry\n 2. Reduced visual complexity\n 3. Improved balance\n 4. Better legibility",
                                },
                                {
                                  title: "Principle 03",
                                  heading: "Design for Digital",
                                  description:
                                    "Today's first impression rarely happens on a billboard.\n Telecommunications has shifted from physical exchanges to digital experiences. The identity must therefore perform naturally across websites, applications, social media, digital advertising, and motion graphics.\n Design Response\n 1. Responsive logo system\n 2. Digital-first proportions\n 3. Flexible lockups\n 4. Simplified iconography",
                                },
                                {
                                  title: "Principle 04",
                                  heading: "Express Progress",
                                  description:
                                    "The identity should reflect where the brand is going—not where it has been.\n As BSNL continues investing in next-generation technologies such as fiber broadband and 5G infrastructure, the visual language should communicate movement, innovation, and optimism.\n The redesign introduces a stronger sense of direction while remaining grounded in the brand's established values.\n Design Response\n 1. Dynamic composition\n 2. Modern typography\n 3. Clear visual hierarchy\n 4. Contemporary color application",
                                },
                                {
                                  title: "Principle 05",
                                  heading: "Build a Cohesive System",
                                  description:
                                    "A logo is only one part of an identity.\n A successful identity extends beyond a symbol. It must provide a consistent visual language capable of supporting every customer touchpoint.The redesign establishes a flexible system that can scale across physical, digital, and environmental applications.\n Design Response\n 1. Consistent typography\n 2. Unified color palette\n 3. Brand applications\n 4. Graphic language\n 5. Signage\n 6. Digital Interfaces",
                                },
                                  ]}
                            />

                      <figure className="study-figure">
                        <ImageSection
                          image=""
                          alt=""
                        />
                        <figcaption className="study-caption">
                          <span className="study-label">What does this mean?</span>
                    
                          <p>
                           With a clear strategic direction established, the redesign could move beyond theory and into exploration—transforming these principles into a visual identity that respects the past while preparing BSNL for the future.
                          </p>
                        </figcaption>
                      </figure>


             </ Section>
                );
            }