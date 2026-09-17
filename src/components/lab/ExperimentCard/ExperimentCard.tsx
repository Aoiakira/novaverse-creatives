import "./ExperimentCard.css";

type ExperimentCardProps = {
    category: string;
    number: string;
    title: string;
    image: string | string[];
    observation: string;
    description: string;
    date: string;
    tags: string[];
};

function isVideoSource(src: string) {
    return /\.(mp4|webm|ogg)$/i.test(src);
}

export default function ExperimentCard({
    category,
    number,
    title,
    image,
    observation,
    description,
    date,
    tags,
}: ExperimentCardProps) {

    return (

        <article className="experimentCard">

            <div className="experimentCard__image">

                {Array.isArray(image) ? (
                    image.map((src) => (
                        isVideoSource(src) ? (
                            <video
                                key={src}
                                src={src}
                                autoPlay
                                loop
                                muted
                                playsInline
                                controls
                            />
                        ) : (
                            <img
                                key={src}
                                src={src}
                                alt={title}
                                loading="lazy"
                            />
                        )
                    ))
                ) : isVideoSource(image) ? (
                    <video
                        src={image}
                        autoPlay
                        loop
                        muted
                        playsInline
                        controls
                    />
                ) : (
                    <img
                        src={image}
                        alt={title}
                        loading="lazy"
                    />
                )}

            </div>

            <div className="experimentCard__content">

                <p className="experimentMeta">

                    {category} · {number}

                </p>

                <h2>

                    {title}

                </h2>

                <blockquote>

                    {observation}

                </blockquote>

                <p className="experimentDescription">

                    {description}

                </p>

                <div className="experimentFooter">

                    <span>

                        {date}

                    </span>

                    <div className="tags">

                        {tags.map(tag => (

                            <span
                                key={tag}
                            >

                                {tag}

                            </span>

                        ))}

                    </div>

                </div>

            </div>

        </article>

    );

}