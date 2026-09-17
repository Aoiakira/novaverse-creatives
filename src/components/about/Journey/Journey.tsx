import "./Journey.css";

const journey = [
    {
        year: "2019",
        title: "Engineering Foundations",
        description:
            "Studied Mechatronics Engineering, developing a systems-first mindset rooted in mechanics, electronics and problem solving."
    },
    {
        year: "2022",
        title: "Discovering Design",
        description:
            "Shifted toward UX/UI Design, exploring how thoughtful interfaces can make complex technology feel intuitive."
    },
    {
        year: "2023",
        title: "Building in Three Dimensions",
        description:
            "Expanded into 3D visualization, animation and spatial storytelling, using digital environments to communicate ideas beyond flat interfaces."
    },
    {
        year: "2024",
        title: "Master's in UX Design",
        description:
            "Focused on research-driven design, accessibility and human-centered systems while strengthening strategic thinking."
    },
    {
        year: "Today",
        title: "Novaverse",
        description:
            "Bringing engineering, UX, branding and 3D together into one multidisciplinary studio focused on creating memorable digital experiences."
    }
];

export default function Journey() {

    return (

        <section className="journey">

            <div className="journey__container">

                <div className="journey__header">

                    <p className="sectionLabel">
                        THE JOURNEY
                    </p>

                    <h2>
                        Every discipline
                        shaped the next.
                    </h2>

                </div>

                <div className="timeline">

                    {journey.map((item) => (

                        <article
                            className="timelineItem"
                            key={item.year}
                        >

                            <div className="timelineYear">
                                {item.year}
                            </div>

                            <div className="timelineDot"/>

                            <div className="timelineContent">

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