import "./ProjectRow.css";
import type { Project } from "../Archive/Archive";

type Props={

project:Project;

onEnter:()=>void;

onLeave:()=>void;

}

export default function ProjectRow({

project,

onEnter,

onLeave

}:Props){

return(

<a

id={project.id}

href={project.href}

className="projectRow"

onMouseEnter={onEnter}

onMouseLeave={onLeave}

>

<div className="projectMeta">

<span>

EXHIBIT {project.id}

</span>

<span>

{project.year}

</span>

</div>

<h2>

{project.title}

</h2>

<h3>

{project.category}

</h3>

<p>

{project.description}

</p>

</a>

)

}
