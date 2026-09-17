import "./Disciplines.css";

const disciplines = [
    {
        number: "01",
        title: "Experience Design",
        description:
            "Research-driven UX/UI systems focused on clarity, accessibility and intuitive interaction.",
        skills: [
            "UX Research",
            "UI Design",
            "Wireframing",
            "Prototyping",
            "Design Systems"
        ]
    },
    {
        number: "02",
        title: "Spatial & 3D Design",
        description:
            "Photorealistic visualization, industrial modelling and immersive environments that communicate ideas beyond the screen.",
        skills: [
            "3D Modelling",
            "Rendering",
            "Animation",
            "ArchViz",
            "Industrial Design"
        ]
    },
    {
        number: "03",
        title: "Brand Identity",
        description:
            "Identity systems built with strategic thinking, consistency and long-term recognition in mind.",
        skills: [
            "Logo Design",
            "Brand Systems",
            "Typography",
            "Visual Language",
            "Brand Guidelines"
        ]
    },
    {
        number: "04",
        title: "Emerging Technology",
        description:
            "Designing for XR, AI-assisted workflows and interactive experiences that bridge physical and digital spaces.",
        skills: [
            "XR",
            "VR",
            "Unity",
            "AI Workflows",
            "Interactive Prototypes"
        ]
    }
];

export default function Disciplines() {

    return (

        <section className="disciplines">

            <div className="disciplines__container">

                <div className="disciplines__header">

                    <p className="sectionLabel">
                        DISCIPLINES
                    </p>

                    <h2>
                        One studio.
                        <br />
                        Multiple perspectives.
                    </h2>

                </div>

                <div className="disciplineList">

                    {disciplines.map((item) => (

                        <article
                            className="disciplineCard"
                            key={item.number}
                        >

                            <span className="disciplineNumber">
                                {item.number}
                            </span>

                            <div className="disciplineContent">

                                <h3>{item.title}</h3>

                                <p>{item.description}</p>

                                <ul>

                                    {item.skills.map(skill => (

                                        <li key={skill}>
                                            {skill}
                                        </li>

                                    ))}

                                </ul>

                            </div>

                        </article>

                    ))}

                </div>

            </div>

        </section>

    );

}