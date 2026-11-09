import "./DetailGrid.css";

interface DetailItem {
  image: string;
  title: string;
  description: string;
}

interface Props {
  items: DetailItem[];
}

export default function DetailGrid({ items }: Props) {
  return (
    <section className="detail-grid">

      {items.map((item) => (

        <figure className="detail-card" key={item.title}>

          <img
            src={item.image}
            alt={item.title}
          />

          <figcaption>

            <h4>{item.title}</h4>

            <p>{item.description}</p>

          </figcaption>

        </figure>

      ))}

    </section>
  );
}