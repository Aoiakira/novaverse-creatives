import "./CompareBlock.css";

interface Props {
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  observation: string;
}

export default function CompareBlock({
  beforeImage,
  afterImage,
  beforeLabel,
  afterLabel,
  observation,
}: Props) {
  return (
    <section className="compare-block">

      <div className="compare-images">

        <figure>

          <span>{beforeLabel}</span>

          <img
            src={beforeImage}
            alt={beforeLabel}
          />

        </figure>

        <figure>

          <span>{afterLabel}</span>

          <img
            src={afterImage}
            alt={afterLabel}
          />

        </figure>

      </div>

      <div className="compare-observation">

        <h3>Reconstruction</h3>

        <p>{observation}</p>

      </div>

    </section>
  );
}