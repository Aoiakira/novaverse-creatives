import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";

import { useGSAP } from "@gsap/react";
import { fadeSection } from "../../../animations/fadeSection";

export default function Investigation() {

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
                eyebrow="SECTION 01"
                title="The Investigation"
                description="Every investigation begins by understanding the world as it already exists. Before imagining a new way to learn, it was important to understand how future therapists are prepared today—and where that preparation begins to fall short."
            />

        </Section>
    );
}