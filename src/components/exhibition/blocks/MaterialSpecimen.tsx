import "./MaterialSpecimen.css";

interface Observation {
  number: string;
  text: string;
}

interface Props {
  specimen: string;
  name: string;
  type: string;
  application: string;
  image: string;
  imageLabel: string;
  observations: Observation[];
}

export default function MaterialSpecimen({
  specimen,
  name,
  type,
  application,
  image,
  imageLabel,
  observations,
}: Props) {
  return (
    <section className="material-specimen">

      <div className="specimen-grid">

        <div className="specimen-info">

          <span className="specimen-number">
            {specimen}
          </span>

          <h2 className="specimen-title">
            {name}
          </h2>

          <div className="specimen-meta">

            <div className="meta-row">
              <span className="meta-label">TYPE</span>
              <span className="meta-value">{type}</span>
            </div>

            <div className="meta-row">
              <span className="meta-label">APPLICATION</span>
              <span className="meta-value">{application}</span>
            </div>

          </div>

        </div>

        <div className="specimen-image-area">

          <span className="image-label">
            {imageLabel}
          </span>

          <img
            src={image}
            alt={name}
            className="specimen-image"
          />

        </div>

      </div>

      <div className="specimen-divider" />

      <div className="observations">

        <span className="observations-title">
          OBSERVED BEHAVIOUR
        </span>

        {observations.map((item) => (

          <div
            className="observation"
            key={item.number}
          >

            <span className="observation-number">
              {item.number}
            </span>

            <p>
              {item.text}
            </p>

            <div className="observation-line" />

          </div>

        ))}

      </div>

    </section>
  );
}