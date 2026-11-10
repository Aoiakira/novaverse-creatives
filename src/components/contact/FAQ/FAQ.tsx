import { useState } from "react";
import "./FAQ.css";

const faqs = [
  {
    question: "What services does Novaverse Creatives offer?",
    answer:
      "We bring ideas to life across UX/UI and digital experience design, 3D modelling and visualization, animation and motion design, branding, product and industrial design, spatial visualization, and XR experiences. The right mix depends on what your project needs.",
  },
  {
    question: "Who can work with Novaverse?",
    answer:
      "We collaborate with individuals, founders, startups, agencies, creative teams, and established businesses. Whether you have a clearly defined brief or an early idea that needs direction, we're happy to explore the possibilities with you.",
  },
  {
    question: "Do you accept projects from outside India?",
    answer:
      "Yes. We welcome collaborations from around the world. Projects can be managed remotely through scheduled conversations, shared workspaces, and clear milestone updates, with communication planned around the time zones involved.",
  },
  {
    question: "How do I get started with a project?",
    answer:
      "Send us an enquiry using the contact form above. Tell us what you're trying to create, the services you have in mind, and any preferred timeline or budget. We'll review the details and get back to you to discuss the brief and possible next steps.",
  },
  {
    question: "Can I hire Novaverse for just one service?",
    answer:
      "Absolutely. You can bring us in for a focused piece of work, such as a UX/UI design assignment, a product visualization, a 3D animation, or a brand identity. You don't need to commission a larger multidisciplinary project.",
  },
  {
    question: "How is project pricing determined?",
    answer:
      "Every estimate is shaped by the project's scope, complexity, deliverables, and timeline. Once we understand what you need, we'll share a tailored quotation and clarify what's included before any work begins.",
  },
  {
    question: "How long will my project take?",
    answer:
      "Timelines vary with the type and scale of the work. A focused design task may take a few days, while a more involved digital experience or 3D production may take several weeks. We'll agree on realistic milestones and a schedule before starting.",
  },
  {
    question: "Can I discuss an idea before committing?",
    answer:
      "Of course. You don't need a finished brief or all the answers to get in touch. Share what you're imagining, what problem you're trying to solve, or even a rough reference. The first conversation is a chance to understand the idea and see whether we're a good fit.",
  },
];

export default function FAQ() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  return (
    <section className="faq contactFaq" aria-labelledby="contact-faq-title">
      <div className="contactFaq__container">
        <header className="contactFaq__header">
          <p className="contactFaq__eyebrow">A FEW THINGS, BEFORE WE BEGIN</p>
          <h2 id="contact-faq-title" className="contactFaq__title">
            Good questions.
            <br />
            <span>Clear beginnings.</span>
          </h2>
          <p className="contactFaq__intro">
            A little more about how we work, what to expect, and where your idea
            could go from here.
          </p>
        </header>

        <div className="contactFaq__list">
          {faqs.map(({ question, answer }, index) => {
            const isOpen = openQuestion === index;
            const answerId = `contact-faq-answer-${index + 1}`;

            return (
              <article
                key={question}
                className={`contactFaq__item${isOpen ? " is-open" : ""}`}
              >
                <h3 className="contactFaq__questionHeading">
                  <button
                    className="contactFaq__question"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() =>
                      setOpenQuestion(isOpen ? null : index)
                    }
                  >
                    <span className="contactFaq__number" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="contactFaq__questionText">{question}</span>
                    <span className="contactFaq__icon" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>

                <div
                  className="contactFaq__answer"
                  id={answerId}
                  hidden={!isOpen}
                >
                  <p>{answer}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="contactFaq__footer">
          <span>STILL HAVE A QUESTION?</span>
          <a href="#start-project">
            TELL US WHAT'S ON YOUR MIND <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
