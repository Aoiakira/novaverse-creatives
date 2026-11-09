import "./Navigator.css";

const sections = [
    {
        id: "object-philosophy",
        number: "01",
        title: "Object Philosophy"
    },
    {
        id: "light-studies",
        number: "02",
        title: "Light Studies"
    },
    {
        id: "material-study",
        number: "03",
        title: "Material Studies"
    },
    {
        id: "motion-study",
        number: "04",
        title: "Motion Studies"
    },

    {
        id: "failed-experiments",
        number: "05",
        title: "Failures & Lessons"
    }
];

export default function Navigator() {

    const scrollToSection = (id: string) => {

        const element = document.getElementById(id);

        if (!element) return;

        element.scrollIntoView({
            behavior: "auto",
            block: "start"
        });

    };

    return (

        <section className="labNavigator">

            <div className="labNavigator__container">

                <p className="sectionLabel">

                    EXPERIMENT INDEX

                </p>

                <nav>

                    {sections.map(section => (

                        <button

                            key={section.id}

                            onClick={() => scrollToSection(section.id)}

                            className="labNavItem"

                        >

                            <span>

                                {section.number}

                            </span>

                            <h2>

                                {section.title}

                            </h2>

                        </button>

                    ))}

                </nav>

            </div>

        </section>

    );

}
