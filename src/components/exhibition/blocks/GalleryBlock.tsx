import "./GeometryGallery.css";

interface GalleryImage {

  src: string;

  alt: string;

  caption: string;

  size?: "large" | "small";

}

interface Props{

  images: GalleryImage[];

}

export default function GeometryGallery({

  images

}:Props){

  return(

    <section className="geometry-gallery">

      {images.map((image,index)=>(

        <figure
          key={index}
          className={`gallery-item ${image.size ?? "small"}`}
        >

          <img
            src={image.src}
            alt={image.alt}
          />

          <figcaption>

            {image.caption}

          </figcaption>

        </figure>

      ))}

    </section>

  );

}