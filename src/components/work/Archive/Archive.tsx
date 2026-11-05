
import { useState } from "react";
import "./Archive.css";
import ProjectRow from "../ProjectRow/ProjectRow";
import ResponsiveImage from "../../common/ResponsiveImage";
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
            <ResponsiveImage
              key={active.id}
              src={active.image}
              alt={`${active.title} project preview`}
              sizes="(min-width: 1739px) 772px, (min-width: 1201px) calc(92vw - 828px), 100vw"
              loading="eager"
              decoding="async"
            />
          )}
        </div>
      </div>
    </section>
  );
}
