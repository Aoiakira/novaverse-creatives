import "./ImagePair.css";

interface Props {
  left: string;
  right: string;

  leftAlt?: string;
  rightAlt?: string;

  caption?: React.ReactNode;
}

export default function ImagePair({
  left,
  right,
  leftAlt = "",
  rightAlt = "",
  caption,
}: Props) {
  return (
    <figure className="image-pair">

      <img
        src={left}
        alt={leftAlt}
        loading="lazy"
      />

      <img
        src={right}
        alt={rightAlt}
        loading="lazy"
      />

      {caption && (
        <figcaption>{caption}</figcaption>
      )}

    </figure>
  );
}