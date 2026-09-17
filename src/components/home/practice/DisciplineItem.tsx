type Props = {
  number: string;
  title: string;
  description: string;
  expertise: string[];
};

export default function DisciplineItem({
  number,
  title,
  description,
  expertise,
}: Props) {
  return (
    <article className="discipline-item">
      <div className="discipline-header">
        <span>{number}</span>

        <h3>{title}</h3>

        <span>&rarr;</span>
      </div>

      <p>{description}</p>

      <div className="discipline-expertise">
        <p className="expertise-title">Expertise</p>

        <div className="expertise-list">
          {expertise.map((item) => (
            <span key={item} className="expertise-pill">
              {item}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}