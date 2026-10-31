import "./ImageSection.css";
import ResponsiveImage from "../../common/ResponsiveImage";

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
    <figure className="image-section" style={{ maxWidth }}>
      <ResponsiveImage
        src={image}
        alt={alt}
        sizes="(max-width: 1200px) 92vw, 1200px"
        loading="lazy"
        decoding="async"
      />

      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
