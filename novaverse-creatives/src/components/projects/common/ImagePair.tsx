import "./ImagePair.css";
import ResponsiveImage from "../../common/ResponsiveImage";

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
      <ResponsiveImage
        src={left}
        alt={leftAlt}
        sizes="(max-width: 900px) 92vw, 45vw"
        loading="lazy"
        decoding="async"
      />

      <ResponsiveImage
        src={right}
        alt={rightAlt}
        sizes="(max-width: 900px) 92vw, 45vw"
        loading="lazy"
        decoding="async"
      />

      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
