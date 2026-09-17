import StudySection from "../../exhibition/sections/StudySection";
import DetailGrid from "../../exhibition/blocks/DetailGrid";
import TransitionBlock from "../../exhibition/blocks/TransitionBlock";

export default function CompositionStudies(){

return(

<StudySection

number="04"

title="Composition Studies"

intro="Different camera positions were explored to evaluate how scale, focus and framing influence the perception of a premium cosmetic product."

>

<DetailGrid

items={[

{
image:"/images/exhibits/luminance/wide.webp",

title:"Wide Composition",

description:"Introduces the complete product while establishing balance and negative space."
},

{
image:"/images/exhibits/luminance/bottle.webp",

title:"Bottle Study",

description:"A tighter crop shifts attention toward material transitions and label hierarchy."
},

{
image:"/images/exhibits/luminance/dropper.webp",

title:"Dropper Detail",

description:"Macro framing emphasizes glass thickness, liquid clarity and precision."
},

{
image:"/images/exhibits/luminance/macro.webp",

title:"Extreme Close-up",

description:"The smallest details become the visual subject, highlighting craftsmanship and realism."
}

]}

/>

<TransitionBlock

label="THESIS 004"

statement="The camera determines
what deserves attention."

/>

</StudySection>

);

}