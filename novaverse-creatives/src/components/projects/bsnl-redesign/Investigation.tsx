import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader"; 
import KeyFeatures from "../common/KeyFeatures"; 
import ImageSection from "../common/ImageSection";

import { useGSAP } from "@gsap/react";
import { fadeSection } from "../../../animations/fadeSection";


export default function InvestigationBR() {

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
        <Section className="investigation">

            <SectionHeader
                eyebrow="Chapter 01"
                title="The Investigation"
                description="Some identities become so familiar that they fade into the background of everyday life.

For generations, BSNL has quietly connected conversations, communities, and opportunities across India. Its value has never been defined by advertising campaigns or visual trends, but by the trust it has built through years of reliable service.

However, as the telecommunications industry accelerated toward a digital-first future, the identity representing that trust remained rooted in another era. While the organization evolved technologically, its visual language struggled to communicate the same sense of progress.

The challenge, therefore, was never about changing what BSNL stands for. It was about ensuring that its identity reflects the confidence, ambition, and innovation of the organization it has already become."
            />

           <Section
                    id="competition"
                    className="sectiona"
                    children={

         <figure className="study-figure">
                        <SectionHeader
                         eyebrow="01. Industry Landscape"
                         title=""
                         description=""
                    />
            <ImageSection
              image="/images/exhibits/bsnl-redesign/competition.webp"
              alt="Comparison Table"
            />

              <figcaption className="study-caption">
                <span className="study-label">Comparison of Telecommunications Providers</span>

                <p>
                  Modern telecom brands communicate speed, simplicity, and digital-first experiences through cohesive identity systems. In comparison, BSNL's existing visual language emphasizes familiarity but lacks the contemporary flexibility expected in today's market.
                </p>
              </figcaption>
           </figure>
                    }
            />

            <Section
                    id="perception"
                    className="sectionb"
                    children={

         <figure className="study-figure">
                        <SectionHeader
                         eyebrow="02. Brand Perception"
                         title=""
                         description=""
                    />
            <ImageSection
              image="/images/exhibits/bsnl-redesign/perception.webp"
              alt="Brand Perception Analysis"
            />

              <figcaption className="study-caption">
                <span className="study-label">Brand Perception Analysis</span>

                <p>
                  The research suggested that while BSNL continues to enjoy strong recognition and public trust, its visual identity often communicates legacy rather than innovation.
                </p>
              </figcaption>
           </figure>
                    }
            />

                    <Section
                    id="logo-analysis"
                    className="sectionc"
                    children={

         <figure className="study-figure">
                        <SectionHeader
                         eyebrow="03. Existing Identity Analysis"
                         title=""
                         description="BSNL's existing identity has remained recognizable for decades, becoming closely associated with trust, accessibility, and nationwide connectivity. Its visual elements have helped establish a familiar presence across millions of touchpoints, making it one of India's most recognizable public brands.

However, recognition alone is no longer enough. As telecommunications shifted from physical exchanges and landline services to digital platforms, mobile applications, fiber networks, and 5G connectivity, the demands placed on a brand identity evolved significantly.

While the organization adapted technologically, its visual identity continued to reflect the design language of an earlier generation.

The analysis focused on identifying which elements should be preserved and which aspects limited the identity's effectiveness in today's digital ecosystem."
                    />
            <ImageSection
              image="/images/exhibits/bsnl-redesign/logo-analysis.webp"
              alt="Existing Identity Analysis"
            />

              <figcaption className="study-caption">
                <span className="study-label">Existing Identity Analysis</span>

                <p>
                  The analysis revealed that the challenge was never one of recognition, but of relevance. The opportunity lay in evolving a trusted identity into one that could confidently represent BSNL's future while remaining unmistakably familiar to the people it serves.
                </p>
              </figcaption>
           </figure>
                    }
            />

                    <Section
                    id="improvements"
                    className="sectiond"
                    children={

         <figure className="study-figure">
                        <SectionHeader
                         eyebrow="04. Opportunities"
                         title=""
                         description="What could be improved?

• Make the overall form dynamic and flexible

• Improve scalability

• Increase digital usability

• Modernize typography

• Create stronger visual consistency

• Preserve familiar brand recognition"
                    />
            
           </figure>
                    }
            />

                    <Section
                    id="principles"
                    className="sectione"
                    children={

         <figure className="study-figure">
                       
 <SectionHeader
                         eyebrow="05. Design Principles"
                         title=""
                         description=""
                    />

                    <KeyFeatures
                    eyebrow=""
                    title=""
                    description=""
                    items={[
                        {
                          title: "Design Principle 01",
                          heading: "Preserve Recognition",
                          description:
                            "",
                        },
                        {
                          title: "Design Principle 02",
                          heading: "Design for Digital",
                          description:
                            "",
                        },
                        {
                          title: "Design Principle 03",
                          heading: "Reflect Progress",
                          description:
                            "",
                        },
                        {
                          title: "Design Principle 04",
                          heading: "Keep It Timeless",
                          description:
                            "",
                        },
                          ]}
                    />
            
           </figure>
                    }
            />

                    <figure className="study-figure">
                        <ImageSection
                          image=""
                          alt=""
                        />
                        <figcaption className="study-caption">
                          <span className="study-label">What does this mean?</span>
                    
                          <p>
                           These findings established a clear direction for the redesign: modernize the identity without compromising the trust, familiarity, and national recognition that define the BSNL brand.
                          </p>
                        </figcaption>
                      </figure>

        </ Section>
    );
}