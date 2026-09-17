import "./ImageSection.css";

interface Props {
  image: string;
  alt: string;

  caption?: React.ReactNode;

  maxWidth?: number;
}

export default function ImageSection({
  image,
  alt,
  caption,
  maxWidth = 1200,
}: Props) {
  return (
    <figure
      className="image-section"
      style={{ maxWidth }}
    >
      <img
        src={image}
        alt={alt}
        loading="lazy"
      />

      {caption && (
        <figcaption>{caption}</figcaption>
      )}
    </figure>
  );
}