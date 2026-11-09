import "./FinalExhibit.css";


type Props = {
  mediaType: "image" | "video";
  media: string;

  software: string[];
};

export default function FinalExhibit({
 mediaType,
  media,
  software,
}: Props) {
  return (
    <section className="final-exhibit">

 <figure className="hero-media">

  {mediaType === "image" ? (

    <img
  src={media}
  className="hero-image"
  alt="Final visual presentation of the project"
/>

  ) : (

    <video
      className="hero-video"
      muted
      loop
      playsInline
      preload="metadata"
      controls
    >

      <source
        src={media}
        type="video/mp4"
      />

    </video>

  )}

</figure>
      <div className="render-meta">

        {software.map((item, index) => (
  <span key={item}>
    {item}
    {index < software.length - 1 && " • "}
  </span>
))}

     </div>

    </section>
  );
}
