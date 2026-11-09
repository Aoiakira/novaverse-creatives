import "./Act1.css";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";
import KeyFeatures from "../common/KeyFeatures";
import MiddleSection from "../common/MiddleSection";
import ThesisPlate from "../common/ThesisPlate";
import ImageSection from "../common/ImageSection";
import Gallery from "../common/Gallery";
import { useGSAP } from "@gsap/react";
import { fadeSection } from "../../../animations/fadeSection";


export default function IvcChapters() {

 useGSAP(() => {

    fadeSection(".engineering-study");

    gsap.from(".study-figure",{
        y:50,
        opacity:0,
        duration:1,
        stagger:0.2,
        ease:"power3.out",
        scrollTrigger:{
            trigger:".engineering-study",
            start:"top 70%"
        }
    });

    gsap.from(".study-caption",{
        y:20,
        opacity:0,
        duration:.8,
        stagger:.15,
        ease:"power2.out",
        scrollTrigger:{
            trigger:".engineering-study",
            start:"top 65%"
        }
    });

},[]);

  return (
    <Section>

      <SectionHeader
        eyebrow="CHAPTER 01"
        title="The Question"
        description="The journey began with a simple question.

                     How are future psychotherapists currently trained in Cognitive Behavioural Therapy, and how could that experience better prepare them for real clinical practice?"
      />

      <ThesisPlate
        number="011"
        quote="Education becomes meaningful when theory is allowed to become experience."
      />

      <SectionHeader
        eyebrow="CHAPTER 02"
        title="Understanding the World"
        description={``}
       />
      
          <figure className="study-figure">
            <ImageSection
              image="/images/exhibits/therasim/cbt-01.webp"
              alt="CBT Cycle"
            />

              <figcaption className="study-caption">
                <span className="study-label">CBT MODEL</span>

                <p>
                  The model of the process of how CBT works.
                </p>
              </figcaption>
           </figure>

      <SectionHeader
        eyebrow="CHAPTER 03"
        title="Looking at Today's Classroom"
        description={`Before proposing a new way to learn, it was important to understand how psychology students currently develop therapeutic skills. The investigation revealed that while knowledge is built systematically, opportunities to apply that knowledge remain limited until students enter real clinical environments.`}
       />

      <figure className="study-figure">
            <ImageSection
              image="/images/exhibits/therasim/research-sources.webp"
              alt="Research Sources"
            />

              <figcaption className="study-caption">
                <span className="study-label">Research Sources</span>

                <p>
                  The process of research and types of resources researched for understanding the current state of learning therapy.
                </p>
              </figcaption>
           </figure>

                 <figure className="study-figure">
            <ImageSection
              image="/images/exhibits/therasim/Analysis.webp"
              alt="Research Analysis"
            />

              <figcaption className="study-caption">
                <span className="study-label">Research Analysis</span>

                <p>
                  Responses of experts interviewed for research.
                </p>
              </figcaption>
           </figure>
      
      <div className="study-grid">

  <figure className="study-figure">
    <ImageSection
      image="/images/exhibits/therasim/e-01.webp"
      alt="Element 01 Learning Journey"
    />

    <figcaption className="study-caption">
      <span className="study-label">01. The Learning Journey</span>

      <p>
        Most practical learning occurs only after students begin interacting with real patients.
      </p>
    </figcaption>
  </figure>

  <figure className="study-figure">
    <ImageSection
      image="/images/exhibits/therasim/e-02.webp"
      alt="Element 02 Table"
    />

    <figcaption className="study-caption">
      <span className="study-label">02. A Comparison</span>

      <p>
        Differences between learning through theory and learning through practice.
      </p>
    </figcaption>
  </figure>

    <figure className="study-figure">
    <ImageSection
      image="/images/exhibits/therasim/e-03.webp"
      alt="Element 03 The Gap"
    />

    <figcaption className="study-caption">
      <span className="study-label">03. The Gap</span>

      <p>
        Education builds understanding. Confidence develops through experience.
      </p>
    </figcaption>
  </figure>
</div>

<KeyFeatures
eyebrow="04. Key Features"
title=""
description=""
items={[
    {
      title: "Finding 01",
      heading: "Students understand therapeutic frameworks.",
      description:
        "The challenge begins when they need to apply them in unpredictable, real-world conversations.",
    },
    {
      title: "Finding 02",
      heading: "Observation is not the same as participation.",
      description:
        "Watching therapy sessions helps students understand the process, but it cannot replace the experience of leading one.",
    },
    {
      title: "Finding 03",
      heading: "Practice opportunities are limited.",
      description:
        "Many students encounter meaningful therapeutic interactions only during clinical placements, where mistakes carry real consequences.",
    },
    {
      title: "Finding 04",
      heading: "Confidence grows through repetition.",
      description:
        "Skills such as active listening, questioning, and clinical decision-making require repeated practice in a safe environment.",
    },
      ]}
/>

      <section className="overview-block">

      <span className="overview-label">
        05. The Transition
      </span>

      <p>As the investigation progressed, a consistent pattern emerged. Students weren't struggling <br/>
      because they lacked knowledge. They were struggling because there were too few opportunities to <br/>
      transform that knowledge into experience.</p>

    </section>

    <figure className="study-figure">
            <ImageSection
              image="/images/exhibits/therasim/Persona.webp"
              alt="CBT Cycle"
            />

              <figcaption className="study-caption">
                <span className="study-label">Persona</span>

                <p>
                  Persona created after compiling research.
                </p>
              </figcaption>
           </figure>

    </Section>
  );
}