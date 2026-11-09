import "./Collection.css";
import ExperimentCard from "../ExperimentCard/ExperimentCard";

type CollectionProps = {
    id: string;
    archive: string;
    title: string;
    description: string;
    experiments: {
        number: string;
        category: string;
        title: string;
        image: string | string[];
        observation: string;
        description: string;
        date: string;
        tags: string[];
    }[];
};

export default function Collection({
    id,
    archive,
    title,
    description,
    experiments,
}: CollectionProps) {

    return (

        <section
            id={id}
            className="collection"
        >

            <div className="collectionHeader">

                <span className="collectionArchive">

                    {archive}

                </span>

                <h2>

                    {title}

                </h2>

                <p>

                    {description}

                </p>

            </div>

            <div className="collectionContent">

                {experiments.map((experiment) => (

                    <ExperimentCard

                        key={experiment.number}

                        category={title}

                        number={experiment.number}

                        title={experiment.title}

                        image={experiment.image}

                        observation={experiment.observation}

                        description={experiment.description}

                        date={experiment.date}

                        tags={experiment.tags}

                    />

                ))}

            </div>

        </section>

    );

}