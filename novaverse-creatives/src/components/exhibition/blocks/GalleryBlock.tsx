import "./GeometryGallery.css";
import ResponsiveImage from "../../common/ResponsiveImage";

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  size?: "large" | "small";
}

interface Props {
  images: GalleryImage[];
}

export default function GeometryGallery({ images }: Props) {
  return (
    <section className="geometry-gallery">
      {images.map((image, index) => (
        <figure
          key={index}
          className={`gallery-item ${image.size ?? "small"}`}
        >
          <ResponsiveImage
            src={image.src}
            alt={image.alt}
            sizes="(max-width: 700px) 92vw, (max-width: 1100px) 45vw, 700px"
            loading="lazy"
            decoding="async"
          />
          <figcaption>{image.caption}</figcaption>
        </figure>
      ))}
    </section>
  );
}
