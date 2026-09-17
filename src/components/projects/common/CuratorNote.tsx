import "./CuratorNote.css";

interface Props {
  note: React.ReactNode;
}

export default function CuratorNote({ note }: Props) {
  return (
    <section className="curator-note">
      <div className="curator-wrapper">

        <div className="curator-label">
          CURATOR'S NOTE
        </div>

        <p className="curator-text">
          {note}
        </p>

      </div>
    </section>
  );
}