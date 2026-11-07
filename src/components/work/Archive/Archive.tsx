
import { useState } from "react";
import "./Archive.css";
import ProjectRow from "../ProjectRow/ProjectRow";
import { projectCatalogue } from "../../../content/projectCatalogue";

export type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  image: string;
  href: string;
};

export default function Archive() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section className="archive">
      <div className="archiveContainer">
        <div className="archiveList">
          {projectCatalogue.map((project) => (
            <ProjectRow
              key={project.id}
              project={project}
              onEnter={() => setActive(project)}
              onLeave={() => setActive(null)}
            />
          ))}
        </div>

        <div className={`preview ${active?.image ? "visible" : ""}`}>
          {active?.image && (
            <img
              src={active.image}
              alt={active.title}
              loading="lazy"
              decoding="async"
            />
          )}
        </div>
      </div>
    </section>
  );
}
