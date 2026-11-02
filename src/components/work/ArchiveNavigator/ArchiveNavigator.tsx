import "./ArchiveNavigator.css";
import { projectCatalogue } from "../../../content/projectCatalogue";

export default function ArchiveNavigator() {
  return (
    <section className="archiveNavigator">
      <div className="navigatorContainer">
        <div className="navigatorHeader">
          <span>ARCHIVE INDEX</span>
        </div>

        <div className="navigatorLinks">
          {projectCatalogue.map((project, index) => (
            <a key={project.id} href={`#${project.id}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{project.title}</h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
