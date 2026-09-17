import "./FeatureImage.css";

interface Props {
  image: string;
  alt: string;
  caption: string;
  description: string;
}

export default function FeatureImage({
  image,
  alt,
  caption,
  description,
}: Props) {
  return (
    <section className="feature-image">

      <img
        src={image}
        alt={alt}
      />

      <div className="feature-copy">

        <h3>{caption}</h3>

        <p>{description}</p>

      </div>

    </section>
  );
}