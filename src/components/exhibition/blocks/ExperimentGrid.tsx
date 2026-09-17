import "./ExperimentGrid.css";

interface Experiment {

    id: string;

    image: string;

    title: string;

    note: string;

}

interface Props {

    experiments: Experiment[];

}

export default function ExperimentGrid({

    experiments

}: Props) {

    return (

    <section className="experiment-grid">

        <div className="experiment-gallery">

    {experiments.map((experiment) => (

        <article
    className="experiment-card"
    key={experiment.id}
>

    <img
        src={experiment.image}
        alt={experiment.title}
    />

    <div className="experiment-info">

        <span className="experiment-id">
            {experiment.id}
        </span>

        <span className="experiment-title">
            {experiment.title}
        </span>

    </div>

</article>

    ))}

        </div>

    </section>

);
}