import "./ProjectHero.css";

interface ProjectHeroProps {

    number: string;

    title: string;

    subtitle: string;

    image: string;

    metadata: string[];

}

export default function ProjectHero({

    number,
    title,
    subtitle,
    image,
    metadata

}: ProjectHeroProps){

    return(

<section className="project-hero">

    <div className="hero-header">

        <span className="hero-number">
            {number}
        </span>

        <h1>
            {title}
        </h1>

        <p>
            {subtitle}
        </p>

    </div>


    <div className="hero-image-mask">

        <img
            src={image}
            alt={title}
            className="hero-image"
        />

    </div>


    <div className="hero-meta">

        {metadata.map(item=>(
            <span key={item}>
                {item}
            </span>
        ))}

    </div>


    <div className="scroll-indicator">

        Scroll

        <span>

            &darr;

        </span>

    </div>

</section>

    );

}