import ResponsiveImage from "../common/ResponsiveImage";

type ExhibitProps = {
  index: string;
  category: string;
  title: string;
  note: string;
  image: string;
  link: string;
  focus: string;
  software: string;
  year: string;
};

export default function Exhibit({
  index,
  category,
  title,
  note,
  image,
  link,
  focus,
  software,
  year,
}: ExhibitProps) {
  return (
    <section className="exhibit">
      <div className="exhibit-copy">
        <div className="exhibit-index">
          <span className="exhibit-line"></span>
          <span>EXHIBIT {index}</span>
        </div>

        <p className="exhibit-category">{category}</p>
        <h2 className="exhibit-title">{title}</h2>
        <p className="exhibit-note-title">Curator's Note</p>
        <p className="exhibit-note">{note}</p>

        <div className="exhibit-meta">
          <div>
            <span className="meta-title">FOCUS</span>
            <p>{focus}</p>
          </div>
          <div>
            <span className="meta-title">SOFTWARE</span>
            <p>{software}</p>
          </div>
          <div>
            <span className="meta-title">YEAR</span>
            <p>{year}</p>
          </div>
        </div>

        <a href={link} className="exhibit-link">
          Enter Exhibit
          <span>&rarr;</span>
        </a>
      </div>

      <div className="exhibit-image">
        <ResponsiveImage
          src={image}
          alt={title}
          sizes="(max-width: 900px) 92vw, 50vw"
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
