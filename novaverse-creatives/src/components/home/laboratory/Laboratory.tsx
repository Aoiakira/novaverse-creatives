import "./Laboratory.css";
import ResponsiveImage from "../../common/ResponsiveImage";

const experiments = [
    {
        number: "001",
        title: "Object Philosophy",
        observation:
            "Exploring how everyday objects communicate ideas through form, proportion and material.",
        image: "/images/lab/object.webp",
        href: "/lab"
    },
    {
        number: "002",
        title: "Material Studies",
        observation:
            "Understanding realism through surface, texture, reflection and light.",
        image: "/images/lab/material-study.webp",
        href: "/lab"
    }
];

export default function Laboratory() {
    return (
        <section className="laboratory">
            <div className="laboratoryContainer">
                <div className="chapterMeta">
                    <span>CHAPTER IV</span>
                    <span>THE LABORATORY</span>
                </div>

                {experiments.map((experiment) => (
                    <a
                        key={experiment.number}
                        href={experiment.href}
                        className="experiment"
                    >
                        <div className="experimentImage">
                            <ResponsiveImage
                                src={experiment.image}
                                alt={experiment.title}
                                sizes="(max-width: 960px) 92vw, 420px"
                                loading="lazy"
                                decoding="async"
                            />
                        </div>

                        <div className="experimentInfo">
                            <span>ARCHIVE ENTRY {experiment.number}</span>
                            <h3>{experiment.title}</h3>
                            <p>{experiment.observation}</p>
                            <div className="enterLab">ENTER LAB &rarr;</div>
                        </div>
                    </a>
                ))}

                <div className="laboratoryFooter">
                    <a href="/lab">Explore the Complete Laboratory &rarr;</a>
                </div>
            </div>
        </section>
    );
}
