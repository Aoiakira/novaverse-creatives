import "./Chapter.css";

type ChapterProps = {

    number:string;

    label:string;

    title:string;

    description:string;

};

export default function Chapter({

    number,

    label,

    title,

    description

}:ChapterProps){

    return(

<section className="chapter">

<div className="chapterContainer">

<div className="chapterMeta">

<span>

{number}

</span>

<span>

{label}

</span>

</div>

<h2>

{title}

</h2>

<p>

{description}

</p>

</div>

</section>

    )

}