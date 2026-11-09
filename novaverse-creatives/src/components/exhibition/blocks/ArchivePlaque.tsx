
import "./ArchivePlaque.css";
import { useEffect, useRef } from "react";
import { archiveAnimation } from "../../../animations/archive";

interface Props {
  title: string;
  subtitle: string;
  designer: string;
  year: string;
  software: string[];
  focus: string[];
  quote: string;

  currentArchiveNumber: string;
  nextArchiveNumber: string;
  nextProject: string;
  nextHref: string;

  archive: {
    slug: string;
    number: string;
    title: string;
  }[];

  currentSlug: string;
}

export default function ArchivePlaque({
  title,
  subtitle,
  designer,
  year,
  software,
  focus,
  quote,
  currentArchiveNumber,
  nextArchiveNumber,
  nextProject,
  nextHref,
}: Props) {
  const archiveRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (archiveRef.current) {
      return archiveAnimation(archiveRef.current);
    }
  }, []);

  return (
    <section className="archive-plaque">
      <div className="plaque-line" />

      <span className="plaque-label">
        ARCHIVE ENTRY
      </span>

      <h2>{title}</h2>

      <p className="plaque-subtitle">
        {subtitle}
      </p>

      <div className="plaque-grid">
        <div>
          <span className="label">Designer</span>
          <p>{designer}</p>
        </div>

        <div>
          <span className="label">Completed</span>
          <p>{year}</p>
        </div>

        <div>
          <span className="label">Software</span>
          <p>{software.join(" • ")}</p>
        </div>

        <div>
          <span className="label">Focus</span>
          <ul>
            {focus.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <span className="label">Status</span>
          <p className="status">
            ARCHIVED
          </p>
        </div>
      </div>

      <blockquote>
        "{quote}"
      </blockquote>

      <div className="plaque-line" />

      <div
        ref={archiveRef}
        className="archive-transition"
      >
        <span data-archive="end">
          END OF EXHIBIT
        </span>

        <span data-archive="stored">
          ARCHIVE STORED
        </span>

        <p data-archive="description">
          This observation has been catalogued.
        </p>

        <div
          className="archive-divider"
          data-archive="divider"
        />

        <a
          className="archive-footer"
          href={nextHref}
        >
          <span className="footer-label">
            NEXT OBSERVATION
          </span>

          <div className="footer-counter">
            {currentArchiveNumber.split("").map(
              (currentDigit, index) => (
                <div
                  className="digit-window"
                  key={index}
                >
                  <div className="digit-stack">
                    <span>{currentDigit}</span>
                    <span>
                      {nextArchiveNumber[index] ?? currentDigit}
                    </span>
                  </div>
                </div>
              )
            )}

            <div className="footer-glow" />
          </div>

          <div className="footer-bottom">
            <div className="footer-title-window">
              <span className="footer-title current" />

              <span className="footer-title next">
                {nextProject} &rarr;
              </span>
            </div>

            <div className="footer-arrow">
              &darr;
            </div>
          </div>
        </a>
      </div>
    </section>
  );
}
