import "./MaterialLanguage.css";

import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";
import ImageSection from "../common/ImageSection";

import { useGSAP } from "@gsap/react";
import { fadeSection } from "../../../animations/fadeSection";

export default function MaterialLanguage() {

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
        <Section className="material-language">

            <SectionHeader
                eyebrow="Material Language"
                title="Every surface tells you how to use it."
                description="Materials do more than define appearance. They communicate how an object should be used, where it should be touched, and which parts deserve attention. Recreating these subtle differences helped preserve the product's character while making every interaction feel believable."
            />

            <div className="material-grid">

                <figure className="material-card">

                    <ImageSection
                        image="/images/exhibits/sound-mixer/material-01.webp"
                        alt="Knob Detail"
                    />

                    <figcaption>

                        <span className="material-label">
                            KNOB SURFACE
                        </span>

                        <p>
                            The textured finish improves grip while giving the control a confident, tactile feel.
                        </p>

                    </figcaption>

                </figure>

                <figure className="material-card">

                    <ImageSection
                        image="/images/exhibits/sound-mixer/material-02.webp"
                        alt="Slider Detail"
                    />

                    <figcaption>

                        <span className="material-label">
                            SLIDER TRACK
                        </span>

                        <p>
                            Smooth plastic surfaces reduce friction and allow precise adjustments during use.
                        </p>

                    </figcaption>

                </figure>

                <figure className="material-card">

                    <ImageSection
                        image="/images/exhibits/sound-mixer/material-03.webp"
                        alt="Display Detail"
                    />

                    <figcaption>

                        <span className="material-label">
                            DISPLAY
                        </span>

                        <p>
                            Subtle illumination keeps important information visible without competing with the controls.
                        </p>

                    </figcaption>

                </figure>

            </div>

        </Section>
    );
}