import "./ArchiveSection.css";

type ArchiveSectionProps = {

    id:string;

    title:string;

    subtitle:string;

    children:React.ReactNode;

};

export default function ArchiveSection({

    id,

    title,

    subtitle,

    children

}:ArchiveSectionProps){

    return(

<section

id={id}

className="archiveSection"

>

<div className="archiveSectionHeader">

<div>

<span>

{subtitle}

</span>

<h2>

{title}

</h2>

</div>

</div>

<div className="archiveProjects">

{children}

</div>

</section>

    )

}