import "./Act2.css";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";
import KeyFeatures from "../common/KeyFeatures";
import MiddleSection from "../common/MiddleSection";
import ThesisPlate from "../common/ThesisPlate";
import ImageSection from "../common/ImageSection";
import Gallery from "../common/Gallery";
import { useGSAP } from "@gsap/react";
import { fadeSection } from "../../../animations/fadeSection";


export default function SolChapters() {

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

      <ThesisPlate
          number="012"
          quote="Confidence is rarely taught. It is cultivated through experience."
        />

      <SectionHeader
        eyebrow="CHAPTER 04"
        title="The Proposal"
        description="The investigation revealed a recurring gap between understanding therapeutic concepts and applying them in real conversations. While classrooms provide knowledge, confidence is often developed much later, when students begin working with real patient.

TheraSim was imagined as a bridge between those two worlds. Rather than replacing traditional education, it extends it through immersive, guided practice. Inside a simulated clinical environment, students can conduct therapy sessions, make decisions, reflect on their approach, and learn from mistakes—all before stepping into a real consultation room.

By creating a space where experience can be built safely and repeatedly, the focus shifts from simply learning about therapy to gradually becoming confident in practising it."
      />

<KeyFeatures
eyebrow="01. Design Principles"
title=""
description=""
items={[
    {
      title: "Principle 01",
      heading: "Safe Before Real",
      description:
        "Students should be free to make mistakes without affecting real patients.",
    },
    {
      title: "Principle 02",
      heading: "Learning Through Conversation",
      description:
        "Understanding grows through doing, not just observing.",
    },
    {
      title: "Principle 03",
      heading: "Reflection Over Perfection",
      description:
        "Every session becomes an opportunity to improve.",
    },
    {
      title: "Principle 04",
      heading: "Guided, Not Graded",
      description:
        "The experience supports growth instead of measuring performance.",
    },
      ]}
/>

        <section className="overview-block">

      <span className="overview-label">
        02. The Core Concept
      </span>

    </section>

<div className="study-grid">

  <figure className="study-figure">
    <ImageSection
      image="/images/exhibits/therasim/e-04.webp"
      alt="Element 04 Core Concept"
    />
    <figcaption className="study-caption">
      <span className="study-label">The Core Concept</span>

      <p>
        
      </p>
    </figcaption>
  </figure>
  </div>

    <section className="overview-block">

      <span className="overview-label">
        03. Experience Flow
      </span>
    </section>
  

<div className="study-grid">

  <figure className="study-figure">
    <ImageSection
      image="/images/exhibits/therasim/e-05.webp"
      alt="Element 05 Experience Flow"
    />
    <figcaption className="study-caption">
      <span className="study-label">Experience Flow</span>

      <p>
        
      </p>
    </figcaption>
  </figure>
  </div>

  <ThesisPlate
          number="013"
          quote="Learning becomes meaningful when knowledge can be safely transformed into experience."
        />

          <SectionHeader
        eyebrow="CHAPTER 05"
        title="Building the Experience"
        description=""
      />

      <section className="overview-block">

      <span className="overview-label">
        01. Ideation Development
      </span>

    </section>

      <div className="study-grid">

  <figure className="study-figure">
    <ImageSection
      image="/images/exhibits/therasim/Ideation-Brainstorm.webp"
      alt="Ideation Brainstorm"
    />
    <figcaption className="study-caption">
      <span className="study-label">Ideation Brainstorming</span>

      <p>
        
      </p>
    </figcaption>
  </figure>

   <figure className="study-figure">
    <ImageSection
      image="/images/exhibits/therasim/Ideation-HMW.webp"
      alt="Ideation HMW"
    />
    <figcaption className="study-caption">
      <span className="study-label">Ideation-How Might We</span>

      <p>
        
      </p>
    </figcaption>
  </figure>

   <figure className="study-figure">
    <ImageSection
      image="/images/exhibits/therasim/Ideation.webp"
      alt="Ideation"
    />
    <figcaption className="study-caption">
      <span className="study-label">Ideation</span>

      <p>
        
      </p>
    </figcaption>
  </figure>
  </div>

  <section className="overview-block">

      <span className="overview-label">
        02. Solution - Intended Outcome
      </span>

      <p>TheraSim is a generative simulation for students of psychology that has the intelligence to simulate all possible patients at random for their practice sessions so that they can gain real experience about the theory they study.
      </p>
    </section>

    <figure className="study-figure">
    <ImageSection
      image="/images/exhibits/therasim/Ecosystem.webp"
      alt="Ecosystem"
    />
    <figcaption className="study-caption">
      <span className="study-label">Ecosystem</span>

      <p>
        
      </p>
    </figcaption>
  </figure>

      <figure className="study-figure">
    <ImageSection
      image="/images/exhibits/therasim/how-it-works.webp"
      alt="How It Works"
    />
    <figcaption className="study-caption">
      <span className="study-label">How It Works</span>

      <p>
        
      </p>
    </figcaption>
  </figure>

    <section className="overview-block">

      <span className="overview-label">
        03. Information Architecture
      </span>

    </section>

      <div className="study-grid">

  <figure className="study-figure">
    <ImageSection
      image="/images/exhibits/therasim/IA.webp"
      alt="Information Architecture"
    />
    <figcaption className="study-caption">
      <span className="study-label">Information Architecture</span>

      <p>
        
      </p>
    </figcaption>
  </figure>
  </div>

  <section className="overview-block">

      <span className="overview-label">
        04. User Flow
      </span>

    </section>

      <SectionHeader
        title="What is TheraSim?"
        description="Before exploring the interaction itself, it is important to understand the ecosystem that makes TheraSim possible. Rather than functioning as a standalone application, TheraSim was envisioned as a comprehensive learning platform that combines immersive simulation, intelligent feedback, and patient data into a single educational experience.

Initially, the project focused on improving the learning experience for Cognitive Behavioural Therapy (CBT). However, research and interviews revealed that the challenge of gaining practical confidence extends beyond CBT and is shared across many psychotherapy disciplines. This insight expanded the scope of the project, leading to a platform designed to support the practice of multiple therapeutic approaches within a safe, guided environment.

The proposed ecosystem consists of five interconnected components:

1. VR Simulation Platform — where students conduct immersive therapy sessions.
2. Artificial Intelligence — responsible for generating dynamic patient responses and providing contextual interactions.
3. Patient Data System — a structured database that enables AI-driven patient behaviours and diverse clinical scenarios.
4. VR Headset — the medium through which students experience the simulated therapy sessions.
5. Service Website — a platform through which institutions can purchase or subscribe to the TheraSim service.

Together, these components create an end-to-end learning experience that enables students to practise, reflect, and build confidence before entering real clinical environments.

The following user flow illustrates how these components come together throughout a typical learning session:"
      />

   <figure className="study-figure">
    <ImageSection
      image="/images/exhibits/therasim/Components.webp"
      alt="Components of TheraSim"
    />
    <figcaption className="study-caption">
      <span className="study-label">Components</span>

      <p>
        These are the basic components required to execute TheraSim.
      </p>
    </figcaption>
  </figure>

<SectionHeader
        title=""
        description="The simulation has options for selecting the type of AI-generated patient according to the needs of the student at that moment.

1. If they wish to get any random patient, the Random Generation option is there.
2. For specific symptoms and keywords related to the patient, Specific Generation is available.
3. If the student wants to practice therapy for a specific illness(es), Illness Specific generation is the option for them.
4. Lastly, if they want to practice particular psychotherapies, they can generate that simulation through Therapy Specific generation."
      />

      <figure className="study-figure">
    <ImageSection
      image="/images/exhibits/therasim/Screen-Flow.webp"
      alt="Flow of TheraSim"
    />
    <figcaption className="study-caption">
      <span className="study-label">Flow of TheraSim</span>

      <p>
        The journey/flow of a TheraSim user.
      </p>
    </figcaption>
  </figure>

  <figure className="study-figure">
    <ImageSection
      image="/images/exhibits/therasim/Relationship.webp"
      alt="Flow of TheraSim"
    />
    <figcaption className="study-caption">
      <span className="study-label">RELATIONSHIP BETWEEN THE PORTALS</span>

      <p>
        The relationship between the Student portal and the Mentor portal.
      </p>
    </figcaption>
  </figure>

        <section className="overview-block">

      <span className="overview-label">
        05. Wireframes
      </span>

    </section>

<section className="wireflow">
    <img
        src="/images/exhibits/therasim/Student-Wireframes.webp"
        alt="TheraSim Wireframes - Student Flow"
    />
</section>

<section className="wireflow">
    <img
        src="/images/exhibits/therasim/Mentor-Wireframes.webp"
        alt="TheraSim Wireframes - Mentor Flow"
    />
</section>

        <section className="overview-block">

      <span className="overview-label">
        06. Design System
      </span>
<section className="wireflow">
    <img
        src="/images/exhibits/therasim/Colors-Style-Guide.webp"
        alt="Color Style Guide"
    />
</section>
<section className="wireflow">
    <img
        src="/images/exhibits/therasim/Typography-Style-Guide.webp"
        alt="Typography Style Guide"
    />
</section>
      </section>

      <section className="overview-block">

      <span className="overview-label">
        07. Interface Screens
      </span>
<section className="wireflow">
    <img
        src="/images/exhibits/therasim/Student-Screens.webp"
        alt="Student Interface Screens"
    />
</section>
<section className="wireflow">
    <img
        src="/images/exhibits/therasim/Mentor-Screens.webp"
        alt="Mentor Interface Screens"
    />
</section>
      </section>


<section className="overview-block">

      <span className="overview-label">
        09. Accessibility
      </span>

<p>TheraSim is intended for prolonged learning sessions where students engage with patient scenarios, review AI-generated feedback, and reflect on their own clinical performance. Accessibility was therefore approached as an essential design principle rather than a compliance requirement. Every design decision aimed to reduce cognitive effort, improve readability, and ensure the platform remains usable by a diverse range of learners.</p>

    </section>

      <div className="study-grid">

  <figure className="study-figure">
    <ImageSection
      image=""
      alt=""
    />
    <figcaption className="study-caption">
      <span className="study-label">Readability & Typography</span>

      <p>
        Long reading sessions are unavoidable in psychotherapy education. Patient histories, AI evaluations, and mentor feedback often require sustained attention.
<br />
To improve readability, the interface uses:
<br />
1. Large, legible headings for clear information hierarchy.
<br />
2. High line spacing and generous whitespace to reduce visual clutter.
<br />
3. Short line lengths for comfortable reading.
<br />
4. A clean sans-serif typeface for body content, paired with a serif display font for section headings.
<br />
This allows users to focus on understanding clinical information rather than decoding the interface itself.
      </p>
    </figcaption>
  </figure>

  <figure className="study-figure">
    <ImageSection
      image=""
      alt=""
    />
    <figcaption className="study-caption">
      <span className="study-label">High Contrast Interface</span>

      <p>
        The color palette was designed to maintain sufficient contrast while avoiding the harshness often associated with pure black-and-white interfaces.
<br />
1. Dark text on light surfaces ensures comfortable reading.
<br />
2. Interactive elements use clearly distinguishable colors.
<br />
3. Buttons and navigation maintain strong contrast against surrounding components.
<br />
The overall contrast aligns with WCAG 2.1 AA recommendations for text readability.
<br />
This allows users to focus on understanding clinical information rather than decoding the interface itself.
      </p>
    </figcaption>
  </figure>

  <figure className="study-figure">
    <ImageSection
      image=""
      alt=""
    />
    <figcaption className="study-caption">
      <span className="study-label">Color Is Never the Only Indicator</span>

      <p>
        Important system feedback is never communicated through color alone.
<br />
Instead, the interface combines:
<br />
1. Icons
<br />
2. Labels
<br />
3. Progress indicators
<br />
4. Status badges
<br />
5. Supporting text
<br />
For example, a completed simulation is represented through a success icon, descriptive label, and progress state—not solely by a color change.
<br />
This approach improves usability for individuals with color vision deficiencies.
      </p>
    </figcaption>
  </figure>

  <figure className="study-figure">
    <ImageSection
      image=""
      alt=""
    />
    <figcaption className="study-caption">
      <span className="study-label">Consistent Navigation</span>

      <p>
        The navigation system remains consistent throughout both the Student and Mentor portals.
<br />
Users always know:
<br />
1. Where they are
<br />
2. What actions are available
<br />
3. How to return to previous screens
<br />
This consistency reduces cognitive load and allows learners to focus on the simulation rather than learning different interface patterns.
      </p>
    </figcaption>
  </figure>

    <figure className="study-figure">
    <ImageSection
      image=""
      alt=""
    />
    <figcaption className="study-caption">
      <span className="study-label">Reduced Cognitive Load</span>

      <p>
        Clinical learning can already be mentally demanding.
<br />
The interface intentionally avoids unnecessary visual stimulation by using:
<br />
1. Soft, muted color tones
<br />
2. Minimal visual noise
<br />
3. Predictable layouts
<br />
4. Clear spacing
<br />
5. Progressive disclosure of information
<br />
Rather than presenting all information at once, content is divided into meaningful stages such as Patient Brief, Reflection, Performance Evaluation, and Growth Plan.
<br />
This supports concentration and minimizes information overload.
      </p>
    </figcaption>
  </figure>

      <figure className="study-figure">
    <ImageSection
      image=""
      alt=""
    />
    <figcaption className="study-caption">
      <span className="study-label">Multiple Feedback Channels</span>

      <p>
        Performance is communicated through more than numerical scores.
<br />
Students receive:
<br />
1. Visual competency charts
<br />
2. Written AI explanations
<br />
3. Mentor feedback
<br />
4. Session summaries
<br />
5. Reflection prompts
<br />
Providing feedback in multiple formats accommodates different learning preferences while making evaluation easier to understand.
      </p>
    </figcaption>
  </figure>

  <figure className="study-figure">
    <ImageSection
      image=""
      alt=""
    />
    <figcaption className="study-caption">
      <span className="study-label">Clear Interaction States</span>

      <p>
        Every interactive element includes distinct visual states.
<br />
Users can easily differentiate between:
<br />
1. Default
<br />
2. Hover
<br />
3. Active
<br />
4. Selected
<br />
5. Disabled
<br />
This improves discoverability and provides immediate feedback during interaction.
      </p>
    </figcaption>
  </figure>

  <figure className="study-figure">
    <ImageSection
      image=""
      alt=""
    />
    <figcaption className="study-caption">
      <span className="study-label">Inclusive Learning Design</span>

      <p>
        TheraSim was designed to support learners with varying levels of confidence and experience.
<br />
The platform encourages reflection before evaluation, allowing students to assess their own performance before viewing AI analysis or mentor feedback.
<br />
This sequence promotes self-awareness while reducing the anxiety often associated with performance assessment.
      </p>
    </figcaption>
  </figure>

    <figure className="study-figure">
    <ImageSection
      image=""
      alt=""
    />
    <figcaption className="study-caption">
      <span className="study-label">Scalable Interface</span>

      <p>
        The interface has been designed with flexibility in mind.
        <br />
        Layouts and components are structured to support:
        <br />
        1. Responsive screen sizes
        <br />
        2. Adjustable spacing
        <br />
        3. Scalable typography
        <br />
        4. Future accessibility enhancements such as screen reader support and keyboard navigation
        <br />
        This ensures the platform can evolve without requiring major redesigns.
      </p>
    </figcaption>
  </figure>
  </div>

<KeyFeatures
eyebrow="10. The Outcome"
title=""
description=""
items={[
    {
      title: "01",
      heading: "Product Impact",
      description:
        "• Reduced pre-clinical anxiety\n• Increased practice opportunities\n• Structured mentor feedback\n• Personalized learning",
    },
    {
      title: "02",
      heading: "Educational Impact",
      description:
        "• Better preparation before clinical placements\n• Consistent evaluation\n• Repeatable practice",
    },
    {
      title: "03",
      heading: "Technical Vision",
      description:
        "• AI-driven patient simulations\n• VR immersion\n• Learning analytics\n• Longitudinal progress tracking",
    },
      ]}
/>

</Section>

   
  );
}
  