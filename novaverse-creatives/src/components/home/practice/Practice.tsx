import "./Practice.css";

const disciplines = [

    {
        number:"01",
        title:"Experience Design",
        description:"Designing digital products that balance clarity, usability and emotion."
    },

    {
        number:"02",
        title:"Spatial Visualization",
        description:"Creating architectural and product visualizations that communicate atmosphere and intent."
    },

    {
        number:"03",
        title:"Brand Identity",
        description:"Building visual systems that are memorable, scalable and unmistakably distinctive."
    },

    {
        number:"04",
        title:"Motion Design",
        description:"Using movement to reinforce hierarchy, storytelling and interaction."
    },

    {
        number:"05",
        title:"Immersive Experiences",
        description:"Exploring VR, XR and interactive environments where design extends beyond the screen."
    },

    {
        number:"06",
        title:"Creative Engineering",
        description:"Bringing design and technical thinking together to build meaningful digital experiences."
    }

];

export default function Practice(){

    return(

<section className="practice">

<div className="practiceContainer">

    <div className="chapterMeta">

                    <span>CHAPTER III</span>

                    <span>THE PRACTICE</span>

                </div>

{disciplines.map(item=>(

<article
key={item.number}
className="discipline"
>

<div className="disciplineLeft">

<span>

{item.number}

</span>

<h3>

{item.title}

</h3>

</div>

<div className="disciplineRight">

<p>

{item.description}

</p>

</div>

</article>

))}

<div className="practiceFooter">

<a href="/capabilities">

Explore All Capabilities &rarr;

</a>

</div>

</div>

</section>

    )

}