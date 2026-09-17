import "./StudySection.css";
import type { ReactNode } from "react";

interface Props {
  number: string;
  title: string;
  intro: string;
  children?: ReactNode;
}

export default function StudySection({

  number,

  title,

  intro,

  children

}: Props){

  return(

    <section className="study-section">

      <div className="study-header">

        <span className="study-number">

          Chapter {number}

        </span>

        <h2>

          {title}

        </h2>

        <p>

          {intro}

        </p>

      </div>

      <div className="study-content">

        {children}

      </div>

    </section>

  );

}