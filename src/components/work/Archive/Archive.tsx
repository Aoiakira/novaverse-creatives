import { useState } from "react";
import "./Archive.css";
import ProjectRow from "../ProjectRow/ProjectRow";

export type Project = {

    id:string;

    title:string;

    category:string;

    year:string;

    description:string;

    image:string;

    href:string;

};

const projects:Project[]=[

{

id:"NV-SP-001",

title:"Motherboard",

category:"Technical 3D Visualization",

year:"2024",

description:"Technical visualization exploring cinematic lighting and material realism with heavy geometry.",

image:"/images/work/motherboard.webp",


href:"/projects/motherboard"

},

{

id:"NV-PV-002",

title:"Luminance",

category:"Luxury Product Visualization",

year:"2025",

description:"Luxury skincare visualization exploring cinematic lighting and material realism.",

image:"/images/work/luminance.webp",

href:"/projects/luminance"

},

{

id:"NV-IP-003",

title:"Yamaha Sound Mixer",

category:"Product Visualization",

year:"2026",

description:"3D Technical Product Visualization with a focus on complex geometry and materials.",

image:"/images/work/sound-mixer.webp",

href:"/projects/yamaha-sound-mixer"

},

{

id:"NV-VR-004",

title:"TheraSim",

category:"Virtual Reality UX Healthcare",

year:"2023",

description:"VR rehabilitation platform combining AI, UX and immersive environments.",

image:"/images/work/therasim.webp",

href:"/projects/therasim"

},

{

id:"NV-ED-005",

title:"The Hidden Polaroid",

category:"Travel and Tourism UX",

year:"2024",

description:"A travel and tourism platform to find hidden gems of the location of tour/travel.",

image:"/images/work/polaroid.webp",

href:"/projects/hidden-polaroid"

},

{

id:"NV-BI-006",

title:"BSNL Brand Identity",

category:"Identity Redesign",

year:"2024",

description:"Identity and digital experience redesign for India's largest telecom network.",

image:"/images/work/bsnl.webp",

href:"/projects/bsnl-redesign"

}

];

export default function Archive(){

const [active,setActive]=useState<Project|null>(null);

return(

<section className="archive">

<div className="archiveContainer">

<div className="archiveList">

{projects.map(project=>(

<ProjectRow

key={project.id}

project={project}

onEnter={()=>setActive(project)}

onLeave={()=>setActive(null)}

/>

))}

</div>

<div className={`preview ${active ? "visible" : ""}`}>

{active && (

<img

src={active.image}

alt={active.title}

loading="lazy"

decoding="async"

/>

)}

</div>

</div>

</section>

)

}