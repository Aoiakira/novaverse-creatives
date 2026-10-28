import "./ArchiveNavigator.css";

const sections = [

    {
        id:"NV-SP-001",
        number:"01",
        title:"Motherboard"
    },

    {
        id:"NV-PV-002",
        number:"02",
        title:"Luminance"
    },

    {
        id:"NV-IP-003",
        number:"03",
        title:"Yamaha Sound Mixer"
    },

    {
        id:"NV-VR-004",
        number:"04",
        title:"TheraSim"
    },

    {
        id:"NV-ED-005",
        number:"05",
        title:"The Hidden Polaroid"
    },

    {
        id:"NV-BI-006",
        number:"06",
        title:"BSNL Brand Identity"
    }

];

export default function ArchiveNavigator(){

    return(

<section className="archiveNavigator">

<div className="navigatorContainer">

<div className="navigatorHeader">

<span>

ARCHIVE INDEX

</span>

</div>

<div className="navigatorLinks">

{sections.map(section=>(

<a

key={section.id}

href={`#${section.id}`}

>

<span>

{section.number}

</span>

<h3>

{section.title}

</h3>

</a>

))}

</div>

</div>

</section>

    )

}
