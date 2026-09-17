import "./Philosophy.css";

const principles = [
    {
        number: "01",
        title: "Precision Creates Perception",
        description:
            "Every pixel, proportion and interaction influences how people understand a product. Precision isn't decoration—it's communication."
    },
    {
        number: "02",
        title: "Systems Before Screens",
        description:
            "Strong interfaces are the result of strong systems. Structure comes before aesthetics, because clarity always scales."
    },
    {
        number: "03",
        title: "Technology Should Feel Human",
        description:
            "The best technology disappears behind thoughtful experiences. Design should reduce complexity, not expose it."
    },
    {
        number: "04",
        title: "Every Detail Earns Its Place",
        description:
            "Nothing exists for decoration alone. Every motion, material, layout and interaction should contribute to the story."
    }
];

export default function Philosophy() {

    return (

        <section className="philosophy">

            <div className="philosophy__container">

                <div className="philosophy__header">

                    <p className="sectionLabel">
                        DESIGN PHILOSOPHY
                    </p>

                    <h2>
                        Principles that guide
                        every decision.
                    </h2>

                </div>

                <div className="principles">

                    {principles.map((item) => (

                        <article
                            key={item.number}
                            className="principle"
                        >

                            <span className="principleNumber">
                                {item.number}
                            </span>

                            <div>

                                <h3>{item.title}</h3>

                                <p>{item.description}</p>

                            </div>

                        </article>

                    ))}

                </div>

            </div>

        </section>

    );

}