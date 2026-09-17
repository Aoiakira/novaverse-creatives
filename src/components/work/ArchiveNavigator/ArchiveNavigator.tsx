import "./ArchiveNavigator.css";

const sections = [

    {
        id:"experience-design",
        number:"01",
        title:"Experience Design"
    },

    {
        id:"product-visualization",
        number:"02",
        title:"Product Visualization"
    },

    {
        id:"branding",
        number:"03",
        title:"Branding & Identity"
    },

    {
        id:"immersive",
        number:"04",
        title:"Immersive Experiences"
    },

    {
        id:"motion",
        number:"05",
        title:"Motion Design"
    },

    {
        id:"industrial",
        number:"06",
        title:"Industrial Design"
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