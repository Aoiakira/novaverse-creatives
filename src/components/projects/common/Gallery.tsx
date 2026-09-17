import "./Gallery.css";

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
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
          />
        </figure>
      ))}
    </section>
  );
}