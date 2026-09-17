import "./InterfaceDesign.css";

import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";
import ImageSection from "../common/ImageSection";

import { useGSAP } from "@gsap/react";
import { fadeSection } from "../../../animations/fadeSection";

export default function InterfaceDesign() {

useGSAP(() => {

    fadeSection(".interface-design");

    gsap.from(".interface-card",{

        opacity:0,
        y:30,

        duration:.9,

        stagger:.15,

        ease:"power2.out",

        scrollTrigger:{
            trigger:".interface-grid",
            start:"top 75%"
        }

    });

});

    return (
        <Section className="interface-design">

            <SectionHeader
                eyebrow="Interface Design"
                title="Designed for control."
                description="A sound mixer is designed to be understood at a glance. Sliders control volume, rotary knobs adjust individual settings, and color-coded elements help separate functions. Every control is placed to reduce confusion and support quick, confident adjustments during use."
            />

            <ImageSection
                image="/images/exhibits/sound-mixer/interface-mixer.webp"
                alt="Sound Mixer Render"
            />

            <div className="observations">

                <span className="observations-label">
                    Observations
                </span>

                <div className="interface-grid">

                    <article className="interface-card">
                        <span className="card-label">
                            CHANNEL ORGANIZATION
                        </span>

                        <p>
                            Controls are grouped by function, making it easier to locate and adjust individual channels without losing context.
                        </p>
                    </article>

                    <article className="interface-card">
                        <span className="card-label">
                            VISUAL HIERARCHY
                        </span>

                        <p>
                            Different knob sizes, colors, and spacing help the most important controls stand out first.
                        </p>
                    </article>

                    <article className="interface-card">
                        <span className="card-label">
                            IMMEDIATE FEEDBACK
                        </span>

                        <p>
                            Labels and indicators allow users to confirm adjustments quickly, reducing the need for trial and error.
                        </p>
                    </article>

                </div>

            </div>

        </Section>
    );
}