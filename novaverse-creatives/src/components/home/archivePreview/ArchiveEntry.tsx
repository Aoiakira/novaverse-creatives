interface Props{

    number:string;

    title:string;

    subtitle:string;

    description:string;

    tags:string[];

}

export default function ArchiveEntry({

    number,

    title,

    subtitle,

    description,

    tags

}:Props){

    return(

        <article className="archive-entry">

            <p className="archive-number">
                {number}
            </p>

            <h3>
                {title}
            </h3>

            <h4>
                {subtitle}
            </h4>

            <p>
                {description}
            </p>

            <div className="archive-tags">

                {tags.map((tag)=>(
                    <span key={tag}>
                        {tag}
                    </span>
                ))}

            </div>

            <button>

                OPEN FRAGMENT &rarr;

            </button>

        </article>

    );

}