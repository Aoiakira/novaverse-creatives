import "./Gallery.css";
import ResponsiveImage from "../../common/ResponsiveImage";

interface Props {
  images: {
    src: string;
    alt: string;
  }[];
}

export default function Gallery({ images }: Props) {
  return (
    <section className="gallery-grid">
      {images.map((image, index) => (
        <figure key={index}>
          <ResponsiveImage
            src={image.src}
            alt={image.alt}
            sizes="(max-width: 700px) 92vw, (max-width: 1100px) 44vw, 360px"
            loading="lazy"
            decoding="async"
          />
        </figure>
      ))}
    </section>
  );
}
