import StudySection from "../../exhibition/sections/StudySection";
import TransitionBlock from "../../exhibition/blocks/TransitionBlock";

import "./LightingStudy.css";

const lighting = [

{
id:"01",
title:"Initial Exploration",
image:"/images/exhibits/luminance/light01.webp",
note:"Established the initial lighting direction and evaluated overall readability."
},

{
id:"02",
title:"Studio Balance",
image:"/images/exhibits/luminance/light02.webp",
note:"Soft area lighting improved material separation while preserving subtle reflections."
},

{
id:"03",
title:"Contrast Study",
image:"/images/exhibits/luminance/light03.webp",
note:"Increasing directional contrast strengthened depth and visual hierarchy."
},

{
id:"04",
title:"Atmosphere",
image:"/images/exhibits/luminance/light04.webp",
note:"Background tone and light intensity were refined to create a calmer premium mood."
},

{
id:"05",
title:"Final Lighting",
image:"/images/exhibits/luminance/light05.webp",
note:"The final setup balanced clarity, warmth and controlled reflections for commercial presentation."
}

];

export default function LightingEvolution(){

return(

<StudySection

number="03"

title="Lighting Evolution"

intro="Lighting was refined through multiple iterations before reaching the final composition."

>

<div className="lighting-grid">

{lighting.map(item=>(

<article className="lighting-card">

<img src={item.image} alt={item.title}/>

<span>{item.id}</span>

<h3>{item.title}</h3>

<p>{item.note}</p>

</article>

))}

</div>

<TransitionBlock

label="THESIS 003"

statement="Light doesn't reveal the product.
It defines it."

/>

</StudySection>

);

}