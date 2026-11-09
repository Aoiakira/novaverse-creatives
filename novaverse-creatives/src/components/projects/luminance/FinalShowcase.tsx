import StudySection from "../../exhibition/sections/StudySection";
import FinalExhibit from "../../exhibition/blocks/FinalExhibit";

export default function FinalShowcase(){

    return(

        <StudySection

            number="05"

            title="Final Showcase"

            intro="The final presentation brings together the outcomes of every lighting, branding and composition study into a single commercial visualization."

        >

            <FinalExhibit

                mediaType="image"

                media="/images/exhibits/luminance/final.webp"

                software={[
                    "Blender",
                    "Cycles",
                    "Product Visualization",
                    "2026"
                ]}

            />

        </StudySection>

    );

}