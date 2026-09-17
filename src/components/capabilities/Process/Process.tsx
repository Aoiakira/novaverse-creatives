import "./Process.css";

const process = [
    {
        number: "01",
        title: "Observe",
        text: "Every engagement begins with listening. Understanding the people, the product and the problem before proposing solutions."
    },
    {
        number: "02",
        title: "Understand",
        text: "Research uncovers patterns, constraints and opportunities that shape every design decision."
    },
    {
        number: "03",
        title: "Prototype",
        text: "Ideas are translated into tangible experiences through sketches, wireframes, 3D studies and interactive prototypes."
    },
    {
        number: "04",
        title: "Refine",
        text: "Iteration removes noise, strengthens clarity and improves every detail until the experience feels inevitable."
    },
    {
        number: "05",
        title: "Deliver",
        text: "Every project is documented, scalable and ready for real-world implementation."
    }
];

export default function Process() {

    return (

        <section className="process">

            <div className="processContainer">

                <div className="processHeader">

                    <p className="sectionLabel">
                        HOW WE WORK
                    </p>

                    <h2>

                        Every experience follows
                        a deliberate process.

                    </h2>

                </div>

                <div className="processTimeline">

                    {process.map(step => (

                        <article
                            className="processStep"
                            key={step.number}
                        >

                            <span className="stepNumber">

                                {step.number}

                            </span>

                            <div>

                                <h3>{step.title}</h3>

                                <p>{step.text}</p>

                            </div>

                        </article>

                    ))}

                </div>

            </div>

        </section>

    );

}