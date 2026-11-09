import type { Exhibit } from "../../../types/exhibit";
import "./ArchiveCard.css";

interface Props {
  exhibit: Exhibit;
}

export default function ArchiveCard({ exhibit }: Props) {
  return (
    <section className="archive-panel">

      <div className="archive-heading">

        <span>Catalog Information</span>

      </div>

      <div className="archive-grid">

        <div className="archive-row">

          <span>Project</span>

          <p>{exhibit.title}</p>

        </div>

        <div className="archive-row">

          <span>Discipline</span>

          <p>{exhibit.category}</p>

        </div>

        <div className="archive-row">

          <span>Role</span>

          <p>{exhibit.metadata.role}</p>

        </div>

        <div className="archive-row">

          <span>Duration</span>

          <p>{exhibit.metadata.duration}</p>

        </div>

        <div className="archive-row">

          <span>Tools</span>

          <ul>

            {exhibit.metadata.software.map(tool => (

              <li key={tool}>{tool}</li>

            ))}

          </ul>

        </div>

        <div className="archive-row">

          <span>Status</span>

          <p>{exhibit.metadata.status}</p>

        </div>

      </div>

    </section>
  );
}