import "./Beyond.css";

const interests = [
    {
        title: "Currently Reading",
        value: "Books on design, psychology, engineering and storytelling."
    },
    {
        title: "Inspired By",
        value: "Industrial Design, Architecture, Product Films and Japanese Minimalism."
    },
    {
        title: "Currently Exploring",
        value: "XR Experiences, AI-assisted Design and Transportation Interfaces."
    },
    {
        title: "Outside The Studio",
        value: "Coffee, music, photography, films and discovering hidden places."
    }
];

export default function Beyond() {

    return (

        <section className="beyond">

            <div className="beyond__container">

                <div className="beyond__header">

                    <p className="sectionLabel">
                        BEYOND DESIGN
                    </p>

                    <h2>
                        The things that
                        shape my perspective.
                    </h2>

                </div>

                <div className="interestGrid">

                    {interests.map((item) => (

                        <article
                            className="interestCard"
                            key={item.title}
                        >

                            <h3>
                                {item.title}
                            </h3>

                            <p>
                                {item.value}
                            </p>

                        </article>

                    ))}

                </div>

            </div>

        </section>

    );

}