import "./FeatureImage.css";
import ResponsiveImage from "../../common/ResponsiveImage";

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
      <ResponsiveImage
        src={image}
        alt={alt}
        sizes="(max-width: 900px) 92vw, 1000px"
        loading="lazy"
        decoding="async"
      />

      <div className="feature-copy">
        <h3>{caption}</h3>
        <p>{description}</p>
      </div>
    </section>
  );
}
