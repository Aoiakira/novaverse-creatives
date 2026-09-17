import "./ArchiveStats.css";

const stats = [

    {
        value:"15",
        label:"PROJECTS"
    },

    {
        value:"6",
        label:"DISCIPLINES"
    },

    {
        value:"4",
        label:"YEARS"
    },

    {
        value:"100%",
        label:"CRAFTED"
    }

];

export default function ArchiveStats(){

    return(

<section className="archiveStats">

<div className="statsContainer">

{stats.map(stat=>(

<div
key={stat.label}
className="stat"
>

<h2>

{stat.value}

</h2>

<p>

{stat.label}

</p>

</div>

))}

</div>

</section>

    )

}