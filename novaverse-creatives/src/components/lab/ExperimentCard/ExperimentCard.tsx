import { useEffect, useState } from "react";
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

function usePrefersReducedMotion() {
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);

    useEffect(() => {
        const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

        updatePreference();
        mediaQuery.addEventListener("change", updatePreference);

        return () => mediaQuery.removeEventListener("change", updatePreference);
    }, []);

    return prefersReducedMotion;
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
    const prefersReducedMotion = usePrefersReducedMotion();

    return (

        <article className="experimentCard">

            <div className="experimentCard__image">

                {Array.isArray(image) ? (
                    image.map((src) => (
                        isVideoSource(src) ? (
                            <video
                                key={src}
                                src={src}
                                autoPlay={!prefersReducedMotion}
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
                        autoPlay={!prefersReducedMotion}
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
